import { getStore, connectLambda } from "@netlify/blobs";

export async function handler(event, context) {
  connectLambda(event);
  const store = getStore("exam-query-records");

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

  let list = await store.get("records", { type: "json" });
  if (!list) list = [];

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=\"records.json\"",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify(list, null, 2)
  };
}
