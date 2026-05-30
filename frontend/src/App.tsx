import { ChevronRight, Filter, Gauge, ImagePlus, Lock, Menu, PackageCheck, Search, ShieldCheck, ShoppingCart, Waves, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import { buildWhatsAppUrl } from "./whatsapp";
import type { ColorOption, GsmOption, Product } from "./types";

type Page = "home" | "products" | "custom" | "admin";

const categories = ["Waterproof Covers", "Transport Covers", "Agriculture", "Construction"];

function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [gsmOptions, setGsmOptions] = useState<GsmOption[]>([]);
  const [colors, setColors] = useState<ColorOption[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    api.products().then(setProducts);
    api.gsmOptions().then(setGsmOptions);
    api.colors().then(setColors);
  }, []);

  const selectedProduct = products.find((product) => product.id === selectedProductId) || products[0];

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    setSelectedProductId(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="site-header">
        <button className="brand" onClick={() => navigate("home")} aria-label="Go home">
          <span className="brand-mark">ST</span>
          <span>
            <strong>ShieldTarp</strong>
            <small>Industrial Tarpaulins</small>
          </span>
        </button>
        <button className="icon-button mobile-only" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "open" : ""}>
          <button onClick={() => navigate("home")}>Home</button>
          <button onClick={() => navigate("products")}>Products</button>
          <button onClick={() => navigate("custom")}>Custom Size</button>
          <button onClick={() => navigate("admin")}>Admin</button>
          <a className="nav-cta" href="#whatsapp" onClick={() => navigate("custom")}>Get Quote</a>
        </nav>
      </header>

      {page === "home" && <Home products={products} gsmOptions={gsmOptions} colors={colors} onExplore={() => navigate("products")} onCustom={() => navigate("custom")} />}
      {page === "products" && selectedProductId === null && <ProductListing products={products} colors={colors} gsmOptions={gsmOptions} onSelect={setSelectedProductId} />}
      {page === "products" && selectedProductId !== null && selectedProduct && <ProductDetails product={selectedProduct} colors={colors} gsmOptions={gsmOptions} />}
      {page === "custom" && <CustomTarpaulin products={products} colors={colors} gsmOptions={gsmOptions} />}
      {page === "admin" && <AdminPanel products={products} colors={colors} gsmOptions={gsmOptions} onProductCreated={(product) => setProducts((current) => [...current, product])} />}

      <footer>
        <strong>ShieldTarp Industries</strong>
        <span>Waterproof HDPE tarpaulin manufacturing, custom sizing, and bulk supply.</span>
      </footer>
    </>
  );
}

function Home({ products, gsmOptions, colors, onExplore, onCustom }: { products: Product[]; gsmOptions: GsmOption[]; colors: ColorOption[]; onExplore: () => void; onCustom: () => void }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Factory-direct waterproof covers</span>
          <h1>Tarpaulins built for transport, farms, sites, and monsoon storage.</h1>
          <p>Choose GSM, color, size, and finish. Get a calculated quote instantly and send the order summary through WhatsApp.</p>
          <div className="hero-actions">
            <button className="primary" onClick={onExplore}>Shop Products <ChevronRight size={18} /></button>
            <button className="secondary" onClick={onCustom}>Custom Size</button>
          </div>
        </div>
        <div className="hero-panel">
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80" alt="Tarpaulin covered logistics yard" />
          <div className="hero-stat"><strong>250 GSM</strong><span>Industrial grade available</span></div>
        </div>
      </section>

      <section className="band">
        <SectionTitle eyebrow="Catalogue" title="Product Categories" />
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category}>
              <PackageCheck />
              <h3>{category}</h3>
              <p>Ready stock, custom stitching, reinforced eyelets, and bulk dispatch.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <SectionTitle eyebrow="Popular strength" title="GSM Options" />
          <div className="gsm-grid">
            {gsmOptions.map((gsm) => <button className="gsm-chip" key={gsm.id}>{gsm.value}<span>GSM</span></button>)}
          </div>
        </div>
        <div>
          <SectionTitle eyebrow="Stock colors" title="Available Colors" />
          <div className="color-grid">
            {colors.map((color) => (
              <span className="color-swatch" key={color.id}>
                <i style={{ backgroundColor: color.hexCode }} />
                {color.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="features">
        <SectionTitle eyebrow="Built tough" title="Industrial Features" />
        <div className="feature-grid">
          {[["Waterproof", Waves], ["UV Stabilized", ShieldCheck], ["Multiple GSM", Gauge]].map(([label, Icon]) => (
            <article key={label as string}>
              <Icon />
              <h3>{label as string}</h3>
              <p>Designed for harsh outdoor exposure, repeat folding, and commercial handling.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="product-strip">
        {products.filter((product) => product.popular).map((product) => (
          <article className="wide-product" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div>
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function ProductListing({ products, colors, gsmOptions, onSelect }: { products: Product[]; colors: ColorOption[]; gsmOptions: GsmOption[]; onSelect: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [gsm, setGsm] = useState("All");
  const [color, setColor] = useState("All");
  const [size, setSize] = useState("All");
  const sizes = Array.from(new Set(products.flatMap((product) => product.sizes)));

  const filtered = products.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.category.toLowerCase().includes(query.toLowerCase());
    const matchesGsm = gsm === "All" || product.gsmOptions.includes(Number(gsm));
    const matchesColor = color === "All" || product.colors.includes(color);
    const matchesSize = size === "All" || product.sizes.includes(size);
    return matchesQuery && matchesGsm && matchesColor && matchesSize;
  });

  return (
    <main className="page-shell">
      <SectionTitle eyebrow="Browse stock" title="Tarpaulin Products" />
      <div className="filters">
        <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product or category" /></label>
        <Select icon={<Filter size={16} />} value={gsm} onChange={setGsm} options={["All", ...gsmOptions.map((item) => String(item.value))]} />
        <Select value={color} onChange={setColor} options={["All", ...colors.map((item) => item.name)]} />
        <Select value={size} onChange={setSize} options={["All", ...sizes]} />
      </div>
      <div className="product-grid">
        {filtered.map((product) => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-body">
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <strong>From INR {product.basePrice.toLocaleString("en-IN")}</strong>
              <button className="primary" onClick={() => onSelect(product.id)}>View Details</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function ProductDetails({ product, colors, gsmOptions }: { product: Product; colors: ColorOption[]; gsmOptions: GsmOption[] }) {
  const productGsm = gsmOptions.filter((item) => product.gsmOptions.includes(item.value));
  const [gsm, setGsm] = useState(productGsm[0]?.value || 150);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [image, setImage] = useState(product.images[0]);
  const [length, width] = size.split(" x ").map((part) => Number(part.replace(" ft", "")));
  const pricePerSqFt = gsmOptions.find((item) => item.value === gsm)?.pricePerSqFt || 10;
  const calculatedPrice = Math.round(length * width * pricePerSqFt * quantity);

  const order = () => {
    const summary = { productName: product.name, gsm, color, length, width, quantity, calculatedPrice };
    api.createInquiry(summary);
    window.open(buildWhatsAppUrl(summary), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="details-page">
      <div className="gallery">
        <img className="main-image" src={image} alt={product.name} />
        <div className="thumb-row">
          {product.images.map((item) => <button key={item} onClick={() => setImage(item)}><img src={item} alt="" /></button>)}
        </div>
      </div>
      <div className="detail-copy">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <ControlGroup label="GSM" items={productGsm.map((item) => String(item.value))} value={String(gsm)} onChange={(value) => setGsm(Number(value))} />
        <ControlGroup label="Color" items={product.colors} value={color} onChange={setColor} swatches={colors} />
        <ControlGroup label="Size" items={product.sizes} value={size} onChange={setSize} />
        <label className="quantity">Quantity<input type="number" min="1" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></label>
        <div className="price-line"><span>Estimated Price</span><strong>INR {calculatedPrice.toLocaleString("en-IN")}</strong></div>
        <ul className="spec-list">{product.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
        <button className="whatsapp-button" onClick={order}><ShoppingCart size={18} /> WhatsApp Order</button>
      </div>
    </main>
  );
}

function CustomTarpaulin({ products, colors, gsmOptions }: { products: Product[]; colors: ColorOption[]; gsmOptions: GsmOption[] }) {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(18);
  const [gsm, setGsm] = useState(gsmOptions[2]?.value || 150);
  const [color, setColor] = useState(colors[0]?.name || "Royal Blue");
  const [quantity, setQuantity] = useState(1);
  const availableColors = useMemo(() => {
    const names = new Set(products.filter((product) => product.gsmOptions.includes(gsm)).flatMap((product) => product.colors));
    const filtered = colors.filter((item) => names.has(item.name));
    return filtered.length > 0 ? filtered : colors;
  }, [colors, gsm, products]);
  const area = length * width;
  const pricePerSqFt = gsmOptions.find((item) => item.value === gsm)?.pricePerSqFt || 10;
  const calculatedPrice = Math.round(area * pricePerSqFt * quantity);

  useEffect(() => {
    if (availableColors.length > 0 && !availableColors.some((item) => item.name === color)) {
      setColor(availableColors[0].name);
    }
  }, [availableColors, color]);

  const order = () => {
    const summary = { productName: "Custom Size Tarpaulin", gsm, color, length, width, quantity, calculatedPrice };
    api.createInquiry(summary);
    window.open(buildWhatsAppUrl(summary), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="custom-page">
      <SectionTitle eyebrow="Made to measure" title="Custom Size Tarpaulin" />
      <div className="custom-layout">
        <form className="calculator">
          <label>Length in ft<input type="number" min="1" value={length} onChange={(event) => setLength(Number(event.target.value))} /></label>
          <label>Width in ft<input type="number" min="1" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label>
          <label>GSM<select value={gsm} onChange={(event) => setGsm(Number(event.target.value))}>{gsmOptions.map((item) => <option key={item.id} value={item.value}>{item.label}</option>)}</select></label>
          <label>Color<select value={color} onChange={(event) => setColor(event.target.value)}>{availableColors.map((item) => <option key={item.id}>{item.name}</option>)}</select></label>
          <label>Quantity<input type="number" min="1" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></label>
        </form>
        <div className="material-preview">
          <div className="fabric" style={{ backgroundColor: availableColors.find((item) => item.name === color)?.hexCode || "#155EEF" }} />
          <div className="summary-card">
            <h3>Inquiry Summary</h3>
            <p>{length} ft x {width} ft, {gsm} GSM, {color}</p>
            <div><span>Total Area</span><strong>{area.toLocaleString("en-IN")} sq ft</strong></div>
            <div><span>Calculated Price</span><strong>INR {calculatedPrice.toLocaleString("en-IN")}</strong></div>
            <button className="whatsapp-button" id="whatsapp" type="button" onClick={order}>Send WhatsApp Inquiry</button>
          </div>
        </div>
      </div>
    </main>
  );
}

function AdminPanel({ products, colors, gsmOptions, onProductCreated }: { products: Product[]; colors: ColorOption[]; gsmOptions: GsmOption[]; onProductCreated: (product: Product) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminName, setAdminName] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const [sizes, setSizes] = useState("9 x 12 ft, 12 x 18 ft");
  const [specs, setSpecs] = useState("Waterproof, UV stabilized");
  const [selectedGsm, setSelectedGsm] = useState<number[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [popular, setPopular] = useState(false);
  const [productMessage, setProductMessage] = useState("");
  const [productError, setProductError] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  const loggedIn = adminName.length > 0;

  const login = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError("Enter an email and password.");
      return;
    }

    try {
      setLoggingIn(true);
      setLoginError("");
      const admin = await api.adminLogin(email, password);
      setAdminName(admin.name);
      setEmail(admin.email);
      setPassword("");
    } catch (error) {
      setAdminName("");
      setLoginError(error instanceof Error ? error.message : "Admin login failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const toggleGsm = (value: number) => {
    setSelectedGsm((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  };

  const toggleColor = (name: string) => {
    setSelectedColors((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  };

  const addProduct = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!loggedIn) {
      setProductError("Login before adding products.");
      return;
    }
    if (!productName.trim() || !category.trim() || basePrice <= 0 || !imageUrl.trim() || selectedGsm.length === 0 || selectedColors.length === 0) {
      setProductError("Fill product name, category, price, image, GSM, and colors.");
      return;
    }

    try {
      setSavingProduct(true);
      setProductError("");
      setProductMessage("");
      const created = await api.createProduct({
        name: productName.trim(),
        category,
        description: description.trim(),
        basePrice,
        image: imageUrl.trim(),
        images: [imageUrl.trim()],
        colors: selectedColors,
        gsmOptions: selectedGsm,
        sizes: splitList(sizes),
        specs: splitList(specs),
        popular
      });
      onProductCreated(created);
      setProductMessage(`${created.name} added.`);
      setProductName("");
      setDescription("");
      setBasePrice(0);
      setImageUrl("");
      setPopular(false);
    } catch (error) {
      setProductError(error instanceof Error ? error.message : "Product could not be added.");
    } finally {
      setSavingProduct(false);
    }
  };

  return (
    <main className="admin-page">
      <SectionTitle eyebrow="Operations" title="Admin Panel" />
      <div className="admin-grid">
        <form className="login-box" onSubmit={login}>
          <Lock />
          <h3>{loggedIn ? "Admin Session" : "Admin Login"}</h3>
          <input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          {loginError && <p className="form-error">{loginError}</p>}
          {loggedIn && <p className="form-success">Logged in as {adminName}</p>}
          <button className="primary" type="submit" disabled={loggingIn}>{loggingIn ? "Logging in..." : "Login"}</button>
        </form>
        <form className="admin-form" onSubmit={addProduct}>
          <PackageCheck />
          <h3>Add Product</h3>
          <input placeholder="Product name" value={productName} onChange={(event) => setProductName(event.target.value)} disabled={!loggedIn} />
          <select value={category} onChange={(event) => setCategory(event.target.value)} disabled={!loggedIn}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <textarea placeholder="Description" value={description} onChange={(event) => setDescription(event.target.value)} disabled={!loggedIn} />
          <input placeholder="Base price" type="number" min="1" value={basePrice || ""} onChange={(event) => setBasePrice(Number(event.target.value))} disabled={!loggedIn} />
          <input placeholder="Image URL" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} disabled={!loggedIn} />
          <input placeholder="Sizes, comma separated" value={sizes} onChange={(event) => setSizes(event.target.value)} disabled={!loggedIn} />
          <input placeholder="Specs, comma separated" value={specs} onChange={(event) => setSpecs(event.target.value)} disabled={!loggedIn} />
          <div className="option-group">
            <span>GSM</span>
            {gsmOptions.map((item) => <button className={selectedGsm.includes(item.value) ? "active" : ""} type="button" key={item.id} onClick={() => toggleGsm(item.value)} disabled={!loggedIn}>{item.value}</button>)}
          </div>
          <div className="option-group">
            <span>Colors</span>
            {colors.map((item) => <button className={selectedColors.includes(item.name) ? "active" : ""} type="button" key={item.id} onClick={() => toggleColor(item.name)} disabled={!loggedIn}><i style={{ backgroundColor: item.hexCode }} />{item.name}</button>)}
          </div>
          <label className="check-row"><input type="checkbox" checked={popular} onChange={(event) => setPopular(event.target.checked)} disabled={!loggedIn} /> Popular product</label>
          {productError && <p className="form-error">{productError}</p>}
          {productMessage && <p className="form-success">{productMessage}</p>}
          <button className="primary" type="submit" disabled={!loggedIn || savingProduct}>{savingProduct ? "Adding..." : "Add Product"}</button>
        </form>
        <AdminTable title="Manage Products" rows={products.map((item) => [item.name, item.category, `INR ${item.basePrice}`])} />
        <AdminTable title="Manage GSM Options" rows={gsmOptions.map((item) => [String(item.value), item.label, `INR ${item.pricePerSqFt}/sq ft`])} />
        <AdminTable title="Manage Colors" rows={colors.map((item) => [item.name, item.hexCode, "Active"])} />
        <section className="upload-box">
          <ImagePlus />
          <h3>Upload Images</h3>
          <p>Backend endpoint accepts multipart product images and stores URL metadata.</p>
          <button className="secondary">Choose Image</button>
        </section>
      </div>
    </main>
  );
}

function AdminTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <section className="admin-table">
      <h3>{title}</h3>
      {rows.map((row) => <div className="table-row" key={row.join("-")}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}
    </section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2></div>;
}

function splitList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function Select({ value, onChange, options, icon }: { value: string; onChange: (value: string) => void; options: string[]; icon?: React.ReactNode }) {
  return <label className="select-box">{icon}<select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
}

function ControlGroup({ label, items, value, onChange, swatches }: { label: string; items: string[]; value: string; onChange: (value: string) => void; swatches?: ColorOption[] }) {
  return (
    <div className="control-group">
      <span>{label}</span>
      <div>
        {items.map((item) => (
          <button className={item === value ? "active" : ""} key={item} onClick={() => onChange(item)} type="button">
            {swatches && <i style={{ backgroundColor: swatches.find((swatch) => swatch.name === item)?.hexCode }} />}
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
