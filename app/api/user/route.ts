import { NextResponse } from "next/server";

export async function GET() {
  const user = {
    id: "1",
    name: "Mudassir",
    email: "mudassir@gmail.com",
  };

  const token = "mock-token-123";

  return NextResponse.json({ user, token });
}
