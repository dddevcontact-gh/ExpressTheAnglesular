import { query, mutation, internalMutation, internalQuery, internalAction, action } from './_generated/server';
import { v } from 'convex/values'
import { api, internal } from "./_generated/api";

export const tseting = query({
    args: { age: v.number() },
    handler: async (ctx, args) => { // context object, handles requests
        const tasks = await ctx.db
        .query("Tests")
        .collect()
        console.log(tasks)
        return tasks
        }
});

export const sendData = mutation({
    args: {age: v.number()},
    handler: async(ctx, args) => {
        const insertedAge = await ctx.db.insert("Testing", {age: args.age});
        return insertedAge;
    }
})