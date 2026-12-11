// Asset: railway_signal_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | 2/3-Aspect Color-Light Railway Signal Post

export const meta = {
  id: 'railway_signal_light',
  name: 'Railway Signal Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'rail_signal', 'customizable_colorway'],
  sceneTags: ['railway', 'signal', 'light', 'lamp', 'transit', 'industrial', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mast finial mount for beacon, antenna, or status VFX',
    slot_1: 'Right-side mast bracket mount for auxiliary signage or trackside sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_rail',
      options: ['classic_rail', 'metro_steel', 'heritage_brass']
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.3,
      step: 0.05
    },
    aspectCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasMaintenanceLadder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'proceed_green',
      options: ['stop_red', 'caution_amber', 'proceed_green']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 3-Aspect Proceed',
      values: { colorway: 'classic_rail', mastHeight: 3.2, scale: 1.0, aspectCount: 3, hasMaintenanceLadder: true, signalState: 'proceed_green', nightMode: false }
    },
    compact_min: {
      label: 'Compact Metro 2-Aspect Stop',
      values: { colorway: 'metro_steel', mastHeight: 2.4, scale: 0.8, aspectCount: 2, hasMaintenanceLadder: false, signalState: 'stop_red', nightMode: false }
    },
    grand_max: {
      label: 'Tall Heritage Caution Signal',
      values: { colorway: 'heritage_brass', mastHeight: 4.0, scale: 1.2, aspectCount: 3, hasMaintenanceLadder: true, signalState: 'caution_amber', nightMode: false }
    },
    night_or_state: {
      label: 'Nighttime Danger Stop Signal',
      values: { colorway: 'classic_rail', mastHeight: 3.4, scale: 1.0, aspectCount: 3, hasMaintenanceLadder: true, signalState: 'stop_red', nightMode: true }
    },
    alt_silhouette: {
      label: 'Metro 2-Aspect With Ladder',
      values: { colorway: 'metro_steel', mastHeight: 3.0, scale: 1.0, aspectCount: 2, hasMaintenanceLadder: true, signalState: 'proceed_green', nightMode: false }
    }
  },
  relatedAssets: [
    'railway_crossing_gate',
    'station_platform_lamp',
    'trackside_relay_cabinet',
    'railway_switch_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_rail', 'metro_steel', 'heritage_brass'], 'classic_rail');
  const mastHeight = clamp(options.mastHeight, 2.4, 4.0, 3.2);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);
  const aspectCount = clampInt(options.aspectCount, 2, 3, 3);
  const hasMaintenanceLadder = options.hasMaintenanceLadder !== undefined ? Boolean(options.hasMaintenanceLadder) : true;
  const signalState = pick(options.signalState, ['stop_red', 'caution_amber', 'proceed_green'], 'proceed_green');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, mastHeight, scale: scaleVal, aspectCount, hasMaintenanceLadder, signalState, nightMode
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
    classic_rail:   { concrete: '#7A828E', mast: '#5C6570', housing: '#2B3038', rim: '#F2F5F8', metal: '#B8C4D0', relay: '#4A5460', idBg: '#FFF6E5' },
    metro_steel:    { concrete: '#6E7580', mast: '#8B97A6', housing: '#262B33', rim: '#E6EEF5', metal: '#C4D0DC', relay: '#3E4A59', idBg: '#EBF3FA' },
    heritage_brass: { concrete: '#857E75', mast: '#384A42', housing: '#252B28', rim: '#F5EAD6', metal: '#D4A24C', relay: '#3F4E46', idBg: '#FFF2D6' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_rail;

  const LENS_COLORS = {
    red:   { on: '#FF3344', off: '#4A181D' },
    amber: { on: '#FFAA22', off: '#4F3512' },
    green: { on: '#22EE66', off: '#144225' }
  };

  const activeKey = (aspectCount === 2 && signalState === 'caution_amber')
    ? 'stop_red'
    : signalState;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const plinthBotW = 0.64 * S;
  const plinthBotH = 0.16 * S;
  const plinthTopW = 0.52 * S;
  const plinthTopH = 0.10 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const flangeH = 0.048 * S;
  const rFlange = 0.195 * S;
  const rMastBot = 0.088 * S;
  const rMastTop = 0.064 * S;
  const mastBaseY = plinthTopY + flangeH - 0.012 * S;
  const totalH = mastHeight * S;
  const mastTopY = totalH - 0.16 * S;
  const mastLen = mastTopY - mastBaseY;
  const finialTopY = mastTopY + 0.15 * S;

  const aspectPitch = 0.255 * S;
  const headW = 0.30 * S;
  const headH = (aspectCount === 3 ? 0.86 : 0.60) * S;
  const headD = 0.22 * S;
  const headCenterY = mastTopY - headH * 0.5 - 0.06 * S;
  const headCenterZ = rMastTop + headD * 0.5 + 0.075 * S;
  const headFrontZ = headCenterZ + headD * 0.5;
  const targetW = headW + 0.22 * S;
  const targetH = headH + 0.24 * S;
  const targetD = 0.022 * S;
  const targetZ = headCenterZ - headD * 0.5 + 0.032 * S;

  const rBezel = 0.092 * S;
  const rLens = 0.076 * S;
  const visorDepth = 0.135 * S;

  const relayW = 0.28 * S;
  const relayH = 0.38 * S;
  const relayD = 0.22 * S;
  const relayX = -(rMastBot + relayW * 0.5 + 0.045 * S);
  const relayY = plinthTopY + 0.68 * S;

  const idPlateY = headCenterY - headH * 0.5 - 0.28 * S;
  const ladderStileHalfX = 0.135 * S;
  const ladderZ = -(rMastBot + 0.15 * S);
  const ladderTopY = headCenterY - headH * 0.34;
  const rStile = 0.016 * S;
  const rRung = 0.011 * S;
  const mastMidY = plinthTopY + mastLen * 0.48;

  const L = strictLayout({
    S, smooth, plinthBotW, plinthBotH, plinthTopW, plinthTopH, plinthTopY,
    flangeH, rFlange, rMastBot, rMastTop, mastBaseY, totalH, mastTopY, mastLen, finialTopY,
    aspectPitch, headW, headH, headD, headCenterY, headCenterZ, headFrontZ,
    targetW, targetH, targetD, targetZ, rBezel, rLens, visorDepth,
    relayW, relayH, relayD, relayX, relayY, idPlateY,
    ladderStileHalfX, ladderZ, ladderTopY, rStile, rRung, mastMidY
  });

  const isRedOn = activeKey === 'stop_red';
  const isAmberOn = activeKey === 'caution_amber' && aspectCount === 3;
  const isGreenOn = activeKey === 'proceed_green';

  const matConcrete = makeMat('mat_signal_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matMast = makeMat('mat_signal_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.52, microTexture: true, microKind: 'panel_lines'
  });
  const matRelay = makeMat('mat_signal_relay', 'primary_surface', {
    color: pal.relay, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.48, microTexture: true, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_signal_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.55
  });
  const matRim = makeMat('mat_signal_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.50, metalness: 0.04
  });
  const matMetal = makeMat('mat_signal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });

  const makeLensMat = (name, key, isOn) => {
    const col = isOn ? LENS_COLORS[key].on : LENS_COLORS[key].off;
    const dayInt = isOn ? 0.55 : 0.02;
    const nightInt = isOn ? 1.85 : 0.06;
    return makeMat(name, 'emissive_core', {
      color: col,
      roughness: 0.12,
      metalness: 0.12,
      emissive: col,
      emissiveIntensity: nightMode ? nightInt : dayInt,
      dayEmissive: col,
      dayEmissiveIntensity: dayInt,
      nightEmissive: col,
      nightEmissiveIntensity: nightInt
    });
  };

  const matRedLens = makeLensMat('mat_lens_red', 'red', isRedOn);
  const matAmberLens = makeLensMat('mat_lens_amber', 'amber', isAmberOn);
  const matGreenLens = makeLensMat('mat_lens_green', 'green', isGreenOn);

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_rail;
    if (matByName.mat_signal_concrete) matByName.mat_signal_concrete.color.set(p.concrete);
    if (matByName.mat_signal_mast) matByName.mat_signal_mast.color.set(p.mast);
    if (matByName.mat_signal_relay) matByName.mat_signal_relay.color.set(p.relay);
    if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.housing);
    if (matByName.mat_signal_rim) matByName.mat_signal_rim.color.set(p.rim);
    if (matByName.mat_signal_metal) matByName.mat_signal_metal.color.set(p.metal);

    const aCount = clampInt(applied.aspectCount, 2, 3, 3);
    const st = (aCount === 2 && applied.signalState === 'caution_amber') ? 'stop_red' : applied.signalState;
    const states = [
      ['mat_lens_red', 'red', st === 'stop_red'],
      ['mat_lens_amber', 'amber', st === 'caution_amber' && aCount === 3],
      ['mat_lens_green', 'green', st === 'proceed_green']
    ];
    for (const [mName, key, on] of states) {
      const m = matByName[mName];
      if (!m) continue;
      const hex = on ? LENS_COLORS[key].on : LENS_COLORS[key].off;
      m.color.set(hex);
      setDayEmissive(m, hex, on ? 0.55 : 0.02);
      setNightEmissive(m, hex, on ? 1.85 : 0.06);
    }
  });

  // 1. Stepped Concrete Plinth & Anchored Base Flange
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.022 * S, 2, L.smooth, 0.94));
  const plinthBot = markNamedPart(makeMesh('signal_plinth_base', plinthBotGeo, matConcrete));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.018 * S, 2, L.smooth, 0.95));
  const plinthTop = markNamedPart(makeMesh('signal_plinth_cap', plinthTopGeo, matConcrete));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.55],
    [L.rFlange * 0.82, L.flangeH * 0.72],
    [L.rMastBot * 1.32, L.flangeH],
    [0, L.flangeH]
  ], lodSeg(20, 12));
  const flangeMesh = markNamedPart(makeMesh('signal_base_flange', flangeGeo, matHousing));
  flangeMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.026 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bolt = makeMesh(`signal_anchor_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.78, L.plinthTopY + L.flangeH * 0.58, Math.sin(ang) * L.rFlange * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Tapered Steel Signal Mast, Collar & Top Finial
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot * 1.12, 0],
    [L.rMastBot, 0.14 * S],
    [L.rMastBot * 0.88, L.mastLen * 0.45],
    [L.rMastTop, L.mastLen],
    [0, L.mastLen]
  ], lodSeg(18, 12));
  const mastMesh = markNamedPart(makeMesh('signal_mast', mastGeo, matMast));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot * 1.15, 0],
    [L.rMastBot * 1.18, 0.032 * S],
    [L.rMastBot * 1.06, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(16, 10));
  const midCollar = makeMesh('signal_mast_collar', collarGeo, matMetal);
  midCollar.position.set(0, L.mastMidY, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rMastTop * 1.28, 0],
    [L.rMastTop * 1.28, 0.030 * S],
    [L.rMastTop * 0.92, 0.055 * S],
    [L.rMastTop * 0.78, 0.095 * S],
    [L.rMastTop * 0.42, 0.135 * S],
    [0, 0.155 * S]
  ], lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('signal_finial', finialGeo, matMetal));
  finialMesh.position.set(0, L.mastTopY - 0.01 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Asymmetric Trackside Relay / Junction Box on -X Side
  const relayGeo = makeRecessedPanel(L.relayW, L.relayH, L.relayD, 0.028 * S, 0.016 * S, 0.010 * S, { upAxis: '+z' });
  const relayBox = markNamedPart(makeMesh('signal_relay_box', relayGeo, matRelay));
  relayBox.position.set(L.relayX, L.relayY, 0);
  animGroup.add(relayBox);
  relayGeo.dispose();

  const relayDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.relayW - 0.068 * S, L.relayH - 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const relayDoor = makeMesh('signal_relay_door', relayDoorGeo, matMast);
  relayDoor.position.set(L.relayX, L.relayY, L.relayD * 0.5 - 0.011 * S);
  animGroup.add(relayDoor);
  relayDoorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const relayLatch = makeMesh('signal_relay_latch', latchGeo, matMetal);
  relayLatch.position.set(L.relayX - L.relayW * 0.28, L.relayY, L.relayD * 0.5 + 0.004 * S);
  animGroup.add(relayLatch);
  latchGeo.dispose();

  const relayBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const [bIdx, by] of [[1, L.relayY + L.relayH * 0.30], [2, L.relayY - L.relayH * 0.30]]) {
    const brk = makeMesh(`signal_relay_bracket_${bIdx}`, relayBracketGeo, matMetal);
    brk.position.set(L.relayX * 0.48, by, 0);
    animGroup.add(brk);
  }
  relayBracketGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.relayX, L.relayY + L.relayH * 0.45, 0],
    [L.relayX, L.relayY + L.relayH * 0.72, 0],
    [L.relayX * 0.52, L.relayY + L.relayH * 0.82, 0],
    [-L.rMastBot * 0.4, L.relayY + L.relayH * 0.82, 0]
  ], 0.018 * S, lodSeg(14, 8), lodSeg(8, 6));
  const conduitMesh = makeMesh('signal_relay_conduit', conduitGeo, matMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_signal_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.18);
    ctx2d.lineTo(w * 0.36, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.82);
    ctx2d.lineTo(w * 0.64, h * 0.46);
    ctx2d.lineTo(w * 0.50, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('signal_relay_hazard', relayDoor, matHazardDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0.022 * S, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Signal ID Plate on Front of Mast
  const idBracketGeo = makeRoundedBox(0.06 * S, 0.05 * S, 0.12 * S, 0.008 * S, 1, 2.6);
  const idBracket = makeMesh('signal_id_bracket', idBracketGeo, matMetal);
  idBracket.position.set(0, L.idPlateY, L.rMastTop + 0.03 * S);
  animGroup.add(idBracket);
  idBracketGeo.dispose();

  const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const idPlate = markNamedPart(makeMesh('signal_id_plate', idPlateGeo, matRim));
  idPlate.position.set(0, L.idPlateY, L.rMastTop + 0.088 * S);
  animGroup.add(idPlate);
  idPlateGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_signal_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.idBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#222730';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIG-04', w * 0.5, h * 0.54, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('signal_id_decal', idPlate, matIdDecal, [0.25 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Signal Head Assembly, Target Backing Plate & Rear Inspection Housing
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.headH * 0.62, 0.14 * S, 0.014 * S, 1, 2.8));
  const headYoke = makeMesh('signal_head_yoke', yokeGeo, matMetal);
  headYoke.position.set(0, L.headCenterY, L.rMastTop + 0.042 * S);
  animGroup.add(headYoke);
  yokeGeo.dispose();

  const clampRingGeo = makeLatheProfile([
    [0, 0],
    [L.rMastTop * 1.32, 0],
    [L.rMastTop * 1.32, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(16, 10));
  for (const [cIdx, cy] of [[1, L.headCenterY + L.headH * 0.22], [2, L.headCenterY - L.headH * 0.22]]) {
    const clampRing = makeMesh(`signal_mast_clamp_${cIdx}`, clampRingGeo, matMetal);
    clampRing.position.set(0, cy, 0);
    animGroup.add(clampRing);
  }
  clampRingGeo.dispose();

  const makeTargetPts = (w, h) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  };

  const targetRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeTargetPts(L.targetW + 0.036 * S, L.targetH + 0.036 * S),
    L.targetD * 0.72, 0.006 * S,
    { axis: 'z', cornerRadius: (L.targetW + 0.036 * S) * 0.44, cornerSegments: lodSeg(8, 5), bevelSegments: 1 }
  ));
  const targetRim = markNamedPart(makeMesh('signal_target_rim', targetRimGeo, matRim));
  targetRim.position.set(0, L.headCenterY, L.targetZ - 0.012 * S);
  animGroup.add(targetRim);
  targetRimGeo.dispose();

  const targetPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeTargetPts(L.targetW, L.targetH),
    L.targetD, 0.006 * S,
    { axis: 'z', cornerRadius: L.targetW * 0.44, cornerSegments: lodSeg(8, 5), bevelSegments: 1 }
  ));
  const targetPlate = markNamedPart(makeMesh('signal_target_plate', targetPlateGeo, matHousing));
  targetPlate.position.set(0, L.headCenterY, L.targetZ + 0.004 * S);
  animGroup.add(targetPlate);
  targetPlateGeo.dispose();

  const headHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.048 * S, 2, L.smooth));
  const headHousing = markNamedPart(makeMesh('signal_head_housing', headHousingGeo, matHousing));
  headHousing.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(headHousing);
  headHousingGeo.dispose();

  const rearCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.76, L.headH * 0.76, 0.052 * S, 0.018 * S, 1, 2.6));
  const rearCover = makeMesh('signal_head_rear_cover', rearCoverGeo, matMast);
  rearCover.position.set(0, L.headCenterY, L.targetZ - 0.034 * S);
  animGroup.add(rearCover);
  rearCoverGeo.dispose();

  const headCableGeo = makeTaperedTube([
    [0, L.headCenterY - L.headH * 0.44, L.rMastTop * 0.3],
    [0.055 * S, L.headCenterY - L.headH * 0.50, L.rMastTop + 0.04 * S],
    [0.042 * S, L.headCenterY - L.headH * 0.36, L.targetZ - 0.02 * S]
  ], 0.013 * S, lodSeg(12, 8), lodSeg(8, 6));
  const headCable = makeMesh('signal_head_cable', headCableGeo, matMetal);
  animGroup.add(headCable);
  headCableGeo.dispose();

  // 6. Aspect Lamp Modules (Bezels, Fresnel Lenses & Sculpted Sun-Visor Hoods)
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBezel * 1.12, 0],
    [L.rBezel * 1.12, 0.018 * S],
    [L.rBezel * 0.96, 0.032 * S],
    [L.rLens * 0.94, 0.032 * S],
    [L.rLens * 0.94, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(20, 12));

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens, 0.014 * S],
    [L.rLens * 0.86, 0.028 * S],
    [L.rLens * 0.56, 0.038 * S],
    [0, 0.043 * S]
  ], lodSeg(18, 12));

  const hoodPts = [];
  const hoodSteps = lodSeg(14, 10);
  const angStart = -Math.PI * 0.12;
  const angEnd = Math.PI * 1.12;
  const rHoodOut = L.rBezel + 0.016 * S;
  const rHoodIn = L.rBezel - 0.002 * S;
  for (let i = 0; i <= hoodSteps; i++) {
    const a = angStart + (angEnd - angStart) * (i / hoodSteps);
    hoodPts.push([Math.cos(a) * rHoodOut, Math.sin(a) * rHoodOut]);
  }
  for (let i = hoodSteps; i >= 0; i--) {
    const a = angStart + (angEnd - angStart) * (i / hoodSteps);
    hoodPts.push([Math.cos(a) * rHoodIn, Math.sin(a) * rHoodIn]);
  }
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.visorDepth, 0.004 * S, { axis: 'z', bevelSegments: 1 }));

  const aspectSpecs = aspectCount === 3
    ? [
        { key: 'red',   y: L.headCenterY + L.aspectPitch, mat: matRedLens },
        { key: 'amber', y: L.headCenterY,                 mat: matAmberLens },
        { key: 'green', y: L.headCenterY - L.aspectPitch, mat: matGreenLens }
      ]
    : [
        { key: 'red',   y: L.headCenterY + L.aspectPitch * 0.52, mat: matRedLens },
        { key: 'green', y: L.headCenterY - L.aspectPitch * 0.52, mat: matGreenLens }
      ];

  for (const asp of aspectSpecs) {
    const bezel = makeMesh(`signal_bezel_${asp.key}`, bezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, asp.y, L.headFrontZ - 0.012 * S);
    animGroup.add(bezel);

    const lens = markNamedPart(makeMesh(`signal_lens_${asp.key}`, lensGeo, asp.mat, false));
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, asp.y, L.headFrontZ - 0.004 * S);
    animGroup.add(lens);

    const hood = makeMesh(`signal_visor_${asp.key}`, hoodGeo, matHousing);
    hood.position.set(0, asp.y, L.headFrontZ + L.visorDepth * 0.5 - 0.016 * S);
    animGroup.add(hood);
  }
  bezelGeo.dispose(); lensGeo.dispose(); hoodGeo.dispose();

  // 7. Optional Rear Maintenance Ladder & Service Perch
  if (hasMaintenanceLadder) {
    const ladderBotY = L.plinthTopY - 0.012 * S;
    const ladderSpan = L.ladderTopY - ladderBotY;
    for (const [sTag, sx] of [['l', L.ladderStileHalfX], ['r', -L.ladderStileHalfX]]) {
      makeStrutBetween(
        `signal_ladder_stile_${sTag}`,
        [sx, ladderBotY, L.ladderZ],
        [sx, L.ladderTopY, L.ladderZ],
        L.rStile, matMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rungCount = Math.max(4, Math.floor(ladderSpan / (0.28 * S)));
    for (let i = 0; i < rungCount; i++) {
      const ry = ladderBotY + 0.22 * S + i * ((ladderSpan - 0.34 * S) / Math.max(1, rungCount - 1));
      makeStrutBetween(
        `signal_ladder_rung_${i + 1}`,
        [-L.ladderStileHalfX, ry, L.ladderZ],
        [L.ladderStileHalfX, ry, L.ladderZ],
        L.rRung, matMetal, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const standYList = [ladderBotY + ladderSpan * 0.22, ladderBotY + ladderSpan * 0.58, L.ladderTopY - 0.08 * S];
    for (let i = 0; i < standYList.length; i++) {
      const sy = standYList[i];
      for (const [sTag, sx] of [['l', L.ladderStileHalfX], ['r', -L.ladderStileHalfX]]) {
        makeStrutBetween(
          `signal_ladder_brace_${i + 1}_${sTag}`,
          [0, sy, 0],
          [sx, sy, L.ladderZ],
          0.012 * S, matHousing, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    const grabLoopGeo = makeTaperedTube([
      [-L.ladderStileHalfX, L.ladderTopY - 0.01 * S, L.ladderZ],
      [-L.ladderStileHalfX, L.ladderTopY + 0.24 * S, L.ladderZ],
      [0, L.ladderTopY + 0.32 * S, L.ladderZ],
      [L.ladderStileHalfX, L.ladderTopY + 0.24 * S, L.ladderZ],
      [L.ladderStileHalfX, L.ladderTopY - 0.01 * S, L.ladderZ]
    ], L.rStile, lodSeg(16, 10), lodSeg(8, 6));
    const grabLoop = makeMesh('signal_ladder_grab_loop', grabLoopGeo, matRim);
    animGroup.add(grabLoop);
    grabLoopGeo.dispose();

    const perchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.028 * S, 0.22 * S, 0.008 * S, 1, 2.6));
    const perchMesh = markNamedPart(makeMesh('signal_service_perch', perchGeo, matHousing));
    perchMesh.position.set(0, L.ladderTopY - 0.04 * S, L.ladderZ - 0.09 * S);
    animGroup.add(perchMesh);
    perchGeo.dispose();

    for (const [sTag, sx] of [['l', 0.13 * S], ['r', -0.13 * S]]) {
      makeStrutBetween(
        `signal_perch_strut_${sTag}`,
        [sx * 0.35, L.ladderTopY - 0.24 * S, -L.rMastTop * 0.6],
        [sx, L.ladderTopY - 0.05 * S, L.ladderZ - 0.16 * S],
        0.012 * S, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rMastBot + 0.03 * S, L.mastMidY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthBot, plinthTop, mastMesh, relayBox], {
    name: 'col_signal_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headHousing, targetRim], {
    name: 'col_signal_head',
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