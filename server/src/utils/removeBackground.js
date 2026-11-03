import axios from "axios";

export async function removeBackground(imageUrl) {
  const response = await axios.post(
    "https://api.remove.bg/v1.0/removebg",
    { image_url: imageUrl, size: "auto", crop: true },
    {
      headers: { "X-Api-Key": process.env.REMOVE_BG_API_KEY },
      responseType: "arraybuffer",
    },
  );

  const base64Image = Buffer.from(response.data).toString("base64");

  return `data:image/png;base64,${base64Image}`;
}
