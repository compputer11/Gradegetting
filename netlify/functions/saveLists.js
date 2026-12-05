const { getStore, connectLambda } = require("@netlify/blobs");
const ADMIN_PASSWORD = "jx2026"; //改密码在这里修改字符串

exports.handler = connectLambda(async (event, context) => {
  const store = getStore("exam-query-records");

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, msg: "method error" })
    };
  }

  const body = JSON.parse(event.body);
  if (body.password !== ADMIN_PASSWORD) {
    return {
      statusCode: 403,
      body: JSON.stringify({ ok: false, msg: "密码错误" })
    };
  }

  await store.setJSON("name-filter-lists", {
    whiteSurnames: body.whiteSurnames,
    forbiddenNames: body.forbiddenNames,
    historicalFigures: body.historicalFigures
  });

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ok: true })
  };
});
