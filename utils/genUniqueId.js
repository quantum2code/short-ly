import { config } from "dotenv";
import { encodeBase62 } from "./encodeBase62.js";

config("/.env");
let sequence = 226;
const MACHINE_ID = parseInt(process.env["MACHINE_ID"]);
export const genUniqueId = () => {
  sequence++;
  const uniqueInt = MACHINE_ID * 10000 + sequence;
  const shortID = encodeBase62(uniqueInt);
  return shortID;
};
