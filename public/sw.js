// Service worker tối thiểu: chỉ để trình duyệt nhận diện app có thể cài đặt. Không cache dữ liệu.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Trình duyệt yêu cầu có trình xử lý fetch; không gọi respondWith nên mọi yêu cầu vẫn đi thẳng lên mạng.
self.addEventListener('fetch', () => {});
