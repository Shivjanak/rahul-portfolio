document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Video Play on Hover
  const videos = document.querySelectorAll('.glass-video');
  
  videos.forEach(video => {
    video.addEventListener('mouseenter', () => {
      video.play().catch(e => console.log("Autoplay prevented", e));
    });
    
    video.addEventListener('mouseleave', () => {
      video.pause();
    });
  });
});
