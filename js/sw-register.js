// Registra el service worker (modo sin conexión). No corre al abrir el archivo directo (file://).
if('serviceWorker' in navigator&&location.protocol!=='file:'){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
