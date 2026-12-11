// Asset: spray_cleaner_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial product showcase spray cleaner bottle with sculpted ergonomic flask,
// articulated trigger lever, rotatable nozzle selector, and optional display plinth.

export const meta = {
  id: 'spray_cleaner_bottle',
  name: 'Spray Cleaner Bottle',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'bottle', 'cleaner', 'spray', 'household', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top-center showcase callout anchor above the sprayer head',
    nozzle_fx: 'Front atomizer orifice for mist or spray VFX particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_fresh',
      options: ['ocean_fresh', 'citrus_spark', 'botanical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.84,
      max: 1.16,
      step: 0.04
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyClip: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ocean Fresh Hero',
      values: { colorway: 'ocean_fresh', accentColor: '', bottleWidth: 1.0, hasPedestal: true, hasSafetyClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Botanical Refill',
      values: { colorway: 'botanical_mint', accentColor: '', bottleWidth: 0.84, hasPedestal: false, hasSafetyClip: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Citrus Display',
      values: { colorway: 'citrus_spark', accentColor: '', bottleWidth: 1.16, hasPedestal: true, hasSafetyClip: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV Night Showcase',
      values: { colorway: 'ocean_fresh', accentColor: '#00E5FF', bottleWidth: 1.0, hasPedestal: true, hasSafetyClip: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Countertop Bottle',
      values: { colorway: 'citrus_spark', accentColor: '#FF9E2C', bottleWidth: 1.12, hasPedestal: false, hasSafetyClip: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'microfiber_cleaning_cloth',
    'foaming_soap_dispenser',
    'cleaning_caddy_bucket',
    'glass_squeegee_tool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_fresh', 'citrus_spark', 'botanical_mint'], 'ocean_fresh');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleWidth = clamp(options.bottleWidth, 0.84, 1.16, 1.0);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasSafetyClip = options.hasSafetyClip !== undefined ? Boolean(options.hasSafetyClip) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, bottleWidth, hasPedestal, hasSafetyClip, nightMode, scale: S });

  const PALETTES = {
    ocean_fresh: {
      bottle: '#EDF4FA', shroud: '#2A72C8', trigger: '#1F569C', collar: '#DCE6F0',
      metal: '#B8C4D0', grip: '#2C3542', plinth: '#232832', liquid: '#00C8F0',
      labelBg: '#164A8A', labelAccent: '#38D6FF', brand: 'PUREMIST', sub: 'OCEAN SURFACE CLEANER'
    },
    citrus_spark: {
      bottle: '#FFF7EA', shroud: '#E87A24', trigger: '#C65D14', collar: '#F5E7D2',
      metal: '#D4A24C', grip: '#3A322C', plinth: '#2B2520', liquid: '#FFB020',
      labelBg: '#C85212', labelAccent: '#FFD24C', brand: 'CITRUSPRO', sub: 'DEGREASER FORMULA'
    },
    botanical_mint: {
      bottle: '#EEF7F2', shroud: '#2F8A62', trigger: '#226A4A', collar: '#DDF0E6',
      metal: '#B8C4D0', grip: '#293832', plinth: '#222C28', liquid: '#3FD685',
      labelBg: '#1D5C40', labelAccent: '#6CE8A4', brand: 'VERDEMIST', sub: 'BOTANICAL BIO-CLEAN'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_fresh;
  const glowHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthH = hasPedestal ? 0.082 * S : 0;
  const rPlinth = 0.31 * S;
  const bottleBaseY = hasPedestal ? plinthH - 0.004 * S : 0;
  const bodyH = 0.66 * S;
  const bodyRx = 0.172 * bottleWidth * S;
  const bodyRz = 0.132 * S;
  const rNeck = 0.060 * S;
  const rCollar = 0.076 * S;
  const collarH = 0.084 * S;
  const shoulderTopY = bottleBaseY + bodyH;
  const collarTopY = shoulderTopY + collarH;
  const headOriginY = collarTopY + 0.078 * S;
  const headW = 0.096 * S;
  const nozzleY = headOriginY + 0.032 * S;
  const nozzleTipZ = 0.215 * S;
  const L = strictLayout({
    S, plinthH, rPlinth, bottleBaseY, bodyH, bodyRx, bodyRz,
    rNeck, rCollar, collarH, shoulderTopY, collarTopY,
    headOriginY, headW, nozzleY, nozzleTipZ, hasPedestal, hasSafetyClip
  });

  const matBottle = makeMat('mat_spray_bottle', 'primary_surface', {
    color: pal.bottle, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.18
  });
  const matShroud = makeMat('mat_spray_shroud', 'cloth_accent', {
    color: pal.shroud, roughness: 0.32, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matTrigger = makeMat('mat_spray_trigger', 'secondary_trim', {
    color: pal.trigger, roughness: 0.36, metalness: 0.06
  });
  const matCollar = makeMat('mat_spray_collar', 'primary_surface', {
    color: pal.collar, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_spray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_spray_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_spray_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_spray_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_spray_liquid', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_fresh;
    const gHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_spray_bottle) matByName.mat_spray_bottle.color.set(p.bottle);
    if (matByName.mat_spray_shroud) matByName.mat_spray_shroud.color.set(p.shroud);
    if (matByName.mat_spray_trigger) matByName.mat_spray_trigger.color.set(p.trigger);
    if (matByName.mat_spray_collar) matByName.mat_spray_collar.color.set(p.collar);
    if (matByName.mat_spray_metal) matByName.mat_spray_metal.color.set(p.metal);
    if (matByName.mat_spray_grip) matByName.mat_spray_grip.color.set(p.grip);
    if (matByName.mat_spray_plinth) matByName.mat_spray_plinth.color.set(p.plinth);
    if (matByName.mat_spray_liquid) {
      matByName.mat_spray_liquid.color.set(gHex);
      setDayEmissive(matByName.mat_spray_liquid, gHex, 0.22);
      setNightEmissive(matByName.mat_spray_liquid, gHex, 1.40);
    }
  });

  const makeSuperellipse = (n = 20, exp = 2.6) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp);
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp);
      pts.push([sx, sy]);
    }
    return pts;
  };

  if (L.hasPedestal) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.94, 0],
      [L.rPlinth, 0.012 * S],
      [L.rPlinth, L.plinthH - 0.014 * S],
      [L.rPlinth * 0.94, L.plinthH],
      [0, L.plinthH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimRing = makeMesh('plinth_metal_ring', new THREE.TorusGeometry(L.rPlinth * 0.96, 0.008 * S, 8, 32), matMetal);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.set(0, L.plinthH - 0.006 * S, 0);
    animGroup.add(trimRing);

    const glowRing = makeMesh('plinth_glow_ring', new THREE.TorusGeometry(L.rPlinth * 0.99, 0.005 * S, 8, 32), matLiquid, false);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, L.plinthH * 0.45, 0);
    animGroup.add(glowRing);

    const footGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matMetal);
      foot.position.set(Math.cos(ang) * L.rPlinth * 0.72, 0.009 * S, Math.sin(ang) * L.rPlinth * 0.72);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('plinth_spec_bezel', makeRoundedBox(0.24 * S, 0.062 * S, 0.032 * S, 0.008 * S, 2, 2.5), matMetal));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0.002 * S, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_spray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121822';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`${pal.brand} 500mL`, w * 0.5, h * 0.42, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 26px sans-serif';
      ctx2d.fillText('ECO-TRIGGER SERIES', w * 0.5, h * 0.75, w - 48);
    }, {
      width: 512, height: 160, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_spec_face', plaqueBezel, matPlaque, [0.21 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const ovalProfile = makeSuperellipse(20, 2.6);
  const circleProfile = makeSuperellipse(20, 2.0);
  const bottlePath = [
    [0, L.bottleBaseY, 0],
    [0, L.bottleBaseY + L.bodyH * 0.25, 0],
    [0, L.bottleBaseY + L.bodyH * 0.55, 0],
    [0, L.bottleBaseY + L.bodyH * 0.78, 0],
    [0, L.shoulderTopY, 0]
  ];
  const bottleStations = [
    { t: 0.00, profile: ovalProfile, scaleX: L.bodyRx * 0.86, scaleY: L.bodyRz * 0.86 },
    { t: 0.06, profile: ovalProfile, scaleX: L.bodyRx * 0.98, scaleY: L.bodyRz * 0.98 },
    { t: 0.34, profile: ovalProfile, scaleX: L.bodyRx * 1.00, scaleY: L.bodyRz * 1.00 },
    { t: 0.56, profile: ovalProfile, scaleX: L.bodyRx * 0.95, scaleY: L.bodyRz * 0.96 },
    { t: 0.72, profile: ovalProfile, scaleX: L.bodyRx * 0.72, scaleY: L.bodyRz * 0.82 },
    { t: 0.88, profile: circleProfile, scaleX: L.rNeck * 1.26, scaleY: L.rNeck * 1.26 },
    { t: 1.00, profile: circleProfile, scaleX: L.rNeck, scaleY: L.rNeck }
  ];
  const bottleGeo = makeLoftSurface(bottlePath, bottleStations, {
    tubularSeg: 24, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bottleMesh = markNamedPart(makeMesh('bottle_body', bottleGeo, matBottle));
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.bodyRx * 0.84, 0],
    [L.bodyRx * 0.92, 0.012 * S],
    [L.bodyRx * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ], 24, [1.0, 1.0, L.bodyRz / L.bodyRx]);
  const baseRing = markNamedPart(makeMesh('bottle_base_ring', baseRingGeo, matGrip));
  baseRing.position.set(0, L.bottleBaseY, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_spray_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 46, w - 36, h - 86);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.quadraticCurveTo(w * 0.5 + 56, 170, w * 0.5, 212);
    ctx2d.quadraticCurveTo(w * 0.5 - 56, 170, w * 0.5, 86);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 58, 118, 12, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 - 52, 134, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, w * 0.5, 286, w - 64);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, 342, w - 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('99.9% BIO-CLEAN  |  500 mL', w * 0.5, 422, w - 64);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('bottle_front_label', bottleMesh, matFrontLabel, [L.bodyRx * 1.18, L.bodyH * 0.42], {
    face: '+z', offsetUV: [0, -L.bodyH * 0.14], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const matRearLabel = makeCanvasDecal('mat_spray_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIRECTIONS & SAFETY', w * 0.5, 34, w - 40);
    ctx2d.fillStyle = '#243040';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1. Rotate nozzle to SPRAY or STREAM.', 32, 118, w - 64);
    ctx2d.fillText('2. Hold upright 15 cm from surface.', 32, 158, w - 64);
    ctx2d.fillText('3. Wipe clean with microfiber cloth.', 32, 198, w - 64);
    ctx2d.fillStyle = '#556578';
    ctx2d.font = '500 20px sans-serif';
    ctx2d.fillText('Plant-derived surfactants, purified water.', 32, 260, w - 64);
    ctx2d.fillStyle = '#18202A';
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(116 + i * 12, 340, bw, 96);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('500 mL  /  16.9 FL OZ', w * 0.5, 464, w - 64);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04 });
  mountSurfaceDecal('bottle_rear_label', bottleMesh, matRearLabel, [L.bodyRx * 1.12, L.bodyH * 0.40], {
    face: '-z', offsetUV: [0, -L.bodyH * 0.14], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const gaugeFrameGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.36, 0.046 * S, 0.006 * S, 2, 2.4);
  const gaugeLiquidGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.27, 0.028 * S, 0.004 * S, 2, 2.4);
  const gaugeGlassGeo = makeRoundedBox(0.008 * S, L.bodyH * 0.32, 0.032 * S, 0.003 * S, 2, 2.4);
  const gripRibGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.072 * S, 0.006 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gFrame = markNamedPart(makeMesh(`sight_gauge_frame_${tag}`, gaugeFrameGeo, matGrip));
    gFrame.position.set(sx * (L.bodyRx * 0.96), L.bottleBaseY + L.bodyH * 0.30, 0);
    const gLiq = makeMesh(`sight_gauge_liquid_${tag}`, gaugeLiquidGeo, matLiquid, false);
    gLiq.position.set(sx * (L.bodyRx * 0.995), L.bottleBaseY + L.bodyH * 0.27, 0);
    const gGlass = makeMesh(`sight_gauge_glass_${tag}`, gaugeGlassGeo, matGlass, false);
    gGlass.position.set(sx * (L.bodyRx * 1.018), L.bottleBaseY + L.bodyH * 0.30, 0);
    animGroup.add(gFrame, gLiq, gGlass);

    for (let ri = 0; ri < 3; ri++) {
      const rib = makeMesh(`waist_grip_rib_${tag}_${ri + 1}`, gripRibGeo, matGrip);
      rib.position.set(sx * (L.bodyRx * 0.76 - ri * 0.004 * S), L.bottleBaseY + L.bodyH * (0.64 + ri * 0.048), 0);
      animGroup.add(rib);
    }
  }
  gaugeFrameGeo.dispose(); gaugeLiquidGeo.dispose(); gaugeGlassGeo.dispose(); gripRibGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.04, 0],
    [L.rCollar * 1.04, L.collarH * 0.16],
    [L.rCollar, L.collarH * 0.22],
    [L.rCollar, L.collarH * 0.88],
    [L.rCollar * 0.92, L.collarH],
    [0, L.collarH]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('bottle_neck_collar', collarGeo, matCollar));
  collarMesh.position.set(0, L.shoulderTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarMetalRing = makeMesh('collar_accent_ring', new THREE.TorusGeometry(L.rCollar * 1.03, 0.009 * S, 8, 24), matMetal);
  collarMetalRing.rotation.x = Math.PI / 2;
  collarMetalRing.position.set(0, L.shoulderTopY + 0.008 * S, 0);
  animGroup.add(collarMetalRing);

  const fluteGeo = makeRoundedBox(0.014 * S, L.collarH * 0.62, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let fi = 0; fi < 8; fi++) {
    const ang = (fi / 8) * Math.PI * 2;
    const flute = makeMesh(`collar_flute_${fi + 1}`, fluteGeo, matCollar);
    flute.position.set(Math.cos(ang) * (L.rCollar + 0.002 * S), L.shoulderTopY + L.collarH * 0.50, Math.sin(ang) * (L.rCollar + 0.002 * S));
    flute.rotation.y = -ang;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.82, 0],
    [L.rNeck * 0.78, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  const neckStem = makeMesh('sprayer_neck_stem', stemGeo, matMetal);
  neckStem.position.set(0, L.collarTopY - 0.012 * S, 0);
  animGroup.add(neckStem);
  stemGeo.dispose();

  const shroudPts = [
    [-0.145 * S, -0.052 * S],
    [-0.168 * S, 0.012 * S],
    [-0.112 * S, 0.086 * S],
    [0.032 * S, 0.098 * S],
    [0.162 * S, 0.068 * S],
    [0.162 * S, -0.004 * S],
    [0.088 * S, -0.022 * S],
    [0.058 * S, -0.062 * S],
    [-0.068 * S, -0.062 * S]
  ];
  const shroudGeo = makeBeveledExtrude(shroudPts, L.headW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 3
  });
  const shroudMesh = markNamedPart(makeMesh('sprayer_head_shroud', shroudGeo, matShroud));
  shroudMesh.position.set(0, L.headOriginY, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const spineInlay = markNamedPart(makeMesh('sprayer_top_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.21 * S, 0.006 * S, 2, 2.5)), matMetal));
  spineInlay.position.set(0, L.headOriginY + 0.094 * S, -0.008 * S);
  spineInlay.rotation.x = 0.08;
  animGroup.add(spineInlay);

  const thumbRest = markNamedPart(makeMesh('sprayer_thumb_rest', makeRoundedBox(L.headW * 0.82, 0.068 * S, 0.032 * S, 0.012 * S, 2, 2.4), matGrip));
  thumbRest.position.set(0, L.headOriginY - 0.018 * S, -0.148 * S);
  thumbRest.rotation.x = -0.35;
  animGroup.add(thumbRest);

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 16);
  const nozzleBarrel = markNamedPart(makeMesh('nozzle_barrel', barrelGeo, matMetal));
  nozzleBarrel.rotation.x = Math.PI / 2;
  nozzleBarrel.position.set(0, L.nozzleY, 0.145 * S);
  animGroup.add(nozzleBarrel);
  barrelGeo.dispose();

  const nozzlePivot = markNamedPart(mountPivotAtLocal('nozzle_tip_pivot', animGroup, [0, L.nozzleY, L.nozzleTipZ], {
    role: 'nozzle_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
  }));
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * 0.042 * S, Math.sin(a) * 0.042 * S]);
  }
  const nozzleCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.056 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const nozzleCap = markNamedPart(makeMesh('nozzle_selector_cap', nozzleCapGeo, matShroud));
  nozzleCap.position.set(0, 0, 0.022 * S);
  nozzlePivot.add(nozzleCap);
  nozzleCapGeo.dispose();

  const orificeGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.012 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const orificeMesh = makeMesh('nozzle_atomizer_orifice', orificeGeo, matMetal);
  orificeMesh.rotation.x = Math.PI / 2;
  orificeMesh.position.set(0, 0, 0.046 * S);
  nozzlePivot.add(orificeMesh);
  orificeGeo.dispose();

  const modeDot = makeMesh('nozzle_mode_dot', new THREE.SphereGeometry(0.009 * S, 8, 6), matLiquid, false);
  modeDot.position.set(0, 0.040 * S, 0.026 * S);
  nozzlePivot.add(modeDot);

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.headOriginY - 0.020 * S, 0.095 * S], {
    role: 'trigger_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
  }));
  const triggerPts = [
    [-0.016 * S, 0.016 * S],
    [0.022 * S, 0.016 * S],
    [0.072 * S, -0.024 * S],
    [0.092 * S, -0.095 * S],
    [0.114 * S, -0.172 * S],
    [0.088 * S, -0.184 * S],
    [0.058 * S, -0.105 * S],
    [0.036 * S, -0.034 * S],
    [-0.016 * S, -0.014 * S]
  ];
  const triggerGeo = makeBeveledExtrude(triggerPts, 0.044 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const triggerMesh = markNamedPart(makeMesh('sprayer_trigger_lever', triggerGeo, matTrigger));
  triggerPivot.add(triggerMesh);
  triggerGeo.dispose();

  const plungerRod = makeStrutBetween('trigger_plunger_rod', [0, -0.026 * S, 0.028 * S], [0, -0.026 * S, -0.048 * S], 0.010 * S, matMetal, {
    embed: 0.010 * S, radialSeg: 10, parent: triggerPivot
  });
  const trigPadGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let pi = 0; pi < 3; pi++) {
    const pad = makeMesh(`trigger_grip_pad_${pi + 1}`, trigPadGeo, matGrip);
    pad.position.set(0, -0.068 * S - pi * 0.036 * S, 0.088 * S + pi * 0.012 * S);
    pad.rotation.x = -0.32;
    triggerPivot.add(pad);
  }
  trigPadGeo.dispose();

  if (L.hasSafetyClip) {
    const clipRing = markNamedPart(makeMesh('safety_clip_collar', new THREE.TorusGeometry(L.rNeck * 0.92, 0.011 * S, 8, 20, Math.PI * 1.45), matLiquid));
    clipRing.rotation.set(Math.PI / 2, 0, Math.PI * 0.78);
    clipRing.position.set(0, L.collarTopY + 0.016 * S, 0);
    animGroup.add(clipRing);

    const clipTab = makeMesh('safety_clip_tab', makeRoundedBox(0.036 * S, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.4), matLiquid);
    clipTab.position.set(0, L.collarTopY + 0.016 * S, L.rNeck + 0.030 * S);
    animGroup.add(clipTab);
  }

  addSocket('label_anchor', animGroup, [0, L.headOriginY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_fx', nozzlePivot, [0, 0, 0.068 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_spray_bottle_main',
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