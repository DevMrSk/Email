const express = require("express");
const app = express();
const dotenv = require("dotenv");
const users = require('./users.json');
const nodemailer = require("nodemailer");
const sleep = ms => new Promise(res => setTimeout(res, ms));
dotenv.config();

app.use(express.json())
app.get('/', (req, res) => {
    res.send({
        "message": `Server is running. by ${process.env.NAME}`
    })
}
)
app.listen(process.env.PORT, () => {
    console.log("Server is running on 3000.");
}
)
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});


async function sendmail() {
    for(const user of users){
    const name = user.name.split(" ")[0];
    const email = user.gmail;
    try {
        const info = await transporter.sendMail({
            from: process.env.FROM, // sender address
            to: email, // list of recipients
            subject: "Regarding Internal Hackathon 2026", // subject line
            html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hackathon Team Application</title>
</head>

<body style="margin:0; padding:0; background-color:#f5f7fb; font-family:Arial, Helvetica, sans-serif; color:#1f2937;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f7fb; padding:40px 16px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0"
          style="max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 16px rgba(0,0,0,0.06);">

          <!-- Header -->
          <tr>
            <td style="background:#4f46e5; padding:28px 32px; text-align:center;">
              <h1 style="margin:0; color:#ffffff; font-size:24px;">
                Hackathon Team Selection
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:36px 32px;">

              <p style="margin:0 0 18px; font-size:16px; line-height:1.6;">
                Hi <strong>${name}</strong>,
              </p>

              <p style="margin:0 0 18px; font-size:16px; line-height:1.6;">
                Thank you so much for your interest in being part of our hackathon team.
                We truly appreciate the time, enthusiasm, and effort you put into the
                selection process.
              </p>

              <p style="margin:0 0 18px; font-size:16px; line-height:1.6;">
                After carefully reviewing all the applications, <strong style="color: #4f46e5;"> we’re sorry to let you
                know that we won’t be able to include you in the team for this hackathon.</strong>
              </p>

              <div style="background:#f8fafc; border-left:4px solid #4f46e5; padding:16px 18px; margin:24px 0;">
                <p style="margin:0; font-size:15px; line-height:1.6; color:#475569;">
                  This decision was difficult, especially because we received many
                  strong applications. Please don't take this outcome as a reflection
                  of your abilities or potential.
                </p>
              </div>

              <p style="margin:0 0 18px; font-size:16px; line-height:1.6;">
                We genuinely hope you’ll continue participating, building, and sharing
                your ideas. There will be more opportunities to collaborate in the
                future, and we’d be very happy to see you involved.
              </p>

              <p style="margin:0 0 24px; font-size:16px; line-height:1.6;">
                Thank you once again for your interest and for being part of the
                hackathon community. We wish you all the very best for your upcoming
                projects and challenges!
              </p>

              <p style="margin:0; font-size:16px; line-height:1.6;">
                Warm regards,<br />
                <strong> codeVerse Team </strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc; padding:20px 32px; text-align:center;">
              <p style="margin:0; font-size:13px; color:#94a3b8;">
                Keep Vibing, Keep Coding 💙
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>
`
        });

        console.log("Message sent: %s", info.messageId);
        // Preview URL is only available when using an Ethereal test account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
        console.error("Error while sending mail:", err);
    }

    await sleep(20000);

}
}

sendmail();

