import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

export async function POST(request: Request) {
try {
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  return Response.json(
    { error: "Server configuration is incomplete." },
    { status: 500 }
  );
}

const body = await request.json();
const subscription = body?.subscription;

if (
  !subscription ||
  typeof subscription.endpoint !== "string" ||
  typeof subscription.keys?.p256dh !== "string" ||
  typeof subscription.keys?.auth !== "string"
) {
  return Response.json(
    { error: "Invalid push subscription." },
    { status: 400 }
  );
}

if (
  subscription.endpoint.length > 4000 ||
  subscription.keys.p256dh.length > 200 ||
  subscription.keys.auth.length > 200
) {
  return Response.json(
    { error: "Subscription data is too large." },
    { status: 400 }
  );
}

const supabase = createClient(
  supabaseUrl,
  serviceKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

const { error } = await supabase
  .from("push_subscriptions")
  .upsert(
    {
      user_id: null,
      endpoint: subscription.endpoint,
      p256dh: subscription.keys.p256dh,
      auth: subscription.keys.auth,
      user_agent: request.headers.get("user-agent") || null,
      updated_at: new Date().toISOString(),
    },
    {
      onConflict: "endpoint",
    }
  );

if (error) {
  console.error("Subscription storage error:", error);

  return Response.json(
    { error: "Could not save device subscription." },
    { status: 500 }
  );
}

return Response.json({
  success: true,
  message: "Device registered successfully.",
});

} catch (error) {
console.error("Push subscription error:", error);

return Response.json(
  { error: "An unexpected error occurred." },
  { status: 500 }
);

}
}
