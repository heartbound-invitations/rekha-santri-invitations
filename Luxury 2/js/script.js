/* ==========================================
   KODE INTERAKTIF SCRIPT.JS - LUXURY RED INVITATION
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {
    
    // KUNCI HALAMAN DI COVER SAAT PERTAMA KALI DIBUKA
    document.body.classList.add('locked');

    // 1. Fitur Mengambil Nama Tamu dari URL (Contoh: website.com/?to=Budi)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to');
    const guestNameElement = document.getElementById('guest-name');

    if (guestNameElement) {
        if (guestName) {
            guestNameElement.innerText = guestName.replace(/-/g, ' ');
        } else {
            guestNameElement.innerText = "Tamu Undangan";
        }
    }

    // 2. Fungsi Tombol Buka Undangan (Membuka Cover, Putar Musik & Auto-Scroll)
    const openBtn = document.getElementById('open-invitation');
    const eventDetails = document.getElementById('event-details');
    
    let isAutoScrolling = false;
    let scrollInterval = null;

    if (openBtn) {
        openBtn.addEventListener('click', function () {
            // Hilangkan kunci scroll pada body saat tombol diklik
            document.body.classList.remove('locked');
            
            // Putar musik saat dibuka
            const music = document.getElementById("bgMusic");
            const btn = document.getElementById("musicToggleBtn");
            if (music) {
                music.play().then(() => {
                    isPlaying = true;
                    if (btn) btn.classList.remove("music-paused");
                }).catch(e => console.log("Audio play error:", e));
            }
            
            // Jika ada section detail acara, tampilkan atau scroll ke sana
            if (eventDetails) {
                eventDetails.classList.add('is-visible');
                eventDetails.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
            }

            // Mulai auto-scroll perlahan setelah animasi gulir selesai
            setTimeout(function() {
                startAutoScroll();
            }, 600);
        });
    }

    // Fungsi untuk menjalankan auto-scroll perlahan
    function startAutoScroll() {
        if (isAutoScrolling) return;
        isAutoScrolling = true;

        const scrollSpeed = 1.2; 
        const scrollDelay = 20; 

        scrollInterval = setInterval(function() {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
                stopAutoScroll();
                return;
            }
            window.scrollBy(0, scrollSpeed);
        }, scrollDelay);
    }

    // Fungsi untuk menghentikan auto-scroll
    function stopAutoScroll() {
        if (isAutoScrolling) {
            isAutoScrolling = false;
            clearInterval(scrollInterval);
        }
    }

    // Menghentikan auto-scroll seketika jika pengguna menyentuh layar atau menggulir manual
    window.addEventListener('wheel', stopAutoScroll, { passive: true });
    window.addEventListener('touchstart', stopAutoScroll, { passive: true });
    window.addEventListener('touchmove', stopAutoScroll, { passive: true });
    window.addEventListener('keydown', function(e) {
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space'].includes(e.key)) {
            stopAutoScroll();
        }
    }, { passive: true });


    // ==========================================
    // INTERSECTION OBSERVER UNTUK ANIMASI MASUK
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.10 
    };

    const observer = new IntersectionObserver(function (entries, observerInstance) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observerInstance.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-content');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // FITUR WEDDING GIFT (SALIN REKENING & MODAL QRIS)
    // ==========================================
    window.copyText = function(text, buttonElement) {
        navigator.clipboard.writeText(text).then(() => {
            const originalHTML = buttonElement.innerHTML;
            buttonElement.innerText = "Berhasil Disalin!";
            buttonElement.style.backgroundColor = "#556B52";
            buttonElement.style.color = "#ffffff";
            
            setTimeout(() => {
                buttonElement.innerHTML = originalHTML;
                buttonElement.style.backgroundColor = "";
                buttonElement.style.color = "";
            }, 2000);
        }).catch(err => {
            console.log("Gagal menyalin teks: ", err);
        });
    };

    const qrisModal = document.getElementById("qrisModal");
    const openQrisModalBox = document.getElementById("openQrisModal");
    const btnLihatQris = document.getElementById("btnLihatQris");
    const closeQrisBtn = document.querySelector(".qris-close");

    function showQrisModal(e) {
        if (e) e.preventDefault();
        if (qrisModal) qrisModal.style.display = "flex";
    }

    if (openQrisModalBox) openQrisModalBox.addEventListener("click", showQrisModal);
    if (btnLihatQris) btnLihatQris.addEventListener("click", showQrisModal);

    if (closeQrisBtn && qrisModal) {
        closeQrisBtn.addEventListener("click", function() {
            qrisModal.style.display = "none";
        });
    }

    if (qrisModal) {
        qrisModal.addEventListener("click", function(e) {
            if (e.target === qrisModal) {
                qrisModal.style.display = "none";
            }
        });
    }

});

// ==========================================
// KONTROL AUDIO DENGAN PENANGANAN AMAN
// ==========================================

let isPlaying = false;

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const btn = document.getElementById("musicToggleBtn");
    
    if (!music) return;

    if (isPlaying) {
        music.pause();
        if (btn) btn.classList.add("music-paused");
        isPlaying = false;
    } else {
        music.play().then(() => {
            if (btn) btn.classList.remove("music-paused");
            isPlaying = true;
        }).catch(error => {
            console.log("Gagal memutar audio: ", error);
        });
    }
}

// --- FITUR HITUNG MUNDUR (COUNTDOWN) ---
const countDownDate = new Date("sep 27, 2026 00:00:00").getTime();

setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (document.getElementById("days")) {
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    }
}, 1000);

/* ==========================================
   FUNGSI TOMBOL SAVE THE DATE (GOOGLE CALENDAR)
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    const saveDateBtn = document.getElementById('save-date-btn');

    if (saveDateBtn) {
        saveDateBtn.addEventListener('click', function(e) {
            e.preventDefault();

            const title = "Pernikahan Rizky & Ananda";
            const details = "Merayakan resepsi pernikahan Rizky Pratama & Ananda Putri.";
            const location = "PT INTI (Persero), Bandung";
            
            const startTime = "20261212T020000Z";
            const endTime = "20261212T070000Z";

            const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

            window.open(googleCalendarUrl, '_blank');
        });
    }
});

// ==========================================
// INTERAKSI MODAL GALLERY LIGHTBOX
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("photoModal");
    const btn = document.getElementById("openModalBtn");
    const closeBtn = document.querySelector("#photoModal .modal-close");

    if (btn) {
        btn.addEventListener("click", function(e) {
            e.preventDefault();
            modal.style.display = "flex";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", function() {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", function(e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});

// ==========================================
// MENGIRIM DATA RSVP KE WHATSAPP & UPDATE GUEST WISHES
// ==========================================

let currentGuestCount = 2;

function updateGuestCount(change) {
    currentGuestCount += change;
    if (currentGuestCount < 1) {
        currentGuestCount = 1;
    }
    
    const displayElement = document.getElementById("guestCountDisplay") || document.getElementById("guest-count");
    if (displayElement) {
        displayElement.innerText = currentGuestCount + " Orang";
    }
}

function handleRsvpSubmit(event) {
    if (event) event.preventDefault(); // Cegah halaman melompat/refresh
    
    // Fleksibel mendeteksi berbagai varian ID input form di HTML
    const nameInput = document.getElementById("guestName") || document.getElementById("rsvp-name");
    const phoneInput = document.getElementById("guestPhone") || document.getElementById("rsvp-phone");
    const messageInput = document.getElementById("guestMessage") || document.getElementById("rsvp-message");
    const attendanceChecked = document.querySelector('input[name="attendance"]:checked');
    
    if (!nameInput || !phoneInput || !attendanceChecked) {
        alert("Mohon lengkapi data konfirmasi kehadiran terlebih dahulu.");
        return false;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const attendance = attendanceChecked.value;
    const message = messageInput ? messageInput.value.trim() : "";
    
    if (!name || !phone) {
        alert("Nama dan No. WhatsApp wajib diisi!");
        return false;
    }

    // 1. OTOMATIS TAMPILKAN UCAPAN DI GUEST WISHES LIST
    const wishesList = document.getElementById("wishesList");
    if (wishesList && message !== "") {
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const currentDate = new Date().toLocaleDateString('id-ID', options);
        
        const newWishItem = document.createElement("div");
        newWishItem.className = "wish-item";
        newWishItem.innerHTML = `
            <div class="wish-author">${name} (${attendance})</div>
            <div class="wish-stars">★★★★★</div>
            <div class="wish-text">${message}</div>
            <div class="wish-date">${currentDate}</div>
        `;
        wishesList.prepend(newWishItem);
    }

    // 2. KIRIM KE WHATSAPP (Anti Pop-Up Blocker)
    const adminWhatsAppNumber = "6281234567890"; // Ganti dengan nomor WhatsApp tujuan Anda
    
    const whatsappMessage = 
        `Halo, saya ingin melakukan konfirmasi kehadiran (RSVP):\n\n` +
        `*Nama Lengkap:* ${name}\n` +
        `*No. WhatsApp:* ${phone}\n` +
        `*Jumlah Tamu:* ${currentGuestCount} Orang\n` +
        `*Kehadiran:* ${attendance}\n` +
        `*Ucapan/Doa:* ${message}`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${adminWhatsAppNumber}?text=${encodedMessage}`;
    
    const newWindow = window.open(whatsappURL, '_blank');
    if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
        window.location.href = whatsappURL;
    }

    // 3. RESET FORM
    const rsvpForm = document.getElementById("rsvpForm") || document.getElementById("rsvp-form");
    if (rsvpForm) {
        rsvpForm.reset();
        currentGuestCount = 2;
        const displayElement = document.getElementById("guestCountDisplay") || document.getElementById("guest-count");
        if (displayElement) displayElement.innerText = "2 Orang";
    }

    return false;
}

// ==========================================
// INTERAKSI GUEST WISHES (LOAD MORE)
// ==========================================
const additionalWishes = [
    {
        author: "Siti Rahma",
        stars: "★★★★★",
        text: "Barakallah, semoga menjadi pasangan yang sakinah, mawaddah, warahmah hingga jannah.",
        date: "11 Juli 2026"
    },
    {
        author: "Ahmad Fauzi",
        stars: "★★★★★",
        text: "Happy wedding bro! Lancar-lancar sampai hari H dan berbahagia selalu.",
        date: "12 Juli 2026"
    }
];

let wishesLoaded = false;

function loadMoreWishes() {
    const wishesList = document.getElementById("wishesList");
    const loadMoreBtn = document.getElementById("btn-load-more");

    if (!wishesLoaded && wishesList) {
        additionalWishes.forEach(wish => {
            const wishItem = document.createElement("div");
            wishItem.className = "wish-item";
            wishItem.innerHTML = `
                <div class="wish-author">${wish.author}</div>
                <div class="wish-stars">${wish.stars}</div>
                <div class="wish-text">${wish.text}</div>
                <div class="wish-date">${wish.date}</div>
            `;
            wishesList.appendChild(wishItem);
        });

        wishesLoaded = true;
        if (loadMoreBtn) {
            loadMoreBtn.innerText = "Semua Ucapan Telah Dimuat";
            loadMoreBtn.style.opacity = "0.6";
            loadMoreBtn.style.cursor = "default";
        }
    } else {
        alert("Semua ucapan terbaru sudah dimuat.");
    }
}