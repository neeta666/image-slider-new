const slides = document.querySelectorAll('.slides img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dots = document.querySelectorAll('.dot');

const newsHeading = document.getElementById('news-heading');
const newsText = document.getElementById('news-text');

// Data array for 5 headings and blurbs
const newsData = [
  {
    heading: "Shubhanshu Shukla's Axiom-4 space mission to lift off tomorrow",
    text: "The Axiom-4 mission, which is set to carry the IAF pilot Group Captain Shubhanshu Shukla to the ISS, is scheduled to launch on June 25 at 12:01 pm IST, NASA said. The mission was originally scheduled for May 29."
  },
  {
    heading: "'Namaskar from space', says Shubhanshu Shukla in live video call from spacecraft",
    text: "Astronaut Shubhanshu Shukla, who was launched into space as part of Axiom-4 mission, said in a live telecast from spacecraft, 'Namaskar from space.' The Dragon spacecraft is set for docking at ISS today."
  },
  {
    heading: "ISS team with Shubhanshu studying cancer cells in microgravity",
    text: "The Axiom-4 mission crew, including Indian astronaut Shubhanshu Shukla, is engaged in a series of experiments aimed at advancing medicine, agriculture and space science. Among the key investigations is the 'Cancer in LEO-3' study."
  },
  {
    heading: "Who is Shubhanshu Shukla, Lucknow's IAF pilot in Axiom-4 mission?",
    text: "With the successful launch of the Axiom-4 mission, astronaut and IAF Group Captain Shubhanshu Shukla has made headlines. A native of Lucknow, he completed his military training and earned a Bsc in Computer Science from NDA Khadakwasla, Pune in 2005."
  },
  {
    heading: "1st pic shows Shubhanshu Shukla upon his return to earth after 18-day stay in space",
    text: "The first pictures of astronaut Group Captain Shubhanshu Shukla, who returned to Earth on Tuesday after spending 18 days in space, have emerged online. Shukla stepped out of SpaceX's Grace capsule at 3:50 pm (IST), minutes after its successful splashdown off California coast."
  }
];

let currentIndex = 0;
const totalSlides = slides.length;

function showSlide(index) {
  if (index >= totalSlides) index = 0;
  if (index < 0) index = totalSlides - 1;
  currentIndex = index;

  slides.forEach(img => img.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[currentIndex].classList.add('active');
  dots[currentIndex].classList.add('active');

  newsHeading.textContent = newsData[currentIndex].heading;
  newsText.textContent = newsData[currentIndex].text;
}

prevBtn.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

nextBtn.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    const idx = parseInt(e.target.getAttribute('data-slide'));
    showSlide(idx);
  });
});

// Auto-slide every 5 seconds
let autoSlideInterval = setInterval(() => {
  showSlide(currentIndex + 1);
}, 5000);

// Pause auto slide on hover
const slider = document.querySelector('.slider');
slider.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
slider.addEventListener('mouseleave', () => {
  autoSlideInterval = setInterval(() => {
    showSlide(currentIndex + 1);
  }, 5000);
});

// Initialize
showSlide(currentIndex);
