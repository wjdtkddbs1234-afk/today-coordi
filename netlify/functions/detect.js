exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { imageBase64 } = JSON.parse(event.body || "{}");
    const modelUrl =
      "https://serverless.roboflow.com/s-workspace-34tyt/fashion-nh7cx-1i9cn-1-rfdetr-small-t1?api_key=rf_ZfzJFFmsHYeeFdYDsY0PKZ5R4hm1";

    const res = await fetch(modelUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: imageBase64
    });

    const text = await res.text();
    return {
      statusCode: res.status,
      headers: { "Content-Type": "application/json" },
      body: text
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};