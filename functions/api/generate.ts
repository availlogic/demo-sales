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

function getFallbackVersions(scenario: string, dialect: string, context: any) {
  const isUK = dialect === 'en-GB';
  const prospect = context.prospectName || 'Prospect';
  const company = context.companyName || 'Company';
  const sender = context.senderName || 'Alex';

  if (scenario === 'cold-outreach') {
    const product = context.productService || 'our solutions';
    const value = context.valueProposition || 'improve efficiency across your operations';
    const action = context.desiredAction || 'Book a meeting';

    return [
      {
        style: 'professional',
        subject: isUK ? `Streamlining Operations at ${company}` : `Streamlining Operations at ${company}`,
        body: `Dear ${prospect},\n\nI noticed that ${company} is expanding its footprint in the market. Managing seamless execution often introduces operational bottlenecks.\n\nOur ${product} helps teams ${isUK ? 'optimise' : 'optimize'} workflow performance and ${value}.\n\nWould you be open to a 15-minute introductory discussion next week to ${action.toLowerCase()}?\n\nBest regards,\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'conversational',
        subject: `Quick thought on ${company}'s growth`,
        body: `Hi ${prospect},\n\nHope your week is going well!\n\nI was looking into ${company} recently and wanted to reach out. We've built ${product} specifically designed to help ${isUK ? 'organisations' : 'organizations'} ${value}.\n\nDo you have 10 minutes for a quick chat next week to ${action.toLowerCase()}?\n\n${isUK ? 'Cheers' : 'Best'},\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'direct',
        subject: `Faster results for ${company}`,
        body: `${prospect},\n\nManual execution slows down operations and introduces unnecessary cost.\n\nOur ${product} directly enables teams to ${value}.\n\nAre you available for a brief call this Thursday to see a quick demo?\n\nBest,\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
    ].map((v) => {
      const wc = calculateWordCount(v.body);
      return {
        ...v,
        wordCount: wc,
        readTimeSeconds: calculateReadTimeSeconds(wc),
      };
    });
  }

  if (scenario === 'meeting-followup') {
    const summary = context.meetingSummary || 'our recent discussion';
    const actions = context.actionItems || 'agreed next steps';

    return [
      {
        style: 'professional',
        subject: `Follow-up & Action Items: ${company} / AvailLogic`,
        body: `Dear ${prospect},\n\nThank you for taking the time to speak today regarding ${summary}.\n\nAs discussed, here are the key action items:\n- ${actions}\n\nPlease let me know if you need any additional information before our next milestone.\n\nBest regards,\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'conversational',
        subject: `Great speaking today, ${prospect}!`,
        body: `Hi ${prospect},\n\nThanks for a great call today! Really enjoyed learning more about ${summary}.\n\nTo recap our next steps:\n${actions}\n\nLet me know if I missed anything. Speak soon!\n\n${isUK ? 'Cheers' : 'Best'},\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'direct',
        subject: `Next steps: ${company} follow-up`,
        body: `${prospect},\n\nThanks for your time today.\n\nSummary of agreed actions:\n${actions}\n\nI will follow up accordingly. Let me know if you have any questions.\n\nBest,\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
    ].map((v) => {
      const wc = calculateWordCount(v.body);
      return {
        ...v,
        wordCount: wc,
        readTimeSeconds: calculateReadTimeSeconds(wc),
      };
    });
  }

  // proposal-cover
  const project = context.projectSummary || 'the proposed project';
  const benefits = context.keyBenefits || 'significant efficiency and performance gains';

  return [
    {
      style: 'professional',
      subject: `Proposal Submission for ${company}: ${project}`,
      body: `Dear ${prospect},\n\nI am pleased to submit our formal proposal for ${project} at ${company}.\n\nKey highlights of our solution include:\n- ${benefits}\n\nPlease find the attached document for review. I welcome the opportunity to address any questions during our upcoming review session.\n\nBest regards,\n\n${sender}`,
      wordCount: 0,
      readTimeSeconds: 0,
    },
    {
      style: 'conversational',
      subject: `Proposal ready for ${company}`,
      body: `Hi ${prospect},\n\nAttached is our proposal for ${project}! We're really excited about the prospect of partnering with ${company}.\n\nAs highlighted inside, our proposal delivers:\n${benefits}\n\nTake a look and let me know when you'd like to catch up!\n\n${isUK ? 'Cheers' : 'Best'},\n\n${sender}`,
      wordCount: 0,
      readTimeSeconds: 0,
    },
    {
      style: 'direct',
      subject: `Proposal: ${project} - ${company}`,
      body: `${prospect},\n\nHere is our proposal for ${project}.\n\nKey outcomes:\n${benefits}\n\nLet's schedule 15 minutes this week to finalize next steps.\n\nBest,\n\n${sender}`,
      wordCount: 0,
      readTimeSeconds: 0,
    },
  ].map((v) => {
    const wc = calculateWordCount(v.body);
    return {
      ...v,
      wordCount: wc,
      readTimeSeconds: calculateReadTimeSeconds(wc),
    };
  });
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

  const { scenario, dialect, context: salesContext } = body || {};

  if (!scenario || !['cold-outreach', 'meeting-followup', 'proposal-cover'].includes(scenario) || !salesContext) {
    return new Response(
      JSON.stringify({
        error: {
          code: 'INVALID_PAYLOAD',
          message: 'Missing or invalid scenario/context in request body.',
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

    const systemPrompt = `You are an expert sales email strategist. Generate exactly 3 email draft variations representing distinct tone styles: "professional", "conversational", and "direct".
Strictly follow regional English dialect: ${selectedDialect === 'en-GB' ? 'British English (en-GB) - use British spelling like personalised, optimise, organise, programme, favour, etc.' : 'American English (en-US) - use American spelling like personalized, optimize, organize, program, favor, etc.'}.

Return ONLY a valid JSON object with the following schema:
{
  "versions": [
    { "style": "professional", "subject": "...", "body": "..." },
    { "style": "conversational", "subject": "...", "body": "..." },
    { "style": "direct", "subject": "...", "body": "..." }
  ]
}`;

    const userMessage = `Scenario: ${scenario}
Dialect: ${selectedDialect}
Context: ${JSON.stringify(salesContext)}`;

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
          max_tokens: 1500,
          system: systemPrompt,
          messages: [{ role: 'user', content: userMessage }],
        }),
      });

      if (llmRes.ok) {
        const llmJson: any = await llmRes.json();
        const contentText = llmJson.content?.[0]?.text || '';
        const parsed = JSON.parse(contentText);

        const versions = parsed.versions.map((v: any) => {
          const wc = calculateWordCount(v.body);
          return {
            ...v,
            wordCount: wc,
            readTimeSeconds: calculateReadTimeSeconds(wc),
          };
        });

        return new Response(JSON.stringify({ versions }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } catch {
      // Fallback to offline generation on API error
    }
  }

  // Standard showcase generator
  const versions = getFallbackVersions(scenario, selectedDialect, salesContext);

  return new Response(JSON.stringify({ versions }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
