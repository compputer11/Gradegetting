import { getStore } from "@netlify/blobs";

export async function handler(event, context) {
  const store = getStore("exam-query-records");

  // 这里改成 get + {type:"json"}，替代原来的 getJSON
  let list = await store.get("records", { type: "json" });

  // 如果还没有任何数据，返回空数组
  if (!list) {
    list = [];
  }

  return new Response(JSON.stringify(list, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=\"records.json\""
    }
  });
}
