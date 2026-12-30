export interface VahajProduct {
  id: string;
  title: string;
  carat: string; // e.g. "عيار ۱۸"
  color: string; // e.g. "زرد", "سفید", "رزگلد"
  rawImageUrl: string;
  studioImageUrl: string;
  reelUrl?: string;
  caption: string;
  hashtags: string[];
  created_at?: string;
  updated_at?: string;
}

export interface VahajSubscription {
  id: string;
  userEmail: string;
  userName: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  note?: string;
  created_at?: string;
  updated_at?: string;
}

export interface VahajCalendarEvent {
  id: string;
  date: string;
  occasion: string;
  suggestedTitle: string;
  platform: 'instagram' | 'telegram' | 'whatsapp' | 'all';
  status: 'scheduled' | 'draft' | 'published';
  created_at?: string;
  updated_at?: string;
}

export interface VahajUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended';
  profile?: {
    shopName?: string;
    city?: string;
    goal?: string;
  };
  plan?: {
    id: string;
    name: string;
    status: string;
    updated_at: string;
  };
  created_at?: string;
  updated_at?: string;
}

export interface VahajContentItem {
  id: string;
  kind: 'text' | 'image' | 'video';
  title: string;
  body: string;
  mediaPath?: string;
  mediaUrl?: string;
  status: 'draft' | 'published';
  created_at?: string;
  updated_at?: string;
}
