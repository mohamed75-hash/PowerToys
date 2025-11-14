import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [revealedItems, setRevealedItems] = useState({});

  const slides = [
    {
      type: 'title',
      title: 'Medical Mystery Case',
      subtitle: 'A Diagnostic Challenge in Pulmonary Medicine',
      content: 'Interactive Case Presentation for Healthcare Professionals'
    },
    {
      type: 'patient-intro',
      title: 'Case Presentation',
      subtitle: 'Initial Encounter',
      content: {
        age: '42-year-old',
        gender: 'Male',
        occupation: 'Office worker',
        presentation: 'Presented to Emergency Department'
      }
    },
    {
      type: 'chief-complaint',
      title: 'Chief Complaint',
      items: [
        { label: 'Duration', value: '3 weeks of persistent symptoms', icon: '📅' },
        { label: 'Primary Symptoms', value: 'Productive cough with hemoptysis', icon: '🫁' },
        { label: 'Associated Symptoms', value: 'Fever, night sweats, weight loss', icon: '🌡️' },
        { label: 'Severity', value: 'Progressive worsening', icon: '📈' }
      ]
    },
    {
      type: 'history',
      title: 'History of Present Illness',
      timeline: [
        { week: 'Week 1', event: 'Dry cough, low-grade fever (38°C)', severity: 'mild' },
        { week: 'Week 2', event: 'Cough became productive, night sweats began', severity: 'moderate' },
        { week: 'Week 3', event: 'Hemoptysis (blood-tinged sputum), 5kg weight loss', severity: 'severe' },
        { week: 'Today', event: 'Increased dyspnea, fatigue, seeking medical attention', severity: 'critical' }
      ]
    },
    {
      type: 'physical-exam',
      title: 'Physical Examination',
      vitals: [
        { param: 'Temperature', value: '38.5°C', status: 'abnormal' },
        { param: 'Heart Rate', value: '98 bpm', status: 'normal' },
        { param: 'Blood Pressure', value: '125/78 mmHg', status: 'normal' },
        { param: 'Respiratory Rate', value: '22/min', status: 'abnormal' },
        { param: 'SpO2', value: '94% on room air', status: 'abnormal' }
      ],
      findings: [
        'General: Appears chronically ill, mild respiratory distress',
        'Respiratory: Decreased breath sounds in right upper lobe',
        'Respiratory: Crackles heard on auscultation',
        'No lymphadenopathy detected',
        'Cardiovascular: Regular rhythm, no murmurs'
      ]
    },
    {
      type: 'differential',
      title: 'Initial Differential Diagnosis',
      subtitle: 'What are we considering?',
      diagnoses: [
        { name: 'Bacterial Pneumonia', likelihood: 'high', key: 'pneumonia' },
        { name: 'Pulmonary Tuberculosis', likelihood: 'high', key: 'tb' },
        { name: 'Lung Cancer', likelihood: 'moderate', key: 'cancer' },
        { name: 'Bronchiectasis', likelihood: 'moderate', key: 'bronchiectasis' },
        { name: 'Fungal Infection', likelihood: 'low', key: 'fungal' },
        { name: 'Pulmonary Embolism', likelihood: 'low', key: 'pe' }
      ]
    },
    {
      type: 'labs',
      title: 'Laboratory Results',
      subtitle: 'Initial Workup',
      results: [
        { test: 'WBC Count', value: '12,500/μL', range: '(4,000-11,000)', status: 'high' },
        { test: 'Hemoglobin', value: '11.2 g/dL', range: '(13.5-17.5)', status: 'low' },
        { test: 'ESR', value: '65 mm/hr', range: '(0-15)', status: 'high' },
        { test: 'CRP', value: '45 mg/L', range: '(<10)', status: 'high' },
        { test: 'HIV Test', value: 'Negative', range: '', status: 'normal' },
        { test: 'Blood Cultures', value: 'Pending', range: '', status: 'pending' }
      ]
    },
    {
      type: 'imaging',
      title: 'Chest X-Ray (PA View)',
      subtitle: 'What do you see?',
      findings: [
        'Right upper lobe infiltrate with cavitation',
        'Patchy consolidation',
        'No pleural effusion',
        'Hilar lymphadenopathy'
      ]
    },
    {
      type: 'ct-scan',
      title: 'CT Chest with Contrast',
      subtitle: 'Further Imaging',
      findings: [
        'Multiple cavitary lesions in right upper lobe',
        'Tree-in-bud pattern (bronchogenic spread)',
        'Mediastinal lymphadenopathy',
        'No evidence of malignancy',
        'Findings highly suggestive of active tuberculosis'
      ]
    },
    {
      type: 'microbiology',
      title: 'Microbiological Studies',
      subtitle: 'Sputum Analysis',
      tests: [
        { test: 'Acid-Fast Bacilli (AFB) Smear', result: 'Positive (3+)', day: 'Day 1' },
        { test: 'Gram Stain', result: 'No organisms seen', day: 'Day 1' },
        { test: 'Sputum Culture', result: 'Pending (6-8 weeks)', day: 'Day 1' },
        { test: 'GeneXpert MTB/RIF', result: 'MTB Detected, Rifampicin Sensitive', day: 'Day 2' },
        { test: 'Tuberculin Skin Test (TST)', result: '18mm induration', day: 'Day 3' }
      ]
    },
    {
      type: 'diagnosis',
      title: '🎯 Final Diagnosis',
      diagnosis: 'Pulmonary Tuberculosis',
      subtitle: 'Active TB in Immunocompetent Adult',
      details: [
        'Mycobacterium tuberculosis infection',
        'Drug-sensitive strain (Rifampicin sensitive)',
        'Cavitary disease with bronchogenic spread',
        'No evidence of extrapulmonary involvement',
        'Patient is immunocompetent (HIV negative)'
      ]
    },
    {
      type: 'treatment',
      title: 'Treatment Plan',
      subtitle: 'Standard 4-Drug Regimen (RIPE)',
      phases: [
        {
          phase: 'Intensive Phase (2 months)',
          drugs: [
            'Rifampicin 600mg daily',
            'Isoniazid 300mg daily',
            'Pyrazinamide 1500mg daily',
            'Ethambutol 1200mg daily'
          ]
        },
        {
          phase: 'Continuation Phase (4 months)',
          drugs: [
            'Rifampicin 600mg daily',
            'Isoniazid 300mg daily'
          ]
        }
      ],
      monitoring: [
        'Monthly sputum AFB smears',
        'Liver function tests (baseline and monthly)',
        'Visual acuity testing (ethambutol)',
        'Directly Observed Therapy (DOT) recommended'
      ]
    },
    {
      type: 'key-points',
      title: 'Key Learning Points',
      points: [
        {
          title: 'Classic Presentation',
          content: 'Chronic cough, hemoptysis, fever, night sweats, weight loss - the "classic triad" of TB symptoms'
        },
        {
          title: 'Imaging Findings',
          content: 'Upper lobe cavitary lesions and tree-in-bud pattern are highly suggestive of active TB'
        },
        {
          title: 'Rapid Diagnosis',
          content: 'GeneXpert MTB/RIF provides same-day diagnosis and rifampicin resistance detection'
        },
        {
          title: 'Immunocompetent Host',
          content: 'TB can occur in immunocompetent individuals, not just immunocompromised patients'
        },
        {
          title: 'Public Health',
          content: 'Immediate isolation and contact tracing are essential to prevent transmission'
        },
        {
          title: 'Treatment Duration',
          content: 'Minimum 6 months of therapy required for drug-sensitive pulmonary TB'
        }
      ]
    },
    {
      type: 'end',
      title: 'Thank You',
      subtitle: 'Questions & Discussion',
      content: 'Case Presentation Complete'
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
      setRevealedItems({});
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setRevealedItems({});
    }
  };

  const revealItem = (key) => {
    setRevealedItems({ ...revealedItems, [key]: true });
  };

  const renderSlide = () => {
    const slide = slides[currentSlide];

    switch (slide.type) {
      case 'title':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-medical-primary to-medical-secondary text-white p-12">
            <div className="text-center space-y-8 animate-fade-in">
              <div className="text-8xl mb-8">🏥</div>
              <h1 className="text-6xl font-bold mb-4">{slide.title}</h1>
              <div className="h-1 w-48 bg-white mx-auto rounded-full"></div>
              <h2 className="text-3xl font-light">{slide.subtitle}</h2>
              <p className="text-xl opacity-90 mt-8">{slide.content}</p>
            </div>
          </div>
        );

      case 'patient-intro':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-12">{slide.subtitle}</h2>
            <div className="flex-1 flex items-center justify-center">
              <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-3xl w-full border-l-8 border-medical-primary">
                <div className="flex items-center mb-8">
                  <div className="text-6xl mr-6">👤</div>
                  <div>
                    <h3 className="text-4xl font-bold text-gray-800">{slide.content.age} {slide.content.gender}</h3>
                    <p className="text-xl text-gray-600 mt-2">{slide.content.occupation}</p>
                  </div>
                </div>
                <div className="border-t-2 border-gray-200 pt-8 mt-8">
                  <p className="text-2xl text-gray-700">
                    <span className="font-semibold text-medical-accent">⚕️ {slide.content.presentation}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'chief-complaint':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-12">{slide.title}</h1>
            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-medical-accent hover:shadow-xl transition-shadow animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-5xl">{item.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-700 mb-3">{item.label}</h3>
                      <p className="text-2xl text-gray-900 font-medium">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'history':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-12">{slide.title}</h1>
            <div className="flex-1 flex items-center">
              <div className="w-full space-y-6">
                {slide.timeline.map((item, idx) => {
                  const severityColors = {
                    mild: 'bg-green-100 border-green-500 text-green-800',
                    moderate: 'bg-yellow-100 border-yellow-500 text-yellow-800',
                    severe: 'bg-orange-100 border-orange-500 text-orange-800',
                    critical: 'bg-red-100 border-red-500 text-red-800'
                  };
                  return (
                    <div
                      key={idx}
                      className={`flex items-center space-x-6 animate-slide-up`}
                      style={{ animationDelay: `${idx * 0.2}s` }}
                    >
                      <div className={`px-6 py-3 rounded-lg font-bold text-lg min-w-[140px] text-center ${severityColors[item.severity]} border-l-4`}>
                        {item.week}
                      </div>
                      <div className="flex-1 bg-white rounded-xl shadow-md p-6 border-l-4 border-gray-300">
                        <p className="text-xl text-gray-800">{item.event}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 'physical-exam':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-8">{slide.title}</h1>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-3xl mr-3">📊</span> Vital Signs
                </h3>
                <div className="space-y-4">
                  {slide.vitals.map((vital, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between items-center p-4 rounded-lg ${
                        vital.status === 'abnormal' ? 'bg-red-50 border-l-4 border-red-500' : 'bg-green-50 border-l-4 border-green-500'
                      }`}
                    >
                      <span className="font-semibold text-gray-700">{vital.param}</span>
                      <span className={`font-bold text-lg ${vital.status === 'abnormal' ? 'text-red-700' : 'text-green-700'}`}>
                        {vital.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-3xl mr-3">🔍</span> Clinical Findings
                </h3>
                <ul className="space-y-4">
                  {slide.findings.map((finding, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-3 p-3 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <span className="text-medical-primary text-xl mt-1">•</span>
                      <span className="text-gray-700 text-lg">{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'differential':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-12">{slide.subtitle}</h2>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.diagnoses.map((dx, idx) => {
                const likelihoodColors = {
                  high: 'bg-red-100 border-red-500 text-red-800',
                  moderate: 'bg-yellow-100 border-yellow-500 text-yellow-800',
                  low: 'bg-green-100 border-green-500 text-green-800'
                };
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${
                      dx.likelihood === 'high' ? 'border-red-500' : dx.likelihood === 'moderate' ? 'border-yellow-500' : 'border-green-500'
                    } hover:shadow-xl transition-shadow cursor-pointer animate-slide-up`}
                    style={{ animationDelay: `${idx * 0.1}s` }}
                    onClick={() => revealItem(dx.key)}
                  >
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{dx.name}</h3>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${likelihoodColors[dx.likelihood]}`}>
                      {dx.likelihood.toUpperCase()} LIKELIHOOD
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'labs':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-8">{slide.subtitle}</h2>
            <div className="bg-white rounded-2xl shadow-2xl p-8 flex-1">
              <div className="grid grid-cols-1 gap-4">
                {slide.results.map((result, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between items-center p-5 rounded-lg border-l-4 ${
                      result.status === 'high' || result.status === 'low'
                        ? 'bg-red-50 border-red-500'
                        : result.status === 'pending'
                        ? 'bg-yellow-50 border-yellow-500'
                        : 'bg-green-50 border-green-500'
                    } animate-slide-up`}
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="flex-1">
                      <span className="font-bold text-gray-800 text-xl">{result.test}</span>
                      {result.range && <span className="text-gray-500 ml-3 text-sm">{result.range}</span>}
                    </div>
                    <span
                      className={`font-bold text-2xl ${
                        result.status === 'high' || result.status === 'low'
                          ? 'text-red-700'
                          : result.status === 'pending'
                          ? 'text-yellow-700'
                          : 'text-green-700'
                      }`}
                    >
                      {result.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'imaging':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-8">{slide.subtitle}</h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-gray-700 rounded-xl p-8 mb-6">
                    <svg className="w-64 h-64 mx-auto" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="200" height="200" fill="#1a1a1a"/>
                      <ellipse cx="100" cy="100" rx="70" ry="85" fill="#2a2a2a" opacity="0.6"/>
                      <ellipse cx="100" cy="100" rx="60" ry="75" fill="#3a3a3a" opacity="0.4"/>
                      <circle cx="120" cy="60" r="25" fill="#ff6b6b" opacity="0.7"/>
                      <circle cx="125" cy="55" r="12" fill="#ff4444" opacity="0.9"/>
                      <path d="M 80 50 Q 90 45 100 50 Q 110 55 120 50" stroke="#ff8888" strokeWidth="3" fill="none" opacity="0.6"/>
                      <circle cx="90" cy="80" r="8" fill="#ffaa88" opacity="0.5"/>
                      <circle cx="110" cy="90" r="6" fill="#ffaa88" opacity="0.5"/>
                      <line x1="60" y1="100" x2="140" y2="100" stroke="#444" strokeWidth="2" opacity="0.3"/>
                      <text x="100" y="190" textAnchor="middle" fill="#888" fontSize="12">R</text>
                      <text x="10" y="105" textAnchor="start" fill="#888" fontSize="12">PA VIEW</text>
                    </svg>
                  </div>
                  <p className="text-white text-sm opacity-75">Chest X-Ray - Posteroanterior View</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-3xl mr-3">🔬</span> Radiological Findings
                </h3>
                <ul className="space-y-5">
                  {slide.findings.map((finding, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border-l-4 border-medical-primary animate-slide-up"
                      style={{ animationDelay: `${idx * 0.15}s` }}
                    >
                      <span className="text-medical-accent text-2xl font-bold">→</span>
                      <span className="text-gray-800 text-lg font-medium">{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'ct-scan':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-8">{slide.subtitle}</h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-gray-700 rounded-xl p-8 mb-6">
                    <svg className="w-64 h-64 mx-auto" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="200" height="200" fill="#0a0a0a"/>
                      <circle cx="100" cy="100" r="80" fill="#1a1a1a" opacity="0.8"/>
                      <circle cx="100" cy="100" r="70" fill="#2a2a2a" opacity="0.6"/>
                      <ellipse cx="100" cy="100" rx="55" ry="65" fill="#3a3a3a" opacity="0.5"/>
                      <circle cx="115" cy="65" r="18" fill="none" stroke="#ff4444" strokeWidth="2" opacity="0.9"/>
                      <circle cx="118" cy="62" r="8" fill="#ff6b6b" opacity="0.8"/>
                      <circle cx="112" cy="68" r="6" fill="#ff6b6b" opacity="0.7"/>
                      <path d="M 85 70 L 90 75 L 95 72 L 100 78 L 105 74" stroke="#ff8888" strokeWidth="2" fill="none" opacity="0.6"/>
                      <circle cx="95" cy="85" r="5" fill="#ffaa88" opacity="0.6"/>
                      <circle cx="108" cy="88" r="4" fill="#ffaa88" opacity="0.6"/>
                      <circle cx="120" cy="80" r="4" fill="#ffaa88" opacity="0.5"/>
                      <path d="M 70 95 Q 75 90 80 95 Q 85 100 90 95" stroke="#ff9999" strokeWidth="1.5" fill="none" opacity="0.4"/>
                      <text x="100" y="190" textAnchor="middle" fill="#888" fontSize="10">AXIAL CT - LUNG WINDOW</text>
                    </svg>
                  </div>
                  <p className="text-white text-sm opacity-75">CT Chest - Axial View with Contrast</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-3xl mr-3">🔬</span> CT Findings
                </h3>
                <ul className="space-y-5">
                  {slide.findings.map((finding, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border-l-4 border-medical-secondary animate-slide-up"
                      style={{ animationDelay: `${idx * 0.15}s` }}
                    >
                      <span className="text-medical-accent text-2xl font-bold">→</span>
                      <span className="text-gray-800 text-lg font-medium">{finding}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                  <p className="text-yellow-800 font-semibold">⚠️ Radiologist's Note: Pattern highly consistent with active tuberculosis</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'microbiology':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-8">{slide.subtitle}</h2>
            <div className="bg-white rounded-2xl shadow-2xl p-8 flex-1">
              <div className="space-y-6">
                {slide.tests.map((test, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-xl border-l-4 ${
                      test.result.includes('Positive') || test.result.includes('Detected')
                        ? 'bg-red-50 border-red-500'
                        : test.result.includes('Pending')
                        ? 'bg-yellow-50 border-yellow-500'
                        : 'bg-green-50 border-green-500'
                    } animate-slide-up`}
                    style={{ animationDelay: `${idx * 0.15}s` }}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{test.test}</h3>
                        <p
                          className={`text-2xl font-bold ${
                            test.result.includes('Positive') || test.result.includes('Detected')
                              ? 'text-red-700'
                              : test.result.includes('Pending')
                              ? 'text-yellow-700'
                              : 'text-green-700'
                          }`}
                        >
                          {test.result}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold">
                          {test.day}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-red-100 border-2 border-red-500 rounded-xl">
                <p className="text-red-800 font-bold text-xl text-center">
                  🦠 Mycobacterium tuberculosis CONFIRMED
                </p>
              </div>
            </div>
          </div>
        );

      case 'diagnosis':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-red-500 to-red-700 text-white p-12">
            <div className="text-center space-y-8 animate-fade-in max-w-4xl">
              <h1 className="text-6xl font-bold mb-4">{slide.title}</h1>
              <div className="h-1 w-64 bg-white mx-auto rounded-full"></div>
              <h2 className="text-5xl font-bold mt-8 mb-4">{slide.diagnosis}</h2>
              <p className="text-2xl opacity-90 mb-8">{slide.subtitle}</p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mt-8">
                <ul className="space-y-4 text-left">
                  {slide.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start space-x-4 text-xl animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <span className="text-2xl">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'treatment':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-4">{slide.title}</h1>
            <h2 className="text-2xl text-gray-600 mb-8">{slide.subtitle}</h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="space-y-6">
                {slide.phases.map((phase, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-medical-success animate-slide-up" style={{ animationDelay: `${idx * 0.2}s` }}>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="text-3xl mr-3">💊</span> {phase.phase}
                    </h3>
                    <ul className="space-y-3">
                      {phase.drugs.map((drug, drugIdx) => (
                        <li key={drugIdx} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                          <span className="text-medical-success text-xl">✓</span>
                          <span className="text-gray-800 font-medium">{drug}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="text-3xl mr-3">📋</span> Monitoring & Follow-up
                </h3>
                <ul className="space-y-4">
                  {slide.monitoring.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border-l-4 border-medical-primary animate-slide-up"
                      style={{ animationDelay: `${idx * 0.15}s` }}
                    >
                      <span className="text-medical-primary text-2xl font-bold">→</span>
                      <span className="text-gray-800 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                  <p className="text-yellow-800 font-semibold">⚠️ Total Treatment Duration: 6 months</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'key-points':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
            <h1 className="text-5xl font-bold text-medical-primary mb-12">{slide.title}</h1>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.points.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-medical-secondary hover:shadow-xl transition-shadow animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <h3 className="text-xl font-bold text-medical-primary mb-3 flex items-center">
                    <span className="text-2xl mr-2">💡</span> {point.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{point.content}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'end':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-medical-success to-medical-primary text-white p-12">
            <div className="text-center space-y-8 animate-fade-in">
              <div className="text-8xl mb-8">🎓</div>
              <h1 className="text-6xl font-bold mb-4">{slide.title}</h1>
              <div className="h-1 w-48 bg-white mx-auto rounded-full"></div>
              <h2 className="text-3xl font-light">{slide.subtitle}</h2>
              <p className="text-xl opacity-90 mt-8">{slide.content}</p>
            </div>
          </div>
        );

      default:
        return <div>Slide not found</div>;
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-100">
      <div className="h-full flex flex-col">
        {/* Slide Content */}
        <div className="flex-1 relative overflow-hidden">
          {renderSlide()}
        </div>

        {/* Navigation Bar */}
        <div className="bg-gradient-to-r from-medical-primary to-medical-secondary text-white px-8 py-4 flex items-center justify-between shadow-lg flex-shrink-0">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentSlide === 0
                ? 'bg-gray-400 cursor-not-allowed opacity-50'
                : 'bg-white text-medical-primary hover:bg-gray-100 hover:shadow-lg'
            }`}
          >
            ← Previous
          </button>

          <div className="flex items-center space-x-4">
            <span className="text-lg font-semibold">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <div className="flex space-x-2">
              {slides.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentSlide === slides.length - 1
                ? 'bg-gray-400 cursor-not-allowed opacity-50'
                : 'bg-white text-medical-primary hover:bg-gray-100 hover:shadow-lg'
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
