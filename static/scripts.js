document.addEventListener('DOMContentLoaded', () => {

    // Floating Quotes
    const quotes = [
        "You are my sunshine and my everything. ❤",
        "Every moment with you is magical. 💖",
        "Happy Birthday, my love! 🌹",
        "You are my heart, my soul, my everything. 💕",
        "Being with you is the best gift I could ever ask for. 🎁"
    ];

    const quotesContainer = document.getElementById('quotes-container');

    function createFloatingQuote() {
        const quoteText = quotes[Math.floor(Math.random() * quotes.length)];
        const quoteEl = document.createElement('div');
        quoteEl.classList.add('floating-quote');
        quoteEl.textContent = quoteText;
        quoteEl.style.left = (Math.random()*80 + 10) + '%';
        quoteEl.style.bottom = '0px';
        quoteEl.style.animation = `floatUp ${5 + Math.random()*3}s ease-out forwards`;
        quotesContainer.appendChild(quoteEl);
        setTimeout(() => quoteEl.remove(), 8000);
    }

    setInterval(createFloatingQuote, 3000);

    // Hearts
    const heartsContainer = document.querySelector('.hearts');
    for(let i=0;i<10;i++){
        const heart = document.createElement('span');
        heart.textContent = '💖';
        heart.style.left = (Math.random()*90) + '%';
        heart.style.fontSize = (20 + Math.random()*20) + 'px';
        heartsContainer.appendChild(heart);
    }

    // Balloons
    const balloonContainer = document.querySelector('.balloons');
    for(let i=0;i<5;i++){
        const balloon = document.createElement('span');
        balloon.textContent = '🎈';
        balloon.style.left = (Math.random()*90) + '%';
        balloon.style.fontSize = (20 + Math.random()*30) + 'px';
        balloonContainer.appendChild(balloon);
    }

    // Gift Box Click
    const gift = document.getElementById('gift');
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let confettiParticles = [];

    function createConfetti(x, y){
        for(let i=0;i<50;i++){
            confettiParticles.push({
                x: x,
                y: y,
                size: Math.random()*6+4,
                speedX: (Math.random()-0.5)*6,
                speedY: Math.random()*-8-2,
                color: `hsl(${Math.random()*360},100%,50%)`,
                opacity: 1
            });
        }
    }

    function updateConfetti(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        confettiParticles.forEach((p,i)=>{
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedY += 0.2;
            p.opacity -= 0.02;
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fillRect(p.x,p.y,p.size,p.size);
            if(p.opacity<=0) confettiParticles.splice(i,1);
        });
        ctx.globalAlpha =1;
        requestAnimationFrame(updateConfetti);
    }
    updateConfetti();

    gift.addEventListener('click',()=>{
        gift.querySelector('.lid').style.transform='rotateX(180deg)';
        for(let i=0;i<5;i++){ createFloatingQuote(); }
        const rect = gift.getBoundingClientRect();
        createConfetti(rect.left+rect.width/2, rect.top+rect.height/2);
    });

});
