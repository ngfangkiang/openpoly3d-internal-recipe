// Asset: retro_popup_toaster | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_popup_toaster',
  name: 'Retro Pop-Up Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interactive_lever', 'pop_up_toast', 'customizable_colorway'],
  sceneTags: ['retro', 'kitchen', 'appliance', 'toaster', 'prop', 'breakfast', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front toast slot carriage anchor for bread slice or pastry pickup',
    slot_2: 'Rear toast slot carriage anchor for second bread slice pickup',
    top_stack: 'Upper chrome deck center for steam VFX or warming rack props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_diner',
      options: ['mint_diner', 'cherry_chrome', 'cream_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'select',
      group: 'structure',
      default: '2_slice',
      options: ['2_slice', '4_slice']
    },
    hasToastSlices: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    toastPopAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Diner 2-Slice',
      values: { colorway: 'mint_diner', accentColor: '', slotCount: '2_slice', hasToastSlices: true, toastPopAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Toaster',
      values: { colorway: 'cream_brass', accentColor: '', slotCount: '2_slice', hasToastSlices: false, toastPopAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand 4-Slice Cherry',
      values: { colorway: 'cherry_chrome', accentColor: '', slotCount: '4_slice', hasToastSlices: true, toastPopAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Toasting Glow',
      values: { colorway: 'cherry_chrome', accentColor: '#FF5A1F', slotCount: '2_slice', hasToastSlices: true, toastPopAmount: 0.1, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide 4-Slice Empty',
      values: { colorway: 'cream_brass', accentColor: '#00E5FF', slotCount: '4_slice', hasToastSlices: false, toastPopAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_drip_coffee_maker',
    'ceramic_breakfast_mug',
    'vintage_kitchen_timer',
    'enamel_butter_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_diner', 'cherry_chrome', 'cream_brass'], 'mint_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = pick(options.slotCount, ['2_slice', '4_slice'], '2_slice');
  const hasToastSlices = options.hasToastSlices !== undefined ? Boolean(options.hasToastSlices) : true;
  const toastPopAmount = clamp(options.toastPopAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, hasToastSlices, toastPopAmount, nightMode, scale: scaleVal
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
    mint_diner:    { enamel: '#6EC4B4', chrome: '#C8D4E0', trim: '#D4A24C', base: '#2F3640', dark: '#1D2228', crust: '#B56A2D', crumb: '#F2C97D', butter: '#FFE47A', coil: '#FF6B2B' },
    cherry_chrome: { enamel: '#C93B4B', chrome: '#CDD8E3', trim: '#E6D6BC', base: '#2B2E36', dark: '#1B1E24', crust: '#A85E24', crumb: '#EFC374', butter: '#FFE270', coil: '#FF5A1F' },
    cream_brass:   { enamel: '#EDE1CC', chrome: '#BCC8D4', trim: '#D4A24C', base: '#3C312B', dark: '#241D1A', crust: '#B86D30', crumb: '#F5D08A', butter: '#FFE885', coil: '#FF8C2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_diner;
  const coilHex = resolveHex(accentColor, pal.coil);

  const S = scaleVal;
  const isFourSlice = slotCount === '4_slice';
  const bodyW = (isFourSlice ? 0.44 : 0.32) * S;
  const bodyH = 0.215 * S;
  const bodyD = 0.205 * S;
  const footH = 0.018 * S;
  const basePlinthH = 0.024 * S;
  const bodyBotY = footH + basePlinthH;
  const bodyTopY = bodyBotY + bodyH;
  const topDeckW = bodyW * 0.86;
  const topDeckD = bodyD * 0.84;
  const topDeckH = 0.016 * S;
  const topDeckY = bodyTopY + 0.004 * S;
  const slotCols = isFourSlice ? 2 : 1;
  const slotW = isFourSlice ? (topDeckW * 0.84 - 0.022 * S) * 0.5 : topDeckW * 0.78;
  const slotD = 0.044 * S;
  const slotSpacingZ = 0.034 * S;
  const slotSpacingX = isFourSlice ? (slotW * 0.5 + 0.011 * S) : 0;
  const leverPivotY = bodyBotY + bodyH * 0.68;
  const leverTrackH = bodyH * 0.46;
  const leverTravel = 0.062 * S;
  const dialY = bodyBotY + bodyH * 0.36;
  const dialZ = bodyD * 0.22;
  const rDialFace = 0.032 * S;
  const rDialKnob = 0.019 * S;
  const rFoot = 0.020 * S;
  const rButton = 0.011 * S;
  const rLed = 0.008 * S;
  const rCord = 0.0055 * S;
  const rCoil = 0.0024 * S;
  const sliceW = slotW - 0.016 * S;
  const sliceH = 0.115 * S;
  const crumbY = footH + basePlinthH * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, isFourSlice, bodyW, bodyH, bodyD, footH, basePlinthH, bodyBotY, bodyTopY,
    topDeckW, topDeckD, topDeckH, topDeckY, slotCols, slotW, slotD,
    slotSpacingZ, slotSpacingX, leverPivotY, leverTrackH, leverTravel,
    dialY, dialZ, rDialFace, rDialKnob, rFoot, rButton, rLed, rCord, rCoil,
    sliceW, sliceH, crumbY, smoothness
  });

  const matEnamel = makeMat('mat_toaster_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.30, metalness: 0.14,
    hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18,
    aoMode: 'warm', aoBottom: 0.84, aoTop: 1.04
  });
  const matChrome = makeMat('mat_toaster_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_toaster_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBase = makeMat('mat_toaster_base', 'secondary_trim', {
    color: pal.base, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matDark = makeMat('mat_toaster_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.05
  });
  const matCrust = makeMat('mat_toast_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cork', aoMode: 'warm'
  });
  const matCrumb = makeMat('mat_toast_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cork', aoMode: 'warm'
  });
  const matButter = makeMat('mat_toast_butter', 'cloth_accent', {
    color: pal.butter, roughness: 0.34, metalness: 0.02
  });
  const matCoilGlow = makeMat('mat_toaster_coil_glow', 'emissive_core', {
    color: coilHex, roughness: 0.18, metalness: 0.35,
    emissive: coilHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: coilHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coilHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_diner;
    const cHex = rHex(applied.accentColor, p.coil);
    if (matByName.mat_toaster_enamel) matByName.mat_toaster_enamel.color.set(p.enamel);
    if (matByName.mat_toaster_chrome) matByName.mat_toaster_chrome.color.set(p.chrome);
    if (matByName.mat_toaster_trim) matByName.mat_toaster_trim.color.set(p.trim);
    if (matByName.mat_toaster_base) matByName.mat_toaster_base.color.set(p.base);
    if (matByName.mat_toaster_dark) matByName.mat_toaster_dark.color.set(p.dark);
    if (matByName.mat_toast_crust) matByName.mat_toast_crust.color.set(p.crust);
    if (matByName.mat_toast_crumb) matByName.mat_toast_crumb.color.set(p.crumb);
    if (matByName.mat_toast_butter) matByName.mat_toast_butter.color.set(p.butter);
    if (matByName.mat_toaster_coil_glow) {
      matByName.mat_toaster_coil_glow.color.set(cHex);
      setDayEmissive(matByName.mat_toaster_coil_glow, cHex, 0.16);
      setNightEmissive(matByName.mat_toaster_coil_glow, cHex, 1.45);
    }
  });

  // 1. Primary Enameled Body, Plinth & Rubber Feet
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, {
    segments: lodSeg(3, 2), smoothness: L.smoothness, taper: 0.92, taperAnchor: 'bottom'
  });
  const bodyMesh = markNamedPart(makeMesh('toaster_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.014 * S, L.basePlinthH, L.bodyD + 0.014 * S, 0.010 * S,
    { segments: lodSeg(2, 1), smoothness: 2.5 }
  ));
  const plinthMesh = markNamedPart(makeMesh('toaster_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.basePlinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.008 * S, 0.012 * S, L.bodyD + 0.008 * S, 0.005 * S,
    { segments: lodSeg(2, 1), smoothness: 2.5 }
  ));
  const beltMesh = makeMesh('toaster_belt_trim', beltGeo, matChrome);
  beltMesh.position.set(0, L.bodyBotY + 0.010 * S, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.82, 0], [L.rFoot * 0.92, L.footH * 0.25],
    [L.rFoot, L.footH], [L.rFoot * 0.95, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`toaster_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Top Chrome Deck, Recessed Toast Slots & Glowing Heating Coils
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.topDeckW, L.topDeckH, L.topDeckD, 0.007 * S,
    { segments: lodSeg(2, 1), smoothness: 2.4 }
  ));
  const topDeckMesh = markNamedPart(makeMesh('toaster_top_deck', topDeckGeo, matChrome));
  topDeckMesh.position.set(0, L.topDeckY, 0);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const slotBayGeo = makeRecessedPanel(L.slotW, 0.052 * S, L.slotD, 0.006 * S, 0.044 * S, 0.003 * S, { upAxis: '+y' });
  const slotLinerGeo = makeRoundedBox(L.slotW - 0.014 * S, 0.008 * S, L.slotD - 0.014 * S, 0.002 * S, 1, 2.5);
  const slotCenters = [];
  const colXs = L.isFourSlice ? [-L.slotSpacingX, L.slotSpacingX] : [0];
  const rowZs = [L.slotSpacingZ, -L.slotSpacingZ];

  let slotIdx = 0;
  for (const cx of colXs) {
    for (const cz of rowZs) {
      slotIdx += 1;
      slotCenters.push({ idx: slotIdx, x: cx, z: cz });

      const bay = makeMesh(`toaster_slot_bay_${slotIdx}`, slotBayGeo, matChrome);
      bay.position.set(cx, L.topDeckY + L.topDeckH * 0.5 - 0.022 * S, cz);
      animGroup.add(bay);

      const liner = makeMesh(`toaster_slot_liner_${slotIdx}`, slotLinerGeo, matDark);
      liner.position.set(cx, L.topDeckY + L.topDeckH * 0.5 - 0.042 * S, cz);
      animGroup.add(liner);

      const coilSpan = (L.slotW - 0.022 * S) * 0.5;
      for (const sideSgn of [-1, 1]) {
        const czWire = cz + sideSgn * (L.slotD * 0.5 - 0.0085 * S);
        const wireY = L.topDeckY - 0.016 * S;
        const wirePts = [
          [cx - coilSpan, wireY, czWire],
          [cx - coilSpan * 0.5, wireY - 0.005 * S, czWire],
          [cx, wireY + 0.004 * S, czWire],
          [cx + coilSpan * 0.5, wireY - 0.005 * S, czWire],
          [cx + coilSpan, wireY, czWire]
        ];
        const coilGeo = makeTaperedTube(wirePts, L.rCoil, lodSeg(12, 8), lodSeg(6, 5));
        const coilMesh = makeMesh(`toaster_coil_${slotIdx}_${sideSgn > 0 ? 'f' : 'b'}`, coilGeo, matCoilGlow, false);
        animGroup.add(coilMesh);
        coilGeo.dispose();
      }
    }
  }
  slotBayGeo.dispose();
  slotLinerGeo.dispose();

  // 3. Front (+Z) & Back (-Z) Retro Chrome Speed-Lines, Badges & Power Jewel
  for (const faceSgn of [1, -1]) {
    const faceTag = faceSgn > 0 ? 'f' : 'b';
    const flankZ = faceSgn * (L.bodyD * 0.5 - 0.002 * S);
    const ribSpecs = [
      [0.68, L.bodyBotY + L.bodyH * 0.24],
      [0.56, L.bodyBotY + L.bodyH * 0.34],
      [0.44, L.bodyBotY + L.bodyH * 0.44]
    ];
    for (const [rIdx, [wRatio, ry]] of ribSpecs.entries()) {
      const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * wRatio, 0.006 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
      const rib = makeMesh(`toaster_rib_${faceTag}_${rIdx + 1}`, ribGeo, matChrome);
      rib.position.set(0, ry, flankZ + faceSgn * 0.003 * S);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const frontBadgeMesh = markNamedPart(makeMesh('toaster_front_badge', badgePlateGeo, matChrome));
  frontBadgeMesh.position.set(0, L.bodyBotY + L.bodyH * 0.68, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(frontBadgeMesh);

  const backPlateMesh = markNamedPart(makeMesh('toaster_back_plate', badgePlateGeo, matChrome));
  backPlateMesh.position.set(0, L.bodyBotY + L.bodyH * 0.66, -(L.bodyD * 0.5 - 0.002 * S));
  animGroup.add(backPlateMesh);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_toaster_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNGLOW', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EST. 1955', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('toaster_front_logo', frontBadgeMesh, matBrandDecal, [0.098 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_toaster_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL RT-55', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V ~ 950W', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('toaster_back_spec', backPlateMesh, matSpecDecal, [0.098 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.007 * S], [L.rLed * 1.1, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(14, 10));
  const ledBezel = makeMesh('toaster_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.bodyW * 0.34, L.bodyBotY + L.bodyH * 0.74, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewelGeo = new THREE.SphereGeometry(L.rLed, lodSeg(12, 8), lodSeg(8, 6));
  const ledJewel = markNamedPart(makeMesh('toaster_power_led', ledJewelGeo, matCoilGlow, false));
  ledJewel.position.set(L.bodyW * 0.34, L.bodyBotY + L.bodyH * 0.74, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(ledJewel);
  ledJewelGeo.dispose();

  // 4. Right Control Panel (+X): Lever Track, Articulated Lever + Toast Carriage, Rotary Dial & Buttons
  const trackGeo = makeRecessedPanel(0.018 * S, L.leverTrackH, 0.026 * S, 0.005 * S, 0.013 * S, 0.0025 * S, { upAxis: '+x' });
  const trackMesh = markNamedPart(makeMesh('toaster_lever_track', trackGeo, matChrome));
  trackMesh.position.set(L.bodyW * 0.5 - 0.004 * S, L.leverPivotY - L.leverTravel * 0.5, -L.bodyD * 0.16);
  animGroup.add(trackMesh);
  trackGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, 0], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.leverTravel, 0] },
    defaultOpenRatio: 1.0 - toastPopAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -(1.0 - toastPopAmount) * L.leverTravel, 0]
  });

  const stalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const stalkMesh = makeMesh('toaster_lever_stalk', stalkGeo, matChrome);
  stalkMesh.position.set(L.bodyW * 0.5 + 0.008 * S, 0, -L.bodyD * 0.16);
  leverOffset.add(stalkMesh);
  stalkGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.044 * S, 0.009 * S, 2, 2.3));
  const handleMesh = markNamedPart(makeMesh('toaster_lever_knob', handleGeo, matTrim));
  handleMesh.position.set(L.bodyW * 0.5 + 0.030 * S, 0, -L.bodyD * 0.16);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const handleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.006 * S, 0.034 * S, 0.003 * S, 1, 2.4));
  const handleCap = makeMesh('toaster_lever_cap', handleCapGeo, matChrome);
  handleCap.position.set(L.bodyW * 0.5 + 0.030 * S, 0.012 * S, -L.bodyD * 0.16);
  leverOffset.add(handleCap);
  handleCapGeo.dispose();

  if (hasToastSlices) {
    const hw = L.sliceW * 0.5;
    const hh = L.sliceH * 0.5;
    const breadPts = [
      [-hw * 0.88, -hh],
      [hw * 0.88, -hh],
      [hw * 0.90, hh * 0.18],
      [hw * 1.00, hh * 0.56],
      [hw * 0.72, hh * 0.96],
      [0, hh * 1.02],
      [-hw * 0.72, hh * 0.96],
      [-hw * 1.00, hh * 0.56],
      [-hw * 0.90, hh * 0.18]
    ];
    const crustGeo = makeBeveledExtrude(breadPts, 0.016 * S, 0.0035 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const crumbPts = breadPts.map(([px, py]) => [px * 0.86, py * 0.86]);
    const crumbGeo = makeBeveledExtrude(crumbPts, 0.024 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const butterGeo = makeRoundedBox(0.028 * S, 0.009 * S, 0.024 * S, 0.003 * S, 2, 2.3);

    const toastLocalY = (L.bodyTopY - 0.042 * S + L.sliceH * 0.5) - L.leverPivotY;

    for (const sc of slotCenters) {
      const crust = markNamedPart(makeMesh(`toast_slice_crust_${sc.idx}`, crustGeo, matCrust));
      crust.position.set(sc.x, toastLocalY, sc.z);
      leverOffset.add(crust);

      const crumb = makeMesh(`toast_slice_crumb_${sc.idx}`, crumbGeo, matCrumb);
      crumb.position.set(sc.x, toastLocalY, sc.z);
      leverOffset.add(crumb);

      if (sc.z > 0) {
        const butter = makeMesh(`toast_butter_${sc.idx}`, butterGeo, matButter);
        butter.position.set(sc.x + 0.008 * S, toastLocalY + hh * 0.96, sc.z);
        butter.rotation.set(0.06, 0.22, -0.09);
        leverOffset.add(butter);
      }
    }
    crustGeo.dispose();
    crumbGeo.dispose();
    butterGeo.dispose();
  }

  // Rotary Browning Dial (+X Control Face)
  const dialFaceGeo = makeLatheProfile([
    [0, 0], [L.rDialFace, 0], [L.rDialFace, 0.007 * S],
    [L.rDialFace * 0.94, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(20, 14));
  const dialFaceMesh = markNamedPart(makeMesh('toaster_dial_plate', dialFaceGeo, matChrome));
  dialFaceMesh.rotation.z = -Math.PI * 0.5;
  dialFaceMesh.position.set(L.bodyW * 0.5 - 0.004 * S, L.dialY, L.dialZ);
  animGroup.add(dialFaceMesh);
  dialFaceGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_toaster_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 1; i <= 6; i += 1) {
      const ang = (-135 + (i - 1) * 54) * (Math.PI / 180) - Math.PI * 0.5;
      const tx = cx + Math.cos(ang) * (w * 0.34);
      const ty = cy + Math.sin(ang) * (h * 0.34);
      ctx2d.fillText(String(i), tx, ty, 32);
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('toaster_dial_scale', dialFaceMesh, matDialDecal, [L.rDialFace * 1.80, L.rDialFace * 1.80], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.bodyW * 0.5 + 0.005 * S, L.dialY, L.dialZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [nightMode ? -0.65 : 0.35, 0, 0] });

  const knobCogPts = makeCogPoints(12, L.rDialKnob, L.rDialKnob * 0.88, 0.52);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobCogPts, 0.016 * S, 0.0025 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const knobMesh = makeMesh('toaster_dial_knob', knobGeo, matTrim);
  knobMesh.position.set(0.008 * S, 0, 0);
  dialOffset.add(knobMesh);
  knobGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, L.rDialKnob * 1.25, 0.002 * S, 1, 2.4));
  const pointerMesh = makeMesh('toaster_dial_pointer', pointerGeo, matChrome);
  pointerMesh.position.set(0.012 * S, L.rDialKnob * 0.35, 0);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0], [L.rButton * 1.25, 0], [L.rButton * 1.25, 0.006 * S],
    [L.rButton, 0.006 * S], [L.rButton, 0.013 * S], [L.rButton * 0.82, 0.015 * S], [0, 0.015 * S]
  ], lodSeg(14, 10));
  for (const [bName, bz, bMat] of [['cancel', L.bodyD * 0.04, matChrome], ['defrost', L.bodyD * 0.24, matTrim]]) {
    const btn = makeMesh(`toaster_btn_${bName}`, btnGeo, bMat);
    btn.rotation.z = -Math.PI * 0.5;
    btn.position.set(L.bodyW * 0.5 - 0.003 * S, L.bodyBotY + L.bodyH * 0.14, bz);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Left End (-X): Articulated Crumb Tray Drawer, Louvers & Power Cord
  const drawerCrumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [-L.bodyW * 0.5, L.crumbY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.085 * S, 0] },
    defaultOpenRatio: 0
  }));
  const drawerOffset = makeOffsetGroup(drawerCrumbPivot, 'drawer_crumb_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const trayFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.basePlinthH * 0.68, L.bodyD * 0.66, 0.003 * S, 1, 2.5));
  const trayFace = makeMesh('toaster_crumb_tray_face', trayFaceGeo, matChrome);
  trayFace.position.set(-0.004 * S, 0, 0);
  drawerOffset.add(trayFace);
  trayFaceGeo.dispose();

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.5));
  const trayPull = makeMesh('toaster_crumb_tray_pull', trayPullGeo, matTrim);
  trayPull.position.set(-0.014 * S, 0, 0);
  drawerOffset.add(trayPull);
  trayPullGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.007 * S, L.bodyD * 0.48, 0.002 * S, 1, 2.5));
  for (let vi = 0; vi < 4; vi += 1) {
    const vent = makeMesh(`toaster_vent_${vi + 1}`, ventGeo, matDark);
    vent.position.set(-(L.bodyW * 0.5 - 0.003 * S), L.bodyBotY + L.bodyH * (0.34 + vi * 0.11), 0);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [L.rCord * 2.1, 0], [L.rCord * 1.8, 0.012 * S], [L.rCord * 1.3, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));
  const grommet = makeMesh('toaster_cord_grommet', grommetGeo, matBase);
  grommet.rotation.z = Math.PI * 0.5;
  grommet.position.set(-(L.bodyW * 0.5 - 0.003 * S), L.bodyBotY + 0.020 * S, -L.bodyD * 0.28);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [-(L.bodyW * 0.5 + 0.012 * S), L.bodyBotY + 0.020 * S, -L.bodyD * 0.28],
    [-(L.bodyW * 0.5 + 0.044 * S), L.bodyBotY * 0.55, -L.bodyD * 0.34],
    [-(L.bodyW * 0.5 + 0.072 * S), L.rCord, -L.bodyD * 0.26],
    [-(L.bodyW * 0.5 + 0.095 * S), L.rCord, -L.bodyD * 0.12]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(16, 10), lodSeg(8, 6));
  const cordMesh = markNamedPart(makeMesh('toaster_power_cord', cordGeo, matBase));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.5));
  const plugMesh = makeMesh('toaster_power_plug', plugGeo, matBase);
  plugMesh.position.set(-(L.bodyW * 0.5 + 0.098 * S), 0.011 * S, -L.bodyD * 0.12 + 0.018 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const prongGeo = makeRoundedBox(0.003 * S, 0.005 * S, 0.014 * S, 0.001 * S, 1, 2.5);
  for (const [pIdx, px, py] of [[1, -0.006, 0.003], [2, 0.006, 0.003], [3, 0, -0.004]]) {
    const prong = makeMesh(`toaster_plug_prong_${pIdx}`, prongGeo, matTrim);
    prong.position.set(-(L.bodyW * 0.5 + 0.098 * S) + px * S, 0.011 * S + py * S, -L.bodyD * 0.12 + 0.038 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  const socketLocalY = (L.bodyTopY + 0.010 * S) - L.leverPivotY;
  addSocket('slot_1', leverOffset, [0, socketLocalY, L.slotSpacingZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', leverOffset, [0, socketLocalY, -L.slotSpacingZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + L.topDeckH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_toaster_body',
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