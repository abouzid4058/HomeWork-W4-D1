// Create function to generate random code
function makeCode() {
  var code = "";
  var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  for (var i = 0; i < 8; i++) {
    var char = str.charAt(Math.floor(Math.random() * str.length));
    code += char;
  }

  return code;
}

// Display the code on the page
document.getElementById("codes").innerHTML = makeCode();

// Disable the submit button
function disableSubmit() {
  document.getElementById("submit").disabled = true;
}
disableSubmit();
