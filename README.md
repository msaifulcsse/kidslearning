# 🎬 Kids Learning — শিশুর শিক্ষামূলক ভিডিও লিস্ট

> বাচ্চাদের জন্য বাছাই করা YouTube শিক্ষামূলক ভিডিওর সংকলন — বয়স ৪–৮ বছর

🌐 **Live Site:** [kidslearningbd.vercel.app](https://kidslearningbd.vercel.app)

---

## 📖 পরিচয়

এই প্রজেক্টটি তৈরি হয়েছে একটি শিশুর (৪–৮ বছর) শিক্ষামূলক YouTube ভিডিও দেখার সুবিধার্থে। সকল ভিডিও ৭টি ক্যাটাগরিতে সাজানো এবং thumbnail সহ সরাসরি YouTube-এ যাওয়ার লিংক আছে।

## ✨ ফিচারসমূহ

- 🔄 **Auto-fetch** — noembed API-এর মাধ্যমে video title ও channel স্বয়ংক্রিয়ভাবে লোড হয়
- 🗂️ **Category Filter** — ক্যাটাগরি অনুযায়ী ফিল্টার করা যায়
- 📱 **Responsive** — মোবাইল ও ডেস্কটপ উভয়ে সুন্দরভাবে দেখা যায়
- 🖼️ **Thumbnail Preview** — প্রতিটি ভিডিওর thumbnail দেখা যায়
- ⚡ **Fast** — Pure HTML/CSS/JS, কোনো framework নেই

## 🗂️ ক্যাটাগরিসমূহ

| # | ক্যাটাগরি | বিবরণ |
|---|-----------|-------|
| 1 | ☪️ Islamic / Quran / Nasheed | কুরআন, আরবি, নামাজ, নাশীদ শিক্ষা |
| 2 | 🇧🇩 Bangla Learning | বাংলা বর্ণমালা, ছড়া, গল্প |
| 3 | 🇬🇧 English Learning | ইংরেজি ভাষা শিক্ষা |
| 4 | 🔢 Mathematics | সংখ্যা, গণনা, আকার |
| 5 | 🔬 Science & Technology | বিজ্ঞান, প্রকৃতি, প্রযুক্তি |
| 6 | 🏥 Health & Life Skills | স্বাস্থ্য, পরিষ্কার, জীবনদক্ষতা |
| 7 | 🌍 World & General Knowledge | বিশ্ব, ইতিহাস, সাধারণ জ্ঞান |

## 🚀 Deploy করার নিয়ম

### Vercel-এ Deploy

1. এই repo-টি fork করো বা clone করো
2. [Vercel](https://vercel.com)-এ গিয়ে GitHub দিয়ে login করো
3. **"Add New Project"** → এই repo সিলেক্ট করো
4. কোনো build settings পরিবর্তন করতে হবে না — **Deploy** চাপো
5. Custom domain-এ যোগ করো: `kidslearning.technoration.net`

### Local-এ চালানো

```bash
git clone https://github.com/msaifulcsse/kidslearning.git
cd kidslearning
# যেকোনো static server দিয়ে চালাও, যেমন:
npx serve .
# অথবা browser-এ সরাসরি index.html খোলো
```

## 📁 ফাইল স্ট্রাকচার

```
kidslearning/
├── index.html      # মূল অ্যাপ্লিকেশন
├── vercel.json     # Vercel deployment config
└── README.md       # এই ফাইল
```

## 🎬 ভিডিও সম্পর্কে

- মোট **৭১টি unique YouTube ভিডিও**
- সব ভিডিও manually বাছাই করা হয়েছে
- ভিডিও title ও channel info **noembed.com** API থেকে real-time লোড হয়
- শুধুমাত্র শিশুবান্ধব, শিক্ষামূলক content অন্তর্ভুক্ত

## 🔧 ভবিষ্যৎ পরিকল্পনা

- [ ] নতুন ভিডিও যোগ করার সহজ উপায়
- [ ] বয়স অনুযায়ী ফিল্টার (২–৪, ৫–৭, ৮+ বছর)
- [ ] Watch history / progress tracking
- [ ] Offline mode (PWA)
- [ ] বাংলা + English UI toggle

## 👨‍💻 Developer

**Md. Saiful Islam**
- GitHub: [@msaifulcsse](https://github.com/msaifulcsse)
- Project: [kidslearningbd.vercel.app](https://kidslearningbd.vercel.app)

---

## 📄 License

MIT License — শিক্ষামূলক উদ্দেশ্যে যেকেউ ব্যবহার করতে পারবেন।

---

<p align="center">তৈরি হয়েছে শিশুর সুন্দর ভবিষ্যতের জন্য 💚</p>
