// The Builds page: each section, its clip in public/clips and its caption.
export interface Reel { name: string; ratio: string; items: { t: string; src: string; c: string }[] }
export const reels: Record<string, Reel> = {
  "mc": {
    "name": "Mission Control",
    "ratio": "16/10",
    "items": [
      {
        "t": "Home",
        "src": "/clips/home.mp4",
        "c": "The next thing to do, picked by date. Notes and reading sit under it."
      },
      {
        "t": "Dashboard",
        "src": "/clips/dashboard.mp4",
        "c": "The week in numbers: lectures, focus, projects, sleep and what got sent."
      },
      {
        "t": "Study",
        "src": "/clips/study.mp4",
        "c": "Every lecture still to cover, with notes, flashcards and a tutor."
      },
      {
        "t": "Projects",
        "src": "/clips/projects.mp4",
        "c": "Where each project stands, what is left and what happened last."
      },
      {
        "t": "Career",
        "src": "/clips/career.mp4",
        "c": "Every application by stage, with its dates and next step."
      },
      {
        "t": "Focus",
        "src": "/clips/focus.mp4",
        "c": "A timer with music and background sound. Every session is logged by type."
      },
      {
        "t": "Professor",
        "src": "/clips/professor.mp4",
        "c": "Short lessons outside the degree. Each idea learned joins the graph."
      },
      {
        "t": "Health",
        "src": "/clips/health.mp4",
        "c": "Recovery, sleep and strain from a Whoop band."
      },
      {
        "t": "Writing",
        "src": "/clips/writing.mp4",
        "c": "Each note is judged against a set standard before it becomes a post."
      },
      {
        "t": "Shortcuts",
        "src": "/clips/anywhere.mp4",
        "c": "Jump to anything, write down a thought, or switch to dark."
      }
    ]
  },
  "notch": {
    "name": "Notch",
    "ratio": "2/1",
    "items": [
      {
        "t": "Closed",
        "src": "/clips/nclosed.mp4",
        "c": "Shows what is playing, a running timer, volume and charging."
      },
      {
        "t": "Home",
        "src": "/clips/nhome.mp4",
        "c": "Music, a focus timer, today’s plan and a quick note."
      },
      {
        "t": "Up next",
        "src": "/clips/nupnext.mp4",
        "c": "The same list as Mission Control. Tick something off or add to it."
      },
      {
        "t": "Calendar",
        "src": "/clips/ncalendar.mp4",
        "c": "The week’s classes and deadlines."
      },
      {
        "t": "Prompt",
        "src": "/clips/nprompt.mp4",
        "c": "A script that sits under the camera, for calls and recordings."
      }
    ]
  }
};
