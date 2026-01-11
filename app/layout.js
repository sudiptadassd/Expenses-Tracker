import './globals.css'
import ClientInit from './components/ClientInit'
import { ToastProvider } from './contexts/ToastContext'

export const metadata = {
  title: 'Expense Tracker',
  description: 'Track your income and expenses easily',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          <ClientInit />
          {children}
        </ToastProvider>
      </body>
    </html>
  )
}
