import { Component, createContext, useContext } from 'react';
import dynamic from 'next/dynamic';
import { Download, ExternalLink } from 'lucide-react';
import { schoolErpBrochure } from '../../data/brochures';

// The dynamic() loading component gets no props, so it reads the brochure from context.
const BrochureContext = createContext(schoolErpBrochure);

// Server/loading placeholder: same footprint as the viewer, shows the real cover (no layout shift),
// and works as a plain fallback with links to the PDF if JavaScript never runs.
function ViewerPlaceholder() {
  const brochure = useContext(BrochureContext);
  return (
    <div className="rounded-3xl bg-[#0b1736] p-4 text-white md:p-6">
      <div className="h-[46px] border-b border-white/10" aria-hidden="true" />
      <div className="mx-auto mt-4" style={{ width: "min(100%, calc((78vh - 2rem) * 0.708))" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brochure.pages[0].image} alt={`${brochure.title}: cover page`} width={1000} height={1412} className="h-auto w-full bg-white shadow-2xl" />
      </div>
      <p className="mt-4 text-center text-sm text-slate-300">
        Loading the interactive brochure… You can also{' '}
        <a href={brochure.pdf} className="font-bold text-amber-300 underline" target="_blank" rel="noopener noreferrer">open the PDF</a>.
      </p>
    </div>
  );
}

const FlipbookViewer = dynamic(() => import('./FlipbookViewer'), { ssr: false, loading: () => <ViewerPlaceholder /> });

function PdfFallback({ brochure = schoolErpBrochure }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-sm font-semibold text-slate-700">The page-turning viewer is not available in this browser, so here is the PDF.</p>
        <div className="flex gap-2">
          <a href={brochure.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800"><ExternalLink size={16} /> Open PDF</a>
          <a href={brochure.pdf} download={brochure.pdfFileName} className="inline-flex items-center gap-1.5 rounded-full bg-[#cc4a10] px-4 py-2 text-sm font-bold text-white"><Download size={16} /> Download</a>
        </div>
      </div>
      <object data={brochure.pdf} type="application/pdf" className="h-[80vh] w-full" aria-label={brochure.title}>
        <p className="p-6 text-sm text-slate-600">
          Your browser cannot show PDFs inline. <a href={brochure.pdf} className="font-bold text-orange-700 underline">Download the brochure</a> instead.
        </p>
      </object>
    </div>
  );
}

class ViewerBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <PdfFallback brochure={this.props.brochure} /> : this.props.children;
  }
}

export default function BrochureViewer({ brochure = schoolErpBrochure }) {
  return (
    <BrochureContext.Provider value={brochure}>
      <ViewerBoundary brochure={brochure}>
        <FlipbookViewer brochure={brochure} />
      </ViewerBoundary>
    </BrochureContext.Provider>
  );
}
