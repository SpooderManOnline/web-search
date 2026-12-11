
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/content", async (req, res) => {
    try {
        const response = await fetch("https://example.com");
        const content = await response.text();
        res.type("text/plain").send(
    content.replace(/<[^>]*>/g, " ")
);
    } catch (error) {
        res.status(500).send("Unable to retrieve content.");
    }
});

app.listen(process.env.PORT || 3000);
