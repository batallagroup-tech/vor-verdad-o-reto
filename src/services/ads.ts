import { AdMob, BannerAdSize, BannerAdPosition, BannerAdPluginEvents } from '@capacitor-community/admob';

export const ADMOB_CONFIG = {
  appId: 'ca-app-pub-3849768825456219~7335875202',
  banner: 'ca-app-pub-3849768825456219/9269956715',
};

let _initialized = false;
let _initPromise: Promise<void> | null = null;
let _bannerViewCreated = false;
let _bannerLoaded = false;
let _bannerLoading = false;
let _retryTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleBannerRetry(delayMs = 7000) {
  if (_retryTimer) clearTimeout(_retryTimer);
  _retryTimer = setTimeout(() => {
    _retryTimer = null;
    if (!_bannerLoaded) {
      showBannerAd(true);
    }
  }, delayMs);
}

export async function initAds(): Promise<void> {
  if (_initialized) return;
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    try {
      try {
        await AdMob.addListener(BannerAdPluginEvents.Loaded, () => {
          _bannerLoaded = true;
          _bannerViewCreated = true;
          _bannerLoading = false;
          if (_retryTimer) {
            clearTimeout(_retryTimer);
            _retryTimer = null;
          }
        });

        await AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (err) => {
          console.warn('AdMob Banner FailedToLoad:', err);
          // Native BannerExecutor destroys mAdView and sets it to null on failure
          _bannerLoaded = false;
          _bannerViewCreated = false;
          _bannerLoading = false;
          scheduleBannerRetry(7000);
        });
      } catch (_) {}

      await AdMob.initialize({ testingDevices: [], initializeForTesting: false });
      // Wait for native MobileAds.initialize callback on Android to finish
      await new Promise((resolve) => setTimeout(resolve, 900));
      _initialized = true;

      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            if (_bannerLoaded && _bannerViewCreated) {
              AdMob.resumeBanner().catch(() => {});
            } else {
              showBannerAd(true);
            }
          }
        });
      }
    } catch (e) {
      console.warn('AdMob init error:', e);
      _initPromise = null;
    }
  })();

  return _initPromise;
}

export function isAdsReady() {
  return _initialized;
}

export async function showBannerAd(forceRecreate = false) {
  try {
    if (!_initialized) {
      await initAds();
    }

    if (forceRecreate) {
      try {
        await AdMob.removeBanner();
        await new Promise((r) => setTimeout(r, 250));
      } catch (_) {}
      _bannerViewCreated = false;
      _bannerLoaded = false;
    }

    if (_bannerViewCreated && _bannerLoaded) {
      try {
        await AdMob.resumeBanner();
      } catch (_) {}
      return;
    }

    if (_bannerLoading) return;
    _bannerLoading = true;

    // Native BannerExecutor.showBanner does not call call.resolve() when mAdView != null,
    // so race with a timeout to never block JS state.
    await Promise.race([
      AdMob.showBanner({
        adId: ADMOB_CONFIG.banner,
        adSize: BannerAdSize.BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: false,
      }),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);

    _bannerViewCreated = true;
    _bannerLoading = false;

    // If Loaded event hasn't fired within 10s, schedule a check/retry
    if (!_bannerLoaded) {
      scheduleBannerRetry(10000);
    }
  } catch (e) {
    console.warn('Banner show error:', e);
    _bannerLoading = false;
    _bannerViewCreated = false;
    scheduleBannerRetry(6000);
  }
}

export async function hideBannerAd() {
  try {
    await AdMob.hideBanner();
  } catch (_) {}
}

export function showInterstitial() {}
export function showRewarded(_onGranted?: () => void) {}
