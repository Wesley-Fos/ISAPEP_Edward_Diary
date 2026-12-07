const readline = require("readline");
const crypto = require("crypto");

const PASSWORD_HASH = "b988b5837c24ad1987f31266e0246b0fdaaf7948714cfa2a9f7757c52977ff14";

function xorText(encrypted, password) {
  const key = Buffer.from(password, "utf8");
  return Buffer.from(encrypted.map((byte, index) => byte ^ key[index % key.length]));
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

    const promptForText = () => {
      rl.question("Enter text to decrypt (or 'exit' to quit): ", (encryptedText) => {
        const trimmedText = encryptedText.trim();
        if (trimmedText.toLowerCase() === "exit") {
          rl.close();
          return;
        }

        try {
          const encrypted = Buffer.from(trimmedText, "base64");
          console.log("Decrypted text:");
          console.log(xorText(encrypted, normalizedPassword).toString("utf8"));
        } catch {
          console.log("Invalid encrypted text.");
        }
        promptForText();
      });
    };

    promptForText();
  });
}

main();
