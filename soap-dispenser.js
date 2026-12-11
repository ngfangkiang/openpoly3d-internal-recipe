// Asset: soap_dispenser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Prismatic Pump + Bamboo Drip Tray

export const meta = {
  id: 'soap_dispenser',
  name: 'Artisan Soap Dispenser',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'interactive_pump', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'bathroom', 'soap', 'dispenser', 'spa', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the dispenser pump cap for floating product title or price badge',
    nozzle_fx: 'At the gooseneck spout orifice for soap foam or droplet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_amber',
      options: ['nordic_amber', 'ceramic_sage', 'obsidian_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasBambooTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpDepress: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Amber Spa',
      values: { colorway: 'nordic_amber', accentColor: '', bottleHeight: 0.78, hasBambooTray: true, pumpDepress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Travel',
      values: { colorway: 'ceramic_sage', accentColor: '', bottleHeight: 0.62, hasBambooTray: false, pumpDepress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Hotel',
      values: { colorway: 'obsidian_spa', accentColor: '', bottleHeight: 0.96, hasBambooTray: true, pumpDepress: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Sensor Night',
      values: { colorway: 'obsidian_spa', accentColor: '#00E5FF', bottleHeight: 0.82, hasBambooTray: true, pumpDepress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Minimal Bottle',
      values: { colorway: 'ceramic_sage', accentColor: '#FF9E2C', bottleHeight: 0.88, hasBambooTray: false, pumpDepress: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_ceramic_tumbler',
    'wooden_bath_tray',
    'minimal_reed_diffuser',
    'spa_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_amber', 'ceramic_sage', 'obsidian_spa'], 'nordic_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.62, 0.96, 0.78);
  const hasBambooTray = options.hasBambooTray !== undefined ? Boolean(options.hasBambooTray) : true;
  const pumpDepress = clamp(options.pumpDepress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, hasBambooTray, pumpDepress, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nordic_amber: {
      glass: '#C97B36', liquid: '#E8A84C', metal: '#D4A24C', metalDark: '#4A3C2E',
      rubber: '#2A2D34', bamboo: '#B88954', pebble: '#6B727D', glow: '#FF9E2C',
      labelBg: '#F6EFE4', labelInk: '#2B241E', labelSub: 'BOTANICAL HAND WASH'
    },
    ceramic_sage: {
      glass: '#A4C4B5', liquid: '#DDEEE4', metal: '#C6CED6', metalDark: '#46505A',
      rubber: '#343D42', bamboo: '#C9A472', pebble: '#7E868C', glow: '#3FB950',
      labelBg: '#F4F7F5', labelInk: '#24352E', labelSub: 'EUCALYPTUS FOAM SOAP'
    },
    obsidian_spa: {
      glass: '#4E5A68', liquid: '#2C3A4A', metal: '#B8C4D0', metalDark: '#262B33',
      rubber: '#1E2228', bamboo: '#6E4F35', pebble: '#4D5560', glow: '#00E5FF',
      labelBg: '#181D26', labelInk: '#E8EEF5', labelSub: 'MINERAL CHARCOAL WASH'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.018 * S;
  const trayW = 0.72 * S;
  const trayH = 0.082 * S;
  const trayD = 0.64 * S;
  const padH = 0.020 * S;
  const bottleBaseY = hasBambooTray ? (footH + trayH - 0.016 * S) : 0;
  const bottleH = bottleHeight * S;
  const rBottle = 0.235 * S;
  const rLiquid = rBottle - 0.032 * S;
  const rNeck = 0.082 * S;
  const rCollar = 0.098 * S;
  const collarH = 0.095 * S;
  const collarBaseY = bottleBaseY + padH + bottleH - 0.018 * S;
  const pumpStroke = 0.055 * S;
  const pumpRestY = collarBaseY + collarH + 0.072 * S;
  const rHead = 0.088 * S;
  const rStem = 0.030 * S;
  const spoutEndY = 0.010 * S;
  const spoutEndZ = rHead + 0.215 * S;

  const L = strictLayout({
    S, footH, trayW, trayH, trayD, padH, bottleBaseY, bottleH,
    rBottle, rLiquid, rNeck, rCollar, collarH, collarBaseY,
    pumpStroke, pumpRestY, rHead, rStem, spoutEndY, spoutEndZ,
    hasBambooTray
  });

  const matGlass = makeMat('mat_dispenser_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matLiquid = makeMat('mat_dispenser_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.18, metalness: 0.04, hdrClearcoat: 0.65
  });
  const matMetal = makeMat('mat_dispenser_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matMetalDark = makeMat('mat_dispenser_metal_dark', 'metal_hardware', {
    color: pal.metalDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBamboo = makeMat('mat_dispenser_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.74, metalness: 0.02
  });
  const matPebble = makeMat('mat_dispenser_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.82, metalness: 0.03
  });
  const matDipTube = makeMat('mat_dispenser_tube', 'secondary_trim', {
    color: '#EEF2F6', roughness: 0.44, metalness: 0.02
  });
  const matLed = makeMat('mat_dispenser_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_amber;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dispenser_glass) matByName.mat_dispenser_glass.color.set(p.glass);
    if (matByName.mat_dispenser_liquid) matByName.mat_dispenser_liquid.color.set(p.liquid);
    if (matByName.mat_dispenser_metal) matByName.mat_dispenser_metal.color.set(p.metal);
    if (matByName.mat_dispenser_metal_dark) matByName.mat_dispenser_metal_dark.color.set(p.metalDark);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_dispenser_bamboo) matByName.mat_dispenser_bamboo.color.set(p.bamboo);
    if (matByName.mat_dispenser_pebble) matByName.mat_dispenser_pebble.color.set(p.pebble);
    if (matByName.mat_dispenser_led) {
      matByName.mat_dispenser_led.color.set(g);
      setDayEmissive(matByName.mat_dispenser_led, g, 0.24);
      setNightEmissive(matByName.mat_dispenser_led, g, 1.45);
    }
  });

  if (L.hasBambooTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.048 * S, 0.022 * S, 0.014 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('dispenser_bamboo_tray', trayGeo, matBamboo));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.39), L.footH * 0.5, sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const slatGeo = makeRoundedBox(0.038 * S, 0.012 * S, L.trayD * 0.72, 0.004 * S, 1, 2.5);
    for (const [idx, sx] of [-0.26, -0.19, 0.19, 0.26].entries()) {
      const slat = makeMesh(`tray_drain_slat_${idx + 1}`, slatGeo, matBamboo);
      slat.position.set(sx * S, L.footH + L.trayH - 0.018 * S, 0);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('tray_front_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER BOTANICA', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 112, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('tray_front_plaque_face', plaqueBezel, matPlaqueDecal, [0.205 * S, 0.034 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pebbleGeo1 = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.2, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.92, seed: 11 });
    const pebble1 = makeMesh('tray_spa_pebble_1', pebbleGeo1, matPebble);
    pebble1.position.set(L.trayW * 0.34, L.footH + L.trayH - 0.002 * S, L.trayD * 0.28);
    pebble1.rotation.set(0.04, 0.55, -0.03);
    animGroup.add(pebble1);
    pebbleGeo1.dispose();

    const pebbleGeo2 = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.08, scaleY: 0.52, scaleZ: 0.88, seed: 23 });
    const pebble2 = makeMesh('tray_spa_pebble_2', pebbleGeo2, matPebble);
    pebble2.position.set(-L.trayW * 0.34, L.footH + L.trayH - 0.005 * S, -L.trayD * 0.27);
    pebble2.rotation.set(-0.03, -0.72, 0.04);
    animGroup.add(pebble2);
    pebbleGeo2.dispose();
  }

  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.84, 0], [L.rBottle * 0.90, L.padH * 0.55], [L.rBottle * 0.88, L.padH], [0, L.padH]
  ], 28);
  const basePad = markNamedPart(makeMesh('bottle_base_pad', basePadGeo, matRubber));
  basePad.position.set(0, L.bottleBaseY, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBottle * 0.92, 0], [L.rBottle * 0.96, 0.018 * S], [L.rBottle * 0.94, 0.032 * S], [0, 0.032 * S]
  ], 28));
  const baseTrim = makeMesh('bottle_base_trim', baseTrimGeo, matMetal);
  baseTrim.position.set(0, L.bottleBaseY + L.padH - 0.004 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, 0.032 * S],
    [L.rLiquid * 0.92, 0.032 * S],
    [L.rLiquid, 0.072 * S],
    [L.rLiquid, L.bottleH * 0.68],
    [L.rLiquid * 0.95, L.bottleH * 0.71],
    [0, L.bottleH * 0.71]
  ], 24);
  const liquidMesh = markNamedPart(makeMesh('bottle_liquid_core', liquidGeo, matLiquid, false));
  liquidMesh.position.set(0, L.bottleBaseY + L.padH, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(L.rLiquid * 0.92, 0.010 * S, 8, 24);
  const meniscus = makeMesh('bottle_liquid_meniscus', meniscusGeo, matLiquid, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.position.set(0, L.bottleBaseY + L.padH + L.bottleH * 0.705, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const dipTubeGeo = makeTaperedTube([
    [0, L.bottleBaseY + L.padH + L.bottleH - 0.01 * S, 0],
    [0.008 * S, L.bottleBaseY + L.padH + L.bottleH * 0.62, 0.006 * S],
    [0.032 * S, L.bottleBaseY + L.padH + L.bottleH * 0.28, 0.018 * S],
    [0.068 * S, L.bottleBaseY + L.padH + 0.048 * S, 0.042 * S]
  ], [0.013 * S, 0.012 * S, 0.012 * S, 0.011 * S], 14, 10, { capEnds: true });
  const dipTube = makeMesh('bottle_dip_tube', dipTubeGeo, matDipTube, false);
  animGroup.add(dipTube);
  dipTubeGeo.dispose();

  const dipTipGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.022 * S, 10);
  const dipTip = makeMesh('bottle_dip_tip', dipTipGeo, matMetalDark, false);
  dipTip.position.set(0.068 * S, L.bottleBaseY + L.padH + 0.048 * S, 0.042 * S);
  dipTip.rotation.z = -0.25;
  animGroup.add(dipTip);
  dipTipGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.88, 0],
    [L.rBottle * 0.97, 0.028 * S],
    [L.rBottle, 0.072 * S],
    [L.rBottle, L.bottleH * 0.71],
    [L.rBottle * 0.94, L.bottleH * 0.81],
    [L.rBottle * 0.72, L.bottleH * 0.90],
    [L.rNeck * 1.14, L.bottleH * 0.96],
    [L.rNeck, L.bottleH],
    [0, L.bottleH]
  ], 32);
  const bottleMesh = markNamedPart(makeMesh('bottle_glass_body', bottleGeo, matGlass));
  bottleMesh.position.set(0, L.bottleBaseY + L.padH, 0);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const shoulderRingGeo = new THREE.TorusGeometry(L.rBottle * 0.935, 0.011 * S, 10, 32);
  const shoulderRing = makeMesh('bottle_shoulder_ring', shoulderRingGeo, matMetal);
  shoulderRing.rotation.x = Math.PI * 0.5;
  shoulderRing.position.set(0, L.bottleBaseY + L.padH + L.bottleH * 0.805, 0);
  animGroup.add(shoulderRing);
  shoulderRingGeo.dispose();

  const rearGaugeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bottleH * 0.44, 0.018 * S, 0.006 * S, 2, 2.5));
  const rearGauge = makeMesh('bottle_rear_gauge', rearGaugeGeo, matMetalDark);
  rearGauge.position.set(0, L.bottleBaseY + L.padH + L.bottleH * 0.40, -L.rBottle - 0.002 * S);
  animGroup.add(rearGauge);
  rearGaugeGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 96, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PURE', w * 0.5, 194, w - 96);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('BOTANICA', w * 0.5, 240, w - 96);
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(w * 0.25, 268, w * 0.50, 4);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText(pal.labelSub, w * 0.5, 320, w - 88);
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('500 ML · 16.9 FL OZ', w * 0.5, 420, w - 96);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('bottle_front_label', bottleMesh, matFrontLabel, [0.30 * S, L.bottleH * 0.44], {
    face: '+z',
    offsetUV: [0, -L.bottleH * 0.08],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 16,
    conformSegY: 6,
    parent: animGroup
  });

  const matRearLabel = makeCanvasDecal('mat_bottle_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REFILLABLE VESSEL', w * 0.5, 72, w - 64);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('NATURAL ESSENTIAL OILS', w * 0.5, 126, w - 64);
    ctx2d.fillText('BATCH NO. 04-2026', w * 0.5, 178, w - 64);
  }, { width: 384, height: 240, roughness: 0.64, metalness: 0.04 });

  mountSurfaceDecal('bottle_rear_label', bottleMesh, matRearLabel, [0.22 * S, L.bottleH * 0.22], {
    face: '-z',
    offsetUV: [0, L.bottleH * 0.16],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    conformSegY: 4,
    parent: animGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.96, 0],
    [L.rCollar, 0.012 * S],
    [L.rCollar, L.collarH * 0.84],
    [L.rCollar * 0.88, L.collarH],
    [0, L.collarH]
  ], 28));
  const collarMesh = markNamedPart(makeMesh('neck_collar_base', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ribGeo = new THREE.TorusGeometry(L.rCollar + 0.002 * S, 0.007 * S, 8, 28);
  for (const [ri, ry] of [0.22, 0.50, 0.76].entries()) {
    const rib = makeMesh(`neck_collar_rib_${ri + 1}`, ribGeo, matMetalDark);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, L.collarBaseY + L.collarH * ry, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarBaseY + L.collarH - 0.006 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.84, 0.0085 * S, 8, 28);
  const ledRing = makeMesh('collar_led_ring', ledRingGeo, matLed, false);
  ledRing.rotation.x = Math.PI * 0.5;
  corePivot.add(ledRing);
  ledRingGeo.dispose();

  const pumpPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpRestY, 0], {
    role: 'pump_press',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pumpStroke, 0] },
    defaultOpenRatio: pumpDepress
  }));
  const pumpOffset = makeOffsetGroup(pumpPivot, 'pump_depress_offset', {
    rot: [0, 0, 0],
    pos: [0, -pumpDepress * L.pumpStroke, 0]
  });

  const stemGeo = new THREE.CylinderGeometry(L.rStem, L.rStem, 0.12 * S, 18);
  const stemMesh = markNamedPart(makeMesh('pump_stem', stemGeo, matMetal));
  stemMesh.position.set(0, -0.052 * S, 0);
  pumpOffset.add(stemMesh);
  stemGeo.dispose();

  const lockRingGeo = new THREE.TorusGeometry(L.rStem * 1.24, 0.009 * S, 8, 20);
  const lockRing = makeMesh('pump_lock_ring', lockRingGeo, matMetalDark);
  lockRing.rotation.x = Math.PI * 0.5;
  lockRing.position.set(0, -0.016 * S, 0);
  pumpOffset.add(lockRing);
  lockRingGeo.dispose();

  const headCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHead * 0.84, 0],
    [L.rHead, 0.016 * S],
    [L.rHead, 0.068 * S],
    [L.rHead * 0.90, 0.088 * S],
    [L.rHead * 0.62, 0.090 * S],
    [0, 0.081 * S]
  ], 28));
  const headCap = markNamedPart(makeMesh('pump_head_cap', headCapGeo, matMetal));
  pumpOffset.add(headCap);
  headCapGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, 0], [L.rHead * 0.56, 0.005 * S], [L.rHead * 0.56, 0.010 * S], [0, 0.004 * S]
  ], 24);
  const headInlay = makeMesh('pump_head_inlay', inlayGeo, matMetalDark);
  headInlay.position.set(0, 0.080 * S, 0);
  pumpOffset.add(headInlay);
  inlayGeo.dispose();

  const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const rearGrip = makeMesh('pump_rear_grip', rearGripGeo, matMetalDark);
  rearGrip.position.set(0, 0.044 * S, -L.rHead + 0.002 * S);
  pumpOffset.add(rearGrip);
  rearGripGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, 0.046 * S, L.rHead * 0.52],
    [0, 0.056 * S, L.rHead + 0.072 * S],
    [0, 0.044 * S, L.rHead + 0.162 * S],
    [0, L.spoutEndY, L.spoutEndZ]
  ], [0.025 * S, 0.021 * S, 0.018 * S, 0.016 * S], 18, 14, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('pump_spout', spoutGeo, matMetal));
  pumpOffset.add(spoutMesh);
  spoutGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(0.0175 * S, 0.0045 * S, 8, 16);
  const nozzleFerrule = makeMesh('pump_nozzle_ferrule', ferruleGeo, matMetalDark);
  nozzleFerrule.position.set(0, L.spoutEndY + 0.004 * S, L.spoutEndZ - 0.004 * S);
  nozzleFerrule.rotation.x = 0.58;
  pumpOffset.add(nozzleFerrule);
  ferruleGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 10);
  const nozzleBore = makeMesh('pump_nozzle_bore', boreGeo, matRubber, false);
  nozzleBore.position.set(0, L.spoutEndY - 0.002 * S, L.spoutEndZ + 0.002 * S);
  nozzleBore.rotation.x = 0.58;
  pumpOffset.add(nozzleBore);
  boreGeo.dispose();

  const beadRadius = (0.012 + pumpDepress * 0.008) * S;
  const beadGeo = new THREE.SphereGeometry(beadRadius, 10, 8);
  const soapBead = makeMesh('pump_soap_bead', beadGeo, matLiquid, false);
  soapBead.position.set(0, L.spoutEndY - beadRadius * 0.9, L.spoutEndZ + 0.006 * S);
  soapBead.scale.set(0.88, 1.22, 0.88);
  pumpOffset.add(soapBead);
  beadGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.pumpRestY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_fx', pumpOffset, [0, L.spoutEndY - 0.012 * S, L.spoutEndZ + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_soap_dispenser',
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