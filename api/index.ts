import express, { type Express, type Request, type Response } from 'express';

const app : Express = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.post('/api/index', (req: Request, res: Response) => {
    res.json({message: "hi"});
    console.log(req.body)
});

export default app;