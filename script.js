document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playBtn');
    const waveform = document.getElementById('waveform');
    const introSection = document.getElementById('intro');
    const mainContent = document.getElementById('mainContent');
    const app = document.getElementById('app');
    const bgAudio = document.getElementById('bgAudio');
    const themeAudio = document.getElementById('themeAudio');
    const successAudio = document.getElementById('successAudio');
    
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    const cringeRevealBtn = document.getElementById('cringeRevealBtn');
    const cringeKavithaiText = document.getElementById('cringeKavithaiText');
    
    const realRevealBtn = document.getElementById('realRevealBtn');
    const realKavithaiText = document.getElementById('realKavithaiText');
    
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const successScreen = document.getElementById('successScreen');
    
    // Ensure smooth scrolling where needed, hide scrollbar initially
    document.body.style.overflow = 'hidden';

    // 1. Audio Play & Transition Logic
    playBtn.addEventListener('click', () => {
        playBtn.classList.add('hidden');
        waveform.classList.remove('hidden');
        
        // Attempt to play custom audio
        const playPromise = bgAudio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Audio is playing successfully
            }).catch(error => {
                console.warn("Audio playback prevented or failed:", error);
                // Fallback: forcefully transition to the love theme if audio fails immediately
                transitionToLoveTheme();
            });
        }
        
        // Transition when audio ends naturally
        bgAudio.onended = () => {
            transitionToLoveTheme();
        };

        // Fallback fail-safe: if the user's audio is missing or invalid, trigger after 4s
        setTimeout(() => {
            if (bgAudio.paused || bgAudio.currentTime === 0 || bgAudio.readyState === 0) {
                 transitionToLoveTheme();
            }
        }, 4000);
    });

    let themeTransitionTriggered = false;

    function transitionToLoveTheme() {
        if(themeTransitionTriggered) return;
        themeTransitionTriggered = true;

        // Fade out intro section
        introSection.style.opacity = '0';
        
        setTimeout(() => {
            introSection.classList.add('hidden');
            
            // Switch body classes for background gradient / colors
            document.body.style.backgroundColor = '#150209'; // Fallback raw color
            app.classList.remove('theme-blue');
            app.classList.add('theme-love');
            
            // Spawn some background love particles
            createParticles();

            // Unlock scrolling
            document.body.style.overflow = 'auto';
            document.body.style.overflowX = 'hidden';
            
            // Un-hide the main content (which triggers CSS fade/slide up)
            mainContent.classList.remove('hidden');
            
            // Play Love Theme Background Audio
            themeAudio.play().catch(e => console.log('Theme Audio not played:', e));

            // Set Yes button to pulse softly after appearing
            setTimeout(() => {
                yesBtn.classList.add('growing');
            }, 1800);
            
        }, 1500); // Wait for the 1.5s CSS transition of the intro section to fade out
    }

    // 2. Accordion Interaction
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all others
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            
            // Toggle clicked
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 3. Fun Section Kavithai Reveal
    cringeRevealBtn.addEventListener('click', () => {
        cringeRevealBtn.style.display = 'none';
        cringeKavithaiText.classList.remove('hidden');
    });

    realRevealBtn.addEventListener('click', () => {
        realRevealBtn.style.display = 'none';
        realKavithaiText.classList.remove('hidden');
    });

    // 4. "No" Button Dodging Logic
    const noButtonBox = document.getElementById('noButtonBox');
    const dodgeButton = (e) => {
        e.preventDefault(); // prevent touch tap or weird behaviors
        
        const boxRect = noButtonBox.getBoundingClientRect();
        const noRect = noBtn.getBoundingClientRect();
        
        // Ensure button can move within the box safely
        const maxX = Math.max(0, boxRect.width - noRect.width);
        const maxY = Math.max(0, boxRect.height - noRect.height);
        
        let targetX = Math.random() * maxX;
        let targetY = Math.random() * maxY;
        
        if (noBtn.style.position !== 'absolute') {
            noBtn.style.position = 'absolute';
        }
        
        requestAnimationFrame(() => {
            noBtn.style.transition = 'top 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), left 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            noBtn.style.left = targetX + 'px';
            noBtn.style.top = targetY + 'px';
        });
    };
    
    noBtn.addEventListener('mouseover', dodgeButton);
    // Bind touchstart for mobile users who might try to quickly tap it
    noBtn.addEventListener('touchstart', dodgeButton);
    noBtn.addEventListener('click', dodgeButton); // Just in case they click it fast enough

    // 5. "Yes" Button Logic (Success!)
    yesBtn.addEventListener('click', () => {
        // Disable scrollbar again
        document.body.style.overflow = 'hidden';
        
        // Fade in success overlay
        successScreen.classList.remove('hidden');
        
        // Play success/romantic bg audio
        bgAudio.pause(); // stop main audio if still playing
        themeAudio.pause(); // stop love theme audio
        successAudio.currentTime = 0;
        successAudio.play().catch(e => console.log('Success Audio not played:', e));
        
        // Execute Burst Animation
        createHeartBurst();
    });

    // Create floating light/glow particles in background
    function createParticles() {
        // We'll spawn around 30 particles spread randomly
        for(let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // random start params
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.width = Math.random() * 8 + 4 + 'px';
            particle.style.height = particle.style.width;
            
            // random animation timing
            particle.style.animationDuration = Math.random() * 10 + 8 + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            app.insertBefore(particle, mainContent); // behind content
        }
    }

    // Scroll Observer for dramatic "Marry Me?" reveal
    const marryMeText = document.getElementById('marryMeText');
    const finalSection = document.getElementById('finalSection');
    
    if (marryMeText && finalSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        marryMeText.classList.add('revealed');
                    }, 500); // 0.5s delay after scrolling into view
                    observer.unobserve(finalSection);
                }
            });
        }, { threshold: 0.4 });
        
        observer.observe(finalSection);
    }

    // Explosion of hearts for the finale
    function createHeartBurst() {
        for(let i=0; i<60; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-burst');
            
            // spawn from exact center
            heart.style.left = '50vw';
            heart.style.top = '50vh';
            
            // Scatter directions radially
            const angle = Math.random() * Math.PI * 2;
            const velocity = 150 + Math.random() * 500; // random power to scatter
            const tx = Math.cos(angle) * velocity + 'px';
            const ty = Math.sin(angle) * velocity + 'px';
            
            heart.style.setProperty('--tx', tx);
            heart.style.setProperty('--ty', ty);
            
            successScreen.appendChild(heart);
        }
    }
});
