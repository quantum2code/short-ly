const CHARS =
  "abcdefghijklmnopqrstuvwxyz" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "0123456789";
export const encodeBase62 = (num) => {
  if (num === 0) return CHARS[0];
  let encoding = "";
  while (num > 0) {
    const remainder = num % 62;
    num = Math.floor(num / 62);
    encoding = CHARS[remainder] + encoding;
  }
  return encoding;
};
