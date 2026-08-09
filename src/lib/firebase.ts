import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "gen-lang-client-0240613088",
  appId: "1:901373708635:web:83b82c6de569dfdbce727e",
  apiKey: "AIzaSyAohz-WOxvQkGFpWNHrQE5Vrxt2vto6290",
  authDomain: "gen-lang-client-0240613088.firebaseapp.com",
  storageBucket: "gen-lang-client-0240613088.firebasestorage.app",
  messagingSenderId: "901373708635"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const databaseId = "ai-studio-melomusicrecord-31509bcf-7cc7-419a-a850-d092a77fbddf";

export const db = getFirestore(app, databaseId);
