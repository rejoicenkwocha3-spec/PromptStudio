export const FAQ = [
  { q: 'How is my PromptStudio assistant different from ChatGPT or Claude?', a: 'Chat apps wait for you to type. Your assistant keeps a memory of you, holds saved tasks it can run whenever you ask, and is set up around your tools and routines. It uses a leading language model underneath, but the memory, tasks and workspace around it are what make it yours.' },
  { q: 'What can my PromptStudio assistant do?', a: 'Draft and rewrite emails, plan projects and trips, summarise long documents, prepare meeting briefs, turn rough notes into clean updates, and run recurring tasks you define. It works on text you give it and returns finished drafts, checklists and plans.' },
  { q: 'Can my PromptStudio assistant do things without asking me?', a: 'Saved tasks can be given daily or weekly schedules, and you decide what each one may do. Anything with a security risk needs your explicit permission first, and nothing is sent anywhere on your behalf unless you approve it.' },
  { q: 'What can I use my PromptStudio assistant on?', a: 'Any modern browser on your computer, tablet or phone. Sign in and your memory, conversations and tasks are right where you left them. Desktop and mobile apps are on the roadmap; see the Downloads page.' },
  { q: 'Is the data from my PromptStudio assistant private?', a: 'Your memories, conversations and tasks are stored in a database protected by row-level security, so each account can only read its own rows. You can delete any memory, task or conversation at any time. We do not sell your data.' },
  { q: 'How much does my PromptStudio assistant cost?', a: 'There is a free plan with 25 credits a month. Paid plans are Starter at $47, Plus at $57 and Studio at $97 and include 300, 1,000 and 4,000 credits respectively. A chat message costs one credit; a task run costs two.' },
];
export const CAPS = [
  ['Writes it for you', 'Emails, replies, updates and briefs in your voice, from a one-line nudge.', '#e8cb1a', 'blob'],
  ['Plans the week', 'Turns a messy list of commitments into a realistic, ordered plan.', '#e8622f', 'star'],
  ['Remembers everything', 'Preferences, people and projects are saved once and recalled forever.', '#a465c8', 'flower'],
  ['Runs your routines', 'Save instructions as a task, then run it whenever the work comes round.', '#4f9d52', 'arch'],
  ['Summarises the long stuff', 'Paste a thread, a doc or a transcript and get the decisions and next steps.', '#dc4a7a', 'spiky'],
  ['Knows your tools', 'Note the tools you live in so every plan and draft fits how you actually work.', '#0e9c8c', 'blob'],
] as const;
export const ROLES = [
  ['Founders', 'Investor updates, hiring loops, launch plans and the inbox that never ends.'],
  ['Operators', 'Weekly reports, vendor follow-ups, process docs and QBR prep.'],
  ['Sales & success', 'Account research, call prep, follow-up drafts and renewal reminders.'],
  ['Everyday life', 'Trip planning, bookings, gift ideas, forms and family logistics.'],
];
export const STEPS = [
  ['Create your account', 'Sign up free in under a minute. No card needed.'],
  ['Tell it about you', 'Add a few memories: your tone, your routines, the tools you use.'],
  ['Hand off the busywork', 'Chat, or save a task once and run it whenever you need it.'],
];
export type Feature = { slug: string; title: string; kicker: string; lead: string; color: string; points: [string, string][]; steps: string[] };
export const FEATURES: Feature[] = [
  { slug: 'chat-memory', title: 'Chat & memory', kicker: 'Product', color: '#e8cb1a', lead: 'A conversation that already knows you. Every chat starts with everything you have taught your assistant.',
    points: [['Persistent memory', 'Save facts, preferences and context once. They are included in every conversation automatically.'], ['Conversation history', 'Every chat is saved to your account so you can pick up any thread later.'], ['You are in control', 'View, edit or forget any memory with one click.'], ['Honest about limits', 'If something needs access your assistant does not have, it says so and hands you a ready-to-use draft.']],
    steps: ['Add memories about your work and preferences.', 'Start a chat and ask for what you need.', 'Review the result and refine it together.'] },
  { slug: 'automations', title: 'Automations', kicker: 'Product', color: '#e8622f', lead: 'Write the instructions once. Run the same piece of work whenever it comes round: weekly updates, briefs, follow-ups.',
    points: [['Saved tasks', 'Name a task, describe the result you want and keep it ready to run.'], ['Run on demand', 'One click produces the finished output, stored with the task.'], ['Daily & weekly schedules', 'Mark a task as recurring so it is part of your routine.'], ['Credit-aware', 'Every run shows its cost and is checked against your plan allowance.']],
    steps: ['Create a task with clear instructions.', 'Run it and review the output.', 'Tweak the instructions and rerun.'] },
  { slug: 'integrations', title: 'Integrations', kicker: 'Product', color: '#0e9c8c', lead: 'Tell your assistant which tools you live in, so every plan and draft fits your real workflow.',
    points: [['Workspace tools', 'Mark Gmail, Calendar, Slack, Notion, Linear, GitHub and more as part of your stack.'], ['Tool-aware drafts', 'Your assistant tailors output to the tools you use.'], ['Honest status', 'Live OAuth connections are still on the roadmap; today your assistant drafts, you send.'], ['Add notes', 'Label accounts such as “work” or “personal”.']],
    steps: ['Open Integrations in your workspace.', 'Add the tools you use.', 'Ask for work that fits them.'] },
  { slug: 'security', title: 'Privacy & security', kicker: 'Product', color: '#4f9d52', lead: 'Your data belongs to you. Access is locked to your account and every sensitive step needs your say-so.',
    points: [['Row-level security', 'Every table is protected so one account can never read another’s data.'], ['Server-side secrets', 'API keys never reach your browser.'], ['Verified payments', 'Plans change only after Stripe confirms payment via a signed webhook.'], ['Delete anytime', 'Remove memories, tasks and conversations whenever you like.']],
    steps: ['Sign in with email and password.', 'Review what is stored in Memory.', 'Delete anything, any time.'] },
];
export const POSTS = [
  ['How to write a memory your assistant can actually use', 'Short, specific, true: three rules that make every reply better.', 'Guide'],
  ['A five-minute weekly update you never have to write', 'Turn one saved task into your Friday status report.', 'Guide'],
  ['What an assistant should (and should not) do for you', 'Our approach to permissions, trust and staying in control.', 'Blog'],
  ['Credits, explained', 'What costs what, and how to stretch your plan.', 'Blog'],
];
export const CHANGELOG = [
  ['Dec 2026', 'Workspace launch', 'Chat with memory, saved tasks, integrations notes, usage tracking and billing.'],
  ['Coming next', 'Scheduled execution', 'Daily and weekly tasks running automatically in the background.'],
  ['Coming next', 'Live connections', 'OAuth connections to Gmail, Calendar and Slack.'],
];
export const COMPARE: Record<string, { name: string; lead: string; rows: [string, string, string][] }> = {
  chatgpt: { name: 'ChatGPT', lead: 'ChatGPT is a general chat app. PromptStudio is a workspace built around one assistant that knows you and keeps working on your routines.', rows: [['Remembers you', 'Memory you curate, injected in every chat', 'General-purpose memory features'], ['Reusable work', 'Saved tasks with stored outputs', 'Manual re-prompting'], ['Credit visibility', 'Per-action credits and a usage log', 'Plan-level limits'], ['Focus', 'Personal busywork', 'Everything']] },
  claude: { name: 'Claude', lead: 'Claude is a powerful model and chat product. PromptStudio is the persistent workspace around an assistant: memory, tasks and usage in one place.', rows: [['Remembers you', 'Memory you curate, injected in every chat', 'Project and chat context'], ['Reusable work', 'Saved tasks with stored outputs', 'Projects and artifacts'], ['Credit visibility', 'Per-action credits and a usage log', 'Plan-level limits'], ['Focus', 'Personal busywork', 'Everything']] },
  zapier: { name: 'Zapier', lead: 'Zapier runs fixed rules between apps. PromptStudio uses judgement: it reads, writes and plans the way a person would.', rows: [['Handles messy input', 'Yes, language-first', 'Needs structured fields'], ['Setup', 'Describe the task in plain words', 'Build triggers and steps'], ['App connections', 'Roadmap: notes today', 'Thousands of apps'], ['Best at', 'Writing, planning, summarising', 'Moving data between apps']] },
};
