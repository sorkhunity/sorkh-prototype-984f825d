export interface SubscriptionRecord {
  id: string;
  buyer: string;
  buyer_email: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: string;
  note?: string;
  created_at: string;
}

export interface ContentRecord {
  id: string;
  kind: string;
  title: string;
  body: string;
  mediaPath?: string;
  mediaUrl?: string;
  status: string;
  created_at: string;
}

// Global simulated DB and Auth for Vahaj AI
class MemoryDB {
  private stores: Record<string, any[]> = {};
  private listeners: Record<string, Array<() => void>> = {};

  constructor() {
    this.stores = {
      products: [],
      calendar: [],
      subscriptions: [],
      content: [],
      users: [],
      purchases: []
    };
  }

  async list(collection: string, opts?: { where?: Record<string, any>; order?: { field: string; dir: 'asc' | 'desc' } }): Promise<any[]> {
    const items = this.stores[collection] || [];
    let result = [...items];
    if (opts?.where) {
      result = result.filter(item => {
        return Object.entries(opts.where!).every(([k, v]) => item[k] === v);
      });
    }
    if (opts?.order) {
      const { field, dir } = opts.order;
      result.sort((a, b) => {
        if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
        if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }

  async query(collection: string, opts?: any): Promise<{ rows: any[]; total: number }> {
    const rows = await this.list(collection, opts);
    return { rows, total: rows.length };
  }

  async get(collection: string, id: string): Promise<any | null> {
    const items = this.stores[collection] || [];
    return items.find(item => item.id === id) || null;
  }

  async insert(collection: string, data: any): Promise<any> {
    if (!this.stores[collection]) this.stores[collection] = [];
    const newItem = {
      id: 'id_' + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...data
    };
    this.stores[collection].push(newItem);
    this.notify(collection);
    return newItem;
  }

  async update(collection: string, id: string, patch: any): Promise<any> {
    const items = this.stores[collection] || [];
    const index = items.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Not found');
    const updated = {
      ...items[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    items[index] = updated;
    this.notify(collection);
    return updated;
  }

  async remove(collection: string, id: string): Promise<void> {
    const items = this.stores[collection] || [];
    this.stores[collection] = items.filter(item => item.id !== id);
    this.notify(collection);
  }

  subscribe(collection: string, cb: () => void): () => void {
    if (!this.listeners[collection]) this.listeners[collection] = [];
    this.listeners[collection].push(cb);
    return () => {
      this.listeners[collection] = (this.listeners[collection] || []).filter(fn => fn !== cb);
    };
  }

  private notify(collection: string) {
    (this.listeners[collection] || []).forEach(cb => cb());
  }
}

export const db = new MemoryDB();

// Mock Auth manager
class MockAuth {
  private currentUser: any = {
    id: 'user_owner_1',
    name: 'مدیر اصلی وهج',
    email: 'owner@vahaj.ai',
    role: 'owner',
    status: 'active',
    plan: { id: 'enterprise', name: 'اشتراک سازمانی وی‌آی‌پی', status: 'approved', updated_at: new Date().toISOString() },
    profile: { shop: 'گالری لوکس طلا و جواهر تهران' },
    created_at: new Date().toISOString()
  };

  private usersList: any[] = [
    {
      id: 'user_owner_1',
      name: 'مدیر اصلی وهج',
      email: 'owner@vahaj.ai',
      role: 'owner',
      status: 'active',
      plan: { id: 'enterprise', name: 'اشتراک سازمانی وی‌آی‌پی', status: 'approved', updated_at: new Date().toISOString() },
      profile: { shop: 'گالری لوکس طلا' },
      created_at: new Date().toISOString()
    },
    {
      id: 'user_member_2',
      name: 'سارا ناصری',
      email: 'sara@jewelry.ir',
      role: 'member',
      status: 'active',
      plan: { id: 'pro', name: 'بسته حرفه‌ای گالری‌ها', status: 'approved', updated_at: new Date().toISOString() },
      profile: { shop: 'گالری طلای نگین' },
      created_at: new Date().toISOString()
    }
  ];

  private purchasesList: any[] = [
    {
      id: 'pur_1',
      buyer: 'سارا ناصری',
      buyer_email: 'sara@jewelry.ir',
      planId: 'pro',
      planName: 'بسته حرفه‌ای گالری‌ها',
      amount: 4900000,
      currency: 'IRT',
      status: 'approved',
      created_at: new Date().toISOString()
    }
  ];

  async me() {
    return {
      actorId: this.currentUser?.id || null,
      role: this.currentUser?.role || 'visitor',
      user: this.currentUser
    };
  }

  async login(credentials: { email: string; password?: string }) {
    if (credentials.email === 'owner@vahaj.ai') {
      this.currentUser = this.usersList.find(u => u.role === 'owner') || this.currentUser;
    } else {
      let found = this.usersList.find(u => u.email === credentials.email);
      if (!found) {
        found = {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          name: credentials.email.split('@')[0],
          email: credentials.email,
          role: 'member',
          status: 'active',
          profile: { shop: 'طلافروشی محلی' },
          created_at: new Date().toISOString()
        };
        this.usersList.push(found);
      }
      this.currentUser = found;
    }
    return { user: this.currentUser };
  }

  async loginWithGoogle() {
    this.currentUser = this.usersList[0]; // Owner for demo simplicity
    return { user: this.currentUser };
  }

  async logout() {
    this.currentUser = null;
    return { success: true };
  }

  async register(data: { name: string; email: string; password?: string; profile?: any }) {
    const newUser = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      role: 'member',
      status: 'active',
      profile: data.profile || {},
      created_at: new Date().toISOString()
    };
    this.usersList.push(newUser);
    this.currentUser = newUser;
    return { user: newUser };
  }

  async updateProfile(patch: { name?: string; profile?: any }) {
    if (!this.currentUser) throw new Error('Not signed in');
    this.currentUser = { ...this.currentUser, ...patch };
    return { user: this.currentUser };
  }

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }) {
    const purchase = {
      id: 'pur_' + Math.random().toString(36).substr(2, 9),
      buyer: this.currentUser?.name || 'کاربر مهمان',
      buyer_email: this.currentUser?.email || '',
      planId: data.planId,
      planName: data.planName,
      amount: data.amount,
      currency: data.currency,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    this.purchasesList.push(purchase);
    if (this.currentUser) {
      this.currentUser.plan = { id: data.planId, name: data.planName, status: 'pending', updated_at: new Date().toISOString() };
    }
    return purchase;
  }

  async listPurchases() {
    return this.purchasesList;
  }

  async listUsers(search?: string) {
    if (!search) return this.usersList;
    const q = search.toLowerCase();
    return this.usersList.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }

  async setUserStatus(userId: string, status: string) {
    const u = this.usersList.find(item => item.id === userId);
    if (u) u.status = status;
    return { success: true };
  }

  async reviewPurchase(purchaseId: string, status: string, note?: string) {
    const p = this.purchasesList.find(item => item.id === purchaseId);
    if (p) {
      p.status = status;
      p.note = note;
    }
    return { success: true };
  }

  async listContent() {
    return await db.list('content');
  }

  async saveContent(data: any) {
    return await db.insert('content', data);
  }

  async deleteContent(id: string) {
    return await db.remove('content', id);
  }

  async uploadMedia(file: any) {
  return {
  path: 'media_sample.jpg',
  kind: 'image',
  url: file?.name ? URL.createObjectURL(file) : '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
  name: file?.name || 'sample.jpg',
  size: file?.size || 1024,
  mimeType: file?.type || 'image/jpeg'
  };
  }
}

export const auth = new MockAuth();

(window as any).db = db;
(window as any).auth = auth;
