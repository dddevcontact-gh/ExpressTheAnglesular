import express, { type Express, type Request, type Response } from 'express'; // imports express, type for client, type for req and response
import {CONVEX} from "./convexClient.js"; // imports the supabase client from the .ts file
import cors from 'cors';
import {api} from "../convex/_generated/api.js";
import cookieParser from 'cookie-parser';

const app : Express = express(); // creates the express client

app.use(express.json()); // enables json parsing, this is middleware, runs before it reaches the handler below
app.use(cors());
app.use(express.urlencoded({extended: true})) // probably enables url encoding
app.use(cookieParser(process.env.COOKIE_SECRET_DONT_CHANGE));

app.post('/api/items', async (req: Request, res: Response) => {
    await CONVEX.query(api.bridge.tseting, {age: parseInt(req.body.age)});
    console.log(req.body);
    res.end("response ended");
});

app.post('/api/mutate', async (req: Request, res: Response) => {
    try {
        await CONVEX.mutation(api.bridge.sendData, {age: parseInt(req.body.age)});
        console.log(await CONVEX.query(api.bridge.tseting, {age: parseInt(req.body.age)}));
    } catch(err) {
        console.error(err);
    }
    res.end("hi");
})

app.post('/api/set-cookie', (req: Request, res: Response) => {
    res.cookie('username', req.body.name, {signed: true, httpOnly: true});
    res.send('signed cookie sent');
})

export default app;