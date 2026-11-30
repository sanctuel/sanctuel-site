/* =========================================================
   スマホ用メニュー（右上の ≡ ボタン）の開閉
   ・ボタンを押すと、メニュー（id="nav"）に class="open" が付いて全画面表示になる
   ・見た目は css/style.css の「.nav.open」「.menu-btn.open」で設定
   ・このファイルは触らなくてOK
   ========================================================= */
const menuBtn = document.getElementById('menuBtn'); // ≡ ボタン
const nav = document.getElementById('nav');         // メニュー本体

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');       // 開いてたら閉じる／閉じてたら開く
    menuBtn.classList.toggle('open', open);          // ≡ を × に変える
    menuBtn.setAttribute('aria-expanded', open);     // 読み上げソフト用
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    document.body.style.overflow = open ? 'hidden' : ''; // メニュー表示中は後ろをスクロールさせない
  });
}
