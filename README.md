# Gourav Mahajan - Portfolio (Next.js Basic Structure)

Ye sirf BASIC file structure hai. Website abhi bani nahi hai.
Is folder ko AI agent ko do aur neeche wala prompt do.

## Kaise chalaye (apne laptop pe)
1. Terminal me is folder me jao
2. npm install
3. npm run dev
4. Browser me kholo: http://localhost:3000

## AI Agent ko dene wala PROMPT (copy-paste karo)

"Ye mera Next.js portfolio ka basic structure hai. Isi structure ko use karke
meri portfolio website banao. Technology: Next.js (App Router) + Tailwind CSS.
Meri details data/profile.js me hai, wahi se data lo, hardcode mat karo.
Sections: Navbar, Hero, About, Skills, Projects, Contact, Footer.
Projects section me ek feature rakho: user project ka naam aur link add kar
sake, aur wo project card me open hoke dikhe (iframe preview + Open button).
Design modern dark theme rakho, mobile responsive rakho.
Har file me comment likho ki ye file kya karti hai, taaki mujhe understanding ho.
Ek saath sab mat badlo, pehle batao kya-kya karoge, fir karo."

## Folder samjho
- app/          -> Page yaha bante hai (page.js = home page)
- app/layout.js -> Har page ke aas-paas wala hissa (Navbar/Footer yaha)
- components/   -> Chote hisse (Navbar, Hero, Projects...)
- data/profile.js -> MERI saari details yaha hai, sirf ye edit karo
- public/       -> Photo, resume PDF yaha rakho
