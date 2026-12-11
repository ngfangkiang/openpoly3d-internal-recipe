// Asset: hawker_umbrella_canopy | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Southeast Asian pasar malam hawker umbrella canopy with weighted stand,
// 8-gore striped tarp, under-rib stretcher mechanics, tiltable canopy hub, and stall rig.

export const meta = {
  id: 'hawker_umbrella_canopy',
  name: 'Hawker Umbrella Canopy',
  pack: 'southeast_asia',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'overhead_shelter', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['southeast_asia', 'hawker', 'pasar_malam', 'umbrella', 'canopy', 'market', 'stall', 'vinyl_chibi'],
  region: ['MY', 'SG', 'SEA'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front sheltered hawker stall floor area beneath the canopy',
    interior_socket: 'Under-canopy hanging hook for lanterns, price tags, or market props',
    roof_mount: 'Top finial mount on canopy apex for flags, pennants, or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pasar_crimson',
      options: ['pasar_crimson', 'pandan_teal', 'kopitiam_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.1
    },
    hasStallRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -18,
      max: 18,
      step: 3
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pasar Malam Hero',
      values: { colorway: 'pasar_crimson', accentColor: '', canopyRadius: 1.45, hasStallRig: true, tiltAngle: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Umbrella',
      values: { colorway: 'pandan_teal', accentColor: '', canopyRadius: 1.15, hasStallRig: false, tiltAngle: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Kopitiam Canopy',
      values: { colorway: 'kopitiam_indigo', accentColor: '', canopyRadius: 1.85, hasStallRig: true, tiltAngle: 6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Market Lantern',
      values: { colorway: 'pasar_crimson', accentColor: '#FF9E2C', canopyRadius: 1.55, hasStallRig: true, tiltAngle: -6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Sun Shade',
      values: { colorway: 'pandan_teal', accentColor: '#00E5FF', canopyRadius: 1.65, hasStallRig: false, tiltAngle: 12, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hawker_noodle_pushcart',
    'kopitiam_folding_table_set',
    'pasar_malam_lantern_string',
    'satay_charcoal_grill_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeBeveledExtrude, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pasar_crimson', 'pandan_teal', 'kopitiam_indigo'], 'pasar_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 1.15, 1.85, 1.45);
  const hasStallRig = options.hasStallRig !== undefined ? Boolean(options.hasStallRig) : true;
  const tiltAngle = clamp(options.tiltAngle, -18, 18, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, canopyRadius, hasStallRig, tiltAngle, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pasar_crimson:   { canopyA: '#D6383E', canopyB: '#FFF5E1', trim: '#F0B429', base: '#3B424D', concrete: '#7D848E', steel: '#B4C0CC', brass: '#D4A24C', wood: '#8B5A32', glow: '#FF9E2C' },
    pandan_teal:     { canopyA: '#2C8C68', canopyB: '#FFF6E5', trim: '#E89B3C', base: '#34403D', concrete: '#78827F', steel: '#B8C4CC', brass: '#D4A24C', wood: '#7E5430', glow: '#FFBE42' },
    kopitiam_indigo: { canopyA: '#2A5CAA', canopyB: '#F8EFE0', trim: '#D94343', base: '#2F3644', concrete: '#767D8A', steel: '#B6C2CE', brass: '#D8A64A', wood: '#6E4526', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pasar_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const tiltRad = (tiltAngle * Math.PI) / 180;

  const L = strictLayout({
    S,
    canopyR: canopyRadius * S,
    canopyRise: 0.44 * S,
    valanceH: 0.21 * S,
    baseH: 0.22 * S,
    rBase: 0.34 * S,
    rPoleBot: 0.036 * S,
    rPoleTop: 0.028 * S,
    poleSplitY: 1.28 * S,
    knuckleY: 2.04 * S,
    eaveY: 2.26 * S,
    rHub: 0.16 * S,
    rCap: 0.24 * S,
    rRunner: 0.052 * S,
    runnerOffsetY: -0.24 * S,
    tiltRad,
    hasStallRig: hasStallRig ? 1 : 0
  });

  const matCanopyA = makeMat('mat_canopy_primary', 'cloth_accent', { color: pal.canopyA, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
  const matCanopyB = makeMat('mat_canopy_stripe', 'cloth_accent', { color: pal.canopyB, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
  const matTrim = makeMat('mat_canopy_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.06 });
  const matBase = makeMat('mat_stand_shell', 'primary_surface', { color: pal.base, roughness: 0.44, metalness: 0.06 });
  const matConcrete = makeMat('mat_stand_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matSteel = makeMat('mat_pole_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBag = makeMat('mat_sandbag_cloth', 'cloth_accent', { color: '#C8A97E', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
  const matLampGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF7E6', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false });
  const matLampGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pasar_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canopy_primary) matByName.mat_canopy_primary.color.set(p.canopyA);
    if (matByName.mat_canopy_stripe) matByName.mat_canopy_stripe.color.set(p.canopyB);
    if (matByName.mat_canopy_trim) matByName.mat_canopy_trim.color.set(p.trim);
    if (matByName.mat_stand_shell) matByName.mat_stand_shell.color.set(p.base);
    if (matByName.mat_stand_concrete) matByName.mat_stand_concrete.color.set(p.concrete);
    if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Weighted Concrete & Rubberized Hawker Base Stand
  const standProfile = [
    [0, 0],
    [L.rBase * 1.04, 0],
    [L.rBase * 1.04, 0.035 * S],
    [L.rBase * 0.96, 0.055 * S],
    [L.rBase * 0.88, L.baseH * 0.86],
    [L.rBase * 0.72, L.baseH],
    [0, L.baseH]
  ];
  const standGeo = makeLatheProfile(standProfile, 16);
  const standMesh = markNamedPart(makeMesh('umbrella_weighted_base', standGeo, matConcrete));
  animGroup.add(standMesh);
  standGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.016 * S, 2, 2.4));
  for (let fi = 0; fi < 4; fi++) {
    const fAng = (fi * Math.PI) / 2 + Math.PI / 4;
    const pad = makeMesh(`base_foot_pad_${fi + 1}`, footPadGeo, matBase);
    pad.position.set(Math.sin(fAng) * (L.rBase * 0.90), 0.028 * S, Math.cos(fAng) * (L.rBase * 0.90));
    pad.rotation.y = fAng;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const socketCollarGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.095 * S, 0.03 * S],
    [0.068 * S, 0.05 * S],
    [0.064 * S, 0.22 * S],
    [0.076 * S, 0.24 * S],
    [0.076 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 14);
  const socketCollar = markNamedPart(makeMesh('base_pole_collar', socketCollarGeo, matBase));
  socketCollar.position.set(0, L.baseH - 0.015 * S, 0);
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const baseKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, 2.5));
  const baseKnob = makeMesh('base_tension_knob', baseKnobGeo, matBrass);
  baseKnob.position.set(0, L.baseH + 0.18 * S, 0.082 * S);
  animGroup.add(baseKnob);
  baseKnobGeo.dispose();

  // 2. Telescopic Center Mast & Locking Collar
  const lowerPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot, L.poleSplitY - L.baseH + 0.04 * S],
    [0, L.poleSplitY - L.baseH + 0.04 * S]
  ], 14);
  const lowerPole = markNamedPart(makeMesh('mast_lower_pole', lowerPoleGeo, matSteel));
  lowerPole.position.set(0, L.baseH - 0.02 * S, 0);
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const clampCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.48, 0],
    [L.rPoleBot * 1.56, 0.02 * S],
    [L.rPoleBot * 1.56, 0.11 * S],
    [L.rPoleBot * 1.38, 0.13 * S],
    [0, 0.13 * S]
  ], 14);
  const clampCollar = markNamedPart(makeMesh('mast_height_clamp', clampCollarGeo, matBase));
  clampCollar.position.set(0, L.poleSplitY - 0.04 * S, 0);
  animGroup.add(clampCollar);
  clampCollarGeo.dispose();

  const clampLever = makeMesh('mast_clamp_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.088 * S, 0.009 * S, 2, 2.4)), matBrass);
  clampLever.position.set(0, L.poleSplitY + 0.025 * S, L.rPoleBot * 1.45 + 0.032 * S);
  animGroup.add(clampLever);

  const upperPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop, 0],
    [L.rPoleTop, L.knuckleY - L.poleSplitY + 0.04 * S],
    [0, L.knuckleY - L.poleSplitY + 0.04 * S]
  ], 14);
  const upperPole = markNamedPart(makeMesh('mast_upper_pole', upperPoleGeo, matSteel));
  upperPole.position.set(0, L.poleSplitY - 0.01 * S, 0);
  animGroup.add(upperPole);
  upperPoleGeo.dispose();

  const knuckleHousing = markNamedPart(makeMesh('mast_tilt_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.11 * S, 0.086 * S, 0.022 * S, 2, 2.4)), matBrass));
  knuckleHousing.position.set(0, L.knuckleY, 0);
  animGroup.add(knuckleHousing);

  // 3. Zeroed Canopy Tilt Pivot & Offset Group
  const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.knuckleY, 0], {
    role: 'canopy_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] }
  }));
  const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const localEaveY = L.eaveY - L.knuckleY;
  const crownStemH = localEaveY + L.canopyRise;
  const crownStemGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 0.96, 0],
    [L.rPoleTop * 0.96, crownStemH],
    [0, crownStemH]
  ], 12);
  const crownStem = makeMesh('canopy_center_spindle', crownStemGeo, matSteel);
  canopyOffset.add(crownStem);
  crownStemGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, 0],
    [L.rRunner * 1.15, 0],
    [L.rRunner * 1.15, 0.025 * S],
    [L.rRunner * 0.92, 0.04 * S],
    [L.rRunner * 0.92, 0.11 * S],
    [L.rRunner * 1.18, 0.13 * S],
    [L.rRunner * 1.18, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  const runnerY = localEaveY + L.runnerOffsetY;
  const runnerMesh = markNamedPart(makeMesh('canopy_sliding_runner', runnerGeo, matBase));
  runnerMesh.position.set(0, runnerY, 0);
  canopyOffset.add(runnerMesh);
  runnerGeo.dispose();

  // 4. Eight-Gore Striped Canopy Dome, Scalloped Valances & Under-Rib Mechanics
  const goreCount = 8;
  const halfStep = Math.PI / goreCount;
  const tanHalf = Math.tan(halfStep);
  const gorePath = [
    [0, localEaveY + L.canopyRise, 0.075 * S],
    [0, localEaveY + L.canopyRise * 0.78, L.canopyR * 0.36],
    [0, localEaveY + L.canopyRise * 0.44, L.canopyR * 0.70],
    [0, localEaveY, L.canopyR]
  ];
  const goreStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.022 * S, scaleY: 2 * 0.075 * S * tanHalf * 0.98 },
    { t: 0.35, profile: 'rect', scaleX: 0.024 * S, scaleY: 2 * (L.canopyR * 0.36) * tanHalf * 0.982 },
    { t: 0.70, profile: 'rect', scaleX: 0.024 * S, scaleY: 2 * (L.canopyR * 0.70) * tanHalf * 0.985 },
    { t: 1.0, profile: 'rect', scaleX: 0.026 * S, scaleY: 2 * L.canopyR * tanHalf * 0.985 }
  ];
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 10, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: false
  });

  const valW = 2 * (L.canopyR - 0.015 * S) * tanHalf * 0.965;
  const valHalfW = valW * 0.5;
  const valPts = [
    [-valHalfW, L.valanceH * 0.5],
    [valHalfW, L.valanceH * 0.5],
    [valHalfW * 0.98, -L.valanceH * 0.22],
    [valHalfW * 0.52, -L.valanceH * 0.5],
    [0, -L.valanceH * 0.30],
    [-valHalfW * 0.52, -L.valanceH * 0.5],
    [-valHalfW * 0.98, -L.valanceH * 0.22]
  ];
  const valanceGeo = makeBeveledExtrude(valPts, 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 });
  const trimPipingGeo = bakeConvexEdgeHighlight(makeRoundedBox(valW * 0.96, 0.026 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const ribTipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

  let frontValanceMesh = null;
  let backValanceMesh = null;

  for (let i = 0; i < goreCount; i++) {
    const theta = i * ((Math.PI * 2) / goreCount);
    const goreMat = i % 2 === 0 ? matCanopyA : matCanopyB;

    const gore = makeMesh(`canopy_gore_${i + 1}`, goreGeo, goreMat);
    gore.rotation.y = theta;
    canopyOffset.add(gore);

    const valZ = L.canopyR - 0.018 * S;
    const val = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, goreMat);
    val.position.set(Math.sin(theta) * valZ, localEaveY - L.valanceH * 0.5 + 0.014 * S, Math.cos(theta) * valZ);
    val.rotation.y = theta;
    canopyOffset.add(val);
    if (i === 0) frontValanceMesh = val;
    if (i === 4) backValanceMesh = val;

    const piping = makeMesh(`canopy_eave_trim_${i + 1}`, trimPipingGeo, matTrim);
    piping.position.set(Math.sin(theta) * (valZ + 0.006 * S), localEaveY + 0.004 * S, Math.cos(theta) * (valZ + 0.006 * S));
    piping.rotation.y = theta;
    canopyOffset.add(piping);

    // Structural seam rib + lower stretcher strut along gore boundary
    const ribAng = theta + halfStep;
    const ribOuterR = L.canopyR + 0.025 * S;
    const ribTopPt = [0, localEaveY + L.canopyRise - 0.012 * S, 0];
    const ribMidPt = [Math.sin(ribAng) * (L.canopyR * 0.56), localEaveY + L.canopyRise * 0.46 - 0.024 * S, Math.cos(ribAng) * (L.canopyR * 0.56)];
    const ribEndPt = [Math.sin(ribAng) * ribOuterR, localEaveY - 0.012 * S, Math.cos(ribAng) * ribOuterR];

    makeStrutBetween(`canopy_rib_${i + 1}`, ribTopPt, ribEndPt, [0.014 * S, 0.012 * S], matSteel, { parent: canopyOffset, embed: 0.015 * S });
    makeStrutBetween(`canopy_stretcher_${i + 1}`, [0, runnerY + 0.09 * S, 0], ribMidPt, 0.011 * S, matSteel, { parent: canopyOffset, embed: 0.015 * S });

    const tipCap = makeMesh(`canopy_rib_tip_${i + 1}`, ribTipGeo, matBrass);
    tipCap.position.set(ribEndPt[0], ribEndPt[1], ribEndPt[2]);
    canopyOffset.add(tipCap);
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  trimPipingGeo.dispose();
  ribTipGeo.dispose();

  // 5. Crown Vent Cap & Brass Finial
  const ventCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap * 0.94, 0.035 * S],
    [L.rCap * 0.60, 0.085 * S],
    [0.055 * S, 0.11 * S],
    [0, 0.115 * S]
  ], 16);
  const ventCap = markNamedPart(makeMesh('canopy_vent_cap', ventCapGeo, matTrim));
  ventCap.position.set(0, localEaveY + L.canopyRise - 0.008 * S, 0);
  canopyOffset.add(ventCap);
  ventCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.026 * S, 0.03 * S],
    [0.046 * S, 0.075 * S],
    [0.036 * S, 0.11 * S],
    [0, 0.135 * S]
  ], 14);
  const finial = markNamedPart(makeMesh('canopy_brass_finial', finialGeo, matBrass));
  finial.position.set(0, localEaveY + L.canopyRise + 0.095 * S, 0);
  canopyOffset.add(finial);
  finialGeo.dispose();

  // 6. Valance Cultural Motif Decals (Front & Back 4-View Polish)
  const matValanceDecal = makeCanvasDecal('mat_valance_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.canopyA, primaryColor: pal.trim, accentColor: pal.canopyB
    });
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  if (frontValanceMesh) {
    mountSurfaceDecal('valance_front_motif', frontValanceMesh, matValanceDecal, [valW * 0.56, L.valanceH * 0.58], {
      face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: canopyOffset
    });
  }
  if (backValanceMesh) {
    mountSurfaceDecal('valance_back_motif', backValanceMesh, matValanceDecal, [valW * 0.56, L.valanceH * 0.58], {
      face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: canopyOffset
    });
  }

  // 7. Structure Knob: Hawker Stall Rig (Hanging Lantern, Signboard, Battery Pack, Sandbags)
  if (hasStallRig) {
    // 7a. Weighted sandbags draped across base (hero asymmetry, strictly grounded)
    const bagGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.45, scaleY: 0.54, scaleZ: 0.88, seed: 19 });
    for (const [bi, bx, bz, bry] of [[1, -0.22 * S, 0.14 * S, 0.55], [2, 0.21 * S, -0.15 * S, -0.62]]) {
      const bag = makeMesh(`base_sandbag_${bi}`, bagGeo, matBag);
      bag.position.set(bx, L.baseH + 0.032 * S, bz);
      bag.rotation.y = bry;
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // 7b. Clip-on 12V battery box on lower mast (+X side)
    const batClamp = makeMesh('battery_mast_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.5)), matBase);
    batClamp.position.set(0, L.baseH + 0.42 * S, 0);
    const batBox = markNamedPart(makeMesh('hawker_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.13 * S, 0.020 * S, 2, 2.4)), matBase));
    batBox.position.set(0.11 * S, L.baseH + 0.42 * S, 0);
    const batLed = makeMesh('battery_status_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matLampGlow, false);
    batLed.position.set(0.11 * S, L.baseH + 0.48 * S, 0.068 * S);
    animGroup.add(batClamp, batBox, batLed);

    // 7c. Hanging Hawker Stall Menu Signboard on -X bracket arm
    const armY = L.poleSplitY + 0.34 * S;
    makeStrutBetween('sign_bracket_arm', [0, armY, 0], [-0.56 * S, armY, 0.04 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    const signBoard = markNamedPart(makeMesh('hawker_menu_signboard', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.28 * S, 0.034 * S, 0.012 * S, 2, 2.5)), matWood));
    signBoard.position.set(-0.34 * S, armY - 0.24 * S, 0.04 * S);
    animGroup.add(signBoard);
    for (const dx of [-0.15 * S, 0.15 * S]) {
      makeStrutBetween(`sign_chain_${dx < 0 ? 'l' : 'r'}`, [-0.34 * S + dx, armY, 0.04 * S], [-0.34 * S + dx, armY - 0.10 * S, 0.04 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const matMenuDecal = makeCanvasDecal('mat_hawker_menu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.canopyA;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = pal.canopyA;
      ctx2d.fillRect(28, 28, w - 56, 62);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 38px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PASAR MALAM', w * 0.5, 60, w - 76);
      ctx2d.fillStyle = '#3B2818';
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.fillText('NASI LEMAK · KOPI', w * 0.5, 138, w - 72);
      ctx2d.fillStyle = '#B84A24';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('RM 5.00', w * 0.5, 198, w - 72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06 });

    mountSurfaceDecal('hawker_menu_front', signBoard, matMenuDecal, [0.43 * S, 0.23 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('hawker_menu_back', signBoard, matMenuDecal, [0.43 * S, 0.23 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7d. Hanging Night Market Bulb & Enamel Shade under front-right rib
    const lampX = L.canopyR * 0.34;
    const lampZ = L.canopyR * 0.28;
    const lampTopY = localEaveY + L.canopyRise * 0.42;
    const lampShadeY = localEaveY - 0.06 * S;
    makeStrutBetween('lantern_drop_cord', [lampX, lampTopY, lampZ], [lampX, lampShadeY + 0.06 * S, lampZ], 0.008 * S, matBase, { parent: canopyOffset, embed: 0.015 * S });

    const shadeGeo = makeLatheProfile([
      [0, 0.08 * S],
      [0.036 * S, 0.08 * S],
      [0.044 * S, 0.05 * S],
      [0.145 * S, 0.01 * S],
      [0.155 * S, 0],
      [0.135 * S, 0],
      [0.035 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 16);
    const lanternShade = markNamedPart(makeMesh('hawker_lantern_shade', shadeGeo, matTrim));
    lanternShade.position.set(lampX, lampShadeY, lampZ);
    canopyOffset.add(lanternShade);
    shadeGeo.dispose();

    const bulbCore = markNamedPart(makeMesh('hawker_lantern_bulb', new THREE.SphereGeometry(0.048 * S, 12, 10), matLampGlow, false));
    bulbCore.position.set(lampX, lampShadeY - 0.025 * S, lampZ);
    const bulbGlass = makeMesh('hawker_lantern_glass', new THREE.SphereGeometry(0.066 * S, 12, 10), matLampGlass, false);
    bulbGlass.position.set(lampX, lampShadeY - 0.025 * S, lampZ);
    canopyOffset.add(bulbCore, bulbGlass);
  }

  // 8. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0, L.canopyR * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', canopyOffset, [0, localEaveY - 0.10 * S, L.canopyR * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', canopyOffset, [0, localEaveY + L.canopyRise + 0.23 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([standMesh, lowerPole, upperPole], {
    name: 'col_umbrella_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyOffset, {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyOffset,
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