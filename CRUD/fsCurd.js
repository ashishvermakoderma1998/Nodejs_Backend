const fs = require('fs');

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

const operation = process.argv[2];
if (operation == "write"){
    const name = process.argv[3];
    const content = process.argv[4];
    const fullName ="files/"+name+".txt";
   
     fs.writeFileSync(fullName, content);
   
}

