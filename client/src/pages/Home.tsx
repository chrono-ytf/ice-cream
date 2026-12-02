import { useMemo, useState, type CSSProperties } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Compass,
  IceCreamBowl,
  Instagram,
  MapPin,
  Menu,
  Search,
  Star,
  X,
  ChevronDown,
} from "lucide-react";

type Region = "全部" | "港島" | "九龍" | "新界";
type Flavor = "全部" | "果香" | "奶香" | "茶感" | "鹹甜";
type SortMode = "編輯精選" | "最高評分" | "最多食評" | "最抵食";

type Shop = {
  id: number;
  name: string;
  englishName: string;
  neighborhood: string;
  region: Exclude<Region, "全部">;
  rating: number;
  reviews: number;
  price: number;
  priceLabel: string;
  tags: string[];
  flavors: Flavor[];
  note: string;
  address: string;
  hours: string;
  mustTry: string;
  quote: string;
  color: string;
  ink: string;
  visual: string;
  featured?: boolean;
};

const shops: Shop[] = [
  {
    id: 1,
    name: "雪房 No. 7",
    englishName: "Snowroom No. 7",
    neighborhood: "西營盤",
    region: "港島",
    rating: 4.8,
    reviews: 126,
    price: 2,
    priceLabel: "HK$42–58",
    tags: ["每日新鮮製", "果香派"],
    flavors: ["果香", "茶感"],
    note: "把南方水果做成一杯輕盈的夏天。檸檬葉荔枝雪葩酸得有層次，尾段留低淡淡茉莉香。",
    address: "西營盤第二街 18 號地下",
    hours: "12:30–22:30（逢週二休息）",
    mustTry: "檸檬葉荔枝雪葩",
    quote: "似行到海邊，風一吹就想再食一口。",
    color: "#f28c78",
    ink: "#241f1c",
    visual: "citrus",
    featured: true,
  },
  {
    id: 2,
    name: "Melted 港式雪糕",
    englishName: "Melted Hong Kong",
    neighborhood: "深水埗",
    region: "九龍",
    rating: 4.6,
    reviews: 89,
    price: 1,
    priceLabel: "HK$32–46",
    tags: ["街坊價", "茶味"],
    flavors: ["茶感", "奶香"],
    note: "鴛鴦雪糕濃而不滯，配一撮脆脆蛋卷，好似把茶餐廳下午茶放入雪櫃。",
    address: "基隆街 54 號地下 C 舖",
    hours: "13:00–23:00（週末 12:00 開門）",
    mustTry: "鴛鴦雲呢拿",
    quote: "茶味先到，奶香後返，幾有港式性格。",
    color: "#f6c85f",
    ink: "#241f1c",
    visual: "tea",
  },
  {
    id: 3,
    name: "島嶼雪糕所",
    englishName: "Island Creamery",
    neighborhood: "大澳",
    region: "新界",
    rating: 4.7,
    reviews: 71,
    price: 2,
    priceLabel: "HK$38–52",
    tags: ["海邊限定", "散步後食"],
    flavors: ["果香", "鹹甜"],
    note: "用鹹蛋黃、紫菜同海鹽做出一杯很有海風感的雪糕，鹹香不搶戲，收口乾淨。",
    address: "大澳吉慶街 9 號",
    hours: "11:00–19:00（視乎客量提早售罄）",
    mustTry: "海鹽紫菜焦糖",
    quote: "食完先發現：原來海風都可以有味道。",
    color: "#92cbbb",
    ink: "#173b39",
    visual: "sea",
  },
  {
    id: 4,
    name: "半島乳酪社",
    englishName: "Peninsula Cultured",
    neighborhood: "灣仔",
    region: "港島",
    rating: 4.5,
    reviews: 63,
    price: 3,
    priceLabel: "HK$48–68",
    tags: ["乳酪控", "慢慢食"],
    flavors: ["奶香", "鹹甜"],
    note: "酸乳酪基底做得滑順，配上炭燒菠蘿與黑糖脆米，甜酸比例剛剛好。",
    address: "船街 22 號地下",
    hours: "14:00–22:00（逢週一休息）",
    mustTry: "炭燒菠蘿酸乳酪",
    quote: "一杯有早餐感、但又明明係甜品的奇妙平衡。",
    color: "#d7a5d3",
    ink: "#32213a",
    visual: "berry",
  },
  {
    id: 5,
    name: "蕉葉冰室",
    englishName: "Banana Leaf Ice Bar",
    neighborhood: "佐敦",
    region: "九龍",
    rating: 4.4,
    reviews: 54,
    price: 1,
    priceLabel: "HK$28–40",
    tags: ["果欄靈感", "抵食"],
    flavors: ["果香", "奶香"],
    note: "香蕉、花生醬和淡奶打成老派滋味，入口像凍版奶昔，份量對得住街坊價。",
    address: "吳松街 101 號地下",
    hours: "12:00–21:30（逢週三休息）",
    mustTry: "香蕉花生醬雪糕",
    quote: "一杯食完，會想起小學放學的下午。",
    color: "#e4c06b",
    ink: "#3e2a16",
    visual: "banana",
  },
  {
    id: 6,
    name: "月台 3½",
    englishName: "Platform 3½",
    neighborhood: "荃灣",
    region: "新界",
    rating: 4.3,
    reviews: 48,
    price: 2,
    priceLabel: "HK$36–50",
    tags: ["夜更友善", "創意口味"],
    flavors: ["茶感", "鹹甜"],
    note: "黑芝麻配煙燻海鹽，口味夠深但不厚重；夜晚散步經過，剛好買一杯帶走。",
    address: "眾安街 68 號 1 樓",
    hours: "15:00–00:30（週末至 01:00）",
    mustTry: "煙燻黑芝麻",
    quote: "深夜食甜品的理由，不需要太多。",
    color: "#9faed9",
    ink: "#18223f",
    visual: "sesame",
  },
];

const regions: Region[] = ["全部", "港島", "九龍", "新界"];
const flavors: Flavor[] = ["全部", "果香", "奶香", "茶感", "鹹甜"];
const sortModes: SortMode[] = ["編輯精選", "最高評分", "最多食評", "最抵食"];

function Rating({ value, compact = false }: { value: number; compact?: boolean }) {
  return (
    <span className={`rating ${compact ? "rating--compact" : ""}`}>
      <Star size={compact ? 14 : 16} fill="currentColor" strokeWidth={1.6} />
      <strong>{value.toFixed(1)}</strong>
    </span>
  );
}

function Visual({ shop, large = false }: { shop: Shop; large?: boolean }) {
  return (
    <div
      className={`shop-visual shop-visual--${shop.visual} ${large ? "shop-visual--large" : ""}`}
      style={{ "--visual-color": shop.color, "--visual-ink": shop.ink } as CSSProperties}
      aria-hidden="true"
    >
      <span className="visual-stamp">HK / 26</span>
      <span className="visual-scoop visual-scoop--one" />
      <span className="visual-scoop visual-scoop--two" />
      <span className="visual-scoop visual-scoop--three" />
      <span className="visual-cone" />
      <span className="visual-label">{shop.name.slice(0, 4)}</span>
    </div>
  );
}

function ShopCard({ shop, onOpen }: { shop: Shop; onOpen: (shop: Shop) => void }) {
  return (
    <article className="shop-card" onClick={() => onOpen(shop)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && onOpen(shop)}>
      <div className="card-visual-wrap">
        <Visual shop={shop} />
        <span className="card-index">0{shop.id}</span>
        <button className="card-open" aria-label={`查看 ${shop.name} 詳情`} onClick={(event) => { event.stopPropagation(); onOpen(shop); }}>
          <ArrowUpRight size={18} />
        </button>
      </div>
      <div className="shop-card__body">
        <div className="shop-card__meta">
          <span>{shop.region} / {shop.neighborhood}</span>
          <Rating value={shop.rating} compact />
        </div>
        <h3>{shop.name}</h3>
        <p className="shop-english">{shop.englishName}</p>
        <p className="shop-note">{shop.note}</p>
        <div className="shop-card__footer">
          <span className="price">{shop.priceLabel}</span>
          <span className="review-count">{shop.reviews} 篇食評</span>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region>("全部");
  const [flavor, setFlavor] = useState<Flavor>("全部");
  const [sortMode, setSortMode] = useState<SortMode>("編輯精選");
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const filteredShops = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = shops.filter((shop) => {
      const text = [shop.name, shop.englishName, shop.neighborhood, shop.note, shop.mustTry, ...shop.tags].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || text.includes(normalizedQuery);
      const matchesRegion = region === "全部" || shop.region === region;
      const matchesFlavor = flavor === "全部" || shop.flavors.includes(flavor);
      return matchesQuery && matchesRegion && matchesFlavor;
    });

    return [...matches].sort((a, b) => {
      if (sortMode === "最高評分") return b.rating - a.rating;
      if (sortMode === "最多食評") return b.reviews - a.reviews;
      if (sortMode === "最抵食") return a.price - b.price || b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating;
    });
  }, [flavor, query, region, sortMode]);

  const openShop = (shop: Shop) => {
    setSelectedShop(shop);
    document.body.style.overflow = "hidden";
  };

  const closeShop = () => {
    setSelectedShop(null);
    document.body.style.overflow = "";
  };

  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  const featured = shops[0];

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="topline__inner">
          <span>香港雪糕探索誌 / ISSUE 04</span>
          <span className="topline__note">每一匙，都值得寫低。</span>
          <span className="topline__date">SUMMER 2026</span>
        </div>
      </div>

      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="返回首頁">
          <span className="wordmark__mark"><IceCreamBowl size={22} strokeWidth={2.4} /></span>
          <span className="wordmark__text">雪糕<span>食評</span></span>
          <span className="wordmark__sub">HK / SCOOP GUIDE</span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? "main-nav--open" : ""}`}>
          <a href="#explore" onClick={() => setMobileMenuOpen(false)}>搵雪糕</a>
          <a href="#editors-picks" onClick={() => setMobileMenuOpen(false)}>編輯精選</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>關於我哋</a>
        </nav>
        <div className="header-actions">
          <a className="header-instagram" href="#newsletter" aria-label="Instagram"><Instagram size={18} /></a>
          <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="開啟選單">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero__copy">
            <div className="eyebrow"><span className="eyebrow-dot" />香港人嘅雪糕地圖</div>
            <h1>今次<br /><em>食邊間？</em></h1>
            <p className="hero__intro">唔只係食評，係一份由街坊口味寫成嘅香港雪糕指南。由一球開始，行遍十八區。</p>
            <a className="text-link" href="#explore">立即探索 <ArrowRight size={18} /></a>
          </div>
          <div className="hero__art" aria-label="雪糕食評封面插畫">
            <div className="hero__sun" />
            <div className="hero__scribble">SCOOP<br />OF THE<br />DAY</div>
            <div className="hero__icecream">
              <div className="hero__scoop hero__scoop--pink" />
              <div className="hero__scoop hero__scoop--cream" />
              <div className="hero__scoop hero__scoop--mint" />
              <div className="hero__cone" />
            </div>
            <div className="hero__sticker">NO. 04<br /><b>夏日限定</b></div>
            <div className="hero__caption">一啖清涼<br />一個新發現</div>
          </div>
        </section>

        <section className="ticker" aria-label="網站亮點">
          <div className="ticker__inner">
            <span>18 區逐間試</span><b>✦</b><span>編輯真心話</span><b>✦</b><span>價錢透明</span><b>✦</b><span>每週更新</span><b>✦</b><span>18 區逐間試</span><b>✦</b><span>編輯真心話</span><b>✦</b>
          </div>
        </section>

        <section className="section container" id="editors-picks">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 / 編輯部今期推介</p>
              <h2>先試呢幾間</h2>
            </div>
            <p className="section-aside">我哋唔追最紅，<br />只揀最值得你行去食。</p>
          </div>
          <div className="featured-grid">
            <article className="featured-card" onClick={() => openShop(featured)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && openShop(featured)}>
              <Visual shop={featured} large />
              <div className="featured-card__content">
                <div className="featured-card__topline"><span>編輯精選 / 01</span><Rating value={featured.rating} /></div>
                <h3>{featured.name}</h3>
                <p className="featured-card__english">{featured.englishName} · {featured.neighborhood}</p>
                <p>{featured.quote}</p>
                <div className="featured-card__bottom"><span>必試：{featured.mustTry}</span><ArrowUpRight size={21} /></div>
              </div>
            </article>
            <div className="mini-picks">
              {shops.slice(1, 3).map((shop, index) => (
                <article className="mini-pick" key={shop.id} onClick={() => openShop(shop)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && openShop(shop)}>
                  <div className="mini-pick__number">0{index + 2}</div>
                  <div className="mini-pick__content"><p>{shop.region} / {shop.neighborhood}</p><h3>{shop.name}</h3><span>{shop.mustTry}</span></div>
                  <div className="mini-pick__rating"><Rating value={shop.rating} compact /><ArrowUpRight size={17} /></div>
                </article>
              ))}
              <div className="quote-block"><span className="quote-mark">“</span><p>最好食嘅雪糕，通常唔喺你原本計劃路線上。</p><small>— 雪糕食評部</small></div>
            </div>
          </div>
        </section>

        <section className="explore-section" id="explore">
          <div className="container">
            <div className="section-heading section-heading--explore">
              <div><p className="section-kicker">02 / 香港雪糕地圖</p><h2>你想食邊區？</h2></div>
              <p className="section-aside">先揀一個方向，<br />再慢慢揀一球口味。</p>
            </div>
            <div className="explore-toolbar">
              <label className="search-box">
                <Search size={18} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋店舖、地區或口味…" aria-label="搜尋店舖、地區或口味" />
                {query && <button onClick={() => setQuery("")} aria-label="清除搜尋"><X size={16} /></button>}
              </label>
              <div className="sort-control">
                <ArrowDownUp size={16} />
                <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)} aria-label="排序方式">
                  {sortModes.map((mode) => <option key={mode}>{mode}</option>)}
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="filter-row">
              <div className="filter-group"><span>地區</span>{regions.map((item) => <button key={item} className={region === item ? "filter-pill active" : "filter-pill"} onClick={() => setRegion(item)}>{item}</button>)}</div>
              <div className="filter-group"><span>口味</span>{flavors.map((item) => <button key={item} className={flavor === item ? "filter-pill active" : "filter-pill"} onClick={() => setFlavor(item)}>{item}</button>)}</div>
            </div>
            <div className="results-head"><span><b>{filteredShops.length}</b> 間雪糕店</span><span className="results-head__hint">資料最後更新：2026.06.18</span></div>
            {filteredShops.length > 0 ? <div className="shop-grid">{filteredShops.map((shop) => <ShopCard key={shop.id} shop={shop} onOpen={openShop} />)}</div> : <div className="empty-state"><span>🍦</span><h3>呢個口味未搵到。</h3><p>試下轉一轉地區，或者搜尋「果香」同「茶」？</p><button onClick={() => { setQuery(""); setRegion("全部"); setFlavor("全部"); }}>清除所有篩選</button></div>}
          </div>
        </section>

        <section className="about-section container" id="about">
          <div className="about-stamp">SCOOP<br />LOCAL<br />STORIES</div>
          <div className="about-copy"><p className="section-kicker">03 / 點解有呢本誌</p><h2>唔係最貴，<br /><em>係最啱你。</em></h2><p>我哋相信，雪糕唔應該只用「正唔正」去形容。每一間小店都有自己嘅節奏、街區同一口堅持，所以我哋用同一把尺試味，再用最人話嘅方式寫低。</p><a className="text-link" href="#newsletter">收取每月新店報告 <ArrowRight size={18} /></a></div>
          <div className="about-facts"><div><b>18</b><span>覆蓋地區</span></div><div><b>42</b><span>已試店舖</span></div><div><b>4.6</b><span>平均評分</span></div></div>
        </section>

        <section className="newsletter" id="newsletter">
          <div className="container newsletter__inner"><div><p className="section-kicker">每月一封，唔煩你</p><h2>{subscribed ? "收到。下次搵到好味道，第一時間話你知。" : "想知邊度有新雪糕？"}</h2></div>{subscribed ? <div className="subscribed-note"><span>✓</span> 已加入雪糕食評名單</div> : <form onSubmit={submitNewsletter}><label><span className="sr-only">你的電郵</span><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="your@email.com" /></label><button type="submit">加入名單 <ArrowRight size={17} /></button></form>}</div>
        </section>
      </main>

      <footer className="site-footer"><div className="container site-footer__inner"><div className="footer-brand"><a href="#top" className="wordmark"><span className="wordmark__mark"><IceCreamBowl size={19} /></span><span className="wordmark__text">雪糕<span>食評</span></span></a><p>香港人嘅雪糕地圖。<br />一口口，行遍十八區。</p></div><div className="footer-links"><a href="#explore">搵雪糕</a><a href="#editors-picks">編輯精選</a><a href="#about">關於我哋</a><a href="#newsletter">聯絡／投稿</a></div><div className="footer-end"><span>© 2026 SCOOP HK</span><span>Made for sweet walks.</span></div></div></footer>

      {selectedShop && <div className="modal-backdrop" onClick={closeShop}><aside className="detail-panel" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${selectedShop.name} 詳情`}><button className="detail-close" onClick={closeShop} aria-label="關閉詳情"><X size={20} /></button><Visual shop={selectedShop} large /><div className="detail-panel__body"><div className="detail-eyebrow"><span>{selectedShop.region} / {selectedShop.neighborhood}</span><Rating value={selectedShop.rating} /></div><h2>{selectedShop.name}</h2><p className="shop-english">{selectedShop.englishName}</p><p className="detail-quote">“{selectedShop.quote}”</p><p className="detail-note">{selectedShop.note}</p><div className="detail-info"><div><MapPin size={17} /><span><b>地址</b>{selectedShop.address}</span></div><div><Clock3 size={17} /><span><b>營業時間</b>{selectedShop.hours}</span></div><div><Compass size={17} /><span><b>本店必試</b>{selectedShop.mustTry}</span></div></div><div className="detail-footer"><span>{selectedShop.priceLabel} · {selectedShop.reviews} 篇食評</span><button onClick={closeShop}>繼續搵店 <ArrowRight size={17} /></button></div></div></aside></div>}
    </div>
  );
}
