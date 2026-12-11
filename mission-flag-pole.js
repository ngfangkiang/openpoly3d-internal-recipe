// Asset: mission_flag_pole | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mission_flag_pole',
  name: 'Mission Flag Pole',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_trigger', 'hoistable_flag', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['mission', 'flag', 'pole', 'checkpoint', 'trigger', 'objective', 'banner', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the mission beacon finial for floating quest markers or status VFX',
    slot_1: 'Front-left plinth corner deck for flare pickups or mission supply packs',
    slot_2: 'Front-right plinth corner deck for portable beacons or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_crimson',
      options: ['vanguard_crimson', 'cobalt_alliance', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    hasCrossbar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoistAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Vanguard Mission Flag',
      values: { colorway: 'vanguard_crimson', accentColor: '', poleHeight: 3.2, hasCrossbar: true, hasBeaconLantern: true, hoistAmount: 1.0, nightMode: false }
    },
    compact_min: {
      label: 'Field Outpost Pole',
      values: { colorway: 'emerald_ranger', accentColor: '', poleHeight: 2.4, hasCrossbar: false, hasBeaconLantern: false, hoistAmount: 0.4, nightMode: false }
    },
    grand_max: {
      label: 'Grand Alliance Standard',
      values: { colorway: 'cobalt_alliance', accentColor: '#FFCA3A', poleHeight: 4.0, hasCrossbar: true, hasBeaconLantern: true, hoistAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Checkpoint',
      values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', poleHeight: 3.4, hasCrossbar: false, hasBeaconLantern: true, hoistAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ceremonial Pennant Pole',
      values: { colorway: 'vanguard_crimson', accentColor: '#FF9E2C', poleHeight: 3.0, hasCrossbar: true, hasBeaconLantern: false, hoistAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'mission_supply_crate',
    'checkpoint_beacon_pad',
    'camp_signpost_board',
    'tactical_radio_relay'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_crimson', 'cobalt_alliance', 'emerald_ranger'], 'vanguard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.4, 4.0, 3.2);
  const hasCrossbar = options.hasCrossbar !== undefined ? Boolean(options.hasCrossbar) : true;
  const hasBeaconLantern = options.hasBeaconLantern !== undefined ? Boolean(options.hasBeaconLantern) : true;
  const hoistAmount = clamp(options.hoistAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasCrossbar, hasBeaconLantern, hoistAmount, nightMode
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
    vanguard_crimson: {
      flag: '#C93B4B', pennant: '#9E2A38', mast: '#B8C4D0', iron: '#3A414A',
      brass: '#D4A24C', stone: '#7A828E', rope: '#C9B28A', grip: '#E0483E', beacon: '#FF9E2C'
    },
    cobalt_alliance: {
      flag: '#2F6FD6', pennant: '#1F4F9E', mast: '#C4D0DC', iron: '#343C48',
      brass: '#D9AE54', stone: '#747D8A', rope: '#D0BA94', grip: '#2D8CFF', beacon: '#00E5FF'
    },
    emerald_ranger: {
      flag: '#3B8C5A', pennant: '#2A6642', mast: '#A8B4BE', iron: '#38403C',
      brass: '#CCA04E', stone: '#7C8078', rope: '#BFA77E', grip: '#E8A838', beacon: '#5CE68A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const plinthW = 0.78;
  const plinthH = 0.14;
  const capW = 0.54;
  const capH = 0.16;
  const capTopY = plinthH + capH;
  const rMastBot = 0.062;
  const rMastTop = 0.036;
  const finialTotalH = 0.28;
  const mastTopY = poleHeight - finialTotalH;
  const flagW = 0.96;
  const flagH = 0.56;
  const flagTopY = mastTopY - (hasCrossbar ? 0.16 : 0.08);
  const hoistTravel = Math.max(0.55, (flagTopY - flagH) - (capTopY + 0.88));
  const winchY = capTopY + 0.62;
  const winchW = 0.15;
  const winchH = 0.20;
  const winchD = 0.16;
  const rFinial = 0.072;
  const rBeacon = 0.068;
  const rPulley = 0.034;

  const L = strictLayout({
    poleHeight, plinthW, plinthH, capW, capH, capTopY,
    rMastBot, rMastTop, finialTotalH, mastTopY,
    flagW, flagH, flagTopY, hoistTravel,
    winchY, winchW, winchH, winchD,
    rFinial, rBeacon, rPulley,
    hasCrossbar, hasBeaconLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMast = makeMat('mat_mast_pole', 'primary_surface', {
    color: pal.mast, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.85
  });
  const matFlagCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.flag, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matPennantCloth = makeMat('mat_pennant_cloth', 'cloth_accent', {
    color: pal.pennant, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matRope = makeMat('mat_halyard_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matGrip = makeMat('mat_winch_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.18,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_mast_pole) matByName.mat_mast_pole.color.set(p.mast);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.flag);
    if (matByName.mat_pennant_cloth) matByName.mat_pennant_cloth.color.set(p.pennant);
    if (matByName.mat_halyard_rope) matByName.mat_halyard_rope.color.set(p.rope);
    if (matByName.mat_winch_grip) matByName.mat_winch_grip.color.set(p.grip);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(bHex);
      setDayEmissive(matByName.mat_lantern_glow, bHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, bHex, 1.35);
    }
  });

  // --- 1. Tiered Stone Plinth & Iron Anchor Gussets ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022, 2, smoothVal, 0.92));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.018, 2, smoothVal, 0.90));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.008, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW + 0.024, 0.028, L.capW + 0.024, 0.008, 1, 2.5));
  const plinthTrim = makeMesh('plinth_cap_trim', plinthTrimGeo, matIron);
  plinthTrim.position.set(0, L.plinthH + 0.014, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024, 0], [0.095, 0], [0.024, 0.145], [-0.024, 0.145]],
    0.042, 0.006, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
  const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < 4; i++) {
    const ang = cornerAngles[i];
    const gx = Math.cos(ang) * (L.capW * 0.44);
    const gz = Math.sin(ang) * (L.capW * 0.44);
    const gusset = makeMesh(`plinth_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(gx, L.plinthH - 0.006, gz);
    gusset.rotation.y = -ang;
    animGroup.add(gusset);

    const bx = Math.cos(ang) * (L.plinthW * 0.42);
    const bz = Math.sin(ang) * (L.plinthW * 0.42);
    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plinthH + 0.006, bz);
    animGroup.add(bolt);
  }
  gussetGeo.dispose();

  // Front Mission Plaque & Rear Service Plate on Pedestal Cap
  const matFrontPlaque = makeCanvasDecal('mat_mission_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MISSION POINT', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SECTOR 01', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.24 });
  mountSurfaceDecal('plinth_front_plaque', plinthCap, matFrontPlaque, [0.30, 0.11], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#303740';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A95A5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOIST RIG V1', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('plinth_rear_plate', plinthCap, matRearPlate, [0.26, 0.095], {
    face: '-z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // --- 2. Mast Base Flange, Tapered Pole & Mid-Mast Collars ---
  const collarGeo = makeLatheProfile([
    [0, 0], [0.165, 0], [0.165, 0.032], [0.135, 0.048],
    [0.105, 0.095], [0.088, 0.165], [0.074, 0.185], [0, 0.185]
  ], 16, null, 38);
  const mastCollar = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  mastCollar.position.set(0, L.capTopY - 0.014, 0);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const cBolt = makeMesh(`collar_bolt_${i + 1}`, boltGeo, matBrass);
    cBolt.position.set(Math.cos(ang) * 0.135, L.capTopY + 0.024, Math.sin(ang) * 0.135);
    animGroup.add(cBolt);
  }
  boltGeo.dispose();

  const mastLen = L.mastTopY - (L.capTopY - 0.02);
  const mastGeo = makeLatheProfile([
    [0, 0], [L.rMastBot, 0], [L.rMastBot * 0.94, mastLen * 0.25],
    [L.rMastBot * 0.78, mastLen * 0.65], [L.rMastTop, mastLen], [0, mastLen]
  ], 16, null, 45);
  const mastMesh = markNamedPart(makeMesh('flagpole_mast', mastGeo, matMast));
  mastMesh.position.set(0, L.capTopY - 0.02, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const evalMastRadius = (yWorld) => {
    const t = clamp((yWorld - L.capTopY) / Math.max(0.1, L.mastTopY - L.capTopY), 0, 1, 0);
    return L.rMastBot + (L.rMastTop - L.rMastBot) * t;
  };

  for (const [idx, frac] of [[1, 0.34], [2, 0.68]]) {
    const ry = L.capTopY + (L.mastTopY - L.capTopY) * frac;
    const rAt = evalMastRadius(ry);
    const bandGeo = makeLatheProfile([
      [0, -0.028], [rAt + 0.012, -0.028], [rAt + 0.016, -0.012],
      [rAt + 0.016, 0.012], [rAt + 0.012, 0.028], [0, 0.028]
    ], 16, null, 35);
    const band = makeMesh(`mast_collar_ring_${idx}`, bandGeo, matBrass);
    band.position.set(0, ry, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // Top Pulley Truck & Halyard Ropes
  const truckGeo = makeLatheProfile([
    [0, 0], [L.rMastTop + 0.022, 0], [L.rMastTop + 0.028, 0.028],
    [L.rMastTop + 0.022, 0.072], [L.rMastTop + 0.012, 0.088], [0, 0.088]
  ], 16, null, 35);
  const pulleyTruck = markNamedPart(makeMesh('mast_pulley_truck', truckGeo, matIron));
  pulleyTruck.position.set(0, L.mastTopY - 0.02, 0);
  animGroup.add(pulleyTruck);
  truckGeo.dispose();

  const pulleySheaveGeo = new THREE.CylinderGeometry(L.rPulley, L.rPulley, 0.022, 12);
  pulleySheaveGeo.rotateX(Math.PI * 0.5);
  const pulleySheave = makeMesh('pulley_sheave', pulleySheaveGeo, matBrass);
  pulleySheave.position.set(L.rMastTop + 0.036, L.mastTopY + 0.024, 0);
  animGroup.add(pulleySheave);
  pulleySheaveGeo.dispose();

  const cleatY = L.capTopY + 0.56;
  const rAtCleat = evalMastRadius(cleatY);
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014, -0.058], [0.022, -0.068], [0.032, -0.016], [0.032, 0.016], [0.022, 0.068], [-0.014, 0.058]],
    0.024, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const ropeCleat = markNamedPart(makeMesh('halyard_cleat', cleatGeo, matBrass));
  ropeCleat.position.set(rAtCleat + 0.012, cleatY, 0);
  animGroup.add(ropeCleat);
  cleatGeo.dispose();

  const ropeCoil = makeMesh('halyard_rope_coil', new THREE.TorusGeometry(0.024, 0.007, 8, 14), matRope);
  ropeCoil.rotation.y = Math.PI * 0.5;
  ropeCoil.position.set(rAtCleat + 0.032, cleatY, 0);
  animGroup.add(ropeCoil);

  const ropeStartX = L.rMastTop + 0.052;
  const ropeEndX = rAtCleat + 0.034;
  for (const [rIdx, zOff] of [[1, 0.010], [2, -0.010]]) {
    const rGeo = makeTaperedTube(
      [[ropeStartX, L.mastTopY + 0.024, zOff], [ropeEndX, cleatY, zOff]],
      0.0055, 8, 6, { capEnds: true }
    );
    animGroup.add(makeMesh(`halyard_rope_${rIdx}`, rGeo, matRope, false));
    rGeo.dispose();
  }

  // --- 3. Side-Mounted Mission Winch Control Box & Hinged Lever (hinge_mechanism) ---
  const rAtWinch = evalMastRadius(L.winchY);
  const winchX = -(rAtWinch + L.winchW * 0.5 - 0.012);
  const winchBoxGeo = makeRecessedPanel(L.winchW, L.winchH, L.winchD, 0.022, 0.024, 0.010, { upAxis: '+z' });
  const winchBox = markNamedPart(makeMesh('winch_control_box', winchBoxGeo, matIron));
  winchBox.position.set(winchX, L.winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  for (const [cIdx, cyOff] of [[1, 0.068], [2, -0.068]]) {
    const clampRing = makeMesh(`winch_mast_clamp_${cIdx}`, new THREE.TorusGeometry(rAtWinch + 0.008, 0.011, 8, 16), matBrass);
    clampRing.rotation.x = Math.PI * 0.5;
    clampRing.position.set(0, L.winchY + cyOff, 0);
    animGroup.add(clampRing);
  }

  const dialBezelGeo = new THREE.CylinderGeometry(0.044, 0.048, 0.018, 16);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('winch_dial_bezel', dialBezelGeo, matBrass);
  dialBezel.position.set(winchX, L.winchY + 0.015, L.winchD * 0.5 - 0.012);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_winch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F6EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('winch_dial_face', dialBezel, matDialDecal, [0.076, 0.076], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const leverPivotX = winchX - L.winchW * 0.5 - 0.012;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverPivotX, L.winchY, 0], {
    role: 'hoist_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: hoistAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-hoistAmount * 1.12, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.038, 12);
  leverHubGeo.rotateZ(Math.PI * 0.5);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.position.set(0.008, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([[0, 0, 0], [-0.018, 0.165, 0.032]], [0.011, 0.009], 8, 8, { capEnds: true });
  leverOffset.add(makeMesh('lever_arm', leverArmGeo, matIron));
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.026, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', leverKnobGeo, matGrip));
  leverKnob.position.set(-0.018, 0.172, 0.034);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // --- 4. Hoistable Flag Carriage & Skinned Waving Mission Flag ---
  const flagHoistPivot = markNamedPart(mountPivotAtLocal('flag_hoist_pivot', animGroup, [0, L.flagTopY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.hoistTravel, 0] },
    defaultOpenRatio: hoistAmount
  }));
  const hoistDropY = -(1.0 - hoistAmount) * L.hoistTravel;
  const flagHoistOffset = makeOffsetGroup(flagHoistPivot, 'flag_hoist_offset', {
    rot: [0, 0, 0],
    pos: [0, hoistDropY, 0]
  });

  const rHoistRing = L.rMastBot + 0.010;
  for (const [rIdx, yOff] of [[1, -0.04], [2, -L.flagH + 0.04]]) {
    const slideRing = makeMesh(`flag_slide_ring_${rIdx}`, new THREE.TorusGeometry(rHoistRing, 0.010, 8, 16), matBrass);
    slideRing.rotation.x = Math.PI * 0.5;
    slideRing.position.set(0, yOff, 0);
    flagHoistOffset.add(slideRing);

    const clasp = makeStrutBetween(
      `flag_grommet_clasp_${rIdx}`,
      [rHoistRing - 0.006, yOff, 0],
      [rHoistRing + 0.038, yOff, 0],
      0.009, matBrass, { embed: 0.008, parent: flagHoistOffset }
    );
    clasp.castShadow = true;
  }

  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.flagH + 0.014, 0.028, 0.008, 1, 2.6));
  const hoistSleeve = makeMesh('flag_hoist_sleeve', sleeveGeo, matBrass);
  hoistSleeve.position.set(rHoistRing + 0.034, -L.flagH * 0.5, 0);
  flagHoistOffset.add(hoistSleeve);
  sleeveGeo.dispose();

  const flagSheetGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.016, {
    segX: 10, segY: 5,
    topWidthRatio: 1.0, bottomWidthRatio: 0.94,
    curveZ: 0.048, pleatAmp: 0.024, pleatCount: 2,
    centered: true
  });
  flagSheetGeo.translate(rHoistRing + 0.032 + L.flagW * 0.5, -L.flagH * 0.5, 0);

  const flagRig = bindAutoSkinByAxis('mission_flag_cloth', flagSheetGeo, matFlagCloth, {
    boneCount: 3, bonePrefix: 'flag', axis: 'x', invert: false, pinRoot: true,
    parent: flagHoistOffset, shadow: true
  });
  flagSheetGeo.dispose();
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);
    for (const b of flagRig.bones) {
      registerJoint(b, {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-28, 28], z: [-12, 12] }
      });
    }
    if (flagRig.bones[1]) {
      const starPts = [];
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rad = i % 2 === 0 ? 0.135 : 0.056;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
      }
      const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.026, 0.005, {
        axis: 'z', cornerRadius: 0.004, bevelSegments: 1
      }));
      const starCrest = markNamedPart(makeMesh('flag_emblem_star', starGeo, matBrass, false));
      starCrest.position.set(0.02, 0, 0.014);
      flagRig.bones[1].add(starCrest);
      starGeo.dispose();
    }
  }

  // --- 5. Optional Ceremonial Crossbar & Side Pennant (hasCrossbar) ---
  if (L.hasCrossbar) {
    const crossY = L.mastTopY - 0.075;
    const crossCollarGeo = new THREE.CylinderGeometry(L.rMastTop + 0.020, L.rMastTop + 0.020, 0.064, 14);
    const crossCollar = makeMesh('crossbar_collar', crossCollarGeo, matIron);
    crossCollar.position.set(0, crossY, 0);
    animGroup.add(crossCollar);
    crossCollarGeo.dispose();

    const barGeo = makeTaperedTube([[-0.38, crossY, 0], [0.22, crossY, 0]], [0.018, 0.018], 10, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('crossbar_arm', barGeo, matBrass)));
    barGeo.dispose();

    const acornGeo = makeLatheProfile([
      [0, 0], [0.026, 0], [0.032, 0.024], [0.022, 0.052], [0.008, 0.068], [0, 0.074]
    ], 12, null, 35);
    const acornL = makeMesh('crossbar_finial_l', acornGeo, matBrass);
    acornL.rotation.z = Math.PI * 0.5;
    acornL.position.set(-0.37, crossY, 0);
    animGroup.add(acornL);

    const acornR = makeMesh('crossbar_finial_r', acornGeo, matBrass);
    acornR.rotation.z = -Math.PI * 0.5;
    acornR.position.set(0.21, crossY, 0);
    animGroup.add(acornR);
    acornGeo.dispose();

    const pRing1 = makeMesh('pennant_ring_1', new THREE.TorusGeometry(0.024, 0.006, 8, 12), matBrass);
    pRing1.rotation.y = Math.PI * 0.5;
    pRing1.position.set(-0.30, crossY - 0.018, 0);
    animGroup.add(pRing1);

    const pRing2 = makeMesh('pennant_ring_2', new THREE.TorusGeometry(0.024, 0.006, 8, 12), matBrass);
    pRing2.rotation.y = Math.PI * 0.5;
    pRing2.position.set(-0.14, crossY - 0.018, 0);
    animGroup.add(pRing2);

    const pennantGeo = makeBeveledExtrude(
      [[-0.095, 0], [0.095, 0], [0.088, -0.34], [0, -0.46], [-0.088, -0.34]],
      0.016, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
    );
    const sidePennant = markNamedPart(makeMesh('side_mission_pennant', pennantGeo, matPennantCloth));
    sidePennant.position.set(-0.22, crossY - 0.030, 0);
    animGroup.add(sidePennant);
    pennantGeo.dispose();
  }

  // --- 6. Optional Beacon Floodlights & Plinth Uplights (hasBeaconLantern) ---
  if (L.hasBeaconLantern) {
    const lampY = L.mastTopY - 0.24;
    const rAtLamp = evalMastRadius(lampY);
    const lampCollarGeo = new THREE.CylinderGeometry(rAtLamp + 0.016, rAtLamp + 0.016, 0.056, 14);
    const lampCollar = makeMesh('lantern_mount_collar', lampCollarGeo, matIron);
    lampCollar.position.set(0, lampY, 0);
    animGroup.add(lampCollar);
    lampCollarGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0], [0.044, 0], [0.052, 0.038], [0.038, 0.072], [0.022, 0.086], [0, 0.086]
    ], 12, null, 35);
    const bulbGeo = new THREE.SphereGeometry(0.030, 10, 8);
    const lensGeo = new THREE.SphereGeometry(0.038, 10, 8);

    for (const [lIdx, zSign] of [[1, 1], [2, -1]]) {
      const armEnd = [0, lampY + 0.04, zSign * 0.175];
      makeStrutBetween(
        `lantern_arm_${lIdx}`,
        [0, lampY, zSign * (rAtLamp + 0.006)],
        armEnd,
        0.011, matIron, { embed: 0.012, parent: animGroup }
      );
      const hood = makeMesh(`beacon_lantern_hood_${lIdx}`, hoodGeo, matBrass);
      hood.position.set(armEnd[0], armEnd[1] - 0.032, armEnd[2]);
      hood.rotation.x = zSign * 0.28;
      animGroup.add(hood);

      const bulb = makeMesh(`beacon_lantern_core_${lIdx}`, bulbGeo, matLanternGlow, false);
      bulb.position.set(armEnd[0], armEnd[1] - 0.040, armEnd[2] + zSign * 0.008);
      animGroup.add(bulb);

      const lens = makeMesh(`beacon_lantern_glass_${lIdx}`, lensGeo, matGlass, false);
      lens.position.set(armEnd[0], armEnd[1] - 0.040, armEnd[2] + zSign * 0.008);
      animGroup.add(lens);
    }

    const uplightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.056, 0.082, 0.012, 1, 2.5));
    const uplightLensGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.012, 12);
    for (const [uIdx, sx] of [[1, -1], [2, 1]]) {
      const ux = sx * 0.26;
      const uz = 0.27;
      const upBox = makeMesh(`plinth_uplight_${uIdx}`, uplightGeo, matIron);
      upBox.position.set(ux, L.plinthH + 0.022, uz);
      animGroup.add(upBox);

      const upGlow = makeMesh(`plinth_uplight_glow_${uIdx}`, uplightLensGeo, matLanternGlow, false);
      upGlow.position.set(ux, L.plinthH + 0.052, uz);
      animGroup.add(upGlow);
    }
    hoodGeo.dispose(); bulbGeo.dispose(); lensGeo.dispose();
    uplightGeo.dispose(); uplightLensGeo.dispose();
  }

  // --- 7. Top Finial Pedestal & Core Energy Beacon (core_pivot) ---
  const finialBaseGeo = makeLatheProfile([
    [0, 0], [L.rFinial, 0], [L.rFinial * 0.86, 0.036],
    [L.rFinial * 0.56, 0.072], [L.rFinial * 0.68, 0.095], [0, 0.095]
  ], 16, null, 35);
  const finialBase = markNamedPart(makeMesh('finial_pedestal', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.mastTopY + 0.062, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const coreY = L.mastTopY + 0.195;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));

  const beaconCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const beaconCrystal = markNamedPart(makeMesh('beacon_core_crystal', beaconCrystalGeo, matBeaconCore, false));
  beaconCrystal.scale.set(0.88, 1.18, 0.88);
  corePivot.add(beaconCrystal);
  beaconCrystalGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * 0.042, -0.052, sa * 0.042],
      [ca * 0.092, 0.0, sa * 0.092],
      [ca * 0.040, 0.068, sa * 0.040],
      [0, 0.092, 0]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.0085, 0.0085, 0.0075, 0.006], 10, 6, { capEnds: true });
    animGroup.add(makeMesh(`finial_cage_rib_${i + 1}`, ribGeo, matBrass));
    ribGeo.dispose();
  }

  const spireTipGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.012, 0.032], [0.003, 0.065], [0, 0.072]
  ], 10, null, 35);
  const spireTip = makeMesh('finial_spire_tip', spireTipGeo, matBrass);
  spireTip.position.set(0, coreY + 0.084, 0);
  animGroup.add(spireTip);
  spireTipGeo.dispose();

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('top_stack', corePivot, [0, L.rBeacon + 0.095, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.26, L.plinthH, 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0.26, L.plinthH, 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.capTopY * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.capTopY * 0.5, L.plinthW * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mast_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.poleHeight * 0.5, 0],
    radius: L.rMastBot + 0.025,
    height: L.poleHeight,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_banner',
    type: 'box',
    parentNode: flagHoistOffset,
    center: [L.rMastBot + 0.04 + L.flagW * 0.5, -L.flagH * 0.5, 0],
    halfExtents: [L.flagW * 0.5, L.flagH * 0.5, 0.06],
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