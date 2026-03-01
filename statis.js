document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page-content');
    
    // Fungsi untuk menampilkan halaman
    function showPage(pageId) {
        // Sembunyikan semua halaman
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Tampilkan halaman yang diminta
        const activePage = document.getElementById(pageId);
        if (activePage) {
            activePage.classList.add('active');
        }

        // Perbarui status aktif pada link nav
        navLinks.forEach(link => {
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Tambahkan event listener ke setiap link nav
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Mencegah perpindahan halaman default
            const pageId = this.dataset.page;
            window.location.hash = pageId; // Ubah hash di URL (opsional, untuk bookmark)
            showPage(pageId);
        });
    });

    // Tampilkan halaman berdasarkan hash URL saat memuat, atau default ke 'home'
    let initialPage = window.location.hash.substring(1);
    if (!initialPage || !document.getElementById(initialPage)) {
        initialPage = 'home';
    }
    showPage(initialPage);
});

