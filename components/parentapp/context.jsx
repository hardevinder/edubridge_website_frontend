import { createContext, useContext, useMemo, useState } from 'react';
import { brands, children } from '../../data/parentApp';

// One school, one selected child and one simulated payment, shared by every phone on the page.
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children: content }) {
  const [childId, setChild] = useState(children[0].id);
  const [brandId, setBrand] = useState(brands[0].id);
  const [name, setName] = useState('');
  const [paid, setPaid] = useState({});
  const value = useMemo(() => {
    const base = brands.find((b) => b.id === brandId);
    return {
      child: children.find((c) => c.id === childId), setChild,
      brand: { ...base, name: name.trim() || base.name, custom: name.trim() }, setBrand, name, setName,
      paid: Boolean(paid[childId]), isPaid: (id) => Boolean(paid[id]),
      pay: () => setPaid((p) => ({ ...p, [childId]: true })),
      resetPay: () => setPaid((p) => ({ ...p, [childId]: false })),
      vars: { '--b1': base.b1, '--b2': base.b2, '--tint': base.tint },
    };
  }, [childId, brandId, name, paid]);
  return <Ctx.Provider value={value}>{content}</Ctx.Provider>;
}
