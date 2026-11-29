import { createClient } from "@supabase/supabase-js";
import webpush from "web-push";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const secret = process.env.PUSH_TEST_SECRET;

    if (!secret) {
      return Response.json(
        { error: "Test sender is not configured." },
        { status: 500 }
      );
    }

    const suppliedSecret = request.headers.get("x-test-secret");

    if (suppliedSecret !== secret) {
      return Response.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;

    if (!url || !serviceKey || !publicKey || !privateKey) {
      return Response.json(
        { error: "Push configuration is incomplete." },
        { status: 500 }
      );
    }

    const supabase = createClient(url, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await supabase
      .from("push_subscriptions")
      .select("id, endpoint, p256dh, auth")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return Response.json(
        { error: "No registered device was found." },
        { status: 404 }
      );
    }

    webpush.setVapidDetails(
      "mailto:admin@example.com",
      publicKey,
      privateKey
    );

    await webpush.sendNotification(
      {
        endpoint: data.endpoint,
        keys: {
          p256dh: data.p256dh,
          auth: data.auth,
        },
      },
      JSON.stringify({
        title: "EXAMHUB 🎓",
        body: "Your exam journey starts here! Your device is now receiving study notifications.",
        url: "/",
      }),
      { TTL: 60 }
    );

    return Response.json({
      success: true,
      message: "Test notification sent successfully.",
    });
  } catch (error) {
    console.error("Push test error:", error);

    return Response.json(
      { error: "Notification could not be sent. Check server logs." },
      { status: 500 }
    );
  }
}
