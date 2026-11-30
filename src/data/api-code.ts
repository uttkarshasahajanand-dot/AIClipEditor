/** Illustrative request samples for the /api page. The host and key are placeholders: ClipForge has no API yet. */
export const API_HOST = "https://api.clipforge.example/v1/clip-projects";

export type Lang = "curl" | "typescript" | "python";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "curl", label: "cURL" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
];

export const SAMPLES: Record<Lang, string> = {
  curl: `# Submit a long-form video to create a new clipping project

curl --request POST \\
  --url ${API_HOST} \\
  --header 'Authorization: Bearer <API_KEY>' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "videoUrl": "https://www.youtube.com/watch?v=VIDEO_ID"
  }'`,
  typescript: `// Submit a long-form video to create a new clipping project

const options: RequestInit = {
  method: 'POST',
  headers: {
    Authorization: 'Bearer <token>',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    videoUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
    conclusionActions: [{ type: 'EMAIL', notifyFailure: true, email: 'you@example.com' }],
    curationPref: {
      range: { startSec: 28, endSec: 636 },
      clipDurations: [[0, 90]],
      topicKeywords: ['ClipForge'],
      genre: 'Auto',
      skipCurate: false,
    },
    importPref: { sourceLang: 'auto' },
    brandTemplateId: 'preset-karaoke',
  }),
};

fetch('${API_HOST}', options)
  .then((res: Response) => res.json())
  .then((res) => console.log(res))
  .catch((err) => console.error(err));`,
  python: `# Submit a long-form video to create a new clipping project

import requests

url = "${API_HOST}"

payload = {
    "videoUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
    "conclusionActions": [
        {
            "type": "EMAIL",
            "notifyFailure": True,
            "email": "you@example.com"
        }
    ],
    "curationPref": {
        "range": {
            "startSec": 28,
            "endSec": 636
        },
        "clipDurations": [[0, 90]],
        "topicKeywords": ["ClipForge"],
        "genre": "Auto",
        "skipCurate": False
    },
    "importPref": { "sourceLang": "auto" },
    "brandTemplateId": "preset-karaoke"
}
headers = {
    "Authorization": "Bearer <token>",
    "Content-Type": "application/json"
}

response = requests.post(url, json=payload, headers=headers)

print(response.text)`,
};

const KEYWORDS: Record<Lang, string[]> = {
  curl: [],
  typescript: ["const", "method", "headers", "body", "fetch", "then", "catch", "new", "true", "false", "null", "RequestInit", "Response"],
  python: ["import", "True", "False", "None", "print"],
};

export type Tok = { text: string; kind: "plain" | "comment" | "string" | "keyword" | "number" | "flag" | "prop" };

/** A small, dependency-free tokenizer: comments, strings, keywords, numbers, curl flags and object keys. */
export function tokenize(code: string, lang: Lang): Tok[] {
  const kw = KEYWORDS[lang].join("|");
  const re = new RegExp(`(#.*|//.*)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')|(\\b(?:${kw || "(?!)"})\\b)|(\\b\\d+\\b)|(--[a-z-]+|\\bcurl\\b)`, "g");
  const out: Tok[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    if (m.index > last) out.push({ text: code.slice(last, m.index), kind: "plain" });
    const [text, comment, str, key, num, flag] = m;
    let kind: Tok["kind"] = "plain";
    if (comment) kind = "comment";
    else if (str) kind = /^\s*:/.test(code.slice(m.index + text.length)) ? "prop" : "string";
    else if (key) kind = "keyword";
    else if (num) kind = "number";
    else if (flag) kind = "flag";
    out.push({ text, kind });
    last = m.index + text.length;
  }
  if (last < code.length) out.push({ text: code.slice(last), kind: "plain" });
  return out;
}

export const TOKEN_COLOR: Record<Tok["kind"], string> = {
  plain: "#d4d4d8",
  comment: "#71717a",
  string: "#f0a36b",
  keyword: "#e879a6",
  number: "#7dd3fc",
  flag: "#7dd3fc",
  prop: "#93c5fd",
};
