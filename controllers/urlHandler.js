import z from "zod";
import { Url } from "../db/schema.js";

const urlSchema = z.object({
  longUrl: z.string().max(200),
});

export const urlShortenHandler = async (req, res) => {
  const request = z.parse(urlSchema, req.body);
  const newUrlEntry = new Url({
    original_url: request.longUrl,
  });

  const savedUrl = await Url.insertOne(newUrlEntry);

  res.status(200).json({ success: true, save: savedUrl });
};

export const urlRedirectHandler = async (req, res) => {
  const shortUrl = req.params.shortUrl;
  console.log(shortUrl);

  const longUrl = await Url.findOne({ short_url: shortUrl });

  res.redirect(`${longUrl.original_url}`);
};
