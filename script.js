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
const progress = document.querySelector(".progress");

function onScroll(){
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
}
window.addEventListener("scroll", onScroll, { passive:true });
onScroll();

/* ---------- Typing role ---------- */

const words = [
    "MERN Developer",
    "Frontend Enthusiast",
    "Backend Explorer",
    "IoT Tinkerer",
    "UI Lover"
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
    ["k","const "], ["","shan = {\n"],
    ["p","  role"], ["",": "], ["s",'"Software Engineer"'], ["",",\n"],
    ["p","  stack"], ["",": ["], ["s",'"React"'], ["",", "], ["s",'"Node"'], ["",", "], ["s",'"Flask"'], ["","],\n"],
    ["p","  passion"], ["",": "], ["s",'"Building digital experiences"'], ["",",\n"],
    ["p","  basedIn"], ["",": "], ["s",'"Kerala, India"'], ["",",\n"],
    ["p","  status"], ["",": "], ["s",'"Always learning"'], ["","\n};"]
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
        setTimeout(step, 22);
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
