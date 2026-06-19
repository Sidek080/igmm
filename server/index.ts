import express from "express";
import path from "path";
import fs from "fs";
import fetch from "node-fetch"; // npm install node-fetch@3
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Discord webhook route
app.post("/api/contact", async (req, res) => {
  const { firstName, lastName, email, phone, service, message } = req.body;
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    return res.status(500).json({ success: false, message: "Webhook not configured" });
  }

  try {
    const embed = {
      title: "🎨 Neue Kontaktanfrage",
      color: 0xDC2626,
      fields: [
        { name: "Name", value: `${firstName} ${lastName}`, inline: true },
        { name: "Email", value: email, inline: true },
        { name: "Phone", value: phone || "Nicht angegeben", inline: true },
        { name: "Service", value: service, inline: false },
      ],
      timestamp: new Date().toISOString(),
    };

    if (message) {
      embed.fields.push({ name: "Message", value: message, inline: false });
    }

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "Neue Kontaktanfrage!", embeds: [embed] }),
    });

    res.json({ success: true, message: "Sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to send" });
  }
});

// Serve frontend
const distPath = path.resolve(__dirname, "public");
if (!fs.existsSync(distPath)) {
  console.error(`Build folder not found: ${distPath}`);
  process.exit(1);
}
app.use(express.static(distPath));
app.get("*", (_req, res) => res.sendFile(path.resolve(distPath, "index.html")));

app.listen(PORT, () => {
  console.log(`[express] Serving ${distPath} and /api/contact on port ${PORT}`);
});
