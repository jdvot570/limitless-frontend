"use client";

import Head from "next/head";

export function ImagePreload() {
  // Images critiques à précharger pour un meilleur LCP
  const criticalImages = [
    // Logo - visible immédiatement
    "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg",
    // Hero background - above the fold
    "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f9139d316b8b2f4b5_planet-volumes-M-g7Vct6Uu0-unsplash.avif",
    // Future preventive background - section importante
    "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f93b7764315f5ed76_planet-volumes-Bi81VFGcd7c-unsplash.avif",
  ];

  return (
    <Head>
      {criticalImages.map((src, index) => (
        <link
          key={src}
          rel="preload"
          href={src}
          as="image"
          // Priorité plus élevée pour les premières images
          fetchPriority={index < 2 ? "high" : "low"}
        />
      ))}
      
      {/* Préconnexion aux domaines d'images pour accélérer le chargement */}
      <link rel="preconnect" href="https://cdn.prod.website-files.com" />
      <link rel="dns-prefetch" href="https://cdn.prod.website-files.com" />
    </Head>
  );
}