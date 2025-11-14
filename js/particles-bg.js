window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 1000); // optional: remove from DOM after fade
  });

tsParticles.load("tsparticles", {
  fullScreen: { enable: false },
  background: { color: "#000000" },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: {
      value: 10,
      density: { enable: true, area: 800 }
    },
    color: {
      value: ["#a78bfa", "#7f5af0"], // ← Fixed: Array of colors
      animation: {
        enable: false
      }
    },
    shape: {
      type: "char",
      character: {
        value: "₿",
        font: "Verdana",
        style: "",
        weight: "bold"
      }
    },
    size: {
      value: 15,
      random: { enable: true, minimumValue: 12 }
    },
    opacity: {
      value: 0.7,
      random: true,
      animation: {
        enable: true,
        speed: 1.2,
        minimumValue: 0.3,
        sync: false
      }
    },
    links: {
      enable: true,
      distance: 130,
      color: "#7f5af0", // Optional: pick one matching theme color
      opacity: 0.3,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.1,
      direction: "none",
      random: false,
      straight: false,
      outModes: { default: "out" }
    }
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: ["grab", "repulse"]
      },
      onClick: {
        enable: true,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 130,
        links: { opacity: 0.4 }
      },
      repulse: {
        distance: 100,
        duration: 0.4
      },
      push: {
        quantity: 2
      }
    }
  }
});
