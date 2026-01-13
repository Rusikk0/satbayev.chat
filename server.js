const http = require('http');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
const MESSAGE_LIFETIME = 5 * 60 * 1000; // 5 минут в миллисекундах

// Хранилище сообщений в памяти
const messages = [];

// Создаем HTTP сервер
const server = http.createServer((req, res) => {
  // Разрешаем CORS для всех запросов
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  if (req.url === '/' || req.url === '/index.html' || req.url === '/chat.html') {
    const filePath = req.url === '/chat.html' ? 'chat.html' : 'index.html';
    fs.readFile(path.join(__dirname, filePath), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error loading ' + filePath);
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

// Создаем Socket.IO сервер
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Очистка старых сообщений
function cleanOldMessages() {
  const now = Date.now();
  const initialLength = messages.length;
  
  // Удаляем сообщения старше 5 минут
  for (let i = messages.length - 1; i >= 0; i--) {
    if (now - messages[i].timestamp > MESSAGE_LIFETIME) {
      messages.splice(i, 1);
    }
  }
  
  // Если были удалены сообщения, уведомляем всех клиентов
  if (messages.length < initialLength) {
    io.emit('messagesUpdate', messages);
  }
}

// Очистка каждые 10 секунд
setInterval(cleanOldMessages, 10000);

// Обработка подключений
io.on('connection', (socket) => {
  console.log('Новый пользователь подключен');
  
  // Отправляем текущие сообщения новому пользователю
  socket.emit('messagesUpdate', messages);
  
  // Обработка нового сообщения
  socket.on('newMessage', (data) => {
    const message = {
      id: Date.now() + Math.random(),
      username: data.username,
      text: data.text,
      timestamp: Date.now()
    };
    
    // Добавляем URL изображения, если есть
    if (data.imageUrl) {
      message.imageUrl = data.imageUrl;
    }
    
    messages.push(message);
    
    // Отправляем всем клиентам
    io.emit('newMessage', message);
    
    // Удаляем сообщение через 5 минут
    setTimeout(() => {
      const index = messages.findIndex(m => m.id === message.id);
      if (index !== -1) {
        messages.splice(index, 1);
        io.emit('messageDeleted', message.id);
      }
    }, MESSAGE_LIFETIME);
  });
  
  socket.on('disconnect', () => {
    console.log('Пользователь отключен');
  });
});

server.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
