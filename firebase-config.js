// إعداد Firebase لمشروع Sijli
export const firebaseConfig = {
  apiKey: "AIzaSyCiVxRa_M7yedAV6D46-0JVdcdkWe__SRo",
  authDomain: "sijli-8bc11.firebaseapp.com",
  projectId: "sijli-8bc11",
  storageBucket: "sijli-8bc11.firebasestorage.app",
  messagingSenderId: "960108144559",
  appId: "1:960108144559:web:b32de0daad01d7cfd9315a"
};

export const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
