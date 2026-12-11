// Asset: museum_track_spotlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural gallery busbar track rail with live-end power feed, articulated pan/tilt yoke spotlights, heatsink fins, optional 4-leaf barn doors, and day/night CRI-98 COB emitters.

export const meta = {
  id: 'museum_track_spotlight',
  name: 'Museum Track Spotlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'articulated_aim', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'spotlight', 'track_light', 'lamp', 'luminaire', 'exhibition'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top center mounting anchor on ceiling canopy plane',
    vfx_emitter_1: 'Front optical aperture beam emitter on spotlight head 1'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_noir',
      options: ['gallery_noir', 'museum_chalk', 'curatorial_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.10,
      max: 2.40,
      step: 0.05
    },
    headCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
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
      min: 10,
      max: 65,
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
      label: 'Gallery 3-Head Noir',
      values: { colorway: 'gallery_noir', accentColor: '', trackLength: 1.65, headCount: 3, hasBarnDoors: true, tiltAngle: 32, nightMode: false }
    },
    compact_min: {
      label: 'Compact Twin Snoot',
      values: { colorway: 'museum_chalk', accentColor: '', trackLength: 1.15, headCount: 2, hasBarnDoors: false, tiltAngle: 25, nightMode: false }
    },
    grand_max: {
      label: 'Grand 4-Head Brass Rail',
      values: { colorway: 'curatorial_brass', accentColor: '', trackLength: 2.35, headCount: 4, hasBarnDoors: true, tiltAngle: 40, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Exhibition Beam',
      values: { colorway: 'gallery_noir', accentColor: '#FFAA3B', trackLength: 1.85, headCount: 3, hasBarnDoors: true, tiltAngle: 48, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Chalk 4-Head',
      values: { colorway: 'museum_chalk', accentColor: '#7CE8FF', trackLength: 2.05, headCount: 4, hasBarnDoors: false, tiltAngle: 18, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_pedestal_vitrine',
    'gallery_velvet_stanchion',
    'framed_canvas_painting',
    'wall_mounted_picture_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_noir', 'museum_chalk', 'curatorial_brass'], 'gallery_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trackLength = clamp(options.trackLength, 1.10, 2.40, 1.65);
  const headCount = clampInt(options.headCount, 2, 4, 3);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngle = clamp(options.tiltAngle, 10, 65, 32);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trackLength, headCount, hasBarnDoors, tiltAngle, nightMode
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
    gallery_noir:     { body: '#2C313A', trim: '#1E2229', hw: '#D4A24C', copper: '#C87846', led: '#FFE3B0', glass: '#E8F4FA' },
    museum_chalk:     { body: '#E8E4DC', trim: '#565D68', hw: '#B8C4D0', copper: '#C47A4C', led: '#FFF4DC', glass: '#EDF7FC' },
    curatorial_brass: { body: '#4A3D31', trim: '#2E2620', hw: '#E0B254', copper: '#D4844A', led: '#FFD591', glass: '#F5EFE2' }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_noir;
  const ledHex = resolveHex(accentColor, pal.led);

  const railLen = trackLength;
  const railH = 0.054;
  const railD = 0.072;
  const railY = 0.50;
  const railTopY = railY + railH * 0.5;
  const railBotY = railY - railH * 0.5;
  const stemH = 0.125;
  const ceilingY = railTopY + stemH;
  const liveBoxW = 0.165;
  const liveBoxH = 0.076;
  const liveBoxD = 0.094;
  const liveBoxX = -railLen * 0.5 - liveBoxW * 0.34;
  const yokeDropY = 0.152;
  const yokeHalfW = 0.078;
  const rCan = 0.058;
  const canLen = 0.215;
  const rStem = 0.011;
  const rKnob = 0.014;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const headSpan = railLen - 0.30;

  const L = strictLayout({
    railLen, railH, railD, railY, railTopY, railBotY, stemH, ceilingY,
    liveBoxW, liveBoxH, liveBoxD, liveBoxX,
    yokeDropY, yokeHalfW, rCan, canLen, rStem, rKnob, tiltRad, headSpan,
    headCount, hasBarnDoors: hasBarnDoors ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matBody = makeMat('mat_track_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_track_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.08, hdrMetalness: 0.28,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matHw = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.hw, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_copper_bus', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.15, metalness: 0.05,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.40 : 0.35,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_noir;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_track_body) matByName.mat_track_body.color.set(p.body);
    if (matByName.mat_track_trim) matByName.mat_track_trim.color.set(p.trim);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.hw);
    if (matByName.mat_copper_bus) matByName.mat_copper_bus.color.set(p.copper);
    if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.28);
      setNightEmissive(matByName.mat_led_core, lHex, 1.85);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.35);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.40);
    }
  });

  // 1. Primary Architectural Busbar Track Rail (True Downward Recessed Channel)
  const railGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.railLen, L.railH, L.railD, 0.014, 0.024, 0.007, { upAxis: '-y' })
  );
  const railMesh = markNamedPart(makeMesh('track_busbar_rail', railGeo, matBody));
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const busGeo = makeRoundedBox(L.railLen - 0.04, 0.006, 0.006, 0.0015, 1, 2.4);
  for (const [bIdx, bz] of [[1, -0.015], [2, 0.015]]) {
    const bus = makeMesh(`track_copper_conductor_${bIdx}`, busGeo, matCopper);
    bus.position.set(0, L.railBotY + 0.016, bz);
    animGroup.add(bus);
  }
  busGeo.dispose();

  // Top Architectural Cable Spine Rib (Polishes top_down & back_34 views)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railLen - 0.06, 0.012, 0.026, 0.004, 1, smoothVal));
  const spineMesh = makeMesh('track_top_rib', spineGeo, matTrim);
  spineMesh.position.set(0, L.railTopY + 0.004, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Live-End Power Feed Junction Box (-X asymmetric hero detail) + Dead-End Cap (+X)
  const liveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.liveBoxW, L.liveBoxH, L.liveBoxD, 0.012, 2, smoothVal));
  const liveBox = markNamedPart(makeMesh('live_end_power_box', liveBoxGeo, matTrim));
  liveBox.position.set(L.liveBoxX, L.railY + 0.005, 0);
  animGroup.add(liveBox);
  liveBoxGeo.dispose();

  const statusGeo = new THREE.SphereGeometry(0.0065, 8, 6);
  const statusLed = makeMesh('power_status_led', statusGeo, matStatus, false);
  statusLed.position.set(L.liveBoxX - L.liveBoxW * 0.34, L.railY + 0.022, L.liveBoxD * 0.5 + 0.002);
  animGroup.add(statusLed);
  statusGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.015, 0.010], [0.011, 0.014], [0.011, 0.028], [0, 0.028]
  ], lodSeg(12, 8));
  const gland = makeMesh('power_cable_gland', glandGeo, matHw);
  gland.rotation.z = Math.PI * 0.5;
  gland.position.set(L.liveBoxX - L.liveBoxW * 0.5 + 0.004, L.railY + 0.005, 0);
  animGroup.add(gland);
  glandGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_track_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MUSEUM PRO · 24V', 26, 62, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CRI 98+ · DALI TRACK', 26, 108, w - 52);
  }, { width: 384, height: 144, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('live_box_spec_plate', liveBox, matSpecDecal, [0.115, 0.044], {
    face: '+z',
    offsetUV: [0.012, -0.006],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const deadCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.railH + 0.008, L.railD + 0.008, 0.008, 2, smoothVal));
  const deadCap = markNamedPart(makeMesh('track_dead_end_cap', deadCapGeo, matTrim));
  deadCap.position.set(L.railLen * 0.5 + 0.008, L.railY, 0);
  animGroup.add(deadCap);
  deadCapGeo.dispose();

  // Twin Ceiling Suspension Standoffs & Rosettes
  const stemGeo = new THREE.CylinderGeometry(L.rStem, L.rStem, L.stemH + 0.016, lodSeg(12, 8));
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022, 0], [0.024, 0.006], [0.048, 0.012], [0.050, 0.024], [0, 0.024]
  ], lodSeg(18, 12)));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.020, 0], [0.022, 0.008], [0.018, 0.018], [0, 0.018]
  ], lodSeg(12, 8));

  for (const [mIdx, sx] of [[1, -1], [2, 1]]) {
    const mx = sx * L.railLen * 0.36;
    const stem = makeMesh(`ceiling_stem_${mIdx}`, stemGeo, matHw);
    stem.position.set(mx, L.railTopY + L.stemH * 0.5 - 0.004, 0);
    animGroup.add(stem);

    const collar = makeMesh(`stem_collar_${mIdx}`, collarGeo, matHw);
    collar.position.set(mx, L.railTopY + 0.004, 0);
    animGroup.add(collar);

    const rosette = markNamedPart(makeMesh(`ceiling_rosette_${mIdx}`, rosetteGeo, matBody));
    rosette.position.set(mx, L.ceilingY - 0.006, 0);
    animGroup.add(rosette);
  }
  stemGeo.dispose(); rosetteGeo.dispose(); collarGeo.dispose();

  // 2. Shared Spotlight Head Geometries
  const adapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.038, 0.058, 0.008, 2, smoothVal));
  const lockLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.012, 0.016, 0.003, 1, 2.4));
  const panCollarGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.012], [0.016, 0.018], [0.016, 0.044], [0, 0.044]
  ], lodSeg(14, 10));
  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.018, 0.018, 0.028, 0.005, 1, smoothVal));
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.yokeDropY - 0.022, 0.028, 0.005, 1, smoothVal));
  const thumbscrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008, 0], [0.008, 0.012], [L.rKnob, 0.014], [L.rKnob, 0.026], [0.011, 0.030], [0, 0.030]
  ], lodSeg(12, 8)));
  const trunnionGeo = new THREE.CylinderGeometry(0.012, 0.012, L.yokeHalfW * 2, lodSeg(10, 8));

  // Watertight Spotlight Canister Profile (+Y -> rotated to +Z)
  const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.112],
    [0.044, -0.112],
    [0.052, -0.104],
    [0.052, -0.052],
    [L.rCan, -0.044],
    [L.rCan, 0.088],
    [0.063, 0.094],
    [0.063, 0.112],
    [0.053, 0.112],
    [0.047, 0.084],
    [0, 0.084]
  ], lodSeg(20, 14), null, 34));

  const finGeo = makeLatheProfile([
    [0, -0.005], [0.061, -0.005], [0.061, 0.005], [0, 0.005]
  ], lodSeg(18, 12));
  const rearBadgeGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.022, 0.008], [0, 0.008]
  ], lodSeg(14, 10));
  const ledCoreGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.010, lodSeg(16, 10));
  const lensGeo = new THREE.CylinderGeometry(0.050, 0.048, 0.008, lodSeg(18, 12));

  // Optional 4-Leaf Barn Door Geometries
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.066, -0.066], [0.066, -0.066], [0.066, 0.066], [-0.066, 0.066]],
    0.014, 0.003,
    {
      axis: 'z',
      cornerRadius: 0.012,
      bevelSegments: 1,
      holes: [[[-0.050, -0.050], [0.050, -0.050], [0.050, 0.050], [-0.050, 0.050]]]
    }
  ));
  const doorLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052, 0], [0.052, 0], [0.068, 0.072], [-0.068, 0.072]],
    0.006, 0.002,
    { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const clipGeo = makeRoundedBox(0.014, 0.014, 0.018, 0.003, 1, 2.2);

  // 3. Build Articulated Spotlight Heads Along Track
  for (let i = 0; i < headCount; i++) {
    const idx = i + 1;
    const u = headCount > 1 ? (i / (headCount - 1)) - 0.5 : 0;
    const headX = u * L.headSpan;
    const panPreviewRad = -u * 0.28;

    const adapter = makeMesh(`track_adapter_${idx}`, adapterGeo, matTrim);
    adapter.position.set(headX, L.railBotY - 0.012, 0);
    animGroup.add(adapter);

    const lockLever = makeMesh(`adapter_lock_${idx}`, lockLeverGeo, matHw);
    lockLever.position.set(headX, L.railBotY - 0.012, 0.032);
    animGroup.add(lockLever);

    const panPivot = mountPivotAtLocal(`head_${idx}_pan_pivot`, animGroup, [headX, L.railBotY - 0.030, 0], {
      role: 'turret_yaw',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-170, 170] }
    });
    if (idx === 1) markNamedPart(panPivot);

    const panOffset = makeOffsetGroup(panPivot, `head_${idx}_pan_offset`, { rot: [0, panPreviewRad, 0] });

    const panCollar = makeMesh(`head_${idx}_pan_collar`, panCollarGeo, matHw);
    panCollar.position.set(0, -0.040, 0);
    panOffset.add(panCollar);

    const yokeBridge = makeMesh(`head_${idx}_yoke_bridge`, yokeBridgeGeo, matBody);
    yokeBridge.position.set(0, -0.044, 0);
    panOffset.add(yokeBridge);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const arm = makeMesh(`head_${idx}_yoke_arm_${sideTag}`, yokeArmGeo, matBody);
      arm.position.set(sgn * L.yokeHalfW, -0.044 - (L.yokeDropY - 0.032) * 0.5, 0);
      panOffset.add(arm);

      const knob = makeMesh(`head_${idx}_thumbscrew_${sideTag}`, thumbscrewGeo, matHw);
      knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sgn * (L.yokeHalfW + 0.004), -L.yokeDropY, 0);
      panOffset.add(knob);
    }

    const tiltPivot = mountPivotAtLocal(`head_${idx}_tilt_pivot`, panOffset, [0, -L.yokeDropY, 0], {
      role: 'barrel_pitch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-80, 80] }
    });
    if (idx === 1) markNamedPart(tiltPivot);

    const tiltOffset = makeOffsetGroup(tiltPivot, `head_${idx}_tilt_offset`, { rot: [L.tiltRad, 0, 0] });

    const trunnion = makeMesh(`head_${idx}_trunnion_axle`, trunnionGeo, matHw);
    trunnion.rotation.z = Math.PI * 0.5;
    tiltOffset.add(trunnion);

    const canister = markNamedPart(makeMesh(`spotlight_head_${idx}`, canisterGeo, matBody));
    canister.rotation.x = Math.PI * 0.5;
    tiltOffset.add(canister);

    for (const [fIdx, fz] of [[1, -0.094], [2, -0.077], [3, -0.060]]) {
      const fin = makeMesh(`head_${idx}_heatsink_fin_${fIdx}`, finGeo, matTrim);
      fin.rotation.x = Math.PI * 0.5;
      fin.position.set(0, 0, fz);
      tiltOffset.add(fin);
    }

    const rearBadge = makeMesh(`head_${idx}_rear_badge`, rearBadgeGeo, matHw);
    rearBadge.rotation.x = -Math.PI * 0.5;
    rearBadge.position.set(0, 0, -0.111);
    tiltOffset.add(rearBadge);

    const ledCore = makeMesh(`head_${idx}_led_core`, ledCoreGeo, matLed, false);
    ledCore.rotation.x = Math.PI * 0.5;
    ledCore.position.set(0, 0, 0.088);
    tiltOffset.add(ledCore);

    const lens = makeMesh(`head_${idx}_tir_lens`, lensGeo, matGlass, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, 0, 0.105);
    tiltOffset.add(lens);

    if (hasBarnDoors) {
      const frame = makeMesh(`head_${idx}_door_frame`, doorFrameGeo, matTrim);
      frame.position.set(0, 0, 0.114);
      tiltOffset.add(frame);

      for (const [cIdx, cx, cy] of [[1, 0.056, 0.056], [2, -0.056, 0.056], [3, 0.056, -0.056], [4, -0.056, -0.056]]) {
        const clip = makeMesh(`head_${idx}_frame_clip_${cIdx}`, clipGeo, matHw);
        clip.position.set(cx, cy, 0.115);
        tiltOffset.add(clip);
      }

      const leafAngles = [
        ['top', 0, 0.056, 0, 0.58, 0],
        ['bot', 0, -0.056, Math.PI, -0.58, 0],
        ['l', 0.056, 0, -Math.PI * 0.5, 0, -0.58],
        ['r', -0.056, 0, Math.PI * 0.5, 0, 0.58]
      ];
      for (const [dTag, dx, dy, rz, rx, ry] of leafAngles) {
        const leafPivot = makeOffsetGroup(tiltOffset, `head_${idx}_barn_${dTag}_anchor`, {
          pos: [dx, dy, 0.120],
          rot: [rx, ry, rz]
        });
        const leaf = makeMesh(`head_${idx}_barn_${dTag}`, doorLeafGeo, matTrim);
        leaf.rotation.x = Math.PI * 0.5;
        leafPivot.add(leaf);
      }
    }

    addSocket(`vfx_emitter_${idx}`, tiltOffset, [0, 0, hasBarnDoors ? 0.145 : 0.116], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
  }

  adapterGeo.dispose(); lockLeverGeo.dispose(); panCollarGeo.dispose();
  yokeBridgeGeo.dispose(); yokeArmGeo.dispose(); thumbscrewGeo.dispose();
  trunnionGeo.dispose(); canisterGeo.dispose(); finGeo.dispose();
  rearBadgeGeo.dispose(); ledCoreGeo.dispose(); lensGeo.dispose();
  doorFrameGeo.dispose(); doorLeafGeo.dispose(); clipGeo.dispose();

  addSocket('ceiling_mount', animGroup, [0, L.ceilingY + 0.018, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_track_spotlight',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}