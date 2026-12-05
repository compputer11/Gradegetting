import { getStore } from "@netlify/blobs";

export default async function handler(req) {
  const store = getStore({ name:"exam‑query‑records", consistency:"strong" });
  const { blobs } = await store.list();
  const allRecords = [];

  for(const item of blobs){
    const record = await store.getJSON(item.key);
    if(record) allRecords.push(record);
  }

  return new Response(JSON.stringify(allRecords, null, 2), {
    headers: {
      "Content-Type":"application/json",
      "Content-Disposition": 'attachment; filename="records.json"'
    }
  })
}
