# StudyBloom

StudyBloom is a React + Vite study helper with subject-wise questions, diagrams, and an AI tutor that can explain questions and screenshots.

## Run locally

1. Install Node.js, then open a terminal in this project folder.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and fill in the Gemini and Supabase values described below.
4. Start the app with `npm run dev` and open the local URL shown in the terminal.

## Gemini tutor key

Create a key in Google AI Studio and put it in the server-only `GEMINI_API_KEY` variable in `.env`. Do not add a `VITE_` prefix to this secret.

## Supabase chat history

1. Create a Supabase project.
2. In the Supabase Dashboard, open **SQL Editor**, paste and run [`supabase/schema.sql`](supabase/schema.sql).
3. In **Authentication > Sign In / Providers**, enable **Allow anonymous sign-ins**.
4. In **Project Settings > API**, copy the Project URL and publishable key (or legacy anon key) into `.env`:

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   ```

5. Restart `npm run dev` after editing `.env`.

The tutor saves text messages to Supabase and reloads them when the tutor opens. Uploaded screenshot files are sent to Gemini for that question but are not stored in the database. Anonymous chat history belongs to that browser profile; it does not transfer to another browser/device or survive clearing browser data. The database uses Row Level Security so a browser session can access only its own messages.

The Supabase publishable/anon key is intended for browser use; the SQL policies are what restrict access. Never put a Supabase `service_role` key or the Gemini key in a `VITE_` variable or commit either secret to GitHub.

## Push to GitHub

Create an empty repository on GitHub, then from this project folder run:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The `.env` file is ignored by Git. Add the environment variables separately to any hosting provider before deploying.
