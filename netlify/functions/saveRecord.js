import { getStore, connectLambda } from "@netlify/blobs";

export async function handler(event, context) {
  connectLambda({ event, context });
  const store = getStore("exam-query-records");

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
    body: JSON.stringify({ ok: true })
  };
}
