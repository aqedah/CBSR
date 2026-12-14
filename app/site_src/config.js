/* Firebase 설정값 (웹 앱용 공개 설정 — 보안은 firestore.rules가 지킵니다) */
window.CBSR_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAdq9kfpqC0yaEEGZ7_o4Ox44R-1mxszOg",
  authDomain: "cbsr-21238.firebaseapp.com",
  projectId: "cbsr-21238",
  storageBucket: "cbsr-21238.firebasestorage.app",
  messagingSenderId: "693544806035",
  appId: "1:693544806035:web:aabdc21325be4d79288f66"
};

/* 이름 + 숫자 4자리로 여러 기기의 기록 잇기: 켬(true). 끄려면 false. */
window.CBSR_LOGIN = true;

/* 관리자 계정(이메일/비밀번호 로그인). 앱에서는 비밀번호만 입력합니다. Firebase 콘솔 Authentication > 사용자에 이 이메일로 계정을 만들어 두세요. */
window.CBSR_ADMIN_EMAIL = "admin@cbsr-21238.firebaseapp.com";

/* 청년부 주보 ← CBWP(기드온 주일 말씀) 연동(2026-12-14): 로그인 없이 읽는 문서 주소 틀. {date} 자리에 주일 날짜(YYYY-MM-DD).
   주보 편집 화면이 그 날짜 문서의 passage(본문)·sermonTitle(제목)로 빈 칸을 채웁니다. 문서가 없거나 받지 못하면 조용히 넘어갑니다. */
window.CBSR_CBWP_DOC = "https://firestore.googleapis.com/v1/projects/cbwp-9b169/databases/(default)/documents/bulletin/gideon_{date}";
