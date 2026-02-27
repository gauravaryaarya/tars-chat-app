import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// 1. Saare messages nikalne (Read) ka function
export const getMessages = query({
  args: {},
  handler: async (ctx) => {
    // Database se 'messages' uthao aur time ke hisaab se line mein lagao (asc)
    return await ctx.db.query("messages").order("asc").collect();
  },
});

// 2. Naya message bhejne (Write) ka function
export const sendMessage = mutation({
  args: {
    text: v.string(),
    senderId: v.string(),
    senderName: v.string(),
    senderImage: v.string(),
  },
  handler: async (ctx, args) => {
    // Naya message 'messages' table mein save kar do
    await ctx.db.insert("messages", {
      text: args.text,
      senderId: args.senderId,
      senderName: args.senderName,
      senderImage: args.senderImage,
    });
  },
});