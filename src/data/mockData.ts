import { VahajProduct, VahajSubscription, VahajCalendarEvent, VahajUser, VahajContentItem } from '../types';

export const INITIAL_PRODUCTS: VahajProduct[] = [
  {
    id: 'prod_1',
    title: 'نیم‌ست طلا طرح اسلیمی نگین‌دار',
    carat: 'عيار ۱۸',
    color: 'زرد',
    rawImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    studioImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    reelUrl: 'https://assets.mixkit.co/videos/preview/mixkit-gold-jewelry-on-a-black-surface-41566-large.mp4',
    caption: '✨ درخشش اصالت و هنر ایرانی در نیم‌ست جدید اسلیمی. عیار ۱۸ خالص با طراحی بی‌نظیر برای مراسم‌های خاص شما. ارسال به سراسر کشور با بیمه کامل. 💎',
    hashtags: ['#طلا_مدرن', '#نیم_ست_طلا', '#جواهرات_لوکس', '#خرید_طلا', '#گالری_وهج']
  },
  {
    id: 'prod_2',
    title: 'انگشتر تک نگین برلیان تراش مارکیز',
    carat: 'عيار ۱۸',
    color: 'سفید',
    rawImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    studioImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    reelUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-gold-ring-41565-large.mp4',
    caption: '💍 نماد عشق و تعهد ابدی. انگشتر تک نگین برلیان با گواهی اصالت بین‌المللی. زیبایی خیره‌کننده در دستان شما. سفارش آنلاین و حضوری ✨',
    hashtags: ['#انگشتر_نامزدی', '#برلیان', '#طلا_سفید', '#جواهر_خاص', '#وهج_استودیو']
  },
  {
    id: 'prod_3',
    title: 'دستبند کارتیه ضخیم کلاسیک',
    carat: 'عيار ۱۸',
    color: 'رزگلد',
    rawImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    studioImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    reelUrl: 'https://assets.mixkit.co/videos/preview/mixkit-gold-jewelry-on-a-black-surface-41566-large.mp4',
    caption: '💫 استایل مدرن و قدرتمند با دستبند کارتیه رزگلد. مناسب استفاده روزمره و مهمانی‌های لاکچری. کیفیت ساخت عالی و اجرت مناسب.',
    hashtags: ['#دستبند_طلا', '#کارتیه', '#رزگلد', '#استایل_شیک', '#طلافروشی']
  },
  {
    id: 'prod_4',
    title: 'سرویس عروس مجلل مدل سلطنتی',
    carat: 'عيار ۱۸',
    color: 'زرد',
    rawImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    studioImageUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    reelUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-gold-ring-41565-large.mp4',
    caption: '👑 در شب عروسی مانند ستاره بدرخشید. سرویس کامل سلطنتی با تراش‌های خیره‌کننده. مشاوره تخصصی خرید طلا در گالری ما.',
    hashtags: ['#سرویس_عروس', '#جواهر_عروسی', '#طلا_لوکس', '#عروس_ایرانی', '#وهج']
  }
];

export const INITIAL_CALENDAR: VahajCalendarEvent[] = [
  {
    id: 'cal_1',
    date: '۱۴۰۳/۱۲/۲۹',
    occasion: 'جشن نوروز و سال نو',
    suggestedTitle: 'پیشواز بهار با زیورآلات طلا با طرح‌های شکوفه و پرنده',
    platform: 'instagram',
    status: 'scheduled'
  },
  {
    id: 'cal_2',
    date: '۱۴۰۳/۱۰/۱۵',
    occasion: 'روز مادر و ولادت حضرت فاطمه (س)',
    suggestedTitle: 'بهترین هدیه برای مادر: آویزهای اسم و پلاک‌های قلب طلا',
    platform: 'all',
    status: 'published'
  },
  {
    id: 'cal_3',
    date: '۱۴۰۳/۱۱/۲۵',
    occasion: 'روز ولنتاین (سپندارمذگان)',
    suggestedTitle: 'نماد عشق ابدی؛ ست‌های دونفره طلا با تخفیف ویژه',
    platform: 'instagram',
    status: 'scheduled'
  },
  {
    id: 'cal_4',
    date: '۱۴۰۳/۰۸/۲۵',
    occasion: 'بلک فرایدی و حراج پاییزه',
    suggestedTitle: 'حراج استثنایی اجرت ساخت طلا فقط برای ۴۸ ساعت',
    platform: 'telegram',
    status: 'draft'
  }
];

export const INITIAL_SUBSCRIPTIONS: VahajSubscription[] = [
  {
    id: 'sub_1',
    userEmail: 'aria.gold@gmail.com',
    userName: 'گالری طلای آریا',
    planName: 'بسته حرفه‌ای گالری‌ها',
    amount: 1450000,
    currency: 'تومان',
    status: 'approved',
    note: 'تایید و فعال‌سازی خودکار پکیج سالانه'
  },
  {
    id: 'sub_2',
    userEmail: 'gold.shiraz@yahoo.com',
    userName: 'طلافروشی مرکزی شیراز',
    planName: 'بسته پایه طلافروشان',
    amount: 650000,
    currency: 'تومان',
    status: 'pending',
    note: 'در انتظار تایید فیش واریزی بانکی'
  }
];

export const INITIAL_USERS: VahajUser[] = [
  {
    id: 'user_owner_vahaj_01',
    name: 'مدیر ارشد وهج',
    email: 'owner@vahaj.ai',
    role: 'owner',
    status: 'active',
    profile: {
      shopName: 'دفتر مرکزی وهج',
      city: 'تهران',
      goal: 'مدیریت پلتفرم هوش مصنوعی'
    },
    plan: {
      id: 'plan_ent',
      name: 'بسته سازمانی',
      status: 'active',
      updated_at: new Date().toISOString()
    }
  },
  {
    id: 'user_member_02',
    name: 'سهراب گالری‌دار',
    email: 'aria.gold@gmail.com',
    role: 'member',
    status: 'active',
    profile: {
      shopName: 'گالری طلای آریا',
      city: 'تهران',
      goal: 'کاهش هزینه عکاسی آتلیه‌ای'
    },
    plan: {
      id: 'plan_pro',
      name: 'بسته حرفه‌ای گالری‌ها',
      status: 'active',
      updated_at: new Date().toISOString()
    }
  }
];

export const INITIAL_CONTENT: VahajContentItem[] = [
  {
    id: 'cnt_1',
    kind: 'text',
    title: 'راهنمای عکاسی با موبایل برای طلافروشان',
    body: 'چگونه با نور طبیعی و تمیز کردن طلا قبل از عکس‌برداری بهترین ورودی را برای هوش مصنوعی وهج آماده کنیم تا بالاترین کیفیت خروجی آتلیه‌ای حاصل شود.',
    status: 'published'
  },
  {
    id: 'cnt_2',
    kind: 'text',
    title: 'افزایش ۳ برابری فروش اینستاگرام با ریلزهای هوشمند',
    body: 'الگوریتم اینستاگرام ویدیوهای کوتاه ریلز را به مخاطبان بیشتری پیشنهاد می‌کند. استودیوی ریلز وهج به طور خودکار ویدیوهای چرخان سه بعدی از طلا با موزیک ترند می‌سازد.',
    status: 'published'
  }
];
