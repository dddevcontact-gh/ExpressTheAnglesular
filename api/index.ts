import express, { type Express } from 'express';

const app : Express = express();

app.post('/api/index', (req, res) => {
    res.json({message: "hi"});
    console.log(req.body)
});

export default app;