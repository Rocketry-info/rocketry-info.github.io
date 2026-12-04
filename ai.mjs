import fs from 'fs';

const prompt = process.argv.slice(2).join(' ');
const currentCode = fs.readFileSync('src/App.jsx', 'utf8');

const res = await fetch('https://github.ai', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.GITHUB_API_KEY}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: 'openai/gpt-4o',
    messages: [
      { role: 'system', content: 'Return ONLY valid React JSX code for src/App.jsx using Tailwind CSS. No markdown fences, no explanation.' },
      { role: 'user', content: `Current src/App.jsx:\n${currentCode}\n\nTask: ${prompt}` }
    ]
  })
});

const data = await res.json();
if (data.choices?.[0]?.message?.content) {
  let code = data.choices[0].message.content.replace(/^```[a-z]*\n?/i, '').replace(/```$/i, '').trim();
  fs.writeFileSync('src/App.jsx', code);
  console.log('Updated src/App.jsx successfully!');
} else {
  console.error('API Error:', JSON.stringify(data, null, 2));
}
