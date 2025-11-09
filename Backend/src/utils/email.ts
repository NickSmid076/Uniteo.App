import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const frontendUrl = (process.env.FRONTEND_URL || "https://uniteo.app").replace(/\/$/, "");
  const resetLink = `${frontendUrl}/reset?token=${token}`;

  const html = `
    <div style="font-family: system-ui, sans-serif; line-height: 1.5;">
      <h2>Reset your Uniteo password</h2>
      <p>Click below to set a new password:</p>
      <a href="${resetLink}" style="padding: 10px 20px; background: #111; color: #fff; border-radius: 6px; text-decoration: none;">Reset Password</a>
      <p>If you didn’t request this, ignore this email.</p>
    </div>
  `;

  await resend.emails.send({
    from: process.env.EMAIL_FROM || "Uniteo <no-reply@uniteo.app>",
    to: email,
    subject: "Reset your Uniteo password",
    html,
  });

  console.log(`📧 Sent password reset email to ${email}`);
};

export const sendEmailVerificationEmail = async (to: string, token: string) => {
  const FRONTEND_URL = process.env.FRONTEND_URL || "https://uniteo.app";
  const verifyLink = `${FRONTEND_URL}/verify?token=${token}`;

  const html = `
    <div style="font-family: system-ui, sans-serif;">
      <h2>Verify your Uniteo account</h2>
      <p>Click below to verify your email:</p>
      <a href="${verifyLink}" style="padding: 10px 20px; background: #111; color: #fff; border-radius: 6px; text-decoration: none;">Verify Email</a>
      <p>If you didn’t sign up for Uniteo, ignore this email.</p>
    </div>
  `;

  await resend.emails.send({
    from: process.env.EMAIL_FROM || "Uniteo <no-reply@uniteo.app>",
    to,
    subject: "Verify your Uniteo account",
    html,
  });

  console.log(`📧 Verification email sent to ${to}`);
};