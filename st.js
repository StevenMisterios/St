const fs = require("fs")
const interpreter = require("./src/interpreter")

function run(){

 const file = process.argv[2]

 if(!file){
  console.log("Use: st archivo.st")
  return
 }

 const code = fs.readFileSync(file,"utf8")

 interpreter.execute(code)

}

module.exports = run