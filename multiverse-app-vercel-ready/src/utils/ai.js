async function callClaude(prompt, maxTokens = 300) {
  try {
    const response = await fetch('/api/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, maxTokens }),
    });
    const data = await response.json();
    const text = (data.content || [])
      .map((c) => c.text || '')
      .join('\n')
      .trim();
    return text;
  } catch (e) {
    console.error('AI কল ব্যর্থ হয়েছে', e);
    throw e;
  }
}

export async function generateCaptions(topic) {
  const prompt = `তুমি একটা সোশ্যাল মিডিয়া অ্যাপের জন্য বাংলায় ৩টা ছোট, আকর্ষণীয় পোস্ট ক্যাপশন লিখবে এই বিষয়ে: "${topic}".
নিয়ম:
- প্রতিটা ক্যাপশন ১-২ লাইনের মধ্যে
- শুধুমাত্র JSON array অফ স্ট্রিং রিটার্ন করবে, অন্য কিছু লিখবে না, কোনো markdown বা ব্যাকটিক ছাড়া
- ফরম্যাট: ["ক্যাপশন ১", "ক্যাপশন ২", "ক্যাপশন ৩"]`;

  const text = await callClaude(prompt, 400);
  const cleaned = text.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return [cleaned];
  }
}

export async function generateHashtags(content) {
  const prompt = `এই পোস্টের জন্য ৫টা রিলেভেন্ট বাংলা/ইংরেজি মিশ্রিত হ্যাশট্যাগ সাজেস্ট করো: "${content}".
শুধুমাত্র JSON array অফ স্ট্রিং রিটার্ন করো, # সহ, অন্য কিছু লিখবে না।
ফরম্যাট: ["#ট্যাগ১", "#Tag2"]`;

  const text = await callClaude(prompt, 200);
  const cleaned = text.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return [];
  }
}

export async function rewriteText(content, tone) {
  const toneMap = {
    playful: 'মজাদার ও প্লেফুল',
    formal: 'ফরমাল ও পরিষ্কার',
    poetic: 'কাব্যিক ও আবেগময়',
    short: 'অনেক ছোট ও সংক্ষিপ্ত',
  };
  const prompt = `এই বাংলা টেক্সটটাকে ${toneMap[tone] || 'আরও আকর্ষণীয়'} ভাষায় রিরাইট করো। শুধু রিরাইট করা টেক্সটটা রিটার্ন করো, অন্য কোনো ব্যাখ্যা বা ভূমিকা ছাড়া:

"${content}"`;

  return await callClaude(prompt, 300);
}

export async function generateSmartReplies(lastMessage) {
  const prompt = `এই মেসেজের জন্য ৩টা সংক্ষিপ্ত, স্বাভাবিক বাংলা রিপ্লাই সাজেস্ট করো: "${lastMessage}".
শুধুমাত্র JSON array অফ স্ট্রিং রিটার্ন করো, অন্য কিছু লিখবে না।
ফরম্যাট: ["রিপ্লাই ১", "রিপ্লাই ২", "রিপ্লাই ৩"]`;

  const text = await callClaude(prompt, 200);
  const cleaned = text.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return [];
  }
}
