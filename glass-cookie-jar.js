// Asset: glass_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (culinary_food) | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
  id: 'glass_cookie_jar',
  name: 'Glass Cookie Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_tabletop', 'food_container', 'customizable_colorway'],
  sceneTags: ['food', 'cookie', 'jar', 'glass', 'bakery', 'kitchen', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the glass cookie jar for handheld pickup and tabletop placement',
    top_stack: 'Top of the lid finial for stacking small kitchen charms or garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_bakery',
      options: ['classic_bakery', 'strawberry_cream', 'midnight_cocoa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cookieCount: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.03
    },
    hasRibbonAndTag: {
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
      label: 'Classic Bakery Jar',
      values: { colorway: 'classic_bakery', accentColor: '', cookieCount: 6, jarHeight: 0.38, hasRibbonAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Treat Jar',
      values: { colorway: 'strawberry_cream', accentColor: '', cookieCount: 3, jarHeight: 0.30, hasRibbonAndTag: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Apothecary Jar',
      values: { colorway: 'classic_bakery', accentColor: '', cookieCount: 9, jarHeight: 0.48, hasRibbonAndTag: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Midnight Fairy-Glow Jar',
      values: { colorway: 'midnight_cocoa', accentColor: '#FF9E2C', cookieCount: 7, jarHeight: 0.40, hasRibbonAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Berry Biscuit Jar',
      values: { colorway: 'strawberry_cream', accentColor: '#FF3B6B', cookieCount: 5, jarHeight: 0.44, hasRibbonAndTag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chocolate_chip_cookie_plate',
    'ceramic_milk_pitcher',
    'bakery_wooden_tray',
    'vintage_brass_whisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_bakery', 'strawberry_cream', 'midnight_cocoa'], 'classic_bakery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cookieCount = clampInt(options.cookieCount, 3, 9, 6);
  const jarHeight = clamp(options.jarHeight, 0.30, 0.48, 0.38);
  const hasRibbonAndTag = options.hasRibbonAndTag !== undefined ? Boolean(options.hasRibbonAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cookieCount, jarHeight, hasRibbonAndTag, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_bakery: {
      cookie: '#D89B58',
      chip: '#3B2314',
      lid: '#9C6B3F',
      cork: '#B88B5A',
      hardware: '#D4A24C',
      ribbon: '#C93B4B',
      tag: '#F6E8CC',
      glass: '#E6F7FF',
      glow: '#FF9E2C'
    },
    strawberry_cream: {
      cookie: '#E6B98A',
      chip: '#D95B7A',
      lid: '#FFF2E6',
      cork: '#C49A6C',
      hardware: '#E0B866',
      ribbon: '#E85D75',
      tag: '#FFF7EC',
      glass: '#F0F9FF',
      glow: '#FF6B9A'
    },
    midnight_cocoa: {
      cookie: '#6E4229',
      chip: '#F4DFC4',
      lid: '#4E3422',
      cork: '#8B6240',
      hardware: '#B8C4D0',
      ribbon: '#2F6FD6',
      tag: '#EAE0CE',
      glass: '#D6ECFF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_bakery;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const coasterH = 0.020 * S;
  const jarH = jarHeight * S;
  const rBelly = 0.136 * S;
  const rBase = 0.110 * S;
  const rCoaster = rBase * 1.06;
  const rNeck = 0.094 * S;
  const rLip = 0.106 * S;
  const shoulderY = coasterH + jarH * 0.72;
  const neckY = coasterH + jarH * 0.86;
  const lipY = coasterH + jarH;
  const lidCapH = 0.036 * S;
  const knobH = 0.046 * S;
  const lidTopY = lipY + lidCapH + knobH;
  const rCookie = 0.054 * S;
  const cookieThick = 0.023 * S;
  const rChip = 0.0085 * S;

  const L = strictLayout({
    S, coasterH, jarH, rBelly, rBase, rCoaster, rNeck, rLip,
    shoulderY, neckY, lipY, lidCapH, knobH, lidTopY,
    rCookie, cookieThick, rChip, cookieCount, hasRibbonAndTag
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlassBase = makeMat('mat_jar_glass_base', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.16,
    transparent: true,
    opacity: 0.52,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matCookie = makeMat('mat_cookie_dough', 'organic_skin', {
    color: pal.cookie,
    roughness: 0.84,
    metalness: 0.0,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matChip = makeMat('mat_cookie_chip', 'organic_skin', {
    color: pal.chip,
    roughness: 0.26,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matLid = makeMat('mat_jar_lid', 'wood_natural', {
    color: pal.lid,
    roughness: 0.52,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matHardware = makeMat('mat_jar_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.68,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTag = makeMat('mat_jar_tag', 'secondary_trim', {
    color: pal.tag,
    roughness: 0.76,
    metalness: 0.0
  });
  const matFairyGlow = makeMat('mat_jar_fairy_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_bakery;
    const rCol = rHex(applied.accentColor, p.ribbon);
    const gCol = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.cookie);
    if (matByName.mat_cookie_chip) matByName.mat_cookie_chip.color.set(p.chip);
    if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_hardware) matByName.mat_jar_hardware.color.set(p.hardware);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(rCol);
    if (matByName.mat_jar_tag) matByName.mat_jar_tag.color.set(p.tag);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_glass_base) matByName.mat_jar_glass_base.color.set(p.glass);
    if (matByName.mat_jar_fairy_glow) {
      matByName.mat_jar_fairy_glow.color.set(gCol);
      setDayEmissive(matByName.mat_jar_fairy_glow, gCol, 0.12);
      setNightEmissive(matByName.mat_jar_fairy_glow, gCol, 1.35);
    }
  });

  const evalOuterR = (y) => {
    if (y <= L.coasterH + 0.025 * S) return L.rBase;
    if (y <= L.shoulderY) {
      const t = (y - (L.coasterH + 0.025 * S)) / Math.max(0.001, L.shoulderY - (L.coasterH + 0.025 * S));
      return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.85 + 0.15);
    }
    if (y <= L.neckY) {
      const t = (y - L.shoulderY) / Math.max(0.001, L.neckY - L.shoulderY);
      const s = t * t * (3 - 2 * t);
      return L.rBelly + (L.rNeck - L.rBelly) * s;
    }
    const t = Math.min(1, (y - L.neckY) / Math.max(0.001, L.lipY - L.neckY));
    return L.rNeck + (L.rLip - L.rNeck) * Math.pow(t, 1.6);
  };

  // 1. Turned wooden/cork coaster plinth
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.96, 0],
    [L.rCoaster, L.coasterH * 0.35],
    [L.rCoaster * 0.98, L.coasterH * 0.85],
    [L.rBase * 0.94, L.coasterH],
    [0, L.coasterH]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_base_coaster', coasterGeo, matLid)));
  coasterGeo.dispose();

  // 2. Thick glass base cushion inside bottom
  const glassBaseGeo = makeLatheProfile([
    [0, L.coasterH + 0.002 * S],
    [L.rBase * 0.88, L.coasterH + 0.002 * S],
    [L.rBase * 0.92, L.coasterH + 0.018 * S],
    [0, L.coasterH + 0.018 * S]
  ], 18);
  animGroup.add(makeMesh('jar_glass_base_disc', glassBaseGeo, matGlassBase, false));
  glassBaseGeo.dispose();

  // 3. Outer apothecary glass jar silhouette
  const glassPts = [
    [0, L.coasterH],
    [L.rBase * 0.92, L.coasterH],
    [L.rBase, L.coasterH + 0.016 * S],
    [L.rBelly * 0.96, L.coasterH + L.jarH * 0.18],
    [L.rBelly, L.coasterH + L.jarH * 0.44],
    [L.rBelly * 0.98, L.shoulderY],
    [L.rNeck * 1.12, L.coasterH + L.jarH * 0.80],
    [L.rNeck, L.neckY],
    [L.rNeck * 1.02, L.lipY - 0.022 * S],
    [L.rLip, L.lipY - 0.009 * S],
    [L.rLip * 0.96, L.lipY],
    [L.rNeck * 0.86, L.lipY],
    [L.rNeck * 0.84, L.neckY],
    [0, L.neckY]
  ];
  const glassGeo = makeLatheProfile(glassPts, 20);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Stacked artisanal cookies with glossy chocolate chips (strictly inside glass inner radius)
  const cookieFloorY = L.coasterH + 0.022 * S;
  const cookieCeilingY = L.shoulderY - 0.015 * S;
  const layerSlots = [
    [0.036, 0.026, 0.0, 0.08, -0.05],
    [-0.038, 0.018, 0.002, -0.06, 0.09],
    [0.004, -0.042, 0.004, 0.07, 0.06],
    [-0.026, -0.022, 0.028, -0.14, -0.10],
    [0.034, -0.012, 0.030, 0.12, 0.11],
    [-0.006, 0.034, 0.032, -0.09, 0.14],
    [0.016, 0.014, 0.058, 0.16, -0.12],
    [-0.024, -0.008, 0.062, -0.18, 0.12],
    [0.002, 0.004, 0.088, 0.10, 0.15]
  ];

  const chipGeo = makeSmoothBlob(L.rChip, { wSeg: 6, hSeg: 5, amp: 0.12, freq: 2.5, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
  const verticalSpan = Math.max(0.06 * S, cookieCeilingY - cookieFloorY - L.cookieThick);

  for (let i = 0; i < L.cookieCount; i++) {
    const slot = layerSlots[i % layerSlots.length];
    const frac = L.cookieCount > 1 ? i / (L.cookieCount - 1) : 0;
    const cy = Math.min(cookieCeilingY - L.cookieThick * 0.5, cookieFloorY + L.cookieThick * 0.52 + Math.max(slot[2] * S, frac * verticalSpan * 0.72));
    const maxCenterR = Math.max(0.008 * S, evalOuterR(cy) - 0.012 * S - L.rCookie);
    let cx = slot[0] * S;
    let cz = slot[1] * S;
    const dist = Math.hypot(cx, cz);
    if (dist > maxCenterR) {
      const k = maxCenterR / dist;
      cx *= k;
      cz *= k;
    }

    const cGeo = makeSmoothBlob(L.rCookie, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.075,
      freq: 3.4,
      scaleX: 1.0,
      scaleY: L.cookieThick / (L.rCookie * 2),
      scaleZ: 1.0,
      seed: 19 + i * 7
    });
    const cookieMesh = makeMesh(`jar_cookie_${i + 1}`, cGeo, matCookie);
    cookieMesh.position.set(cx, cy, cz);
    cookieMesh.rotation.set(
      slot[3] + (rand() - 0.5) * 0.06,
      rand() * Math.PI * 2,
      slot[4] + (rand() - 0.5) * 0.06
    );
    animGroup.add(cookieMesh);
    cGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ca = (c * 2.1) + i * 0.9;
      const cr = L.rCookie * (0.28 + (c % 2) * 0.30);
      const chip = makeMesh(`jar_cookie_${i + 1}_chip_${c + 1}`, chipGeo, matChip);
      chip.position.set(Math.cos(ca) * cr, L.cookieThick * 0.44, Math.sin(ca) * cr);
      cookieMesh.add(chip);
    }
  }
  chipGeo.dispose();

  // 5. Airtight silicone/cork gasket, turned lid, brass collar, and bulbous finial knob
  const gasketGeo = makeLatheProfile([
    [0, L.lipY - 0.024 * S],
    [L.rNeck * 0.80, L.lipY - 0.024 * S],
    [L.rNeck * 0.85, L.lipY - 0.010 * S],
    [L.rNeck * 0.83, L.lipY + 0.002 * S],
    [0, L.lipY + 0.002 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('jar_lid_gasket', gasketGeo, matCork)));
  gasketGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.lipY - 0.004 * S],
    [L.rLip * 1.04, L.lipY - 0.004 * S],
    [L.rLip * 1.08, L.lipY + L.lidCapH * 0.38],
    [L.rLip * 0.96, L.lipY + L.lidCapH * 0.82],
    [L.rLip * 0.55, L.lipY + L.lidCapH],
    [0, L.lipY + L.lidCapH]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_lid_body', lidGeo, matLid)));
  lidGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lipY + L.lidCapH - 0.003 * S],
    [0.032 * S, L.lipY + L.lidCapH - 0.003 * S],
    [0.034 * S, L.lipY + L.lidCapH + 0.009 * S],
    [0.020 * S, L.lipY + L.lidCapH + 0.013 * S],
    [0, L.lipY + L.lidCapH + 0.013 * S]
  ], 14));
  animGroup.add(makeMesh('jar_lid_collar', collarGeo, matHardware));
  collarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lipY + L.lidCapH + 0.006 * S],
    [0.014 * S, L.lipY + L.lidCapH + 0.008 * S],
    [0.028 * S, L.lipY + L.lidCapH + L.knobH * 0.55],
    [0.025 * S, L.lipY + L.lidCapH + L.knobH * 0.86],
    [0.010 * S, L.lidTopY],
    [0, L.lidTopY]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('jar_lid_knob', knobGeo, matLid)));
  knobGeo.dispose();

  // 6. Brass bail-wire collar, rear hinge, lid bails, and front toggle latch
  const wireY = L.neckY + 0.006 * S;
  const rWire = L.rNeck + 0.008 * S;
  const wirePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    wirePts.push([Math.cos(a) * rWire, wireY, Math.sin(a) * rWire]);
  }
  const neckWireGeo = makeTaperedTube(wirePts, 0.0042 * S, 18, 6, { closed: true });
  animGroup.add(markNamedPart(makeMesh('jar_neck_wire', neckWireGeo, matHardware)));
  neckWireGeo.dispose();

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rearHinge = markNamedPart(makeMesh('jar_rear_hinge', rearHingeGeo, matHardware));
  rearHinge.position.set(0, wireY + 0.006 * S, -(rWire + 0.004 * S));
  animGroup.add(rearHinge);
  rearHingeGeo.dispose();

  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const bailPts = [
      [sgn * 0.014 * S, wireY + 0.008 * S, -(rWire + 0.004 * S)],
      [sgn * (L.rLip * 0.88), L.lipY + 0.004 * S, -(L.rLip * 0.62)],
      [sgn * (L.rLip * 1.09), L.lipY + L.lidCapH * 0.36, 0],
      [sgn * (L.rLip * 0.72), L.lipY + L.lidCapH * 0.45, L.rLip * 0.84],
      [sgn * 0.018 * S, L.lipY + L.lidCapH * 0.36, L.rLip * 1.09]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0036 * S, 14, 6);
    animGroup.add(makeMesh(`jar_lid_bail_${tag}`, bailGeo, matHardware));
    bailGeo.dispose();
  }

  const latchBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const latchBracket = makeMesh('jar_front_latch_bracket', latchBracketGeo, matHardware);
  latchBracket.position.set(0, wireY + 0.004 * S, rWire + 0.005 * S);
  animGroup.add(latchBracket);
  latchBracketGeo.dispose();

  const latchLeverPts = [
    [-0.015 * S, L.lipY + L.lidCapH * 0.34, L.rLip * 1.10],
    [-0.018 * S, wireY - 0.016 * S, rWire + 0.018 * S],
    [0, wireY - 0.024 * S, rWire + 0.021 * S],
    [0.018 * S, wireY - 0.016 * S, rWire + 0.018 * S],
    [0.015 * S, L.lipY + L.lidCapH * 0.34, L.rLip * 1.10]
  ];
  const latchLeverGeo = makeTaperedTube(latchLeverPts, 0.0038 * S, 12, 6);
  animGroup.add(markNamedPart(makeMesh('jar_front_latch_lever', latchLeverGeo, matHardware)));
  latchLeverGeo.dispose();

  // 7. Localized fairy-light accent beads tucked along the neck wire (<= 10% night emissive)
  const beadGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bead = makeMesh(`jar_fairy_bead_${i + 1}`, beadGeo, matFairyGlow, false);
    bead.position.set(Math.cos(a) * (rWire + 0.004 * S), wireY + 0.004 * S, Math.sin(a) * (rWire + 0.004 * S));
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // 8. Curved front bakery label decal (with strict maxWidth on fillText)
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 36);
    ctx2d.fill();

    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(26, 26, w - 52, h - 52, 26);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.roundRect(38, 38, w - 76, h - 76, 18);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOKIES', w * 0.5, h * 0.44, w - 110);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.72, w - 120);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.0 });

  mountSurfaceDecal('jar_front_label', glassMesh, matLabelDecal, [0.145 * S, 0.076 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Optional neck gingham ribbon, side bow, and hanging kraft bakery tag (structure knob)
  if (L.hasRibbonAndTag) {
    const ribbonY = L.neckY - 0.010 * S;
    const rRibbon = evalOuterR(ribbonY) + 0.006 * S;
    const ribPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ribPts.push([Math.cos(a) * rRibbon, ribbonY, Math.sin(a) * rRibbon]);
    }
    const ribbonBandGeo = makeTaperedTube(ribPts, 0.0085 * S, 18, 6, { closed: true, profile: 'strap', aspect: 0.45 });
    animGroup.add(markNamedPart(makeMesh('jar_neck_ribbon', ribbonBandGeo, matRibbon)));
    ribbonBandGeo.dispose();

    // Asymmetric bow at +40 deg (clear of front latch at 0 deg)
    const bowAng = 0.70;
    const bowGroup = new THREE.Group();
    bowGroup.name = 'jar_bow_cluster';
    bowGroup.position.set(Math.sin(bowAng) * (rRibbon + 0.004 * S), ribbonY, Math.cos(bowAng) * (rRibbon + 0.004 * S));
    bowGroup.rotation.y = bowAng;
    animGroup.add(bowGroup);

    const knotGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.2);
    bowGroup.add(makeMesh('jar_bow_knot', knotGeo, matRibbon));
    knotGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
      const loopPts = [
        [0, 0, 0.004 * S],
        [sgn * 0.028 * S, 0.016 * S, 0.014 * S],
        [sgn * 0.044 * S, 0.004 * S, 0.010 * S],
        [sgn * 0.032 * S, -0.014 * S, 0.008 * S],
        [0, -0.002 * S, 0.004 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0075 * S, 12, 6, { profile: 'ribbon', aspect: 0.55 });
      bowGroup.add(makeMesh(`jar_bow_loop_${tag}`, loopGeo, matRibbon));
      loopGeo.dispose();

      const tailPts = [
        [sgn * 0.006 * S, -0.006 * S, 0.006 * S],
        [sgn * 0.022 * S, -0.038 * S, 0.018 * S],
        [sgn * 0.032 * S, -0.072 * S, 0.026 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.009 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
      bowGroup.add(makeMesh(`jar_bow_tail_${tag}`, tailGeo, matRibbon));
      tailGeo.dispose();
    }

    // Hanging kraft parchment tag at -42 deg, strictly outside max belly radius
    const tagAng = -0.74;
    const tagTopY = ribbonY - 0.028 * S;
    const tagH = 0.056 * S;
    const tagW = 0.038 * S;
    const tagBotY = tagTopY - tagH;
    let maxSpanR = rRibbon;
    for (let k = 0; k <= 6; k++) {
      const sy = tagBotY + (k / 6) * (ribbonY - tagBotY);
      maxSpanR = Math.max(maxSpanR, evalOuterR(sy));
    }
    const tagRadial = maxSpanR + 0.010 * S;

    const cordPts = [
      [Math.sin(tagAng) * rRibbon, ribbonY, Math.cos(tagAng) * rRibbon],
      [Math.sin(tagAng) * (tagRadial - 0.002 * S), ribbonY - 0.014 * S, Math.cos(tagAng) * (tagRadial - 0.002 * S)],
      [Math.sin(tagAng) * tagRadial, tagTopY, Math.cos(tagAng) * tagRadial]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0024 * S, 8, 6);
    animGroup.add(makeMesh('jar_tag_cord', cordGeo, matCork));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.003 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matTag));
    tagMesh.position.set(Math.sin(tagAng) * tagRadial, tagTopY - tagH * 0.5, Math.cos(tagAng) * tagRadial);
    tagMesh.rotation.set(0, tagAng, 0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagSeal = makeCanvasDecal('mat_jar_tag_seal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 44px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('★', w * 0.5, h * 0.54, w * 0.65);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.10 });

    mountSurfaceDecal('jar_tag_seal', tagMesh, matTagSeal, [0.022 * S, 0.022 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: tagMesh
    });
  }

  addSocket('pickup_center', animGroup, [0, L.coasterH + L.jarH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.lidTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cookie_jar',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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