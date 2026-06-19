import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { ZodError } from "zod";
import { sendDiscordNotification } from "./discord";

/**
 * Handles requests for contact form submissions and retrieval.
 * Cloudflare Workers style (no Express)
 */
export async function handleRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);

  try {
    if (url.pathname === "/api/contact" && request.method === "POST") {
      const body = await request.json();

      // Validate the incoming data
      const validatedData = insertContactSubmissionSchema.parse(body);

      // Store submission
      const submission = await storage.createContactSubmission(validatedData);

      // Send Discord notification if webhook URL is set in environment
      const discordWebhookUrl = Deno.env.get?.("DISCORD_WEBHOOK_URL") || process.env.DISCORD_WEBHOOK_URL;
      console.log("Discord webhook URL configured:", !!discordWebhookUrl);

      if (discordWebhookUrl) {
        console.log("Sending Discord notification for submission:", submission.id);
        const discordSuccess = await sendDiscordNotification(discordWebhookUrl, {
          firstName: submission.firstName,
          lastName: submission.lastName,
          email: submission.email,
          phone: submission.phone ?? undefined,
          service: submission.service,
          message: submission.message ?? undefined
        });

        if (!discordSuccess) {
          console.warn("Discord notification failed, but form submission was saved");
        } else {
          console.log("Discord notification sent successfully");
        }
      } else {
        console.log("No Discord webhook URL configured");
      }

      return new Response(JSON.stringify({
        success: true,
        message: "Ihre Nachricht wurde erfolgreich gesendet. Wir werden uns in Kürze bei Ihnen melden.",
        id: submission.id
      }), { status: 200, headers: { "Content-Type": "application/json" } });

    } else if (url.pathname === "/api/contact" && request.method === "GET") {
      const submissions = await storage.getContactSubmissions();
      return new Response(JSON.stringify(submissions), { status: 200, headers: { "Content-Type": "application/json" } });

    } else {
      return new Response("Not found", { status: 404 });
    }
  } catch (error) {
    if (error instanceof ZodError) {
      return new Response(JSON.stringify({
        success: false,
        message: "Ungültige Daten",
        errors: error.errors
      }), { status: 400, headers: { "Content-Type": "application/json" } });
    } else {
      console.error("Contact submission error:", error);
      return new Response(JSON.stringify({
        success: false,
        message: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut."
      }), { status: 500, headers: { "Content-Type": "application/json" } });
    }
  }
}
