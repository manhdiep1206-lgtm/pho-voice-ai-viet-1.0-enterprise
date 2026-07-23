export default async () => new Response(JSON.stringify({
  ok: true,
  app: 'PHỐ VOICE AI VIỆT 1.0 – Enterprise',
  configured: Boolean(process.env.OPENAI_API_KEY)
}), { headers: { 'content-type': 'application/json; charset=utf-8' } });
