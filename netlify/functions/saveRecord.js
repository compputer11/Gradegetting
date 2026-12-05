import { getStore, connectLambda } from "@netlify/blobs";

export async function handler(event, context) {
  connectLambda(event);
  const store = getStore("exam-query-records");

  // 处理预检OPTIONS跨域
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST,GET,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  let list = await store.get("records", { type: "json" });
  if (!list) list = [];

  const body = JSON.parse(event.body);
  list.push({
    name: body.name,
    idcard: body.idcard,
    time: new Date().toLocaleString()
  });

  await store.setJSON("records", list);

  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({ ok: true })
  };
}
