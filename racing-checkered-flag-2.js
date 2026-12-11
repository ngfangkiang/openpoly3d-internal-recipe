// Asset: racing_checkered_flag | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Trackside motorsport finish-line checkered flag with weighted tire-bumper plinth,
// tapered aluminum mast, 4-bone skinned waving checkered banner, and optional LED strobe beacon.

export const meta = {
  id: 'racing_checkered_flag',
  name: 'Racing Checkered Flag',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'checkpoint_trigger', 'trackside_signifier', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'checkered', 'flag', 'finish_line', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of finial cap for status icons, trophy emblems, or overhead VFX',
    slot_1: 'Front corner of weighted plinth for trackside cones, flares, or small pickups',
    slot_2: 'Front face of finish-line LED strobe beacon for flash or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix',
      options: ['grand_prix', 'rally_gold', 'cyber_circuit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.90,
      max: 3.20,
      step: 0.10
    },
    hasSignalBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseOutriggers: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Prix Finish Flag',
      values: { colorway: 'grand_prix', accentColor: '', poleHeight: 2.50, hasSignalBeacon: true, hasBaseOutriggers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marshal Flag',
      values: { colorway: 'rally_gold', accentColor: '', poleHeight: 1.90, hasSignalBeacon: false, hasBaseOutriggers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Championship Tower Flag',
      values: { colorway: 'grand_prix', accentColor: '#FF9E2C', poleHeight: 3.20, hasSignalBeacon: true, hasBaseOutriggers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Circuit Strobe Flag',
      values: { colorway: 'cyber_circuit', accentColor: '#00E5FF', poleHeight: 2.60, hasSignalBeacon: true, hasBaseOutriggers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rally Outrigger Banner',
      values: { colorway: 'rally_gold', accentColor: '#FF3B6B', poleHeight: 2.80, hasSignalBeacon: false, hasBaseOutriggers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'racing_start_lights_gantry',
    'motorsport_tire_barrier',
    'pit_lane_speed_sign',
    'racing_trophy_podium'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix', 'rally_gold', 'cyber_circuit'], 'grand_prix');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.90, 3.20, 2.50);
  const hasSignalBeacon = options.hasSignalBeacon !== undefined ? Boolean(options.hasSignalBeacon) : true;
  const hasBaseOutriggers = options.hasBaseOutriggers !== undefined ? Boolean(options.hasBaseOutriggers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSignalBeacon, hasBaseOutriggers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    grand_prix:    { primary: '#C93B4B', trim: '#2E333B', steel: '#C2CCD6', finial: '#D4A24C', sleeve: '#C93B4B', beacon: '#FF9E2C' },
    rally_gold:    { primary: '#2F6FD6', trim: '#323842', steel: '#B8C4D0', finial: '#E6B84C', sleeve: '#E6B84C', beacon: '#FF3B6B' },
    cyber_circuit: { primary: '#2B3242', trim: '#1E232B', steel: '#9AA8B8', finial: '#00C8E6', sleeve: '#00B8D4', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const sleeveHex = resolveHex(accentColor, pal.sleeve);

  const S = scaleVal;
  const plinthW = 0.62 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.62 * S;
  const footPadH = 0.032 * S;
  const tireBotY = footPadH + plinthH - 0.012 * S;
  const tireH = 0.13 * S;
  const rBase = 0.30 * S;
  const flangeBotY = tireBotY + tireH - 0.010 * S;
  const flangeH = 0.08 * S;
  const poleH = poleHeight * S;
  const poleBotY = flangeBotY + flangeH * 0.45;
  const poleTopY = Math.max(poleBotY + 1.35 * S, poleH - 0.14 * S);
  const rPoleBot = 0.044 * S;
  const rPoleTop = 0.030 * S;
  const rFinial = 0.068 * S;
  const flagH = 0.68 * S;
  const flagW = 1.06 * S;
  const flagThick = 0.020 * S;
  const flagTopY = poleTopY - 0.06 * S;
  const flagCenterY = flagTopY - flagH * 0.5;
  const beaconY = flagTopY - flagH - 0.14 * S;
  const beaconX = -0.17 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footPadH, tireBotY, tireH, rBase,
    flangeBotY, flangeH, poleH, poleBotY, poleTopY, rPoleBot, rPoleTop, rFinial,
    flagH, flagW, flagThick, flagTopY, flagCenterY, beaconY, beaconX,
    hasSignalBeacon, hasBaseOutriggers
  });

  const smoothN = roleProfile.smoothness || 2.35;
  const matPrimary = makeMat('mat_flag_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_flag_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_flag_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFinial = makeMat('mat_flag_finial', 'metal_hardware', {
    color: pal.finial, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSleeve = makeMat('mat_flag_sleeve', 'cloth_accent', {
    color: sleeveHex, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFlagCloth = makeCanvasDecal('mat_flag_checkered', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 8;
    const rows = 5;
    const cellW = w / cols;
    const cellH = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#1F242C' : '#F7F5EE';
        ctx2d.fillRect(c * cellW, r * cellH, Math.ceil(cellW), Math.ceil(cellH));
      }
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, Math.round(w * 0.055), h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 512, height: 320, transparent: false, polygonOffset: false, roughness: 0.74, metalness: 0.02 });

  const matFrontPlaque = makeCanvasDecal('mat_base_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const sq = 16;
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#F7F5EE' : '#1B1F26';
      ctx2d.fillRect(14, 14 + i * sq, sq, sq);
      ctx2d.fillRect(w - 14 - sq, 14 + i * sq, sq, sq);
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINISH', w * 0.5, h * 0.5, w - 92);
  }, { width: 256, height: 96, transparent: false, roughness: 0.38, metalness: 0.18 });

  const matRearPlaque = makeCanvasDecal('mat_base_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, 16, w - 28, 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GP-01 MARSHAL', w * 0.5, h * 0.64, w - 36);
  }, { width: 256, height: 96, transparent: false, roughness: 0.42, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.sleeve);
    if (matByName.mat_flag_primary) matByName.mat_flag_primary.color.set(p.primary);
    if (matByName.mat_flag_rubber) matByName.mat_flag_rubber.color.set(p.trim);
    if (matByName.mat_flag_steel) matByName.mat_flag_steel.color.set(p.steel);
    if (matByName.mat_flag_finial) matByName.mat_flag_finial.color.set(p.finial);
    if (matByName.mat_flag_sleeve) matByName.mat_flag_sleeve.color.set(sHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // 1. Weighted Motorsport Plinth & Tire Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, {
    segments: 2, smoothness: smoothN, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matPrimary));
  plinthMesh.position.set(0, L.footPadH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = makeRoundedBox(0.14 * S, L.footPadH, 0.14 * S, 0.012 * S, 1, 2.8);
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.024 * S, 6);
  let cornerIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      cornerIdx += 1;
      const pad = makeMesh(`base_bumper_${cornerIdx}`, padGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.38), L.footPadH * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(pad);

      const bolt = makeMesh(`base_bolt_${cornerIdx}`, boltGeo, matFinial);
      bolt.position.set(sx * (L.plinthW * 0.34), L.footPadH + L.plinthH + 0.008 * S, sz * (L.plinthD * 0.34));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const tireGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase * 0.98, L.tireH * 0.22],
    [L.rBase * 0.94, L.tireH * 0.50],
    [L.rBase * 0.98, L.tireH * 0.78],
    [L.rBase * 0.86, L.tireH],
    [0, L.tireH]
  ], lodSeg(20, 14));
  const tireMesh = markNamedPart(makeMesh('base_tire_collar', tireGeo, matRubber));
  tireMesh.position.set(0, L.tireBotY, 0);
  animGroup.add(tireMesh);
  tireGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.68, 0],
    [L.rBase * 0.64, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 12)));
  const capPlate = makeMesh('base_cap_plate', capPlateGeo, matSteel);
  capPlate.position.set(0, L.tireBotY + L.tireH - 0.008 * S, 0);
  animGroup.add(capPlate);
  capPlateGeo.dispose();

  mountSurfaceDecal('base_front_plaque', plinthMesh, matFrontPlaque, [0.34 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('base_rear_plaque', plinthMesh, matRearPlaque, [0.34 * S, 0.092 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasBaseOutriggers) {
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.11 * S, 0.012 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const rOut = L.rBase * 1.56;
      const pA = [cosA * (L.rPoleBot * 1.1), L.flangeBotY + L.flangeH * 1.55, sinA * (L.rPoleBot * 1.1)];
      const pB = [cosA * rOut, 0.028 * S, sinA * rOut];
      makeStrutBetween(`base_outrigger_${i + 1}`, pA, pB, [0.020 * S, 0.024 * S], matSteel, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
      });
      const shoe = makeMesh(`base_outrigger_shoe_${i + 1}`, shoeGeo, matRubber);
      shoe.position.set(cosA * rOut, 0.021 * S, sinA * rOut);
      shoe.rotation.y = -ang;
      animGroup.add(shoe);
    }
    shoeGeo.dispose();
  }

  // 2. Tapered Mast, Collar Hardware & Finial Cap
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 2.55, 0],
    [L.rPoleBot * 2.35, L.flangeH * 0.35],
    [L.rPoleBot * 1.55, L.flangeH * 0.72],
    [L.rPoleBot * 1.38, L.flangeH],
    [0, L.flangeH]
  ], lodSeg(16, 12)));
  const flangeMesh = markNamedPart(makeMesh('pole_flange', flangeGeo, matSteel));
  flangeMesh.position.set(0, L.flangeBotY, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const mastLen = L.poleTopY - L.poleBotY;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.94, mastLen * 0.35],
    [L.rPoleTop * 1.08, mastLen * 0.75],
    [L.rPoleTop, mastLen],
    [0, mastLen]
  ], lodSeg(16, 12));
  const mastMesh = markNamedPart(makeMesh('pole_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.poleBotY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.24, 0],
    [L.rPoleBot * 1.28, 0.036 * S],
    [L.rPoleBot * 1.24, 0.072 * S],
    [0, 0.072 * S]
  ], lodSeg(14, 10)));
  for (const [idx, frac] of [[1, 0.24], [2, 0.44]]) {
    const grip = makeMesh(`pole_grip_band_${idx}`, gripGeo, matRubber);
    grip.position.set(0, L.poleBotY + mastLen * frac, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.52, 0],
    [L.rPoleTop * 1.62, 0.032 * S],
    [L.rPoleTop * 1.45, 0.064 * S],
    [0, 0.064 * S]
  ], lodSeg(14, 10)));
  const upperCollar = makeMesh('pole_upper_collar', upperCollarGeo, matPrimary);
  upperCollar.position.set(0, L.flagTopY - L.flagH - 0.065 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.45, 0],
    [L.rPoleTop * 1.10, 0.030 * S],
    [L.rFinial * 0.92, 0.065 * S],
    [L.rFinial, 0.105 * S],
    [L.rFinial * 0.78, 0.145 * S],
    [L.rFinial * 0.28, 0.168 * S],
    [0, 0.176 * S]
  ], lodSeg(18, 12)));
  const finialMesh = markNamedPart(makeMesh('pole_finial_cap', finialGeo, matFinial));
  finialMesh.position.set(0, L.poleTopY - 0.012 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Flag Pivot, Hoist Sleeve, Brass Grommets & 4-Bone Skinned Checkered Banner
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.flagCenterY, 0], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-28, 28] },
    idleMotion: { swayAmpDeg: 9, swayHz: 1.15 }
  }));

  const sleeveGeo = makeRoundedBox(0.056 * S, L.flagH + 0.024 * S, 0.044 * S, 0.014 * S, 2, 2.4);
  const sleeveMesh = markNamedPart(makeMesh('flag_hoist_sleeve', sleeveGeo, matSleeve));
  sleeveMesh.position.set(L.rPoleTop + 0.014 * S, 0, 0);
  flagPivot.add(sleeveMesh);
  sleeveGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rPoleTop * 1.45, 0.010 * S, 8, lodSeg(14, 10));
  for (const [rIdx, ry] of [[1, L.flagH * 0.42], [2, 0], [3, -L.flagH * 0.42]]) {
    const ring = makeMesh(`flag_grommet_ring_${rIdx}`, ringGeo, matFinial);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    flagPivot.add(ring);
  }
  ringGeo.dispose();

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, L.flagThick, {
    segX: lodSeg(14, 10),
    segY: lodSeg(8, 6),
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.0,
    curveZ: 0.042 * S,
    pleatAmp: 0.058 * S,
    pleatCount: 2.25,
    centered: true
  });
  flagGeo.translate(L.rPoleTop + L.flagW * 0.5 + 0.010 * S, 0, 0);

  const flagRig = bindAutoSkinByAxis('flag_cloth', flagGeo, matFlagCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot
  });
  markNamedPart(flagRig.mesh);
  for (let bi = 1; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-24, 24], z: [-10, 10] }
    });
  }

  // 4. Optional Trackside Finish-Line LED Signal Beacon
  if (L.hasSignalBeacon) {
    makeStrutBetween(
      'beacon_mount_arm',
      [0, L.beaconY, 0],
      [L.beaconX + 0.02 * S, L.beaconY, 0],
      [0.020 * S, 0.018 * S],
      matSteel,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const housingGeo = makeRecessedPanel(0.18 * S, 0.22 * S, 0.14 * S, 0.026 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
    const housingMesh = markNamedPart(makeMesh('beacon_housing', housingGeo, matRubber));
    housingMesh.position.set(L.beaconX, L.beaconY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.024 * S, 0.17 * S, 0.008 * S, 1, 2.8));
    const visorMesh = makeMesh('beacon_visor', visorGeo, matPrimary);
    visorMesh.position.set(L.beaconX, L.beaconY + 0.112 * S, 0.018 * S);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.8));
    const rearFin = makeMesh('beacon_rear_heatsink', rearFinGeo, matSteel);
    rearFin.position.set(L.beaconX, L.beaconY, -0.072 * S);
    animGroup.add(rearFin);
    rearFinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.beaconX, L.beaconY, 0.044 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));

    const ledGeo = new THREE.CylinderGeometry(0.046 * S, 0.046 * S, 0.020 * S, 12);
    const ledMesh = makeMesh('beacon_led_core', ledGeo, matBeaconCore, false);
    ledMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ledMesh);
    ledGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.056 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const lensMesh = makeMesh('beacon_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(L.beaconX, L.beaconY, 0.056 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    addSocket('slot_2', animGroup, [L.beaconX, L.beaconY, 0.088 * S], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.168 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, L.footPadH + L.plinthH, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_flag_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.tireBotY + L.tireH) * 0.5, 0],
    halfExtents: [L.plinthW * 0.55, (L.tireBotY + L.tireH) * 0.5, L.plinthD * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.poleBotY + L.poleTopY) * 0.5, 0],
    radius: L.rPoleBot * 1.45,
    height: L.poleTopY - L.poleBotY,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}