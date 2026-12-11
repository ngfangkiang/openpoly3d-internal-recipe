// Asset: ported_subwoofer_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 18" bass-reflex ported subwoofer cabinet with sculpted lathe driver, recessed slot port, road-case hardware, and detailed Class-D rear amp panel.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'ported_subwoofer_box',
  name: 'Ported Subwoofer Box',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_equipment', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'subwoofer', 'speaker', 'audio', 'studio', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top M20 pole-mount cup and flat deck for satellite PA speakers or stacked cabinets',
    tabletop_center: 'Center of top cabinet deck for studio monitors, mixers, or stage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_obsidian',
      options: ['touring_obsidian', 'studio_walnut', 'neon_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.86,
      step: 0.04
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasPoleMountAndHandles: {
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
      label: 'Touring 18" Stage Sub',
      values: { colorway: 'touring_obsidian', accentColor: '', cabinetWidth: 0.64, hasProtectiveGrille: false, hasPoleMountAndHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Walnut Sub',
      values: { colorway: 'studio_walnut', accentColor: '', cabinetWidth: 0.50, hasProtectiveGrille: false, hasPoleMountAndHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Armored Festival Bass Bin',
      values: { colorway: 'touring_obsidian', accentColor: '', cabinetWidth: 0.86, hasProtectiveGrille: true, hasPoleMountAndHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Club Night Sub',
      values: { colorway: 'neon_club', accentColor: '#00E5FF', cabinetWidth: 0.68, hasProtectiveGrille: false, hasPoleMountAndHandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Grilled Studio Cabinet',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', cabinetWidth: 0.74, hasProtectiveGrille: true, hasPoleMountAndHandles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'dj_mixer_console',
    'studio_boom_mic_stand',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_obsidian', 'studio_walnut', 'neon_club'], 'touring_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.50, 0.86, 0.64);
  const hasProtectiveGrille = Boolean(options.hasProtectiveGrille);
  const hasPoleMountAndHandles = options.hasPoleMountAndHandles !== undefined ? Boolean(options.hasPoleMountAndHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasProtectiveGrille, hasPoleMountAndHandles, nightMode, scale: scaleVal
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
    touring_obsidian: {
      cabinet: '#2C313A',
      baffle: '#1E2229',
      cone: '#383E4A',
      surround: '#252930',
      dustCap: '#2F3540',
      metal: '#6A7382',
      accentMetal: '#D4A24C',
      led: '#00E5FF'
    },
    studio_walnut: {
      cabinet: '#7A4E2D',
      baffle: '#272422',
      cone: '#3D3733',
      surround: '#221F1D',
      dustCap: '#302B27',
      metal: '#5A616C',
      accentMetal: '#E0AC52',
      led: '#FF9E2C'
    },
    neon_club: {
      cabinet: '#252836',
      baffle: '#181A24',
      cone: '#32384C',
      surround: '#1E202B',
      dustCap: '#2A2F42',
      metal: '#7D889C',
      accentMetal: '#C93B6B',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.70 * S;
  const cabD = 0.60 * S;
  const footH = 0.036 * S;
  const cabBotY = footH;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const baffleBorder = 0.042 * S;
  const baffleRecess = 0.036 * S;
  const frontZ = cabD * 0.5;
  const rearZ = -cabD * 0.5;
  const baffleFaceZ = frontZ - baffleRecess;
  const portH = 0.102 * S;
  const portW = cabW - baffleBorder * 2 - 0.036 * S;
  const portCenterY = cabBotY + baffleBorder + 0.012 * S + portH * 0.5;
  const upperBaffleBotY = portCenterY + portH * 0.5 + 0.022 * S;
  const upperBaffleTopY = cabTopY - baffleBorder - 0.022 * S;
  const rWoofer = Math.min((cabW - baffleBorder * 2) * 0.42, (upperBaffleTopY - upperBaffleBotY) * 0.45);
  const wooferCenterY = (upperBaffleBotY + upperBaffleTopY) * 0.5;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabBotY, cabCenterY, cabTopY,
    baffleBorder, baffleRecess, frontZ, rearZ, baffleFaceZ,
    portH, portW, portCenterY, rWoofer, wooferCenterY,
    smooth: roleProfile.smoothness || 2.45
  });

  const matCabinet = makeMat('mat_sub_cabinet', colorway === 'studio_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet,
    roughness: colorway === 'studio_walnut' ? 0.74 : 0.82,
    metalness: 0.03,
    microKind: colorway === 'studio_walnut' ? 'wood' : 'rubber',
    weathering: 'subtle'
  });
  const matBaffle = makeMat('mat_sub_baffle', 'secondary_trim', {
    color: pal.baffle,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matCone = makeMat('mat_sub_cone', 'secondary_trim', {
    color: pal.cone,
    roughness: 0.58,
    metalness: 0.10,
    microKind: 'carbon_weave'
  });
  const matSurround = makeMat('mat_sub_surround', 'secondary_trim', {
    color: pal.surround,
    roughness: 0.70,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matDustCap = makeMat('mat_sub_dustcap', 'primary_surface', {
    color: pal.dustCap,
    roughness: 0.36,
    metalness: 0.14
  });
  const matMetal = makeMat('mat_sub_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matAccentMetal = makeMat('mat_sub_accent_metal', 'metal_hardware', {
    color: pal.accentMetal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_sub_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sub_cabinet) matByName.mat_sub_cabinet.color.set(p.cabinet);
    if (matByName.mat_sub_baffle) matByName.mat_sub_baffle.color.set(p.baffle);
    if (matByName.mat_sub_cone) matByName.mat_sub_cone.color.set(p.cone);
    if (matByName.mat_sub_surround) matByName.mat_sub_surround.color.set(p.surround);
    if (matByName.mat_sub_dustcap) matByName.mat_sub_dustcap.color.set(p.dustCap);
    if (matByName.mat_sub_metal) matByName.mat_sub_metal.color.set(p.metal);
    if (matByName.mat_sub_accent_metal) matByName.mat_sub_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_sub_led) {
      matByName.mat_sub_led.color.set(gHex);
      setDayEmissive(matByName.mat_sub_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sub_led, gHex, 1.45);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.baffleBorder, L.baffleRecess, 0.016 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sub_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const bafflePlateGeo = makeRoundedBox(L.cabW - L.baffleBorder * 2 - 0.008 * S, L.cabH - L.baffleBorder * 2 - 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const bafflePlate = markNamedPart(makeMesh('sub_baffle_plate', bafflePlateGeo, matBaffle));
  bafflePlate.position.set(0, L.cabCenterY, L.baffleFaceZ + 0.002 * S);
  animGroup.add(bafflePlate);
  bafflePlateGeo.dispose();

  const portDepth = 0.088 * S;
  const portGeo = makeRecessedPanel(L.portW, L.portH, portDepth, 0.014 * S, 0.074 * S, 0.006 * S, { upAxis: '+z' });
  const portMesh = markNamedPart(makeMesh('sub_bass_reflex_port', portGeo, matBaffle));
  portMesh.position.set(0, L.portCenterY, L.baffleFaceZ - portDepth * 0.5 + 0.024 * S);
  animGroup.add(portMesh);
  portGeo.dispose();

  const portTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.016 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const portTrimTop = makeMesh('sub_port_trim_top', portTrimGeo, matMetal);
  portTrimTop.position.set(0, L.portCenterY + L.portH * 0.5 + 0.004 * S, L.baffleFaceZ + 0.022 * S);
  const portTrimBot = makeMesh('sub_port_trim_bot', portTrimGeo, matMetal);
  portTrimBot.position.set(0, L.portCenterY - L.portH * 0.5 - 0.004 * S, L.baffleFaceZ + 0.022 * S);
  animGroup.add(portTrimTop, portTrimBot);
  portTrimGeo.dispose();

  const portFinGeo = makeRoundedBox(0.012 * S, L.portH - 0.026 * S, 0.056 * S, 0.004 * S, 1, 2.5);
  for (const [fIdx, fx] of [-L.portW * 0.24, L.portW * 0.24].entries()) {
    const fin = makeMesh(`sub_port_brace_fin_${fIdx + 1}`, portFinGeo, matMetal);
    fin.position.set(fx, L.portCenterY, L.baffleFaceZ - 0.010 * S);
    animGroup.add(fin);
  }
  portFinGeo.dispose();

  const segDriver = lodSeg(24, 14);
  const rBasketOuter = L.rWoofer * 1.07;
  const rBasketInner = L.rWoofer * 0.94;
  const basketGeo = makeLatheProfile([
    [rBasketInner, -0.006 * S],
    [rBasketOuter, -0.006 * S],
    [rBasketOuter, 0.018 * S],
    [rBasketOuter - 0.008 * S, 0.024 * S],
    [rBasketInner + 0.006 * S, 0.024 * S],
    [rBasketInner, 0.012 * S],
    [rBasketInner, -0.006 * S]
  ], segDriver);
  const basketMesh = markNamedPart(makeMesh('sub_woofer_basket_ring', basketGeo, matMetal));
  basketMesh.rotation.x = Math.PI * 0.5;
  basketMesh.position.set(0, L.wooferCenterY, L.baffleFaceZ + 0.006 * S);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const rSurOut = L.rWoofer * 0.95;
  const rSurMid = L.rWoofer * 0.855;
  const rSurIn = L.rWoofer * 0.76;
  const surroundGeo = makeLatheProfile([
    [rSurIn, 0.002 * S],
    [rSurIn + (rSurMid - rSurIn) * 0.35, 0.020 * S],
    [rSurMid, 0.028 * S],
    [rSurOut - (rSurOut - rSurMid) * 0.35, 0.020 * S],
    [rSurOut, 0.006 * S],
    [rSurOut, -0.004 * S],
    [rSurIn, -0.004 * S],
    [rSurIn, 0.002 * S]
  ], segDriver);
  const surroundMesh = markNamedPart(makeMesh('sub_woofer_surround', surroundGeo, matSurround));
  surroundMesh.rotation.x = Math.PI * 0.5;
  surroundMesh.position.set(0, L.wooferCenterY, L.baffleFaceZ + 0.008 * S);
  animGroup.add(surroundMesh);
  surroundGeo.dispose();

  const rConeOuter = L.rWoofer * 0.77;
  const rConeMid = L.rWoofer * 0.52;
  const rConeInner = L.rWoofer * 0.28;
  const coneGeo = makeLatheProfile([
    [0, -0.044 * S],
    [rConeInner, -0.036 * S],
    [rConeMid, -0.018 * S],
    [rConeMid + 0.012 * S, -0.012 * S],
    [rConeOuter, 0.006 * S],
    [rConeOuter, -0.004 * S],
    [rConeInner, -0.044 * S],
    [0, -0.044 * S]
  ], segDriver);
  const coneMesh = markNamedPart(makeMesh('sub_woofer_cone', coneGeo, matCone));
  coneMesh.rotation.x = Math.PI * 0.5;
  coneMesh.position.set(0, L.wooferCenterY, L.baffleFaceZ + 0.010 * S);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const rDust = L.rWoofer * 0.30;
  const dustGeo = makeLatheProfile([
    [0, -0.038 * S],
    [rDust, -0.034 * S],
    [rDust * 0.88, -0.016 * S],
    [rDust * 0.56, -0.002 * S],
    [rDust * 0.24, 0.005 * S],
    [0, 0.007 * S]
  ], segDriver);
  const dustMesh = markNamedPart(makeMesh('sub_woofer_dustcap', dustGeo, matDustCap));
  dustMesh.rotation.x = Math.PI * 0.5;
  dustMesh.position.set(0, L.wooferCenterY, L.baffleFaceZ + 0.014 * S);
  animGroup.add(dustMesh);
  dustGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rWoofer * 1.01, 0.0055 * S, 8, segDriver);
  const ledRing = markNamedPart(makeMesh('sub_woofer_led_ring', ledRingGeo, matLed, false));
  ledRing.position.set(0, L.wooferCenterY, L.baffleFaceZ + 0.028 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const rBoltRing = L.rWoofer * 1.015;
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`sub_woofer_bolt_${i + 1}`, boltGeo, matAccentMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(Math.cos(ang) * rBoltRing, L.wooferCenterY + Math.sin(ang) * rBoltRing, L.baffleFaceZ + 0.028 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const statusLed = markNamedPart(makeMesh('sub_front_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(-L.cabW * 0.34, L.cabTopY - L.baffleBorder * 0.5, L.frontZ + 0.004 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('sub_front_brand_badge', badgeGeo, matAccentMetal));
  badgeMesh.position.set(L.cabW * 0.30, L.cabTopY - L.baffleBorder * 0.5, L.frontZ + 0.005 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_sub_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC52';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D SUB-18', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('sub_front_badge_logo', badgeMesh, matBadgeDecal, [0.105 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (hasProtectiveGrille) {
    const grilleW = L.rWoofer * 2.24;
    const grilleH = L.rWoofer * 2.24;
    const grilleZ = L.frontZ + 0.014 * S;
    const grilleFrameGeo = makeRecessedPanel(grilleW, grilleH, 0.020 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '+z', omitBack: true });
    const grilleFrame = markNamedPart(makeMesh('sub_grille_frame', grilleFrameGeo, matMetal));
    grilleFrame.position.set(0, L.wooferCenterY, grilleZ);
    animGroup.add(grilleFrame);
    grilleFrameGeo.dispose();

    const barGeo = makeRoundedBox(grilleW - 0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6);
    for (let bi = -2; bi <= 2; bi++) {
      const bar = makeMesh(`sub_grille_bar_${bi + 3}`, barGeo, matMetal);
      bar.position.set(0, L.wooferCenterY + bi * (grilleH * 0.165), grilleZ + 0.003 * S);
      animGroup.add(bar);
    }
    barGeo.dispose();

    const hexPts = [];
    const rHex = 0.044 * S;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
    }
    const hexMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const hexMedallion = markNamedPart(makeMesh('sub_grille_medallion', hexMedallionGeo, matAccentMetal));
    hexMedallion.position.set(0, L.wooferCenterY, grilleZ + 0.010 * S);
    animGroup.add(hexMedallion);
    hexMedallionGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const px = sx * (grilleW * 0.5 - 0.016 * S);
        const py = L.wooferCenterY + sy * (grilleH * 0.5 - 0.016 * S);
        makeStrutBetween(`sub_grille_standoff_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, [px, py, L.baffleFaceZ], [px, py, grilleZ], 0.009 * S, matAccentMetal, { parent: animGroup, embed: 0.008 * S });
      }
    }
  }

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.042 * S, L.footH * 0.45],
    [0.046 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0.039 * S, L.footH * 0.25],
    [0.045 * S, L.footH * 0.25],
    [0.046 * S, L.footH * 0.65],
    [0.041 * S, L.footH * 0.65],
    [0.039 * S, L.footH * 0.25]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.085 * S);
      const fz = sz * (L.cabD * 0.5 - 0.085 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sub_foot_${tag}`, footGeo, matSurround);
      foot.position.set(fx, 0, fz);
      const ring = makeMesh(`sub_foot_collar_${tag}`, footRingGeo, matAccentMetal);
      ring.position.set(fx, 0, fz);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  if (hasPoleMountAndHandles) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.086 * S, 0.086 * S, 0.014 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const cx = sx * (L.cabW * 0.5 - 0.030 * S);
          const cy = L.cabCenterY + sy * (L.cabH * 0.5 - 0.030 * S);
          const cz = sz * (L.cabD * 0.5 - 0.030 * S);
          const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
          const corner = makeMesh(`sub_corner_bumper_${tag}`, cornerGeo, matMetal);
          corner.position.set(cx, cy, cz);
          animGroup.add(corner);
        }
      }
    }
    cornerGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const handleGeo = makeRecessedPanel(0.028 * S, 0.145 * S, 0.195 * S, 0.020 * S, 0.020 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
      const handlePocket = markNamedPart(makeMesh(`sub_side_handle_${sideTag}`, handleGeo, matMetal));
      handlePocket.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY + 0.04 * S, 0);
      animGroup.add(handlePocket);
      handleGeo.dispose();

      makeStrutBetween(
        `sub_handle_grip_${sideTag}`,
        [sx * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY + 0.04 * S, -0.072 * S],
        [sx * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY + 0.04 * S, 0.072 * S],
        0.012 * S,
        matSurround,
        { parent: animGroup, embed: 0.010 * S }
      );
    }

    const cupGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.024 * S, -0.028 * S],
      [0.024 * S, 0.008 * S],
      [0.068 * S, 0.008 * S],
      [0.074 * S, 0.014 * S],
      [0.068 * S, 0.016 * S],
      [0.032 * S, 0.016 * S],
      [0.028 * S, -0.022 * S],
      [0, -0.022 * S]
    ], 16);
    const poleCup = markNamedPart(makeMesh('sub_top_pole_cup', cupGeo, matMetal));
    poleCup.position.set(0, L.cabTopY, 0);
    animGroup.add(poleCup);
    cupGeo.dispose();
  }

  const topPadGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.088 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`sub_top_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topPadGeo, matSurround);
      pad.position.set(sx * (L.cabW * 0.5 - 0.115 * S), L.cabTopY + 0.005 * S, sz * (L.cabD * 0.5 - 0.115 * S));
      animGroup.add(pad);
    }
  }
  topPadGeo.dispose();

  const ampW = L.cabW * 0.62;
  const ampH = L.cabH * 0.66;
  const ampGeo = makeRecessedPanel(ampW, ampH, 0.026 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const ampPlate = markNamedPart(makeMesh('sub_rear_amp_plate', ampGeo, matMetal));
  ampPlate.position.set(0, L.cabCenterY, L.rearZ - 0.004 * S);
  animGroup.add(ampPlate);
  ampGeo.dispose();

  const finGeo = makeRoundedBox(0.008 * S, ampH * 0.42, 0.024 * S, 0.002 * S, 1, 2.8);
  const finCount = 6;
  for (let fi = 0; fi < finCount; fi++) {
    const u = (fi / (finCount - 1)) - 0.5;
    const fin = makeMesh(`sub_rear_heatsink_${fi + 1}`, finGeo, matBaffle);
    fin.position.set(u * (ampW * 0.66), L.cabCenterY + ampH * 0.21, L.rearZ - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.016 * S, 0.020 * S],
    [0.013 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  for (const [ki, kx] of [-ampW * 0.22, -ampW * 0.04].entries()) {
    const knob = makeMesh(`sub_rear_dsp_knob_${ki + 1}`, knobGeo, matAccentMetal);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, L.cabCenterY - ampH * 0.14, L.rearZ - 0.012 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const xlrGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.010 * S, 0.012 * S],
    [0.010 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  for (const [xi, xx] of [ampW * 0.14, ampW * 0.28].entries()) {
    const xlr = makeMesh(`sub_rear_xlr_jack_${xi + 1}`, xlrGeo, matSurround);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(xx, L.cabCenterY - ampH * 0.14, L.rearZ - 0.012 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const rearLedGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const rearLed = makeMesh('sub_rear_power_led', rearLedGeo, matLed, false);
  rearLed.position.set(-ampW * 0.22, L.cabCenterY - ampH * 0.30, L.rearZ - 0.014 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_sub_rear_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7382';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E0AC52';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-D 2400W DSP SUB', w * 0.5, 48, w - 40);
    ctx2d.fillStyle = '#C8D0DC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GAIN   LPF Hz   XLR IN   THRU', w * 0.5, 92, w - 40);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.20, transparent: false });
  mountSurfaceDecal('sub_rear_spec_decal', ampPlate, matRearDecal, [ampW * 0.78, ampH * 0.18], {
    face: '-z',
    offsetUV: [0, -ampH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_subwoofer_cabinet',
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