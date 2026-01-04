const images = [
  "images/1-18.png",
  "images/Property 1=1.png",
  "images/Property 1=2.png",
  "images/Property 1=3.png",
  "images/Property 1=4.png",
  "images/Property 1=5.png",
  "images/Property 1=6.png",
  "images/Property 1=7.png",
  "images/Property 1=8.png",
  "images/Property 1=9.png",
  "images/Property 1=Variant22.png",
  "images/Property 1=Variant23.png",
  "images/Property 1=Variant24.png",
  "images/Property 1=Variant25.png",
  "images/Property 1=Variant26.png",
  "images/Property 1=Variant27.png",
  "images/Property 1=Variant16.png",
  "images/Property 1=Variant17.png",
  "images/Property 1=Variant18.png",
  "images/Property 1=Variant19.png",
  "images/Property 1=Variant20.png",
  "images/Property 1=Variant21.png",
  "images/Property 1=Variant22-1.png",
  "images/Property 1=Variant23-1.png",
  "images/Property 1=Variant24-1.png",
  "images/Property 1=Variant25-1.png",

  "images/Property 1=Variant26-1.png",
];

let currentIndex = 0;
const carImage = document.getElementById("carImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateImage(index) {
  carImage.style.opacity = 0;

  setTimeout(() => {
    carImage.src = images[index];
    carImage.style.opacity = 1;
  }, 150);
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage(currentIndex);
});

const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// 3. Klaviatura ilə idarəetmə (Ox işarələri)
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});

// İlkin şəkli yüklə
updateImage(currentIndex);

// 4. Touch İdarəetməsi (Mobil üçün)
let startX = 0;

carImage.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

carImage.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    nextBtn.click(); // Sağ sürüş
  } else if (endX - startX > 50) {
    prevBtn.click(); // Sol sürüş
  }
});

//musiqi elave etmeyte calisiram


const audio = document.getElementById("bgMusic");
audio.volume = 0.5;


function playMusic() {
    audio.play().then(() => {
    
        document.removeEventListener('click', playMusic);
        document.removeEventListener('touchstart', playMusic);
    }).catch(error => {
 
        console.log("Avto başlama əngəlləndi, klikləməyini gözləyirəm...");
    });
}


window.addEventListener('load', playMusic);


document.addEventListener('click', playMusic);
document.addEventListener('touchstart', playMusic);