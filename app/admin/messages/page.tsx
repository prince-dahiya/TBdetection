import fs from "fs";
import path from "path";
import ClientGuard from "./clientGuard";
import MessagesClient from "./MessagesClient";

export default function AdminMessagesPage() {
  const filePath = path.join(process.cwd(), "data", "messages.json");

  let messages: any[] = [];
  try {
    messages = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    messages = [];
  }

  return (
    <ClientGuard>
      <div className="min-h-screen pt-32 px-6 bg-gradient-to-b from-white to-blue-50 text-gray-900">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6 border text-gray-900">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            Contact Messages
          </h1>

          <MessagesClient messages={messages} />
        </div>
      </div>
    </ClientGuard>
  );
}
