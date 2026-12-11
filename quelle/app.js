      k = {};
    h && !e[m] && (e[m] = []);
    var g = (l.skipHidden && e["!cols"]) || [],
      P = (l.skipHidden && e["!rows"]) || [];
    for (_ = o.s.c; _ <= o.e.c; ++_)
      if (!(g[_] || {}).hidden)
        switch (((d[_] = $e(_)), (a = h ? e[m][_] : e[d[_] + x]), n)) {
          case 1:
            s[_] = _ - o.s.c;
            break;
          case 2:
            s[_] = d[_];
            break;
          case 3:
            s[_] = l.header[_ - o.s.c];
            break;
          default:
            if ((a == null && (a = { w: "__EMPTY", t: "s" }), (c = f = vt(a, null, l)), (p = k[f] || 0), !p)) k[f] = 1;
            else {
              do c = f + "_" + p++;
              while (k[c]);
              (k[f] = p), (k[c] = 1);
            }
            s[_] = c;
        }
    return (
      (m = o.s.r + i),
      (t._read = function () {
        for (; m <= o.e.r; )
          if (!(P[m - 1] || {}).hidden) {
            var A = Mo(e, o, m, d, n, s, h, l);
            if ((++m, A.isempty === !1 || (n === 1 ? l.blankrows !== !1 : l.blankrows))) {
              t.push(A.row);
              return;
            }
          }
        return t.push(null);
      }),
      t
    );
  }
  var Yw = { to_json: jw, to_html: Kw, to_csv: Gw, set_readable: Xw },
    qw = ln.version;
  var On = [
    { rank: 0, label: "Lead" },
    { rank: 1, label: "Kontaktversuch" },
    { rank: 2, label: "Entscheider erreicht" },
    { rank: 3, label: "Interesse" },
    { rank: 4, label: "Termin vereinbart" },
  ];
  function Jw(e) {
    return e.replace(/ /g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  }
  var zo = {
    "nicht erreicht": { rank: 1, stage: "Kontaktversuch", flags: ["nie_erreicht"] },
    "dauerhaft nicht erreicht": { rank: 1, stage: "Kontaktversuch", flags: ["nie_erreicht"] },
    "falscher ansprechpartner": { rank: 1, stage: "Kontaktversuch", flags: ["ap_recherche"] },
    "entscheider erreicht, nochmal anrufen": { rank: 2, stage: "Entscheider erreicht", flags: [] },
    "grunds\xE4tzlich kein interesse / kampagnen-stopp": {
      rank: 2,
      stage: "Entscheider erreicht",
      flags: ["disqualifiziert"],
    },
    "infomaterial angefordert (e-mail)": { rank: 3, stage: "Interesse", flags: ["info_phase"] },
    "input erhalten": { rank: 3, stage: "Interesse", flags: ["info_phase"] },
    "zuk\xFCnftiges interesse": { rank: 3, stage: "Interesse", flags: ["nurture"] },
    "kurzfristiges interesse": { rank: 3, stage: "Interesse", flags: ["nurture"] },
    "aktuell kein interesse": { rank: 3, stage: "Interesse", flags: ["wiedervorlage"] },
    "entscheider, ersttermin vereinbart": { rank: 4, stage: "Termin vereinbart", flags: ["termin"] },
    "follow up termin vereinbart": { rank: 4, stage: "Termin vereinbart", flags: ["folgetermin"] },
    "termin feedback": { rank: 4, stage: "Termin vereinbart", flags: ["termin_feedback"] },
    "input ben\xF6tigt (kunde)": { rank: 0, stage: "Lead", flags: ["kunden_input"] },
  };
  function Vo(e) {
    let r = Jw(e);
    return r in zo
      ? zo[r]
      : r
        ? r.includes("follow") || r.includes("folgetermin")
          ? { rank: 4, stage: "Termin vereinbart", flags: ["folgetermin"] }
          : r.includes("termin feedback") || r.includes("terminfeedback")
            ? { rank: 4, stage: "Termin vereinbart", flags: ["termin_feedback"] }
            : r.includes("input") && r.includes("kunde")
              ? { rank: 0, stage: "Lead", flags: ["kunden_input"] }
              : r.includes("ersttermin") || r.includes("termin vereinbart")
                ? { rank: 4, stage: "Termin vereinbart", flags: ["termin"] }
                : r.includes("kein interesse") || r.includes("stopp")
                  ? { rank: 2, stage: "Entscheider erreicht", flags: ["disqualifiziert"] }
                  : r.includes("interesse") || r.includes("infomaterial") || r.includes("input")
                    ? { rank: 3, stage: "Interesse", flags: ["nurture"] }
                    : r.includes("falscher")
                      ? { rank: 1, stage: "Kontaktversuch", flags: ["ap_recherche"] }
                      : r.includes("entscheider")
                        ? { rank: 2, stage: "Entscheider erreicht", flags: [] }
                        : r.includes("nicht erreicht")
                          ? { rank: 1, stage: "Kontaktversuch", flags: ["nie_erreicht"] }
                          : { rank: 1, stage: "Kontaktversuch", flags: ["unbekannt"] }
        : { rank: 1, stage: "Kontaktversuch", flags: ["unbekannt"] };
  }
  function $o(e) {
    for (let r = On.length - 1; r >= 0; r--) if (e >= On[r].rank) return On[r].label;
    return "Lead";
  }
  var Ko,
    jo = (Ko = void 0) != null ? Ko : Dt;
  function et(e) {
    return e == null ? "" : String(e).replace(/ /g, " ").trim();
  }
  function Xo(e) {
    if (e == null || e === "") return null;
    if (typeof e == "number") return isFinite(e) ? e : null;
    let r = String(e).replace(/ /g, " ");
    if (((r = r.replace(/[^0-9.,-]/g, "")), r === "" || r === "-")) return null;
    let t = r.includes("."),
      a = r.includes(",");
    if (t && a) r = r.replace(/\./g, "").replace(",", ".");
    else if (a) r = r.replace(",", ".");
    else if (t) {
      let i = r.split("."),
        s = i.slice(1).every((f) => f.length === 3);
      (i.length > 2 || s) && (r = r.replace(/\./g, ""));
    }
    let n = Number(r);
    return isFinite(n) ? n : null;
  }
  function Qw(e) {
    if (e instanceof Date) return isNaN(e.getTime()) ? null : e;
    if (e == null || e === "") return null;
    if (typeof e == "number") {
      let n = Math.round((e - 25569) * 86400 * 1e3),
        i = new Date(n);
      return isNaN(i.getTime()) ? null : i;
    }
    let r = String(e).trim(),
      t = r.match(/(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{2,4})/);
    if (t) {
      let n = Number(t[3]);
      n < 100 && (n += 2e3);
      let i = new Date(n, Number(t[2]) - 1, Number(t[1]));
      return isNaN(i.getTime()) ? null : i;
    }
    let a = new Date(r);
    return isNaN(a.getTime()) ? null : a;
  }
  function Zw(e) {
    let r = et(e).toLowerCase();
    return r ? (r.startsWith("ja") ? !0 : r.startsWith("nein") ? !1 : null) : null;
  }
  function q0(e) {
    return et(e).replace(/\s+/g, " ").toLowerCase();
  }
  function ek(e) {
    let r = { ";": 0, ",": 0, "	": 0 };
    for (let a of e) a in r && r[a]++;
    let t = Object.entries(r).sort((a, n) => n[1] - a[1])[0];
    return t && t[1] > 0 ? t[0] : ",";
  }
  function rk(e) {
    var f;
    e = e.replace(/^﻿/, "");
    let r = (f = e.split(/\r?\n/, 1)[0]) != null ? f : "",
      t = ek(r),
      a = [],
      n = "",
      i = [],
      s = !1;
    for (let c = 0; c < e.length; c++) {
      let o = e[c];
      s
        ? o === '"'
          ? e[c + 1] === '"'
            ? ((n += '"'), c++)
            : (s = !1)
          : (n += o)
        : o === '"'
          ? (s = !0)
          : o === t
            ? (i.push(n), (n = ""))
            : o ===
                `
`
              ? (i.push(n), a.push(i), (i = []), (n = ""))
              : o !== "\r" && (n += o);
    }
    return (n !== "" || i.length) && (i.push(n), a.push(i)), a.filter((c) => c.some((o) => o.trim() !== ""));
  }
  function tk(e) {
    let r = null,
      t = -1;
    for (let a of e.SheetNames) {
      let n = e.Sheets[a],
        i = jo.utils.sheet_to_json(n, { header: 1, raw: !0, defval: "" });
      i.some((f) => f.some((c) => q0(c).includes("firma"))) && i.length > t && ((t = i.length), (r = i));
    }
    if (!r) throw new Error('Kein Aktivit\xE4ts-Blatt gefunden (Spalte "Firma/Account" fehlt).');
    return r;
  }
  function J0(e, r) {
    return /\.(csv|tsv|txt)$/i.test(r)
      ? rk(new TextDecoder("utf-8").decode(e))
      : tk(jo.read(e, { type: "array", cellDates: !0 }));
  }
  var ak = {
    "firma/account": "firma",
    erstelldatum: "datum",
    ergebnis: "ergebnis",
    kommentar: "kommentar",
    entscheidergespräch: "entscheidergespraech",
    "contact funktion": "contactFunktion",
    position: "contactFunktion",
    funktion: "contactFunktion",
    jobtitel: "contactFunktion",
    "job title": "contactFunktion",
    jobtitle: "contactFunktion",
    rolle: "contactFunktion",
    abteilung: "contactFunktion",
    kontakt: "kontakt",
    "e-mail": "email",
    telefon: "telefon",
    "stadt (postanschrift)": "stadt",
    zugeordnet: "zugeordnet",
    "account umsatz": "umsatz",
    "account mitarbeiter": "mitarbeiter",
    kampagne: "kampagne",
  };
  function nk(e) {
    let r = e.findIndex((i) => i.some((s) => q0(s) === "firma/account"));
    if (r < 0) throw new Error('Header-Zeile mit "Firma/Account" nicht gefunden.');
    let t = e[r].map(q0),
      a = {};
    t.forEach((i, s) => {
      let f = ak[i];
      f && (a[f] = s);
    });
    let n = [];
    for (let i = r + 1; i < e.length; i++) {
      let s = e[i],
        f = (u) => (a[u] !== void 0 ? s[a[u]] : ""),
        c = et(f("firma"));
      if (!c) continue;
      let o = et(f("ergebnis")),
        l = Vo(o);
      n.push({
        firma: c,
        datum: Qw(f("datum")),
        ergebnis: o,
        kommentar: et(f("kommentar")),
        entscheidergespraech: Zw(f("entscheidergespraech")),
        contactFunktion: et(f("contactFunktion")),
        kontakt: et(f("kontakt")),
        email: et(f("email")),
        telefon: et(f("telefon")),
        stadt: et(f("stadt")),
        zugeordnet: et(f("zugeordnet")),
        umsatz: Xo(f("umsatz")),
        mitarbeiter: Xo(f("mitarbeiter")),
        kampagne: et(f("kampagne")),
        rank: l.rank,
        flags: l.flags,
      }),
        pulseClassify(n[n.length - 1], a.entscheidergespraech !== void 0);
    }
    return n;
  }
  function pulseClassify(x, hasCol) {
    let r = x.ergebnis.toLowerCase().trim();
    if (r.startsWith("input erhalten")) (x.rank = 1), (x.flags = ["info_erhalten"]);
    else if (r.includes("aktuell kein interesse")) (x.rank = 2), (x.flags = ["wiedervorlage"]);
    x.dm = hasCol
      ? x.entscheidergespraech === !0 || (x.entscheidergespraech == null && r.startsWith("entscheider"))
      : (x.rank >= 2 && x.rank < 4) || r.startsWith("entscheider");
    hasCol &&
      !x.dm &&
      x.rank >= 2 &&
      x.rank < 4 &&
      ((x.rank = 1), (x.flags = [...x.flags.filter((z) => z === "disqualifiziert"), "ohne_entscheider"]));
  }
  function Q0(e, r) {
    return nk(J0(e, r));
  }
  function Go(e) {
    let r = e.filter((t) => t !== null);
    return r.length ? Math.max(...r) : null;
  }
  var ik = [
      "landratsamt",
      "landkreis",
      "gemeindeverwaltung",
      "gemeinde",
      "stadtverwaltung",
      "rathaus",
      "kommun",
      "handwerkskammer",
      "industrie- und handelskammer",
      "handelskammer",
      "volkshochschule",
      "wirtschaftsf\xF6rderung",
      "hochschule",
      "universit\xE4t",
      "ministerium",
      "landesbetrieb",
    ],
    sk =
      /\b(ihk|hwk|vhs|wfg)\b|^stadt\s|^markt\s|\bstadtwerke\b|\bamt\b|(bezirks|landrats|ordnungs|bau|jugend|schul|gesundheits|umwelt|kultur|sozial|standes|gewerbe|liegenschafts)amt\b|zweckverband|verbandsgemeinde|samtgemeinde|kreisverwaltung|bezirksregierung|regierungspr(ä|ae)sidium|eigenbetrieb|anstalt des öffentlichen/,
    fk = /\b(gmbh|ag|kg|mbh|ug|gbr|ohg|se|kgaa)\b|e\.?\s?k\.?/,
    ck = /(agentur|werbe|webdesign|web-design|onlinemarketing|online-marketing|seo-)/;
  function ok(e) {
    let r = e.toLowerCase();
    return ik.some((t) => r.includes(t)) || sk.test(r) ? "\xF6ffentlich" : fk.test(r) ? "privat" : "unklar";
  }
  var lk = [
    {
      label: "Gesch\xE4ftsf\xFChrung",
      re: /gesch(ä|ae)ftsf(ü|ue)hr|gesch(ä|ae)ftsleit|\bgf\b|\bgschf\b|inhaber|eigent(ü|ue)mer|gesellschafter|vorstand|\bceo\b|\bcoo\b|managing director|prokurist/,
    },
    { label: "Einkauf", re: /einkauf|eink(ä|ae)ufer|beschaffung|purchas|procurement|materialwirtschaft/ },
    {
      label: "IT & EDV",
      re: /\bit\b|\bit[-\/ ]|\bedv\b|informatik|digitalisierung|\bcio\b|\bciso\b|systemadmin|netzwerk|software/,
    },
    {
      label: "Produktion & Fertigung",
      re: /produktion|fertigung|werkleit|betriebsleit|montage|schichtleit|\bmeister\b/,
    },
    {
      label: "Technik & Entwicklung",
      re: /technisch|\btechnik\b|instandhalt|wartung|engineering|konstruktion|entwicklung|\bcto\b/,
    },
    { label: "Logistik & Lager", re: /logistik|\blager\b|versand|supply chain|spedition|disposition/ },
    { label: "Qualit\xE4t", re: /qualit(ä|ae)t|\bqm\b|\bqs\b|quality/ },
    { label: "Finanzen & Controlling", re: /finanz|buchhalt|controlling|\bcfo\b|kaufm(ä|ae)nn|rechnungswesen/ },
    { label: "Personal (HR)", re: /personal|\bhr\b|human resources|recruit|ausbildung/ },
    { label: "Vertrieb & Marketing", re: /vertrieb|verkauf|\bsales\b|marketing|account manage|kundenbetreuung/ },
    { label: "Assistenz & Empfang", re: /assist|sekret(ä|ae)r|empfang|zentrale|office manage|back ?office/ },
  ];
  function Ti(e) {
    let r = (e || "").toLowerCase().trim();
    if (!r) return "ohne Angabe";
    for (let t of lk) if (t.re.test(r)) return t.label;
    return "Sonstige";
  }
  function uk(e, r) {
    let t = new Map(),
      a = (n, i) => {
        let s = t.get(n) || { gespraeche: 0, termine: 0 };
        s[i]++, t.set(n, s);
      };
    for (let n of e) a(Ti(n.contactFunktion), "gespraeche");
    for (let n of r) {
      let i = n.activities.find((s) => s.flags.includes("termin"));
      i && a(Ti(i.contactFunktion), "termine");
    }
    return [...t.entries()]
      .map(([n, i]) => ({
        label: n,
        gespraeche: i.gespraeche,
        termine: i.termine,
        quote: i.gespraeche ? i.termine / i.gespraeche : 0,
      }))
      .sort((n, i) => i.termine - n.termine || i.gespraeche - n.gespraeche);
  }
  function hk(e, r, t) {
    return r === "\xF6ffentlich" || ck.test(t.toLowerCase()) ? !1 : e == null ? null : e >= 5 && e <= 100;
  }
  function xk(e, r, t, a) {
    if (r) return "Termin vereinbart";
    let n = e
      .map((i) => `${i.kommentar} ${i.ergebnis}`)
      .join(" ")
      .toLowerCase();
    return /agentur|betreut|dienstleister|festen partner/.test(n)
      ? "schon Agentur/Partner"
      : /datenschutz|dsgvo|cloud|usa|hosting|sicherheit|self-?host/.test(n)
        ? "Datenschutz/KI-Skepsis"
        : /budget|kosten|zu teuer|preis|kein geld|finanz/.test(n)
          ? "kein Budget/Bedarf"
          : /entscheid|rücksprache|gremium|vergabe|freigabe|abstimm|vorstand|geschäftsführung/.test(n)
            ? "Entscheider/Freigabe offen"
            : t
              ? "grunds\xE4tzlich kein Interesse"
              : a
                ? "offen / in Bearbeitung"
                : "nie erreicht";
  }
  function dk(e) {
    var a, n, i;
    let r = new Map();
    for (let s of e) r.has(s.firma) || r.set(s.firma, []), r.get(s.firma).push(s);
    let t = [];
    for (let [s, f] of r) {
      let c = [...f].sort((_, k) => {
          var g, P, A, I;
          return (
            ((P = (g = _.datum) == null ? void 0 : g.getTime()) != null ? P : 0) -
            ((I = (A = k.datum) == null ? void 0 : A.getTime()) != null ? I : 0)
          );
        }),
        o = c.some((_) => _.entscheidergespraech === !0),
        l = c.some((_) => _.flags.includes("termin")),
        u = Math.max(0, ...c.map((_) => _.rank));
      o && (u = Math.max(u, 2)), l && (u = 4);
      let x = u >= 2 || o,
        d = null;
      if (l) {
        let _ = c.findIndex((k) => k.flags.includes("termin"));
        d = _ >= 0 ? _ + 1 : c.length;
      }
      let p = c.some((_) => _.flags.includes("disqualifiziert")),
        h = Go(c.map((_) => _.mitarbeiter)),
        m = ok(s);
      t.push({
        name: s,
        activities: c,
        furthestRank: u,
        stage: $o(u),
        reachedDM: x,
        won: l,
        disqualifiziert: p,
        fruehAbriss: !x && !l,
        callsToTermin: d,
        umsatz: Go(c.map((_) => _.umsatz)),
        mitarbeiter: h,
        stadt: (a = c.map((_) => _.stadt).find((_) => _)) != null ? a : "",
        zugeordnet:
          ((n = c[c.length - 1]) == null ? void 0 : n.zugeordnet) || ((i = c[0]) == null ? void 0 : i.zugeordnet) || "",
        sektor: m,
        icpFit: hk(h, m, s),
        einwand: xk(c, l, p, x),
      });
    }
    return t;
  }
  function pk(e, dmBase) {
    let r = new Map();
    for (let t of e) {
      let a = t.zugeordnet || "\u2014";
      r.has(a) || r.set(a, []), r.get(a).push(t);
    }
    return [...r.entries()]
      .map(([t, a]) => {
        let n = a.filter((s) => s.won).length,
          b = dmBase ? a.filter((s) => dmBase.has(s)) : a,
          i = b.filter((s) => s.reachedDM).length;
        return {
          name: t,
          companies: a.length,
          won: n,
          terminQuote: a.length ? n / a.length : 0,
          reachedDM: i,
          entscheiderQuote: b.length ? i / b.length : 0,
          activities: a.reduce((s, f) => s + f.activities.length, 0),
        };
      })
      .sort((t, a) => a.terminQuote - t.terminQuote);
  }
  function Ei(e, r, t) {
    let a = new Map();
    for (let n of e) {
      let i = r(n);
      a.has(i) || a.set(i, []), a.get(i).push(n);
    }
    return [...a.entries()]
      .map(([n, i]) => {
        let s = i.filter((f) => f.won).length;
        return { label: n, companies: i.length, won: s, terminQuote: i.length ? s / i.length : 0 };
      })
      .sort((n, i) => t.indexOf(n.label) - t.indexOf(i.label));
  }
  var mk = ["< 1 Mio \u20AC", "1\u201310 Mio \u20AC", "10\u201350 Mio \u20AC", "> 50 Mio \u20AC", "unbekannt"];
  function vk(e) {
    let r = e.umsatz;
    return r == null
      ? "unbekannt"
      : r < 1e6
        ? "< 1 Mio \u20AC"
        : r < 1e7
          ? "1\u201310 Mio \u20AC"
          : r < 5e7
            ? "10\u201350 Mio \u20AC"
            : "> 50 Mio \u20AC";
  }
  var gk = ["1\u201349", "50\u2013249", "250+", "unbekannt"];
  function _k(e) {
    let r = e.mitarbeiter;
    return r == null ? "unbekannt" : r < 50 ? "1\u201349" : r < 250 ? "50\u2013249" : "250+";
  }
  var wk = ["\xF6ffentlich", "privat", "unklar"];
  function kk(e) {
    return e.sektor;
  }
  var Ek = ["Kern-ICP", "au\xDFerhalb ICP", "Gr\xF6\xDFe unklar"];
  function Tk(e) {
    return e.icpFit === !0 ? "Kern-ICP" : e.icpFit === !1 ? "au\xDFerhalb ICP" : "Gr\xF6\xDFe unklar";
  }
  function yk(e) {
    var n;
    let r = new Map();
    for (let i of e) r.set(i, ((n = r.get(i)) != null ? n : 0) + 1);
    let t = "",
      a = 0;
    for (let [i, s] of r) s > a && ([t, a] = [i, s]);
    return t;
  }
  function pulseEffort(acts, won, dmCompanies) {
    let calls = acts.filter((a) => !a.flags.includes("termin_feedback")),
      isDM = (a) => !!a.dm,
      by = new Map(),
      row = (k) => {
        let x = by.get(k);
        return x || ((x = { name: k, calls: 0, dmCalls: 0, termine: 0 }), by.set(k, x)), x;
      };
    for (let a of calls) {
      let x = row(a.zugeordnet || "—");
      x.calls++, isDM(a) && x.dmCalls++;
    }
    for (let c of won) row(c.zugeordnet || "—").termine++;
    return {
      calls: calls.length,
      dmCalls: calls.filter(isDM).length,
      dmCompanies,
      termine: won.length,
      byAkquisiteur: [...by.values()].sort((a, b) => b.termine - a.termine || b.calls - a.calls),
    };
  }
  function pulseEffortSection(f, ac) {
    if (!f) return "";
    let viaAircall = !!(ac && ac.calls);
    viaAircall && (f = { ...f, calls: ac.calls });
    let per = (a, b) => (b > 0 ? Rt(a / b) : "—"),
      tiles = `<div class="kpis">
      ${Fi("hero", "Calls gesamt", String(f.calls), `f\xFCr ${f.termine} ${f.termine === 1 ? "Termin" : "Termine"} \xB7 ${per(f.calls, f.termine)} Calls/Termin`, Ai("key", "Aufwand"))}
      ${Fi("", "Entscheider pro Termin", per(f.dmCalls, f.termine), `${f.dmCalls} Entscheider‑Gespr\xE4che`, Ai("flat", "Gespr\xE4che je Termin"))}
      ${Fi("", "Entscheider → Termin", f.dmCompanies ? ct(f.termine / f.dmCompanies) : "—", `${f.termine} von ${f.dmCompanies} Firmen mit Entscheider`, Ai("good", "Abschluss"))}
      ${Fi("", "Calls pro Entscheider", per(f.calls, f.dmCalls), "bis der Entscheider dran ist", Ai("flat", "Erreichbarkeit"))}
    </div>`,
      people = f.byAkquisiteur.filter((x) => x.calls > 0),
      team =
        people.length > 1
          ? `<div class="card panel" style="margin-top:14px"><h3>Aufwand je Akquisiteur</h3><p class="cap">Calls und Entscheider‑Gespr\xE4che, die jeweils f\xFCr einen Termin n\xF6tig waren.</p><div class="tlist">${people.map((x) => `<div class="trow"><div><b>${Pe(x.name)}</b><div class="cap">${x.calls} Calls \xB7 ${x.dmCalls} Entscheider \xB7 ${x.termine} ${x.termine === 1 ? "Termin" : "Termine"}</div></div><div style="text-align:right"><b>${per(x.calls, x.termine)}</b> <span class="cap">Calls/Termin</span><br><b>${per(x.dmCalls, x.termine)}</b> <span class="cap">Entscheider/Termin</span></div></div>`).join("")}</div></div>`
          : "";
    return `${Yt("Aufwand", "Wie viel braucht es f\xFCr einen Termin?", viaAircall ? "Calls laut Aircall · Gespräche laut CRM" : "jede Zeile im Report = ein Call")}
    ${tiles}${team}
    <p class="insight">${viaAircall ? "Calls oben = echte Wählversuche laut Aircall; je Akquisiteur zählt weiter jede CRM‑Zeile als Call." : "Gezählt wird jede Zeile als Call — auch mehrere bei derselben Firma."} Entscheider‑Gespr\xE4ch = „Entscheidergespr\xE4ch: Ja“, bei leerer Spalte nur wenn das Ergebnis mit „Entscheider“ beginnt — Gespr\xE4che mit „Nein“ z\xE4hlen als Kontaktversuch. Nicht gez\xE4hlt: Termin‑Feedback und Kunden‑Input. Termine = echte Ersttermine.</p>`;
  }
  function Nn(e, r = {}) {
    var T, L, N, W, B;
    let kiAct = e.filter((D) => D.flags.includes("kunden_input")),
      kiCos = new Set(kiAct.map((D) => D.firma)).size;
    e = e.filter((D) => !D.flags.includes("kunden_input"));
    let t = dk(e),
      a = t.length,
      n = t.filter((D) => D.won),
      // „Entscheidergespräch" wird oft erst ab einem Stichtag gepflegt: Firmen, die nur
      // davor bearbeitet wurden, hätten sonst fälschlich „nie beim Entscheider".
      dmStartTs = Math.min(
        ...e
          .filter((D) => D.entscheidergespraech != null && D.datum)
          .map((D) => new Date(D.datum.getFullYear(), D.datum.getMonth(), D.datum.getDate()).getTime()),
      ),
      firstTs = Math.min(...e.filter((D) => D.datum).map((D) => D.datum.getTime())),
      dmLimited = Number.isFinite(dmStartTs) && firstTs < dmStartTs,
      dmBaseArr = dmLimited ? t.filter((D) => D.activities.some((M) => M.datum && M.datum.getTime() >= dmStartTs)) : t,
      dmBase = new Set(dmBaseArr),
      dmAll = t.filter((D) => D.reachedDM).length,
      i = dmBaseArr.filter((D) => D.reachedDM),
      s = dmBaseArr.filter((D) => D.fruehAbriss),
      f = n.map((D) => D.callsToTermin).filter((D) => D !== null),
      c = f.length ? f.reduce((D, M) => D + M, 0) / f.length : null,
      o = On.map((D) => ({
        stage: D.label,
        rank: D.rank,
        companies: t.filter((M) => M.furthestRank === D.rank).length,
      })),
      l = e
        .map((D) => D.datum)
        .filter((D) => !!D)
        .sort((D, M) => D.getTime() - M.getTime()),
      u = [...t].sort((D, M) => M.activities.length - D.activities.length),
      x = (D) => ({ name: D.name, attempts: D.activities.length, stage: D.stage, won: D.won, reachedDM: D.reachedDM }),
      d = u.slice(0, 5).map(x),
      p = [...u].reverse().slice(0, 5).map(x),
      h = u
        .filter((D) => !D.won && !D.disqualifiziert)
        .slice(0, 5)
        .map(x),
      m = new Map();
    for (let D of e)
      if (D.datum && !D.flags.includes("termin_feedback")) {
        let M = D.datum.toISOString().slice(0, 10);
        m.set(M, ((T = m.get(M)) != null ? T : 0) + 1);
      }
    let _ = [...m.entries()].sort((D, M) => (D[0] < M[0] ? -1 : 1)).map(([D, M]) => ({ date: D, activities: M })),
      k = new Map();
    for (let D of t) k.set(D.einwand, ((L = k.get(D.einwand)) != null ? L : 0) + 1);
    let g = [...k.entries()].map(([D, M]) => ({ label: D, companies: M })).sort((D, M) => M.companies - D.companies),
      P = (N = r.goalPerMonth) != null ? N : 3,
      A =
        l.length >= 2 ? Math.max((l[l.length - 1].getTime() - l[0].getTime()) / (1e3 * 60 * 60 * 24 * 30.44), 0.5) : 1,
      I = { perMonth: P, months: A, wonPerMonth: n.length / A, attainment: P > 0 ? n.length / A / P : 0 };
    return {
      campaign: yk(e.map((D) => D.kampagne).filter(Boolean)),
      kundenInputCompanies: kiCos,
      folgeOnlyCompanies: t.filter((D) => D.furthestRank === 4 && !D.won).length,
      effort: pulseEffort(e, n, dmAll),
      entscheiderBasis: { seit: dmLimited ? new Date(dmStartTs) : null, firmen: dmBaseArr.length },
      kundenInputActivities: kiAct.length,
      totalCompanies: a,
      totalActivities: e.length,
      terminQuote: a ? n.length / a : 0,
      wonCompanies: n.length,
      entscheiderQuote: dmBaseArr.length ? i.length / dmBaseArr.length : 0,
      reachedDMCompanies: i.length,
      fruehAbrissRate: dmBaseArr.length ? s.length / dmBaseArr.length : 0,
      fruehAbrissCompanies: s.length,
      avgCallsToTermin: c,
      avgAttemptsPerCompany: a ? e.length / a : 0,
      funnel: o,
      disqualifiziertCompanies: t.filter((D) => D.disqualifiziert).length,
      mostContacted: d,
      leastContacted: p,
      hardCases: h,
      byAkquisiteur: pk(t, dmBase),
      byRevenueBand: Ei(t, vk, mk),
      byEmployeeBand: Ei(t, _k, gk),
      bySektor: Ei(t, kk, wk),
      byIcp: Ei(t, Tk, Ek),
      byEinwand: g,
      byAbteilung: uk(e, n),
      goal: I,
      timeline: _,
      dateRange: { from: (W = l[0]) != null ? W : null, to: (B = l[l.length - 1]) != null ? B : null },
    };
  }
  function ga(e, r, t, a, n, i) {
    let s = n == null ? null : a - n,
      f = s == null || s === 0 ? null : i === "up" ? s > 0 : s < 0;
    return { key: e, label: r, unit: t, current: a, previous: n, delta: s, goodDirection: i, improved: f };
  }
  function yi(e, r) {
    let t = r;
    return [
      ga("terminQuote", "Termin-Quote", "pct", e.terminQuote, t ? t.terminQuote : null, "up"),
      ga("wonCompanies", "Termine", "count", e.wonCompanies, t ? t.wonCompanies : null, "up"),
      ga("entscheiderQuote", "Entscheider-Quote", "pct", e.entscheiderQuote, t ? t.entscheiderQuote : null, "up"),
      ga("fruehAbrissRate", "Fr\xFCh-Abriss", "pct", e.fruehAbrissRate, t ? t.fruehAbrissRate : null, "down"),
      ga(
        "avgAttemptsPerCompany",
        "\xD8 Versuche/Firma",
        "dec",
        e.avgAttemptsPerCompany,
        t ? t.avgAttemptsPerCompany : null,
        "down",
      ),
      ga("totalCompanies", "Firmen", "count", e.totalCompanies, t ? t.totalCompanies : null, "up"),
      ga("goalAttainment", "Zielerreichung", "pct", e.goal.attainment, t ? t.goal.attainment : null, "up"),
    ];
  }
  var zr = Uint8Array,
    Ha = Uint16Array,
    Sk = Int32Array,
    Yo = new zr([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
    qo = new zr([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    Fk = new zr([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    Jo = function (e, r) {
      for (var t = new Ha(31), a = 0; a < 31; ++a) t[a] = r += 1 << e[a - 1];
      for (var n = new Sk(t[30]), a = 1; a < 30; ++a)
        for (var i = t[a]; i < t[a + 1]; ++i) n[i] = ((i - t[a]) << 5) | a;
      return { b: t, r: n };
    },
    Qo = Jo(Yo, 2),
    Zo = Qo.b,
    Ak = Qo.r;
  (Zo[28] = 258), (Ak[258] = 28);
  var el = Jo(qo, 0),
    Ck = el.b,
    E4 = el.r,
    ts = new Ha(32768);
  for (Ne = 0; Ne < 32768; ++Ne)
    (It = ((Ne & 43690) >> 1) | ((Ne & 21845) << 1)),
      (It = ((It & 52428) >> 2) | ((It & 13107) << 2)),
      (It = ((It & 61680) >> 4) | ((It & 3855) << 4)),
      (ts[Ne] = (((It & 65280) >> 8) | ((It & 255) << 8)) >> 1);
  var It,
    Ne,
    Pn = function (e, r, t) {
      for (var a = e.length, n = 0, i = new Ha(r); n < a; ++n) e[n] && ++i[e[n] - 1];
      var s = new Ha(r);
      for (n = 1; n < r; ++n) s[n] = (s[n - 1] + i[n - 1]) << 1;
      var f;
      if (t) {
        f = new Ha(1 << r);
        var c = 15 - r;
        for (n = 0; n < a; ++n)
          if (e[n])
            for (var o = (n << 4) | e[n], l = r - e[n], u = s[e[n] - 1]++ << l, x = u | ((1 << l) - 1); u <= x; ++u)
              f[ts[u] >> c] = o;
      } else for (f = new Ha(a), n = 0; n < a; ++n) e[n] && (f[n] = ts[s[e[n] - 1]++] >> (15 - e[n]));
      return f;
    },
    Ln = new zr(288);
  for (Ne = 0; Ne < 144; ++Ne) Ln[Ne] = 8;
  var Ne;
  for (Ne = 144; Ne < 256; ++Ne) Ln[Ne] = 9;
  var Ne;
  for (Ne = 256; Ne < 280; ++Ne) Ln[Ne] = 7;
  var Ne;
  for (Ne = 280; Ne < 288; ++Ne) Ln[Ne] = 8;
  var Ne,
    rl = new zr(32);
  for (Ne = 0; Ne < 32; ++Ne) rl[Ne] = 5;
  var Ne;
  var bk = Pn(Ln, 9, 1);
  var Dk = Pn(rl, 5, 1),
    Z0 = function (e) {
      for (var r = e[0], t = 1; t < e.length; ++t) e[t] > r && (r = e[t]);
      return r;
    },
    ft = function (e, r, t) {
      var a = (r / 8) | 0;
      return ((e[a] | (e[a + 1] << 8)) >> (r & 7)) & t;
    },
    es = function (e, r) {
      var t = (r / 8) | 0;
      return (e[t] | (e[t + 1] << 8) | (e[t + 2] << 16)) >> (r & 7);
    },
    Ik = function (e) {
      return ((e + 7) / 8) | 0;
    },
    ns = function (e, r, t) {
      return (r == null || r < 0) && (r = 0), (t == null || t > e.length) && (t = e.length), new zr(e.subarray(r, t));
    };
  var Rk = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      "no callback",
      "invalid UTF-8 data",
      "extra field too long",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data",
    ],
    Hr = function (e, r, t) {
      var a = new Error(r || Rk[e]);
      if (((a.code = e), Error.captureStackTrace && Error.captureStackTrace(a, Hr), !t)) throw a;
      return a;
    },
    Ok = function (e, r, t, a) {
      var n = e.length,
        i = a ? a.length : 0;
      if (!n || (r.f && !r.l)) return t || new zr(0);
      var s = !t,
        f = s || r.i != 2,
        c = r.i;
      s && (t = new zr(n * 3));
      var o = function (_e) {
          var C = t.length;
          if (_e > C) {
            var Re = new zr(Math.max(C * 2, _e));
            Re.set(t), (t = Re);
          }
        },
        l = r.f || 0,
        u = r.p || 0,
        x = r.b || 0,
        d = r.l,
        p = r.d,
        h = r.m,
        m = r.n,
        _ = n * 8;
      do {
        if (!d) {
          l = ft(e, u, 1);
          var k = ft(e, u + 1, 3);
          if (((u += 3), k))
            if (k == 1) (d = bk), (p = Dk), (h = 9), (m = 5);
            else if (k == 2) {
              var I = ft(e, u, 31) + 257,
                T = ft(e, u + 10, 15) + 4,
                L = I + ft(e, u + 5, 31) + 1;
              u += 14;
              for (var N = new zr(L), W = new zr(19), B = 0; B < T; ++B) W[Fk[B]] = ft(e, u + B * 3, 7);
              u += T * 3;
              for (var D = Z0(W), M = (1 << D) - 1, te = Pn(W, D, 1), B = 0; B < L; ) {
                var Z = te[ft(e, u, M)];
                u += Z & 15;
                var g = Z >> 4;
                if (g < 16) N[B++] = g;
                else {
                  var he = 0,
                    ue = 0;
                  for (
                    g == 16
                      ? ((ue = 3 + ft(e, u, 3)), (u += 2), (he = N[B - 1]))
                      : g == 17
                        ? ((ue = 3 + ft(e, u, 7)), (u += 3))
                        : g == 18 && ((ue = 11 + ft(e, u, 127)), (u += 7));
                    ue--;

                  )
                    N[B++] = he;
                }
              }
              var Ee = N.subarray(0, I),
                ae = N.subarray(I);
              (h = Z0(Ee)), (m = Z0(ae)), (d = Pn(Ee, h, 1)), (p = Pn(ae, m, 1));
            } else Hr(1);
          else {
            var g = Ik(u) + 4,
              P = e[g - 4] | (e[g - 3] << 8),
              A = g + P;
            if (A > n) {
              c && Hr(0);
              break;
            }
            f && o(x + P), t.set(e.subarray(g, A), x), (r.b = x += P), (r.p = u = A * 8), (r.f = l);
            continue;
          }
          if (u > _) {
            c && Hr(0);
            break;
          }
        }
        f && o(x + 131072);
        for (var xe = (1 << h) - 1, Y = (1 << m) - 1, b = u; ; b = u) {
          var he = d[es(e, u) & xe],
            U = he >> 4;
          if (((u += he & 15), u > _)) {
            c && Hr(0);
            break;
          }
          if ((he || Hr(2), U < 256)) t[x++] = U;
          else if (U == 256) {
            (b = u), (d = null);
            break;
          } else {
            var O = U - 254;
            if (U > 264) {
              var B = U - 257,
                R = Yo[B];
              (O = ft(e, u, (1 << R) - 1) + Zo[B]), (u += R);
            }
            var K = p[es(e, u) & Y],
              ie = K >> 4;
            K || Hr(3), (u += K & 15);
            var ae = Ck[ie];
            if (ie > 3) {
              var R = qo[ie];
              (ae += es(e, u) & ((1 << R) - 1)), (u += R);
            }
            if (u > _) {
              c && Hr(0);
              break;
            }
            f && o(x + 131072);
            var ee = x + O;
            if (x < ae) {
              var re = i - ae,
                q = Math.min(ae, ee);
              for (re + x < 0 && Hr(3); x < q; ++x) t[x] = a[re + x];
            }
            for (; x < ee; ++x) t[x] = t[x - ae];
          }
        }
        (r.l = d), (r.p = b), (r.b = x), (r.f = l), d && ((l = 1), (r.m = h), (r.d = p), (r.n = m));
      } while (!l);
      return x != t.length && s ? ns(t, 0, x) : t.subarray(0, x);
    };
  var Nk = new zr(0);
  var wt = function (e, r) {
      return e[r] | (e[r + 1] << 8);
    },
    rt = function (e, r) {
      return (e[r] | (e[r + 1] << 8) | (e[r + 2] << 16) | (e[r + 3] << 24)) >>> 0;
    },
    rs = function (e, r) {
      return rt(e, r) + rt(e, r + 4) * 4294967296;
    };
  function Pk(e, r) {
    return Ok(e, { i: 2 }, r && r.out, r && r.dictionary);
  }
  var as = typeof TextDecoder != "undefined" && new TextDecoder(),
    Lk = 0;
  try {
    as.decode(Nk, { stream: !0 }), (Lk = 1);
  } catch {}
  var Mk = function (e) {
    for (var r = "", t = 0; ; ) {
      var a = e[t++],
        n = (a > 127) + (a > 223) + (a > 239);
      if (t + n > e.length) return { s: r, r: ns(e, t - 1) };
      n
        ? n == 3
          ? ((a = (((a & 15) << 18) | ((e[t++] & 63) << 12) | ((e[t++] & 63) << 6) | (e[t++] & 63)) - 65536),
            (r += String.fromCharCode(55296 | (a >> 10), 56320 | (a & 1023))))
          : n & 1
            ? (r += String.fromCharCode(((a & 31) << 6) | (e[t++] & 63)))
            : (r += String.fromCharCode(((a & 15) << 12) | ((e[t++] & 63) << 6) | (e[t++] & 63)))
        : (r += String.fromCharCode(a));
    }
  };
  function Si(e, r) {
    if (r) {
      for (var t = "", a = 0; a < e.length; a += 16384) t += String.fromCharCode.apply(null, e.subarray(a, a + 16384));
      return t;
    } else {
      if (as) return as.decode(e);
      var n = Mk(e),
        i = n.s,
        t = n.r;
      return t.length && Hr(8), i;
    }
  }
  var Bk = function (e, r) {
      return r + 30 + wt(e, r + 26) + wt(e, r + 28);
    },
    Uk = function (e, r, t) {
      var a = wt(e, r + 28),
        n = wt(e, r + 30),
        i = Si(e.subarray(r + 46, r + 46 + a), !(wt(e, r + 8) & 2048)),
        s = r + 46 + a,
        f = Wk(e, s, n, t, rt(e, r + 20), rt(e, r + 24), rt(e, r + 42)),
        c = f[0],
        o = f[1],
        l = f[2];
      return [wt(e, r + 10), c, o, i, s + n + wt(e, r + 32), l];
    },
    Wk = function (e, r, t, a, n, i, s) {
      var f = n == 4294967295,
        c = i == 4294967295,
        o = s == 4294967295,
        l = r + t,
        u = f + c + o;
      if (a && u) {
        for (; r + 4 < l; r += 4 + wt(e, r + 2))
          if (wt(e, r) == 1)
            return [f ? rs(e, r + 4 + 8 * c) : n, c ? rs(e, r + 4) : i, o ? rs(e, r + 4 + 8 * (c + f)) : s, 1];
        a < 2 && Hr(13);
      }
      return [n, i, s, 0];
    };
  function tl(e, r) {
    for (var t = {}, a = e.length - 22; rt(e, a) != 101010256; --a) (!a || e.length - a > 65558) && Hr(13);
    var n = wt(e, a + 8);
    if (!n) return {};
    var i = rt(e, a + 16),
      s = rt(e, a - 20) == 117853008;
    if (s) {
      var f = rt(e, a - 12);
      (s = rt(e, f) == 101075792), s && ((n = rt(e, f + 32)), (i = rt(e, f + 48)));
    }
    for (var c = r && r.filter, o = 0; o < n; ++o) {
      var l = Uk(e, i, s),
        u = l[0],
        x = l[1],
        d = l[2],
        p = l[3],
        h = l[4],
        m = l[5],
        _ = Bk(e, m);
      (i = h),
        (!c || c({ name: p, size: x, originalSize: d, compression: u })) &&
          (u
            ? u == 8
              ? (t[p] = Pk(e.subarray(_, _ + x), { out: new zr(d) }))
              : Hr(14, "unknown compression type " + u)
            : (t[p] = ns(e, _, _ + x)));
    }
    return t;
  }
  var sl,
    al = (sl = void 0) != null ? sl : Dt,
    nl = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" },
    Hk = (e) => e.slice(e.lastIndexOf(".") + 1).toLowerCase();
  async function il(e) {
    let r = "";
    for (let a = 0; a < e.length; a += 32768) r += String.fromCharCode(...e.subarray(a, a + 32768));
    return btoa(r);
  }
  function zk(e) {
    let r = al.read(e, { type: "array" });
    return r.SheetNames.map(
      (t) => `# Blatt: ${t}
${al.utils.sheet_to_csv(r.Sheets[t])}`,
    )
      .join(
        `

`,
      )
      .trim();
  }
  function Vk(e) {
    let t = tl(e)["word/document.xml"];
    return t
      ? Si(t)
          .replace(
            /<\/w:p>/g,
            `
`,
          )
          .replace(/<w:tab\b[^>]*\/?>/g, "	")
          .replace(/<[^>]+>/g, "")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, '"')
          .replace(/&#39;|&apos;/g, "'")
          .replace(
            /\n{3,}/g,
            `

`,
          )
          .trim()
      : "";
  }
  async function fl(e) {
    let r = Hk(e.name),
      t = e.size,
      a = { name: e.name, bytes: t },
      n = new Uint8Array(await e.arrayBuffer());
    if (r === "pdf") return { ...a, kind: "pdf", media_type: "application/pdf", data: await il(n) };
    if (nl[r]) return { ...a, kind: "image", media_type: nl[r], data: await il(n) };
    if (r === "xlsx" || r === "xls") return { ...a, kind: "text", text: zk(n) };
    if (r === "docx") return { ...a, kind: "text", text: Vk(n) };
    if (r === "csv" || r === "tsv" || r === "txt" || r === "md") return { ...a, kind: "text", text: Si(n) };
    throw r === "doc"
      ? new Error(".doc (altes Word-Format) wird nicht unterst\xFCtzt \u2014 bitte als .docx oder PDF speichern.")
      : new Error(`Dateityp .${r} wird nicht unterst\xFCtzt.`);
  }
  var Ot = [],
    Sr = null,
    Ci = [],
    Va = [],
    ka = [],
    $a = [],
    fs = "",
    Ea = null,
    Mn = [],
    Nt = "",
    _a = null,
    Bn = null,
    cs = !1,
    Xa = (e) => document.getElementById(e),
    us = () => Xa("app"),
    $k = () => Xa("filterbar"),
    ot = () => Xa("f-akq"),
    qt = () => Xa("f-erg"),
    ct = (e) => (e * 100).toFixed(1).replace(".", ",") + "\u2009%",
    Rt = (e, r = 1) => e.toFixed(r).replace(".", ",");
  var Pe = (e) => e.replace(/[&<>"]/g, (r) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[r]),
    tt = (e) => (e ? e.toLocaleDateString("de-DE") : "\u2014"),
    Fi = (e, r, t, a, n) =>
      `<div class="card tile ${e}"><div class="lab">${r}</div><div class="num">${t}</div><div class="sub">${a}</div>${n}</div>`,
    Ai = (e, r) => `<span class="pill ${e}">${Pe(r)}</span>`,
    za = (e, r, t, a = !1, n = 150, i = !1) =>
      `<div class="srow${a ? " best" : ""}${i ? " won" : ""}" style="grid-template-columns:${n}px 1fr 84px"><span class="sname">${Pe(e)}</span><span class="strack"><span class="sfill" style="--w:${Math.max(r, 1).toFixed(0)}%"></span></span><span class="sval">${t}</span></div>`;
  function Yt(e, r, t = "") {
    return `<div class="sec-head"><div><div class="eyebrow">${e}</div><h2>${r}</h2></div>${t ? `<div class="m">${t}</div>` : ""}</div>`;
  }

  // ---- Aircall: echte Wählversuche aus der Telefonanlage ----------------------
  // Zuordnung Anruf → Firma über die Telefonnummer im Export; der Aircall-Schlüssel
  // bleibt serverseitig (Supabase-Funktion pulse-aircall).
  var pulseDe = (n) => n.toLocaleString("de-DE"),
    PULSE_GESPRAECH_MIN_SEK = 60,
    pulseAircallEndpoint =
      globalThis.__PULSE_AIRCALL_ENDPOINT__ ||
      ((globalThis.__PULSE_KI_ENDPOINT__ || "").includes("pulse-analyze")
        ? globalThis.__PULSE_KI_ENDPOINT__.replace("pulse-analyze", "pulse-aircall")
        : ""),
    pulseAircall = { state: "off", calls: [], unmatched: 0, msg: "", index: null },
    pulseAircallSeq = 0;
  function pulseFmtDur(sec) {
    if (sec == null) return "—";
    let s = Math.round(sec);
    return s >= 3600
      ? `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`
      : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
  }
  function pulseNormPhone(raw) {
    let s = String(raw || "").replace(/\(0\)/g, "").trim(),
      d = s.replace(/\D/g, "");
    if (!d) return "";
    if (s.startsWith("+")) return d;
    if (d.startsWith("00")) return d.slice(2);
    if (d.startsWith("0")) return "49" + d.slice(1);
    return d;
  }
  function pulsePhoneKeys(raw) {
    let exact = pulseNormPhone(raw),
      m = String(raw || "").match(/^(.*\d)[\s\-/]+\d{1,4}\s*$/),
      base = m ? pulseNormPhone(m[1]) : "";
    return { exact, prefix: base.length >= 9 && base !== exact ? base : null };
  }
  function pulseBuildPhoneIndex(acts) {
    let firmaByKey = new Map(),
      exact = new Set(),
      prefix = new Set();
    for (let a of acts) {
      if (!a.telefon) continue;
      for (let part of a.telefon.split(/[;,]| \/ /)) {
        let k = pulsePhoneKeys(part);
        k.exact.length >= 6 && (exact.add(k.exact), firmaByKey.has(k.exact) || firmaByKey.set(k.exact, a.firma));
        k.prefix && (prefix.add(k.prefix), firmaByKey.has("p:" + k.prefix) || firmaByKey.set("p:" + k.prefix, a.firma));
      }
    }
    return { exact: [...exact], prefix: [...prefix], firmaByKey };
  }
  function pulseComputeAircall(acts, calls, firmaByKey) {
    let firmen = new Set(acts.map((a) => a.firma)),
      terminTag = new Map();
    for (let a of acts) {
      if (!a.flags.includes("termin")) continue;
      let t = a.datum ? new Date(a.datum.getFullYear(), a.datum.getMonth(), a.datum.getDate() + 1).getTime() / 1e3 : Infinity;
      terminTag.set(a.firma, Math.min(terminTag.has(a.firma) ? terminTag.get(a.firma) : Infinity, t));
    }
    let perFirma = new Map(),
      perUser = new Map(),
      hours = new Map(),
      tage = new Set(),
      n = 0, answered = 0, gespraeche = 0, talkSec = 0, gespraechSec = 0;
    for (let c of calls) {
      let firma = firmaByKey.get(c.k);
      if (!firma || !firmen.has(firma)) continue;
      n++;
      let isAns = c.a != null,
        talk = isAns ? Math.max(0, c.e - c.a) : 0,
        isGespr = isAns && talk >= PULSE_GESPRAECH_MIN_SEK;
      isAns && (answered++, (talkSec += talk));
      isGespr && (gespraeche++, (gespraechSec += talk));
      let f = perFirma.get(firma) || { calls: 0, answered: 0, bisTermin: 0 };
      f.calls++, isAns && f.answered++;
      c.s < (terminTag.has(firma) ? terminTag.get(firma) : -Infinity) && f.bisTermin++;
      perFirma.set(firma, f);
      let name = c.u || "—",
        u = perUser.get(name) || { calls: 0, answered: 0, gespraeche: 0, talkSec: 0 };
      u.calls++, isAns && (u.answered++, (u.talkSec += talk)), isGespr && u.gespraeche++;
      perUser.set(name, u);
      let d = new Date(c.s * 1e3);
      tage.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
      let hb = hours.get(d.getHours()) || { calls: 0, answered: 0 };
      hb.calls++, isAns && hb.answered++, hours.set(d.getHours(), hb);
    }
    let won = [...terminTag.keys()],
      wonMit = won.filter((w) => (perFirma.get(w) ? perFirma.get(w).bisTermin : 0) > 0);
    return {
      calls: n,
      aktiveTage: tage.size,
      answered,
      gespraeche,
      reachRate: n ? answered / n : 0,
      talkSec,
      avgTalkSec: gespraeche ? gespraechSec / gespraeche : null,
      crmActivities: acts.length,
      firmen: firmen.size,
      firmenAngewaehlt: perFirma.size,
      callsPerTermin: won.length && n ? n / won.length : null,
      avgCallsToTermin: wonMit.length ? wonMit.reduce((s, w) => s + perFirma.get(w).bisTermin, 0) / wonMit.length : null,
      byUser: [...perUser.entries()].map(([name, v]) => ({ name, ...v })).sort((x, y) => y.calls - x.calls),
      byHour: [...hours.entries()].map(([hour, v]) => ({ hour, ...v })).sort((x, y) => x.hour - y.hour),
      topFirmen: [...perFirma.entries()]
        .map(([name, v]) => ({ name, calls: v.calls, answered: v.answered, won: terminTag.has(name) }))
        .sort((x, y) => y.calls - x.calls)
        .slice(0, 8),
    };
  }
  async function pulsePostAircall(body) {
    let res = await fetch(pulseAircallEndpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
      data = await res.json().catch(() => ({ error: `Server-Fehler ${res.status}` }));
    if (!res.ok || data.error) {
      let err = new Error(data.error || `Server-Fehler ${res.status}`);
      throw ((err.code = data.code), err);
    }
    return data;
  }
  async function pulseLoadAircall() {
    let seq = ++pulseAircallSeq;
    Object.assign(pulseAircall, { state: "off", calls: [], unmatched: 0, msg: "", index: null });
    if (!pulseAircallEndpoint || !Ea) return;
    let idx = pulseBuildPhoneIndex(Ot);
    pulseAircall.index = idx;
    if (!idx.exact.length && !idx.prefix.length) {
      pulseAircall.state = "nophones";
      Ta();
      return;
    }
    let from = Ea.dateRange.from,
      to = Ea.dateRange.to;
    if (!from || !to) {
      pulseAircall.state = "error";
      pulseAircall.msg = "Im Export fehlt ein Datum — ohne Zeitraum kann ich Aircall nicht abfragen.";
      Ta();
      return;
    }
    pulseAircall.state = "loading";
    Ta();
    let DAY = 86400,
      start = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime() / 1e3,
      end = Math.min(Date.now() / 1e3, new Date(to.getFullYear(), to.getMonth(), to.getDate() + 1).getTime() / 1e3),
      queue = [];
    for (let w = start; w < end; w += 7 * DAY) queue.push([w, Math.min(w + 7 * DAY, end)]);
    let total = queue.length,
      done = 0,
      stalls = 0;
    try {
      for (; queue.length; ) {
        let [wf, wt] = queue.shift(),
          page = 1;
        for (; page; ) {
          let r = await pulsePostAircall({ from: Math.floor(wf), to: Math.ceil(wt), page, exact: idx.exact, prefix: idx.prefix });
          if (seq !== pulseAircallSeq) return;
          if (r.split && wt - wf > 3600) {
            let mid = Math.floor((wf + wt) / 2);
            queue.unshift([wf, mid], [mid, wt]);
            break;
          }
          pulseAircall.calls.push(...(r.calls || []));
          pulseAircall.unmatched += r.unmatched || 0;
          let next = r.nextPage == null ? null : r.nextPage;
          if (next != null && next === page && !(r.calls || []).length) {
            if (++stalls > 8) throw new Error("Aircall drosselt gerade die Abfragen — bitte in ein paar Minuten erneut laden.");
            await new Promise((res) => setTimeout(res, 15e3));
          }
          page = next;
          let prog = document.getElementById("ac-progress");
          prog && (prog.textContent = `${pulseDe(pulseAircall.calls.length)} Anrufe gefunden · Woche ${Math.min(done + 1, total)} von ${total}`);
        }
        done++;
      }
      pulseAircall.state = "ready";
    } catch (err) {
      if (seq !== pulseAircallSeq) return;
      pulseAircall.state = err.code === "not_configured" ? "not_configured" : "error";
      pulseAircall.msg = err.message;
    }
    seq === pulseAircallSeq && Ta();
  }
  function pulseCurrentAircall() {
    return pulseAircall.state !== "ready" || !pulseAircall.index
      ? null
      : pulseComputeAircall(Ci, pulseAircall.calls, pulseAircall.index.firmaByKey);
  }
  function pulseAircallSection() {
    let st = pulseAircall.state;
    if (st === "off") return "";
    let head = (meta) => Yt("Telefonie", "Was zeigt Aircall wirklich?", meta),
      box = (html) => `<div class="card panel acbox"><p class="cap">${html}</p></div>`;
    if (st === "loading") return head("wird geladen …") + box('<span class="acspin"></span>Lade die echten Anrufe aus Aircall … <span id="ac-progress"></span>');
    if (st === "nophones") return head("nicht möglich") + box("Im Export fehlt die Spalte „Telefon“ — ohne Nummer kann ich die Aircall‑Anrufe keiner Firma zuordnen.");
    if (st === "not_configured")
      return head("noch nicht verbunden") + box('Aircall ist noch nicht verbunden. API‑ID und Token als <b>AIRCALL_API_ID</b> und <b>AIRCALL_API_TOKEN</b> in Supabase (Edge Functions → Secrets) hinterlegen. <a href="#" id="ac-retry">Erneut prüfen</a>');
    if (st === "error") return head("Fehler") + box(`⚠️ ${Pe(pulseAircall.msg)} <a href="#" id="ac-retry">Erneut laden</a>`);
    let a = pulseCurrentAircall();
    if (!a) return "";
    if (!a.calls)
      return head("keine Treffer") + box(`Im Zeitraum gab es in Aircall keine ausgehenden Anrufe auf die Nummern dieses Reports${pulseAircall.unmatched ? ` (${pulseDe(pulseAircall.unmatched)} Anrufe gingen an andere Nummern)` : ""}. Stimmen die Telefonnummern im Export? <a href="#" id="ac-retry">Erneut laden</a>`);
    let diff = a.calls - a.crmActivities,
      tiles = `<div class="kpis">
      ${Fi("", "Nicht im CRM erfasst", pulseDe(Math.max(0, diff)), `${pulseDe(a.calls)} Wählversuche · ${pulseDe(a.crmActivities)} CRM‑Zeilen`, diff > 0 ? Ai("warn", `${ct(diff / a.calls)} der Anrufe`) : Ai("good", "alles erfasst"))}
      ${Fi("", "Angenommen", ct(a.reachRate), `${pulseDe(a.answered)} von ${pulseDe(a.calls)} · ${pulseDe(a.gespraeche)} Gespräche ≥ 1 Min`, Ai("flat", "inkl. Mailbox/Zentrale"))}
      ${Fi("", "Gesprächszeit", pulseFmtDur(a.talkSec), `Ø ${pulseFmtDur(a.avgTalkSec)} je Gespräch`, Ai("flat", "ab Annahme"))}
      ${Fi("", "Wählversuche je Termin", a.callsPerTermin != null ? Rt(a.callsPerTermin) : "—", a.avgCallsToTermin != null ? `Ø ${Rt(a.avgCallsToTermin)} Versuche bis zum Termin` : "noch kein Termin", Ai("key", "echter Aufwand"))}
    </div>`,
      uMax = Math.max(1, ...a.byUser.map((u) => u.calls)),
      userRows = a.byUser.map((u) => za(u.name, (u.calls / uMax) * 100, `${pulseDe(u.calls)} <small>${ct(u.answered / Math.max(1, u.calls))}</small>`, !1, 120)).join(""),
      userBest = a.byUser.length > 1 ? [...a.byUser].filter((u) => u.calls >= 10).sort((x, y) => y.gespraeche / y.calls - x.gespraeche / x.calls)[0] : void 0,
      userInsight = userBest
        ? `<p class="insight"><b>${Pe(userBest.name)}</b> führt die meisten echten Gespräche: ${ct(userBest.gespraeche / userBest.calls)} der Anrufe dauern ≥ 1 Min · Gesprächszeit ${pulseFmtDur(userBest.talkSec)}.</p>`
        : "",
      hrs = a.byHour.filter((h) => h.calls > 0),
      rate = (h) => h.answered / Math.max(1, h.calls),
      rMax = Math.max(0.001, ...hrs.map(rate)),
      minCalls = Math.max(5, Math.round(a.calls * 0.03)),
      bestHour = hrs.filter((h) => h.calls >= minCalls).sort((x, y) => rate(y) - rate(x))[0],
      hourRows = hrs.map((h) => za(`${h.hour}–${h.hour + 1} Uhr`, (rate(h) / rMax) * 100, `${ct(rate(h))} <small>${h.calls}</small>`, h === bestHour, 90)).join(""),
      hourInsight = bestHour ? `<p class="insight">Am besten erreichbar: <b>${bestHour.hour}–${bestHour.hour + 1} Uhr</b> — ${ct(rate(bestHour))} angenommen bei ${bestHour.calls} Anrufen.</p>` : "",
      firmRows = a.topFirmen.map((f) => `<div class="crow"><span class="cn">${Pe(f.name)}</span><span class="cst">${f.answered}× angenommen${f.won ? " · Termin" : ""}</span><span class="cx">${f.calls}×</span></div>`).join(""),
      ohne = a.firmen - a.firmenAngewaehlt,
      notes = [
        ohne > 0 ? `${pulseDe(ohne)} von ${pulseDe(a.firmen)} Firmen wurden laut Aircall nie angewählt (Nummer im CRM fehlt oder weicht ab, oder anderer Anschluss).` : "",
        !wl() && pulseAircall.unmatched ? `${pulseDe(pulseAircall.unmatched)} weitere ausgehende Anrufe im Zeitraum gingen an Nummern außerhalb dieses Reports (andere Projekte).` : "",
        `„Angenommen“ heißt: jemand oder die Mailbox hat abgehoben. Als Gespräch zählen Anrufe ab ${PULSE_GESPRAECH_MIN_SEK} Sekunden.`,
      ]
        .filter(Boolean)
        .map((t) => `<p class="cap" style="margin-top:6px">${t}</p>`)
        .join("");
    return `
    ${head(`${pulseDe(a.firmenAngewaehlt)} Firmen angewählt · Zuordnung über die Telefonnummer`)}
    ${tiles}
    <div class="cols even" style="margin-top:14px">
      <div class="card panel"><h3>Wählversuche je Akquisiteur</h3><p class="cap">Laut Aircall. Rechts: Anteil angenommen.</p><div class="seg">${userRows}</div>${userInsight}</div>
      <div class="card panel"><h3>Erreichbarkeit nach Uhrzeit</h3><p class="cap">Anteil angenommener Anrufe. Rechts: Anzahl Anrufe.</p><div class="seg">${hourRows}</div>${hourInsight}</div>
    </div>
    <div class="card panel" style="margin-top:14px"><h3>Am häufigsten angewählt</h3><p class="cap">Echte Wählversuche je Firma.</p><div class="clist">${firmRows}</div>${notes}</div>
`;
  }
  function pulseCallsTile(e, r) {
    let a = pulseCurrentAircall();
    if (a && a.calls)
      return Fi("", "Anrufe im Zeitraum", pulseDe(a.calls), `Ø ${Rt(a.calls / Math.max(1, a.aktiveTage))} pro Telefontag · ${a.aktiveTage} Tage`, Ai("key", "laut Aircall"));
    let n = e.effort ? e.effort.calls : r,
      tage = Math.max(1, e.timeline.length);
    return Fi("", "Anrufe im Zeitraum", pulseDe(n), `Ø ${Rt(n / tage)} pro Tag · ${e.timeline.length} aktive Tage`, Ai("flat", pulseAircall.state === "loading" ? "Aircall lädt …" : "laut CRM"));
  }
  function pulseAircallReport() {
    let a = pulseCurrentAircall();
    if (!a || !a.calls) return;
    return {
      hinweis: "Echte Telefoniedaten aus Aircall — für Anrufzahlen verlässlicher als die CRM-Zeilen.",
      waehlversuche: a.calls,
      telefontage: a.aktiveTage,
      crmAktivitaeten: a.crmActivities,
      angenommen: a.answered,
      angenommenProzent: +(a.reachRate * 100).toFixed(1),
      gespraecheAb60Sek: a.gespraeche,
      gespraechszeitMinuten: Math.round(a.talkSec / 60),
      avgGespraechSekunden: a.avgTalkSec != null ? Math.round(a.avgTalkSec) : null,
      waehlversucheJeTermin: a.callsPerTermin != null ? +a.callsPerTermin.toFixed(1) : null,
      avgVersucheBisTermin: a.avgCallsToTermin != null ? +a.avgCallsToTermin.toFixed(1) : null,
      firmenNieAngewaehlt: a.firmen - a.firmenAngewaehlt,
      nachAkquisiteur: a.byUser.map((u) => ({ name: u.name, anrufe: u.calls, angenommen: u.answered, gespraeche: u.gespraeche, minuten: Math.round(u.talkSec / 60) })),
      nachUhrzeit: a.byHour.map((h) => ({ stunde: h.hour, anrufe: h.calls, angenommen: h.answered })),
    };
  }

  // ---- Trichter: vom Adressbestand zum Termin ---------------------------------
  // Adressbestand und angegangene Adressen: Stand aus Zoho (PULSE_ZOHO_STAND), sonst leer.
  // Calls: Aircall, sonst CRM-Zeilen.
  // Stand aus Zoho CRM (Deals je Projekt). Adressbestand = Deals im Projekt,
  // angegangen = Firmen mit mindestens einem Kontakt-Ereignis (Akquise_Ereignisse).
  // Wird von Hand aus Zoho nachgezogen; die Seite selbst hat keinen Zoho-Zugriff.
  const PULSE_ZOHO_STAND = [
    { match: /viergrad|4grad|vier grad/, bestand: 263, angegangen: 167, stand: "11.12.2026" },
    { match: /entegra/, bestand: 854, angegangen: 552, stand: "11.12.2026" },
    { match: /your ?insider/, bestand: 192, angegangen: 104, stand: "11.12.2026" },
    { match: /^intro( akquise| bc)?$/, bestand: 410, angegangen: 278, stand: "11.12.2026" },
  ];
  function pulseZohoStand(campaign) {
    let c = String(campaign || "").toLowerCase();
    return PULSE_ZOHO_STAND.find((z) => z.match.test(c)) || null;
  }
  function pulseTrichterData(e) {
    let z = pulseZohoStand(e.campaign),
      a = pulseCurrentAircall(),
      calls = a && a.calls ? a.calls : e.effort ? e.effort.calls : e.totalActivities,
      dm = e.effort ? e.effort.dmCalls : null;
    return [
      { key: "bestand", label: "Adressbestand", value: z ? z.bestand : null, sub: z ? `laut Zoho, Stand ${z.stand}` : "noch nicht aus Zoho übernommen" },
      { key: "angegangen", label: "Angegangene Adressen", value: z ? z.angegangen : null, sub: z ? `mind. ein Kontaktversuch · Zoho, Stand ${z.stand}` : "noch nicht aus Zoho übernommen" },
      { key: "calls", label: "Calls", value: calls, sub: a && a.calls ? "laut Aircall" : "laut CRM" },
      { key: "dm", label: "Entscheidergespräche", value: dm, sub: "Entscheidergespräch: Ja" },
      { key: "termine", label: "Termine", value: e.wonCompanies, sub: "Ersttermine" },
    ];
  }
  function pulseTrichterSection(e) {
    let st = pulseTrichterData(e),
      widths = [100, 88, 76, 64, 52],
      rows = "";
    st.forEach((x, i) => {
      if (i > 0) {
        let prev = st[i - 1],
          conv = prev.value && x.value != null ? x.value / prev.value : null,
          per = prev.key === "calls" ? "Call" : prev.key === "dm" ? "Entscheidergespräch" : "";
        if (x.key === "calls" && prev.key === "angegangen") {
          // Bestand/angegangen gelten für die ganze Kampagne, Calls nur für den Zeitraum der Datei
          rows += '<div class="tr-conv">↓ ab hier: Zeitraum der geladenen Datei</div>';
        } else if (x.key === "angegangen" && conv != null) {
          rows += `<div class="tr-conv">↓ ${ct(conv)} des Bestands angegangen · ${pulseDe(prev.value - x.value)} noch offen</div>`;
        } else {
          rows +=
            conv != null
              ? `<div class="tr-conv">↓ ${ct(conv)}${conv > 0 && conv < 1 && per ? ` · jede${x.key === "termine" ? "s" : "r"} ${Math.round(1 / conv)}. ${per}` : ""}</div>`
              : '<div class="tr-conv">↓</div>';
        }
      }
      let empty = x.value == null;
      rows += `<div class="tr-step${empty ? " tr-empty" : ""}${x.key === "termine" ? " won" : ""}" style="--w:${widths[i]}%"><span class="tr-l">${x.label}<small>${x.sub}</small></span><span class="tr-v">${empty ? "—" : pulseDe(x.value)}</span></div>`;
    });
    let c = st[2].value,
      t = st[4].value,
      gesamt = c && t ? `<p class="insight">Von ${pulseDe(c)} Calls bis zum Termin: <b>${ct(t / c)}</b> — rund <b>${Rt(c / t)}</b> Calls pro Termin.</p>` : "";
    return `${Yt("Trichter", "Vom Adressbestand zum Termin", "jede Stufe filtert weiter")}
    <div class="card panel"><div class="trichter">${rows}</div>${gesamt}</div>`;
  }
  function Xk(e, r) {
    var P;
    Xa("meta").textContent =
      `${e.campaign || "Kampagne"} \xB7 ${tt(e.dateRange.from)}\u2013${tt(e.dateRange.to)} \xB7 ${e.totalCompanies} Firmen \xB7 ${r} Aktivit\xE4ten${e.kundenInputCompanies ? ` \xB7 ${e.kundenInputCompanies} Firmen warten auf Kunden-Input (nicht gewertet)` : ""}${pulseFileCount > 1 ? ` \xB7 ${pulseFileCount} Dateien zusammengef\xFChrt${pulseDupes ? `, ${pulseDupes} doppelte Zeilen entfernt` : ""}` : ""}`;
    let t = Math.max(1, ...e.funnel.map((A) => A.companies)),
      a = e.funnel
        .filter((A) => A.rank > 0)
        .map((A) => za(A.stage, (A.companies / t) * 100, `${A.companies} <small>Firmen</small>`, !1, 150, A.rank === 4))
        .join(""),
      n = e.byEinwand.filter((A) => A.label !== "Termin vereinbart"),
      i = Math.max(1, ...n.map((A) => A.companies)),
      s = n.map((A) => za(A.label, (A.companies / i) * 100, `${A.companies}`, !1, 210)).join(""),
      f = (A, I = !1) =>
        `<div class="crow${I && !A.reachedDM ? " flag" : ""}"><span class="cn">${Pe(A.name)}</span><span class="cst">${I ? `${A.attempts}\xD7 \xB7 ${A.reachedDM ? "Entscheider erreicht" : "nie beim Entscheider"}` : Pe(A.stage)}</span><span class="cx">${A.attempts}\xD7</span></div>`,
      c = e.byAkquisiteur.filter((A) => A.name && A.name !== "\u2014"),
      o = (A) => A.activities / Math.max(1, A.companies),
      l = "";
    if (c.length > 1) {
      let A = c.reduce((M, te) => (te.terminQuote > M.terminQuote ? te : M), c[0]),
        I = c.reduce((M, te) => (te.terminQuote < M.terminQuote ? te : M), c[0]),
        T = c.reduce((M, te) => (te.entscheiderQuote > M.entscheiderQuote ? te : M), c[0]),
        L = Math.max(0.001, ...c.map((M) => M.terminQuote)),
        N = Math.max(0.001, ...c.map((M) => M.entscheiderQuote)),
        W = c
          .map((M) =>
            za(
              M.name,
              (M.terminQuote / L) * 100,
              `${ct(M.terminQuote)} <small>${M.won}/${M.companies}</small>`,
              M === A && M.won > 0,
              120,
            ),
          )
          .join(""),
        B = c
          .map((M) =>
            za(
              M.name,
              (M.entscheiderQuote / N) * 100,
              `${ct(M.entscheiderQuote)} <small>${Rt(o(M))}\xD7</small>`,
              M === T && M.reachedDM > 0,
              120,
            ),
          )
          .join(""),
        D =
          A.won > 0 && A !== I
            ? `<b>${Pe(A.name)}</b> f\xFChrt mit ${ct(A.terminQuote)} (${A.won} von ${A.companies} Firmen), ${Pe(I.name)} liegt bei ${ct(I.terminQuote)} \u2014 bei \xD8 ${Rt(o(A))} statt ${Rt(o(I))} Versuchen je Firma.`
            : A.won > 0
              ? `Alle liegen bei ${ct(A.terminQuote)} Termin-Quote.`
              : "Noch kein Termin im Team \u2014 die Entscheider-Quote zeigt, wer am weitesten kommt.";
      l = `
    ${Yt("Team", "Wer holt wie viele Termine?", `${c.length} Akquisiteure \xB7 Filter oben grenzt auf eine Person ein`)}
    <div class="cols even">
      <div class="card panel"><h3>Termin\u2011Quote je Akquisiteur</h3><p class="cap">Firmen mit Termin, geteilt durch bearbeitete Firmen.</p><div class="seg">${W}</div><p class="insight">${D}</p></div>
      <div class="card panel"><h3>Entscheider\u2011Quote</h3><p class="cap">Wie oft kommt jemand bis zum Entscheider?${e.entscheiderBasis.seit ? ` Firmen seit ${tt(e.entscheiderBasis.seit)}.` : ""} Rechts: \xD8 Versuche je Firma.</p><div class="seg">${B}</div></div>
    </div>
`;
    }
    let u = e.byAbteilung,
      x = u.filter((A) => A.label !== "ohne Angabe"),
      d = x.filter((A) => A.termine > 0),
      p = new Map(u.map((A, I) => [A.label, I])),
      h = Ci.filter((A) => A.flags.includes("termin"))
        .map((A) => ({
          firma: A.firma,
          person: A.kontakt || "\u2014",
          funktion: A.contactFunktion || "",
          abteilung: Ti(A.contactFunktion),
        }))
        .sort((A, I) => {
          var T, L;
          return (
            ((T = p.get(A.abteilung)) != null ? T : 99) - ((L = p.get(I.abteilung)) != null ? L : 99) ||
            A.firma.localeCompare(I.firma, "de")
          );
        }),
      m = h.filter((A) => !A.funktion).length,
      _ = "";
    if (u.length) {
      let A = Math.max(1, ...x.map((M) => M.termine)),
        I = Math.max(1, ...u.map((M) => M.gespraeche)),
        T = d
          .map((M, te) =>
            za(M.label, (M.termine / A) * 100, `${M.termine} <small>${ct(M.quote)}</small>`, te === 0, 165),
          )
          .join(""),
        L = [...u]
          .sort((M, te) => te.gespraeche - M.gespraeche)
          .slice(0, 8)
          .map((M) =>
            za(
              M.label,
              (M.gespraeche / I) * 100,
              `${M.gespraeche} <small>${M.termine ? `${M.termine} Term.` : "\u2014"}</small>`,
              !1,
              165,
            ),
          )
          .join(""),
        N = h
          .slice(0, 12)
          .map(
            (M) =>
              `<div class="trow"><span class="tn">${Pe(M.firma)}</span><span class="tp">${Pe(M.person)}${M.funktion ? ` \xB7 ${Pe(M.funktion)}` : " \xB7 Position nicht hinterlegt"}</span><span class="ta${M.funktion ? "" : " none"}">${Pe(M.abteilung === "ohne Angabe" ? "\u2014" : M.abteilung)}</span></div>`,
          )
          .join(""),
        W =
          h.length > 12 ? `<p class="cap" style="margin-top:8px">\u2026 und ${h.length - 12} weitere Termine.</p>` : "",
        B = m
          ? `<p class="cap" style="margin-top:10px">Bei ${m} von ${h.length} Terminen ist keine Position hinterlegt \u2014 im Export fehlt dort die Spalte \u201EContact Funktion".</p>`
          : "",
        D = d.length
          ? `<div class="seg">${T}</div><p class="insight">${
              `<b>${Pe(d[0].label)}</b> bringt die meisten Termine: ${d[0].termine} aus ${d[0].gespraeche} Gespr\xE4chen (${ct(d[0].quote)}).` +
              (() => {
                let M = x.filter((te) => te.termine === 0).sort((te, Z) => Z.gespraeche - te.gespraeche)[0];
                return M && M.gespraeche > 1
                  ? ` Mit <b>${Pe(M.label)}</b> gab es ${M.gespraeche} Gespr\xE4che \u2014 aber keinen Termin.`
                  : "";
              })()
            }</p>`
          : h.length
            ? `<p class="cap">Es gibt ${h.length} Termin(e), aber im Export ist keine Position dazu hinterlegt. F\xFClle die Spalte \u201EContact Funktion", dann siehst du hier die Abteilungen.</p>`
            : '<p class="cap">Noch keine Termine \u2014 sobald einer zustande kommt, steht hier die Abteilung des Ansprechpartners.</p>';
      _ = `
    ${Yt("Ansprechpartner", "Mit welcher Abteilung entstehen Termine?", "Position automatisch zugeordnet")}
    <div class="cols even">
      <div class="card panel"><h3>Termine nach Abteilung</h3><p class="cap">Wem der Ersttermin zugesagt wurde. Rechts: Trefferquote je Gespr\xE4ch.</p>${D}
        ${h.length ? `<h3 style="margin-top:18px">Wer hat zugesagt?</h3><p class="cap">Absteigend nach Abteilung.</p><div class="tlist">${N}</div>${W}${B}` : ""}</div>
      <div class="card panel"><h3>Gespr\xE4che nach Abteilung</h3><p class="cap">Wohin der Aufwand geht \u2014 und was dabei herauskommt.</p><div class="seg">${L}</div></div>
    </div>
`;
    }
    let k = wl()
      ? "gefiltert \xB7 Vergleich gilt f\xFCr die Gesamtkampagne"
      : Nt === "erster Stand"
        ? "Erster Stand \u2014 lade einen weiteren Report f\xFCr den Vergleich"
        : Nt === "gleicher Stand wie zuletzt"
          ? "Unver\xE4ndert zum letzten Upload"
          : Nt.startsWith("Vergleich neu gestartet")
            ? Pe(Nt)
            : `\u0394 zum Vorreport \xB7 ${Pe(Nt)}${_a ? ' \xB7 <a id="cmp-clear" class="cmp-clear">\u21BA zur\xFCck zum Auto\u2011Vergleich</a>' : ""}`;
    (us().innerHTML = `
    ${Yt("Kampagnen\u2011\xDCberblick", "Wie steht die Kampagne?", k)}
    <div class="kpis">
      ${Fi("hero", "Termin\u2011Quote", ct(e.terminQuote), `${e.wonCompanies} von ${e.totalCompanies} Firmen${is("terminQuote")}`, Ai("key", "Kern\u2011KPI"))}
      ${(() => {
        let ac = pulseCurrentAircall(),
          n = ac && ac.calls ? ac.calls : e.effort ? e.effort.calls : e.totalActivities;
        return Fi("", "Calls pro Termin", e.wonCompanies > 0 ? Rt(n / e.wonCompanies) : "\u2014", `${pulseDe(n)} Calls gesamt \xB7 ${e.wonCompanies} ${e.wonCompanies === 1 ? "Termin" : "Termine"}`, ac && ac.calls ? Ai("key", "laut Aircall") : Ai("flat", `\xD8 ${Rt(e.totalCompanies ? n / e.totalCompanies : 0)} Calls/Firma`));
      })()}
      ${Fi("", "Entscheider\u2011Quote", ct(e.entscheiderQuote), `${e.reachedDMCompanies} von ${e.entscheiderBasis.firmen} erreicht${is("entscheiderQuote")}`, e.entscheiderBasis.seit ? Ai("flat", `erfasst seit ${tt(e.entscheiderBasis.seit)}`) : Ai("good", "stark"))}
      ${Fi("", "Fr\xFCh\u2011Abriss", ct(e.fruehAbrissRate), `${e.fruehAbrissCompanies} nie beim Entscheider${is("fruehAbrissRate")}`, e.entscheiderBasis.seit ? Ai("flat", `seit ${tt(e.entscheiderBasis.seit)}`) : Ai("warn", "beobachten"))}
      ${pulseCallsTile(e, r)}
    </div>

    ${pulseTrichterSection(e)}
    ${pulseAircallSection()}

    ${pulseEffortSection(e.effort, pulseCurrentAircall())}

    ${Yt("Verlauf", "Aktivit\xE4ten im Zeitverlauf", `Ziel ${e.goal.perMonth} Termine/Monat`)}
    <div class="card chart-wrap">
      <div class="chart"><svg id="tl" viewBox="0 0 960 160" role="img" aria-label="Aktivit\xE4ten je Tag"></svg></div>
      <div class="axis"><span>${tt(e.dateRange.from)}</span><span>${tt(e.dateRange.to)}</span></div>
      <p class="cap" style="margin-top:8px">${e.effort ? e.effort.calls : r} Calls \xFCber ${e.timeline.length} aktive Tage.</p>
    </div>

    ${Yt("Funnel", "Wo stehen die Firmen \u2014 und wo rei\xDFen Kontakte ab?")}
    <div class="cols">
      <div class="card panel"><h3>Firmen je weitester Stufe</h3><p class="cap">Jede Firma z\xE4hlt einmal auf ihrer weitesten Stufe.${e.folgeOnlyCompanies ? ` \u201ETermin vereinbart\u201C = ${e.wonCompanies} ${e.wonCompanies === 1 ? "Ersttermin" : "Ersttermine"} + ${e.folgeOnlyCompanies} mit Folgetermin/Feedback (Ersttermin lag vor dem Zeitraum).` : ""}</p><div class="seg">${a}</div></div>
      <div class="card panel"><h3>Abriss\u2011Punkte</h3><p class="cap">Wo Firmen h\xE4ngen bleiben.</p><div class="drops">
        <div class="drop a"><div class="big">${e.fruehAbrissCompanies}</div><div class="txt"><b>Nie beim Entscheider</b>${e.entscheiderBasis.seit ? ` (seit ${tt(e.entscheiderBasis.seit)})` : ""} \u2014 gezielte Ansprechpartner\u2011Recherche vor dem Anruf lohnt sich.</div></div>
        <div class="drop b"><div class="big">${e.disqualifiziertCompanies}</div><div class="txt"><b>Disqualifiziert</b> \u2014 kein Interesse / Kampagnen\u2011Stopp. Sauber aussortiert.</div></div>
      </div></div>
    </div>

    ${l}
    ${Yt("Ziel", "Werden die Zielvorgaben erreicht?")}
    <div class="card panel">
      <h3>Zielerreichung</h3>
      <p class="cap">Ziel: <input id="goal-in" class="goalin" type="number" min="1" max="999" step="1" value="${e.goal.perMonth}" aria-label="Termine pro Monat" /><span class="goalprint">${e.goal.perMonth}</span> Termine pro Monat <span class="goalhint">\u2014 je Kampagne gespeichert</span></p>
      <div style="font-size:40px;font-weight:750;letter-spacing:-.03em;color:var(--accent);line-height:1;margin-top:2px">${ct(e.goal.attainment)}</div>
      <div style="font-size:12.5px;color:var(--muted);margin-top:6px">${Rt(e.goal.wonPerMonth)} von ${e.goal.perMonth} Terminen/Monat \xB7 ${e.wonCompanies} Termine in ${Rt(e.goal.months)} Monaten</div>
      <div class="strack" style="height:16px;margin-top:14px;overflow:hidden"><span class="sfill" style="--w:${Math.min(100, e.goal.attainment * 100).toFixed(0)}%;background:var(--accent)"></span></div>
    </div>

    ${_}
    ${Yt("Einw\xE4nde", e.wonCompanies > 0 ? "Woran hakt es bei den \xFCbrigen Firmen?" : "Warum (noch) kein Termin?", "heuristisch")}
    <div class="card panel"><div class="seg">${s}</div></div>

    ${Yt("Bearbeitung", "Wer wurde wie oft angegangen?")}
    <div class="cols">
      <div class="card panel"><h3>Meist bearbeitete Firmen</h3><p class="cap">H\xF6chster Aufwand.</p><div class="clist">${e.mostContacted.map((A) => f(A)).join("")}</div></div>
      <div class="card panel"><h3>Schwer zu knacken</h3><p class="cap">Viel Aufwand, noch kein Termin.</p><div class="clist">${e.hardCases.map((A) => f(A, !0)).join("")}</div></div>
    </div>

  `),
      Gk(e.timeline),
      (P = document.getElementById("cmp-clear")) == null ||
        P.addEventListener("click", (A) => {
          A.preventDefault(), Zk();
        });
    let acr = document.getElementById("ac-retry");
    acr && acr.addEventListener("click", (A) => { A.preventDefault(), pulseLoadAircall(); });
    let g = document.getElementById("goal-in");
    g == null ||
      g.addEventListener("change", () => {
        let A = Math.round(Number(g.value));
        (wa = Number.isFinite(A) && A > 0 ? Math.min(A, 999) : bi),
          e4((Sr == null ? void 0 : Sr.campaign) || "", wa),
          Ot.length && (Ea = Nn(Ot, { goalPerMonth: wa })),
          Ta();
      });
  }
  function Gk(e) {
    let r = document.getElementById("tl");
    if (!r || e.length === 0) return;
    let t = e.map((I) => I.activities),
      a = 960,
      n = 160,
      i = 10,
      s = 16,
      f = 16,
      c = getComputedStyle(document.documentElement),
      o = (c.getPropertyValue("--bar") || "#2E4A6B").trim(),
      l = (c.getPropertyValue("--accent") || "#FF6F61").trim(),
      u = (c.getPropertyValue("--border") || "#E4E8EE").trim(),
      x = Math.max(...t),
      d = t.length,
      p = a - i * 2,
      h = n - s - f,
      m = (I) => i + (d <= 1 ? p / 2 : (I / (d - 1)) * p),
      _ = (I) => s + h - (x ? (I / x) * h : 0),
      k = "",
      g = `M${m(0)} ${n - f}`;
    t.forEach((I, T) => {
      let L = m(T),
        N = _(I);
      (k += (T ? "L" : "M") + L + " " + N + " "), (g += `L${L} ${N} `);
    }),
      (g += `L${m(d - 1)} ${n - f} Z`);
    let P = "http://www.w3.org/2000/svg",
      A = (I, T) => {
        let L = document.createElementNS(P, I);
        for (let N in T) L.setAttribute(N, String(T[N]));
        return L;
      };
    r.appendChild(A("line", { x1: i, y1: n - f, x2: a - i, y2: n - f, stroke: u, "stroke-width": 1 })),
      r.appendChild(A("path", { d: g, fill: o, "fill-opacity": 0.14 })),
      r.appendChild(
        A("path", {
          d: k,
          fill: "none",
          stroke: o,
          "stroke-width": 2,
          "stroke-linejoin": "round",
          "stroke-linecap": "round",
        }),
      ),
      t.forEach((I, T) => r.appendChild(A("circle", { cx: m(T), cy: _(I), r: 2.6, fill: o }))),
      r.appendChild(A("circle", { cx: m(d - 1), cy: _(t[d - 1]), r: 4, fill: l }));
  }
  function cl(e) {
    return [...new Set(e.filter((r) => r))].sort((r, t) => r.localeCompare(t, "de"));
  }
  function Kk() {
    (ot().innerHTML =
      '<option value="">Akquisiteur: alle</option>' +
      cl(Ot.map((e) => e.zugeordnet))
        .map((e) => `<option value="${Pe(e)}">${Pe(e)}</option>`)
        .join("")),
      (qt().innerHTML =
        '<option value="">Ergebnis: alle</option>' +
        cl(Ot.map((e) => e.ergebnis))
          .map((e) => `<option value="${Pe(e)}">${Pe(e)}</option>`)
          .join(""));
  }
  function Ta() {
    let e = Ot;
    if (
      (ot().value && (e = e.filter((r) => r.zugeordnet === ot().value)),
      qt().value && (e = e.filter((r) => r.ergebnis === qt().value)),
      e.length === 0)
    ) {
      f4(),
        (us().innerHTML =
          '<div class="empty"><div class="big">\u{1F50D}</div><h2>Keine Aktivit\xE4ten</h2><p>F\xFCr diese Filter gibt es keine Daten. Setze die Filter zur\xFCck.</p></div>');
      return;
    }
    (Ci = e), (Sr = Nn(e, { goalPerMonth: wa })), Xk(Sr, e.length), s4();
  }
  var gl = "pulse-snapshots",
    pulseOldLogic = !1;
  function jk(e) {
    return {
      terminQuote: e.terminQuote,
      wonCompanies: e.wonCompanies,
      entscheiderQuote: e.entscheiderQuote,
      fruehAbrissRate: e.fruehAbrissRate,
      avgAttemptsPerCompany: e.avgAttemptsPerCompany,
      totalCompanies: e.totalCompanies,
      goal: { attainment: e.goal.attainment },
    };
  }
  function Yk(e) {
    return [tt(e.dateRange.from), tt(e.dateRange.to), e.totalActivities, e.totalCompanies, e.wonCompanies].join("|");
  }
  function _l() {
    try {
      return JSON.parse(localStorage.getItem(gl) || "{}");
    } catch {
      return {};
    }
  }
  function qk(e, r) {
    let t = _l();
    t[e.campaign || ""] = {
      sig: r,
      rangeLabel: `${tt(e.dateRange.from)}\u2013${tt(e.dateRange.to)}`,
      savedAt: Date.now(),
      logic: 3,
      kpis: jk(e),
    };
    try {
      localStorage.setItem(gl, JSON.stringify(t));
    } catch {}
  }
  function Jk() {
    if (!Ea) {
      (Bn = null), (cs = !1);
      return;
    }
    let e = Ea,
      r = Yk(e),
      t = _l()[e.campaign || ""];
    (pulseOldLogic = !!(t && t.logic !== 3)), pulseOldLogic && (t = null);
    (Bn = t && t.sig !== r ? t : null), (cs = !!(t && t.sig === r)), qk(e, r);
  }
  function hs() {
    if (!Ea) {
      (Mn = []), (Nt = "");
      return;
    }
    let e = Ea;
    _a
      ? ((Mn = yi(e, _a.kpis)), (Nt = _a.label))
      : Bn
        ? ((Mn = yi(e, Bn.kpis)), (Nt = `letzter Upload \xB7 ${Bn.rangeLabel}`))
        : ((Mn = yi(e, null)),
          (Nt = cs
            ? "gleicher Stand wie zuletzt"
            : pulseOldLogic
              ? "Vergleich neu gestartet \u2014 der letzte gespeicherte Stand nutzte die alte Bewertung"
              : "erster Stand"));
  }
  var wl = () => !!(ot().value || qt().value);
  function is(e) {
    if (wl()) return "";
    let r = Mn.find((f) => f.key === e);
    if (!r || r.delta == null || r.delta === 0) return "";
    let t = r.improved ? "up" : "down",
      a = r.delta > 0 ? "\u25B2" : "\u25BC",
      n = r.delta > 0 ? "+" : "\u2212",
      i = Math.abs(r.delta),
      s = r.unit === "pct" ? `${Rt(i * 100)} Pp` : r.unit === "count" ? `${i}` : `${Rt(i)}`;
    return ` <span class="dlt ${t}" title="seit ${Pe(Nt)}">${a} ${n}${s}</span>`;
  }
  async function Qk(e) {
    try {
      let r = new Uint8Array(await e.arrayBuffer()),
        t = Q0(r, e.name);
      if (t.length === 0) throw new Error("Keine Aktivit\xE4ten in der Vergleichsdatei gefunden.");
      (_a = { kpis: Nn(t, { goalPerMonth: wa }), label: `Datei \u201E${e.name}"` }), hs(), Ta();
    } catch (r) {
      (Nt = `Vergleich fehlgeschlagen: ${r instanceof Error ? r.message : String(r)}`), Ta();
    }
  }
  function Zk() {
    (_a = null), hs(), Ta();
  }
  var kl = "pulse-ziele",
    bi = 3,
    wa = bi;
  function El() {
    try {
      return JSON.parse(localStorage.getItem(kl) || "{}");
    } catch {
      return {};
    }
  }
  function e4(e, r) {
    let t = El();
    r > 0 && r !== bi ? (t[e] = r) : delete t[e];
    try {
      localStorage.setItem(kl, JSON.stringify(t));
    } catch {}
  }
  var xs = "pulse-steckbriefe",
    r4 =
      '<p class="ki-hint">Klick auf \u201EAnalyse starten" \u2014 Claude bewertet Termin\u2011Quote, Funnel und Einw\xE4nde und gibt priorisierte Empfehlungen. Anschlie\xDFend kannst du unten R\xFCckfragen stellen.</p>';
  function Tl() {
    try {
      return JSON.parse(localStorage.getItem(xs) || "{}");
    } catch {
      return {};
    }
  }
  function yl(e, r) {
    let t = Tl();
    r.trim() ? (t[e] = r) : delete t[e];
    try {
      localStorage.setItem(xs, JSON.stringify(t));
    } catch {}
  }
  function t4(e) {
    (Va = []), (ka = []), ($a = []), ds(), ls();
    let r = document.getElementById("ki-out");
    r && (r.innerHTML = r4);
    let t = document.getElementById("ki-log");
    t && (t.innerHTML = "");
    let a = document.getElementById("ki-docerr");
    a && (a.textContent = "");
    let n = document.getElementById("ki-steck");
    if (!n) return;
    let i = Tl(),
      s = localStorage.getItem("ki-steck");
    if (s && !i[e]) {
      i[e] = s;
      try {
        localStorage.setItem(xs, JSON.stringify(i)), localStorage.removeItem("ki-steck");
      } catch {}
    }
    n.value = i[e] || "";
  }
  var ol = ["Firma/Account", "Ergebnis"],
    ll = (e) => e.toLowerCase().replace(/\s+/g, " ").trim();
  function a4(e, r) {
    if (!e) return [];
    try {
      let t = J0(e, r).slice(0, 12),
        a = [];
      for (let n of t) {
        let i = (n || []).map((s) => String(s != null ? s : "").trim()).filter(Boolean);
        i.length > a.length && (a = i);
      }
      return a.slice(0, 24);
    } catch {
      return [];
    }
  }
  function n4(e, r) {
    let t = new Set(r.map(ll)),
      a = ol.filter((f) => !t.has(ll(f))),
      n = (f, c = "") => `<span class="chip ${c}">${Pe(f)}</span>`,
      i = a.length
        ? `<p>Benenne im Export ${a.length > 1 ? "die Spalten" : "die Spalte"} <b>${a.map(Pe).join("</b> und <b>")}</b> entsprechend um \u2014 dann klappt der Upload.</p>`
        : "<p>Die Pflichtspalten sind vorhanden. Pr\xFCfe, ob unterhalb der Kopfzeile auch Datenzeilen mit Firmennamen stehen.</p>",
      s = r.length
        ? `<span class="lab">In deiner Datei gefunden</span><div class="chips">${r.map((f) => n(f)).join("")}</div>`
        : '<span class="lab">Hinweis</span><p>Die Datei lie\xDF sich nicht \xF6ffnen \u2014 ist es wirklich eine Excel- oder CSV-Datei?</p>';
    return (
      `<div class="imperr"><h3>\u26A0\uFE0F Diese Datei konnte ich nicht auswerten</h3><p class="why">${Pe(e)}</p>${i}<span class="lab">Diese Spalten brauche ich</span><div class="chips">${ol.map((f) => n(f, a.includes(f) ? "miss" : "ok")).join("")}</div>` +
      s +
      '<p class="fine">Unterst\xFCtzt: Excel (.xlsx/.xls) und CSV (Semikolon oder Komma). Die Kopfzeile darf irgendwo im Blatt stehen.</p></div>'
    );
  }
  function pulseRowKey(x) {
    return [x.firma, x.datum ? x.datum.getTime() : "", x.ergebnis, x.kommentar, x.zugeordnet, x.kontakt].join("\u0001");
  }
  function pulseWithoutOverlap(prev, rows) {
    let c = new Map();
    for (let x of prev) {
      let k = pulseRowKey(x);
      c.set(k, (c.get(k) || 0) + 1);
    }
    return rows.filter((x) => {
      let k = pulseRowKey(x),
        n = c.get(k) || 0;
      return n > 0 ? (c.set(k, n - 1), !1) : !0;
    });
  }
  var pulseFileCount = 1,
    pulseDupes = 0;
  async function i4(e0) {
    var t, a;
    let fl0 = Array.isArray(e0) ? e0 : [e0],
      e = fl0[0],
      r = null;
    try {
      (Ot = []), (pulseDupes = 0);
      for (let F of fl0) {
        (e = F), (r = new Uint8Array(await F.arrayBuffer()));
        let rows = Q0(r, F.name);
        if (rows.length === 0 && fl0.length > 1) throw new Error(`\u201E${F.name}": keine Aktivit\xE4ten gefunden.`);
        let fresh = pulseWithoutOverlap(Ot, rows);
        (pulseDupes += rows.length - fresh.length), Ot.push(...fresh);
      }
      if (((pulseFileCount = fl0.length), Ot.length === 0))
        throw new Error(
          'Keine Aktivit\xE4ten in der Datei gefunden. Erwartet werden Spalten wie \u201EFirma/Account", \u201EErgebnis" \u2026',
        );
      _a = null;
      let n = ((t = Ot.find((i) => i.kampagne)) == null ? void 0 : t.kampagne) || "";
      (wa = (a = El()[n]) != null ? a : bi),
        (Ea = Nn(Ot, { goalPerMonth: wa })),
        t4(Ea.campaign || ""),
        Jk(),
        hs(),
        Kk(),
        ($k().style.display = ""),
        Ta(),
        window.scrollTo({ top: 0 }),
        pulseLoadAircall();
    } catch (n) {
      let i = n instanceof Error ? n.message : String(n),
        s = n4(i, a4(r, e.name)),
        f = document.getElementById("err");
      f ? (f.innerHTML = s) : us().insertAdjacentHTML("afterbegin", s);
    }
  }
  function Sl(e) {
    let r = document.getElementById(e);
    r == null ||
      r.addEventListener("change", () => {
        r.files && r.files.length && i4([...r.files]);
      });
  }
  Sl("file");
  Sl("file2");
  var ul;
  (ul = document.getElementById("f-cmp")) == null ||
    ul.addEventListener("change", (e) => {
      let r = e.target;
      r.files && r.files[0] && Qk(r.files[0]), (r.value = "");
    });
  [ot(), qt()].forEach((e) => e.addEventListener("change", Ta));
  Xa("f-reset").addEventListener("click", (e) => {
    e.preventDefault(), (ot().value = ""), (qt().value = ""), Ta();
  });
  function s4() {
    let e = document.getElementById("kisec");
    e && (e.style.display = "");
    let r = document.getElementById("ki-model");
    r && localStorage.getItem("ki-model") && (r.value = localStorage.getItem("ki-model"));
  }
  function f4() {
    let e = document.getElementById("kisec");
    e && (e.style.display = "none");
  }
  var c4 = 12 * 1024 * 1024;
  function ds() {
    let e = document.getElementById("ki-doclist");
    e &&
      ((e.innerHTML = ka
        .map(
          (r, t) =>
            `<span class="ki-doc"><span class="ki-doc-ic">${r.kind === "image" ? "\u{1F5BC}\uFE0F" : r.kind === "pdf" ? "\u{1F4C4}" : "\u{1F4CA}"}</span><span class="ki-doc-n">${Pe(r.name)}</span><button class="ki-doc-x" data-i="${t}" title="entfernen" aria-label="entfernen">\xD7</button></span>`,
        )
        .join("")),
      e.querySelectorAll(".ki-doc-x").forEach((r) =>
        r.addEventListener("click", () => {
          ka.splice(Number(r.dataset.i), 1), ds();
        }),
      ));
  }
  async function o4(e) {
    let r = document.getElementById("ki-docerr");
    r && (r.textContent = "");
    for (let t of Array.from(e)) {
      if (ka.reduce((n, i) => n + i.bytes, 0) + t.size > c4) {
        r && (r.textContent = `\u201E${t.name}" \xFCbersprungen \u2014 insgesamt max. 12 MB Anh\xE4nge.`);
        continue;
      }
      try {
        ka.push(await fl(t));
      } catch (n) {
        r && (r.textContent = n.message);
      }
    }
    ds();
  }
  function Fl() {
    let e = Sr,
      r = Ci.filter((i) => i.kommentar && i.kommentar.trim().length > 3)
        .slice(0, 60)
        .map((i) => ({
          firma: i.firma,
          ergebnis: i.ergebnis,
          kontakt: i.kontakt || void 0,
          funktion: i.contactFunktion || void 0,
          akquisiteur: i.zugeordnet || void 0,
          notiz: i.kommentar.slice(0, 280),
        })),
      t = new Map();
    for (let i of Ci) {
      let s = i.contactFunktion.trim();
      if (!s) continue;
      let f = t.get(s) || { kontakte: 0, termine: 0 };
      f.kontakte++, i.flags.includes("termin") && f.termine++, t.set(s, f);
    }
    let a = [...t.entries()]
        .sort((i, s) => s[1].kontakte - i[1].kontakte)
        .slice(0, 15)
        .map(([i, s]) => ({ funktion: i, kontakte: s.kontakte, termine: s.termine })),
      n = e.byAkquisiteur
        .filter((i) => i.name && i.name !== "\u2014")
        .map((i) => ({
          name: i.name,
          firmen: i.companies,
          termine: i.won,
          terminQuoteProzent: +(i.terminQuote * 100).toFixed(1),
          entscheiderQuoteProzent: +(i.entscheiderQuote * 100).toFixed(1),
          aktivitaeten: i.activities,
          avgVersucheJeFirma: +(i.activities / Math.max(1, i.companies)).toFixed(1),
        }));
    return {
      kampagne: e.campaign,
      zeitraum: `${tt(e.dateRange.from)}\u2013${tt(e.dateRange.to)}`,
      kennzahlen: {
        firmen: e.totalCompanies,
        aktivitaeten: e.totalActivities,
        terminQuoteProzent: +(e.terminQuote * 100).toFixed(1),
        termine: e.wonCompanies,
        entscheiderQuoteProzent: +(e.entscheiderQuote * 100).toFixed(1),
        entscheiderErfasstSeit: e.entscheiderBasis.seit ? tt(e.entscheiderBasis.seit) : "ganzer Zeitraum",
        entscheiderBasisFirmen: e.entscheiderBasis.firmen,
        fruehAbrissRateProzent: +(e.fruehAbrissRate * 100).toFixed(1),
        avgAnrufeBisTermin: e.avgCallsToTermin,
        avgVersucheJeFirma: +e.avgAttemptsPerCompany.toFixed(1),
        zielProMonat: e.goal.perMonth,
        zielerreichungProzent: +(e.goal.attainment * 100).toFixed(0),
      },
      funnel: e.funnel.filter((i) => i.rank > 0),
      einwaende: e.byEinwand,
      akquisiteure: n,
      abteilungen: e.byAbteilung,
      erreichtePositionen: a,
      meistBearbeitet: e.mostContacted,
      schwerZuKnacken: e.hardCases,
      gespraechsnotizen: r,
      trichter: pulseTrichterData(e).map((x) => ({ stufe: x.label, anzahl: x.value, quelle: x.sub })),
      aircall: pulseAircallReport(),
    };
  }
  var l4 = globalThis.__PULSE_KI_ENDPOINT__ || "/api/analyze";
  async function Al(e) {
    let r = await fetch(l4, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(e),
      }),
      t = await r.json().catch(() => ({ error: "Ung\xFCltige Antwort vom Server." }));
    if (!r.ok || t.error) throw new Error(t.error || `Server-Fehler ${r.status}`);
    return t;
  }
  function Cl(e) {
    let r = (n) => n.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"),
      t = "",
      a = !1;
    for (let n of Pe(e).split(`
`)) {
      let i = n.trim();
      /^#{1,4}\s+/.test(i)
        ? (a && ((t += "</ul>"), (a = !1)), (t += `<h4>${r(i.replace(/^#{1,4}\s+/, ""))}</h4>`))
        : /^[-*]\s+/.test(i)
          ? (a || ((t += "<ul>"), (a = !0)), (t += `<li>${r(i.replace(/^[-*]\s+/, ""))}</li>`))
          : i === ""
            ? a && ((t += "</ul>"), (a = !1))
            : (a && ((t += "</ul>"), (a = !1)), (t += `<p>${r(i)}</p>`));
    }
    return a && (t += "</ul>"), t;
  }
  var bl = "pulse-checks",
    os = (e) => e.trim().toLowerCase().slice(0, 120);
  function Dl() {
    try {
      return JSON.parse(localStorage.getItem(bl) || "{}");
    } catch {
      return {};
    }
  }
  function u4(e, r) {
    var t;
    return !!((t = Dl()[e]) != null && t[os(r)]);
  }
  function h4(e, r, t) {
    let a = Dl();
    a[e] || (a[e] = {}), t ? (a[e][os(r)] = !0) : delete a[e][os(r)], localStorage.setItem(bl, JSON.stringify(a));
  }
  function ls() {
    let e = document.getElementById("ki-checklist");
    if (!e) return;
    if (!$a.length) {
      e.innerHTML = "";
      return;
    }
    let r = { hoch: "Hoch", mittel: "Mittel", niedrig: "Niedrig" };
    (e.innerHTML =
      '<div class="ki-cl-head">\u2705 N\xE4chste Schritte<span class="ki-cl-hint">abhaken \u2014 der Stand bleibt im Browser gespeichert und kommt mit ins PDF</span></div>' +
      $a
        .map((t, a) => {
          let n = t.prio && r[t.prio] ? t.prio : "mittel",
            i = u4(fs, t.titel);
          return (
            `<label class="ki-cl-item${i ? " done" : ""}"><input type="checkbox" data-i="${a}"${i ? " checked" : ""} /><span class="ki-cl-body"><span class="ki-cl-title">${Pe(t.titel)}</span>` +
            (t.detail ? `<span class="ki-cl-detail">${Pe(t.detail)}</span>` : "") +
            `</span><span class="ki-cl-prio p-${n}">${r[n]}</span></label>`
          );
        })
        .join("")),
      e.querySelectorAll("input[type=checkbox]").forEach((t) => {
        t.addEventListener("change", () => {
          var n;
          let a = $a[Number(t.dataset.i)];
          a &&
            (h4(fs, a.titel, t.checked),
            (n = t.closest(".ki-cl-item")) == null || n.classList.toggle("done", t.checked));
        });
      });
  }
  async function x4() {
    if (!Sr) return;
    let e = document.getElementById("ki-out"),
      r = document.getElementById("ki-run"),
      t = document.getElementById("ki-model").value,
      a = document.getElementById("ki-steck").value;
    yl(Sr.campaign || "", a),
      localStorage.setItem("ki-model", t),
      (r.disabled = !0),
      (e.innerHTML = '<div class="ki-loading">Claude analysiert den Report \u2026</div>');
    try {
      let n = await Al({ mode: "analyze", model: t, steckbrief: a, report: Fl(), attachments: ka });
      (e.innerHTML = Cl(n.text)),
        ($a = Array.isArray(n.empfehlungen) ? n.empfehlungen : []),
        (fs = `${Sr.campaign || "Kampagne"}||${ot().value || "alle"}`),
        ls();
    } catch (n) {
      (e.innerHTML = `<div class="err">${Pe(n.message)}</div>`), ($a = []), ls();
    } finally {
      r.disabled = !1;
    }
  }
  async function Il() {
    if (!Sr) return;
    let e = document.getElementById("ki-q"),
      r = e.value.trim();
    if (!r) return;
    let t = document.getElementById("ki-log"),
      a = document.getElementById("ki-ask"),
      n = document.getElementById("ki-model").value,
      i = document.getElementById("ki-steck").value;
    (e.value = ""),
      (a.disabled = !0),
      t.insertAdjacentHTML("beforeend", `<div class="ki-q">${Pe(r)}</div><div class="ki-a ki-loading">\u2026</div>`);
    let s = t.lastElementChild;
    t.scrollTop = t.scrollHeight;
    try {
      let { text: f } = await Al({
        mode: "chat",
        model: n,
        steckbrief: i,
        report: Fl(),
        history: Va,
        question: r,
        attachments: ka,
      });
      Va.push({ role: "user", content: r }, { role: "assistant", content: f }),
        Va.length > 12 && (Va = Va.slice(-12)),
        (s.className = "ki-a"),
        (s.innerHTML = Cl(f));
    } catch (f) {
      (s.className = "ki-a"), (s.innerHTML = `<div class="err">${Pe(f.message)}</div>`);
    } finally {
      a.disabled = !1;
    }
    t.scrollTop = t.scrollHeight;
  }
  var hl;
  (hl = document.getElementById("ki-run")) == null || hl.addEventListener("click", x4);
  var xl;
  (xl = document.getElementById("ki-ask")) == null || xl.addEventListener("click", Il);
  var dl;
  (dl = document.getElementById("ki-q")) == null ||
    dl.addEventListener("keydown", (e) => {
      e.key === "Enter" && Il();
    });
  var pl;
  (pl = document.getElementById("ki-docs")) == null ||
    pl.addEventListener("change", (e) => {
      let r = e.target;
      r.files && r.files.length && o4(r.files), (r.value = "");
    });
  function d4() {
    let e = document.getElementById("printhead");
    if (!e || !Sr) return;
    let r = Sr,
      t = [];
    ot().value && t.push(`Akquisiteur: ${ot().value}`), qt().value && t.push(`Ergebnis: ${qt().value}`);
    let a = t.length ? t.join(" \xB7 ") : "Gesamte Kampagne",
      n = new Date().toLocaleDateString("de-DE");
    e.innerHTML = `<h1>${Pe(r.campaign || "Kampagne")}</h1><p class="ph-sub">${Pe(a)} \xB7 Zeitraum ${tt(r.dateRange.from)}\u2013${tt(r.dateRange.to)} \xB7 ${r.totalCompanies} Firmen \xB7 ${r.wonCompanies} Termine \xB7 erstellt am ${n}</p>`;
  }
  var p4 = document.title,
    ss;
  function m4() {
    if (!Sr) return;
    d4();
    let e = document.getElementById("ki-out"),
      r = !!e && !e.querySelector(".ki-hint") && (e.textContent || "").trim().length > 0;
    document.body.classList.toggle("print-no-ki", !r);
    let t = ot().value ? ` \u2014 ${ot().value}` : "";
    document.title = `INTRO Pulse \u2014 ${Sr.campaign || "Kampagne"}${t}`;
    let a = () => {
      document.title = p4;
    };
    ss && clearTimeout(ss),
      window.addEventListener("afterprint", a, { once: !0 }),
      (ss = setTimeout(a, 3e3)),
      window.print();
  }
  var ml;
  (ml = document.getElementById("f-print")) == null || ml.addEventListener("click", m4);
  var vl;
  (vl = document.getElementById("ki-steck")) == null ||
    vl.addEventListener("blur", (e) => {
      Sr && yl(Sr.campaign || "", e.target.value);
    });
})();
