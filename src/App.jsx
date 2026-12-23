import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VendorTrustStrip from './components/VendorTrustStrip';
import CourseCatalog from './components/CourseCatalog';
import TrainingFormats from './components/TrainingFormats';
import CertificationAssistance from './components/CertificationAssistance';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import ConsultationSection from './components/ConsultationSection';
import Footer from './components/Footer';
import CourseModal from './components/CourseModal';
import ConsultationModal from './components/ConsultationModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Programs');
  const [selectedVendor, setSelectedVendor] = useState('All Vendors');
  const [activeCourse, setActiveCourse] = useState(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultPrefill, setConsultPrefill] = useState({});

  const handleOpenConsult = (prefill = {}) => {
    setConsultPrefill(prefill);
    setConsultModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onSelectCourse={setActiveCourse}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedVendor('All Vendors');
        }}
        onOpenConsult={handleOpenConsult}
      />

      <main className="flex-1">
        <Hero
          onSelectCourse={setActiveCourse}
          onSelectVendor={(vendor) => {
            setSelectedVendor(vendor);
            setSelectedCategory('All Programs');
          }}
          onOpenConsult={handleOpenConsult}
        />

        <VendorTrustStrip
          onSelectVendor={(vendor) => {
            setSelectedVendor(vendor);
            setSelectedCategory('All Programs');
          }}
        />

        <CourseCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedVendor={selectedVendor}
          onSelectVendor={setSelectedVendor}
          onSelectCourse={setActiveCourse}
          onOpenConsult={handleOpenConsult}
        />

        <TrainingFormats onOpenConsult={handleOpenConsult} />

        <CertificationAssistance onOpenConsult={handleOpenConsult} />

        <TestimonialsAndFaq />

        <ConsultationSection />
      </main>

      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedVendor('All Vendors');
        }}
        onSelectVendor={(vendor) => {
          setSelectedVendor(vendor);
          setSelectedCategory('All Programs');
        }}
        onOpenConsult={handleOpenConsult}
      />

      <FloatingWhatsApp />

      <CourseModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onOpenConsult={handleOpenConsult}
      />

      <ConsultationModal
        isOpen={consultModalOpen}
        initialData={consultPrefill}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
