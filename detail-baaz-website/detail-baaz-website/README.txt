DETAIL BAAZ WEBSITE - SETUP
2) js/config.js kholo: WhatsApp number, phone, email, address daalo.
1) Folder ko Desktop pe rakho, PyCharm mein File > Open > folder chuno.
2) js/config.js kholo: WhatsApp number daalo (91 ke saath, sirf digits).
3) Supabase: naya project banao > SQL Editor mein supabase-setup.sql paste karke Run.
4) Supabase > Authentication > Users > "Add user" se apna admin email+password banao.
   Authentication > Sign In / Providers mein "Allow new users to sign up" OFF kar do (zaruri).
5) Supabase > Project Settings > API se URL aur anon key js/config.js mein paste karo.
6) Local test: PyCharm terminal mein   python -m http.server 8000
   phir browser mein http://localhost:8000 (admin: /admin.html)
7) Live: netlify.com pe folder drag-drop karo, phir domain jodo.

3D HERO (index.html)
- js/hero3d.js + js/vendor/three.min.js: homepage 3D animation. Sirf wide screen + WebGL pe load hota hai.
- Phone ya reduced-motion pe logo wali hero image dikhti hai (site fast rehti hai).
- Music "Sound" button dabane pe hi chalta hai.
