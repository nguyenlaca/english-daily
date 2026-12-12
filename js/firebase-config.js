/*
 * Cấu hình Firebase cho phần "Đăng nhập Google & đồng bộ tiến độ".
 * Lấy ở: Firebase console → ⚙️ Project settings → General → Your apps → SDK setup and configuration → Config.
 * Các giá trị này được phép công khai trong code web (không phải mật khẩu);
 * dữ liệu được bảo vệ bằng Rules của Firestore.
 *
 * Để trống (null) thì web chạy như cũ, tiến độ chỉ lưu trên trình duyệt.
 */
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCrgeAi2sA5kI1YiY9OLyDvGc6gUS_d68s',
  authDomain: 'english-daily-9d0ed.firebaseapp.com',
  projectId: 'english-daily-9d0ed',
  storageBucket: 'english-daily-9d0ed.firebasestorage.app',
  messagingSenderId: '809848367680',
  appId: '1:809848367680:web:2cbd9cd9b0679329014da5'
};
/* Ví dụ sau khi điền:
window.FIREBASE_CONFIG = {
  apiKey: 'AIza...',
  authDomain: 'ten-du-an.firebaseapp.com',
  projectId: 'ten-du-an',
  storageBucket: 'ten-du-an.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abc123'
};
*/
