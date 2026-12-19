{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ───────── Język ───────── */
let lang = "pl";
try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}

/* Teksty angielskie. Polskie są w index.html (dla stałych tekstów) i w PL poniżej. */
const PL = {
  zl: "zł", cenaUst: "Cena do ustalenia", sprzedany: "Sprzedany",
  dSprz: "Data sprzedaży", dDost: "Przewidywana dostawa", dostawa: "Dostawa",
  badge: { sprzedaz: "Na sprzedaż", wkrotce: "Dostępny wkrótce", sprzedane: "Sprzedany" },
  info: {
    sprzedaz: "Auta dostępne od ręki - zarejestrowane i gotowe do odbioru.",
    wkrotce: "Auta kupione na aukcjach w Japonii, obecnie w transporcie. Możliwa rezerwacja.",
    sprzedane: "Auta, które sprowadziliśmy i sprzedaliśmy naszym klientom.",
  },
  pusto: "Brak aut w tej zakładce.", wroc: "← Wróć do listy", opis: "Opis", wyp: "Wyposażenie",
  rysunek: "Rysunek poglądowy", galeria: "Galeria zdjęć", poprz: "Poprzednie zdjęcie", nast: "Następne zdjęcie", zdj: "Zdjęcie",
  specs: ["Rok produkcji", "Przebieg", "Pojemność", "Moc", "Paliwo", "Skrzynia biegów", "Napęd", "Nadwozie", "Kolor", "Kierownica", "Ocena aukcyjna", "Nr nadwozia"],
  km: "KM", zadzwon: "Zadzwoń", sms: "Wyślij SMS",
  ctaAuto: { sprzedaz: ["Chcesz obejrzeć to auto?", "Zadzwoń lub wyślij SMS – odpowiemy na pytania i umówimy dogodny termin oglądania."],
             wkrotce: ["Zarezerwuj to auto przed przyjazdem", "Zadzwoń lub wyślij SMS – podamy szczegóły i zatrzymamy auto dla Ciebie."],
             sprzedane: ["Szukasz podobnego auta?", "Zadzwoń lub wyślij SMS – znajdziemy podobny egzemplarz na aukcji w Japonii."] },
  kGaz: "Kontakt – autogaz", tel: "Telefon", telSms: "Telefon / SMS", telGaz: "Autogaz", mail: "E-mail", adres: "Adres", godz: "Godziny otwarcia",
  mapa: "Pokaż na mapie", nieczynne: "nieczynne",
  miesiace: ["styczeń","luty","marzec","kwiecień","maj","czerwiec","lipiec","sierpień","wrzesień","październik","listopad","grudzień"],
};
const EN = {
  zl: "PLN", cenaUst: "Price on request", sprzedany: "Sold",
  dSprz: "Sold on", dDost: "Expected delivery", dostawa: "Arrives",
  badge: { sprzedaz: "For sale", wkrotce: "Coming soon", sprzedane: "Sold" },
  info: {
    sprzedaz: "Cars available now – registered and ready to drive away.",
    wkrotce: "Cars bought at auctions in Japan and currently in transit. Reservations possible.",
    sprzedane: "Cars we have imported and sold to our customers.",
  },
  pusto: "No cars in this tab yet.", wroc: "← Back to the list", opis: "Description", wyp: "Equipment",
  rysunek: "Illustration", galeria: "Photo gallery", poprz: "Previous photo", nast: "Next photo", zdj: "Photo",
  specs: ["Year", "Mileage", "Engine size", "Power", "Fuel", "Gearbox", "Drive", "Body type", "Colour", "Steering", "Auction grade", "Chassis no."],
  km: "HP", zadzwon: "Call", sms: "Send a text",
  ctaAuto: { sprzedaz: ["Want to see this car?", "Call or text us – we'll answer your questions and arrange a viewing at a time that suits you."],
             wkrotce: ["Reserve this car before it arrives", "Call or text us – we'll share the details and hold the car for you."],
             sprzedane: ["Looking for a similar car?", "Call or text us – we'll find a similar one at an auction in Japan."] },
  kGaz: "Contact – autogas", tel: "Phone", telSms: "Phone / text", telGaz: "Autogas", mail: "E-mail", adres: "Address", godz: "Opening hours",
  mapa: "Show on map", nieczynne: "closed",
  miesiace: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  // stałe teksty strony (data-t w index.html)
  t: {
    navAuta: "Cars from Japan", navGaz: "Autogas", navKontakt: "Contact",
    heroH: "Cars straight from Japan",
    heroP: "Classic models in perfect condition. Every car is hand-picked at auctions in Japan, with an inspection sheet and a clear history.",
    tabSprzedaz: "For sale", tabWkrotce: "Coming soon", tabSprzedane: "Sold",
    sortuj: "Sort", sNowe: "Newest first", sTanie: "Price: low to high", sDrogie: "Price: high to low", sPrzebieg: "Lowest mileage",
    nota: "The listings on this page are examples.",
    gazH: "LPG system parts wholesale",
    gazP: "Reducers, injectors, ECUs, tanks and valves for workshops and fitters. Orders by phone and e-mail, delivery across Poland.",
    gazProd: "Brands we sell", kontaktH: "Contact",
  },
};
/* Tłumaczenie wartości z dane.js (paliwo, skrzynia, kolor…) */
const WARTOSCI_EN = {
  "Benzyna": "Petrol", "Diesel": "Diesel", "Hybryda": "Hybrid", "Elektryczny": "Electric", "LPG": "LPG",
  "Automatyczna": "Automatic", "Manualna": "Manual",
  "Przedni": "Front-wheel", "Tylny": "Rear-wheel", "4x4": "4x4", "AWD": "AWD",
  "Prawa": "Right-hand", "Lewa": "Left-hand",
  "Perłowa biel": "Pearl white", "Biały": "White", "Czarny": "Black", "Grafitowy": "Graphite", "Srebrny": "Silver",
  "Czerwony": "Red", "Biały polarny": "Polar white", "Furgon": "Panel van", "Coupe": "Coupe", "Sedan": "Saloon", "Niebieski metalik": "Blue metallic", "Zielony metalik": "Green metallic", "Szary metalik": "Grey metallic",
};
const L = () => lang === "en" ? EN : PL;
const tr = v => lang === "en" ? (WARTOSCI_EN[v] ?? v) : v;
const pole = (o, k) => (lang === "en" && o[k + "EN"]) || o[k];   // opis / opisEN itd.

const num = n => Number(n).toLocaleString(lang === "en" ? "en-GB" : "pl-PL");
const cena = a => a.cena == null ? L().cenaUst : `${num(a.cena)} ${L().zl}`;
/* "2026-11-14" → "14.11.2026", "2027-02" → "luty 2027" (bez new Date, żeby nie przesuwać dnia) */
const data = s => {
  const [r, m, d] = String(s ?? "").split("-");
  if (!r || !m) return "";
  return d ? `${d}.${m}.${r}` : `${L().miesiace[+m - 1] ?? m} ${r}`;
};
const dataAuta = a =>
  a.status === "sprzedane" && a.dataSprzedazy ? [L().dSprz, data(a.dataSprzedazy)] :
  a.status === "wkrotce" && a.dataDostawy ? [L().dDost, data(a.dataDostawy)] : null;

/* ───────── Kontakt: przyciski ───────── */
const telHref = t => "tel:" + t.replace(/[^\d+]/g, "");
const smsHref = t => "sms:" + t.replace(/[^\d+]/g, "");
/* Wiersz kontaktu: etykieta + wartość — telefony, e-mail i adres wyglądają tak samo */
const wiersz = (etykieta, wartosc, href, dopisek = "") =>
  `<dt>${etykieta}</dt><dd>${href ? `<a href="${esc(href)}">${esc(wartosc)}</a>` : esc(wartosc)}${dopisek}</dd>`;
const godzinyWiersze = () => FIRMA.godziny.map(([pl, en, g]) =>
  `<dt>${esc(lang === "en" ? en : pl)}</dt><dd class="${g ? "" : "off"}">${esc(g ?? L().nieczynne)}</dd>`).join("");

/* ───────── Rysunek poglądowy auta (gdy brak zdjęć) ───────── */
function rysunek(a, wariant = 0, hero = false) {
  const roof = { suv: 40, van: 28, coupe: 70, hatchback: 52, sedan: 58 }[a.typ] ?? 56;
  const back = a.typ === "van" || a.typ === "suv" ? 350 : a.typ === "hatchback" ? 338 : 318;
  const bgs = ["#efe9df", "#e4e8ec", "#ece6e8"];
  const sunX = [300, 110, 200][wariant % 3];
  const c = esc(a.kolorHex || "#888");
  const w = (x) => `<circle cx="${x}" cy="150" r="29" fill="#1b1b1d"/><circle cx="${x}" cy="150" r="14" fill="#9a9ca1"/><circle cx="${x}" cy="150" r="5" fill="#1b1b1d"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L().rysunek}: ${esc(a.marka)} ${esc(a.model)}">
    ${hero ? `<defs><radialGradient id="glow"><stop offset="0" stop-color="#c8102e" stop-opacity=".45"/><stop offset="1" stop-color="#c8102e" stop-opacity="0"/></radialGradient>
      <linearGradient id="road" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <circle cx="${sunX}" cy="92" r="120" fill="url(#glow)"/>
      <circle cx="${sunX}" cy="92" r="70" fill="#c8102e"/>
      <rect x="0" y="241" width="400" height="2" fill="url(#road)"/>`
    : `<rect width="400" height="300" fill="${bgs[wariant % 3]}"/>
    <circle cx="${sunX}" cy="78" r="52" fill="#c8102e" opacity=".9"/>
    <rect y="178" width="400" height="122" fill="#d4cfc6"/>`}
    <g transform="translate(0,${hero ? 62 : 30})">
      <ellipse cx="200" cy="180" rx="170" ry="9" fill="${hero ? "#00000080" : "#00000030"}"/>
      <path d="M28 150 L28 118 Q30 104 58 99 L110 94 L${a.typ === "van" ? 112 : 150} ${roof + 6} Q158 ${roof} 178 ${roof} L${back - 40} ${roof} Q${back - 18} ${roof} ${back} ${roof + 22} L${back + 4} 96 L366 102 Q378 106 378 122 L378 150 Z" fill="${c}" stroke="#00000055" stroke-width="2"/>
      <path d="M${a.typ === "van" ? 122 : 156} 94 L${a.typ === "van" ? 124 : 166} ${roof + 12} Q170 ${roof + 8} 182 ${roof + 8} L228 ${roof + 8} L228 94 Z M238 94 L238 ${roof + 8} L${back - 42} ${roof + 8} Q${back - 24} ${roof + 10} ${back - 10} ${roof + 26} L${back - 6} 94 Z" fill="#2b3440" opacity=".85"/>
      <rect x="350" y="108" width="22" height="9" rx="3" fill="#fff6d6"/>
      <rect x="30" y="110" width="12" height="8" rx="2" fill="#d8202f"/>
      ${w(100)}${w(300)}
    </g>
    ${hero ? "" : `<text x="16" y="288" font-family="Inter,sans-serif" font-size="13" fill="#5d5f63">${L().rysunek}</text>`}
  </svg>`;
}
/* rozmiar: dla zdjęć z autoplac.pl mniejsze wersje do kafelków i miniatur */
const rozmiar = (u, w) => w ? String(u).replace(/f=\d+:webp/, `f=${w}:webp`) : u;
const foto = (a, i, w) => a.zdjecia?.length
  ? `<img src="${esc(rozmiar(a.zdjecia[i], w))}" alt="${esc(a.marka)} ${esc(a.model)} – ${L().zdj} ${i + 1}" loading="lazy">`
  : rysunek(a, i);
const ileZdjec = a => a.zdjecia?.length || 3;
const BADGE_KLASA = { sprzedaz: "", wkrotce: "w", sprzedane: "s" };
const STATUS_ZAKLADKI = { "na-sprzedaz": "sprzedaz", "wkrotce": "wkrotce", "sprzedane": "sprzedane" };
const zakladka = status => Object.keys(STATUS_ZAKLADKI).find(k => STATUS_ZAKLADKI[k] === status);

/* ───────── Lista aut ───────── */
function lista(klucz) {
  const status = STATUS_ZAKLADKI[klucz];
  const sort = $("sort").value;
  const auta = AUTA.filter(a => a.status === status).sort((a, b) =>
    sort === "tanie" ? (a.cena ?? 1e12) - (b.cena ?? 1e12) :
    sort === "drogie" ? (b.cena ?? -1) - (a.cena ?? -1) :
    sort === "przebieg" ? a.przebieg - b.przebieg : b.rok - a.rok);
  document.querySelectorAll(".tabs a").forEach(t => t.setAttribute("aria-selected", t.dataset.tab === status));
  $("tab-info").textContent = L().info[status];
  $("lista").innerHTML = auta.length ? auta.map(a => {
    const dt = dataAuta(a);
    const etykieta = dt ? (a.status === "sprzedane" ? `${L().sprzedany} ${dt[1]}` : `${L().dostawa}: ${dt[1]}`) : L().badge[a.status];
    return `<a class="car" href="#auto-${esc(a.id)}">
      <div class="ph">${foto(a, 0, 640)}<span class="badge ${BADGE_KLASA[a.status]}">${esc(etykieta)}</span></div>
      <div class="body">
        <h3>${esc(a.marka)} ${esc(a.model)}</h3>
        <ul class="specs"><li>${esc(a.rok)}</li><li>${num(a.przebieg)} km</li><li>${esc(a.moc)} ${L().km}</li></ul>
        <div class="price ${a.status === "sprzedane" ? "off" : ""}">${cena(a)}</div>
      </div>
    </a>`;
  }).join("") : `<p class="empty">${L().pusto}</p>`;
}

/* ───────── Szczegóły auta ───────── */
function szczegoly(id) {
  const a = AUTA.find(x => String(x.id) === id);
  if (!a) { location.hash = "na-sprzedaz"; return; }
  const n = ileZdjec(a);
  const dt = dataAuta(a);
  const S = L().specs;
  const dane = [
    [S[0], a.rok], [S[1], num(a.przebieg) + " km"], [S[2], num(a.pojemnosc) + " cm³"], [S[3], `${a.moc} ${L().km}`],
    [S[4], tr(a.paliwo)], [S[5], tr(a.skrzynia)], [S[6], tr(a.naped)], [S[7], tr(a.nadwozie)],
    [S[8], tr(a.kolor)], [S[9], tr(a.kierownica)], [S[10], a.ocenaAukcyjna], [S[11], a.vin],
  ].filter(r => r[1] != null && r[1] !== "");
  const wyp = pole(a, "wyposazenie") || [];
  $("auto").innerHTML = `
    <a class="back" href="#${zakladka(a.status)}">${L().wroc}</a>
    <div class="detail">
      <div>
        <div class="gal">
          <div class="slides" id="slides" tabindex="0" aria-label="${L().galeria}">
            ${Array.from({ length: n }, (_, i) => `<div>${foto(a, i)}</div>`).join("")}
          </div>
          ${n > 1 ? `<button class="gnav p" id="g-prev" aria-label="${L().poprz}">‹</button><button class="gnav n" id="g-next" aria-label="${L().nast}">›</button>` : ""}
        </div>
        ${n > 1 ? `<div class="thumbs" id="thumbs">${Array.from({ length: n }, (_, i) => `<button data-i="${i}" aria-label="${L().zdj} ${i + 1}">${foto(a, i, 240)}</button>`).join("")}</div>` : ""}
        <h2 style="margin-top:32px">${L().opis}</h2>
        <p class="desc">${esc(pole(a, "opis"))}</p>
        ${wyp.length ? `<h3>${L().wyp}</h3><ul class="chips">${wyp.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      </div>
      <aside class="side card">
        <span class="badge ${BADGE_KLASA[a.status]}" style="position:static;display:inline-block">${L().badge[a.status]}</span>
        <h1 style="margin-top:12px">${esc(a.marka)} ${esc(a.model)}</h1>
        <div class="price ${a.status === "sprzedane" ? "off" : ""}">${cena(a)}</div>
        ${dt ? `<p class="when">${dt[0]}: <strong>${esc(dt[1])}</strong></p>` : ""}
        <dl class="kv">${dane.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <div class="ask">
          <h2>${L().ctaAuto[a.status][0]}</h2>
          <p>${L().ctaAuto[a.status][1]}</p>
          <div class="ask-btns">
            <a class="btn" href="${esc(telHref(FIRMA.telefon))}">${L().zadzwon}<small>${esc(FIRMA.telefon)}</small></a>
            <a class="btn line" href="${esc(smsHref(FIRMA.telefon))}">${L().sms}</a>
          </div>
        </div>
      </aside>
    </div>`;
  galeria(n);
  scrollTo(0, 0);
}

function galeria(n) {
  const s = $("slides"); if (!s || n < 2) return;
  const idx = () => Math.round(s.scrollLeft / s.clientWidth);
  const idz = i => s.scrollTo({ left: ((i + n) % n) * s.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const zaznacz = () => document.querySelectorAll("#thumbs button").forEach((b, i) => b.toggleAttribute("aria-current", i === idx()));
  $("g-prev").onclick = () => idz(idx() - 1);
  $("g-next").onclick = () => idz(idx() + 1);
  $("thumbs").onclick = e => { const b = e.target.closest("button"); if (b) idz(+b.dataset.i); };
  s.addEventListener("keydown", e => { if (e.key === "ArrowLeft") idz(idx() - 1); if (e.key === "ArrowRight") idz(idx() + 1); });
  s.addEventListener("scroll", zaznacz, { passive: true });
  zaznacz();
}

/* ───────── Kontakt i autogaz ───────── */
function stale() {
  document.documentElement.lang = lang;
  const T = EN.t;
  document.querySelectorAll("[data-t]").forEach(el => {
    if (!el.dataset.pl) el.dataset.pl = el.textContent;            // zapamiętaj tekst polski
    el.textContent = lang === "en" ? (T[el.dataset.t] ?? el.dataset.pl) : el.dataset.pl;
  });
  $("lang").textContent = lang === "en" ? "PL" : "EN";
  $("lang").setAttribute("aria-label", lang === "en" ? "Wersja polska" : "English version");

  $("logo-nazwa").textContent = FIRMA.nazwa;
  $("copy").textContent = `© ${new Date().getFullYear()} ${FIRMA.nazwa} · NIP ${FIRMA.nip}`;
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FIRMA.adres)}`;
  const pin = `<a class="map" href="${esc(mapa)}" target="_blank" rel="noopener">${L().mapa}</a>`;
  const adres = wiersz(L().adres, FIRMA.adres, null, pin);
  $("f-nazwa").textContent = FIRMA.nazwa;
  $("f-podtytul").textContent = pole(FIRMA, "podtytul");
  $("kontakt-glowny").innerHTML = `
    <dl class="kv">
      ${wiersz(L().tel, FIRMA.telefon, telHref(FIRMA.telefon))}
      ${wiersz(L().telGaz, FIRMA.telefonyGaz[0], telHref(FIRMA.telefonyGaz[0]))}
      ${wiersz(L().mail, FIRMA.email, "mailto:" + FIRMA.email)}
      ${adres}
      ${godzinyWiersze()}
    </dl>
    ${FIRMA.godzinyInfo ? `<p class="hint">${esc(pole(FIRMA, "godzinyInfo"))}</p>` : ""}`;
  $("kontakt-gaz").innerHTML = `<h2>${L().kGaz}</h2>
    <div class="gc">
      <span>${L().telSms}</span>
      ${FIRMA.telefonyGaz.map(t => `<a href="${esc(telHref(t))}">${esc(t)}</a>`).join("")}
    </div>
    <div class="gc">
      <span>${L().mail}</span>
      <a href="mailto:${esc(FIRMA.emailGaz)}">${esc(FIRMA.emailGaz)}</a>
    </div>`;
  $("producenci").innerHTML = PRODUCENCI_LPG.map(p => `<li><strong>${esc(p.nazwa)}</strong><span>${esc(pole(p, "opis"))}</span></li>`).join("");
  for (const s of ["sprzedaz", "wkrotce", "sprzedane"]) $("c-" + s).textContent = AUTA.filter(a => a.status === s).length;
  $("hero-art").innerHTML = rysunek(AUTA.find(a => a.status === "sprzedaz") || AUTA[0], 0, true);
}

/* ───────── Routing po #zakładce ───────── */
let ostatnia = "na-sprzedaz";
function route() {
  let h = location.hash.slice(1) || "na-sprzedaz";
  if (h === "kontakt") { h = ostatnia; requestAnimationFrame(() => $("kontakt").scrollIntoView()); }
  const widok = h.startsWith("auto-") ? "auto" : h === "autogaz" ? "autogaz" : "auta";
  for (const v of ["auta", "auto", "autogaz"]) $("v-" + v).hidden = v !== widok;
  document.querySelectorAll(".nav a").forEach(a => a.toggleAttribute("aria-current", a.dataset.nav === (widok === "auto" ? "auta" : widok)));
  if (widok === "auto") szczegoly(h.slice(5));
  else if (widok === "auta") { const k = STATUS_ZAKLADKI[h] ? h : "na-sprzedaz"; ostatnia = k; lista(k); }
  else ostatnia = "autogaz";
}

$("sort").addEventListener("change", () => lista(ostatnia in STATUS_ZAKLADKI ? ostatnia : "na-sprzedaz"));
$("lang").addEventListener("click", () => {
  lang = lang === "en" ? "pl" : "en";
  try { localStorage.setItem("lang", lang); } catch {}
  const y = scrollY; stale(); route(); scrollTo(0, y);
});
addEventListener("hashchange", route);
stale();
route();
}
