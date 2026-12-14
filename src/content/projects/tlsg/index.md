---
title: "The Low Scoring Game"
draft: false         # set to false when the page is ready to go live
order: 1
kind: "App"
years: "2026"
summary: "The football prediction game where getting it exactly right scores you zero — and zero is perfection."

cover:
  src: ./screen-1.png
  alt: "The Low Scoring Game on iPhone: the Your Terraces screen, listing two prediction groups, Family and The Lads, each for the 2026 World Cup with a Predict now button."
  credit: ""
  fit: top          # cover, contain or top

facts: []
# facts:
#   - label: ""
#     value: ""

links:
  - label: "TheLowScoringGame"
    url: "https://apps.apple.com/us/app/the-low-scoring-game/id6761733132"

details:
  heading: ""
  items: []
  # items:
  #   - label: ""
  #     value: ""

gallery:
  heading: ""
  images:
    - src: ./screen-2.png
      alt: "Player profile screen showing a ring chart labelled 6 games with 3 exact, 5 correct and 2 wrong predictions, the player's rank, points and average, and their Football Identity and competition predictions."
      caption: ""
    - src: ./screen-3.png
      alt: "Open Mode screen for World Cup group-stage matches, showing two finished matches with the player's predicted scores and points, and an upcoming match with empty score boxes and a Lock In button."
      caption: ""
    - src: ./screen-4.png
      alt: "Global leaderboard listing players ranked by lowest points, each with their counts of exact, correct and wrong predictions; the player's world rank is shown at the top."
      caption: ""
  # images:
  #   - src: ./screen-1.png
  #     alt: ""
  #     caption: ""

# video:
#   heading: ""
#   url: ""           # Vimeo or YouTube link
#   file: ""          # or a file in public/videos/, e.g. videos/demo.mp4
#   title: ""
#   caption: ""
#   aspect: 16/9      # 9/16 for a phone screen recording
---

Pick scorelines for randomly selected matches. Nail the exact score? Zero points. Correct result, wrong score? One point. Get it wrong? Three points. Miss the deadline? Also three. Lowest total wins.

## TERRACE MODE

Start a terrace with your mates. Scorelines are unique per match — once someone claims a score, it's gone. First come, first served. A shameless, deeply petty co-commentator tracks every pick, every miss, every bottle job.

## OPEN MODE

Predict any match solo — no terrace needed, no scoreline restrictions. See how you stack up against everyone on the global leaderboard.

## FEATURES

- Unique scoreline mechanic — claim your prediction on the terrace before your mate does
- AI co-commentator with opinions and zero filter
- Open Mode with global leaderboard
- Premier League and international tournament support
- Football Identity — show the world your most deluded football opinions

## ENGINEERING NOTES

### MOTIVATION

I built The Low Scoring Game because I was having trouble staying in touch with my close friends around the world. Our shared interest was soccer, so I wondered if a low-effort, routine-driven (weekly) game could help. The competitive aspect of course excites my friends and me, and the inverse scoring seems to add an element of wanting even more to be perfect in your predictions.

### DESIGN DECISIONS

I use AI to roast users' predictions and accompanying hot takes, drawing on their prediction history, the team they support and other context. This simulates an element of my group's dynamics I like to call "keeping the receipts". In other words, the AI is able to encourage the banter between us, based on what we know of our friends' historical foolery.

Once a score is taken, no one else can take it. This maximises personal responsibility and ownership of one's own decision, adds to the humour, and creates a game tension: you may want to predict early, since there are more scores available to pick from, but you may also want to hold out, since you'll have more information to base your pick on.

### INITIAL EXPERIMENT

I ran the initial experiment during the World Cup. The most active groups (terraces), as defined by the lowest weekly percentage of missed predictions, were the ones where people knew each other most intimately. Even casual soccer fans seemed to be drawn in in those cases. The format of the World Cup, a short, intense burst of games, also kept people more engaged. It can be harder to sustain in the Premier League.

### FUTURE IMPROVEMENTS

I need to support more leagues, advertise the app to more users so I can analyse the data and see which patterns really hold, and expand direct communication between users in a terrace.
