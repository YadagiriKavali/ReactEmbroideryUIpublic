// ─────────────────────────────────────────────────────────────────────────────
// api.js — BEST Embroidery Designs
// ─────────────────────────────────────────────────────────────────────────────
//const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const API_BASE ="https://embroideryapi-t9ju.onrender.com/api";
const request = async (url, options = {}) => {
  const token = localStorage.getItem("adminToken");
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return { success: false, message: err?.message || `Server error ${res.status}`, statusCode: res.status };
    }
    return res.json();
  } catch (e) {
    console.error("API Error:", url, e.message);
    return { success: false, message: "Could not connect to server." };
  }
};

export const api = {
  products: {
    getAll:        ()      => request("/products"),
    getFeatured:   ()      => request("/products/featured"),
    getById:       (id)    => request(`/products/${id}`),
    getByCategory: (id)    => request(`/products/category/${id}`),
    search:        (kw)    => request(`/products/search?keyword=${encodeURIComponent(kw)}`),
    create:        (d)     => request("/products",       { method:"POST",   body:JSON.stringify(d) }),
    update:        (id, d) => request(`/products/${id}`, { method:"PUT",    body:JSON.stringify(d) }),
    delete:        (id)    => request(`/products/${id}`, { method:"DELETE" }),
  },
  categories: {
    getAll:  ()      => request("/categories"),
    create:  (d)     => request("/categories",       { method:"POST",   body:JSON.stringify(d) }),
    update:  (id, d) => request(`/categories/${id}`, { method:"PUT",    body:JSON.stringify(d) }),
    delete:  (id)    => request(`/categories/${id}`, { method:"DELETE" }),
  },
  orders: {
    getAll:        ()      => request("/orders"),
    getById:       (id)    => request(`/orders/${id}`),
    getByCustomer: (cid)   => request(`/orders/customer/${cid}`),
    create:        (d)     => request("/orders", { method:"POST", body:JSON.stringify(d) }),
    updateStatus:  (id, s) => request(`/orders/${id}/status`, { method:"PATCH", body:JSON.stringify(s) }),
  },
  customers: {
    getAll:      ()      => request("/customers"),
    getById:     (id)    => request(`/customers/${id}`),
    getByMobile: (mob)   => request(`/customers/mobile/${encodeURIComponent(mob)}`),
    register:    (d)     => request("/customers/register", { method:"POST", body:JSON.stringify(d) }),
    update:      (id, d) => request(`/customers/${id}`,    { method:"PUT",  body:JSON.stringify(d) }),
  },
  offers: {
    getAll:      ()      => request("/specialoffers"),
    getAlerts:   ()      => request("/specialoffers/alerts"),
    getById:     (id)    => request(`/specialoffers/${id}`),
    create:      (d)     => request("/specialoffers",       { method:"POST",   body:JSON.stringify(d) }),
    update:      (id, d) => request(`/specialoffers/${id}`, { method:"PUT",    body:JSON.stringify(d) }),
    delete:      (id)    => request(`/specialoffers/${id}`, { method:"DELETE" }),
    toggle:      (id)    => request(`/specialoffers/${id}/toggle`, { method:"PATCH" }),
    toggleAlert: (id)    => request(`/specialoffers/${id}/alert`,  { method:"PATCH" }),
  },
  testimonials: {
    getAll:  ()  => request("/testimonials"),
    create:  (d) => request("/testimonials", { method:"POST", body:JSON.stringify(d) }),
  },
  heroBanners: {
    getActive: ()      => request("/herobanners/active"),
    getAll:    ()      => request("/herobanners"),
    create:    (d)     => request("/herobanners",       { method:"POST",   body:JSON.stringify(d) }),
    update:    (id, d) => request(`/herobanners/${id}`, { method:"PUT",    body:JSON.stringify(d) }),
    delete:    (id)    => request(`/herobanners/${id}`, { method:"DELETE" }),
    toggle:    (id)    => request(`/herobanners/${id}/toggle`, { method:"PATCH" }),
  },
  siteSettings: {
    getAll:     ()      => request("/sitesettings"),
    update:     (key,v) => request(`/sitesettings/${key}`, { method:"PUT", body:JSON.stringify({ value:v }) }),
    updateBulk: (d)     => request("/sitesettings/bulk",   { method:"PUT", body:JSON.stringify({ settings:d }) }),
  },
  payment: {
    submitUpi:      (d)     => request("/payment/upi",            { method:"POST",  body:JSON.stringify(d) }),
    getAll:         ()      => request("/payment"),
    getPending:     ()      => request("/payment/pending"),
    getByOrder:     (id)    => request(`/payment/order/${id}`),
    verify:         (id, d) => request(`/payment/${id}/verify`,   { method:"PATCH", body:JSON.stringify(d) }),
    updateTracking: (id, d) => request(`/payment/${id}/tracking`, { method:"PATCH", body:JSON.stringify(d) }),
  },
  serviceCharges: {
    get:       ()       => request("/servicecharges"),
    calculate: (amount) => request(`/servicecharges/calculate?amount=${amount}`),
  },
  appConfig: {
    get:        ()  => request("/appconfig"),
    getVersion: ()  => request("/appconfig/version"),
    update:     (d) => request("/appconfig", { method:"PUT", body:JSON.stringify(d) }),
  },
  version: {
    check: (v = "1.0.0") => request(`/version/check?clientVersion=${v}`),
    get:   ()             => request("/version"),
  },
  auth: {
    login:          (username, password) => request("/auth/login",           { method:"POST", body:JSON.stringify({ username, password }) }),
    changePassword: (dto)                => request("/auth/change-password", { method:"POST", body:JSON.stringify(dto) }),
    register:       (dto)                => request("/auth/register",        { method:"POST", body:JSON.stringify(dto) }),
  },
};
