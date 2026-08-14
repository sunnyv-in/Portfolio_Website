import { createFileRoute } from "@tanstack/react-router";
import nodemailer from "nodemailer";

// -----------------------------
// RATE LIMITING
// -----------------------------

const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const rateLimit = new Map<
  string,
  {
    count: number;
    resetAt: number;
  }
>();

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          // -----------------------------
          // RATE LIMIT CHECK
          // -----------------------------

          const forwardedFor = request.headers.get("x-forwarded-for");
          const cloudflareIP = request.headers.get("CF-Connecting-IP");

          const ip =
            cloudflareIP ??
            forwardedFor?.split(",")[0]?.trim() ??
            "unknown";

          const now = Date.now();
          const existing = rateLimit.get(ip);

          if (existing && now < existing.resetAt) {
            if (existing.count >= MAX_REQUESTS) {
              const retryAfter = Math.ceil(
                (existing.resetAt - now) / 1000,
              );

              return Response.json(
                {
                  success: false,
                  message:
                    "Too many messages. Please try again later.",
                },
                {
                  status: 429,
                  headers: {
                    "Retry-After": String(retryAfter),
                  },
                },
              );
            }

            existing.count += 1;
          } else {
            rateLimit.set(ip, {
              count: 1,
              resetAt: now + RATE_LIMIT_WINDOW,
            });
          }

          // -----------------------------
          // READ ENVIRONMENT VARIABLES
          // -----------------------------
          // IMPORTANT:
          // Read these inside the request handler.
          // This is required for Cloudflare/edge runtimes.

          const GMAIL_USER = process.env["GMAIL_USER"];
          const GMAIL_APP_PASSWORD =
            process.env["GMAIL_APP_PASSWORD"];

          // -----------------------------
          // EMAIL CONFIGURATION
          // -----------------------------

          if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
            console.error("Email server is not configured.");

            return Response.json(
              {
                success: false,
                message: "Email service is not configured.",
              },
              { status: 500 },
            );
          }

          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: GMAIL_USER,
              pass: GMAIL_APP_PASSWORD,
            },
          });

          // -----------------------------
          // READ REQUEST
          // -----------------------------

          const body = await request.json();

          const name = String(body.name ?? "").trim();
          const email = String(body.email ?? "").trim();
          const message = String(body.message ?? "").trim();

          // -----------------------------
          // VALIDATION
          // -----------------------------

          if (!name || !email || !message) {
            return Response.json(
              {
                success: false,
                message: "Please complete all fields.",
              },
              { status: 400 },
            );
          }

          // Basic email validation
          const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailPattern.test(email)) {
            return Response.json(
              {
                success: false,
                message:
                  "Please enter a valid email address.",
              },
              { status: 400 },
            );
          }

          // Prevent excessively large submissions
          if (name.length > 100) {
            return Response.json(
              {
                success: false,
                message: "Name is too long.",
              },
              { status: 400 },
            );
          }

          if (email.length > 254) {
            return Response.json(
              {
                success: false,
                message: "Email address is too long.",
              },
              { status: 400 },
            );
          }

          if (message.length > 5000) {
            return Response.json(
              {
                success: false,
                message: "Message is too long.",
              },
              { status: 400 },
            );
          }

          // -----------------------------
          // HTML ESCAPING
          // -----------------------------

          const escapeHtml = (value: string) =>
            value
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");

          const safeName = escapeHtml(name);
          const safeEmail = escapeHtml(email);
          const safeMessage = escapeHtml(message).replace(
            /\n/g,
            "<br>",
          );

          // -----------------------------
          // PLAIN TEXT FALLBACK
          // -----------------------------

          const text = `
New portfolio message from ${name}

Name:
${name}

Email:
${email}

Message:
${message}

------------------------------
Sent from Sunny Verma's Portfolio
          `.trim();

          // -----------------------------
          // HTML EMAIL
          // -----------------------------

          const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Message</title>
</head>

<body
  style="
    margin:0;
    padding:0;
    background-color:#090b08;
    font-family:Arial,Helvetica,sans-serif;
    color:#e8ebe5;
  "
>
  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      width:100%;
      margin:0;
      padding:0;
      background-color:#090b08;
    "
  >
    <tr>
      <td align="center" style="padding:40px 15px;">

        <!-- MAIN CONTAINER -->

        <table
          width="600"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            width:100%;
            max-width:600px;
            background-color:#111510;
            border:1px solid #30382b;
            border-radius:16px;
            overflow:hidden;
          "
        >

          <!-- HEADER -->

          <tr>
            <td
              style="
                padding:28px 32px;
                background-color:#161b12;
                border-bottom:1px solid #30382b;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>

                  <td
                    style="
                      font-size:20px;
                      font-weight:700;
                      letter-spacing:2px;
                      color:#f0f3ec;
                    "
                  >
                    SUNNY VERMA
                  </td>

                  <td
                    align="right"
                    style="
                      font-size:11px;
                      font-weight:700;
                      letter-spacing:2px;
                      color:#a8d600;
                    "
                  >
                    PORTFOLIO
                  </td>

                </tr>
              </table>

            </td>
          </tr>

          <!-- GREEN ACCENT -->

          <tr>
            <td
              style="
                height:4px;
                background-color:#a8d600;
                font-size:0;
                line-height:0;
              "
            >
              &nbsp;
            </td>
          </tr>

          <!-- CONTENT -->

          <tr>
            <td style="padding:36px 32px 32px 32px;">

              <!-- LABEL -->

              <div
                style="
                  font-size:11px;
                  font-weight:700;
                  letter-spacing:2px;
                  color:#a8d600;
                  margin-bottom:12px;
                "
              >
                NEW CONTACT MESSAGE
              </div>

              <!-- TITLE -->

              <div
                style="
                  font-size:28px;
                  line-height:36px;
                  font-weight:700;
                  color:#f2f4ee;
                  margin-bottom:10px;
                "
              >
                Someone reached out.
              </div>

              <div
                style="
                  font-size:14px;
                  line-height:22px;
                  color:#8f968b;
                  margin-bottom:30px;
                "
              >
                A new message was submitted through your
                portfolio contact form.
              </div>

              <!-- SENDER CARD -->

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width:100%;
                  background-color:#171c14;
                  border:1px solid #30382b;
                  border-radius:10px;
                "
              >
                <tr>
                  <td style="padding:22px;">

                    <!-- NAME -->

                    <div
                      style="
                        font-size:10px;
                        font-weight:700;
                        letter-spacing:2px;
                        color:#7e8679;
                        margin-bottom:7px;
                      "
                    >
                      FROM
                    </div>

                    <div
                      style="
                        font-size:17px;
                        font-weight:600;
                        color:#f0f3ec;
                        margin-bottom:20px;
                      "
                    >
                      ${safeName}
                    </div>

                    <!-- EMAIL -->

                    <div
                      style="
                        font-size:10px;
                        font-weight:700;
                        letter-spacing:2px;
                        color:#7e8679;
                        margin-bottom:7px;
                      "
                    >
                      EMAIL
                    </div>

                    <a
                      href="mailto:${safeEmail}"
                      style="
                        font-size:15px;
                        color:#a8d600;
                        text-decoration:none;
                        word-break:break-all;
                      "
                    >
                      ${safeEmail}
                    </a>

                  </td>
                </tr>
              </table>

              <!-- MESSAGE -->

              <div
                style="
                  margin-top:28px;
                  font-size:10px;
                  font-weight:700;
                  letter-spacing:2px;
                  color:#7e8679;
                  margin-bottom:10px;
                "
              >
                MESSAGE
              </div>

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width:100%;
                  background-color:#0d100c;
                  border-left:3px solid #a8d600;
                "
              >
                <tr>
                  <td
                    style="
                      padding:20px;
                      font-size:15px;
                      line-height:25px;
                      color:#d7dbd2;
                      word-break:break-word;
                    "
                  >
                    ${safeMessage}
                  </td>
                </tr>
              </table>

              <!-- REPLY BUTTON -->

              <table
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="margin-top:28px;"
              >
                <tr>
                  <td
                    style="
                      background-color:#a8d600;
                      border-radius:6px;
                    "
                  >
                    <a
                      href="mailto:${safeEmail}"
                      style="
                        display:inline-block;
                        padding:13px 20px;
                        font-size:12px;
                        font-weight:700;
                        letter-spacing:1px;
                        color:#101400;
                        text-decoration:none;
                      "
                    >
                      REPLY TO SENDER &nbsp; ↗
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->

          <tr>
            <td
              style="
                padding:22px 32px;
                background-color:#0d100c;
                border-top:1px solid #252b22;
              "
            >

              <div
                style="
                  font-size:12px;
                  line-height:20px;
                  color:#6f766b;
                "
              >
                Sent from Sunny Verma's Portfolio
              </div>

              <div
                style="
                  margin-top:5px;
                  font-size:11px;
                  color:#4f554d;
                "
              >
                © 2026 Sunny Verma
              </div>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>
          `.trim();

          // -----------------------------
          // SEND EMAIL
          // -----------------------------

          await transporter.sendMail({
            from: GMAIL_USER,
            to: GMAIL_USER,
            replyTo: email,
            subject: `New portfolio message from ${name}`,
            text,
            html,
          });

          console.log(
            `Portfolio message sent from ${email}`,
          );

          return Response.json({
            success: true,
            message: "Message sent successfully.",
          });
        } catch (error) {
          console.error(
            "Contact form error:",
            error,
          );

          return Response.json(
            {
              success: false,
              message:
                "Unable to send your message right now.",
            },
            { status: 500 },
          );
        }
      },
    },
  },
});