// @ts-nocheck
import React, { useState, useEffect, useMemo } from 'react';

import {
  ShoppingBag,
  LayoutDashboard,
  Gamepad2,
  ShieldCheck,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Plus,
  Download,
  Edit3,
  Trash2,
  TrendingUp,
  Euro,
  Wallet,
  Banknote,
  RefreshCw,
  X,
  Receipt,
  Settings,
  AlertCircle,
  Copy,
  Check,
  Crown,
  Flame,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  KeyRound,
  Upload
} from 'lucide-react';

// Helper: Format numbers in European/Spreadsheet style (e.g., 15.200,00 NPR)
const formatNPR = (num, decimals = 2) => {
  const n = Number(num) || 0;
  return (
    n.toLocaleString('de-DE', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) + ' NPR'
  );
};

const formatEuro = (num) => {
  const n = Number(num) || 0;
  return (
    n.toLocaleString('de-DE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' €'
  );
};

// Default Games (Editable in Admin -> Menu Items)
const DEFAULT_GAMES = [
  { id: 'pubg-uc', name: 'PUBG Mobile UC', image: '/images/products/pubg-uc.jpg' },
  { id: 'prime-rp', name: 'Prime & Royale Pass', image: '/images/products/royale-pass.jpg' },
  { id: 'other-games', name: 'Other In-Game Purchases', image: '/images/products/other-games.jpg' },
];

// Default Packages (Editable in Admin -> Menu Items & Packages & Costs)
const DEFAULT_PACKAGES = [
  // PUBG Mobile UC
  { id: 'uc-180', category: 'PUBG Mobile UC', label: '180 UC', ucValue: '180', cashIn: 460, euroCost: 2.55, badge: 'Starter', image: '' },
  { id: 'uc-300', category: 'PUBG Mobile UC', label: '300 UC', ucValue: '300', cashIn: 780, euroCost: 4.15, badge: '', image: '' },
  { id: 'uc-325', category: 'PUBG Mobile UC', label: '325 UC', ucValue: '325', cashIn: 820, euroCost: 4.40, badge: '', image: '' },
  { id: 'uc-600', category: 'PUBG Mobile UC', label: '600 UC', ucValue: '600', cashIn: 1550, euroCost: 8.25, badge: 'Popular', image: '' },
  { id: 'uc-720', category: 'PUBG Mobile UC', label: '720 UC', ucValue: '720', cashIn: 1710, euroCost: 9.25, badge: '', image: '' },
  { id: 'uc-1800', category: 'PUBG Mobile UC', label: '1,800 UC', ucValue: '1800', cashIn: 3900, euroCost: 20.86, badge: 'Best Value', image: '' },
  { id: 'uc-3850', category: 'PUBG Mobile UC', label: '3,850 UC', ucValue: '3850', cashIn: 7600, euroCost: 42.10, badge: 'Hot', image: '' },
  { id: 'uc-8100', category: 'PUBG Mobile UC', label: '8,100 UC', ucValue: '8100', cashIn: 15200, euroCost: 83.48, badge: 'Max Pack', image: '' },

  // Prime & Royale Pass
  { id: 'pass-prime', category: 'Prime & Royale Pass', label: 'Prime (1 Month)', ucValue: 'Prime', cashIn: 180, euroCost: 0.99, badge: 'Monthly', image: '' },
  { id: 'pass-prime-plus', category: 'Prime & Royale Pass', label: 'Prime Plus (1 Month)', ucValue: 'Prime+', cashIn: 1650, euroCost: 8.99, badge: 'VIP', image: '' },
  { id: 'pass-rp-lv1', category: 'Prime & Royale Pass', label: 'Royale Pass (Lv 1-50)', ucValue: 'RP 50', cashIn: 850, euroCost: 4.60, badge: 'Season', image: '' },
  { id: 'pass-rp-elite', category: 'Prime & Royale Pass', label: 'Elite Pass Plus (Lv 1-100)', ucValue: 'RP 100+', cashIn: 2450, euroCost: 13.50, badge: 'Popular', image: '' },

  // Other In-Game Purchases
  { id: 'ff-310', category: 'Other In-Game Purchases', label: 'Free Fire 310 Diamonds', ucValue: 'FF 310', cashIn: 480, euroCost: 2.50, badge: 'FF', image: '' },
  { id: 'ff-520', category: 'Other In-Game Purchases', label: 'Free Fire 520 Diamonds', ucValue: 'FF 520', cashIn: 790, euroCost: 4.10, badge: 'FF', image: '' },
  { id: 'ml-344', category: 'Other In-Game Purchases', label: 'MLBB 344 Diamonds', ucValue: 'ML 344', cashIn: 950, euroCost: 5.10, badge: 'MLBB', image: '' },
  { id: 'codm-420', category: 'Other In-Game Purchases', label: 'CODM 420 CP', ucValue: 'COD 420', cashIn: 880, euroCost: 4.70, badge: 'CODM', image: '' },
];

// Exact Historical Entries from SHREE RUDRA STORE Spreadsheet (01.12.2026 - 20.12.2026)
const INITIAL_LEDGER = [
  { id: 'SR-1001', date: '01.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '600', cashIn: 1550, euroRate: 160.95, euro: 8.25, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1002', date: '01.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '600', cashIn: 1550, euroRate: 161.53, euro: 8.25, status: 'Completed', paymentMethod: 'Cash', note: '' },
  { id: 'SR-1003', date: '02.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '300', cashIn: 780, euroRate: 161.53, euro: 4.15, status: 'Completed', paymentMethod: 'Khalti', note: '' },
  { id: 'SR-1004', date: '03.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '1800', cashIn: 3900, euroRate: 161.78, euro: 20.86, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
  { id: 'SR-1005', date: '03.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '8100', cashIn: 15200, euroRate: 161.78, euro: 83.48, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
  { id: 'SR-1006', date: '03.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '180', cashIn: 450, euroRate: 161.78, euro: 2.45, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1007', date: '04.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '720', cashIn: 1710, euroRate: 161.01, euro: 9.25, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1008', date: '07.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '600', cashIn: 1550, euroRate: 161.71, euro: 8.25, status: 'Completed', paymentMethod: 'Khalti', note: '' },
  { id: 'SR-1009', date: '08.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '300', cashIn: 780, euroRate: 161.71, euro: 4.15, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1010', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '8100', cashIn: 15200, euroRate: 157.20, euro: 84.49, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
  { id: 'SR-1011', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '1800', cashIn: 5000, euroRate: 157.20, euro: 21.05, status: 'Completed', paymentMethod: 'Cash', note: 'Custom rate' },
  { id: 'SR-1012', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '325', cashIn: 0, euroRate: 0, euro: 0, status: 'Completed', paymentMethod: 'eSewa', note: 'Unfilled entry from sheet' },
  { id: 'SR-1013', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '8100', cashIn: 15200, euroRate: 157.20, euro: 84.49, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
  { id: 'SR-1014', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '3850', cashIn: 7600, euroRate: 157.20, euro: 42.11, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1015', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '600', cashIn: 1550, euroRate: 157.20, euro: 8.44, status: 'Completed', paymentMethod: 'Khalti', note: '' },
  { id: 'SR-1016', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '300', cashIn: 780, euroRate: 157.20, euro: 4.21, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1017', date: '18.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '1800', cashIn: 3900, euroRate: 157.20, euro: 21.05, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
  { id: 'SR-1018', date: '20.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '180', cashIn: 460, euroRate: 158.13, euro: 2.55, status: 'Completed', paymentMethod: 'eSewa', note: '' },
  { id: 'SR-1019', date: '20.12.2026', customerName: 'Walk-in Customer', playerId: '', uc: '3850', cashIn: 7600, euroRate: 158.13, euro: 42.10, status: 'Completed', paymentMethod: 'Bank Transfer', note: '' },
];

const getNextOrderId = (currentLedger) => {
  const maxNum = currentLedger.reduce((max, row) => {
    const match = String(row.id || '').match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 1000;
    return num > max ? num : max;
  }, 1019);
  return `SR-${maxNum + 1}`;
};

const getTodayFormatted = () => {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
};

// Helper: Upload image from PC to VPS /api/upload endpoint
// Returns the real public URL (e.g. /uploads/12345-item.jpg) so ALL customers can see it
const uploadImageToServer = async (file, adminToken = '') => {
  const formData = new FormData();
  formData.append('image', file);
  const headers = {};
  if (adminToken) {
    headers['x-admin-token'] = adminToken;
  }
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers,
    body: formData,
  });
  if (!res.ok) {
    throw new Error(`Upload failed (HTTP ${res.status})`);
  }
  const data = await res.json();
  if (!data || !data.url) {
    throw new Error('Server did not return an image URL');
  }
  return data.url;
};

export default function App() {
  // Active Top View: 'store' | 'admin'
  const [activeView, setActiveView] = useState('store');
  // Admin Sub-tab: 'ledger' | 'menu' | 'packages'
  const [adminTab, setAdminTab] = useState('ledger');

  // Admin Authentication State
  const [adminCredentials, setAdminCredentials] = useState(() => {
    try {
      const saved = localStorage.getItem('srs_admin_creds_v1');
      return saved ? JSON.parse(saved) : { id: 'admin', password: 'rudra2026' };
    } catch {
      return { id: 'admin', password: 'rudra2026' };
    }
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => localStorage.getItem('srs_admin_auth_v1') === 'true');
  const [adminToken, setAdminToken] = useState(() => {
    try {
      return sessionStorage.getItem('srs_admin_token_v1') || '';
    } catch {
      return '';
    }
  });
  const [loginForm, setLoginForm] = useState({ id: '', password: '', token: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(null);
  const [showChangePassModal, setShowChangePassModal] = useState(false);
  const [detailOrder, setDetailOrder] = useState<any>(null);
  const [paymentScreenshot, setPaymentScreenshot] = useState<string>('');
  const handleReceiptFileChange = (e: any) => {
    const file = e?.target?.files?.[0];
    if (!file) { setPaymentScreenshot(''); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1000;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPaymentScreenshot(canvas.toDataURL('image/jpeg', 0.75));
        } else {
          setPaymentScreenshot(String(reader.result || ''));
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const [changePassForm, setChangePassForm] = useState({ current: '', newId: '', newPass: '', confirmPass: '' });
  const [changePassMsg, setChangePassMsg] = useState({ type: '', text: '' });

  // Persisted State
  const [ledger, setLedger] = useState(() => {
    try {
      const saved = localStorage.getItem('srs_ledger_v1');
      return saved ? JSON.parse(saved) : INITIAL_LEDGER;
    } catch {
      return INITIAL_LEDGER;
    }
  });

  const [packages, setPackages] = useState(() => {
    try {
      const saved = localStorage.getItem('srs_packages_v1');
      return saved ? JSON.parse(saved) : DEFAULT_PACKAGES;
    } catch {
      return DEFAULT_PACKAGES;
    }
  });

  // Games State (expandable in Admin -> Menu Items)
  const [games, setGames] = useState(() => {
    try {
      const saved = localStorage.getItem('srs_games_v1');
      return saved ? JSON.parse(saved) : DEFAULT_GAMES;
    } catch {
      return DEFAULT_GAMES;
    }
  });

  // Forms & Upload Status for Menu Items Tab
  const [newGameName, setNewGameName] = useState('');
  const [newGameImage, setNewGameImage] = useState('');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string>('');
  const [menuItemForm, setMenuItemForm] = useState({
    category: 'PUBG Mobile UC',
    label: '',
    ucValue: '',
    cashIn: '',
    euroCost: '',
    badge: '',
    image: '',
  });
  const [menuFilterGame, setMenuFilterGame] = useState('All');
  const [editingMenuItemId, setEditingMenuItemId] = useState<string | null>(null);
  const [catalogLoaded, setCatalogLoaded] = useState(false);

  const [globalEuroRate, setGlobalEuroRate] = useState(() => {
    try {
      const saved = localStorage.getItem('srs_euro_rate_v1');
      return saved ? parseFloat(saved) : 158.13;
    } catch {
      return 158.13;
    }
  });

  useEffect(() => {
    fetch('/api/catalog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          if (Array.isArray(data.games) && data.games.length > 0) setGames(data.games);
          if (Array.isArray(data.packages) && data.packages.length > 0) setPackages(data.packages);
          if (typeof data.euroRate === 'number' && data.euroRate > 0) setGlobalEuroRate(data.euroRate);
        }
      })
      .catch(() => {})
      .finally(() => setCatalogLoaded(true));
  }, []);

  useEffect(() => {
    if (!catalogLoaded || !isAdminAuthenticated || !adminToken) return;
    fetch('/api/catalog', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken,
      },
      body: JSON.stringify({ games, packages, euroRate: globalEuroRate }),
    }).catch(() => {});
  }, [games, packages, globalEuroRate, catalogLoaded, isAdminAuthenticated, adminToken]);

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        if (Array.isArray(rows) && rows.length > 0) {
          setLedger(rows);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.adminId) {
          setAdminCredentials((prev) => ({
            ...prev,
            id: data.adminId,
            name: data.adminName || prev.name,
            whatsappNumber: data.whatsappNumber || prev.whatsappNumber,
          }));
        }
      })
      .catch(() => {});
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('srs_ledger_v1', JSON.stringify(ledger));
    } catch (e) {
      console.error('Failed to save ledger', e);
    }
  }, [ledger]);

  useEffect(() => {
    try {
      localStorage.setItem('srs_packages_v1', JSON.stringify(packages));
    } catch (e) {
      console.error('Failed to save packages', e);
    }
  }, [packages]);

  useEffect(() => {
    try {
      localStorage.setItem('srs_games_v1', JSON.stringify(games));
    } catch (e) {
      console.error('Failed to save games', e);
    }
  }, [games]);

  useEffect(() => {
    try {
      localStorage.setItem('srs_euro_rate_v1', String(globalEuroRate));
    } catch (e) {
      console.error('Failed to save euro rate', e);
    }
  }, [globalEuroRate]);

  useEffect(() => {
    try {
      localStorage.setItem('srs_admin_creds_v1', JSON.stringify(adminCredentials));
    } catch (e) {
      console.error('Failed to save admin credentials', e);
    }
  }, [adminCredentials]);

  // Unified PC File Upload Handler (calls VPS /api/upload)
  const handleServerFileUpload = async (file, key, onUrlReady) => {
    if (!file) return;
    setUploadError('');
    setUploadingKey(key);
    try {
      const url = await uploadImageToServer(file, adminToken);
      onUrlReady(url);
    } catch (err) {
      console.error(err);
      setUploadError(
        `Upload fehlgeschlagen: ${err.message || 'Server /api/upload nicht erreichbar'}.`
      );
    } finally {
      setUploadingKey(null);
    }
  };

  // Menu Items & Games Handlers
  const handleAddGame = (e) => {
    e.preventDefault();
    const name = newGameName.trim();
    if (!name) return;
    if (games.some((g) => g.name.toLowerCase() === name.toLowerCase())) return;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setGames((prev) => [...prev, { id, name, image: newGameImage.trim() }]);
    setMenuItemForm((prev) => ({ ...prev, category: name }));
    setNewGameName('');
    setNewGameImage('');
  };

  const handleStartEditMenuItem = (pkg) => {
    setEditingMenuItemId(pkg.id);
    setMenuItemForm({
      category: pkg.category || (games[0]?.name ?? 'PUBG Mobile UC'),
      label: pkg.label || '',
      ucValue: pkg.ucValue || '',
      cashIn: String(pkg.cashIn ?? ''),
      euroCost: String(pkg.euroCost ?? ''),
      badge: pkg.badge || '',
      image: pkg.image || '',
    });
    const el = document.getElementById('menu-item-form-card');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleCancelEditMenuItem = () => {
    setEditingMenuItemId(null);
    setMenuItemForm((prev) => ({
      ...prev,
      label: '',
      ucValue: '',
      cashIn: '',
      euroCost: '',
      badge: '',
      image: '',
    }));
  };

  const handleAddMenuItem = (e) => {
    e.preventDefault();
    if (!menuItemForm.label.trim() || !menuItemForm.cashIn) return;
    if (editingMenuItemId) {
      setPackages((prev) =>
        prev.map((pkg) =>
          pkg.id === editingMenuItemId
            ? {
                ...pkg,
                category: menuItemForm.category || (games[0]?.name ?? 'PUBG Mobile UC'),
                label: menuItemForm.label.trim(),
                ucValue: menuItemForm.ucValue.trim() || menuItemForm.label.trim(),
                cashIn: parseFloat(menuItemForm.cashIn) || 0,
                euroCost: parseFloat(menuItemForm.euroCost) || 0,
                badge: menuItemForm.badge.trim(),
                image: menuItemForm.image.trim() || pkg.image || '',
              }
            : pkg
        )
      );
      setEditingMenuItemId(null);
    } else {
      const newItem = {
        id: `item-${Date.now()}`,
        category: menuItemForm.category || (games[0]?.name ?? 'PUBG Mobile UC'),
        label: menuItemForm.label.trim(),
        ucValue: menuItemForm.ucValue.trim() || menuItemForm.label.trim(),
        cashIn: parseFloat(menuItemForm.cashIn) || 0,
        euroCost: parseFloat(menuItemForm.euroCost) || 0,
        badge: menuItemForm.badge.trim(),
        image: menuItemForm.image.trim(),
      };
      setPackages((prev) => [newItem, ...prev]);
    }
    setMenuItemForm((prev) => ({
      ...prev,
      label: '',
      ucValue: '',
      cashIn: '',
      euroCost: '',
      badge: '',
      image: '',
    }));
  };

  const handleDeleteMenuItem = (id) => {
    if (!window.confirm('Diesen Artikel wirklich löschen?')) return;
    setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const updatePackageText = (id, field, value) => {
    setPackages((prev) =>
      prev.map((pkg) => (pkg.id === id ? { ...pkg, [field]: value } : pkg))
    );
  };

  // Handle Admin Login with Lockout Protection
  const handleAdminLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    if (lockoutUntil && Date.now() < lockoutUntil) {
      const secsLeft = Math.ceil((lockoutUntil - Date.now()) / 1000);
      setLoginError(`Too many failed attempts. Please wait ${secsLeft}s before trying again.`);
      return;
    }

    if (
      loginForm.id.trim() === adminCredentials.id &&
      loginForm.password === adminCredentials.password
    ) {
      const nextToken = (loginForm.token || '').trim();
      setIsAdminAuthenticated(true);
      localStorage.setItem('srs_admin_auth_v1', 'true');
      if (nextToken) {
        setAdminToken(nextToken);
        try {
          sessionStorage.setItem('srs_admin_token_v1', nextToken);
        } catch {}
      }
      setFailedAttempts(0);
      setLockoutUntil(null);
      setLoginForm({ id: '', password: '', token: '' });
      setLoginError('');
    } else {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockoutUntil(Date.now() + 30000);
        setLoginError('5 failed attempts. Admin login locked for 30 seconds.');
      } else {
        setLoginError(`Invalid Login ID or Password. (${5 - nextAttempts} attempts left)`);
      }
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminToken('');
    localStorage.removeItem('srs_admin_auth_v1');
    try {
      sessionStorage.removeItem('srs_admin_token_v1');
    } catch {}
    setAdminTab('ledger');
    setShowChangePassModal(false);
    setActiveView('store');
  };

  const toggleOrderDone = async (row: any) => {
    if (row.status === 'Cancelled') return;
    const isDone = row.status === 'Completed' || Boolean(row.completed);
    const nextDone = !isDone;
    const nextStatus = nextDone ? 'Completed' : 'Pending';
    setLedger((prev: any[]) =>
      prev.map((item: any) =>
        item.id === row.id ? { ...item, completed: nextDone, status: nextStatus } : item
      )
    );
    await fetch(`/api/orders/${encodeURIComponent(row.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: nextDone, status: nextStatus }),
    }).catch(() => {});
  };

  /* AUTO_ORDER_NOTIFY_EFFECT */
  useEffect(() => {
    if (typeof window === 'undefined' || !isAdminAuthenticated) return;
    let cancelled = false;
    let knownIds = new Set<string>(ledger.map((r: any) => String(r.id)));

    const poll = async () => {
      try {
        const res = await fetch('/api/orders', { cache: 'no-store' });
        if (!res.ok) return;
        const orders = await res.json();
        if (!Array.isArray(orders) || cancelled) return;
        const fresh = orders.filter((o: any) => o && o.id && !knownIds.has(String(o.id)));
        if (fresh.length > 0) {
          fresh.forEach((o: any) => knownIds.add(String(o.id)));
          setLedger(orders);
          if ('Notification' in window && Notification.permission === 'granted') {
            try {
              const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext;
              if (Ctx) {
                const ctx = new Ctx();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(880, ctx.currentTime);
                gain.gain.setValueAtTime(0.3, ctx.currentTime);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.35);
              }
            } catch {}
            new Notification('New Order: ' + fresh[0].id, {
              body: `${fresh[0].customerName || 'Customer'} — ${fresh[0].euro || 0} EUR`,
            });
          }
        }
      } catch {}
    };

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }

    const timer = window.setInterval(poll, 15000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [isAdminAuthenticated]);

  const handleChangeCredentials = (e) => {
    e.preventDefault();
    setChangePassMsg({ type: '', text: '' });

    if (changePassForm.current !== adminCredentials.password) {
      setChangePassMsg({ type: 'error', text: 'Current password is incorrect.' });
      return;
    }
    if (changePassForm.newPass.length < 6) {
      setChangePassMsg({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }
    if (changePassForm.newPass !== changePassForm.confirmPass) {
      setChangePassMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setAdminCredentials({
      id: changePassForm.newId.trim() || adminCredentials.id,
      password: changePassForm.newPass,
    });
    setChangePassMsg({ type: 'success', text: 'Admin credentials updated successfully!' });
    setChangePassForm({ current: '', newId: '', newPass: '', confirmPass: '' });
  };

  // Customer Store State
  const [storeCategory, setStoreCategory] = useState('PUBG Mobile UC');
  const [storeSearch, setStoreSearch] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    playerId: '',
    ign: '',
    contact: '',
    quantity: 1,
    paymentMethod: 'eSewa',
    txnNote: '',
  });
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  // Order Status Lookup State (Customer Storefront)
  const [trackQuery, setTrackQuery] = useState('');
  const [trackedResults, setTrackedResults] = useState(null);
  const [hasSearchedTrack, setHasSearchedTrack] = useState(false);

  // Admin Ledger Filter & Modal State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [entryForm, setEntryForm] = useState({
    date: getTodayFormatted(),
    customerName: '',
    playerId: '',
    uc: '',
    cashIn: '',
    euroRate: globalEuroRate,
    euro: '',
    status: 'Completed',
    paymentMethod: 'eSewa',
    note: '',
  });

  // Pending count badge for Admin nav
  const pendingCount = useMemo(
    () => ledger.filter((row) => row.status === 'Pending').length,
    [ledger]
  );

  // Filtered Ledger Rows
  const filteredLedger = useMemo(() => {
    return ledger.filter((row) => {
      const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (row.customerName || '').toLowerCase().includes(q) ||
        (row.playerId || '').toLowerCase().includes(q) ||
        (row.uc || '').toLowerCase().includes(q) ||
        (row.id || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [ledger, statusFilter, searchQuery]);

  // Live KPI Totals
  const totals = useMemo(() => {
    return filteredLedger.reduce(
      (acc, row) => {
        const cashIn = Number(row.cashIn) || 0;
        const euro = Number(row.euro) || 0;
        const euroRate = Number(row.euroRate) || 0;
        const investment = euro * euroRate;
        const profit = cashIn - investment;
        return {
          cashIn: acc.cashIn + cashIn,
          euro: acc.euro + euro,
          investment: acc.investment + investment,
          profit: acc.profit + profit,
        };
      },
      { cashIn: 0, euro: 0, investment: 0, profit: 0 }
    );
  }, [filteredLedger]);

  // Handle Customer Order Submission
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!selectedPackage || !orderForm.customerName.trim() || !orderForm.playerId.trim() || !orderForm.contact.trim()) {
      return;
    }

    const qty = Math.max(1, parseInt(orderForm.quantity, 10) || 1);
    const orderId = getNextOrderId(ledger);
    const isNumericUc = /^\d+$/.test(String(selectedPackage.ucValue).trim());
    const ucDisplay =
      qty > 1
        ? isNumericUc
          ? `${selectedPackage.ucValue} × ${qty} (${Number(selectedPackage.ucValue) * qty})`
          : `${selectedPackage.ucValue} × ${qty}`
        : selectedPackage.ucValue;

    const newEntry = {
      id: orderId,
      date: getTodayFormatted(),
      customerName: orderForm.customerName.trim(),
      playerId: orderForm.playerId.trim(),
      ign: orderForm.ign.trim(),
      contact: orderForm.contact.trim(),
      uc: ucDisplay,
      quantity: qty,
      cashIn: Number(selectedPackage.cashIn) * qty,
      euroRate: Number(globalEuroRate),
      euro: Number(selectedPackage.euroCost) * qty,
      status: 'Pending',
      paymentMethod: orderForm.paymentMethod,
      note: orderForm.txnNote.trim(),
      paymentScreenshot: paymentScreenshot || null,
      itemImage: selectedPackage.image || '',
      category: selectedPackage.category || storeCategory,
    };

    setLedger((prev) => [newEntry, ...prev]);
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEntry),
    }).catch(() => {});

    fetch('https://ntfy.sh/shree-rudra-orders-77', {
      method: 'POST',
      headers: {
        Title: `New Order ${orderId}`,
        Priority: 'high',
        Tags: 'shopping_cart,zap',
      },
      body: `${orderForm.customerName.trim()} • ${selectedPackage.label} x ${qty} • ${formatNPR(newEntry.cashIn, 0)} • UID ${orderForm.playerId.trim()}`,
      keepalive: true,
    }).catch(() => {});


    setOrderReceipt({
      ...newEntry,
      packageLabel: qty > 1 ? `${selectedPackage.label} × ${qty}` : selectedPackage.label,
    });
    setSelectedPackage(null);
    setPaymentScreenshot('');
    setOrderForm({
      customerName: '',
      playerId: '',
      ign: '',
      contact: '',
      quantity: 1,
      paymentMethod: 'eSewa',
      txnNote: '',
    });
  };

  const updateOrderStatus = (id, newStatus) => {
    setLedger((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row))
    );
  };

  const runTrackOrder = (rawQuery) => {
    const q = (rawQuery ?? trackQuery).toLowerCase().trim();
    if (!q) {
      setTrackedResults(null);
      setHasSearchedTrack(false);
      return;
    }
    const matches = ledger.filter((row) => {
      const idMatch = (row.id || '').toLowerCase() === q || (row.id || '').toLowerCase().includes(q);
      const pidMatch = (row.playerId || '').toLowerCase().trim() !== '' && (row.playerId || '').toLowerCase().includes(q);
      const contactMatch = (row.contact || '').toLowerCase().trim() !== '' && (row.contact || '').toLowerCase().includes(q);
      return idMatch || pidMatch || contactMatch;
    });
    setTrackedResults(matches);
    setHasSearchedTrack(true);
  };

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    runTrackOrder(trackQuery);
  };

  useEffect(() => {
    if (hasSearchedTrack && trackQuery.trim()) {
      runTrackOrder(trackQuery);
    }
  }, [ledger]);

  const openAddModal = () => {
    setEditingEntry(null);
    setEntryForm({
      date: getTodayFormatted(),
      customerName: '',
      playerId: '',
      uc: '',
      cashIn: '',
      euroRate: globalEuroRate,
      euro: '',
      status: 'Completed',
      paymentMethod: 'eSewa',
      note: '',
    });
    setShowEntryModal(true);
  };

  const openEditModal = (row) => {
    setEditingEntry(row);
    setEntryForm({
      date: row.date || getTodayFormatted(),
      customerName: row.customerName || '',
      playerId: row.playerId || '',
      uc: row.uc || '',
      cashIn: row.cashIn,
      euroRate: row.euroRate,
      euro: row.euro,
      status: row.status,
      paymentMethod: row.paymentMethod || 'eSewa',
      note: row.note || '',
    });
    setShowEntryModal(true);
  };

  const handleSaveEntry = (e) => {
    e.preventDefault();
    const payload = {
      date: entryForm.date || getTodayFormatted(),
      customerName: entryForm.customerName.trim() || 'Walk-in Customer',
      playerId: entryForm.playerId.trim(),
      uc: entryForm.uc.trim(),
      cashIn: parseFloat(entryForm.cashIn) || 0,
      euroRate: parseFloat(entryForm.euroRate) || 0,
      euro: parseFloat(entryForm.euro) || 0,
      status: entryForm.status,
      paymentMethod: entryForm.paymentMethod,
      note: entryForm.note.trim(),
    };

    if (editingEntry) {
      setLedger((prev) =>
        prev.map((row) => (row.id === editingEntry.id ? { ...row, ...payload } : row))
      );
    } else {
      const newId = getNextOrderId(ledger);
      setLedger((prev) => [{ id: newId, ...payload }, ...prev]);
    }
    setShowEntryModal(false);
    setEditingEntry(null);
  };

  const handleDeleteEntry = async (id: string | number) => {
    const targetId = String(id);
    const ok = window.confirm(`Order #${targetId} permanently delete?`);
    if (!ok) return;
    setLedger((prev: any[]) => prev.filter((row: any) => String(row.id) !== targetId));
    setDetailOrder((cur: any) => (cur && String(cur.id) === targetId ? null : cur));
    fetch(`/api/orders/${encodeURIComponent(targetId)}`, {
      method: 'DELETE',
      credentials: 'include',
    }).catch(() => {});
  };

  const normalizeWhatsAppPhone = (raw: unknown, defaultCountryCode = '977'): string => {
    const str = String(raw || '').trim();
    const hasExplicitCountry = str.startsWith('+') || str.startsWith('00');
    let digits = str.replace(/[^\d]/g, '');
    if (digits.startsWith('00')) digits = digits.slice(2);
    if (!hasExplicitCountry && digits.length === 10 && (digits.startsWith('98') || digits.startsWith('97'))) {
      digits = defaultCountryCode + digits;
    }
    return digits;
  };

  const openBuyerCompletedWhatsApp = (row: any) => {
    const phone = normalizeWhatsAppPhone(row?.phone || row?.whatsapp || row?.customerPhone || row?.contact);
    const lines = [
      `Namaste ${row?.customerName || 'Customer'},`,
      `We have completed your order (${row?.ucDisplay || row?.uc || row?.packageName || 'your item'}) — Order #${row?.id || '-'}.`,
      row?.playerId ? `Player ID: ${row.playerId}` : '',
      `Amount: ${row?.cashIn ?? 0} NPR (${row?.paymentMethod || 'N/A'})`,
      ``,
      `Please check your account and enjoy! Thank you for shopping with *SHREE RUDRA STORE*.`,
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join('\n'));
    const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleExportCSV = () => {
    const headers = [
      'Order ID',
      'Date',
      'Customer Name',
      'Player ID',
      'UC',
      'Cash in (NPR)',
      'Euro rate (NPR)',
      'Euro (€)',
      'Investment (NPR)',
      'Profit in NPR',
      'Status',
      'Payment Method',
      'Note',
    ];
    const rows = filteredLedger.map((r) => {
      const inv = (Number(r.euro) || 0) * (Number(r.euroRate) || 0);
      const prof = (Number(r.cashIn) || 0) - inv;
      return [
        r.id,
        r.date,
        `"${(r.customerName || '').replace(/"/g, '""')}"`,
        `"${(r.playerId || '').replace(/"/g, '""')}"`,
        r.uc,
        (Number(r.cashIn) || 0).toFixed(2),
        (Number(r.euroRate) || 0).toFixed(2),
        (Number(r.euro) || 0).toFixed(2),
        inv.toFixed(2),
        prof.toFixed(2),
        r.status,
        r.paymentMethod || '',
        `"${(r.note || '').replace(/"/g, '""')}"`,
      ].join(',');
    });
    const footer = [
      'TOTAL',
      '',
      '',
      '',
      '',
      totals.cashIn.toFixed(2),
      '',
      totals.euro.toFixed(2),
      totals.investment.toFixed(2),
      totals.profit.toFixed(2),
      '',
      '',
      '',
    ].join(',');
    const csvContent = [headers.join(','), ...rows, footer].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SHREE_RUDRA_STORE_Ledger_${getTodayFormatted()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const updatePackageField = (id, field, value) => {
    setPackages((prev) =>
      prev.map((pkg) => (pkg.id === id ? { ...pkg, [field]: parseFloat(value) || 0 } : pkg))
    );
  };

  const resetLedgerToDefault = () => {
    setLedger(INITIAL_LEDGER);
    setGlobalEuroRate(158.13);
  };

  const copyOrderId = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const categories = useMemo(
    () =>
      games.map((g, idx) => ({
        name: g.name,
        image: g.image,
        icon: idx === 0 ? Gamepad2 : idx === 1 ? Crown : Flame,
      })),
    [games]
  );

  const statusBadgeClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Processing':
        return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
      case 'Pending':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Cancelled':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070a12]/80 backdrop-blur-xl shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Zap className="w-5 h-5 text-slate-950 fill-slate-950" />
            </div>
            <div className="truncate">
              <h1 className="text-sm sm:text-base font-black tracking-wide text-white leading-tight truncate">
                SHREE RUDRA STORE
              </h1>
              <p className="text-[11px] font-medium text-amber-400 tracking-wider uppercase truncate">
                Digital Service Business
              </p>
            </div>
          </div>

          <nav className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0">
            <button
              onClick={() => setActiveView('store')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeView === 'store'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden xs:inline">Customer Store</span>
              <span className="xs:hidden">Store</span>
            </button>
            <button
              onClick={() => setActiveView('admin')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer relative ${
                activeView === 'admin'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden xs:inline">Admin Panel</span>
              <span className="xs:hidden">Admin</span>
              {isAdminAuthenticated && pendingCount > 0 && (
                <span className="ml-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none rounded-full bg-rose-500 text-white">
                  {pendingCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* ==================== CUSTOMER STOREFRONT VIEW (SEAGM-STYLE) ==================== */}
      {activeView === 'store' && (() => {
        const q = storeSearch.trim().toLowerCase();
        const activeCategoryObj = categories.find((c) => c.name === storeCategory) || categories[0];
        const categoryPackages = packages.filter((p) => {
          const matchesCat = p.category === storeCategory;
          const matchesQ =
            !q ||
            (p.label || '').toLowerCase().includes(q) ||
            (p.category || '').toLowerCase().includes(q) ||
            (p.badge || '').toLowerCase().includes(q);
          return matchesCat && matchesQ;
        });
        const activePack =
          (selectedPackage && selectedPackage.category === storeCategory ? selectedPackage : null) ||
          categoryPackages[0] ||
          null;
        const activeQty = Math.max(1, parseInt(orderForm.quantity, 10) || 1);
        const totalNPR = activePack ? Number(activePack.cashIn) * activeQty : 0;

        return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Compact Store Header + Search + Quick Badges */}
          <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/95 via-[#0f1628] to-[#070a12] p-5 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Direct Top-Up • Instant Queue
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  SHREE RUDRA <span className="text-amber-400">STORE</span>
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                  Select a game, tap your pack, enter your Player ID (UID), and check out on one screen. No password ever required.
                </p>
              </div>

              <div className="w-full lg:w-[380px] space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={storeSearch}
                    onChange={(e) => setStoreSearch(e.target.value)}
                    placeholder="Search UC pack, Royale Pass, Diamonds..."
                    className="w-full pl-10 pr-9 py-2.5 bg-slate-950/90 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  {storeSearch && (
                    <button
                      type="button"
                      onClick={() => setStoreSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60">
                    <Zap className="w-3.5 h-3.5 text-amber-400" /> Fast UID Delivery
                  </span>
                  <span className="inline-flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60">
                    <Wallet className="w-3.5 h-3.5 text-emerald-400" /> eSewa / Khalti / Bank
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SEAGM-style Game Selector Strip */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Choose Game / Service
              </h3>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('track-order-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                Track Existing Order
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = storeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => {
                      setStoreCategory(cat.name);
                      const first = packages.find((p) => p.category === cat.name) || null;
                      setSelectedPackage(first);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-amber-500/20 to-slate-900 border-amber-400 shadow-lg shadow-amber-500/15'
                        : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-950 border border-white/10 shrink-0 flex items-center justify-center">
                      {cat.image ? (
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                      ) : (
                        <Icon className={`w-5 h-5 ${active ? 'text-amber-400' : 'text-slate-400'}`} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs sm:text-sm font-bold truncate ${active ? 'text-white' : 'text-slate-200'}`}>
                        {cat.name}
                      </p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400/90 mt-0.5">
                        Direct Top-Up
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2-Column SEAGM-Style Product & Checkout Flow */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Game Banner + Step 1 Denomination Tile Grid */}
            <div className="lg:col-span-7 space-y-5">
              {/* Game Info Card */}
              <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shrink-0 flex items-center justify-center">
                  {activeCategoryObj?.image ? (
                    <img src={activeCategoryObj.image} alt={storeCategory} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  ) : (
                    <Gamepad2 className="w-8 h-8 text-amber-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Global UID
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      Instant Queue
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white truncate">{storeCategory}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Double-check your Player ID before paying — top-ups are processed directly to the UID provided.
                  </p>
                </div>
              </div>

              {/* Step 1: Select Denomination / Pack */}
              <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center">1</span>
                    Select Recharge Pack
                  </h4>
                  <span className="text-xs text-slate-400">{categoryPackages.length} options</span>
                </div>

                {categoryPackages.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    No packs match your search. Clear the search box to see all options.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {categoryPackages.map((pkg) => {
                      const isSelected = activePack?.id === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPackage(pkg)}
                          className={`relative flex flex-col justify-between text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 border-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,0.6),0_10px_25px_-8px_rgba(245,158,11,0.35)]'
                              : 'bg-slate-950/80 border-slate-800 hover:border-amber-500/40'
                          }`}
                        >
                          {pkg.badge && (
                            <span className="absolute -top-2 right-2.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow">
                              {pkg.badge}
                            </span>
                          )}
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <span className={`text-sm sm:text-base font-extrabold leading-tight ${isSelected ? 'text-white' : 'text-slate-100'}`}>
                              {pkg.label}
                            </span>
                            {isSelected && (
                              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            )}
                          </div>
                          <div className="pt-2 border-t border-white/10">
                            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Price</p>
                            <p className="text-sm sm:text-base font-black text-emerald-400 tabular-nums">
                              {formatNPR(pkg.cashIn, 0)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">100% Safe UID</p>
                    <p className="text-slate-400 mt-0.5">No login or password needed.</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Fast Verification</p>
                    <p className="text-slate-400 mt-0.5">Sent straight to admin queue.</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 flex items-start gap-2.5">
                  <Receipt className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Digital Receipt</p>
                    <p className="text-slate-400 mt-0.5">Unique SR-xxxx tracking ID.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Checkout Panel (Steps 2, 3, 4) */}
            <div className="lg:col-span-5 lg:sticky lg:top-20">
              <form
                onSubmit={(e) => {
                  if (!selectedPackage && activePack) setSelectedPackage(activePack);
                  handlePlaceOrder(e);
                }}
                className="bg-gradient-to-b from-slate-900 to-[#0d1220] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 sm:p-5 border-b border-white/10 bg-amber-500/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Checkout Summary</p>
                  <h4 className="text-lg font-black text-white flex items-center justify-between gap-2 mt-0.5">
                    <span className="truncate">{activePack ? activePack.label : 'Select a pack'}</span>
                    <span className="text-emerald-400 tabular-nums shrink-0">{formatNPR(totalNPR, 0)}</span>
                  </h4>
                </div>

                <div className="p-4 sm:p-5 space-y-5">
                  {/* Step 2: Account Info */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center">2</span>
                      Account Information
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300 mb-1">Customer Name *</label>
                        <input
                          required
                          type="text"
                          value={orderForm.customerName}
                          onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                          placeholder="Full Name"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300 mb-1">Player ID (UID) *</label>
                        <input
                          required
                          type="text"
                          value={orderForm.playerId}
                          onChange={(e) => setOrderForm({ ...orderForm, playerId: e.target.value })}
                          placeholder="e.g. 5123456789"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300 mb-1">In-Game Name</label>
                        <input
                          type="text"
                          value={orderForm.ign}
                          onChange={(e) => setOrderForm({ ...orderForm, ign: e.target.value })}
                          placeholder="Optional"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300 mb-1">WhatsApp / Phone *</label>
                        <input
                          required
                          type="text"
                          value={orderForm.contact}
                          onChange={(e) => setOrderForm({ ...orderForm, contact: e.target.value })}
                          placeholder="98XXXXXXXX"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Quantity, Payment & Receipt */}
                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <h5 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center">3</span>
                      Payment &amp; Receipt
                    </h5>

                    <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5">
                      <div>
                        <p className="text-xs font-semibold text-slate-300">Quantity</p>
                        <p className="text-[11px] text-slate-500">{activePack ? formatNPR(activePack.cashIn, 0) : '—'} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOrderForm((prev) => ({ ...prev, quantity: Math.max(1, (prev.quantity || 1) - 1) }))}
                          className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-black text-white tabular-nums">{activeQty}</span>
                        <button
                          type="button"
                          onClick={() => setOrderForm((prev) => ({ ...prev, quantity: Math.min(99, (prev.quantity || 1) + 1) }))}
                          className="w-7 h-7 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['eSewa', 'Khalti', 'Bank Transfer', 'Cash'].map((method) => (
                        <button
                          type="button"
                          key={method}
                          onClick={() => setOrderForm({ ...orderForm, paymentMethod: method })}
                          className={`py-2 px-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                            orderForm.paymentMethod === method
                              ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                              : 'bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-500'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      value={orderForm.txnNote}
                      onChange={(e) => setOrderForm({ ...orderForm, txnNote: e.target.value })}
                      placeholder="Transaction ID / Note (Optional)"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    />

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">Payment Screenshot / Receipt</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleReceiptFileChange}
                        className="block w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-800 file:text-sky-300 hover:file:bg-slate-700 cursor-pointer"
                      />
                      {paymentScreenshot && (
                        <img src={paymentScreenshot} alt="Receipt preview" className="mt-2 max-h-24 w-auto rounded-lg border border-slate-700 object-contain" />
                      )}
                    </div>
                  </div>

                  {/* Step 4: Warning & Submit */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-[11px] text-amber-200/90">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>Please verify your Player ID (UID). Orders sent to a wrong UID cannot be refunded.</span>
                    </div>

                    <button
                      type="submit"
                      disabled={!activePack}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-50 text-slate-950 text-sm font-black shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
                    >
                      Place Order — {formatNPR(totalNPR, 0)}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </section>

          {/* Order Status Lookup ("Track Order") */}
          <section
            id="track-order-section"
            className="bg-gradient-to-b from-slate-900/90 to-[#0d1220]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 sm:p-6 shadow-2xl shadow-black/40"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Search className="w-5 h-5 text-amber-400" />
                  Track Your Order
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Enter your Order ID (e.g., <span className="font-mono text-amber-400">SR-1001</span>), Player ID, or WhatsApp contact — no login required.
                </p>
              </div>

              <form onSubmit={handleTrackSubmit} className="flex items-center gap-2 w-full md:w-auto md:min-w-[380px]">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    placeholder="Order ID (SR-1001), Player ID, or Phone..."
                    className="w-full pl-9 pr-8 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  {trackQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setTrackQuery('');
                        setTrackedResults(null);
                        setHasSearchedTrack(false);
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Check Status
                </button>
              </form>
            </div>

            {hasSearchedTrack && (
              <div className="mt-5 pt-5 border-t border-slate-800 space-y-4">
                {trackedResults && trackedResults.length > 0 ? (
                  trackedResults.map((order) => {
                    const steps = ['Pending', 'Processing', 'Completed'];
                    const isCancelled = order.status === 'Cancelled';
                    const currentStepIdx = steps.indexOf(order.status);

                    return (
                      <div key={order.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-base font-black text-amber-400">{order.id}</span>
                              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeClass(order.status)}`}>
                                {order.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">Date: {order.date}</p>
                          </div>

                          <div className="text-right">
                            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Package &amp; Price</p>
                            <p className="text-sm font-bold text-white">
                              {order.uc} {String(order.uc).match(/^\d+$/) ? 'UC' : ''} •{' '}
                              <span className="text-emerald-400">{order.cashIn > 0 ? formatNPR(order.cashIn, 0) : 'Custom'}</span>
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-900/70 border border-slate-800/80 rounded-xl p-3 mb-4">
                          <div>
                            <span className="text-slate-400 block">Player ID</span>
                            <span className="font-mono font-semibold text-white">{order.playerId || '—'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block">In-Game Name</span>
                            <span className="font-semibold text-white">{order.ign || '—'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Payment Method</span>
                            <span className="font-semibold text-white">{order.paymentMethod || '—'}</span>
                          </div>
                        </div>

                        {isCancelled ? (
                          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2">
                            <XCircle className="w-4 h-4 shrink-0" />
                            This order was cancelled. Please contact SHREE RUDRA STORE support if you need help.
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            {steps.map((step, idx) => {
                              const active = idx <= currentStepIdx;
                              const isCurrent = idx === currentStepIdx;
                              return (
                                <React.Fragment key={step}>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span
                                      className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center border ${
                                        active
                                          ? step === 'Completed'
                                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                                            : step === 'Processing'
                                            ? 'bg-sky-500 text-slate-950 border-sky-400'
                                            : 'bg-amber-500 text-slate-950 border-amber-400'
                                          : 'bg-slate-900 text-slate-500 border-slate-700'
                                      }`}
                                    >
                                      {idx + 1}
                                    </span>
                                    <span className={`text-xs font-semibold ${isCurrent ? 'text-white' : active ? 'text-slate-300' : 'text-slate-500'}`}>
                                      {step}
                                    </span>
                                  </div>
                                  {idx < steps.length - 1 && (
                                    <div className={`flex-1 h-1 rounded-full ${idx < currentStepIdx ? 'bg-amber-500' : 'bg-slate-800'}`} />
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-6 bg-slate-950 border border-slate-800 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-300">No matching order found</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Double-check your Order ID (e.g., SR-1001), Player ID, or WhatsApp number and try again.
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        </main>
        );
      })()}

      {/* ==================== ADMIN LOGIN VIEW ==================== */}
      {activeView === 'admin' && !isAdminAuthenticated && (
        <main className="max-w-md mx-auto px-4 py-16 sm:py-24">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-7 sm:p-8 shadow-2xl">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
              <Lock className="w-7 h-7 text-amber-400" />
            </div>
            <h2 className="text-2xl font-black text-white text-center">Admin Portal Login</h2>
            <p className="text-xs text-slate-400 text-center mt-1 mb-6">
              Enter your authorized Admin ID and Password to access the ledger and pricing controls.
            </p>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {loginError}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Admin Login ID</label>
                <input
                  required
                  type="text"
                  autoComplete="username"
                  value={loginForm.id}
                  onChange={(e) => setLoginForm({ ...loginForm, id: e.target.value })}
                  placeholder="Enter Admin ID"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Enter Password"
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Server API Token (x-admin-token)</label>
                <input
                  type="password"
                  autoComplete="off"
                  value={loginForm.token}
                  onChange={(e) => setLoginForm({ ...loginForm, token: e.target.value })}
                  placeholder="Paste ADMIN_TOKEN for catalog sync & uploads"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-black shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                Unlock Admin Panel
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-800 text-center">
              <button
                type="button"
                onClick={() => setActiveView('store')}
                className="text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
              >
                ← Back to Customer Store
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ==================== ADMIN PANEL VIEW ==================== */}
      {activeView === 'admin' && isAdminAuthenticated && (
        <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-yellow-400 text-slate-950 font-black text-xs tracking-wide uppercase mb-2">
                SHREE RUDRA STORE — Digital Service Business
              </div>
              <h2 className="text-2xl font-bold text-white">Admin Ledger &amp; Management</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start">
              <div className="flex flex-wrap items-center gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl">
                <button
                  onClick={() => setAdminTab('ledger')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    adminTab === 'ledger' ? 'bg-slate-800 text-amber-400 shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Receipt className="w-4 h-4" />
                  Ledger Spreadsheet
                </button>
                <button
                  onClick={() => setAdminTab('menu')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    adminTab === 'menu' ? 'bg-slate-800 text-amber-400 shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  Menu Items
                </button>
                <button
                  onClick={() => setAdminTab('packages')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    adminTab === 'packages' ? 'bg-slate-800 text-amber-400 shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  Packages &amp; Costs
                </button>
              </div>

              <button
                onClick={() => {
                  setChangePassMsg({ type: '', text: '' });
                  setChangePassForm({
                    current: '',
                    newId: adminCredentials.id,
                    newPass: '',
                    confirmPass: '',
                    adminName: adminCredentials.name || 'Shree Rudra Store',
                    whatsappNumber: adminCredentials.whatsappNumber || '4915908184854',
                  });
                  setShowChangePassModal(true);
                }}
                title="Change Admin Login ID & Password"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-amber-400" />
                Password
              </button>

              <button
                onClick={handleAdminLogout}
                title="Lock Admin Panel & Logout"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {adminTab === 'ledger' ? (
            <>
              {/* KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-b from-slate-900 to-[#0d1220] border border-white/10 rounded-2xl p-5 shadow-lg shadow-black/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Cash In (NPR)</span>
                    <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400"><Banknote className="w-4 h-4" /></div>
                  </div>
                  <p className="text-2xl font-black text-sky-400">{formatNPR(totals.cashIn)}</p>
                  <p className="text-xs text-slate-500 mt-1">{filteredLedger.length} ledger rows</p>
                </div>

                <div className="bg-gradient-to-b from-slate-900 to-[#0d1220] border border-white/10 rounded-2xl p-5 shadow-lg shadow-black/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Cost (Euro €)</span>
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400"><Euro className="w-4 h-4" /></div>
                  </div>
                  <p className="text-2xl font-black text-amber-400">{formatEuro(totals.euro)}</p>
                  <p className="text-xs text-slate-500 mt-1">Supplier spend</p>
                </div>

                <div className="bg-gradient-to-b from-slate-900 to-[#0d1220] border border-white/10 rounded-2xl p-5 shadow-lg shadow-black/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Investment (NPR)</span>
                    <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400"><Wallet className="w-4 h-4" /></div>
                  </div>
                  <p className="text-2xl font-black text-yellow-400">{formatNPR(totals.investment)}</p>
                  <p className="text-xs text-slate-500 mt-1">Euro × Euro Rate</p>
                </div>

                <div className="bg-gradient-to-b from-emerald-950/30 to-[#0d1220] border border-emerald-500/30 rounded-2xl p-5 shadow-lg shadow-emerald-500/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Total Profit (NPR)</span>
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><TrendingUp className="w-4 h-4" /></div>
                  </div>
                  <p className="text-2xl font-black text-emerald-400">{formatNPR(totals.profit, 1)}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Margin: {totals.cashIn > 0 ? ((totals.profit / totals.cashIn) * 100).toFixed(1) : '0.0'}%
                  </p>
                </div>
              </div>

              {/* Toolbar */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search customer, Player ID, UC..."
                      className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Completed">Completed</option>
                    <option value="Processing">Processing</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  <div className="flex items-center gap-2 bg-slate-950 border border-amber-500/40 rounded-lg px-3 py-1.5">
                    <span className="text-xs font-semibold text-amber-400 whitespace-nowrap">Global Euro Rate:</span>
                    <input
                      type="number"
                      step="0.01"
                      value={globalEuroRate}
                      onChange={(e) => setGlobalEuroRate(parseFloat(e.target.value) || 0)}
                      className="w-20 bg-transparent text-sm font-bold text-white focus:outline-none text-right"
                    />
                    <span className="text-xs text-slate-400">NPR</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={openAddModal}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Manual Entry
                  </button>
                  <button
                    onClick={handleExportCSV}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Export CSV
                  </button>
                  <button
                    onClick={resetLedgerToDefault}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer border border-slate-700"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Demo Data
                  </button>
                </div>
              </div>

              {/* Ledger Table */}
              <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse min-w-[1050px]">
                    <thead>
                      <tr className="bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wide border-b-2 border-slate-900">
                        <th className="py-3 px-3 text-left border-r border-amber-600/40">Date</th>
                        <th className="py-3 px-3 text-left border-r border-amber-600/40">Customer Name</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40">UC</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40">Cash in</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40">Euro rate</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40">Euro</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40">investment</th>
                        <th className="py-3 px-3 text-right border-r border-amber-600/40 bg-emerald-400 text-slate-950">Profit in NPR</th>
                        <th className="py-3 px-3 text-center border-r border-amber-600/40">Status</th>
                        <th className="py-3 px-3 text-center">Actions</th>
                        <th className="py-3 px-3 text-center">Done</th>
                        <th className="py-3 px-3 text-center">WA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredLedger.map((row) => {
                        const cashIn = Number(row.cashIn) || 0;
                        const euro = Number(row.euro) || 0;
                        const euroRate = Number(row.euroRate) || 0;
                        const investment = euro * euroRate;
                        const profit = cashIn - investment;

                        return (
                          <tr key={row.id} className="hover:bg-slate-800/60 transition-colors">
                            <td className="py-2.5 px-3 font-mono text-xs text-slate-300 border-r border-slate-800 whitespace-nowrap">{row.date}</td>
                            <td className="py-2.5 px-3 border-r border-slate-800">
                              <div className="flex items-center gap-2">
                                {row.itemImage && (
                                  <img
                                    src={row.itemImage}
                                    alt={row.uc}
                                    className="w-7 h-7 rounded object-cover border border-slate-700 shrink-0"
                                  />
                                )}
                                <div>
                                  <div className="font-semibold text-white leading-tight">{row.customerName || 'Walk-in Customer'}</div>
                                  {(row.playerId || row.paymentMethod) && (
                                    <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                                      {row.playerId && <span className="font-mono text-amber-400/90">ID: {row.playerId}</span>}
                                      {row.paymentMethod && <span>• {row.paymentMethod}</span>}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right font-bold text-amber-300 border-r border-slate-800 whitespace-nowrap">{row.uc}</td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-100 border-r border-slate-800 whitespace-nowrap">
                              {cashIn > 0 ? formatNPR(cashIn) : '- NPR'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-300 border-r border-slate-800 whitespace-nowrap">
                              {euroRate > 0 ? formatNPR(euroRate) : '-'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-amber-200 border-r border-slate-800 whitespace-nowrap">
                              {euro > 0 ? formatEuro(euro) : '- €'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-yellow-200 border-r border-slate-800 whitespace-nowrap">
                              {investment > 0 ? formatNPR(investment) : '- NPR'}
                            </td>
                            <td
                              className={`py-2.5 px-3 text-right font-mono font-bold border-r border-slate-800 whitespace-nowrap ${
                                profit > 0 ? 'text-emerald-400 bg-emerald-500/5' : profit < 0 ? 'text-rose-400 bg-rose-500/5' : 'text-slate-400'
                              }`}
                            >
                              {cashIn === 0 && investment === 0 ? '- NPR' : formatNPR(profit, 1)}
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-slate-800 whitespace-nowrap">
                              <select
                                value={row.status}
                                onChange={(e) => updateOrderStatus(row.id, e.target.value)}
                                className={`px-2 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer focus:outline-none bg-slate-950 ${statusBadgeClass(row.status)}`}
                              >
                                <option value="Pending" className="bg-slate-900 text-amber-400">Pending</option>
                                <option value="Processing" className="bg-slate-900 text-sky-400">Processing</option>
                                <option value="Completed" className="bg-slate-900 text-emerald-400">Completed</option>
                                <option value="Cancelled" className="bg-slate-900 text-rose-400">Cancelled</option>
                              </select>
                            </td>
                            <td className="py-2.5 px-3 text-center whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button onClick={() => openEditModal(row)} title="Edit entry" className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors cursor-pointer">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button type="button" onClick={() => setDetailOrder(row)} title="View order details & receipt" className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-medium cursor-pointer whitespace-nowrap">
                                  Details
                                </button>
                                <button type="button" onClick={() => openBuyerCompletedWhatsApp(row)} title="Send Order Completed on WhatsApp" className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium cursor-pointer whitespace-nowrap">
                                  WA Done
                                </button>
                                <button onClick={() => handleDeleteEntry(row.id)} title="Delete entry" className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                            <td className="py-2 px-3 text-center whitespace-nowrap">
                              <label
                                className={`inline-flex items-center gap-1.5 text-xs ${
                                  row.status === 'Cancelled' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  disabled={row.status === 'Cancelled'}
                                  checked={row.status === 'Completed' || Boolean(row.completed)}
                                  onChange={() => toggleOrderDone(row)}
                                  className="h-4 w-4 accent-emerald-500"
                                />
                                <span>{row.status === 'Cancelled' ? 'Cancelled' : 'Done'}</span>
                              </label>
                            </td>
                            <td className="py-2 px-3 text-center whitespace-nowrap">
                              {adminCredentials?.whatsappNumber ? (
                                <a
                                  href={`https://wa.me/${String(adminCredentials.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
                                    [
                                      `Order: ${row.id || '-'}`,
                                      `Date: ${row.date || '-'}`,
                                      `Customer: ${row.customerName || '-'}`,
                                      `Player ID: ${row.playerId || '-'}`,
                                      `Payment: ${row.paymentMethod || '-'}`,
                                      `Amount: ${row.euro || 0} EUR / ${row.cashIn || 0} NPR`,
                                      `Status: ${row.status || (row.completed ? 'Completed' : 'Pending')}`,
                                      row.note ? `Note: ${row.note}` : '',
                                    ].filter(Boolean).join('\n')
                                  )}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-block px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-medium"
                                >
                                  WhatsApp
                                </a>
                              ) : (
                                <span className="text-xs text-slate-500">-</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {filteredLedger.length === 0 && (
                        <tr>
                          <td colSpan={12} className="py-10 text-center text-slate-400">
                            No ledger entries match your search/filter.
                          </td>
                        </tr>
                      )}
                    </tbody>

                    <tfoot className="sticky bottom-0 z-10 border-t-2 border-slate-950 font-black text-xs sm:text-sm">
                      <tr>
                        <td colSpan={3} className="py-3.5 px-3 bg-yellow-400 text-slate-950 uppercase tracking-wider border-r border-slate-900">Total</td>
                        <td className="py-3.5 px-3 text-right font-mono bg-sky-400 text-slate-950 border-r border-slate-900 whitespace-nowrap">{formatNPR(totals.cashIn)}</td>
                        <td className="py-3.5 px-3 text-right bg-yellow-400 text-slate-950 border-r border-slate-900">—</td>
                        <td className="py-3.5 px-3 text-right font-mono bg-sky-400 text-slate-950 border-r border-slate-900 whitespace-nowrap">{formatEuro(totals.euro)}</td>
                        <td className="py-3.5 px-3 text-right font-mono bg-yellow-400 text-slate-950 border-r border-slate-900 whitespace-nowrap">{formatNPR(totals.investment)}</td>
                        <td className="py-3.5 px-3 text-right font-mono bg-sky-400 text-slate-950 border-r border-slate-900 whitespace-nowrap">{formatNPR(totals.profit, 1)}</td>
                        <td colSpan={4} className="py-3.5 px-3 text-center bg-yellow-400 text-slate-950">{filteredLedger.length} Rows</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </>
          ) : adminTab === 'menu' ? (
            /* ==================== MENU ITEMS & GAMES SUB-TAB (WITH PC -> SERVER UPLOAD) ==================== */
            <div className="space-y-6">
              {uploadError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {uploadError}
                  </span>
                  <button type="button" onClick={() => setUploadError('')} className="text-rose-200 hover:text-white cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* 1. Neues Spiel hinzufügen */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-amber-400" />
                  Neues Spiel / Kategorie hinzufügen
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Jedes neue Spiel erscheint automatisch als Tab auf der Customer-Seite und im Dropdown unten.
                </p>
                <form onSubmit={handleAddGame} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <input
                    required
                    type="text"
                    value={newGameName}
                    onChange={(e) => setNewGameName(e.target.value)}
                    placeholder="Spielname (z. B. Valorant VP)"
                    className="md:col-span-4 px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                  <div className="md:col-span-5 flex items-center gap-2">
                    <input
                      type="text"
                      value={newGameImage}
                      onChange={(e) => setNewGameImage(e.target.value)}
                      placeholder="/uploads/... oder Bild vom PC wählen"
                      className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-sky-300 cursor-pointer whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      {uploadingKey === 'new-game' ? 'Lädt...' : 'PC Bild'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingKey === 'new-game'}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          handleServerFileUpload(file, 'new-game', (url) => setNewGameImage(url));
                        }}
                      />
                    </label>
                    {newGameImage && (
                      <img src={newGameImage} alt="Game preview" className="w-9 h-9 rounded-lg object-cover border border-slate-700 shrink-0" />
                    )}
                  </div>
                  <button
                    type="submit"
                    className="md:col-span-3 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold cursor-pointer"
                  >
                    + Spiel hinzufügen
                  </button>
                </form>
              </div>

              {/* 2. Neuen Artikel (Menu Item) mit Server-Bild-Upload hinzufügen / bearbeiten */}
              <div id="menu-item-form-card" className={`bg-slate-900 border rounded-2xl p-5 shadow-xl ${editingMenuItemId ? 'border-amber-500/60' : 'border-slate-800'}`}>
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  {editingMenuItemId ? <Edit3 className="w-5 h-5 text-amber-400" /> : <Plus className="w-5 h-5 text-emerald-400" />}
                  {editingMenuItemId ? 'Artikel bearbeiten (Menu Item Edit Mode)' : 'Neuen Artikel (Menu Item) hinzufügen'}
                </h3>
                <form onSubmit={handleAddMenuItem} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Spiel / Kategorie *</label>
                    <select
                      value={menuItemForm.category}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    >
                      {games.map((g) => (
                        <option key={g.id} value={g.name}>{g.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Artikel-Name *</label>
                    <input
                      required
                      type="text"
                      value={menuItemForm.label}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, label: e.target.value })}
                      placeholder="z. B. 660 UC"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Kurz-Wert (UC/Code)</label>
                    <input
                      type="text"
                      value={menuItemForm.ucValue}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, ucValue: e.target.value })}
                      placeholder="z. B. 660"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Badge (optional)</label>
                    <input
                      type="text"
                      value={menuItemForm.badge}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, badge: e.target.value })}
                      placeholder="z. B. Popular, Hot"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Verkaufspreis (NPR) *</label>
                    <input
                      required
                      type="number"
                      value={menuItemForm.cashIn}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, cashIn: e.target.value })}
                      placeholder="1550"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Einkaufspreis (€)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={menuItemForm.euroCost}
                      onChange={(e) => setMenuItemForm({ ...menuItemForm, euroCost: e.target.value })}
                      placeholder="8.25"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-amber-300 font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Bild vom PC hochladen (VPS /uploads/) oder URL</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={menuItemForm.image}
                        onChange={(e) => setMenuItemForm({ ...menuItemForm, image: e.target.value })}
                        placeholder="/uploads/... oder /images/products/pubg-uc.jpg"
                        className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingKey === 'new-item' ? 'Lädt...' : 'Bild wählen'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingKey === 'new-item'}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            handleServerFileUpload(file, 'new-item', (url) =>
                              setMenuItemForm((prev) => ({ ...prev, image: url }))
                            );
                          }}
                        />
                      </label>
                      {menuItemForm.image && (
                        <img
                          src={menuItemForm.image}
                          alt="Preview"
                          className="w-10 h-10 rounded-lg object-cover border border-slate-700 shrink-0"
                        />
                      )}
                    </div>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-4 flex justify-end gap-2">
                    {editingMenuItemId && (
                      <button
                        type="button"
                        onClick={handleCancelEditMenuItem}
                        className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold cursor-pointer"
                      >
                        Abbrechen
                      </button>
                    )}
                    <button
                      type="submit"
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
                        editingMenuItemId
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      {editingMenuItemId ? 'Änderungen speichern' : '+ Artikel speichern'}
                    </button>
                  </div>
                </form>
              </div>

              {/* 3. Bestehende Artikel mit PC-Upload-Button & Filter */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-white">Alle Menu Items ({packages.length})</h3>
                  <select
                    value={menuFilterGame}
                    onChange={(e) => setMenuFilterGame(e.target.value)}
                    className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="All">Alle Spiele</option>
                    {games.map((g) => (
                      <option key={g.id} value={g.name}>{g.name}</option>
                    ))}
                  </select>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse min-w-[820px]">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                        <th className="py-3 px-4 text-left">Bild</th>
                        <th className="py-3 px-4 text-left">Spiel</th>
                        <th className="py-3 px-4 text-left">Artikel</th>
                        <th className="py-3 px-4 text-left">Bild-Pfad / Upload vom PC</th>
                        <th className="py-3 px-4 text-right">Preis (NPR)</th>
                        <th className="py-3 px-4 text-center">Aktion</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {packages
                        .filter((p) => menuFilterGame === 'All' || p.category === menuFilterGame)
                        .map((pkg) => (
                          <tr key={pkg.id} className="hover:bg-slate-800/40">
                            <td className="py-2.5 px-4">
                              {pkg.image ? (
                                <img
                                  src={pkg.image}
                                  alt={pkg.label}
                                  className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500">
                                  <Gamepad2 className="w-5 h-5" />
                                </div>
                              )}
                            </td>
                            <td className="py-2.5 px-4 text-xs text-slate-300">{pkg.category}</td>
                            <td className="py-2.5 px-4 font-bold text-white">{pkg.label}</td>
                            <td className="py-2.5 px-4">
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={pkg.image || ''}
                                  onChange={(e) => updatePackageText(pkg.id, 'image', e.target.value)}
                                  placeholder="/uploads/..."
                                  className="flex-1 min-w-[160px] bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                                />
                                <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-semibold text-sky-300 cursor-pointer whitespace-nowrap shrink-0">
                                  <Upload className="w-3 h-3" />
                                  {uploadingKey === pkg.id ? 'Lädt...' : 'Upload'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    disabled={uploadingKey === pkg.id}
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      e.target.value = '';
                                      handleServerFileUpload(file, pkg.id, (url) =>
                                        updatePackageText(pkg.id, 'image', url)
                                      );
                                    }}
                                  />
                                </label>
                              </div>
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono text-emerald-400">
                              {formatNPR(pkg.cashIn, 0)}
                            </td>
                            <td className="py-2.5 px-4 text-center whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleStartEditMenuItem(pkg)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 cursor-pointer"
                                  title="Artikel bearbeiten"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteMenuItem(pkg.id)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                                  title="Artikel löschen"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            /* ==================== PACKAGES & COSTS SUB-TAB ==================== */
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="p-5 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white">Manage Package Prices &amp; Supplier Costs</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Updates here immediately reflect on the Customer Storefront and calculate live profit margins at the current Euro rate ({globalEuroRate.toFixed(2)} NPR/€).
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                      <th className="py-3 px-4 text-left">Category</th>
                      <th className="py-3 px-4 text-left">Package</th>
                      <th className="py-3 px-4 text-right">Selling Price (NPR)</th>
                      <th className="py-3 px-4 text-right">Supplier Cost (€)</th>
                      <th className="py-3 px-4 text-right">Est. Investment (NPR)</th>
                      <th className="py-3 px-4 text-right">Est. Profit (NPR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {packages.map((pkg) => {
                      const inv = pkg.euroCost * globalEuroRate;
                      const prof = pkg.cashIn - inv;
                      return (
                        <tr key={pkg.id} className="hover:bg-slate-800/40">
                          <td className="py-3 px-4 text-xs text-slate-400">{pkg.category}</td>
                          <td className="py-3 px-4 font-bold text-white">{pkg.label}</td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              value={pkg.cashIn}
                              onChange={(e) => updatePackageField(pkg.id, 'cashIn', e.target.value)}
                              className="w-28 text-right bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono text-sm focus:outline-none focus:border-amber-500"
                            />
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              step="0.01"
                              value={pkg.euroCost}
                              onChange={(e) => updatePackageField(pkg.id, 'euroCost', e.target.value)}
                              className="w-24 text-right bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-amber-300 font-mono text-sm focus:outline-none focus:border-amber-500"
                            />
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-300">{formatNPR(inv)}</td>
                          <td className={`py-3 px-4 text-right font-mono font-bold ${prof >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {formatNPR(prof, 1)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================== ORDER CONFIRMATION RECEIPT MODAL ==================== */}
      {orderReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 shadow-2xl text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-black text-white mb-1">Order Placed Successfully!</h3>
            <p className="text-xs text-slate-400 mb-5">
              Your order has been logged in the SHREE RUDRA STORE system as <span className="text-amber-400 font-semibold">Pending</span>.
            </p>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-left space-y-2.5 text-sm mb-5">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Order ID</span>
                <button onClick={() => copyOrderId(orderReceipt.id)} className="flex items-center gap-1.5 font-mono font-bold text-amber-400 hover:text-amber-300 cursor-pointer">
                  {orderReceipt.id}
                  {copiedId ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="flex justify-between"><span className="text-slate-400">Package</span><span className="font-bold text-white">{orderReceipt.packageLabel}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Customer</span><span className="text-white">{orderReceipt.customerName}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Player ID</span><span className="font-mono text-white">{orderReceipt.playerId}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Payment</span><span className="text-white">{orderReceipt.paymentMethod}</span></div>
              <div className="flex justify-between pt-2 border-t border-slate-800">
                <span className="text-slate-400 font-semibold">Amount Payable</span>
                <span className="font-black text-emerald-400">{formatNPR(orderReceipt.cashIn, 0)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  const idToTrack = orderReceipt.id;
                  setOrderReceipt(null);
                  setActiveView('store');
                  setTrackQuery(idToTrack);
                  runTrackOrder(idToTrack);
                  setTimeout(() => {
                    const el = document.getElementById('track-order-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }, 100);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold cursor-pointer border border-amber-500/30"
              >
                Track This Order
              </button>
              <button onClick={() => setOrderReceipt(null)} className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black cursor-pointer">
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADMIN ADD / EDIT LEDGER ENTRY MODAL ==================== */}
      {showEntryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{editingEntry ? `Edit Entry (${editingEntry.id})` : 'Add Manual Ledger Entry'}</h3>
              <button onClick={() => setShowEntryModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEntry} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Date</label>
                  <input type="text" value={entryForm.date} onChange={(e) => setEntryForm({ ...entryForm, date: e.target.value })} placeholder="DD.MM.YYYY" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">UC / Package</label>
                  <input type="text" value={entryForm.uc} onChange={(e) => setEntryForm({ ...entryForm, uc: e.target.value })} placeholder="e.g. 600, 1800, 8100" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Customer Name</label>
                  <input type="text" value={entryForm.customerName} onChange={(e) => setEntryForm({ ...entryForm, customerName: e.target.value })} placeholder="Customer Name" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Player ID (Optional)</label>
                  <input type="text" value={entryForm.playerId} onChange={(e) => setEntryForm({ ...entryForm, playerId: e.target.value })} placeholder="Player ID" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Cash in (NPR)</label>
                  <input type="number" step="0.01" value={entryForm.cashIn} onChange={(e) => setEntryForm({ ...entryForm, cashIn: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Euro Rate</label>
                  <input type="number" step="0.01" value={entryForm.euroRate} onChange={(e) => setEntryForm({ ...entryForm, euroRate: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Euro (€)</label>
                  <input type="number" step="0.01" value={entryForm.euro} onChange={(e) => setEntryForm({ ...entryForm, euro: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white font-mono focus:outline-none focus:border-amber-500" />
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-slate-400">Investment: </span>
                  <span className="text-yellow-300 font-bold">{formatNPR((parseFloat(entryForm.euro) || 0) * (parseFloat(entryForm.euroRate) || 0))}</span>
                </div>
                <div>
                  <span className="text-slate-400">Profit: </span>
                  <span className="text-emerald-400 font-bold">
                    {formatNPR((parseFloat(entryForm.cashIn) || 0) - (parseFloat(entryForm.euro) || 0) * (parseFloat(entryForm.euroRate) || 0), 1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Status</label>
                  <select value={entryForm.status} onChange={(e) => setEntryForm({ ...entryForm, status: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500">
                    <option value="Completed">Completed</option>
                    <option value="Processing">Processing</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Payment Method</label>
                  <select value={entryForm.paymentMethod} onChange={(e) => setEntryForm({ ...entryForm, paymentMethod: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500">
                    <option value="eSewa">eSewa</option>
                    <option value="Khalti">Khalti</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setShowEntryModal(false)} className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800 cursor-pointer">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold cursor-pointer">
                  {editingEntry ? 'Save Changes' : 'Add to Ledger'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== CHANGE ADMIN PASSWORD MODAL ==================== */}
      {showChangePassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-amber-400" />
                Change Admin Credentials
              </h3>
              <button onClick={() => setShowChangePassModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleChangeCredentials} className="p-5 space-y-4">
              {changePassMsg.text && (
                <div className={`p-3 rounded-xl text-xs font-semibold border ${changePassMsg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                  {changePassMsg.text}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Current Password *</label>
                <input required type="password" value={changePassForm.current} onChange={(e) => setChangePassForm({ ...changePassForm, current: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Admin Login ID</label>
                <input required type="text" value={changePassForm.newId} onChange={(e) => setChangePassForm({ ...changePassForm, newId: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Admin Name</label>
                <input type="text" value={changePassForm.adminName || ''} onChange={(e) => setChangePassForm({ ...changePassForm, adminName: e.target.value })} placeholder="Shree Rudra Store" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp Number (country code, no + or spaces)</label>
                <input type="tel" value={changePassForm.whatsappNumber || ''} onChange={(e) => setChangePassForm({ ...changePassForm, whatsappNumber: e.target.value })} placeholder="4915908184854" className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">New Password (min 6 chars) *</label>
                <input required type="password" value={changePassForm.newPass} onChange={(e) => setChangePassForm({ ...changePassForm, newPass: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm New Password *</label>
                <input required type="password" value={changePassForm.confirmPass} onChange={(e) => setChangePassForm({ ...changePassForm, confirmPass: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setShowChangePassModal(false)} className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800 cursor-pointer">Close</button>
                <button type="submit" className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold cursor-pointer">Update Credentials</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== ORDER DETAIL MODAL ==================== */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4" onClick={() => setDetailOrder(null)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-5 text-slate-100 space-y-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold">Order &amp; User Details</h3>
                <p className="text-xs text-slate-400">ID: {detailOrder.id || '-'}</p>
              </div>
              <button onClick={() => setDetailOrder(null)} className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm cursor-pointer">Close</button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-slate-400">Customer:</span> {detailOrder.customerName || '-'}</div>
              <div><span className="text-slate-400">Player ID:</span> {detailOrder.playerId || '-'}</div>
              <div><span className="text-slate-400">Date:</span> {detailOrder.date || '-'}</div>
              <div><span className="text-slate-400">Payment:</span> {detailOrder.paymentMethod || '-'}</div>
              <div><span className="text-slate-400">Package:</span> {detailOrder.ucDisplay || detailOrder.packageName || detailOrder.uc || '-'}</div>
              <div><span className="text-slate-400">Status:</span> {detailOrder.status || (detailOrder.completed ? 'Completed' : 'Pending')}</div>
              <div><span className="text-slate-400">EUR:</span> {detailOrder.euro ?? 0}</div>
              <div><span className="text-slate-400">Cash In:</span> {detailOrder.cashIn ?? 0}</div>
            </div>
            {detailOrder.itemImage && (
              <div className="flex items-center gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                <img src={detailOrder.itemImage} alt={detailOrder.uc} className="w-12 h-12 rounded-lg object-cover border border-slate-700" />
                <div className="text-xs">
                  <div className="font-bold text-white">{detailOrder.uc}</div>
                  <div className="text-slate-400">{detailOrder.category || ''}</div>
                </div>
              </div>
            )}
            {detailOrder.note && (
              <div className="text-sm bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                <span className="text-slate-400">Note: </span>{detailOrder.note}
              </div>
            )}
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-300">Uploaded Receipt / Screenshot</div>
              {(detailOrder.paymentScreenshot || detailOrder.items?.[0]?.paymentScreenshot || detailOrder.receiptImage || detailOrder.screenshot) ? (
                <div className="space-y-2">
                  <img
                    src={detailOrder.paymentScreenshot || detailOrder.items?.[0]?.paymentScreenshot || detailOrder.receiptImage || detailOrder.screenshot}
                    alt="Payment receipt"
                    className="w-full max-h-96 object-contain rounded-xl border border-slate-800 bg-slate-950"
                  />
                  <a
                    href={detailOrder.paymentScreenshot || detailOrder.items?.[0]?.paymentScreenshot || detailOrder.receiptImage || detailOrder.screenshot}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-xs text-sky-400 underline"
                  >
                    Open full-size image in new tab
                  </a>
                </div>
              ) : (
                <p className="text-xs text-slate-500">No screenshot uploaded with this order.</p>
              )}
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => openBuyerCompletedWhatsApp(detailOrder)} className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer">
                Order Completed (WhatsApp)
              </button>
              <button onClick={() => handleDeleteEntry(detailOrder.id)} className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold cursor-pointer">
                Delete Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
