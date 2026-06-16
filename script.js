/* ==========================================
   CodePenの「CSS」欄にそのまま貼り付けてください
   ========================================== */

:root {
  /* 藍色寄りの極上チャコール黒（インディゴブラック） */
  --color-off-black: #0f172a;   
  --color-slate-dark: #020617;  /* より深い藍黒（ディープミッドナイト） */
  --color-muted-gray: #64748b;  /* 柔らかいスレートグレー */
  --color-border-light: #e2e8f0;/* 繊細なライトグレーの境界線 */
  --color-accent-gold: #c5a880; /* 上質なアクセント：シャンパンゴールド */
  --color-bg-white: #f8fafc;    /* クリアなスノーホワイト */
}

body {
  font-family: 'Noto Sans JP', 'Montserrat', sans-serif;
  background-color: var(--color-bg-white);
  color: var(--color-off-black);
  overflow-x: hidden;
  scroll-behavior: smooth;
}

/* ヒーローエリアの非常に淡く高級感溢れる円形グラデーション背景 */
.hero-gradient {
  background: radial-gradient(circle at 75% 25%, #f1f5f9 0%, #ffffff 85%);
}

/* ミニマルで知的なグリッドデザインの背景装飾 */
.grid-bg {
  background-image: linear-gradient(rgba(15, 23, 42, 0.015) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(15, 23, 42, 0.015) 1px, transparent 1px);
  background-size: 80px 80px;
}

/* シンプルさを追求したカードデザイン */
.feature-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border-light);
  border-radius: 0; /* シャープな角で高級感と先進性を表現 */
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 60px rgba(15, 23, 42, 0.03);
  border-color: var(--color-accent-gold); /* ホバー時にゴールドの極細枠線 */
}

/* 額縁効果を与えるソフトな光 */
.hover-glow {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.hover-glow:hover {
  border-color: var(--color-accent-gold);
  box-shadow: 0 15px 40px rgba(197, 168, 128, 0.05);
}

/* ゴールドカラーのクラス適用 */
.text-accent-gold {
  color: var(--color-accent-gold);
}
.bg-accent-gold {
  background-color: var(--color-accent-gold);
}

/* 藍色寄りの黒をアクセントにしたボタン設定 */
.bg-slate-900 {
  background-color: var(--color-off-black);
}
.bg-slate-900:hover {
  background-color: var(--color-slate-dark);
}

/* タブ切り替えのアクティブ状態：白とオフブラックのクリーンな反転 */
.tab-btn {
  border: 1px solid transparent;
  color: var(--color-muted-gray);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.tab-btn.active {
  color: #ffffff;
  background-color: var(--color-off-black);
}

/* 文字をスマートに主張するインディゴグラデーション */
.text-gradient {
  background: linear-gradient(90deg, var(--color-off-black) 30%, var(--color-muted-gray) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* スクロールフェードインアニメーションの初期設計 */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* ナビゲーションホバー時のミニマルなゴールド下線アニメーション */
.nav-link {
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 1.5px;
  bottom: -4px;
  left: 0;
  background-color: var(--color-accent-gold);
  transform-origin: bottom right;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-link:hover::after {
  transform: scaleX(1);
  transform-origin: bottom left;
}