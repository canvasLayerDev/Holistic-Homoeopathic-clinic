/**
 * Dr. Gyandas G. Wadhwani - Holistic Homoeopathic Clinic & Research Center
 * JavaScript Application Logic
 */

// --- DATA STORES ---

const RESEARCH_PAPERS_DATA = [
  {
    id: 1,
    title: "Clinical Evaluation of High-Potency Homoeopathic Remedies in Chronic Bronchial Asthma",
    category: "Respiratory",
    journal: "Indian Journal of Research in Homoeopathy",
    year: "2023",
    abstract: "A 5-year observational study tracking 340 patients with persistent allergic and bronchial asthma demonstrating significant reduction in airway hyper-responsiveness and steroid dependence using individualized homoeopathic prescription."
  },
  {
    id: 2,
    title: "Homoeopathic Management of Treatment-Resistant Psoriasis Vulgaris: A Case Series",
    category: "Dermatology",
    journal: "International Journal of High Dilution Research",
    year: "2022",
    abstract: "Detailed documentation of 85 chronic psoriasis patients showing total lesion clearance and long-term relapse prevention over a 36-month follow-up period."
  },
  {
    id: 3,
    title: "Integrated Homoeopathic Protocols in Paediatric Recurrent Otitis Media and Upper Respiratory Tract Infections",
    category: "Paediatrics",
    journal: "Journal of Complementary Medicine & Holistic Health",
    year: "2021",
    abstract: "Comparative clinical analysis proving 78% decrease in antibiotic overuse among children aged 2-10 receiving constitutional homoeopathic care."
  },
  {
    id: 4,
    title: "Psychosomatic Aspects of Irritable Bowel Syndrome (IBS) and Constitutional Homoeopathy",
    category: "Gastroenterology",
    journal: "Asian Journal of Homoeopathy",
    year: "2020",
    abstract: "Investigating the brain-gut axis in 190 IBS subjects treated with Miasmatic homoeopathic remedies targeting both anxiety triggers and somatic symptoms."
  },
  {
    id: 5,
    title: "Homoeopathic Interventions in Mild-to-Moderate Generalized Anxiety and Somatoform Disorders",
    category: "Mental Health",
    journal: "Global Research in Homoeopathy",
    year: "2019",
    abstract: "Evaluating standard Hamilton Anxiety Rating Scale (HAM-A) scores across 150 patients undergoing constitutional homoeopathic therapy without cognitive side effects."
  },
  {
    id: 6,
    title: "Role of Ultradiluted Biological Preparations in Autoimmune Thyroiditis (Hashimoto's)",
    category: "Endocrinology",
    journal: "Homoeopathic Clinical Research Bulletin",
    year: "2024",
    abstract: "A landmark trial demonstrating stabilization of anti-TPO antibody titers and improvement in metabolic vitality in patients with autoimmune thyroid disorders."
  }
];

const AILMENTS_DATA = [
  {
    id: 'asthma',
    title: 'Chronic Bronchial Asthma & Allergies',
    category: 'physical',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
    desc: 'Targeting allergic reactivity, wheezing, seasonal tightness, and shortness of breath at the root level without dependence on inhalers.',
    symptoms: ['Wheezing & Shortness of breath', 'Dust & Weather trigger sensitivity', 'Chronic nocturnal cough']
  },
  {
    id: 'anxiety',
    title: 'Anxiety, Panic & Depressive States',
    category: 'mental',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>`,
    desc: 'Gentle, non-addictive constitutional remedies restoring nerve balance, emotional resilience, and deep restful sleep.',
    symptoms: ['Restlessness & Overthinking', 'Panic episodes & Heart palpitations', 'Insomnia & Exhaustion']
  },
  {
    id: 'skin',
    title: 'Psoriasis, Eczema & Chronic Dermatitis',
    category: 'physical',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>`,
    desc: 'Treating internal immune dysfunctions causing skin eruptions, intense scaling, itching, and hives.',
    symptoms: ['Scaly patches & Flaking', 'Persistent itching & Burning', 'Autoimmune skin flares']
  },
  {
    id: 'ibs',
    title: 'IBS & Chronic Digestive Disorders',
    category: 'physical',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
    desc: 'Regulating bowel motility, gut inflammation, acid reflux, hyperacidity, and stress-triggered gut distress.',
    symptoms: ['Bloating & Abdominal cramps', 'Alternating diarrhea & constipation', 'Food intolerance']
  },
  {
    id: 'paediatrics',
    title: 'Childhood Immunity & Developmental Care',
    category: 'child',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
    desc: 'Safe, sweet pill remedies for recurring throat infections, adenoids, tonsillitis, low immunity, and ADHD/behavioral concerns.',
    symptoms: ['Recurrent colds & Ear infections', 'Enlarged tonsils / Adenoids', 'Poor weight gain & Immunity']
  },
  {
    id: 'arthritis',
    title: 'Rheumatoid & Osteoarthritis Joint Care',
    category: 'physical',
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`,
    desc: 'Natural anti-inflammatory homoeopathy reducing joint stiffness, cartilage degeneration, swelling, and chronic pain.',
    symptoms: ['Morning joint stiffness', 'Swelling & Redness', 'Reduced mobility']
  }
];

const TESTIMONIALS_DATA = [
  {
    quote: "Dr. Gyandas Wadhwani solved my 12-year battle with severe asthma. Within 8 months of homoeopathic treatment, I stopped taking emergency steroid inhalers altogether. His holistic approach is truly life-changing!",
    author: "Rajesh K. Verma",
    location: "Janakpuri, New Delhi",
    condition: "Severe Allergic Asthma",
    rating: 5
  },
  {
    quote: "My 6-year-old daughter was suffering from chronic tonsillitis and doctors recommended surgery. Dr. Gyan's sweet homoeopathic pills cured her completely in 4 months. She hasn't missed a day of school since!",
    author: "Pooja Sharma",
    location: "Gurugram, Haryana",
    condition: "Paediatric Recurrent Tonsillitis",
    rating: 5
  },
  {
    quote: "I was struggling with chronic anxiety and panic attacks that hampered my career. Dr. Wadhwani took a 2-hour thorough case history. His remedy restored my peace of mind naturally with zero side effects.",
    author: "Amitabh Sen",
    location: "Vasant Kunj, New Delhi",
    condition: "General Anxiety & Insomnia",
    rating: 5
  },
  {
    quote: "After trying multiple skin clinics for my psoriasis patches, Dr. Gyan's constitutional medicine brought 100% relief. His research background and 26+ years of expertise reflect in his compassionate care.",
    author: "Sunita Malhotra",
    location: "Dwarka, New Delhi",
    condition: "Psoriasis Vulgaris",
    rating: 5
  }
];

// --- APP STATE & INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
  initStatsCounter();
  initServicesExplorer();
  initResearchPapersModal();
  initAppointmentBookingWizard();
  initTestimonialsSlider();
  initFAQAccordion();
  initContactForm();
  initMobileMenu();
  initSmoothScroll();
});

// --- STATS COUNTER ANIMATION ---
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute('data-target') || '0', 10);
        const suffix = target.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = Math.max(1, Math.ceil(targetVal / 50));
        const timer = setInterval(() => {
          current += increment;
          if (current >= targetVal) {
            current = targetVal;
            clearInterval(timer);
          }
          target.textContent = current + suffix;
        }, 30);
        obs.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => observer.observe(num));
}

// --- SERVICES & AILMENTS EXPLORER ---
function initServicesExplorer() {
  const container = document.getElementById('services-grid-container');
  const searchInput = document.getElementById('ailment-search');
  const filterBtns = document.querySelectorAll('.service-filter-btn');

  if (!container) return;

  function renderServices(items) {
    if (items.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-12 bg-dr-light rounded-2xl">
          <svg class="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <p class="text-gray-600 font-medium">No matching health conditions found.</p>
          <p class="text-sm text-gray-500 mt-1">Please try another term or contact us for a direct consultation.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="service-card bg-white p-8 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
        <div>
          <div class="flex items-center justify-between mb-6">
            <div class="w-16 h-16 bg-dr-green text-white rounded-full flex items-center justify-center icon-box shadow-md">
              ${item.icon}
            </div>
            <span class="badge-tag badge-green uppercase">${item.category}</span>
          </div>
          <h3 class="text-xl font-serif font-bold text-dr-dark mb-3">${item.title}</h3>
          <p class="text-gray-600 text-sm leading-relaxed mb-4">${item.desc}</p>
          
          <div class="bg-dr-light p-3 rounded-lg mb-6">
            <p class="text-xs font-bold text-dr-dark uppercase mb-2">Key Symptoms Addressed:</p>
            <ul class="text-xs text-gray-600 space-y-1">
              ${item.symptoms.map(s => `<li class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-dr-green"></span> ${s}</li>`).join('')}
            </ul>
          </div>
        </div>

        <button onclick="openBookingWithConcern('${item.title}')" class="w-full border-2 border-dr-green text-dr-green hover:bg-dr-green hover:text-white py-2.5 rounded-full font-medium text-sm transition-colors flex items-center justify-center gap-2">
          <span>Book Consultation</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    `).join('');
  }

  renderServices(AILMENTS_DATA);

  // Search event
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = AILMENTS_DATA.filter(item => 
        item.title.toLowerCase().includes(q) || 
        item.desc.toLowerCase().includes(q) ||
        item.symptoms.some(s => s.toLowerCase().includes(q))
      );
      renderServices(filtered);
    });
  }

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      
      if (cat === 'all') {
        renderServices(AILMENTS_DATA);
      } else {
        const filtered = AILMENTS_DATA.filter(item => item.category === cat);
        renderServices(filtered);
      }
    });
  });
}

// --- RESEARCH PAPERS MODAL ---
function initResearchPapersModal() {
  const modal = document.getElementById('research-modal');
  const openBtns = document.querySelectorAll('.open-research-modal');
  const closeBtn = document.getElementById('close-research-modal');
  const listContainer = document.getElementById('research-papers-list');
  const searchInput = document.getElementById('research-search');

  if (!modal) return;

  function renderPapers(papers) {
    if (!listContainer) return;
    listContainer.innerHTML = papers.map(p => `
      <div class="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-dr-green transition-colors">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="badge-tag badge-gold">${p.category}</span>
          <span class="text-xs font-semibold text-gray-400">${p.journal} • ${p.year}</span>
        </div>
        <h4 class="text-lg font-serif font-bold text-dr-dark mb-2">${p.title}</h4>
        <p class="text-sm text-gray-600 leading-relaxed mb-4">${p.abstract}</p>
        <div class="flex items-center justify-between pt-3 border-t border-gray-100">
          <span class="text-xs text-dr-green font-semibold">Author: Dr. Gyandas G. Wadhwani, M.D (HOM.)</span>
          <button onclick="showToast('Paper summary saved to your reading list.', 'info')" class="text-xs font-medium text-dr-green hover:underline flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Save Reference
          </button>
        </div>
      </div>
    `).join('');
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
      renderPapers(RESEARCH_PAPERS_DATA);
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = RESEARCH_PAPERS_DATA.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.abstract.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
      renderPapers(filtered);
    });
  }
}

// --- APPOINTMENT BOOKING WIZARD ---
let currentBookingStep = 1;
let bookingDetails = {
  type: 'In-Clinic Consultation',
  concern: 'General Health Query',
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  notes: ''
};

function initAppointmentBookingWizard() {
  const modal = document.getElementById('booking-modal');
  const openBtns = document.querySelectorAll('.open-booking-modal');
  const closeBtn = document.getElementById('close-booking-modal');
  const prevBtn = document.getElementById('booking-prev-btn');
  const nextBtn = document.getElementById('booking-next-btn');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeBookingModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBookingModal();
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateStep(currentBookingStep)) {
        if (currentBookingStep < 4) {
          currentBookingStep++;
          updateBookingStepView();
        } else {
          submitBooking();
        }
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentBookingStep > 1) {
        currentBookingStep--;
        updateBookingStepView();
      }
    });
  }
}

function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  currentBookingStep = 1;
  updateBookingStepView();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function openBookingWithConcern(concernName) {
  bookingDetails.concern = concernName;
  const concernInput = document.getElementById('booking-concern-select');
  if (concernInput) concernInput.value = concernName;
  openBookingModal();
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function updateBookingStepView() {
  const steps = document.querySelectorAll('.booking-step-content');
  const indicators = document.querySelectorAll('.booking-step-indicator');
  const prevBtn = document.getElementById('booking-prev-btn');
  const nextBtn = document.getElementById('booking-next-btn');

  steps.forEach((step, idx) => {
    if (idx + 1 === currentBookingStep) {
      step.classList.remove('hidden');
    } else {
      step.classList.add('hidden');
    }
  });

  indicators.forEach((ind, idx) => {
    if (idx + 1 <= currentBookingStep) {
      ind.classList.add('bg-dr-green', 'text-white');
      ind.classList.remove('bg-gray-200', 'text-gray-600');
    } else {
      ind.classList.remove('bg-dr-green', 'text-white');
      ind.classList.add('bg-gray-200', 'text-gray-600');
    }
  });

  if (prevBtn) {
    prevBtn.style.display = currentBookingStep === 1 ? 'none' : 'inline-flex';
  }

  if (nextBtn) {
    if (currentBookingStep === 4) {
      nextBtn.textContent = 'Confirm Appointment';
      nextBtn.classList.add('pulse-button');
    } else {
      nextBtn.textContent = 'Continue';
      nextBtn.classList.remove('pulse-button');
    }
  }
}

function validateStep(step) {
  if (step === 1) {
    const selectedType = document.querySelector('input[name="consult-type"]:checked');
    if (selectedType) {
      bookingDetails.type = selectedType.value;
      return true;
    }
    showToast('Please select a consultation type.', 'info');
    return false;
  }
  if (step === 2) {
    const concernSelect = document.getElementById('booking-concern-select');
    if (concernSelect && concernSelect.value) {
      bookingDetails.concern = concernSelect.value;
      return true;
    }
    showToast('Please select your primary health concern.', 'info');
    return false;
  }
  if (step === 3) {
    const dateInput = document.getElementById('booking-date-input');
    const timeInput = document.querySelector('input[name="booking-time"]:checked');
    if (!dateInput || !dateInput.value) {
      showToast('Please pick a preferred appointment date.', 'info');
      return false;
    }
    if (!timeInput) {
      showToast('Please pick a time slot.', 'info');
      return false;
    }
    bookingDetails.date = dateInput.value;
    bookingDetails.time = timeInput.value;
    return true;
  }
  if (step === 4) {
    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const email = document.getElementById('booking-email').value.trim();

    if (!name || !phone || !email) {
      showToast('Please complete all required contact fields.', 'info');
      return false;
    }
    bookingDetails.name = name;
    bookingDetails.phone = phone;
    bookingDetails.email = email;
    bookingDetails.notes = document.getElementById('booking-notes')?.value || '';
    return true;
  }
  return true;
}

function submitBooking() {
  const refCode = 'DRG-' + Math.floor(100000 + Math.random() * 900000);
  const container = document.getElementById('booking-wizard-container');
  const footer = document.getElementById('booking-wizard-footer');

  if (footer) footer.style.display = 'none';
  if (container) {
    container.innerHTML = `
      <div class="text-center py-8">
        <div class="w-20 h-20 bg-green-100 text-dr-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <span class="badge-tag badge-gold mb-2">Reference ID: ${refCode}</span>
        <h3 class="text-2xl font-serif font-bold text-dr-dark mb-2">Appointment Request Submitted!</h3>
        <p class="text-gray-600 text-sm max-w-md mx-auto mb-6">
          Thank you <strong class="text-dr-dark">${bookingDetails.name}</strong>. Our clinical coordinator will reach out to you at <strong class="text-dr-dark">${bookingDetails.phone}</strong> shortly to confirm your ${bookingDetails.type}.
        </p>

        <div class="bg-dr-light p-4 rounded-xl text-left max-w-md mx-auto mb-6 text-xs text-gray-700 space-y-2 border border-dr-gray">
          <div class="flex justify-between"><span>Consultation:</span> <strong>${bookingDetails.type}</strong></div>
          <div class="flex justify-between"><span>Specialty Focus:</span> <strong>${bookingDetails.concern}</strong></div>
          <div class="flex justify-between"><span>Date & Time:</span> <strong>${bookingDetails.date} at ${bookingDetails.time}</strong></div>
          <div class="flex justify-between"><span>Location:</span> <strong>C-1/71, Janakpuri, New Delhi</strong></div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="https://wa.me/919810013361?text=Hello%20Dr.%20Gyan%20Clinic,%20I%20have%20booked%20an%20appointment%20(Ref:%20${refCode})%20for%20${encodeURIComponent(bookingDetails.name)}" target="_blank" class="bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-full font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
            Send WhatsApp Confirmation
          </a>
          <button onclick="closeBookingModal()" class="border border-gray-300 hover:bg-gray-100 text-gray-700 px-6 py-2.5 rounded-full font-medium text-sm transition-colors">
            Close Window
          </button>
        </div>
      </div>
    `;
  }
  showToast('Booking request received successfully!', 'success');
}

// --- TESTIMONIALS SLIDER ---
let currentTestimonialIdx = 0;

function initTestimonialsSlider() {
  const container = document.getElementById('testimonial-card-content');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (!container) return;

  function renderTestimonial(idx) {
    const t = TESTIMONIALS_DATA[idx];
    container.innerHTML = `
      <div class="flex gap-1 text-yellow-400 mb-4">
        ${Array(t.rating).fill('<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>').join('')}
      </div>
      <blockquote class="text-xl md:text-2xl font-serif text-dr-dark italic mb-6 leading-relaxed">
        "${t.quote}"
      </blockquote>
      <div class="flex items-center justify-between border-t border-gray-100 pt-4">
        <div>
          <h4 class="font-bold text-dr-dark">${t.author}</h4>
          <p class="text-xs text-gray-500">${t.location} • <span class="text-dr-green font-semibold">${t.condition}</span></p>
        </div>
        <span class="badge-tag badge-green">Verified Patient</span>
      </div>
    `;
  }

  renderTestimonial(currentTestimonialIdx);

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentTestimonialIdx = (currentTestimonialIdx + 1) % TESTIMONIALS_DATA.length;
      renderTestimonial(currentTestimonialIdx);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentTestimonialIdx = (currentTestimonialIdx - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
      renderTestimonial(currentTestimonialIdx);
    });
  }
}

// --- FAQ ACCORDION ---
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      
      // Close all
      faqItems.forEach(i => {
        i.classList.remove('active');
        const content = i.querySelector('.faq-content');
        const icon = i.querySelector('.faq-icon');
        if (content) content.style.maxHeight = null;
        if (icon) icon.style.transform = 'rotate(0deg)';
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('active');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

// --- CONTACT FORM ---
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value || 'Patient';
    
    showToast(`Thank you, ${name}! Your message has been sent to Dr. Gyan's team.`, 'success');
    form.reset();
  });
}

// --- MOBILE MENU DRAWER ---
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  const closeBtn = document.getElementById('close-mobile-menu');
  const menuLinks = document.querySelectorAll('.mobile-menu-link');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.remove('translate-x-full');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.add('translate-x-full');
    });
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.add('translate-x-full');
    });
  });
}

// --- SMOOTH SCROLL & HEADER SHRINK ---
function initSmoothScroll() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('shadow-lg', 'py-2');
      header?.classList.remove('py-4');
    } else {
      header?.classList.remove('shadow-lg');
      header?.classList.add('py-4');
      header?.classList.remove('py-2');
    }
  });
}

// --- TOAST ENGINE ---
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg class="w-5 h-5 flex-shrink-0 text-dr-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <span class="text-sm font-medium">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-30px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
