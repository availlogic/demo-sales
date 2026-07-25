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

function formatBulletPoints(input: string): string {
  if (!input || !input.trim()) return '';
  const trimmed = input.trim();
  const items = trimmed.includes('\n')
    ? trimmed.split('\n')
    : trimmed.split(/[,;]/);

  const formatted = items
    .map((item) => {
      let cleaned = item.trim().replace(/^[-*•]\s*/, '');
      if (!cleaned) return '';
      cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
      return `- ${cleaned}`;
    })
    .filter(Boolean);

  return formatted.length > 0 ? formatted.join('\n') : `- ${trimmed}`;
}

function cleanProductDescription(productInput: string, valueProp: string, isUK: boolean) {
  const trimmed = (productInput || 'our solutions').trim().replace(/\.+$/, '');
  const cleanValue = (valueProp || 'improve efficiency across your operations').trim().replace(/\.+$/, '');
  const isOrganise = isUK ? 'organisations' : 'organizations';
  const verb = isUK ? 'optimise' : 'optimize';

  const verbMatch = trimmed.match(/^(?:the\s+)?(.+?)\s+is\s+(?:a|an)\s+(.+)$/i);

  if (verbMatch) {
    const rawName = verbMatch[1].trim();
    const desc = verbMatch[2].trim();
    const name = rawName.replace(/^the\s+/i, '');
    return {
      shortName: name,
      professionalSentence: `Our solution, ${name}, is a ${desc}, helping teams ${verb} workflow performance and ${cleanValue}.`,
      conversationalSentence: `We've built ${name}, a ${desc}, specifically designed to help ${isOrganise} ${cleanValue}.`,
      directSentence: `${name} is a ${desc}, directly enabling teams to ${cleanValue}.`,
    };
  }

  const shortName = trimmed.replace(/^the\s+/i, '');
  return {
    shortName,
    professionalSentence: `Our ${shortName} helps teams ${verb} workflow performance and ${cleanValue}.`,
    conversationalSentence: `We've built ${shortName} specifically designed to help ${isOrganise} ${cleanValue}.`,
    directSentence: `Our ${shortName} directly enables teams to ${cleanValue}.`,
  };
}

function getFallbackVersions(scenario: string, dialect: string, context: any) {
  const isUK = dialect === 'en-GB';
  const prospect = (context.prospectName || 'Prospect').trim();
  const company = (context.companyName || 'Company').trim();
  const sender = (context.senderName || 'Alex').trim();

  if (scenario === 'cold-outreach') {
    const productInput = context.productService || 'our solutions';
    const value = context.valueProposition || 'improve efficiency across your operations';
    const action = (context.desiredAction || 'Book a meeting').trim();

    const parsedProduct = cleanProductDescription(productInput, value, isUK);

    return [
      {
        style: 'professional',
        subject: `Streamlining Operations at ${company}`,
        body: `Dear ${prospect},\n\nI noticed that ${company} is expanding its footprint in the market. Managing seamless execution often introduces operational bottlenecks.\n\n${parsedProduct.professionalSentence}\n\nWould you be open to a 15-minute introductory discussion next week to ${action.toLowerCase()}?\n\nBest regards,\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'conversational',
        subject: `Quick thought on ${company}'s growth`,
        body: `Hi ${prospect},\n\nHope your week is going well!\n\nI was looking into ${company} recently and wanted to reach out. ${parsedProduct.conversationalSentence}\n\nDo you have 10 minutes for a quick chat next week to ${action.toLowerCase()}?\n\n${isUK ? 'Cheers' : 'Best'},\n\n${sender}`,
        wordCount: 0,
        readTimeSeconds: 0,
      },
      {
        style: 'direct',
        subject: `Faster results for ${company}`,
        body: `${prospect},\n\nManual execution slows down operations and introduces unnecessary cost.\n\n${parsedProduct.directSentence}\n\nAre you available for a brief call this Thursday to see a quick demo?\n\nBest,\n\n${sender}`,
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
    const summary = (context.meetingSummary || 'our recent discussion').trim().replace(/\.+$/, '');
    const rawActions = (context.actionItems || 'agreed next steps').trim();
    const actions = formatBulletPoints(rawActions);

    return [
      {
        style: 'professional',
        subject: `Follow-up & Action Items: ${company} / AvailLogic`,
        body: `Dear ${prospect},\n\nThank you for taking the time to speak today regarding ${summary}.\n\nAs discussed, here are the key action items:\n${actions}\n\nPlease let me know if you need any additional information before our next milestone.\n\nBest regards,\n\n${sender}`,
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
  const project = (context.projectSummary || 'the proposed project').trim().replace(/\.+$/, '').replace(/^the\s+/i, '');
  const rawBenefits = (context.keyBenefits || 'significant efficiency and performance gains').trim();
  const benefits = formatBulletPoints(rawBenefits);

  return [
    {
      style: 'professional',
      subject: `Proposal Submission for ${company}: ${project}`,
      body: `Dear ${prospect},\n\nI am pleased to submit our formal proposal for ${project} at ${company}.\n\nKey highlights of our solution include:\n${benefits}\n\nPlease find the attached document for review. I welcome the opportunity to address any questions during our upcoming review session.\n\nBest regards,\n\n${sender}`,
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

CRITICAL QUALITY & GRAMMAR INSTRUCTIONS:
- You must write grammatically flawless, natural-sounding, high-converting sales emails.
- Deconstruct and synthesize user context inputs (product/service descriptions, value propositions, desired actions) into smooth prose.
- NEVER copy-paste user inputs verbatim if doing so creates awkward phrases, double articles (e.g. "Our The Product"), sentence fragments, double periods, or dangling verbs (e.g. "games. helps"). Extract brand names and key concepts cleanly and integrate them fluidly.
- When formatting key action items or proposal key benefits/highlights, present multi-point items as clean multi-line bullet lists (e.g. "- Item 1\n- Item 2").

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

