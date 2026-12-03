
import { NextResponse } from "next/server";
import { sendInvitationEmail } from "@/src/lib/email/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("[Invitation API] Request received:", {
      email: body.email,
      shopName: body.shopName,
      hasLink: !!body.invitationLink,
    });

    const result = await sendInvitationEmail({
      email: body.email,
      shopName: body.shopName,
      invitationLink: body.invitationLink,
    });

    console.log("[Invitation API] Email sent:", result);

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("[Invitation API ERROR]", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      },
      { status: 500 }
    );
  }
}
