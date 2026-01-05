# NextInventory - Modern Inventory Management System

A comprehensive, full-stack inventory management application built with Next.js 16, TypeScript, and Tailwind CSS. Features a beautiful, responsive UI with complete CRUD operations, analytics dashboard, and user authentication.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.18-38B2AC)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5.5.14-5A0FC8)

## 🚀 Features

### Core Functionality
- **Product Management**: Add, edit, delete, and search products
- **Inventory Tracking**: Real-time stock level monitoring with alerts
- **Analytics Dashboard**: Comprehensive charts and insights
- **User Authentication**: Login and signup pages
- **Settings Management**: Profile, notifications, and appearance settings

### Technical Features
- **Responsive Design**: Mobile-first approach with hamburger menu
- **Data Persistence**: Local storage for seamless data management
- **Image Upload**: User profile picture functionality
- **Form Validation**: Comprehensive input validation
- **Modern UI**: Clean, professional interface with DaisyUI components

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, DaisyUI
- **Icons**: Lucide React
- **Charts**: Chart.js with react-chartjs-2
- **Data Storage**: Browser localStorage (easily replaceable with database)
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## 📁 Project Structure

```
my-app/
├── app/                    # Next.js App Router pages
│   ├── add-product/       # Product creation page
│   ├── dashboard/         # Analytics dashboard
│   ├── inventory/         # Main inventory management
│   ├── login/            # Authentication pages
│   ├── settings/         # User settings
│   ├── signup/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/           # Reusable React components
│   ├── sidebar.tsx       # Navigation sidebar
│   ├── DashboardCharts.tsx
│   └── ...
├── lib/                  # Utility functions
│   └── inventory-utils.ts # Data management
├── prisma/              # Database schema (optional)
└── public/              # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/inventory-management-app.git
   cd inventory-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages & Features

### 🏠 Landing Page (`/`)
- Hero section with call-to-action
- Feature highlights
- Statistics showcase
- About section
- Responsive navigation

### 📊 Dashboard (`/dashboard`)
- Analytics charts (bar, line, doughnut)
- Efficiency metrics
- Stock level indicators
- Quick action buttons

### 📦 Inventory (`/inventory`)
- Product table with search functionality
- Edit/Delete operations
- Responsive design
- Real-time filtering

### ➕ Add Product (`/add-product`)
- Form validation
- Image upload support
- SKU auto-generation
- Category selection

### ⚙️ Settings (`/settings`)
- Profile management
- Notification preferences
- Appearance settings
- Security options

### 🔐 Authentication
- Login page (`/login`)
- Signup page (`/signup`)
- Form validation
- Redirect handling

## 🎨 Design System

### Colors
- Primary: Blue (`blue-900`, `blue-600`)
- Secondary: Purple (`purple-600`)
- Success: Green (`green-600`)
- Warning: Orange (`orange-600`)
- Error: Red (`red-600`)

### Typography
- Fonts: Geist Sans (headings), Geist Mono (code)
- Responsive text sizing
- Consistent spacing

### Components
- DaisyUI component library
- Custom gradient backgrounds
- Glassmorphism effects
- Smooth transitions

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Tailwind CSS
The project uses Tailwind CSS v4 with custom configuration in `tailwind.config.js` and DaisyUI integration.

### TypeScript
Full TypeScript support with strict type checking. Type definitions are included for all components and utilities.

## 📊 Data Management

The application uses localStorage for data persistence. The data structure includes:

```typescript
interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}
```

### Utility Functions
Located in `lib/inventory-utils.ts`:
- `getProducts()`: Retrieve all products
- `saveProducts()`: Save products to storage
- `addProduct()`: Add new product
- `updateProduct()`: Update existing product
- `deleteProduct()`: Remove product

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push
3. Environment variables are automatically configured

### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables in Netlify dashboard

### Other Platforms
The app can be deployed to any platform supporting Node.js:
- Railway
- Render
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [DaisyUI](https://daisyui.com/) - Component library
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Chart.js](https://www.chartjs.org/) - Simple yet flexible charts

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
