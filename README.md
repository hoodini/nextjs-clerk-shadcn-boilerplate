# Next.js + Clerk + Shadcn/ui Boilerplate

A production-ready Next.js boilerplate with authentication, modern UI components, and TypeScript. Perfect for quickly spinning up new projects with a solid foundation.

## 🚀 Features

- ⚡ **Next.js 15** with App Router and Turbopack
- 🔐 **Clerk Authentication** - Complete auth solution with sign-in/sign-up
- 🎨 **Shadcn/ui** - Beautiful, accessible UI components
- 📱 **Responsive Design** - Mobile-first with Tailwind CSS
- 🎯 **TypeScript** - Full type safety
- 🎭 **Lucide Icons** - Beautiful icon library
- 🛡️ **Middleware Protection** - Route-based authentication
- ✨ **Modern Stack** - React 19, ESLint, PostCSS

## 📦 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Authentication:** Clerk
- **UI Components:** Shadcn/ui + Radix UI
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** TypeScript
- **Linting:** ESLint
- **Build:** Turbopack (dev), Webpack (production)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### 1. Clone & Install

```bash
git clone https://github.com/hoodini/nextjs-clerk-shadcn-boilerplate.git
cd nextjs-clerk-shadcn-boilerplate
npm install
```

### 2. Set up Clerk Authentication

1. Create a [Clerk](https://clerk.com) account
2. Create a new application
3. Copy your keys to `.env.local`:

```bash
# Create .env.local file
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── dashboard/          # Protected dashboard page
│   │   ├── sign-in/           # Clerk sign-in page
│   │   ├── sign-up/           # Clerk sign-up page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout with ClerkProvider
│   │   └── page.tsx           # Landing page
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn/ui components
│   │   ├── navbar.tsx        # Navigation component
│   │   ├── hero-section.tsx  # Landing page hero
│   │   ├── features-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── pricing-section.tsx
│   │   └── footer.tsx
│   ├── lib/
│   │   └── utils.ts          # Utility functions
│   └── middleware.ts         # Clerk route protection
├── public/                   # Static assets
├── components.json          # Shadcn/ui configuration
└── tailwind.config.js      # Tailwind configuration
```

## 🎨 Available Components

Pre-configured Shadcn/ui components included:

- Avatar
- Badge  
- Button
- Card
- Dialog
- Dropdown Menu
- Input
- Label
- Navigation Menu
- Separator

Add more components with: `npx shadcn@latest add [component-name]`

## 🔐 Authentication Setup

The boilerplate includes:

- **Sign-in page:** `/sign-in`
- **Sign-up page:** `/sign-up` 
- **Protected routes:** `/dashboard` (requires auth)
- **Middleware protection:** Automatic redirect for unauthenticated users
- **User management:** Built-in user profile, settings, etc.

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Customization

### Adding New Pages

1. Create page in `src/app/your-page/page.tsx`
2. Add route protection in `middleware.ts` if needed
3. Update navigation in `navbar.tsx`

### Styling

- **Global styles:** `src/app/globals.css`
- **Component styles:** Use Tailwind classes
- **Theme:** Modify `tailwind.config.js`

### Environment Variables

Required:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`

Optional:
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
- `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 🙏 Credits

Created with ❤️ by **Yuval Avidani**, Founder of [YUV.AI](https://yuv.ai)

### Connect with the Creator:
- 🐦 Twitter: [@yuvalav](https://x.com/yuvalav)
- 📸 Instagram: [@yuval_770](https://instagram.com/yuval_770)
- 🔗 Linktree: [linktr.ee/yuvai](https://linktr.ee/yuvai)
- 🌐 Website: [yuv.ai](https://yuv.ai)

---

**⭐ Star this repo if it helped you build something awesome!**

## 🆘 Support

If you have questions or need help:

1. Check the [Next.js Documentation](https://nextjs.org/docs)
2. Visit [Clerk Documentation](https://clerk.com/docs) 
3. Browse [Shadcn/ui Components](https://ui.shadcn.com/docs)
4. Open an issue on this repository

---

*Built with Next.js, Clerk, Shadcn/ui, and lots of ☕*