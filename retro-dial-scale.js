// Asset: retro_dial_scale | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Retro mechanical dial weighing scale with coupled prismatic weighing pan, rotating pointer needle, knurled tare knob, and 512px dial face.
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_dial_scale',
  name: 'Retro Mechanical Dial Scale',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'weighing_platform', 'customizable_colorway'],
  sceneTags: ['retro', 'scale', 'dial', 'gauge', 'kitchen', 'market', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the weighing pan for placing produce, packages, or small props',
    interior_socket: 'Rear calibration alcove for inspection tags or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'cherry_diner', 'brass_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panStyle: {
      type: 'select',
      group: 'structure',
      default: 'scoop_bowl',
      options: ['scoop_bowl', 'flat_tray', 'rimmed_platter']
    },
    hasProduceLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    loadAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mint Enamel Market Scale',
      values: { colorway: 'mint_enamel', accentColor: '', panStyle: 'scoop_bowl', hasProduceLoad: true, loadAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Counter Scale',
      values: { colorway: 'cherry_diner', accentColor: '', panStyle: 'flat_tray', hasProduceLoad: false, loadAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Apothecary Heavy Scale',
      values: { colorway: 'brass_apothecary', accentColor: '', panStyle: 'rimmed_platter', hasProduceLoad: true, loadAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Backlit Night Weigh-In',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', panStyle: 'scoop_bowl', hasProduceLoad: true, loadAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Diner Platter Scale',
      values: { colorway: 'cherry_diner', accentColor: '#FF9E2C', panStyle: 'rimmed_platter', hasProduceLoad: false, loadAmount: 0.0, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_cash_register',
    'brass_balance_weights',
    'enamel_produce_crate',
    'retro_kitchen_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'cherry_diner', 'brass_apothecary'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panStyle = pick(options.panStyle, ['scoop_bowl', 'flat_tray', 'rimmed_platter'], 'scoop_bowl');
  const hasProduceLoad = options.hasProduceLoad !== undefined ? Boolean(options.hasProduceLoad) : true;
  const loadAmount = clamp(options.loadAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panStyle, hasProduceLoad, loadAmount, nightMode, scale: scaleVal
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
    mint_enamel: {
      enamel: '#6CC4B2', trim: '#3D5756', chrome: '#C6D1DC', brass: '#D4A24C',
      rubber: '#2E333B', dialBg: '#FFF8EA', accent: '#E0433E', produceA: '#D9483B', produceB: '#E8A838'
    },
    cherry_diner: {
      enamel: '#C93B4B', trim: '#4A242B', chrome: '#D0D8E2', brass: '#E0B45A',
      rubber: '#2A2D34', dialBg: '#FFF6E5', accent: '#2F6FD6', produceA: '#E89B34', produceB: '#6AA84F'
    },
    brass_apothecary: {
      enamel: '#3D4C44', trim: '#29302D', chrome: '#B6C0CA', brass: '#D8A648',
      rubber: '#27292D', dialBg: '#F4E7C8', accent: '#D94B2B', produceA: '#C74036', produceB: '#D99B30'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const footH = 0.022 * S;
  const plinthW = 0.255 * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.235 * S;
  const bodyW = 0.215 * S;
  const bodyH = 0.215 * S;
  const bodyD = 0.195 * S;
  const bodyBotY = footH + plinthH - 0.012 * S;
  const bodyTopY = bodyBotY + bodyH;
  const collarH = 0.032 * S;
  const collarTopY = bodyTopY + collarH - 0.010 * S;
  const dialCenterY = bodyBotY + bodyH * 0.54;
  const rDialBezel = 0.092 * S;
  const rDialFace = 0.078 * S;
  const dialDrumZ = bodyD * 0.44;
  const dialDepth = 0.056 * S;
  const dialFrontZ = dialDrumZ + dialDepth * 0.5;
  const maxPanDrop = 0.024 * S;
  const panRestY = collarTopY + 0.056 * S;
  const springH = 0.036 * S;
  const rSpring = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.3);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, bodyW, bodyH, bodyD,
    bodyBotY, bodyTopY, collarH, collarTopY, dialCenterY,
    rDialBezel, rDialFace, dialDrumZ, dialDepth, dialFrontZ,
    maxPanDrop, panRestY, springH, rSpring, smooth
  });

  const matEnamel = makeMat('mat_scale_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.08,
    clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_scale_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_scale_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 6
  });
  const matAccent = makeMat('mat_scale_accent', 'emissive_core', {
    color: accentHex, roughness: 0.22, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matProduceA = makeMat('mat_scale_produce_a', 'organic_skin', {
    color: pal.produceA, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matProduceB = makeMat('mat_scale_produce_b', 'organic_skin', {
    color: pal.produceB, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_scale_leaf', 'cloth_accent', {
    color: '#4D9A42', roughness: 0.78, metalness: 0.02
  });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#333A42';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9433B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 28, Math.PI * 0.65, Math.PI * 1.12);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = -Math.PI * 0.5 + (i / 60) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const r1 = rOuter - (isMajor ? 46 : 30);
      const r2 = rOuter - 18;
      ctx2d.strokeStyle = i >= 48 ? '#C93B4B' : '#262C33';
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#222830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 0; n < 10; n++) {
      const a = -Math.PI * 0.5 + (n / 10) * Math.PI * 2;
      const rNum = rOuter - 78;
      ctx2d.fillText(String(n), cx + Math.cos(a) * rNum, cy + Math.sin(a) * rNum, 46);
    }

    ctx2d.strokeStyle = '#C2A878';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#3A424C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRECISION', cx, cy - 42, 160);
    ctx2d.fillStyle = '#B84434';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MAX 10 KG', cx, cy + 56, 170);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.04,
    dayEmissive: pal.dialBg, dayEmissiveIntensity: 0.04,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_scale_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2DFB6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING DIAL', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 402 · 10 KG', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_scale_enamel) matByName.mat_scale_enamel.color.set(p.enamel);
    if (matByName.mat_scale_trim) matByName.mat_scale_trim.color.set(p.trim);
    if (matByName.mat_scale_chrome) matByName.mat_scale_chrome.color.set(p.chrome);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_produce_a) matByName.mat_scale_produce_a.color.set(p.produceA);
    if (matByName.mat_scale_produce_b) matByName.mat_scale_produce_b.color.set(p.produceB);
    if (matByName.mat_scale_accent) {
      matByName.mat_scale_accent.color.set(aHex);
      setDayEmissive(matByName.mat_scale_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_scale_accent, aHex, 1.25);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, p.dialBg, 0.04);
      setNightEmissive(matByName.mat_scale_dial_decal, aHex, 0.36);
    }
  });

  // 1. Primary Base: 4 Rubber Leveling Feet + Flared Plinth + Tapered Enamel Body
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S],
    [0.018 * S, L.footH * 0.72], [0.014 * S, L.footH], [0, L.footH]
  ], 14);
  const footWasherGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.005 * S], [0, 0.005 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.38);
      const fz = sz * (L.plinthD * 0.36);
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const washer = makeMesh(`scale_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footWasherGeo, matBrass);
      washer.position.set(fx, L.footH * 0.65, fz);
      animGroup.add(washer);
    }
  }
  footGeo.dispose();
  footWasherGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.88, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('scale_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH * 0.72 + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, {
    segments: 3, smoothness: L.smooth, taper: 0.84, taperAnchor: 'bottom'
  });
  const bodyMesh = markNamedPart(makeMesh('scale_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary: Side Chrome Trim Ribs, Rivets & Rear Inspection Bay (Back-3/4 Detail)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.58, 0.022 * S, 0.005 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`scale_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matChrome);
    rib.position.set(sx * (L.bodyW * 0.455), L.bodyBotY + L.bodyH * 0.48, -0.012 * S);
    rib.rotation.z = sx * 0.075;
    animGroup.add(rib);

    for (const [rzIdx, rz] of [-0.045 * S, 0.045 * S].entries()) {
      const rv = makeMesh(`scale_rivet_${sx > 0 ? 'l' : 'r'}_${rzIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.465), L.footH + L.plinthH * 0.45, rz);
      animGroup.add(rv);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  const rearPanelW = L.bodyW * 0.56;
  const rearPanelH = L.bodyH * 0.48;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.014 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('scale_rear_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.dialCenterY - 0.008 * S, -L.bodyD * 0.455);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('scale_rear_spec_plate', rearPanel, matRearPlateDecal, [rearPanelW * 0.72, rearPanelH * 0.52], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    insideRecess: true,
    recessDepth: 0.011 * S,
    parent: animGroup
  });

  const rearBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
  rearBoltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`scale_rear_bolt_${sx > 0 ? 'l' : 'r'}`, rearBoltGeo, matBrass);
    bolt.position.set(sx * (rearPanelW * 0.36), L.dialCenterY + rearPanelH * 0.32, -L.bodyD * 0.47 - 0.008 * S);
    animGroup.add(bolt);
  }
  rearBoltGeo.dispose();

  // 2. Plunger Collar & Exposed Helical Coil Spring
  const collarGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.054 * S, L.collarH * 0.42],
    [0.042 * S, L.collarH * 0.58], [0.038 * S, L.collarH], [0, L.collarH]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('scale_plunger_collar', collarGeo, matChrome));
  collarMesh.position.set(0, L.bodyTopY - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const springPts = [];
  const springTurns = 4.5;
  const springSamples = 36;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    springPts.push([Math.cos(ang) * L.rSpring, L.collarTopY - 0.006 * S + t * L.springH, Math.sin(ang) * L.rSpring]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0042 * S, { tubularSeg: 36, radialSeg: 6, capEnds: true });
  const springMesh = markNamedPart(makeMesh('scale_coil_spring', springGeo, matBrass));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 3. Front Circular Dial Drum, Chrome Bezel, 512px Dial Face, Rotating Needle & Glass Lens
  const drumGeo = makeLatheProfile([
    [0, 0], [L.rDialBezel * 0.96, 0], [L.rDialBezel, L.dialDepth * 0.16],
    [L.rDialBezel, L.dialDepth * 0.86], [L.rDialBezel * 0.95, L.dialDepth], [0, L.dialDepth]
  ], 28);
  drumGeo.rotateX(Math.PI / 2);
  const drumMesh = markNamedPart(makeMesh('scale_dial_drum', drumGeo, matEnamel));
  drumMesh.position.set(0, L.dialCenterY, L.dialDrumZ - L.dialDepth * 0.5);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rDialBezel * 0.94, 0.013 * S, 12, 32);
  const bezelMesh = markNamedPart(makeMesh('scale_dial_bezel', bezelGeo, matChrome));
  bezelMesh.position.set(0, L.dialCenterY, L.dialFrontZ + 0.002 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialBackGeo = makeLatheProfile([
    [0, 0], [L.rDialFace, 0], [L.rDialFace, 0.008 * S], [0, 0.008 * S]
  ], 28);
  dialBackGeo.rotateX(Math.PI / 2);
  const dialBackMesh = markNamedPart(makeMesh('scale_dial_face_plate', dialBackGeo, matTrim));
  dialBackMesh.position.set(0, L.dialCenterY, L.dialFrontZ - 0.002 * S);
  animGroup.add(dialBackMesh);
  dialBackGeo.dispose();

  const dialDecalDiam = L.rDialFace * 1.88;
  mountSurfaceDecal('scale_dial_face', dialBackMesh, matDialDecal, [dialDecalDiam, dialDecalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rotating Dial Needle Pivot (Zeroed Rest Pose; clockwise sweep driven by loadAmount)
  const dialNeedlePivot = markNamedPart(mountPivotAtLocal('dial_needle_pivot', animGroup, [0, L.dialCenterY, L.dialFrontZ + 0.014 * S], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-300, 0] },
    defaultOpenRatio: loadAmount
  }));
  const needleSweepRad = loadAmount * 4.71;
  const dialNeedleOffset = makeOffsetGroup(dialNeedlePivot, 'dial_needle_offset', { rot: [0, 0, -needleSweepRad] });

  const needleBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0055 * S, -0.022 * S], [0.0055 * S, -0.022 * S],
    [0.0038 * S, 0.012 * S], [0.0018 * S, L.rDialFace * 0.84],
    [0, L.rDialFace * 0.90], [-0.0018 * S, L.rDialFace * 0.84], [-0.0038 * S, 0.012 * S]
  ], 0.0038 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const needleBlade = markNamedPart(makeMesh('scale_dial_needle', needleBladeGeo, matAccent, false));
  dialNeedleOffset.add(needleBlade);
  needleBladeGeo.dispose();

  const needleCapGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.012 * S, 0.005 * S], [0.008 * S, 0.008 * S], [0, 0.009 * S]
  ], 14);
  needleCapGeo.rotateX(Math.PI / 2);
  const needleCap = makeMesh('scale_needle_cap', needleCapGeo, matBrass);
  needleCap.position.set(0, 0, 0.001 * S);
  dialNeedleOffset.add(needleCap);
  needleCapGeo.dispose();

  // Convex Glass Lens
  const glassGeo = makeLatheProfile([
    [0, 0.011 * S], [L.rDialFace * 0.52, 0.009 * S],
    [L.rDialFace * 0.88, 0.004 * S], [L.rDialBezel * 0.90, 0]
  ], 24);
  glassGeo.rotateX(Math.PI / 2);
  const glassMesh = markNamedPart(makeMesh('scale_dial_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.dialCenterY, L.dialFrontZ + 0.014 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Knurled Brass Tare / Zero-Adjust Knob Pivot
  const tareKnobPivot = markNamedPart(mountPivotAtLocal('tare_knob_pivot', animGroup, [0, L.dialCenterY + L.rDialBezel + 0.012 * S, L.dialDrumZ + 0.004 * S], {
    role: 'tare_adjust',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const tareStemGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0085 * S, 0.024 * S, 10);
  const tareStem = makeMesh('scale_tare_stem', tareStemGeo, matBrass);
  tareStem.position.set(0, -0.006 * S, 0);
  tareKnobPivot.add(tareStem);
  tareStemGeo.dispose();

  const tareWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, 0.020 * S, 0.017 * S, 0.48),
    0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const tareWheel = markNamedPart(makeMesh('scale_tare_knob', tareWheelGeo, matBrass));
  tareWheel.position.set(0, 0.006 * S, 0);
  tareKnobPivot.add(tareWheel);
  tareWheelGeo.dispose();

  // 5. Side Mechanical Tare/Lock Lever Pivot (Asymmetric Hero Detail + hinge_mechanism baseline)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.bodyW * 0.46), L.dialCenterY - 0.016 * S, 0.006 * S], {
    role: 'tare_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: loadAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [-0.28 + loadAmount * 0.56, 0, 0] });

  const leverBossGeo = new THREE.CylinderGeometry(0.018 * S, 0.021 * S, 0.020 * S, 12);
  leverBossGeo.rotateZ(Math.PI / 2);
  const leverBoss = makeMesh('scale_lever_boss', leverBossGeo, matChrome);
  leverPivot.add(leverBoss);
  leverBossGeo.dispose();

  const leverArm = makeStrutBetween('scale_lever_arm', [-0.004 * S, 0, 0], [-0.026 * S, 0.048 * S, 0.018 * S], [0.0065 * S, 0.005 * S], matChrome, {
    embed: 0.006 * S, parent: leverOffset
  });
  const leverGripGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
  const leverGrip = markNamedPart(makeMesh('scale_lever_grip', leverGripGeo, matAccent));
  leverGrip.position.set(-0.026 * S, 0.048 * S, 0.018 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Prismatic Weighing Pan Assembly (Coupled Vertical Depression)
  const panPivot = markNamedPart(mountPivotAtLocal('drawer_pan_pivot', animGroup, [0, L.panRestY, 0], {
    role: 'weighing_pan_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxPanDrop, 0] },
    defaultOpenRatio: loadAmount
  }));
  const panOffset = makeOffsetGroup(panPivot, 'pan_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -loadAmount * L.maxPanDrop, 0]
  });

  // Telescoping Plunger Shaft & Cast-Iron Support Yoke
  const shaftGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.105 * S, 12);
  const shaftMesh = markNamedPart(makeMesh('scale_plunger_shaft', shaftGeo, matChrome));
  shaftMesh.position.set(0, -0.050 * S, 0);
  panOffset.add(shaftMesh);
  shaftGeo.dispose();

  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.095 * S, 0.006 * S, 1, 2.4));
  const yokeHub = markNamedPart(makeMesh('scale_pan_yoke', yokeHubGeo, matTrim));
  yokeHub.position.set(0, -0.004 * S, 0);
  panOffset.add(yokeHub);
  yokeHubGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`scale_yoke_strut_${sx > 0 ? 'l' : 'r'}`, [sx * 0.012 * S, -0.024 * S, 0], [sx * 0.072 * S, 0.004 * S, 0], [0.007 * S, 0.006 * S], matTrim, {
      embed: 0.008 * S, parent: panOffset
    });
  }

  // Structure Knob: 3 Distinct Pan Silhouettes
  let panSurfaceLocalY = 0.016 * S;
  if (panStyle === 'scoop_bowl') {
    const bowlGeo = makeLatheProfile([
      [0, 0.002 * S], [0.088 * S, 0.002 * S], [0.128 * S, 0.026 * S],
      [0.146 * S, 0.058 * S], [0.152 * S, 0.064 * S], [0.140 * S, 0.066 * S],
      [0.132 * S, 0.056 * S], [0.114 * S, 0.024 * S], [0.076 * S, 0.012 * S], [0, 0.012 * S]
    ], 28, [1.14, 1.0, 0.94]);
    const bowlMesh = markNamedPart(makeMesh('scale_pan_scoop', bowlGeo, matChrome));
    panOffset.add(bowlMesh);
    bowlGeo.dispose();

    const lipGeo = makeBeveledExtrude([
      [-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.044 * S], [-0.024 * S, 0.044 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const lipMesh = makeMesh('scale_pan_pour_lip', lipGeo, matChrome);
    lipMesh.position.set(0.148 * S, 0.054 * S, 0);
    lipMesh.rotation.z = -0.34;
    lipMesh.rotation.y = Math.PI / 2;
    panOffset.add(lipMesh);
    lipGeo.dispose();
    panSurfaceLocalY = 0.012 * S;
  } else if (panStyle === 'flat_tray') {
    const trayGeo = makeRecessedPanel(0.27 * S, 0.024 * S, 0.23 * S, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('scale_pan_tray', trayGeo, matChrome));
    trayMesh.position.set(0, 0.012 * S, 0);
    panOffset.add(trayMesh);
    trayGeo.dispose();

    const padGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`scale_tray_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * 0.118 * S, 0.023 * S, sz * 0.098 * S);
        panOffset.add(pad);
      }
    }
    padGeo.dispose();
    panSurfaceLocalY = 0.014 * S;
  } else {
    const platterGeo = makeLatheProfile([
      [0, 0.002 * S], [0.118 * S, 0.002 * S], [0.148 * S, 0.014 * S],
      [0.162 * S, 0.032 * S], [0.156 * S, 0.038 * S], [0.144 * S, 0.034 * S],
      [0.130 * S, 0.018 * S], [0.105 * S, 0.012 * S], [0, 0.012 * S]
    ], 32);
    const platterMesh = markNamedPart(makeMesh('scale_pan_platter', platterGeo, matBrass));
    panOffset.add(platterMesh);
    platterGeo.dispose();

    const handlePts = [
      [0, 0, -0.038 * S], [0.022 * S, 0.016 * S, -0.022 * S],
      [0.026 * S, 0.020 * S, 0], [0.022 * S, 0.016 * S, 0.022 * S], [0, 0, 0.038 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    for (const sx of [-1, 1]) {
      const hMesh = makeMesh(`scale_platter_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matChrome);
      hMesh.position.set(sx * 0.148 * S, 0.028 * S, 0);
      if (sx < 0) hMesh.rotation.y = Math.PI;
      panOffset.add(hMesh);
    }
    handleGeo.dispose();
    panSurfaceLocalY = 0.012 * S;
  }

  // 7. Structure Knob: Optional Weighed Produce & Brass Calibration Weight Cluster
  if (hasProduceLoad) {
    const appleGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.02, seed: 11
    });
    const appleA = markNamedPart(makeMesh('scale_load_fruit_a', appleGeo, matProduceA));
    appleA.position.set(-0.042 * S, panSurfaceLocalY + 0.029 * S, 0.016 * S);
    appleA.rotation.set((rand() - 0.5) * 0.14, 0.4, (rand() - 0.5) * 0.14);
    panOffset.add(appleA);

    const appleB = makeMesh('scale_load_fruit_b', appleGeo, matProduceB);
    appleB.position.set(0.034 * S, panSurfaceLocalY + 0.028 * S, 0.026 * S);
    appleB.rotation.set((rand() - 0.5) * 0.14, 1.8, (rand() - 0.5) * 0.14);
    panOffset.add(appleB);
    appleGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0], [0.011 * S, 0.012 * S], [0.004 * S, 0.026 * S], [-0.008 * S, 0.014 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
    for (const [idx, fx, fz] of [[1, -0.042 * S, 0.016 * S], [2, 0.034 * S, 0.026 * S]]) {
      const leaf = makeMesh(`scale_load_leaf_${idx}`, leafGeo, matLeaf);
      leaf.position.set(fx, panSurfaceLocalY + 0.056 * S, fz);
      leaf.rotation.set(0.45, idx * 1.4, -0.35);
      panOffset.add(leaf);
    }
    leafGeo.dispose();

    const weightGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.006 * S], [0.021 * S, 0.044 * S],
      [0.017 * S, 0.048 * S], [0.007 * S, 0.052 * S], [0.012 * S, 0.062 * S],
      [0.011 * S, 0.068 * S], [0, 0.070 * S]
    ], 18);
    const weightMesh = markNamedPart(makeMesh('scale_brass_weight', weightGeo, matBrass));
    weightMesh.position.set(0.006 * S, panSurfaceLocalY - 0.001 * S, -0.044 * S);
    panOffset.add(weightMesh);
    weightGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', panOffset, [0, panSurfaceLocalY + (hasProduceLoad ? 0.068 * S : 0.002 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.dialCenterY - 0.008 * S, -L.bodyD * 0.48], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_scale_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panOffset, {
    name: 'col_scale_pan',
    type: 'box',
    parentNode: panOffset,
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