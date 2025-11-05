# Setup Guide

This guide will help you set up the Next.js AI Boilerplate from scratch.

## Step 1: Database Setup (Neon Postgres)

1. Go to [Neon](https://neon.tech) and create an account
2. Create a new project
3. Copy your connection string (it looks like: `postgresql://user:password@host/database?sslmode=require`)
4. Enable pgvector extension:
   - Go to your project dashboard
   - Navigate to SQL Editor
   - Run: `CREATE EXTENSION IF NOT EXISTS vector;`

## Step 2: Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### Required Variables

**Database:**
```env
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
```

**Better Auth:**
Generate a secret key (32+ characters):
```bash
openssl rand -base64 32
```

Add to .env:
```env
BETTER_AUTH_SECRET="your-generated-secret"
BETTER_AUTH_URL="http://localhost:3000"
```

**Public URL:**
```env
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_UPLOAD_MAX_SIZE="10485760"
NEXT_PUBLIC_MAX_FILE_COUNT="10"
```

### AI Provider API Keys

You need at least one AI provider. Get API keys from:

**OpenAI:**
1. Go to [OpenAI Platform](https://platform.openai.com)
2. Create an account and add billing
3. Generate API key at https://platform.openai.com/api-keys

```env
OPENAI_API_KEY="sk-..."
```

**Anthropic (Claude):**
1. Go to [Anthropic Console](https://console.anthropic.com)
2. Create an account
3. Generate API key

```env
ANTHROPIC_API_KEY="sk-ant-..."
```

**Google (Gemini):**
1. Go to [Google AI Studio](https://aistudio.google.com)
2. Create an account
3. Generate API key

```env
GOOGLE_API_KEY="..."
```

### Optional: Email (Resend)

For email functionality:

1. Go to [Resend](https://resend.com)
2. Create an account
3. Verify your domain or use their test domain
4. Generate API key

```env
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"
```

### Optional: OAuth Providers

**GitHub OAuth:**
1. Go to GitHub Settings > Developer Settings > OAuth Apps
2. Create new OAuth App
3. Set callback URL: `http://localhost:3000/api/auth/callback/github`

```env
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

**Google OAuth:**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Set callback URL: `http://localhost:3000/api/auth/callback/google`

```env
GOOGLE_CLIENT_ID="...apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="..."
```

## Step 3: Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

## Step 4: Database Migration

Push the schema to your database:

```bash
npm run db:push
```

This will create all necessary tables:
- users
- sessions
- accounts
- verifications
- conversations
- messages
- files
- embeddings

## Step 5: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 6: Test the Application

### Test Chat
1. Go to http://localhost:3000/chat
2. Send a message
3. You should see a streaming response

### Test Authentication (optional if configured)
1. Go to http://localhost:3000/auth/signin
2. Create an account
3. Verify email if configured

### Test File Upload
1. Create a file upload test page
2. Upload a file
3. Check database for file record

## Troubleshooting

### Database Connection Failed
- Check DATABASE_URL format
- Ensure database is active on Neon
- Verify SSL mode is set
- Check firewall/network settings

### AI Provider Errors

**"API key not found"**
- Verify API key is in .env
- Restart dev server after changing .env
- Check for typos in variable names

**"Rate limit exceeded"**
- Check your provider's rate limits
- Verify billing is set up
- Try different model

**"Model not found"**
- Ensure you're using correct model names
- Check `lib/ai/providers.ts` for available models

### Better Auth Issues

**"Secret too short"**
- Secret must be at least 32 characters
- Use `openssl rand -base64 32` to generate

**"Session not found"**
- Clear browser cookies
- Check BETTER_AUTH_URL matches your app URL

### Build Errors

**TypeScript errors:**
```bash
# Check for errors
npx tsc --noEmit

# Clear cache
rm -rf .next
npm run dev
```

**Module not found:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Customize UI**: Modify components in `components/` directory
2. **Add Features**: Create new pages and API routes
3. **Configure AI**: Adjust models and tools in `lib/ai/`
4. **Style**: Customize Tailwind theme in `app/globals.css`
5. **Deploy**: Follow deployment guide in README.md

## Database Management

### View Database
```bash
npm run db:studio
```

Opens Drizzle Studio at http://localhost:4983

### Generate Migration
```bash
npm run db:generate
```

### Run Migration
```bash
npm run db:migrate
```

## Email Development

Preview emails in development:
```bash
npm run email:dev
```

Opens email preview at http://localhost:3000

## Production Checklist

Before deploying to production:

- [ ] Change BETTER_AUTH_URL to production URL
- [ ] Use production database (not dev)
- [ ] Add all environment variables to hosting platform
- [ ] Set up proper file storage (S3, R2, etc.)
- [ ] Enable error tracking (Sentry, etc.)
- [ ] Set up monitoring and analytics
- [ ] Configure rate limiting
- [ ] Review security settings
- [ ] Test authentication flow
- [ ] Test AI responses
- [ ] Verify email delivery
- [ ] Check OAuth callbacks

## Getting Help

- **Documentation**: Check README.md for detailed info
- **Next.js**: https://nextjs.org/docs
- **AI SDK**: https://sdk.vercel.ai/docs
- **Drizzle**: https://orm.drizzle.team
- **Better Auth**: https://better-auth.com
- **Issues**: Open GitHub issue with error details
