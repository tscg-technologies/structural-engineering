/* ==========================================================================
   Structural Engineering — Fictional Demo Projects & Case Study Loader
   ========================================================================== */

(() => {
  "use strict";

  const DEMO_PROJECTS = {
    "project-01": {
      id: "project-01",
      code: "DEMO-PRJ-01",
      name: "Deccan Commercial Tower (Fictional Demo)",
      category: "Commercial Buildings",
      filterKey: "commercial",
      location: "Pune, Maharashtra (Illustrative Demo Location)",
      structuralSystem: "Reinforced Concrete Shear Wall Core + Post-Tensioned Flat Slabs",
      approxArea: "240,000 sq. ft. (Illustrative)",
      heightConfig: "2B + G + 18 Floors",
      image: "assets/images/Google_Flow_Images/engineering-project-01.webp",
      overview:
        "A fictional demonstration multi-storey office tower concept designed around open, column-free tenant floor plates and a central service core. The framing scheme balances lateral stiffness against floor-to-floor height efficiency.",
      designApproach:
        "A dual lateral load-resisting system combining a central RCC shear wall core with perimeter moment-resisting frames was conceptualized. Post-tensioned flat slab bands were evaluated to minimize structural slab depth and accommodate MEP routing.",
      considerations: [
        "Lateral drift and inter-storey deflection checks under wind and moderate seismic lateral demand concepts.",
        "Column-drop and transfer girder coordination over the double-height ground entrance lobby.",
        "Differential axial shortening assessment between central shear walls and perimeter columns.",
        "Raft-on-strata foundation concept coordinated with representative basaltic soil bearing assumptions."
      ],
      highlights: [
        "Clear 11.4 m perimeter-to-core structural span layout (illustrative).",
        "Centralized lateral core minimizing intrusive interior columns.",
        "Coordinated MEP sleeve zones integrated into general arrangement drawings.",
        "Constructability-oriented formwork repetition across typical office floors."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/engineering-project-01.webp",
          caption: "Tower Elevation & Lateral Core Schematic"
        },
        {
          src: "assets/images/Google_Flow_Images/structural-engineering-about.webp",
          caption: "3D Frame & Drift Envelope Study"
        },
        {
          src: "assets/images/Google_Flow_Images/foundation-design.webp",
          caption: "Mat Foundation & Core Transfer Concept"
        }
      ]
    },
    "project-02": {
      id: "project-02",
      code: "DEMO-PRJ-02",
      name: "Western Logistics & Warehousing Hub (Fictional Demo)",
      category: "Warehouses & Steel Structures",
      filterKey: "industrial",
      location: "Bhiwandi Corridor, Maharashtra (Illustrative Demo Location)",
      structuralSystem: "Tapered Built-Up Steel Portal Frames with Jack-Beam Bays",
      approxArea: "185,000 sq. ft. (Illustrative)",
      heightConfig: "Single-Storey High-Bay (12.5 m Clear Eave)",
      image: "assets/images/Google_Flow_Images/engineering-project-02.webp",
      overview:
        "A fictional demonstration logistics facility requiring wide, unobstructed racking aisles and heavy forklift floor slabs. The structural system focuses on rapid steel erection and reduced foundation loads.",
      designApproach:
        "Multi-span tapered I-section portal frames spaced at 8.0 m bays were modelled to optimize steel tonnage while supporting roof solar-panel dead load provisions and wind uplift resistance.",
      considerations: [
        "Wind uplift, internal pressure coefficients, and long-span purlin stability analysis.",
        "Jointed industrial slab-on-grade thickness and dowel detailing for heavy racking point loads.",
        "Expansion joint placement and longitudinal roof/wall bracing continuity.",
        "Isolated pad footings with tie beams proportioned for variable fill depth."
      ],
      highlights: [
        "32 m clear transverse bay spacing for high-density pallet racking (illustrative).",
        "Pre-engineered tapered haunch geometry reducing peak bending demand.",
        "Dedicated loading dock canopy framing integrated with main columns.",
        "Bolt-ready connection schedules structured for shop fabrication."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/engineering-project-02.webp",
          caption: "Portal Frame Transverse Section"
        },
        {
          src: "assets/images/Google_Flow_Images/warehouse-structure.webp",
          caption: "Long-Span Rafter & Purlin Layout"
        },
        {
          src: "assets/images/Google_Flow_Images/steel-framework.webp",
          caption: "Haunch & Base Plate Connection Detail"
        }
      ]
    },
    "project-03": {
      id: "project-03",
      code: "DEMO-PRJ-03",
      name: "Kaveri Residential Heights (Fictional Demo)",
      category: "Residential Buildings",
      filterKey: "residential",
      location: "Bengaluru, Karnataka (Illustrative Demo Location)",
      structuralSystem: "RCC Structural Wall System with Coupled Corridor Beams",
      approxArea: "310,000 sq. ft. (Illustrative)",
      heightConfig: "2B + Stilt + 22 Floors",
      image: "assets/images/Google_Flow_Images/residential-structure.webp",
      overview:
        "A fictional demonstration high-density residential twin-tower concept engineered for repetitive modular construction, acoustic privacy, and clean architectural room layouts without protruding beam drops.",
      designApproach:
        "An all-wall and flat-plate concrete structural system was adopted to eliminate down-stand beams inside apartments, allowing modular aluminium formwork cycles and uniform wall alignment from stilt to terrace.",
      considerations: [
        "Stilt-level podium transfer planning for basement vehicular turning radii.",
        "Ductile detailing provisions at wall boundary elements and coupling beams.",
        "Basement retaining wall design with hydrostatic uplift drainage considerations.",
        "Crack-width and long-term deflection checks on cantilevered balcony slabs."
      ],
      highlights: [
        "Beam-free apartment ceilings supporting flexible interior partitions.",
        "Standardized wall thicknesses optimized across lower and upper tiers.",
        "Coordinated sunken slab zones for wet areas without structural offsets.",
        "Piled-raft foundation concept tailored for layered residual soil profile."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/residential-structure.webp",
          caption: "Shear Wall & Floor Plate Framing"
        },
        {
          src: "assets/images/Google_Flow_Images/concrete-structure.webp",
          caption: "Vertical Wall Continuity Schematic"
        },
        {
          src: "assets/images/Google_Flow_Images/engineering-blueprint.webp",
          caption: "General Arrangement & Rebar Schedule"
        }
      ]
    },
    "project-04": {
      id: "project-04",
      code: "DEMO-PRJ-04",
      name: "Sabarmati Institutional Atrium Block (Fictional Demo)",
      category: "Institutional Buildings",
      filterKey: "institutional",
      location: "Ahmedabad, Gujarat (Illustrative Demo Location)",
      structuralSystem: "RCC Substructure + Long-Span Tubular Steel Roof Truss",
      approxArea: "115,000 sq. ft. (Illustrative)",
      heightConfig: "G + 4 Academic Wings & Central Atrium",
      image: "assets/images/Google_Flow_Images/engineering-project-04.webp",
      overview:
        "A fictional demonstration academic and research building featuring a sunlit central assembly atrium spanned by exposed structural steel trusses seated on reinforced concrete pier columns.",
      designApproach:
        "The hybrid structural strategy pairs stiffer RCC framing in the laboratory wings with lightweight hollow-section steel Warren trusses over the 26 m central atrium, decoupling thermal movement via sliding bearings.",
      considerations: [
        "Seismic zone lateral force distribution across wings with torsional irregularity checks.",
        "Vibration and floor serviceability evaluation for sensitive laboratory benches.",
        "Thermal expansion movement at steel-to-concrete truss bearing seats.",
        "Exposed steel weld-geometry and aesthetic gusset detailing coordination."
      ],
      highlights: [
        "26 m column-free central skylight truss with clean hollow-section nodes.",
        "Vibration-controlled floor framing in instrumentation lab zones.",
        "Seismic separation joints isolating irregular wing intersections.",
        "Clear construction sequence documentation for steel truss hoisting."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/engineering-project-04.webp",
          caption: "Atrium Tubular Truss Elevation"
        },
        {
          src: "assets/images/Google_Flow_Images/steel-structure.webp",
          caption: "Steel Truss Node & Bracing Study"
        },
        {
          src: "assets/images/Google_Flow_Images/structural-analysis.webp",
          caption: "Load Envelope & Deflection Plot"
        }
      ]
    },
    "project-05": {
      id: "project-05",
      code: "DEMO-PRJ-05",
      name: "Noida Heavy Fabrication Plant (Fictional Demo)",
      category: "Industrial Structures",
      filterKey: "industrial",
      location: "Greater Noida, Uttar Pradesh (Illustrative Demo Location)",
      structuralSystem: "Double-Stepped Steel Crane Columns with Lattice Roof Trusses",
      approxArea: "140,000 sq. ft. (Illustrative)",
      heightConfig: "16 m Industrial Bay with 20T EOT Crane Provision",
      image: "assets/images/Google_Flow_Images/industrial-structure.webp",
      overview:
        "A fictional demonstration heavy manufacturing hall designed to accommodate overhead EOT crane operations, dynamic braking forces, and deep equipment foundations.",
      designApproach:
        "Built-up stepped steel columns support crane runway girders independently from upper roof trusses. Longitudinal surge bracing transfers crane braking forces cleanly to pedestal foundations.",
      considerations: [
        "Dynamic impact, lateral surge, and fatigue checks on EOT crane runway girders.",
        "Differential settlement control between crane columns and machine pits.",
        "Wind bracing and sway stability across tall industrial side bays.",
        "Anchor bolt layout precision and base-plate shear key detailing."
      ],
      highlights: [
        "Dual-bay crane girder arrangement engineered for synchronized material handling.",
        "Dedicated isolation joints around heavy machinery foundation blocks.",
        "Serviceable steel walkways and maintenance platform framing.",
        "Detailed fabrication drawings for stepped column splices."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/industrial-structure.webp",
          caption: "Stepped Crane Column & Truss Bay"
        },
        {
          src: "assets/images/Google_Flow_Images/steel-framework.webp",
          caption: "Lateral Surge Bracing Detail"
        },
        {
          src: "assets/images/Google_Flow_Images/construction-support.webp",
          caption: "Erection Sequence & Anchor Check"
        }
      ]
    },
    "project-06": {
      id: "project-06",
      code: "DEMO-PRJ-06",
      name: "Chennai Heritage Annex Audit & Retrofit (Fictional Demo)",
      category: "Assessment & Retrofitting",
      filterKey: "commercial",
      location: "Chennai, Tamil Nadu (Illustrative Demo Location)",
      structuralSystem: "Existing RCC Frame Strengthened with RC Jacketing & Steel Braces",
      approxArea: "68,000 sq. ft. (Illustrative)",
      heightConfig: "G + 5 Existing Commercial Structure",
      image: "assets/images/Google_Flow_Images/structural-retrofitting.webp",
      overview:
        "A fictional demonstration structural assessment and strengthening case study for an ageing commercial annex undergoing change-of-use and rooftop MEP equipment upgrades.",
      designApproach:
        "Following systematic visual distress mapping and illustrative non-destructive testing reviews, targeted column RC jacketing and supplemental steel bracing bays were designed to restore axial and lateral capacity margins.",
      considerations: [
        "Coastal chloride exposure assessment and spalled cover rehabilitation detailing.",
        "Load-path verification for added rooftop HVAC chillers and generator skids.",
        "Phased propping and shoring sequence to allow continued partial occupancy.",
        "Foundation footing underpinning checks under increased gravity loads."
      ],
      highlights: [
        "Non-intrusive strengthening concentrated around perimeter stair and lift bays.",
        "Clear structural distress classification and priority repair matrix.",
        "Detailed dowel-anchoring and shear-connector specifications for jacketing.",
        "Coordinated sequencing drawings for safe phased execution."
      ],
      gallery: [
        {
          src: "assets/images/Google_Flow_Images/structural-retrofitting.webp",
          caption: "Column Jacketing & Strengthening Detail"
        },
        {
          src: "assets/images/Google_Flow_Images/structural-audit.webp",
          caption: "Condition Survey & Distress Mapping"
        },
        {
          src: "assets/images/Google_Flow_Images/hero-structural-engineering%20(1).webp",
          caption: "Supplemental Bracing Bay Concept"
        }
      ]
    }
  };

  const initProjectFilters = () => {
    const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
    const projectCards = document.querySelectorAll(".project-card[data-category]");
    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        projectCards.forEach((card) => {
          const cat = card.dataset.category;
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "flex" : "none";
        });
      });
    });
  };

  const initProjectDetailsPage = () => {
    const detailRoot = document.getElementById("project-details-root");
    if (!detailRoot) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id") || "project-01";
    const renderProject = (projectId) => {
      const data = DEMO_PROJECTS[projectId] || DEMO_PROJECTS["project-01"];

      document.title = `${data.name} | Structural Engineering`;

      const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
      };

      setText("pd-code", data.code);
      setText("pd-title", data.name);
      setText("pd-category-pill", data.category);
      setText("pd-overview", data.overview);
      setText("pd-design-approach", data.designApproach);
      setText("pd-spec-category", data.category);
      setText("pd-spec-system", data.structuralSystem);
      setText("pd-spec-location", data.location);
      setText("pd-spec-area", data.approxArea);
      setText("pd-spec-height", data.heightConfig);

      const mainImg = document.getElementById("pd-main-image");
      if (mainImg) {
        mainImg.src = data.image;
        mainImg.alt = `${data.name} structural engineering diagram`;
      }

      const considerationsEl = document.getElementById("pd-considerations");
      if (considerationsEl) {
        considerationsEl.innerHTML = data.considerations
          .map((item) => `<li>${item}</li>`)
          .join("");
      }

      const highlightsEl = document.getElementById("pd-highlights");
      if (highlightsEl) {
        highlightsEl.innerHTML = data.highlights
          .map(
            (item) =>
              `<div class="about-mini-box"><strong>Project Highlight</strong><span>${item}</span></div>`
          )
          .join("");
      }

      const galleryEl = document.getElementById("pd-gallery");
      if (galleryEl) {
        galleryEl.innerHTML = data.gallery
          .map(
            (g) => `
            <figure class="card" style="padding:0.75rem; margin:0;">
              <div class="media-frame">
                <img src="${g.src}" alt="${g.caption}">
              </div>
              <figcaption style="margin-top:0.65rem; font-size:0.85rem; color:var(--color-text-muted); font-weight:600;">
                ${g.caption}
              </figcaption>
            </figure>
          `
          )
          .join("");

      }

      document.querySelectorAll(".case-switch-btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.projectId === data.id);
      });
    };

    document.querySelectorAll(".case-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.projectId;
        renderProject(pid);
        const url = new URL(window.location.href);
        url.searchParams.set("id", pid);
        window.history.replaceState({}, "", url.toString());
      });
    });

    renderProject(requestedId);
  };

  document.addEventListener("DOMContentLoaded", () => {
    initProjectFilters();
    initProjectDetailsPage();
  });
})();
