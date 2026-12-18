Build a complete website called "Suraksha Nepal" about disaster management in Nepal. It must help people prepare for and survive disasters and reduce casualties. It must be genuinely useful, not just for show.

CODE RULES
- Simple HTML, CSS and JavaScript the way students learn them: plain functions, function(){} callbacks, no frameworks, no libraries, no build tools.
- NO comments of any kind in any code file.
- Never say what the site was made for.
- Keep the code simple and readable.
- Deliver all finished files FIRST (as a downloadable folder and zip), then explain setup and the main code.
- No API keys or secrets anywhere.

FILES
suraksha-nepal-app/
  server.js (Node.js backend, built-in modules only, no npm install)
  package.json (start script: node server.js)
  PROJECT_PROMPT.md
  public/ index.html, style.css, script.js (ALL JavaScript in this one file), track.html, track.js

FEATURES
1. Hero: headline "Stay calm. Know what to do.", short text about Nepal's earthquake, monsoon flood and landslide risk, a big pulsing red button "I am in danger now", and tap-to-call buttons for Police 100, Fire 101, Ambulance 102, Tourist Police 1144. A CSS clip-path mountain skyline sits at the bottom of the hero.
2. Disaster guides for earthquake, flood, landslide and fire, each with Before, During and After steps (tabs plus phase buttons). Use accurate advice: Drop, Cover, Hold for earthquakes; high ground and never cross moving water for floods; move sideways out of the path for landslides; crawl low and never go back in for fires.
3. AI Sathi, an offline rule-based safety assistant. Lowercase the question, count keyword matches for each topic, pick the highest score. Topics: the 4 disasters plus first aid for bleeding, burns and being trapped under rubble. It remembers the last topic so "what now?" or "after" continues the conversation. If the user says help, trapped or emergency, put the emergency numbers first. Handle small talk (hello, thanks, how are you, I am safe, I am scared with a breathing tip) and "share my location" with a button. Include quick-question chips. Match short words like bag, hi and dar as whole words only, so "bagyo" is not read as "bag". Add user text with textContent, never innerHTML.
4. AI voice conversation: Talk button (SpeechRecognition), a Speak answers checkbox (speechSynthesis), a Hands-free mode where the AI speaks and then listens again automatically, and a language toggle.
5. Live Guardian Mode, the standout feature: a full-screen overlay opened from the danger button or an AI reply. It asks what is happening, then shows ONE large step at a time from the "during" steps. It reads each step aloud, vibrates the phone, auto-advances every 12 seconds with a filling progress bar, has Back, Next and voice on/off, includes a "Share my location" button, and on the last step reminds the user to call 100 or 102.
6. Emergency go-bag checklist of 10 items with a progress bar, saved in localStorage.
7. Family emergency plan (contact name and phone, meeting place, out-of-town contact) saved in localStorage and shown with tap-to-call links. Escape user text before showing it.
8. Live location sharing. The frontend uses navigator.geolocation.watchPosition and sends the position to the backend at most every 5 seconds. The backend returns a 6-letter code. Show the share link, Copy link, WhatsApp and Stop sharing buttons. A "Send by SMS" button opens sms:?&body= with a Google Maps link so it works with no internet. If the server cannot be reached, tell the user to use SMS.
9. track.html and track.js: a follower page that reads ?code=, polls every 5 seconds and shows name, message, position, accuracy, time since update, number of moves, plus Open in Maps and Call Police buttons. Escape all text. Add noindex.
10. An Online / Offline badge in the header using navigator.onLine and the online and offline events.

BACKEND (server.js)
- POST /api/location with name, message, lat, lng, acc and an optional code. Validate that lat and lng are numbers, limit text lengths and request size. Create a code if needed, keep the last position and a trail of the last 50 points, save everything to data.json.
- POST /api/stop with the code marks the session as not active.
- GET /api/location/CODE returns the session, or 404.
- Serve the public folder as static files and block path traversal.
- Listen on 0.0.0.0 and print the localhost and Wi-Fi addresses.

NEPALI AND LANGUAGE SWITCH
- A language button (English / नेपाली) in the header and in the voice bar switches EVERYTHING: navigation, hero text, emergency buttons, headings, helper lines, labels, placeholders, buttons, go-bag items and progress, plan view, location messages, SMS text, online badge, page title, AI greeting and replies, Live Guardian screens.
- Real Devanagari Nepali for every disaster (before, during, after), every first-aid topic, small talk and the go-bag reply, in short plain spoken Nepali.
- Keywords in Devanagari and romanized Nepali (bhukampa, badhi, pahiro, aago, ragat, fasyo, madat, bachau and the Nepali script versions). If the user types Devanagari, switch to Nepali automatically.
- Mark static text with data-t keys and placeholders with data-tp keys, and keep one ui object with an English and Nepali string per key.
- Save the chosen language in localStorage and restore it on load. The share link adds &lang=ne and track.js reads it.
- Speech: recognise with ne-NP. For speaking, use a ne-NP voice if the device has one, otherwise fall back to hi-IN.

DESIGN RULES
- Green (#14513f, #2f8f6b), Nepal flag red (#c8102e) and blue (#1b3f8b) on warm off-white. Georgia for text, Segoe UI for buttons.
- NO gradients anywhere. NO purple. Flat colours only.
- Do not make every block the same rounded card with the same soft shadow. Use flat borders, 4px radius on cards and chat, pill shapes only for tabs, plain divided rows for the checklist.
- Left-aligned content with clear hierarchy, not rigid centred symmetry.
- No filler: no testimonials, fake statistics, "trusted by", buzzwords, footer slogans or taglines under every heading.
- Hygiene: lang attribute, viewport meta, theme-color, meta description, og:title, og:description, og:type, emoji favicon, visible keyboard focus, buttons at least 44px tall, long text wraps, prefers-reduced-motion respected.
- Mobile first. Nothing may overflow sideways at 360px width. The nav scrolls horizontally on small screens.

ACCURACY
Use only well-known safety advice. Remind me to double-check the emergency numbers against official Nepal sources.

HOW TO RUN
Install Node.js, open the inner folder that contains server.js, run "node server.js", then open http://localhost:3000. Do not use Live Server, because it cannot run the backend. Phones allow GPS and the microphone only on https or localhost, so for phone demos use a free host like Render or "npx localtunnel --port 3000". Voice input in Chrome usually needs internet; everything else works offline.

ADDITIONS
11. Map and nearby help: a keyless Google Maps embed (no API key) with buttons for My position, Hospitals, Police and Open ground, an Open in Google Maps link, and an offline message that points to Send by SMS. The follower page shows the shared position on the same kind of map.
12. Recent disasters in Nepal: the 2015 Gorkha earthquake, the 2023 Jajarkot earthquake and the September 2024 floods, each with a short fact, a lesson, a button to the matching guide, and an optional photo from public/images/ with a credit line. Everything is in English and Nepali.
