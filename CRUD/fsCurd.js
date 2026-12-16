const fs = require("fs");

// ---path is not using in this file----
// const path = require('path');

// ----------create file------------
// fs.writeFileSync("nonveg.txt", "this is a fruit");

// --------delete file----------
// fs.unlinkSync("files/banana.txt");

// ----------read file-----------

// const data = fs.readFileSync('/files/apple.txt',"utf-8");
// console.log(data);

// -----------update file------------
// fs.appendFileSync("files/apple.txt", "and this is good for health");

// ---------input by terminal-----------

// console.log(process.argv[2]);
// const data = fs.readFileSync('nonveg.txt',"utf-8");
// console.log(data);

// --------write-----------
const operation = process.argv[2];
if (operation == "write") {
  const name = process.argv[3];
  const content = process.argv[4];
  const fullName = "files/" + name + ".txt";

  fs.writeFileSync(fullName, content);
}
// --------read-----------
 else if (operation == "read") {
  const name = process.argv[3];
  const fullName = "files/" + name + ".txt";
  let data = fs.readFileSync(fullName, "utf-8");
  console.log(data);
} 
// --------update-----------
else if (operation == "update") {
  const name = process.argv[3];
  const content = process.argv[4];
  const fullName = "files/" + name + ".txt";

  let data = fs.appendFileSync(fullName, content);
  console.log(data);
}
// --------delete-----------
else if (operation == "delete") {
  const name = process.argv[3];
  const fullName = "files/" + name + ".txt";
  fs.unlinkSync(fullName);
}
// ------search--------
else {
    console.log("invalid operation");
}