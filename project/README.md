# AIMate - AI-Powered Career Preparation Platform

A comprehensive MVP platform that helps professionals enhance their career preparation with three core AI-powered tools: Resume Analyzer, SOP Generator, and Cold Email Generator.

## 🚀 Features

### Core AI Tools
- **Resume Analyzer**: Upload PDF/DOCX resumes to get ATS compatibility scores and improvement suggestions
- **SOP Generator**: Create compelling statements of purpose with customizable tones using Claude 3.5
- **Cold Email Generator**: Generate personalized networking emails with A/B testing variations

### Platform Features
- Modern, responsive UI with ShadCN components
- User authentication via Supabase Auth
- File upload capabilities with progress tracking
- Real-time AI processing with loading states
- Database persistence for user data and analysis results

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS, ShadCN UI
- **State Management**: Zustand
- **Forms & Validation**: React Hook Form + Zod
- **Backend**: Next.js API routes
- **Database**: PostgreSQL via Supabase
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **AI APIs**: OpenAI GPT-4o, Claude 3.5 Sonnet
- **Document Processing**: pdf-parse, mammoth

## 🏗 Setup Instructions

1. **Clone and Install**
   ```bash
   git clone <repository>
   cd aimate
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys:
   - Supabase project URL and keys
   - OpenAI API key
   - Claude API key

3. **Database Setup**
   Create tables in your Supabase project:
   ```sql
   -- Users table (handled by Supabase Auth)
   
   -- Resumes table
   create table resumes (
     id uuid default gen_random_uuid() primary key,
     user_id uuid references auth.users(id) on delete cascade,
     file_name text not null,
     content text,
     score integer,
     feedback jsonb,
     created_at timestamp with time zone default now()
   );
   
   -- SOPs table
   create table sops (
     id uuid default gen_random_uuid() primary key,
     user_id uuid references auth.users(id) on delete cascade,
     program_name text not null,
     content text not null,
     tone text not null,
     word_count integer,
     created_at timestamp with time zone default now()
   );
   
   -- Emails table
   create table emails (
     id uuid default gen_random_uuid() primary key,
     user_id uuid references auth.users(id) on delete cascade,
     target_role text not null,
     context text not null,
     tone text not null,
     variations text[],
     created_at timestamp with time zone default now()
   );
   
   -- Enable RLS
   alter table resumes enable row level security;
   alter table sops enable row level security;
   alter table emails enable row level security;
   
   -- Create policies
   create policy "Users can manage their own resumes" on resumes
     for all using (auth.uid() = user_id);
   
   create policy "Users can manage their own sops" on sops
     for all using (auth.uid() = user_id);
   
   create policy "Users can manage their own emails" on emails
     for all using (auth.uid() = user_id);
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
aimate/
├── app/
│   ├── api/                     # API routes
│   │   ├── analyze-resume/      # Resume analysis endpoint
│   │   ├── generate-sop/        # SOP generation endpoint
│   │   └── generate-email/      # Email generation endpoint
│   ├── dashboard/               # Main dashboard
│   ├── page.tsx                 # Landing page
│   └── layout.tsx              # Root layout
├── components/
│   ├── auth/                    # Authentication components
│   ├── tools/                   # AI tool components
│   │   ├── ResumeAnalyzer.tsx
│   │   ├── SOPGenerator.tsx
│   │   └── EmailGenerator.tsx
│   └── ui/                      # ShadCN UI components
├── lib/
│   ├── ai/                      # AI service integrations
│   │   ├── openai.ts           # OpenAI GPT-4o integration
│   │   └── claude.ts           # Claude 3.5 integration
│   ├── supabase/               # Database client setup
│   ├── document-parser.ts      # PDF/DOCX parsing
│   ├── schemas.ts              # Zod validation schemas
│   └── store.ts                # Zustand state management
└── README.md
```

## 🎯 API Endpoints

### POST /api/analyze-resume
Analyzes uploaded resume files and provides ATS compatibility scores.

**Request**: FormData with file
**Response**: 
```json
{
  "id": "uuid",
  "score": 85,
  "suggestions": ["Use more action verbs", "Add quantified results"],
  "analysis": "Detailed analysis text",
  "rewritten": "Improved section example"
}
```

### POST /api/generate-sop
Generates personalized statements of purpose.

**Request**: 
```json
{
  "programName": "Master of Science in Computer Science",
  "personalDetails": "Background and goals...",
  "tone": "professional"
}
```

**Response**: 
```json
{
  "id": "uuid",
  "content": "Generated SOP content",
  "wordCount": 650
}
```

### POST /api/generate-email
Creates cold email variations for networking.

**Request**: 
```json
{
  "targetRole": "Software Engineer",
  "context": "Networking context...",
  "tone": "professional"
}
```

**Response**: 
```json
{
  "id": "uuid",
  "variations": ["Email variation 1", "Email variation 2"]
}
```

## 🚀 Deployment

The application is configured for deployment on Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## 🔮 Future Enhancements (Phase 2)

- Advanced resume templates and formatting
- LinkedIn profile optimization
- Interview question generation
- Cover letter creation
- Advanced analytics and insights
- Team collaboration features
- API rate limiting and usage tracking
- Premium tier with advanced AI models

## 📝 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

Built with ❤️ using Next.js, Supabase, and cutting-edge AI APIs.