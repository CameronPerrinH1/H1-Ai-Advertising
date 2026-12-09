export type Message =
  | { who: "ava" | "you"; text: string }
  /** A video card: a still with a play button and its length. */
  | { who: "video"; text: string; dur: string };

export type Skill = {
  title: string;
  desc: string;
  /** Timestamp shown in the chat card's header. */
  time: string;
  /** An event card pinned above the messages. */
  banner?: { label: string; title: string; when: string };
  messages: Message[];
  chips: string[];
};

export const SKILLS: Skill[] = [
  {
    title: "Engages Families Immediately",
    desc: "Families land in a conversation, not a contact form. Your concierge knows which ad brought them in and opens with that exact topic.",
    time: "Just now",
    messages: [
      { who: "ava", text: "Hi, I’m Sophie, Larkspur’s AI Community Concierge. I see you’re exploring memory care. Is this for a parent or another loved one?" },
      { who: "you", text: "My dad. He was diagnosed with dementia last year." },
      { who: "ava", text: "I’m so sorry. That’s a lot to carry. I can walk you through how our memory care neighborhood keeps residents safe and engaged, then find a time for you to visit." },
    ],
    chips: ["How is memory care different?", "Schedule a tour"],
  },
  {
    title: "Answers Family Questions 24/7",
    desc: "Care levels, pricing, floor plans, dining and daily life, answered in seconds. Nights and weekends included.",
    time: "Sun · 10:42 PM",
    messages: [
      { who: "you", text: "Do you have memory care? And can my parents live together?" },
      { who: "ava", text: "We do. Our memory care neighborhood is on the same campus, and couples often share an apartment in assisted living. Want to see both on a tour?" },
    ],
    chips: ["Yes, schedule a tour", "What does it cost?"],
  },
  {
    title: "Speaks in Your Community’s Voice",
    desc: "A name, a personality and a tone that sound like your team, fully customized to your community.",
    time: "Fri · 6:48 PM",
    messages: [
      { who: "you", text: "What’s it like at Larkspur?" },
      { who: "ava", text: "Warm, lively and never rushed. Think morning walking club, chef-made meals and a team that knows every resident by name. Here’s a quick video clip of daily life at Larkspur." },
      { who: "video", text: "Daily life at Larkspur", dur: "0:30" },
    ],
    chips: ["Meet the team", "Schedule a tour"],
  },
  {
    title: "Handles Hesitations",
    desc: "Works through concerns about cost, timing and leaving home using the sales playbook you approve.",
    time: "Tue · 8:15 PM",
    messages: [
      { who: "you", text: "Mom says she isn’t ready to leave her house." },
      { who: "ava", text: "That’s really common, and it’s a big change. Many families start with lunch and a tour, or a short respite stay, so she can see what daily life is like here. Want me to set that up?" },
    ],
    chips: ["Tell me about respite", "Book a lunch visit"],
  },
  {
    title: "Recommends and Promotes",
    desc: "Highlights the floor plans, amenities and care options that fit each family, and features your current events and move-in specials.",
    time: "Wed · 1:30 PM",
    banner: { label: "Upcoming Event", title: "Holiday Luncheon", when: "Saturday, December 20 · 11:30 AM – 1:30 PM" },
    messages: [
      { who: "you", text: "Can you tell me more about your holiday luncheon? Is it open to the public?" },
      { who: "ava", text: "Yes! Families and prospective residents are welcome. Enjoy a chef-prepared holiday meal, live music and a chance to meet our residents and team. Would you like me to save you a seat, and add a short tour before lunch?" },
    ],
    chips: ["Save me a seat", "Add a tour too"],
  },
  {
    title: "Books Tours in Your Existing System",
    desc: "Guides families straight into the CRM or tour calendar your sales team already uses. No switching, no new software.",
    time: "Thu · 7:05 AM",
    messages: [
      { who: "you", text: "Could we come by Thursday afternoon?" },
      { who: "ava", text: "Absolutely! What time works best on Thursday? I’ll make sure our community relations director is there to meet you." },
    ],
    chips: ["1:00 PM", "2:15 PM", "4:00 PM"],
  },
  {
    title: "Hands Off to Your Team",
    desc: "When a family asks for a person, or raises a care, health or financial question, it immediately routes the conversation to your staff.",
    time: "Mon · 11:20 AM",
    messages: [
      { who: "you", text: "Can I talk to a real person?" },
      { who: "ava", text: "Of course. I’ve passed your question to our community relations director, and they’ll reach out shortly. You can also call us directly." },
    ],
    chips: ["Call Larkspur"],
  },
  {
    title: "SMS and Email Follow-Up",
    desc: "Keeps the conversation going after the chat ends, with timely, personal texts and emails that answer new questions and remind families about their visit.",
    time: "Tue · 7:40 PM",
    messages: [
      { who: "ava", text: "Would you like to schedule a time to come see Larkspur in person?" },
      { who: "you", text: "Not yet. Maybe after the holidays." },
      { who: "ava", text: "That makes complete sense, it’s a busy time of year. What’s the best number to reach you? I’ll send a quick text after the holidays to see if you’re ready then." },
      { who: "you", text: "(303) 555-0148" },
      { who: "ava", text: "Perfect, thank you! I’ll text you in early January. Wishing you and your family a wonderful holiday season." },
    ],
    chips: [],
  },
  {
    title: "Never Gives Care or Medical Advice",
    desc: "Guardrails keep it out of clinical and care-assessment territory, and your executive director approves everything it’s trained on.",
    time: "Sat · 9:10 PM",
    messages: [
      { who: "you", text: "Dad needs help managing his insulin. Can you handle that?" },
      { who: "ava", text: "That’s an important question for our wellness director, so I won’t guess. I can book a tour that includes time with them to talk through his care needs." },
    ],
    chips: ["Book a tour"],
  },
];
