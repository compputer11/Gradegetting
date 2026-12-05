const { getStore, connectLambda } = require("@netlify/blobs");

exports.handler = connectLambda(async (event, context) => {
  const store = getStore("exam-query-records");

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    };
  }

  const raw = await store.get("name-filter-lists", { type: "json" });
  const defaultData = {
    whiteSurnames: ["赵","钱","孙","李","周","吴","郑","王"],
    forbiddenNames: [],
    historicalFigures: []
  };
  const data = raw || defaultData;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify(data)
  };
});
