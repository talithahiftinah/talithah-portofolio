const sections = document.querySelectorAll(".content-section");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const sectionNameDisplay = document.getElementById("sectionName");

// Nama-nama bagian untuk ditampilkan di tombol
const sectionNames = ["Tentang", "Pendidikan", "Pengalaman", "Kemampuan", "Kontak"];
let currentSectionIndex = 0;

function updateNavigation() {
    sectionNameDisplay.innerText = sectionNames[currentSectionIndex];
    
    // Sembunyikan Back jika di halaman pertama
    prevBtn.style.visibility = currentSectionIndex === 0 ? "hidden" : "visible";
    
    // Ganti teks Next jika sudah di akhir
    nextBtn.innerText = currentSectionIndex === sections.length - 1 ? "Top ↑" : "Next ↓";
}

nextBtn.addEventListener("click", () => {
    if (currentSectionIndex < sections.length - 1) {
        currentSectionIndex++;
    } else {
        currentSectionIndex = 0; // Kembali ke paling atas
    }
    
    // Scroll ke section tujuan
    sections[currentSectionIndex].scrollIntoView({ behavior: "smooth" });
    updateNavigation();
});

prevBtn.addEventListener("click", () => {
    if (currentSectionIndex > 0) {
        currentSectionIndex--;
        sections[currentSectionIndex].scrollIntoView({ behavior: "smooth" });
        updateNavigation();
    }
});

// Deteksi scroll manual untuk mengupdate teks di navigasi
window.addEventListener("scroll", () => {
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= 300) {
            currentSectionIndex = index;
            updateNavigation();
        }
    });
});

// Jalankan inisialisasi awal
updateNavigation();