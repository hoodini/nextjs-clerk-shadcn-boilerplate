# YUV AI Academy

A Next.js application with Clerk authentication, Shadcn UI components, and Lucide React icons.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Authentication:** Clerk
- **UI Components:** Shadcn/ui
- **Icons:** Lucide React
- **Styling:** Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file with your Clerk keys:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- User authentication with Clerk
- Modern UI components with Shadcn
- Responsive design with Tailwind CSS
- TypeScript support

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
├── lib/             # Utility functions and libraries
└── middleware.ts    # Clerk middleware for route protection
```

## Build

To create a production build:
```bash
npm run build
```

## License

This project is private.
