// Asset: checkered_racing_flag | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop (hinge_mechanism) | Art: vinyl_chibi arcade motorsport marshal flag
// Articulation: lever_pivot (Z wave tilt) + 4-bone skinned checkered cloth + optional LED marshal beacon & twin pennant

export const meta = {
  id: 'checkered_racing_flag',
  name: 'Checkered Racing Flag',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'waving_flag', 'customizable_colorway'],
  sceneTags: ['racing', 'checkered', 'flag', 'finish', 'motorsport', 'arcade', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the flagpole finial orb for victory VFX or topper accessories',
    slot_1: 'Front-left plinth deck pad for placing a mini trophy, lap timer, or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gp',
      options: ['classic_gp', 'arcade_turbo', 'midnight_endurance']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.05
    },
    hasMarshalBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTwinPennant: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    waveTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic GP Finish Flag',
      values: { colorway: 'classic_gp', accentColor: '', poleHeight: 1.85, hasMarshalBeacon: true, hasTwinPennant: false, waveTilt: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pit Flag',
      values: { colorway: 'classic_gp', accentColor: '', poleHeight: 1.35, hasMarshalBeacon: false, hasTwinPennant: false, waveTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Prix Victory Banner',
      values: { colorway: 'arcade_turbo', accentColor: '', poleHeight: 2.45, hasMarshalBeacon: true, hasTwinPennant: true, waveTilt: 0.35, nightMode: false }
    },
    night_or_state: {
      label: 'Night Endurance Marshal',
      values: { colorway: 'midnight_endurance', accentColor: '#00E5FF', poleHeight: 1.95, hasMarshalBeacon: true, hasTwinPennant: false, waveTilt: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Arcade Turbo Twin Pennant',
      values: { colorway: 'arcade_turbo', accentColor: '#FF9E2C', poleHeight: 1.65, hasMarshalBeacon: false, hasTwinPennant: true, waveTilt: 0.75, nightMode: false }
    }
  },
  relatedAssets: [
    'racing_start_gantry_light',
    'red_white_apex_curb_barrier',
    'pit_lane_tire_stack',
    'gold_racing_trophy_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gp', 'arcade_turbo', 'midnight_endurance'], 'classic_gp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.35, 2.45, 1.85);
  const hasMarshalBeacon = options.hasMarshalBeacon !== undefined ? Boolean(options.hasMarshalBeacon) : true;
  const hasTwinPennant = Boolean(options.hasTwinPennant);
  const waveTilt = clamp(options.waveTilt, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasMarshalBeacon, hasTwinPennant, waveTilt, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_gp: {
      primary: '#C93B4B',
      curbAlt: '#F4F6F9',
      rubber: '#2E333B',
      steel: '#B8C4D0',
      darkIron: '#3A414A',
      brass: '#D4A24C',
      pennant: '#C93B4B',
      beacon: '#FF9E2C'
    },
    arcade_turbo: {
      primary: '#2F6FD6',
      curbAlt: '#FFF6E5',
      rubber: '#2B303A',
      steel: '#C4D0DC',
      darkIron: '#363E4A',
      brass: '#F2B83B',
      pennant: '#FF5A36',
      beacon: '#FF3B6B'
    },
    midnight_endurance: {
      primary: '#2A3446',
      curbAlt: '#D8E2EC',
      rubber: '#232830',
      steel: '#9EABB8',
      darkIron: '#2F3640',
      brass: '#C9A24B',
      pennant: '#00B8D9',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gp;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = poleHeight / 1.85;
  const rubberH = 0.042 * S;
  const rRubber = 0.34 * S;
  const plinthW = 0.52 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.44 * S;
  const plinthTopY = rubberH + plinthH - 0.010 * S;
  const clevisPlateH = 0.026 * S;
  const hingeY = plinthTopY + clevisPlateH + 0.056 * S;
  const poleLen = poleHeight - hingeY - 0.06 * S;
  const rPole = 0.026 * S;
  const rGrip = 0.036 * S;
  const rFinial = 0.048 * S;
  const flagW = 0.86 * S;
  const flagH = 0.56 * S;
  const flagThick = 0.012 * S;
  const flagTopY = poleLen - 0.06 * S;
  const flagWaveZ = (0.045 + waveTilt * 0.055) * S;
  const flagPleatAmp = (0.024 + waveTilt * 0.028) * S;
  const tiltRad = waveTilt * (34 * Math.PI / 180);
  const rBeacon = 0.058 * S;
  const beaconX = -plinthW * 0.56;
  const beaconY = plinthTopY + 0.095 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rubberH, rRubber, plinthW, plinthH, plinthD, plinthTopY,
    clevisPlateH, hingeY, poleLen, rPole, rGrip, rFinial,
    flagW, flagH, flagThick, flagTopY, flagWaveZ, flagPleatAmp,
    tiltRad, rBeacon, beaconX, beaconY, smoothVal
  });

  const matPrimary = makeMat('mat_flag_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matCurbAlt = makeMat('mat_flag_curb_alt', 'secondary_trim', {
    color: pal.curbAlt, roughness: 0.48, metalness: 0.04
  });
  const matRubber = makeMat('mat_flag_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', normalScale: 0.45
  });
  const matGrip = makeMat('mat_flag_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.03, microKind: 'knurled_grip', normalScale: 0.65
  });
  const matSteel = makeMat('mat_flag_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', normalScale: 0.25
  });
  const matDarkIron = makeMat('mat_flag_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPennant = makeMat('mat_flag_pennant', 'cloth_accent', {
    color: pal.pennant, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.4
  });
  const matBeaconCore = makeMat('mat_flag_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_flag_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  const matFlagCheckered = makeCanvasDecal('mat_flag_checkered', (ctx2d, w, h) => {
    const cols = 8;
    const rows = 5;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isDark = (r + c) % 2 === 0;
        ctx2d.fillStyle = isDark ? '#1B1F26' : '#F6F3EB';
        ctx2d.fillRect(Math.floor(c * cw), Math.floor(r * ch), Math.ceil(cw + 1), Math.ceil(ch + 1));
      }
    }
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    for (const gy of [36, h - 36]) {
      ctx2d.beginPath();
      ctx2d.arc(14, gy, 8, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 512, height: 320, roughness: 0.74, metalness: 0.02, transparent: false });

  const matPlaqueDecal = makeCanvasDecal('mat_flag_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    const sq = 16;
    for (let i = 0; i < Math.ceil(w / sq); i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#F6F3EB' : '#1E232B';
      ctx2d.fillRect(i * sq, 0, sq, 14);
      ctx2d.fillStyle = i % 2 === 1 ? '#F6F3EB' : '#1E232B';
      ctx2d.fillRect(i * sq, h - 14, sq, 14);
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 16, w - 8, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINISH', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gp;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_flag_primary) matByName.mat_flag_primary.color.set(p.primary);
    if (matByName.mat_flag_curb_alt) matByName.mat_flag_curb_alt.color.set(p.curbAlt);
    if (matByName.mat_flag_rubber) matByName.mat_flag_rubber.color.set(p.rubber);
    if (matByName.mat_flag_grip) matByName.mat_flag_grip.color.set(p.rubber);
    if (matByName.mat_flag_steel) matByName.mat_flag_steel.color.set(p.steel);
    if (matByName.mat_flag_dark_iron) matByName.mat_flag_dark_iron.color.set(p.darkIron);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.brass);
    if (matByName.mat_flag_pennant) matByName.mat_flag_pennant.color.set(p.pennant);
    if (matByName.mat_flag_beacon_core) {
      matByName.mat_flag_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_flag_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_flag_beacon_core, bHex, 1.45);
    }
  });

  // 1. Primary Weighted Plinth Base
  const rubberPadGeo = makeLatheProfile([
    [0, 0],
    [L.rRubber, 0],
    [L.rRubber, L.rubberH * 0.55],
    [L.rRubber * 0.94, L.rubberH],
    [0, L.rubberH]
  ], 16);
  const rubberBase = markNamedPart(makeMesh('flag_rubber_pad', rubberPadGeo, matRubber));
  animGroup.add(rubberBase);
  rubberPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smoothVal, 0.88
  ));
  const plinthMesh = markNamedPart(makeMesh('flag_base_plinth', plinthGeo, matPrimary));
  plinthMesh.position.set(0, L.rubberH - 0.010 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Apex curb side bumper blocks + corner hex bolts
  const curbSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH * 0.44, L.plinthD * 0.54, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const curb = makeMesh(`plinth_curb_${sx > 0 ? 'l' : 'r'}`, curbSideGeo, matCurbAlt);
    curb.position.set(sx * (L.plinthW * 0.475), L.rubberH + L.plinthH * 0.34, 0);
    animGroup.add(curb);
  }
  curbSideGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.022 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.34), L.plinthTopY + 0.004 * S, sz * (L.plinthD * 0.32));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Front finish badge decal (+Z) & rear recessed service panel (-Z)
  mountSurfaceDecal('plinth_finish_plaque', plinthMesh, matPlaqueDecal, [L.plinthW * 0.58, L.plinthH * 0.46], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.52, 0.030 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('plinth_rear_service_bay', rearPanelGeo, matDarkIron));
  rearPanel.position.set(0, L.rubberH + L.plinthH * 0.48, -L.plinthD * 0.472);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // 2. Twin-Cheek Clevis Trunnion & Zeroed Hinge Pivot
  const clevisPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.clevisPlateH, 0.16 * S, 0.008 * S, 1, 2.8));
  const clevisPlate = markNamedPart(makeMesh('clevis_base_plate', clevisPlateGeo, matDarkIron));
  clevisPlate.position.set(0, L.plinthTopY + L.clevisPlateH * 0.42, 0);
  animGroup.add(clevisPlate);
  clevisPlateGeo.dispose();

  const cheekShape = [
    [-0.056 * S, 0],
    [0.056 * S, 0],
    [0.042 * S, 0.088 * S],
    [-0.042 * S, 0.088 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`clevis_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matSteel);
    cheek.position.set(0, L.plinthTopY + L.clevisPlateH * 0.72, sz * 0.042 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axlePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.122 * S, 10);
  axlePinGeo.rotateX(Math.PI / 2);
  const axlePin = markNamedPart(makeMesh('clevis_axle_pin', axlePinGeo, matBrass));
  axlePin.position.set(0, L.hingeY, 0);
  animGroup.add(axlePin);
  axlePinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'flag_wave_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 38] },
    defaultOpenRatio: waveTilt
  }));
  const flagpoleOffset = makeOffsetGroup(leverPivot, 'flagpole_offset', { rot: [0, 0, -L.tiltRad] });

  // 3. Articulated Motorsport Flagpole, Grip, Hoist Hardware & Finial
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.058 * S, 0.014 * S, 1, 2.6));
  const knuckle = markNamedPart(makeMesh('pole_hinge_knuckle', knuckleGeo, matDarkIron));
  knuckle.position.set(0, 0.012 * S, 0);
  flagpoleOffset.add(knuckle);
  knuckleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.042 * S],
    [L.rGrip * 0.92, 0.042 * S],
    [L.rGrip, 0.065 * S],
    [L.rGrip, 0.25 * S],
    [L.rGrip * 0.88, 0.275 * S],
    [0, 0.275 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('pole_knurled_grip', gripGeo, matGrip));
  flagpoleOffset.add(gripMesh);
  gripGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rPole * 1.05, 0.02 * S],
    [L.rPole, 0.30 * S],
    [L.rPole * 0.84, L.poleLen],
    [0, L.poleLen]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('flagpole_shaft', shaftGeo, matSteel));
  flagpoleOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Brass finial collar & sculpted orb
  const finialCollarGeo = makeLatheProfile([
    [0, L.poleLen - 0.032 * S],
    [L.rPole * 1.38, L.poleLen - 0.032 * S],
    [L.rPole * 1.48, L.poleLen - 0.012 * S],
    [L.rPole * 1.15, L.poleLen + 0.014 * S],
    [0, L.poleLen + 0.014 * S]
  ], 14);
  const finialCollar = makeMesh('pole_finial_collar', finialCollarGeo, matBrass);
  flagpoleOffset.add(finialCollar);
  finialCollarGeo.dispose();

  const finialOrbGeo = new THREE.SphereGeometry(L.rFinial, 14, 10);
  const finialOrb = markNamedPart(makeMesh('pole_finial_orb', finialOrbGeo, matBrass));
  finialOrb.position.set(0, L.poleLen + L.rFinial * 0.96, 0);
  flagpoleOffset.add(finialOrb);
  finialOrbGeo.dispose();

  // Twin brass hoist rings & snap clips anchoring the flag cloth
  const ringGeo = new THREE.TorusGeometry(L.rPole * 1.24, 0.0085 * S, 8, 16);
  ringGeo.rotateX(Math.PI / 2);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [idx, ry] of [
    ['top', L.flagTopY - 0.036 * S],
    ['bot', L.flagTopY - L.flagH + 0.036 * S]
  ]) {
    const ring = makeMesh(`pole_hoist_ring_${idx}`, ringGeo, matBrass);
    ring.position.set(0, ry, 0);
    flagpoleOffset.add(ring);

    const clip = makeMesh(`pole_hoist_clip_${idx}`, clipGeo, matBrass);
    clip.position.set(L.rPole * 1.28, ry, 0);
    flagpoleOffset.add(clip);
  }
  ringGeo.dispose();
  clipGeo.dispose();

  // 4. Skinned Waving Checkered Flag Cloth (4-bone chain along +X)
  const flagHoistHost = makeGroup('flag_hoist_host');
  flagHoistHost.position.set(L.rPole * 0.85, L.flagTopY, 0);
  flagpoleOffset.add(flagHoistHost);

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, L.flagThick, {
    segX: 14,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.0,
    curveZ: L.flagWaveZ,
    pleatAmp: L.flagPleatAmp,
    pleatCount: 2.5,
    centered: false
  });
  flagGeo.translate(L.flagW * 0.5, 0, 0);
  const flagRig = bindAutoSkinByAxis('flag_cloth', flagGeo, matFlagCheckered, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    invert: false,
    pinRoot: true,
    parent: flagHoistHost
  });
  markNamedPart(flagRig.mesh);
  flagGeo.dispose();

  // 5. Optional Structure Add-On A: Side Marshal LED Finish Beacon (-X asymmetric focal)
  if (hasMarshalBeacon) {
    makeStrutBetween(
      'beacon_support_arm',
      [-L.plinthW * 0.42, L.plinthTopY - 0.035 * S, 0],
      [L.beaconX, L.beaconY - 0.045 * S, 0],
      [0.020 * S, 0.017 * S],
      matDarkIron,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );

    const beaconBaseGeo = makeLatheProfile([
      [0, -0.055 * S],
      [L.rBeacon * 0.92, -0.055 * S],
      [L.rBeacon * 1.04, -0.020 * S],
      [L.rBeacon * 1.02, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('marshal_beacon_housing', beaconBaseGeo, matDarkIron));
    beaconBase.position.set(L.beaconX, L.beaconY, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.68, 0.078 * S, 8)));
    const beaconCore = markNamedPart(makeMesh('marshal_beacon_core', beaconCoreGeo, matBeaconCore, false));
    beaconCore.position.set(L.beaconX, L.beaconY + 0.042 * S, 0);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconGlassGeo = makeLatheProfile([
      [0, 0.002 * S],
      [L.rBeacon * 0.92, 0.002 * S],
      [L.rBeacon * 0.88, 0.068 * S],
      [L.rBeacon * 0.62, 0.098 * S],
      [0, 0.106 * S]
    ], 14);
    const beaconGlass = makeMesh('marshal_beacon_glass', beaconGlassGeo, matGlass, false);
    beaconGlass.position.set(L.beaconX, L.beaconY, 0);
    animGroup.add(beaconGlass);
    beaconGlassGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0.094 * S],
      [L.rBeacon * 0.72, 0.094 * S],
      [L.rBeacon * 0.52, 0.116 * S],
      [0, 0.120 * S]
    ], 12);
    const beaconCap = makeMesh('marshal_beacon_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(L.beaconX, L.beaconY, 0);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();
  }

  // 6. Optional Structure Add-On B: Lower Counter-Side Racing Pennant (-X)
  if (hasTwinPennant) {
    const pennantY = L.flagTopY - L.flagH - 0.11 * S;
    const collarGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rPole * 1.36, -0.022 * S],
      [L.rPole * 1.36, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const collar = makeMesh('pennant_mount_collar', collarGeo, matBrass);
    collar.position.set(0, pennantY, 0);
    flagpoleOffset.add(collar);
    collarGeo.dispose();

    makeStrutBetween(
      'pennant_crossbar',
      [0, pennantY, 0],
      [-0.36 * S, pennantY - 0.055 * S, 0],
      [0.011 * S, 0.009 * S],
      matSteel,
      { embed: 0.014 * S, radialSeg: 8, parent: flagpoleOffset }
    );

    const penShape = [
      [0, 0.095 * S],
      [-0.36 * S, 0.022 * S],
      [-0.29 * S, -0.032 * S],
      [-0.38 * S, -0.092 * S],
      [0, -0.105 * S]
    ];
    const penGeo = makeBeveledExtrude(penShape, 0.012 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const penMesh = markNamedPart(makeMesh('racing_side_pennant', penGeo, matPennant));
    penMesh.position.set(-L.rPole * 0.9, pennantY - 0.095 * S, 0);
    flagpoleOffset.add(penMesh);
    penGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', flagpoleOffset, [0, L.poleLen + L.rFinial * 2.0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.24, L.plinthTopY, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([rubberBase, plinthMesh], {
    name: 'col_flag_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flagpoleOffset, {
    name: 'col_flag_pole',
    type: 'box',
    parentNode: flagpoleOffset,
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