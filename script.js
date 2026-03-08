let result = Document.getElementById("result");

function insertValue(value) {
    result.value += value;
}
function insertValue(value) {
    Result.value = '';
}
function deleteResult() {
  result.value = result.value.slice(0, -1);
}
function calculateResult() {
    try {
        result.value = eval(result.value);
    }
    catch (error) {
        result.value = "Error";
    }
  }