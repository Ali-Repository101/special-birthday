/**
 * Everything you might want to change lives in this file:
 * password, quiz, photos, videos, music, dates and every message on screen.
 */

export type PasswordQuestion = {
  question: string;
  hint: string;
  placeholder: string;
  /** Any of these is accepted. Capital letters and extra spaces are ignored. */
  acceptedAnswers: string[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  /** Must match one of the options exactly. */
  answer: string;
  /** Shown when the right answer is picked. */
  praise: string;
};

type MemoryBase = {
  /** A local path ("/images/memory-1.jpg") or a full Cloudinary URL. */
  src: string;
  caption: string;
  /** Describes the photo or video for screen readers. */
  alt: string;
  /** "wide" cards take a full row on phones; "tall" cards sit side by side. */
  size: "wide" | "tall";
  /** Which part stays visible when the card crops it, e.g. "50% 80%". */
  focus?: string;
};

export type PhotoMemory = MemoryBase & { type: "photo" };

export type VideoMemory = MemoryBase & {
  type: "video";
  /** The second of the video to use as its cover picture. */
  coverAt: number;
};

export type Memory = PhotoMemory | VideoMemory;

/* ------------------------------------------------------------------ */
/* Date                                                                */
/* ------------------------------------------------------------------ */

export const celebration = {
  /** 2 January 2027, 12:00 AM in India. "+05:30" is the Asia/Kolkata offset. */
  startsAt: "2027-01-02T00:00:00+05:30",
  /**
   * true  = the quiz and everything after it stay closed until startsAt.
   * false = visitors can carry on past the countdown at any time.
   * Either way, adding ?preview to the URL lets you skip the wait.
   */
  lockUntilBirthday: true,
};

/* ------------------------------------------------------------------ */
/* Browser tab and link preview (kept vague so it does not spoil it)   */
/* ------------------------------------------------------------------ */

export const site = {
  title: "A little surprise is waiting for you",
  description: "Someone made this just for you.",
};

/* ------------------------------------------------------------------ */
/* 1. Password entrance. A playful gate, not real security.            */
/* ------------------------------------------------------------------ */

export const passwordGate = {
  heading: "A Little Surprise Is Waiting For You...",
  subtitle: "But first, prove that you know the birthday girl!",
  submitLabel: "Open the surprise",
  emptyMessage: "Type a name first, then try the lock.",
  wrongMessages: [
    "Hmm, the lock didn't budge. Try again!",
    "Not quite! Think of your favourite person to gossip with.",
    "Still locked! Peek at the hint?",
  ],
  successMessage: "Click! You're in.",
  countdownLabel: "Counting down to 2 January 2027",
  birthdayLabel: "It's finally the big day!",
};

/**
 * Type this in the password box to skip the countdown and go straight to the
 * quiz. Anyone who guesses it gets in early, so set it to "" to turn it off.
 */
export const adminCode: string = "admin";

/** Add more objects here to ask more than one question, one after another. */
export const passwordQuestions: PasswordQuestion[] = [
  {
    question: "Who is your best friend?",
    hint: "Hint: Her name starts with S 😉",
    placeholder: "Type her name",
    acceptedAnswers: ["Samia"],
  },
];

/* ------------------------------------------------------------------ */
/* 2. Countdown                                                        */
/* ------------------------------------------------------------------ */

export const countdown = {
  heading: "Shhh... it's almost time",
  subtitle:
    "Your surprise opens the moment the clock strikes twelve on 2 January.",
  timezoneNote: "Midnight, India time",
  units: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
  continueLabel: "Continue",
  celebrationHeading: "It's time!",
  celebrationSubtitle: "The clock struck twelve, and today belongs to you.",
  celebrationButton: "Let's begin",
};

/* ------------------------------------------------------------------ */
/* 3. Quiz                                                             */
/* ------------------------------------------------------------------ */

export const quiz = {
  heading: "Let's see how well you know yourself! 💗",
  subtitle: "Answer all five questions to unlock your birthday surprise.",
  wrongMessages: [
    "Hehe, are you sure? Try another one!",
    "Nope! The real Inait would know this.",
    "So close! Have one more go.",
  ],
  completeHeading: "OMG! You passed the Samia test! 🎉",
  completeSubtitle: "You know yourself pretty well!",
  completeButton: "Unlock My Surprise 💝",
};

export const quizQuestions: QuizQuestion[] = [
  {
    question: "What is Samia's favourite subject?",
    options: ["Hindi", "English", "Maths", "Science"],
    answer: "Maths",
    praise: "Correct! It all adds up.",
  },
  {
    question: "What is her favourite chocolate?",
    options: ["Dairy Milk", "KitKat", "Five Star"],
    answer: "KitKat",
    praise: "Yes! Time to have a break.",
  },
  {
    question: "What is her favourite country?",
    options: ["South Korea", "Japan", "Australia"],
    answer: "Japan",
    praise: "Right! Cherry blossoms are calling.",
  },
  {
    question: "Which K-pop group does she like?",
    options: ["BLACKPINK", "BTS", "BABYMONSTER"],
    answer: "BLACKPINK",
    praise: "Blackpink in your area!",
  },
  {
    question: "What is her favourite cartoon?",
    options: ["Doraemon", "Anime", "Shinchan", "Motu Patlu"],
    answer: "Anime",
    praise: "Of course! Main character energy.",
  },
];

/* ------------------------------------------------------------------ */
/* 4. Flower shower                                                    */
/* ------------------------------------------------------------------ */

export const flowerShower = {
  opening: "Someone Very Special Was Born Today...",
  heading: "Happy Birthday, Inait! 🎂",
  subtitle: "Welcome to your 14th chapter!",
  button: "Step inside",
};

/* ------------------------------------------------------------------ */
/* 5. Birthday welcome                                                 */
/* ------------------------------------------------------------------ */

export const welcome = {
  heading: "Happy 14th Birthday, Inait! 💗",
  subtitle: "Aaj ka din sirf tumhara hai!",
  message:
    "May your smile always stay this beautiful, your dreams keep getting bigger, and your life always be filled with happiness, laughter, and beautiful memories.",
  candlesLabel: "Make a wish and blow out the candles",
  candlesPrompt: "Make a wish, then tap the cake",
  candlesDone: "Wish made! It's a secret now.",
  button: "See the memories",
};

export const music = {
  /** Swap the file in public/audio, or paste a full URL here. */
  src: "/audio/birthday-music.mp3",
  /** 0 to 1. Music fades in to this level and never starts louder. */
  volume: 0.35,
  inviteLabel: "Turn on the music",
  errorLabel: "Music couldn't load",
};

/* ------------------------------------------------------------------ */
/* 6. Memories: photos and videos, from your own Cloudinary URLs       */
/* ------------------------------------------------------------------ */

export const gallery = {
  heading: "Little Moments, Beautiful Memories ✨",
  subtitle: "Tap a photo to look closer, or a video to relive it.",
  fallback: "This memory is on its way",
  videoLabel: "Video",
  videoError: "This video couldn't load just now.",
  retryLabel: "Try again",
  closeLabel: "Close",
  button: "One more thing...",
};

/**
 * Shown in this order, photos and videos together. "a_-90" and "a_90" in a URL
 * turn it upright; those were uploaded sideways.
 */
export const memories: Memory[] = [
  {
    type: "photo",
    src: "https://res.cloudinary.com/ocah0kcb/image/upload/a_-90/v1798274626/WhatsApp_Image_2026-12-26_at_2.09.15_PM.jpg",
    caption: "A little moment, a big memory.",
    alt: "Two friends leaning their heads together with little golden moons on their faces",
    size: "wide",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/ocah0kcb/video/upload/v1798440208/WhatsApp_Video_2026-12-28_at_12.10.08_PM.mp4",
    coverAt: 1,
    caption: "More memories, more laughter!",
    alt: "Video of two friends standing close together on a rooftop",
    size: "tall",
    focus: "50% 75%",
  },
  {
    type: "photo",
    src: "https://res.cloudinary.com/ocah0kcb/image/upload/a_-90/v1798274626/WhatsApp_Image_2026-12-26_at_2.09.13_PM.jpg",
    caption: "Life is better with beautiful memories.",
    alt: "Two friends side by side, smiling in warm light",
    size: "tall",
    focus: "56% 50%",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/ocah0kcb/video/upload/a_90/v1798440215/WhatsApp_Video_2026-12-27_at_11.21.32_PM.mp4",
    coverAt: 3,
    caption: "Some smiles deserve a replay.",
    alt: "Video of two friends together, one smiling with hands raised",
    size: "wide",
  },
  {
    type: "photo",
    src: "https://res.cloudinary.com/ocah0kcb/image/upload/a_-90/v1798274626/WhatsApp_Image_2026-12-26_at_2.09.08_PM.jpg",
    caption: "Keep smiling, always!",
    alt: "Two friends taking a selfie together at home",
    size: "wide",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/ocah0kcb/video/upload/v1798440220/WhatsApp_Video_2026-12-28_at_12.10.07_PM.mp4",
    coverAt: 3,
    caption: "Your story is just getting started.",
    alt: "Video of two friends under a bright blue sky",
    size: "tall",
    focus: "50% 45%",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/ocah0kcb/video/upload/v1798440215/WhatsApp_Video_2026-12-27_at_11.24.04_PM.mp4",
    coverAt: 0,
    caption: "A moment worth pressing play for.",
    alt: "Selfie video of two friends, one smiling at the camera",
    size: "tall",
  },
  {
    type: "photo",
    src: "https://res.cloudinary.com/ocah0kcb/image/upload/a_-90/v1798274625/WhatsApp_Image_2026-12-26_at_2.09.16_PM.jpg",
    caption: "Your happiness is contagious.",
    alt: "Two friends in a close-up selfie, one with a big smile",
    size: "wide",
  },
];

/* ------------------------------------------------------------------ */
/* 7. Forever best friends                                             */
/* ------------------------------------------------------------------ */

export const bestFriend = {
  heading: "Ek Important Sawaal Hai... 💗",
  question: "Will you be my forever best friend?",
  yesLabel: "YES 💖",
  noLabel: "NO 🙈",
  /** Shown one after another each time the NO button runs away. */
  dodgeMessages: [
    "Oops, it slipped away!",
    "That button is a little shy.",
    "Nice try! The other one stays still.",
    "It really doesn't want to be pressed.",
    "Psst... YES is right there.",
  ],
  acceptedHeading: "Yayyyy! I knew it! 🥹💗",
  acceptedMessage: [
    "Dosti ka matlab sirf saath rehna nahi hota, balki har chhoti khushi mein muskurana aur har naye din mein naye sapne dekhna hota hai.",
    "Bas aise hi hamesha haste rehna, apne dreams follow karna aur life ke har moment ko enjoy karna.",
    "Aur haan, chahe kitne bhi saal beet jaayein, tumhari smile kabhi kam nahi honi chahiye!",
    "Forever best friends? Obviously YES! 💖",
  ],
  button: "One last surprise",
};

/* ------------------------------------------------------------------ */
/* 8. Final message                                                    */
/* ------------------------------------------------------------------ */

export const finalMessage = {
  heading: "Once Again, Happy Birthday Inait! 🎂",
  paragraphs: [
    "14 years of being amazing, and countless beautiful moments still waiting to happen.",
    "May this new chapter bring you happiness, confidence, amazing friendships, exciting adventures, and everything that makes you smile.",
    "Never stop being the wonderful person you are.",
    "Keep shining, keep smiling, and keep making beautiful memories.",
    "Lots of love and best wishes! 💗",
  ],
  signOff: "Made with lots of love, just for you. ✨",
  replayButton: "Replay the surprise",
};
