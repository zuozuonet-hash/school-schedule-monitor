// Firebase v9.x以降の推奨されるインポート形式
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// ユーザーから提供された設定情報
const firebaseConfig = {
  apiKey: "AIzaSyCEuMmmF6cAAAxp4Q1SRA3uEzuWdD8iKLA",
  authDomain: "okidate-schedule-app.firebaseapp.com",
  projectId: "okidate-schedule-app",
  storageBucket: "okidate-schedule-app.appspot.com",
  messagingSenderId: "289764163805",
  appId: "1:289764163805:web:975800bbc60432e0345b34"
};

// Initialize Firebase
// Firebaseアプリを初期化
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
// Firestoreデータベースを使えるように初期化
export const db = getFirestore(app);
