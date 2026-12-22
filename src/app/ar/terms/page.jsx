import LegalContent from "../../../components/LegalContent";
export const metadata = {
  title: "الشروط | عبدالله أيمن", description: "شروط بسيطة لاستخدام هذا الموقع وطلب موقع إلكتروني.",
  alternates: { canonical: "/ar/terms", languages: { en: "/terms", ar: "/ar/terms", "x-default": "/terms" } },
  openGraph: { type: "website", url: "/ar/terms", siteName: "Abdallah Ayman", title: "الشروط | عبدالله أيمن", description: "شروط بسيطة لاستخدام هذا الموقع وطلب موقع إلكتروني.", locale: "ar_EG", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "الشروط | عبدالله أيمن", description: "شروط بسيطة لاستخدام هذا الموقع وطلب موقع إلكتروني.", images: ["/og.png"] },
};
export default function Page() { return <LegalContent kind="terms" />; }
