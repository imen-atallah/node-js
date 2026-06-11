const fs = require("fs");

const welcomeFile = "welcome.txt";
const helloFile = "hello.txt";

// Create welcome.txt with a single line
fs.writeFileSync(welcomeFile, "Hello Node\n", "utf8");
console.log(`${welcomeFile} created.`);

// Read hello.txt and print its contents
fs.readFile(helloFile, "utf8", (err, data) => {
  if (err) {
    console.error(`Error reading ${helloFile}:`, err.message);
    return;
  }
  console.log(`Contents of ${helloFile}:`);
  console.log(data);
});
