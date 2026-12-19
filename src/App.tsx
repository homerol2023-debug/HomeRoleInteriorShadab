/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { Services } from './components/Services';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Process } from './components/Process';
import { BudgetEstimator, BudgetEnquiryData } from './components/BudgetEstimator';
import { WhyHomeRole } from './components/WhyHomeRole';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { InteriorService } from './data/services';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Complete Home Interiors');
  const [budgetNotes, setBudgetNotes] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: InteriorService) => {
    setSelectedService(service.title);
    scrollToContact();
  };

  const handleEnquireBudget = (data: BudgetEnquiryData) => {
    setSelectedService(data.scope === 'complete' ? 'Complete Home Interiors' : 'Space Planning & Styling');
    setBudgetNotes(
      `Property: ${data.propertyTypeLabel} (${data.areaSqFt} sq.ft) | Finish: ${data.finishLevelLabel} Tier | Scope: ${data.scopeLabel} | Estimated Range: ${data.estimatedMin} - ${data.estimatedMax}`
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#192B21]">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Navigation Header */}
      <Navbar onBookConsultation={scrollToContact} />

      {/* Main Content Landmarks */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onBookConsultation={scrollToContact}
          onExploreDesigns={scrollToGallery}
        />

        {/* Trust & Benefits Strip */}
        <Benefits />

        {/* Interior Design Services */}
        <Services onSelectService={handleSelectService} />

        {/* About HomeRole Interior */}
        <About />

        {/* Design Inspiration Gallery */}
        <Gallery />

        {/* How It Works (4-Step Process) */}
        <Process onStartJourney={scrollToContact} />

        {/* Interactive Budget Estimator */}
        <BudgetEstimator onEnquireBudget={handleEnquireBudget} />

        {/* Why Choose HomeRole */}
        <WhyHomeRole />

        {/* Testimonials / Future Client Feedback */}
        <Testimonials onStartDiscussion={scrollToContact} />

        {/* Frequently Asked Questions */}
        <FAQ />

        {/* Contact and Consultation Form */}
        <ContactForm
          initialService={selectedService}
          initialBudgetDetails={budgetNotes}
        />
      </main>

      {/* Footer */}
      <Footer onBookConsultation={scrollToContact} />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />
    </div>
  );
}
