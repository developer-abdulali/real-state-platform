const sendEmail = async (options) => {
  try {
    const brevoAPIKey = process.env.BREVO_API_KEY?.trim();

    if (!brevoAPIKey) {
      console.log("Missing BREVO_API_KEY");
      throw new Error("Missing Email API key");
    }

    const data = {
      sender: {
        name: "Real Estate Platform",
        email: process.env.USER_EMAIL,
      },
      to: [{ email: options.email }],
      subject: options.subject,
      htmlContent: options.message,
    };

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": brevoAPIKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      console.log("Email sent successfully", result.messageId);
    } else {
      console.error("Brevo API key error:", result);
      throw new Error(result.message || "Could not sent email");
    }
  } catch (error) {
    console.error("Brevo API key error:", error.message);
    throw new Error("Could not sent email");
  }
};

export default sendEmail;
