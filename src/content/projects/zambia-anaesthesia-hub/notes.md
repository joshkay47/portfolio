## ENGINEERING NOTES

### MOTIVATION

The goal is to help healthcare professionals in Zambia access critical information resources on their phones, even without an internet connection, since network reliability can be low in some areas. The idea came from my brother, an anaesthesiologist at the University Teaching Hospital (UTH) in Lusaka.

### DESIGN DECISIONS

The most consequential design decision is bundling the files into the app package itself, rather than always reading them from the cloud, which circumvents poor network conditions.

However, medicine is an evolving practice, so new documents sometimes need to be added or old ones edited. A hidden part of the app lets an admin add and update content. From the user's perspective, the app syncs this new content only when it can (when the internet connection is reliable), and it stays downloaded from then on. There is no need to update the app through the Google Play Store or the Apple App Store.

### WORKING WITH DOCTORS

This was the kind of project where working closely with the target audience was very important. I uploaded the first set of critical documents, as identified by the doctors, so these would always be available. I recently ran a closed beta with more than 10 doctors at UTH, and the app has now been pushed to both the iOS and Android app stores. I'm collecting feedback and will keep improving it as I go.
