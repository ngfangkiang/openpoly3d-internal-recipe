// Asset: cozy_hot_water_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'cozy_hot_water_bottle',
  name: 'Cozy Hot Water Bottle',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'removable_knit_cover', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'hot_water_bottle', 'cozy', 'winter', 'home', 'wellness', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating label or product callout anchor above the funnel neck',
    top_cap_fx: 'Steam or warmth status VFX anchor above the screw stopper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_knit',
      options: ['crimson_knit', 'sage_botanical', 'oatmeal_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasKnitCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayStand: {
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
      label: 'Crimson Knit Hero',
      values: { colorway: 'crimson_knit', accentColor: '', bottleThickness: 0.24, hasKnitCover: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Sage Classic',
      values: { colorway: 'sage_botanical', accentColor: '', bottleThickness: 0.18, hasKnitCover: false, hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Plush Nordic Jumbo',
      values: { colorway: 'oatmeal_nordic', accentColor: '', bottleThickness: 0.32, hasKnitCover: true, hasDisplayStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Glow Display',
      values: { colorway: 'crimson_knit', accentColor: '#FF9E2C', bottleThickness: 0.26, hasKnitCover: true, hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ribbed Rubber Showcase',
      values: { colorway: 'sage_botanical', accentColor: '#00E5FF', bottleThickness: 0.22, hasKnitCover: false, hasDisplayStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_herbal_tea_mug',
    'knit_throw_blanket_roll',
    'aromatherapy_reed_diffuser',
    'bedside_warm_nightlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_knit', 'sage_botanical', 'oatmeal_nordic'], 'crimson_knit');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleThickness = clamp(options.bottleThickness, 0.18, 0.32, 0.24);
  const hasKnitCover = options.hasKnitCover !== undefined ? Boolean(options.hasKnitCover) : true;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleThickness, hasKnitCover, hasDisplayStand, nightMode, scale: S
  });

  const PALETTES = {
    crimson_knit: {
      rubber: '#C93B4B',
      rubberDark: '#9A2736',
      knit: '#E8D5C4',
      knitTrim: '#B53847',
      stopper: '#F4EDE2',
      wood: '#8C5B38',
      plinth: '#2A2524',
      metal: '#D4A24C',
      glow: '#FF9E2C'
    },
    sage_botanical: {
      rubber: '#4B8667',
      rubberDark: '#346149',
      knit: '#DCE6DC',
      knitTrim: '#3B7356',
      stopper: '#F2F4EE',
      wood: '#9C6B3F',
      plinth: '#252C2A',
      metal: '#C9A86A',
      glow: '#3FB950'
    },
    oatmeal_nordic: {
      rubber: '#D98E54',
      rubberDark: '#AD6935',
      knit: '#F2E7D8',
      knitTrim: '#C47B48',
      stopper: '#FAF5EC',
      wood: '#6E4726',
      plinth: '#2C2826',
      metal: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_knit;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = 0.64 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.42 * S;
  const bodyW = 0.56 * S;
  const bodyH = 0.72 * S;
  const bodyD = bottleThickness * S;
  const basePadH = 0.032 * S;
  const bottleBaseY = hasDisplayStand ? (plinthH + 0.026 * S) : basePadH;
  const bodyCenterY = bottleBaseY + bodyH * 0.5;
  const neckBaseY = bottleBaseY + bodyH - 0.024 * S;
  const neckH = 0.21 * S;
  const funnelTopY = neckBaseY + neckH;
  const rNeckInner = 0.056 * S;
  const rNeckOuter = 0.074 * S;
  const rFunnelLip = 0.124 * S;
  const stopperY = funnelTopY - 0.044 * S;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD,
    bodyW, bodyH, bodyD, basePadH,
    bottleBaseY, bodyCenterY,
    neckBaseY, neckH, funnelTopY,
    rNeckInner, rNeckOuter, rFunnelLip, stopperY
  });

  const matRubber = makeMat('mat_hwb_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matRubberDark = makeMat('mat_hwb_rubber_dark', 'secondary_trim', {
    color: pal.rubberDark, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matKnit = makeMat('mat_hwb_knit', 'cloth_accent', {
    color: pal.knit, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matKnitTrim = makeMat('mat_hwb_knit_trim', 'cloth_accent', {
    color: pal.knitTrim, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStopper = makeMat('mat_hwb_stopper', 'secondary_trim', {
    color: pal.stopper, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35
  });
  const matWood = makeMat('mat_hwb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matPlinth = makeMat('mat_hwb_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_hwb_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_hwb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_knit;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hwb_rubber) matByName.mat_hwb_rubber.color.set(p.rubber);
    if (matByName.mat_hwb_rubber_dark) matByName.mat_hwb_rubber_dark.color.set(p.rubberDark);
    if (matByName.mat_hwb_knit) matByName.mat_hwb_knit.color.set(p.knit);
    if (matByName.mat_hwb_knit_trim) matByName.mat_hwb_knit_trim.color.set(p.knitTrim);
    if (matByName.mat_hwb_stopper) matByName.mat_hwb_stopper.color.set(p.stopper);
    if (matByName.mat_hwb_wood) matByName.mat_hwb_wood.color.set(p.wood);
    if (matByName.mat_hwb_plinth) matByName.mat_hwb_plinth.color.set(p.plinth);
    if (matByName.mat_hwb_metal) matByName.mat_hwb_metal.color.set(p.metal);
    if (matByName.mat_hwb_glow) {
      matByName.mat_hwb_glow.color.set(g);
      setDayEmissive(matByName.mat_hwb_glow, g, 0.28);
      setNightEmissive(matByName.mat_hwb_glow, g, 1.45);
    }
    if (matByName.mat_hwb_plaque_decal) {
      setDayEmissive(matByName.mat_hwb_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_hwb_plaque_decal, g, 1.25);
    }
  });

  // ---- Primary Rubber Bottle Bladder ----
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, Math.min(L.bodyD * 0.44, 0.11 * S), 3, 2.35);
  const bodyMesh = markNamedPart(makeMesh('bottle_body', bodyGeo, matRubber));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const basePadGeo = makeRoundedBox(L.bodyW * 0.62, L.basePadH, L.bodyD * 0.68, 0.012 * S, 2, 2.5);
  const basePadMesh = makeMesh('bottle_bottom_foot_pad', basePadGeo, matRubberDark);
  basePadMesh.position.set(0, L.bottleBaseY - L.basePadH * 0.35, 0);
  animGroup.add(basePadMesh);
  basePadGeo.dispose();

  // Molded perimeter seam flange around bladder silhouette
  const halfW = L.bodyW * 0.5 - 0.004 * S;
  const yBot = L.bottleBaseY + 0.075 * S;
  const yTop = L.bottleBaseY + L.bodyH - 0.075 * S;
  const seamPts = [
    [0, L.bottleBaseY + 0.006 * S, 0],
    [halfW * 0.66, L.bottleBaseY + 0.016 * S, 0],
    [halfW, yBot, 0],
    [halfW, L.bodyCenterY, 0],
    [halfW, yTop, 0],
    [halfW * 0.64, L.bottleBaseY + L.bodyH - 0.012 * S, 0],
    [0, L.bottleBaseY + L.bodyH - 0.004 * S, 0],
    [-halfW * 0.64, L.bottleBaseY + L.bodyH - 0.012 * S, 0],
    [-halfW, yTop, 0],
    [-halfW, L.bodyCenterY, 0],
    [-halfW, yBot, 0],
    [-halfW * 0.66, L.bottleBaseY + 0.016 * S, 0]
  ];
  const seamGeo = makeTaperedTube(seamPts, 0.016 * S, 28, 8, { closed: true, profile: 'round' });
  const seamMesh = makeMesh('bottle_seam_rim', seamGeo, matRubberDark);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // Ergonomic side palm-grip bolsters
  const sideGripGeo = makeRoundedBox(0.030 * S, L.bodyH * 0.44, L.bodyD * 0.46, 0.012 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`bottle_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matRubberDark);
    grip.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterY, 0);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  // ---- Sculpted Shoulder Collar, Flared Funnel Neck & Hanging Tab ----
  const shoulderGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckOuter * 1.95, 0],
    [L.rNeckOuter * 1.68, 0.022 * S],
    [L.rNeckOuter * 1.24, 0.056 * S],
    [0, 0.056 * S]
  ], 18, [1.22, 1.0, 0.88]);
  const shoulderMesh = markNamedPart(makeMesh('bottle_shoulder_collar', shoulderGeo, matRubber));
  shoulderMesh.position.set(0, L.neckBaseY - 0.014 * S, 0);
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const funnelGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckOuter * 1.18, 0],
    [L.rNeckOuter * 1.05, L.neckH * 0.18],
    [L.rNeckOuter * 0.94, L.neckH * 0.44],
    [L.rNeckOuter * 1.08, L.neckH * 0.64],
    [L.rFunnelLip * 0.92, L.neckH * 0.84],
    [L.rFunnelLip, L.neckH * 0.94],
    [L.rFunnelLip * 0.95, L.neckH],
    [L.rFunnelLip * 0.82, L.neckH],
    [L.rNeckInner * 1.08, L.neckH * 0.64],
    [L.rNeckInner, L.neckH * 0.36],
    [0, L.neckH * 0.34]
  ], 22);
  const funnelMesh = markNamedPart(makeMesh('bottle_funnel_neck', funnelGeo, matRubber));
  funnelMesh.position.set(0, L.neckBaseY, 0);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  const neckRingGeo = new THREE.TorusGeometry(L.rNeckOuter * 1.02, 0.014 * S, 8, 20);
  const neckRing = makeMesh('bottle_neck_ring', neckRingGeo, matRubberDark);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.neckBaseY + L.neckH * 0.44, 0);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  // Asymmetric hanging ear tab with circular hole on right shoulder (-X)
  const rTabHole = 0.017 * S;
  const holePts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    holePts.push([0.014 * S + Math.cos(a) * rTabHole, Math.sin(a) * rTabHole]);
  }
  const tabGeo = makeBeveledExtrude(
    [
      [-0.042 * S, -0.036 * S],
      [0.044 * S, -0.034 * S],
      [0.056 * S, 0],
      [0.044 * S, 0.034 * S],
      [-0.042 * S, 0.036 * S]
    ],
    0.022 * S, 0.005 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [holePts] }
  );
  const hangTab = markNamedPart(makeMesh('bottle_hang_tab', tabGeo, matRubberDark));
  hangTab.position.set(-(L.rNeckOuter * 1.12 + 0.024 * S), L.neckBaseY + L.neckH * 0.44, 0);
  hangTab.rotation.y = Math.PI;
  animGroup.add(hangTab);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(rTabHole + 0.003 * S, 0.0055 * S, 8, 16);
  const grommetMesh = makeMesh('bottle_hang_grommet', grommetGeo, matMetal);
  grommetMesh.position.set(-(L.rNeckOuter * 1.12 + 0.038 * S), L.neckBaseY + L.neckH * 0.44, 0);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // ---- Screw Stopper Pivot (Zeroed Rest Pose) ----
  const stopperPivot = markNamedPart(mountPivotAtLocal('stopper_pivot', animGroup, [0, L.stopperY, 0], {
    role: 'rotary_cap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const gasketGeo = new THREE.TorusGeometry(L.rNeckInner * 0.92, 0.010 * S, 8, 18);
  const gasketMesh = makeMesh('stopper_gasket', gasketGeo, matRubberDark);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, -0.008 * S, 0);
  stopperPivot.add(gasketMesh);
  gasketGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rNeckInner * 0.86, -0.024 * S],
    [L.rNeckInner * 0.92, 0.004 * S],
    [L.rNeckInner * 1.14, 0.008 * S],
    [L.rNeckInner * 1.14, 0.034 * S],
    [L.rNeckInner * 1.02, 0.044 * S],
    [0, 0.046 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('stopper_cap', capGeo, matStopper));
  stopperPivot.add(capMesh);
  capGeo.dispose();

  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNeckInner * 2.15, 0.038 * S, 0.032 * S, 0.010 * S, 2, 2.5));
  const gripBar = makeMesh('stopper_grip_bar', gripBarGeo, matStopper);
  gripBar.position.set(0, 0.056 * S, 0);
  stopperPivot.add(gripBar);
  gripBarGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const gCap = makeMesh(`stopper_grip_cap_${sx > 0 ? 'l' : 'r'}`, gripCapGeo, matMetal);
    gCap.position.set(sx * (L.rNeckInner * 1.08), 0.056 * S, 0);
    stopperPivot.add(gCap);
  }
  gripCapGeo.dispose();

  // ---- Localized Thermal Indicator (core_pivot) ----
  const thermoZ = L.rNeckOuter * 1.04;
  const thermoY = L.neckBaseY + L.neckH * 0.44;
  const thermoBezelGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
  const thermoBezel = makeMesh('thermo_bezel', thermoBezelGeo, matMetal);
  thermoBezel.position.set(0, thermoY, thermoZ);
  animGroup.add(thermoBezel);
  thermoBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, thermoY, thermoZ + 0.004 * S], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const coreGem = makeMesh('thermo_core_gem', coreGeo, matGlow, false);
  coreGem.scale.set(1.0, 1.0, 0.55);
  corePivot.add(coreGem);
  coreGeo.dispose();

  // ---- Conditional Structure A: Cozy Knitted Sweater Cover vs Bare Ribbed Rubber ----
  if (hasKnitCover) {
    const knitW = L.bodyW + 0.032 * S;
    const knitH = L.bodyH * 0.94;
    const knitD = L.bodyD + 0.030 * S;
    const knitSleeveGeo = makeRoundedBox(knitW, knitH, knitD, Math.min(knitD * 0.44, 0.115 * S), 3, 2.3);
    const knitSleeve = markNamedPart(makeMesh('knit_body_sleeve', knitSleeveGeo, matKnit));
    knitSleeve.position.set(0, L.bodyCenterY - 0.008 * S, 0);
    animGroup.add(knitSleeve);
    knitSleeveGeo.dispose();

    const collarCuffGeo = makeLatheProfile([
      [0, 0],
      [L.rNeckOuter * 1.72, 0],
      [L.rNeckOuter * 1.66, 0.032 * S],
      [L.rNeckOuter * 1.48, 0.072 * S],
      [L.rNeckOuter * 1.38, 0.088 * S],
      [0, 0.088 * S]
    ], 18, [1.14, 1.0, 0.92]);
    const collarCuff = markNamedPart(makeMesh('knit_collar_cuff', collarCuffGeo, matKnitTrim));
    collarCuff.position.set(0, L.neckBaseY - 0.020 * S, 0);
    animGroup.add(collarCuff);
    collarCuffGeo.dispose();

    const hemCuffGeo = makeRoundedBox(knitW * 0.92, 0.056 * S, knitD * 0.92, 0.022 * S, 2, 2.4);
    const hemCuff = makeMesh('knit_hem_cuff', hemCuffGeo, matKnitTrim);
    hemCuff.position.set(0, L.bottleBaseY + 0.038 * S, 0);
    animGroup.add(hemCuff);
    hemCuffGeo.dispose();

    // Sculpted vertical cable-knit braids on both front (+Z) and back (-Z)
    const braidGeo = makeRoundedBox(0.036 * S, knitH * 0.72, 0.020 * S, 0.009 * S, 2, 2.2);
    const braidXs = [-knitW * 0.30, -knitW * 0.11, knitW * 0.11, knitW * 0.30];
    for (const [bIdx, bx] of braidXs.entries()) {
      const braidF = makeMesh(`knit_cable_f_${bIdx + 1}`, braidGeo, matKnit);
      braidF.position.set(bx, L.bodyCenterY - 0.006 * S, knitD * 0.5 + 0.002 * S);
      animGroup.add(braidF);

      const braidB = makeMesh(`knit_cable_b_${bIdx + 1}`, braidGeo, matKnit);
      braidB.position.set(bx, L.bodyCenterY - 0.006 * S, -(knitD * 0.5 + 0.002 * S));
      animGroup.add(braidB);
    }
    braidGeo.dispose();

    // Wooden decorative placket buttons on upper-left chest
    const rButton = 0.024 * S;
    const btnGeo = makeLatheProfile([
      [0, -0.007 * S],
      [rButton, -0.007 * S],
      [rButton, 0.005 * S],
      [rButton * 0.84, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    for (const [bi, byOff] of [0.16 * S, 0.095 * S].entries()) {
      const btn = makeMesh(`knit_wood_button_${bi + 1}`, btnGeo, matWood);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(knitW * 0.24, L.bodyCenterY + byOff, knitD * 0.5 + 0.010 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    // Cozy drawstring cords + twin fuzzy pom-poms at collar
    const rPom = 0.032 * S;
    const pomGeo = makeSmoothBlob(rPom, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 4.0, seed: 11 });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cordGeo = makeTaperedTube([
        [sx * 0.022 * S, L.neckBaseY + 0.020 * S, L.rNeckOuter * 1.38],
        [sx * 0.048 * S, L.neckBaseY - 0.048 * S, knitD * 0.5 + 0.018 * S],
        [sx * 0.068 * S, L.neckBaseY - 0.125 * S, knitD * 0.5 + 0.020 * S]
      ], 0.0085 * S, 10, 6);
      animGroup.add(makeMesh(`knit_cord_${tag}`, cordGeo, matKnitTrim));
      cordGeo.dispose();

      const pom = makeMesh(`knit_pom_${tag}`, pomGeo, matKnitTrim);
      pom.position.set(sx * 0.072 * S, L.neckBaseY - 0.145 * S, knitD * 0.5 + 0.022 * S);
      animGroup.add(pom);
    }
    pomGeo.dispose();

    // Stitched woven brand patch on front knit surface
    const patchGeo = makeRoundedBox(0.16 * S, 0.088 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const patchMesh = markNamedPart(makeMesh('knit_brand_patch', patchGeo, matWood));
    patchMesh.position.set(0, L.bodyCenterY - 0.14 * S, knitD * 0.5 + 0.006 * S);
    animGroup.add(patchMesh);
    patchGeo.dispose();

    const matPatchDecal = makeCanvasDecal('mat_hwb_patch_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5C3A21';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8D5C4';
      ctx2d.lineWidth = 8;
      ctx2d.setLineDash([14, 10]);
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('COZY 2.0L', w * 0.5, h * 0.52, w - 56);
    }, { width: 320, height: 160, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('knit_brand_patch_decal', patchMesh, matPatchDecal, [0.138 * S, 0.068 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear woven care-tag medallion on back knit surface for rich back_34 view
    const backTagGeo = makeRoundedBox(0.14 * S, 0.072 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const backTagMesh = makeMesh('knit_rear_care_tag', backTagGeo, matKnitTrim);
    backTagMesh.position.set(0, L.bodyCenterY - 0.16 * S, -(knitD * 0.5 + 0.005 * S));
    animGroup.add(backTagMesh);
    backTagGeo.dispose();
  } else {
    // Bare molded rubber hot water bottle: classic thermal ribs + front medallion + rear spec recess
    const ribGeo = makeRoundedBox(L.bodyW * 0.68, 0.022 * S, 0.018 * S, 0.008 * S, 2, 2.3);
    const ribYs = [-0.21 * S, -0.14 * S, 0.14 * S, 0.21 * S];
    for (const [rIdx, ry] of ribYs.entries()) {
      const ribF = makeMesh(`bottle_rib_f_${rIdx + 1}`, ribGeo, matRubberDark);
      ribF.position.set(0, L.bodyCenterY + ry, L.bodyD * 0.5 + 0.001 * S);
      animGroup.add(ribF);

      const ribB = makeMesh(`bottle_rib_b_${rIdx + 1}`, ribGeo, matRubberDark);
      ribB.position.set(0, L.bodyCenterY + ry, -(L.bodyD * 0.5 + 0.001 * S));
      animGroup.add(ribB);
    }
    ribGeo.dispose();

    const rMedal = 0.092 * S;
    const medalGeo = makeLatheProfile([
      [0, -0.008 * S],
      [rMedal, -0.008 * S],
      [rMedal, 0.006 * S],
      [rMedal * 0.90, 0.010 * S],
      [0, 0.010 * S]
    ], 20);
    const frontMedal = markNamedPart(makeMesh('bottle_front_medallion', medalGeo, matRubberDark));
    frontMedal.rotation.x = Math.PI / 2;
    frontMedal.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontMedal);
    medalGeo.dispose();

    const matMedalDecal = makeCanvasDecal('mat_hwb_medal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.rubber;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.quadraticCurveTo(w * 0.66, h * 0.48, w * 0.5, h * 0.62);
      ctx2d.quadraticCurveTo(w * 0.34, h * 0.48, w * 0.5, h * 0.22);
      ctx2d.fill();
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('2.0 L', w * 0.5, h * 0.79, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.04 });
    mountSurfaceDecal('bottle_front_badge_decal', frontMedal, matMedalDecal, [rMedal * 1.65, rMedal * 1.65], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPanelGeo = makeRecessedPanel(0.24 * S, 0.16 * S, 0.022 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    const rearPanel = markNamedPart(makeMesh('bottle_rear_panel', rearPanelGeo, matRubberDark));
    rearPanel.position.set(0, L.bodyCenterY, -(L.bodyD * 0.5 - 0.002 * S));
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const matRearSpec = makeCanvasDecal('mat_hwb_rear_spec', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.rubberDark;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2E7D8';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('MAX 2/3 FILL', w * 0.5, h * 0.40, w - 40);
      ctx2d.font = '26px sans-serif';
      ctx2d.fillText('BS 1970 RUBBER', w * 0.5, h * 0.70, w - 40);
    }, { width: 320, height: 200, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('bottle_rear_spec_decal', rearPanel, matRearSpec, [0.185 * S, 0.115 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- Conditional Structure B: Retail Showcase Display Plinth & Spec Plaque ----
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.39), 0.011 * S, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Twin brass cradle arms embracing the lower sides of the bottle
    const cradlePadGeo = makeRoundedBox(0.026 * S, 0.085 * S, L.bodyD * 0.62, 0.010 * S, 2, 2.4);
    const armHalfX = L.bodyW * 0.5 + (hasKnitCover ? 0.026 * S : 0.012 * S);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * (L.plinthW * 0.36), L.plinthH - 0.012 * S, 0],
        [sx * (armHalfX + 0.018 * S), L.bottleBaseY + 0.045 * S, 0],
        [sx * armHalfX, L.bottleBaseY + 0.145 * S, 0]
      ], 0.015 * S, 12, 8);
      animGroup.add(makeMesh(`stand_cradle_arm_${tag}`, armGeo, matMetal));
      armGeo.dispose();

      const pad = makeMesh(`stand_cradle_pad_${tag}`, cradlePadGeo, matWood);
      pad.position.set(sx * (armHalfX - 0.004 * S), L.bottleBaseY + 0.135 * S, 0);
      animGroup.add(pad);
    }
    cradlePadGeo.dispose();

    // Front retail spec plaque mounted flush on plinth +Z face
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueGeo, matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_hwb_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181414';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('THERMO BOTTLE · 2L', w * 0.5, h * 0.52, w - 44);
    }, {
      width: 512, height: 140,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- Sockets & Analytical Physics Collider ----
  addSocket('label_anchor', animGroup, [0, L.funnelTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_cap_fx', stopperPivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_hot_water_bottle',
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