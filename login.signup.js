const signup = (event) => {
  const userName = document.getElementById("name").value.trim();
  const signupEmail = document.getElementById("signup-email").value.trim();
  const signupPass = document.getElementById("signup-pass").value.trim();
  // console.log(event);
  event.preventDefault(); //page relod na ho jabi ye use kiya hai methode //
  if (userName === "") {
    return alert("Please Enter tha name:");
  }
  if (signupEmail === "" || signupPass === "") {
    return alert("Please complete all fields:");
  }
  let get_signup_customer_Data = JSON.parse(
    localStorage.getItem("signup-cus-data")
  );
  if (!get_signup_customer_Data) {
    get_signup_customer_Data = [];
  }
  let signup_customer_Data = {
    signupEmail: signupEmail,
    signupPass: signupPass,
  };
  get_signup_customer_Data.push(signup_customer_Data);
  localStorage.setItem(
    "signup-cus-data",
    JSON.stringify(get_signup_customer_Data)
  );
  localStorage.setItem("User", userName);
  alert("Successful Signup");
  window.location.href = "login.html";
};
// login password ki site hai
const login = (event) => {
  event.preventDefault(); // Prevent page reload

  const login_Email = document.getElementById("login-email").value;
  const login_Pass = document.getElementById("login-pass").value;
  let userName = localStorage.getItem("User");
  let get_signup_customer_Data = JSON.parse(
    localStorage.getItem("signup-cus-data")
  );
  if (!get_signup_customer_Data) {
    get_signup_customer_Data = [];
  }
  let matchedUser = get_signup_customer_Data.find((data) => {
    return data.signupEmail === login_Email && data.signupPass === login_Pass;
  });
  if (matchedUser) {
    alert(`Welcome ${userName}`);
    window.location.href = "resturent.view.html";
  } else {
    alert("Please go to Signup:");
  }
};
