const readline = require("readline");
const crypto = require("crypto");

const PASSWORD_HASH = "b988b5837c24ad1987f31266e0246b0fdaaf7948714cfa2a9f7757c52977ff14";

function xorText(text, password) {
  const data = Buffer.from(text, "utf8");
  const key = Buffer.from(password, "utf8");
  return Buffer.from(data.map((byte, index) => byte ^ key[index % key.length]));
}

function encryptText(text, password) {
  return xorText(text, password.toLowerCase()).toString("base64");
}

function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Enter password: ", (enteredPassword) => {
    const normalizedPassword = enteredPassword.toLowerCase();
    const passwordHash = crypto
      .createHash("sha256")
      .update(normalizedPassword)
      .digest("hex");

    if (passwordHash !== PASSWORD_HASH) {
      console.log("Access denied.");
      rl.close();
      return;
    }

    rl.question("Enter text to encrypt: ", (text) => {
      console.log("Encrypted text:");
      console.log(xorText(text, normalizedPassword).toString("base64"));
      rl.close();
    });
  });
}

if (require.main === module) {
  main();
}

module.exports = { encryptText };
