/* Pass It On — online settings.
   1) Firebase console > Project settings > Your apps > Web app > copy the config object below.
   2) Leave apiKey as "PASTE_ME" to run the game offline (no login, chat or leaderboard). */
window.PIO_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDvDqzk-ZdB1huBYQZKBC30FdlJds0MD4o",
    authDomain: "pass-it-on-44763.firebaseapp.com",
    projectId: "pass-it-on-44763",
    storageBucket: "pass-it-on-44763.firebasestorage.app",
    messagingSenderId: "553084196897",
    appId: "1:553084196897:web:69b129083f06ed41b06b60"
  },
  /* LINE login (optional, needs Firebase Identity Platform / Blaze plan): e.g. "oidc.line". Empty = hide the LINE button. */
  lineProviderId: "",
  /* Extra domains where the game is allowed to run (your own domain). *.web.app and *.firebaseapp.com are always allowed. */
  hosts: ["passitongame.github.io", "korntumkk30.github.io"],
  /* Optional Google Form fallback for feedback (not needed once Firebase is set up). */
  form: { url: "", f: {} }
};
window.PIO_HOSTS = window.PIO_CONFIG.hosts;
window.PIO_FORM = window.PIO_CONFIG.form;
