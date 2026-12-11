// Asset: ribbed_boat_fender | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Marine ribbed boat fender with twin molded eyelets, brass grommets, inflation valve,
// solar dock-marker beacon ring, molded brand/berth plates, and optional braided mooring rig.

export const meta = {
  id: 'ribbed_boat_fender',
  name: 'Ribbed Boat Fender',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'marine_bumper', 'customizable_colorway'],
  sceneTags: ['fishing', 'dock', 'harbor', 'marine', 'boat', 'fender', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top eyelet rigging anchor for mooring lines, shackles, or dock hooks',
    wall_mount: 'Rear cushioned contact face for hull or pier mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'navy_marina',
      options: ['navy_marina', 'harbor_red', 'classic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fenderHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasMooringRig: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Navy Marina Fender',
      values: { colorway: 'navy_marina', accentColor: '', fenderHeight: 0.72, ribCount: 8, hasMooringRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Fender',
      values: { colorway: 'classic_white', accentColor: '', fenderHeight: 0.55, ribCount: 6, hasMooringRig: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Tugboat Fender',
      values: { colorway: 'harbor_red', accentColor: '', fenderHeight: 0.95, ribCount: 12, hasMooringRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Fender',
      values: { colorway: 'navy_marina', accentColor: '#00E5FF', fenderHeight: 0.75, ribCount: 10, hasMooringRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Dock Fender',
      values: { colorway: 'harbor_red', accentColor: '#FF9E2C', fenderHeight: 0.90, ribCount: 10, hasMooringRig: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_cleat',
    'coiled_mooring_rope',
    'marine_life_ring',
    'harbor_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['navy_marina', 'harbor_red', 'classic_white'], 'navy_marina');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fenderHeight = clamp(options.fenderHeight, 0.55, 0.95, 0.72);
  const ribCountRaw = clampInt(options.ribCount, 6, 12, 8);
  const ribCount = ribCountRaw % 2 === 0 ? ribCountRaw : ribCountRaw - 1;
  const hasMooringRig = options.hasMooringRig !== undefined ? Boolean(options.hasMooringRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fenderHeight, ribCount, hasMooringRig, nightMode, scale: scaleVal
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
    navy_marina:   { vinyl: '#244A7C', trim: '#19263A', rope: '#C8A97E', whip: '#C93B4B', brass: '#D4A24C', steel: '#8B98A8', beacon: '#FF9E2C' },
    harbor_red:    { vinyl: '#B8333D', trim: '#2A2F38', rope: '#D1B38A', whip: '#244A7C', brass: '#D8A64E', steel: '#95A2B0', beacon: '#FF9E2C' },
    classic_white: { vinyl: '#E8EEF2', trim: '#233A5A', rope: '#C4A578', whip: '#C93B4B', brass: '#D4A24C', steel: '#7D8B9B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.navy_marina;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = fenderHeight * S;
  const rBody = 0.142 * S;
  const rRib = 0.017 * S;
  const eyeH = 0.088 * S;
  const eyeW = rBody * 1.12;
  const eyeD = 0.044 * S;
  const rEyeHole = 0.020 * S;
  const yBotEye = eyeH * 0.48;
  const yTopEye = totalH - eyeH * 0.48;
  const yBodyBot = eyeH * 0.80;
  const yBodyTop = totalH - eyeH * 0.80;
  const bodySpan = yBodyTop - yBodyBot;
  const yShoulderBot = yBodyBot + bodySpan * 0.16;
  const yShoulderTop = yBodyTop - bodySpan * 0.16;
  const yMid = (yBodyBot + yBodyTop) * 0.5;
  const yBeacon = yBodyTop - bodySpan * 0.085;
  const rBeaconRing = rBody * 0.855;
  const rRope = 0.015 * S;
  const rShackle = 0.0085 * S;
  const rValve = 0.014 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBody, rRib, eyeH, eyeW, eyeD, rEyeHole,
    yBotEye, yTopEye, yBodyBot, yBodyTop, bodySpan,
    yShoulderBot, yShoulderTop, yMid, yBeacon, rBeaconRing,
    rRope, rShackle, rValve, smoothness, ribCount
  });

  const matVinyl = makeMat('mat_fender_vinyl', 'primary_surface', {
    color: pal.vinyl, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_fender_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matRope = makeMat('mat_fender_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matWhip = makeMat('mat_fender_whipping', 'cloth_accent', {
    color: pal.whip, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_fender_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_fender_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBeacon = makeMat('mat_fender_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.navy_marina;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_fender_vinyl) matByName.mat_fender_vinyl.color.set(p.vinyl);
    if (matByName.mat_fender_trim) matByName.mat_fender_trim.color.set(p.trim);
    if (matByName.mat_fender_rope) matByName.mat_fender_rope.color.set(p.rope);
    if (matByName.mat_fender_whipping) matByName.mat_fender_whipping.color.set(p.whip);
    if (matByName.mat_fender_brass) matByName.mat_fender_brass.color.set(p.brass);
    if (matByName.mat_fender_steel) matByName.mat_fender_steel.color.set(p.steel);
    if (matByName.mat_fender_beacon) {
      matByName.mat_fender_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_fender_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_fender_beacon, bHex, 1.45);
    }
  });

  // 1. Primary ribbed boat fender barrel (watertight LatheProfile)
  const bodyPairs = [
    [0, L.yBodyBot],
    [L.rBody * 0.38, L.yBodyBot],
    [L.rBody * 0.64, L.yBodyBot + L.bodySpan * 0.038],
    [L.rBody * 0.87, L.yBodyBot + L.bodySpan * 0.090],
    [L.rBody * 0.985, L.yShoulderBot],
    [L.rBody * 1.022, L.yMid],
    [L.rBody * 0.985, L.yShoulderTop],
    [L.rBody * 0.87, L.yBodyTop - L.bodySpan * 0.090],
    [L.rBody * 0.64, L.yBodyTop - L.bodySpan * 0.038],
    [L.rBody * 0.38, L.yBodyTop],
    [0, L.yBodyTop]
  ];
  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(28, 16), null, 42);
  const bodyMesh = markNamedPart(makeMesh('fender_body', bodyGeo, matVinyl));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Longitudinal cushion ribs (evenly spaced, offset from +Z/-Z centerlines)
  const yRibBot = L.yShoulderBot + 0.012 * S;
  const yRibTop = L.yShoulderTop - 0.012 * S;
  const yRibQ1 = yRibBot + (yRibTop - yRibBot) * 0.25;
  const yRibQ3 = yRibBot + (yRibTop - yRibBot) * 0.75;
  const ribPtsLocal = [
    [0, yRibBot, L.rBody * 0.965],
    [0, yRibQ1, L.rBody * 1.005],
    [0, L.yMid, L.rBody * 1.022],
    [0, yRibQ3, L.rBody * 1.005],
    [0, yRibTop, L.rBody * 0.965]
  ];
  const ribRadii = [L.rRib * 0.42, L.rRib * 0.95, L.rRib * 1.05, L.rRib * 0.95, L.rRib * 0.42];
  const ribGeo = makeTaperedTube(ribPtsLocal, ribRadii, lodSeg(12, 8), lodSeg(8, 6), {
    profile: 'round',
    capEnds: true
  });
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i + 0.5) * ((Math.PI * 2) / L.ribCount);
    const ribMesh = makeMesh(`fender_rib_${i + 1}`, ribGeo, matVinyl);
    ribMesh.rotation.y = ang;
    animGroup.add(ribMesh);
  }
  ribGeo.dispose();

  // 3. Upper & lower circumferential bumper trim collars
  const bandGeo = new THREE.TorusGeometry(L.rBody * 0.972, 0.015 * S, lodSeg(10, 8), lodSeg(28, 16));
  bandGeo.rotateX(Math.PI * 0.5);
  const bandTop = markNamedPart(makeMesh('fender_band_top', bandGeo, matTrim));
  bandTop.position.set(0, L.yShoulderTop, 0);
  animGroup.add(bandTop);

  const bandBot = markNamedPart(makeMesh('fender_band_bot', bandGeo, matTrim));
  bandBot.position.set(0, L.yShoulderBot, 0);
  animGroup.add(bandBot);
  bandGeo.dispose();

  // 4. Twin molded eyelet lugs (with real through-holes), brass grommets & reinforcement gussets
  const hw = L.eyeW * 0.5;
  const hh = L.eyeH * 0.48;
  const eyeOuter = [
    [-hw * 0.72, -hh],
    [hw * 0.72, -hh],
    [hw, -hh * 0.30],
    [hw * 0.88, hh * 0.65],
    [hw * 0.52, hh],
    [-hw * 0.52, hh],
    [-hw * 0.88, hh * 0.65],
    [-hw, -hh * 0.30]
  ];
  const holeSegs = 12;
  const eyeHole = [];
  for (let k = 0; k < holeSegs; k++) {
    const a = (k / holeSegs) * Math.PI * 2;
    eyeHole.push([Math.cos(a) * L.rEyeHole, Math.sin(a) * L.rEyeHole]);
  }
  const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeOuter, L.eyeD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2,
    holes: [eyeHole]
  }));

  const eyeBot = markNamedPart(makeMesh('fender_eye_bot', eyeGeo, matTrim));
  eyeBot.position.set(0, L.yBotEye, 0);
  animGroup.add(eyeBot);

  const eyeTop = markNamedPart(makeMesh('fender_eye_top', eyeGeo, matTrim));
  eyeTop.position.set(0, L.yTopEye, 0);
  eyeTop.rotation.z = Math.PI;
  animGroup.add(eyeTop);
  eyeGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rEyeHole * 1.06, 0.0065 * S, 8, lodSeg(16, 12));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, L.eyeD * 0.90, 0.006 * S, 1, L.smoothness));
  for (const [tag, yEye, dirY] of [['top', L.yTopEye, -1], ['bot', L.yBotEye, 1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const grom = makeMesh(`fender_grommet_${tag}_${zTag}`, grommetGeo, matBrass);
      grom.position.set(0, yEye, sz * (L.eyeD * 0.5 + 0.002 * S));
      animGroup.add(grom);
    }
    for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
      const gus = makeMesh(`fender_gusset_${tag}_${xTag}`, gussetGeo, matTrim);
      gus.position.set(sx * (hw * 0.78), yEye + dirY * (hh * 0.78), 0);
      gus.rotation.z = sx * dirY * 0.24;
      animGroup.add(gus);
    }
  }
  grommetGeo.dispose();
  gussetGeo.dispose();

  // 5. Asymmetric marine brass inflation valve (upper shoulder front-left)
  const valveAz = 0.62;
  const rValveSeat = L.rBody * 0.74;
  const yValveSeat = L.yBodyTop - L.bodySpan * 0.055;
  const valveBossGeo = new THREE.CylinderGeometry(L.rValve * 1.25, L.rValve * 1.45, 0.022 * S, 12);
  const valveBoss = markNamedPart(makeMesh('fender_valve_boss', valveBossGeo, matTrim));
  valveBoss.position.set(Math.sin(valveAz) * rValveSeat, yValveSeat, Math.cos(valveAz) * rValveSeat);
  valveBoss.rotation.set(0.58 * Math.cos(valveAz), 0, -0.58 * Math.sin(valveAz));
  animGroup.add(valveBoss);
  valveBossGeo.dispose();

  const valveCapGeo = makeLatheProfile([
    [0, 0],
    [L.rValve * 0.92, 0],
    [L.rValve * 0.92, 0.012 * S],
    [L.rValve * 0.76, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const valveCap = makeMesh('fender_valve_cap', valveCapGeo, matBrass);
  valveCap.position.set(
    Math.sin(valveAz) * (rValveSeat + 0.007 * S),
    yValveSeat + 0.009 * S,
    Math.cos(valveAz) * (rValveSeat + 0.007 * S)
  );
  valveCap.rotation.copy(valveBoss.rotation);
  animGroup.add(valveCap);
  valveCapGeo.dispose();

  // 6. Solar dock-marker LED beacon ring (localized <= 10% emissive accents)
  const beaconRingGeo = new THREE.TorusGeometry(L.rBeaconRing, 0.010 * S, 8, lodSeg(24, 14));
  beaconRingGeo.rotateX(Math.PI * 0.5);
  const beaconRing = markNamedPart(makeMesh('fender_beacon_ring', beaconRingGeo, matSteel));
  beaconRing.position.set(0, L.yBeacon, 0);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  const lensGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const la = li * (Math.PI * 0.5);
    const lens = makeMesh(`fender_beacon_lens_${li + 1}`, lensGeo, matBeacon, false);
    lens.position.set(Math.sin(la) * (L.rBeaconRing + 0.006 * S), L.yBeacon, Math.cos(la) * (L.rBeaconRing + 0.006 * S));
    lens.rotation.y = la;
    animGroup.add(lens);
  }
  lensGeo.dispose();

  // 7. Molded front brand pad (+Z) & rear berth stencil pad (-Z) with high-res decals
  const plateW = L.rBody * 0.92;
  const plateH = 0.088 * S;
  const plateD = 0.032 * S;
  const plateZ = L.rBody * 1.02 + L.rRib * 0.45 - plateD * 0.30;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * S, 1, L.smoothness));

  const frontPlate = markNamedPart(makeMesh('fender_front_plate', plateGeo, matTrim));
  frontPlate.position.set(0, L.yMid + 0.03 * S, plateZ);
  animGroup.add(frontPlate);

  const backPlate = markNamedPart(makeMesh('fender_back_plate', plateGeo, matTrim));
  backPlate.position.set(0, L.yMid - 0.02 * S, -plateZ);
  animGroup.add(backPlate);
  plateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_fender_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182436';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(22, 22, 16, h - 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARINA GUARD', 56, h * 0.38, w - 84);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('RIBBED FENDER · 2.0 PSI', 56, h * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('fender_brand_decal', frontPlate, matBrandDecal, [plateW * 0.86, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_fender_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202834';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    for (let sx = -40; sx < w + 40; sx += 52) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 24, 0);
      ctx2d.lineTo(sx - 6, 44);
      ctx2d.lineTo(sx - 30, 44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.56, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEAVY MARINE DUTY', w * 0.5, h * 0.82, w - 48);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('fender_back_decal', backPlate, matBackDecal, [plateW * 0.86, plateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Mooring Rig: marine bow shackle, braided line, sailmaker's whipping & base coil
  if (hasMooringRig) {
    const pinLen = L.eyeD + 0.036 * S;
    const pinGeo = new THREE.CylinderGeometry(L.rShackle * 0.88, L.rShackle * 0.88, pinLen, 10);
    pinGeo.rotateX(Math.PI * 0.5);
    const shacklePin = markNamedPart(makeMesh('fender_shackle_pin', pinGeo, matSteel));
    shacklePin.position.set(0, L.yTopEye, 0);
    animGroup.add(shacklePin);
    pinGeo.dispose();

    const pinHeadGeo = new THREE.CylinderGeometry(L.rShackle * 1.45, L.rShackle * 1.45, 0.012 * S, 10);
    pinHeadGeo.rotateX(Math.PI * 0.5);
    const pinHead = makeMesh('fender_shackle_pin_head', pinHeadGeo, matBrass);
    pinHead.position.set(0, L.yTopEye, pinLen * 0.5 + 0.002 * S);
    animGroup.add(pinHead);
    pinHeadGeo.dispose();

    const shackleHalfZ = L.eyeD * 0.5 + 0.014 * S;
    const shackleTopY = L.yTopEye + 0.068 * S;
    const shackleBowGeo = makeTaperedTube([
      [0, L.yTopEye, -shackleHalfZ],
      [0, L.yTopEye + 0.044 * S, -shackleHalfZ * 1.15],
      [0, shackleTopY, 0],
      [0, L.yTopEye + 0.044 * S, shackleHalfZ * 1.15],
      [0, L.yTopEye, shackleHalfZ]
    ], L.rShackle, lodSeg(16, 10), lodSeg(8, 6), { profile: 'round', capEnds: true });
    const shackleBow = markNamedPart(makeMesh('fender_shackle_bow', shackleBowGeo, matBrass));
    animGroup.add(shackleBow);
    shackleBowGeo.dispose();

    // Draped braided mooring line from top shackle down right flank into floor coil
    const flankX = L.rBody + L.rRib + 0.034 * S;
    const ropeDrapePts = [
      [0, shackleTopY - 0.004 * S, 0],
      [L.rBody * 0.55, shackleTopY + 0.012 * S, 0.012 * S],
      [flankX * 0.96, L.yBodyTop - 0.02 * S, 0.030 * S],
      [flankX * 1.05, L.yMid + 0.05 * S, 0.048 * S],
      [flankX * 1.02, L.yShoulderBot + 0.02 * S, 0.022 * S],
      [L.rBody * 1.08, L.rRope * 2.2, -0.020 * S],
      [L.rBody * 0.92, L.rRope, -L.rBody * 0.65]
    ];
    const ropeDrapeGeo = makeTaperedTube(ropeDrapePts, L.rRope, lodSeg(22, 14), lodSeg(8, 6), {
      profile: 'round',
      capEnds: true
    });
    const ropeDrape = markNamedPart(makeMesh('fender_mooring_line', ropeDrapeGeo, matRope));
    animGroup.add(ropeDrape);
    ropeDrapeGeo.dispose();

    // Waxed whipping collar near shackle splice
    const whipGeo = new THREE.CylinderGeometry(L.rRope * 1.24, L.rRope * 1.24, 0.036 * S, 10);
    const whipTop = makeMesh('fender_rope_whipping_top', whipGeo, matWhip);
    whipTop.position.set(L.rBody * 0.42, shackleTopY + 0.008 * S, 0.009 * S);
    whipTop.rotation.z = -1.28;
    animGroup.add(whipTop);

    const whipBot = makeMesh('fender_rope_whipping_bot', whipGeo, matWhip);
    whipBot.position.set(flankX * 1.03, L.yMid + 0.05 * S, 0.048 * S);
    whipBot.rotation.z = 0.08;
    animGroup.add(whipBot);
    whipGeo.dispose();

    // Two-turn coiled mooring line resting flat at y = rRope (zero floor lift)
    const rCoil1 = L.rBody * 0.98;
    const rCoil2 = rCoil1 + L.rRope * 2.02;
    const coilGeo1 = new THREE.TorusGeometry(rCoil1, L.rRope, lodSeg(10, 8), lodSeg(28, 16));
    coilGeo1.rotateX(Math.PI * 0.5);
    const coil1 = markNamedPart(makeMesh('fender_rope_coil_inner', coilGeo1, matRope));
    coil1.position.set(0, L.rRope, 0);
    animGroup.add(coil1);
    coilGeo1.dispose();

    const coilGeo2 = new THREE.TorusGeometry(rCoil2, L.rRope * 0.96, lodSeg(10, 8), lodSeg(28, 16));
    coilGeo2.rotateX(Math.PI * 0.5);
    const coil2 = makeMesh('fender_rope_coil_outer', coilGeo2, matRope);
    coil2.position.set(0, L.rRope * 0.96, 0);
    animGroup.add(coil2);
    coilGeo2.dispose();
  }

  // Sockets & Analytical Capsule Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.yMid, -(L.rBody + L.rRib)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_fender_body',
    type: 'capsule',
    parentNode: animGroup,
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