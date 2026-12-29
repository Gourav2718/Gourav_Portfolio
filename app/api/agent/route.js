// Ye placeholder API route hai; baad me yahan real AI service connect hogi.
// API key ko .env.local me rakhein, source code me nahi.
export async function POST() {
  return Response.json({ message: "The AI agent API is not connected yet. The portfolio chat currently uses local replies." }, { status: 501 });
}
