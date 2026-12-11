const $ = (s) => document.querySelector(s);

// Menu mobile
const menuBtn = $('#menuBtn'), nav = $('#nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Tutup' : 'Menu';
};
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

// Mode gelap / terang (pilihan disimpan)
const themeBtn = $('#themeBtn');
const setTheme = (dark) => {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Mode terang' : 'Mode gelap';
};
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved === 'dark');
themeBtn.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// Tab Kemampuan / Alur kerja
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
    document.querySelectorAll('.panel').forEach((p) => (p.hidden = p.id !== tab.dataset.target));
  });
});

// Form ide video
$('#form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nama = $('#nama').value.trim(), ide = $('#ide').value.trim(), status = $('#status');
  if (!nama || !ide) {
    status.textContent = 'Isi nama dan ide video dulu ya.';
    return;
  }
  const pesan = `Halo Lena, aku ${nama}. Ide videoku: ${ide}`;
  try {
    await navigator.clipboard.writeText(pesan);
    status.textContent = 'Pesan tersalin. Kirim lewat TikTok ya.';
  } catch (err) {
    status.textContent = 'Salin manual: ' + pesan;
  }
});

$('#tahun').textContent = new Date().getFullYear();
