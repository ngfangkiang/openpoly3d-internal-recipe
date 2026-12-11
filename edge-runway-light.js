// Asset: edge_runway_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | License: MIT

export const meta = {
  id: 'edge_runway_light',
  name: 'Edge Runway Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'night_toggle', 'customizable_colorway'],
  sceneTags: ['airport', 'runway', 'aviation', 'lamp', 'beacon', 'lighting', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the Fresnel optical dome for volumetric light flares or fog halos',
    top_stack: 'Top center of the luminaire dome or glare cap for bird spikes or status markers',
    pipe_port: 'Side conduit entry on the base flange for daisy-chained airfield power cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'runway_white',
      options: ['runway_white', 'caution_amber', 'taxiway_blue', 'threshold_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.26,
      max: 0.68,
      step: 0.04
    },
    hasSnowGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasJunctionBox: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'HIRL Aviation Yellow',
      values: { colorway: 'runway_white', accentColor: '', stemHeight: 0.42, hasSnowGuard: true, hasJunctionBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low-Profile Taxiway Blue',
      values: { colorway: 'taxiway_blue', accentColor: '', stemHeight: 0.26, hasSnowGuard: false, hasJunctionBox: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Caution Zone Beacon',
      values: { colorway: 'caution_amber', accentColor: '', stemHeight: 0.68, hasSnowGuard: true, hasJunctionBox: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Active Night Approach',
      values: { colorway: 'runway_white', accentColor: '#FFF0B8', stemHeight: 0.46, hasSnowGuard: true, hasJunctionBox: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Runway Threshold Red',
      values: { colorway: 'threshold_red', accentColor: '#FF3B5C', stemHeight: 0.34, hasSnowGuard: false, hasJunctionBox: true, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'papi_approach_light_bar',
    'airport_windsock_mast',
    'taxiway_guidance_sign',
    'runway_distance_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['runway_white', 'caution_amber', 'taxiway_blue', 'threshold_red'], 'runway_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stemHeight = clamp(options.stemHeight, 0.26, 0.68, 0.42);
  const hasSnowGuard = options.hasSnowGuard !== undefined ? Boolean(options.hasSnowGuard) : true;
  const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, stemHeight, hasSnowGuard, hasJunctionBox, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    runway_white:  { body: '#E8B224', trim: '#383F49', flag: '#F26419', glass: '#E8F4FF', emit: '#FFF2C8', band: '#F4F7FA' },
    caution_amber: { body: '#E68A1E', trim: '#353B45', flag: '#FFD23F', glass: '#FFE8C2', emit: '#FF9E2C', band: '#FFF2D6' },
    taxiway_blue:  { body: '#D9A726', trim: '#2E3A4A', flag: '#32A8FF', glass: '#8FD3F4', emit: '#00C2FF', band: '#E6F6FF' },
    threshold_red: { body: '#D6453A', trim: '#363C46', flag: '#F2C12E', glass: '#FFC2CC', emit: '#FF3B5C', band: '#FFE8EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.runway_white;
  const emitHex = resolveHex(accentColor, pal.emit);

  const S = scaleVal;
  const rBase = 0.165 * S;
  const baseH = 0.044 * S;
  const neckH = 0.088 * S;
  const rNeck = 0.046 * S;
  const stemH = stemHeight * S;
  const rStem = 0.038 * S;
  const headBaseY = baseH + neckH + stemH;
  const headH = 0.135 * S;
  const rHead = 0.102 * S;
  const clampY = headBaseY + headH;
  const clampH = 0.032 * S;
  const rClamp = 0.112 * S;
  const domeBaseY = clampY + clampH * 0.65;
  const domeH = 0.168 * S;
  const rDome = 0.092 * S;
  const rCore = 0.044 * S;
  const rBolt = 0.014 * S;
  const placardW = 0.092 * S;
  const placardH = 0.052 * S;
  const placardD = 0.014 * S;
  const jboxW = 0.132 * S;
  const jboxH = 0.092 * S;
  const jboxD = 0.116 * S;
  const jboxX = rBase + jboxW * 0.34;
  const jboxZ = -0.025 * S;

  const L = strictLayout({
    S, rBase, baseH, neckH, rNeck, stemH, rStem,
    headBaseY, headH, rHead, clampY, clampH, rClamp,
    domeBaseY, domeH, rDome, rCore, rBolt,
    placardW, placardH, placardD,
    jboxW, jboxH, jboxD, jboxX, jboxZ,
    hasSnowGuard, hasJunctionBox,
    smoothness: roleProfile.smoothness
  });

  const matBasePad = makeMat('mat_runway_base', 'stone_mineral', {
    color: '#343A42', roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matBody = makeMat('mat_runway_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_runway_iron', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_runway_steel', 'metal_hardware', {
    color: '#C2CCD6', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_runway_band', 'cloth_accent', {
    color: pal.band, roughness: 0.48, metalness: 0.04
  });
  const matFlag = makeMat('mat_runway_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_runway_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_runway_emitter', 'emissive_core', {
    color: emitHex, roughness: 0.12, metalness: 0.10,
    emissive: emitHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: emitHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emitHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_runway_status_led', 'emissive_core', {
    color: '#2EE66B', roughness: 0.14, metalness: 0.10,
    emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.20,
    nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.runway_white;
    const eHex = rHex(applied.accentColor, p.emit);
    if (matByName.mat_runway_body) matByName.mat_runway_body.color.set(p.body);
    if (matByName.mat_runway_iron) matByName.mat_runway_iron.color.set(p.trim);
    if (matByName.mat_runway_flag) matByName.mat_runway_flag.color.set(p.flag);
    if (matByName.mat_runway_band) matByName.mat_runway_band.color.set(p.band);
    if (matByName.mat_runway_glass) matByName.mat_runway_glass.color.set(p.glass);
    if (matByName.mat_runway_emitter) {
      matByName.mat_runway_emitter.color.set(eHex);
      setDayEmissive(matByName.mat_runway_emitter, eHex, 0.28);
      setNightEmissive(matByName.mat_runway_emitter, eHex, 1.85);
    }
    if (matByName.mat_runway_status_led) {
      setDayEmissive(matByName.mat_runway_status_led, '#2EE66B', 0.20);
      setNightEmissive(matByName.mat_runway_status_led, '#2EE66B', 1.35);
    }
  });

  // 1. Base Gasket Pad & Bolted Flange
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.06, 0], [L.rBase * 1.06, L.baseH * 0.34],
    [L.rBase * 1.01, L.baseH * 0.42], [0, L.baseH * 0.42]
  ], lodSeg(24, 14));
  const padMesh = markNamedPart(makeMesh('runway_base_pad', padGeo, matBasePad));
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH * 0.28], [L.rBase * 0.96, L.baseH * 0.28], [L.rBase * 0.98, L.baseH * 0.62],
    [L.rBase * 0.92, L.baseH * 0.88], [L.rBase * 0.56, L.baseH * 0.94],
    [L.rBase * 0.48, L.baseH * 1.18], [0, L.baseH * 1.18]
  ], lodSeg(24, 14)));
  const flangeMesh = markNamedPart(makeMesh('runway_base_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.022 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.42, L.rBolt * 1.46, 0.008 * S, 10);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.cos(ang) * L.rBase * 0.76;
    const bz = Math.sin(ang) * L.rBase * 0.76;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(bx, L.baseH * 0.94, bz);
    animGroup.add(bolt);
    const washer = makeMesh(`base_anchor_washer_${i + 1}`, washerGeo, matIron);
    washer.position.set(bx, L.baseH * 0.85, bz);
    animGroup.add(washer);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Frangible Breakaway Coupling & Safety Tether
  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH * 0.92], [L.rNeck * 1.24, L.baseH * 0.92], [L.rNeck * 1.24, L.baseH + L.neckH * 0.24],
    [L.rNeck * 0.96, L.baseH + L.neckH * 0.38], [L.rNeck * 0.72, L.baseH + L.neckH * 0.50],
    [L.rNeck * 0.98, L.baseH + L.neckH * 0.64], [L.rNeck * 1.18, L.baseH + L.neckH * 0.82],
    [L.rNeck * 1.12, L.baseH + L.neckH * 1.12], [0, L.baseH + L.neckH * 1.12]
  ], lodSeg(18, 12)));
  const neckMesh = markNamedPart(makeMesh('frangible_coupling', neckGeo, matSteel));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [-L.rBase * 0.52, L.baseH * 0.84, 0.02 * S],
    [-L.rNeck * 1.55, L.baseH + L.neckH * 0.45, 0.055 * S],
    [-L.rStem * 1.15, L.baseH + L.neckH + 0.045 * S, 0.02 * S]
  ], 0.0055 * S, 10, 8, { capEnds: true });
  const tetherMesh = markNamedPart(makeMesh('frangible_tether_cable', tetherGeo, matSteel));
  animGroup.add(tetherMesh);
  tetherGeo.dispose();

  // 3. Vertical Aviation Stem, Reflective Collar & ID Placard
  const stemGeo = makeLatheProfile([
    [0, L.baseH + L.neckH * 0.92],
    [L.rStem * 1.08, L.baseH + L.neckH * 0.92],
    [L.rStem * 1.04, L.baseH + L.neckH + L.stemH * 0.50],
    [L.rStem * 0.96, L.headBaseY + 0.02 * S],
    [0, L.headBaseY + 0.02 * S]
  ], lodSeg(18, 12));
  const stemMesh = markNamedPart(makeMesh('runway_stem_column', stemGeo, matBody));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const bandY = L.baseH + L.neckH + L.stemH * 0.54;
  const bandGeo = makeLatheProfile([
    [0, bandY - 0.036 * S], [L.rStem * 1.14, bandY - 0.036 * S],
    [L.rStem * 1.16, bandY], [L.rStem * 1.14, bandY + 0.036 * S],
    [0, bandY + 0.036 * S]
  ], lodSeg(18, 12));
  const bandMesh = markNamedPart(makeMesh('stem_reflective_band', bandGeo, matBand));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const placardY = L.baseH + L.neckH + L.stemH * 0.30;
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.placardW, L.placardH, L.placardD, 0.004 * S, 1, 2.8));
  const placardMesh = markNamedPart(makeMesh('stem_id_placard', placardGeo, matIron));
  placardMesh.position.set(0, placardY, L.rStem + L.placardD * 0.42);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_runway_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B224';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RWY 27L', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#E8B224';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HIRL · 6.6A', w * 0.5, h * 0.74, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.14 });
  mountSurfaceDecal('runway_id_decal', placardMesh, matIdDecal, [L.placardW * 0.88, L.placardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Cast-Aluminum Optical Head Housing, Cooling Fins, Leveling Screws & Rear Gland
  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.headBaseY - 0.012 * S],
    [L.rStem * 1.42, L.headBaseY - 0.012 * S],
    [L.rHead * 0.72, L.headBaseY + L.headH * 0.18],
    [L.rHead * 0.96, L.headBaseY + L.headH * 0.46],
    [L.rHead * 1.02, L.headBaseY + L.headH * 0.84],
    [L.rHead * 0.94, L.headBaseY + L.headH * 1.05],
    [0, L.headBaseY + L.headH * 1.05]
  ], lodSeg(24, 14)));
  const headMesh = markNamedPart(makeMesh('optical_head_housing', headGeo, matBody));
  animGroup.add(headMesh);
  headGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.headH * 0.62, 0.036 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`head_cooling_fin_${i + 1}`, finGeo, matBody);
    fin.position.set(Math.sin(ang) * (L.rHead * 0.90), L.headBaseY + L.headH * 0.58, Math.cos(ang) * (L.rHead * 0.90));
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S],
    [0.018 * S, 0.018 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 10));
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
    const knob = makeMesh(`leveling_thumbscrew_${i + 1}`, knobGeo, matSteel);
    knob.position.set(Math.cos(ang) * (L.rStem * 1.24), L.headBaseY + L.headH * 0.16, Math.sin(ang) * (L.rStem * 1.24));
    knob.rotation.z = -Math.PI * 0.5;
    knob.rotation.y = -ang;
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S],
    [0.015 * S, 0.030 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
  ], 10));
  const rearGland = markNamedPart(makeMesh('rear_cable_gland', glandGeo, matIron));
  rearGland.rotation.x = -Math.PI * 0.5;
  rearGland.position.set(0, L.headBaseY + L.headH * 0.44, -L.rHead * 0.86);
  animGroup.add(rearGland);
  glandGeo.dispose();

  // 5. Optical Core, Reflector Dish, Fresnel Glass Dome & Clamping Ring
  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.clampY], [L.rClamp * 0.96, L.clampY], [L.rClamp, L.clampY + L.clampH * 0.35],
    [L.rClamp, L.clampY + L.clampH * 0.78], [L.rClamp * 0.92, L.clampY + L.clampH],
    [0, L.clampY + L.clampH]
  ], lodSeg(24, 14)));
  const clampMesh = markNamedPart(makeMesh('lens_clamp_ring', clampGeo, matIron));
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const latch = makeMesh(`lens_spring_latch_${i + 1}`, latchGeo, matSteel);
    latch.position.set(Math.sin(ang) * (L.rClamp * 0.98), L.clampY + L.clampH * 0.38, Math.cos(ang) * (L.rClamp * 0.98));
    latch.rotation.y = ang;
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, L.domeBaseY - 0.008 * S], [L.rCore * 1.48, L.domeBaseY - 0.008 * S],
    [L.rCore * 1.56, L.domeBaseY + 0.032 * S], [L.rCore * 1.24, L.domeBaseY + 0.040 * S],
    [0, L.domeBaseY + 0.022 * S]
  ], lodSeg(18, 12));
  const reflectorMesh = markNamedPart(makeMesh('optical_reflector_dish', reflectorGeo, matSteel));
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.domeBaseY + 0.014 * S], [L.rCore * 0.86, L.domeBaseY + 0.014 * S],
    [L.rCore, L.domeBaseY + 0.056 * S], [L.rCore * 0.82, L.domeBaseY + 0.102 * S],
    [L.rCore * 0.38, L.domeBaseY + 0.118 * S], [0, L.domeBaseY + 0.122 * S]
  ], 10)));
  const coreMesh = markNamedPart(makeMesh('optical_emitter_core', coreGeo, matEmitter, false));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCore * 0.92, 0.058 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const prism = makeMesh(`optical_prism_${sz > 0 ? 'front' : 'rear'}`, prismGeo, matEmitter, false);
    prism.position.set(0, L.domeBaseY + 0.068 * S, sz * (L.rCore * 0.96));
    animGroup.add(prism);
  }
  prismGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.domeBaseY],
    [L.rDome * 0.96, L.domeBaseY],
    [L.rDome * 0.98, L.domeBaseY + L.domeH * 0.16],
    [L.rDome * 1.03, L.domeBaseY + L.domeH * 0.24],
    [L.rDome * 0.97, L.domeBaseY + L.domeH * 0.34],
    [L.rDome * 1.02, L.domeBaseY + L.domeH * 0.44],
    [L.rDome * 0.95, L.domeBaseY + L.domeH * 0.56],
    [L.rDome * 0.98, L.domeBaseY + L.domeH * 0.64],
    [L.rDome * 0.84, L.domeBaseY + L.domeH * 0.80],
    [L.rDome * 0.54, L.domeBaseY + L.domeH * 0.94],
    [0, L.domeBaseY + L.domeH]
  ], lodSeg(24, 16));
  const domeMesh = markNamedPart(makeMesh('fresnel_glass_dome', domeGeo, matGlass, false));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Optional Snow-Guard Hood, Protective Wire Cage & Snow-Plow Marker Wand
  let topSocketY = L.domeBaseY + L.domeH;
  if (L.hasSnowGuard) {
    const capY = L.domeBaseY + L.domeH + 0.008 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, capY - 0.008 * S],
      [L.rDome * 0.78, capY - 0.012 * S],
      [L.rDome * 0.86, capY + 0.004 * S],
      [L.rDome * 0.64, capY + 0.022 * S],
      [0, capY + 0.028 * S]
    ], lodSeg(20, 12)));
    const capMesh = markNamedPart(makeMesh('snow_guard_cap', capGeo, matIron));
    animGroup.add(capMesh);
    capGeo.dispose();
    topSocketY = capY + 0.028 * S;

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [ca * (L.rClamp * 0.92), L.clampY + L.clampH * 0.65, sa * (L.rClamp * 0.92)],
        [ca * (L.rDome * 1.16), L.domeBaseY + L.domeH * 0.54, sa * (L.rDome * 1.16)],
        [ca * (L.rDome * 0.68), capY + 0.004 * S, sa * (L.rDome * 0.68)]
      ], 0.007 * S, 10, 8, { capEnds: true });
      const rib = makeMesh(`snow_guard_rib_${i + 1}`, ribGeo, matSteel);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const wandClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    const wandClip = makeMesh('marker_wand_clip', wandClipGeo, matIron);
    wandClip.position.set(-L.rStem * 1.18, L.baseH + L.neckH + L.stemH * 0.66, 0);
    animGroup.add(wandClip);
    wandClipGeo.dispose();

    const wandBaseY = L.baseH + L.neckH + L.stemH * 0.64;
    const wandTopY = topSocketY + 0.14 * S;
    const wandGeo = makeTaperedTube([
      [-L.rStem * 1.48, wandBaseY, 0],
      [-L.rHead * 1.24, L.headBaseY + L.headH * 0.72, -0.01 * S],
      [-L.rHead * 1.32, wandTopY, -0.015 * S]
    ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 8, { capEnds: true });
    const wandMesh = markNamedPart(makeMesh('snow_marker_wand', wandGeo, matFlag));
    animGroup.add(wandMesh);
    wandGeo.dispose();

    const pennantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.095 * S, -0.016 * S], [0.078 * S, -0.044 * S], [0.095 * S, -0.072 * S], [0, -0.082 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const pennant = markNamedPart(makeMesh('snow_marker_pennant', pennantGeo, matFlag));
    pennant.position.set(-L.rHead * 1.30, wandTopY - 0.006 * S, -0.015 * S);
    pennant.rotation.y = Math.PI + 0.14;
    animGroup.add(pennant);
    pennantGeo.dispose();
  }

  // 7. Optional Side-Mounted Isolation Transformer Junction Box & Armored Conduit
  let jboxMesh = null;
  if (L.hasJunctionBox) {
    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW, L.jboxH, L.jboxD, 0.012 * S, 2, 2.6));
    jboxMesh = markNamedPart(makeMesh('transformer_junction_box', jboxGeo, matIron));
    jboxMesh.position.set(L.jboxX, L.jboxH * 0.5, L.jboxZ);
    animGroup.add(jboxMesh);
    jboxGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW * 0.92, 0.018 * S, L.jboxD * 0.92, 0.006 * S, 1, 2.6));
    const jboxLid = markNamedPart(makeMesh('junction_box_lid', lidGeo, matSteel));
    jboxLid.position.set(L.jboxX, L.jboxH + 0.005 * S, L.jboxZ);
    animGroup.add(jboxLid);
    lidGeo.dispose();

    const statusLed = makeMesh('junction_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matStatusLed, false);
    statusLed.position.set(L.jboxX, L.jboxH * 0.58, L.jboxZ + L.jboxD * 0.5 + 0.003 * S);
    animGroup.add(statusLed);

    const conduitGeo = makeTaperedTube([
      [L.jboxX - L.jboxW * 0.42, L.jboxH * 0.52, L.jboxZ],
      [L.rBase * 0.72, L.baseH * 1.15, L.jboxZ * 0.5],
      [L.rNeck * 0.75, L.baseH * 0.62, 0]
    ], 0.014 * S, 10, 8, { capEnds: true });
    const conduit = markNamedPart(makeMesh('armored_power_conduit', conduitGeo, matBasePad));
    animGroup.add(conduit);
    conduitGeo.dispose();

    const matHvDecal = makeCanvasDecal('mat_jbox_hv_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8B224';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E232B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('6.6A', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('jbox_hv_decal', jboxLid, matHvDecal, [L.jboxD * 0.62, L.jboxD * 0.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Colliders
  addSocket('vfx_emitter', animGroup, [0, L.domeBaseY + L.domeH * 0.42, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [L.hasJunctionBox ? L.jboxX + L.jboxW * 0.5 : L.rBase, L.baseH * 0.5, L.hasJunctionBox ? L.jboxZ : 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([padMesh, flangeMesh, stemMesh, headMesh, domeMesh], {
    name: 'col_runway_light_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (jboxMesh) {
    addAutoCollider(jboxMesh, {
      name: 'col_junction_box',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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