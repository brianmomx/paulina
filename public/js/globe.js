/* =====================================================
   GLOBE.JS — Interactive Earth Globe (Globe.gl)
   Datos actualizados: CV Paulina Cano
   ===================================================== */
   document.addEventListener("DOMContentLoaded", function () {
    'use strict';
  
    const container = document.getElementById('globeViz');
    if (!container) return;
  
    // ── SVGs PARA ÍCONOS ──────────────────────
    const ICONS = {
      book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
      work: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
      music: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
      medical: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>'
    };
  
    // ── DATOS EXTRAÍDOS DEL CV ───────────────────────
    const LOCATIONS = [
      {
        id: 'tijuana', name: 'Tijuana', country: 'Baja California, México', lat: 32.5149, lng: -117.0382,
        desc: 'Sede de formación inicial en Psicología y desarrollo musical.',
        details: [
          { icon: ICONS.book, label: 'Formación', value: 'Licenciatura en Psicología (UABC)' },
          { icon: ICONS.medical, label: 'Práctica Clínica', value: 'Voluntaria en Psicología (Cruz Roja Mexicana)' },
          { icon: ICONS.music, label: 'Arte', value: 'Violonchelista (Sinfónica Juvenil de Tijuana)' }
        ]
      },
      {
        id: 'cdmx', name: 'Ciudad de México', country: 'México', lat: 19.4326, lng: -99.1332,
        desc: 'Centro de especialización en Musicoterapia Clínica y formación académica.',
        details: [
          { icon: ICONS.book, label: 'Especialización', value: 'Diplomados en MT Clínica y Hospitalaria (CMM / Univ. Panamericana)' },
          { icon: ICONS.work, label: 'Rol Profesional', value: 'Musicoterapeuta Adjunta y CM (Centro Mexicano de Musicoterapia)' },
          { icon: ICONS.medical, label: 'Intervención', value: 'Prácticas en UNAM, Clínica Afasia y Spectrum Therapy Center' }
        ]
      },
      {
        id: 'barcelona', name: 'Barcelona', country: 'España', lat: 41.3851, lng: 2.1734,
        desc: 'Prácticas profesionales internacionales en el ámbito clínico y hospitalario.',
        details: [
          { icon: ICONS.medical, label: 'Prácticas Supervisadas', value: 'Hospital del Mar e Institut Català de Musicoterapia' },
          { icon: ICONS.book, label: 'Vinculación', value: 'Universitat de Barcelona' }
        ]
      },
      {
        id: 'salamanca', name: 'Salamanca', country: 'España', lat: 40.9701, lng: -5.6635,
        desc: 'Desarrollo de prácticas clínicas en el extranjero.',
        details: [
          { icon: ICONS.medical, label: 'Institución', value: 'Prácticas en Afibrosal' }
        ]
      },
      {
        id: 'veracruz', name: 'Veracruz', country: 'México', lat: 19.1738, lng: -96.1342,
        desc: 'Ampliación de enfoques terapéuticos.',
        details: [
          { icon: ICONS.book, label: 'Diplomado', value: 'Musicoterapia Multidisciplinaria (Centro de estudios musicales contemporáneos)' }
        ]
      },
      {
        id: 'sandiego', name: 'San Diego', country: 'California, Estados Unidos', lat: 36.900, lng: -119.0000,
        desc: 'Acreditación de idioma internacional.',
        details: [
          { icon: ICONS.book, label: 'Certificación', value: 'Inglés avanzado (SDSU LEADERS - CEFR: C1) en San Diego State University' }
        ]
      },
      {
        id: 'uruguay', name: 'Montevideo', country: 'Uruguay', lat: -34.9011, lng: -56.1645,
        desc: 'Educación continua a distancia enfocada en geriatría.',
        details: [
          { icon: ICONS.book, label: 'Especialización', value: 'Evaluación musicoterapéutica en Adultos Mayores (Musicoterapia Successo Uruguay)' }
        ]
      }
    ];
  
    // ── RUTAS (Visualizando la trayectoria de Tijuana hacia el mundo) ──
    const ROUTES = [
      ['tijuana', 'sandiego'],
      ['tijuana', 'cdmx'],
      ['cdmx', 'veracruz'],
      ['cdmx', 'barcelona'],
      ['barcelona', 'salamanca'],
      ['cdmx', 'uruguay']
    ];
  
    const connections = ROUTES.map(([aId, bId]) => {
      const a = LOCATIONS.find(l => l.id === aId);
      const b = LOCATIONS.find(l => l.id === bId);
      return {
        startLat: a.lat, startLng: a.lng, endLat: b.lat, endLng: b.lng,
        color: ['rgba(255,255,255,0.1)', 'rgba(183, 123, 255, 0.8)']
      };
    });
  
    // ── LÓGICA DEL MODAL Y TOOLTIP ──
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');
  
    function openModal(loc) {
      document.getElementById('modalCountry').textContent = loc.country;
      document.getElementById('modalTitle').textContent = loc.name;
      document.getElementById('modalDesc').textContent = loc.desc;
      
      document.getElementById('modalDetails').innerHTML = (loc.details || []).map(d => `
        <div style="background:rgba(255,255,255,0.05); padding:10px; margin-bottom:10px; border-radius:8px; display:flex; gap:12px; align-items:center;">
            <span style="color:#c9a84c;">${d.icon}</span>
            <div>
              <small style="color:#c9a84c; display:block; text-transform:uppercase; font-size:0.7em; margin-bottom:2px;">${d.label}</small>
              <span style="color:#fff; font-size:0.85em;">${d.value}</span>
            </div>
        </div>`).join('');
        
      overlay.classList.add('is-open');
    }
  
    if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.remove('is-open'));
  
    // ── INICIALIZACIÓN DEL GLOBO ──
    const world = Globe()(container)
      .width(600)
      .height(600)
      .globeImageUrl('assets/earth.jpg')
      .bumpImageUrl('assets/bump.png')
      .backgroundColor('rgba(0,0,0,0)') 
      .arcsData(connections)
      .arcColor('color')
      .arcDashLength(0.4)
      .arcDashGap(0.2)
      .arcDashAnimateTime(2000)
      .htmlElementsData(LOCATIONS)
      .htmlElement(d => {
        const el = document.createElement('div');
        el.className = 'custom-marker';
        
        // Tooltip flotante con ciudad y país
        el.innerHTML = `
          <div class="marker-tooltip">
            <strong>${d.name}</strong>
            <span>${d.country}</span>
          </div>
        `;

        el.onpointerdown = (e) => {
            e.stopPropagation();
            world.controls().autoRotate = false;
            openModal(d);
        };
        el.onclick = (e) => {
            e.stopPropagation();
            world.controls().autoRotate = false;
            openModal(d);
        };

        return el;
      });
  
    world.controls().enableZoom = false;
    world.controls().autoRotate = true;
    world.controls().autoRotateSpeed = 0.5;
    
    // Enfocamos la vista inicial hacia México (Tijuana/CDMX)
    world.pointOfView({ lat: 25, lng: -95, altitude: 2.2 }, 1000);
  
    // ── ESTRELLAS DE FONDO ──
    const starsContainer = document.getElementById('stars');
    if (starsContainer) {
      for (let i = 0; i < 150; i++) {
        const el = document.createElement('div');
        const sz = Math.random() * 2;
        el.style.cssText = `position:absolute; width:${sz}px; height:${sz}px; border-radius:50%; background:rgba(200,220,255,${0.2+Math.random()*0.6}); left:${Math.random()*100}%; top:${Math.random()*100}%; animation:starTwinkle ${2+Math.random()*5}s infinite alternate;`;
        starsContainer.appendChild(el);
      }
    }
  });