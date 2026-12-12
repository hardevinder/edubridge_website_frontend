// Sample data for the inventory page. Location types, transaction types and return statuses mirror
// the EduBridge inventory module (InventoryLocation / InventoryTransaction models).

export const locations = [
  { id: 'all', name: 'All locations', type: 'Super admin view', incharge: 'Super admin', items: 412, value: 1842600, issued: 63, low: 7 },
  { id: 'store', name: 'Central Store', type: 'Store', incharge: 'Mr. Gupta · store keeper', items: 186, value: 624300, issued: 18, low: 3 },
  { id: 'lab', name: 'Physics Lab', type: 'Lab', incharge: 'Ms. Kaur · lab in-charge', items: 64, value: 388900, issued: 9, low: 2 },
  { id: 'sports', name: 'Sports Department', type: 'Department', incharge: 'Mr. Singh · HOD sports', items: 48, value: 215400, issued: 22, low: 1 },
  { id: 'class', name: 'Class 8 - B', type: 'Classroom', incharge: 'Ms. Rao · class teacher', items: 21, value: 96200, issued: 2, low: 0 },
  { id: 'computer', name: 'Computer Lab', type: 'Lab', incharge: 'Mr. Nair · lab in-charge', items: 93, value: 517800, issued: 12, low: 1 },
];

export const feed = [
  { type: 'Receive', text: '200 notebooks (A4) · Central Store', meta: 'Bill #INV-2231 · Sharma Stationers · ₹9,000' },
  { type: 'Issue', text: 'Projector to Ms. Kaur · Physics Lab', meta: 'Returnable · due 20 Dec' },
  { type: 'Transfer', text: '10 cricket balls · Store → Sports Dept', meta: 'Department request fulfilled' },
  { type: 'Return', text: 'Football ×4 returned by Mr. Singh', meta: 'Confirmed by in-charge' },
  { type: 'Adjust', text: '2 beakers (250 ml) · damage / loss', meta: 'Physics Lab · written off' },
  { type: 'Issue', text: 'Whiteboard markers ×12 to Class 8 - B', meta: 'Consumable' },
  { type: 'Receive', text: '6 keyboards · Computer Lab', meta: 'Bill #TK-0917 · TechKart · ₹5,340' },
];

export const typeTone = {
  Receive: '#16a34a',
  Issue: '#2563eb',
  Transfer: '#7c3aed',
  Return: '#0d9488',
  Adjust: '#e11d48',
  Opening: '#475569',
  Sale: '#d97706',
};

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
