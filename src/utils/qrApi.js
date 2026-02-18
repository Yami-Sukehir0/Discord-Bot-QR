// -------------- Main Code for Url Generation --------------
function buildQrUrl({ text, size, color }) {
  //base url
  const baseUrl = "https://quickchart.io/qr";
  // const baseUrl = "https://chart.googleapis.com/chart";
  // const baseUrl = "https://api.qrserver.com/v1/create-qr-code/";
  //Url encode the text
  const encodedText = encodeURIComponent(text);

  //parameters for the url
  const params = new URLSearchParams();
  params.set("text", encodedText);
  params.set("size", size);
  params.set("foregroundColor", `#${color}`);

  // params.set("size", `${size}x${size}`);
  // params.set("data", text);
  // params.set("color", color);
  // // params.set("cht", "qr");
  // params.set("chs", `${size}x${size}`);
  // params.set("chco", color);
  // params.set("chl", text); // IMPORTANT: raw text here

  return `${baseUrl}?${params.toString()}`;
}

// -------------- Downloading the image buffer --------------
//Buffer is a way to handle binary data in Node.js
async function downloadImageBuffer(url) {
  const response = await fetch(url);

  // Check if the response is OK
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `QR Api failed:${response.status} ${response.statusText} ${text}`
    );
  }

  //get the content type
  const contentType = response.headers.get("content-type") || " ";
  //sanity check for image in the content
  if (!contentType.includes("image")) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Expected image but got :${contentType}.Body:${body.slice(0, 200)}`
    );
  }

  const arr = await response.arrayBuffer(); // Read response as binary data
  return Buffer.from(arr); // Convert binary data to Buffer
}

module.exports = {
  buildQrUrl,
  downloadImageBuffer,
};
