
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.Ds1KrAnN.js","/cdn/shopifycloud/checkout-web/assets/c1/app.aa9qjHTz.js","/cdn/shopifycloud/checkout-web/assets/c1/vendor.BXe-L2nx.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en.CuJSoBau.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.Df12wAQ9.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentButtons.l-PxXRHT.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalPickup.CFv6Lmj1.js","/cdn/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName.C56yawRI.js","/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment.CxYIyjuD.js","/cdn/shopifycloud/checkout-web/assets/c1/MarketsProDisclaimer.DT_pdHz3.js","/cdn/shopifycloud/checkout-web/assets/c1/AddDiscountButton.BnOZV95B.js","/cdn/shopifycloud/checkout-web/assets/c1/RememberMeDescriptionText.D6KFhzSy.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.CrdYMzBw.js","/cdn/shopifycloud/checkout-web/assets/c1/MobileOrderSummary.CDJJ5Tyi.js","/cdn/shopifycloud/checkout-web/assets/c1/PayButtonSection.qquendm7.js","/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice.DlRK5bEi.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentOptions.DeDhDuBm.js","/cdn/shopifycloud/checkout-web/assets/c1/usePreselectSpi.DP_iSczm.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblemsLineItemList.BLFpS22-.js","/cdn/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.BioBmCIQ.js","/cdn/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.B0l1I96P.js","/cdn/shopifycloud/checkout-web/assets/c1/shop-js-index.zJ0OZeel.js","/cdn/shopifycloud/checkout-web/assets/c1/v4.BKrj-4V8.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.CiFsqcSd.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.BniKdtL8.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.w4mdCweF.js","/cdn/shopifycloud/checkout-web/assets/c1/component-RuntimeExtension.DW5NN7KW.js","/cdn/shopifycloud/checkout-web/assets/c1/AnnouncementRuntimeExtensions.wqfXhW7E.js","/cdn/shopifycloud/checkout-web/assets/c1/rendering-extension-targets.CtJ8kVDo.js","/cdn/shopifycloud/checkout-web/assets/c1/ExtensionsInner.CETwp4yh.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CqTnsDJP.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.DYH7B_vD.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/LocalPickup.BD02NT8N.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/AddDiscountButton.Ca9titpM.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/MobileOrderSummary.DjnS_Dr1.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PaymentOptions.PpwvcyQt.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.WW3cs_z5.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPayButtonClassName.BrcQzLuH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.D6OuIVjc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/RuntimeExtension.DWkDBM73.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/AnnouncementRuntimeExtensions.V0VYEO4K.css"];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/poppins/poppins_n4.0ba78fa5af9b0e1a374041b3ceaadf0a43b41362.woff2?h1=YmxlYW1lLmNvbQ&hmac=f66da840f68645dda7afe32dbb74845c895bdb246dd4f78f1d62be3af87da363","https://fonts.shopifycdn.com/poppins/poppins_n7.56758dcf284489feb014a026f3727f2f20a54626.woff2?h1=YmxlYW1lLmNvbQ&hmac=28e67bfa06486ab59c1eacfec30b3af3940ba96324a032d4f1f8f029f7f88194"];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0609/1531/8959/files/invisible-logo_x320.png?v=1721236294","https://cdn.shopify.com/s/files/1/0609/1531/8959/files/CH_2_2000x.png?v=1721236335"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  