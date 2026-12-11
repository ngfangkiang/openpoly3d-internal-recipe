// Asset: kitchen_spice_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan countertop spice rack with tiered glass jars, brass guard rails, pull-out herb drawer, and side utensil hooks.

export const meta = {
  id: 'kitchen_spice_rack',
  name: 'Artisan Kitchen Spice Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_drawer', 'storage_organizer', 'customizable_colorway'],
  sceneTags: ['kitchen', 'spice_rack', 'furniture', 'interior', 'storage', 'cooking', 'cozy_artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top shelf crown center for stacking salt cellars, small herb pots, or kitchen timers',
    interior_socket: 'Inside the bottom pull-out spice drawer for loose packets, tea tins, or spoons',
    slot_1: 'Upper-tier left jar bay for swappable spice bottles or condiments',
    slot_2: 'Upper-tier right jar bay for swappable spice bottles or condiments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'nordic_bamboo', 'sage_ceramic']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideHooks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Walnut 2-Tier Spice Rack',
      values: { colorway: 'warm_walnut', rackWidth: 0.48, shelfTiers: 2, hasSideHooks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Single Tier',
      values: { colorway: 'nordic_bamboo', rackWidth: 0.36, shelfTiers: 1, hasSideHooks: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Chef Rack',
      values: { colorway: 'warm_walnut', rackWidth: 0.62, shelfTiers: 3, hasSideHooks: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Lit Sage Kitchen Rack',
      values: { colorway: 'sage_ceramic', rackWidth: 0.52, shelfTiers: 2, hasSideHooks: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimal Bamboo Rack',
      values: { colorway: 'nordic_bamboo', rackWidth: 0.56, shelfTiers: 3, hasSideHooks: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'kitchen_cutting_board',
    'ceramic_mortar_pestle',
    'copper_kettle',
    'wooden_utensil_crock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, sat, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'nordic_bamboo', 'sage_ceramic'], 'warm_walnut');
  const rackWidth = clamp(options.rackWidth, 0.36, 0.62, 0.48);
  const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
  const hasSideHooks = options.hasSideHooks !== undefined ? Boolean(options.hasSideHooks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, shelfTiers, hasSideHooks, openAmount, nightMode, scale: scaleVal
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
    warm_walnut:   { wood: '#8A5A36', woodDark: '#633D22', brass: '#D4A24C', ceramic: '#F4EDE1', linen: '#E2D4BC', led: '#FF9E2C' },
    nordic_bamboo: { wood: '#CFA974', woodDark: '#A67F4B', brass: '#B8C4D0', ceramic: '#FFF6E5', linen: '#D6C9B4', led: '#FFD580' },
    sage_ceramic:  { wood: '#6F8573', woodDark: '#516354', brass: '#D4A24C', ceramic: '#F7F1E3', linen: '#E8DFCF', led: '#FFB057' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.195 * S;
  const topD = 0.152 * S;
  const footH = 0.026 * S;
  const plinthH = 0.018 * S;
  const baseBoxH = 0.105 * S;
  const sideThick = 0.022 * S;
  const backThick = 0.016 * S;
  const shelfThick = 0.016 * S;
  const tierH = 0.148 * S;
  const topCapH = 0.020 * S;
  const innerW = rackW - sideThick * 2;
  const baseTopY = footH + plinthH + baseBoxH;
  const sideH = baseBoxH + shelfTiers * tierH + 0.014 * S;
  const topShelfY = footH + plinthH + sideH + topCapH;
  const drawerW = innerW - 0.020 * S;
  const drawerH = baseBoxH - 0.026 * S;
  const drawerD = rackD - backThick - 0.024 * S;
  const drawerStroke = Math.min(0.115 * S, drawerD * 0.72);
  const drawerCenterY = footH + plinthH + baseBoxH * 0.5;
  const rJar = 0.030 * S;
  const jarH = 0.092 * S;
  const rCork = 0.017 * S;
  const rFoot = 0.020 * S;
  const rRail = 0.0045 * S;
  const rMortar = 0.044 * S;
  const jarsPerTier = clampInt(Math.floor((innerW - 0.024 * S) / (0.078 * S)), 3, 6, 4);

  const L = strictLayout({
    S, rackW, rackD, topD, footH, plinthH, baseBoxH, sideThick, backThick,
    shelfThick, tierH, topCapH, innerW, baseTopY, sideH, topShelfY,
    drawerW, drawerH, drawerD, drawerStroke, drawerCenterY,
    rJar, jarH, rCork, rFoot, rRail, rMortar, jarsPerTier, shelfTiers, hasSideHooks
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matCork = makeMat('mat_rack_cork', 'secondary_trim', { color: '#C2935B', roughness: 0.86, metalness: 0.0, microKind: 'cork' });
  const matCeramic = makeMat('mat_rack_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
  const matLinen = makeMat('mat_rack_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.05,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });

  const SPICE_DEFS = [
    { key: 'paprika',  label: 'PAPRIKA',  hex: '#C93B2B', band: '#8F2418' },
    { key: 'turmeric', label: 'TURMERIC', hex: '#E6A825', band: '#9E6E10' },
    { key: 'basil',    label: 'BASIL',    hex: '#3E8C44', band: '#245928' },
    { key: 'cinnamon', label: 'CINNAMON', hex: '#8C4E27', band: '#5C3116' },
    { key: 'cumin',    label: 'CUMIN',    hex: '#B38442', band: '#735122' },
    { key: 'seasalt',  label: 'SEA SALT', hex: '#EDE6DA', band: '#5A788C' }
  ];

  const spiceMats = SPICE_DEFS.map((sp) =>
    makeMat(`mat_spice_${sp.key}`, 'stone_mineral', { color: sp.hex, roughness: 0.88, metalness: 0.0 })
  );

  const labelDecalMats = SPICE_DEFS.map((sp) =>
    makeCanvasDecal(`mat_label_${sp.key}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = sp.band;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = sp.band;
      ctx2d.fillRect(16, 16, w - 32, 22);
      ctx2d.fillStyle = '#2E2218';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(sp.label, w * 0.5, h * 0.62, w - 42);
    }, { width: 256, height: 160, roughness: 0.78, metalness: 0.0, transparent: false })
  );

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
    if (matByName.mat_rack_linen) matByName.mat_rack_linen.color.set(p.linen);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(p.led);
      setDayEmissive(matByName.mat_rack_led, p.led, 0.16);
      setNightEmissive(matByName.mat_rack_led, p.led, 1.45);
    }
  });

  // 1. Turned Bun Feet + Brass Collar Ferrules
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.78, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.84, 0], [L.rFoot * 0.88, L.footH * 0.34], [0, L.footH * 0.34]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.rackW * 0.5 - 0.034 * S);
      const fz = sz * (L.rackD * 0.5 - 0.032 * S);
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
      fer.position.set(fx, 0, fz);
      animGroup.add(foot, fer);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // 2. Plinth Base Molding & Hollow Drawer Housing (+Z Recess)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, L.plinthH, L.rackD + 0.014 * S, 0.006 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const housingGeo = makeRecessedPanel(L.innerW + 0.004 * S, L.baseBoxH, L.rackD - 0.006 * S, 0.012 * S, L.rackD - L.backThick - 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('rack_drawer_housing', housingGeo, matWood));
  housingMesh.position.set(0, L.drawerCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // 3. Sculpted Tapered Side Cheeks
  const cheekPts = [
    [-L.rackD * 0.5, 0],
    [L.rackD * 0.5, 0],
    [L.rackD * 0.5, L.baseBoxH],
    [L.topD * 0.5, L.sideH],
    [-L.rackD * 0.5, L.sideH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const sideMesh = markNamedPart(makeMesh(`rack_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    sideMesh.position.set(sgn * (L.rackW * 0.5 - L.sideThick * 0.5), L.footH + L.plinthH, 0);
    animGroup.add(sideMesh);
  }
  cheekGeo.dispose();

  // 4. Recessed Backboard + Rear Artisan Brackets & Maker Plaque (Back 3/4 Polish)
  const backGeo = makeRecessedPanel(L.innerW + 0.006 * S, L.sideH - 0.008 * S, L.backThick, 0.022 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' });
  const backMesh = markNamedPart(makeMesh('rack_backboard', backGeo, matWoodDark));
  backMesh.rotation.y = Math.PI;
  backMesh.position.set(0, L.footH + L.plinthH + L.sideH * 0.5, -L.rackD * 0.5 + L.backThick * 0.5 + 0.003 * S);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.009 * S, 0.003 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const brk = makeMesh(`rack_rear_bracket_${sgn > 0 ? 'l' : 'r'}`, rearBracketGeo, matBrass);
    brk.position.set(sgn * (L.innerW * 0.36), L.footH + L.plinthH + L.sideH - 0.055 * S, -L.rackD * 0.5 - 0.002 * S);
    animGroup.add(brk);
  }
  rearBracketGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const rearPlaque = makeMesh('rack_rear_maker_plaque', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.footH + L.plinthH + L.sideH * 0.48, -L.rackD * 0.5 - 0.002 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // 5. Top Crown Shelf Cap + Front Brass Crest Plaque
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018 * S, L.topCapH, L.topD + 0.018 * S, 0.006 * S, 2, smooth));
  const topCapMesh = markNamedPart(makeMesh('rack_top_crown', topCapGeo, matWoodDark));
  topCapMesh.position.set(0, L.topShelfY - L.topCapH * 0.5, (L.topD - L.rackD) * 0.5);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const crestFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const crestFrame = markNamedPart(makeMesh('rack_crown_crest', crestFrameGeo, matBrass));
  mountOnBounds(crestFrame, topCapMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
  crestFrameGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_rack_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPICE & HERB', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.28, transparent: false });
  mountSurfaceDecal('rack_crown_crest_decal', crestFrame, matCrestDecal, [0.132 * S, 0.020 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 6. Shelf Tiers, Brass Retaining Guard Rails, Under-Shelf LEDs & Glass Spice Jars
  const evalCheekFrontZ = (yLocalFromPlinth) => {
    const t = sat((yLocalFromPlinth - L.baseBoxH) / Math.max(0.001, L.sideH - L.baseBoxH));
    return L.rackD * 0.5 + (L.topD * 0.5 - L.rackD * 0.5) * t;
  };

  const jarGlassGeo = makeLatheProfile([
    [0, 0], [L.rJar * 0.88, 0], [L.rJar, 0.008 * S], [L.rJar, L.jarH * 0.68],
    [L.rJar * 0.72, L.jarH * 0.80], [L.rJar * 0.68, L.jarH * 0.94],
    [L.rJar * 0.75, L.jarH], [0, L.jarH]
  ], 12);
  const spiceFillGeo = makeLatheProfile([
    [0, 0.005 * S], [L.rJar * 0.80, 0.005 * S], [L.rJar * 0.86, 0.012 * S],
    [L.rJar * 0.86, L.jarH * 0.58], [L.rJar * 0.62, L.jarH * 0.64], [0, L.jarH * 0.66]
  ], 10);
  const corkGeo = makeLatheProfile([
    [0, 0], [L.rCork * 0.84, 0], [L.rCork * 0.98, 0.016 * S],
    [L.rCork * 1.04, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rJar * 0.78, 0], [L.rJar * 0.80, 0.010 * S], [0, 0.010 * S]
  ], 10);

  let upperTierY = L.baseTopY;
  let upperTierJarZ = 0;

  for (let ti = 0; ti < L.shelfTiers; ti++) {
    const yLocal = L.baseBoxH + ti * L.tierH;
    const shelfTopY = L.footH + L.plinthH + yLocal + (ti === 0 ? 0.006 * S : 0);
    const frontZ = evalCheekFrontZ(yLocal);
    const backInnerZ = -L.rackD * 0.5 + L.backThick + 0.004 * S;
    const shelfD = frontZ - backInnerZ - 0.004 * S;
    const shelfCenterZ = (frontZ + backInnerZ) * 0.5;

    if (ti > 0) {
      const boardGeo = makeRoundedBox(L.innerW + 0.008 * S, L.shelfThick, shelfD, 0.004 * S, 1, smooth);
      const boardMesh = markNamedPart(makeMesh(`rack_shelf_tier_${ti + 1}`, boardGeo, matWood));
      boardMesh.position.set(0, shelfTopY - L.shelfThick * 0.5, shelfCenterZ);
      animGroup.add(boardMesh);
      boardGeo.dispose();
    } else {
      const linerGeo = makeRoundedBox(L.innerW - 0.004 * S, 0.008 * S, shelfD - 0.006 * S, 0.003 * S, 1, smooth);
      const linerMesh = makeMesh('rack_shelf_liner_1', linerGeo, matWoodDark);
      linerMesh.position.set(0, shelfTopY - 0.004 * S, shelfCenterZ);
      animGroup.add(linerMesh);
      linerGeo.dispose();
    }

    const railY = shelfTopY + 0.032 * S;
    const railZ = evalCheekFrontZ(yLocal + 0.032 * S) - 0.012 * S;
    makeStrutBetween(
      `rack_guard_rail_${ti + 1}`,
      [-L.innerW * 0.5, railY, railZ],
      [L.innerW * 0.5, railY, railZ],
      L.rRail, matBrass, { parent: animGroup, embed: 0.010 * S }
    );

    const ledY = L.footH + L.plinthH + yLocal + L.tierH - L.shelfThick - 0.003 * S;
    const ledGeo = makeRoundedBox(L.innerW * 0.82, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    const ledMesh = makeMesh(`rack_led_strip_${ti + 1}`, ledGeo, matLed, false);
    ledMesh.position.set(0, ledY, backInnerZ + 0.018 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const jarZ = (backInnerZ + railZ - 0.010 * S) * 0.5;
    if (ti === L.shelfTiers - 1) {
      upperTierY = shelfTopY;
      upperTierJarZ = jarZ;
    }

    const usableW = L.innerW - 0.032 * S;
    const stepX = L.jarsPerTier > 1 ? usableW / L.jarsPerTier : 0;
    for (let ji = 0; ji < L.jarsPerTier; ji++) {
      const spiceIdx = (ti * L.jarsPerTier + ji) % SPICE_DEFS.length;
      const jx = -usableW * 0.5 + stepX * (ji + 0.5);
      const yawJitter = (rand() - 0.5) * 0.14;

      const jarGroup = new THREE.Group();
      jarGroup.name = `spice_jar_t${ti + 1}_${ji + 1}`;
      jarGroup.position.set(jx, shelfTopY - 0.001 * S, jarZ);
      jarGroup.rotation.y = yawJitter;

      const fillMesh = makeMesh(`spice_fill_t${ti + 1}_${ji + 1}`, spiceFillGeo, spiceMats[spiceIdx]);
      const glassMesh = makeMesh(`spice_glass_t${ti + 1}_${ji + 1}`, jarGlassGeo, matGlass, false);
      const collarMesh = makeMesh(`spice_collar_t${ti + 1}_${ji + 1}`, collarGeo, matBrass);
      collarMesh.position.y = L.jarH * 0.86;
      const corkMesh = makeMesh(`spice_cork_t${ti + 1}_${ji + 1}`, corkGeo, matCork);
      corkMesh.position.y = L.jarH - 0.006 * S;

      jarGroup.add(fillMesh, glassMesh, collarMesh, corkMesh);
      animGroup.add(jarGroup);

      mountSurfaceDecal(`spice_label_t${ti + 1}_${ji + 1}`, glassMesh, labelDecalMats[spiceIdx], [0.036 * S, 0.028 * S], {
        face: '+z',
        offsetUV: [0, -0.008 * S],
        surfaceOffset: 0.0028 * S,
        conformToSurface: 'auto',
        parent: jarGroup
      });
    }
  }
  jarGlassGeo.dispose();
  spiceFillGeo.dispose();
  corkGeo.dispose();
  collarGeo.dispose();

  // 7. Bottom Pull-Out Herb & Packet Drawer (Zeroed Rest Pose + Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_spice_pivot', animGroup, [0, L.drawerCenterY, L.rackD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('rack_drawer_box', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.005 * S, 2, smooth));
  const drawerFront = markNamedPart(makeMesh('rack_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, 0.006 * S);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const drawerPull = makeMesh('rack_drawer_pull', pullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.020 * S);
  pullGeo.dispose();

  const sachetGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.048 * S, 0.007 * S, 2, 2.2);
  for (const [si, sx] of [[1, -L.drawerW * 0.24], [2, L.drawerW * 0.04]]) {
    const sachet = makeMesh(`drawer_herb_sachet_${si}`, sachetGeo, matLinen);
    sachet.position.set(sx, -L.drawerH * 0.24, -L.drawerD * 0.48);
    sachet.rotation.y = (si === 1 ? 0.14 : -0.18);
    drawerOff.add(sachet);
  }
  sachetGeo.dispose();

  const scoopBowlGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0.002 * S], [0.014 * S, 0.014 * S], [0.011 * S, 0.014 * S], [0, 0.005 * S]
  ], 10);
  const scoopBowl = makeMesh('drawer_spice_scoop_bowl', scoopBowlGeo, matWood);
  scoopBowl.position.set(L.drawerW * 0.30, -L.drawerH * 0.32, -L.drawerD * 0.36);
  const scoopHandle = makeMesh('drawer_spice_scoop_handle', makeRoundedBox(0.008 * S, 0.006 * S, 0.056 * S, 0.003 * S, 1, 2.6), matWood);
  scoopHandle.position.set(L.drawerW * 0.30, -L.drawerH * 0.28, -L.drawerD * 0.56);
  scoopBowlGeo.dispose();

  drawerOff.add(drawerBox, drawerFront, drawerPull, scoopBowl, scoopHandle);

  // 8. Top Gallery Ceramic Mortar & Wooden Pestle (Asymmetric Top-Down Polish)
  const mortarX = -L.rackW * 0.28;
  const mortarZ = (L.topD - L.rackD) * 0.5;
  const mortarGeo = makeLatheProfile([
    [0, 0], [L.rMortar * 0.68, 0], [L.rMortar * 0.96, 0.022 * S],
    [L.rMortar, 0.052 * S], [L.rMortar * 0.80, 0.052 * S],
    [L.rMortar * 0.66, 0.018 * S], [0, 0.014 * S]
  ], 14);
  const mortarMesh = markNamedPart(makeMesh('rack_top_mortar', mortarGeo, matCeramic));
  mortarMesh.position.set(mortarX, L.topShelfY - 0.001 * S, mortarZ);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const pestleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.004 * S], [0.011 * S, 0.024 * S],
    [0.007 * S, 0.064 * S], [0.010 * S, 0.088 * S], [0, 0.092 * S]
  ], 10);
  const pestleMesh = makeMesh('rack_top_pestle', pestleGeo, matWood);
  pestleMesh.position.set(mortarX + 0.008 * S, L.topShelfY + 0.016 * S, mortarZ - 0.004 * S);
  pestleMesh.rotation.set(0.18, 0.25, -0.46);
  animGroup.add(pestleMesh);
  pestleGeo.dispose();

  // 9. Optional Side Utensil Rail & Hanging Measuring Spoons (Macro Asymmetry)
  if (L.hasSideHooks) {
    const sideX = L.rackW * 0.5;
    const barY = L.footH + L.plinthH + L.baseBoxH + L.tierH * 0.62;
    const barX = sideX + 0.020 * S;
    const zBack = -L.rackD * 0.30;
    const zFront = L.rackD * 0.22;

    makeStrutBetween('side_utensil_rail', [barX, barY, zBack], [barX, barY, zFront], 0.0045 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('side_rail_post_b', [sideX - 0.006 * S, barY, zBack + 0.006 * S], [barX, barY, zBack + 0.006 * S], 0.0045 * S, matBrass, { parent: animGroup });
    makeStrutBetween('side_rail_post_f', [sideX - 0.006 * S, barY, zFront - 0.006 * S], [barX, barY, zFront - 0.006 * S], 0.0045 * S, matBrass, { parent: animGroup });

    const spoonGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.002 * S], [0.015 * S, 0.010 * S], [0, 0.010 * S]
    ], 10);
    const spoonStemGeo = makeRoundedBox(0.005 * S, 0.072 * S, 0.008 * S, 0.002 * S, 1, 2.6);
    for (const [hi, hz, scaleSp] of [[1, zBack + 0.028 * S, 1.0], [2, (zBack + zFront) * 0.5, 0.82]]) {
      const ring = makeMesh(`side_hook_ring_${hi}`, new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10), matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(barX, barY - 0.004 * S, hz);
      const stem = makeMesh(`side_spoon_stem_${hi}`, spoonStemGeo, matBrass);
      stem.position.set(barX, barY - 0.044 * S, hz);
      const bowl = makeMesh(`side_spoon_bowl_${hi}`, spoonGeo, matBrass);
      bowl.scale.setScalar(scaleSp);
      bowl.rotation.z = Math.PI * 0.5;
      bowl.position.set(barX + 0.005 * S, barY - 0.082 * S, hz);
      animGroup.add(ring, stem, bowl);
    }
    spoonGeo.dispose();
    spoonStemGeo.dispose();

    const dipperGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0.006 * S], [0.007 * S, 0.012 * S], [0.011 * S, 0.018 * S],
      [0.007 * S, 0.024 * S], [0.010 * S, 0.030 * S], [0.004 * S, 0.036 * S],
      [0.004 * S, 0.088 * S], [0, 0.090 * S]
    ], 10);
    const dipper = markNamedPart(makeMesh('side_honey_dipper', dipperGeo, matWood));
    dipper.position.set(barX, barY - 0.094 * S, zFront - 0.026 * S);
    animGroup.add(dipper);
    dipperGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.rackW * 0.14, L.topShelfY, (L.topD - L.rackD) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.18, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, upperTierY, upperTierJarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, upperTierY, upperTierJarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_spice_rack_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_spice_drawer',
    type: 'box',
    parentNode: drawerOff,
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