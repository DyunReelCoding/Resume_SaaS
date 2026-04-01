const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

let data = {};

app.post("/create", (req, res) => {
    const id = Date.now().toString();
    data[id] = req.body;

    fs.writeFileSync("data.json", JSON.stringify(data));
    res.json({ link: `/resume/${id}` });
});

app.get("/resume/:id", (req, res) => {
    const user = data[req.params.id];

    if (!user) return res.send("Not found");

    res.send(`
        <h1>${user.name}</h1>
        <h3>Skills</h3>
        <p>${user.skills}</p>
        <h3>Education</h3>
        <p>${user.education}</p>
    `);
});

app.listen(3000, () => console.log("Running"));