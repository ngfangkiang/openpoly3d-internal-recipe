// Asset: soap_pump_dispenser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'soap_pump_dispenser',
  name: 'Artisan Soap Pump Dispenser',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'commercial_product', 'pressable_pump', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'soap', 'pump', 'dispenser', 'bath', 'skincare', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating anchor above the pump actuator for product callout tags or price badges',
    nozzle_fx: 'Mounted at the dispenser spout outlet for foam or liquid droplet VFX',
    tray_slot: 'Secondary spot on the vanity tray next to the bottle for small bathroom accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_botanical',
      options: ['amber_botanical', 'frosted_sage', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasVanityTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpPress: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Botanical Set',
      values: { colorway: 'amber_botanical', accentColor: '', bottleHeight: 0.72, hasVanityTray: true, pumpPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Bottle',
      values: { colorway: 'frosted_sage', accentColor: '', bottleHeight: 0.56, hasVanityTray: false, pumpPress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Suite',
      values: { colorway: 'matte_obsidian', accentColor: '', bottleHeight: 0.92, hasVanityTray: true, pumpPress: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spa Evening Glow',
      values: { colorway: 'amber_botanical', accentColor: '#FF9E2C', bottleHeight: 0.76, hasVanityTray: true, pumpPress: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Frosted Pump',
      values: { colorway: 'frosted_sage', accentColor: '#00E5FF', bottleHeight: 0.64, hasVanityTray: false, pumpPress: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_toothbrush_cup',
    'reed_diffuser_bottle',
    'folded_spa_towel_stack',
    'minimalist_vanity_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_botanical', 'frosted_sage', 'matte_obsidian'], 'amber_botanical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.56, 0.92, 0.72);
  const hasVanityTray = options.hasVanityTray !== undefined ? Boolean(options.hasVanityTray) : true;
  const pumpPress = clamp(options.pumpPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, hasVanityTray, pumpPress, nightMode, scale: S
  });

  const PALETTES = {
    amber_botanical: {
      glass: '#B86A28', liquid: '#E8A54B', metal: '#D4A24C', rubber: '#2E2A27',
      tray: '#DFD5C6', dish: '#F2ECE2', soap: '#EDE0C8', glow: '#FF9E2C',
      labelBg: '#FBF7F0', labelInk: '#2E261E', labelAccent: '#8C5A2B'
    },
    frosted_sage: {
      glass: '#A9CBB7', liquid: '#77B28C', metal: '#C4CDD6', rubber: '#333C3A',
      tray: '#DCE3DF', dish: '#F4F7F5', soap: '#C8DEC8', glow: '#00E5FF',
      labelBg: '#F4F8F6', labelInk: '#1F3329', labelAccent: '#3B8C5A'
    },
    matte_obsidian: {
      glass: '#3A424E', liquid: '#5B6C82', metal: '#B8C4D0', rubber: '#1F2329',
      tray: '#3B4048', dish: '#525964', soap: '#D9CFC1', glow: '#00E5FF',
      labelBg: '#1C2026', labelInk: '#F0F4F8', labelAccent: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_botanical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const trayW = 0.88 * S;
  const trayH = 0.078 * S;
  const trayD = 0.56 * S;
  const trayRecess = 0.026 * S;
  const trayFloorY = footH + trayH - trayRecess;
  const bottleX = hasVanityTray ? -0.15 * S : 0;
  const baseY = hasVanityTray ? trayFloorY - 0.004 * S : 0;
  const bottleH = bottleHeight * S;
  const rBottle = 0.185 * S;
  const rNeck = 0.068 * S;
  const rCollar = 0.088 * S;
  const collarH = 0.105 * S;
  const stemH = 0.145 * S;
  const rStem = 0.028 * S;
  const pressStroke = 0.072 * S;
  const headBaseY = baseY + bottleH + collarH + stemH - 0.022 * S;
  const rHead = 0.072 * S;
  const rHeadInlay = 0.052 * S;
  const headH = 0.072 * S;
  const nozzleLen = 0.23 * S;
  const dishX = 0.21 * S;

  const L = strictLayout({
    S, footH, trayW, trayH, trayD, trayRecess, trayFloorY,
    bottleX, baseY, bottleH, rBottle, rNeck, rCollar, collarH,
    stemH, rStem, pressStroke, headBaseY, rHead, rHeadInlay, headH, nozzleLen, dishX
  });

  const matGlass = makeMat('mat_soap_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
  });
  const matLiquid = makeMat('mat_soap_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.16, metalness: 0.04,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
  });
  const matMetal = makeMat('mat_pump_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_soap_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTube = makeMat('mat_dip_tube', 'secondary_trim', {
    color: '#E6ECEF', roughness: 0.38, metalness: 0.04
  });
  const matTray = makeMat('mat_vanity_tray', 'stone_mineral', {
    color: pal.tray, roughness: 0.82, metalness: 0.02, microKind: 'stone'
  });
  const matDish = makeMat('mat_soap_dish', 'primary_surface', {
    color: pal.dish, roughness: 0.44, metalness: 0.04
  });
  const matSoapBar = makeMat('mat_artisan_soap', 'cloth_accent', {
    color: pal.soap, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_soap_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matLabelFront = makeCanvasDecal('mat_soap_label_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.24, 24, 42, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 + 22, h * 0.26, 18, 34, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('BOTANICAL', w * 0.5, h * 0.52, w - 100);
    ctx2d.font = '600 30px sans-serif';
    ctx2d.fillText('HAND WASH', w * 0.5, h * 0.64, w - 100);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(w * 0.28, h * 0.71, w * 0.44, 5);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = '500 24px sans-serif';
    ctx2d.fillText('CEDAR · BERGAMOT · 500 ML', w * 0.5, h * 0.82, w - 100);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04 });

  const matLabelBack = makeCanvasDecal('mat_soap_label_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('INGREDIENTS', 52, 90, w - 104);
    ctx2d.font = '400 20px sans-serif';
    ctx2d.fillText('Aqua, Organic Aloe Vera,', 52, 134, w - 104);
    ctx2d.fillText('Bergamot Peel Oil, Cedarwood,', 52, 166, w - 104);
    ctx2d.fillText('Glycerin, Botanical Extracts.', 52, 198, w - 104);
    ctx2d.fillText('Refillable Apothecary Glass.', 52, 248, w - 104);
    for (let i = 0; i < 24; i++) {
      const bx = 56 + i * 11;
      const bw = (i % 3 === 0) ? 6 : 3;
      ctx2d.fillRect(bx, h - 128, bw, 68);
    }
    ctx2d.font = '600 20px monospace';
    ctx2d.fillText('OP3D-500ML', 330, h - 78, w - 370);
  }, { width: 512, height: 512, roughness: 0.64, metalness: 0.04 });

  const matTopIcon = makeCanvasDecal('mat_pump_top_icon', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(w * 0.5, h * 0.28);
    ctx2d.moveTo(w * 0.34, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.66, h * 0.44);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.48, clipCircle: true });

  const matPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('BOTANICAL · NO. 04', w * 0.5, h * 0.50, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('REFILLABLE APOTHECARY DISPENSER', w * 0.5, h * 0.80, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_botanical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soap_glass) matByName.mat_soap_glass.color.set(p.glass);
    if (matByName.mat_soap_liquid) matByName.mat_soap_liquid.color.set(p.liquid);
    if (matByName.mat_pump_metal) matByName.mat_pump_metal.color.set(p.metal);
    if (matByName.mat_soap_rubber) matByName.mat_soap_rubber.color.set(p.rubber);
    if (matByName.mat_vanity_tray) matByName.mat_vanity_tray.color.set(p.tray);
    if (matByName.mat_soap_dish) matByName.mat_soap_dish.color.set(p.dish);
    if (matByName.mat_artisan_soap) matByName.mat_artisan_soap.color.set(p.soap);
    if (matByName.mat_soap_glow) {
      matByName.mat_soap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soap_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_soap_glow, gHex, 1.35);
    }
    if (matByName.mat_tray_plaque_decal) {
      setDayEmissive(matByName.mat_tray_plaque_decal, gHex, 0.15);
      setNightEmissive(matByName.mat_tray_plaque_decal, gHex, 1.20);
    }
  });

  // ---- Primary Bottle Assembly ----
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.88, 0], [L.rBottle * 0.91, 0.008 * S], [L.rBottle * 0.86, 0.020 * S], [0, 0.020 * S]
  ], 20);
  const padMesh = markNamedPart(makeMesh('bottle_silicone_pad', padGeo, matRubber));
  padMesh.position.set(L.bottleX, L.baseY, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const bH = L.bottleH;
  const rB = L.rBottle;
  const rN = L.rNeck;
  const glassGeo = makeLatheProfile([
    [0, 0.012 * S],
    [rB * 0.86, 0.012 * S],
    [rB * 0.98, 0.042 * S],
    [rB, 0.095 * S],
    [rB, bH * 0.66],
    [rB * 0.96, bH * 0.74],
    [rB * 0.76, bH * 0.83],
    [rN * 1.18, bH * 0.90],
    [rN, bH * 0.94],
    [rN * 1.06, bH * 0.97],
    [rN, bH],
    [0, bH]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('bottle_glass_shell', glassGeo, matGlass));
  glassMesh.position.set(L.bottleX, L.baseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const liqH = bH * 0.72;
  const rLiq = rB * 0.84;
  const liqGeo = makeLatheProfile([
    [0, 0.042 * S],
    [rLiq * 0.88, 0.042 * S],
    [rLiq, 0.078 * S],
    [rLiq, liqH - 0.018 * S],
    [rLiq * 0.94, liqH],
    [0, liqH - 0.006 * S]
  ], 20);
  const liqMesh = markNamedPart(makeMesh('bottle_liquid_core', liqGeo, matLiquid));
  liqMesh.position.set(L.bottleX, L.baseY, 0);
  animGroup.add(liqMesh);
  liqGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(rLiq * 0.92, 0.010 * S, 8, 20);
  const meniscusMesh = makeMesh('bottle_liquid_meniscus', meniscusGeo, matLiquid);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(L.bottleX, L.baseY + liqH - 0.004 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const bubbleOffsets = [
    [0.055 * S, liqH * 0.55, 0.068 * S, 1.0],
    [-0.062 * S, liqH * 0.74, 0.052 * S, 0.75],
    [0.024 * S, liqH * 0.34, -0.064 * S, 0.88]
  ];
  for (const [bi, [bx, by, bz, bs]] of bubbleOffsets.entries()) {
    const bub = makeMesh(`bottle_bubble_${bi + 1}`, bubbleGeo, matTube, false);
    bub.position.set(L.bottleX + bx, L.baseY + by, bz);
    bub.scale.setScalar(bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const dipTubeGeo = makeTaperedTube([
    [0.055 * S, 0.050 * S, -0.040 * S],
    [0.025 * S, bH * 0.35, -0.015 * S],
    [0.004 * S, bH * 0.72, 0],
    [0, bH + 0.025 * S, 0]
  ], 0.013 * S, 14, 10);
  const dipTubeMesh = markNamedPart(makeMesh('bottle_dip_tube', dipTubeGeo, matTube));
  dipTubeMesh.position.set(L.bottleX, L.baseY, 0);
  animGroup.add(dipTubeMesh);
  dipTubeGeo.dispose();

  const shoulderBandGeo = new THREE.TorusGeometry(rN * 1.15, 0.012 * S, 8, 22);
  const shoulderBand = makeMesh('bottle_shoulder_band', shoulderBandGeo, matMetal);
  shoulderBand.rotation.x = Math.PI * 0.5;
  shoulderBand.position.set(L.bottleX, L.baseY + bH * 0.905, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(rN * 1.19, 0.007 * S, 8, 22);
  const glowRing = markNamedPart(makeMesh('bottle_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(L.bottleX, L.baseY + bH * 0.928, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const labelW = rB * 1.48;
  const labelH = bH * 0.42;
  const labelOffsetY = -bH * 0.13;
  mountSurfaceDecal('bottle_label_front', glassMesh, matLabelFront, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('bottle_label_back', glassMesh, matLabelBack, [labelW * 0.88, labelH * 0.88], {
    face: '-z',
    offsetUV: [0, labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- Secondary Hardware: Threaded Collar & Plunger Shaft ----
  const collarY = L.baseY + bH - 0.014 * S;
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.96, 0],
    [L.rCollar, 0.012 * S],
    [L.rCollar, L.collarH * 0.78],
    [L.rCollar * 0.90, L.collarH * 0.90],
    [L.rCollar * 0.62, L.collarH],
    [0, L.collarH]
  ], 22);
  const collarMesh = markNamedPart(makeMesh('pump_collar_base', collarGeo, matMetal));
  collarMesh.position.set(L.bottleX, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.collarH * 0.62, 0.018 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`pump_collar_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(
      L.bottleX + Math.sin(ang) * (L.rCollar + 0.003 * S),
      collarY + L.collarH * 0.44,
      Math.cos(ang) * (L.rCollar + 0.003 * S)
    );
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const lockRingGeo = new THREE.TorusGeometry(L.rStem * 1.48, 0.009 * S, 8, 18);
  const lockRing = makeMesh('pump_lock_ring', lockRingGeo, matRubber);
  lockRing.rotation.x = Math.PI * 0.5;
  lockRing.position.set(L.bottleX, collarY + L.collarH + 0.008 * S, 0);
  animGroup.add(lockRing);
  lockRingGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0], [L.rStem * 1.55, 0], [L.rStem * 1.45, 0.028 * S], [L.rStem * 1.12, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const bushingMesh = makeMesh('pump_stem_bushing', bushingGeo, matMetal);
  bushingMesh.position.set(L.bottleX, collarY + L.collarH - 0.004 * S, 0);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0], [L.rStem, 0], [L.rStem, L.stemH], [0, L.stemH]
  ], 16);
  const stemMesh = markNamedPart(makeMesh('pump_stem_shaft', stemGeo, matMetal));
  stemMesh.position.set(L.bottleX, collarY + L.collarH - 0.008 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // ---- Articulated Pump Head (Zeroed Prismatic Slide Pivot) ----
  const pumpHeadPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [L.bottleX, L.headBaseY, 0], {
    role: 'pump_actuator',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.pressStroke, 0] },
    defaultOpenRatio: pumpPress
  }));
  const pumpPressOffset = makeOffsetGroup(pumpHeadPivot, 'pump_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pumpPress * L.pressStroke, 0]
  });

  const headCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.72, 0],
    [L.rHead * 0.96, L.headH * 0.18],
    [L.rHead, L.headH * 0.52],
    [L.rHead * 0.95, L.headH * 0.88],
    [L.rHead * 0.76, L.headH],
    [L.rHead * 0.35, L.headH * 0.96],
    [0, L.headH * 0.94]
  ], 22);
  const headCrownMesh = markNamedPart(makeMesh('pump_head_crown', headCrownGeo, matMetal));
  pumpPressOffset.add(headCrownMesh);
  headCrownGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, 0], [L.rHeadInlay, 0], [L.rHeadInlay * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const inlayMesh = makeMesh('pump_head_top_inlay', inlayGeo, matRubber);
  inlayMesh.position.set(0, L.headH - 0.008 * S, 0);
  pumpPressOffset.add(inlayMesh);
  inlayGeo.dispose();

  const topIconD = L.rHeadInlay * 2 * 0.88;
  mountSurfaceDecal('pump_head_top_icon', inlayMesh, matTopIcon, [topIconD, topIconD], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pumpPressOffset
  });

  const nozzleGeo = makeTaperedTube([
    [0, L.headH * 0.56, L.rHead * 0.45],
    [0, L.headH * 0.58, L.rHead + L.nozzleLen * 0.35],
    [0, L.headH * 0.50, L.rHead + L.nozzleLen * 0.75],
    [0, L.headH * 0.24, L.rHead + L.nozzleLen]
  ], [0.032 * S, 0.028 * S, 0.023 * S, 0.019 * S], 16, 12, {
    profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0]
  });
  const nozzleMesh = markNamedPart(makeMesh('pump_nozzle_neck', nozzleGeo, matMetal));
  pumpPressOffset.add(nozzleMesh);
  nozzleGeo.dispose();

  const tipZ = L.rHead + L.nozzleLen;
  const tipY = L.headH * 0.24;
  const tipCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.023 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const tipCollar = makeMesh('pump_nozzle_tip', tipCollarGeo, matMetal);
  tipCollar.position.set(0, tipY + 0.008 * S, tipZ - 0.006 * S);
  tipCollar.rotation.x = Math.PI + 0.38;
  pumpPressOffset.add(tipCollar);
  tipCollarGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 10);
  const boreMesh = makeMesh('pump_nozzle_bore', boreGeo, matRubber);
  boreMesh.position.set(0, tipY - 0.016 * S, tipZ + 0.004 * S);
  boreMesh.rotation.x = 0.38;
  pumpPressOffset.add(boreMesh);
  boreGeo.dispose();

  if (pumpPress >= 0.25) {
    const dropGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.008 * S], [0.017 * S, 0.020 * S], [0.009 * S, 0.036 * S], [0, 0.044 * S]
    ], 12);
    const dropMesh = makeMesh('pump_soap_droplet', dropGeo, matLiquid, false);
    dropMesh.position.set(0, tipY - 0.050 * S, tipZ + 0.014 * S);
    pumpPressOffset.add(dropMesh);
    dropGeo.dispose();
  }

  const backFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.headH * 0.62, 0.042 * S, 0.007 * S, 2, roleProfile.smoothness));
  const backFin = makeMesh('pump_head_back_fin', backFinGeo, matMetal);
  backFin.position.set(0, L.headH * 0.52, -L.rHead - 0.006 * S);
  pumpPressOffset.add(backFin);
  backFinGeo.dispose();

  // ---- Optional Vanity Pedestal Tray & Artisan Soap Dish ----
  if (hasVanityTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.046 * S, L.trayRecess, 0.014 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('vanity_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`vanity_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.40), L.footH * 0.5, sz * (L.trayD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const rearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.86, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const rearTrim = makeMesh('vanity_tray_rim_trim', rearTrimGeo, matMetal);
    rearTrim.position.set(0, L.footH + L.trayH + 0.003 * S, -L.trayD * 0.5 + 0.023 * S);
    animGroup.add(rearTrim);
    rearTrimGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('vanity_plaque_bezel', makeRoundedBox(0.29 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, 2.5), matMetal));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('vanity_plaque_face', plaqueBezel, matPlaque, [0.24 * S, 0.048 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const dishGeo = makeRoundedBox(0.26 * S, 0.032 * S, 0.19 * S, 0.012 * S, 2, 2.4);
    const dishMesh = markNamedPart(makeMesh('soap_dish_base', dishGeo, matDish));
    dishMesh.position.set(L.dishX, L.trayFloorY + 0.012 * S, 0.02 * S);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const ridgeGeo = makeRoundedBox(0.19 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const [ri, rz] of [-0.045 * S, 0, 0.045 * S].entries()) {
      const ridge = makeMesh(`soap_dish_ridge_${ri + 1}`, ridgeGeo, matDish);
      ridge.position.set(L.dishX, L.trayFloorY + 0.030 * S, 0.02 * S + rz);
      animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    const barGeo = makeRoundedBox(0.195 * S, 0.056 * S, 0.125 * S, 0.020 * S, 3, 2.35);
    const barMesh = markNamedPart(makeMesh('artisan_soap_bar', barGeo, matSoapBar));
    barMesh.position.set(L.dishX, L.trayFloorY + 0.060 * S, 0.02 * S);
    barMesh.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(barMesh);
    barGeo.dispose();

    const pebGeo1 = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11 });
    const peb1 = makeMesh('vanity_pebble_1', pebGeo1, matRubber);
    peb1.position.set(L.dishX - 0.04 * S, L.trayFloorY + 0.016 * S, -0.14 * S);
    peb1.rotation.y = 0.45;
    animGroup.add(peb1);
    pebGeo1.dispose();

    const pebGeo2 = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.10, seed: 23 });
    const peb2 = makeMesh('vanity_pebble_2', pebGeo2, matDish);
    peb2.position.set(L.dishX + 0.045 * S, L.trayFloorY + 0.013 * S, -0.13 * S);
    peb2.rotation.y = -0.35;
    animGroup.add(peb2);
    pebGeo2.dispose();

    addSocket('tray_slot', animGroup, [L.dishX, L.trayFloorY + 0.088 * S, 0.02 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [L.bottleX, L.headBaseY + L.headH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_fx', pumpPressOffset, [0, tipY - 0.024 * S, tipZ + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_soap_pump_main',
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