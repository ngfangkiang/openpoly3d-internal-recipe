// Asset: electric_heating_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'electric_heating_pad',
  name: 'Electric Therapeutic Heating Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['heating_pad', 'wellness', 'ecommerce', 'product', 'electric', 'therapy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout or status tag anchor centered above the heating pad'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_sage',
      options: ['nordic_sage', 'warm_terracotta', 'slate_clinical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.10,
      step: 0.04
    },
    hasWrapStrap: {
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
      label: 'Nordic Sage Therapy Pad',
      values: { colorway: 'nordic_sage', accentColor: '', padWidth: 0.86, hasWrapStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Pad',
      values: { colorway: 'slate_clinical', accentColor: '', padWidth: 0.66, hasWrapStrap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'King Terracotta Wrap Pad',
      values: { colorway: 'warm_terracotta', accentColor: '', padWidth: 1.10, hasWrapStrap: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Glow Mode',
      values: { colorway: 'nordic_sage', accentColor: '#FF9E2C', padWidth: 0.90, hasWrapStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Strapless Lounge Pad',
      values: { colorway: 'warm_terracotta', accentColor: '#FF6B4A', padWidth: 0.98, hasWrapStrap: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'percussion_massage_gun',
    'smart_aromatherapy_diffuser',
    'ergonomic_neck_pillow',
    'digital_infrared_thermometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_sage', 'warm_terracotta', 'slate_clinical'], 'nordic_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.66, 1.10, 0.86);
  const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, padWidth, hasWrapStrap, nightMode, scale: S });

  const PALETTES = {
    nordic_sage:     { fleece: '#7F9A8A', piping: '#485E53', housing: '#F0ECE4', rubber: '#32383F', metal: '#C6CED6', glow: '#FF9E2C', patch: '#3B4D44' },
    warm_terracotta: { fleece: '#C96F53', piping: '#7D3E2D', housing: '#F6EFE6', rubber: '#3A322F', metal: '#D4A24C', glow: '#FF7847', patch: '#5E2D20' },
    slate_clinical:  { fleece: '#5A6D82', piping: '#344150', housing: '#EEF3F8', rubber: '#2B313A', metal: '#B8C4D0', glow: '#00E5FF', patch: '#2A3644' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const padW = padWidth * S;
  const padH = 0.068 * S;
  const padD = 0.56 * S;
  const padX = -0.11 * S;
  const padZ = -0.02 * S;
  const rPipe = 0.014 * S;
  const rCord = 0.0105 * S;
  const ctrlW = 0.165 * S;
  const ctrlH = 0.062 * S;
  const ctrlD = 0.29 * S;
  const ctrlFootH = 0.008 * S;
  const ctrlX = padX + padW * 0.5 + 0.23 * S;
  const ctrlZ = padZ + 0.09 * S;
  const plugX = ctrlX + 0.04 * S;
  const plugZ = padZ - 0.21 * S;

  const L = strictLayout({
    S, padW, padH, padD, padX, padZ, rPipe, rCord,
    ctrlW, ctrlH, ctrlD, ctrlFootH, ctrlX, ctrlZ, plugX, plugZ
  });

  const matFleece = makeMat('mat_pad_fleece', 'cloth_accent', {
    color: pal.fleece, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matPiping = makeMat('mat_pad_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_ctrl_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matScreenGlass = makeMat('mat_ctrl_screen_base', 'secondary_trim', {
    color: '#121820', roughness: 0.12, metalness: 0.10
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_ctrl_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#263445';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 116px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('62°C', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#D6E4F0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HEAT LVL 4 · 60M', w * 0.5, h * 0.68, w - 48);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#25313E';
      ctx2d.fillRect(44 + i * 72, h * 0.80, 56, 22);
    }
  }, {
    width: 512, height: 288, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_pad_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.patch;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFD1';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    for (const wx of [w * 0.36, w * 0.50, w * 0.64]) {
      ctx2d.beginPath();
      ctx2d.moveTo(wx, h * 0.46);
      ctx2d.quadraticCurveTo(wx - 14, h * 0.35, wx, h * 0.24);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F7F2E8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO PAD', w * 0.5, h * 0.72, w - 44);
  }, { width: 384, height: 224, roughness: 0.72, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_sage;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_fleece) matByName.mat_pad_fleece.color.set(p.fleece);
    if (matByName.mat_pad_piping) matByName.mat_pad_piping.color.set(p.piping);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_ctrl_housing) matByName.mat_ctrl_housing.color.set(p.housing);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(g);
      setDayEmissive(matByName.mat_pad_glow, g, 0.32);
      setNightEmissive(matByName.mat_pad_glow, g, 1.55);
    }
    if (matByName.mat_ctrl_screen_decal) {
      setDayEmissive(matByName.mat_ctrl_screen_decal, g, 0.42);
      setNightEmissive(matByName.mat_ctrl_screen_decal, g, 1.45);
    }
  });

  // 1. Main Quilted Plush Heating Pad
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.032 * S, 3, 2.35);
  const padMesh = markNamedPart(makeMesh('heating_pad_body', padGeo, matFleece));
  padMesh.position.set(L.padX, L.padH * 0.5, L.padZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const baffleCount = 4;
  const baffleSpanD = L.padD * 0.76;
  const baffleStepD = baffleSpanD / baffleCount;
  const baffleGeo = makeRoundedBox(L.padW * 0.84, 0.028 * S, baffleStepD * 0.80, 0.013 * S, 2, 2.30);
  for (let i = 0; i < baffleCount; i++) {
    const bz = L.padZ - baffleSpanD * 0.5 + baffleStepD * (i + 0.5);
    const baffle = makeMesh(`pad_quilt_baffle_${i + 1}`, baffleGeo, matFleece);
    baffle.position.set(L.padX, L.padH + 0.002 * S, bz);
    animGroup.add(baffle);
  }
  baffleGeo.dispose();

  const tuftGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < baffleCount - 1; i++) {
    const tz = L.padZ - baffleSpanD * 0.5 + baffleStepD * (i + 1);
    for (const [ti, txFrac] of [[-0.26, -1], [0.26, 1]]) {
      const tuft = makeMesh(`pad_tuft_${i + 1}_${txFrac > 0 ? 'l' : 'r'}`, tuftGeo, matPiping);
      tuft.scale.set(1.0, 0.45, 1.0);
      tuft.position.set(L.padX + L.padW * ti, L.padH + 0.004 * S, tz);
      animGroup.add(tuft);
    }
  }
  tuftGeo.dispose();

  const pxHalf = L.padW * 0.5 - 0.002 * S;
  const pzHalf = L.padD * 0.5 - 0.002 * S;
  const cornerIn = 0.036 * S;
  const pyMid = L.padH * 0.52;
  const pipingPts = [
    [L.padX - pxHalf + cornerIn, pyMid, L.padZ + pzHalf],
    [L.padX + pxHalf - cornerIn, pyMid, L.padZ + pzHalf],
    [L.padX + pxHalf, pyMid, L.padZ + pzHalf - cornerIn],
    [L.padX + pxHalf, pyMid, L.padZ - pzHalf + cornerIn],
    [L.padX + pxHalf - cornerIn, pyMid, L.padZ - pzHalf],
    [L.padX - pxHalf + cornerIn, pyMid, L.padZ - pzHalf],
    [L.padX - pxHalf, pyMid, L.padZ - pzHalf + cornerIn],
    [L.padX - pxHalf, pyMid, L.padZ + pzHalf - cornerIn]
  ];
  const pipingGeo = makeTaperedTube(pipingPts, L.rPipe, 36, 8, { closed: true, profile: 'round' });
  const pipingMesh = markNamedPart(makeMesh('pad_perimeter_piping', pipingGeo, matPiping));
  animGroup.add(pipingMesh);
  pipingGeo.dispose();

  // Brand Patch & Rear Woven Care Tag
  const patchW = 0.145 * S;
  const patchD = 0.085 * S;
  const patchGeo = makeRoundedBox(patchW, 0.012 * S, patchD, 0.004 * S, 2, 2.5);
  const patchMesh = markNamedPart(makeMesh('pad_brand_patch', patchGeo, matPiping));
  patchMesh.position.set(L.padX - L.padW * 0.30, L.padH + 0.014 * S, L.padZ + L.padD * 0.34);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  mountSurfaceDecal('pad_brand_label', patchMesh, matBrandDecal, [patchW * 0.88, patchD * 0.84], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const careTagGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.044 * S, 0.003 * S, 1, 2.4);
  const careTag = markNamedPart(makeMesh('pad_rear_care_tag', careTagGeo, matHousing));
  careTag.position.set(L.padX - L.padW * 0.34, L.padH * 0.50, L.padZ - L.padD * 0.5 - 0.012 * S);
  animGroup.add(careTag);
  careTagGeo.dispose();

  // Optional Elastic Lumbar Wrap Strap (Structure Knob)
  if (hasWrapStrap) {
    const strapW = 0.095 * S;
    const strapThick = 0.012 * S;
    const strapTopY = L.padH + 0.022 * S;
    const strapBotY = 0.006 * S;
    const strapZHalf = L.padD * 0.5 + 0.014 * S;
    const strapPts = [
      [L.padX, strapTopY, L.padZ - strapZHalf * 0.88],
      [L.padX, strapTopY, L.padZ + strapZHalf * 0.88],
      [L.padX, L.padH * 0.55, L.padZ + strapZHalf],
      [L.padX, strapBotY, L.padZ + strapZHalf * 0.88],
      [L.padX, strapBotY, L.padZ - strapZHalf * 0.88],
      [L.padX, L.padH * 0.55, L.padZ - strapZHalf]
    ];
    const strapGeo = makeTaperedTube(strapPts, strapThick * 0.5, 32, 8, {
      closed: true, profile: 'strap', aspect: strapW / strapThick, widthHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('pad_wrap_strap', strapGeo, matPiping));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(strapW + 0.022 * S, 0.016 * S, 0.046 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }));
    const buckleMesh = markNamedPart(makeMesh('pad_strap_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(L.padX, strapTopY + 0.008 * S, L.padZ + L.padD * 0.14);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const velcroGeo = makeRoundedBox(strapW * 0.92, 0.010 * S, 0.075 * S, 0.004 * S, 2, 2.4);
    const velcroTab = makeMesh('pad_strap_velcro_tab', velcroGeo, matRubber);
    velcroTab.position.set(L.padX, strapTopY + 0.006 * S, L.padZ + L.padD * 0.22);
    animGroup.add(velcroTab);
    velcroGeo.dispose();

    const keeperGeo = makeRoundedBox(strapW + 0.016 * S, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    for (const [ki, kz] of [[1, -0.22], [2, 0.02]]) {
      const keeper = makeMesh(`pad_strap_keeper_${ki}`, keeperGeo, matRubber);
      keeper.position.set(L.padX, strapTopY + 0.004 * S, L.padZ + L.padD * kz);
      animGroup.add(keeper);
    }
    keeperGeo.dispose();
  }

  // 2. Quick-Disconnect Pad Coupler & Strain-Relief Plug
  const couplerX = L.padX + L.padW * 0.5 - 0.010 * S;
  const couplerY = L.padH * 0.56;
  const couplerZ = L.padZ + L.padD * 0.24;

  const couplerGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.076 * S, 0.012 * S, 2, roleProfile.smoothness);
  const couplerMesh = markNamedPart(makeMesh('pad_coupler_housing', couplerGeo, matHousing));
  couplerMesh.position.set(couplerX, couplerY, couplerZ);
  animGroup.add(couplerMesh);
  couplerGeo.dispose();

  const heatJewelGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.008 * S, 12);
  const heatJewel = markNamedPart(makeMesh('pad_heat_indicator_jewel', heatJewelGeo, matGlow, false));
  heatJewel.position.set(couplerX - 0.004 * S, couplerY + 0.024 * S, couplerZ);
  animGroup.add(heatJewel);
  heatJewelGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.021 * S, 0.021 * S, 0.018 * S, 14));
  const collarMesh = makeMesh('pad_coupler_collar', collarGeo, matMetal);
  collarMesh.rotation.z = -Math.PI * 0.5;
  collarMesh.position.set(couplerX + 0.036 * S, couplerY, couplerZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bootProfile = [
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.012 * S],
    [0.015 * S, 0.016 * S], [0.016 * S, 0.024 * S],
    [0.013 * S, 0.028 * S], [0.014 * S, 0.036 * S],
    [0.011 * S, 0.044 * S], [0, 0.044 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 12);
  const padBoot = makeMesh('pad_plug_strain_boot', bootGeo, matRubber);
  padBoot.rotation.z = -Math.PI * 0.5;
  padBoot.position.set(couplerX + 0.042 * S, couplerY, couplerZ);
  animGroup.add(padBoot);

  // 3. Handheld Digital Temperature Controller
  const ctrlY = L.ctrlFootH + L.ctrlH * 0.5;
  const ctrlGeo = makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.022 * S, 3, 2.55);
  const ctrlMesh = markNamedPart(makeMesh('digital_controller_body', ctrlGeo, matHousing));
  ctrlMesh.position.set(L.ctrlX, ctrlY, L.ctrlZ);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const ctrlTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW + 0.008 * S, 0.014 * S, L.ctrlD + 0.008 * S, 0.016 * S, 2, 2.55));
  const ctrlTrim = makeMesh('controller_waist_trim', ctrlTrimGeo, matMetal);
  ctrlTrim.position.set(L.ctrlX, ctrlY - 0.004 * S, L.ctrlZ);
  animGroup.add(ctrlTrim);
  ctrlTrimGeo.dispose();

  const footGeo = makeRoundedBox(0.030 * S, L.ctrlFootH + 0.004 * S, 0.030 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`controller_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(L.ctrlX + sx * (L.ctrlW * 0.34), L.ctrlFootH * 0.5 + 0.002 * S, L.ctrlZ + sz * (L.ctrlD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const clipGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const rearClip = makeMesh('controller_rear_clip', clipGeo, matRubber);
  rearClip.position.set(L.ctrlX, ctrlY - 0.006 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.006 * S);
  animGroup.add(rearClip);
  clipGeo.dispose();

  // Recessed LED Display Bay + Screen Plate + 512px Decal
  const screenW = L.ctrlW * 0.78;
  const screenD = L.ctrlD * 0.36;
  const screenZ = L.ctrlZ - L.ctrlD * 0.22;
  const ctrlTopY = L.ctrlFootH + L.ctrlH;

  const bezelGeo = makeRecessedPanel(screenW, 0.016 * S, screenD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const screenBezel = markNamedPart(makeMesh('controller_screen_bezel', bezelGeo, matRubber));
  screenBezel.position.set(L.ctrlX, ctrlTopY + 0.004 * S, screenZ);
  animGroup.add(screenBezel);
  bezelGeo.dispose();

  const screenPlateW = screenW - 0.026 * S;
  const screenPlateD = screenD - 0.026 * S;
  const screenPlateGeo = makeRoundedBox(screenPlateW, 0.006 * S, screenPlateD, 0.002 * S, 1, 2.4);
  const screenPlate = markNamedPart(makeMesh('controller_screen_plate', screenPlateGeo, matScreenGlass));
  screenPlate.position.set(L.ctrlX, ctrlTopY + 0.005 * S, screenZ);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('controller_led_readout', screenPlate, matScreenDecal, [screenPlateW * 0.94, screenPlateD * 0.92], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4 Heat-Level LED Pips
  const pipGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const pipX = L.ctrlX + (i - 1.5) * 0.028 * S;
    const pip = makeMesh(`controller_heat_pip_${i + 1}`, pipGeo, matGlow, false);
    pip.position.set(pipX, ctrlTopY + 0.003 * S, L.ctrlZ + 0.006 * S);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Tactile Buttons (Power, Temp +, Temp -, Timer)
  const powerBtnGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.014 * S, 16);
  const powerBtn = markNamedPart(makeMesh('controller_btn_power', powerBtnGeo, matRubber));
  powerBtn.position.set(L.ctrlX, ctrlTopY + 0.004 * S, L.ctrlZ + 0.056 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const powerLedGeo = new THREE.TorusGeometry(0.013 * S, 0.003 * S, 8, 16);
  const powerLed = makeMesh('controller_btn_power_led', powerLedGeo, matGlow, false);
  powerLed.rotation.x = Math.PI * 0.5;
  powerLed.position.set(L.ctrlX, ctrlTopY + 0.012 * S, L.ctrlZ + 0.056 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  const pillBtnGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.026 * S, 0.006 * S, 2, 2.4);
  for (const [bName, bx, bz] of [
    ['controller_btn_temp_down', -0.044 * S, 0.056 * S],
    ['controller_btn_temp_up', 0.044 * S, 0.056 * S],
    ['controller_btn_timer', 0, 0.102 * S]
  ]) {
    const btn = makeMesh(bName, pillBtnGeo, matPiping);
    btn.position.set(L.ctrlX + bx, ctrlTopY + 0.004 * S, L.ctrlZ + bz);
    animGroup.add(btn);
  }
  pillBtnGeo.dispose();

  // Controller Strain-Relief Boots (In from Pad, Out to AC Plug)
  const ctrlBootIn = makeMesh('controller_boot_in', bootGeo, matRubber);
  ctrlBootIn.rotation.z = Math.PI * 0.5;
  ctrlBootIn.position.set(L.ctrlX - L.ctrlW * 0.5 + 0.006 * S, ctrlY, L.ctrlZ + 0.03 * S);
  animGroup.add(ctrlBootIn);

  const ctrlBootOut = makeMesh('controller_boot_out', bootGeo, matRubber);
  ctrlBootOut.rotation.x = -Math.PI * 0.5;
  ctrlBootOut.position.set(L.ctrlX, ctrlY, L.ctrlZ - L.ctrlD * 0.5 + 0.006 * S);
  animGroup.add(ctrlBootOut);
  bootGeo.dispose();

  // 4. Sweeping Braided Power Cords & Stylized AC Wall Plug
  const cordY = L.rCord + 0.002 * S;
  const cord1Pts = [
    [couplerX + 0.080 * S, couplerY, couplerZ],
    [couplerX + 0.115 * S, cordY + 0.006 * S, couplerZ + 0.03 * S],
    [L.ctrlX - L.ctrlW * 0.5 - 0.075 * S, cordY, L.ctrlZ + 0.08 * S],
    [L.ctrlX - L.ctrlW * 0.5 - 0.036 * S, ctrlY, L.ctrlZ + 0.03 * S]
  ];
  const cord1Geo = makeTaperedTube(cord1Pts, L.rCord, 24, 8, { profile: 'round' });
  const cord1Mesh = markNamedPart(makeMesh('power_cord_pad_to_ctrl', cord1Geo, matRubber));
  animGroup.add(cord1Mesh);
  cord1Geo.dispose();

  const cord2Pts = [
    [L.ctrlX, ctrlY, L.ctrlZ - L.ctrlD * 0.5 - 0.034 * S],
    [L.ctrlX + 0.02 * S, cordY, L.ctrlZ - L.ctrlD * 0.5 - 0.085 * S],
    [L.plugX + 0.06 * S, cordY, L.plugZ + 0.075 * S],
    [L.plugX, 0.024 * S, L.plugZ + 0.035 * S]
  ];
  const cord2Geo = makeTaperedTube(cord2Pts, L.rCord, 24, 8, { profile: 'round' });
  const cord2Mesh = markNamedPart(makeMesh('power_cord_ctrl_to_plug', cord2Geo, matRubber));
  animGroup.add(cord2Mesh);
  cord2Geo.dispose();

  const acPlugH = 0.046 * S;
  const acPlugGeo = makeRoundedBox(0.062 * S, acPlugH, 0.072 * S, 0.012 * S, 2, 2.5);
  const acPlugBody = markNamedPart(makeMesh('ac_wall_plug_body', acPlugGeo, matRubber));
  acPlugBody.position.set(L.plugX, acPlugH * 0.5, L.plugZ);
  animGroup.add(acPlugBody);
  acPlugGeo.dispose();

  const acCollarGeo = makeRoundedBox(0.068 * S, acPlugH + 0.006 * S, 0.016 * S, 0.005 * S, 2, 2.4);
  const acCollar = makeMesh('ac_wall_plug_collar', acCollarGeo, matHousing);
  acCollar.position.set(L.plugX, acPlugH * 0.5, L.plugZ - 0.030 * S);
  animGroup.add(acCollar);
  acCollarGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.016 * S, 0.034 * S, 0.0015 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const prong = makeMesh(`ac_wall_plug_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matMetal);
    prong.position.set(L.plugX + sx * 0.015 * S, acPlugH * 0.5, L.plugZ - 0.052 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [L.padX, L.padH + 0.14 * S, L.padZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_heating_pad_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}