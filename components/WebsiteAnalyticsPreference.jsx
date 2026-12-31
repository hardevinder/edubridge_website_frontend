import { useEffect, useState } from 'react';

export default function WebsiteAnalyticsPreference() {

  const [visible, setVisible] = useState(false);

  function saveCookie(value) {
    document.cookie =
      'eb_aggregate_optout=' +
      (value === 'denied' ? '1' : '0') +
      '; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
  }

  useEffect(() => {
    try {
      const preference =
        localStorage.getItem('eb_website_analytics');

      if (
        navigator.globalPrivacyControl === true ||
        navigator.doNotTrack === '1' ||
        window.doNotTrack === '1'
      ) {
        saveCookie('denied');
      } else if (preference) {
        saveCookie(preference);
      }
    } catch {}
  }, []);

  function choose(value) {
    try {
      localStorage.setItem(
        'eb_website_analytics', value
      );
    } catch {}

    saveCookie(value);
    setVisible(false);
  }

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="fixed bottom-24 left-3 z-40 lg:bottom-[8.25rem] lg:left-4
          bg-white/95 border border-slate-200
          rounded-full px-3 py-1.5
          text-[10px] text-slate-600 shadow-sm"
      >
        Privacy Settings
      </button>
    );
  }

  return (
    <div className="fixed bottom-[calc(var(--cta-h,0px)_+_1rem)] left-4 z-50
      max-w-[340px] bg-white border border-slate-200
      rounded-xl shadow-xl p-4">

      <h3 className="font-bold text-slate-900">
        Website Privacy Settings
      </h3>

      <p className="text-xs text-slate-600 mt-2">
        We use aggregate website statistics to improve
        our services. You can opt out of this reporting.
      </p>

      <div className="flex gap-2 mt-4">

        <button
          onClick={() => choose('allowed')}
          className="flex-1 bg-orange-700 text-white
            rounded-lg py-2 text-sm">
          Enable
        </button>

        <button
          onClick={() => choose('denied')}
          className="flex-1 border border-slate-300
            rounded-lg py-2 text-sm">
          Opt Out
        </button>

      </div>

      <button
        onClick={() => setVisible(false)}
        className="mt-3 text-xs text-slate-500">
        Close
      </button>

    </div>
  );
}
