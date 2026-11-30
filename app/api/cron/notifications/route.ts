import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import webpush from "web-push";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

function getNigeriaTime(timezone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const values: Record<string, string> = {};

  for (const part of parts) {
    values[part.type] = part.value;
  }

  return {
    date: `${values.year}-${values.month}-${values.day}`,
    minutes: Number(values.hour) * 60 + Number(values.minute),
  };
}

async function sendAutomaticNotification(
  type: string,
  title: string,
  body: string,
  runDate: string
) {
  const { data: run, error: runError } = await supabase
    .from("notification_automation_runs")
    .insert({
      notification_type: type,
      run_date: runDate,
      status: "processing",
    })
    .select("id")
    .single();

  if (runError?.code === "23505") {
    return { skipped: true, reason: "Already sent today" };
  }

  if (runError || !run) {
    throw new Error(runError?.message || "Could not create notification run");
  }

  try {
    const { data: devices, error } = await supabase
      .from("push_subscriptions")
      .select("id, endpoint, p256dh, auth");

    if (error) throw error;

    const subscriptions = devices || [];

    webpush.setVapidDetails(
      "mailto:admin@examhub.app",
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!
    );

    let sent = 0;
    let failed = 0;

    const results = await Promise.all(
      subscriptions.map(async (device) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: device.endpoint,
              keys: {
                p256dh: device.p256dh,
                auth: device.auth,
              },
            },
            JSON.stringify({
              title,
              body,
              url: "/",
            })
          );

          return true;
        } catch {
          return false;
        }
      })
    );

    sent = results.filter(Boolean).length;
    failed = results.length - sent;

    const { error: logError } = await supabase
      .from("notification_logs")
      .insert({
        title,
        body,
        target_url: "/",
        audience: "all_devices",
        total_count: subscriptions.length,
        sent_count: sent,
        failed_count: failed,
        created_by: null,
      });

    if (logError) throw logError;

    await supabase
      .from("notification_automation_runs")
      .update({
        status: "sent",
        sent_count: sent,
        failed_count: failed,
        completed_at: new Date().toISOString(),
      })
      .eq("id", run.id);

    return { sent, failed };
  } catch (error) {
    await supabase
      .from("notification_automation_runs")
      .update({
        status: "failed",
        completed_at: new Date().toISOString(),
      })
      .eq("id", run.id);

    throw error;
  }
}

export async function POST(request: NextRequest) {
  const secret = process.env.CRON_SECRET;

  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { data: settings, error } = await supabase
      .from("notification_automation_settings")
      .select("*")
      .eq("id", 1)
      .single();

    if (error || !settings) {
      throw new Error("Could not load notification settings");
    }

    if (!settings.enabled) {
      return NextResponse.json({
        success: true,
        message: "Automatic notifications are disabled.",
      });
    }

    const current = getNigeriaTime(
      settings.timezone || "Africa/Lagos"
    );

    const notifications = [
      {
        type: "daily_challenge",
        enabled: settings.daily_challenge_enabled,
        time: settings.daily_challenge_time,
        title: "EXAMHUB Daily CBT Challenge 🎯",
        body: "Your daily CBT challenge is ready. Practise today and build your exam confidence!",
      },
      {
        type: "study_reminder",
        enabled: settings.study_reminder_enabled,
        time: settings.study_reminder_time,
        title: "EXAMHUB Study Reminder 📚",
        body: "It's time to study! Spend a few minutes practising and preparing for your exams.",
      },
    ];

    const results = [];

    for (const item of notifications) {
      if (!item.enabled || !item.time) continue;

      const timeParts = String(item.time).split(":");
      const targetMinutes =
        Number(timeParts[0]) * 60 + Number(timeParts[1]);

      const difference =
        (current.minutes - targetMinutes + 1440) % 1440;

      if (difference >= 5) continue;

      const result = await sendAutomaticNotification(
        item.type,
        item.title,
        item.body,
        current.date
      );

      results.push({
        type: item.type,
        ...result,
      });
    }

    return NextResponse.json({
      success: true,
      date: current.date,
      results,
    });
  } catch (error) {
    console.error("Automatic notification error:", error);

    return NextResponse.json(
      { error: "Automatic notification process failed." },
      { status: 500 }
    );
  }
}
