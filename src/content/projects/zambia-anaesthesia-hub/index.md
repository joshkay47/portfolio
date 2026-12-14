---
title: "Zambia Anaesthesia Hub"
draft: false         # set to false when the page is ready to go live
order: 2
kind: "App"
years: "2026"
summary: "Zambia Anaesthesia Hub is a clinical reference app for anaesthesia teams in Zambia, built to work reliably at the point of care — with or without internet."

cover:
  src: ./screen-1.png
  alt: "Zambia Anaesthesia Hub on iPhone: the home screen with Emergency, Checklists and Department Guidelines tabs, listing emergency references such as Adult ALS Algorithm 2025, Anaphylaxis and Cardiac Arrest."
  credit: ""
  fit: top          # cover, contain or top

facts: []
# facts:
#   - label: ""
#     value: ""

links:
  - label: "Zambia Anaesthesia Hub"
    url: "https://apps.apple.com/us/app/zambia-anaesthesia-hub/id6764765329"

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
      alt: "Document screen for the Adult ALS Algorithm 2025, with buttons to open the document and add a bookmark."
      caption: ""
    - src: ./screen-3.png
      alt: "Bookmarks screen, empty, explaining that tapping the bookmark icon on a document keeps it close at hand."
      caption: ""
    - src: ./screen-4.png
      alt: "Settings screen with options to check for updates and keep emergency content offline, plus legal, support, about and version entries."
      caption: ""
    - src: ./screen-5.png
      alt: "Search screen with the query cardiac, returning Bradycardia, Cardiac Arrest and Tachycardia emergency references."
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

The app includes daily machine check checklists, RSI and situational checklists, resuscitation algorithms, an emergency quick reference handbook, and obstetric epidural guidelines.

Emergency content is stored on-device so critical references are always available, even in facilities with limited connectivity. No login required to read.

Content is organised into Checklists, Emergency, and Department Guidelines for fast navigation when it matters most.

## ENGINEERING NOTES

### MOTIVATION

The goal is to help healthcare professionals in Zambia access critical information resources on their phones, even without an internet connection, since network reliability can be low in some areas. The idea came from my brother, an anaesthesiologist at the University Teaching Hospital (UTH) in Lusaka.

### DESIGN DECISIONS

The most consequential design decision is bundling the files into the app binary itself, rather than always reading them from the cloud, which circumvents poor network conditions.

However, medicine is an evolving practice, so new documents sometimes need to be added or old ones edited. A hidden part of the app lets an admin add and update content. From the user's perspective, the app syncs this new content only when it can (when the internet connection is reliable), and it stays downloaded from then on. There is no need to update the app through the Google Play Store or the Apple App Store.

### WORKING WITH DOCTORS

This was the kind of project where working closely with the target audience was very important. I uploaded the first set of critical documents, as identified by the doctors, so these would always be available. I recently ran a closed beta with more than 10 doctors at UTH, and the app has now been pushed to both the iOS and Android app stores. I'm collecting feedback and will keep improving it as I go.
