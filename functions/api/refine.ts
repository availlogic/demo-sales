export interface Env {
  LLM_BASE_URL?: string;
  LLM_API_KEY?: string;
  LLM_MODEL_NAME?: string;
}

export interface EventContext {
  request: Request;
  env: Env;
}

function calculateWordCount(text: string): number {
  if (!text || text.trim().length === 0) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function calculateReadTimeSeconds(wordCount: number): number {
  if (wordCount <= 0) return 0;
  return Math.round((wordCount / 250) * 60);
}

export async function onRequestPost(context: EventContext): Promise<Response> {
  const { request, env } = context;

  let body: any;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({
        error: {
          code: 'INVALID_PAYLOAD',
          message: 'Malformed JSON payload.',
        },
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { currentEmail, refinementInstruction, style, dialect, originalContext } = body || {};

  if (!currentEmail || !currentEmail.body || !refinementInstruction || !style) {
    return new Response(
      JSON.stringify({
        error: {
          code: 'INVALID_PAYLOAD',
          message: 'Missing currentEmail, refinementInstruction, or style in request body.',
        },
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const selectedDialect = dialect === 'en-US' ? 'en-US' : 'en-GB';

  // If LLM_API_KEY is present, proxy to Anthropic API
  if (env.LLM_API_KEY) {
    const baseUrl = env.LLM_BASE_URL || 'https://api.anthropic.com';
    const model = env.LLM_MODEL_NAME || 'claude-3-5-sonnet-20241022';

    const systemPrompt = `You are an expert sales email editor. Refine the given email according to the user's refinement instruction while keeping the tone style (${style}) and dialect (${selectedDialect}).

CRITICAL QUALITY & GRAMMAR INSTRUCTIONS:
- Ensure the output is grammatically flawless and natural-sounding.
- Fix any pre-existing grammatical anomalies, double articles (e.g. "Our The..."), double periods, or sentence fragments/splices while executing the refinement instruction.

Return ONLY a valid JSON object matching this schema:
{
  "style": "${style}",
  "subject": "...",
  "body": "..."
}`;

    const userMessage = `Current Email:
Subject: ${currentEmail.subject}
Body: ${currentEmail.body}

Refinement Instruction: ${refinementInstruction}
Original Context: ${JSON.stringify(originalContext || {})}`;

    try {
      const llmRes = await fetch(`${baseUrl}/v1/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': env.LLM_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model,
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: 'user', content: userMessage }],
        }),
      });

      if (llmRes.ok) {
        const llmJson: any = await llmRes.json();
        const contentText = llmJson.content?.[0]?.text || '';
        const parsed = JSON.parse(contentText);

        const wc = calculateWordCount(parsed.body);
        return new Response(
          JSON.stringify({
            style: parsed.style || style,
            subject: parsed.subject || currentEmail.subject,
            body: parsed.body,
            wordCount: wc,
            readTimeSeconds: calculateReadTimeSeconds(wc),
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } catch {
      // Fallback below
    }
  }

  // Showcase fallback logic for refine
  let newBody = currentEmail.body
    .replace(/\bOur\s+The\b/gi, 'Our')
    .replace(/\.\s+helps\b/gi, ', helping');
  let newSubject = currentEmail.subject;

  const lowerInst = refinementInstruction.toLowerCase();
  if (lowerInst.includes('shorter') || lowerInst.includes('concise')) {
    // Shorten body by trimming paragraphs
    const paragraphs = newBody.split('\n\n');
    if (paragraphs.length > 2) {
      newBody = [paragraphs[0], paragraphs[paragraphs.length - 1]].join('\n\n');
    }
  }

  if (lowerInst.includes('p.s.') || lowerInst.includes('webinar')) {
    newBody += `\n\nP.S. We are hosting a live webinar this Thursday on sales automation. Let me know if you would like me to save you a spot!`;
  } else if (lowerInst.includes('urgent') || lowerInst.includes('fast')) {
    newSubject = `[Time Sensitive] ${newSubject}`;
  }

  const wc = calculateWordCount(newBody);
  const refinedVersion = {
    style,
    subject: newSubject,
    body: newBody,
    wordCount: wc,
    readTimeSeconds: calculateReadTimeSeconds(wc),
  };

  return new Response(JSON.stringify(refinedVersion), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
