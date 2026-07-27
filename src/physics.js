export function initPhysics() {
  const canvas = document.getElementById('physics-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  let mouse = { x: null, y: null, active: false };

  // Set particle counts depending on width
  let maxParticles = width < 768 ? 8 : 18;

  const imageSources = [
    { src: '/drumstick.png', scale: 0.16 },
    { src: '/whole_chicken.png', scale: 0.14 },
    { src: '/chicken_cubes.png', scale: 0.15 },
    { src: '/delivery_scooter.png', scale: 0.12 }
  ];

  // Load images
  let loadedImagesCount = 0;
  const loadedImages = [];
  
  imageSources.forEach((source) => {
    const img = new Image();
    img.src = source.src;
    img.onload = () => {
      loadedImages.push({ img, scale: source.scale });
      loadedImagesCount++;
    };
    img.onerror = () => {
      console.warn(`Failed to load image asset: ${source.src}, falling back to geometric shapes`);
    };
  });

  const particles = [];

  class Particle {
    constructor(isInitial = false) {
      this.reset(isInitial);
    }

    reset(isInitial = false) {
      this.width = canvas.width;
      this.height = canvas.height;
      
      this.x = Math.random() * this.width;
      // If initial spawn, scatter across full screen height.
      // Otherwise, spawn at the bottom of the screen (floating upwards).
      this.y = isInitial ? Math.random() * this.height : this.height + 100;
      
      this.depth = 0.4 + Math.random() * 0.6; // depth factor (0.4 = far, 1.0 = close)
      this.size = (30 + Math.random() * 40) * this.depth;
      
      // Gentle floating velocities
      this.vx = (Math.random() - 0.5) * 0.3 * this.depth;
      this.vy = -(0.3 + Math.random() * 0.5) * this.depth; // move up
      
      this.angle = Math.random() * Math.PI * 2;
      this.vAngle = (Math.random() - 0.5) * 0.005;
      
      // Determine if image or geometric shape
      if (loadedImages.length > 0 && Math.random() < 0.7) {
        this.type = 'image';
        const imgObj = loadedImages[Math.floor(Math.random() * loadedImages.length)];
        this.img = imgObj.img;
        // Adjust size based on scale and depth
        this.size = (this.img.width * imgObj.scale) * this.depth;
      } else {
        this.type = 'shape';
        const shapes = ['circle', 'square', 'triangle'];
        this.shape = shapes[Math.floor(Math.random() * shapes.length)];
        // Pick Appetizing Accent colors (Crimson Red or Leaf Green with low alpha)
        this.color = Math.random() < 0.5 ? 'rgba(220, 38, 38, 0.18)' : 'rgba(22, 163, 74, 0.18)';
      }
    }

    update() {
      // Gentle constant upwards drift (anti-gravity buoyancy)
      this.vy -= 0.001 * this.depth;
      
      // Friction (damping)
      this.vx *= 0.98;
      this.vy *= 0.98;

      // Mouse repulsion
      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        
        // Repulsion range increases slightly for foreground particles
        const repulsionRange = 160 * this.depth;
        
        if (distance < repulsionRange) {
          const force = (repulsionRange - distance) / repulsionRange;
          // Calculate push vector (normalized)
          const angle = Math.atan2(dy, dx);
          // Apply acceleration (stronger repulsion for closer layers)
          const pushForce = force * 0.6 * this.depth;
          this.vx += Math.cos(angle) * pushForce;
          this.vy += Math.sin(angle) * pushForce;
        }
      }

      // Max velocity check
      const speed = Math.hypot(this.vx, this.vy);
      const maxSpeed = 2.5 * this.depth;
      if (speed > maxSpeed) {
        this.vx = (this.vx / speed) * maxSpeed;
        this.vy = (this.vy / speed) * maxSpeed;
      }

      // Apply movement
      this.x += this.vx;
      this.y += this.vy;
      this.angle += this.vAngle;

      // Wrap around bounds
      if (this.y < -this.size - 50) {
        this.reset(false);
      }
      if (this.x < -this.size - 50) {
        this.x = canvas.width + this.size + 40;
      }
      if (this.x > canvas.width + this.size + 50) {
        this.x = -this.size - 40;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);

      // Add a very subtle drop shadow for depth
      ctx.shadowColor = 'rgba(0, 0, 0, 0.05)';
      ctx.shadowBlur = 8 * this.depth;
      ctx.shadowOffsetX = 2 * this.depth;
      ctx.shadowOffsetY = 4 * this.depth;

      if (this.type === 'image' && this.img && this.img.complete) {
        ctx.drawImage(
          this.img, 
          -this.size / 2, 
          -this.size / 2, 
          this.size, 
          this.size
        );
      } else {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        if (this.shape === 'circle') {
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        } else if (this.shape === 'square') {
          ctx.rect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else if (this.shape === 'triangle') {
          ctx.moveTo(0, -this.size / 2);
          ctx.lineTo(this.size / 2, this.size / 2);
          ctx.lineTo(-this.size / 2, this.size / 2);
        }
        ctx.fill();
      }

      ctx.restore();
    }
  }

  function setupParticles() {
    particles.length = 0;
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle(true));
    }
  }

  // Handle resizing
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    maxParticles = width < 768 ? 8 : 18;
    setupParticles();
  });

  // Track mouse
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  window.addEventListener('mouseenter', () => {
    mouse.active = true;
  });

  // Mobile touch tracking
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
      mouse.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.active = false;
  });

  // Init particles
  setupParticles();

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Sort particles by depth to draw background items first (painter's algorithm)
    particles.sort((a, b) => a.depth - b.depth);

    // If images loaded after instantiation, randomly turn shapes into images
    if (loadedImages.length > 0) {
      particles.forEach(p => {
        if (p.type === 'shape' && Math.random() < 0.05) {
          p.type = 'image';
          const imgObj = loadedImages[Math.floor(Math.random() * loadedImages.length)];
          p.img = imgObj.img;
          p.size = (p.img.width * imgObj.scale) * p.depth;
        }
      });
    }

    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}
