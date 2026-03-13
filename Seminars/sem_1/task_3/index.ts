type ProcessableValue = string | number | boolean;

function processValue(value: ProcessableValue): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value ** 2;
  }

  return !value;
}

console.log(processValue("typescript"));
console.log(processValue(7));
console.log(processValue(true));
