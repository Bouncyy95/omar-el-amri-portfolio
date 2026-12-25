// Rebuilds both CV PDFs in src/assets/ from the CONTENT objects below.
// English -> EL_AMRI_OMAR_Resume.pdf, German -> EL_AMRI_OMAR_Lebenslauf.pdf.
// See resume/README.md. Edit CONTENT.en and CONTENT.de together.
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const {chromium}=await import('playwright-core').catch(()=>import('playwright'));
const FA=path.join(dir,'icons')+path.sep;
const photo='data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,'photo.jpg'),'base64');
const ic=(p)=>fs.readFileSync(FA+p+'.svg','utf8').replace(/<!--.*?-->/s,'').replace('<svg','<svg class="ic" aria-hidden="true" fill="#000"');
const lk='<svg class="lk" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
const a=(u,t)=>`<a class="u" href="${u}">${t}</a>${lk}`;
const faces=[[400,'normal'],[700,'normal'],[400,'italic']].map(([w,t])=>`@font-face{font-family:Alegreya;font-weight:${w};font-style:${t};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(dir,`fonts/alegreya-latin-${w}-${t}.woff2`),'base64')})}`).join('');
const app=(t,items)=>`<div class="job"><b>${t}</b><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
const job=(t,co,when,items)=>`<div class="job"><div class="row"><span><b>${t},</b> <i>${co}</i> </span> <span>${when}</span></div><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;

// Shared URLs and links reused by both languages
const U={stayorb:'https://play.google.com/store/apps/details?id=com.stayorb.app',
  stayorbAppStore:'https://apps.apple.com/de/app/stayorb/id6850423276?l=en-GB',
  ecoshare:'https://play.google.com/store/apps/details?id=com.ecoshare&hl=en',
  itchek:'https://play.google.com/store/apps/details?id=com.itchek&hl=en',
  konnectEn:'https://konnect.network/en/',konnect:'https://konnect.network/',
  socket:'http://socket.io/',epi:'https://www.episup.com/',essths:'http://www.essths.rnu.tn/public/'};
const stayCo=(note)=>a(U.stayorb,'StayOrb')+` <b style="font-style:normal">(${note})</b>`;

const contact=(location)=>`<a href="tel:+4915206952679">${ic('solid/phone')}+49 1520 6952679</a><a href="https://linkedin.com/in/omar-el-amri">${ic('brands/square-linkedin')}<span class="u">/in/omar-el-amri</span></a><span>${ic('solid/location-dot')}${location}</span><a href="https://github.com/OmaarElAmri">${ic('brands/github')}<span class="u">OmaarElAmri</span></a><a href="mailto:omar_el_amri@icloud.com">${ic('solid/envelope')}omar_el_amri@icloud.com</a>`;

const page=(C)=>`<!doctype html><html lang="${C.lang}"><head><meta charset="utf-8"><title>${C.docTitle}</title>
<style>${faces}
@page{size:A4;margin:22pt 31.5pt 18pt 34pt}*{box-sizing:border-box;margin:0;padding:0}
body{font:400 10pt/10.95pt Alegreya;color:#000}a{color:inherit;text-decoration:none}.u{text-decoration:underline;text-underline-offset:1.5pt;text-decoration-thickness:.8pt}
h1{font-size:19pt;line-height:20.5pt;text-align:center;font-weight:700}.t{font-size:13.5pt;line-height:16pt;text-align:center;margin-top:1pt}
.c{display:flex;justify-content:center;gap:8.5pt;margin-top:5pt;line-height:12pt;white-space:nowrap}.c>*{display:flex;align-items:center;gap:3.5pt}.ic{height:9.5pt;width:auto;flex:none}
.lk{width:7.5pt;height:7.5pt;margin:0 1pt 0 4pt;vertical-align:-.5pt}
h2{font-size:12.6pt;line-height:14pt;font-weight:700;border-bottom:1.3pt solid #000;padding-bottom:1.5pt;margin:6.5pt 0 3.5pt;text-transform:uppercase;break-after:avoid}
.sk{display:grid;grid-template-columns:1fr 1fr;column-gap:20pt}.sk div+div{margin-top:6pt}.ind{padding-left:8.5pt}
.job{break-inside:avoid}.job+.job{margin-top:4pt}.row{display:flex;justify-content:space-between;gap:10pt;white-space:nowrap}ul{list-style:none;padding-left:17.5pt}li::before{content:'•';display:inline-block;width:8.5pt;margin-left:-8.5pt}sub{font-size:.62em;line-height:0;vertical-align:-.12em}
.lang{display:grid;grid-template-columns:repeat(4,max-content);justify-content:space-between;padding-left:9.5pt;padding-right:14pt}
${C.squeeze||''}</style></head><body>
<div style="display:flex;justify-content:space-between;align-items:center;gap:16pt;margin-bottom:2pt">
<div style="flex:1;min-width:0">
<h1 style="text-align:left">EL AMRI OMAR</h1><div class="t" style="text-align:left">Mobile Engineer</div>
<div class="c" style="justify-content:flex-start;flex-wrap:wrap;gap:2.5pt 10pt;margin-top:4pt">${contact(C.location)}</div></div>
<div style="width:72pt;height:88pt;overflow:hidden;border-radius:6pt;flex:none;box-shadow:0 0 0 .75pt rgba(0,0,0,.25)"><img src="${photo}" style="width:109pt;margin-top:-7pt;margin-left:-18pt;display:block" alt="Portrait of Omar El Amri"></div>
</div>
<h2>${C.L.profile}</h2><p>${C.profile}</p>
<h2>${C.L.skills}</h2><div class="sk"><section><div><b>${C.skills[0].h}</b><p class="ind">${C.skills[0].p}</p></div><div><b>${C.skills[1].h}</b><p class="ind">${C.skills[1].p}</p></div></section>
<section><div><b>${C.skills[2].h}</b><p class="ind">${C.skills[2].p}</p></div><div><b>${C.skills[3].h}</b><p class="ind">${C.skills[3].p}</p></div></section></div>
<h2>${C.L.work}</h2>
${job(C.stayorb.title,C.stayorb.co,C.stayorb.when,C.stayorb.bullets)}
<div class="job"><div class="row"><span><b>${C.itg.title},</b> <i>${C.itg.co}</i> </span> <span>${C.itg.when}</span></div><p>${C.itg.lead}</p></div>
${C.apps.map(x=>app(x.t,x.bullets)).join('\n')}
<h2>${C.L.education}</h2>
${C.education.map(e=>`<div class="job row"><span><b>${e.deg},</b> <i>${e.inst}</i> </span> <span>${e.when}</span></div>`).join('\n')}
<h2>${C.L.languages}</h2><ul class="lang">${C.languages.map(l=>`<li>${l}</li>`).join('')}</ul>
</body></html>`;

const SKILL_P=[
  'Kotlin, Java, TypeScript, JavaScript, Swift (native modules), Clean Architecture (MVVM)',
  'Retrofit, REST APIs, Socket.IO, SSE streaming, WebRTC, OAuth2/JWT, Firebase (Auth, Firestore, FCM, Crashlytics)',
  'Android SDK, React Native, Expo, Git, CI/CD, Unit Testing, Google Maps API, CameraX, OpenCV, Jetpack Compose, Coroutines, StateFlow, Room, Bluetooth Sockets, Raspberry Pi communication',
  `Stripe, PayPal, ${a(U.konnectEn,'Konnect')}`];

const CONTENT={
  en:{
    lang:'en',docTitle:'Omar El Amri Resume',out:'EL_AMRI_OMAR_Resume.pdf',location:'Gummersbach, Germany',
    // Slightly smaller gaps between headings and entries keep this language on one page.
    squeeze:'h2{margin:6pt 0 3pt}.job+.job{margin-top:3pt}',
    L:{profile:'Profile',skills:'Skills',work:'Work experience',education:'Education',languages:'Languages'},
    profile:'Mobile engineer with 4+ years shipping production apps on Android (Kotlin, Jetpack Compose) and cross-platform (React Native, Expo, TypeScript), with native Swift and Kotlin modules. Currently lead developer of StayOrb’s AI property-management app for iOS and Android. Based in Gummersbach with an Opportunity Card (Chancenkarte); available immediately, on-site or remote across Germany.',
    skills:[{h:'Languages & Architecture',p:SKILL_P[0]},{h:'Networking, AI & APIs',p:SKILL_P[1]},{h:'Mobile Development',p:SKILL_P[2]},{h:'Payments & Subscriptions',p:SKILL_P[3]}],
    stayorb:{title:'AI Property-Management App',co:stayCo(`Google Play &amp; ${a(U.stayorbAppStore,'App Store')}`),when:'August 2026 – Present &nbsp;|&nbsp; Remote · Montreal, Canada',bullets:[
      'Lead developer of an AI-powered property-management app for iOS and Android, built with Expo and React Native.',
      'Launched the app on the App Store and Google Play in under five months.',
      'Built a streaming AI assistant with voice input, WebRTC calls, and file and photo understanding, with answers that act through charts, deep links, and confirmation cards.',
      'Shipped 100+ offline-first screens in six languages including German, with native Swift and Kotlin modules for home-screen widgets and Live Activities, Face ID, and two-factor authentication, backed by 375 test files under CI.',
      '<b>Tech Stack:</b> Expo, React Native, TypeScript, React 19, TanStack Query, Zustand, Zod, Swift, Kotlin, WebRTC, SSE, Jest, Maestro, GitHub Actions']},
    itg:{title:'Mobile Application Developer',co:'ITGate Group',when:'April 2022 – September 2025 &nbsp;|&nbsp; Sousse, Tunisia',lead:'Mobile developer on five client apps, from first screen to store release, in Kotlin with MVVM and Clean Architecture.'},
    apps:[
      {t:'Physiological Signals App (health tech)',bullets:[
        'Built a real-time rPPG mobile app estimating heart rate, SpO<sub>2</sub>, and blood pressure from facial video.',
        'Implemented real-time signal processing (FFT, filtering, interpolation) with CameraX; performed on-device processing and server-side aggregation.',
        'Built Bluetooth communication with Raspberry Pi devices to join Wi-Fi, deploy app updates, and receive images from onboard cameras.',
        '<b>Tech Stack:</b> Kotlin, OpenCV, CameraX, Socket.IO, Threads, Bluetooth sockets, Retrofit, Room, Raspberry Pi.']},
      {t:a(U.ecoshare,'Ecoshare')+' (live on Google Play)',bullets:[
        'Created a ride-sharing platform for school transport optimization with real-time route tracking (Google Maps), QR validation, and chat features.',
        'Integrated subscription payments, improving user retention and monetization.',
        `<b>Tech Stack:</b> Kotlin, MVVM, Jetpack Compose, Room, Retrofit, Firebase, ${a(U.konnect,'Konnect')} (payments), Socket.IO`]},
      {t:'Wegestu (recruitment)',bullets:[
        'Built a LinkedIn-style recruitment platform enabling users to create profiles, search jobs, and connect with employers.',
        'Implemented real-time chat, job filtering, and push notifications to improve user engagement and retention.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Jetpack Compose, Retrofit, Room, Firebase, Socket.IO']},
      {t:a(U.itchek,'ITCHEK')+' (live on Google Play)',bullets:[
        'Developed a service marketplace app connecting users with verified professionals across multiple fields.',
        `Integrated Stripe payments, real-time ${a(U.socket,'Socket.IO')} alerts, and Google Maps location services.`,
        'Delivered a scalable backend communication layer and reduced app crashes by 20% through Firebase monitoring.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Google Maps API, Stripe, Socket.IO, Firebase.']},
      {t:'Healthcare App',bullets:[
        'Built a patient–clinic platform for browsing services, booking appointments, and managing digital health records.',
        'Implemented secure report and e-prescription exchange with role-based access and GDPR-compliant data handling.',
        'Added subscription plans and in-app notifications for patient follow-ups and reminders.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Room, Retrofit, Firebase (Auth, FCM), PDF Viewer, REST APIs, OAuth2/JWT.']}],
    education:[
      {deg:'Software Engineer',inst:a(U.epi,'EPI - International Multidisciplinary School'),when:'2018 – 2021 &nbsp;|&nbsp; Sousse, Tunisia'},
      {deg:'Bachelor of computer science',inst:a(U.essths,'School of sciences and technology'),when:'2015 – 2018 &nbsp;|&nbsp; Hammam Sousse, Tunisia'}],
    languages:['English (C1)','French (C1)','German (A2, B1 in progress)','Arabic (native)'],
  },
  de:{
    lang:'de',docTitle:'Omar El Amri Lebenslauf',out:'EL_AMRI_OMAR_Lebenslauf.pdf',location:'Gummersbach, Deutschland',
    // German prose runs ~15% longer, so tighten spacing just for this language to stay on one page.
    squeeze:'body{font-size:9.6pt;line-height:10.4pt}h2{margin:5pt 0 2.5pt;font-size:12pt}.sk div+div{margin-top:4.5pt}.job+.job{margin-top:3pt}@page{margin-top:19pt;margin-bottom:15pt}',
    L:{profile:'Profil',skills:'Kenntnisse',work:'Berufserfahrung',education:'Ausbildung',languages:'Sprachen'},
    profile:'Mobile Engineer mit über 4 Jahren Erfahrung in der Entwicklung produktiver Apps für Android (Kotlin, Jetpack Compose) und plattformübergreifend (React Native, Expo, TypeScript), inklusive nativer Swift- und Kotlin-Module. Aktuell leitender Entwickler der KI-Property-Management-App von StayOrb für iOS und Android. Wohnhaft in Gummersbach mit Chancenkarte; ab sofort verfügbar, vor Ort oder remote deutschlandweit.',
    skills:[{h:'Programmiersprachen & Architektur',p:SKILL_P[0].replace('native modules','native Module')},{h:'Networking, KI & APIs',p:SKILL_P[1]},{h:'Mobile Entwicklung',p:SKILL_P[2].replace('Raspberry Pi communication','Raspberry-Pi-Kommunikation')},{h:'Zahlungen & Abonnements',p:SKILL_P[3]}],
    stayorb:{title:'KI-Property-Management-App',co:stayCo(`Google Play &amp; ${a(U.stayorbAppStore,'App Store')}`),when:'August 2026 – heute &nbsp;|&nbsp; Remote · Montreal, Kanada',bullets:[
      'Leitender Entwickler einer KI-gestützten Property-Management-App für iOS und Android, umgesetzt mit Expo und React Native.',
      'App in weniger als fünf Monaten im App Store und bei Google Play veröffentlicht.',
      'Streaming-KI-Assistent mit Spracheingabe, WebRTC-Anrufen sowie Datei- und Fotoverständnis entwickelt, mit Antworten, die über Diagramme, Deeplinks und Bestätigungskarten handeln.',
      'Über 100 Offline-First-Screens in sechs Sprachen inkl. Deutsch ausgeliefert, mit nativen Swift- und Kotlin-Modulen für Homescreen-Widgets und Live Activities, Face ID und Zwei-Faktor-Authentifizierung, abgesichert durch 375 Testdateien in der CI.',
      '<b>Tech Stack:</b> Expo, React Native, TypeScript, React 19, TanStack Query, Zustand, Zod, Swift, Kotlin, WebRTC, SSE, Jest, Maestro, GitHub Actions']},
    itg:{title:'Mobile Application Developer',co:'ITGate Group',when:'April 2022 – September 2025 &nbsp;|&nbsp; Sousse, Tunesien',lead:'Mobile-Entwickler für fünf Kundenprojekte, vom ersten Screen bis zum Store-Release, in Kotlin mit MVVM und Clean Architecture.'},
    apps:[
      {t:'Physiological Signals App (Health-Tech)',bullets:[
        'Echtzeit-rPPG-App zur Schätzung von Herzfrequenz, SpO<sub>2</sub> und Blutdruck aus Gesichtsvideos entwickelt.',
        'Echtzeit-Signalverarbeitung (FFT, Filterung, Interpolation) mit CameraX umgesetzt; On-Device-Verarbeitung und serverseitige Aggregation.',
        'Bluetooth-Kommunikation mit Raspberry-Pi-Geräten aufgebaut, um WLAN beizutreten, App-Updates auszuliefern und Bilder von Onboard-Kameras zu empfangen.',
        '<b>Tech Stack:</b> Kotlin, OpenCV, CameraX, Socket.IO, Threads, Bluetooth sockets, Retrofit, Room, Raspberry Pi.']},
      {t:a(U.ecoshare,'Ecoshare')+' (im Google Play Store verfügbar)',bullets:[
        'Ride-Sharing-Plattform zur Optimierung des Schülertransports mit Echtzeit-Routenverfolgung (Google Maps), QR-Validierung und Chat entwickelt.',
        'Abo-Zahlungen integriert und damit Nutzerbindung und Monetarisierung verbessert.',
        `<b>Tech Stack:</b> Kotlin, MVVM, Jetpack Compose, Room, Retrofit, Firebase, ${a(U.konnect,'Konnect')} (Zahlungen), Socket.IO`]},
      {t:'Wegestu (Recruiting)',bullets:[
        'LinkedIn-ähnliche Recruiting-Plattform entwickelt, auf der Nutzer Profile anlegen, Jobs suchen und mit Arbeitgebern in Kontakt treten.',
        'Echtzeit-Chat, Job-Filter und Push-Benachrichtigungen implementiert, um Engagement und Nutzerbindung zu steigern.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Jetpack Compose, Retrofit, Room, Firebase, Socket.IO']},
      {t:a(U.itchek,'ITCHEK')+' (im Google Play Store verfügbar)',bullets:[
        'Service-Marktplatz entwickelt, der Nutzer mit verifizierten Fachkräften aus verschiedenen Bereichen verbindet.',
        `Stripe-Zahlungen, Echtzeit-${a(U.socket,'Socket.IO')}-Benachrichtigungen und Google-Maps-Standortdienste integriert.`,
        'Skalierbare Backend-Kommunikationsschicht geliefert und App-Abstürze durch Firebase-Monitoring um 20 % reduziert.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Google Maps API, Stripe, Socket.IO, Firebase.']},
      {t:'Healthcare App',bullets:[
        'Patienten-Klinik-Plattform zum Durchsuchen von Leistungen, Buchen von Terminen und Verwalten digitaler Gesundheitsakten entwickelt.',
        'Sicheren Austausch von Berichten und E-Rezepten mit rollenbasiertem Zugriff und DSGVO-konformer Datenverarbeitung implementiert.',
        'Abo-Pläne und In-App-Benachrichtigungen für Patienten-Follow-ups und Erinnerungen hinzugefügt.',
        '<b>Tech Stack:</b> Kotlin, MVVM, Room, Retrofit, Firebase (Auth, FCM), PDF Viewer, REST APIs, OAuth2/JWT.']}],
    education:[
      {deg:'Ingenieurdiplom Software Engineering',inst:a(U.epi,'EPI - International Multidisciplinary School'),when:'2018 – 2021 &nbsp;|&nbsp; Sousse, Tunesien'},
      {deg:'Bachelor Informatik',inst:a(U.essths,'School of sciences and technology'),when:'2015 – 2018 &nbsp;|&nbsp; Hammam Sousse, Tunesien'}],
    languages:['Englisch (C1)','Französisch (C1)','Deutsch (A2, B1-Kurs laufend)','Arabisch (Muttersprache)'],
  },
};

const b=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch());
let ok=true;
for(const C of [CONTENT.en,CONTENT.de]){
  const p=await b.newPage();
  await p.setContent(page(C),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  await p.emulateMedia({media:'print'});await p.setViewportSize({width:Math.floor((595.3-65.5)*96/72),height:1000});
  const over=(await p.evaluate(()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-0.5||r.right>W+0.5)}).map(e=>e.outerHTML.slice(0,60))})).filter(h=>!h.startsWith('<img'));
  if(over.length) console.log(`[${C.lang}] overflow`,over);
  const out=path.join(dir,'../src/assets/'+C.out);
  await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,tagged:true});
  await p.close();
  const pages=(fs.readFileSync(out,'latin1').match(/\/Type[\s]*\/Page[^s]/g)||[]).length;
  if(pages!==1) ok=false;
  console.log(pages===1?`OK [${C.lang}]: 1 page → ${out}`:`WARNING [${C.lang}]: ${pages} pages — tighten spacing (C.squeeze) for this language`);
}
await b.close();
process.exit(ok?0:1);
