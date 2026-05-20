import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[var(--ink)] grid place-items-center">
            <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          </div>
          <span className="font-serif text-xl ink">CampaignAds<span className="accent">.</span></span>
        </div>
        <div className="text-sm mute">© 2026 CampaignAds Outdoor Pvt. Ltd. · GST: 24XXXXX · India</div>
        <div className="flex items-center gap-6 text-sm ink">
          <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Press</a>
        </div>
      </div>
    </footer>
  );
}
