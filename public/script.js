/**
 * JavaScript Utama - Portofolio Yusuf Iqbal
 * Kode dirancang bersih, modular, dan ramah pemula (well-commented).
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. PENGATURAN TEMA DAN MODE GELAP (DARK MODE)
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Cek preferensi tema sebelumnya di LocalStorage
  const savedTheme = localStorage.getItem('theme-color');
  
  // Fungsi untuk mengaktifkan tema tertentu
  const setTheme = (themeName) => {
    if (themeName === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme-color', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme-color', 'light');
    }
  };

  // Inisialisasi tema saat pertama kali load halaman
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    // Jika tidak ada preferensi tersimpan, sesuaikan dengan preferensi browser/OS
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDarkMode ? 'dark' : 'light');
  }

  // Event listener klik tombol ubah tema
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  });


  // ==========================================
  // 2. NAVIGASI MOBILE (HAMBURGER SWITCH)
  // ==========================================
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle buka/tutup menu mobile
  mobileToggleBtn.addEventListener('click', () => {
    mobileToggleBtn.classList.toggle('is-active');
    navMenu.classList.toggle('mobile-active');
  });

  // Tutup menu mobile ketika salah satu link navigasi diklik
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggleBtn.classList.remove('is-active');
      navMenu.classList.remove('mobile-active');
    });
  });


  // ==========================================
  // 3. SEKSI AKTIF SAAT SCROLL (INTERSECTION OBSERVER)
  // ==========================================
  const sections = document.querySelectorAll('section');

  const observerOptions = {
    root: null,         // Menggunakan viewport browser
    rootMargin: '-30% 0px -60% 0px', // Aktif ketika seksi berada di tengah viewport
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Hapus kelas aktif dari seluruh nav-link
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));


  // ==========================================
  // 4. EFEK SMOOTH SCROLLING NAVIGASI
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Scroll secara halus ke target dengan penyesuaian tinggi navbar
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const announcementBar = document.getElementById('announcement-bar');
        const bufferHeight = announcementBar ? navbarHeight + 10 : navbarHeight;
        
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - bufferHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ==========================================
  // 5. INTERAKSI FORM KONTAK & NOTIFIKASI TOAST
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitButton = document.getElementById('form-submit-btn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah reload halaman standard

    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const msg = document.getElementById('form-message').value;

    // Loading status UX feed
    submitButton.disabled = true;
    const originalBtnText = submitButton.innerHTML;
    submitButton.innerHTML = `<span>Mengirim...</span> <div class="pulse-ring"></div>`;

    // Buat simulasi pengiriman server (DevOps Ready)
    setTimeout(() => {
      // Respons Sukses Simulasi
      formStatus.classList.remove('error');
      formStatus.classList.add('success');
      formStatus.innerHTML = `👋 Halo <strong>${name}</strong>, pesan Anda berhasil terkirim secara lokal! Yusuf akan mencatat notifikasi ini di log server backend Express.js.`;
      
      // Kosongkan form isian
      contactForm.reset();

      // Kembalikan tombol ke keadaan semula
      submitButton.disabled = false;
      submitButton.innerHTML = originalBtnText;

      // Hapus toast setelah 8 detik
      setTimeout(() => {
        formStatus.style.display = 'none';
        formStatus.classList.remove('success');
      }, 8000);
      
      // Munculkan log di console (Sangat berguna untuk DevOps logs debugging mahasiswa!)
      console.log(`[SERVER CONTACT LOG] Pesan Masuk dari ${name} (${email}): "${msg}"`);
    }, 1200);
  });

});
