import { getStore, connectLambda } from "@netlify/blobs";

export async function handler(event, context) {
  connectLambda({ event, context });
  const store = getStore("exam-query-records");

  let list = await store.get("records", { type: "json" });
  if (!list) list = [];

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=\"records.json\""
    },
    body: JSON.stringify(list, null, 2)
  };
}
