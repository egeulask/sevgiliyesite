document.addEventListener("DOMContentLoaded", () => {/* ================= DATA ================= */
const DATA = {
    person: "Buse",
    title: "Buse ile Hikayemiz",

    story: [
        {title:"Tanışma", text:"Her şey burada başladı"},
        {title:"İlk Günler", text:"Her şey daha güzel oldu"},
        {title:"Bugün", text:"Hala sen"}
    ],

    gallery: ["foto1.jpeg","foto2.jpeg"],

    final: {
        message: "Sonsuza kadar sen.",
        sub: "bu daha başlangıç"
    }
};

/* ================= INIT ================= */
const app = document.getElementById("app");
const final = document.getElementById("final");

function init(){
    render();
    initScroll();
}

/* ================= GATE ================= */
window.enterSite = function(){
    document.getElementById("gate").style.display = "none";

    document.body.classList.add("fade-start");

    setTimeout(() => {
        document.body.classList.add("fade-in");
    }, 100);

    init();
};

/* ================= RENDER ================= */
function render(){
    app.innerHTML = `
        ${renderHero()}
${renderStory()}
${renderQuiz()}
${renderLetter()}
${renderGallery()}
${renderFinalBtn()}
    `;

    initEvents();
}
document.getElementById("letter")?.addEventListener("click", () => {
    showToast("Sen benim için çok özelsin ❤️");
});
/* ================= SECTIONS ================= */
function renderHero(){
    return `
    <section class="hero">
        <h1>${DATA.title}</h1>
        <p>sadece senin için hazırlandı</p>
    </section>
    `;
}

function renderStory(){
    return `
    <section class="section">
        ${DATA.story.map(s => `
            <div class="card">
                <h3>${s.title}</h3>
                <p>${s.text}</p>
            </div>
        `).join("")}
    </section>
    `;
}
function renderStory(){
    return `
    <section class="section">
        <div class="card">
            <h3>Tanışma</h3>
            <p>Her şey burada başladı</p>
        </div>

        <div class="card">
            <h3>İlk Günler</h3>
            <p>Her şey daha güzel oldu</p>
        </div>

        <div class="card">
            <h3>Bugün</h3>
            <p>Hala sen</p>
        </div>
    </section>
    `;
}
function renderQuiz(){
    return `
    <section class="section quiz">
        <h2>Beni ne kadar seviyorsun?</h2>

        <div class="card question">
            <p>1. Beni özlüyor musun?</p>
            <button class="answer">Bazen</button>
            <button class="answer correct">Her zaman</button>
        </div>

        <div class="card question">
            <p>2. Ben senin için neyim?</p>
            <button class="answer">Arkadaş</button>
            <button class="answer correct">Her şeyim</button>
        </div>

        <div class="card question">
            <p>3. Benimle olmak nasıl?</p>
            <button class="answer">Normal</button>
            <button class="answer correct">En güzel his</button>
        </div>

        <div class="card question">
            <p>4. Benimle yaşlanmak ister misin?</p>
            <button class="answer">Bilmiyorum</button>
            <button class="answer correct">Evet</button>
        </div>

        <div class="card question">
            <p>5. Beni bırakır mısın?</p>
            <button class="answer">Belki</button>
            <button class="answer correct">Asla</button>
        </div>

    </section>
    `;
}
function renderLetter(){
    return `
    <section class="section center">
        <div class="letter" id="letter">
            <div class="letter-front">💌</div>
            <div class="letter-text">Dokun</div>
        </div>
    </section>
    `;
}
function renderGallery(){
    return `
    <section class="section gallery">
        ${DATA.gallery.map(i => `<img src="${i}">`).join("")}
    </section>
    `;
}

function renderFinalBtn(){
    return `
    <section class="section center">
        <button class="cta-btn final-btn">devam et →</button>
    </section>
    `;
}

/* ================= EVENTS ================= */
function initEvents(){
document.getElementById("letter")?.addEventListener("click", () => {
    showLetter();
});
function showLetter(){

    const div = document.createElement("div");

    div.innerHTML = `
    <div style="
        position:fixed;
        inset:0;
        background:rgba(0,0,0,0.9);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:999;
    ">
        <div style="
            background:white;
            color:black;
            padding:30px;
            border-radius:15px;
            max-width:400px;
            text-align:center;
            animation: pop 0.4s ease;
        ">
            <h3>💌 Sana bir not</h3>
            <p>
                Sen hayatıma girdiğinden beri her şey daha anlamlı.
                Küçük şeyler bile seninle güzel.
            </p>
            <button onclick="this.closest('div').parentElement.remove()">
                Kapat
            </button>
        </div>
    </div>
    `;

    document.body.appendChild(div);
    const env = document.getElementById("letter");
env.querySelector(".flap").style.transform = "rotateX(180deg)";
}
    document.querySelectorAll(".answer").forEach(btn => {

        btn.addEventListener("click", () => {

            const card = btn.closest(".question");

            // tekrar tıklamayı engelle
            if(card.classList.contains("done")) return;
            card.querySelectorAll("button").forEach(b => b.disabled = true);
            card.classList.add("done");

            if(btn.classList.contains("correct")){
                createHearts(card);
                // ✅ DOĞRU CEVAP
                card.style.border = "2px solid lime";

                // animasyon
                card.style.transform = "scale(1.08)";
                setTimeout(()=>{
                    card.style.transform = "scale(1)";
                },200);
if(answered === 5){
    showScore(); // setTimeout kaldır
}
                // ses
                const correctSound = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
                correctSound.play();

            } else {
                // ❌ YANLIŞ CEVAP
                card.style.border = "2px solid red";

                // shake animasyonu
                card.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-8px)" },
    { transform: "translateX(8px)" },
    { transform: "translateX(-6px)" },
    { transform: "translateX(0)" }
], {
    duration: 300
});
                setTimeout(()=> card.style.transform = "translateX(5px)", 100);
                setTimeout(()=> card.style.transform = "translateX(0)", 200);

                // ses
                const wrongSound = new Audio("https://www.soundjay.com/buttons/sounds/button-10.mp3");
                wrongSound.play();
            }

        });

    });

    document.querySelector(".final-btn")?.addEventListener("click", showFinal);
}

/* ================= TOAST ================= */
function showToast(msg){
    const t = document.createElement("div");
    t.innerText = msg;
    t.style.position = "fixed";
    t.style.bottom = "40px";
    t.style.left = "50%";
    t.style.transform = "translateX(-50%)";
    t.style.background = "white";
    t.style.color = "black";
    t.style.padding = "12px 20px";
    t.style.borderRadius = "20px";

    document.body.appendChild(t);
    setTimeout(()=>t.remove(),2000);
}

/* ================= FINAL ================= */
function showFinal(){
    final.innerHTML = `
        <div>
            <p>${DATA.final.message}</p>
            <small>${DATA.final.sub}</small>
        </div>
    `;
    final.style.display = "flex";
}

/* ================= SCROLL ================= */
function initScroll(){
    const obs = new IntersectionObserver(entries=>{
        entries.forEach(e=>{
            if(e.isIntersecting){
                e.target.classList.add("show");
            }
        });
    });

    document.querySelectorAll(".section").forEach(s=>obs.observe(s));
}

/* ================= PARALLAX ================= */
document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    document.body.style.transform = `
        translate(${x * 3}px, ${y * 3}px)
    `;
});
});
function createHearts(card){
    for(let i=0; i<6; i++){
        const heart = document.createElement("div");
        heart.innerText = "❤️";

        heart.style.position = "absolute";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = "20px";
        heart.style.pointerEvents = "none";
        heart.style.transform = "translate(-50%, -50%)";

        card.appendChild(heart);

        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;

        heart.animate([
            { transform: "translate(-50%, -50%)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 800,
            easing: "ease-out"
        });

        setTimeout(()=> heart.remove(), 800);
    }
}
function createHearts(card){
    for(let i=0; i<6; i++){
        const heart = document.createElement("div");
        heart.innerText = "❤️";

        heart.style.position = "absolute";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = "20px";
        heart.style.pointerEvents = "none";
        heart.style.transform = "translate(-50%, -50%)";

        card.appendChild(heart);

        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;

        heart.animate([
            { transform: "translate(-50%, -50%)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 800,
            easing: "ease-out"
        });

        setTimeout(()=> heart.remove(), 800);
    }
}
    div.innerHTML = `
    <div style="
        position:fixed;
        inset:0;
        background:black;
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        font-size:28px;
        z-index:999;
    ">
        <p>Skorun: ${score} / 5</p>
        <p style="opacity:0.7; font-size:18px">${message}</p>
    </div>
    `;

    document.body.appendChild(div);
