import { createClient } from "@supabase/supabase-js";
import webpush from "web-push";

export const runtime = "nodejs";

async function verifyAdmin(request: Request) {
  try {
    const token = request.headers
      .get("authorization")
      ?.replace(/^Bearer\s+/i, "");

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!token) {
      console.error("ADMIN AUTH: Missing access token.");
      return null;
    }

    if (!url || !anon || !service) {
      console.error("ADMIN AUTH: Missing environment variables.", {
        url: !!url,
        anon: !!anon,
        service: !!service,
      });
      return null;
    }

    const authClient = createClient(url, anon, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } =
      await authClient.auth.getUser(token);

    if (error || !data.user) {
      console.error("ADMIN AUTH: Supabase rejected session.", {
        message: error?.message,
        code: error?.code,
      });
      return null;
    }

    const adminClient = createClient(url, service, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data: profile, error: profileError } =
      await adminClient
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

    if (profileError) {
      console.error("ADMIN AUTH: Profile lookup failed.", {
        message: profileError.message,
        code: profileError.code,
      });
      return null;
    }

    if (!profile) {
      console.error("ADMIN AUTH: Profile not found.");
      return null;
    }

    if (profile.role !== "admin") {
      console.error("ADMIN AUTH: Incorrect role.", {
        role: profile.role,
      });
      return null;
    }

    console.log("ADMIN AUTH: Verification successful.");

    return {
      adminClient,
      userId: data.user.id,
    };

  } catch (error) {
    console.error("ADMIN AUTH: Unexpected error.", error);
    return null;
  }
}

export async function GET(request: Request) {
  const admin = await verifyAdmin(request);

  if (!admin) {
    return Response.json(
      { error: "Unauthorized." },
      { status: 401 }
    );
  }

  const { count, error: deviceError } =
    await admin.adminClient
      .from("push_subscriptions")
      .select("id", { count: "exact", head: true });

  const { data: history, error: historyError } =
    await admin.adminClient
      .from("notification_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

  if (deviceError || historyError) {
    console.error("Dashboard data error:", {
      deviceError,
      historyError,
    });

    return Response.json(
      { error: "Could not load dashboard data." },
      { status: 500 }
    );
  }

  return Response.json({
    devices: count || 0,
    history: history || [],
  });
}

export async function POST(request: Request) {
  const admin = await verifyAdmin(request);

  if (!admin) {
    return Response.json(
      { error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const title =
      typeof body.title === "string"
        ? body.title.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    const targetUrl =
      typeof body.url === "string"
        ? body.url.trim()
        : "/";

    if (
      !title ||
      title.length > 60 ||
      !message ||
      message.length > 180
    ) {
      return Response.json(
        { error: "Title or message is invalid." },
        { status: 400 }
      );
    }

    if (
      !targetUrl.startsWith("/") ||
      targetUrl.startsWith("//")
    ) {
      return Response.json(
        { error: "Invalid notification link." },
        { status: 400 }
      );
    }

    const publicKey =
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

    const privateKey =
      process.env.VAPID_PRIVATE_KEY;

    if (!publicKey || !privateKey) {
      return Response.json(
        { error: "Push keys are not configured." },
        { status: 500 }
      );
    }

    const { data: subscriptions, error } =
      await admin.adminClient
        .from("push_subscriptions")
        .select("id,endpoint,p256dh,auth");

    if (error) throw error;

    if (!subscriptions?.length) {
      return Response.json(
        { error: "No registered devices found." },
        { status: 404 }
      );
    }

    webpush.setVapidDetails(
      "mailto:admin@examhub.app",
      publicKey,
      privateKey
    );

    let sent = 0;
    let failed = 0;

    const staleIds: string[] = [];

    await Promise.all(
      subscriptions.map(async (item) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: item.endpoint,
              keys: {
                p256dh: item.p256dh,
                auth: item.auth,
              },
            },
            JSON.stringify({
              title,
              body: message,
              url: targetUrl,
            }),
            { TTL: 3600 }
          );

          sent++;
        } catch (error: unknown) {
          failed++;

          const statusCode = (
            error as { statusCode?: number }
          )?.statusCode;

          if (
            statusCode === 404 ||
            statusCode === 410
          ) {
            staleIds.push(item.id);
          }

          console.error(
            "Notification delivery error:",
            statusCode || error
          );
        }
      })
    );

    if (staleIds.length) {
      await admin.adminClient
        .from("push_subscriptions")
        .delete()
        .in("id", staleIds);
    }

    const { error: logError } =
      await admin.adminClient
        .from("notification_logs")
        .insert({
          title,
          body: message,
          target_url: targetUrl,
          audience: "all_devices",
          total_count: subscriptions.length,
          sent_count: sent,
          failed_count: failed,
          created_by: admin.userId,
        });

    if (logError) throw logError;

    return Response.json({
      success: true,
      total: subscriptions.length,
      sent,
      failed,
    });

  } catch (error) {
    console.error("Admin notification error:", error);

    return Response.json(
      {
        error: "Notification failed. Check server logs.",
      },
      { status: 500 }
    );
  }
                  }
