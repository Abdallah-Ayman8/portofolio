import CvContent from "../../components/CvContent";

export const metadata = {
  title: "CV | Abdallah Ayman",
  description:
    "The CV of Abdallah Ayman, front-end developer in Qalyub, Egypt: profile, education, skills, experience and projects, with a PDF to download.",
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    url: "/cv",
    title: "CV | Abdallah Ayman",
    description:
      "Profile, education, skills, experience and projects, with a PDF to download.",
  },
};

export default function CvPage() {
  return <CvContent />;
}
