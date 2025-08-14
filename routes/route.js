import { Router } from "express";
import {
  urlRedirectHandler,
  urlShortenHandler,
} from "../controllers/urlHandler.js";

const router = Router();

router.post("/shorten", urlShortenHandler);
router.get("/:shortUrl", urlRedirectHandler);

export default router;
