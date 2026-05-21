import { createContext, useContext, useState, useCallback } from 'react';
import { Check, X, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext(null);

const TYPE_STYLE = {
  success: { bg:'#E8F5E9', border:'#66BB6A', iconBg:'#2E7D32', Icon: Check   },
  error:   { bg:'#FFEBEE', border:'#EF9A9A', iconBg:'#C62828', Icon: AlertCircle },
  info:    { bg:'#E3F2FD', border:'#90CAF9', iconBg:'#1565C0', Icon: Info    },
};

function ToastItem({ toast, onDismiss }) {
  const s = TYPE_STYLE[toast.type] || TYPE_STYLE.success;
  const { Icon } = s;
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:12,
      background:s.bg, border:`1.5px solid ${s.border}`,
      borderRadius:16, padding:'13px 14px',
      boxShadow:'0 6px 24px rgba(0,0,0,0.1)',
      fontFamily:"'DM Sans',sans-serif",
      animation:'toastSlideIn 0.25s ease both',
      minWidth:260, maxWidth:340,
    }}>
      <div style={{ width:30, height:30, borderRadius:'50%', background:s.iconBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <Icon size={14} color="#fff" strokeWidth={2.5}/>
      </div>
      <p style={{ flex:1, margin:0, fontSize:13, fontWeight:500, color:'#1B1B1B', lineHeight:1.45 }}>{toast.message}</p>
      <button onClick={()=>onDismiss(toast.id)} style={{ background:'none', border:'none', cursor:'pointer', padding:2, color:'#9E9E9E', display:'flex', flexShrink:0 }}>
        <X size={14}/>
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  const dismiss = (id) => setToasts(p => p.filter(t => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ position:'fixed', bottom:28, right:24, zIndex:9999, display:'flex', flexDirection:'column', gap:10, pointerEvents:'none' }}>
        {toasts.map(t => (
          <div key={t.id} style={{ pointerEvents:'all' }}>
            <ToastItem toast={t} onDismiss={dismiss}/>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside ToastProvider');
  return ctx;
};
