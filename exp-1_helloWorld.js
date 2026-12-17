const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hello World from 24WH1A0570");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});