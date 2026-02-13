const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const music = document.getElementById('romanticMusic');
const contentSection = document.getElementById('contentSection');

// تفعيل الصوت عند أول تفاعل
document.addEventListener('mouseover', () => {
    music.play().catch(() => {});
}, { once: true });

// وظيفة الهروب
noBtn.addEventListener('mouseover', () => {
    // بمجرد لمس الزر، نحوله لـ fixed ليتحرك بحرية في الشاشة
    noBtn.style.position = 'fixed';
    
    const padding = 50;
    const maxX = window.innerWidth - noBtn.clientWidth - padding;
    const maxY = window.innerHeight - noBtn.clientHeight - padding;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

// عند الضغط على نعم
yesBtn.addEventListener('click', () => {
    // ضع هنا رابط الـ GIF الذي تريده
    const gifUrl = "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3d0cHlnZXJ6Y2thODBwd3YxMHZ3YmJ2cHR1d3pnaHJqOGhlcHo1YSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/mxu5qWBwGXsOgtWuYQ/giphy.gif";
    
    contentSection.innerHTML = `
        <img src="${gifUrl}" class="celebration-gif">
        <h1 style="margin-top:20px;">أجمل "نعم" في حياتي! ❤️</h1>
        <p style="color: #d63384; font-weight: bold;">أحبكِ للأبد</p>
    `;
    noBtn.style.display = 'none';
});