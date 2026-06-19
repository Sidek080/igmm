export async function onRequestPost(context: any) {
  const { firstName, lastName, email, phone, service, message } = await context.request.json();
  const webhookUrl = context.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    return Response.json({ success: false, message: "Webhook not configured" }, { status: 500 });
  }

  const embed = {
    title: "🎨 Neue Kontaktanfrage - IGM Malerei",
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
