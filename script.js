function validateForm() {
  let name = document.forms["regForm"]["name"].value;
  let email = document.forms["regForm"]["email"].value;
  let phone = document.forms["regForm"]["phone"].value;
  if (name == "" || email == "" || phone == "") {
    alert("All fields must be filled out!");
    return false;
  }
}
