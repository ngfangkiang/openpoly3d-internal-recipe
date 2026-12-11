// Asset: museum_spotlight_track | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural gallery ceiling track with recessed copper busbar, suspension rods & articulated LED spotlights
// Rig: static_diorama + zeroed per-head yaw/pitch pivots | Knobs: colorway, accentColor, trackLength, spotCount, hasBarnDoors, tiltAngle, nightMode

export const meta = {
  id: 'museum_spotlight_track',
  name: 'Museum Spotlight Track',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'adjustable_spotlight', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'lighting', 'spotlight', 'track_light', 'lamp', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper ceiling canopy mounting anchor for architectural ceiling attachment',
    slot_1: 'Primary spotlight optical aperture anchor aligned with beam +Z axis',
    slot_2: 'Secondary spotlight optical aperture anchor aligned with beam +Z axis',
    slot_3: 'Tertiary spotlight optical aperture anchor aligned with beam +Z axis'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_gallery',
      options: ['matte_gallery', 'curator_brass', 'minimal_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trackLength: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.2,
      max: 2.8,
      step: 0.2
    },
    spotCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 32,
      min: 0,
      max: 70,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Gallery Matte 3-Spot',
      values: { colorway: 'matte_gallery', accentColor: '', trackLength: 2.0, spotCount: 3, hasBarnDoors: true, tiltAngle: 32, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Spot Minimal',
      values: { colorway: 'minimal_white', accentColor: '', trackLength: 1.2, spotCount: 2, hasBarnDoors: false, tiltAngle: 20, nightMode: false }
    },
    grand_max: {
      label: 'Grand 5-Spot Exhibition',
      values: { colorway: 'curator_brass', accentColor: '', trackLength: 2.8, spotCount: 5, hasBarnDoors: true, tiltAngle: 40, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: { colorway: 'matte_gallery', accentColor: '#FFB347', trackLength: 2.2, spotCount: 4, hasBarnDoors: true, tiltAngle: 45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Clean Cylinder Array',
      values: { colorway: 'minimal_white', accentColor: '#7CE8FF', trackLength: 2.4, spotCount: 4, hasBarnDoors: false, tiltAngle: 25, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_display_vitrine',
    'gallery_wall_washer',
    'museum_velvet_stanchion',
    'gallery_info_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_gallery', 'curator_brass', 'minimal_white'], 'matte_gallery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trackLength = clamp(options.trackLength, 1.2, 2.8, 2.0);
  const spotCount = clampInt(options.spotCount, 2, 5, 3);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngle = clamp(options.tiltAngle, 0, 70, 32);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trackLength, spotCount, hasBarnDoors, tiltAngle, nightMode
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
    matte_gallery: { body: '#2E333B', trim: '#4A5260', metal: '#D4A24C', led: '#FFD28A', lens: '#C9E8FA' },
    curator_brass: { body: '#4A3828', trim: '#6B523B', metal: '#DFB25C', led: '#FFB85C', lens: '#F6E4C8' },
    minimal_white: { body: '#E8ECEF', trim: '#B8C2CC', metal: '#A8B5C4', led: '#FFF2D6', lens: '#D6EEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_gallery;
  const ledHex = resolveHex(accentColor, pal.led);

  const railH = 0.064;
  const railD = 0.072;
  const railY = 0.62;
  const rodLen = 0.26;
  const canopyH = 0.058;
  const canopyW = 0.36;
  const canopyD = 0.16;
  const canopyY = railY + railH * 0.5 + rodLen;
  const rodX = Math.min(trackLength * 0.36, trackLength * 0.5 - 0.16);
  const adapterW = 0.115;
  const adapterH = 0.052;
  const adapterD = 0.064;
  const stemLen = 0.048;
  const yokeHalfW = 0.084;
  const yokeDrop = 0.118;
  const rBarrel = 0.062;
  const barrelLen = 0.22;
  const rRod = 0.011;
  const rStem = 0.014;
  const rKnob = 0.017;
  const rLens = 0.047;
  const rLed = 0.036;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    trackLen: trackLength,
    railH,
    railD,
    railY,
    rodLen,
    canopyH,
    canopyW,
    canopyD,
    canopyY,
    rodX,
    adapterW,
    adapterH,
    adapterD,
    stemLen,
    yokeHalfW,
    yokeDrop,
    rBarrel,
    barrelLen,
    rRod,
    rStem,
    rKnob,
    rLens,
    rLed,
    tiltRad,
    smoothness,
    spotCount,
    hasBarnDoors: hasBarnDoors ? 1 : 0
  });

  const matBody = makeMat('mat_track_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.24,
    hdrMetalness: 0.42,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_track_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.64,
    metalness: 0.16,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBaffle = makeMat('mat_baffle_matte', 'secondary_trim', {
    color: '#1E2228',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_copper_rail', 'metal_hardware', {
    color: '#C87A42',
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: pal.lens,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 2.15 : 0.35,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  const matZonePlaque = makeCanvasDecal('mat_zone_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8ECEF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GALLERY TRACK · Z4', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('3000K CRI97 · 48V BUS', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_gallery;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_track_body) matByName.mat_track_body.color.set(p.body);
    if (matByName.mat_track_trim) matByName.mat_track_trim.color.set(p.trim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
    if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.lens);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.35);
      setNightEmissive(matByName.mat_led_core, lHex, 2.15);
    }
  });

  // ---- Primary Track Rail & Recessed Copper Busbar ----
  const railGeo = makeRecessedPanel(L.trackLen, L.railH, L.railD, 0.014, 0.024, 0.008, { upAxis: '-y' });
  const railMesh = markNamedPart(makeMesh('track_rail_main', railGeo, matBody));
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackLen - 0.04, 0.014, L.railD * 0.56, 0.004, 1, L.smoothness));
  const topSpine = markNamedPart(makeMesh('track_top_spine', topSpineGeo, matTrim));
  topSpine.position.set(0, L.railY + L.railH * 0.5 + 0.004, 0);
  animGroup.add(topSpine);
  topSpineGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackLen - 0.06, 0.012, 0.010, 0.003, 1, L.smoothness));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const rib = makeMesh(`track_side_rib_${sideTag}`, sideRibGeo, matMetal);
    rib.position.set(0, L.railY + 0.008, sz * (L.railD * 0.5 + 0.003));
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const busbarGeo = makeRoundedBox(L.trackLen - 0.05, 0.008, 0.008, 0.002, 1, 2.6);
  for (const [bTag, sz] of [['f', 1], ['b', -1]]) {
    const bus = makeMesh(`track_busbar_${bTag}`, busbarGeo, matCopper, false);
    bus.position.set(0, L.railY - L.railH * 0.5 + 0.020, sz * 0.014);
    animGroup.add(bus);
  }
  busbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.railH + 0.010, L.railD + 0.010, 0.007, 2, L.smoothness));
  const endBoltGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, 0.009], [0.006, 0.012], [0, 0.012]], 8);
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = markNamedPart(makeMesh(`track_endcap_${eTag}`, endCapGeo, matTrim));
    cap.position.set(sx * (L.trackLen * 0.5 + 0.008), L.railY, 0);
    animGroup.add(cap);

    const bolt = makeMesh(`track_endbolt_${eTag}`, endBoltGeo, matMetal);
    bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bolt.position.set(sx * (L.trackLen * 0.5 + 0.024), L.railY, 0);
    animGroup.add(bolt);
  }
  endCapGeo.dispose();
  endBoltGeo.dispose();

  // Asymmetric live-end power feed module on +X end
  const liveFeedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.railH * 0.88, L.railD + 0.022, 0.008, 2, L.smoothness));
  const liveFeed = markNamedPart(makeMesh('track_live_feed_box', liveFeedGeo, matBody));
  liveFeed.position.set(L.trackLen * 0.5 - 0.068, L.railY + 0.006, 0);
  animGroup.add(liveFeed);
  liveFeedGeo.dispose();

  // ---- Overhead Ceiling Canopy, Suspension Rods & Conduit ----
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.012, 2, L.smoothness));
  const canopyBox = markNamedPart(makeMesh('ceiling_canopy_box', canopyGeo, matBody));
  canopyBox.position.set(0, L.canopyY, 0);
  animGroup.add(canopyBox);
  canopyGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.036, 0.018, L.canopyD + 0.032, 0.006, 1, L.smoothness));
  const canopyFlange = markNamedPart(makeMesh('ceiling_canopy_flange', flangeGeo, matTrim));
  canopyFlange.position.set(0, L.canopyY + L.canopyH * 0.5 + 0.006, 0);
  animGroup.add(canopyFlange);
  flangeGeo.dispose();

  const ventGeo = makeRoundedBox(0.014, 0.026, 0.010, 0.003, 1, 2.4);
  for (let v = -2; v <= 2; v++) {
    const vent = makeMesh(`canopy_rear_vent_${v + 3}`, ventGeo, matBaffle);
    vent.position.set(v * 0.032, L.canopyY, -L.canopyD * 0.5 - 0.002);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('canopy_zone_plaque', canopyBox, matZonePlaque, [0.16, 0.044], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.034, 0.088, 0.007, 1, L.smoothness));
  const junctionBlock = markNamedPart(makeMesh('track_power_junction', junctionGeo, matTrim));
  junctionBlock.position.set(0.05, L.railY + L.railH * 0.5 + 0.012, 0);
  animGroup.add(junctionBlock);
  junctionGeo.dispose();

  const conduitPts = [
    [0.05, L.canopyY - L.canopyH * 0.5 + 0.012, -0.012],
    [0.085, L.canopyY - L.rodLen * 0.34, -0.026],
    [0.025, L.canopyY - L.rodLen * 0.68, -0.018],
    [0.05, L.railY + L.railH * 0.5 + 0.006, 0]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, [0.010, 0.010, 0.010, 0.011], 14, 8);
  const conduitMesh = markNamedPart(makeMesh('power_feed_conduit', conduitGeo, matBaffle));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.046, 0.010], [0.036, 0.020], [0.022, 0.024], [0.018, 0.038], [0, 0.038]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.046, L.railD + 0.022, 0.008, 1, L.smoothness));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.020, 0], [0.022, 0.008], [0.018, 0.024], [0.022, 0.032], [0, 0.032]
  ], 12);

  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const rx = sx * L.rodX;
    const rosetteTopY = L.canopyY + L.canopyH * 0.5 + 0.015;
    const rosette = markNamedPart(makeMesh(`mount_rosette_${rTag}`, rosetteGeo, matMetal));
    rosette.rotation.x = Math.PI;
    rosette.position.set(rx, rosetteTopY, 0);
    animGroup.add(rosette);

    const clampMesh = markNamedPart(makeMesh(`track_clamp_${rTag}`, clampGeo, matTrim));
    clampMesh.position.set(rx, L.railY + L.railH * 0.5 + 0.006, 0);
    animGroup.add(clampMesh);

    const collar = makeMesh(`clamp_collar_${rTag}`, collarGeo, matMetal);
    collar.position.set(rx, L.railY + L.railH * 0.5 + 0.022, 0);
    animGroup.add(collar);

    makeStrutBetween(
      `suspension_rod_${rTag}`,
      [rx, rosetteTopY - 0.018, 0],
      [rx, L.railY + L.railH * 0.5 + 0.016, 0],
      [L.rRod, L.rRod],
      matMetal,
      { embed: 0.012, radialSeg: 10, parent: animGroup }
    );
  }
  rosetteGeo.dispose();
  clampGeo.dispose();
  collarGeo.dispose();

  // ---- Shared Spotlight Head Geometries ----
  const adapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.adapterW, L.adapterH, L.adapterD, 0.008, 2, L.smoothness));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.022, 0.022, 0.004, 1, 2.4));
  const ledPipGeo = new THREE.SphereGeometry(0.0065, 8, 6);

  const stemGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.010], [L.rStem, 0.014], [L.rStem, L.stemLen - 0.008], [0.020, L.stemLen], [0, L.stemLen]
  ], 12);
  const yokeCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.024, 0.018, 0.028, 0.005, 1, L.smoothness));
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.yokeDrop + 0.026, 0.026, 0.004, 1, L.smoothness));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.012, 0], [0.012, 0.008], [L.rKnob, 0.010], [L.rKnob, 0.024], [0.013, 0.028], [0, 0.028]
  ], 12);

  // Watertight spotlight barrel revolved on +Y -> rotated +90 deg X to point +Z
  const barrelGeo = makeLatheProfile([
    [0, -0.112],
    [0.034, -0.110],
    [0.050, -0.098],
    [0.054, -0.068],
    [0.058, -0.020],
    [L.rBarrel, 0.005],
    [L.rBarrel, 0.068],
    [0.065, 0.074],
    [0.065, 0.106],
    [0.058, 0.112],
    [0.049, 0.112],
    [0.046, 0.062],
    [0, 0.062]
  ], 18);

  const barrelCollarGeo = makeLatheProfile([
    [0, -0.014],
    [0.060, -0.014],
    [0.067, -0.010],
    [0.067, 0.010],
    [0.060, 0.014],
    [0, 0.014]
  ], 18);

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.022, 0.078, 0.003, 1, 2.4));
  const baffleGeo = makeLatheProfile([
    [0, 0], [0.050, 0], [0.050, 0.028], [0.044, 0.030], [0.042, 0.004], [0, 0.004]
  ], 16);
  const emitterGeo = makeLatheProfile([
    [0, 0], [L.rLed, 0], [L.rLed, 0.008], [L.rLed * 0.86, 0.011], [0, 0.011]
  ], 14);
  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens, 0.006], [L.rLens * 0.72, 0.014], [L.rLens * 0.35, 0.018], [0, 0.019]
  ], 16);

  const bdRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.134, 0.134, 0.016, 0.018, 1, 2.4));
  const bdFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056, 0], [0.056, 0], [0.074, 0.078], [-0.074, 0.078]],
    0.007,
    0.0025,
    { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));

  // ---- Mount Articulated Spotlight Heads ----
  const spanX = L.trackLen - 0.30;
  const adapterY = L.railY - L.railH * 0.5 - L.adapterH * 0.5 + 0.010;
  const yawPivotY = L.railY - L.railH * 0.5 - L.adapterH + 0.012;

  for (let i = 0; i < spotCount; i++) {
    const idx = i + 1;
    const tNorm = spotCount === 1 ? 0 : (i / (spotCount - 1)) * 2 - 1;
    const sx = tNorm * (spanX * 0.5);
    const fanYawRad = -tNorm * 0.22;

    const adapter = makeMesh(`spot_${idx}_adapter`, adapterGeo, matTrim);
    adapter.position.set(sx, adapterY, 0);
    animGroup.add(adapter);

    const latch = makeMesh(`spot_${idx}_latch`, latchGeo, matMetal);
    latch.position.set(sx, adapterY, -L.adapterD * 0.5 - 0.006);
    animGroup.add(latch);

    const ledPip = makeMesh(`spot_${idx}_led_pip`, ledPipGeo, matLed, false);
    ledPip.position.set(sx + L.adapterW * 0.32, adapterY, L.adapterD * 0.5 + 0.002);
    animGroup.add(ledPip);

    const yawPivot = mountPivotAtLocal(`spot_${idx}_yaw_pivot`, animGroup, [sx, yawPivotY, 0], {
      role: 'spotlight_yaw',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-165, 165] }
    });
    if (idx <= 3) markNamedPart(yawPivot);
    const yawOffset = makeOffsetGroup(yawPivot, `spot_${idx}_yaw_offset`, { rot: [0, fanYawRad, 0] });

    const stem = makeMesh(`spot_${idx}_stem`, stemGeo, matMetal);
    stem.rotation.x = Math.PI;
    stem.position.set(0, 0.006, 0);
    yawOffset.add(stem);

    const yokeCrown = makeMesh(`spot_${idx}_yoke_crown`, yokeCrownGeo, matTrim);
    yokeCrown.position.set(0, -L.stemLen + 0.004, 0);
    yawOffset.add(yokeCrown);

    for (const [yTag, ys] of [['l', 1], ['r', -1]]) {
      const arm = makeMesh(`spot_${idx}_yoke_arm_${yTag}`, yokeArmGeo, matTrim);
      arm.position.set(ys * L.yokeHalfW, -L.stemLen - L.yokeDrop * 0.5 + 0.004, 0);
      yawOffset.add(arm);

      const knob = makeMesh(`spot_${idx}_knob_${yTag}`, knobGeo, matMetal);
      knob.rotation.z = ys > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(ys * (L.yokeHalfW + 0.006), -L.stemLen - L.yokeDrop + 0.008, 0);
      yawOffset.add(knob);
    }

    const pitchPivot = mountPivotAtLocal(`spot_${idx}_pitch_pivot`, yawOffset, [0, -L.stemLen - L.yokeDrop + 0.008, 0], {
      role: 'spotlight_pitch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 85] }
    });
    if (idx <= 3) markNamedPart(pitchPivot);
    const pitchOffset = makeOffsetGroup(pitchPivot, `spot_${idx}_pitch_offset`, { rot: [L.tiltRad, 0, 0] });

    const barrel = makeMesh(`spot_${idx}_barrel`, barrelGeo, matBody);
    barrel.rotation.x = Math.PI * 0.5;
    pitchOffset.add(barrel);

    const collar = makeMesh(`spot_${idx}_collar`, barrelCollarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, 0, 0.036);
    pitchOffset.add(collar);

    for (let f = 0; f < 6; f++) {
      const fAng = (f * Math.PI) / 3;
      const fin = makeMesh(`spot_${idx}_fin_${f + 1}`, finGeo, matTrim);
      fin.position.set(Math.cos(fAng) * 0.056, Math.sin(fAng) * 0.056, -0.058);
      fin.rotation.z = fAng + Math.PI * 0.5;
      pitchOffset.add(fin);
    }

    const baffle = makeMesh(`spot_${idx}_baffle`, baffleGeo, matBaffle, false);
    baffle.rotation.x = Math.PI * 0.5;
    baffle.position.set(0, 0, 0.072);
    pitchOffset.add(baffle);

    const emitter = makeMesh(`spot_${idx}_emitter`, emitterGeo, matLed, false);
    emitter.rotation.x = Math.PI * 0.5;
    emitter.position.set(0, 0, 0.062);
    pitchOffset.add(emitter);

    const lens = makeMesh(`spot_${idx}_lens`, lensGeo, matGlass, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, 0, 0.082);
    pitchOffset.add(lens);

    if (hasBarnDoors) {
      const bdRing = makeMesh(`spot_${idx}_bd_ring`, bdRingGeo, matBaffle);
      bdRing.position.set(0, 0, 0.104);
      pitchOffset.add(bdRing);

      const flapSpecs = [
        ['t', [0, 0.062, 0.108], [0.58, 0, 0]],
        ['b', [0, -0.062, 0.108], [Math.PI - 0.58, 0, 0]],
        ['l', [0.062, 0, 0.108], [0.58, 0, -Math.PI * 0.5]],
        ['r', [-0.062, 0, 0.108], [0.58, 0, Math.PI * 0.5]]
      ];
      for (const [fTag, fPos, fRot] of flapSpecs) {
        const flap = makeMesh(`spot_${idx}_bd_flap_${fTag}`, bdFlapGeo, matBody);
        flap.position.set(fPos[0], fPos[1], fPos[2]);
        flap.rotation.set(fRot[0], fRot[1], fRot[2]);
        pitchOffset.add(flap);
      }
    }

    if (idx <= 3) {
      addSocket(`slot_${idx}`, pitchOffset, [0, 0, 0.118], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_muzzle']
      });
    }
  }

  adapterGeo.dispose();
  latchGeo.dispose();
  ledPipGeo.dispose();
  stemGeo.dispose();
  yokeCrownGeo.dispose();
  yokeArmGeo.dispose();
  knobGeo.dispose();
  barrelGeo.dispose();
  barrelCollarGeo.dispose();
  finGeo.dispose();
  baffleGeo.dispose();
  emitterGeo.dispose();
  lensGeo.dispose();
  bdRingGeo.dispose();
  bdFlapGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.canopyY + L.canopyH * 0.5 + 0.015, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_spotlight_track',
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