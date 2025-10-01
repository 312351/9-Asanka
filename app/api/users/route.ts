import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const user = await prisma.user.create({
      data: {
        fullname: body.fullname,
        username: body.username,
        email: body.email,
        password: body.password,
        Birth_Date: body.birth_date
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
