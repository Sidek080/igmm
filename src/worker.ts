export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact" && request.method === "POST") {
      const { firstName, lastName, email, phone, service, message } = await request.json();
      const webhookUrl = env.DISCORD_WEBHOOK_URL || "https://discord.com/api/webhooks/1457766509345505372/XRhu8hhkk6lhQWgdZnZJfzF4k1HVyWb-4gp05ESB1z_s9fLdaugYTWzp8PcsZV4Z9Jf2";
      if (!webhookUrl) {
        return Response.json({ 
          success: false, 
          message: "Webhook not configured",
          debug: Object.keys(env),
          urlLength: (env.DISCORD_WEBHOOK_URL ?? "").length
        }, { status: 500 });
      }
      const embed = {
        title: "🎨 Neue Kontaktanfrage - IGM Malerei-",
        color: 0xDC2626,
        fields: [
          { name: "👤 Name", value: `${firstName} ${lastName}`, inline: true },
          { name: "📧 E-Mail", value: email, inline: true },
          { name: "📞 Telefon", value: phone ?? "Nicht angegeben", inline: true },
          { name: "🏠 Service", value: service, inline: false },
          ...(message ? [{ name: "💬 Nachricht", value: message.slice(0, 1024), inline: false }] : []),
        ],
        timestamp: new Date().toISOString(),
      };
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: "📋 **Neue Kontaktanfrage!**", embeds: [embed] }),
      });
      return Response.json({ success: true, message: "Gesendet!" });
    }
    return env.ASSETS.fetch(request);
  }
} satisfies ExportedHandler<Env>;

interface Env {
  DISCORD_WEBHOOK_URL: string;
  ASSETS: Fetcher;
}
