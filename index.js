import express from "express";
import cookieParser from "cookie-parser";
const app = express();

// middleware
app.use(cookieParser("mysecretKey123"));
app.get("/", (req, res) => {
  let home = "Home Page";
  //   const username = req.cookies.username;
  const username = req.signedCookies.username;

  if (!username) {
    res.send(`${home} : No Cookie Found`);
  }
  res.send(`${home}:Cookie Found : ${username}`);
});
app.get("/set-cookie", (req, res) => {
  res.cookie("username", "umar", {
    maxAge: 900000,
    httpOnly: true,
    signed: true,
  });
  res.send(`<h1>Cookie has been set</h1>`);
});
app.get("/get-cookie", (req, res) => {
  //   const username = req.cookies.username;
  const username = req.signedCookies.username;
  if (!username) {
    res.send(`No Cookie Found`);
  }
  res.send(`Cookie Found : ${username}`);
});
app.get("/delete-cookie", (req, res) => {
  res.clearCookie("username");
  res.send("Cookie deleted");
});
app.listen(5000, () => {
  console.log("Server running on port 5000 ✅");
});
