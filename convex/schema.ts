import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Purana users table (iske saath ched-chad nahi karni)
  users: defineTable({
    clerkId: v.string(),
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
  }).index("by_clerk_id", ["clerkId"]),

  // Naya messages table!
  messages: defineTable({
    text: v.string(),     // Asli message jo user type karega
    senderId: v.string(), // Kisne bheja? (Clerk ki ID)
    senderName: v.string(), // Bhejne wale ka naam (taaki UI me dikha sakein)
    senderImage: v.string(), // Bhejne wale ki DP
  }),
});