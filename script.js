document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Mobile menu ---------- */

const toggle = document.querySelector(".menu-toggle");
const links = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("open", !open);
});

links.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
    });
});

/* ---------- Header shadow + scroll progress ---------- */

const header = document.querySelector(".site-header");

function onScroll(){
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
}
window.addEventListener("scroll", onScroll, { passive:true });
onScroll();

/* ---------- Typing role ---------- */

const words = [
    "Full-Stack Developer",
    "MERN Developer",
    "Python Developer",
    "IoT Researcher"
];

const typing = document.getElementById("typing");

if (!reduceMotion){
    let word = 0, char = words[0].length, deleting = true;

    function type(){
        const text = words[word];

        if (!deleting){
            typing.textContent = text.slice(0, ++char);
            if (char === text.length){
                deleting = true;
                setTimeout(type, 1600);
                return;
            }
        } else {
            typing.textContent = text.slice(0, --char);
            if (char === 0){
                deleting = false;
                word = (word + 1) % words.length;
            }
        }
        setTimeout(type, deleting ? 45 : 90);
    }

    setTimeout(type, 2200);
}

/* ---------- Reveal on scroll ---------- */

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion){
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting){
                entry.target.classList.add("in");
                io.unobserve(entry.target);
            }
        });
    }, { threshold:0.12, rootMargin:"0px 0px -60px 0px" });

    reveals.forEach(el => io.observe(el));
} else {
    reveals.forEach(el => el.classList.add("in"));
}

/* ---------- Terminal code typing (starts when visible) ---------- */

const codeEl = document.getElementById("codeTyping");

const codeLines = [
    ["c","// Quick overview\n"],
    ["kw","const "], ["","engineer = {\n"],
    ["k","  name"], ["",": "], ["s",'"Muhammed Hamil Shan"'], ["",",\n"],
    ["k","  frontend"], ["",": ["], ["s",'"React"'], ["",", "], ["s",'"JavaScript"'], ["",", "], ["s",'"Bootstrap"'], ["","],\n"],
    ["k","  backend"], ["",": ["], ["s",'"Node.js"'], ["",", "], ["s",'"Express"'], ["",", "], ["s",'"Flask"'], ["","],\n"],
    ["k","  databases"], ["",": ["], ["s",'"MongoDB"'], ["",", "], ["s",'"MySQL"'], ["","],\n"],
    ["k","  research"], ["",": "], ["s",'"IoT assistive tech"'], ["",",\n"],
    ["k","  openToWork"], ["",": "], ["b","true"], ["","\n};"]
];

function renderFull(){
    codeEl.innerHTML = "";
    codeLines.forEach(([cls, txt]) => {
        const span = document.createElement("span");
        if (cls) span.className = cls;
        span.textContent = txt;
        codeEl.appendChild(span);
    });
}

function typeCode(){
    let seg = 0, pos = 0, span = null;

    function step(){
        if (seg >= codeLines.length) return;
        const [cls, txt] = codeLines[seg];
        if (pos === 0){
            span = document.createElement("span");
            if (cls) span.className = cls;
            codeEl.appendChild(span);
        }
        span.textContent += txt.charAt(pos++);
        if (pos >= txt.length){ seg++; pos = 0; }
        setTimeout(step, 14);
    }
    step();
}

if (reduceMotion || !("IntersectionObserver" in window)){
    renderFull();
} else {
    const termIO = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting){
            typeCode();
            termIO.disconnect();
        }
    }, { threshold:0.4 });
    termIO.observe(document.querySelector(".terminal"));
}

/* ---------- Highlight current section in nav ---------- */

const navMap = {};
links.querySelectorAll('a[href^="#"]').forEach(a => { navMap[a.getAttribute("href").slice(1)] = a; });

if ("IntersectionObserver" in window){
    const secIO = new IntersectionObserver(entries => {
        entries.forEach(e => {
            const a = navMap[e.target.id];
            if (a && e.isIntersecting){
                Object.values(navMap).forEach(x => x.classList.remove("active"));
                a.classList.add("active");
            }
        });
    }, { rootMargin:"-45% 0px -50% 0px" });
    Object.keys(navMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) secIO.observe(el);
    });
}

/* ---------- Light / dark toggle ---------- */

const themeBtn = document.querySelector(".theme-toggle");
const metaTheme = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme){
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#FBFAFF" : "#07060C");
}

applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");

themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
});
