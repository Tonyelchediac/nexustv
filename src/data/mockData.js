export const stationInfo = {
  name: "NEXUS TV",
  slogan: "Broadcasting the Future, Today.",
  description:
    "Your premier destination for cutting-edge news, thrilling entertainment, and insightful documentaries. We bring the world to your screen with unparalleled clarity and depth.",
};

export const newsArticles = [
  {
    id: 1,
    title: "Global Summit Reaches Historic Agreement on Climate",
    summary:
      "World leaders have agreed on a comprehensive plan to reduce carbon emissions by 50% over the next decade.",
    category: "World News",
    imageUrl:
      "https://tse3.mm.bing.net/th/id/OIP.Sl4ZxQ7mdoW7m2jxMP18RAHaE7?pid=Api&P=0&h=220",
    date: "2026-04-09",
  },
  {
    id: 2,
    title: "Tech Giant Unveils Revolutionary Quantum Processor",
    summary:
      "The new processor promises to solve complex problems millions of times faster than current supercomputers.",
    category: "Technology",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    date: "2026-04-08",
  },
  {
    id: 3,
    title: "Local Sports Team Wins Championship in Stunning Upset",
    summary:
      "Against all odds, the city's underdog team secured victory in the final seconds of the game.",
    category: "Sports",
    imageUrl:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
    date: "2026-04-07",
  },
  {
    id: 4,
    title: "New Breakthrough in Deep Space Observation",
    summary:
      "Astronomers have observed a new galaxy formation that challenges previous theories on universe expansion.",
    category: "Science",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    date: "2026-04-09",
  },
  {
    id: 5,
    title: "Global Markets Rally Following Policy Shifts",
    summary:
      "Investors respond positively to new economic plans introduced by leading financial institutions globally.",
    category: "Economy",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800",
    date: "2026-04-09",
  },
  {
    id: 6,
    title: "Award-Winning Documentary Explores Deep Sea Ecosystems",
    summary:
      "Our newest exclusive film dives into the Mariana Trench bringing unprecedented footage to your screen.",
    category: "Entertainment",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800",
    date: "2026-04-06",
  },
];

export const tvSchedule = [
  {
    id: 1,
    time: "08:00 AM",
    title: "Good Morning Nexus",
    genre: "News & Talk",
    duration: "2h",
    isLive: false,
  },
  {
    id: 2,
    time: "10:00 AM",
    title: "Tech Frontier",
    genre: "Documentary",
    duration: "1h",
    isLive: false,
  },
  {
    id: 3,
    time: "11:00 AM",
    title: "Midday Briefing",
    genre: "News",
    duration: "1h",
    isLive: true,
  },
  {
    id: 4,
    time: "12:00 PM",
    title: "The Chef's Table",
    genre: "Lifestyle",
    duration: "1h",
    isLive: false,
  },
  {
    id: 5,
    time: "01:00 PM",
    title: "Cyberpunk City",
    genre: "Sci-Fi Series",
    duration: "2h",
    isLive: false,
  },
  {
    id: 6,
    time: "03:00 PM",
    title: "Afternoon Cinema: Classic Hits",
    genre: "Movies",
    duration: "2.5h",
    isLive: false,
  },
  {
    id: 7,
    time: "05:30 PM",
    title: "Evening News Hour",
    genre: "News",
    duration: "1h",
    isLive: false,
  },
  {
    id: 8,
    time: "06:30 PM",
    title: "World Focus",
    genre: "Documentary",
    duration: "1.5h",
    isLive: false,
  },
  {
    id: 9,
    time: "08:00 PM",
    title: "Prime Time Blockbuster",
    genre: "Movies",
    duration: "2.5h",
    isLive: false,
  },
  {
    id: 10,
    time: "10:30 PM",
    title: "Late Night with Nexus",
    genre: "Talk Show",
    duration: "1h",
    isLive: false,
  },
];

export function getLiveProgram() {
  return tvSchedule.find((program) => program.isLive);
}
