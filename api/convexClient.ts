import { ConvexClient, ConvexHttpClient } from "convex/browser";

const convexURL = process.env.CONVEX_URL as string;

if (!convexURL) {
    console.error("no convex url bucko")
}

export const CONVEX = new ConvexHttpClient(convexURL);