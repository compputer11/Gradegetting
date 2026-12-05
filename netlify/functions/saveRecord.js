import { getStore } from "@netlify/blobs";

export default async function handler(req) {
  const store = getStore("exam-query-records");
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }
  if (req.method !== "POST") {
    return Response.json({ err: "仅支持POST" }, { status: 405 });
  }
  const body = await req.json();
  let list = await store.get("records", { type: "json" }) || [];
  // 这里改为 body.idCard 和前端保持一致（大写C）
  list.push({
    name: body.name,
    idcard: body.idCard,
    time: new Date().toLocaleString()
  });
  await store.setJSON("records", list);
  return Response.json({ ok: true });
}
