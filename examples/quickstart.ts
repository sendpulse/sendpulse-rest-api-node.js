/**
 * SendPulse SDK — quickstart.
 *
 *   SENDPULSE_CLIENT_ID=... SENDPULSE_CLIENT_SECRET=... npx tsx examples/quickstart.ts
 */
import {
  createClient,
  ApiException,
  AuthException,
  NetworkException,
  RateLimitException,
} from "sendpulse-api";

// OAuth (recommended for production) — token is cached and refreshed automatically.
const client = createClient({
  clientId: process.env.SENDPULSE_CLIENT_ID ?? "your-client-id",
  clientSecret: process.env.SENDPULSE_CLIENT_SECRET ?? "your-client-secret",
});

// …or a static API key:
// const client = createClient({ apiKey: process.env.SENDPULSE_API_KEY! });

try {
  // Chained surface: service → resource → operation, one object argument.
  const campaigns = await client.email.campaigns.getCampaigns({ limit: 10 });
  console.log("Campaigns:", campaigns);

  // Fetch a single campaign by id
  // const campaign = await client.email.campaigns.getCampaignById({ id: 12345 });

  // Send a transactional email
  // await client.smtp.emails.sendSmtpEmail({
  //   email: {
  //     subject: "Hello",
  //     from: { name: "Me", email: "me@example.com" },
  //     to: [{ email: "you@example.com" }],
  //     html: Buffer.from("<p>Hi!</p>").toString("base64"),
  //   },
  // });

  // Raw request for anything not in the map:
  // const senders = await client.get("/senders");

  // Hyphenated services need bracket access:
  // const tree = await client["file-manager"].directory.getDirectoryTree();
} catch (e) {
  if (e instanceof AuthException) console.error("Auth error:", e.httpStatus, e.rawBody);
  else if (e instanceof RateLimitException) console.error("Rate limited — slow down");
  else if (e instanceof ApiException) console.error("API error:", e.httpStatus, e.rawBody);
  else if (e instanceof NetworkException) console.error("Network error:", e.message);
  else throw e;
  process.exit(1);
}
