// Asset: soap_dish_ceramic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Kiln-glazed ceramic soap dish with recessed drainage basin, slatted ribs, optional botanical soap bar, and vanity night glow.

export const meta = {
  id: 'soap_dish_ceramic',
  name: 'Ceramic Soap Dish',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_tabletop', 'bathroom_accessory', 'customizable_colorway'],
  sceneTags: ['soap_dish', 'ceramic', 'bathroom', 'spa', 'product', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating above the ceramic soap dish for product label or UI callout',
    top_stack: 'Resting center atop the drainage ribs for placing a soap bar or small spa prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_celadon',
      options: ['ivory_celadon', 'terracotta_spa', 'midnight_stoneware']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishLength: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSoapBar: {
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
      label: 'Ivory Celadon Hero',
      values: { colorway: 'ivory_celadon', accentColor: '', dishLength: 0.26, ribCount: 5, hasSoapBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Stoneware',
      values: { colorway: 'midnight_stoneware', accentColor: '', dishLength: 0.20, ribCount: 3, hasSoapBar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terracotta Spa Set',
      values: { colorway: 'terracotta_spa', accentColor: '', dishLength: 0.34, ribCount: 7, hasSoapBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Vanity Ambient Dish',
      values: { colorway: 'midnight_stoneware', accentColor: '#00E5FF', dishLength: 0.28, ribCount: 5, hasSoapBar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Celadon Tray Only',
      values: { colorway: 'ivory_celadon', accentColor: '#FF9E2C', dishLength: 0.30, ribCount: 6, hasSoapBar: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bamboo_toothbrush_holder',
    'ceramic_tumbler_cup',
    'spa_towel_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_celadon', 'terracotta_spa', 'midnight_stoneware'], 'ivory_celadon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishLength = clamp(options.dishLength, 0.20, 0.34, 0.26);
  const ribCount = clampInt(options.ribCount, 3, 7, 5);
  const hasSoapBar = options.hasSoapBar !== undefined ? Boolean(options.hasSoapBar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishLength, ribCount, hasSoapBar, nightMode, scale: S
  });

  const PALETTES = {
    ivory_celadon: {
      ceramic: '#EDF2EE',
      trim: '#A8C5B8',
      bisque: '#D9CBB8',
      brass: '#D4A24C',
      rubber: '#4A525A',
      soap: '#F7E7CE',
      botanical: '#4D7C5B',
      glow: '#FF9E2C',
      badgeBg: '#23322E'
    },
    terracotta_spa: {
      ceramic: '#C96F4B',
      trim: '#E6B89C',
      bisque: '#8F5A42',
      brass: '#DFB054',
      rubber: '#3C322D',
      soap: '#FFF3DC',
      botanical: '#5C8A4B',
      glow: '#FFB347',
      badgeBg: '#3D231A'
    },
    midnight_stoneware: {
      ceramic: '#2C3440',
      trim: '#526175',
      bisque: '#46423E',
      brass: '#C8A458',
      rubber: '#1E2229',
      soap: '#D8DFE6',
      botanical: '#3E7A6A',
      glow: '#00E5FF',
      badgeBg: '#141922'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_celadon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const dishW = dishLength * S;
  const dishD = dishLength * 0.68 * S;
  const dishH = 0.046 * S;
  const footH = 0.008 * S;
  const bisqueH = 0.015 * S;
  const wallThick = 0.020 * S;
  const cavityDepth = 0.026 * S;
  const dishBevel = 0.009 * S;
  const dishBaseY = footH + bisqueH - 0.004 * S;
  const dishCenterY = dishBaseY + dishH * 0.5;
  const dishTopY = dishBaseY + dishH;
  const cavityFloorY = dishTopY - cavityDepth;
  const innerW = dishW - wallThick * 2;
  const innerD = dishD - wallThick * 2;
  const trayH = 0.007 * S;
  const ribH = 0.011 * S;
  const ribTopY = cavityFloorY + trayH + ribH - 0.002 * S;
  const soapW = innerW * 0.72;
  const soapH = 0.036 * S;
  const soapD = innerD * 0.72;
  const topY = hasSoapBar ? ribTopY + soapH : dishTopY + 0.008 * S;

  const L = strictLayout({
    S, dishW, dishD, dishH, footH, bisqueH, wallThick, cavityDepth, dishBevel,
    dishBaseY, dishCenterY, dishTopY, cavityFloorY, innerW, innerD,
    trayH, ribH, ribTopY, soapW, soapH, soapD, topY, ribCount
  });

  const matCeramic = makeMat('mat_dish_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.06, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
  });
  const matTrim = makeMat('mat_dish_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matBisque = makeMat('mat_dish_bisque', 'stone_mineral', {
    color: pal.bisque, roughness: 0.82, metalness: 0.02
  });
  const matBrass = makeMat('mat_dish_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSoap = makeMat('mat_dish_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.52, metalness: 0.02
  });
  const matBotanical = makeMat('mat_dish_botanical', 'cloth_accent', {
    color: pal.botanical, roughness: 0.74, metalness: 0.02
  });
  const matSuds = makeMat('mat_dish_suds', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matGlow = makeMat('mat_dish_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_celadon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dish_ceramic) matByName.mat_dish_ceramic.color.set(p.ceramic);
    if (matByName.mat_dish_trim) matByName.mat_dish_trim.color.set(p.trim);
    if (matByName.mat_dish_bisque) matByName.mat_dish_bisque.color.set(p.bisque);
    if (matByName.mat_dish_brass) matByName.mat_dish_brass.color.set(p.brass);
    if (matByName.mat_dish_rubber) matByName.mat_dish_rubber.color.set(p.rubber);
    if (matByName.mat_dish_soap) matByName.mat_dish_soap.color.set(p.soap);
    if (matByName.mat_dish_botanical) matByName.mat_dish_botanical.color.set(p.botanical);
    if (matByName.mat_dish_glow) {
      matByName.mat_dish_glow.color.set(g);
      setDayEmissive(matByName.mat_dish_glow, g, 0.06);
      setNightEmissive(matByName.mat_dish_glow, g, 1.35);
    }
  });

  // 1. Silicone anti-slip pads & unglazed bisque foot ring
  const padGeo = makeRoundedBox(0.036 * S, L.footH, 0.026 * S, 0.003 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`dish_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.dishW * 0.34), L.footH * 0.5, sz * (L.dishD * 0.32));
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const bisqueGeo = makeRoundedBox(L.dishW * 0.84, L.bisqueH, L.dishD * 0.80, 0.006 * S, 2, 2.4, 1.04);
  const bisqueRing = markNamedPart(makeMesh('dish_bisque_foot', bisqueGeo, matBisque));
  bisqueRing.position.set(0, L.footH + L.bisqueH * 0.5 - 0.002 * S, 0);
  animGroup.add(bisqueRing);
  bisqueGeo.dispose();

  // Localized vanity under-glow LED ring tucked under the ceramic overhang
  const glowRingPts = [];
  const glowSegs = 24;
  for (let i = 0; i < glowSegs; i++) {
    const a = (i / glowSegs) * Math.PI * 2;
    glowRingPts.push([Math.cos(a) * L.dishW * 0.435, L.footH + L.bisqueH * 0.55, Math.sin(a) * L.dishD * 0.415]);
  }
  const glowRingGeo = makeTaperedTube(glowRingPts, 0.0032 * S, 28, 8, { closed: true, profile: 'round' });
  const glowRing = markNamedPart(makeMesh('dish_vanity_glow_ring', glowRingGeo, matGlow, false));
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 2. Main glazed ceramic basin with genuine +Y recessed cavity
  const basinGeo = makeRecessedPanel(L.dishW, L.dishH, L.dishD, L.wallThick, L.cavityDepth, L.dishBevel, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('dish_ceramic_basin', basinGeo, matCeramic));
  basinMesh.position.set(0, L.dishCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Contoured contrasting glaze rim collar around the upper lip
  const rimPts = [];
  const rimRx = L.dishW * 0.5 - L.wallThick * 0.45;
  const rimRz = L.dishD * 0.5 - L.wallThick * 0.45;
  const rimSegs = 32;
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * rimRx;
    const rz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * rimRz;
    rimPts.push([rx, L.dishTopY + 0.002 * S, rz]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.0072 * S, 36, 10, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
  const rimCollar = markNamedPart(makeMesh('dish_rim_collar', rimGeo, matTrim));
  animGroup.add(rimCollar);
  rimGeo.dispose();

  // Front self-draining pour spout (+Z) & rear ceramic finger-grip tab (-Z)
  const spoutPts = [
    [-0.028 * S, 0.012 * S],
    [0.028 * S, 0.012 * S],
    [0.020 * S, -0.010 * S],
    [-0.020 * S, -0.010 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.026 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const frontSpout = markNamedPart(makeMesh('dish_front_spout', spoutGeo, matTrim));
  frontSpout.position.set(0, L.dishTopY - 0.008 * S, L.dishD * 0.5 + 0.002 * S);
  frontSpout.rotation.x = 0.22;
  animGroup.add(frontSpout);
  spoutGeo.dispose();

  const rearTabGeo = makeRoundedBox(L.dishW * 0.28, 0.014 * S, 0.024 * S, 0.005 * S, 2, roleProfile.smoothness);
  const rearTab = markNamedPart(makeMesh('dish_rear_grip_tab', rearTabGeo, matTrim));
  rearTab.position.set(0, L.dishTopY - 0.009 * S, -(L.dishD * 0.5 + 0.004 * S));
  animGroup.add(rearTab);
  rearTabGeo.dispose();

  // Side decorative fluted grip bars (±X) & corner glaze beads
  const sideGripGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.dishD * 0.44, 0.004 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`dish_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matTrim);
    grip.position.set(sx * (L.dishW * 0.5 + 0.002 * S), L.dishCenterY + 0.003 * S, 0);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  const rBead = 0.0065 * S;
  const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bead = makeMesh(`dish_corner_bead_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beadGeo, matBrass);
      bead.position.set(sx * (L.dishW * 0.44), L.dishTopY + 0.0035 * S, sz * (L.dishD * 0.42));
      animGroup.add(bead);
    }
  }
  beadGeo.dispose();

  // 3. Inner drainage insert tray, raised ribs, and twin brass drain grommets
  const trayGeo = makeRoundedBox(L.innerW - 0.008 * S, L.trayH, L.innerD - 0.008 * S, 0.003 * S, 2, 2.3);
  const drainageTray = markNamedPart(makeMesh('dish_drainage_tray', trayGeo, matTrim));
  drainageTray.position.set(0, L.cavityFloorY + L.trayH * 0.5 - 0.001 * S, 0);
  animGroup.add(drainageTray);
  trayGeo.dispose();

  const ribSpanX = L.innerW - 0.032 * S;
  const ribW = Math.min(0.014 * S, (ribSpanX / L.ribCount) * 0.46);
  const ribLen = L.innerD - 0.024 * S;
  const ribGeo = makeRoundedBox(ribW, L.ribH, ribLen, 0.0035 * S, 2, 2.4);
  for (let i = 0; i < L.ribCount; i++) {
    const t = L.ribCount > 1 ? (i / (L.ribCount - 1)) - 0.5 : 0;
    const rib = makeMesh(`dish_drain_rib_${i + 1}`, ribGeo, matCeramic);
    rib.position.set(t * ribSpanX, L.cavityFloorY + L.trayH + L.ribH * 0.5 - 0.002 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rGrommet = 0.0085 * S;
  const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.0024 * S, 8, 16);
  for (const [gIdx, gx] of [[1, -L.innerW * 0.22], [2, L.innerW * 0.22]]) {
    const grommet = makeMesh(`dish_drain_grommet_${gIdx}`, grommetGeo, matBrass);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(gx, L.cavityFloorY + L.trayH + 0.0012 * S, L.innerD * 0.36);
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  // 4. Front brass brand medallion (+Z) & rear artisan maker's seal (-Z)
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.5));
  const frontBadge = markNamedPart(makeMesh('dish_front_badge', frontBadgeGeo, matBrass));
  mountOnBounds(frontBadge, basinMesh, '+z', 0.003 * S, [0, -0.004 * S, 0], animGroup);
  frontBadgeGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_dish_front_brand', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 144, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('dish_front_brand_decal', frontBadge, matFrontDecal, [0.054 * S, 0.013 * S], {
    face: '+z', surfaceOffset: 0.0022 * S, parent: animGroup
  });

  const rearSealGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.007 * S, 0.003 * S, 2, 2.4);
  const rearSeal = markNamedPart(makeMesh('dish_rear_seal_bezel', rearSealGeo, matBisque));
  mountOnBounds(rearSeal, basinMesh, '-z', 0.003 * S, [0, -0.005 * S, 0], animGroup);
  rearSealGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_dish_rear_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2F28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E8DC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN · 1280C', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('dish_rear_seal_decal', rearSeal, matRearDecal, [0.036 * S, 0.012 * S], {
    face: '-z', surfaceOffset: 0.0022 * S, parent: animGroup
  });

  // 5. Optional sculpted botanical soap bar, stamp decal, foam bubbles & herb sprig
  if (hasSoapBar) {
    const soapGroup = makeGroup('soap_bar_assembly');
    soapGroup.position.set(0, L.ribTopY + L.soapH * 0.5 - 0.002 * S, 0);
    soapGroup.rotation.set(0, 0.06, 0);
    animGroup.add(soapGroup);

    const soapGeo = makeRoundedBox(L.soapW, L.soapH, L.soapD, 0.011 * S, 3, 2.25);
    const soapMesh = markNamedPart(makeMesh('dish_soap_bar', soapGeo, matSoap));
    soapGroup.add(soapMesh);
    soapGeo.dispose();

    const matSoapDecal = makeCanvasDecal('mat_dish_soap_stamp', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(110, 88, 68, 0.55)';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.roundRect(24, 24, w - 48, h - 48, 36);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(92, 74, 58, 0.62)';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOTANICAL', w * 0.5, h * 0.42, w - 88);
      ctx2d.font = '32px sans-serif';
      ctx2d.fillText('COLD PROCESS', w * 0.5, h * 0.66, w - 88);
    }, { width: 512, height: 320, roughness: 0.58, metalness: 0.0 });
    mountSurfaceDecal('soap_bar_emblem', soapMesh, matSoapDecal, [L.soapW * 0.68, L.soapD * 0.64], {
      face: '+y', surfaceOffset: 0.0022 * S, parent: soapGroup
    });

    // Asymmetric botanical herb sprig resting on the soap bar corner
    const stemPts = [
      [L.soapW * 0.16, L.soapH * 0.5 - 0.001 * S, -L.soapD * 0.18],
      [L.soapW * 0.24, L.soapH * 0.5 + 0.003 * S, -L.soapD * 0.06],
      [L.soapW * 0.30, L.soapH * 0.5 + 0.002 * S, L.soapD * 0.08]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0024 * S, 0.0020 * S, 0.0014 * S], 10, 6);
    soapGroup.add(makeMesh('soap_herb_stem', stemGeo, matBotanical));
    stemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.5, scaleY: 0.45, scaleZ: 0.85, seed: 11 });
    const leafBud = makeMesh('soap_herb_leaf', leafGeo, matBotanical);
    leafBud.position.set(L.soapW * 0.26, L.soapH * 0.5 + 0.003 * S, -L.soapD * 0.02);
    leafBud.rotation.set(0.12, 0.45, -0.15);
    soapGroup.add(leafBud);
    leafGeo.dispose();

    // Pearl suds bubble cluster nestled along the left-front corner of the soap bar
    const bubbleSpecs = [
      [1, -L.soapW * 0.44, -L.soapH * 0.24, L.soapD * 0.32, 0.0085 * S],
      [2, -L.soapW * 0.36, -L.soapH * 0.28, L.soapD * 0.42, 0.0068 * S],
      [3, -L.soapW * 0.49, -L.soapH * 0.30, L.soapD * 0.22, 0.0056 * S],
      [4, -L.soapW * 0.42, -L.soapH * 0.12, L.soapD * 0.38, 0.0052 * S],
      [5, L.soapW * 0.38, -L.soapH * 0.28, -L.soapD * 0.36, 0.0064 * S]
    ];
    for (const [bIdx, bx, by, bz, rBubble] of bubbleSpecs) {
      const bGeo = makeSmoothBlob(rBubble, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 20 + bIdx });
      const bubble = makeMesh(`soap_suds_bubble_${bIdx}`, bGeo, matSuds, false);
      bubble.position.set(bx, by, bz);
      soapGroup.add(bubble);
      bGeo.dispose();
    }
  }

  addSocket('label_anchor', animGroup, [0, L.topY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ribTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_soap_dish_main',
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