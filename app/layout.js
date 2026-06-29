import './globals.css';

export const metadata = {
  title: 'Green Earth Bio Pack | Compostable Bags Manufacturer Bengaluru',
  description:
    'Green Earth Bio Pack manufactures biodegradable and compostable bags with custom printing, certificates and catalogue support in Bengaluru.',
  icons: {
    icon: [
      {
        url: '/favicon-final.ico',
        type: 'image/x-icon',
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}