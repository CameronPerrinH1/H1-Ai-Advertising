/**
 * The FAQ. The section and the FAQPage structured data are both built from this list,
 * so the two always match. An answer is a paragraph, or a list of points.
 */
export type FaqItem = { q: string; a: string | string[] };

export const FAQ: FaqItem[] = [
  {
    q: "Do we have to stop working with referral agencies?",
    a: "No. Many communities keep agencies as one source among several. The goal is to grow the share of move-ins that come to you directly, so you rely less on paid referrals and keep more of the revenue from every unit you fill.",
  },
  {
    q: "Is this software, or a managed service?",
    a: "A fully managed service. We build and train your AI Community Concierge, run your Google and Meta campaigns, and report on results every month, so you have one accountable partner instead of separate vendors for ads, website chat and analytics.",
  },
  {
    q: "Do we have to switch our CRM or tour scheduling software?",
    a: "No. If available, we’ll integrate your AI Community Concierge with your CRM or tour scheduling system’s API so it can book tours directly. If that’s not available, the Concierge will show families available tour times in the chat, capture their details and send them to your scheduling page or sales team to confirm. Your team keeps the same calendar, the same CRM and the same follow-up process.",
  },
  {
    q: "Our website already has a contact form and a chat. How is this different?",
    a: "A contact form waits for a callback, and most website chats just collect a name and phone number. Your AI Community Concierge is custom-built and trained on your brand voice, your community and an approved sales playbook. It has real, compassionate conversations, guides families through an immersive tour with photos of your spaces, works through concerns and books the visit. It also knows which ad brought each family in.",
  },
  {
    q: "Will it give care or medical advice to families?",
    a: "No. It is designed never to give medical advice or make care-level decisions. When a question needs your wellness or care team, or when it isn’t sure of the answer, it hands the conversation to your staff. Your executive director approves the content it’s trained on before launch.",
  },
  {
    q: "How do you protect family and resident privacy?",
    a: "The AI Community Concierge is designed with resident privacy and data security in mind. Your knowledge base, sales playbook and conversation data live in a secure AI Hub, and we sign a Business Associate Agreement with you. Every conversation also tells visitors they’re chatting with AI.",
  },
  {
    q: "Do we need to be running ads already?",
    a: "No, it’s not required. If you are, it’s an ideal starting point, because we can see what your ads produce today. If you aren’t, we’ll build your campaigns from the ground up. Either way, we run targeted Google and Meta campaigns as part of the program, so your concierge always has a steady stream of local families actively exploring senior living to talk to.",
  },
  {
    q: "What’s in the monthly AI Impact Report?",
    a: "Your ad performance, AI conversations and tour data in one view. Each month we meet with you to walk through it, identify missed opportunities and decide what to optimize next, so every recommendation ties back to tours and move-ins.",
  },
  {
    q: "Who owns our data?",
    a: "You do. You can access and download all customer conversation and tour data directly in your AI Hub.",
  },
  {
    q: "What will I get when I work with you?",
    a: [
      "Monthly AI Impact Report with full analytics",
      "Monthly strategy meeting with a dedicated account coordinator",
      "Full monthly Meta and/or Google ad copywriting, creative development and management",
      "An AI Community Concierge chat installed on your website and continuously optimized based on family conversations",
    ],
  },
  {
    q: "What does it cost?",
    a: "We walk through pricing during our Discovery Call once we understand your current referral spend, website traffic and occupancy goals. Our retainers are a fixed monthly cost and run month-to-month with a 30-day cancellation notice.",
  },
];
