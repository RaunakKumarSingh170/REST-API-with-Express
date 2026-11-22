const express = require("express");
const app = express();
app.use(express.json());

app.get("/",(req, res) => {
    res.send("hello from my backend");
});

app.listen(3000, () => console.log("Server running on port 3000"));