import { useEffect } from 'react';
import { showBannerAd } from '../services/ads';

export default function AdMobBanner() {
  useEffect(() => {
    const timer = setTimeout(() => {
      showBannerAd();
    }, 200);

    const interval = setInterval(() => {
      showBannerAd();
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return null;
}
