interface DiscordEmbedField {
  name: string;
  value: string;
  inline?: boolean;
}

interface DiscordEmbed {
  title?: string;
  description?: string;
  color?: number;
  fields?: DiscordEmbedField[];
  timestamp?: string;
}

interface DiscordWebhookPayload {
  content?: string;
  embeds?: DiscordEmbed[];
}

export interface ContactSubmission {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service: string;
  message?: string;
}

/**
 * Sends a Discord webhook notification for a contact submission
 */
export async function sendDiscordNotification(
  webhookUrl: string,
  submission: ContactSubmission
): Promise<boolean> {
  try {
    console.log("[Discord] Sending notification...", submission);

    const embed: DiscordEmbed = {
      title: "🎨 Neue Kontaktanfrage - IGM Malerei",
      color: 0xDC2626, // Brand red color
      fields: [
        { name: "👤 Name", value: `${submission.firstName} ${submission.lastName}`, inline: true },
        { name: "📧 E-Mail", value: submission.email, inline: true },
        { name: "📞 Telefon", value: submission.phone ?? "Nicht angegeben", inline: true },
        { name: "🏠 Service", value: submission.service, inline: false },
      ],
      timestamp: new Date().toISOString(),
    };

    if (submission.message) {
      embed.fields!.push({
        name: "💬 Nachricht",
        value: submission.message.length > 1024
          ? submission.message.slice(0, 1021) + "..."
          : submission.message,
        inline: false,
      });
    }

    const payload: DiscordWebhookPayload = {
      content: "📋 **Neue Kontaktanfrage eingegangen!**",
      embeds: [embed],
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("[Discord] Webhook error:", response.status, text);
      return false;
    }

    console.log("[Discord] Notification sent successfully");
    return true;
  } catch (err) {
    console.error("[Discord] Exception sending webhook:", err);
    return false;
  }
}
