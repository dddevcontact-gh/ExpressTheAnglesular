import express, { type Express } from 'express';

const app : Express = express();

app.get('/', (req, res) => {
    res.json({message: "hello everybody my name is markiplier and this is express.js *crazy beatdrop or sumn*"});
});

export default app;