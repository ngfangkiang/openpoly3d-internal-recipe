// Asset: dna_double_helix | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Clinical Lab Bio-Showcase

export const meta = {
  id: 'dna_double_helix',
  name: 'DNA Double Helix Model',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_display', 'customizable_colorway'],
  sceneTags: ['science', 'dna', 'helix', 'biology', 'genetics', 'lab', 'education', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top finial of the DNA helix for floating scientific callouts or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_bio',
      options: ['clinical_bio', 'neon_genomics', 'artisan_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    helixHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    basePairCount: {
      type: 'integer',
      group: 'structure',
      default: 10,
      min: 8,
      max: 14,
      step: 2
    },
    hasOrbitRing: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Bio Helix',
      values: { colorway: 'clinical_bio', accentColor: '', helixHeight: 1.10, basePairCount: 10, hasOrbitRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Model',
      values: { colorway: 'clinical_bio', accentColor: '', helixHeight: 0.85, basePairCount: 8, hasOrbitRing: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Genomic Strand',
      values: { colorway: 'neon_genomics', accentColor: '', helixHeight: 1.35, basePairCount: 14, hasOrbitRing: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Scan',
      values: { colorway: 'neon_genomics', accentColor: '#00E5FF', helixHeight: 1.15, basePairCount: 12, hasOrbitRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Museum Brass Helix',
      values: { colorway: 'artisan_brass', accentColor: '#FF9E2C', helixHeight: 1.00, basePairCount: 10, hasOrbitRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_microscope_showcase',
    'molecular_atom_model',
    'petri_dish_culture_kit',
    'holographic_cell_diagram'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_bio', 'neon_genomics', 'artisan_brass'], 'clinical_bio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const helixHeight = clamp(options.helixHeight, 0.85, 1.35, 1.10);
  const basePairCount = clampInt(options.basePairCount, 8, 14, 10);
  const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, helixHeight, basePairCount, hasOrbitRing, nightMode, scale: S
  });

  const PALETTES = {
    clinical_bio: {
      plinth: '#262D38',
      enamel: '#E6EDF5',
      metal: '#B8C4D0',
      strandA: '#2F6FD6',
      strandB: '#2E9E8F',
      baseAT: '#E85D5A',
      baseCG: '#F2B83B',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    neon_genomics: {
      plinth: '#1D2230',
      enamel: '#343D52',
      metal: '#8E9DB2',
      strandA: '#3B82F6',
      strandB: '#A855F7',
      baseAT: '#FF3B6B',
      baseCG: '#3FB950',
      glass: '#7AD7F0',
      glow: '#00E5FF'
    },
    artisan_brass: {
      plinth: '#2B231E',
      enamel: '#F0E6D6',
      metal: '#D4A24C',
      strandA: '#9C6B3F',
      strandB: '#3B6E5C',
      baseAT: '#C93B4B',
      baseCG: '#E2A83B',
      glass: '#C9E6F2',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_bio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.026 * S;
  const plinthW = 0.66 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.54 * S;
  const plinthTopY = footH + plinthH;
  const collarH = 0.055 * S;
  const helixBaseY = plinthTopY + collarH;
  const helixH = helixHeight * S;
  const helixMidY = helixBaseY + helixH * 0.5;
  const helixTopY = helixBaseY + helixH;
  const rHelix = 0.205 * S;
  const rBackbone = 0.028 * S;
  const rNode = 0.038 * S;
  const rRung = 0.014 * S;
  const rSpindle = 0.016 * S;
  const rOrbit = rHelix + 0.135 * S;
  const rOrbitNode = 0.026 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, collarH,
    helixBaseY, helixH, helixMidY, helixTopY,
    rHelix, rBackbone, rNode, rRung, rSpindle, rOrbit, rOrbitNode,
    basePairCount, hasOrbitRing: hasOrbitRing ? 1 : 0
  });

  const matPlinth = makeMat('mat_dna_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matEnamel = makeMat('mat_dna_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_dna_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrandA = makeMat('mat_dna_strand_a', 'primary_surface', {
    color: pal.strandA, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.65
  });
  const matStrandB = makeMat('mat_dna_strand_b', 'secondary_trim', {
    color: pal.strandB, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.65
  });
  const matBaseAT = makeMat('mat_dna_base_at', 'cloth_accent', {
    color: pal.baseAT, roughness: 0.42, metalness: 0.06
  });
  const matBaseCG = makeMat('mat_dna_base_cg', 'primary_surface', {
    color: pal.baseCG, roughness: 0.40, metalness: 0.06
  });
  const matGlass = makeMat('mat_dna_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_dna_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_bio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dna_plinth) matByName.mat_dna_plinth.color.set(p.plinth);
    if (matByName.mat_dna_enamel) matByName.mat_dna_enamel.color.set(p.enamel);
    if (matByName.mat_dna_metal) matByName.mat_dna_metal.color.set(p.metal);
    if (matByName.mat_dna_strand_a) matByName.mat_dna_strand_a.color.set(p.strandA);
    if (matByName.mat_dna_strand_b) matByName.mat_dna_strand_b.color.set(p.strandB);
    if (matByName.mat_dna_base_at) matByName.mat_dna_base_at.color.set(p.baseAT);
    if (matByName.mat_dna_base_cg) matByName.mat_dna_base_cg.color.set(p.baseCG);
    if (matByName.mat_dna_glass) matByName.mat_dna_glass.color.set(p.glass);
    if (matByName.mat_dna_glow) {
      matByName.mat_dna_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dna_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_dna_glow, gHex, 1.45);
    }
  });

  // --- Pedestal Base, Feet, Rear Vent & Front Telemetry Plaque ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('dna_plinth_base', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const plinthTopPlateGeo = makeRoundedBox(L.plinthW * 0.88, 0.018 * S, L.plinthD * 0.86, 0.012 * S, 2, roleProfile.smoothness);
  const plinthTopPlate = markNamedPart(makeMesh('dna_plinth_deck', plinthTopPlateGeo, matEnamel));
  plinthTopPlate.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(plinthTopPlate);
  plinthTopPlateGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.012 * S, 2, roleProfile.smoothness);
  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dna_plinth_foot_${tag}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);

      const stud = makeMesh(`dna_deck_stud_${tag}`, studGeo, matMetal);
      stud.position.set(sx * (L.plinthW * 0.37), L.plinthTopY + 0.014 * S, sz * (L.plinthD * 0.34));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  studGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.58, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S);
  const rearVent = markNamedPart(makeMesh('dna_plinth_rear_vent', rearVentGeo, matMetal));
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const plaqueBezelGeo = makeRoundedBox(0.34 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness);
  const plaqueBezel = markNamedPart(makeMesh('dna_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_dna_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DNA B-HELIX', 28, h * 0.34, w - 140);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText(`${basePairCount} BP · 3.4nm PITCH`, 28, h * 0.70, w - 140);
    ctx2d.fillStyle = pal.baseAT;
    ctx2d.fillRect(w - 96, h * 0.24, 64, 22);
    ctx2d.fillStyle = pal.baseCG;
    ctx2d.fillRect(w - 96, h * 0.58, 64, 22);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('dna_plaque_face', plaqueBezel, matPlaqueDecal, [0.295 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Stepped Rotary Turntable Collar ---
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.195 * S, 0],
    [0.195 * S, 0.020 * S],
    [0.165 * S, 0.036 * S],
    [0.125 * S, L.collarH],
    [0, L.collarH]
  ], lodSeg(24, 14));
  const collarMesh = markNamedPart(makeMesh('dna_turntable_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(0.150 * S, 0.009 * S, 8, lodSeg(24, 16));
  const emitterRing = makeMesh('dna_emitter_ring', emitterRingGeo, matGlow, false);
  emitterRing.rotation.x = Math.PI * 0.5;
  emitterRing.position.set(0, L.plinthTopY + 0.034 * S, 0);
  animGroup.add(emitterRing);
  emitterRingGeo.dispose();

  // --- Rotating DNA Double Helix Assembly (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.helixBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const botHubGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.088 * S, -0.015 * S],
    [0.088 * S, 0.018 * S],
    [0.056 * S, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(18, 12));
  const botHub = markNamedPart(makeMesh('dna_helix_bot_hub', botHubGeo, matEnamel));
  corePivot.add(botHub);
  botHubGeo.dispose();

  const topHubGeo = makeLatheProfile([
    [0, L.helixH - 0.032 * S],
    [0.054 * S, L.helixH - 0.032 * S],
    [0.072 * S, L.helixH],
    [0.042 * S, L.helixH + 0.028 * S],
    [0, L.helixH + 0.044 * S]
  ], lodSeg(18, 12));
  const topHub = markNamedPart(makeMesh('dna_helix_top_finial', topHubGeo, matMetal));
  corePivot.add(topHub);
  topHubGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rSpindle, -0.010 * S],
    [L.rSpindle, L.helixH + 0.010 * S],
    [0, L.helixH + 0.010 * S]
  ], lodSeg(12, 8));
  const spindleMesh = markNamedPart(makeMesh('dna_central_spindle', spindleGeo, matGlass, false));
  corePivot.add(spindleMesh);
  spindleGeo.dispose();

  // --- Twin Helical Sugar-Phosphate Backbones ---
  const turns = 1.25 + (basePairCount - 8) * 0.05;
  const totalAngle = turns * Math.PI * 2;
  const yStart = 0.032 * S;
  const yEnd = L.helixH - 0.032 * S;
  const sampleCount = 36;
  const ptsA = [];
  const ptsB = [];

  for (let i = 0; i <= sampleCount; i++) {
    const t = i / sampleCount;
    const ang = t * totalAngle;
    const y = yStart + t * (yEnd - yStart);
    ptsA.push([Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix]);
    ptsB.push([Math.cos(ang + Math.PI) * L.rHelix, y, Math.sin(ang + Math.PI) * L.rHelix]);
  }

  const strandAGeo = makeTaperedTube(ptsA, L.rBackbone, lodSeg(44, 24), lodSeg(10, 6), {
    profile: 'round', capEnds: true
  });
  const strandBGeo = makeTaperedTube(ptsB, L.rBackbone, lodSeg(44, 24), lodSeg(10, 6), {
    profile: 'round', capEnds: true
  });
  const strandAMesh = markNamedPart(makeMesh('dna_strand_a', strandAGeo, matStrandA));
  const strandBMesh = markNamedPart(makeMesh('dna_strand_b', strandBGeo, matStrandB));
  corePivot.add(strandAMesh, strandBMesh);
  strandAGeo.dispose();
  strandBGeo.dispose();

  // Structural anchor arms bridging bottom/top hubs to backbone ends
  makeStrutBetween('dna_bot_brace_a', [0, 0.020 * S, 0], ptsA[0], [0.015 * S, 0.013 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
  makeStrutBetween('dna_bot_brace_b', [0, 0.020 * S, 0], ptsB[0], [0.015 * S, 0.013 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
  makeStrutBetween('dna_top_brace_a', [0, L.helixH - 0.010 * S, 0], ptsA[sampleCount], [0.015 * S, 0.013 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
  makeStrutBetween('dna_top_brace_b', [0, L.helixH - 0.010 * S, 0], ptsB[sampleCount], [0.015 * S, 0.013 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });

  // --- Nucleotide Base-Pair Rungs, Phosphate Nodes & Hydrogen-Bond Couplers ---
  const nodeGeo = new THREE.SphereGeometry(L.rNode, lodSeg(10, 8), lodSeg(8, 6));
  const bondGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));

  for (let i = 0; i < basePairCount; i++) {
    const t = (i + 0.5) / basePairCount;
    const ang = t * totalAngle;
    const y = yStart + t * (yEnd - yStart);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const pA = [cosA * L.rHelix, y, sinA * L.rHelix];
    const pB = [-cosA * L.rHelix, y, -sinA * L.rHelix];
    const splitBias = (i % 2 === 0 ? 0.022 : -0.022) * S;
    const pMid = [cosA * splitBias, y, sinA * splitBias];

    const isAT = (i % 2 === 0);
    const matLeft = isAT ? matBaseAT : matBaseCG;
    const matRight = isAT ? matBaseCG : matBaseAT;

    makeStrutBetween(`dna_rung_${i + 1}_a`, pA, pMid, L.rRung, matLeft, {
      embedA: 0.014 * S, embedB: 0.008 * S, radialSeg: 8, parent: corePivot
    });
    makeStrutBetween(`dna_rung_${i + 1}_b`, pB, pMid, L.rRung, matRight, {
      embedA: 0.014 * S, embedB: 0.008 * S, radialSeg: 8, parent: corePivot
    });

    const nodeA = makeMesh(`dna_phosphate_${i + 1}_a`, nodeGeo, matEnamel);
    nodeA.position.set(pA[0], pA[1], pA[2]);
    const nodeB = makeMesh(`dna_phosphate_${i + 1}_b`, nodeGeo, matEnamel);
    nodeB.position.set(pB[0], pB[1], pB[2]);
    corePivot.add(nodeA, nodeB);

    const bondMesh = makeMesh(`dna_hbond_${i + 1}`, bondGeo, matGlow, false);
    bondMesh.position.set(pMid[0], pMid[1], pMid[2]);
    bondMesh.rotation.y = ang;
    corePivot.add(bondMesh);
  }
  nodeGeo.dispose();
  bondGeo.dispose();

  // --- Optional Orbital Molecular Telemetry Ring ---
  if (hasOrbitRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.helixMidY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));

    const ringTilt = new THREE.Group();
    ringTilt.name = 'dna_orbit_tilt';
    ringTilt.rotation.set(0.38, 0, -0.26);
    ringPivot.add(ringTilt);

    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.012 * S, 8, lodSeg(32, 20));
    const ringMesh = makeMesh('dna_orbit_ring', ringGeo, matMetal);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.userData.allowFloat = true;
    ringTilt.add(ringMesh);
    ringGeo.dispose();

    const orbitNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrbitNode, 0)));
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      const orb = makeMesh(`dna_orbit_node_${k + 1}`, orbitNodeGeo, matGlow, false);
      orb.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
      orb.userData.allowFloat = true;
      ringTilt.add(orb);
    }
    orbitNodeGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('label_anchor', animGroup, [0, L.helixTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinth, {
    name: 'col_dna_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_dna_helix',
    type: 'capsule',
    parentNode: corePivot,
    center: [0, L.helixH * 0.5, 0],
    radius: L.rHelix + 0.05 * S,
    height: L.helixH,
    axis: 'y',
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}