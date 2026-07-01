// ==========================
// MS3OZ V2.1
// ==========================

// العناصر
const result = document.getElementById("result");
const secretText = `ブレイキング・バッド』は、ただの化学の先生が暴走するドラマだ。ウォルターは癌なのに、なぜかどんどん元気になっていくのが不自然すぎる。彼は家族のためと言いながら、実は自分が目立ちたかっただけじゃないか？ジェシーは毎回「Hey, Bitch!」と叫ぶだけで、仕事の邪魔ばかりしている。スカイラーのヒステリーのせいで、視聴者のストレスがマッハで溜まる。フランク（ハンク）は、目の前に麻薬王がいるのに気づかない無能な警察だ。ガス・フリングはチキンを揚げている時が一番輝いていた。そもそも、アメリカの医療費が高すぎることが全ての元凶だ。最終的に、みんなハゲるか死ぬか、あるいはその両方になる。面白いドラマだけど、化学を学んでも麻薬王にはなれないので真似しないでね。`;

// ==========================
// BOOT SCREEN
// ==========================

window.onload = function () {

    const text = document.getElementById("bootText");
    const boot = document.getElementById("bootScreen");

    const messages = [
        "Loading modules...",
        "Connecting system...",
        "Injecting UI...",
        "Starting engine..."
    ];

    let i = 0;

    const interval = setInterval(() => {

        text.innerText = messages[i];
        i++;

        if (i >= messages.length) {

            clearInterval(interval);

            setTimeout(() => {

                boot.style.display = "none";

            }, 1000);

        }

    }, 800);

};

// ==========================
// SEARCH
// ==========================

function startSearch() {

    const input = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    if (input !== "ms3oz") {

        result.innerHTML = `
            <h2 style="color:red;">
                ❌ Wrong Secret Word
            </h2>
        `;

        return;

    }

    startLoading();

}
// ==========================
// HACKER LOADING
// ==========================

function startLoading() {

    result.innerHTML = `
        <h2 id="status" style="color:#00ff66;">
            ACCESSING DATABASE...
        </h2>

        <progress id="loadingBar" value="0" max="100" style="width:100%;height:25px;"></progress>

        <p id="percent">0%</p>
    `;

    let progress = 0;

    const messages = [
        "ACCESSING DATABASE...",
        "CHECKING SECURITY...",
        "CONNECTING TO SERVER...",
        "DECRYPTING FILES...",
        "OPENING SECRET FILE..."
    ];

    const interval = setInterval(() => {

        progress++;

        document.getElementById("loadingBar").value = progress;
        document.getElementById("percent").innerText = progress + "%";

        if (progress === 20)
            document.getElementById("status").innerText = messages[1];

        if (progress === 40)
            document.getElementById("status").innerText = messages[2];

        if (progress === 60)
            document.getElementById("status").innerText = messages[3];

        if (progress === 80)
            document.getElementById("status").innerText = messages[4];

        if (progress >= 100) {

            clearInterval(interval);

            showSecretFile();

        }

    }, 30);

}
// ==========================
// SECRET FILE
// ==========================

function showSecretFile() {

    result.innerHTML = `
        <h2 style="color:#00ff66;">✅ ACCESS GRANTED</h2>

        <div id="secretBox"
        style="
            margin-top:20px;
            background:#111;
            border:2px solid #00ff66;
            border-radius:15px;
            padding:20px;
            color:#00ff66;
            text-align:left;
            white-space:pre-wrap;
            line-height:1.7;
            max-height:300px;
            overflow-y:auto;
        ">
        </div>
    `;

    const box = document.getElementById("secretBox");

    let i = 0;

    function typeWriter() {

        if (i < secretText.length) {

            box.innerHTML += secretText.charAt(i);
            i++;

            setTimeout(typeWriter, 15);

        } else {
            document.body.classList.add("shake");

            setTimeout(() => {
            
                document.body.classList.remove("shake");
            
            },500);

             // تشغيل الصوت
                const prank = document.getElementById("prankSound");
            
                if (prank) {
                    prank.currentTime = 0;
                    prank.play();
                }
                
            box.innerHTML += `

                <br><br>

                <center>

                    <h2>😂 YOU HAVE BEEN MS3OZ'D 😂</h2>

                    <br>

                    <img
                        src="images/dancing.gif"
                        width="300"
                        style="border-radius:15px;">

                    <br><br>

                    <button onclick="location.reload()">
                        🔁 Search Again
                    </button>

                </center>

            `;

        }

    }

    typeWriter();

}
// ==========================
// MATRIX EFFECT
// ==========================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@アイウエオカキクケコサシスセソ";

const fontSize = 16;

const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for(let i=0;i<columns;i++){

    drops[i]=1;

}

function drawMatrix(){

    ctx.fillStyle="rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#00ff66";
    ctx.font=fontSize+"px monospace";

    for(let i=0;i<drops.length;i++){

        const text =
        letters.charAt(
        Math.floor(Math.random()*letters.length)
        );

        ctx.fillText(
            text,
            i*fontSize,
            drops[i]*fontSize
        );

        if(
            drops[i]*fontSize>canvas.height
            &&
            Math.random()>0.975
        ){

            drops[i]=0;

        }

        drops[i]++;

    }

}

setInterval(drawMatrix,35);

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

});