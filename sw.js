/* Lưu sẵn giao diện để app mở nhanh; dữ liệu luôn lấy từ Google Sheet. */
var KHO='quanan-v11';
var VO=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(KHO).then(function(c){return c.addAll(VO)}));self.skipWaiting()});
// Cùng địa chỉ github.io với app chi tiêu nên chỉ xóa kho của riêng app này.
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('quanan-')===0&&x!==KHO}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Bỏ phần ?text=... để nội dung chia sẻ không bị lưu lại hay gửi lên máy chủ trang.
  var sach=u.origin+u.pathname;
  e.respondWith(fetch(sach,{cache:'no-store'}).then(function(r){if(r.ok){var b=r.clone();caches.open(KHO).then(function(c){c.put(sach,b)})}return r}).catch(function(){return caches.open(KHO).then(function(c){return c.match(sach)})}));
});
