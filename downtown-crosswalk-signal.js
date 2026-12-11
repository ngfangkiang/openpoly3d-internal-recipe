// Asset: downtown_crosswalk_signal | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Downtown pedestrian crosswalk signal with dual LED countdown display, sun visors, tactile push-button box, and crossed street signs.
// Archetype: #11 interactive_prop (luminaire_signage) | Rig: static_diorama | Alignment: bottom-only

export const meta = {
  id: 'downtown_crosswalk_signal',
  name: 'Downtown Crosswalk Signal',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'pedestrian_signal', 'interactive_button', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['city', 'downtown', 'crosswalk', 'signal', 'street', 'signage', 'traffic', 'pedestrian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap of signal pole for perched birds, mini sensors, or status icons',
    wall_mount: 'Top deck of signal head housing for auxiliary beacon or street camera',
    slot_1: 'Pedestrian push-button interaction point on the front of the pole'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_yellow',
      options: ['metro_yellow', 'civic_slate', 'heritage_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.50,
      max: 3.80,
      step: 0.10
    },
    hasStreetSigns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPushButtonBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'walk',
      options: ['walk', 'countdown', 'dont_walk']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Yellow Walk Signal',
      values: { colorway: 'metro_yellow', accentColor: '', poleHeight: 3.10, hasStreetSigns: true, hasPushButtonBox: true, signalState: 'walk', nightMode: false }
    },
    compact_min: {
      label: 'Compact Slate Signal Post',
      values: { colorway: 'civic_slate', accentColor: '', poleHeight: 2.50, hasStreetSigns: false, hasPushButtonBox: false, signalState: 'dont_walk', nightMode: false }
    },
    grand_max: {
      label: 'Tall Heritage Countdown Signal',
      values: { colorway: 'heritage_bronze', accentColor: '', poleHeight: 3.80, hasStreetSigns: true, hasPushButtonBox: true, signalState: 'countdown', nightMode: false }
    },
    night_or_state: {
      label: 'Night Downtown Countdown',
      values: { colorway: 'civic_slate', accentColor: '#00E5FF', poleHeight: 3.20, hasStreetSigns: true, hasPushButtonBox: true, signalState: 'countdown', nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Block Push-Button Post',
      values: { colorway: 'metro_yellow', accentColor: '#FF9E2C', poleHeight: 2.90, hasStreetSigns: false, hasPushButtonBox: true, signalState: 'dont_walk', nightMode: false }
    }
  },
  relatedAssets: [
    'downtown_street_lamp',
    'sidewalk_parking_meter',
    'corner_fire_hydrant',
    'urban_trash_receptacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_yellow', 'civic_slate', 'heritage_bronze'], 'metro_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.50, 3.80, 3.10);
  const hasStreetSigns = options.hasStreetSigns !== undefined ? Boolean(options.hasStreetSigns) : true;
  const hasPushButtonBox = options.hasPushButtonBox !== undefined ? Boolean(options.hasPushButtonBox) : true;
  const signalState = pick(options.signalState, ['walk', 'countdown', 'dont_walk'], 'walk');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasStreetSigns, hasPushButtonBox, signalState, nightMode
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
    metro_yellow: {
      housing: '#E8A825',
      pole: '#4A525E',
      visor: '#262B33',
      steel: '#B8C4D0',
      plinth: '#7A828E',
      signBg: '#1D6B42',
      signBorder: '#F2F6FA',
      ledWalk: '#E8FBFF',
      ledWarn: '#FF5A2C',
      ledCount: '#FF9E2C'
    },
    civic_slate: {
      housing: '#3B4452',
      pole: '#363E4A',
      visor: '#1F242B',
      steel: '#C4CFD9',
      plinth: '#727A86',
      signBg: '#215499',
      signBorder: '#F2F6FA',
      ledWalk: '#00E5FF',
      ledWarn: '#FF3B4E',
      ledCount: '#FF9E2C'
    },
    heritage_bronze: {
      housing: '#6B5238',
      pole: '#3D352E',
      visor: '#241F1B',
      steel: '#D4A24C',
      plinth: '#847D74',
      signBg: '#274C3C',
      signBorder: '#F4E6C8',
      ledWalk: '#FFF3D6',
      ledWarn: '#FF5722',
      ledCount: '#FFB02E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_yellow;
  const activeLedHex = resolveHex(
    accentColor,
    signalState === 'walk' ? pal.ledWalk : (signalState === 'countdown' ? pal.ledCount : pal.ledWarn)
  );

  const plinthH = 0.14;
  const rPlinthBot = 0.28;
  const rPlinthTop = 0.25;
  const shroudH = 0.42;
  const rShroudBot = 0.185;
  const rShroudTop = 0.088;
  const rPoleBot = 0.068;
  const rPoleTop = 0.056;
  const baseTopY = plinthH + shroudH;
  const poleTopY = poleHeight;
  const headW = 0.62;
  const headH = 0.36;
  const headD = 0.24;
  const headY = Math.min(poleTopY - (hasStreetSigns ? 0.62 : 0.34), Math.max(2.05, poleHeight * 0.74));
  const headZ = rPoleTop + headD * 0.5 + 0.085;
  const recessD = 0.055;
  const visorLen = 0.15;
  const btnBoxW = 0.145;
  const btnBoxH = 0.28;
  const btnBoxD = 0.11;
  const btnBoxY = 1.18;
  const btnBoxZ = rPoleBot + btnBoxD * 0.5 + 0.022;
  const signLowerY = poleTopY - 0.27;
  const signUpperY = poleTopY - 0.11;
  const bladeLen = 0.72;
  const bladeH = 0.135;
  const bladeT = 0.024;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    plinthH, rPlinthBot, rPlinthTop, shroudH, rShroudBot, rShroudTop,
    rPoleBot, rPoleTop, baseTopY, poleTopY,
    headW, headH, headD, headY, headZ, recessD, visorLen,
    btnBoxW, btnBoxH, btnBoxD, btnBoxY, btnBoxZ,
    signLowerY, signUpperY, bladeLen, bladeH, bladeT,
    hasStreetSigns, hasPushButtonBox, smoothness
  });

  const matPlinth = makeMat('mat_signal_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matPole = makeMat('mat_signal_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHousing = makeMat('mat_signal_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines'
  });
  const matVisor = makeMat('mat_signal_visor', 'secondary_trim', {
    color: pal.visor, roughness: 0.58, metalness: 0.14
  });
  const matHardware = makeMat('mat_signal_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSignBlade = makeMat('mat_sign_blade', 'secondary_trim', {
    color: pal.signBg, roughness: 0.46, metalness: 0.12
  });
  const matGlass = makeMat('mat_signal_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLedAccent = makeMat('mat_signal_led', 'emissive_core', {
    color: activeLedHex, roughness: 0.14, metalness: 0.10,
    emissive: activeLedHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: activeLedHex, dayEmissiveIntensity: 0.45,
    nightEmissive: activeLedHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_signal_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0E13';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w * 0.5 - 12, h - 12);
    ctx2d.strokeRect(w * 0.5 + 6, 6, w * 0.5 - 12, h - 12);

    ctx2d.fillStyle = 'rgba(255,255,255,0.04)';
    for (let gy = 14; gy < h - 10; gy += 12) {
      for (let gx = 14; gx < w - 10; gx += 12) {
        ctx2d.fillRect(gx, gy, 3, 3);
      }
    }

    const leftCx = w * 0.25;
    const rightCx = w * 0.75;
    if (signalState === 'walk') {
      const col = resolveHex(accentColor, pal.ledWalk);
      ctx2d.fillStyle = col;
      ctx2d.strokeStyle = col;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      ctx2d.arc(leftCx + 4, h * 0.25, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.lineWidth = 18;
      ctx2d.beginPath();
      ctx2d.moveTo(leftCx, h * 0.36);
      ctx2d.lineTo(leftCx - 6, h * 0.58);
      ctx2d.stroke();
      ctx2d.lineWidth = 13;
      ctx2d.beginPath();
      ctx2d.moveTo(leftCx - 2, h * 0.41);
      ctx2d.lineTo(leftCx + 26, h * 0.50);
      ctx2d.moveTo(leftCx - 2, h * 0.41);
      ctx2d.lineTo(leftCx - 28, h * 0.53);
      ctx2d.moveTo(leftCx - 6, h * 0.58);
      ctx2d.lineTo(leftCx + 20, h * 0.82);
      ctx2d.moveTo(leftCx - 6, h * 0.58);
      ctx2d.lineTo(leftCx - 26, h * 0.82);
      ctx2d.stroke();

      ctx2d.font = '900 94px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GO', rightCx, h * 0.52, w * 0.42);
    } else {
      const handCol = resolveHex(accentColor, pal.ledWarn);
      ctx2d.fillStyle = handCol;
      ctx2d.strokeStyle = handCol;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.roundRect(leftCx - 26, h * 0.46, 52, 58, 12);
      ctx2d.fill();
      ctx2d.lineWidth = 11;
      for (const [fx, fy] of [[-20, 0.24], [-7, 0.19], [7, 0.20], [20, 0.27]]) {
        ctx2d.beginPath();
        ctx2d.moveTo(leftCx + fx, h * 0.49);
        ctx2d.lineTo(leftCx + fx, h * fy);
        ctx2d.stroke();
      }
      ctx2d.beginPath();
      ctx2d.moveTo(leftCx - 24, h * 0.65);
      ctx2d.lineTo(leftCx - 42, h * 0.48);
      ctx2d.stroke();

      const countCol = signalState === 'countdown' ? resolveHex(accentColor, pal.ledCount) : '#4A221A';
      ctx2d.fillStyle = countCol;
      ctx2d.font = '900 108px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(signalState === 'countdown' ? '14' : '00', rightCx, h * 0.52, w * 0.42);
    }
  }, {
    width: 512,
    height: 256,
    roughness: 0.16,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.45 : 0.65,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.65,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_yellow;
    const st = applied.signalState || 'walk';
    const ledHex = rHex(applied.accentColor, st === 'walk' ? p.ledWalk : (st === 'countdown' ? p.ledCount : p.ledWarn));
    if (matByName.mat_signal_plinth) matByName.mat_signal_plinth.color.set(p.plinth);
    if (matByName.mat_signal_pole) matByName.mat_signal_pole.color.set(p.pole);
    if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.housing);
    if (matByName.mat_signal_visor) matByName.mat_signal_visor.color.set(p.visor);
    if (matByName.mat_signal_hardware) matByName.mat_signal_hardware.color.set(p.steel);
    if (matByName.mat_sign_blade) matByName.mat_sign_blade.color.set(p.signBg);
    if (matByName.mat_signal_led) {
      matByName.mat_signal_led.color.set(ledHex);
      setDayEmissive(matByName.mat_signal_led, ledHex, 0.45);
      setNightEmissive(matByName.mat_signal_led, ledHex, 1.55);
    }
    if (matByName.mat_signal_display) {
      setDayEmissive(matByName.mat_signal_display, '#FFFFFF', 0.65);
      setNightEmissive(matByName.mat_signal_display, '#FFFFFF', 1.45);
    }
  });

  // 1. Concrete Plinth & Cast-Iron Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, L.plinthH * 0.72],
    [L.rPlinthTop, L.plinthH], [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('signal_concrete_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015], [L.rShroudBot + 0.018, L.plinthH - 0.015],
    [L.rShroudBot + 0.018, L.plinthH + 0.036], [L.rShroudBot, L.plinthH + 0.052],
    [L.rShroudBot * 0.88, L.plinthH + L.shroudH * 0.48],
    [L.rShroudTop * 1.18, L.plinthH + L.shroudH * 0.84],
    [L.rShroudTop * 1.24, L.plinthH + L.shroudH * 0.92],
    [L.rShroudTop, L.baseTopY], [0, L.baseTopY]
  ], 12, null, 32));
  const shroudMesh = markNamedPart(makeMesh('signal_base_shroud', shroudGeo, matPole));
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.014, 0.016, 0.034, 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rShroudBot + 0.004);
    const bz = Math.sin(ang) * (L.rShroudBot + 0.004);
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.plinthH + 0.036, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.024, 0.008, 2, L.smoothness));
  const hatchMesh = markNamedPart(makeMesh('base_service_hatch', hatchGeo, matVisor));
  hatchMesh.position.set(0, L.plinthH + 0.17, -(L.rShroudBot * 0.82));
  hatchMesh.rotation.x = -0.18;
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  // 2. Main Tapered Steel Pole, Collars, Finial & Rear Conduit
  const poleGeo = makeLatheProfile([
    [0, L.baseTopY - 0.02], [L.rPoleBot, L.baseTopY - 0.02],
    [L.rPoleBot, L.baseTopY + 0.35],
    [L.rPoleBot * 0.94, L.poleTopY * 0.55],
    [L.rPoleTop, L.poleTopY - 0.04],
    [L.rPoleTop + 0.016, L.poleTopY - 0.025],
    [L.rPoleTop + 0.016, L.poleTopY],
    [L.rPoleTop * 0.72, L.poleTopY + 0.045],
    [0, L.poleTopY + 0.062]
  ], 16, null, 34);
  const poleMesh = markNamedPart(makeMesh('signal_main_pole', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024], [L.rPoleBot + 0.016, -0.024], [L.rPoleBot + 0.020, 0],
    [L.rPoleBot + 0.016, 0.024], [0, 0.024]
  ], 14, null, 30));
  for (const [ci, cy] of [[1, L.baseTopY + 0.03], [2, L.headY - 0.09], [3, L.headY + 0.09]]) {
    const col = makeMesh(`pole_trim_collar_${ci}`, collarGeo, matHardware);
    col.position.set(0, cy, 0);
    animGroup.add(col);
  }
  collarGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.plinthH + 0.24, -(L.rPoleBot + 0.018)],
    [0, L.baseTopY + 0.20, -(L.rPoleBot + 0.020)],
    [0, L.headY - 0.14, -(L.rPoleTop + 0.020)],
    [0, L.headY, -(L.rPoleTop + 0.016)],
    [0, L.headY, L.headZ - L.headD * 0.5 + 0.02]
  ], 0.014, 20, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('pole_rear_conduit', conduitGeo, matVisor));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rPoleBot + 0.014, 0.008, 6, 14);
  for (const [ri, ry] of [[1, 0.92], [2, 1.58], [3, L.headY - 0.28]]) {
    const ring = makeMesh(`conduit_clamp_${ri}`, clampRingGeo, matHardware);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, ry, -0.008);
    animGroup.add(ring);
  }
  clampRingGeo.dispose();

  // 3. Dual-Bay Pedestrian Signal Head Housing & Visors
  const headGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.headW, L.headH, L.headD, 0.034, L.recessD, 0.014, { upAxis: '+z' }
  ));
  const headMesh = markNamedPart(makeMesh('signal_head_housing', headGeo, matHousing));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Structural mounting arms bridging pole to signal head
  for (const [bi, byOff] of [[1, -0.09], [2, 0.09]]) {
    makeStrutBetween(
      `signal_mount_arm_${bi}`,
      [0, L.headY + byOff, 0],
      [0, L.headY + byOff, L.headZ - L.headD * 0.5 + 0.018],
      0.022,
      matPole,
      { embed: 0.015, radialSeg: 10, parent: animGroup }
    );
  }

  // Center vertical divider mullion
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.headH - 0.06, L.recessD + 0.010, 0.005, 1, 2.4));
  const mullionMesh = makeMesh('signal_bay_mullion', mullionGeo, matVisor);
  mullionMesh.position.set(0, L.headY, L.headZ + L.headD * 0.5 - L.recessD * 0.5 + 0.004);
  animGroup.add(mullionMesh);
  mullionGeo.dispose();

  // Recessed opaque backing plate + 512x256 LED Matrix Decal + Clear Glass Lens
  const backingW = L.headW - 0.072;
  const backingH = L.headH - 0.072;
  const backingZ = L.headZ + L.headD * 0.5 - L.recessD + 0.012;
  const backingGeo = makeRoundedBox(backingW, backingH, 0.012, 0.004, 1, 2.2);
  const backingMesh = markNamedPart(makeMesh('signal_led_backing', backingGeo, matVisor));
  backingMesh.position.set(0, L.headY, backingZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  mountSurfaceDecal('signal_led_matrix_decal', backingMesh, matDisplayDecal, [backingW * 0.96, backingH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(backingW, backingH, 0.008, 0.003, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('signal_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.headY, L.headZ + L.headD * 0.5 - 0.014);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Sculpted Dual Tunnel Sun-Hood Visors (Left & Right Bays)
  const bayW = (L.headW - 0.088) * 0.5;
  const bayH = L.headH - 0.074;
  const visorThick = 0.014;
  const visorTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bayW * 0.5, 0], [-bayW * 0.5, bayH * 0.44],
    [-bayW * 0.36, bayH * 0.52], [bayW * 0.36, bayH * 0.52],
    [bayW * 0.5, bayH * 0.44], [bayW * 0.5, 0],
    [bayW * 0.5 - visorThick, 0], [bayW * 0.5 - visorThick, bayH * 0.40],
    [bayW * 0.34, bayH * 0.52 - visorThick], [-bayW * 0.34, bayH * 0.52 - visorThick],
    [-bayW * 0.5 + visorThick, bayH * 0.40], [-bayW * 0.5 + visorThick, 0]
  ], L.visorLen, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  for (const [vi, sx] of [[1, -1], [2, 1]]) {
    const visor = markNamedPart(makeMesh(`signal_sun_visor_${vi === 1 ? 'l' : 'r'}`, visorTopGeo, matVisor));
    visor.position.set(sx * (bayW * 0.5 + 0.016), L.headY, L.headZ + L.headD * 0.5 + L.visorLen * 0.5 - 0.010);
    animGroup.add(visor);
  }
  visorTopGeo.dispose();

  // Rear Inspection Plate & Cooling Louvers (back_34 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, L.headH * 0.74, 0.022, 0.008, 2, L.smoothness));
  const rearPlate = markNamedPart(makeMesh('signal_rear_access_plate', rearPlateGeo, matVisor));
  rearPlate.position.set(0, L.headY, L.headZ - L.headD * 0.5 - 0.008);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const louverGeo = makeRoundedBox(L.headW * 0.48, 0.018, 0.016, 0.004, 1, 2.4);
  for (const [li, ly] of [[1, -0.055], [2, 0], [3, 0.055]]) {
    const louver = makeMesh(`signal_rear_louver_${li}`, louverGeo, matPole);
    louver.position.set(0, L.headY + ly, L.headZ - L.headD * 0.5 - 0.022);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Top Status Beacon Lens & Guard (top_down detail + localized night accent)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.040, 0.022], [0, 0.022]
  ], 12, null, 28);
  const beaconBase = makeMesh('signal_top_beacon_base', beaconBaseGeo, matVisor);
  beaconBase.position.set(L.headW * 0.30, L.headY + L.headH * 0.5 - 0.006, L.headZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.032, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const beaconDome = markNamedPart(makeMesh('signal_top_beacon_dome', beaconDomeGeo, matLedAccent, false));
  beaconDome.position.set(L.headW * 0.30, L.headY + L.headH * 0.5 + 0.014, L.headZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 4. Mid-Pole Pedestrian Push-Button Box (Optional Structure Knob)
  if (L.hasPushButtonBox) {
    const btnHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.btnBoxW, L.btnBoxH, L.btnBoxD, 0.014, 2, L.smoothness));
    const btnHousing = markNamedPart(makeMesh('ped_button_box', btnHousingGeo, matHousing));
    btnHousing.position.set(0, L.btnBoxY, L.btnBoxZ);
    animGroup.add(btnHousing);
    btnHousingGeo.dispose();

    const saddleGeo = makeRoundedBox(L.btnBoxW * 0.82, L.btnBoxH * 0.72, 0.045, 0.008, 1, 2.4);
    const saddle = makeMesh('ped_button_saddle', saddleGeo, matPole);
    saddle.position.set(0, L.btnBoxY, L.rPoleBot + 0.012);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.042, 0], [0.042, 0.018], [0.032, 0.024], [0, 0.024]
    ], 14, null, 28));
    const bezel = makeMesh('ped_button_bezel', bezelGeo, matVisor);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(0, L.btnBoxY - 0.068, L.btnBoxZ + L.btnBoxD * 0.5 - 0.004);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const btnCapGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.028, 0.016], [0.018, 0.024], [0, 0.026]
    ], 14, null, 28);
    const btnCap = markNamedPart(makeMesh('ped_button_dome', btnCapGeo, matHardware));
    btnCap.rotation.x = Math.PI / 2;
    btnCap.position.set(0, L.btnBoxY - 0.068, L.btnBoxZ + L.btnBoxD * 0.5 + 0.012);
    animGroup.add(btnCap);
    btnCapGeo.dispose();

    const pilotRingGeo = new THREE.TorusGeometry(0.033, 0.0045, 6, 16);
    const pilotRing = makeMesh('ped_button_pilot_led', pilotRingGeo, matLedAccent, false);
    pilotRing.position.set(0, L.btnBoxY - 0.068, L.btnBoxZ + L.btnBoxD * 0.5 + 0.018);
    animGroup.add(pilotRing);
    pilotRingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_ped_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4F6F8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242E';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#14181F';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PUSH BUTTON', w * 0.5, h * 0.28, w - 36);
      ctx2d.fillText('TO CROSS', w * 0.5, h * 0.52, w - 36);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, h * 0.76);
      ctx2d.lineTo(w * 0.64, h * 0.76);
      ctx2d.lineTo(w * 0.64, h * 0.67);
      ctx2d.lineTo(w * 0.80, h * 0.78);
      ctx2d.lineTo(w * 0.64, h * 0.89);
      ctx2d.lineTo(w * 0.64, h * 0.80);
      ctx2d.lineTo(w * 0.24, h * 0.80);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06 });

    mountSurfaceDecal('ped_instruction_plaque', btnHousing, matPlaqueDecal, [L.btnBoxW * 0.82, L.btnBoxH * 0.44], {
      face: '+z',
      offsetUV: [0, 0.062],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Upper Crossed Street-Name Blade Signs (Optional Structure Knob)
  if (L.hasStreetSigns) {
    const signBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.048, 0.11, 0.010, 1, 2.4));
    const lowerBracket = makeMesh('street_sign_bracket_lower', signBracketGeo, matHardware);
    lowerBracket.position.set(0, L.signLowerY, 0);
    animGroup.add(lowerBracket);

    const upperBracket = makeMesh('street_sign_bracket_upper', signBracketGeo, matHardware);
    upperBracket.position.set(0, L.signUpperY, 0);
    animGroup.add(upperBracket);
    signBracketGeo.dispose();

    const makeStreetSignDecal = (decalName, labelText) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signBorder;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.signBorder;
      ctx2d.font = '900 72px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.08 });

    const matMainStDecal = makeStreetSignDecal('mat_sign_main_st', 'MAIN ST');
    const matFifthAveDecal = makeStreetSignDecal('mat_sign_fifth_ave', '5TH AVE');

    const bladeXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen, L.bladeH, L.bladeT, 0.008, 2, L.smoothness));
    const bladeX = markNamedPart(makeMesh('street_sign_blade_x', bladeXGeo, matSignBlade));
    bladeX.position.set(0, L.signLowerY, 0);
    animGroup.add(bladeX);
    bladeXGeo.dispose();

    mountSurfaceDecal('sign_main_st_front', bladeX, matMainStDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('sign_main_st_back', bladeX, matMainStDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    const bladeZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeT, L.bladeH, L.bladeLen, 0.008, 2, L.smoothness));
    const bladeZ = markNamedPart(makeMesh('street_sign_blade_z', bladeZGeo, matSignBlade));
    bladeZ.position.set(0, L.signUpperY, 0);
    animGroup.add(bladeZ);
    bladeZGeo.dispose();

    mountSurfaceDecal('sign_fifth_ave_l', bladeZ, matFifthAveDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+x', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('sign_fifth_ave_r', bladeZ, matFifthAveDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-x', surfaceOffset: 0.0045, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.062, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.headY + L.headH * 0.5, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.btnBoxY - 0.068, L.btnBoxZ + L.btnBoxD * 0.5 + 0.04], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, shroudMesh, poleMesh], {
    name: 'col_signal_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, backingMesh], {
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