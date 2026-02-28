# Spice Haven Bistro - Restaurant Landing Page

A modern, responsive restaurant landing page built with Next.js 14 and Tailwind CSS. Features a beautiful hero section with parallax scrolling, interactive menu with filtering, booking modal, and Google Maps integration.

## Features

- 🎨 **Modern Design**: Clean, responsive design with Tailwind CSS
- 🚀 **Next.js 14**: Built with the latest Next.js features and App Router
- 📱 **Mobile-First**: Fully responsive design that works on all devices
- 🎭 **Parallax Hero**: Eye-catching hero section with parallax background
- 🍽️ **Interactive Menu**: Filterable menu with categories and dietary preferences
- 📅 **Booking System**: Modal-based reservation system with email notifications
- 🗺️ **Google Maps**: Embedded map showing restaurant location
- 🔍 **SEO Optimized**: Structured data (JSON-LD) for better search visibility
- ⚡ **Performance**: Optimized for speed and Core Web Vitals

## Components

- **Hero**: Parallax background with call-to-action buttons
- **Nav**: Sticky navigation with smooth scrolling
- **Menu**: Filterable menu with veg/non-veg categories
- **BookingModal**: Reservation form with email integration
- **Footer**: Contact info, hours, and Google Maps embed
- **StructuredData**: JSON-LD schema for LocalBusiness

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spice-haven-bistro
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

Edit `.env.local` with your email configuration:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
RESTAURANT_EMAIL=info@spicehavenbistro.com
```

### Email Setup (Gmail)

For Gmail SMTP:
1. Enable 2-factor authentication on your Google account
2. Generate an App Password
3. Use the App Password as `SMTP_PASS`

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
spice-haven-bistro/
├── app/
│   ├── api/booking/route.js    # Booking API endpoint
│   ├── globals.css             # Global styles
│   ├── layout.js               # Root layout
│   └── page.js                 # Main page
├── components/
│   ├── BookingModal.js         # Reservation modal
│   ├── Footer.js               # Footer with maps
│   ├── Hero.js                 # Hero section
│   ├── Menu.js                 # Menu component
│   ├── Nav.js                  # Navigation
│   └── StructuredData.js       # JSON-LD schema
├── data/
│   └── menu.json               # Menu data
├── public/                     # Static assets
└── ...config files
```

## Customization

### Menu Items
Edit `data/menu.json` to update menu items, prices, and categories.

### Styling
- Colors: Update `tailwind.config.js` for brand colors
- Fonts: Modify `app/globals.css` for custom fonts
- Components: Each component is modular and easily customizable

### Contact Information
Update contact details in:
- `components/Footer.js` - Footer contact info
- `components/StructuredData.js` - Schema markup
- `app/page.js` - Phone number in reservations section

### Google Maps
Replace the Google Maps embed URL in `components/Footer.js` with your restaurant's location.

## API Endpoints

### POST /api/booking
Handles reservation submissions and sends email notifications.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "(555) 123-4567",
  "date": "2024-01-15",
  "time": "19:00",
  "guests": "4",
  "specialRequests": "Anniversary dinner"
}
```

## Technologies Used

- **Next.js 14** - React framework
- **Tailwind CSS** - Utility-first CSS framework
- **Nodemailer** - Email sending
- **Google Maps API** - Location embedding
- **JSON-LD** - Structured data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please contact [info@spicehavenbistro.com](mailto:info@spicehavenbistro.com).
