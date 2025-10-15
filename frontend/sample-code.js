function processData(input) {
  console.log("Processing:", input)
  eval("console.log('Running dynamic code: ' + input)") // Bad: uses eval
  const data = input.split(",")
  for (let i = 0; i < data.length; i++) {
    console.log("Item:", data[i])
  }
  const fs = require("fs")
  fs.writeFileSync("output.txt", data.join("\n")) // No try/catch
  console.log("Data written to file.")
}

processData("apple,banana,carrot")
