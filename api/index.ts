import express, { type Express } from 'express';

const app : Express = express();

app.post('/api/index', (req, res) => {
    res.json({message: 'hello everybody my name is markiplier'});
    console.log("this should show up in vercel logs I think")
});

export default app;