import express, { type Express } from 'express';

const app : Express = express();
const inputElement = document.getElementById("ageInput");
const value = inputElement.value;

app.post('/api/index', (req, res) => {
    res.json({message: `age: ${value}`});
    console.log(req.body)
});

export default app;