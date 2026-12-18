let lang = "en";

const disasters = {
  earthquake: {
    name: "Earthquake",
    icon: "🌍",
    words: ["earthquake", "quake", "shaking", "tremor", "bhukampa", "bhukamp", "kampan", "भूकम्प"],
    before: [
      "Fix heavy shelves, cupboards and gas cylinders to the wall.",
      "Pick a safe spot in every room, under a strong table or beside an inside wall.",
      "Keep your go-bag and a torch near the door.",
      "Practise Drop, Cover, Hold with your family."
    ],
    during: [
      "DROP down on your hands and knees right now.",
      "Take COVER under a strong table. Protect your head and neck with your arms.",
      "HOLD ON and stay put until the shaking stops.",
      "Stay away from windows, mirrors and falling objects. Do not use a lift.",
      "If you are outside, move to open ground away from buildings, poles and wires.",
      "If you are in a vehicle, stop in an open place and stay inside."
    ],
    after: [
      "Check yourself and people near you for injuries.",
      "Expect aftershocks. Drop, Cover and Hold again each time.",
      "If you smell gas, open windows, leave and do not light any flame.",
      "Leave damaged buildings and go to open ground. Do not go back inside.",
      "Send text messages instead of calling to keep phone lines free."
    ]
  },
  flood: {
    name: "Flood",
    icon: "🌊",
    words: ["flood", "water rising", "river", "rain", "badhi", "baadhi", "बाढी"],
    before: [
      "Learn the nearest high ground and the safe route to it.",
      "Keep documents and medicines in a waterproof bag.",
      "Store clean drinking water before the monsoon from June to September.",
      "Never camp or build close to a river bank."
    ],
    during: [
      "Move to higher ground immediately. Do not wait.",
      "Take children, elders and your go-bag first.",
      "Never walk or drive through moving water. Just 15 cm can knock you down.",
      "Switch off electricity if you can do it safely, and stay away from wires.",
      "Climb to a roof only if you cannot leave, and signal for help."
    ],
    after: [
      "Return home only when local authorities say it is safe.",
      "Drink only boiled or treated water.",
      "Throw away food that touched flood water.",
      "Watch for snakes, broken wires and weak walls."
    ]
  },
  landslide: {
    name: "Landslide",
    icon: "⛰️",
    words: ["landslide", "mudslide", "slope", "rockfall", "pahiro", "pahero", "पहिरो"],
    before: [
      "Do not build on steep slopes or at the foot of a hill.",
      "Watch for new cracks, leaning trees and muddy spring water.",
      "Agree on an escape route that goes sideways, away from the slope.",
      "During heavy rain, stay alert and listen to local warnings."
    ],
    during: [
      "Listen for rumbling or cracking trees. Leave immediately.",
      "Run sideways, out of the path of the slide, not downhill.",
      "Warn your neighbours as you go.",
      "If you cannot escape, curl into a ball and protect your head.",
      "Stay away from the slide area. More earth can follow."
    ],
    after: [
      "Stay away from the slide area. More earth can follow.",
      "Report trapped people to rescue teams. Do not enter the area yourself.",
      "Check for injuries and give first aid.",
      "Look for broken roads, water pipes and power lines."
    ]
  },
  fire: {
    name: "Fire",
    icon: "🔥",
    words: ["fire", "smoke", "burning", "aago", "aagi", "आगो"],
    before: [
      "Keep a bucket of water or sand near the kitchen.",
      "Never leave stoves, lamps or candles alone.",
      "Check old wires and LPG pipes for damage.",
      "Know two exits from every room."
    ],
    during: [
      "Shout FIRE loudly and wake everyone.",
      "Crawl low under the smoke. Cover your nose and mouth with a wet cloth.",
      "Touch a door with the back of your hand. If it is hot, use another way out.",
      "Get out and stay out. Never go back inside for belongings.",
      "If clothes catch fire: Stop, Drop and Roll.",
      "Call 101 from a safe place."
    ],
    after: [
      "Do not enter the building until firefighters say it is safe.",
      "Cool burns under running water for 20 minutes.",
      "See a doctor for smoke breathing problems, even if you feel fine."
    ]
  }
};

const aid = {
  bleeding: {
    name: "Bleeding",
    words: ["bleed", "blood", "cut", "wound", "रगत"],
    steps: [
      "Press firmly on the wound with a clean cloth.",
      "If blood soaks through, add more cloth on top. Do not remove the first one.",
      "Raise the injured arm or leg if you do not think it is broken.",
      "Keep pressing and call 102 for heavy bleeding."
    ]
  },
  burn: {
    name: "Burns",
    words: ["burn", "scald", "burnt"],
    steps: [
      "Cool the burn under clean running water for 20 minutes.",
      "Remove rings and loose clothes near the burn. Leave stuck cloth alone.",
      "Cover loosely with a clean cloth.",
      "Do not use toothpaste, butter or ice."
    ]
  },
  trapped: {
    name: "Trapped under rubble",
    words: ["trapped", "stuck", "rubble", "buried", "collapsed"],
    steps: [
      "Stay calm and breathe slowly. Cover your mouth with cloth to avoid dust.",
      "Do not shout for long. Dust and tiredness can harm you.",
      "Tap on a pipe or wall, or blow a whistle, so rescuers can find you.",
      "Use your phone light in short bursts to save battery."
    ]
  }
};

const phaseNames = { before: "Before", during: "During", after: "After" };

const kitItems = [
  "Drinking water, 3 litres per person per day",
  "Dry food for 3 days (chiura, biscuits, nuts)",
  "First aid kit and regular medicines",
  "Torch and spare batteries",
  "Whistle",
  "Power bank and charging cable",
  "Copies of citizenship and important papers",
  "Warm clothes and a blanket",
  "Battery radio",
  "Some cash in small notes"
];

const quickQuestions = [
  "Earthquake shaking now",
  "Flood is coming",
  "Landslide near my house",
  "Fire in my house",
  "Someone is bleeding",
  "What goes in a go-bag?"
];

let guideKey = "earthquake";
let guidePhase = "during";
let lastTopic = null;
let live = { key: null, step: 0, timer: null, voice: true };
let talk = { lang: "en-US", hands: false, rec: null, listening: false, retry: false };
let share = { code: null, watch: null, last: 0, pos: null, key: null };
let planFilled = false;
let mapPos = null;
let mapQuery = "";

function $(id) {
  return document.getElementById(id);
}

function readSaved(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch (error) {
    return fallback;
  }
}

function writeSaved(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {}
}

function escapeText(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function listHtml(steps) {
  return "<ol>" + steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>";
}

function showGuide() {
  const d = disasters[guideKey];
  const ne = lang === "ne";
  $("guideBox").innerHTML = "<h3>" + d.icon + " " + nameOf(guideKey) + ": " + (ne ? phaseNe[guidePhase] : phaseNames[guidePhase]) + "</h3>" + listHtml(stepsOf(guideKey, guidePhase));
  document.querySelectorAll("#tabs button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.key === guideKey);
  });
  document.querySelectorAll(".phases button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.phase === guidePhase);
  });
}

function setPhase(phase) {
  guidePhase = phase;
  showGuide();
}

function buildTabs() {
  Object.keys(disasters).forEach(function (key) {
    const b = document.createElement("button");
    b.textContent = disasters[key].icon + " " + disasters[key].name;
    b.dataset.key = key;
    b.onclick = function () {
      guideKey = key;
      showGuide();
    };
    $("tabs").appendChild(b);
  });
  showGuide();
}

function addMessage(content, who, isHtml) {
  const box = document.createElement("div");
  box.className = "msg " + who;
  if (isHtml) {
    box.innerHTML = content;
  } else {
    box.textContent = content;
  }
  $("chat").appendChild(box);
  $("chat").scrollTop = $("chat").scrollHeight;
}

function textHas(text, padded, word) {
  if (/[^a-z0-9]/.test(word)) return text.includes(word);
  if (word.length <= 4) return padded.includes(" " + word + " ");
  return padded.includes(" " + word);
}

function countMatches(text, padded, words) {
  let total = 0;
  words.forEach(function (w) {
    if (textHas(text, padded, w)) total++;
  });
  return total;
}

function think(original) {
  const text = original.toLowerCase();

  if (/[\u0900-\u097f]/.test(text) && lang !== "ne") {
    lang = "ne";
    talk.lang = "ne-NP";
    applyLang();
  }

  const ne = lang === "ne";
  function say(en, np) {
    return ne ? np : en;
  }

  const padded = " " + text.replace(/[^a-z0-9\u0900-\u0963\u0966-\u097f ]/g, " ").replace(/ +/g, " ") + " ";
  function hasWord(list) {
    return list.some(function (w) { return textHas(text, padded, w); });
  }

  if (hasWord(["location", "where am i", "share my", "rescue me", "लोकेशन", "मेरो स्थान", "mero sthan"])) {
    return say(
      "I can share your live position with a link, or send it by SMS if there is no internet.<br><button class='mini' onclick='goShare()'>📍 Share my live location</button>",
      "म तपाईंको लाइभ स्थान लिङ्कमार्फत पठाउन सक्छु। इन्टरनेट नभए एसएमएसबाट पठाउन सकिन्छ।<br><button class='mini' onclick='goShare()'>📍 मेरो लाइभ स्थान पठाउनुहोस्</button>"
    );
  }

  if (hasWord(["bag", "bags", "gobag", "go-bag", "kit", "pack", "packing", "झोला", "jhola"])) {
    return say(
      "<b>Your go-bag should have:</b>" + listHtml(kitItems.slice(0, 6)) + "Tick the full list of 10 in the Go-Bag section below.",
      "<b>तपाईंको आपत्कालीन झोलामा हुनुपर्छ:</b>" + listHtml(kitItemsNe.slice(0, 6)) + "१० वटै सामानको पूरा सूची तल आपत्कालीन झोला भागमा छ।"
    );
  }

  let best = null;
  let bestScore = 0;
  let isAid = false;

  Object.keys(disasters).forEach(function (key) {
    const score = countMatches(text, padded, disasters[key].words);
    if (score > bestScore) { best = key; bestScore = score; isAid = false; }
  });

  Object.keys(aid).forEach(function (key) {
    const score = countMatches(text, padded, aid[key].words);
    if (score > bestScore) { best = key; bestScore = score; isAid = true; }
  });

  let phase = null;
  if (hasWord(["before", "prepare", "preparing", "ready", "अघि", "तयारी", "agadi", "tayari"])) phase = "before";
  else if (hasWord(["after", "safe now", "over", "finished", "पछि", "सकियो", "pachi", "sakiyo"])) phase = "after";

  const asksNext = hasWord(["what now", "what next", "next", "अब के", "aba ke"]);
  const scared = hasWord(["scared", "afraid", "panic", "dar", "डर"]);

  if (!best) {
    if (scared) {
      return say(
        "Take a slow breath in for 4 seconds and out for 6. You are not alone. Tell me what is happening and I will guide you step by step.",
        "४ सेकेन्ड सास भित्र तान्नुहोस् र ६ सेकेन्डमा बिस्तारै बाहिर छोड्नुहोस्। तपाईं एक्लै हुनुहुन्न। के भइरहेको छ भन्नुहोस्, म चरणबद्ध रूपमा सहयोग गर्छु।"
      );
    }
    if (hasWord(["thanks", "thank", "dhanyabad", "धन्यवाद"])) {
      return say("You are welcome. Stay safe, and share your plan with your family.", "स्वागत छ। सुरक्षित रहनुहोस् र आफ्नो योजना परिवारसँग बाँड्नुहोस्।");
    }
    if (hasWord(["i am safe", "we are safe", "im safe", "म सुरक्षित", "हामी सुरक्षित", "ma surakshit"])) {
      return say(
        "That is good news. Now is a good time to prepare. Ask me about the go-bag or fill in the Family Plan.",
        "राम्रो खबर। अब तयारी गर्न राम्रो समय हो। मलाई आपत्कालीन झोलाबारे सोध्नुहोस् वा पारिवारिक योजना भर्नुहोस्।"
      );
    }
    if (hasWord(["how are you", "कस्तो छ", "कस्तो छौ", "kasto cha"])) {
      return say("I am ready to help you. Are you and your family safe?", "म तपाईंलाई सहयोग गर्न तयार छु। के तपाईं र तपाईंको परिवार सुरक्षित हुनुहुन्छ?");
    }
    if (hasWord(["hello", "hi", "hey", "namaste", "namaskar", "नमस्ते", "नमस्कार"])) {
      return say("Namaste! I am AI Sathi. Are you safe right now? Tell me what is happening.", "नमस्ते! म AI साथी हुँ। के तपाईं अहिले सुरक्षित हुनुहुन्छ? के भइरहेको छ भन्नुहोस्।");
    }
    if (lastTopic && (phase || asksNext)) {
      best = lastTopic.key;
      isAid = lastTopic.isAid;
      if (!phase) phase = lastTopic.phase === "before" ? "during" : "after";
    }
  }

  const panic = hasWord(["help", "trapped", "dying", "emergency", "sos", "urgent", "मद्दत", "बचाउ", "madat", "bachau"]);
  const numbers = panic ? "<b>" + say("Call now:", "अहिले फोन गर्नुहोस्:") + "</b> " + say("Police 100, Fire 101, Ambulance 102.", "प्रहरी १००, दमकल १०१, एम्बुलेन्स १०२।") + "<br><br>" : "";

  if (!best) {
    return numbers + say(
      "I can help with earthquake, flood, landslide, fire, bleeding, burns and being trapped. Tell me what is happening.",
      "म भूकम्प, बाढी, पहिरो, आगलागी, रगत बग्नु, डढ्नु र भग्नावशेषमा फस्नेबारे सहयोग गर्न सक्छु। के भइरहेको छ भन्नुहोस्।"
    );
  }

  if (!phase) phase = "during";
  lastTopic = { key: best, isAid: isAid, phase: phase };

  const breath = scared ? say("Take a slow breath in for 4 seconds and out for 6. You can do this.", "४ सेकेन्ड सास भित्र तान्नुहोस् र ६ सेकेन्डमा बिस्तारै छोड्नुहोस्। तपाईं सक्नुहुन्छ।") + "<br><br>" : "";

  if (isAid) {
    const a = aid[best];
    return numbers + breath + "<b>" + (ne ? a.ne.name : a.name) + ":</b>" + listHtml(ne ? a.ne.steps : a.steps);
  }

  const d = disasters[best];
  let reply = numbers + breath + "<b>" + d.icon + " " + nameOf(best) + " (" + (ne ? phaseNe[phase] : phaseNames[phase].toLowerCase()) + "):</b>" + listHtml(stepsOf(best, phase));
  if (phase === "during") {
    reply += "<button class='mini' onclick=\"startLive('" + best + "')\">" + say("▶ Start live guide", "▶ लाइभ गाइड सुरु गर्नुहोस्") + "</button>";
  }
  return reply;
}

function sendQuestion() {
  const input = $("question");
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "me", false);
  input.value = "";
  setTimeout(function () {
    const reply = think(text);
    addMessage(reply, "bot", true);
    if ($("speakOn").checked || talk.hands) speakText(reply);
  }, 350);
}

function buildChat() {
  addMessage(u("greet"), "bot", false);
  buildChips();
  $("question").addEventListener("keydown", function (e) {
    if (e.key === "Enter") sendQuestion();
  });
}

function voiceLabel() {
  const ne = lang === "ne";
  return "🔊 " + (ne ? "आवाज: " : "Voice: ") + (ne ? (live.voice ? "खुला" : "बन्द") : (live.voice ? "On" : "Off"));
}

function startLive(key) {
  live.key = key || null;
  live.step = 0;
  $("liveShare").innerHTML = "";
  $("live").classList.add("open");
  drawLive();
}

function drawLive() {
  clearTimeout(live.timer);
  const box = $("liveBody");
  const ne = lang === "ne";

  if (!live.key) {
    const ask = ne ? "के भइरहेको छ?" : "What is happening?";
    box.innerHTML = "<h2>" + ask + "</h2>" + Object.keys(disasters).map(function (k) {
      return "<button class='big' onclick=\"startLive('" + k + "')\">" + disasters[k].icon + " " + nameOf(k) + "</button>";
    }).join("");
    speak(ask);
    return;
  }

  const steps = stepsOf(live.key, "during");
  const text = steps[live.step];
  const last = live.step === steps.length - 1;
  const first = live.step === 0;

  const lastNote = ne
    ? "अन्तिम चरण। सुरक्षित भएपछि कसैलाई चोट लागेको भए १०० वा १०२ मा फोन गर्नुहोस्।<br><a href='tel:100'>📞 १००</a><a href='tel:102'>📞 १०२</a><br>त्यसपछि पछि भागको गाइड हेर्नुहोस्।"
    : "Last step. When it is safe, call 100 or 102 if anyone is hurt.<br><a href='tel:100'>📞 100</a><a href='tel:102'>📞 102</a><br>Then open the After guide.";

  box.innerHTML =
    "<p class='count'>" + nameOf(live.key) + ": " + (ne ? "चरण " + (live.step + 1) + " / " + steps.length : "step " + (live.step + 1) + " of " + steps.length) + "</p>" +
    "<h2>" + text + "</h2>" +
    "<div class='bar'><span></span></div>" +
    "<div class='row'><button onclick='moveLive(-1)'" + (first ? " disabled" : "") + ">" + (ne ? "◀ पछाडि" : "◀ Back") + "</button><button onclick='moveLive(1)'" + (last ? " disabled" : "") + ">" + (ne ? "अर्को ▶" : "Next ▶") + "</button></div>" +
    "<button id='voiceBtn' class='mini' onclick='toggleVoice()'>" + voiceLabel() + "</button> " +
    "<button class='mini' onclick='liveShareStart()'>📍 " + (ne ? "मेरो स्थान पठाउनुहोस्" : "Share my location") + "</button>" +
    (last ? "<div class='safe'>" + lastNote + "</div>" : "");

  speak(text);
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

  if (!last) {
    live.timer = setTimeout(function () {
      live.step++;
      drawLive();
    }, 12000);
  }
}

function moveLive(direction) {
  const steps = stepsOf(live.key, "during");
  const next = live.step + direction;
  if (next < 0 || next >= steps.length) return;
  live.step = next;
  drawLive();
}

function toggleVoice() {
  live.voice = !live.voice;
  if (!live.voice && "speechSynthesis" in window) speechSynthesis.cancel();
  $("voiceBtn").textContent = voiceLabel();
  if (live.voice && live.key) speak(stepsOf(live.key, "during")[live.step]);
}

function liveShareStart() {
  startShare();
  const ne = lang === "ne";
  $("liveShare").innerHTML = "<p>" + (ne ? "तपाईंको स्थान खोज्दै..." : "Finding your location...") + "</p><button class='mini' onclick='smsLocation()'>" + u("sms") + "</button>";
}

function drawLiveShare(ok, link) {
  if (!$("live").classList.contains("open")) return;
  const ne = lang === "ne";
  let html = "";
  if (ok) {
    const note = ne ? "मेरो लाइभ स्थान हेर्नुहोस्: " : "Follow my live location: ";
    html += "<p>" + (ne ? "लाइभ पठाउँदै। कोड: " : "Sharing live. Code: ") + share.code + "</p>" +
      "<a class='mini' target='_blank' rel='noopener' href='https://wa.me/?text=" + encodeURIComponent(note + link) + "'>WhatsApp</a> ";
  } else {
    html += "<p>" + (ne ? "सर्भरसँग जोडिन सकिएन। एसएमएस प्रयोग गर्नुहोस्।" : "Cannot reach the server. Use SMS.") + "</p>";
  }
  html += "<button class='mini' onclick='smsLocation()'>" + u("sms") + "</button>";
  $("liveShare").innerHTML = html;
}

function closeLive() {
  clearTimeout(live.timer);
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  $("live").classList.remove("open");
}

function updateKit() {
  const boxes = document.querySelectorAll("#kitList input");
  const saved = [];
  boxes.forEach(function (b, i) {
    if (b.checked) saved.push(i);
  });
  writeSaved("kit", saved);
  const percent = Math.round((saved.length / kitItems.length) * 100);
  $("kitFill").style.width = percent + "%";
  $("kitText").textContent = lang === "ne"
    ? saved.length + " / " + kitItems.length + " तयार (" + percent + "%)"
    : saved.length + " of " + kitItems.length + " ready (" + percent + "%)";
}

function buildKit() {
  const saved = readSaved("kit", []);
  kitItems.forEach(function (item, i) {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const box = document.createElement("input");
    const name = document.createElement("span");
    box.type = "checkbox";
    box.checked = saved.includes(i);
    box.onchange = updateKit;
    name.textContent = kitLabel(i);
    label.appendChild(box);
    label.appendChild(name);
    li.appendChild(label);
    $("kitList").appendChild(li);
  });
  updateKit();
}

function showPlan() {
  const ne = lang === "ne";
  const plan = readSaved("plan", null);
  if (!plan) {
    $("planView").textContent = ne ? "अहिलेसम्म कुनै योजना सुरक्षित गरिएको छैन।" : "No plan saved yet.";
    return;
  }
  if (!planFilled) {
    planFilled = true;
    $("cName").value = plan.name || "";
    $("cPhone").value = plan.phone || "";
    $("meet").value = plan.meet || "";
    $("far").value = plan.far || "";
  }
  function callLink(label, number) {
    const digits = String(number).replace(/[^0-9+]/g, "");
    if (!digits) return escapeText(label);
    return "<a href='tel:" + digits + "'>" + escapeText(label) + "</a>";
  }
  let html = "<b>" + (ne ? "तपाईंको योजना" : "Your plan") + "</b>";
  if (plan.meet) html += "<br>" + (ne ? "भेट्ने ठाउँ: " : "Meet at: ") + escapeText(plan.meet);
  if (plan.name || plan.phone) {
    html += "<br>" + (ne ? "फोन गर्नुहोस्: " : "Call: ") + callLink((plan.name + " " + plan.phone).trim(), plan.phone);
  }
  if (plan.far) html += "<br>" + (ne ? "बाहिरको सम्पर्क: " : "Out of town: ") + callLink(plan.far, plan.far);
  $("planView").innerHTML = html;
}

function savePlan() {
  const plan = {
    name: $("cName").value.trim().slice(0, 60),
    phone: $("cPhone").value.trim().slice(0, 25),
    meet: $("meet").value.trim().slice(0, 120),
    far: $("far").value.trim().slice(0, 25)
  };
  writeSaved("plan", plan);
  showPlan();
}

function showNetwork() {
  const badge = $("net");
  const ne = lang === "ne";
  badge.textContent = navigator.onLine ? (ne ? "अनलाइन" : "Online") : (ne ? "अफलाइन मोड" : "Offline mode");
  badge.className = "net " + (navigator.onLine ? "on" : "off");
  drawMap();
}

window.addEventListener("online", showNetwork);
window.addEventListener("offline", showNetwork);


const nepali = {
  earthquake: {
    name: "भूकम्प",
    before: [
      "भारी दराज, कपाट र ग्यास सिलिन्डर भित्तामा बाँधेर राख्नुहोस्।",
      "प्रत्येक कोठामा बलियो टेबुलमुनि वा भित्री भित्ताको छेउमा सुरक्षित ठाउँ तोक्नुहोस्।",
      "आपत्कालीन झोला र टर्चलाइट ढोकाको नजिक राख्नुहोस्।",
      "परिवारसँग निहुरिने, लुक्ने र समात्ने अभ्यास गर्नुहोस्।"
    ],
    during: [
      "तुरुन्तै हात र घुँडाको सहारामा निहुरिनुहोस्।",
      "बलियो टेबुलमुनि लुक्नुहोस् र हातले टाउको र घाँटी जोगाउनुहोस्।",
      "कम्पन नरोकिउन्जेल टेबुल समातेर बस्नुहोस्।",
      "झ्याल, ऐना र खस्न सक्ने सामानबाट टाढा बस्नुहोस्। लिफ्ट प्रयोग नगर्नुहोस्।",
      "बाहिर हुनुहुन्छ भने भवन, पोल र तारबाट टाढा खुला ठाउँमा जानुहोस्।",
      "गाडीमा हुनुहुन्छ भने खुला ठाउँमा रोकेर भित्रै बस्नुहोस्।"
    ],
    after: [
      "आफू र नजिकका मानिसहरूलाई चोट लागेको छ कि जाँच गर्नुहोस्।",
      "परकम्पन आउन सक्छ। हरेक पटक फेरि निहुरिनुहोस्, लुक्नुहोस् र समात्नुहोस्।",
      "ग्यासको गन्ध आए झ्याल खोल्नुहोस्, बाहिर निस्कनुहोस् र आगो नबाल्नुहोस्।",
      "क्षति भएको भवन छोडेर खुला ठाउँमा जानुहोस्। फेरि भित्र नजानुहोस्।",
      "फोन लाइन खाली राख्न कल गर्नुको सट्टा सन्देश पठाउनुहोस्।"
    ]
  },
  flood: {
    name: "बाढी",
    before: [
      "नजिकको अग्लो ठाउँ र त्यहाँ पुग्ने सुरक्षित बाटो थाहा पाउनुहोस्।",
      "कागजात र औषधि जलरोधक झोलामा राख्नुहोस्।",
      "असारदेखि असोजसम्मको वर्षायाम अघि सफा खानेपानी जम्मा गर्नुहोस्।",
      "नदीको किनारमा घर बनाउने वा बस्ने नगर्नुहोस्।"
    ],
    during: [
      "तुरुन्तै अग्लो ठाउँमा जानुहोस्। पर्खनुहुन्न।",
      "बालबालिका, वृद्धवृद्धा र आपत्कालीन झोलालाई पहिले लैजानुहोस्।",
      "बगिरहेको पानीमा हिँड्ने वा गाडी चलाउने नगर्नुहोस्। १५ सेन्टिमिटर पानीले पनि लडाउन सक्छ।",
      "सुरक्षित भए बिजुली बन्द गर्नुहोस् र तारबाट टाढा रहनुहोस्।",
      "बाहिर निस्कन नसके मात्र छतमा चढ्नुहोस् र सहायताका लागि संकेत गर्नुहोस्।"
    ],
    after: [
      "स्थानीय अधिकारीले सुरक्षित भनेपछि मात्र घर फर्कनुहोस्।",
      "उमालेको वा प्रशोधन गरेको पानी मात्र पिउनुहोस्।",
      "बाढीको पानी लागेको खाना फाल्नुहोस्।",
      "सर्प, च्यातिएका तार र कमजोर भित्ताबाट सावधान रहनुहोस्।"
    ]
  },
  landslide: {
    name: "पहिरो",
    before: [
      "भिरालो ठाउँ वा पहाडको फेदमा घर नबनाउनुहोस्।",
      "नयाँ चिरा, ढल्कन लागेका रूख र हिलो मिसिएको पानीमा ध्यान दिनुहोस्।",
      "भिरालोबाट छेउतिर जाने भाग्ने बाटो पहिले नै तय गर्नुहोस्।",
      "भारी वर्षामा सजग रहनुहोस् र स्थानीय चेतावनी सुन्नुहोस्।"
    ],
    during: [
      "गड्गडाहट वा रूख चर्किएको आवाज सुनेमा तुरुन्तै हिँड्नुहोस्।",
      "तल नभागी पहिरोको बाटोबाट छेउतिर दौडनुहोस्।",
      "जाँदा जाँदै छिमेकीलाई सचेत गराउनुहोस्।",
      "भाग्न नसके गोलो भएर टाउको जोगाउनुहोस्।",
      "पहिरो गएको ठाउँबाट टाढा रहनुहोस्। थप माटो खस्न सक्छ।"
    ],
    after: [
      "पहिरो गएको ठाउँबाट टाढा रहनुहोस्। थप माटो खस्न सक्छ।",
      "फसेकाहरूबारे उद्धार टोलीलाई खबर गर्नुहोस्। आफैं त्यहाँ नजानुहोस्।",
      "चोट जाँच गरी प्राथमिक उपचार दिनुहोस्।",
      "बिग्रिएको बाटो, पानीको पाइप र बिजुलीका तार हेर्नुहोस्।"
    ]
  },
  fire: {
    name: "आगलागी",
    before: [
      "भान्छाको नजिक पानीको बाल्टी वा बालुवा राख्नुहोस्।",
      "चुल्हो, दियो र मैनबत्ती कहिल्यै एक्लै नछाड्नुहोस्।",
      "पुराना तार र एलपी ग्यासको पाइप बिग्रेको छ कि जाँच गर्नुहोस्।",
      "हरेक कोठाबाट निस्कने दुई बाटो थाहा पाउनुहोस्।"
    ],
    during: [
      "ठूलो स्वरले आगो! आगो! भन्दै सबैलाई उठाउनुहोस्।",
      "धुवाँमुनि कुहिएर हिँड्नुहोस्। भिजेको कपडाले नाक र मुख छोप्नुहोस्।",
      "ढोका खोल्नुअघि हातको पछाडिको भागले छुनुहोस्। तातो छ भने अर्को बाटो प्रयोग गर्नुहोस्।",
      "बाहिर निस्कनुहोस् र बाहिरै रहनुहोस्। सामान लिन कहिल्यै भित्र नजानुहोस्।",
      "लुगामा आगो लागे: रोकिनुहोस्, भुइँमा पल्टनुहोस् र लडिबुल्नुहोस्।",
      "सुरक्षित ठाउँबाट १०१ मा फोन गर्नुहोस्।"
    ],
    after: [
      "दमकलले सुरक्षित भनेपछि मात्र भवनभित्र जानुहोस्।",
      "डढेको ठाउँलाई २० मिनेटसम्म बगिरहेको पानीमा चिसो पार्नुहोस्।",
      "ठीक महसुस भए पनि धुवाँले सास फेर्न गाह्रो भए डाक्टरलाई देखाउनुहोस्।"
    ]
  }
};

const aidNepali = {
  bleeding: {
    name: "रगत बग्नु",
    steps: [
      "सफा कपडाले घाउलाई कडासँग थिच्नुहोस्।",
      "कपडा रगतले भिजे हटाउनुहोस् होइन, माथिबाट अर्को कपडा थप्नुहोस्।",
      "हात वा खुट्टा भाँचिएको जस्तो लागेन भने माथि उठाउनुहोस्।",
      "थिचिरहनुहोस् र धेरै रगत बगेमा १०२ मा फोन गर्नुहोस्।"
    ]
  },
  burn: {
    name: "आगोले डढेको",
    steps: [
      "डढेको ठाउँलाई २० मिनेटसम्म सफा बगिरहेको पानीमा चिसो पार्नुहोस्।",
      "डढेको ठाउँ वरपरका औँठी र खुकुलो लुगा हटाउनुहोस्। टाँसिएको कपडा नछुनुहोस्।",
      "सफा कपडाले खुकुलो गरी छोप्नुहोस्।",
      "टुथपेस्ट, घिउ वा बरफ नलगाउनुहोस्।"
    ]
  },
  trapped: {
    name: "भग्नावशेषमा फसेमा",
    steps: [
      "शान्त रहनुहोस् र बिस्तारै सास फेर्नुहोस्। धुलोबाट बच्न मुख कपडाले छोप्नुहोस्।",
      "लामो समय नचिच्याउनुहोस्। धुलो र थकानले हानि गर्न सक्छ।",
      "उद्धारकर्ताले थाहा पाऊन् भनेर पाइप वा भित्तामा ठोक्नुहोस् वा सिटी बजाउनुहोस्।",
      "ब्याट्री जोगाउन फोनको बत्ती छोटो समयका लागि मात्र बाल्नुहोस्।"
    ]
  }
};

const moreWords = {
  earthquake: ["भुकम्प", "कम्पन", "धरती हल्लियो", "हल्लियो", "dharti hallyo", "hallyo"],
  flood: ["monsoon", "flooding", "बाढि", "पानी बढ्यो", "पानी बढ्दै", "खोला", "नदी", "pani badhyo", "khola", "nadi"],
  landslide: ["भिर", "माटो खस्यो", "pahiro", "bhir"],
  fire: ["fires", "आगलागी", "aagolagyo", "aago lagyo", "धुवाँ", "दमकल", "aaga", "damkal", "dhuwa"]
};

const moreAidWords = {
  bleeding: ["cuts", "घाउ", "ragat", "ghau", "रगत बग्यो"],
  burn: ["burns", "डढ्यो", "डढेको", "जल्यो", "dadhyo", "jalyo"],
  trapped: ["फसेको", "फसें", "भत्कियो", "भग्नावशेष", "fasyo", "fase"]
};

Object.keys(nepali).forEach(function (k) {
  disasters[k].ne = nepali[k];
  disasters[k].words = disasters[k].words.concat(moreWords[k]);
});

Object.keys(aidNepali).forEach(function (k) {
  aid[k].ne = aidNepali[k];
  aid[k].words = aid[k].words.concat(moreAidWords[k]);
});

const phaseNe = { before: "अघि", during: "भइरहेको बेला", after: "पछि" };

const quickNe = [
  "भूकम्प गइरहेको छ",
  "बाढी आउँदैछ",
  "घर नजिक पहिरो",
  "घरमा आगो लाग्यो",
  "कसैको रगत बगिरहेको छ",
  "आपत्कालीन झोलामा के राख्ने?"
];

const ui = {
  navGuides: ["Guides", "गाइड"],
  navAi: ["AI Sathi", "AI साथी"],
  navLocate: ["Location", "स्थान"],
  navKit: ["Go-Bag", "आपत्कालीन झोला"],
  navPlan: ["Family Plan", "पारिवारिक योजना"],
  heroTitle: ["Stay calm. Know what to do.", "शान्त रहनुहोस्। के गर्ने भनेर जान्नुहोस्।"],
  sos: ["🚨 I am in danger now", "🚨 म खतरामा छु"],
  hGuides: ["Disaster guides", "प्रकोप गाइड"],
  hAi: ["AI Sathi, your safety helper", "AI साथी, तपाईंको सुरक्षा सहायक"],
  hLocate: ["Share my live location", "मेरो लाइभ स्थान पठाउनुहोस्"],
  hKit: ["Emergency go-bag", "आपत्कालीन झोला"],
  hPlan: ["Family emergency plan", "पारिवारिक आपत्कालीन योजना"],
  before: ["Before", "अघि"],
  during: ["During", "भइरहेको बेला"],
  after: ["After", "पछि"],
  ask: ["Ask", "सोध्नुहोस्"]
};

const kitItemsNe = [
  "पिउने पानी, प्रति व्यक्ति प्रतिदिन ३ लिटर",
  "३ दिनका लागि सुक्खा खाना (चिउरा, बिस्कुट, बदाम)",
  "प्राथमिक उपचार बाकस र नियमित औषधि",
  "टर्चलाइट र थप ब्याट्री",
  "सिटी",
  "पावर बैंक र चार्जर",
  "नागरिकता र महत्त्वपूर्ण कागजातको प्रतिलिपि",
  "न्यानो लुगा र कम्बल",
  "ब्याट्रीले चल्ने रेडियो",
  "सानो नोटमा केही नगद"
];

ui.heroText = ["Nepal sits on an earthquake fault, under monsoon rains and below steep hills. Learn the steps that save lives, even without internet.", "नेपाल भूकम्पीय फल्टमा, मनसुनी वर्षाको मारमा र भिरालो पहाडमुनि छ। इन्टरनेट नभए पनि ज्यान जोगाउने उपाय सिक्नुहोस्।"];
ui.police = ["Police 100", "प्रहरी 100"];
ui.fire = ["Fire 101", "दमकल 101"];
ui.amb = ["Ambulance 102", "एम्बुलेन्स 102"];
ui.tourist = ["Tourist Police 1144", "पर्यटक प्रहरी 1144"];
ui.leadAi = ["Ask in English or Nepali. It works with no internet. Try \"bhukampa\", \"badhi aayo\" or \"my friend is bleeding\".", "अंग्रेजी वा नेपालीमा सोध्नुहोस्। यो इन्टरनेट बिना पनि चल्छ। \"भूकम्प\", \"बाढी आयो\" वा \"साथीको रगत बगिरहेको छ\" भनेर हेर्नुहोस्।"];
ui.talk = ["🎤 Talk", "🎤 बोल्नुहोस्"];
ui.listening = ["🎤 Listening...", "🎤 सुनिरहेको छु..."];
ui.hands = ["🎙️ Hands-free", "🎙️ हात नचलाई"];
ui.speakOn = ["Speak answers", "जवाफ सुनाउनुहोस्"];
ui.leadLocate = ["Family or rescuers can follow you on a link. With no internet, send your position by SMS.", "परिवार वा उद्धारकर्ताले लिङ्कबाट तपाईंलाई पछ्याउन सक्छन्। इन्टरनेट नभए एसएमएसबाट स्थान पठाउनुहोस्।"];
ui.lName = ["Your name", "तपाईंको नाम"];
ui.lMsg = ["Message", "सन्देश"];
ui.phMsg = ["Example: I am on the second floor", "उदाहरण: म दोस्रो तलामा छु"];
ui.shareStart = ["📍 Start sharing", "📍 स्थान पठाउन सुरु गर्नुहोस्"];
ui.sharing = ["📍 Sharing...", "📍 पठाउँदै..."];
ui.sms = ["💬 Send by SMS", "💬 एसएमएसबाट पठाउनुहोस्"];
ui.leadKit = ["Tick what you already have. Your list is saved on this phone.", "तपाईंसँग भएका सामानमा ठीक चिह्न लगाउनुहोस्। सूची यही फोनमा सुरक्षित हुन्छ।"];
ui.leadPlan = ["Decide now where to meet and who to call. Saved on this phone only.", "कहाँ भेट्ने र कसलाई फोन गर्ने अहिले नै तय गर्नुहोस्। यही फोनमा मात्र सुरक्षित हुन्छ।"];
ui.lContact = ["Emergency contact name", "आपत्कालीन सम्पर्कको नाम"];
ui.lPhone = ["Emergency contact phone", "आपत्कालीन सम्पर्कको फोन"];
ui.lMeet = ["Meeting place near home", "घर नजिकको भेट्ने ठाउँ"];
ui.phMeet = ["Example: open ground near the school", "उदाहरण: विद्यालय नजिकको खुला मैदान"];
ui.lFar = ["Out of town contact", "बाहिरको ठाउँको सम्पर्क"];
ui.savePlan = ["Save plan", "योजना सुरक्षित गर्नुहोस्"];
ui.close = ["✕ Close", "✕ बन्द गर्नुहोस्"];
ui.phQ = ["Type your question here", "यहाँ आफ्नो प्रश्न लेख्नुहोस्"];
ui.greet = ["Namaste! I am AI Sathi. Tell me what is happening or what you want to prepare for, and I will give you clear steps.", "नमस्ते! म AI साथी हुँ। के भइरहेको छ वा के तयारी गर्न चाहनुहुन्छ भन्नुहोस्, म स्पष्ट चरणहरू दिन्छु।"];
ui.micProblem = ["Voice input is not working. Check the microphone permission and the internet, or type your question.", "बोलेर सोध्न मिलेन। माइक्रोफोनको अनुमति र इन्टरनेट जाँच गर्नुहोस्, वा प्रश्न टाइप गर्नुहोस्।"];
ui.noVoice = ["Voice input does not work in this browser. Please type your question.", "यो ब्राउजरमा बोलेर सोध्न मिल्दैन। कृपया टाइप गर्नुहोस्।"];

ui.navRecent = ["Recent events", "हालका घटना"];
ui.navMap = ["Map", "नक्सा"];
ui.hRecent = ["Recent disasters in Nepal", "नेपालका हालका प्रकोप"];
ui.leadRecent = ["What happened, and what would have saved lives.", "के भयो, र कुन कुराले ज्यान जोगाउन सक्थ्यो।"];
ui.hMap = ["Map and nearby help", "नक्सा र नजिकको सहयोग"];
ui.leadMap = ["Find hospitals, police and open ground near you. The map needs internet. Without it, use Send by SMS.", "नजिकका अस्पताल, प्रहरी र खुला ठाउँ खोज्नुहोस्। नक्सालाई इन्टरनेट चाहिन्छ। इन्टरनेट नभए एसएमएस प्रयोग गर्नुहोस्।"];
ui.mapMe = ["📍 My position", "📍 मेरो स्थान"];
ui.mapHosp = ["🏥 Hospitals", "🏥 अस्पताल"];
ui.mapPolice = ["🚓 Police", "🚓 प्रहरी"];
ui.mapOpen = ["🌳 Open ground", "🌳 खुला मैदान"];
ui.mapOpenLink = ["Open in Google Maps", "गुगल म्यापमा खोल्नुहोस्"];
ui.mapOffline = ["You are offline, so the map cannot load. Send your position by SMS instead.", "तपाईं अफलाइन हुनुहुन्छ, त्यसैले नक्सा खुल्दैन। बरु एसएमएसबाट स्थान पठाउनुहोस्।"];
ui.mapNoGps = ["Could not get your position, so the map shows Kathmandu. Allow location access and try again.", "तपाईंको स्थान पाउन सकिएन, त्यसैले नक्सामा काठमाडौँ देखाइएको छ। स्थान अनुमति दिएर फेरि प्रयास गर्नुहोस्।"];
ui.mapFinding = ["Finding your position...", "तपाईंको स्थान खोज्दै..."];
ui.learn = ["What to learn", "के सिक्ने"];
ui.openGuide = ["Open the guide", "गाइड खोल्नुहोस्"];
ui.photo = ["Photo: ", "फोटो: "];

const cases = [
  {
    guide: "earthquake",
    photo: "images/gorkha-2015.jpg",
    credit: "",
    en: {
      when: "25 April 2015",
      title: "Gorkha earthquake",
      text: "A magnitude 7.8 earthquake killed about 9,000 people and damaged around one million buildings. Another large earthquake followed on 12 May.",
      lesson: "Most deaths came from collapsing buildings. Drop, Cover, Hold, then move to open ground and expect aftershocks."
    },
    ne: {
      when: "२०७२ वैशाख १२",
      title: "गोरखा भूकम्प",
      text: "७.८ म्याग्निच्युडको भूकम्पले करिब ९,००० जनाको ज्यान लियो र करिब १० लाख भवन क्षतिग्रस्त भए। वैशाख २९ मा अर्को ठूलो भूकम्प पनि गयो।",
      lesson: "धेरैजनाको मृत्यु भवन ढल्दा भयो। निहुरिनुहोस्, लुक्नुहोस्, समात्नुहोस्, अनि खुला ठाउँमा जानुहोस् र परकम्पको तयारी राख्नुहोस्।"
    }
  },
  {
    guide: "earthquake",
    photo: "images/jajarkot-2023.jpg",
    credit: "",
    en: {
      when: "3 November 2023",
      title: "Jajarkot earthquake",
      text: "An earthquake at 11:47 pm in Jajarkot and West Rukum killed 153 people while families slept. Agencies measured it between 5.7 and 6.4, yet many houses collapsed.",
      lesson: "A moderate earthquake can still kill when houses are weak and it strikes at night. Know your safe spot in every room and keep a go-bag by the door."
    },
    ne: {
      when: "२०८० कात्तिक १७",
      title: "जाजरकोट भूकम्प",
      text: "राति ११:४७ बजे जाजरकोट र पश्चिम रुकुममा गएको भूकम्पले परिवार सुतिरहेको बेला १५३ जनाको ज्यान लियो। विभिन्न निकायले यसलाई ५.७ देखि ६.४ को मापन गरे, तैपनि धेरै घर ढले।",
      lesson: "घर कमजोर भए र रातमा गए मध्यम भूकम्पले पनि ज्यान लिन सक्छ। हरेक कोठामा सुरक्षित ठाउँ चिन्नुहोस् र झोला ढोका नजिक राख्नुहोस्।"
    }
  },
  {
    guide: "flood",
    photo: "images/floods-2024.jpg",
    credit: "",
    en: {
      when: "27 to 29 September 2024",
      title: "Kathmandu valley floods and landslides",
      text: "The heaviest rain in more than two decades flooded the Kathmandu valley and set off landslides across the country. More than 200 people died and highways were cut.",
      lesson: "Move to high ground early, never cross moving water, and stay away from riverbanks and steep slopes during heavy rain."
    },
    ne: {
      when: "२०८१ असोज ११ देखि १३",
      title: "काठमाडौँ उपत्यकाको बाढी र पहिरो",
      text: "दुई दशकभन्दा बढीमा सबैभन्दा भारी वर्षाले काठमाडौँ उपत्यकामा बाढी ल्यायो र देशभर पहिरो गयो। २०० भन्दा बढी मानिसको मृत्यु भयो र राजमार्गहरू अवरुद्ध भए।",
      lesson: "चाँडै अग्लो ठाउँमा जानुहोस्, बगिरहेको पानी कहिल्यै नतर्नुहोस्, र भारी वर्षामा नदीको किनार र भिरालो ठाउँबाट टाढा रहनुहोस्।"
    }
  }
];

function showCases() {
  const ne = lang === "ne";
  const box = $("cases");
  box.innerHTML = "";
  cases.forEach(function (c) {
    const d = ne ? c.ne : c.en;
    const row = document.createElement("article");
    row.className = "case";

    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.alt = d.title;
    img.loading = "lazy";
    img.onerror = function () { fig.remove(); };
    img.src = c.photo;
    fig.appendChild(img);
    if (c.credit) {
      const cap = document.createElement("figcaption");
      cap.textContent = u("photo") + c.credit;
      fig.appendChild(cap);
    }
    row.appendChild(fig);

    const when = document.createElement("p");
    when.className = "when";
    when.textContent = d.when;
    row.appendChild(when);

    const title = document.createElement("h3");
    title.textContent = d.title;
    row.appendChild(title);

    const text = document.createElement("p");
    text.textContent = d.text;
    row.appendChild(text);

    const lesson = document.createElement("p");
    lesson.className = "lesson";
    const label = document.createElement("b");
    label.textContent = u("learn") + ": ";
    lesson.appendChild(label);
    lesson.appendChild(document.createTextNode(d.lesson));
    row.appendChild(lesson);

    const button = document.createElement("button");
    button.textContent = u("openGuide") + " (" + nameOf(c.guide) + ")";
    button.onclick = function () {
      guideKey = c.guide;
      guidePhase = "during";
      showGuide();
      $("guides").scrollIntoView();
    };
    row.appendChild(button);

    box.appendChild(row);
  });
}

function mapSearchText(query) {
  const near = mapPos ? mapPos.lat.toFixed(5) + "," + mapPos.lng.toFixed(5) : "";
  if (query && near) return query + " near " + near;
  if (query) return query + " Kathmandu Nepal";
  if (near) return near;
  return "Nepal";
}

function drawMap(query, note) {
  const frame = $("mapFrame");
  if (query !== undefined) mapQuery = query;
  if (note !== undefined) $("mapNote").textContent = note;
  const text = mapSearchText(mapQuery);
  const zoom = mapPos ? (mapQuery ? 14 : 16) : (mapQuery ? 12 : 6);
  $("mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(text);
  if (!navigator.onLine) {
    frame.hidden = true;
    $("mapNote").textContent = u("mapOffline");
    return;
  }
  const src = "https://maps.google.com/maps?output=embed&hl=" + (lang === "ne" ? "ne" : "en") + "&z=" + zoom + "&q=" + encodeURIComponent(text);
  if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
  frame.hidden = false;
  if (note === undefined && $("mapNote").textContent === u("mapOffline")) $("mapNote").textContent = "";
}

function mapSearch(query) {
  if (mapPos || !navigator.geolocation) {
    drawMap(query, "");
    return;
  }
  $("mapNote").textContent = u("mapFinding");
  navigator.geolocation.getCurrentPosition(function (pos) {
    mapPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    drawMap(query, "");
  }, function () {
    drawMap(query, u("mapNoGps"));
  }, { enableHighAccuracy: true, timeout: 15000 });
}

function u(key) {
  return ui[key][lang === "ne" ? 1 : 0];
}

function kitLabel(i) {
  return lang === "ne" ? kitItemsNe[i] : kitItems[i];
}

function stepsOf(key, phase) {
  return lang === "ne" ? disasters[key].ne[phase] : disasters[key][phase];
}

function nameOf(key) {
  return lang === "ne" ? disasters[key].ne.name : disasters[key].name;
}

function findVoice(code) {
  if (!("speechSynthesis" in window)) return null;
  const prefix = code.slice(0, 2).toLowerCase();
  const voices = speechSynthesis.getVoices();
  for (let i = 0; i < voices.length; i++) {
    if (voices[i].lang.toLowerCase().indexOf(prefix) === 0) return voices[i];
  }
  return null;
}

function speechLang() {
  if (lang !== "ne") return "en-US";
  return findVoice("ne-NP") ? "ne-NP" : "hi-IN";
}

function makeVoice(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = speechLang();
  const voice = findVoice(utter.lang);
  if (voice) utter.voice = voice;
  return utter;
}

function speak(text) {
  if (live.voice && "speechSynthesis" in window) {
    speechSynthesis.cancel();
    speechSynthesis.speak(makeVoice(text));
  }
}

function buildChips() {
  $("chips").innerHTML = "";
  (lang === "ne" ? quickNe : quickQuestions).forEach(function (q) {
    const b = document.createElement("button");
    b.textContent = q;
    b.onclick = function () {
      $("question").value = q;
      sendQuestion();
    };
    $("chips").appendChild(b);
  });
}

function applyLang() {
  const ne = lang === "ne";
  const i = ne ? 1 : 0;
  try {
    localStorage.setItem("lang", lang);
  } catch (error) {}
  document.documentElement.lang = ne ? "ne" : "en";
  document.title = ne ? "सुरक्षा नेपाल - प्रकोप सुरक्षा गाइड" : "Suraksha Nepal - Disaster Safety Guide";
  document.querySelectorAll("[data-t]").forEach(function (el) {
    el.textContent = ui[el.dataset.t][i];
  });
  document.querySelectorAll("[data-tp]").forEach(function (el) {
    el.placeholder = ui[el.dataset.tp][i];
  });
  $("question").placeholder = ui.phQ[i];
  $("question").setAttribute("aria-label", ui.phQ[i]);
  $("langBtn").textContent = ne ? "English" : "नेपाली";
  $("langTop").textContent = ne ? "English" : "नेपाली";
  document.querySelectorAll("#tabs button").forEach(function (b) {
    b.textContent = disasters[b.dataset.key].icon + " " + nameOf(b.dataset.key);
  });
  document.querySelectorAll("#kitList span").forEach(function (s, n) {
    s.textContent = kitLabel(n);
  });
  const first = document.querySelector("#chat .msg");
  if (first) first.textContent = ui.greet[i];
  if (share.watch !== null) $("shareBtn").textContent = ui.sharing[i];
  if (share.pos) {
    share.key = null;
    drawShare(share.code !== null);
  }
  buildChips();
  showGuide();
  showNetwork();
  showPlan();
  updateKit();
  showCases();
  if ($("live").classList.contains("open")) drawLive();
}

function toggleLang() {
  lang = lang === "en" ? "ne" : "en";
  talk.lang = lang === "ne" ? "ne-NP" : "en-US";
  applyLang();
}

buildTabs();
buildChat();
buildKit();
showPlan();
showNetwork();

function speakText(html) {
  const box = document.createElement("div");
  box.innerHTML = html;
  box.querySelectorAll("button").forEach(function (b) { b.remove(); });
  if (!("speechSynthesis" in window)) {
    if (talk.hands) listen();
    return;
  }
  speechSynthesis.cancel();
  const voice = makeVoice(box.textContent);
  voice.onend = function () {
    if (talk.hands) listen();
  };
  speechSynthesis.speak(voice);
}

function stopHands() {
  talk.hands = false;
  $("handsBtn").classList.remove("on");
}

function listen() {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    addMessage(u("noVoice"), "bot", false);
    stopHands();
    return;
  }
  if (talk.listening) return;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const rec = new Rec();
  rec.lang = talk.lang;
  talk.listening = true;
  talk.retry = false;
  rec.onresult = function (e) {
    $("question").value = e.results[0][0].transcript;
    sendQuestion();
  };
  rec.onerror = function (e) {
    if (e.error === "no-speech") {
      talk.retry = true;
      return;
    }
    if (e.error !== "aborted") {
      addMessage(u("micProblem"), "bot", false);
      stopHands();
    }
  };
  rec.onend = function () {
    talk.listening = false;
    $("micBtn").textContent = u("talk");
    if (talk.hands && talk.retry) {
      setTimeout(listen, 600);
    }
  };
  talk.rec = rec;
  $("micBtn").textContent = u("listening");
  try {
    rec.start();
  } catch (error) {
    talk.listening = false;
    $("micBtn").textContent = u("talk");
  }
}

function toggleHands() {
  talk.hands = !talk.hands;
  $("handsBtn").classList.toggle("on", talk.hands);
  if (talk.hands) {
    $("speakOn").checked = true;
    listen();
  } else if (talk.rec && talk.listening) {
    talk.rec.abort();
  }
}

function mapsLink(lat, lng) {
  return "https://maps.google.com/?q=" + lat + "," + lng;
}

function setShare(html) {
  $("shareView").innerHTML = html;
}

function shareProblem(text) {
  setShare("<p class='warn'>" + text + "</p>");
  if ($("live").classList.contains("open")) {
    $("liveShare").innerHTML = "<p>" + text + "</p><button class='mini' onclick='smsLocation()'>" + u("sms") + "</button>";
  }
}

function copyLink(link) {
  navigator.clipboard.writeText(link).then(function () {
    $("copyBtn").textContent = lang === "ne" ? "कपी भयो" : "Copied";
  }).catch(function () {});
}

function drawShare(ok) {
  const ne = lang === "ne";
  const p = share.pos;
  const position = p.lat.toFixed(5) + ", " + p.lng.toFixed(5) + (ne ? " (करिब " + p.acc + " मिटर)" : " (about " + p.acc + " m)");
  const key = ok + ":" + share.code;
  if (key === share.key) {
    $("posText").textContent = position;
    return;
  }
  share.key = key;
  let html = "<p><b>" + (ne ? "तपाईंको स्थान:" : "Your position:") + "</b> <span id='posText'>" + position + "</span></p>";
  if (ok) {
    const link = location.origin + "/track.html?code=" + share.code + (ne ? "&lang=ne" : "");
    const note = ne ? "मेरो लाइभ स्थान हेर्नुहोस्: " : "Follow my live location: ";
    html += "<p class='ok'>" + (ne ? "लाइभ पठाउँदै। कोड: " : "Sharing live. Code: ") + share.code + "</p>" +
      "<input readonly value='" + link + "' onclick='this.select()'>" +
      "<div class='row2'><button id='copyBtn' onclick=\"copyLink('" + link + "')\">" + (ne ? "लिङ्क कपी गर्नुहोस्" : "Copy link") + "</button>" +
      "<a class='btn' target='_blank' href='https://wa.me/?text=" + encodeURIComponent(note + link) + "'>WhatsApp</a></div>";
  } else {
    html += "<p class='warn'>" + (ne ? "सर्भरसँग जोडिन सकिएन। एसएमएस प्रयोग गर्नुहोस्। यो इन्टरनेट बिना पनि चल्छ।" : "Cannot reach the server. Use Send by SMS. It works without internet.") + "</p>";
  }
  html += "<div class='row2'><button class='stop' onclick='stopShare()'>" + (ne ? "पठाउन रोक्नुहोस्" : "Stop sharing") + "</button></div>";
  setShare(html);
  drawLiveShare(ok, ok ? location.origin + "/track.html?code=" + share.code + (ne ? "&lang=ne" : "") : "");
}

function postPosition(pos) {
  share.pos = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: Math.round(pos.coords.accuracy) };
  if (Date.now() - share.last < 5000 && share.key) {
    drawShare(share.key.indexOf("true") === 0);
    return;
  }
  share.last = Date.now();
  fetch("/api/location", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code: share.code,
      name: $("shareName").value.trim() || "Someone",
      message: $("shareMsg").value.trim(),
      lat: share.pos.lat,
      lng: share.pos.lng,
      acc: share.pos.acc
    })
  })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      share.code = d.code;
      drawShare(true);
    })
    .catch(function () {
      drawShare(false);
    });
}

function startShare() {
  const ne = lang === "ne";
  if (!navigator.geolocation) {
    shareProblem(ne ? "यो उपकरणले स्थान पठाउन सक्दैन।" : "This device cannot share location.");
    return;
  }
  if (share.watch !== null) return;
  setShare("<p>" + (ne ? "तपाईंको स्थान खोज्दै..." : "Finding your location...") + "</p>");
  $("shareBtn").textContent = u("sharing");
  share.watch = navigator.geolocation.watchPosition(postPosition, function () {
    shareProblem(lang === "ne" ? "कृपया ब्राउजरमा स्थान पहुँच अनुमति दिनुहोस्। वा एसएमएस प्रयोग गर्नुहोस्।" : "Please allow location access in your browser, or use SMS.");
    share.watch = null;
    $("shareBtn").textContent = u("shareStart");
  }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
}

function stopShare() {
  if (share.watch !== null) navigator.geolocation.clearWatch(share.watch);
  if (share.code) {
    fetch("/api/stop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: share.code })
    }).catch(function () {});
  }
  share = { code: null, watch: null, last: 0, pos: null, key: null };
  $("shareBtn").textContent = u("shareStart");
  setShare("<p>" + (lang === "ne" ? "स्थान पठाउन रोकियो।" : "Sharing stopped.") + "</p>");
  $("liveShare").innerHTML = "";
}

function smsLocation() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(function (pos) {
    const ne = lang === "ne";
    const name = $("shareName").value.trim();
    const note = $("shareMsg").value.trim();
    const link = mapsLink(pos.coords.latitude, pos.coords.longitude);
    const text = ne
      ? (name || "म") + " लाई मद्दत चाहिन्छ। " + note + " मेरो स्थान: " + link
      : (name || "I") + " need help. " + note + " My location: " + link;
    location.href = "sms:?&body=" + encodeURIComponent(text);
  }, function () {
    shareProblem(lang === "ne" ? "कृपया ब्राउजरमा स्थान पहुँच अनुमति दिनुहोस्।" : "Please allow location access in your browser.");
  }, { enableHighAccuracy: true, timeout: 20000 });
}

function goShare() {
  location.hash = "#locate";
  startShare();
}

let savedLang = null;
try {
  savedLang = localStorage.getItem("lang");
} catch (error) {}
if (savedLang === "ne") {
  lang = "ne";
  talk.lang = "ne-NP";
}

if ("speechSynthesis" in window) speechSynthesis.getVoices();

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && $("live").classList.contains("open")) closeLive();
});

applyLang();
