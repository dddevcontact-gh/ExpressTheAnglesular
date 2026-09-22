import express, { type Express, type Request, type Response } from 'express'; // imports express, type for client, type for req and response
import supabase from "./supabaseClient.ts"; // imports the supabase client from the .ts file

const app : Express = express(); // creates the express client

app.use(express.json()); // enables json parsing
app.use(express.urlencoded({extended: true})) // probably enables url encoding

app.post('/api/index', (req: Request, res: Response) => { // sends a post request with a response
    res.json({message: "hi"}); // writes hi in response
    console.log(req.body) // prints client data to console in vercel
});

app.post('/UserTable', async function(req: Request, res: Response) {
    const {data} = await supabase
        .from("testing")
        .insert({age: "12"})
});

export default app;