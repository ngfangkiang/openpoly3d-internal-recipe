// Asset: railway_clock_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stone/cast-iron plinth -> fluted tapered column -> double-sided 3D-hand railway clock drum + finial
// Extensions: Cantilevered suspended platform sign (+X) + scrolled hexagonal brass station lantern (-X), day/night emissive

export const meta = {
  id: 'railway_clock_post',
  name: 'Railway Clock Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'timepiece_signifier', 'customizable_colorway'],
  sceneTags: ['railway', 'station', 'clock', 'lamppost', 'victorian', 'lighting', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial mount above the clock drum for pigeons, festive garlands, or mini pennants',
    wall_mount: 'Mid-column collar mount for extra timetables, route plaques, or directional arrows',
    vfx_emitter: 'Lantern core or clock center for warm atmospheric glow or moth particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_green',
      options: ['victorian_green', 'midnight_iron', 'heritage_burgundy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    hasPlatformSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLantern: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Station Hero',
      values: { colorway: 'victorian_green', accentColor: '', postHeight: 3.2, hasPlatformSign: true, hasSideLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Clock Post',
      values: { colorway: 'midnight_iron', accentColor: '', postHeight: 2.6, hasPlatformSign: false, hasSideLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terminal Clock',
      values: { colorway: 'heritage_burgundy', accentColor: '', postHeight: 4.0, hasPlatformSign: true, hasSideLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Express Glow',
      values: { colorway: 'midnight_iron', accentColor: '#FF9E2C', postHeight: 3.4, hasPlatformSign: true, hasSideLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Burgundy Signpost Edition',
      values: { colorway: 'heritage_burgundy', accentColor: '#00E5FF', postHeight: 3.0, hasPlatformSign: true, hasSideLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_wooden_bench',
    'railway_signal_lamp',
    'vintage_ticket_kiosk',
    'cast_iron_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_green', 'midnight_iron', 'heritage_burgundy'], 'victorian_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.6, 4.0, 3.2);
  const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasPlatformSign, hasSideLantern, nightMode, scale: scaleVal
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
    victorian_green:   { iron: '#27473B', darkIron: '#252C33', brass: '#D4A24C', stone: '#7C828A', signBg: '#1D3C32', glow: '#FF9E2C' },
    midnight_iron:     { iron: '#2F3640', darkIron: '#1E232A', brass: '#C9A85B', stone: '#707780', signBg: '#1C2A44', glow: '#FFB142' },
    heritage_burgundy: { iron: '#632630', darkIron: '#2A2226', brass: '#E0B254', stone: '#867E78', signBg: '#4C1B24', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const curbH = 0.08 * S;
  const rCurb = 0.28 * S;
  const plinthH = 0.56 * S;
  const rPlinthBot = 0.22 * S;
  const rPlinthTop = 0.145 * S;
  const plinthTopY = curbH + plinthH;
  const rClock = 0.34 * S;
  const clockHalfD = 0.105 * S;
  const rDial = rClock * 0.84;
  const finialH = 0.28 * S;
  const clockCenterY = totalH - finialH - rClock;
  const capitalY = clockCenterY - rClock - 0.04 * S;
  const rShaftBot = 0.095 * S;
  const rShaftMid = 0.078 * S;
  const rShaftTop = 0.066 * S;
  const midCollarY = plinthTopY + (capitalY - plinthTopY) * 0.50;
  const finialTopY = clockCenterY + rClock + finialH;

  const signArmY = plinthTopY + (capitalY - plinthTopY) * 0.72;
  const signW = 0.62 * S;
  const signH = 0.24 * S;
  const signD = 0.042 * S;
  const signCenterX = rShaftMid + 0.42 * S;
  const signArmEndX = signCenterX + signW * 0.54;
  const signCenterY = signArmY - 0.23 * S;

  const lanternArmY = plinthTopY + (capitalY - plinthTopY) * 0.80;
  const lanternX = -(rShaftTop + 0.44 * S);
  const lanternTopY = lanternArmY + 0.14 * S;
  const lanternH = 0.38 * S;
  const rLantern = 0.115 * S;
  const lanternCenterY = lanternTopY - 0.07 * S - lanternH * 0.52;

  const L = strictLayout({
    S, totalH, curbH, rCurb, plinthH, rPlinthBot, rPlinthTop, plinthTopY,
    rClock, clockHalfD, rDial, finialH, clockCenterY, capitalY,
    rShaftBot, rShaftMid, rShaftTop, midCollarY, finialTopY,
    signArmY, signW, signH, signD, signCenterX, signArmEndX, signCenterY,
    lanternArmY, lanternX, lanternTopY, lanternH, rLantern, lanternCenterY,
    hasPlatformSign, hasSideLantern
  });

  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_post_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.58,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_post_dark_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.66, metalness: 0.32, hdrMetalness: 0.52,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matClockDial = makeCanvasDecal('mat_clock_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2A2520';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isMajor = i % 5 === 0;
      const r0 = rad * (isMajor ? 0.74 : 0.81);
      const r1 = rad * 0.89;
      ctx2d.strokeStyle = '#23201D';
      ctx2d.lineWidth = isMajor ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const labels = [
      ['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]
    ];
    ctx2d.fillStyle = '#1E1B18';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const [txt, hr] of labels) {
      const a = (hr / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.fillText(txt, cx + Math.cos(a) * rad * 0.57, cy + Math.sin(a) * rad * 0.57, 74);
    }

    ctx2d.fillStyle = '#5C4A33';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CENTRAL RAILWAY', cx, cy - rad * 0.24, rad * 0.9);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('EST. 1894', cx, cy + rad * 0.27, rad * 0.65);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.04,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.48 : 0.0,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.48
  });

  const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATFORM 1', w * 0.5, h * 0.40, w - 84);

    ctx2d.fillStyle = '#E0B254';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('EXPRESS TERMINAL', w * 0.5, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  const matPlaqueDecal = makeCanvasDecal('mat_builder_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO IRONWORKS', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('NO. 04 · LINE A', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_dark_iron) matByName.mat_post_dark_iron.color.set(p.darkIron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
    if (matByName.mat_clock_dial) {
      setDayEmissive(matByName.mat_clock_dial, '#FFE8B8', 0.0);
      setNightEmissive(matByName.mat_clock_dial, '#FFE8B8', 0.48);
    }
  });

  // 1. Octagonal Stone Curb & Stepped Cast-Iron Plinth
  const curbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rCurb, 0], [L.rCurb, L.curbH * 0.72], [L.rCurb * 0.90, L.curbH], [0, L.curbH]
  ], 8)));
  const curbMesh = markNamedPart(makeMesh('post_stone_curb', curbGeo, matStone));
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.curbH - 0.01 * S],
    [L.rPlinthBot * 1.08, L.curbH - 0.01 * S],
    [L.rPlinthBot * 1.06, L.curbH + 0.06 * S],
    [L.rPlinthBot * 0.92, L.curbH + 0.11 * S],
    [L.rPlinthBot * 0.88, L.curbH + L.plinthH * 0.72],
    [L.rPlinthTop * 1.18, L.curbH + L.plinthH * 0.84],
    [L.rPlinthTop * 1.14, L.curbH + L.plinthH * 0.93],
    [L.rPlinthTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 38));
  const plinthMesh = markNamedPart(makeMesh('post_cast_plinth', plinthGeo, matIron));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.026 * S, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * L.rPlinthBot * 1.02, L.curbH + 0.055 * S, Math.sin(a) * L.rPlinthBot * 1.02);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const doorGeo = makeRecessedPanel(0.14 * S, 0.24 * S, 0.036 * S, 0.020 * S, 0.016 * S, 0.005 * S, { face: '+z' });
  const doorMesh = markNamedPart(makeMesh('plinth_service_door', doorGeo, matDarkIron));
  doorMesh.position.set(0, L.curbH + L.plinthH * 0.44, L.rPlinthBot * 0.84);
  animGroup.add(doorMesh);
  doorGeo.dispose();

  const doorKnob = makeMesh('plinth_door_knob', new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass);
  doorKnob.position.set(0.042 * S, L.curbH + L.plinthH * 0.44, L.rPlinthBot * 0.84 + 0.022 * S);
  animGroup.add(doorKnob);

  // 2. Tapered Cast-Iron Column, Molded Collars & Builder Plaque
  const colSeg = lodSeg(16, 10);
  const colGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rShaftBot * 1.38, L.plinthTopY - 0.02 * S],
    [L.rShaftBot * 1.32, L.plinthTopY + 0.06 * S],
    [L.rShaftBot, L.plinthTopY + 0.12 * S],
    [L.rShaftMid, L.midCollarY - 0.06 * S],
    [L.rShaftMid * 1.46, L.midCollarY - 0.02 * S],
    [L.rShaftMid * 1.46, L.midCollarY + 0.03 * S],
    [L.rShaftMid * 0.96, L.midCollarY + 0.07 * S],
    [L.rShaftTop, L.capitalY - 0.10 * S],
    [L.rShaftTop * 1.65, L.capitalY - 0.03 * S],
    [L.rShaftTop * 1.75, L.capitalY + 0.04 * S],
    [L.rShaftTop * 1.25, L.capitalY + 0.09 * S],
    [0, L.capitalY + 0.09 * S]
  ], colSeg, null, 45);
  const colMesh = markNamedPart(makeMesh('post_main_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rShaftMid * 1.46, 0.015 * S, 8, colSeg);
  const midRing = makeMesh('post_mid_brass_ring', collarRingGeo, matBrass);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.midCollarY + 0.005 * S, 0);
  animGroup.add(midRing);
  collarRingGeo.dispose();

  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const plaqueBase = markNamedPart(makeMesh('post_builder_plaque', plaqueBaseGeo, matBrass));
  plaqueBase.position.set(0, L.midCollarY - 0.22 * S, L.rShaftMid + 0.008 * S);
  animGroup.add(plaqueBase);
  plaqueBaseGeo.dispose();

  mountSurfaceDecal('post_plaque_face', plaqueBase, matPlaqueDecal, [0.155 * S, 0.075 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 4 Ornamental Capital Scroll Volutes supporting Clock Drum
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const dx = Math.cos(ang);
    const dz = Math.sin(ang);
    const volGeo = makeTaperedTube([
      [dx * L.rShaftTop * 0.85, L.capitalY - 0.14 * S, dz * L.rShaftTop * 0.85],
      [dx * L.rShaftTop * 2.15, L.capitalY - 0.06 * S, dz * L.rShaftTop * 2.15],
      [dx * L.rShaftTop * 1.72, L.capitalY + 0.06 * S, dz * L.rShaftTop * 1.72],
      [dx * L.rShaftTop * 1.05, L.capitalY + 0.10 * S, dz * L.rShaftTop * 1.05]
    ], [0.016 * S, 0.018 * S, 0.015 * S, 0.012 * S], 10, 6);
    const vol = makeMesh(`capital_volute_${i + 1}`, volGeo, matDarkIron);
    animGroup.add(vol);
    volGeo.dispose();
  }

  // 3. Double-Sided Hero Railway Clock Drum, Bezels, Dials, 3D Hands & Finial
  const drumSeg = lodSeg(28, 16);
  const drumGeo = makeLatheProfile([
    [0, -L.clockHalfD],
    [L.rClock * 0.94, -L.clockHalfD],
    [L.rClock, -L.clockHalfD + 0.022 * S],
    [L.rClock * 1.03, 0],
    [L.rClock, L.clockHalfD - 0.022 * S],
    [L.rClock * 0.94, L.clockHalfD],
    [0, L.clockHalfD]
  ], drumSeg, null, 42);
  const drumMesh = markNamedPart(makeMesh('clock_drum_housing', drumGeo, matIron));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.clockCenterY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const beltBandGeo = new THREE.TorusGeometry(L.rClock * 1.025, 0.016 * S, 8, drumSeg);
  const beltBand = makeMesh('clock_drum_center_band', beltBandGeo, matBrass);
  beltBand.position.set(0, L.clockCenterY, 0);
  animGroup.add(beltBand);
  beltBandGeo.dispose();

  const dialDia = L.rDial * 2 * 0.96;
  mountSurfaceDecal('clock_dial_front', drumMesh, matClockDial, [dialDia, dialDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('clock_dial_back', drumMesh, matClockDial, [dialDia, dialDia], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bezelGeo = new THREE.TorusGeometry(L.rDial * 1.04, 0.032 * S, 10, drumSeg);
  const bezelRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const glassLensGeo = new THREE.CylinderGeometry(L.rDial * 1.01, L.rDial * 1.01, 0.008 * S, drumSeg);
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.015 * S, -0.028 * S], [0.015 * S, -0.028 * S], [0.010 * S, L.rDial * 0.50], [0, L.rDial * 0.58], [-0.010 * S, L.rDial * 0.50]],
    0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.011 * S, -0.036 * S], [0.011 * S, -0.036 * S], [0.007 * S, L.rDial * 0.72], [0, L.rDial * 0.82], [-0.007 * S, L.rDial * 0.72]],
    0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const capNutGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const bezel = markNamedPart(makeMesh(`clock_bezel_${sideTag}`, bezelGeo, matBrass));
    bezel.position.set(0, L.clockCenterY, sz * (L.clockHalfD + 0.012 * S));
    animGroup.add(bezel);

    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const a = (rIdx / 8) * Math.PI * 2;
      const riv = makeMesh(`clock_rivet_${sideTag}_${rIdx + 1}`, bezelRivetGeo, matDarkIron);
      riv.position.set(
        Math.cos(a) * L.rDial * 1.04,
        L.clockCenterY + Math.sin(a) * L.rDial * 1.04,
        sz * (L.clockHalfD + 0.038 * S)
      );
      animGroup.add(riv);
    }

    // Articulated Zeroed Clock Hand Pivots (10:10 hero time sunk into OffsetGroups)
    const hrPivot = mountPivotAtLocal(`hour_hand_${sideTag}_pivot`, animGroup, [0, L.clockCenterY, sz * (L.clockHalfD + 0.014 * S)], {
      role: 'clock_hand_hour', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const hrOff = makeOffsetGroup(hrPivot, `hour_hand_${sideTag}_offset`, { rot: [0, 0, sz * 1.02] });
    const hrMesh = makeMesh(`clock_hour_hand_${sideTag}`, hourHandGeo, matDarkIron);
    hrOff.add(hrMesh);

    const minPivot = mountPivotAtLocal(`minute_hand_${sideTag}_pivot`, animGroup, [0, L.clockCenterY, sz * (L.clockHalfD + 0.022 * S)], {
      role: 'clock_hand_minute', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const minOff = makeOffsetGroup(minPivot, `minute_hand_${sideTag}_offset`, { rot: [0, 0, -sz * 1.05] });
    const minMesh = makeMesh(`clock_minute_hand_${sideTag}`, minHandGeo, matDarkIron);
    minOff.add(minMesh);

    const capNut = makeMesh(`clock_hand_cap_${sideTag}`, capNutGeo, matBrass);
    capNut.position.set(0, L.clockCenterY, sz * (L.clockHalfD + 0.026 * S));
    animGroup.add(capNut);

    const lens = makeMesh(`clock_glass_lens_${sideTag}`, glassLensGeo, matGlass, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, L.clockCenterY, sz * (L.clockHalfD + 0.034 * S));
    animGroup.add(lens);
  }
  bezelGeo.dispose(); bezelRivetGeo.dispose(); glassLensGeo.dispose();
  hourHandGeo.dispose(); minHandGeo.dispose(); capNutGeo.dispose();

  // Sculpted Crown Finial & Twin Crest Ears
  const finialBaseY = L.clockCenterY + L.rClock - 0.02 * S;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.092 * S, 0.045 * S],
    [0.048 * S, 0.085 * S],
    [0.072 * S, 0.145 * S],
    [0.028 * S, 0.215 * S],
    [0.036 * S, 0.255 * S],
    [0, L.finialH + 0.02 * S]
  ], 12, null, 40));
  const finialMesh = markNamedPart(makeMesh('clock_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  for (const sx of [-1, 1]) {
    const earGeo = makeTaperedTube([
      [sx * 0.075 * S, finialBaseY + 0.035 * S, 0],
      [sx * 0.165 * S, finialBaseY + 0.055 * S, 0],
      [sx * 0.195 * S, finialBaseY - 0.025 * S, 0],
      [sx * 0.145 * S, finialBaseY - 0.055 * S, 0]
    ], [0.015 * S, 0.016 * S, 0.014 * S, 0.010 * S], 10, 6);
    const ear = makeMesh(`clock_crest_scroll_${sx > 0 ? 'l' : 'r'}`, earGeo, matDarkIron);
    animGroup.add(ear);
    earGeo.dispose();
  }

  // 4. Cantilevered Suspended Platform Sign (+X, optional structure knob)
  if (L.hasPlatformSign) {
    const armCollarGeo = new THREE.CylinderGeometry(L.rShaftMid * 1.38, L.rShaftMid * 1.38, 0.075 * S, colSeg);
    const armCollar = makeMesh('sign_arm_collar', armCollarGeo, matDarkIron);
    armCollar.position.set(0, L.signArmY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const signArmBar = markNamedPart(makeStrutBetween(
      'sign_cantilever_arm',
      [L.rShaftMid * 0.6, L.signArmY, 0],
      [L.signArmEndX, L.signArmY, 0],
      [0.020 * S, 0.016 * S],
      matDarkIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    ));
    void signArmBar;

    const armTip = makeMesh('sign_arm_finial', new THREE.SphereGeometry(0.026 * S, 10, 8), matBrass);
    armTip.position.set(L.signArmEndX + 0.016 * S, L.signArmY, 0);
    animGroup.add(armTip);

    const signBraceGeo = makeTaperedTube([
      [L.rShaftMid * 0.65, L.signArmY - 0.30 * S, 0],
      [L.rShaftMid + 0.16 * S, L.signArmY - 0.24 * S, 0],
      [L.rShaftMid + 0.28 * S, L.signArmY - 0.06 * S, 0],
      [L.signCenterX + 0.08 * S, L.signArmY, 0]
    ], [0.014 * S, 0.015 * S, 0.014 * S, 0.012 * S], 12, 6);
    const signBrace = makeMesh('sign_scroll_brace', signBraceGeo, matDarkIron);
    animGroup.add(signBrace);
    signBraceGeo.dispose();

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.6));
    const signBoard = markNamedPart(makeMesh('station_platform_sign', signBoardGeo, matIron));
    signBoard.position.set(L.signCenterX, L.signCenterY, 0);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.022 * S, 0.024 * S, L.signD + 0.016 * S, 0.006 * S, 1, 2.8));
    for (const [tTag, sy] of [['top', 1], ['bot', -1]]) {
      const bar = makeMesh(`sign_trim_${tTag}`, trimBarGeo, matBrass);
      bar.position.set(L.signCenterX, L.signCenterY + sy * (L.signH * 0.5 + 0.002 * S), 0);
      animGroup.add(bar);
    }
    trimBarGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 10);
    for (const [cIdx, sx] of [[1, -1], [2, 1]]) {
      const chainX = L.signCenterX + sx * L.signW * 0.34;
      makeStrutBetween(
        `sign_hanger_rod_${cIdx}`,
        [chainX, L.signArmY, 0],
        [chainX, L.signCenterY + L.signH * 0.5, 0],
        0.008 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      const topShackle = makeMesh(`sign_shackle_${cIdx}`, shackleGeo, matBrass);
      topShackle.position.set(chainX, L.signArmY - 0.016 * S, 0);
      animGroup.add(topShackle);
    }
    shackleGeo.dispose();

    mountSurfaceDecal('station_sign_front', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('station_sign_back', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Asymmetric Scrolled Hexagonal Station Lantern (-X, optional structure knob)
  if (L.hasSideLantern) {
    const lCollarGeo = new THREE.CylinderGeometry(L.rShaftTop * 1.48, L.rShaftTop * 1.48, 0.072 * S, colSeg);
    const lCollar = makeMesh('lantern_arm_collar', lCollarGeo, matDarkIron);
    lCollar.position.set(0, L.lanternArmY, 0);
    animGroup.add(lCollar);
    lCollarGeo.dispose();

    const gooseGeo = makeTaperedTube([
      [-L.rShaftTop * 0.6, L.lanternArmY, 0],
      [L.lanternX * 0.45, L.lanternArmY + 0.16 * S, 0],
      [L.lanternX * 0.86, L.lanternTopY + 0.04 * S, 0],
      [L.lanternX, L.lanternTopY - 0.01 * S, 0]
    ], [0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S], 14, 8);
    const gooseMesh = markNamedPart(makeMesh('lantern_gooseneck_arm', gooseGeo, matDarkIron));
    animGroup.add(gooseMesh);
    gooseGeo.dispose();

    const lBraceGeo = makeTaperedTube([
      [-L.rShaftTop * 0.65, L.lanternArmY - 0.30 * S, 0],
      [L.lanternX * 0.42, L.lanternArmY - 0.18 * S, 0],
      [L.lanternX * 0.68, L.lanternArmY + 0.08 * S, 0]
    ], [0.014 * S, 0.015 * S, 0.012 * S], 10, 6);
    const lBrace = makeMesh('lantern_scroll_brace', lBraceGeo, matDarkIron);
    animGroup.add(lBrace);
    lBraceGeo.dispose();

    const capTopY = L.lanternTopY - 0.04 * S;
    const capBotY = capTopY - 0.11 * S;
    const bowlTopY = capBotY - L.lanternH * 0.58;
    const bowlBotY = bowlTopY - 0.08 * S;

    makeStrutBetween(
      'lantern_hook_stem',
      [L.lanternX, L.lanternTopY, 0],
      [L.lanternX, capTopY - 0.02 * S, 0],
      0.010 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, capBotY],
      [L.rLantern * 1.24, capBotY],
      [L.rLantern * 0.86, capBotY + 0.055 * S],
      [L.rLantern * 0.34, capTopY - 0.015 * S],
      [0.024 * S, capTopY],
      [0, capTopY + 0.025 * S]
    ], 6)));
    const hoodMesh = markNamedPart(makeMesh('lantern_pagoda_hood', hoodGeo, matBrass));
    hoodMesh.position.set(L.lanternX, 0, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, bowlBotY - 0.03 * S],
      [0.024 * S, bowlBotY],
      [L.rLantern * 0.72, bowlTopY - 0.025 * S],
      [L.rLantern * 0.92, bowlTopY],
      [0, bowlTopY]
    ], 6)));
    const bowlMesh = markNamedPart(makeMesh('lantern_base_bowl', bowlGeo, matDarkIron));
    bowlMesh.position.set(L.lanternX, 0, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, bowlTopY],
      [L.rLantern * 0.76, bowlTopY],
      [L.rLantern * 0.96, capBotY],
      [0, capBotY]
    ], 6);
    const shadeMesh = markNamedPart(makeMesh('lantern_glass_shade', shadeGeo, matGlass, false));
    shadeMesh.position.set(L.lanternX, 0, 0);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, bowlTopY + 0.03 * S],
      [L.rLantern * 0.26, bowlTopY + 0.055 * S],
      [L.rLantern * 0.44, (bowlTopY + capBotY) * 0.52],
      [L.rLantern * 0.24, capBotY - 0.03 * S],
      [0, capBotY - 0.015 * S]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh('lantern_glow_bulb', bulbGeo, matLanternCore, false));
    bulbMesh.position.set(L.lanternX, 0, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      makeStrutBetween(
        `lantern_cage_rib_${k + 1}`,
        [L.lanternX + Math.cos(a) * L.rLantern * 0.80, bowlTopY, Math.sin(a) * L.rLantern * 0.80],
        [L.lanternX + Math.cos(a) * L.rLantern * 1.04, capBotY, Math.sin(a) * L.rLantern * 1.04],
        0.007 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 5, parent: animGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.midCollarY, L.rShaftMid * 1.50], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('vfx_emitter', animGroup, [
    L.hasSideLantern ? L.lanternX : 0,
    L.hasSideLantern ? L.lanternCenterY : L.clockCenterY,
    0
  ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([curbMesh, plinthMesh, colMesh], {
    name: 'col_clock_post_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([drumMesh, finialMesh], {
    name: 'col_clock_head_housing',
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