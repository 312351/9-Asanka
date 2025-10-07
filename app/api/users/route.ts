import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { fullname, email, username, password, birth_date } = await request.json();

    const user = await prisma.user.create({
      data: {
        fullname,
        email,
        username,
        password,
        birth_date: new Date(birth_date), // konversi string ke Date
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json({ error: "Gagal menambahkan user" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const users = await prisma.user.findMany();
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json({ error: "Gagal mengambil data" }, { status: 500 });
  }
}
