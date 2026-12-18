export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed"
    });
  }

  try {
    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          "Authorization": Bearer ${process.env.RESEND_API_KEY},
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "StayNest <onboarding@resend.dev>",
          to: ["staynest12p@gmail.com"],
          subject: "New StayNest Website Visitor!",
          html: `
            <h2>New StayNest Visitor!</h2>
            <p>Someone just visited your website.</p>
            <p>Page: ${String(req.body?.page || "StayNest").replace(/[&<>"']/g, "")}</p>
            <p>Time: ${new Date().toUTCString()}</p>
          `
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        message: "Email could not be sent",
        error: data
      });
    }

    return res.status(200).json({
      message: "Visitor notification sent"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong"
    });
  }
}