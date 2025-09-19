// ตัวแปรสำหรับจัดการเพลง
let isMusicPlaying = false;
let backgroundMusic = null;

// เริ่มต้นเมื่อหน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    // เพิ่มเอฟเฟกต์พิเศษเมื่อคลิกที่การ์ด
    const card = document.querySelector('.birthday-card');
    card.addEventListener('click', function() {
        createHeartBurst();
        playClickSound();
    });

    // เพิ่มเอฟเฟกต์เมื่อโหลดหน้าเว็บ
    setTimeout(() => {
        createWelcomeEffect();
    }, 1000);

    // เพิ่มเอฟเฟกต์สุ่ม
    setInterval(createRandomEffect, 3000);
    
    // เริ่มต้นเพลงพื้นหลัง
    initBackgroundMusic();
    
    // ตรวจสอบไฟล์เพลง
    setTimeout(checkMusicFile, 1000);
    
    // เพิ่มเอฟเฟกต์พิเศษเมื่อ hover ที่รูปภาพ
    setTimeout(() => {
        const girlImage = document.querySelector('.girl-image');
        if (girlImage) {
            girlImage.addEventListener('mouseenter', function() {
                createHoverEffect();
            });
        }
        
        // เพิ่มเอฟเฟกต์พิเศษสำหรับสติ๊กเกอร์
        const stickerImage = document.querySelector('.sticker-image');
        if (stickerImage) {
            stickerImage.addEventListener('mouseenter', function() {
                createStickerEffect();
            });
        }
    }, 2000);
});

// เริ่มต้นเพลงพื้นหลัง
function initBackgroundMusic() {
    backgroundMusic = document.getElementById('backgroundMusic');
    
    // ตั้งค่าเพลง
    backgroundMusic.volume = 0.7; // ระดับเสียง 70%
    
    // จัดการเมื่อเพลงเริ่มเล่น
    backgroundMusic.addEventListener('play', function() {
        isMusicPlaying = true;
        updateMusicButton();
        showMusicNotification('🎵 เพลง "คนชอบหมี" กำลังเล่น...');
    });
    
    // จัดการเมื่อเพลงหยุด
    backgroundMusic.addEventListener('pause', function() {
        isMusicPlaying = false;
        updateMusicButton();
        showMusicNotification('🔇 เพลงหยุดแล้ว');
    });
    
    // จัดการเมื่อเพลงจบ
    backgroundMusic.addEventListener('ended', function() {
        if (isMusicPlaying) {
            backgroundMusic.currentTime = 0;
            backgroundMusic.play();
        }
    });
    
    // จัดการเมื่อเกิดข้อผิดพลาด
    backgroundMusic.addEventListener('error', function(e) {
        console.error('เกิดข้อผิดพลาดในการเล่นเพลง:', e);
        isMusicPlaying = false;
        updateMusicButton();
        showMusicNotification('❌ ไม่สามารถเล่นเพลงได้ กรุณาตรวจสอบไฟล์');
    });
    
    // พยายามเล่นเพลงอัตโนมัติ
    setTimeout(() => {
        if (backgroundMusic && !isMusicPlaying) {
            backgroundMusic.play().catch((error) => {
                console.log('ไม่สามารถเล่นเพลงอัตโนมัติได้:', error);
                showMusicNotification('💡 กดปุ่มเพื่อเล่นเพลง');
            });
        }
    }, 1000);
    
    console.log('เพลงพื้นหลังพร้อมใช้งาน');
}

// อัปเดตปุ่มเพลง
function updateMusicButton() {
    const button = document.querySelector('.music-btn');
    if (button) {
        if (isMusicPlaying) {
            button.innerHTML = '🔇 หยุดเพลง 🔇';
        } else {
            button.innerHTML = '🎵 เปิดเพลง 🎵';
        }
    }
}

// สร้างเอฟเฟกต์ confetti
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = '50%';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            // ลบ confetti หลังจาก 3 วินาที
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 10);
    }
    
    // เพิ่ม CSS สำหรับ confetti animation
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(-100vh) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    playCelebrationSound();
}

// สร้างเอฟเฟกต์หัวใจระเบิด
function createHeartBurst() {
    const card = document.querySelector('.birthday-card');
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // สร้างหัวใจรอบรูปภาพ
    const girlImage = document.querySelector('.girl-image');
    if (girlImage) {
        const imageRect = girlImage.getBoundingClientRect();
        const imageCenterX = imageRect.left + imageRect.width / 2;
        const imageCenterY = imageRect.top + imageRect.height / 2;
        
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = imageCenterX + 'px';
            heart.style.top = imageCenterY + 'px';
            heart.style.fontSize = '18px';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `heartBurst 2s ease-out forwards`;
            heart.style.animationDelay = Math.random() * 0.8 + 's';
            
            document.body.appendChild(heart);
            
            // ลบหัวใจหลังจาก 2 วินาที
            setTimeout(() => {
                heart.remove();
            }, 2500);
        }
    }
    
    // สร้างหัวใจรอบการ์ด
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '16px';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `heartBurst 1.5s ease-out forwards`;
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        
        document.body.appendChild(heart);
        
        // ลบหัวใจหลังจาก 1.5 วินาที
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
    
    // เพิ่ม CSS สำหรับ heart burst animation
    if (!document.getElementById('heart-burst-style')) {
        const style = document.createElement('style');
        style.id = 'heart-burst-style';
        style.textContent = `
            @keyframes heartBurst {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(1) rotate(360deg) translate(${Math.random() * 300 - 150}px, ${Math.random() * 300 - 150}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // สร้างเอฟเฟกต์พิเศษสำหรับรูปภาพ
    createImageSpecialEffect();
}

// สร้างเอฟเฟกต์พิเศษสำหรับรูปภาพ
function createImageSpecialEffect() {
    const girlImage = document.querySelector('.girl-image');
    if (girlImage) {
        // เพิ่มคลาสพิเศษเพื่อเรียกใช้เอฟเฟกต์
        girlImage.classList.add('special-glow');
        
        // สร้างประกายไฟรอบรูปภาพ
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.fontSize = '1.2rem';
                sparkle.style.zIndex = '9999';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.animation = 'sparkleAround 2s ease-out forwards';
                
                // วางประกายไฟรอบรูปภาพเป็นวงกลม
                const angle = (i * 30) * Math.PI / 180;
                const radius = 80;
                const imageRect = girlImage.getBoundingClientRect();
                const centerX = imageRect.left + imageRect.width / 2;
                const centerY = imageRect.top + imageRect.height / 2;
                
                sparkle.style.left = (centerX + Math.cos(angle) * radius) + 'px';
                sparkle.style.top = (centerY + Math.sin(angle) * radius) + 'px';
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 2000);
            }, i * 100);
        }
        
        // ลบคลาสพิเศษหลังจาก 3 วินาที
        setTimeout(() => {
            girlImage.classList.remove('special-glow');
        }, 3000);
    }
    
    // เพิ่ม CSS สำหรับเอฟเฟกต์พิเศษ
    if (!document.getElementById('image-special-style')) {
        const style = document.createElement('style');
        style.id = 'image-special-style';
        style.textContent = `
            .special-glow {
                animation: specialGlow 0.5s ease-in-out infinite alternate !important;
                box-shadow: 0 0 50px rgba(255, 107, 107, 0.8) !important;
            }
            
            @keyframes specialGlow {
                0% {
                    filter: brightness(1) saturate(1);
                }
                100% {
                    filter: brightness(1.2) saturate(1.3);
                }
            }
            
            @keyframes sparkleAround {
                0% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.5) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// สร้างเอฟเฟกต์เมื่อ hover ที่รูปภาพ
function createHoverEffect() {
    const girlImage = document.querySelector('.girl-image');
    if (girlImage) {
        // สร้างหัวใจเล็กๆ รอบรูปภาพ
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💕';
                heart.style.position = 'fixed';
                heart.style.fontSize = '12px';
                heart.style.zIndex = '9999';
                heart.style.pointerEvents = 'none';
                heart.style.animation = 'hoverHeart 1s ease-out forwards';
                
                // วางหัวใจรอบรูปภาพ
                const angle = (i * 45) * Math.PI / 180;
                const radius = 70;
                const imageRect = girlImage.getBoundingClientRect();
                const centerX = imageRect.left + imageRect.width / 2;
                const centerY = imageRect.top + imageRect.height / 2;
                
                heart.style.left = (centerX + Math.cos(angle) * radius) + 'px';
                heart.style.top = (centerY + Math.sin(angle) * radius) + 'px';
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 1000);
            }, i * 50);
        }
        
        // เพิ่ม CSS สำหรับ hover effect
        if (!document.getElementById('hover-effect-style')) {
            const style = document.createElement('style');
            style.id = 'hover-effect-style';
            style.textContent = `
                @keyframes hoverHeart {
                    0% {
                        opacity: 0;
                        transform: scale(0) rotate(0deg);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.2) rotate(180deg);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0.5) rotate(360deg);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// สร้างเอฟเฟกต์พิเศษสำหรับสติ๊กเกอร์
function createStickerEffect() {
    const stickerImage = document.querySelector('.sticker-image');
    if (stickerImage) {
        // สร้างเอฟเฟกต์พิเศษสำหรับสติ๊กเกอร์
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.fontSize = '12px';
                sparkle.style.zIndex = '9999';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.animation = 'stickerSparkle 1.2s ease-out forwards';
                
                // วางประกายไฟรอบสติ๊กเกอร์
                const angle = (i * 45) * Math.PI / 180;
                const radius = 50;
                const imageRect = stickerImage.getBoundingClientRect();
                const centerX = imageRect.left + imageRect.width / 2;
                const centerY = imageRect.top + imageRect.height / 2;
                
                sparkle.style.left = (centerX + Math.cos(angle) * radius) + 'px';
                sparkle.style.top = (centerY + Math.sin(angle) * radius) + 'px';
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 1200);
            }, i * 60);
        }
        
        // เพิ่ม CSS สำหรับ sticker sparkle animation
        if (!document.getElementById('sticker-sparkle-style')) {
            const style = document.createElement('style');
            style.id = 'sticker-sparkle-style';
            style.textContent = `
                @keyframes stickerSparkle {
                    0% {
                        opacity: 0;
                        transform: scale(0) rotate(0deg);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.2) rotate(180deg);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0.5) rotate(360deg);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// สร้างเอฟเฟกต์ต้อนรับ
function createWelcomeEffect() {
    const welcomeText = document.createElement('div');
    welcomeText.innerHTML = '🎉 ยินดีต้อนรับสู่วันเกิดของเธอ! 🎉';
    welcomeText.style.position = 'fixed';
    welcomeText.style.top = '50%';
    welcomeText.style.left = '50%';
    welcomeText.style.transform = 'translate(-50%, -50%)';
    welcomeText.style.fontSize = '2rem';
    welcomeText.style.fontWeight = 'bold';
    welcomeText.style.color = '#fff';
    welcomeText.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
    welcomeText.style.zIndex = '9999';
    welcomeText.style.animation = 'welcomeFade 3s ease-in-out forwards';
    welcomeText.style.pointerEvents = 'none';
    
    document.body.appendChild(welcomeText);
    
    // ลบข้อความต้อนรับหลังจาก 3 วินาที
    setTimeout(() => {
        welcomeText.remove();
    }, 3000);
    
    // เพิ่ม CSS สำหรับ welcome animation
    if (!document.getElementById('welcome-style')) {
        const style = document.createElement('style');
        style.id = 'welcome-style';
        style.textContent = `
            @keyframes welcomeFade {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                50% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// สร้างเอฟเฟกต์สุ่ม
function createRandomEffect() {
    const effects = ['createFloatingEmoji', 'createRainbowText', 'createSparkleEffect'];
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    
    if (Math.random() < 0.3) { // 30% โอกาสที่จะเกิดเอฟเฟกต์
        eval(randomEffect + '()');
    }
}

// สร้างอีโมจิลอย
function createFloatingEmoji() {
    const emojis = ['🎈', '🎂', '🎉', '🎊', '💖', '💕', '✨', '🌟'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    const floatingEmoji = document.createElement('div');
    floatingEmoji.innerHTML = emoji;
    floatingEmoji.style.position = 'fixed';
    floatingEmoji.style.left = Math.random() * window.innerWidth + 'px';
    floatingEmoji.style.top = '100vh';
    floatingEmoji.style.fontSize = '2rem';
    floatingEmoji.style.zIndex = '9999';
    floatingEmoji.style.pointerEvents = 'none';
    floatingEmoji.style.animation = 'floatUp 4s ease-out forwards';
    
    document.body.appendChild(floatingEmoji);
    
    setTimeout(() => {
        floatingEmoji.remove();
    }, 4000);
}

// สร้างข้อความสีรุ้ง
function createRainbowText() {
    const messages = ['มีความสุขมากๆ!', 'สุขสันต์วันเกิด!', 'รักเธอมาก!', 'ขอให้สมหวัง!'];
    const message = messages[Math.floor(Math.random() * messages.length)];
    
    const rainbowText = document.createElement('div');
    rainbowText.innerHTML = message;
    rainbowText.style.position = 'fixed';
    rainbowText.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    rainbowText.style.left = Math.random() * (window.innerWidth - 200) + 'px';
    rainbowText.style.fontSize = '1.5rem';
    rainbowText.style.fontWeight = 'bold';
    rainbowText.style.zIndex = '9999';
    rainbowText.style.pointerEvents = 'none';
    rainbowText.style.animation = 'rainbowText 2s ease-in-out forwards';
    
    document.body.appendChild(rainbowText);
    
    setTimeout(() => {
        rainbowText.remove();
    }, 2000);
    
    // เพิ่ม CSS สำหรับ rainbow text
    if (!document.getElementById('rainbow-text-style')) {
        const style = document.createElement('style');
        style.id = 'rainbow-text-style';
        style.textContent = `
            @keyframes rainbowText {
                0% {
                    opacity: 0;
                    transform: scale(0.5);
                    filter: hue-rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.2);
                    filter: hue-rotate(180deg);
                }
                100% {
                    opacity: 0;
                    transform: scale(1);
                    filter: hue-rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// สร้างเอฟเฟกต์ประกายไฟ
function createSparkleEffect() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.zIndex = '9999';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkleTwinkle 1s ease-in-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }, i * 100);
    }
    
    // เพิ่ม CSS สำหรับ sparkle animation
    if (!document.getElementById('sparkle-style')) {
        const style = document.createElement('style');
        style.id = 'sparkle-style';
        style.textContent = `
            @keyframes sparkleTwinkle {
                0%, 100% {
                    opacity: 0;
                    transform: scale(0) rotate(0deg);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.5) rotate(180deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// เปิด/ปิดเพลง
function toggleMusic() {
    if (!backgroundMusic) {
        showMusicNotification('❌ ไม่พบไฟล์เพลง');
        return;
    }
    
    if (isMusicPlaying) {
        // หยุดเพลง
        backgroundMusic.pause();
    } else {
        // เล่นเพลง
        backgroundMusic.play().catch((error) => {
            console.error('ไม่สามารถเล่นเพลงได้:', error);
            showMusicNotification('❌ ไม่สามารถเล่นเพลงได้ กรุณาตรวจสอบไฟล์');
            // ใช้เพลงแบบเดิมเป็น fallback
            createBirthdayMusic();
        });
    }
}

// แสดงข้อความแจ้งเตือนเพลง
function showMusicNotification(message) {
    const notification = document.createElement('div');
    notification.innerHTML = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '10px';
    notification.style.fontSize = '1rem';
    notification.style.fontWeight = 'bold';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.5s ease-out forwards';
    notification.style.pointerEvents = 'none';
    
    document.body.appendChild(notification);
    
    // ลบข้อความหลังจาก 3 วินาที
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
    
    // เพิ่ม CSS สำหรับ slide animation
    if (!document.getElementById('slide-animation-style')) {
        const style = document.createElement('style');
        style.id = 'slide-animation-style';
        style.textContent = `
            @keyframes slideIn {
                0% {
                    transform: translateX(100%);
                    opacity: 0;
                }
                100% {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                0% {
                    transform: translateX(0);
                    opacity: 1;
                }
                100% {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ฟังก์ชันสำหรับจัดการไฟล์เพลง
function checkMusicFile() {
    if (backgroundMusic) {
        backgroundMusic.addEventListener('loadstart', function() {
            console.log('เริ่มโหลดไฟล์เพลง...');
        });
        
        backgroundMusic.addEventListener('canplay', function() {
            console.log('ไฟล์เพลงพร้อมเล่น');
        });
        
        backgroundMusic.addEventListener('error', function(e) {
            console.error('ไม่พบไฟล์เพลง:', e);
            showMusicNotification('❌ ไม่พบไฟล์เพลง กรุณาตรวจสอบเส้นทางไฟล์');
        });
    }
}

// สร้างเพลงวันเกิดด้วย Web Audio API
function createBirthdayMusic() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // โน้ตเพลง Happy Birthday (C4, C4, D5, C5, F4, E4)
    const notes = [
        {freq: 261.63, duration: 0.5}, // C4
        {freq: 261.63, duration: 0.5}, // C4
        {freq: 293.66, duration: 1.0}, // D4
        {freq: 261.63, duration: 1.0}, // C4
        {freq: 349.23, duration: 1.0}, // F4
        {freq: 329.63, duration: 1.5}, // E4
    ];
    
    let currentTime = audioContext.currentTime;
    
    notes.forEach((note, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(note.freq, currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
        
        oscillator.start(currentTime);
        oscillator.stop(currentTime + note.duration);
        
        currentTime += note.duration + 0.1;
    });
    
    // ทำซ้ำทุก 4 วินาที
    setTimeout(() => {
        if (isMusicPlaying) {
            createBirthdayMusic();
        }
    }, 4000);
}

// เสียงคลิก
function playClickSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// เสียงฉลอง
function playCelebrationSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // สร้างเสียงฉลองแบบง่าย
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(440 + i * 100, audioContext.currentTime);
            oscillator.type = 'square';
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }, i * 50);
    }
}

// เพิ่มเอฟเฟกต์เมื่อเลื่อนเมาส์
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.02) { // 2% โอกาส
        createMouseTrail(e.clientX, e.clientY);
    }
});

function createMouseTrail(x, y) {
    const trail = document.createElement('div');
    trail.innerHTML = '💫';
    trail.style.position = 'fixed';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    trail.style.fontSize = '1rem';
    trail.style.zIndex = '9999';
    trail.style.pointerEvents = 'none';
    trail.style.animation = 'mouseTrail 1s ease-out forwards';
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 1000);
    
    // เพิ่ม CSS สำหรับ mouse trail
    if (!document.getElementById('mouse-trail-style')) {
        const style = document.createElement('style');
        style.id = 'mouse-trail-style';
        style.textContent = `
            @keyframes mouseTrail {
                0% {
                    opacity: 1;
                    transform: scale(1);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.5) translateY(-20px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}
