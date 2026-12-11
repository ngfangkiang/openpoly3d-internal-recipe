// Asset: military_flagpole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'military_flagpole',
  name: 'Military Flagpole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'capture_point', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['military', 'flagpole', 'banner', 'outpost', 'base', 'tactical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ceremonial front anchor facing +Z in front of the plinth plaque',
    flag_tip: 'Trailing fly edge of the banner for wind trails or status VFX',
    top_stack: 'Finial summit socket for signal beacon or flare attachments',
    slot_1: 'Plinth deck left mount for radio, ammo case, or small prop',
    slot_2: 'Plinth deck right mount for lantern or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_command',
      options: ['olive_command', 'desert_outpost', 'navy_ceremonial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasSandbagRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrossArm: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Command Flagpole',
      values: { colorway: 'olive_command', accentColor: '', poleHeight: 3.6, hasSandbagRing: true, hasCrossArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Post',
      values: { colorway: 'desert_outpost', accentColor: '', poleHeight: 2.6, hasSandbagRing: false, hasCrossArm: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ceremonial Mast',
      values: { colorway: 'navy_ceremonial', accentColor: '', poleHeight: 4.4, hasSandbagRing: true, hasCrossArm: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Outpost',
      values: { colorway: 'olive_command', accentColor: '#FF9E2C', poleHeight: 3.8, hasSandbagRing: true, hasCrossArm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Fortified Pole',
      values: { colorway: 'desert_outpost', accentColor: '#00E5FF', poleHeight: 3.2, hasSandbagRing: true, hasCrossArm: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_sandbag_barricade',
    'military_supply_crate',
    'field_radio_terminal',
    'outpost_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_command', 'desert_outpost', 'navy_ceremonial'], 'olive_command');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.4, 3.6);
  const hasSandbagRing = options.hasSandbagRing !== undefined ? Boolean(options.hasSandbagRing) : true;
  const hasCrossArm = options.hasCrossArm !== undefined ? Boolean(options.hasCrossArm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSandbagRing, hasCrossArm, nightMode, scale: scaleVal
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
    olive_command: {
      concrete: '#7A828E',
      steel: '#4B5842',
      iron: '#353C44',
      brass: '#D4A24C',
      flag: '#C93B4B',
      sandbag: '#9E8B6B',
      rope: '#C8B898',
      beacon: '#FF9E2C'
    },
    desert_outpost: {
      concrete: '#A6947B',
      steel: '#8B795E',
      iron: '#3E3A36',
      brass: '#D9A74A',
      flag: '#2F6FD6',
      sandbag: '#C4AE88',
      rope: '#D6C6A5',
      beacon: '#00E5FF'
    },
    navy_ceremonial: {
      concrete: '#8F98A4',
      steel: '#324861',
      iron: '#28303A',
      brass: '#E6B84C',
      flag: '#235399',
      sandbag: '#7E8690',
      rope: '#DCE2E8',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_command;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const padH = 0.14 * S;
  const rPad = 0.68 * S;
  const pedH = 0.22 * S;
  const rPed = 0.44 * S;
  const pedTopY = padH + pedH;
  const poleH = poleHeight * S;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.036 * S;
  const flagW = 1.18 * S;
  const flagH = 0.68 * S;
  const flagTopY = poleH - 0.16 * S;
  const flagCenterY = flagTopY - flagH * 0.5;
  const crossArmY = poleH * 0.66;
  const crossArmHalfW = 0.62 * S;
  const rCrossArm = 0.024 * S;
  const rFinial = 0.064 * S;
  const finialY = poleH + 0.08 * S;
  const cleatY = pedTopY + 0.92 * S;

  const L = strictLayout({
    S, padH, rPad, pedH, rPed, pedTopY, poleH,
    rPoleBot, rPoleTop, flagW, flagH, flagTopY, flagCenterY,
    crossArmY, crossArmHalfW, rCrossArm, rFinial, finialY, cleatY,
    hasSandbagRing, hasCrossArm
  });

  const matConcrete = makeMat('mat_flagpole_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_flagpole_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_flagpole_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_flagpole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matSandbag = makeMat('mat_flagpole_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_flagpole_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_flagpole_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_flagpole_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFlagBanner = makeCanvasDecal('mat_flagpole_banner', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < h; y += 8) {
      ctx2d.fillRect(0, y, w, 2);
    }

    ctx2d.fillStyle = '#E4E4E4';
    ctx2d.fillRect(0, 18, w, 22);
    ctx2d.fillRect(0, h - 40, w, 22);

    ctx2d.fillStyle = '#D0D0D0';
    ctx2d.fillRect(0, 0, 26, h);

    const cx = w * 0.44;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#383838';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF7DC';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? 40 : 17;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F5E8C8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70, cy - 36);
    ctx2d.lineTo(w * 0.80, cy);
    ctx2d.lineTo(w * 0.70, cy + 36);
    ctx2d.lineTo(w * 0.74, cy + 36);
    ctx2d.lineTo(w * 0.84, cy);
    ctx2d.lineTo(w * 0.74, cy - 36);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    tint: pal.flag,
    roughness: 0.78,
    metalness: 0.0,
    transparent: false,
    doubleSide: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_flagpole_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUTPOST 07', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#C8D0DC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COMMAND HQ', w * 0.5, h * 0.72, w - 48);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.28,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_command;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_flagpole_concrete) matByName.mat_flagpole_concrete.color.set(p.concrete);
    if (matByName.mat_flagpole_steel) matByName.mat_flagpole_steel.color.set(p.steel);
    if (matByName.mat_flagpole_iron) matByName.mat_flagpole_iron.color.set(p.iron);
    if (matByName.mat_flagpole_brass) matByName.mat_flagpole_brass.color.set(p.brass);
    if (matByName.mat_flagpole_sandbag) matByName.mat_flagpole_sandbag.color.set(p.sandbag);
    if (matByName.mat_flagpole_rope) matByName.mat_flagpole_rope.color.set(p.rope);
    if (matByName.mat_flagpole_banner) matByName.mat_flagpole_banner.color.set(p.flag);
    if (matByName.mat_flagpole_beacon) {
      matByName.mat_flagpole_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_flagpole_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_flagpole_beacon, bHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Concrete Plinth & Steel Base Collar
  const padGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad, L.padH * 0.76],
    [L.rPad * 0.94, L.padH],
    [0, L.padH]
  ], 8));
  const padMesh = markNamedPart(makeMesh('plinth_lower_pad', padGeo, matConcrete));
  padMesh.rotation.y = Math.PI / 8;
  animGroup.add(padMesh);
  padGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH - 0.012 * S],
    [L.rPed, L.padH - 0.012 * S],
    [L.rPed * 0.95, L.pedTopY - 0.028 * S],
    [L.rPed * 0.88, L.pedTopY],
    [0, L.pedTopY]
  ], 8));
  const pedMesh = markNamedPart(makeMesh('plinth_upper_pedestal', pedGeo, matConcrete));
  pedMesh.rotation.y = Math.PI / 8;
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pedTopY - 0.015 * S],
    [0.24 * S, L.pedTopY - 0.015 * S],
    [0.24 * S, L.pedTopY + 0.035 * S],
    [0.19 * S, L.pedTopY + 0.055 * S],
    [0.14 * S, L.pedTopY + 0.14 * S],
    [0.095 * S, L.pedTopY + 0.24 * S],
    [0, L.pedTopY + 0.24 * S]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.15 * S, 0],
    [0.15 * S, 0.032 * S],
    [0.042 * S, 0.21 * S],
    [0, 0.21 * S]
  ], 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fin = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matSteel);
    fin.position.set(Math.cos(ang) * 0.055 * S, L.pedTopY + 0.022 * S, Math.sin(ang) * 0.055 * S);
    fin.rotation.y = -ang;
    animGroup.add(fin);
  }
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.205 * S, L.pedTopY + 0.042 * S, Math.sin(ang) * 0.205 * S);
    animGroup.add(bolt);
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // Front Brass Plaque + Decal & Rear Service Access Hatch
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.15 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const plaqueFrame = markNamedPart(makeMesh('plinth_front_plaque', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.padH + L.pedH * 0.52, L.rPed * 0.90 + 0.006 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('plinth_plaque_stencil', plaqueFrame, matPlaqueDecal, [0.26 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHatchGeo = makeRecessedPanel(0.24 * S, 0.14 * S, 0.034 * S, 0.026 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('plinth_rear_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.padH + L.pedH * 0.50, -(L.rPed * 0.90 + 0.006 * S));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  // 2. Tapered Multi-Section Mast, Coupling Collars, Cleat & Halyard Ropes
  const mastGeo = makeLatheProfile([
    [0, L.pedTopY + 0.16 * S],
    [L.rPoleBot, L.pedTopY + 0.16 * S],
    [L.rPoleBot * 0.82, L.poleH * 0.45],
    [L.rPoleTop * 1.18, L.poleH * 0.78],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('flagpole_mast', mastGeo, matSteel));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const sleeveFracs = [0.36, 0.64, 0.90];
  for (let i = 0; i < sleeveFracs.length; i++) {
    const f = sleeveFracs[i];
    const sy = L.poleH * f;
    const rAtY = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * f;
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042 * S],
      [rAtY + 0.015 * S, -0.042 * S],
      [rAtY + 0.018 * S, -0.025 * S],
      [rAtY + 0.018 * S, 0.025 * S],
      [rAtY + 0.015 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 12));
    const sleeve = makeMesh(`mast_coupling_sleeve_${i + 1}`, sleeveGeo, i === 2 ? matBrass : matIron);
    sleeve.position.set(0, sy, 0);
    animGroup.add(sleeve);
    sleeveGeo.dispose();
  }

  // Halyard Cleat & Twin Ropes on +X/+Z flank
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, 0.034 * S, 0.008 * S, 1, 2.4));
  const cleatBase = markNamedPart(makeMesh('halyard_cleat_mount', cleatBaseGeo, matBrass));
  cleatBase.position.set(0, L.cleatY, L.rPoleBot * 0.92 + 0.012 * S);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.095 * S],
    [0.016 * S, -0.095 * S],
    [0.024 * S, 0],
    [0.016 * S, 0.095 * S],
    [-0.016 * S, 0.095 * S],
    [-0.008 * S, 0]
  ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const cleatHorn = makeMesh('halyard_cleat_horn', cleatHornGeo, matBrass);
  cleatHorn.position.set(0, L.cleatY, L.rPoleBot * 0.92 + 0.034 * S);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const ropeLoopGeo = makeTaperedTube([
    [0.012 * S, L.cleatY + 0.05 * S, L.rPoleBot + 0.022 * S],
    [0.022 * S, L.poleH * 0.56, L.rPoleBot * 0.85 + 0.026 * S],
    [0.016 * S, L.poleH - 0.09 * S, L.rPoleTop + 0.022 * S]
  ], 0.007 * S, 12, 6, { capEnds: true });
  const ropeMain = makeMesh('halyard_rope_front', ropeLoopGeo, matRope);
  animGroup.add(ropeMain);
  ropeLoopGeo.dispose();

  const ropeReturnGeo = makeTaperedTube([
    [-0.012 * S, L.cleatY + 0.05 * S, L.rPoleBot + 0.022 * S],
    [-0.018 * S, L.poleH * 0.56, L.rPoleBot * 0.85 + 0.020 * S],
    [-0.014 * S, L.poleH - 0.09 * S, L.rPoleTop + 0.020 * S]
  ], 0.007 * S, 12, 6, { capEnds: true });
  const ropeReturn = makeMesh('halyard_rope_return', ropeReturnGeo, matRope);
  animGroup.add(ropeReturn);
  ropeReturnGeo.dispose();

  // Top Pulley Truck & Hero Brass Finial + Beacon
  const truckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleH - 0.11 * S],
    [L.rPoleTop + 0.028 * S, L.poleH - 0.11 * S],
    [L.rPoleTop + 0.032 * S, L.poleH - 0.03 * S],
    [L.rPoleTop + 0.016 * S, L.poleH + 0.01 * S],
    [0, L.poleH + 0.01 * S]
  ], 12));
  const truckMesh = markNamedPart(makeMesh('mast_pulley_truck', truckGeo, matIron));
  animGroup.add(truckMesh);
  truckGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleH - 0.005 * S],
    [0.032 * S, L.poleH - 0.005 * S],
    [0.024 * S, L.poleH + 0.032 * S],
    [L.rFinial, L.finialY],
    [L.rFinial * 0.88, L.finialY + 0.045 * S],
    [0.024 * S, L.finialY + 0.088 * S],
    [0.036 * S, L.finialY + 0.135 * S],
    [0.012 * S, L.finialY + 0.22 * S],
    [0, L.finialY + 0.25 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('flagpole_finial_spear', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const crestWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.035 * S],
    [-0.045 * S, 0.068 * S],
    [0, 0.022 * S],
    [0.045 * S, 0.068 * S],
    [0.12 * S, 0.035 * S],
    [0.085 * S, -0.018 * S],
    [0, 0.0],
    [-0.085 * S, -0.018 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const crestWing = makeMesh('finial_eagle_wings', crestWingGeo, matBrass);
  crestWing.position.set(0, L.finialY + 0.085 * S, 0);
  animGroup.add(crestWing);
  crestWingGeo.dispose();

  const topBeaconGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  const topBeacon = markNamedPart(makeMesh('finial_signal_beacon', topBeaconGeo, matBeacon, false));
  topBeacon.position.set(0, L.finialY + 0.255 * S, 0);
  animGroup.add(topBeacon);
  topBeaconGeo.dispose();

  // 3. Skinned Fluttering Military Banner (makeSubdividedSheet + bindAutoSkinByAxis)
  const flagMount = makeGroup('flag_hoist_mount');
  flagMount.position.set(L.rPoleTop + 0.014 * S, L.flagCenterY, 0);
  animGroup.add(flagMount);

  const flagSheetGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.010 * S, {
    segX: 12,
    segY: 5,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.045 * S,
    pleatAmp: 0.038 * S,
    pleatCount: 2.2,
    centered: true
  });
  flagSheetGeo.translate(L.flagW * 0.5, 0, 0);

  const flagRig = bindAutoSkinByAxis('military_banner_cloth', flagSheetGeo, matFlagBanner, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    invert: false,
    pinRoot: true,
    parent: flagMount,
    ignoreGroundAlign: true,
    shadow: true
  });
  flagSheetGeo.dispose();
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);
  }
  if (flagRig && flagRig.bones) {
    for (let bi = 0; bi < flagRig.bones.length; bi++) {
      registerJoint(flagRig.bones[bi], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-28, 28], z: [-10, 10] }
      });
    }
  }

  // Hoist Grommet Clasp Rings bridging Banner to Mast
  const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  for (const [ri, ry] of [[1, L.flagTopY - 0.04 * S], [2, L.flagTopY - L.flagH + 0.04 * S]]) {
    const grommet = makeMesh(`flag_hoist_ring_${ri}`, ringGeo, matBrass);
    grommet.position.set(L.rPoleTop + 0.006 * S, ry, 0);
    animGroup.add(grommet);
  }
  ringGeo.dispose();

  // 4. Optional Tactical Cross-Arm Yardarm with Braces & Signal Lamp
  if (L.hasCrossArm) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.014 * S, 1, 2.4));
    const armClamp = markNamedPart(makeMesh('yardarm_center_clamp', clampGeo, matIron));
    armClamp.position.set(0, L.crossArmY, 0);
    animGroup.add(armClamp);
    clampGeo.dispose();

    const armGeo = makeLatheProfile([
      [0, -L.crossArmHalfW],
      [L.rCrossArm * 0.72, -L.crossArmHalfW],
      [L.rCrossArm, -L.crossArmHalfW * 0.22],
      [L.rCrossArm, L.crossArmHalfW * 0.22],
      [L.rCrossArm * 0.72, L.crossArmHalfW],
      [0, L.crossArmHalfW]
    ], 10);
    const armMesh = markNamedPart(makeMesh('yardarm_cross_spar', armGeo, matSteel));
    armMesh.position.set(0, L.crossArmY, 0);
    armMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(armMesh);
    armGeo.dispose();

    const capGeo = new THREE.SphereGeometry(L.rCrossArm * 1.15, 8, 6);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`yardarm_endcap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.position.set(sx * L.crossArmHalfW, L.crossArmY, 0);
      animGroup.add(cap);

      makeStrutBetween(
        `yardarm_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.03 * S, L.crossArmY - 0.34 * S, 0],
        [sx * (L.crossArmHalfW * 0.66), L.crossArmY, 0],
        0.013 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    capGeo.dispose();

    // Asymmetric Right-Side Tactical Signal Lamp & Whip Antenna
    const lampHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S],
      [0.036 * S, -0.055 * S],
      [0.044 * S, 0.035 * S],
      [0.028 * S, 0.058 * S],
      [0, 0.058 * S]
    ], 10));
    const lampHousing = markNamedPart(makeMesh('yardarm_signal_lamp', lampHousingGeo, matIron));
    lampHousing.position.set(-L.crossArmHalfW * 0.84, L.crossArmY + 0.055 * S, 0);
    animGroup.add(lampHousing);
    lampHousingGeo.dispose();

    const lampLensGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.042 * S, 10);
    const lampLens = makeMesh('yardarm_signal_lens', lampLensGeo, matBeacon, false);
    lampLens.position.set(-L.crossArmHalfW * 0.84, L.crossArmY + 0.055 * S, 0);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    const whipGeo = makeTaperedTube([
      [L.crossArmHalfW * 0.82, L.crossArmY, 0],
      [L.crossArmHalfW * 0.86, L.crossArmY + 0.36 * S, -0.02 * S]
    ], [0.009 * S, 0.004 * S], 6, 6, { capEnds: true });
    const whipMesh = makeMesh('yardarm_comms_whip', whipGeo, matIron);
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 5. Optional Defensive Sandbag Perimeter, Uplight Floodlights & Asymmetric Field Case
  if (L.hasSandbagRing) {
    const bagGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.48, scaleY: 0.54, scaleZ: 0.88, seed: 19
    });
    const rRing = L.rPad + 0.02 * S;
    const bagCount = 7;
    const startDeg = 38;
    const endDeg = 322;
    for (let i = 0; i < bagCount; i++) {
      const t = i / (bagCount - 1);
      const deg = startDeg + t * (endDeg - startDeg);
      const rad = (deg * Math.PI) / 180;
      const bx = Math.sin(rad) * rRing;
      const bz = Math.cos(rad) * rRing;
      const bagLow = makeMesh(`sandbag_tier1_${i + 1}`, bagGeo, matSandbag);
      bagLow.position.set(bx, 0.064 * S, bz);
      bagLow.rotation.set((rand() - 0.5) * 0.05, rad + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
      animGroup.add(bagLow);
    }
    for (let i = 0; i < bagCount - 1; i++) {
      const t = (i + 0.5) / (bagCount - 1);
      const deg = startDeg + t * (endDeg - startDeg);
      const rad = (deg * Math.PI) / 180;
      const bx = Math.sin(rad) * (rRing - 0.03 * S);
      const bz = Math.cos(rad) * (rRing - 0.03 * S);
      const bagHigh = makeMesh(`sandbag_tier2_${i + 1}`, bagGeo, matSandbag);
      bagHigh.position.set(bx, 0.168 * S, bz);
      bagHigh.rotation.set((rand() - 0.5) * 0.06, rad + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
      animGroup.add(bagHigh);
    }
    bagGeo.dispose();

    // Twin Ground Uplight Floodlights on Front Flanks
    const spotBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.4));
    const spotHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.4));
    const spotLensGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.012 * S, 10);
    const spotGlassGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.008 * S, 10);

    for (const sx of [-1, 1]) {
      const fx = sx * 0.44 * S;
      const fz = 0.34 * S;
      const sBase = makeMesh(`uplight_base_${sx > 0 ? 'l' : 'r'}`, spotBaseGeo, matIron);
      sBase.position.set(fx, L.padH + 0.016 * S, fz);
      animGroup.add(sBase);

      const sHead = markNamedPart(makeMesh(`uplight_head_${sx > 0 ? 'l' : 'r'}`, spotHeadGeo, matSteel));
      sHead.position.set(fx, L.padH + 0.072 * S, fz);
      sHead.rotation.set(-0.62, sx * -0.52, 0);
      animGroup.add(sHead);

      const sLens = makeMesh(`uplight_emitter_${sx > 0 ? 'l' : 'r'}`, spotLensGeo, matBeacon, false);
      sLens.rotation.x = Math.PI * 0.5;
      sLens.position.set(0, 0, -0.046 * S);
      sHead.add(sLens);

      const sGlass = makeMesh(`uplight_glass_${sx > 0 ? 'l' : 'r'}`, spotGlassGeo, matGlass, false);
      sGlass.rotation.x = Math.PI * 0.5;
      sGlass.position.set(0, 0, -0.052 * S);
      sHead.add(sGlass);
    }
    spotBaseGeo.dispose();
    spotHeadGeo.dispose();
    spotLensGeo.dispose();
    spotGlassGeo.dispose();

    // Asymmetric Military Field Ammo/Comms Case on Rear-Left Pad
    const ammoCaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.14 * S, 0.014 * S, 1, 2.4));
    const ammoCase = markNamedPart(makeMesh('plinth_field_case', ammoCaseGeo, matSteel));
    ammoCase.position.set(-0.34 * S, L.padH + 0.072 * S, -0.34 * S);
    ammoCase.rotation.y = 0.42;
    animGroup.add(ammoCase);
    ammoCaseGeo.dispose();

    const caseLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    const caseLatch = makeMesh('field_case_latch', caseLatchGeo, matBrass);
    caseLatch.position.set(0, 0.015 * S, 0.072 * S);
    ammoCase.add(caseLatch);
    caseLatchGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPad + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.46 * S, L.padH, -0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.46 * S, L.padH, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (flagRig && flagRig.tipBone) {
    addSocket('flag_tip', flagRig.tipBone, flagRig.tipLocalPos || [0, 0, 0], [0, 0, 0], {
      accepts: ['vfx_trail', 'vfx_status']
    });
  }

  addAutoCollider([padMesh, pedMesh], {
    name: 'col_flagpole_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, finialMesh], {
    name: 'col_flagpole_mast',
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