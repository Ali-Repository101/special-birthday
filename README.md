# Inait's 14th birthday surprise

A guided, one-screen-at-a-time birthday experience built with Next.js, Tailwind CSS and Framer Motion. There is no backend, database or environment variable.

Password → countdown → quiz → flower shower → welcome → photos and videos → best friends → final message

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Change things

Everything is in `config/birthday.ts`:

| What | Where |
| --- | --- |
| Password question and accepted answers | `passwordQuestions` |
| Quiz questions, options and answers | `quizQuestions` |
| Photos, videos and captions | `memories` (paste a Cloudinary URL into `src`; videos also take `coverAt`, the second to use as the cover) |
| Music file and volume | `music` (or replace `public/audio/birthday-music.mp3`) |
| Birthday date and midnight lock | `celebration` |
| Messages and button labels | the section named after each screen |

## See it before the birthday

The quiz and everything after it stay closed until 2 January 2027, 12:00 AM India time. Open `/?preview` to get a Continue button on the countdown. You can also set `adminCode` to a secret word that skips straight to the quiz when typed in the password box, or to `""` to turn that off. To remove the wait for everyone, set `lockUntilBirthday: false`.

## Good to know

- The password is only a playful gate. Answers ship in the page's code, and photos and videos can be opened by anyone who has their URL.
- The placeholder photos are illustrations made for this project. The placeholder music is a synthesised music-box version of the traditional, public-domain birthday tune.

## Deploy to Vercel

Run `npx vercel --prod` in this folder, or push it to GitHub and import the repository at vercel.com/new. The default settings work.
