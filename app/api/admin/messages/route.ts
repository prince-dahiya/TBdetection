import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "messages.json");

// Helper to read messages
function readMessages() {
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]", "utf-8");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

// Helper to write messages
function writeMessages(messages: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(messages, null, 2), "utf-8");
}

export async function GET() {
  const messages = readMessages();
  return NextResponse.json(messages);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const messages = readMessages();
  body.id = Date.now(); // unique id
  body.status = "Pending";
  messages.push(body);
  writeMessages(messages);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  let messages = readMessages();
  messages = messages.filter((m: any) => m.id !== id);
  writeMessages(messages);
  return NextResponse.json({ success: true });
}

export async function PUT(req: NextRequest) {
  const { id, status } = await req.json();
  const messages = readMessages();
  const idx = messages.findIndex((m: any) => m.id === id);
  if (idx !== -1) messages[idx].status = status;
  writeMessages(messages);
  return NextResponse.json({ success: true });
}
