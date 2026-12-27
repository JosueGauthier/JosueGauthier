// Dot that follows the mouse cursor. Only on large screens with a mouse.
const trailer = document.getElementById("trailer");

if (trailer && window.innerWidth > 850 && window.matchMedia("(hover: hover)").matches) {

    const animateTrailer = (e, interacting) => {
        const x = e.clientX - trailer.offsetWidth - 10;
        const y = e.clientY - trailer.offsetHeight - 10;
        const offSetCorrection = 15;

        const keyframes = {
            transform: `translate(
                  ${interacting ? x + offSetCorrection : x}px,
                  ${interacting ? y + offSetCorrection : y}px)
                  scale(${interacting ? 5 : 1})`,
        };

        trailer.animate(keyframes, {
            duration: interacting ? 500 : 1000,
            fill: "forwards"
        });
    };

    window.addEventListener("mousemove", (e) => {
        const interacting = e.target.closest(".interactable") !== null;
        animateTrailer(e, interacting);
    });
}
