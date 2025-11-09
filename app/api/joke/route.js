export const runtime = 'edge'; // fast, serverless on Vercel

const JOKES = [
  { category: "code", setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
  { category: "general", setup: "I tried to catch fog yesterday.", punchline: "Mist." },
  { category: "code", setup: "How many programmers does it take to change a light bulb?", punchline: "None. It's a hardware problem." },
  { category: "general", setup: "I told my suitcase we weren't going on vacation this year.", punchline: "Now I'm dealing with emotional baggage." },
  { category: "general", setup: "What do you call fake spaghetti?", punchline: "An impasta." },
  { category: "tech", setup: "Why did the computer show up at work late?", punchline: "It had a hard drive." },
  { category: "general", setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese." },
  { category: "tech", setup: "Why was the cell phone wearing glasses?", punchline: "It lost its contacts." },
  { category: "general", setup: "Why don't eggs tell jokes?", punchline: "They'd crack each other up." }
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const topic = (searchParams.get("topic") || "").toLowerCase().trim();

    const pool = topic ? JOKES.filter(j => j.category.toLowerCase().includes(topic) || j.setup.toLowerCase().includes(topic)) : JOKES;
    const joke = pool.length ? pickRandom(pool) : pickRandom(JOKES);

    return new Response(JSON.stringify(joke), {
      headers: { "content-type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Something went wrong." }), { status: 500 });
  }
}
