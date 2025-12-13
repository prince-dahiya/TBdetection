"use client";

export default function MessagesClient({ messages }: any) {
  async function deleteMessage(id: number) {
    await fetch("/api/admin/messages", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    location.reload();
  }

  async function updateStatus(id: number, status: string) {
    await fetch("/api/admin/messages", {
      method: "PUT",
      body: JSON.stringify({ id, status }),
    });
    location.reload();
  }

  if (messages.length === 0) {
    return <p className="text-gray-600">No messages found.</p>;
  }

  return (
    <div className="space-y-6">
      {messages.map((msg: any) => (
        <div
          key={msg.id}
          className="border rounded-xl p-4 bg-blue-50 space-y-2"
        >
          <p><strong>Name:</strong> {msg.name}</p>
          <p><strong>Email:</strong> {msg.email}</p>
          <p><strong>Message:</strong> {msg.message}</p>

          {/* STATUS DROPDOWN */}
          <div className="flex items-center gap-3 mt-2">
            <span className="font-semibold">Status:</span>
            <select
              value={msg.status}
              onChange={(e) => updateStatus(msg.id, e.target.value)}
              className="border rounded-lg px-3 py-1 bg-white text-gray-900"
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Completed</option>
            </select>
          </div>

          {/* DELETE */}
          <button
            onClick={() => deleteMessage(msg.id)}
            className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
