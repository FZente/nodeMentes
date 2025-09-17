import express from "express";

const PORT = 3000;
const app = express();

app.use(express.json());

const users = [
  //rövid verziónál let users =
  { id: 1, name: "Ann", email: "ann@gmail.com", password: "ann" },
  { id: 2, name: "Bob", email: "bob@gmail.com", password: "bob" },
  { id: 3, name: "Cloe", email: "cloe@gmail.com", password: "cloe" },
  { id: 4, name: "Dave", email: "dave@gmail.com", password: "dave" },
];

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users:id", (req, res) => {
  const userId = Numver(req.params.id);
  //const userId = +req.params.id;
  //const userId = Parse.int(req.params.id);
  const [user] = users.filter((user) => user.id === userId);
  // const user = users.find(user => user.id === userId)
  console.log(user);
  res.status(200).json(user);
});

app.post("/users", (req, res) => {
  //1.változat
  //const name = req.body.name;
  //   const email = req.body.email;
  //   const password = req.body.password;
  //2.változat
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const id = users[users.length - 1]?.id + 1; //a kérdőjel azt jelenti, hogy létezik-e
  //const user = { id: id, email: email, password: password };
  const user = { id, name, email, password };
  users.push(user);
  res.status(201).json(user);
  //res.status(201).json({ id, name, email, password });
});

app.put("/users:id", (req, res) => {
  const id = +req.params.id;
  let user = users.find((user) => user.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing data!" });
  }
  const index = users.indexOf(user);
  user = { id, name, email, password };
  users[index] = user;
  res.status(200).json(user);
});

app.delete("/users:id", (req, res) => {
  const id = +req.params.id;
  const user = users.find((user) => users.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }
  const index = users.indexOf(user);
  users.splice(index, 1);
  //users = users.filter(user => user.id !== id) // rövid verzió
  res.status(200).json({ message: "Deleted successfully" });
});

app.patch("/users:id", (req, res) => {
  const id = req.params.id;
  let user = users.find((user) => user.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }
  const { name, email, password } = req.body;
  const index = users.indexOf(user);
  //   user = {
  //     id: user.id,
  //     name: name || user.name,
  //     email: email || user.email,
  //     password: password || user.password,
  //   };
  user = { ...user, name, email, password };
  users[index] = user;
  res.status(200).json(user);
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});
