import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import BranchesPage from './pages/BranchesPage';

/**
 * White Dental Hospital - Application Root
 * Multi-page navigation:
 * - Home: Hero, Services, Doctor Intro, Why Choose Us, Branches Closure
 * - About: About Us & Doctor Profile (Dr. Ganasree), Sterilization, Patient Approach
 * - Treatments: Dedicated Comprehensive Treatments Catalog with Clinical Imagery
 * - Branches: Dedicated Hospital Branches & Clinic Contact Details Page
 */

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [notice, setNotice] = useState(null);
  const [initialSection, setInitialSection] = useState(null);

  const handleShowNotice = (featureName) => {
    setNotice(featureName);
    // Auto dismiss after 5 seconds
    setTimeout(() => {
      setNotice((current) => (current === featureName ? null : current));
    }, 5000);
  };

  const handleDismissNotice = () => {
    setNotice(null);
  };

  const handleExploreTreatments = () => {
    setActivePage('treatments');
    setNotice(null);
    setInitialSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (pageId) => {
    if (pageId === 'home') {
      setActivePage('home');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'about') {
      setActivePage('about');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'treatments') {
      setActivePage('treatments');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'facilities') {
      setActivePage('facilities');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'gallery') {
      setActivePage('gallery');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'branches') {
      setActivePage('branches');
      setNotice(null);
      setInitialSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'doctor' || pageId === 'about-doctor') {
      setActivePage('about');
      setNotice(null);
      setInitialSection('doctor-profile');
      setTimeout(() => {
        const el = document.getElementById('doctor-profile');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      handleShowNotice(pageId);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-[#371157] selection:text-[#FFF256]">
      {/* 1. Reusable Header / Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onShowNotice={handleShowNotice}
      />

      {/* 2. Page Router */}
      {activePage === 'about' ? (
        <AboutPage
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
          onExploreTreatments={handleExploreTreatments}
          initialSection={initialSection}
        />
      ) : activePage === 'treatments' ? (
        <TreatmentsPage
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
        />
      ) : activePage === 'facilities' ? (
        <FacilitiesPage
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
        />
      ) : activePage === 'gallery' ? (
        <GalleryPage
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
        />
      ) : activePage === 'branches' ? (
        <BranchesPage
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
        />
      ) : (
        <HomePage
          notice={notice}
          onDismissNotice={handleDismissNotice}
          onExploreTreatments={handleExploreTreatments}
          onNavigate={handleNavigate}
          onShowNotice={handleShowNotice}
        />
      )}
    </div>
  );
}
