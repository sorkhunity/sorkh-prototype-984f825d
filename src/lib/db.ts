// Refactored database client (under 200 lines)
export interface QueryOpts {
  limit?: number;
  offset?: number;
  where?: Record<string, any>;
  search?: { q: string; fields: string[] };
  order?: { field: string; dir: "asc" | "desc" };
}

class Database {
  private store: Map<string, any[]> = new Map();
  private listeners: Map<string, Set<Function>> = new Map();

  constructor() {
    this.initDefaultData();
  }

  private initDefaultData() {
    try {
      const saved = localStorage.getItem("vahaj_db_store_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        for (const [k, v] of Object.entries(parsed)) {
          this.store.set(k, v as any[]);
        }
        return;
      }
    } catch {}

    // Seed default products
    this.store.set("products", [
      { id: "prod_1", title: "مجموعه میزهای مدیریتی ارگونومیک", carat: "چوب طبیعی", color: "گردویی", rawImageUrl: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg", studioImageUrl: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg", caption: "طراحی مدرن و ارگونومیک برای افزایش بهره‌وری تیم در محیط‌های کاری حرفه‌ای.", hashtags: ["ارگونومیک", "میز_مدیریتی", "مبلمان_اداری"], created_at: new Date().toISOString() },
      { id: "prod_2", title: "پارتیشن آکوستیک و تفکیک فضا", carat: "MDF و شیشه", color: "خاکستری", rawImageUrl: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg", studioImageUrl: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg", caption: "ایجاد حریم خصوصی صوتی و بصری برای تمرکز بیشتر در دفاتر اشتراکی.", hashtags: ["پارتیشن", "آکوستیک", "دفتر_کار"], created_at: new Date().toISOString() }
    ]);
    this.store.set("content", [
      { id: "cont_1", kind: "text", title: "راهنمای چیدمان فضای کار پویا", body: "طراحی دکوراسیون داخلی اداری تاثیر مستقیمی بر خلاقیت و روحیه تیم دارد.", status: "published", created_at: new Date().toISOString() }
    ]);
    this.persist();
  }

  private persist() {
    try {
      const obj: Record<string, any[]> = {};
      this.store.forEach((v, k) => { obj[k] = v; });
      localStorage.setItem("vahaj_db_store_v1", JSON.stringify(obj));
    } catch {}
  }

  private notify(collection: string) {
    const set = this.listeners.get(collection);
    if (set) {
      set.forEach(cb => cb());
    }
  }

  async list(collection: string, opts?: { limit?: number; offset?: number }): Promise<any[]> {
    const items = this.store.get(collection) || [];
    let result = [...items].sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
    if (opts?.offset) {
      result = result.slice(opts.offset);
    }
    if (opts?.limit) {
      result = result.slice(0, opts.limit);
    }
    return result;
  }

  async query(collection: string, opts: QueryOpts = {}): Promise<{ rows: any[]; total: number; limit: number; offset: number }> {
    let items = this.store.get(collection) || [];
    if (opts.where) {
      items = items.filter(item => {
        for (const [k, v] of Object.entries(opts.where || {})) {
          if (item[k] !== v) return false;
        }
        return true;
      });
    }
    if (opts.search && opts.search.q) {
      const q = opts.search.q.toLowerCase().trim();
      const fields = opts.search.fields || [];
      items = items.filter(item => {
        return fields.some(f => String(item[f] || "").toLowerCase().includes(q));
      });
    }
    const total = items.length;
    items.sort((a, b) => {
      const field = opts.order?.field || "created_at";
      const dir = opts.order?.dir === "asc" ? 1 : -1;
      return (new Date(a[field] || 0).getTime() - new Date(b[field] || 0).getTime()) * dir;
    });

    const limit = opts.limit || 50;
    const offset = opts.offset || 0;
    const rows = items.slice(offset, offset + limit);
    return { rows, total, limit, offset };
  }

  async get(collection: string, id: string): Promise<any | null> {
    const items = this.store.get(collection) || [];
    return items.find(i => i.id === id) || null;
  }

  async insert(collection: string, data: any): Promise<any> {
    const items = this.store.get(collection) || [];
    const item = {
      id: collection.slice(0, 3) + "_" + Math.random().toString(36).substr(2, 9),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    items.unshift(item);
    this.store.set(collection, items);
    this.persist();
    this.notify(collection);
    return item;
  }

  async update(collection: string, id: string, patch: any): Promise<any> {
    const items = this.store.get(collection) || [];
    const index = items.findIndex(i => i.id === id);
    if (index === -1) throw new Error("Item not found");
    const updated = {
      ...items[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    items[index] = updated;
    this.store.set(collection, items);
    this.persist();
    this.notify(collection);
    return updated;
  }

  async remove(collection: string, id: string): Promise<boolean> {
    const items = this.store.get(collection) || [];
    const filtered = items.filter(i => i.id !== id);
    this.store.set(collection, filtered);
    this.persist();
    this.notify(collection);
    return true;
  }

  subscribe(collection: string, cb: Function): () => void {
    if (!this.listeners.has(collection)) {
      this.listeners.set(collection, new Set());
    }
    this.listeners.get(collection)!.add(cb);
    return () => {
      this.listeners.get(collection)?.delete(cb);
    };
  }
}

export const db = new Database();
