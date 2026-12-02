import { notFound } from "next/navigation";
import {
  InternationalPatientServicesPage,
  PatientJourneyPage,
  TreatmentsPage,
  WhyIndiaPage,
} from "@/components/figma-inner-pages";
import {
  AboutPage,
  AdvancedCarePage,
  CountriesPage,
  DoctorsPage,
  ExploreSitemapPage,
  FaqsPage,
  HospitalsPage,
  InsightsPage,
  MedicalProceduresPage,
  PatientStoriesPage,
  SpecialtiesPage,
  TravelAccommodationPage,
  VisaAssistancePage,
  WellnessLongevityPage,
} from "@/components/public-inner-pages";
import {
  ConfirmationStatePage,
  FigmaFormPage,
  PaymentStatePage,
  ReviewPayPage,
  UploadReportsPage,
} from "@/components/public-forms-states";

const ALL_SLUGS = [
  "international-patient-services",
  "treatments",
  "why-india",
  "patient-journey",
  "about",
  "specialties",
  "hospitals",
  "doctors",
  "medical-procedures",
  "countries",
  "countries-we-serve",
  "visa-assistance",
  "travel-accommodation",
  "patient-stories",
  "insights",
  "wellness-longevity",
  "advanced-care",
  "faqs",
  "explore",
  "request-consultation",
  "second-opinion",
  "treatment-estimate",
  "upload-reports",
  "contact",
  "enquiry-received",
  "reports-received",
  "review-pay",
  "payment-confirmation",
  "payment-pending",
  "payment-not-completed",
];

export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  switch (slug) {
    case "international-patient-services":
      return <InternationalPatientServicesPage />;
    case "treatments":
      return <TreatmentsPage />;
    case "why-india":
      return <WhyIndiaPage />;
    case "patient-journey":
      return <PatientJourneyPage />;
    case "about":
      return <AboutPage />;
    case "specialties":
      return <SpecialtiesPage />;
    case "hospitals":
      return <HospitalsPage />;
    case "doctors":
      return <DoctorsPage />;
    case "medical-procedures":
      return <MedicalProceduresPage />;
    case "countries":
    case "countries-we-serve":
      return <CountriesPage />;
    case "visa-assistance":
      return <VisaAssistancePage />;
    case "travel-accommodation":
      return <TravelAccommodationPage />;
    case "patient-stories":
      return <PatientStoriesPage />;
    case "insights":
      return <InsightsPage />;
    case "wellness-longevity":
      return <WellnessLongevityPage />;
    case "advanced-care":
      return <AdvancedCarePage />;
    case "faqs":
      return <FaqsPage />;
    case "explore":
      return <ExploreSitemapPage />;
    case "request-consultation":
      return <FigmaFormPage kind="consultation" />;
    case "second-opinion":
      return <FigmaFormPage kind="second-opinion" />;
    case "treatment-estimate":
      return <FigmaFormPage kind="estimate" />;
    case "contact":
      return <FigmaFormPage kind="contact" />;
    case "upload-reports":
      return <UploadReportsPage />;
    case "enquiry-received":
      return <ConfirmationStatePage mode="enquiry" />;
    case "reports-received":
      return <ConfirmationStatePage mode="reports" />;
    case "review-pay":
      return <ReviewPayPage />;
    case "payment-confirmation":
      return <PaymentStatePage state="confirmed" />;
    case "payment-pending":
      return <PaymentStatePage state="pending" />;
    case "payment-not-completed":
      return <PaymentStatePage state="failed" />;
    default:
      notFound();
  }
}
