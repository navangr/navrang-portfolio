// Vercel Node.js serverless function for the website contact form.
// Configure RESEND_API_KEY as a Production environment variable and
// verify the sending domain/address in Resend before email delivery is enabled.

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const origin = req.headers.origin;
  const host = req.headers.host || "";
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (parsed.host !== host && !parsed.hostname.endsWith(".vercel.app")) {
        return res.status(403).json({ error: "Request origin not allowed." });
      }
    } catch {
      return res.status(403).json({ error: "Invalid request origin." });
    }
  }

  const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  if (body.company) return res.status(200).json({ message: "Thank you. Your message has been submitted." });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (name.length < 2 || name.length > 100) return res.status(400).json({ error: "Enter a name between 2 and 100 characters." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return res.status(400).json({ error: "Enter a valid email address." });
  if (subject.length < 2 || subject.length > 150) return res.status(400).json({ error: "Enter a subject between 2 and 150 characters." });
  if (message.length < 10 || message.length > 5000) return res.status(400).json({ error: "Enter a message between 10 and 5,000 characters." });

  if (!process.env.RESEND_API_KEY) {
    return res.status(503).json({
      error: "The contact form is not yet connected to email delivery. Please email solankijayesh@gmail.com directly."
    });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + process.env.RESEND_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Website Contact <onboarding@resend.dev>",
        to: ["solankijayesh@gmail.com"],
        reply_to: email,
        subject: "Website enquiry: " + subject,
        text: "New website contact message\n\nName: " + name + "\nEmail: " + email + "\nSubject: " + subject + "\n\nMessage:\n" + message
      })
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Email provider returned an error:", response.status, result && result.message);
      return res.status(502).json({ error: "Email delivery failed. Please try again or email directly." });
    }
    return res.status(200).json({ message: "Thank you. Your message has been sent successfully." });
  } catch (error) {
    console.error("Contact delivery error:", error && error.message);
    return res.status(502).json({ error: "Unable to send your message right now. Please email directly." });
  }
};
