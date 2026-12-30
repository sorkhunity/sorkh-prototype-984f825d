// Global async persistence and auth library for Vahaj AI SaaS
import { INITIAL_PRODUCTS, INITIAL_CALENDAR, INITIAL_SUBSCRIPTIONS, INITIAL_USERS, INITIAL_CONTENT } from '../data/mockData';

const STORAGE_PREFIX = 'vahaj_ai_db_v1_';

function getStore<T>(collection: string, initial: T[]): T[] {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + collection);
    if (!raw) {
      localStorage.setItem(STORAGE_PREFIX + collection, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return initial;
  }
}

function saveStore<T>(collection: string, data: T[]): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + collection, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('vahaj_db_change', { detail: { collection } }));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

// Initialise default stores
const collections: Record<string, any[]> = {
  products: getStore('products', INITIAL_PRODUCTS),
  calendar: getStore('calendar', INITIAL_CALENDAR),
  subscriptions: getStore('subscriptions', INITIAL_SUBSCRIPTIONS),
  users: getStore('users', INITIAL_USERS),
  content: getStore('content', INITIAL_CONTENT),
  purchases: getStore('purchases', []),
  requests: getStore('requests', [])
};

const listeners: Record<string, Set<() => void>> = {};

export const db = {
  async list(collection: string, opts?: { limit?: number; offset?: number; order?: { field: string; dir: 'asc' | 'desc' } }): Promise<any[]> {
    await new Promise(r => setTimeout(r, 30));
    const items = collections[collection] || [];
    let result = [...items];
    if (opts?.order) {
      const { field, dir } = opts.order;
      result.sort((a, b) => {
        const va = a[field] ?? '';
        const vb = b[field] ?? '';
        if (va < vb) return dir === 'asc' ? -1 : 1;
        if (va > vb) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    if (opts?.limit !== undefined) {
      const offset = opts.offset || 0;
      result = result.slice(offset, offset + opts.limit);
    }
    return result;
  },

  async query(collection: string, opts?: { limit?: number; offset?: number; where?: Record<string, any>; search?: { q: string; fields: string[] }; order?: { field: string; dir: 'asc' | 'desc' } }): Promise<{ rows: any[]; total: number; limit: number; offset: number }> {
    await new Promise(r => setTimeout(r, 40));
    let items = collections[collection] || [];
    
    if (opts?.where) {
      items = items.filter(item => {
        for (const [k, v] of Object.entries(opts.where!)) {
          if (item[k] !== v) return false;
        }
        return true;
      });
    }

    if (opts?.search && opts.search.q) {
      const q = opts.search.q.trim().toLocaleLowerCase('fa').replace(/[يئ]/g, 'ی').replace(/ك/g, 'ک');
      const fields = opts.search.fields || ['title', 'name'];
      items = items.filter(item => {
        return fields.some(f => {
          const val = String(item[f] || '').toLocaleLowerCase('fa').replace(/[يئ]/g, 'ی').replace(/ك/g, 'ک');
          return val.includes(q);
        });
      });
    }

    const total = items.length;
    
    if (opts?.order) {
      const { field, dir } = opts.order;
      items.sort((a, b) => {
        const va = a[field] ?? '';
        const vb = b[field] ?? '';
        if (va < vb) return dir === 'asc' ? -1 : 1;
        if (va > vb) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    const limit = opts?.limit !== undefined ? opts.limit : items.length;
    const offset = opts?.offset || 0;
    const rows = items.slice(offset, offset + limit);

    return { rows, total, limit, offset };
  },

  async get(collection: string, id: string): Promise<any | null> {
    await new Promise(r => setTimeout(r, 20));
    const items = collections[collection] || [];
    return items.find((item: any) => item.id === id) || null;
  },

  async insert(collection: string, data: any): Promise<any> {
    await new Promise(r => setTimeout(r, 50));
    if (!collections[collection]) collections[collection] = [];
    const id = collection.slice(0, 3) + '_' + Math.random().toString(36).substr(2, 9);
    const now = new Date().toISOString();
    const newRow = { id, created_at: now, updated_at: now, ...data };
    collections[collection].unshift(newRow);
    saveStore(collection, collections[collection]);
    triggerSubscribers(collection);
    return newRow;
  },

  async update(collection: string, id: string, patch: any): Promise<any> {
    await new Promise(r => setTimeout(r, 50));
    if (!collections[collection]) collections[collection] = [];
    let updated = null;
    collections[collection] = collections[collection].map((item: any) => {
      if (item.id === id) {
        updated = { ...item, ...patch, updated_at: new Date().toISOString() };
        return updated;
      }
      return item;
    });
    saveStore(collection, collections[collection]);
    triggerSubscribers(collection);
    return updated;
  },

  async remove(collection: string, id: string): Promise<boolean> {
    await new Promise(r => setTimeout(r, 40));
    if (!collections[collection]) collections[collection] = [];
    const before = collections[collection].length;
    collections[collection] = collections[collection].filter((item: any) => item.id !== id);
    saveStore(collection, collections[collection]);
    triggerSubscribers(collection);
    return collections[collection].length < before;
  },

  subscribe(collection: string, cb: () => void): () => void {
    if (!listeners[collection]) listeners[collection] = new Set();
    listeners[collection].add(cb);
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.collection === collection) {
        cb();
      }
    };
    window.addEventListener('vahaj_db_change', handler as EventListener);
    return () => {
      listeners[collection]?.delete(cb);
      window.removeEventListener('vahaj_db_change', handler as EventListener);
    };
  }
};

function triggerSubscribers(collection: string) {
  listeners[collection]?.forEach(cb => cb());
}

// Authentication & Owner SaaS system
const AUTH_SESSION_KEY = 'vahaj_current_session_user';

export const auth = {
  async me(): Promise<{ actorId: string; role: 'owner' | 'admin' | 'member'; user: any | null }> {
    await new Promise(r => setTimeout(r, 20));
    try {
      const raw = localStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) return { actorId: 'anon_00', role: 'member', user: null };
      const user = JSON.parse(raw);
      return {
        actorId: user.id || 'user_01',
        role: user.role === 'owner' ? 'owner' : 'member',
        user
      };
    } catch {
      return { actorId: 'anon_00', role: 'member', user: null };
    }
  },

  async login(credentials: { email: string; password?: string }): Promise<{ user: any }> {
    await new Promise(r => setTimeout(r, 300));
    const users = collections.users || [];
    const email = credentials.email.trim().toLowerCase();
    
    // Check owner
    if (email === 'owner@vahaj.ai' || email === 'owner') {
      const ownerUser = users.find((u: any) => u.role === 'owner') || {
        id: 'user_owner_vahaj_01',
        name: 'مدیر ارشد وهج',
        email: 'owner@vahaj.ai',
        role: 'owner',
        status: 'active',
        profile: { shopName: 'دفتر مرکزی وهج', city: 'تهران', goal: 'مدیریت پلتفرم' }
      };
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(ownerUser));
      return { user: ownerUser };
    }

    let found = users.find((u: any) => u.email.toLowerCase() === email);
    if (!found) {
      // Auto register member if not exists
      found = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0] || 'کاربر گالری',
        email,
        role: 'member',
        status: 'active',
        profile: { shopName: 'گالری طلا', city: 'تهران', goal: 'تولید محتوا' },
        created_at: new Date().toISOString()
      };
      users.push(found);
      saveStore('users', users);
    }

    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(found));
    return { user: found };
  },

  async loginWithGoogle(): Promise<{ user: any }> {
    await new Promise(r => setTimeout(r, 500));
    const users = collections.users || [];
    let googleUser = users.find((u: any) => u.email === 'aria.gold@gmail.com') || users[1] || {
      id: 'user_google_01',
      name: 'سهراب گالری‌دار',
      email: 'aria.gold@gmail.com',
      role: 'member',
      status: 'active',
      profile: { shopName: 'گالری طلای آریا', city: 'تهران', goal: 'افزایش فروش اینستاگرام' },
      created_at: new Date().toISOString()
    };
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(googleUser));
    return { user: googleUser };
  },

  async register(data: { name: string; email: string; password?: string; profile?: any }): Promise<{ user: any }> {
    await new Promise(r => setTimeout(r, 400));
    const users = collections.users || [];
    const newUser = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      role: 'member',
      status: 'active',
      profile: data.profile || { shopName: 'گالری طلا', city: 'تهران', goal: 'تولید محتوا' },
      created_at: new Date().toISOString()
    };
    users.push(newUser);
    saveStore('users', users);
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(newUser));
    return { user: newUser };
  },

  async logout(): Promise<void> {
    await new Promise(r => setTimeout(r, 100));
    localStorage.removeItem(AUTH_SESSION_KEY);
  },

  async updateProfile(patch: { name?: string; profile?: any }): Promise<{ user: any }> {
    await new Promise(r => setTimeout(r, 200));
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) throw new Error('Not signed in');
    const user = JSON.parse(raw);
    const updated = { ...user, ...patch, profile: { ...user.profile, ...(patch.profile || {}) } };
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(updated));
    
    // Update in users collection
    const users = collections.users || [];
    collections.users = users.map((u: any) => u.id === updated.id ? updated : u);
    saveStore('users', collections.users);
    return { user: updated };
  },

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }): Promise<any> {
    const session = await this.me();
    if (!session.user) throw new Error('لطفاً ابتدا وارد حساب خود شوید');
    const purchase = {
      id: 'sub_' + Math.random().toString(36).substr(2, 9),
      userEmail: session.user.email,
      userName: session.user.name || session.user.profile?.shopName || 'گالری',
      planName: data.planName,
      amount: data.amount,
      currency: data.currency || 'تومان',
      status: 'pending',
      note: 'درخواست خرید اشتراک ثبت شد',
      created_at: new Date().toISOString()
    };
    await db.insert('subscriptions', purchase);
    return purchase;
  },

  async listPurchases(): Promise<any[]> {
    return await db.list('subscriptions', { order: { field: 'created_at', dir: 'desc' } });
  },

  async listUsers(search?: string): Promise<any[]> {
    const users = await db.list('users');
    if (!search) return users;
    const q = search.trim().toLowerCase();
    return users.filter((u: any) => (u.name + ' ' + u.email + ' ' + (u.profile?.shopName || '')).toLowerCase().includes(q));
  },

  async setUserStatus(userId: string, status: 'active' | 'suspended'): Promise<any> {
    return await db.update('users', userId, { status });
  },

  async reviewPurchase(purchaseId: string, status: 'approved' | 'rejected', note: string): Promise<any> {
    return await db.update('subscriptions', purchaseId, { status, note });
  },

  async listContent(): Promise<any[]> {
    return await db.list('content', { order: { field: 'created_at', dir: 'desc' } });
  },

  async saveContent(data: { kind: string; title: string; body: string; status: 'draft' | 'published'; mediaPath?: string }): Promise<any> {
    return await db.insert('content', data);
  },

  async deleteContent(contentId: string): Promise<boolean> {
    return await db.remove('content', contentId);
  },

  async uploadMedia(file: File): Promise<any> {
    await new Promise(r => setTimeout(r, 600));
    return {
      path: file.name,
      kind: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      mimeType: file.type
    };
  }
};
