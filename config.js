// Firebase loyihangiz sozlamalari.
// Firebase Console → Project settings → General → "Your apps" → Web app → SDK setup and configuration
// dagi qiymatlarni shu yerga qo'ying. (Bu kalitlar ochiq bo'lishi normal — himoyani firestore.rules beradi.)
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBVFhX-XN9AGhz_VstEkvyuU-HZh1vMcw4",
  authDomain: "matematika-kurs.firebaseapp.com",
  projectId: "matematika-kurs",
  storageBucket: "matematika-kurs.firebasestorage.app",
  messagingSenderId: "1050537793924",
  appId: "1:1050537793924:web:3b7395f06d167e18e2a5d1",
};

// Admin kiradigan ism. O'zgartirsangiz, firestore.rules dagi email ham o'zgaradi
// (ism kichik harflarda + "@example.com", masalan: admin@example.com).
export const ADMIN_NAME = "admin";

// Ismlar ichki email'ga aylantiriladi: "Ali Valiyev" → ali.valiyev@example.com
export const EMAIL_DOMAIN = "example.com";
