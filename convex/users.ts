import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const syncUser = mutation({
  // Ye wo 4 cheezein hain jo hum frontend se is function ko bhejenge
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    // 1. Pehle check karo ki kya ye user already database mein hai?
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    // Agar user pehle se hai, toh kuch mat karo, bas uski ID wapas bhej do
    if (existingUser) {
      return existingUser._id;
    }

    // 2. Agar user naya hai, toh usko 'users' table mein Insert (save) kar do
    return await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      name: args.name,
      imageUrl: args.imageUrl,
    });
  },
});