export async function onRequestPost({ request, env }) {
  const webhookUrl = env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return new Response("Webhook not configured", { status: 500 });

  const data = await request.json();

  // build the embed
  const embed = {
    title: "🎨 Neue Kontaktanfrage - IGM Malerei",
    color: 0xDC2626, // brand red
    fields: [
      { name: "👤 Name", value: `${data.firstName} ${data.lastName}`, inline: true },
      { name: "📧 E-Mail", value: data.email, inline: true },
      { name: "📞 Telefon", value: data.phone ?? "Nicht angegeben", inline: true },
      { name: "🏠 Service", value: data.service, inline: false },
    ],
    timestamp: new Date().toISOString(),
  };

  if (data.message) {
    embed.fields.push({
      name: "💬 Nachricht",
      value: data.message.length > 1024 ? data.message.slice(0, 1021) + "..." : data.message,
      inline: false,
    });
  }

  // send to Discord
  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: "📋 **Neue Kontaktanfrage eingegangen!**",
      embeds: [embed],
    }),
  });

  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
}
