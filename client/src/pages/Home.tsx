import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Coffee,
  Heart,
  MapPin,
  Menu as MenuIcon,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

type MenuCategory = "coffee" | "sweets";
type OrderMode = "reservation" | "takeout" | null;

type MenuItem = {
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  alt: string;
  tag?: string;
};

const menuItems: MenuItem[] = [
  {
    name: "甜蜜$雲朵拿鐵",
    category: "coffee",
    description: "雙份濃縮、柔滑奶泡，留一點空白給今天。",
    price: 160,
    image: "/images/latte-closeup.jpg",
    alt: "午後光線裡的一杯拉花拿鐵",
    tag: "人氣款",
  },
  {
    name: "甜蜜$焦糖海鹽",
    category: "coffee",
    description: "焦糖的圓潤甜感，收在一抹海鹽之後。",
    price: 175,
    image: "/images/latte-and-pastry.jpg",
    alt: "咖啡與剛出爐的酥皮點心",
  },
  {
    name: "甜蜜$午後冷萃",
    category: "coffee",
    description: "慢慢萃出的可可與堅果調，清爽不趕時間。",
    price: 150,
    image: "/images/cup-and-sweets.jpg",
    alt: "木桌上的咖啡與手作甜點",
  },
  {
    name: "甜蜜$焦糖布丁",
    category: "sweets",
    description: "蛋香柔軟，帶一點點大人味的苦甜焦糖。",
    price: 120,
    image: "/images/cup-and-sweets.jpg",
    alt: "咖啡旁搭配手作甜點",
    tag: "每日少量",
  },
  {
    name: "甜蜜$莓果巴斯克",
    category: "sweets",
    description: "外層微焦、內裡綿密，配酸甜莓果醬。",
    price: 180,
    image: "/images/latte-and-pastry.jpg",
    alt: "暖色調桌面上的咖啡與點心",
  },
  {
    name: "甜蜜$肉桂可頌",
    category: "sweets",
    description: "層層酥脆的奶油香，撒上溫柔的肉桂糖。",
    price: 95,
    image: "/images/latte-and-pastry.jpg",
    alt: "搭配咖啡的可頌麵包",
  },
];

const categoryLabels: Record<MenuCategory, string> = {
  coffee: "咖啡與飲品",
  sweets: "甜點與烘焙",
};

function OrderDialog({ mode, onClose }: { mode: Exclude<OrderMode, null>; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const isReservation = mode === "reservation";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="order-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close icon-button" type="button" aria-label="關閉視窗" onClick={onClose}>
          <X size={20} />
        </button>
        {!submitted ? (
          <>
            <div className="dialog-kicker"><span className="tiny-sun" />甜蜜時光・示範模式</div>
            <h2 id="dialog-title">{isReservation ? "留一張午後的位子" : "把甜點帶去散步"}</h2>
            <p className="dialog-copy">
              {isReservation
                ? "填入想像中的到店時段，看看預約流程會是什麼樣子。"
                : "選一份今天的小確幸，試試看外帶流程。"}
            </p>
            <div className="demo-alert"><Sparkles size={15} />這是前端展示，不會送出、保存或處理任何真實資料。</div>
            <form className="demo-form" onSubmit={handleSubmit}>
              {isReservation ? (
                <>
                  <label>
                    怎麼稱呼你？
                    <input required name="guest" placeholder="例如：小甜" autoComplete="off" />
                  </label>
                  <div className="form-row">
                    <label>
                      想來的日期
                      <input required type="date" name="date" />
                    </label>
                    <label>
                      大約時間
                      <select name="time" defaultValue="14:00">
                        <option>12:00</option><option>13:00</option><option>14:00</option><option>15:00</option><option>16:00</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    用餐人數
                    <select name="party" defaultValue="2 位">
                      <option>1 位</option><option>2 位</option><option>3 位</option><option>4 位</option>
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <label>
                    今天想帶走
                    <select name="item" defaultValue="甜蜜$雲朵拿鐵">
                      {menuItems.map((item) => <option key={item.name}>{item.name}</option>)}
                    </select>
                  </label>
                  <div className="form-row">
                    <label>
                      預計取餐時間
                      <select name="pickup" defaultValue="15:00">
                        <option>14:00</option><option>14:30</option><option>15:00</option><option>15:30</option><option>16:00</option>
                      </select>
                    </label>
                    <div className="quantity-field">
                      <span>份數</span>
                      <div className="quantity-control">
                        <button type="button" aria-label="減少份數" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
                        <output>{quantity}</output>
                        <button type="button" aria-label="增加份數" onClick={() => setQuantity((value) => Math.min(9, value + 1))}><Plus size={15} /></button>
                      </div>
                    </div>
                  </div>
                </>
              )}
              <button className="button button-dark form-submit" type="submit">
                {isReservation ? "預覽預約" : "預覽外帶"}<ArrowRight size={17} />
              </button>
            </form>
          </>
        ) : (
          <div className="success-state">
            <span className="success-icon"><Check size={24} /></span>
            <div className="dialog-kicker">流程預覽完成</div>
            <h2 id="dialog-title">今天，也甜一點。</h2>
            <p>這只是概念互動，沒有建立真實預約或訂單。正式上線前，請先設定實際店址並串接預約／點餐服務。</p>
            <button className="button button-dark" type="button" onClick={onClose}>回到網站 <ArrowRight size={17} /></button>
          </div>
        )}
      </section>
    </div>
  );
}

export default function Home() {
  const [category, setCategory] = useState<MenuCategory>("coffee");
  const [orderMode, setOrderMode] = useState<OrderMode>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openDialog = (mode: Exclude<OrderMode, null>) => {
    setOrderMode(mode);
    setMobileMenuOpen(false);
  };

  const closeDialog = () => setOrderMode(null);
  const visibleItems = menuItems.filter((item) => item.category === category);

  return (
    <div className="site-shell">
      <div className="topline"><span>一杯咖啡的時間，剛好留給自己</span><span>台北・街角概念店　／　品牌示意網站</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="甜蜜時光首頁">
          <span className="brand-mark"><Coffee size={21} strokeWidth={1.6} /><i /></span>
          <span className="brand-words"><strong>甜蜜時光</strong><small>SWEET TIME CAFÉ</small></span>
        </a>
        <button className="mobile-menu-toggle icon-button" type="button" aria-label={mobileMenuOpen ? "關閉導覽" : "開啟導覽"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={21} /> : <MenuIcon size={22} />}
        </button>
        <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="主要導覽">
          <a href="#story" onClick={() => setMobileMenuOpen(false)}>關於這裡</a>
          <a href="#menu" onClick={() => setMobileMenuOpen(false)}>菜單</a>
          <a href="#visit" onClick={() => setMobileMenuOpen(false)}>找到我們</a>
          <button className="nav-reserve" type="button" onClick={() => openDialog("reservation")}>預約座位 <ArrowUpRight size={15} /></button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />GOOD COFFEE, SOFT MOMENTS</p>
            <h1>把日常，<br /><em>泡成一點甜。</em></h1>
            <p className="hero-description">城市走得很快，咖啡可以慢慢喝。<br />在甜蜜時光，替今天留一段剛剛好的空白。</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#menu">看看今日甜點 <ArrowRight size={17} /></a>
              <button className="button button-quiet" type="button" onClick={() => openDialog("takeout")}><ShoppingBag size={17} />想帶一杯走</button>
            </div>
            <div className="hero-note"><span className="note-dash" />手沖咖啡・每日烘焙・一點點甜</div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-frame">
              <img src="/images/latte-and-pastry.jpg" alt="木桌上擺著拉花拿鐵與酥皮點心的咖啡時光" fetchPriority="high" />
              <div className="photo-label"><span>GOOD THINGS<br />TAKE TIME</span><ArrowDown size={16} /></div>
            </div>
            <div className="hero-sticker" aria-label="每天一點甜">
              <span>TAKE IT</span><strong>SLOW</strong><small>• EVERY DAY •</small>
            </div>
            <div className="hero-caption"><span className="caption-dot" />照片為氛圍示意，非實際店內畫面</div>
          </div>
          <a className="scroll-cue" href="#story"><span>SCROLL TO SAVOR</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-band" id="story">
          <div className="intro-inner section-wrap">
            <div className="intro-index"><span>01</span><i />OUR LITTLE PAUSE</div>
            <div className="intro-copy">
              <p className="eyebrow eyebrow-light">A PLACE TO LAND</p>
              <h2>不是每一天都要很特別，<br /><em>但每一天都值得一點甜。</em></h2>
              <p>我們想像一間藏在巷子裡的小店：咖啡香慢慢散開，烤箱裡有剛出爐的點心，窗邊總有一張空著的椅子。這裡的每個細節，都是為了讓你舒服地待一會兒。</p>
              <a className="text-link text-link-light" href="#visit">認識這間概念店 <ArrowRight size={16} /></a>
            </div>
            <div className="intro-stamp"><Heart size={18} strokeWidth={1.5} /><span>MADE WITH<br />A LITTLE LOVE</span></div>
          </div>
        </section>

        <section className="menu-section section-wrap" id="menu">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />A LITTLE SOMETHING</p>
              <h2>今天想要哪一種<em>甜？</em></h2>
            </div>
            <p className="section-heading-note">菜單與價格均為概念示意<br />現場供應內容以正式資訊為準</p>
          </div>
          <div className="menu-toolbar">
            <div className="menu-tabs" role="tablist" aria-label="菜單分類">
              {(["coffee", "sweets"] as MenuCategory[]).map((option) => (
                <button key={option} className={`menu-tab ${category === option ? "active" : ""}`} type="button" role="tab" aria-selected={category === option} onClick={() => setCategory(option)}>
                  {categoryLabels[option]}<span>0{option === "coffee" ? "1" : "2"}</span>
                </button>
              ))}
            </div>
            <button className="menu-order-link" type="button" onClick={() => openDialog("takeout")}>外帶示範 <ArrowUpRight size={16} /></button>
          </div>
          <div className="menu-grid" role="tabpanel">
            {visibleItems.map((item, index) => (
              <article className="menu-card" key={item.name}>
                <div className={`menu-photo menu-photo-${index + 1}`}>
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  {item.tag && <span className="menu-tag">{item.tag}</span>}
                  <span className="menu-card-number">0{index + 1}</span>
                </div>
                <div className="menu-card-copy">
                  <div><h3>{item.name}</h3><p>{item.description}</p></div>
                  <strong className="menu-price">${item.price}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className="menu-footnote"><span className="tiny-sun" />價格以新台幣 NT$ 計，僅供概念展示。<span>甜一點，剛剛好。</span></div>
        </section>

        <section className="ritual-section">
          <div className="ritual-image">
            <img src="/images/cafe-interior.jpg" alt="帶有木質家具與暖色燈光的咖啡館空間示意" loading="lazy" />
            <span className="image-credit">店內情境示意・圖片來源 Unsplash</span>
          </div>
          <div className="ritual-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" />THE DAILY RITUAL</p>
            <h2>為自己，<br /><em>留一個靠窗的位置。</em></h2>
            <p>翻開一本讀到一半的書，聽咖啡機輕輕作響。或什麼也不做，讓手心裡的溫度陪你坐一會兒。</p>
            <div className="ritual-details">
              <div><Coffee size={19} /><span><strong>慢慢沖煮</strong><small>每杯現點現做</small></span></div>
              <div><Heart size={19} /><span><strong>每日一點甜</strong><small>甜點品項依季節調整</small></span></div>
            </div>
            <button className="text-link text-link-light" type="button" onClick={() => openDialog("reservation")}>預約一個午後 <ArrowRight size={16} /></button>
          </div>
        </section>

        <section className="visit-section section-wrap" id="visit">
          <div className="visit-title">
            <p className="eyebrow"><span className="eyebrow-line" />COME FIND YOUR PAUSE</p>
            <h2>在城市裡，<br /><em>留一個小小的停靠點。</em></h2>
            <p className="visit-desc">這是一間設定在台北大安區的概念咖啡店。地圖只呈現區域範圍，並非實際營業地址。</p>
            <div className="visit-facts">
              <div><MapPin size={18} /><span><small>概念區域</small><strong>台北市・大安區</strong></span></div>
              <div><Clock3 size={18} /><span><small>概念營業時間</small><strong>每日 10:30 — 19:00</strong></span></div>
            </div>
            <button className="button button-dark visit-cta" type="button" onClick={() => openDialog("reservation")}>預約一個位置 <ArrowRight size={17} /></button>
          </div>
          <div className="map-card">
            <div className="map-frame">
              <iframe
                title="台北市大安區概念地圖，不代表咖啡店實際地址"
                src="https://maps.google.com/maps?q=%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-pin-card"><span className="map-pin-icon"><MapPin size={17} /></span><span><strong>甜蜜時光・概念區域</strong><small>台北市大安區｜非實際地址</small></span></div>
            </div>
            <a className="map-open" href="https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80" target="_blank" rel="noreferrer">在地圖中查看區域 <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="last-call">
          <div className="last-call-inner section-wrap">
            <div className="last-call-sun"><Sparkles size={22} strokeWidth={1.4} /></div>
            <p className="eyebrow eyebrow-light">MAKE ROOM FOR SWEETNESS</p>
            <h2>讓今天，<em>有一點不一樣。</em></h2>
            <p>選個喜歡的時段，讓午後的咖啡香替你按下慢速鍵。</p>
            <div className="last-call-actions">
              <button className="button button-cream" type="button" onClick={() => openDialog("reservation")}><CalendarDays size={17} />預約座位</button>
              <button className="button button-outline-light" type="button" onClick={() => openDialog("takeout")}><ShoppingBag size={17} />外帶一杯</button>
            </div>
            <div className="last-call-note">以上功能均為流程示範，不會成立真實訂單或預約。</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <a className="brand brand-footer" href="#home" aria-label="回到甜蜜時光首頁">
            <span className="brand-mark"><Coffee size={21} strokeWidth={1.6} /><i /></span>
            <span className="brand-words"><strong>甜蜜時光</strong><small>SWEET TIME CAFÉ</small></span>
          </a>
          <p>把日常，泡成一點甜。<br /><span>一間想像中的街角咖啡店。</span></p>
          <a className="back-to-top" href="#home">回到頁首 <ArrowDown size={15} /></a>
        </div>
        <div className="footer-bottom section-wrap"><span>© 2026 SWEET TIME CAFÉ — CONCEPT WEBSITE</span><span>品牌、菜單、營業資訊與地點皆為虛構示意</span></div>
      </footer>

      {orderMode && <OrderDialog key={orderMode} mode={orderMode} onClose={closeDialog} />}
    </div>
  );
}
