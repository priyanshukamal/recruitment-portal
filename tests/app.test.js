const fs = require("fs");

function checkFile(filePath) {

    if (!fs.existsSync(filePath)) {
        throw new Error(`${filePath} not found`);
    }

    console.log(`PASS: ${filePath} exists`);
}

try {

    checkFile("index.html");
    checkFile("css/style.css");
    checkFile("js/app.js");
    // checkFile("abc.js");


    console.log("All tests passed");

} catch (error) {

    console.error(error.message);

    process.exit(1);

}
