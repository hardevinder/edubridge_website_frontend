import { useApp } from './context';

const emblems = {
  cedar: 'M12 6l4 6h-2.4l2.6 4H13v3h-2v-3H7.8l2.6-4H8z',
  bluebell: 'M12 6c3 0 4.5 3 4.5 6.5L18 16H6l1.500-3.500C7.500 9 9 6 12 6zm-1.500 11h3a1.500 1.500 0 0 1-3 0z',
  maple: 'M12 5.500l1.500 3 2.800-1-.8 3 2.700 1.500-3.200 1.700.3 2.300-2.500-.7V19h-1.600v-3.700l-2.500.7.3-2.300L5.800 12l2.700-1.500-.8-3 2.800 1z',
  saffron: 'M12 9a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm-.8-3.500h1.600v2.300h-1.600zm0 11.700h1.600v2.300h-1.600zM5 11.700h2.300v1.600H5zm11.700 0H19v1.600h-2.300z',
};
// The crest of the fictional school. A visitor's own school name gets its initial instead.
export function Crest({ size = 40, className = '' }) {
  const { brand } = useApp();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M12 1l9.500 3v8c0 5.500-4 9.200-9.500 11C6.500 21.200 2.500 17.500 2.500 12V4z" fill="#fff" />
      <path d="M12 2.300l8.300 2.600v7.100c0 4.800-3.500 8-8.300 9.700C7.200 20 3.700 16.800 3.700 12V4.900z" fill={brand.b2} />
      {brand.custom
        ? <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">{[...brand.custom][0].toUpperCase()}</text>
        : <path d={emblems[brand.id]} fill="#fff" />}
    </svg>
  );
}
