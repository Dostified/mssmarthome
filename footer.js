(function () {
  const SOCIAL_LINKS = [
    {
      title: "WhatsApp Channel",
      icon: "assets/whatsapp.png",
      url: "https://whatsapp.com/channel/0029Va8zuwILCoX7PJQRD71K"
    },
    {
      title: "Telegram Channel",
      icon: "assets/telegram.png",
      url: "https://t.me/Dostified"
    },
    {
      title: "Instagram Profile (@Dostified)",
      icon: "assets/instagram.png",
      url: "https://www.instagram.com/Dostified"
    },
    {
      title: "Facebook Page",
      icon: "assets/facebook.png",
      url: "https://www.facebook.com/Dostified"
    },
    {
      title: "Twitter Profile",
      icon: "assets/twitter.png",
      url: "https://twitter.com/dostified"
    },
    {
      title: "YouTube Channel",
      icon: "assets/youtube.png",
      url: "https://youtube.com/@Dostified"
    }
  ];

  const mount = document.getElementById("dev-footer-mount");
  if (!mount) return;

  mount.innerHTML = `
    <footer class="dev-footer-wrap">
      <button type="button" class="dev-footer-bar" id="openSocialModalBtn" aria-label="Developed by Mukesh — Open Social Media Handles">
        <img src="assets/dostified_logo.png" alt="Mukesh Saw Developer Logo" class="dev-logo-ring" />
        <span class="dev-footer-text">Developed by Mukesh</span>
        <span class="dev-footer-hint">Tap for social media handles</span>
      </button>
      <p class="legal-subfooter">
        MS Smart Home &bull; Developer: Mukesh Saw (Dostified) &bull;
        <a href="mailto:contact.dostified@gmail.com">contact.dostified@gmail.com</a> &bull;
        <a href="privacy-policy.html">Privacy Policy</a>
      </p>
    </footer>

    <div class="modal-backdrop" id="socialModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="socialModalTitle">
      <div class="modal-card">
        <div class="modal-header">
          <span class="modal-title" id="socialModalTitle">Social Media</span>
          <button type="button" class="modal-close-x" id="closeSocialModalX" aria-label="Close">&times;</button>
        </div>
        <div class="modal-profile">
          <img src="assets/dostified_logo.png" alt="Mukesh Saw Logo" />
          <div>
            <div style="font-weight: 800; font-size: 0.98rem;">Mukesh Saw</div>
            <div style="font-size: 0.82rem; color: #64748B;">Developed by Mukesh &bull; Dostified</div>
          </div>
        </div>
        <div class="social-list">
          ${SOCIAL_LINKS.map(
            (item) => `
            <a class="social-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
              <img src="${item.icon}" alt="${item.title}" />
              <span>${item.title}</span>
            </a>`
          ).join("")}
        </div>
        <button type="button" class="modal-close-btn" id="closeSocialModalBtn">Close</button>
      </div>
    </div>
  `;

  const openBtn = document.getElementById("openSocialModalBtn");
  const backdrop = document.getElementById("socialModalBackdrop");
  const closeX = document.getElementById("closeSocialModalX");
  const closeBtn = document.getElementById("closeSocialModalBtn");

  function openModal() {
    backdrop.classList.add("open");
  }
  function closeModal() {
    backdrop.classList.remove("open");
  }

  openBtn.addEventListener("click", openModal);
  closeX.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
