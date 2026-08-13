import { createFileRoute } from "@tanstack/react-router";
import nodemailer from "nodemailer";

const GMAIL_USER = process.env["GMAIL_USER"];
const GMAIL_APP_PASSWORD = process.env["GMAIL_APP_PASSWORD"];

const transporter =
  GMAIL_USER && GMAIL_APP_PASSWORD
    ? nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: GMAIL_USER,
          pass: GMAIL_APP_PASSWORD,
        },
      })
    : null;

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();

          const name = String(body.name ?? "").trim();
          const email = String(body.email ?? "").trim();
          const message = String(body.message ?? "").trim();

          // Basic validation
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
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailPattern.test(email)) {
            return Response.json(
              {
                success: false,
                message: "Please enter a valid email address.",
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

          if (!transporter || !GMAIL_USER) {
            console.error("Email server is not configured.");

            return Response.json(
              {
                success: false,
                message: "Email service is not configured.",
              },
              { status: 500 },
            );
          }

          await transporter.sendMail({
            from: GMAIL_USER,
            to: GMAIL_USER,
            replyTo: email,
            subject: `New portfolio message from ${name}`,
            text: `
New message received from your portfolio.

Name:
${name}

Email:
${email}

Message:
${message}

--------------------------------
Sent from Sunny Verma's Portfolio
            `.trim(),
          });

          console.log(`Portfolio message sent from ${email}`);

          return Response.json({
            success: true,
            message: "Message sent successfully.",
          });
        } catch (error) {
          console.error("Contact form error:", error);

          return Response.json(
            {
              success: false,
              message: "Unable to send your message right now.",
            },
            { status: 500 },
          );
        }
      },
    },
  },
});