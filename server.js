import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolving __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Fallback to index.html for single-page portfolio behavior
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`=================================================`);
  console.log(`🚀 Portofolio Yusuf Iqbal running successfully!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`📂 Serving static files from: ./public`);
  console.log(`🔧 Ready for DevOps deployment on Ubuntu Server.`);
  console.log(`=================================================`);
});
