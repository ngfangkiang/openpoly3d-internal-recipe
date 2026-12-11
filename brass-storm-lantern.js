// Asset: brass_storm_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'brass_storm_lantern',
  name: 'Brass Storm Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hangable_prop', 'light_source', 'openable_vent', 'customizable_colorway'],
  sceneTags: ['lantern', 'brass', 'storm', 'lighting', 'lamp', 'maritime', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside storm glass globe at flame core for fire, spark, or smoke VFX',
    top_stack: 'Top of hinged storm ventilator finial for hanging hooks or small charms',
    wall_mount: 'Rear mounting point for wall brackets or timber posts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'copper_mariner', 'iron_lighthouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.62,
      step: 0.02
    },
    guardBars: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasSideReflector: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Brass Storm Lantern',
      values: { colorway: 'aged_brass', accentColor: '', lanternHeight: 0.50, guardBars: 6, hasSideReflector: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Lighthouse Lamp',
      values: { colorway: 'iron_lighthouse', accentColor: '', lanternHeight: 0.42, guardBars: 4, hasSideReflector: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Mariner Hurricane',
      values: { colorway: 'copper_mariner', accentColor: '', lanternHeight: 0.62, guardBars: 8, hasSideReflector: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Storm Beacon',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', lanternHeight: 0.52, guardBars: 6, hasSideReflector: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Vent Arcane Lantern',
      values: { colorway: 'copper_mariner', accentColor: '#00E5FF', lanternHeight: 0.46, guardBars: 8, hasSideReflector: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_mounted_lantern_bracket',
    'wooden_camp_stool',
    'brass_oil_canister',
    'weathered_harbor_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'copper_mariner', 'iron_lighthouse'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.62, 0.50);
  const guardBars = clampInt(options.guardBars, 4, 8, 6);
  const hasSideReflector = options.hasSideReflector !== undefined ? Boolean(options.hasSideReflector) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, guardBars, hasSideReflector, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aged_brass:      { primary: '#D4A24C', trim: '#6B4E2E', dark: '#3A312A', wood: '#6E4726', leather: '#5A3A22', glass: '#D9F0F8', flame: '#FF9E2C', core: '#FFF2B2', reflector: '#E8C574' },
    copper_mariner:  { primary: '#C9784B', trim: '#5E4234', dark: '#2F363D', wood: '#7A4F2B', leather: '#4D3220', glass: '#CFEFF6', flame: '#FF8A2B', core: '#FFEFC2', reflector: '#E3A479' },
    iron_lighthouse: { primary: '#56616E', trim: '#D4A24C', dark: '#2E343D', wood: '#8B5A32', leather: '#4A3628', glass: '#C7E8F5', flame: '#FFB347', core: '#FFF6D6', reflector: '#C2CDD9' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const coreHex = resolveHex(accentColor, pal.core);

  const S = lanternHeight / 0.50;
  const rBaseFoot = 0.118 * S;
  const rFount = 0.112 * S;
  const fountBellyY = 0.048 * S;
  const fountTopY = 0.098 * S;
  const rBurner = 0.068 * S;
  const burnerH = 0.040 * S;
  const globeBotY = fountTopY + burnerH - 0.008 * S;
  const globeH = 0.178 * S;
  const globeTopY = globeBotY + globeH;
  const globeMidY = globeBotY + globeH * 0.50;
  const rGlobeNeck = 0.056 * S;
  const rGlobeMax = 0.088 * S;
  const rCage = rGlobeMax + 0.015 * S;
  const chimneyBotY = globeTopY - 0.006 * S;
  const chimneyH = 0.064 * S;
  const rChimney = 0.064 * S;
  const rChimneySkirt = 0.092 * S;
  const capHingeY = chimneyBotY + chimneyH;
  const rCapRim = 0.072 * S;
  const capH = 0.048 * S;
  const finialH = 0.028 * S;
  const bailY = chimneyBotY + chimneyH * 0.54;
  const rBailEar = rChimney + 0.010 * S;
  const bailTopY = capHingeY + capH + finialH + 0.064 * S;
  const draftSpanX = rCage + 0.028 * S;
  const reflectorZ = rCage + 0.022 * S;
  const L = strictLayout({
    S, rBaseFoot, rFount, fountBellyY, fountTopY,
    rBurner, burnerH, globeBotY, globeH, globeTopY, globeMidY,
    rGlobeNeck, rGlobeMax, rCage, chimneyBotY, chimneyH,
    rChimney, rChimneySkirt, capHingeY, rCapRim, capH, finialH,
    bailY, rBailEar, bailTopY, draftSpanX, reflectorZ
  });

  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.primary, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_lantern_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
  });
  const matReflector = makeMat('mat_lantern_reflector', 'primary_surface', {
    color: pal.reflector, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false,
    emissive: flameHex, emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.38,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_lantern_flame_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.02,
    emissive: coreHex, emissiveIntensity: nightMode ? 2.20 : 0.52,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.52,
    nightEmissive: coreHex, nightEmissiveIntensity: 2.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.primary);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_dark) matByName.mat_lantern_dark.color.set(p.dark);
    if (matByName.mat_lantern_reflector) matByName.mat_lantern_reflector.color.set(p.reflector);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) {
      matByName.mat_lantern_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_glass, fHex, 0.0);
      setNightEmissive(matByName.mat_lantern_glass, fHex, 0.22);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.38);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_flame_core) {
      matByName.mat_lantern_flame_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_flame_core, cHex, 0.52);
      setNightEmissive(matByName.mat_lantern_flame_core, cHex, 2.20);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Oil Fount Base & Foot Pads
  const fountGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseFoot * 0.96, 0],
    [L.rBaseFoot, 0.008 * S],
    [L.rBaseFoot * 0.98, 0.018 * S],
    [L.rBaseFoot * 0.90, 0.024 * S],
    [L.rFount * 0.96, 0.032 * S],
    [L.rFount, L.fountBellyY],
    [L.rFount * 0.98, 0.064 * S],
    [L.rFount * 0.84, 0.080 * S],
    [L.rBurner * 1.06, 0.092 * S],
    [L.rBurner * 0.98, L.fountTopY],
    [0, L.fountTopY]
  ], segLathe, null, 38);
  const fountMesh = markNamedPart(makeMesh('lantern_fount_body', fountGeo, matBrass));
  animGroup.add(fountMesh);
  fountGeo.dispose();

  const fountBandGeo = new THREE.TorusGeometry(L.rFount + 0.002 * S, 0.0065 * S, 8, segLathe);
  const fountBand = makeMesh('lantern_fount_band', fountBandGeo, matTrim);
  fountBand.rotation.x = Math.PI * 0.5;
  fountBand.position.y = L.fountBellyY;
  animGroup.add(fountBand);
  fountBandGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const pad = makeMesh(`lantern_foot_pad_${i + 1}`, padGeo, matDark);
    pad.position.set(Math.sin(ang) * (L.rBaseFoot - 0.010 * S), 0.007 * S, Math.cos(ang) * (L.rBaseFoot - 0.010 * S));
    pad.rotation.y = ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`lantern_fount_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * (L.rFount + 0.005 * S), L.fountBellyY, Math.cos(ang) * (L.rFount + 0.005 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Front Curved Brass Nameplate + Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.032 * S, 0.007 * S, 0.34, 0.0, { segX: 8, segY: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('lantern_nameplate', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.fountBellyY + 0.002 * S, L.rFount + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_lantern_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D37A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORM NO. 7', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('lantern_nameplate_decal', plaqueMesh, matPlateDecal, [0.068 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Asymmetric Fuel Filler Spout & Knurled Cap (-X, +Z shoulder)
  const fillerGroup = K.makeGroup('lantern_filler_group');
  fillerGroup.position.set(-0.068 * S, 0.072 * S, 0.062 * S);
  fillerGroup.rotation.set(0.32, -0.78, 0.34);
  animGroup.add(fillerGroup);

  const fillerNeckGeo = makeLatheProfile([
    [0, -0.016 * S], [0.015 * S, -0.016 * S], [0.015 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  fillerGroup.add(makeMesh('lantern_filler_neck', fillerNeckGeo, matTrim));
  fillerNeckGeo.dispose();

  const fillerCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.021 * S, 0.017 * S, 0.45), 0.011 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }));
  const fillerCap = markNamedPart(makeMesh('lantern_filler_cap', fillerCapGeo, matBrass));
  fillerCap.position.y = 0.022 * S;
  fillerGroup.add(fillerCap);
  fillerCapGeo.dispose();

  // Asymmetric Oil Pressure Dial Gauge (+X, +Z shoulder)
  const gaugeGroup = K.makeGroup('lantern_gauge_group');
  gaugeGroup.position.set(0.066 * S, 0.074 * S, 0.060 * S);
  gaugeGroup.rotation.set(0.42, 0.78, -0.22);
  animGroup.add(gaugeGroup);

  const rGauge = 0.021 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.016 * S], [rGauge * 0.72, -0.016 * S], [rGauge * 0.72, 0.002 * S],
    [rGauge, 0.006 * S], [rGauge, 0.016 * S], [rGauge * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('lantern_gauge_bezel', gaugeBezelGeo, matTrim));
  gaugeGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lantern_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A312A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = (Math.PI * 0.75) + (t / 8) * (Math.PI * 1.5);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.70), cy + Math.sin(a) * (r * 0.70));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A312A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10 });
  mountSurfaceDecal('lantern_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.66, rGauge * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: gaugeGroup
  });

  // 2. Burner Gallery, Wick Regulator & Globe-Lift Lever
  const burnerGeo = makeLatheProfile([
    [0, L.fountTopY - 0.008 * S],
    [L.rBurner, L.fountTopY - 0.008 * S],
    [L.rBurner * 1.06, L.fountTopY + 0.010 * S],
    [L.rBurner * 0.96, L.fountTopY + 0.022 * S],
    [L.rGlobeNeck * 1.18, L.fountTopY + L.burnerH - 0.004 * S],
    [L.rGlobeNeck * 1.12, L.fountTopY + L.burnerH + 0.004 * S],
    [0, L.fountTopY + L.burnerH + 0.004 * S]
  ], segLathe, null, 38);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_collar', burnerGeo, matTrim));
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const wickDomeGeo = makeLatheProfile([
    [0, L.globeBotY - 0.004 * S],
    [0.036 * S, L.globeBotY - 0.004 * S],
    [0.034 * S, L.globeBotY + 0.018 * S],
    [0.020 * S, L.globeBotY + 0.032 * S],
    [0, L.globeBotY + 0.034 * S]
  ], 18);
  animGroup.add(makeMesh('lantern_wick_cone', wickDomeGeo, matBrass));
  wickDomeGeo.dispose();

  const wickStripGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const wickStrip = makeMesh('lantern_wick_tip', wickStripGeo, matDark);
  wickStrip.position.set(0, L.globeBotY + 0.036 * S, 0);
  animGroup.add(wickStrip);
  wickStripGeo.dispose();

  // Wick Adjuster Thumbwheel (+X side)
  const wickMidY = L.fountTopY + L.burnerH * 0.48;
  makeStrutBetween('lantern_wick_stem', [L.rBurner * 0.65, wickMidY, 0], [L.rBurner + 0.032 * S, wickMidY, 0], 0.005 * S, matTrim, { parent: animGroup });
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.019 * S, 0.015 * S, 0.45), 0.007 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }));
  const wickWheel = markNamedPart(makeMesh('lantern_wick_wheel', wheelGeo, matBrass));
  wickWheel.position.set(L.rBurner + 0.034 * S, wickMidY, 0);
  animGroup.add(wickWheel);
  wheelGeo.dispose();

  // Articulated Globe-Lift Lever (-X side)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rBurner * 0.96, wickMidY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 25] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.52, 0, 0] });
  const leverArmGeo = makeTaperedTube([
    [0.012 * S, 0, 0],
    [-0.022 * S, 0, 0],
    [-0.032 * S, -0.006 * S, 0.022 * S],
    [-0.028 * S, -0.012 * S, 0.044 * S]
  ], 0.0048 * S, 12, 8);
  leverOffset.add(makeMesh('lantern_lift_lever', leverArmGeo, matTrim));
  leverArmGeo.dispose();
  const leverKnobGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const leverKnob = makeMesh('lantern_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(-0.028 * S, -0.012 * S, 0.046 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 3. Energy Core Flame (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeBotY + 0.042 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.6 }
  }));
  const flameOuterGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0.008 * S],
    [0.022 * S, 0.026 * S],
    [0.016 * S, 0.052 * S],
    [0.007 * S, 0.072 * S],
    [0, 0.084 * S]
  ], 16);
  corePivot.add(makeMesh('lantern_flame_outer', flameOuterGeo, matFlame, false));
  flameOuterGeo.dispose();

  const flameInnerGeo = makeLatheProfile([
    [0, 0.006 * S],
    [0.011 * S, 0.016 * S],
    [0.012 * S, 0.034 * S],
    [0.005 * S, 0.052 * S],
    [0, 0.058 * S]
  ], 12);
  corePivot.add(makeMesh('lantern_flame_core', flameInnerGeo, matFlameCore, false));
  flameInnerGeo.dispose();

  // 4. Bulged Storm Glass Globe
  const glassGeo = makeLatheProfile([
    [0, L.globeBotY],
    [L.rGlobeNeck, L.globeBotY],
    [L.rGlobeNeck * 1.04, L.globeBotY + 0.016 * S],
    [L.rGlobeMax * 0.94, L.globeBotY + L.globeH * 0.28],
    [L.rGlobeMax, L.globeBotY + L.globeH * 0.48],
    [L.rGlobeMax * 0.96, L.globeBotY + L.globeH * 0.68],
    [L.rGlobeNeck * 1.06, L.globeTopY - 0.018 * S],
    [L.rGlobeNeck, L.globeTopY],
    [0, L.globeTopY]
  ], segLathe, null, 55);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Twin Side Air-Draft Tubes + Ferrules (±X)
  const ferruleGeo = makeLatheProfile([
    [0, -0.010 * S], [0.013 * S, -0.010 * S], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tubePts = [
      [sx * (L.rFount * 0.78), L.fountTopY - 0.016 * S, 0],
      [sx * (L.rFount * 1.02), L.fountTopY + 0.018 * S, 0],
      [sx * L.draftSpanX, L.globeBotY + L.globeH * 0.25, 0],
      [sx * L.draftSpanX, L.globeBotY + L.globeH * 0.78, 0],
      [sx * (L.rChimney * 1.38), L.chimneyBotY + L.chimneyH * 0.36, 0],
      [sx * (L.rChimney * 0.85), L.chimneyBotY + L.chimneyH * 0.48, 0]
    ];
    const draftGeo = makeTaperedTube(tubePts, 0.0105 * S, 20, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`lantern_draft_tube_${tag}`, draftGeo, matBrass)));
    draftGeo.dispose();

    const fBot = makeMesh(`lantern_draft_ferrule_bot_${tag}`, ferruleGeo, matTrim);
    fBot.position.set(sx * (L.rFount * 0.86), L.fountTopY - 0.008 * S, 0);
    fBot.rotation.z = -sx * 0.48;
    animGroup.add(fBot);

    const fTop = makeMesh(`lantern_draft_ferrule_top_${tag}`, ferruleGeo, matTrim);
    fTop.position.set(sx * (L.rChimney * 1.04), L.chimneyBotY + L.chimneyH * 0.44, 0);
    fTop.rotation.z = sx * 1.32;
    animGroup.add(fTop);
  }
  ferruleGeo.dispose();

  // 6. Protective Wire Cage Rings & Parametric Guard Bars (`guardBars`: 4, 6, or 8)
  const cageRingHeights = [
    [L.globeBotY + L.globeH * 0.16, L.rGlobeMax * 0.94 + 0.015 * S, 'bot'],
    [L.globeMidY, L.rCage, 'mid'],
    [L.globeBotY + L.globeH * 0.84, L.rGlobeMax * 0.92 + 0.015 * S, 'top']
  ];
  for (const [ry, rr, rTag] of cageRingHeights) {
    const ringGeo = new THREE.TorusGeometry(rr, 0.0046 * S, 8, segLathe);
    const ringMesh = makeMesh(`lantern_cage_ring_${rTag}`, ringGeo, matTrim);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.y = ry;
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  for (let i = 0; i < guardBars; i++) {
    // Distribute evenly while avoiding ±X draft tube angles (0 & PI)
    const halfCount = guardBars / 2;
    const isFront = i < halfCount;
    const idx = isFront ? i : i - halfCount;
    const frac = (idx + 0.5) / halfCount;
    const ang = isFront
      ? (-Math.PI * 0.36 + frac * Math.PI * 0.72)
      : (Math.PI * 0.64 + frac * Math.PI * 0.72);
    const sa = Math.sin(ang);
    const ca = Math.cos(ang);
    const rLow = L.rGlobeNeck * 1.12;
    const rMid = L.rCage;
    const rTop = L.rChimney * 0.96;
    const barPts = [
      [sa * rLow, L.globeBotY - 0.008 * S, ca * rLow],
      [sa * (rMid * 0.96), L.globeBotY + L.globeH * 0.22, ca * (rMid * 0.96)],
      [sa * rMid, L.globeMidY, ca * rMid],
      [sa * (rMid * 0.94), L.globeBotY + L.globeH * 0.80, ca * (rMid * 0.94)],
      [sa * rTop, L.chimneyBotY + 0.012 * S, ca * rTop]
    ];
    const barGeo = makeTaperedTube(barPts, 0.0044 * S, 14, 8);
    animGroup.add(makeMesh(`lantern_guard_bar_${i + 1}`, barGeo, matTrim));
    barGeo.dispose();
  }

  // 7. Upper Chimney Mixing Chamber & Rain Shield Skirt
  const chimneyGeo = makeLatheProfile([
    [0, L.chimneyBotY],
    [L.rChimney * 0.96, L.chimneyBotY],
    [L.rChimneySkirt, L.chimneyBotY + 0.012 * S],
    [L.rChimneySkirt * 0.96, L.chimneyBotY + 0.020 * S],
    [L.rChimney, L.chimneyBotY + 0.026 * S],
    [L.rChimney, L.capHingeY - 0.008 * S],
    [L.rCapRim, L.capHingeY],
    [0, L.capHingeY]
  ], segLathe, null, 36);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney_drum', chimneyGeo, matBrass));
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const ventRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`lantern_vent_rib_${i + 1}`, ventRibGeo, matDark);
    rib.position.set(Math.sin(ang) * (L.rChimney - 0.001 * S), L.chimneyBotY + 0.042 * S, Math.cos(ang) * (L.rChimney - 0.001 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  // 8. Hinged Storm Ventilator Cap (`lid_pivot` at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.capHingeY, -L.rCapRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.10, 0, 0] });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 10);
  const hingeBarrel = makeMesh('lantern_hinge_knuckle', hingeBarrelGeo, matTrim);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rCapRim * 1.06, -0.002 * S],
    [L.rCapRim * 1.08, 0.008 * S],
    [L.rCapRim * 0.88, 0.018 * S],
    [L.rCapRim * 0.72, 0.032 * S],
    [L.rCapRim * 0.42, L.capH],
    [0, L.capH]
  ], segLathe, null, 38);
  const capMesh = markNamedPart(makeMesh('lantern_vent_cap', capGeo, matBrass));
  capMesh.position.set(0, 0, L.rCapRim);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.capH - 0.004 * S],
    [0.016 * S, L.capH - 0.004 * S],
    [0.011 * S, L.capH + 0.008 * S],
    [0.018 * S, L.capH + 0.018 * S],
    [0.009 * S, L.capH + L.finialH],
    [0, L.capH + L.finialH + 0.004 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('lantern_cap_finial', finialGeo, matTrim));
  finialMesh.position.set(0, 0, L.rCapRim);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const capLatch = makeMesh('lantern_cap_latch', latchGeo, matTrim);
  capLatch.position.set(0, -0.004 * S, L.rCapRim * 2.04);
  lidOffset.add(capLatch);
  latchGeo.dispose();

  // 9. Swinging Bail Carry Handle (`bail_pivot`) + Turned Wooden Grip
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`lantern_bail_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
    ear.position.set(sx * L.rBailEar, L.bailY, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.bailY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 105] },
    defaultOpenRatio: 0
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [0, 0, 0] });
  const bailH = L.bailTopY - L.bailY;
  const bailPts = [
    [-L.rBailEar, 0, 0],
    [-L.rBailEar - 0.028 * S, bailH * 0.24, 0],
    [-L.rBailEar - 0.022 * S, bailH * 0.68, 0],
    [-0.048 * S, bailH, 0],
    [0.048 * S, bailH, 0],
    [L.rBailEar + 0.022 * S, bailH * 0.68, 0],
    [L.rBailEar + 0.028 * S, bailH * 0.24, 0],
    [L.rBailEar, 0, 0]
  ];
  const bailWireGeo = makeTaperedTube(bailPts, 0.0052 * S, 24, 8);
  bailOffset.add(markNamedPart(makeMesh('lantern_bail_wire', bailWireGeo, matTrim)));
  bailWireGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.011 * S, -0.044 * S],
    [0.015 * S, -0.032 * S],
    [0.017 * S, 0],
    [0.015 * S, 0.032 * S],
    [0.011 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const bailGrip = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matWood));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, bailH, 0);
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  const gripWrapGeo = new THREE.TorusGeometry(0.0165 * S, 0.0032 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const gw = makeMesh(`lantern_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, gripWrapGeo, matLeather);
    gw.rotation.y = Math.PI * 0.5;
    gw.position.set(sx * 0.036 * S, bailH, 0);
    bailOffset.add(gw);
  }
  gripWrapGeo.dispose();

  // 10. Optional Curved Brass Storm Reflector (`-Z` Back Focal Detail)
  if (hasSideReflector) {
    const refW = 0.165 * S;
    const refH = L.globeH * 0.88;
    const refGeo = bakeConvexEdgeHighlight(makeCurvedPatch(refW, refH, 0.008 * S, -0.34, -0.14, { segX: 12, segY: 8, oval: 0.72 }));
    const refMesh = markNamedPart(makeMesh('lantern_storm_reflector', refGeo, matReflector));
    refMesh.position.set(0, L.globeMidY, -L.reflectorZ);
    animGroup.add(refMesh);
    refGeo.dispose();

    const refBackZ = -L.reflectorZ - 0.010 * S;
    makeStrutBetween('lantern_ref_strut_bot', [0, L.globeBotY + 0.016 * S, refBackZ + 0.008 * S], [0, L.fountTopY + 0.018 * S, -L.rBurner * 0.90], 0.0065 * S, matTrim, { parent: animGroup });
    makeStrutBetween('lantern_ref_strut_top', [0, L.globeTopY - 0.016 * S, refBackZ + 0.008 * S], [0, L.chimneyBotY + 0.014 * S, -L.rChimney * 0.92], 0.0065 * S, matTrim, { parent: animGroup });

    const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 14);
    const hookRing = makeMesh('lantern_rear_hang_ring', hookRingGeo, matDark);
    hookRing.position.set(0, L.globeMidY + 0.022 * S, refBackZ - 0.006 * S);
    animGroup.add(hookRing);
    hookRingGeo.dispose();
  }

  // Sockets & Physics Collider
  addSocket('interior_socket', corePivot, [0, 0.032 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.capH + L.finialH + 0.004 * S, L.rCapRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.globeMidY, -(hasSideReflector ? L.reflectorZ + 0.018 * S : L.rCage + 0.010 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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