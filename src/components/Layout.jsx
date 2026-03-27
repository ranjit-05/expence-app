// components/Layout.jsx — App shell with sidebar navigation
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MdDashboard,
  MdSwapHoriz,
  MdAddCircleOutline,
  MdAccountBalance,
  MdBarChart,
  MdMenu,
  MdClose,
  MdCurrencyRupee,
} from 'react-icons/md';

const NAV_ITEMS = [
  { path: '/dashboard',        label: 'Overview',     icon: MdDashboard },
  { path: '/transactions',     label: 'Activity',     icon: MdSwapHoriz },
  { path: '/transactions/new', label: 'New Entry',    icon: MdAddCircleOutline },
  { path: '/budget',           label: 'Allocations',  icon: MdAccountBalance },
  { path: '/analytics',        label: 'Insights',     icon: MdBarChart },
];

const styles = {
  shell: {
    display: 'flex',
    minHeight: '100vh',
    background: 'var(--bg-base)',
  },
  sidebar: {
    width: '240px',
    flexShrink: 0,
    background: 'var(--bg-surface)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    zIndex: 100,
    overflowY: 'auto',
  },
  sidebarMobile: {
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    width: '260px',
    background: 'var(--bg-surface)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 200,
  },
  logo: {
    padding: '28px 24px 20px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'var(--gold)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#000',
    fontSize: '18px',
    flexShrink: 0,
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: '20px',
    color: 'var(--text-primary)',
    letterSpacing: '-0.3px',
  },
  logoSub: {
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    fontSize: '11px',
    color: 'var(--text-muted)',
    marginTop: '1px',
  },
  nav: {
    padding: '16px 12px',
    flex: 1,
  },
  navLabel: {
    fontSize: '10px',
    fontWeight: 600,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    padding: '8px 12px 4px',
    marginBottom: '4px',
  },
  footer: {
    padding: '16px 24px',
    borderTop: '1px solid var(--border)',
    fontSize: '11px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  main: {
    flex: 1,
    marginLeft: '240px',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  topbar: {
    padding: '16px 32px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'var(--bg-surface)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  content: {
    flex: 1,
    padding: '32px',
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    zIndex: 150,
    backdropFilter: 'blur(2px)',
  },
  mobileMenuBtn: {
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontSize: '18px',
    cursor: 'pointer',
  },
};

function NavItem({ item, onClick }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === '/transactions'}
      onClick={onClick}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 12px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '2px',
        fontSize: '14px',
        fontWeight: isActive ? 600 : 400,
        color: isActive ? 'var(--gold)' : 'var(--text-secondary)',
        background: isActive ? 'var(--gold-glow)' : 'transparent',
        border: `1px solid ${isActive ? 'rgba(234,170,0,0.2)' : 'transparent'}`,
        transition: 'all 0.15s ease',
        textDecoration: 'none',
      })}
      onMouseEnter={(e) => {
        if (!e.currentTarget.style.color.includes('eaaa')) {
          e.currentTarget.style.color = 'var(--text-primary)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        }
      }}
      onMouseLeave={(e) => {
        const isActive = e.currentTarget.getAttribute('aria-current') === 'page';
        if (!isActive) {
          e.currentTarget.style.color = 'var(--text-secondary)';
          e.currentTarget.style.background = 'transparent';
        }
      }}
    >
      <Icon size={18} />
      {item.label}
    </NavLink>
  );
}

function SidebarContent({ onClose }) {
  return (
    <>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <MdCurrencyRupee />
        </div>
        <div>
          <div style={styles.logoText}>Expensify</div>
          <div style={styles.logoSub}>Personal Finance Tracker</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
            }}
          >
            <MdClose />
          </button>
        )}
      </div>

      <nav style={styles.nav}>
        <div style={styles.navLabel}>Menu</div>
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.path} item={item} onClick={onClose} />
        ))}
      </nav>

      <div style={styles.footer}>
        v1.0.0 · Expensify
      </div>
    </>
  );
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={styles.shell}>
      {/* Desktop Sidebar */}
      <aside style={{ ...styles.sidebar, '@media(max-width:768px)': { display: 'none' } }}>
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              style={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              style={styles.sidebarMobile}
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Top Bar */}
        <header style={styles.topbar}>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              fontSize: '20px',
              cursor: 'pointer',
            }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <MdMenu />
          </button>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
            }}
          >
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </div>
        </header>

        {/* Page Content */}
        <div style={styles.content}>{children}</div>
      </main>

      <style>{`
        @media (min-width: 769px) {
          header button { display: none !important; }
        }
        @media (max-width: 768px) {
          main { margin-left: 0 !important; }
          div[style*="padding: 32px"] { padding: 16px !important; }
        }
      `}</style>
    </div>
  );
}
