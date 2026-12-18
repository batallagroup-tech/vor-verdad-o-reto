import { useEffect } from 'react';
import { showBannerAd } from '../services/ads';

export default function AdMobBanner() {
  useEffect(() => {
    const timer = setTimeout(() => {
      showBannerAd();
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return null;
}
