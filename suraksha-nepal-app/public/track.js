const params = new URLSearchParams(location.search);
const code = params.get("code");
const ne = params.get("lang") ? params.get("lang") === "ne" : localStorage.getItem("lang") === "ne";
const view = document.getElementById("view");
let lastSession = null;
const mapBox = document.getElementById("map");

function tr(en, np) {
  return ne ? np : en;
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function ago(time) {
  const seconds = Math.round((Date.now() - time) / 1000);
  if (seconds < 60) return seconds + tr(" seconds ago", " सेकेन्ड अघि");
  return Math.round(seconds / 60) + tr(" minutes ago", " मिनेट अघि");
}

function show(s, problem) {
  lastSession = s;
  const l = s.last;
  const link = "https://maps.google.com/?q=" + l.lat + "," + l.lng;
  const mapSrc = "https://maps.google.com/maps?output=embed&z=16&hl=" + tr("en", "ne") + "&q=" + l.lat + "," + l.lng;
  if (mapBox.getAttribute("src") !== mapSrc) mapBox.setAttribute("src", mapSrc);
  mapBox.hidden = !navigator.onLine;
  view.innerHTML =
    (problem ? "<p class='warn'>" + tr("Cannot reach the server. Showing the last known position.", "सर्भरसँग जोडिन सकिएन। पछिल्लो थाहा भएको स्थान देखाइँदैछ।") + "</p>" : "") +
    "<h3>" + esc(s.name) + tr(s.active ? " is sharing live" : " stopped sharing", s.active ? " ले लाइभ स्थान पठाउँदै छ" : " ले स्थान पठाउन रोक्यो") + "</h3>" +
    (s.message ? "<p><b>" + tr("Message:", "सन्देश:") + "</b> " + esc(s.message) + "</p>" : "") +
    "<p><b>" + tr("Position:", "स्थान:") + "</b> " + l.lat.toFixed(5) + ", " + l.lng.toFixed(5) + "</p>" +
    "<p><b>" + tr("Accuracy:", "शुद्धता:") + "</b> " + tr("about " + l.acc + " m", "करिब " + l.acc + " मिटर") + "</p>" +
    "<p><b>" + tr("Updated:", "अपडेट:") + "</b> " + ago(l.time) + "</p>" +
    "<p><b>" + tr("Moves recorded:", "रेकर्ड भएका चाल:") + "</b> " + s.trail.length + "</p>" +
    "<p><a class='btn' target='_blank' rel='noopener' href='" + link + "'>" + tr("Open in Maps", "नक्सामा खोल्नुहोस्") + "</a> <a class='btn' href='tel:100'>" + tr("Call Police 100", "प्रहरी 100 मा फोन गर्नुहोस्") + "</a></p>";
}

function load() {
  if (!code) {
    view.textContent = tr("No code in this link.", "यो लिङ्कमा कोड छैन।");
    return;
  }
  fetch("/api/location/" + encodeURIComponent(code))
    .then(function (r) {
      if (!r.ok) throw new Error("missing");
      return r.json();
    })
    .then(function (s) { show(s, false); })
    .catch(function () {
      if (lastSession) {
        show(lastSession, true);
        return;
      }
      view.textContent = tr("Cannot find this code, or the server cannot be reached.", "यो कोड भेटिएन, वा सर्भरसँग जोडिन सकिएन।");
    });
}

document.documentElement.lang = ne ? "ne" : "en";
document.title = tr("Live location - Suraksha Nepal", "लाइभ स्थान - सुरक्षा नेपाल");
document.querySelector("h2").textContent = tr("Live location", "लाइभ स्थान");
view.textContent = tr("Loading...", "लोड हुँदैछ...");
load();
setInterval(load, 5000);
