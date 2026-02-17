import express from "express";
//1 • Express gives you tools to create a server
//  and define routes (endpoints).
const app = express();
//2 • Calling express() returns an app object.
//• This app is your entire API.
//• You export it at the end so tests (and your server) can use it.
const employees = [
  { id: 1, name: "Carolynn McGinlay" },
  { id: 2, name: "Lodovico Filon" },
  { id: 3, name: "Jefferey Wahlberg" },
  { id: 4, name: "Kayley Tures" },
  { id: 5, name: "Rickard Carver" },
  { id: 6, name: "Michael Stryde" },
  { id: 7, name: "Averell Santino" },
  { id: 8, name: "Constantina Connue" },
  { id: 9, name: "Verile Bondesen" },
  { id: 10, name: "Gwen Grollmann" },
];
//3 • This is your in‑memory “database.”
//• The tests expect exactly this array, so using these names is essential.
//• Each employee has:
//    ◦ id → a unique number
//    ◦ name → a string
//
//
//
// 4.                                          GET /
app.get("/", (req, res) => {
  res.send("Hello employees!");
});
//4 • Defines a route for the root URL.
//• When someone visits /, the server responds with a simple string.
//• Tests check both the status (200) and the text.
//
//
//

// 5.                                      GET /employees
app.get("/employees", (req, res) => {
  res.send(employees);
});
//5 • Sends the entire employee list.
//• Express automatically converts arrays/objects to JSON.
//• Tests compare this response to the expected array.
//
//
//

// 6.                          IMPORTANT: random route must come BEFORE :id
app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});
//6. • Picks a random index from the array.
//• Sends that employee.
//• Important: This route must come before /:id, otherwise "random" would be treated as an ID.
//
//
//
//
// 7.                                    GET /employees/:id
app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
//7. Let’s break it down:
//.       `/employees/:id`
//• :id is a route parameter.
//• Whatever appears after /employees/ becomes req.params.id.
//
//       const id = Number(req.params.id);
//Convert the ID
//• Route params are strings by default.
//• You convert it to a number so you can compare it to employee.id.
//
//
//
//
//___.   .___const employee = employees.find((emp) => emp.id === id)
//• *******.find()*******  returns the first matching employee.
//• If none match, it returns ***** undefined ******.
//
//
// if (!employee) {
//   return res.status(404).send("Employee not found");
//• Sends a 404 status and a message.
//• The return prevents the function from continuing.

export default app;
