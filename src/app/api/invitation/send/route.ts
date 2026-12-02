import { NextResponse } from "next/server";
import { sendInvitationEmail } from "@/src/lib/email/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { email, shopName, invitationLink } = body;

    if (!email || !shopName || !invitationLink) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await sendInvitationEmail({
      email,
      shopName,
      invitationLink,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("[send invitation]", error);

    return NextResponse.json(
      { error: "Failed to send invitation" },
      { status: 500 }
    );
  }
}