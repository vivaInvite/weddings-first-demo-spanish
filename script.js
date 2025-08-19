document.addEventListener("DOMContentLoaded", function() {
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;

        if (card.classList.contains('slide-left')) {
          card.classList.add('animate-left');
        } else if (card.classList.contains('slide-right')) {
          card.classList.add('animate-right');
        } else if (card.classList.contains('fade')) {
          card.classList.add('animate-fade');
        }

        observer.unobserve(card); // solo animar una vez
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));

});




