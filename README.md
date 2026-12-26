# Converso: Real-Time AI Teaching Platform

> A learning SaaS where you build your own AI tutor, pick its subject, voice and style, then learn by talking to it, with a live transcript.

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&labelColor=555555&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&labelColor=555555&logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&labelColor=555555&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&labelColor=555555&logo=tailwindcss&logoColor=white)
![Clerk auth and billing](https://img.shields.io/badge/Clerk-Auth_+_Billing-6C47FF?style=flat-square&labelColor=555555&logo=clerk&logoColor=white)
![Supabase Postgres](https://img.shields.io/badge/Supabase-Postgres-3FCF8E?style=flat-square&labelColor=555555&logo=supabase&logoColor=white)
![Vapi voice AI](https://img.shields.io/badge/Vapi-Voice_AI-12B5A5?style=flat-square&labelColor=555555&logo=webrtc&logoColor=white)
![Sentry monitoring](https://img.shields.io/badge/Sentry-Monitoring-362D59?style=flat-square&labelColor=555555&logo=sentry&logoColor=white)

> [!WARNING]
> **The voice model needs updating.** `lib/utils.ts` requests OpenAI `gpt-4`, which OpenAI [shut down on 23 October 2026](https://developers.openai.com/api/docs/deprecations). Switch to a current model that Vapi supports before expecting sessions to work.
>
> **Secure the database before deploying.** Data access relies on Supabase Row Level Security, and no schema or policies ship with the code. See [Database setup](#3-set-up-the-database).

---

## Contents

- [Features](#features)
- [Architecture](#architecture)
- [Voice session flow](#voice-session-flow)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Routes and server actions](#routes-and-server-actions)
- [Plans and limits](#plans-and-limits)
- [Deployment](#deployment)
- [Known limitations](#known-limitations)
- [Security](#security)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Features

| Feature | Description |
|---|---|
| Companion builder | Name, subject, topic, voice (male or female), style (casual or formal) and estimated duration |
| Voice tutoring | Real-time conversation with microphone mute and a speaking animation |
| Live transcript | Finalised speech from both sides, newest first |
| Companion library | Browse, search by name or topic, and filter by subject |
| My Journey | Profile with bookmarks, session history and your companions |
| Authentication | Sign-in handled by Clerk |
| Subscriptions | Clerk pricing table with plan-based companion limits |
| Monitoring | Sentry errors, traces, logs and session replay |

Subjects: maths, language, science, history, coding and economics.

## Architecture

```mermaid
flowchart TB
    U["Browser"] --> MW["Clerk middleware"]
    MW --> RSC["Next.js App Router<br/>pages"]
    RSC --> SA["Server actions"]
    U --> SA
    SA -->|Clerk token| DB[("Supabase Postgres<br/>with RLS")]
    RSC --> CL["Clerk auth and billing"]
    U -->|Vapi web SDK| V["Vapi"]
    V --> STT["Deepgram nova-3"]
    V --> LLM["OpenAI"]
    V --> TTS["ElevenLabs"]
    U -.-> S["Sentry"]
    RSC -.-> S
```

There is no separate backend. Server actions in `lib/actions/companion.actions.ts` handle all data access, and voice traffic goes directly from the browser to Vapi.

## Voice session flow

```mermaid
sequenceDiagram
    participant U as Student
    participant C as CompanionComponent
    participant V as Vapi
    participant S as Server action
    participant D as Supabase
    U->>C: Start Session
    C->>V: start(assistant config, subject, topic, style)
    V-->>C: call-start
    loop Conversation
        U->>V: Speech
        V-->>C: Final transcript
        V-->>U: Tutor's voice
    end
    U->>C: End Session
    C->>V: stop()
    V-->>C: call-end
    C->>S: addToSessionHistory(companionId)
    S->>D: insert into session_history
```

The assistant is configured in `configureAssistant()` in `lib/utils.ts`. Voice IDs are mapped in `constants/index.ts`.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn-style components on Radix UI, Lottie, Lucide |
| Forms | React Hook Form, Zod 4 |
| Auth and billing | Clerk |
| Database | Supabase (Postgres) |
| Voice | Vapi, with Deepgram, OpenAI and ElevenLabs |
| Monitoring | Sentry |

## Project structure

```
lms-saas-app-2/
├── app/
│   ├── page.tsx                  # Home
│   ├── companions/               # Library, builder and session pages
│   ├── my-journey/               # User profile
│   ├── subscription/             # Pricing table
│   ├── sign-in/
│   ├── sentry-example-page/      # Sentry test page
│   └── api/sentry-example-api/   # Sentry test route
├── components/                   # Feature components and ui/ primitives
├── constants/                    # Subjects, colours, voices, animation
├── lib/
│   ├── actions/companion.actions.ts
│   ├── supabase.ts
│   ├── vapi.sdk.ts
│   └── utils.ts                  # Assistant configuration
├── types/
├── middleware.ts
└── next.config.ts
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- Yarn 1.x
- Accounts for [Clerk](https://clerk.com), [Supabase](https://supabase.com) and [Vapi](https://vapi.ai)
- Optional: [Sentry](https://sentry.io)

### 1. Install

```bash
git clone https://github.com/theasynccoder/lms-saas-app-2.git
cd lms-saas-app-2
yarn install
```

### 2. Configure environment

Create `.env.local`:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Vapi
NEXT_PUBLIC_VAPI_WEB_TOKEN=your_vapi_public_key

# Sentry, only for source map upload
SENTRY_AUTH_TOKEN=
```

### 3. Set up the database

In Clerk, enable the Supabase integration, then add Clerk as a third-party auth provider in Supabase.

The following schema and policies are derived from the queries in the code. They are a starting point, so test them before relying on them.

```sql
create table companions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  subject text not null,
  topic text not null,
  voice text not null,
  style text not null,
  duration int not null check (duration > 0),
  author text not null,
  created_at timestamptz not null default now()
);

create table session_history (
  id uuid primary key default gen_random_uuid(),
  companion_id uuid not null references companions(id) on delete cascade,
  user_id text not null,
  created_at timestamptz not null default now()
);

create table bookmarks (
  id uuid primary key default gen_random_uuid(),
  companion_id uuid not null references companions(id) on delete cascade,
  user_id text not null,
  created_at timestamptz not null default now(),
  unique (companion_id, user_id)
);

alter table companions enable row level security;
alter table session_history enable row level security;
alter table bookmarks enable row level security;

grant select on companions, session_history to anon;
grant select, insert on companions, session_history to authenticated;
grant select, insert, delete on bookmarks to authenticated;

create policy "read companions" on companions
  for select using (true);
create policy "create own companions" on companions
  for insert to authenticated with check (author = auth.jwt()->>'sub');

create policy "read own history" on session_history
  for select using (user_id = auth.jwt()->>'sub');
create policy "add own history" on session_history
  for insert to authenticated with check (user_id = auth.jwt()->>'sub');

create policy "manage own bookmarks" on bookmarks
  for all to authenticated
  using (user_id = auth.jwt()->>'sub')
  with check (user_id = auth.jwt()->>'sub');
```

With these policies, "Recently completed sessions" on the home page shows only the signed-in user's sessions.

### 4. Configure billing and voice

- In Clerk Billing, create a plan with the key `pro` for unlimited companions.
- Create features `3_companion_limit` and `10_companion_limit` and attach them to plans. A user with neither, and without `pro`, **cannot create any companion**, so attach a limit feature to your free plan.
- In Vapi, set up the model and voice providers, and check that the voice IDs in `constants/index.ts` are available to your account.
- Update the model in `lib/utils.ts`.

### 5. Run

```bash
yarn dev
```

Open `http://localhost:3000`.

| Command | Purpose |
|---|---|
| `yarn dev` | Development server |
| `yarn build` | Production build |
| `yarn start` | Serve the production build |
| `yarn lint` | Run ESLint |

## Routes and server actions

| Route | Description | Sign-in check in page |
|---|---|---|
| `/` | Popular companions and recent sessions | No |
| `/companions` | Library with search and subject filter | No |
| `/companions/new` | Companion builder | Yes |
| `/companions/[id]` | Voice session | Yes |
| `/my-journey` | Profile and history | Yes |
| `/subscription` | Pricing table | No |
| `/sign-in` | Clerk sign-in | No |

| Server action | Purpose |
|---|---|
| `createCompanion` | Insert a companion for the current user |
| `getAllCompanions`, `getCompanion` | Read companions |
| `getUserCompanions` | Companions by author |
| `addToSessionHistory` | Record a finished session |
| `getRecentSessions`, `getUserSessions` | Read history |
| `addBookmark`, `removeBookmark`, `getBookmarkedCompanions` | Bookmarks |
| `newCompanionPermissions` | Check the plan limit |

## Plans and limits

| Entitlement | Companions allowed |
|---|---|
| `pro` plan | Unlimited |
| `3_companion_limit` feature | 3 |
| `10_companion_limit` feature | 10 |
| None | 0 |

`SUBSCRIPTION_LIMITS` in `constants/index.ts` is not what enforces these limits.

## Deployment

The app can be deployed to Vercel or any Node.js host that runs Next.js.

1. Add the environment variables to your host.
2. Replace the Sentry DSN in `instrumentation-client.ts`, `sentry.server.config.ts` and `sentry.edge.config.ts`, and the `org` and `project` in `next.config.ts`.
3. Use production keys for Clerk.
4. Remove the Sentry example page and route.

The build downloads a Google Font, so it needs internet access.

## Known limitations

- `next.config.ts` ignores TypeScript and ESLint errors during builds, and the type check reports errors.
- The `/companions` page reads `searchParams` without awaiting it, which is deprecated in Next.js 15.
- Bookmark icons do not reflect saved bookmarks after a reload, because `bookmarked` is never loaded.
- The library shows the first 10 results and has no pagination controls.
- The session duration is displayed but not enforced.
- Transcripts are not saved.
- An invalid companion ID causes an error instead of a not-found page.
- There are no automated tests.

## Security

| Issue | Recommended fix |
|---|---|
| Clerk keys appear in `Steps to install Clerk.txt` | Rotate them, delete the file and purge it from Git history |
| `createCompanion` does not re-check sign-in or the plan limit | Enforce both inside the server action |
| Search text is inserted into a PostgREST filter string | Validate and escape it |
| The assistant configuration is built in the browser | Restrict the Vapi public key to your domains and set usage limits |
| Sentry traces every request, records session replays and test routes are public | Lower sample rates, review data collection and remove test routes |

Student speech is processed by third-party services. Tell users, and obtain consent where required, especially for minors.

## Roadmap

- Ship database migrations
- Server-side quota enforcement
- Saved transcripts and session summaries
- Pagination and working bookmark state
- Session time limits
- Tests and CI with type checking enabled

## Contributing

1. Fork the repository and create a feature branch.
2. Make focused changes and run `yarn build`.
3. Never commit keys or `.env` files.
4. Open a pull request.

## License

No license file is included, so reuse rights are not granted by default. Add a `LICENSE` file to state the terms.
