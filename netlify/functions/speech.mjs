const allowedVoices = new Set(['alloy','ash','ballad','coral','echo','fable','nova','onyx','sage','shimmer','verse']);

export default async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: 'Chưa cấu hình OPENAI_API_KEY trên Netlify.' }, { status: 503 });
  }
  try {
    const body = await request.json();
    const input = String(body.input || '').trim();
    const max = Number(process.env.MAX_TEXT_LENGTH || 5000);
    if (!input) return Response.json({ error: 'Vui lòng nhập văn bản.' }, { status: 400 });
    if (input.length > max) return Response.json({ error: `Văn bản tối đa ${max} ký tự.` }, { status: 400 });

    const voice = allowedVoices.has(body.voice) ? body.voice : (process.env.OPENAI_TTS_VOICE || 'alloy');
    const payload = {
      model: process.env.OPENAI_TTS_MODEL || 'gpt-4o-mini-tts',
      voice,
      input,
      response_format: body.format === 'wav' ? 'wav' : 'mp3'
    };
    if (body.instructions) payload.instructions = String(body.instructions).slice(0, 1000);
    if (body.speed) payload.speed = Math.min(4, Math.max(0.25, Number(body.speed)));

    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('TTS error:', response.status, detail);
      return Response.json({ error: 'Không thể tạo giọng đọc. Kiểm tra API key, số dư và model.' }, { status: response.status });
    }
    return new Response(response.body, {
      headers: {
        'Content-Type': payload.response_format === 'wav' ? 'audio/wav' : 'audio/mpeg',
        'Cache-Control': 'no-store',
        'Content-Disposition': `attachment; filename="pho-voice-${Date.now()}.${payload.response_format}"`
      }
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, { status: 400 });
  }
};
