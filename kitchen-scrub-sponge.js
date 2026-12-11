// Asset: kitchen_scrub_sponge | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-layer contoured cellulose scrub sponge with abrasive scour pad, soap suds, and optional draining caddy.
// Rig: handheld_showcase (core_pivot + ring_1_pivot idleMotion), socket: label_anchor.

export const meta = {
  id: 'kitchen_scrub_sponge',
  name: 'Kitchen Scrub Sponge',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_counter', 'customizable_colorway'],
  sceneTags: ['kitchen', 'sponge', 'cleaning', 'ecommerce', 'product', 'soap', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above sponge top center for floating product callout tags or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow_green',
      options: ['classic_yellow_green', 'ocean_mint', 'berry_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasDrainCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bubbleCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 10,
      step: 2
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kitchen Sponge',
      values: { colorway: 'classic_yellow_green', accentColor: '', spongeThickness: 0.34, hasDrainCaddy: true, bubbleCount: 6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Dry Sponge',
      values: { colorway: 'ocean_mint', accentColor: '', spongeThickness: 0.26, hasDrainCaddy: false, bubbleCount: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extra-Thick Sudsy Set',
      values: { colorway: 'classic_yellow_green', accentColor: '', spongeThickness: 0.44, hasDrainCaddy: true, bubbleCount: 10, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Freshness Showcase',
      values: { colorway: 'ocean_mint', accentColor: '#00E5FF', spongeThickness: 0.36, hasDrainCaddy: true, bubbleCount: 8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Countertop Sponge',
      values: { colorway: 'berry_coral', accentColor: '#FF9E2C', spongeThickness: 0.32, hasDrainCaddy: false, bubbleCount: 4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dish_soap_dispenser',
    'wooden_dish_brush',
    'stainless_sink_caddy',
    'folded_microfiber_cloth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow_green', 'ocean_mint', 'berry_coral'], 'classic_yellow_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeThickness = clamp(options.spongeThickness, 0.26, 0.44, 0.34);
  const hasDrainCaddy = options.hasDrainCaddy !== undefined ? Boolean(options.hasDrainCaddy) : true;
  const bubbleCount = clampInt(options.bubbleCount, 0, 10, 6);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeThickness, hasDrainCaddy, bubbleCount, nightMode, scale: S
  });

  const PALETTES = {
    classic_yellow_green: {
      foam: '#F6C945',
      pore: '#C98E24',
      scour: '#2D7D4E',
      seam: '#6A4E1E',
      caddy: '#FFF6E5',
      metal: '#B8C4D0',
      rubber: '#3A414A',
      bubble: '#D8F4FF',
      glow: '#00E5FF'
    },
    ocean_mint: {
      foam: '#7FD8BE',
      pore: '#4CA88E',
      scour: '#255D8A',
      seam: '#1E4666',
      caddy: '#EEF5FB',
      metal: '#C2CEDB',
      rubber: '#2F3640',
      bubble: '#E0F7FF',
      glow: '#00E5FF'
    },
    berry_coral: {
      foam: '#FF8A80',
      pore: '#D45A52',
      scour: '#6D3B5E',
      seam: '#4D2642',
      caddy: '#FFF3EC',
      metal: '#D4A24C',
      rubber: '#3D353C',
      bubble: '#FFE8F0',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = hasDrainCaddy ? 0.028 * S : 0;
  const caddyH = hasDrainCaddy ? 0.145 * S : 0;
  const drainBarH = hasDrainCaddy ? 0.022 * S : 0;
  const spongeBaseY = hasDrainCaddy ? footH + caddyH * 0.62 + drainBarH : 0;
  const foamH = spongeThickness * 0.72 * S;
  const scourH = spongeThickness * 0.28 * S;
  const spongeW = 0.84 * S;
  const spongeD = 0.52 * S;
  const caddyW = 1.06 * S;
  const caddyD = 0.72 * S;

  const L = strictLayout({
    S,
    footH,
    caddyH,
    drainBarH,
    spongeBaseY,
    foamH,
    scourH,
    spongeW,
    spongeD,
    caddyW,
    caddyD,
    spongeTopY: spongeBaseY + foamH + scourH - 0.008 * S,
    hasDrainCaddy,
    bubbleCount
  });

  const matFoam = makeMat('mat_sponge_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.84, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matPore = makeMat('mat_sponge_pore', 'secondary_trim', {
    color: pal.pore, roughness: 0.88, metalness: 0.0
  });
  const matScour = makeMat('mat_sponge_scour', 'cloth_accent', {
    color: pal.scour, roughness: 0.92, metalness: 0.0, microKind: 'woven_basket'
  });
  const matSeam = makeMat('mat_sponge_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.76, metalness: 0.02
  });
  const matCaddy = makeMat('mat_caddy_ceramic', 'primary_surface', {
    color: pal.caddy, roughness: 0.26, metalness: 0.04, hdrClearcoat: 0.75
  });
  const matMetal = makeMat('mat_caddy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_suds_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sponge_foam) matByName.mat_sponge_foam.color.set(p.foam);
    if (matByName.mat_sponge_pore) matByName.mat_sponge_pore.color.set(p.pore);
    if (matByName.mat_sponge_scour) matByName.mat_sponge_scour.color.set(p.scour);
    if (matByName.mat_sponge_seam) matByName.mat_sponge_seam.color.set(p.seam);
    if (matByName.mat_caddy_ceramic) matByName.mat_caddy_ceramic.color.set(p.caddy);
    if (matByName.mat_caddy_metal) matByName.mat_caddy_metal.color.set(p.metal);
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_soap_bubble) matByName.mat_soap_bubble.color.set(p.bubble);
    if (matByName.mat_suds_glow) {
      matByName.mat_suds_glow.color.set(gHex);
      setDayEmissive(matByName.mat_suds_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_suds_glow, gHex, 1.40);
    }
    if (matByName.mat_caddy_plaque_decal) {
      setDayEmissive(matByName.mat_caddy_plaque_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_caddy_plaque_decal, gHex, 1.15);
    }
  });

  const makeContourPts = (hw, hd, waistRatio) => [
    [-hw * 0.88, -hd],
    [0, -hd * waistRatio],
    [hw * 0.88, -hd],
    [hw, -hd * 0.62],
    [hw, hd * 0.62],
    [hw * 0.88, hd],
    [0, hd * waistRatio],
    [-hw * 0.88, hd],
    [-hw, hd * 0.62],
    [-hw, -hd * 0.62]
  ];

  const foamPts = makeContourPts(L.spongeW * 0.5, L.spongeD * 0.5, 0.86);
  const foamGeo = makeBeveledExtrude(foamPts, L.foamH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.055 * S, cornerSegments: 4, bevelSegments: 2
  });
  const foamMesh = markNamedPart(makeMesh('sponge_foam_body', foamGeo, matFoam));
  foamMesh.position.set(0, L.spongeBaseY + L.foamH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const seamPts = makeContourPts(L.spongeW * 0.488, L.spongeD * 0.486, 0.86);
  const seamGeo = makeBeveledExtrude(seamPts, 0.020 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.050 * S, cornerSegments: 4, bevelSegments: 1
  });
  const seamMesh = markNamedPart(makeMesh('sponge_bond_seam', seamGeo, matSeam));
  seamMesh.position.set(0, L.spongeBaseY + L.foamH - 0.004 * S, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const scourPts = makeContourPts(L.spongeW * 0.482, L.spongeD * 0.480, 0.86);
  const scourGeo = makeBeveledExtrude(scourPts, L.scourH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.048 * S, cornerSegments: 4, bevelSegments: 2
  });
  const scourMesh = markNamedPart(makeMesh('sponge_scour_pad', scourGeo, matScour));
  scourMesh.position.set(0, L.spongeBaseY + L.foamH + L.scourH * 0.5 - 0.008 * S, 0);
  animGroup.add(scourMesh);
  scourGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const zOff = (-0.135 + i * 0.090) * S;
    const ridgePts = [
      [-L.spongeW * 0.36, L.spongeTopY + 0.003 * S, zOff - 0.012 * S],
      [-L.spongeW * 0.12, L.spongeTopY + 0.006 * S, zOff + 0.014 * S],
      [L.spongeW * 0.12, L.spongeTopY + 0.006 * S, zOff - 0.014 * S],
      [L.spongeW * 0.36, L.spongeTopY + 0.003 * S, zOff + 0.012 * S]
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, 0.012 * S, 12, 6, { profile: 'd_trim', aspect: 0.72 });
    const ridge = makeMesh(`sponge_scour_ridge_${i + 1}`, ridgeGeo, matScour);
    animGroup.add(ridge);
    ridgeGeo.dispose();
  }

  const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.14 * S, 0.008 * S, 2, roleProfile.smoothness));
  const gripPad = markNamedPart(makeMesh('sponge_top_brand_pad', gripPadGeo, matSeam));
  gripPad.position.set(-L.spongeW * 0.25, L.spongeTopY + 0.002 * S, 0);
  animGroup.add(gripPad);
  gripPadGeo.dispose();

  const loopPts = [
    [-L.spongeW * 0.42, L.spongeBaseY + L.foamH * 0.72, -L.spongeD * 0.36],
    [-L.spongeW * 0.52, L.spongeBaseY + L.foamH * 0.80, -L.spongeD * 0.52],
    [-L.spongeW * 0.44, L.spongeBaseY + L.foamH * 0.86, -L.spongeD * 0.62],
    [-L.spongeW * 0.34, L.spongeBaseY + L.foamH * 0.76, -L.spongeD * 0.48],
    [-L.spongeW * 0.38, L.spongeBaseY + L.foamH * 0.70, -L.spongeD * 0.36]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 1.5, widthHint: [0, 1, 0] });
  const loopMesh = markNamedPart(makeMesh('sponge_hang_loop', loopGeo, matSeam));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  const claspGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.046 * S, 0.012 * S, 2, roleProfile.smoothness);
  const clasp = makeMesh('sponge_loop_clasp', claspGeo, matMetal);
  clasp.position.set(-L.spongeW * 0.40, L.spongeBaseY + L.foamH * 0.72, -L.spongeD * 0.41);
  clasp.rotation.y = 0.52;
  animGroup.add(clasp);
  claspGeo.dispose();

  const poreGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.48, seed: 11 });
  const frontBackPores = [
    [-0.28, 0.34, 1.15], [-0.10, 0.62, 0.90], [0.11, 0.38, 1.05], [0.29, 0.58, 0.85]
  ];
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [pi, [pxFrac, pyFrac, sc]] of frontBackPores.entries()) {
      const px = pxFrac * L.spongeW;
      const zWaist = L.spongeD * 0.5 * (0.86 + 0.14 * Math.min(1, Math.abs(pxFrac) * 2.6));
      const pore = makeMesh(`sponge_pore_${faceTag}_${pi + 1}`, poreGeo, matPore, false);
      pore.position.set(px, L.spongeBaseY + L.foamH * pyFrac, sz * (zWaist - 0.004 * S));
      pore.scale.setScalar(sc);
      pore.rotation.set(0, 0, (rand() - 0.5) * 0.35);
      animGroup.add(pore);
    }
  }
  const sidePores = [
    [-0.14, 0.36, 1.05], [0.02, 0.62, 0.92], [0.15, 0.42, 1.10]
  ];
  for (const sx of [1, -1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [pi, [pzFrac, pyFrac, sc]] of sidePores.entries()) {
      const pore = makeMesh(`sponge_pore_${sideTag}_${pi + 1}`, poreGeo, matPore, false);
      pore.position.set(sx * (L.spongeW * 0.5 - 0.004 * S), L.spongeBaseY + L.foamH * pyFrac, pzFrac * L.spongeD);
      pore.rotation.set((rand() - 0.5) * 0.3, Math.PI * 0.5, 0);
      pore.scale.setScalar(sc);
      animGroup.add(pore);
    }
  }
  poreGeo.dispose();

  if (L.hasDrainCaddy) {
    const caddyBaseGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.068 * S, L.caddyH * 0.54, 0.022 * S, { upAxis: '+y' });
    const caddyBase = markNamedPart(makeMesh('caddy_base', caddyBaseGeo, matCaddy));
    caddyBase.position.set(0, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyBase);
    caddyBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.caddyW * 0.39), L.footH * 0.5, sz * (L.caddyD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.drainBarH, L.caddyD * 0.72, 0.009 * S, 2, roleProfile.smoothness));
    for (let bi = 0; bi < 5; bi++) {
      const bx = (-0.34 + bi * 0.17) * S;
      const bar = makeMesh(`caddy_drain_bar_${bi + 1}`, barGeo, matMetal);
      bar.position.set(bx, L.footH + L.caddyH * 0.54 + L.drainBarH * 0.5, 0);
      animGroup.add(bar);
    }
    barGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.052 * S, 0.075 * S, 0.014 * S, 2, roleProfile.smoothness));
    const rearSpout = markNamedPart(makeMesh('caddy_rear_spout', spoutGeo, matMetal));
    rearSpout.position.set(0, L.footH + L.caddyH * 0.52, -L.caddyD * 0.5 - 0.018 * S);
    animGroup.add(rearSpout);
    spoutGeo.dispose();

    const rearRecessGeo = makeRecessedPanel(0.36 * S, 0.072 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S);
    const rearRecess = makeMesh('caddy_rear_vent', rearRecessGeo, matRubber);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.footH + L.caddyH * 0.48, -L.caddyD * 0.5 + 0.006 * S);
    animGroup.add(rearRecess);
    rearRecessGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.caddyW * 0.46, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const ledStrip = makeMesh('caddy_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.footH + 0.018 * S, L.caddyD * 0.5 + 0.002 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('caddy_plaque_bezel', plaqueHousingGeo, matMetal));
    mountOnBounds(plaqueHousing, caddyBase, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_caddy_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#18222F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SCRUB PRO', w * 0.5, h * 0.44, w - 72);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('DUAL-ACTION FOAM', w * 0.5, h * 0.76, w - 84);
    }, {
      width: 512,
      height: 144,
      roughness: 0.24,
      metalness: 0.10,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('caddy_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  if (L.bubbleCount > 0) {
    const bubbleSpots = [
      [0.24, 0.030, 0.08, 0.058],
      [0.32, 0.024, -0.02, 0.044],
      [0.16, 0.020, 0.14, 0.038],
      [0.29, 0.018, 0.16, 0.034],
      [0.19, 0.026, -0.09, 0.042],
      [0.36, 0.016, 0.07, 0.030],
      [0.09, 0.018, 0.06, 0.032],
      [0.26, 0.044, 0.03, 0.036],
      [-0.14, 0.020, 0.12, 0.035],
      [0.02, 0.018, -0.11, 0.031]
    ];
    for (let bi = 0; bi < L.bubbleCount; bi++) {
      const [bx, by, bz, rBubble] = bubbleSpots[bi];
      const bGeo = new THREE.SphereGeometry(rBubble * S, 12, 10);
      const bMesh = makeMesh(`suds_bubble_${bi + 1}`, bGeo, matBubble, false);
      bMesh.position.set(bx * S, L.spongeTopY + by * S, bz * S);
      animGroup.add(bMesh);
      bGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.24 * S, L.spongeTopY + 0.16 * S, 0.05 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));
    const coreInnerGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const coreInner = makeMesh('suds_hero_bubble_core', coreInnerGeo, matGlow, false);
    coreInner.userData.allowFloat = true;
    const coreShellGeo = new THREE.SphereGeometry(0.062 * S, 14, 12);
    const coreShell = makeMesh('suds_hero_bubble_shell', coreShellGeo, matBubble, false);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreInner, coreShell);
    coreInnerGeo.dispose();
    coreShellGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0.18 * S, L.spongeTopY + 0.22 * S, 0.02 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    }));
    const rOrb = 0.024 * S;
    const orbGeo = new THREE.SphereGeometry(rOrb, 10, 8);
    for (let oi = 0; oi < 3; oi++) {
      const ang = (oi * Math.PI * 2) / 3;
      const orb = makeMesh(`suds_orbit_bubble_${oi + 1}`, orbGeo, matBubble, false);
      orb.position.set(Math.cos(ang) * 0.16 * S, (oi - 1) * 0.028 * S, Math.sin(ang) * 0.14 * S);
      orb.scale.setScalar(0.82 + oi * 0.16);
      orb.userData.allowFloat = true;
      ringPivot.add(orb);
    }
    orbGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.spongeTopY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_scrub_sponge',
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