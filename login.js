let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
}
else if (username !== "admin" && password === "12345") {
    console.log("Incorrect Username");
}
else if (username === "admin" && password !== "12345") {
    console.log("Incorrect Password");
}
else {
    console.log("Username and Password both are incorrect");
}