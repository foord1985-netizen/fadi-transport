const SITE_CONFIG = {
  brandName: "فدي للنقليات",
  phone: "0530395663",
  whatsapp: "966530395663",
  currency: "ريال",
  baseUrl: "https://fadi-transport.vercel.app/",
  googleAdsId: "AW-17608324927",
  conversionSendTo: "AW-17608324927/vf4HCIfv3aQbEL_upsxB",

  // ضع أرقام الأسعار هنا عند اعتمادها، أو اتركها null لتظهر "اطلب عرض سعر" تلقائياً
  vehicles: {
    wanet_small: {
      label: "ونيت صغير",
      basePrice: null,
      perKm: null
    },
    wanet_large: {
      label: "ونيت كبير",
      basePrice: null,
      perKm: null
    },
    dyna: {
      label: "دينا",
      basePrice: null,
      perKm: null
    },
    closed_truck: {
      label: "نقل مغلق",
      basePrice: null,
      perKm: null
    }
  },
  workerFee: null
};
