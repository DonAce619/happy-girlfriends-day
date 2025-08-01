document.addEventListener('DOMContentLoaded', function() {
    const envelopeContainer = document.getElementById('envelopeContainer');
    const letter = document.getElementById('letter');
    const messagePopup = document.getElementById('messagePopup');
    const closeBtn = document.getElementById('closeBtn');
    const instructions = document.getElementById('instructions');
    const backgroundMusic = document.getElementById('backgroundMusic');

    let envelopeOpened = false;
    let letterClicked = false;
    let musicStarted = false;

    // Start background music on first user interaction
    function startBackgroundMusic() {
        if (!musicStarted && backgroundMusic) {
            backgroundMusic.volume = 0.3; // Set to 30% volume for gentle background
            backgroundMusic.play().then(() => {
                musicStarted = true;
                console.log('Background music started');
            }).catch(e => {
                console.log('Could not start background music:', e);
            });
        }
    }

    // Envelope click handler
    envelopeContainer.addEventListener('click', function(e) {
        startBackgroundMusic(); // Start music on first interaction
        if (!envelopeOpened) {
            openEnvelope();
            // Start romantic floating elements immediately when envelope is opened
            createRomanticElements();
        }
    });

    // Letter click handler
    letter.addEventListener('click', function(e) {
        e.stopPropagation();
        if (envelopeOpened && !letterClicked) {
            showMessage();
        }
    });

    // Close button handler
    closeBtn.addEventListener('click', function() {
        hideMessage();
    });

    // Close popup when clicking outside
    messagePopup.addEventListener('click', function(e) {
        if (e.target === messagePopup) {
            hideMessage();
        }
    });

    // Escape key to close popup
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && messagePopup.classList.contains('show')) {
            hideMessage();
        }
    });

    function openEnvelope() {
        envelopeOpened = true;
        envelopeContainer.classList.add('envelope-opened');
        instructions.classList.add('hidden');
        
        setTimeout(() => {
            instructions.innerHTML = '<p>Click the letter to read your message! 💌</p>';
            instructions.classList.remove('hidden');
        }, 1000);
    }

    function showMessage() {
        letterClicked = true;
        instructions.classList.add('hidden');
        messagePopup.classList.add('show');
        
        // Music should already be playing, but ensure it continues
        startBackgroundMusic();
        
        addTypingEffect();
    }

    function hideMessage() {
        messagePopup.classList.remove('show');
        
        // Keep background music playing when message is closed
        // Don't pause the music - let it continue for the romantic atmosphere
        
        setTimeout(() => {
            letterClicked = false;
            instructions.innerHTML = '<p>Click the letter again! 💌</p>';
            instructions.classList.remove('hidden');
        }, 500);
    }

    function addTypingEffect() {
        const paragraphs = document.querySelectorAll('.message-text p');
        
        paragraphs.forEach(p => {
            p.style.opacity = '0';
            p.style.transform = 'translateY(30px)';
        });
        
        paragraphs.forEach((p, index) => {
            setTimeout(() => {
                p.style.transition = 'all 5s cubic-bezier(0.23, 1, 0.32, 1)';
                p.style.opacity = '1';
                p.style.transform = 'translateY(0)';
            }, index * 1400);
        });
    }

    // Create romantic floating elements
    function createRomanticElements() {
        const floatingContainer = document.getElementById('floatingElements');
        
        // Create ultra-smooth romantic light particles
        function createLightParticle() {
            const particle = document.createElement('div');
            particle.className = 'light-particle';
            
            // Enhanced smooth animation properties
            particle.style.animationDelay = Math.random() * 3 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's'; // Slower, more graceful
            
            // Smooth spawn positions across entire background
            const spawnPosition = Math.random();
            if (spawnPosition < 0.25) {
                // Spawn from bottom - gentle upward drift
                particle.style.left = Math.random() * 100 + '%';
                particle.style.bottom = '-15px';
            } else if (spawnPosition < 0.5) {
                // Spawn from left side - smooth horizontal drift
                particle.style.left = '-15px';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.bottom = 'auto';
            } else if (spawnPosition < 0.75) {
                // Spawn from right side - gentle cross drift
                particle.style.left = '115%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.bottom = 'auto';
            } else {
                // Spawn from top - soft downward float
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = '-15px';
                particle.style.bottom = 'auto';
            }
            
            floatingContainer.appendChild(particle);
            
            // Remove particle after animation completes
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 20000);
        }
        
        // Generate ultra-smooth light particles at optimal romantic intervals
        setInterval(createLightParticle, 800); // Primary gentle stream
        setInterval(createLightParticle, 1200); // Secondary flowing stream
        setInterval(createLightParticle, 1600); // Tertiary graceful stream
        setInterval(createLightParticle, 2000); // Quaternary elegant stream
        setInterval(createLightParticle, 2400); // Quintary dreamy stream
        setInterval(createLightParticle, 2800); // Sextary romantic stream
        
        // Create immediate gentle burst of light particles for instant romantic atmosphere
        createLightParticle();
        setTimeout(createLightParticle, 300);
        setTimeout(createLightParticle, 700);
        setTimeout(createLightParticle, 1100);
        setTimeout(createLightParticle, 1500);
        setTimeout(createLightParticle, 1900);
        setTimeout(createLightParticle, 2300);
        setTimeout(createLightParticle, 2700);
    }
});
