import express, { type Express, type Request, type Response } from 'express'; // imports express, type for client, type for req and response
import supabase from "./supabaseClient.js"; // imports the supabase client from the .ts file
import cors from 'cors';

const app : Express = express(); // creates the express client

app.use(express.json()); // enables json parsing, this is middleware, runs before it reaches the handler below
app.use(cors());
app.use(express.urlencoded({extended: true})) // probably enables url encoding

app.get('/api/items', async (req: Request, res: Response) => {
    const {data,error} = await supabase.from('testing').select('*'); // .from targets table, .select('*') is just "get all columns"
    
    if (error) return res.status(500).json({error: error.message}); // returns the error if therse a bad table name or sumn

    res.json(data); // send the rows back as json with a 200 status by default
});

app.post('/api/items', async (req: Request, res: Response) => { // makes it so when a post request is sent to /api/items this function is ran, bind this to the submit button on index.html
    const {data, error} = await supabase.from('testing').insert(req.body).select(); // will insert whatever is sent with the request to the table

    console.log(req.body)

    if (error) return res.status(500).json({error: error.message});

    res.status(201).json(data); // 201 for good post request
});

export default app;