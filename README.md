# Next.js AI Boilerplate

A production-ready Next.js 16 boilerplate with AI capabilities, authentication, database, and all the modern tools you need to build sophisticated AI applications.

## Features

- **Next.js 16** with App Router and Turbopack
- **TypeScript** for type safety
- **Tailwind CSS v4** with CSS-first configuration
- **shadcn/ui** for beautiful, accessible components
- **Better Auth** for authentication (email/password + OAuth)
- **Drizzle ORM** with Neon Postgres (serverless)
- **Vercel AI SDK 5** with streaming support
- **Mastra SDK** for advanced AI workflows
- **TanStack Query v5** for data fetching
- **React Email** + Resend for email delivery
- **File Uploads** with processing
- **Vector Storage & RAG** capabilities
- **Function/Tool Calling** support

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 16 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Authentication | Better Auth |
| Database | Neon Postgres |
| ORM | Drizzle ORM |
| AI SDK | Vercel AI SDK 5 |
| AI Orchestration | Mastra SDK |
| Data Fetching | TanStack Query v5 |
| Email | React Email + Resend |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 20+
- npm, pnpm, or yarn
- A Neon Postgres database
- API keys for AI providers (OpenAI, Anthropic, or Google)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-ai-boilerplate
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Database
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key-min-32-chars-long"
BETTER_AUTH_URL="http://localhost:3000"

# AI Providers (at least one required)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
GOOGLE_API_KEY="..."

# Email (optional for development)
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"

# OAuth (optional)
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

4. Set up the database:
```bash
npm run db:push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/         # Better Auth endpoints
│   │   ├── chat/         # AI chat endpoint
│   │   ├── upload/       # File upload endpoint
│   │   └── embeddings/   # Vector embeddings endpoint
│   ├── chat/             # Chat interface page
│   ├── globals.css       # Tailwind v4 CSS with @theme
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── providers.tsx     # Client providers (TanStack Query, Theme)
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── file-upload.tsx   # File upload component
├── emails/               # React Email templates
│   └── welcome.tsx       # Welcome email template
├── lib/                  # Utility libraries
│   ├── ai/              # AI-related utilities
│   │   ├── embeddings.ts
│   │   ├── providers.ts
│   │   ├── rag.ts
│   │   └── tools.ts
│   ├── db/              # Database
│   │   ├── index.ts
│   │   └── schema.ts
│   ├── mastra/          # Mastra configuration
│   │   └── index.ts
│   ├── auth.ts          # Better Auth server config
│   ├── auth-client.ts   # Better Auth client
│   ├── email.ts         # Email utilities
│   ├── env.ts           # Environment validation
│   └── utils.ts         # Utility functions
├── .env.example         # Environment variables template
├── components.json      # shadcn/ui config
├── drizzle.config.ts    # Drizzle Kit config
├── next.config.ts       # Next.js config
├── package.json         # Dependencies
├── postcss.config.mjs   # PostCSS config (Tailwind v4)
└── tsconfig.json        # TypeScript config
```

## Key Features Explained

### AI Chat with Streaming

The chat interface (`/chat`) uses the AI SDK 5 with Server-Sent Events for streaming responses:

```typescript
// app/api/chat/route.ts
import { streamText } from 'ai';

const result = streamText({
  model: getModel(modelId),
  messages: coreMessages,
  tools,
  maxSteps: 5,
});

return result.toDataStreamResponse();
```

### Authentication

Better Auth provides a modern, type-safe authentication system:

```typescript
// lib/auth.ts
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg' }),
  emailAndPassword: { enabled: true },
  socialProviders: { /* ... */ },
});
```

### Database with Drizzle ORM

Using modern identity columns (2025 standard):

```typescript
// lib/db/schema.ts
export const users = pgTable('users', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  // ... other fields
  ...timestamps, // Reusable timestamp pattern
});
```

### RAG (Retrieval Augmented Generation)

Vector embeddings for semantic search:

```typescript
// lib/ai/rag.ts
const contexts = await retrieveContext(query, {
  limit: 5,
  similarityThreshold: 0.7,
});
```

### File Uploads

Drag-and-drop file uploads with progress:

```typescript
import { FileUpload } from '@/components/file-upload';

<FileUpload onUpload={(file) => console.log(file)} />
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate migrations
- `npm run db:migrate` - Run migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio
- `npm run email:dev` - Preview emails in development

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

This boilerplate can be deployed to any platform that supports Next.js:
- AWS Amplify
- Netlify
- Railway
- Fly.io
- Docker

## Environment Variables

See `.env.example` for all available environment variables.

### Required
- `DATABASE_URL` - Neon Postgres connection string
- `BETTER_AUTH_SECRET` - Secret for auth (min 32 chars)
- `BETTER_AUTH_URL` - Your app URL
- `NEXT_PUBLIC_APP_URL` - Public app URL
- At least one AI provider API key

### Optional
- OAuth provider credentials
- Resend API key for emails
- File upload configuration

## Adding AI Providers

The boilerplate supports multiple AI providers out of the box:

```typescript
// lib/ai/providers.ts
export const models = {
  'gpt-4o': openai('gpt-4o'),
  'claude-3-5-sonnet': anthropic('claude-3-5-sonnet-20241022'),
  'gemini-2.0-flash': google('gemini-2.0-flash-exp'),
};
```

## Customization

### Adding shadcn/ui Components

```bash
npx shadcn@latest add button
```

### Creating Custom Tools

Add tools for function calling in `lib/ai/tools.ts`:

```typescript
export const tools = {
  myTool: tool({
    description: 'My custom tool',
    parameters: z.object({ /* ... */ }),
    execute: async (params) => { /* ... */ },
  }),
};
```

### Custom Email Templates

Create new templates in `emails/` directory using React Email components.

## Best Practices

1. **Environment Variables**: Use `@t3-oss/env-nextjs` for type-safe env vars
2. **Database Queries**: Use Drizzle's query builder for type-safe queries
3. **Error Handling**: Implement proper error boundaries
4. **Loading States**: Use React Suspense and loading.tsx files
5. **Authentication**: Check session on protected routes
6. **Rate Limiting**: Implement rate limiting for API routes
7. **Monitoring**: Add error tracking (Sentry, etc.)

## Troubleshooting

### Database Connection Issues
- Ensure your Neon database is active
- Check DATABASE_URL format
- Verify SSL mode is set correctly

### AI Provider Errors
- Verify API keys are correct
- Check provider availability
- Review rate limits

### Build Errors
- Clear `.next` directory
- Delete `node_modules` and reinstall
- Check TypeScript errors

## Contributing

Contributions are welcome! Please open an issue or submit a PR.

## License

MIT

## Support

For issues and questions:
- Open a GitHub issue
- Check the [Next.js docs](https://nextjs.org/docs)
- Review [AI SDK docs](https://sdk.vercel.ai/docs)
- Read [Drizzle ORM docs](https://orm.drizzle.team)

## Acknowledgments

Built with:
- [Next.js](https://nextjs.org)
- [Vercel AI SDK](https://sdk.vercel.ai)
- [Drizzle ORM](https://orm.drizzle.team)
- [Better Auth](https://better-auth.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
