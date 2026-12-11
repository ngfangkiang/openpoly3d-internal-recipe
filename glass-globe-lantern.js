// Asset: glass_globe_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Glass Globe Lantern

export const meta = {
  id: 'glass_globe_lantern',
  name: 'Glass Globe Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'hangable_bail', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'glass', 'globe', 'lighting', 'camp', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial ring for hanging from hooks, chains, or shepherd posts',
    interior_socket: 'Inner burner flame core for attaching fire or spark VFX',
    slot_1: 'Center of the bail handle grip for character hand carry or ceiling hook'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_brass',
      options: ['vintage_brass', 'storm_iron', 'copper_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'wire_cage',
      options: ['wire_cage', 'heavy_guard', 'open_globe']
    },
    handleTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Brass Lantern',
      values: { colorway: 'vintage_brass', accentColor: '', globeSize: 1.0, cageStyle: 'wire_cage', handleTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Camp Lamp',
      values: { colorway: 'copper_camp', accentColor: '', globeSize: 0.80, cageStyle: 'open_globe', handleTilt: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Storm Iron Guard Lantern',
      values: { colorway: 'storm_iron', accentColor: '', globeSize: 1.25, cageStyle: 'heavy_guard', handleTilt: 0.2, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Amber Night Glow',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', globeSize: 1.05, cageStyle: 'wire_cage', handleTilt: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Copper Globe',
      values: { colorway: 'copper_camp', accentColor: '#00E5FF', globeSize: 1.15, cageStyle: 'open_globe', handleTilt: -0.6, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'iron_wall_lantern_bracket',
    'wooden_lantern_post',
    'brass_oil_can',
    'campfire_stone_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_brass', 'storm_iron', 'copper_camp'], 'vintage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeSize = clamp(options.globeSize, 0.80, 1.25, 1.0);
  const cageStyle = pick(options.cageStyle, ['wire_cage', 'heavy_guard', 'open_globe'], 'wire_cage');
  const handleTilt = clamp(options.handleTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeSize, cageStyle, handleTilt, nightMode, scale: scaleVal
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
    vintage_brass: { frame: '#B8893A', trim: '#E0B55E', wood: '#7C4F2B', gasket: '#343A42', glass: '#C6EBFF', flame: '#FF9E2C' },
    storm_iron:    { frame: '#3C444F', trim: '#B8C4D0', wood: '#5E3D24', gasket: '#262B33', glass: '#B2E0F7', flame: '#FFB347' },
    copper_camp:   { frame: '#B9643C', trim: '#E4A86B', wood: '#8D5B34', gasket: '#3B3432', glass: '#D4F2FF', flame: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBase = 0.148 * S * (0.92 + 0.08 * globeSize);
  const rFount = 0.162 * S * (0.88 + 0.12 * globeSize);
  const fountTopY = 0.174 * S;
  const galleryTopY = 0.218 * S;
  const rGlobe = 0.144 * S * globeSize;
  const globeH = 0.268 * S * globeSize;
  const globeBotY = galleryTopY - 0.006 * S;
  const globeMidY = globeBotY + globeH * 0.50;
  const globeTopY = globeBotY + globeH;
  const rHood = rGlobe * 0.76;
  const rBrim = rGlobe * (cageStyle === 'heavy_guard' ? 1.16 : 1.02);
  const hoodH = 0.132 * S;
  const hoodTopY = globeTopY + hoodH;
  const finialTopY = hoodTopY + 0.062 * S;
  const corePivotY = galleryTopY + 0.062 * S;
  const handlePivotY = globeTopY + 0.056 * S;
  const lugX = rHood * 0.88;
  const handleArchH = (finialTopY - handlePivotY) + 0.095 * S;
  const tubeOutX = rGlobe + 0.040 * S;
  const rGuard = rGlobe + 0.017 * S;

  const L = strictLayout({
    S, rBase, rFount, fountTopY, galleryTopY, rGlobe, globeH, globeBotY, globeMidY,
    globeTopY, rHood, rBrim, hoodH, hoodTopY, finialTopY, corePivotY, handlePivotY,
    lugX, handleArchH, tubeOutX, rGuard
  });

  const matFrame = makeMat('mat_lantern_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_lantern_grip', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matGasket = makeMat('mat_lantern_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_frame) matByName.mat_lantern_frame.color.set(p.frame);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_grip) matByName.mat_lantern_grip.color.set(p.wood);
    if (matByName.mat_lantern_gasket) matByName.mat_lantern_gasket.color.set(p.gasket);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
  });

  // Base pad & turned fuel fount
  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, 0.012 * S], [L.rBase * 0.90, 0.020 * S], [0, 0.020 * S]
  ], 24);
  const basePad = makeMesh('lantern_base_pad', basePadGeo, matGasket);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const fountGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBase * 0.98, 0.014 * S],
    [L.rBase * 1.02, 0.032 * S],
    [L.rBase * 0.94, 0.048 * S],
    [L.rFount * 0.98, 0.082 * S],
    [L.rFount, 0.106 * S],
    [L.rFount * 0.92, 0.138 * S],
    [L.rFount * 0.72, 0.162 * S],
    [L.rFount * 0.62, L.fountTopY],
    [0, L.fountTopY]
  ], 28);
  const fountMesh = markNamedPart(makeMesh('lantern_fount', fountGeo, matFrame));
  animGroup.add(fountMesh);
  fountGeo.dispose();

  const waistRing = makeMesh('lantern_waist_ring', new THREE.TorusGeometry(L.rFount + 0.002 * S, 0.009 * S, 10, 28), matTrim);
  waistRing.rotation.x = Math.PI / 2;
  waistRing.position.set(0, 0.098 * S, 0);
  animGroup.add(waistRing);

  // Lower gallery & glass seat gasket
  const galleryGeo = makeLatheProfile([
    [0, L.fountTopY - 0.008 * S],
    [L.rGlobe * 0.66, L.fountTopY - 0.008 * S],
    [L.rGlobe * 0.76, L.fountTopY + 0.010 * S],
    [L.rGlobe * 0.78, L.galleryTopY - 0.006 * S],
    [L.rGlobe * 0.70, L.galleryTopY],
    [0, L.galleryTopY]
  ], 24);
  const galleryMesh = markNamedPart(makeMesh('lantern_lower_gallery', galleryGeo, matTrim));
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const lowerGasketGeo = makeLatheProfile([
    [0, L.galleryTopY - 0.004 * S],
    [L.rGlobe * 0.66, L.galleryTopY - 0.004 * S],
    [L.rGlobe * 0.66, L.galleryTopY + 0.010 * S],
    [0, L.galleryTopY + 0.010 * S]
  ], 24);
  const lowerGasket = makeMesh('lantern_lower_gasket', lowerGasketGeo, matGasket);
  animGroup.add(lowerGasket);
  lowerGasketGeo.dispose();

  // Gallery decorative vent studs around perimeter
  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`lantern_gallery_stud_${i + 1}`, studGeo, matFrame);
    stud.position.set(Math.cos(ang) * (L.rGlobe * 0.77), L.fountTopY + 0.022 * S, Math.sin(ang) * (L.rGlobe * 0.77));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Asymmetric functional details: +X fuel filler cap, -X wick adjuster thumbwheel, +Z maker's plaque
  const fillerNeck = makeStrutBetween(
    'lantern_filler_neck',
    [L.rFount * 0.56, 0.132 * S, 0.048 * S],
    [L.rFount * 0.84, 0.168 * S, 0.072 * S],
    [0.018 * S, 0.016 * S],
    matTrim,
    { embed: 0.012 * S, radialSeg: 12, parent: animGroup }
  );
  fillerNeck.castShadow = true;

  const capGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const fillerCap = markNamedPart(makeMesh('lantern_filler_cap', capGeo, matTrim));
  fillerCap.position.set(L.rFount * 0.83, 0.165 * S, 0.071 * S);
  fillerCap.rotation.set(0.32, 0, -0.58);
  animGroup.add(fillerCap);
  capGeo.dispose();

  makeStrutBetween(
    'lantern_wick_shaft',
    [-L.rGlobe * 0.58, L.fountTopY + 0.020 * S, 0.026 * S],
    [-L.rGlobe * 1.08, L.fountTopY + 0.020 * S, 0.046 * S],
    0.0085 * S,
    matTrim,
    { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
  );

  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.028 * S, 0.021 * S, 0.48),
    0.012 * S,
    0.003 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const wickWheel = markNamedPart(makeMesh('lantern_wick_wheel', wheelGeo, matTrim));
  wickWheel.position.set(-L.rGlobe * 1.07, L.fountTopY + 0.020 * S, 0.045 * S);
  wickWheel.rotation.y = 0.34;
  animGroup.add(wickWheel);
  wheelGeo.dispose();

  const plaqueBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueBoss = markNamedPart(makeMesh('lantern_plaque_boss', plaqueBossGeo, matTrim));
  plaqueBoss.position.set(0, 0.098 * S, L.rFount - 0.002 * S);
  animGroup.add(plaqueBoss);
  plaqueBossGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B55E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 07 · GLOBE', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('lantern_plaque_decal', plaqueBoss, matPlaqueDecal, [0.092 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Inner burner, wick & energy core (core_pivot)
  const burnerGeo = makeLatheProfile([
    [0, L.galleryTopY - 0.006 * S],
    [0.054 * S, L.galleryTopY - 0.006 * S],
    [0.050 * S, L.galleryTopY + 0.028 * S],
    [0.032 * S, L.galleryTopY + 0.056 * S],
    [0.022 * S, L.galleryTopY + 0.064 * S],
    [0, L.galleryTopY + 0.064 * S]
  ], 18);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner', burnerGeo, matTrim));
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const wickGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const wickMesh = makeMesh('lantern_wick', wickGeo, matGasket);
  wickMesh.position.set(0, L.corePivotY + 0.006 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.8 }
  }));

  const flameH = 0.098 * S * globeSize;
  const rFlame = 0.030 * S * globeSize;
  const flameGeo = makeLatheProfile([
    [0, 0.006 * S],
    [rFlame * 0.72, 0.016 * S],
    [rFlame, flameH * 0.34],
    [rFlame * 0.78, flameH * 0.62],
    [rFlame * 0.36, flameH * 0.85],
    [0, flameH]
  ], 16);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // Bulging hurricane glass globe
  const globeGeo = makeLatheProfile([
    [0, L.globeBotY],
    [L.rGlobe * 0.58, L.globeBotY],
    [L.rGlobe * 0.78, L.globeBotY + L.globeH * 0.14],
    [L.rGlobe * 0.96, L.globeBotY + L.globeH * 0.34],
    [L.rGlobe, L.globeBotY + L.globeH * 0.50],
    [L.rGlobe * 0.94, L.globeBotY + L.globeH * 0.68],
    [L.rGlobe * 0.76, L.globeBotY + L.globeH * 0.86],
    [L.rGlobe * 0.58, L.globeTopY],
    [0, L.globeTopY]
  ], 32);
  const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // Upper gasket, vented chimney hood, rain brim & top finial
  const upperGasketGeo = makeLatheProfile([
    [0, L.globeTopY - 0.010 * S],
    [L.rGlobe * 0.64, L.globeTopY - 0.010 * S],
    [L.rGlobe * 0.64, L.globeTopY + 0.006 * S],
    [0, L.globeTopY + 0.006 * S]
  ], 24);
  const upperGasket = makeMesh('lantern_upper_gasket', upperGasketGeo, matGasket);
  animGroup.add(upperGasket);
  upperGasketGeo.dispose();

  const hoodGeo = makeLatheProfile([
    [0, L.globeTopY - 0.004 * S],
    [L.rGlobe * 0.68, L.globeTopY - 0.004 * S],
    [L.rBrim, L.globeTopY + 0.014 * S],
    [L.rBrim * 0.96, L.globeTopY + 0.026 * S],
    [L.rHood * 0.92, L.globeTopY + 0.036 * S],
    [L.rHood * 0.88, L.globeTopY + 0.072 * S],
    [L.rHood * 0.72, L.globeTopY + 0.104 * S],
    [L.rHood * 0.86, L.globeTopY + 0.114 * S],
    [L.rHood * 0.42, L.hoodTopY],
    [0, L.hoodTopY]
  ], 28);
  const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matFrame));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Hood fluted vent ribs (6 around chimney crown for top-down & back-3/4 detail)
  const ventRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`lantern_hood_vent_${i + 1}`, ventRibGeo, matTrim);
    rib.position.set(Math.cos(ang) * (L.rHood * 0.84), L.globeTopY + 0.056 * S, Math.sin(ang) * (L.rHood * 0.84));
    rib.rotation.y = -ang + Math.PI / 2;
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  const finialCollarGeo = makeLatheProfile([
    [0, L.hoodTopY - 0.008 * S],
    [0.036 * S, L.hoodTopY - 0.008 * S],
    [0.028 * S, L.hoodTopY + 0.018 * S],
    [0.016 * S, L.hoodTopY + 0.026 * S],
    [0, L.hoodTopY + 0.026 * S]
  ], 18);
  const finialCollar = makeMesh('lantern_finial_collar', finialCollarGeo, matTrim);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const finialRing = markNamedPart(makeMesh('lantern_finial_ring', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 10, 20), matTrim));
  finialRing.position.set(0, L.hoodTopY + 0.038 * S, 0);
  animGroup.add(finialRing);

  // Twin structural side air-tubes bridging fount to upper hood
  const collarGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tubePts = [
      [sx * (L.rFount * 0.72), 0.128 * S, 0],
      [sx * (L.tubeOutX * 0.96), 0.168 * S, 0],
      [sx * L.tubeOutX, L.globeMidY, 0],
      [sx * (L.tubeOutX * 0.94), L.globeTopY + 0.016 * S, 0],
      [sx * (L.rHood * 0.68), L.globeTopY + 0.048 * S, 0]
    ];
    const tubeGeo = makeTaperedTube(tubePts, [0.015 * S, 0.013 * S, 0.013 * S, 0.012 * S, 0.013 * S], 20, 10);
    const tubeMesh = markNamedPart(makeMesh(`lantern_air_tube_${tag}`, tubeGeo, matFrame));
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const botCollar = makeMesh(`lantern_tube_collar_bot_${tag}`, collarGeo, matTrim);
    botCollar.position.set(sx * (L.rFount * 0.82), 0.140 * S, 0);
    botCollar.rotation.y = Math.PI / 2;
    botCollar.rotation.x = sx * 0.55;
    animGroup.add(botCollar);

    const topCollar = makeMesh(`lantern_tube_collar_top_${tag}`, collarGeo, matTrim);
    topCollar.position.set(sx * (L.rHood * 0.86), L.globeTopY + 0.042 * S, 0);
    topCollar.rotation.y = Math.PI / 2;
    topCollar.rotation.x = -sx * 0.45;
    animGroup.add(topCollar);
  }
  collarGeo.dispose();

  // Structure knob: protective wire cage or heavy guard hoops around glass globe
  if (cageStyle !== 'open_globe') {
    const ribCount = cageStyle === 'heavy_guard' ? 6 : 4;
    const ribRadius = cageStyle === 'heavy_guard' ? 0.0085 * S : 0.0062 * S;
    const angleOffset = cageStyle === 'heavy_guard' ? Math.PI / 6 : Math.PI / 4;

    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2 + angleOffset;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rGlobe * 0.72), L.galleryTopY - 0.004 * S, sa * (L.rGlobe * 0.72)],
        [ca * (L.rGuard * 0.94), L.globeBotY + L.globeH * 0.24, sa * (L.rGuard * 0.94)],
        [ca * L.rGuard, L.globeMidY, sa * L.rGuard],
        [ca * (L.rGuard * 0.94), L.globeBotY + L.globeH * 0.76, sa * (L.rGuard * 0.94)],
        [ca * (L.rGlobe * 0.72), L.globeTopY + 0.008 * S, sa * (L.rGlobe * 0.72)]
      ];
      const ribGeo = makeTaperedTube(ribPts, ribRadius, 14, 8);
      const ribMesh = makeMesh(`lantern_guard_rib_${i + 1}`, ribGeo, matTrim);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }

    if (cageStyle === 'heavy_guard') {
      const hoopYs = [L.globeMidY - 0.056 * S * globeSize, L.globeMidY + 0.056 * S * globeSize];
      const hoopR = L.rGuard * 0.985;
      for (const [hIdx, hy] of hoopYs.entries()) {
        const hoop = makeMesh(`lantern_guard_hoop_${hIdx + 1}`, new THREE.TorusGeometry(hoopR, 0.0085 * S, 8, 28), matFrame);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.set(0, hy, 0);
        animGroup.add(hoop);
      }
    } else {
      const midHoop = makeMesh('lantern_guard_hoop_mid', new THREE.TorusGeometry(L.rGuard + 0.001 * S, 0.0068 * S, 8, 28), matTrim);
      midHoop.rotation.x = Math.PI / 2;
      midHoop.position.set(0, L.globeMidY, 0);
      animGroup.add(midHoop);
    }
  }

  // Bail handle ear-lugs & articulated hinged bail handle (Zeroed Rest Pose)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const pinGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`lantern_handle_lug_${tag}`, lugGeo, matTrim);
    lug.position.set(sx * L.lugX, L.handlePivotY, 0);
    animGroup.add(lug);

    const pin = makeMesh(`lantern_handle_pin_${tag}`, pinGeo, matFrame);
    pin.position.set(sx * (L.lugX + 0.012 * S), L.handlePivotY, 0);
    animGroup.add(pin);
  }
  lugGeo.dispose();
  pinGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [handleTilt * 1.15, 0, 0] });

  const bailSpanX = L.lugX + 0.010 * S;
  const bailPts = [
    [-bailSpanX, 0, 0],
    [-bailSpanX * 1.16, L.handleArchH * 0.44, 0],
    [-bailSpanX * 0.78, L.handleArchH * 0.88, 0],
    [0, L.handleArchH, 0],
    [bailSpanX * 0.78, L.handleArchH * 0.88, 0],
    [bailSpanX * 1.16, L.handleArchH * 0.44, 0],
    [bailSpanX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 24, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_bail_arch', bailGeo, matTrim));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripLen = 0.092 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.012 * S, -gripLen * 0.5],
    [0.017 * S, -gripLen * 0.30],
    [0.019 * S, 0],
    [0.017 * S, gripLen * 0.30],
    [0.012 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, L.handleArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, flameH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', handleOffset, [0, L.handleArchH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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