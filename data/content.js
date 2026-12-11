// All copy comes from yoga108bali.com (see docs/source-audit/03-content-inventory.md).
// Long passages are condensed using the original wording; only obvious spelling typos are corrected.

export const site = {
  name: 'Yoga 108 Bali',
  address: 'Jl. Drupadi 108, Seminyak, Bali 80361, Indonesia',
  addressShort: 'Jl. Drupadi 108, Seminyak',
  hours: 'Open daily 7AM – 6PM',
  whatsapp: '+62 819 9188 1908',
  whatsappRaw: '6281991881908',
  email: 'info@yoga108bali.com',
  instagram: '@yoga108bali',
  mapEmbed: 'https://maps.google.com/maps?q=Yoga%20108%20Bali%2C%20Jl.%20Drupadi%20108%2C%20Seminyak&z=16&output=embed',
  momoSchedule: 'https://www.momoyoga.com/yoga-108-bali/',
  momoOrder: 'https://www.momoyoga.com/yoga-108-bali/member/order/create/choose-product',
};

export const nav = [
  { id: 'studio', label: 'Studio' },
  { id: 'classes', label: 'Classes' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'training', label: 'Training' },
  { id: 'teachers', label: 'Teachers' },
  { id: 'visit', label: 'Visit' },
];

export const heroSlides = [
  { src: '/images/hero-wildthing.webp', m: '/images/hero-m-backbends.webp', alt: 'Students in wild thing pose during a group class at Yoga 108 Bali', pos: '50% 40%', mpos: '50% 50%' },
  { src: '/images/hero-interior.webp', m: '/images/shiva-niche.webp', alt: 'The Yoga 108 studio with its arched Indian windows and window-seat cushions', pos: '50% 45%', mpos: '50% 40%' },
  { src: '/images/hero-hands-raised.webp', m: '/images/dancing-shiva.webp', alt: 'Hands raised in high crescent pose during a class', pos: '50% 30%', mpos: '50% 40%' },
  { src: '/images/hero-studio.webp', m: '/images/headstand.webp', alt: 'Morning light across the mats in the Seminyak studio', pos: '40% 50%', mpos: '50% 45%' },
];

export const heroFacts = [
  { label: 'Classes run', value: '75 minutes', href: '#classes' },
  { label: 'Walk-in class', value: '150.000 IDR', href: '#schedule' },
  { label: 'Studio hours', value: 'Open daily 7AM – 6PM', href: '#visit' },
  { label: 'Find us', value: 'Jl. Drupadi 108, Seminyak', href: '#visit' },
];

export const studio = {
  title: 'Yoga without the pretense',
  story:
    'Yoga 108 Bali was built on a simple idea: strip yoga back to what matters. Rooted in the timeless teachings of India, our studio was created as a space for honest practice — free from trends, ego and noise.',
  mission:
    'Move. Breathe. Connect. Experienced instructors guide you through optimal alignment, breathwork, and mindfulness in a welcoming space where competition has no place. What you learn on the mat follows you into the world.',
  chips: ['Mats, props & towels provided', 'Changing rooms', 'Free drinking water', 'Good Karma Shop on site'],
};

export const classes = [
  { id: 'hatha', name: 'Hatha', tag: 'Alignment', icon: 'icon-hatha', img: 'class-hatha', pos: '50% 35%',
    text: 'Iyengar Yoga inspired class focusing on alignment and techniques to improve posture and spinal wellbeing, strength and health.' },
  { id: 'ashtanga', name: 'Ashtanga', tag: 'Active!', icon: 'icon-ashtanga', img: 'headstand', pos: '50% 55%',
    text: 'Ashtanga is the original power yoga. A systematic sequence of predetermined flowing postures linked together with the breath. Great to learn many poses. Active!' },
  { id: 'vinyasa2', name: 'Vinyasa Level 2 (Power)', tag: 'Spicy & challenging', icon: 'icon-vinyasa2', img: 'class-vinyasa2', pos: '50% 35%',
    text: 'Take your creative flow deeper with advanced transitions, layered sequencing, and longer holds. Ideal for those wanting to explore their edge in both movement and mind. This is a spicy and challenging class.' },
  { id: 'beginners', name: 'Beginners Yoga', tag: 'For first-timers', icon: 'icon-beginners', img: 'class-beginners', pos: '50% 60%',
    text: 'A gentle and supportive introduction to yoga, focusing on foundational poses, breath awareness, and building confidence in your practice. Perfect for first-timers and those returning to the mat.' },
  { id: 'flow', name: 'Vinyasa Flow', tag: 'Let’s flow!', icon: 'icon-flow', img: 'class-flow', pos: '50% 50%',
    text: 'Let’s flow! Here we get creative. Flowing from pose to pose with the breath. Nice practice to both stretch and strengthen your body. Leave feeling reenergized.' },
  { id: 'yin', name: 'Yin & Restorative', tag: 'Relax & restore', icon: 'icon-yin', img: 'class-yin', pos: '50% 50%',
    text: 'Time to relax and restore your body, mind and nervous system to a state of peace and harmony. We hold restorative poses for longer, deeper stretches and tension release.' },
  { id: 'gentle', name: 'Gentle Flow', tag: 'Slower pace', icon: 'icon-gentle', img: 'class-gentle', pos: '50% 40%',
    text: 'Mild version of a Vinyasa class but we are taking it a bit slower and leaving the crazy poses out. Nice way to wake up the body with deep focus on breath and movement.' },
  { id: 'meditation', name: 'Meditation & Yoga Philosophy', tag: 'Stillness', icon: 'icon-meditation', img: 'class-meditation', pos: '50% 50%',
    text: 'Guided meditation classes for those seeking stillness and deeper awareness, covering yoga philosophies on ego, attachment, self-awareness, samskaras, karma and emptiness.' },
];

export const passes = [
  { name: '1 Class', price: '150.000', valid: '1 class valid for 3 months', note: 'Book any class' },
  { name: '5 Class Pass', price: '700.000', valid: '5 classes valid for 2 months', note: 'Book any class' },
  { name: '10 Class Pass', price: '1.200.000', valid: '10 classes valid for 3 months', note: 'Book any class', best: true },
  { name: '10 Class Local', price: '1.100.000', valid: '10 classes valid for 2 months', note: 'For Locals / KITAS' },
];

export const rules = [
  { title: 'Class duration', text: 'All our classes run 75 minutes long.' },
  { title: 'Mats & props provided', text: 'We also have water and towels for you to use.' },
  { title: 'No strong perfume', text: 'Or excessive body lotions & sunscreen please.' },
  { title: 'No booking needed', text: 'First check the studio schedule & you can come straight to the studio. We accept cash and cards.' },
  { title: 'Yoga is for everyone', text: 'You do not need to be flexible or fit. All shapes, sizes, ages & genders are welcome.' },
  { title: 'Phone & shoes off', text: 'Please leave shoes outside and turn phones on silent. And no sandy feet.' },
];

export const ytt = {
  title: '200 Hour Yoga Teacher Training',
  start: '2026-08-03',
  end: '2026-08-24',
  dates: '03 – 24 August 2026',
  intro:
    'This isn’t just a course. It’s a deep immersion into the practice and philosophy of yoga — designed to transform how you move, breathe and live.',
  facts: [
    { k: 'Led by', v: 'Sagi Jessie Degon' },
    { k: 'Investment', v: '25 Mill IDR' },
    { k: 'Certificate', v: 'Yoga Alliance certified' },
    { k: 'Group', v: 'Max 15–20 students' },
  ],
  investmentNote: 'Does not include accommodation or meals — we’re happy to help you find accommodation near our studio.',
  learn: [
    'Meditation techniques',
    'Proper breathing methods (Pranayama)',
    'Yoga fundamentals, advanced poses & sequencing',
    'Anatomy & physiology for yoga',
    'How to lead yoga, meditation & pranayama classes',
    'Adjustment & modification techniques',
    'Hands-on teaching experience through observation & assisting in real classes',
  ],
  special:
    'We’ll send materials and host a few online classes beforehand so you can start learning at home — pose names, mantras, basic anatomy. Once we’re together, we can spend more time practicing than on theory. We’ll also create a group chat so you can connect with others and potentially share a villa.',
  specialMore: 'Rooted in traditional teachings and delivered with the honest, no-nonsense approach Yoga 108 is known for.',
  retreats:
    'We are currently planning future yoga retreat experiences in Bali. While dates are not yet announced, our retreats will offer the same honest, grounded approach to yoga that defines Yoga 108.',
  workshops:
    'Right now, we’re not scheduling standalone workshops — when we run something, it has purpose. Want to be first in line when we announce the next one? Contact us for updates.',
  expect: ['Daily yoga & meditation', 'Alignment & technique workshops', 'Time for rest & exploration', 'Community nutritious meals & connection', 'Guidance from experienced teachers'],
};

export const teachers = [
  { name: 'Sagi Jessie Degon', role: 'Head honcho · E-RYT 500', img: 't-sagi', ig: '@sagidegon',
    bio: 'Fifteen years of practicing and teaching, returning to India several times each year to study with his teachers. Teaching in Bali since 2014 — direct, honest, occasionally provocative, and always rooted in traditional yogic wisdom.' },
  { name: 'Julie Varin', role: 'E-RYT 500', img: 't-julie', ig: '@yogabreezebali',
    bio: 'A former classical dancer teaching in Bali since 2017, founder of her own 200h and 300h teacher training school. Yin, Hatha and Vinyasa rooted in presence, curiosity and self-awareness.' },
  { name: 'Mia Oktari', role: 'E-RYT 200', img: 't-mia', ig: '@mia_oktari',
    bio: 'From a corporate career in advertising to 12 years of Vinyasa, Hatha, Iyengar, Ashtanga and Yin. Over 3000 teaching hours, with a warm, energetic presence in Vinyasa Flow, Power Vinyasa and Yin.' },
  { name: 'Violen Lesmana', role: 'Yoga teacher', img: 't-violen', ig: '@justviolen',
    bio: '“Yoga isn’t just a practice for me — it’s a way of life.” Fifteen years of yoga, and a powerful tool in managing scoliosis-related back pain: strength and softness together, on the mat and in life.' },
  { name: 'Elena Smolnikova', role: 'E-RYT 500', img: 't-elena', ig: '@lena_cosmic_stretch',
    bio: 'Born in Russia, eight years in Bali, 15 years of competitive rhythmic gymnastics. Once into hardcore fitness like CrossFit — now yin yoga one love. Moved to Bali for nature, people and surfing.' },
  { name: 'Tao Setiawan', role: 'E-RYT 500', img: 't-tao', ig: '@yinyogatao',
    bio: 'Practicing since 2007 and trained in Hatha, Vinyasa, Yin, FluidUS Style and Fascia Fitness. With training in Embodied Trauma Integration, his classes offer a compassionate, healing space for all levels.' },
];

export const shop = {
  title: 'The Good Karma Shop',
  text:
    'Located inside our Seminyak studio, open before and after daily classes. We work closely with orphanages in Bali and India — a portion of proceeds goes directly toward helping these children.',
  items: [
    { label: 'Authentic pieces sourced from India', img: 'shop-bags', pos: '50% 55%' },
    { label: 'Hand-selected crystals & jewelry', img: 'shop-crystal', pos: '50% 45%' },
    { label: 'Resourceful yoga books', img: 'shop-books', pos: '50% 40%' },
    { label: 'Conscious yoga clothing by Yoga 108', img: 'shop-tee', pos: '50% 35%' },
    { label: 'Thoughtful gifts & spiritual essentials', img: 'shop-bowls', pos: '50% 50%' },
    { label: 'Indian scarves & sarongs', img: 'shop-scarves', pos: '50% 50%' },
  ],
};

export const topics = ['Class', 'Teacher training', 'Retreats & workshops', 'Good Karma Shop', 'Other'];
