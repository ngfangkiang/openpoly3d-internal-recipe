// Asset: surveyor_transit_tripod | Pack: construction | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Sub-Archetype: 16C_precision_machinery
// Proportions: ~1.40m eye-level surveyor tripod with twin-rail telescoping legs, tribrach leveling deck, and optical total station.

export const meta = {
  id: 'surveyor_transit_tripod',
  name: 'Surveyor Transit Tripod',
  pack: 'construction',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_machinery', 'optical_survey', 'customizable_colorway'],
  sceneTags: ['construction', 'surveyor', 'transit', 'theodolite', 'tripod', 'machinery', 'engineering'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical objective & laser EDM emission axis on the pitching telescope barrel',
    top_stack: 'Top carry-handle or crown accessory mount for RTK GPS prism or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'survey_orange', 'classic_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasLaserModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlumbBob: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Safety Transit',
      values: { colorway: 'safety_yellow', accentColor: '', tripodHeight: 1.40, hasLaserModule: true, hasPlumbBob: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low-Profile Bench Level',
      values: { colorway: 'survey_orange', accentColor: '', tripodHeight: 1.10, hasLaserModule: false, hasPlumbBob: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Geodetic Station',
      values: { colorway: 'classic_brass', accentColor: '', tripodHeight: 1.65, hasLaserModule: true, hasPlumbBob: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Laser Survey',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', tripodHeight: 1.45, hasLaserModule: true, hasPlumbBob: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Optical Theodolite',
      values: { colorway: 'classic_brass', accentColor: '#FF9E2C', tripodHeight: 1.35, hasLaserModule: false, hasPlumbBob: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'surveyor_grade_rod',
    'construction_traffic_cone',
    'portable_site_generator',
    'concrete_safety_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'survey_orange', 'classic_brass'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.10, 1.65, 1.40);
  const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
  const hasPlumbBob = options.hasPlumbBob !== undefined ? Boolean(options.hasPlumbBob) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasLaserModule, hasPlumbBob, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_yellow: {
      housing: '#E5B222',
      leg: '#C89228',
      darkMetal: '#2E343D',
      brass: '#D4A24C',
      rubber: '#23272E',
      glass: '#6CCDF0',
      glow: '#00E5FF'
    },
    survey_orange: {
      housing: '#E05A24',
      leg: '#B86A34',
      darkMetal: '#323842',
      brass: '#C9D2DC',
      rubber: '#22262C',
      glass: '#7FD6F7',
      glow: '#FF9E2C'
    },
    classic_brass: {
      housing: '#3B5E4E',
      leg: '#8A5A32',
      darkMetal: '#343A40',
      brass: '#E2B44F',
      rubber: '#2B241E',
      glass: '#8FD3F4',
      glow: '#52FF8F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const headY = (tripodHeight - 0.30) * S;
  const rFoot = 0.44 * S + (tripodHeight - 1.10) * 0.14 * S;
  const rCrown = 0.105 * S;
  const crownH = 0.044 * S;
  const tribrachBaseY = headY + crownH;
  const tribrachDeckY = tribrachBaseY + 0.068 * S;
  const yawY = tribrachDeckY + 0.026 * S;
  const alidadeBaseH = 0.072 * S;
  const standardH = 0.215 * S;
  const standardSpanX = 0.102 * S;
  const trunnionLocalY = alidadeBaseH + standardH * 0.62;
  const scopeFrontLen = 0.145 * S;
  const scopeRearLen = 0.125 * S;
  const rScope = 0.036 * S;
  const rDial = 0.056 * S;
  const topHandleY = alidadeBaseH + standardH + 0.058 * S;

  const L = strictLayout({
    S,
    headY,
    rFoot,
    rCrown,
    crownH,
    tribrachBaseY,
    tribrachDeckY,
    yawY,
    alidadeBaseH,
    standardH,
    standardSpanX,
    trunnionLocalY,
    scopeFrontLen,
    scopeRearLen,
    rScope,
    rDial,
    topHandleY,
    legMidFrac: 0.46,
    rLegLower: 0.015 * S,
    rLegUpper: 0.012 * S,
    rBob: 0.024 * S
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matHousing = makeMat('mat_transit_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.38,
    metalness: 0.14,
    aoAxis: 'radial_y',
    microKind: 'panel_lines'
  });
  const matLeg = makeMat('mat_tripod_leg', 'wood_natural', {
    color: pal.leg,
    roughness: 0.72,
    metalness: 0.04
  });
  const matDarkMetal = makeMat('mat_transit_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_transit_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y',
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_transit_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_transit_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_transit_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_transit_housing) matByName.mat_transit_housing.color.set(p.housing);
    if (matByName.mat_tripod_leg) matByName.mat_tripod_leg.color.set(p.leg);
    if (matByName.mat_transit_dark_metal) matByName.mat_transit_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_transit_brass) matByName.mat_transit_brass.color.set(p.brass);
    if (matByName.mat_transit_rubber) matByName.mat_transit_rubber.color.set(p.rubber);
    if (matByName.mat_transit_glass) matByName.mat_transit_glass.color.set(p.glass);
    if (matByName.mat_transit_glow) {
      matByName.mat_transit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_transit_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_transit_glow, gHex, 1.55);
    }
    if (matByName.mat_transit_lcd) {
      setDayEmissive(matByName.mat_transit_lcd, gHex, 0.24);
      setNightEmissive(matByName.mat_transit_lcd, gHex, 1.15);
    }
  });

  // ---- 1. Tripod Crown Plate & 3 Telescoping Twin-Rail Legs ----
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.72, 0],
    [L.rCrown, 0.010 * S],
    [L.rCrown, L.crownH - 0.008 * S],
    [L.rCrown * 0.88, L.crownH],
    [0, L.crownH]
  ], 18);
  const crownMesh = markNamedPart(makeMesh('tripod_crown_head', crownGeo, matDarkMetal));
  crownMesh.position.set(0, L.headY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const centerScrewGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.018 * S, -0.056 * S],
    [0.028 * S, -0.044 * S],
    [0.028 * S, -0.026 * S],
    [0.014 * S, -0.020 * S],
    [0.014 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const centerScrew = makeMesh('tripod_center_screw', centerScrewGeo, matBrass);
  centerScrew.position.set(0, L.headY, 0);
  animGroup.add(centerScrew);
  centerScrewGeo.dispose();

  const spikeGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.042 * S],
    [0.024 * S, 0.052 * S],
    [0.024 * S, 0.088 * S],
    [0, 0.088 * S]
  ], 10);
  const stirrupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.6));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.044 * S, 0.009 * S, 1, 2.5));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.056 * S, 0.009 * S, 1, 2.5));

  const legAzimuthsDeg = [30, 150, 270];
  for (let i = 0; i < legAzimuthsDeg.length; i++) {
    const idx = i + 1;
    const rad = (legAzimuthsDeg[i] * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dz = Math.sin(rad);
    const tx = -dz;
    const tz = dx;

    const footX = dx * L.rFoot;
    const footZ = dz * L.rFoot;
    const topX = dx * (L.rCrown + 0.018 * S);
    const topZ = dz * (L.rCrown + 0.018 * S);
    const topY = L.headY + L.crownH * 0.42;

    const midX = footX + (topX - footX) * L.legMidFrac;
    const midY = 0.070 * S + (topY - 0.070 * S) * L.legMidFrac;
    const midZ = footZ + (topZ - footZ) * L.legMidFrac;

    const spike = makeMesh(`tripod_foot_spike_${idx}`, spikeGeo, matDarkMetal);
    spike.position.set(footX, 0, footZ);
    animGroup.add(spike);

    const stirrup = makeMesh(`tripod_foot_stirrup_${idx}`, stirrupGeo, matRubber);
    stirrup.position.set(footX + dx * 0.016 * S, 0.068 * S, footZ + dz * 0.016 * S);
    stirrup.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(stirrup);

    makeStrutBetween(
      `tripod_leg_lower_${idx}`,
      [footX, 0.072 * S, footZ],
      [midX, midY, midZ],
      [L.rLegLower * 0.92, L.rLegLower],
      matBrass,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );

    const clampCollar = makeMesh(`tripod_leg_clamp_${idx}`, clampGeo, matDarkMetal);
    clampCollar.position.set(midX, midY, midZ);
    clampCollar.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(clampCollar);

    const clampLever = makeMesh(`tripod_clamp_lever_${idx}`, leverGeo, matHousing);
    clampLever.position.set(midX + dx * 0.024 * S, midY - 0.008 * S, midZ + dz * 0.024 * S);
    clampLever.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(clampLever);

    const lug = makeMesh(`tripod_crown_lug_${idx}`, lugGeo, matDarkMetal);
    lug.position.set(topX, topY, topZ);
    lug.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(lug);

    for (const sideSgn of [-1, 1]) {
      const railOff = sideSgn * 0.021 * S;
      const sideTag = sideSgn > 0 ? 'a' : 'b';
      makeStrutBetween(
        `tripod_leg_upper_${idx}_${sideTag}`,
        [midX + tx * railOff, midY, midZ + tz * railOff],
        [topX + tx * railOff, topY, topZ + tz * railOff],
        [L.rLegUpper, L.rLegUpper * 1.05],
        matLeg,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  spikeGeo.dispose();
  stirrupGeo.dispose();
  clampGeo.dispose();
  leverGeo.dispose();
  lugGeo.dispose();

  if (hasPlumbBob) {
    const bobTopY = 0.24 * S;
    makeStrutBetween(
      'tripod_plumb_cord',
      [0, L.headY - 0.050 * S, 0],
      [0, bobTopY, 0],
      [0.0032 * S, 0.0032 * S],
      matRubber,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
    const bobGeo = makeLatheProfile([
      [0, -0.072 * S],
      [L.rBob, -0.012 * S],
      [L.rBob * 0.96, 0.004 * S],
      [0.010 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 14);
    const plumbBob = markNamedPart(makeMesh('tripod_plumb_bob', bobGeo, matBrass));
    plumbBob.position.set(0, bobTopY, 0);
    animGroup.add(plumbBob);
    bobGeo.dispose();
  }

  // ---- 2. Tribrach Leveling Base ----
  const triPts = [];
  for (let k = 0; k < 3; k++) {
    const a = ((k * 120 + 30) * Math.PI) / 180;
    triPts.push([Math.cos(a) * 0.118 * S, Math.sin(a) * 0.118 * S]);
  }
  const triPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, 0.020 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 1
  }));
  const triLower = markNamedPart(makeMesh('tribrach_lower_plate', triPlateGeo, matHousing));
  triLower.position.set(0, L.tribrachBaseY + 0.008 * S, 0);
  animGroup.add(triLower);

  const triUpper = markNamedPart(makeMesh('tribrach_upper_plate', triPlateGeo, matHousing));
  triUpper.position.set(0, L.tribrachDeckY - 0.010 * S, 0);
  animGroup.add(triUpper);
  triPlateGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.024 * S, 0.018 * S],
    [0.024 * S, 0.044 * S],
    [0.012 * S, 0.048 * S],
    [0.012 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 14);
  for (let k = 0; k < 3; k++) {
    const a = ((k * 120 + 30) * Math.PI) / 180;
    const sx = Math.cos(a) * 0.078 * S;
    const sz = Math.sin(a) * 0.078 * S;
    const screw = makeMesh(`tribrach_level_screw_${k + 1}`, thumbScrewGeo, matRubber);
    screw.position.set(sx, L.tribrachBaseY + 0.006 * S, sz);
    animGroup.add(screw);
  }
  thumbScrewGeo.dispose();

  const azimuthRingGeo = makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.086 * S, 0.012 * S],
    [0.076 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 20);
  const azimuthRing = makeMesh('tribrach_azimuth_ring', azimuthRingGeo, matBrass);
  azimuthRing.position.set(0, L.tribrachDeckY, 0);
  animGroup.add(azimuthRing);
  azimuthRingGeo.dispose();

  // ---- 3. Rotating Alidade & Twin U-Standards (turret_yaw_pivot) ----
  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const alidadeDrumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.228 * S, L.alidadeBaseH, 0.168 * S, 0.020 * S, 2, smooth));
  const alidadeDrum = markNamedPart(makeMesh('alidade_base_housing', alidadeDrumGeo, matHousing));
  alidadeDrum.position.set(0, L.alidadeBaseH * 0.5, 0);
  turretYaw.add(alidadeDrum);
  alidadeDrumGeo.dispose();

  const lcdBezelGeo = makeRecessedPanel(0.142 * S, 0.062 * S, 0.028 * S, 0.012 * S, 0.010 * S, 0.005 * S, { face: '+z' });
  const lcdBezel = markNamedPart(makeMesh('alidade_lcd_bezel', lcdBezelGeo, matDarkMetal));
  lcdBezel.position.set(0, L.alidadeBaseH * 0.52, 0.084 * S);
  turretYaw.add(lcdBezel);
  lcdBezelGeo.dispose();

  const matLcd = makeCanvasDecal('mat_transit_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HZ 142 38 12', 18, 46, w - 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('V  089 54 05', 18, 82, w - 36);
    ctx2d.fillStyle = '#9CD8A8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('EDM 48.24m  OK', 18, 112, w - 36);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('alidade_lcd_screen', lcdBezel, matLcd, [0.114 * S, 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: turretYaw
  });

  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.136 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const rearPanel = makeMesh('alidade_rear_keypad', rearPanelGeo, matDarkMetal);
  rearPanel.position.set(0, L.alidadeBaseH * 0.52, -0.084 * S);
  turretYaw.add(rearPanel);
  rearPanelGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_transit_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP-3D TOTAL STATION', 16, 40, w - 32);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b === 4 ? '#E05A24' : '#3C4654';
      ctx2d.fillRect(20 + b * 44, 62, 34, 34);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('alidade_rear_plate_decal', rearPanel, matRearPlate, [0.118 * S, 0.044 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: turretYaw
  });

  const standardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.standardH, 0.126 * S, 0.016 * S, 2, smooth, 0.84));
  for (const sgn of [-1, 1]) {
    const stdMesh = markNamedPart(makeMesh(`alidade_standard_${sgn > 0 ? 'l' : 'r'}`, standardGeo, matHousing));
    stdMesh.position.set(sgn * L.standardSpanX, L.alidadeBaseH + L.standardH * 0.48, 0);
    turretYaw.add(stdMesh);
  }
  standardGeo.dispose();

  const tangentKnobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.018 * S],
    [0.018 * S, 0.022 * S],
    [0.018 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  tangentKnobGeo.rotateZ(-Math.PI * 0.5);
  const tangentKnob = makeMesh('alidade_tangent_knob', tangentKnobGeo, matBrass);
  tangentKnob.position.set(0.112 * S, L.alidadeBaseH * 0.52, 0.032 * S);
  turretYaw.add(tangentKnob);
  tangentKnobGeo.dispose();

  // Asymmetric battery compartment on right (-X) standard
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.118 * S, 0.082 * S, 0.008 * S, 1, 2.5));
  const batteryPack = markNamedPart(makeMesh('alidade_battery_pack', batteryGeo, matDarkMetal));
  batteryPack.position.set(-L.standardSpanX - 0.034 * S, L.alidadeBaseH + L.standardH * 0.42, -0.006 * S);
  turretYaw.add(batteryPack);
  batteryGeo.dispose();

  const batteryLed = makeMesh('alidade_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
  batteryLed.position.set(-L.standardSpanX - 0.048 * S, L.alidadeBaseH + L.standardH * 0.62, 0.018 * S);
  turretYaw.add(batteryLed);

  // Circular vertical vernier dial housing on left (+X) standard
  const dialHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.022 * S],
    [L.rDial * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  dialHousingGeo.rotateZ(-Math.PI * 0.5);
  const dialHousing = markNamedPart(makeMesh('alidade_vernier_housing', dialHousingGeo, matBrass));
  dialHousing.position.set(L.standardSpanX + 0.024 * S, L.trunnionLocalY, 0);
  turretYaw.add(dialHousing);
  dialHousingGeo.dispose();

  const matDial = makeCanvasDecal('mat_transit_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242A32';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let t = 0; t < 24; t++) {
      const a = (t * Math.PI * 2) / 24;
      const rIn = t % 6 === 0 ? w * 0.30 : w * 0.36;
      ctx2d.lineWidth = t % 6 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * (w * 0.43), cy + Math.sin(a) * (w * 0.43));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D63826';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('alidade_vernier_dial', dialHousing, matDial, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: turretYaw
  });

  // Tubular spirit level vial on top of front alidade deck
  const vialBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const vialBase = makeMesh('alidade_spirit_vial_base', vialBaseGeo, matBrass);
  vialBase.position.set(0, L.alidadeBaseH + 0.006 * S, 0.056 * S);
  turretYaw.add(vialBase);
  vialBaseGeo.dispose();

  const vialTubeGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.0075 * S, -0.032 * S],
    [0.0075 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  vialTubeGeo.rotateZ(Math.PI * 0.5);
  const vialTube = makeMesh('alidade_spirit_vial_glow', vialTubeGeo, matGlow, false);
  vialTube.position.set(0, L.alidadeBaseH + 0.015 * S, 0.056 * S);
  turretYaw.add(vialTube);
  vialTubeGeo.dispose();

  if (hasLaserModule) {
    const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.034 * S, 0.007 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const hPost = makeMesh(`alidade_handle_post_${sgn > 0 ? 'l' : 'r'}`, handlePostGeo, matDarkMetal);
      hPost.position.set(sgn * L.standardSpanX, L.alidadeBaseH + L.standardH + 0.022 * S, 0);
      turretYaw.add(hPost);
    }
    handlePostGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standardSpanX * 2 + 0.034 * S, 0.028 * S, 0.038 * S, 0.010 * S, 2, 2.4));
    const handleBar = markNamedPart(makeMesh('alidade_carry_handle', handleBarGeo, matHousing));
    handleBar.position.set(0, L.topHandleY, 0);
    turretYaw.add(handleBar);
    handleBarGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.012 * S],
      [0.016 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 12);
    const beaconCap = makeMesh('alidade_laser_beacon_base', beaconCapGeo, matDarkMetal);
    beaconCap.position.set(0, L.topHandleY + 0.012 * S, 0);
    turretYaw.add(beaconCap);
    beaconCapGeo.dispose();

    const beaconLens = makeMesh('alidade_laser_beacon_lens', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0, L.topHandleY + 0.030 * S, 0);
    turretYaw.add(beaconLens);
  }

  // ---- 4. Pitching Optical Telescope Barrel (barrel_pitch_pivot) ----
  const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));

  const barrelGeo = makeLatheProfile([
    [0, -L.scopeRearLen],
    [0.018 * S, -L.scopeRearLen],
    [0.020 * S, -L.scopeRearLen + 0.032 * S],
    [0.030 * S, -L.scopeRearLen + 0.048 * S],
    [0.032 * S, 0.025 * S],
    [L.rScope, 0.045 * S],
    [L.rScope * 1.08, L.scopeFrontLen - 0.022 * S],
    [L.rScope * 1.08, L.scopeFrontLen],
    [L.rScope * 0.88, L.scopeFrontLen],
    [L.rScope * 0.88, L.scopeFrontLen - 0.018 * S],
    [0, L.scopeFrontLen - 0.018 * S]
  ], 18);
  barrelGeo.rotateX(Math.PI * 0.5);
  const barrelMesh = markNamedPart(makeMesh('scope_main_barrel', barrelGeo, matDarkMetal));
  barrelPitch.add(barrelMesh);
  barrelGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rScope * 1.14, -0.022 * S],
    [L.rScope * 1.16, 0],
    [L.rScope * 1.14, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  focusRingGeo.rotateX(Math.PI * 0.5);
  const focusRing = makeMesh('scope_focus_ring', focusRingGeo, matBrass);
  focusRing.position.set(0, 0, -0.032 * S);
  barrelPitch.add(focusRing);
  focusRingGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.024 * S, -0.018 * S],
    [0.021 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  eyecupGeo.rotateX(Math.PI * 0.5);
  const eyecup = makeMesh('scope_eyepiece_cup', eyecupGeo, matRubber);
  eyecup.position.set(0, 0, -L.scopeRearLen - 0.006 * S);
  barrelPitch.add(eyecup);
  eyecupGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rScope * 0.84, 14, 10);
  lensGeo.scale(1.0, 1.0, 0.28);
  const objLens = markNamedPart(makeMesh('scope_objective_lens', lensGeo, matGlass, false));
  objLens.position.set(0, 0, L.scopeFrontLen - 0.010 * S);
  barrelPitch.add(objLens);
  lensGeo.dispose();

  const peepSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.056 * S, 0.004 * S, 1, 2.5));
  const peepSight = makeMesh('scope_peep_sight', peepSightGeo, matHousing);
  peepSight.position.set(0, L.rScope + 0.012 * S, 0.024 * S);
  barrelPitch.add(peepSight);
  peepSightGeo.dispose();

  // Trunnion axle shafts bridging the optical barrel into both standards
  makeStrutBetween(
    'scope_trunnion_axle',
    [-L.standardSpanX, 0, 0],
    [L.standardSpanX, 0, 0],
    [0.016 * S, 0.016 * S],
    matBrass,
    { embed: 0.016 * S, radialSeg: 12, parent: barrelPitch }
  );

  if (hasLaserModule) {
    const edmPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.096 * S, 0.008 * S, 1, 2.4));
    const edmPod = markNamedPart(makeMesh('scope_edm_laser_pod', edmPodGeo, matHousing));
    edmPod.position.set(0, -L.rScope - 0.014 * S, 0.048 * S);
    barrelPitch.add(edmPod);
    edmPodGeo.dispose();

    const laserEmitterGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.011 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 10);
    laserEmitterGeo.rotateX(Math.PI * 0.5);
    const laserEmitter = makeMesh('scope_edm_laser_emitter', laserEmitterGeo, matGlow, false);
    laserEmitter.position.set(0, -L.rScope - 0.014 * S, 0.094 * S);
    barrelPitch.add(laserEmitter);
    laserEmitterGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', barrelPitch, [0, 0, L.scopeFrontLen + 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', turretYaw, [0, hasLaserModule ? L.topHandleY + 0.042 * S : L.alidadeBaseH + L.standardH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_envelope',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(turretYaw, {
    name: 'col_transit_head',
    type: 'box',
    parentNode: turretYaw,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}