document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector('.hero');
    const orbs = document.querySelectorAll('.glow-orb');
    
    // Slight parallax effect for premium interactivity
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 60;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 60;
        
        if (heroSection) {
            heroSection.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
        }

        orbs.forEach((orb, index) => {
            const orbXAxis = (window.innerWidth / 2 - e.pageX) / (30 * (index + 1));
            const orbYAxis = (window.innerHeight / 2 - e.pageY) / (30 * (index + 1));
            orb.style.transform = `translate(${orbXAxis}px, ${orbYAxis}px)`;
        });
    });
});
