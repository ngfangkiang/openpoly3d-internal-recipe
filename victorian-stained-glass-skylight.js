// Asset: victorian_stained_glass_skylight | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sub-Category: luminaire_signage (Victorian Decorative Architectural Ornament)
// Archetype: interactive_prop | rigClass: static_diorama | Shading: hybrid

export const meta = {
  id: 'victorian_stained_glass_skylight',
  name: 'Victorian Stained Glass Skylight',
  pack: 'victorian_gothic',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 1,
  placement: {
    surface: 'floor', // Mounted on ceiling/roof structure, modeled bottom-up for modular snapping
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['architecture', 'roof', 'skylight', 'glass', 'stained_glass', 'victorian', 'gothic', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the dome for finials, status effects or dust/light shaft particles',
    interior_socket: 'Center base under the glass dome for volumetric down-light casting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gothic_cathedral',
      options: ['gothic_cathedral', 'emerald_conservatory', 'amber_parlor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    domeSegments: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasSpireFinial: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gothic Cathedral Dome',
      values: { colorway: 'gothic_cathedral', accentColor: '', domeDiameter: 2.10, domeSegments: 12, hasSpireFinial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cozy Parlor Skylight',
      values: { colorway: 'amber_parlor', accentColor: '', domeDiameter: 1.60, domeSegments: 8, hasSpireFinial: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Conservatory Dome',
      values: { colorway: 'emerald_conservatory', accentColor: '', domeDiameter: 2.80, domeSegments: 16, hasSpireFinial: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Mystic Luminary Beacon',
      values: { colorway: 'gothic_cathedral', accentColor: '#FF3B6B', domeDiameter: 2.20, domeSegments: 12, hasSpireFinial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Octagonal Lantern',
      values: { colorway: 'emerald_conservatory', accentColor: '#00E5FF', domeDiameter: 1.90, domeSegments: 8, hasSpireFinial: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'victorian_clock_tower',
    'cathedral_stone_arch',
    'gothic_iron_fence_gate',
    'ornate_gas_lantern_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gothic_cathedral', 'emerald_conservatory', 'amber_parlor'], 'gothic_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeDiameter = clamp(options.domeDiameter, 1.60, 2.80, 2.10);
  const domeSegments = clamp(options.domeSegments, 8, 16, 12);
  const hasSpireFinial = options.hasSpireFinial !== undefined ? Boolean(options.hasSpireFinial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeDiameter, domeSegments, hasSpireFinial, nightMode, scale: scaleVal
  });

  // 60-30-10 Color Ratio Palette Definition
  const PALETTES = {
    gothic_cathedral: { iron: '#2D2D35', brass: '#D4A24C', glass: '#4A2ED6', glow: '#FF3B6B' }, // Royal violet & deep magenta
    emerald_conservatory: { iron: '#1F2921', brass: '#C5B358', glass: '#1B8A5A', glow: '#00E5FF' }, // Forest green & cyan
    amber_parlor: { iron: '#3E2723', brass: '#E5A93C', glass: '#D35400', glow: '#FF9E2C' }  // Amber, orange & golden glow
  };
  const pal = PALETTES[colorway] || PALETTES.gothic_cathedral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const domeRadius = (domeDiameter * 0.5) * S;
  const baseH = 0.22 * S;
  const domeH = 1.15 * S;
  const finialH = 0.45 * S;
  const L = strictLayout({ S, domeRadius, baseH, domeH, finialH });

  // PBR Roughness Ladder
  const matIron = makeMat('mat_glass_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_glass_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.94 });
  const matGlass = makeMat('mat_glass_panes', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const matGlow = makeMat('mat_glass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gothic_cathedral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glass_iron) matByName.mat_glass_iron.color.set(p.iron);
    if (matByName.mat_glass_brass) matByName.mat_glass_brass.color.set(p.brass);
    if (matByName.mat_glass_panes) matByName.mat_glass_panes.color.set(p.glass);
    if (matByName.mat_glass_glow) {
      matByName.mat_glass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_glass_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_glass_glow, gHex, 1.50);
    }
  });

  // Step 1: Base Octagonal/Circular Plinth Rim with Moldings
  const baseOuterR = L.domeRadius + 0.12 * S;
  const basePoints = [
    [0.0, 0.0],
    [baseOuterR, 0.0],
    [baseOuterR, L.baseH * 0.4],
    [L.domeRadius + 0.08 * S, L.baseH * 0.4],
    [L.domeRadius + 0.08 * S, L.baseH * 0.85],
    [L.domeRadius, L.baseH],
    [0.0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(basePoints, domeSegments));
  const baseMesh = markNamedPart(makeMesh('skylight_rim_base', baseGeo, matIron));
  baseMesh.position.set(0, 0, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Step 2: Main Faceted Stained Glass Dome Structure
  const segAngle = (Math.PI * 2) / domeSegments;
  const radInner = L.domeRadius;
  const hDome = L.domeH;

  const frameGeoGroup = new THREE.Group();
  const glassGeoGroup = new THREE.Group();

  // Build segmented gothic arched panels
  const ribsH = hDome + L.baseH;
  for (let i = 0; i < domeSegments; i++) {
    const a0 = i * segAngle;
    const a1 = (i + 1) * segAngle;
    const aMid = (a0 + a1) * 0.5;

    // Generate gothic rib profiles curving upward to a central lantern hub
    const ribPts = [];
    const steps = 6;
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      // Gothic arch drop curve
      const r_t = radInner * Math.cos(t * Math.PI * 0.5 * 0.88);
      const y_t = L.baseH + hDome * Math.sin(t * Math.PI * 0.5 * 0.94);
      ribPts.push(new THREE.Vector3(r_t * Math.cos(aMid), y_t, r_t * Math.sin(aMid)));
    }

    // Outer lead frame struts
    for (let j = 0; j < steps; j++) {
      const pA = ribPts[j];
      const pB = ribPts[j + 1];
      
      // Secondary radial glazing bars (gothic tracery)
      const strut = K.makeStrutBetween(
        `skylight_glazing_strut_${i}_${j}`,
        [pA.x, pA.y, pA.z],
        [pB.x, pB.y, pB.z],
        0.024 * S,
        matIron,
        { parent: frameGeoGroup }
      );

      // Inner lead frame trims
      if (j > 0 && j < steps) {
        // Transom bands connecting adjacent ribs
        const nextMid = aMid + segAngle;
        const next_t = radInner * Math.cos((j / steps) * Math.PI * 0.5 * 0.88);
        const next_y = L.baseH + hDome * Math.sin((j / steps) * Math.PI * 0.5 * 0.94);
        const pNext = new THREE.Vector3(next_t * Math.cos(nextMid), next_y, next_t * Math.sin(nextMid));

        K.makeStrutBetween(
          `skylight_glazing_transom_${i}_${j}`,
          [pA.x, pA.y, pA.z],
          [pNext.x, pNext.y, pNext.z],
          0.016 * S,
          matBrass,
          { parent: frameGeoGroup }
        );
      }
    }

    // Glazing stained glass panels
    const panelGeo = new THREE.BufferGeometry();
    const vertices = [];
    const nextMid = aMid + segAngle;

    for (let j = 0; j < steps; j++) {
      const t0 = j / steps;
      const t1 = (j + 1) / steps;

      const r0 = radInner * Math.cos(t0 * Math.PI * 0.5 * 0.88);
      const y0 = L.baseH + hDome * Math.sin(t0 * Math.PI * 0.5 * 0.94);

      const r1 = radInner * Math.cos(t1 * Math.PI * 0.5 * 0.88);
      const y1 = L.baseH + hDome * Math.sin(t1 * Math.PI * 0.5 * 0.94);

      // 4 points of the quad panel segment
      const v0 = new THREE.Vector3(r0 * Math.cos(aMid), y0, r0 * Math.sin(aMid));
      const v1 = new THREE.Vector3(r0 * Math.cos(nextMid), y0, r0 * Math.sin(nextMid));
      const v2 = new THREE.Vector3(r1 * Math.cos(nextMid), y1, r1 * Math.sin(nextMid));
      const v3 = new THREE.Vector3(r1 * Math.cos(aMid), y1, r1 * Math.sin(aMid));

      // Push triangles with double sided consideration
      vertices.push(v0.x, v0.y, v0.z, v1.x, v1.y, v1.z, v2.x, v2.y, v2.z);
      vertices.push(v0.x, v0.y, v0.z, v2.x, v2.y, v2.z, v3.x, v3.y, v3.z);
    }

    panelGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    panelGeo.computeVertexNormals();

    const glassMesh = makeMesh(`skylight_stained_glass_panel_${i}`, panelGeo, matGlass);
    glassGeoGroup.add(glassMesh);
  }
  animGroup.add(frameGeoGroup);
  animGroup.add(glassGeoGroup);

  // Step 3: Central Lantern Hub/Crowning Rose Ring
  const hubOuterR = L.domeRadius * 0.18;
  const hubH = 0.14 * S;
  const hubY = L.baseH + L.domeH;
  
  const hubPoints = [
    [0.0, 0.0],
    [hubOuterR + 0.02 * S, 0.0],
    [hubOuterR + 0.02 * S, hubH],
    [hubOuterR, hubH],
    [0.0, hubH]
  ];
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubPoints, domeSegments));
  const hubMesh = markNamedPart(makeMesh('skylight_lantern_hub', hubGeo, matBrass));
  hubMesh.position.set(0, hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // Step 4: Glowing Core/Relic (Focal Affordance & Ambient Emission under Hub)
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.16 * S, 0)));
  const coreMesh = makeMesh('skylight_emissive_relic', coreGeo, matGlow, false);
  coreMesh.position.set(0, hubY - 0.12 * S, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Step 5: Ornamental Spire Finial (Sub-structure feature)
  if (hasSpireFinial) {
    const finialPoints = [
      [0.0, 0.0],
      [0.025 * S, 0.0],
      [0.04 * S, L.finialH * 0.15],
      [0.018 * S, L.finialH * 0.35],
      [0.062 * S, L.finialH * 0.55], // Fleur-de-lis bulb
      [0.04 * S, L.finialH * 0.65],
      [0.01 * S, L.finialH * 0.95],
      [0.0, L.finialH]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialPoints, 8));
    const finialMesh = markNamedPart(makeMesh('skylight_spire_finial', finialGeo, matBrass));
    finialMesh.position.set(0, hubY + hubH - 0.01 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // Step 6: Decorative Cast Iron Filigree Accents along Base Octagon Corners
  const accentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.baseH * 0.8, 0.12 * S, 0.015 * S, 1, 2.5));
  for (let i = 0; i < domeSegments; i++) {
    const cornerAngle = i * segAngle;
    const filigree = makeMesh(`skylight_base_corner_filigree_${i}`, accentGeo, matBrass);
    filigree.position.set(
      (baseOuterR - 0.02 * S) * Math.cos(cornerAngle),
      L.baseH * 0.45,
      (baseOuterR - 0.02 * S) * Math.sin(cornerAngle)
    );
    filigree.rotation.y = -cornerAngle;
    animGroup.add(filigree);
  }
  accentGeo.dispose();

  // Step 7: Decal Crest (Vignette Badge on the Base Front face)
  const matCrestDecal = makeCanvasDecal('mat_stained_glass_front_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    // Simple gothic clover leaf silhouette
    ctx2d.arc(w * 0.5, h * 0.35, 14, 0, Math.PI * 2);
    ctx2d.arc(w * 0.38, h * 0.6, 14, 0, Math.PI * 2);
    ctx2d.arc(w * 0.62, h * 0.6, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.35, metalness: 0.28 });

  mountSurfaceDecal('skylight_front_crest', baseMesh, matCrestDecal, [0.32 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Architectural Sockets & Collision Bounds
  addSocket('interior_socket', animGroup, [0, L.baseH + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  
  addSocket('top_stack', animGroup, [0, hubY + hubH + (hasSpireFinial ? L.finialH : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stained_glass_skylight',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}