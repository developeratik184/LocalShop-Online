LOCALSHOP COMPLETE DESIGN PACKAGE
================================

এই ZIP-এ LocalShop-এর পূর্ণাঙ্গ Front-end Design Demo রয়েছে।

ফাইলসমূহ:
- index.html       : কাস্টমার হোমপেজ
- login.html       : লগইন পেজ (কাস্টমার/দোকানদার)
- register.html    : নিবন্ধন পেজ (কাস্টমার/দোকানদার)
- shop.html        : দোকান ও পণ্যের নমুনা পেজ
- cart.html        : শপিং কার্ট (ব্রাউজারের localStorage-এ ডেমো)
- checkout.html    : ঠিকানা ও Cash on Delivery UI
- orders.html      : অর্ডার পেজ
- profile.html     : প্রোফাইল পেজ
- shopkeeper.html  : দোকানদার ড্যাশবোর্ডের ডিজাইন
- admin.html       : Admin dashboard-এর ডিজাইন
- styles.css       : সব পেজের ডিজাইন
- app.js           : ডেমো ইন্টারঅ্যাকশন

GitHub Pages-এ বসানোর নিয়ম:
1. ZIP Extract করুন।
2. সব HTML, CSS, JS এবং README ফাইল repository root-এ upload করুন।
3. একই নামের পুরোনো ফাইল replace করুন।
4. .github/workflows/deploy.yml ফোল্ডার/ফাইল মুছবেন না।
5. Commit changes করুন।
6. GitHub Actions deploy শেষ হলে সাইট refresh করুন।

গুরুত্বপূর্ণ সীমাবদ্ধতা:
এই সংস্করণে আরও ছোট ও কমপ্যাক্ট UI, দোকানদারের রেজিস্ট্রেশন কোডের স্ক্রিন, ১/৬/১২ মাসের সাবস্ক্রিপশন প্ল্যান, অ্যাডমিন কোড-তৈরির ডেমো, ডাটা সেভার/রিকভারি কোডের জায়গা, এলাকা ও ওজনভিত্তিক ডেলিভারি চার্জ সেটিংস এবং দোকানদারের কল/WhatsApp বাটন যোগ করা হয়েছে।

সাবস্ক্রিপশন মূল্য:
- ১ মাস: ৳১৫০
- ৬ মাস: ৳৮৫০
- ১২ মাস: ৳১,৬০০

নিয়ম: দোকানদার অ্যাডমিনের তৈরি একবার ব্যবহারযোগ্য কোড ছাড়া নিবন্ধন করতে পারবে না। কোডের মেয়াদ অনুযায়ী সাবস্ক্রিপশন চালু হবে। কাস্টমার অ্যাকাউন্ট বিনামূল্যে থাকবে। অ্যাডমিনই সব কোড তৈরি ও নিয়ন্ত্রণ করবেন।

ডাটা সেভার: প্রতিটি দোকানের জন্য সার্ভার-তৈরি ইউনিক Recovery Code থাকবে। এটি ডাটা/দোকান শনাক্ত করতে সাহায্য করবে, কিন্তু একা দিয়ে লগইন বা মালিকানা প্রমাণ হবে না। অ্যাকাউন্ট পুনরুদ্ধারে নিরাপদ মালিকানা যাচাই প্রয়োজন।

ডেলিভারি: দোকানদার এলাকা ও ওজন অনুযায়ী চার্জের নিয়ম সেট করবেন। অর্ডার ও কাস্টমারের লোকেশন দেখে চূড়ান্ত চার্জ জানাবেন; কাস্টমারের সম্মতি ছাড়া অর্ডার চূড়ান্ত হবে না।

এটি সম্পূর্ণ front-end design/demo, production-ready app নয়।
- Login/register form এখনো Firebase Authentication-এ যুক্ত নয়।
- OTP এখনো পাঠায় না।
- দোকান/পণ্য/ছবি cloud-এ সংরক্ষণ করে না।
- Admin approval, subscription, promo code, recovery code বাস্তব নয়; নতুন স্ক্রিনগুলোও আপাতত ডেমো।
- Checkout অর্ডার সার্ভারে পাঠায় না।
- কার্টের demo data শুধু একই browser/device-এ localStorage-এ থাকে।
- Demo দোকান/পণ্য/রেটিং/দাম নমুনা। বাস্তব ব্যবসার তথ্য নয়।
- Storage ও Firestore নিরাপত্তা Rules তৈরি না হওয়া পর্যন্ত বাস্তব ব্যবহারকারীর তথ্য দেবেন না।
- ডেমো কোড তৈরি বাটন আসল/নিরাপদ কোড তৈরি করে না। আসল কোড সার্ভারে গোপনভাবে তৈরি, যাচাই, একবার ব্যবহার ও মেয়াদ নিয়ন্ত্রণ করতে হবে।
- দোকানের ফোন নম্বর ও WhatsApp লিংকে বাস্তব নম্বর বসাতে হবে।

পরবর্তী উন্নয়ন:
1. Firebase Authentication ও OTP নিরাপদভাবে সংযুক্ত করা।
2. Firestore schema ও Security Rules তৈরি।
3. Shop registration এবং Admin approval workflow।
4. Firebase Storage বা অনুমোদিত image storage দিয়ে আসল ছবি আপলোড।
5. Product CRUD, cart, checkout ও order status।
6. Admin, subscription, promo code, recovery এবং complaints।
7. Privacy policy, terms, support ও production testing।
