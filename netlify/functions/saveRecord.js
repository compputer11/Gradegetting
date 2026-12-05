import { getStore } from "@netlify/blobs";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req) {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, msg: "仅支持POST" }), {
      status:405,
      headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}
    })
  }

  try {
    const body = await req.json();
    const { name, idCard } = body;

    if(!name || !idCard){
      return new Response(JSON.stringify({ok:false,msg:"参数缺失"}),{
        status:400,
        headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}
      })
    }

    const store = getStore({ name:"exam‑query‑records", consistency:"strong" });
    const recordId = uuidv4();
    const recordData = {
      recordId,
      name,
      idCard,
      submitAt: new Date().toISOString()
    };

    await store.setJSON(recordId, recordData);

    return new Response(JSON.stringify({ ok:true, recordId }),{
      status:200,
      headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}
    })

  } catch(err){
    console.error(err);
    return new Response(JSON.stringify({ok:false,msg:"服务异常"}),{
      status:500,
      headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}
    })
  }
}
