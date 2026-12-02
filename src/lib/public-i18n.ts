import type { LanguageCode } from "@/components/public-state";

type PublicUiCopy = {
  desk: string;
  discretion: string;
  about: string;
  services: string;
  treatments: string;
  hospitals: string;
  whyIndia: string;
  stories: string;
  internationalServices: string;
  patientJourney: string;
  visaAssistance: string;
  travelAccommodation: string;
  treatmentsProcedures: string;
  specialties: string;
  wellness: string;
  advancedCare: string;
  countries: string;
  urgentHelp: string;
  consultation: string;
};

export const publicUiCopy: Record<LanguageCode, PublicUiCopy> = {
  EN: { desk: "24/7 International Desk", discretion: "Discreet support. Personal attention.", about: "About Us", services: "Services", treatments: "Treatments", hospitals: "Hospitals", whyIndia: "Why India", stories: "Stories", internationalServices: "International Patient Services", patientJourney: "Patient Journey", visaAssistance: "Visa Assistance", travelAccommodation: "Travel & Accommodation", treatmentsProcedures: "Treatments & Medical Procedures", specialties: "Specialties", wellness: "Wellness & Longevity", advancedCare: "Cosmetic, Dental, Stem Cell & IVF", countries: "Countries We Serve", urgentHelp: "Urgent help", consultation: "Get Free Consultation" },
  AR: { desk: "مكتب دولي على مدار الساعة", discretion: "دعم بسرية. اهتمام شخصي.", about: "من نحن", services: "الخدمات", treatments: "العلاجات", hospitals: "المستشفيات", whyIndia: "لماذا الهند", stories: "القصص", internationalServices: "خدمات المرضى الدوليين", patientJourney: "رحلة المريض", visaAssistance: "مساعدة التأشيرة", travelAccommodation: "السفر والإقامة", treatmentsProcedures: "العلاجات والإجراءات الطبية", specialties: "التخصصات", wellness: "العافية وطول العمر", advancedCare: "التجميل وطب الأسنان والخلايا الجذعية وأطفال الأنابيب", countries: "الدول التي نخدمها", urgentHelp: "مساعدة عاجلة", consultation: "احصل على استشارة مجانية" },
  FR: { desk: "Bureau international 24 h/24, 7 j/7", discretion: "Un accompagnement discret. Une attention personnelle.", about: "À propos", services: "Services", treatments: "Traitements", hospitals: "Hôpitaux", whyIndia: "Pourquoi l’Inde", stories: "Témoignages", internationalServices: "Services aux patients internationaux", patientJourney: "Parcours patient", visaAssistance: "Assistance visa", travelAccommodation: "Voyage et hébergement", treatmentsProcedures: "Traitements et procédures médicales", specialties: "Spécialités", wellness: "Bien-être et longévité", advancedCare: "Esthétique, dentaire, cellules souches et FIV", countries: "Pays pris en charge", urgentHelp: "Aide urgente", consultation: "Obtenir une consultation gratuite" },
  RU: { desk: "Международная служба 24/7", discretion: "Деликатная поддержка. Индивидуальное внимание.", about: "О нас", services: "Услуги", treatments: "Лечение", hospitals: "Больницы", whyIndia: "Почему Индия", stories: "Истории", internationalServices: "Услуги для иностранных пациентов", patientJourney: "Путь пациента", visaAssistance: "Визовая поддержка", travelAccommodation: "Поездка и проживание", treatmentsProcedures: "Лечение и медицинские процедуры", specialties: "Специализации", wellness: "Оздоровление и долголетие", advancedCare: "Эстетика, стоматология, стволовые клетки и ЭКО", countries: "Страны, которые мы обслуживаем", urgentHelp: "Срочная помощь", consultation: "Получить бесплатную консультацию" },
  SW: { desk: "Dawati la Kimataifa 24/7", discretion: "Msaada wa faragha. Uangalizi binafsi.", about: "Kutuhusu", services: "Huduma", treatments: "Matibabu", hospitals: "Hospitali", whyIndia: "Kwa nini India", stories: "Hadithi", internationalServices: "Huduma za wagonjwa wa kimataifa", patientJourney: "Safari ya mgonjwa", visaAssistance: "Msaada wa viza", travelAccommodation: "Usafiri na malazi", treatmentsProcedures: "Matibabu na taratibu za kitabibu", specialties: "Utaalamu", wellness: "Ustawi na maisha marefu", advancedCare: "Urembo, meno, seli shina na IVF", countries: "Nchi tunazohudumia", urgentHelp: "Msaada wa dharura", consultation: "Pata ushauri wa bila malipo" },
};

export function getPublicUiCopy(language: LanguageCode) {
  return publicUiCopy[language] || publicUiCopy.EN;
}
