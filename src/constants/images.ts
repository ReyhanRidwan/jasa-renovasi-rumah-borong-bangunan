/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Helper to optimize Cloudinary URLs as per structural requirement:
// Adds path: /upload/f_auto,q_auto,w_1200,c_limit/ to replace standard /upload/ or /upload/q_auto/f_auto/
export function optimizeCloudinary(url: string): string {
  if (!url) return "";
  // Check if it's a Cloudinary URL
  if (url.includes("res.cloudinary.com")) {
    // If it has /image/upload/q_auto/f_auto/, replace it
    if (url.includes("/image/upload/q_auto/f_auto/")) {
      return url.replace("/image/upload/q_auto/f_auto/", "/image/upload/f_auto,q_auto,w_1200,c_limit/");
    }
    // If it has standard /image/upload/, replace it
    if (url.includes("/image/upload/")) {
      return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1200,c_limit/");
    }
  }
  return url;
}

export const IMAGES = {
  // Home Carousel
  heroSlide1: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg"),
  heroSlide2: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg"),

  // Services Page Reference
  servicesHighlight: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg"),

  // Home Before-After Slider
  homeBefore: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg"),
  homeAfter: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg"),

  // Projects Info
  project1: {
    before: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg"),
    after: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg"),
    gallery: [
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg")
    ]
  },

  project2: {
    before: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg"),
    after: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg"),
    gallery: [
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg")
    ]
  },

  project3: {
    before: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg"),
    after: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg"),
    gallery: [
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg"),
      optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg")
    ]
  },

  // Services
  services: {
    bangunBaru: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg"),
    renovasiRumah: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg"),
    arsitekturInterior: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg"),
    boronganKonstruksi: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg")
  },

  // About us
  about: {
    team: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg"),
    founder: optimizeCloudinary("https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg")
  }
};
