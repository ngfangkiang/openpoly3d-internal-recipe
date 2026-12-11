// Asset: alien_growth_pod | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi alien bio-containment growth pod with pulsing specimen core, armored calyx ribs, and recessed telemetry console.
// Rig: static_diorama + rotating/bobbing core_pivot | Align: bottom-only | 4-View & Night-Mode Verified.

export const meta = {
  id: 'alien_growth_pod',
  name: 'Alien Growth Pod',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bioluminescent_core', 'night_glow', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'pod', 'scifi', 'bio', 'incubator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth access point facing the diagnostic console for characters or scanning props',
    roof_mount: 'Top crown emitter apex for attaching floating spore VFX or beacon drones',
    interior_socket: 'Center of the bio-glass chamber parented to core_pivot for swapping alien specimens or relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biolum_teal',
      options: ['biolum_teal', 'xenon_magenta', 'amber_ambergris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.7,
      max: 2.8,
      step: 0.1
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasConduitsAndPetals: {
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
      min: 0.75,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bioluminescent Teal Pod',
      values: { colorway: 'biolum_teal', accentColor: '', podHeight: 2.2, ribCount: 4, hasConduitsAndPetals: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Amber Pod',
      values: { colorway: 'amber_ambergris', accentColor: '', podHeight: 1.7, ribCount: 3, hasConduitsAndPetals: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Apex Xenon Incubator',
      values: { colorway: 'xenon_magenta', accentColor: '', podHeight: 2.8, ribCount: 5, hasConduitsAndPetals: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bio-Pulse Pod',
      values: { colorway: 'biolum_teal', accentColor: '#00E5FF', podHeight: 2.3, ribCount: 4, hasConduitsAndPetals: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Spire Pod',
      values: { colorway: 'xenon_magenta', accentColor: '#FF3B6B', podHeight: 2.5, ribCount: 5, hasConduitsAndPetals: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bioluminescent_spore_tree',
    'xenomorph_egg_cluster',
    'exoplanet_crystal_spire',
    'alien_mycelium_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biolum_teal', 'xenon_magenta', 'amber_ambergris'], 'biolum_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.7, 2.8, 2.2);
  const ribCount = clampInt(options.ribCount, 3, 5, 4);
  const hasConduitsAndPetals = options.hasConduitsAndPetals !== undefined ? Boolean(options.hasConduitsAndPetals) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, ribCount, hasConduitsAndPetals, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    biolum_teal: {
      rock: '#3D4454',
      chitin: '#2E5B68',
      trim: '#4A3D5C',
      metal: '#6F7D8E',
      specimen: '#5CE0C0',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    xenon_magenta: {
      rock: '#3B3648',
      chitin: '#4F2D5E',
      trim: '#2D3A4F',
      metal: '#7D768E',
      specimen: '#E87AE0',
      glass: '#D6A4F7',
      glow: '#FF3B6B'
    },
    amber_ambergris: {
      rock: '#4A433C',
      chitin: '#5E4B32',
      trim: '#3D4D42',
      metal: '#8A806E',
      specimen: '#E6B84C',
      glass: '#F2D89B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.biolum_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = podHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 1.06 * S;
  const cradleH = 0.44 * S;
  const rCradle = 0.62 * S;
  const chamberH = Math.max(0.76 * S, totalH - plinthH - cradleH - 0.38 * S);
  const rGlass = 0.50 * S;
  const chamberBaseY = plinthH + cradleH - 0.03 * S;
  const chamberCenterY = chamberBaseY + chamberH * 0.50;
  const crownBaseY = chamberBaseY + chamberH - 0.04 * S;
  const crownH = 0.34 * S;
  const crownTopY = crownBaseY + crownH + 0.14 * S;
  const rCrown = 0.46 * S;
  const rCore = 0.23 * S;
  const rTank = 0.17 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, cradleH, rCradle,
    chamberH, rGlass, chamberBaseY, chamberCenterY,
    crownBaseY, crownH, crownTopY, rCrown, rCore, rTank,
    ribCount, hasConduitsAndPetals: hasConduitsAndPetals ? 1 : 0
  });

  const matRock = makeMat('mat_pod_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matChitin = makeMat('mat_pod_chitin', 'primary_surface', {
    color: pal.chitin, roughness: 0.44, metalness: 0.08, microKind: 'scales'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'hide_wrinkle'
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSpecimen = makeMat('mat_pod_specimen', 'organic_skin', {
    color: pal.specimen, roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.25] });

  const matScreenDecal = makeCanvasDecal('mat_pod_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const gx = 36 + i * 74;
      ctx2d.moveTo(gx, 46);
      ctx2d.lineTo(gx, h - 46);
    }
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.56);
    ctx2d.bezierCurveTo(130, h * 0.24, 210, h * 0.84, 310, h * 0.42);
    ctx2d.bezierCurveTo(370, h * 0.22, 420, h * 0.66, w - 32, h * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BIO-SYNC 98%', 34, 62, w - 68);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('STAGE III ACTIVE', 34, h - 30, w - 68);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biolum_teal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_rock) matByName.mat_pod_rock.color.set(p.rock);
    if (matByName.mat_pod_chitin) matByName.mat_pod_chitin.color.set(p.chitin);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_specimen) matByName.mat_pod_specimen.color.set(p.specimen);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(g);
      setDayEmissive(matByName.mat_pod_glow, g, 0.28);
      setNightEmissive(matByName.mat_pod_glow, g, 1.55);
    }
    if (matByName.mat_pod_console_decal) {
      setDayEmissive(matByName.mat_pod_console_decal, g, 0.30);
      setNightEmissive(matByName.mat_pod_console_decal, g, 1.35);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.34],
    [L.rPlinth * 0.93, L.plinthH * 0.82],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 18);
  const plinthMesh = markNamedPart(makeMesh('pod_plinth_mound', plinthGeo, matRock));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rCradle * 1.18, L.plinthH - 0.02 * S],
    [L.rCradle * 1.22, L.plinthH + 0.04 * S],
    [L.rCradle * 1.12, L.plinthH + 0.08 * S],
    [0, L.plinthH + 0.08 * S]
  ], 18));
  const plinthRing = makeMesh('pod_plinth_collar', plinthRingGeo, matTrim);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const rockLedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11
  })));
  for (const [idx, ang, dist, sc] of [[1, 0.72, 0.70, 1.0], [2, 2.38, 0.68, 0.86], [3, -2.18, 0.72, 0.94]]) {
    const ledge = makeMesh(`pod_rock_outcrop_${idx}`, rockLedgeGeo, matRock);
    ledge.position.set(Math.cos(ang) * L.rPlinth * dist, L.plinthH * 0.68, Math.sin(ang) * L.rPlinth * dist);
    ledge.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
    ledge.scale.setScalar(sc);
    animGroup.add(ledge);
  }
  rockLedgeGeo.dispose();

  const cradleGeo = makeLatheProfile([
    [0, L.plinthH + 0.04 * S],
    [L.rCradle * 1.04, L.plinthH + 0.04 * S],
    [L.rCradle * 1.08, L.plinthH + L.cradleH * 0.35],
    [L.rCradle * 0.95, L.plinthH + L.cradleH * 0.78],
    [L.rGlass * 1.12, L.plinthH + L.cradleH],
    [0, L.plinthH + L.cradleH]
  ], 20);
  const cradleMesh = markNamedPart(makeMesh('pod_base_cradle', cradleGeo, matChitin));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const lowerClampGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGlass * 1.06, 0.036 * S, 8, 20));
  const lowerClamp = makeMesh('pod_lower_clamp_ring', lowerClampGeo, matMetal);
  lowerClamp.rotation.x = Math.PI * 0.5;
  lowerClamp.position.set(0, L.chamberBaseY + 0.02 * S, 0);
  animGroup.add(lowerClamp);

  const upperClamp = makeMesh('pod_upper_clamp_ring', lowerClampGeo, matMetal);
  upperClamp.rotation.x = Math.PI * 0.5;
  upperClamp.position.set(0, L.crownBaseY + 0.02 * S, 0);
  animGroup.add(upperClamp);
  lowerClampGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rGlass * 1.09, 0.014 * S, 8, 20);
  const statusRingBot = makeMesh('pod_status_ring_bot', statusRingGeo, matGlow, false);
  statusRingBot.rotation.x = Math.PI * 0.5;
  statusRingBot.position.set(0, L.chamberBaseY + 0.055 * S, 0);
  animGroup.add(statusRingBot);

  const statusRingTop = makeMesh('pod_status_ring_top', statusRingGeo, matGlow, false);
  statusRingTop.rotation.x = Math.PI * 0.5;
  statusRingTop.position.set(0, L.crownBaseY - 0.015 * S, 0);
  animGroup.add(statusRingTop);
  statusRingGeo.dispose();

  const consoleHousingGeo = makeRecessedPanel(0.42 * S, 0.28 * S, 0.16 * S, 0.042 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' });
  const consoleHousing = markNamedPart(makeMesh('pod_front_console', consoleHousingGeo, matMetal));
  consoleHousing.position.set(0, L.plinthH + L.cradleH * 0.56, L.rCradle * 0.96);
  consoleHousing.rotation.x = -0.22;
  animGroup.add(consoleHousing);
  consoleHousingGeo.dispose();

  mountSurfaceDecal('pod_console_screen', consoleHousing, matScreenDecal, [0.31 * S, 0.17 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(0.38 * S, 0.30 * S, 0.14 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('pod_rear_exhaust', rearVentGeo, matTrim));
  rearVent.position.set(0, L.plinthH + L.cradleH * 0.54, -L.rCradle * 0.96);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.14 * S], [0.16 * S, -0.10 * S], [0.12 * S, 0.12 * S], [0, 0.16 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const [fi, fx] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const fin = makeMesh(`pod_rear_fin_${fi}`, finGeo, matMetal);
    fin.position.set(fx, L.plinthH + L.cradleH * 0.56, -L.rCradle * 1.02);
    fin.rotation.y = Math.PI;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.chamberBaseY],
    [L.rGlass * 0.94, L.chamberBaseY],
    [L.rGlass * 1.06, L.chamberBaseY + L.chamberH * 0.25],
    [L.rGlass * 1.08, L.chamberBaseY + L.chamberH * 0.52],
    [L.rGlass * 1.00, L.chamberBaseY + L.chamberH * 0.80],
    [L.rGlass * 0.88, L.chamberBaseY + L.chamberH],
    [0, L.chamberBaseY + L.chamberH]
  ], 20);
  const glassMesh = markNamedPart(makeMesh('pod_glass_chamber', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.6 }
  }));

  const specimenGeo = makeImplicitBlob([
    { op: 'add', a: [0, -L.rCore * 0.85, 0], b: [0, L.rCore * 0.72, 0.03 * S], r: [L.rCore * 0.68, L.rCore * 0.88] },
    { op: 'add', pos: [0, L.rCore * 0.82, 0.05 * S], r: L.rCore * 0.72 },
    { op: 'add', a: [-L.rCore * 0.55, L.rCore * 0.10, 0.04 * S], b: [-L.rCore * 0.82, -L.rCore * 0.45, 0.12 * S], r: [L.rCore * 0.28, L.rCore * 0.18] },
    { op: 'add', a: [L.rCore * 0.55, L.rCore * 0.10, 0.04 * S], b: [L.rCore * 0.82, -L.rCore * 0.45, 0.12 * S], r: [L.rCore * 0.28, L.rCore * 0.18] },
    { op: 'add', a: [0, -L.rCore * 0.65, -0.02 * S], b: [0, -L.rCore * 1.18, -0.08 * S], r: [L.rCore * 0.34, L.rCore * 0.14] }
  ], { resolution: 18, blend: 0.09 * S, noiseAmp: 0.012 * S, seed: 19 });
  const specimenMesh = markNamedPart(makeMesh('pod_alien_specimen', specimenGeo, matSpecimen, false));
  corePivot.add(specimenMesh);
  specimenGeo.dispose();

  const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.36, 1)));
  const nucleusMesh = makeMesh('pod_specimen_nucleus', nucleusGeo, matGlow, false);
  nucleusMesh.position.set(0, L.rCore * 0.18, L.rCore * 0.52);
  corePivot.add(nucleusMesh);
  nucleusGeo.dispose();

  const nodeGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
  for (const [ni, nx, ny, nz] of [
    [1, -0.14, 0.20, 0.14],
    [2, 0.14, 0.20, 0.14],
    [3, -0.16, -0.16, -0.10],
    [4, 0.16, -0.16, -0.10]
  ]) {
    const bioNode = makeMesh(`pod_specimen_node_${ni}`, nodeGeo, matGlow, false);
    bioNode.position.set(nx * S, ny * S, nz * S);
    corePivot.add(bioNode);
  }
  nodeGeo.dispose();

  const stemGeo = makeTaperedTube([
    [0, L.chamberBaseY - 0.02 * S, 0],
    [0, L.chamberBaseY + L.chamberH * 0.26, 0]
  ], [0.065 * S, 0.042 * S], 8, 8);
  const stemMesh = makeMesh('pod_interior_umbilical', stemGeo, matTrim);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.crownBaseY],
    [L.rGlass * 0.94, L.crownBaseY],
    [L.rCrown * 1.12, L.crownBaseY + L.crownH * 0.32],
    [L.rCrown * 0.92, L.crownBaseY + L.crownH * 0.76],
    [L.rCrown * 0.56, L.crownBaseY + L.crownH],
    [0, L.crownBaseY + L.crownH]
  ], 18);
  const crownMesh = markNamedPart(makeMesh('pod_crown_cap', crownGeo, matChitin));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const emitterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.025 * S, 2, 2.5));
  const emitterCollar = makeMesh('pod_crown_collar', emitterCollarGeo, matMetal);
  emitterCollar.position.set(0, L.crownBaseY + L.crownH + 0.02 * S, 0);
  animGroup.add(emitterCollar);
  emitterCollarGeo.dispose();

  const crownCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
  const crownCrystal = markNamedPart(makeMesh('pod_crown_crystal', crownCrystalGeo, matGlow, false));
  crownCrystal.scale.set(0.85, 1.35, 0.85);
  crownCrystal.position.set(0, L.crownBaseY + L.crownH + 0.11 * S, 0);
  animGroup.add(crownCrystal);
  crownCrystalGeo.dispose();

  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rOuter = L.rGlass * 1.16;
    const ribPts = [
      [ca * L.rCradle * 0.96, L.plinthH + L.cradleH * 0.55, sa * L.rCradle * 0.96],
      [ca * rOuter * 1.04, L.chamberBaseY + L.chamberH * 0.24, sa * rOuter * 1.04],
      [ca * rOuter * 1.08, L.chamberBaseY + L.chamberH * 0.56, sa * rOuter * 1.08],
      [ca * rOuter * 0.96, L.crownBaseY + L.crownH * 0.25, sa * rOuter * 0.96],
      [ca * L.rCrown * 0.62, L.crownBaseY + L.crownH * 0.84, sa * L.rCrown * 0.62]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.052 * S, 0.044 * S, 0.038 * S, 0.044 * S, 0.030 * S], 14, 8, {
      profile: 'd_trim', aspect: 1.15
    }));
    const ribMesh = makeMesh(`pod_exo_rib_${i + 1}`, ribGeo, matMetal);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const rootPts = [
      [ca * L.rCradle * 0.88, L.plinthH + L.cradleH * 0.42, sa * L.rCradle * 0.88],
      [ca * L.rPlinth * 0.72, L.plinthH + 0.08 * S, sa * L.rPlinth * 0.72],
      [ca * L.rPlinth * 0.88, L.plinthH * 0.45, sa * L.rPlinth * 0.88]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.068 * S, 0.052 * S, 0.032 * S], 10, 8);
    const rootMesh = makeMesh(`pod_root_buttress_${i + 1}`, rootGeo, matTrim);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  if (hasConduitsAndPetals) {
    const petalShape = [
      [-0.14 * S, 0],
      [-0.20 * S, 0.24 * S],
      [-0.12 * S, 0.54 * S],
      [0, 0.68 * S],
      [0.12 * S, 0.54 * S],
      [0.20 * S, 0.24 * S],
      [0.14 * S, 0]
    ];
    const petalGeo = makeBeveledExtrude(petalShape, 0.045 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2
    });
    for (let pIdx = 0; pIdx < 4; pIdx++) {
      const pAng = (pIdx / 4) * Math.PI * 2 + Math.PI * 0.5;
      const petal = makeMesh(`pod_calyx_petal_${pIdx + 1}`, petalGeo, matChitin);
      petal.position.set(
        Math.cos(pAng) * L.rCradle * 0.92,
        L.plinthH + L.cradleH * 0.62,
        Math.sin(pAng) * L.rCradle * 0.92
      );
      petal.rotation.order = 'YXZ';
      petal.rotation.y = Math.atan2(Math.cos(pAng), Math.sin(pAng));
      petal.rotation.x = 0.42;
      animGroup.add(petal);
    }
    petalGeo.dispose();

    const tankX = L.rPlinth * 0.68;
    const tankZ = -0.18 * S;
    const tankH = 0.68 * S;
    const tankBaseY = L.plinthH - 0.02 * S;
    const tankGeo = makeLatheProfile([
      [0, 0],
      [L.rTank * 0.92, 0],
      [L.rTank, tankH * 0.16],
      [L.rTank, tankH * 0.84],
      [L.rTank * 0.86, tankH],
      [0, tankH]
    ], 14);
    const tankMesh = markNamedPart(makeMesh('pod_nutrient_tank', tankGeo, matTrim));
    tankMesh.position.set(tankX, tankBaseY, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const tankCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTank * 1.06, 0],
      [L.rTank * 1.06, 0.07 * S],
      [L.rTank * 0.72, 0.12 * S],
      [0, 0.12 * S]
    ], 14));
    const tankCap = makeMesh('pod_tank_cap', tankCapGeo, matMetal);
    tankCap.position.set(tankX, tankBaseY + tankH - 0.02 * S, tankZ);
    animGroup.add(tankCap);
    tankCapGeo.dispose();

    const tankGlowGeo = new THREE.TorusGeometry(L.rTank * 1.01, 0.015 * S, 8, 16);
    const tankGlow = makeMesh('pod_tank_gauge_ring', tankGlowGeo, matGlow, false);
    tankGlow.rotation.x = Math.PI * 0.5;
    tankGlow.position.set(tankX, tankBaseY + tankH * 0.52, tankZ);
    animGroup.add(tankGlow);
    tankGlowGeo.dispose();

    const hoseA = makeTaperedTube([
      [tankX - L.rTank * 0.4, tankBaseY + tankH + 0.05 * S, tankZ],
      [tankX * 0.78, tankBaseY + tankH + 0.24 * S, tankZ * 0.5],
      [L.rGlass * 0.94, L.chamberBaseY + 0.08 * S, tankZ * 0.2]
    ], [0.032 * S, 0.028 * S, 0.032 * S], 12, 8);
    animGroup.add(makeMesh('pod_nutrient_hose_upper', hoseA, matMetal));
    hoseA.dispose();

    makeStrutBetween(
      'pod_tank_brace',
      [tankX - L.rTank * 0.75, tankBaseY + tankH * 0.34, tankZ],
      [L.rCradle * 0.85, L.plinthH + L.cradleH * 0.44, tankZ * 0.5],
      0.028 * S,
      matMetal,
      { parent: animGroup, embed: 0.03 * S }
    );

    const sporeCapGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: 29
    });
    for (const [si, sx, sz, sh, sc] of [
      [1, -L.rPlinth * 0.62, 0.24 * S, 0.28 * S, 1.0],
      [2, -L.rPlinth * 0.50, 0.40 * S, 0.19 * S, 0.74]
    ]) {
      const stalkGeo = makeTaperedTube([
        [sx, L.plinthH - 0.02 * S, sz],
        [sx - 0.04 * S, L.plinthH + sh * 0.55, sz + 0.02 * S],
        [sx - 0.02 * S, L.plinthH + sh, sz + 0.03 * S]
      ], [0.034 * S * sc, 0.024 * S * sc, 0.018 * S * sc], 8, 8);
      animGroup.add(makeMesh(`pod_spore_stalk_${si}`, stalkGeo, matTrim));
      stalkGeo.dispose();

      const cap = makeMesh(`pod_spore_cap_${si}`, sporeCapGeo, matGlow, false);
      cap.position.set(sx - 0.02 * S, L.plinthH + sh + 0.02 * S, sz + 0.03 * S);
      cap.scale.setScalar(sc);
      cap.rotation.set(0.12, si * 1.1, -0.16);
      animGroup.add(cap);
    }
    sporeCapGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pod_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(animGroup, {
    name: 'col_pod_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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