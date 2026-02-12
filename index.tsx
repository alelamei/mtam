import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  ShieldCheck, 
  MessageSquare, 
  Share2, 
  Smartphone, 
  Monitor, 
  Bot, 
  Mail, 
  Send, 
  MapPin, 
  Unlock, 
  Zap, 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  ShoppingBag,
  Info,
  ExternalLink,
  ChevronLeft,
  Phone,
  LayoutDashboard,
  User,
  Hash,
  Map,
  Check,
  X,
  PlayCircle,
  BarChart3,
  Globe
} from 'lucide-react';

// --- Types ---
type CategoryId = 'documentation' | 'apps' | 'channels' | 'tools';

interface Service {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  benefits: string[];
  category: CategoryId;
  icon: React.ReactNode;
  price: string;
  youtubeLink?: string;
  features?: string[];
}

// --- Constants ---
const WHATSAPP_NUMBER = '967736198266';

const CATEGORIES = [
  { id: 'documentation' as const, label: 'خدمات التوثيق', icon: <ShieldCheck className="w-5 h-5" />, desc: 'توثيق الحسابات بالعلامة الزرقاء والخضراء' },
  { id: 'apps' as const, label: 'تطبيقات التسويق', icon: <Smartphone className="w-5 h-5" />, desc: 'برامج وأدوات النشر والرد الآلي' },
  { id: 'channels' as const, label: 'إدارة قنوات الواتساب', icon: <Hash className="w-5 h-5" />, desc: 'بيع وشراء ونمو القنوات' },
  { id: 'tools' as const, label: 'الأدوات الذكية', icon: <Zap className="w-5 h-5" />, desc: 'أدوات استخراج البيانات والتحليل' },
];

// --- Data ---
const SERVICES: Service[] = [
  {
    id: 'wa-verify',
    title: 'توثيق أرقام وقنوات الواتساب بالعلامة الخضراء',
    shortDesc: 'توثيق حسابك برمز الموثوقية الرسمي.',
    detailedDesc: 'نساعدك في الحصول على الشارة الرسمية لحسابك على واتساب بيزنس، مما يرفع من معدل ثقة عملائك ويحمي رقمك من الحظر. خدمة التوثيق متاحة الآن بنتائج مضمونة بإذن الله.',
    benefits: [
      'ظهور اسم شركتك بدل الرقم حتى لو لم يقم العميل بحفظك.',
      'زيادة نسبة النقر على الروابط داخل رسائلك بنسبة 40%.',
      'حماية رسمية من شركة Meta.',
      'حماية الرقم من الحظر أو الإغلاق المفاجئ.',
      'رفع مصداقية التواصل مع العملاء وتقليل الإبلاغات.'
    ],
    category: 'documentation',
    icon: <ShieldCheck className="w-12 h-12 text-green-500" />,
    price: 'يحدد حسب حجم النشاط'
  },
  {
    id: 'fb-verify',
    title: 'توثيق صفحات وحسابات الفيسبوك',
    shortDesc: 'علامة الصح الزرقاء لزيادة المصداقية.',
    detailedDesc: 'سواء كانت صفحتك تجارية أو شخصية، يمكننا مساعدتك في الحصول على التوثيق بسهولة واحترافية لتحسين ظهورك وحماية هويتك.',
    benefits: [
      'زيادة المصداقية والثقة لدى العملاء والمتابعين.',
      'تحسين ظهور صفحتك في نتائج البحث بشكل فوري.',
      'حماية صفحتك من الانتحال والتزييف.',
      'تعزيز التفاعل والوصول إلى جمهور أوسع.',
      'تعزيز حماية صفحاتك من الحظر المفاجئ.'
    ],
    category: 'documentation',
    icon: <CheckCircle2 className="w-12 h-12 text-blue-500" />,
    price: 'تواصل معنا للحصول على عرض سعر'
  },
  {
    id: 'insta-verify',
    title: 'توثيق حسابات الانستجرام',
    shortDesc: 'تمييزك كمصدر موثوق في عالم الصور.',
    detailedDesc: 'بناء هوية رقمية موثوقة للمؤثرين، صناع المحتوى، وأصحاب المشاريع عبر علامة التوثيق الزرقاء الرسمية.',
    benefits: [
      'علامة التوثيق الزرقاء لتمييزك كمصدر موثوق.',
      'حماية من الانتحال وزيادة ثقة المتابعين بنسبة عالية.',
      'ظهور أعلى في نتائج البحث وخوارزميات إنستجرام.',
      'فرص أكبر للتعاونات التجارية والدعم الفني السريع.'
    ],
    category: 'documentation',
    icon: <Smartphone className="w-12 h-12 text-pink-500" />,
    price: 'حسب الطلب'
  },
  {
    id: 'wa-api',
    title: 'موثق الأرقام في WhatsApp Business API',
    shortDesc: 'الحل الاحترافي المتكامل للشركات والمؤسسات.',
    detailedDesc: 'نضمن لك توثيقاً فعالاً وسريعاً يعزز مصداقية علامتك التجارية مع حماية 100% من الحظر، مع توفير كافة متطلبات التوثيق وحافظة الأعمال.',
    benefits: [
      'الأرقام محمية من الحظر بنسبة 100% رسمياً.',
      'ميزات متقدمة: ردود تلقائية، إدارة رسائل، وتحليل بيانات.',
      'توثيق وحماية حافظة الأعمال الخاصة بشركتك.',
      'تجربة تواصل أكثر احترافية وفعالية مع العملاء.'
    ],
    category: 'documentation',
    icon: <MessageSquare className="w-12 h-12 text-green-600" />,
    price: 'حسب حجم الاستخدام'
  },
  {
    id: 'mobile-marketing-app',
    title: 'تطبيق التسويق على الواتساب من الجوال',
    shortDesc: 'أرسل رسائل جماعية للمليون رقم من هاتفك.',
    detailedDesc: 'تطبيق Alealami Marketing الأول للجوال، يتيح لك إرسال آلاف الرسائل والعروض بضغطة زر مع ميزات حماية متقدمة.',
    benefits: [
      'الاشتراك التلقائي في آلاف الجروبات بضغطة زر.',
      'استخراج أرقام المشتركين من الجروبات لبناء قاعدة بيانات.',
      'إرسال إعلانات (نص + صور) إلى مليون رقم.',
      'توليد أرقام جديدة من جميع المحافظات اليمنية والدول.',
      'أكثر من 5 ميزات متقدمة لحماية رقمك من الحظر.',
      'تطبيق باللغة العربية بالكامل وبواجهة سهلة.'
    ],
    category: 'apps',
    icon: <Smartphone className="w-12 h-12 text-blue-600" />,
    price: 'حسب مدة الاشتراك',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissZIjXov5YSMFVgsRdtxAfeV'
  },
  {
    id: 'social-multi-platform',
    title: 'تطبيق التسويق على فيسبوك/إنستا/تويتر',
    shortDesc: 'إدارة حملاتك على أشهر منصات التواصل.',
    detailedDesc: 'Alealami Sendee - منصة واحدة لسحب المتابعين، التفاعل، وإرسال الرسائل الجماعية على الفيسبوك وإنستجرام وتويتر.',
    benefits: [
      'سحب تلقائي للأصدقاء والمعجبين بالمنشورات والتعليقات.',
      'إرسال إعلانات على الخاص في فيسبوك وإنستجرام وتويتر.',
      'سحب أصدقاء المنافسين في جميع المنصات بضغطة زر.',
      'طلب الصداقة للجميع آلياً على الفيس بوك.'
    ],
    category: 'apps',
    icon: <Share2 className="w-12 h-12 text-indigo-500" />,
    price: 'حسب الطلب',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissZ4jBCm2Jf6E3toKaJe7aoq'
  },
  {
    id: 'email-marketing-app',
    title: 'تطبيق التسويق عبر البريد الإلكتروني',
    shortDesc: 'إرسال آلاف الرسائل الإعلانية الاحترافية.',
    detailedDesc: 'Alealami Emails Pro - الخدمة الأسرع لاستخراج إيميلات الشركات وإرسال الحملات بتصاميم جذابة وتقارير مفصلة.',
    benefits: [
      'إرسال سريع جداً (أكثر من 150 إيميل في الدقيقة).',
      'استخراج إيميلات الشركات من خرائط جوجل ومنصات التواصل.',
      'تخصيص الرسائل بذكر اسم العميل تلقائياً.',
      'فلترة الإيميلات المكررة وتصديرها لملفات إكسل.',
      'دعم كافة أنواع الوسائط (نص، صورة، فيديو، ملف).'
    ],
    category: 'apps',
    icon: <Mail className="w-12 h-12 text-red-500" />,
    price: 'حسب الطلب',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissaW_ykgqlaOhC-GI66mCqjv'
  },
  {
    id: 'desktop-marketing-app',
    title: 'تطبيق التسويق على الواتساب من الكمبيوتر',
    shortDesc: 'نظام متكامل لإدارة الحملات الكبرى من الويندوز.',
    detailedDesc: 'إرسال الوسائط، إدارة المجموعات، الرد الآلي بالبوت، وجدولة الحملات في تطبيق واحد احترافي.',
    benefits: [
      'إرسال الرسائل والوسائط لآلاف الأرقام والجروبات.',
      'نظام رد آلي (بوت أزرار) متكامل للإجابة التلقائية.',
      'فلترة الأرقام وجدولة الحملات التسويقية.',
      'ميزات متقدمة لمنع الحظر وتنشيط الأرقام الجديدة.',
      'واجهة عربية بالكامل سهلة الاستخدام.'
    ],
    category: 'apps',
    icon: <Monitor className="w-12 h-12 text-slate-700" />,
    price: 'حسب الطلب',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissZwHu5oDpwzn0WdJ545wasw'
  },
  {
    id: 'telegram-marketing-app',
    title: 'تطبيق التسويق على التلجرام',
    shortDesc: 'نشر وتفاعل آلي على منصة التلجرام.',
    detailedDesc: 'أرسل محتوى مؤثر وتفاعل مع جمهورك في الجروبات والخاص بنقرة زر واحدة.',
    benefits: [
      'إرسال الإعلانات على الخاص في التلجرام تلقائياً.',
      'النشر الآلي في جروبات التلجرام.',
      'استخراج المشتركين وإضافتهم لجروباتك الخاصة.',
      'بناء قنوات قوية ومتفاعلة بسرعة كبيرة.'
    ],
    category: 'apps',
    icon: <Send className="w-12 h-12 text-sky-500" />,
    price: 'حسب الطلب'
  },
  {
    id: 'cloud-chatbot-platform',
    title: 'منصة العالمي شات بوت (سحابي)',
    shortDesc: 'بوتات ذكية تعمل 24/7 دون الحاجة لهاتفك.',
    detailedDesc: 'أقوى منصة سحابية لجدولة الإرسال والرد الآلي، تعمل حتى لو كان جوالك مغلقاً أو غير متصل بالإنترنت.',
    benefits: [
      'إرسال مجدول لآلاف المجموعات دون تدخل بشري.',
      'رد آلي ذكي حسب الكلمات المفتاحية وبوت أزرار.',
      'استقلال تام عن الجوال (نظام سحابي 24/7).',
      'دعم API للمطورين لربط المواقع بالواتساب.',
      'تخزين الوسائط وجهات الاتصال سحابياً بأمان.'
    ],
    category: 'apps',
    icon: <Bot className="w-12 h-12 text-cyan-500" />,
    price: 'اشتراك شهري/سنوي',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissak_k310Dum09uwX0ua6oKl'
  },
  {
    id: 'wa-channels-service',
    title: 'بيع وشراء قنوات واتساب كبيرة',
    shortDesc: 'قنوات جاهزة بمتابعين لبدء نشاطك فوراً.',
    detailedDesc: 'نقدم خدمة بيع وشراء قنوات واتساب بمتابعين حقيقيين، مع تقديم نصائح احترافية للنمو والظهور في نتائج البحث.',
    benefits: [
      'قنوات بمتابعين حقيقيين وكبار لبدء الحملات فوراً.',
      'نصائح لنمو القنوات ورفع ترتيبها لتصبح "ترند".',
      'زيادة فرص ظهور القناة في محركات بحث واتساب.',
      'خدمة النشر في قنواتنا الكبيرة لزيادة وصولك.'
    ],
    category: 'channels',
    icon: <Hash className="w-12 h-12 text-emerald-500" />,
    price: 'حسب عدد المتابعين'
  },
  {
    id: 'google-data-extractor',
    title: 'مستخرج بيانات الشركات من خرائط جوجل',
    shortDesc: 'قاعدة بيانات عملاء ضخمة بضغطة زر.',
    detailedDesc: 'استخرج بيانات الشركات والمحلات والمكاتب من أي منطقة في العالم، مع تصدير الأسماء، الهواتف، والإيميلات.',
    benefits: [
      'البحث المتسلسل بآلاف الكلمات المفتاحية آلياً.',
      'استخراج أرقام الهواتف، الإيميلات، والروابط بدقة.',
      'تصدير مباشر لملفات إكسل (Excel) جاهزة.',
      'إمكانية استهداف مناطق جغرافية وفئات تجارية محددة.'
    ],
    category: 'tools',
    icon: <Map className="w-12 h-12 text-yellow-500" />,
    price: 'حسب الطلب'
  },
  {
    id: 'unban-ai-tool',
    title: 'تطبيق فتح حظر أرقام الواتساب',
    shortDesc: 'استعد تشغيل أرقامك المحظورة بالذكاء الاصطناعي.',
    detailedDesc: 'نظام متطور يعتمد على الذكاء الاصطناعي لمخاطبة دعم واتساب واستعادة الأرقام المحظورة بسرعة وكفاءة.',
    benefits: [
      'فك الحظر بذكاء اصطناعي ونماذج احترافية.',
      'ضمان استمرار حملاتك بلا توقف طويل.',
      'سهولة الاستخدام ونتائج مضمونة بإذن الله.'
    ],
    category: 'tools',
    icon: <Unlock className="w-12 h-12 text-orange-500" />,
    price: 'حسب نوع الحظر'
  },
  {
    id: 'wa-strength-checker',
    title: 'كاشف قوة تنشيط أرقام الواتساب',
    shortDesc: 'حلّل أداء أرقامك وتفادى الحظر المفاجئ.',
    detailedDesc: 'تطبيق العالمي لحماية حساباتك، يحلل قوة الحساب بناءً على الدردشات، المجموعات، وجهات الاتصال المحفوظة.',
    benefits: [
      'تحليل إجمالي الدردشات والمجموعات والنشاط.',
      'تحديد الدردشات غير المهمة وغير المحفوظة.',
      'تقديم تقارير واقتراحات لتحسين قوة الحساب.',
      'تجنب حظر الأرقام في حملات الرسائل الجماعية.'
    ],
    category: 'tools',
    icon: <BarChart3 className="w-12 h-12 text-blue-400" />,
    price: 'حسب الطلب'
  },
  {
    id: 'activation-tool',
    title: 'تطبيق تنشيط أرقام الواتساب الجديدة',
    shortDesc: 'تأهيل الأرقام الجديدة للحملات التسويقية.',
    detailedDesc: 'تطبيق فريد يجعل أرقامك الجديدة تتراسل وتتفاعل فيما بينها آلياً لتأهيلها وتجنب حظرها عند بدء التسويق.',
    benefits: [
      'تنشيط الأرقام الجديدة بسرعة وأمان تام.',
      'نظام "تراسل بيني" آلي بين أرقامك.',
      'حماية الأرقام من الحظر الفوري عند أول حملة.',
      'واجهة بسيطة وسهلة للمبتدئين.'
    ],
    category: 'tools',
    icon: <Zap className="w-12 h-12 text-yellow-400" />,
    price: 'حسب الطلب'
  },
  {
    id: 'am-marketing-pro',
    title: 'برنامج AM MARKETING للنشر (كمبيوتر)',
    shortDesc: 'نشر في الجروبات مع منشن لجميع الأعضاء.',
    detailedDesc: 'أقوى أداة للنشر في آلاف المجموعات مع خاصية المنشن لضمان وصول التنبيه لكل المشتركين حتى لو لم تكن مشرفاً.',
    benefits: [
      'عمل منشن للمشتركين في المجموعات (حتى 10,000 مجموعة).',
      'الخروج التلقائي من المجموعات التي تمنع النشر.',
      'سحب أرقام المشتركين في مجتمعات الواتساب والجروبات.',
      'إرسال بوت أزرار احترافي للرد التلقائي.',
      'التبديل التلقائي بين أرقامك أثناء الإرسال.'
    ],
    category: 'tools',
    icon: <Globe className="w-12 h-12 text-indigo-600" />,
    price: 'حسب الطلب',
    youtubeLink: 'https://youtube.com/playlist?list=PLaKG8Z5vissZG_X0VFyhZ-_qLcrfKlewv'
  }
];

// --- Components ---

const Header = ({ onHome }: { onHome: () => void }) => (
  <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
    <div className="container mx-auto px-4 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer" onClick={onHome}>
        <div className="w-12 h-12 gradient-green-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
          <Zap className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-800 leading-tight">العالمي</h1>
          <p className="text-[10px] text-blue-600 font-bold tracking-widest uppercase">للتسويق والتوثيق</p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-8">
        <button onClick={onHome} className="text-slate-600 hover:text-blue-600 font-bold transition-colors">الرئيسية</button>
        <a href="#categories" className="text-slate-600 hover:text-blue-600 font-bold transition-colors">الفئات</a>
        <a href="#services" className="text-slate-600 hover:text-blue-600 font-bold transition-colors">الخدمات</a>
      </nav>
      <div className="flex items-center gap-2">
        <a 
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">اتصل بنا</span>
        </a>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white py-16 mt-20">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-green-blue rounded-lg flex items-center justify-center text-white">
              <Zap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black">العالمي للتسويق</h2>
          </div>
          <p className="text-slate-400 leading-relaxed">
            مؤسستنا رائدة في تقديم حلول التسويق الرقمي وتوثيق الحسابات الرسمية. نعتمد على أحدث التقنيات لضمان وصول علامتك التجارية لأكبر جمهور ممكن بأمان واحترافية.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6 text-blue-400">روابط سريعة</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">من نحن</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">شروط الخدمة</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">سياسة الخصوصية</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الدعم الفني</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6 text-green-400">تواصل معنا</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-slate-400">
              <Phone className="w-5 h-5" />
              <span>+967 736 198 266</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <MapPin className="w-5 h-5" />
              <span>اليمن - جميع المحافظات والدول</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <MessageSquare className="w-5 h-5" />
              <span>متوفرون 24/7 على واتساب</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} مؤسسة العالمي للتسويق والتوثيق. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  </footer>
);

const CategoryCard = ({ category, onClick, active }: { category: typeof CATEGORIES[0], onClick: () => void, active: boolean }) => (
  <div 
    onClick={onClick}
    className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 border-2 ${
      active 
      ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200 -translate-y-2' 
      : 'bg-white border-transparent hover:border-blue-100 hover:shadow-lg'
    }`}
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${active ? 'bg-white/20' : 'bg-blue-50 text-blue-600'}`}>
      {category.icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{category.label}</h3>
    <p className={`text-sm ${active ? 'text-blue-100' : 'text-slate-500'}`}>{category.desc}</p>
  </div>
);

const ServiceCard = ({ service, onClick }: { service: Service, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 cursor-pointer flex flex-col h-full"
  >
    <div className="mb-6 p-4 rounded-3xl bg-slate-50 group-hover:bg-blue-50 transition-colors w-fit">
      {service.icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">{service.title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{service.shortDesc}</p>
    <div className="flex items-center justify-between mt-auto">
      <span className="text-blue-600 font-bold text-sm">عرض التفاصيل</span>
      <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
        <ArrowLeft className="w-5 h-5" />
      </div>
    </div>
  </div>
);

const OrderModal = ({ service, onClose }: { service: Service, onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    qty: '1',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `طلب جديد عبر الموقع الإلكتروني:
- اسم المنتج: ${service.title}
- السعر: ${service.price}
- اسم العميل: ${formData.name}
- رقم التليفون: ${formData.phone}
- الكمية المطلوبة: ${formData.qty}
- عنوان العميل: ${formData.address}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="text-2xl font-bold text-slate-800">تأكيد طلب الخدمة</h3>
            <p className="text-blue-600 text-sm font-medium mt-1">{service.title}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block mr-1">الاسم الكامل</label>
            <div className="relative">
              <User className="absolute right-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                required
                type="text" 
                placeholder="أدخل اسمك بالكامل"
                className="w-full bg-slate-50 border-0 rounded-2xl py-3.5 pr-12 pl-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 block mr-1">رقم الهاتف</label>
              <div className="relative">
                <Phone className="absolute right-4 top-3.5 w-5 h-5 text-slate-400" />
                <input 
                  required
                  type="tel" 
                  placeholder="رقم الواتساب"
                  className="w-full bg-slate-50 border-0 rounded-2xl py-3.5 pr-12 pl-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 block mr-1">الكمية</label>
              <div className="relative">
                <ShoppingBag className="absolute right-4 top-3.5 w-5 h-5 text-slate-400" />
                <input 
                  required
                  type="number" 
                  min="1"
                  className="w-full bg-slate-50 border-0 rounded-2xl py-3.5 pr-12 pl-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  value={formData.qty}
                  onChange={e => setFormData({...formData, qty: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block mr-1">العنوان أو المنطقة</label>
            <div className="relative">
              <MapPin className="absolute right-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                required
                type="text" 
                placeholder="المدينة / المنطقة"
                className="w-full bg-slate-50 border-0 rounded-2xl py-3.5 pr-12 pl-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-green-100 transition-all flex items-center justify-center gap-3 mt-4"
          >
            <Send className="w-5 h-5" />
            إرسال الطلب عبر واتساب
          </button>
          
          <p className="text-center text-xs text-slate-400 font-medium">
            سيتم فتح تطبيق واتساب مباشرة لإتمام عملية الطلب مع الدعم الفني
          </p>
        </form>
      </div>
    </div>
  );
};

const ServiceDetailPage = ({ service, onBack }: { service: Service, onBack: () => void }) => {
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-all mb-8 group"
        >
          <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-blue-50">
            <ArrowRight className="w-5 h-5" />
          </div>
          العودة للمتجر
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold">
              <Info className="w-4 h-4" />
              صفحة الخدمة التفصيلية
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
                {service.title}
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                {service.detailedDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 text-sm font-bold mb-1">السعر التقريبي</div>
                <div className="text-xl font-black text-slate-800">{service.price}</div>
              </div>
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 text-sm font-bold mb-1">حالة الخدمة</div>
                <div className="text-xl font-black text-green-600 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6" />
                  متاحة الآن
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowOrderModal(true)}
              className="w-full sm:w-auto px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xl rounded-2xl shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-4"
            >
              <ShoppingBag className="w-6 h-6" />
              اطلب هذه الخدمة الآن
            </button>

            {service.youtubeLink && (
              <a 
                href={service.youtubeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-6 rounded-3xl border-2 border-red-50 hover:bg-red-50 transition-all text-red-600 group"
              >
                <PlayCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="font-black text-lg">مشاهدة شرح الخدمة</div>
                  <div className="text-sm text-red-400">فيديوهات توضيحية على قناتنا في يوتيوب</div>
                </div>
                <ExternalLink className="w-5 h-5 mr-auto" />
              </a>
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
              <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-green-500 rounded-full"></div>
                أبرز المميزات والفوائد
              </h3>
              <div className="space-y-5">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-green-600 group-hover:bg-green-500 group-hover:text-white transition-all">
                      <Check className="w-4 h-4" />
                    </div>
                    <p className="text-lg text-slate-700 leading-relaxed font-semibold">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 text-white p-10 rounded-[3rem] overflow-hidden relative shadow-2xl shadow-blue-200">
              <Zap className="absolute -right-10 -bottom-10 w-48 h-48 text-white/10 rotate-12" />
              <div className="relative z-10">
                <h4 className="text-2xl font-black mb-4">لماذا تختار العالمي؟</h4>
                <p className="text-blue-100 font-medium mb-6 leading-relaxed">
                  نحن نضمن لك جودة التنفيذ، وسرعة الرد، وحماية كاملة لحساباتك من أي مخاطر برمجية. فريقنا متاح لخدمتك على مدار الساعة.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3 space-x-reverse">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 bg-blue-400"></div>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-blue-50">+1000 عميل يثق بنا</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showOrderModal && <OrderModal service={service} onClose={() => setShowOrderModal(false)} />}
    </div>
  );
};

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'all') return SERVICES;
    return SERVICES.filter(s => s.category === selectedCategory);
  }, [selectedCategory]);

  if (selectedService) {
    return (
      <div className="bg-slate-50 min-h-screen">
        <Header onHome={() => setSelectedService(null)} />
        <ServiceDetailPage service={selectedService} onBack={() => setSelectedService(null)} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header onHome={() => setSelectedCategory('all')} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-green-50 rounded-full blur-3xl opacity-60"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-5 py-2 rounded-full text-sm font-black mb-8 animate-bounce">
            <Zap className="w-4 h-4" />
            شريكك التقني الأول في العالم العربي
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            حوّل مشروعك إلى <span className="text-gradient">براند عالمي</span> موثوق
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-12">
            مؤسسة العالمي للتسويق والتوثيق تقدم لك أقوى الحلول البرمجية والتسويقية لرفع مبيعاتك وتأمين حضورك الرقمي باحترافية تامة.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#services" className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all transform hover:-translate-y-1">
              استكشف خدماتنا
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-800 border-2 border-slate-100 rounded-2xl font-black text-lg hover:border-blue-200 transition-all">
              تحدث مع مستشار تقني
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">تصفح حسب الفئة</h2>
            <p className="text-slate-500 font-medium">اختر المجال الذي تريد تطوير مشروعك فيه</p>
          </div>
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`font-black text-sm px-6 py-3 rounded-xl transition-all ${selectedCategory === 'all' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-200'}`}
          >
            عرض الكل
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map(cat => (
            <CategoryCard 
              key={cat.id} 
              category={cat} 
              active={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            />
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-12 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl font-black text-slate-900">
              {selectedCategory === 'all' ? 'جميع الخدمات المميزة' : CATEGORIES.find(c => c.id === selectedCategory)?.label}
            </h2>
            <div className="flex-grow h-px bg-slate-200"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredServices.map(service => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onClick={() => setSelectedService(service)} 
              />
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-20 bg-white rounded-[3rem] shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Search className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">لا توجد خدمات حالياً في هذه الفئة</h3>
              <p className="text-slate-400 mt-2">جرب اختيار فئة أخرى أو عرض جميع الخدمات</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="gradient-green-blue rounded-[3.5rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">جاهز لنقل أعمالك إلى المستوى التالي؟</h2>
            <p className="text-xl text-blue-50 mb-12 opacity-90 font-medium">
              تواصل مع فريق الخبراء لدينا اليوم واحصل على استشارة تسويقية مجانية تساعدك في اختيار الأدوات الأنسب لمشروعك.
            </p>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-3 bg-white text-blue-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl"
            >
              <MessageSquare className="w-6 h-6" />
              تواصل معنا الآن
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);