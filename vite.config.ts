import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import nodemailer from 'nodemailer'

function localApiEmailPlugin(): Plugin {
  return {
    name: 'local-api-contact',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') return next();

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });

        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const body = JSON.parse(rawBody || '{}');
            const emailUser = env.EMAIL_USER;
            const emailPass = (env.EMAIL_PASS || '').replace(/\s+/g, '');
            const emailTo = env.EMAIL_TO || emailUser;
            const fromName = env.EMAIL_FROM_NAME || 'Optiverse IT Solution Pvt. Ltd.';

            if (!emailUser || !emailPass || !emailTo) {
              res.statusCode = 500;
              res.end(JSON.stringify({ success: false, message: 'EMAIL_USER or EMAIL_PASS missing in .env' }));
              return;
            }

            const fullName = String(body.fullName || '').trim();
            const email = String(body.email || '').trim();
            const phone = String(body.phone || '').trim();
            const service = String(body.service || 'General Inquiry').trim();
            const message = String(body.message || '').trim();

            if (!fullName || !phone) {
              res.statusCode = 400;
              res.end(JSON.stringify({ success: false, message: 'Full name and phone number are required.' }));
              return;
            }

            const transporter = nodemailer.createTransport({
              host: 'smtp.gmail.com',
              port: 465,
              secure: true,
              auth: { user: emailUser, pass: emailPass },
            });

            const subject =
              body.subject ||
              (body.type === 'audit'
                ? `Audit Request: ${fullName} (${body.businessName || phone})`
                : body.type === 'package-inquiry'
                ? `Package Inquiry: ${body.packageName || service} - ${fullName} (${phone})`
                : `New Connect Inquiry from ${fullName} (${service})`);

            const rows: Array<[string, string]> = [
              ['Full Name', fullName],
              ['Phone / WhatsApp', phone],
              ['Email Address', email || 'Not provided'],
            ];
            if (body.businessName) rows.push(['Business Name', body.businessName]);
            if (body.sector) rows.push(['Industry / Sector', body.sector]);
            if (body.packageName) rows.push(['Selected Package', body.packageName]);
            if (body.packagePrice) rows.push(['Package Price', body.packagePrice]);
            if (service && !body.packageName) rows.push(['Requested Service', service]);
            rows.push(['Message / Notes', message || 'No additional notes']);

            const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

            await transporter.sendMail({
              from: `"${fromName}" <${emailUser}>`,
              to: emailTo,
              ...(email ? { replyTo: email } : {}),
              subject,
              text,
            });

            res.statusCode = 200;
            res.end(JSON.stringify({ success: true, message: 'Email sent successfully.' }));
          } catch (err) {
            console.error('Local /api/contact error:', err);
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, message: 'Failed to send email.' }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiEmailPlugin()],
  build: {
    // Split vendor chunks for better long-term caching
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'react-vendor';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
          }
        },
        // Consistent asset naming for caching
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
    // Warn on chunks > 500kB
    chunkSizeWarningLimit: 500,
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Target modern browsers (better tree-shaking, smaller output)
    target: 'es2020',
  },
  // Performance: optimize dependency pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
  },
})
