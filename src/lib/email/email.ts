import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendInvitationEmail = async ({
  email,
  shopName,
  invitationLink,
}: {
  email: string;
  shopName: string;
  invitationLink: string;
}) => {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: email,
    subject: `You've been invited to join ${shopName}`,
    html: `
      <h2>Shop Invitation</h2>
      <p>You have been invited to join ${shopName}.</p>
      <p>Click below to accept your invitation.</p>
      <a href="${invitationLink}">
        Accept Invitation
      </a>
    `,
  });

  if (error) {
    console.error("[Resend Error]", error);
    throw new Error(error.message);
  }

  return data;
};