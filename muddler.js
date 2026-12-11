// Asset: muddler | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sub-Category: culinary_food

export const meta = {
  id: 'muddler',
  name: 'Artisan Cocktail Muddler',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['muddler', 'barware', 'cocktail', 'culinary', 'kitchen', 'pickup', 'food_pack', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of muddler assembly for pickup and inventory showcase attachment',
    grip: 'Mid-shaft grip anchor for character hand attachment as a barware tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ebony_steel', 'maple_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasToothedHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBarCoaster: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Muddler',
      values: { colorway: 'walnut_brass', accentColor: '', shaftHeight: 0.42, hasToothedHead: true, hasBarCoaster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Muddler',
      values: { colorway: 'ebony_steel', accentColor: '', shaftHeight: 0.32, hasToothedHead: false, hasBarCoaster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Mixologist Muddler',
      values: { colorway: 'maple_copper', accentColor: '', shaftHeight: 0.56, hasToothedHead: true, hasBarCoaster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Speakeasy Amber Muddler',
      values: { colorway: 'ebony_steel', accentColor: '#FF9E2C', shaftHeight: 0.44, hasToothedHead: true, hasBarCoaster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat-Head Copper Muddler',
      values: { colorway: 'maple_copper', accentColor: '#00E5FF', shaftHeight: 0.48, hasToothedHead: false, hasBarCoaster: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cocktail_shaker',
    'double_jigger',
    'bar_mixing_glass',
    'citrus_zester'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ebony_steel', 'maple_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftHeight = clamp(options.shaftHeight, 0.32, 0.56, 0.42);
  const hasToothedHead = options.hasToothedHead !== undefined ? Boolean(options.hasToothedHead) : true;
  const hasBarCoaster = options.hasBarCoaster !== undefined ? Boolean(options.hasBarCoaster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftHeight, hasToothedHead, hasBarCoaster, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    walnut_brass: {
      wood: '#7A4B2A',
      head: '#3A3E46',
      grip: '#4B3220',
      metal: '#D4A24C',
      coaster: '#5C402B',
      cork: '#B07D4B',
      gem: '#FF9E2C'
    },
    ebony_steel: {
      wood: '#3A3E47',
      head: '#262B33',
      grip: '#23272F',
      metal: '#B8C4D0',
      coaster: '#434954',
      cork: '#8D6641',
      gem: '#00E5FF'
    },
    maple_copper: {
      wood: '#C48F58',
      head: '#4A3628',
      grip: '#5E3A24',
      metal: '#D97B4A',
      coaster: '#7A5233',
      cork: '#C2935E',
      gem: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const coasterH = hasBarCoaster ? 0.022 * S : 0;
  const yBase = hasBarCoaster ? coasterH + 0.002 * S : 0;
  const totalH = shaftHeight * S;
  const headH = Math.max(0.085 * S, totalH * 0.24);
  const ferruleBotY = yBase + headH * 0.86;
  const ferruleTopY = yBase + headH * 1.16;
  const shaftBotY = ferruleTopY - 0.008 * S;
  const pommelBotY = yBase + totalH - 0.044 * S;
  const pommelTopY = yBase + totalH;
  const gripBotY = shaftBotY + (pommelBotY - shaftBotY) * 0.24;
  const gripTopY = shaftBotY + (pommelBotY - shaftBotY) * 0.62;
  const gripMidY = (gripBotY + gripTopY) * 0.5;
  const badgeY = shaftBotY + (pommelBotY - shaftBotY) * 0.80;

  const L = strictLayout({
    S,
    coasterH,
    rCoaster: 0.155 * S,
    yBase,
    totalH,
    headH,
    rHead: 0.052 * S,
    rNeck: 0.028 * S,
    rWaist: 0.026 * S,
    rGrip: 0.041 * S,
    rPommel: 0.043 * S,
    ferruleBotY,
    ferruleTopY,
    shaftBotY,
    gripBotY,
    gripTopY,
    gripMidY,
    badgeY,
    pommelBotY,
    pommelTopY,
    pommelCoreY: pommelTopY + 0.004 * S
  });

  const matWood = makeMat('mat_muddler_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matHead = makeMat('mat_muddler_head', 'primary_surface', {
    color: pal.head,
    roughness: 0.42,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_muddler_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_muddler_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoaster = makeMat('mat_muddler_coaster', 'stone_mineral', {
    color: pal.coaster,
    roughness: 0.86,
    metalness: 0.02
  });
  const matCork = makeMat('mat_muddler_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
    color: '#3D8C36',
    roughness: 0.56,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matLimePulp = makeMat('mat_lime_pulp', 'organic_skin', {
    color: '#B8E85A',
    roughness: 0.14,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matMint = makeMat('mat_mint_leaf', 'organic_skin', {
    color: '#2E7D44',
    roughness: 0.50,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matGem = makeMat('mat_muddler_core', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_muddler_wood) matByName.mat_muddler_wood.color.set(p.wood);
    if (matByName.mat_muddler_head) matByName.mat_muddler_head.color.set(p.head);
    if (matByName.mat_muddler_grip) matByName.mat_muddler_grip.color.set(p.grip);
    if (matByName.mat_muddler_metal) matByName.mat_muddler_metal.color.set(p.metal);
    if (matByName.mat_muddler_coaster) matByName.mat_muddler_coaster.color.set(p.coaster);
    if (matByName.mat_muddler_cork) matByName.mat_muddler_cork.color.set(p.cork);
    if (matByName.mat_muddler_core) {
      matByName.mat_muddler_core.color.set(gHex);
      setDayEmissive(matByName.mat_muddler_core, gHex, 0.18);
      setNightEmissive(matByName.mat_muddler_core, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(20, 12);

  // 1. Optional Bar Coaster Plinth & Citrus/Mint Garnish
  if (hasBarCoaster) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, 0.005 * S],
      [L.rCoaster, L.coasterH - 0.004 * S],
      [L.rCoaster * 0.94, L.coasterH],
      [0, L.coasterH]
    ], lodSeg(24, 14));
    animGroup.add(markNamedPart(makeMesh('muddler_coaster_base', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster * 0.96, 0.004 * S],
      [L.rCoaster + 0.006 * S, 0.006 * S],
      [L.rCoaster + 0.006 * S, L.coasterH - 0.004 * S],
      [L.rCoaster * 0.96, L.coasterH - 0.002 * S]
    ], lodSeg(24, 14)));
    animGroup.add(makeMesh('muddler_coaster_rim', rimGeo, matMetal));
    rimGeo.dispose();

    const padGeo = makeLatheProfile([
      [0, L.coasterH - 0.002 * S],
      [L.rCoaster * 0.84, L.coasterH - 0.002 * S],
      [L.rCoaster * 0.82, L.coasterH + 0.003 * S],
      [0, L.coasterH + 0.003 * S]
    ], lodSeg(20, 12));
    animGroup.add(makeMesh('muddler_coaster_pad', padGeo, matCork));
    padGeo.dispose();

    const rindPts = [];
    const rLime = 0.036 * S;
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      rindPts.push([Math.cos(a) * rLime, Math.sin(a) * rLime]);
    }
    const limeRindGeo = makeBeveledExtrude(rindPts, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const limeRind = markNamedPart(makeMesh('muddler_lime_rind', limeRindGeo, matLimeRind));
    limeRind.position.set(0.088 * S, L.coasterH + 0.005 * S, 0.044 * S);
    limeRind.rotation.set(-0.12, -0.58 + (rand() - 0.5) * 0.08, 0.04);
    animGroup.add(limeRind);
    limeRindGeo.dispose();

    const pulpPts = [];
    const rPulp = rLime * 0.82;
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      pulpPts.push([Math.cos(a) * rPulp, Math.sin(a) * rPulp + 0.002 * S]);
    }
    const limePulpGeo = makeBeveledExtrude(pulpPts, 0.021 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const limePulp = makeMesh('muddler_lime_pulp', limePulpGeo, matLimePulp);
    limePulp.position.copy(limeRind.position);
    limePulp.rotation.copy(limeRind.rotation);
    animGroup.add(limePulp);
    limePulpGeo.dispose();

    const leafGeo = makeCurvedPatch(0.032 * S, 0.056 * S, 0.004 * S, 0.008 * S, 0.010 * S, { segX: 4, segY: 6, oval: 0.88 });
    for (const [li, lx, lz, lyRot, lzRot] of [
      [1, -0.080 * S, 0.050 * S, 0.55, 0.18],
      [2, -0.056 * S, 0.078 * S, -0.35, -0.14]
    ]) {
      const leaf = makeMesh(`muddler_mint_leaf_${li}`, leafGeo, matMint);
      leaf.position.set(lx, L.coasterH + 0.009 * S, lz);
      leaf.rotation.set(-Math.PI * 0.42 + (rand() - 0.5) * 0.06, lyRot, lzRot);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 2. Sculpted Crushing Head & Optional Serrated Teeth Crown
  const headGeo = makeLatheProfile([
    [0, L.yBase],
    [L.rHead * 0.90, L.yBase],
    [L.rHead, L.yBase + 0.014 * S],
    [L.rHead * 0.98, L.yBase + L.headH * 0.36],
    [L.rHead * 0.72, L.yBase + L.headH * 0.68],
    [L.rNeck * 1.06, L.yBase + L.headH],
    [0, L.yBase + L.headH]
  ], radialSeg);
  animGroup.add(markNamedPart(makeMesh('muddler_crushing_head', headGeo, matHead)));
  headGeo.dispose();

  if (hasToothedHead) {
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHead * 0.94, L.yBase + 0.008 * S],
      [L.rHead + 0.007 * S, L.yBase + 0.014 * S],
      [L.rHead + 0.007 * S, L.yBase + 0.030 * S],
      [L.rHead * 0.94, L.yBase + 0.034 * S]
    ], radialSeg));
    animGroup.add(markNamedPart(makeMesh('muddler_head_collar', crownCollarGeo, matMetal)));
    crownCollarGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.011 * S, 0.018 * S, 4)));
    const toothCount = 8;
    for (let i = 0; i < toothCount; i++) {
      const ang = (i / toothCount) * Math.PI * 2;
      const tooth = makeMesh(`muddler_tooth_${i + 1}`, toothGeo, matHead);
      tooth.position.set(
        Math.cos(ang) * (L.rHead * 0.88),
        L.yBase + 0.009 * S,
        Math.sin(ang) * (L.rHead * 0.88)
      );
      tooth.rotation.set(Math.PI, ang, 0);
      animGroup.add(tooth);
    }
    toothGeo.dispose();
  }

  // 3. Lower Metal Ferrule Collar & 4 Chunky Rivets
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleBotY],
    [L.rNeck * 1.24, L.ferruleBotY],
    [L.rNeck * 1.32, L.ferruleBotY + 0.005 * S],
    [L.rNeck * 1.32, L.ferruleTopY - 0.005 * S],
    [L.rNeck * 1.22, L.ferruleTopY],
    [0, L.ferruleTopY]
  ], radialSeg));
  animGroup.add(markNamedPart(makeMesh('muddler_lower_ferrule', ferruleGeo, matMetal)));
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const ferruleMidY = (L.ferruleBotY + L.ferruleTopY) * 0.5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rivet = makeMesh(`muddler_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.cos(a) * L.rNeck * 1.31, ferruleMidY, Math.sin(a) * L.rNeck * 1.31);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Ergonomic Turned Hardwood Shaft
  const shaftSpan = L.pommelBotY - L.shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rNeck * 1.05, L.shaftBotY],
    [L.rWaist, L.shaftBotY + shaftSpan * 0.16],
    [L.rWaist * 1.10, L.gripBotY],
    [L.rGrip * 0.92, L.gripMidY],
    [L.rGrip * 0.98, L.gripTopY],
    [L.rGrip * 1.04, L.badgeY],
    [L.rPommel * 0.98, L.pommelBotY + 0.008 * S],
    [0, L.pommelBotY + 0.008 * S]
  ], radialSeg);
  animGroup.add(markNamedPart(makeMesh('muddler_shaft_body', shaftGeo, matWood)));
  shaftGeo.dispose();

  // 5. Tactile Knurled Grip Sleeve & Twin Brass Rings
  const sleeveGeo = makeLatheProfile([
    [L.rWaist * 1.08, L.gripBotY],
    [L.rWaist * 1.18, L.gripBotY + 0.006 * S],
    [L.rGrip * 0.99, L.gripMidY],
    [L.rGrip * 1.04, L.gripTopY - 0.006 * S],
    [L.rGrip * 0.96, L.gripTopY]
  ], radialSeg);
  animGroup.add(markNamedPart(makeMesh('muddler_grip_sleeve', sleeveGeo, matGrip)));
  sleeveGeo.dispose();

  for (const [rName, rY, rRad] of [
    ['muddler_grip_ring_bot', L.gripBotY, L.rWaist * 1.22],
    ['muddler_grip_ring_top', L.gripTopY, L.rGrip * 1.07]
  ]) {
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rRad * 0.86, rY - 0.006 * S],
      [rRad, rY - 0.003 * S],
      [rRad, rY + 0.003 * S],
      [rRad * 0.86, rY + 0.006 * S]
    ], radialSeg));
    animGroup.add(makeMesh(rName, ringGeo, matMetal));
    ringGeo.dispose();
  }

  // 6. Front Crest Medallion + Decal & Rear Brass Spine Inlay
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const badgeMesh = markNamedPart(makeMesh('muddler_front_badge', badgeGeo, matMetal));
  badgeMesh.position.set(0, L.badgeY, L.rGrip * 1.01);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_muddler_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.62, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.64);
    ctx2d.lineTo(w * 0.38, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', w * 0.5, h * 0.77, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('muddler_crest_decal', badgeMesh, matCrestDecal, [0.028 * S, 0.028 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const backInlay = makeMesh('muddler_back_inlay', backInlayGeo, matMetal);
  backInlay.position.set(0, L.badgeY, -L.rGrip * 1.00);
  animGroup.add(backInlay);
  backInlayGeo.dispose();

  // 7. Crowned Pommel Cap, Bezel, Core Pivot Gem & Bar Hanging Loop
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pommelBotY],
    [L.rPommel * 0.98, L.pommelBotY],
    [L.rPommel * 1.06, L.pommelBotY + 0.012 * S],
    [L.rPommel * 1.02, L.pommelTopY - 0.010 * S],
    [L.rPommel * 0.72, L.pommelTopY],
    [0, L.pommelTopY]
  ], radialSeg));
  animGroup.add(markNamedPart(makeMesh('muddler_pommel_cap', pommelGeo, matMetal)));
  pommelGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPommel * 0.34, L.pommelTopY - 0.004 * S],
    [L.rPommel * 0.58, L.pommelTopY - 0.002 * S],
    [L.rPommel * 0.54, L.pommelTopY + 0.007 * S],
    [L.rPommel * 0.36, L.pommelTopY + 0.007 * S]
  ], 14));
  animGroup.add(makeMesh('muddler_pommel_bezel', bezelGeo, matMetal));
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pommelCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('muddler_pommel_core', coreGeo, matGem, false));
  coreMesh.scale.set(1.0, 0.55, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
  const loopMesh = makeMesh('muddler_pommel_loop', loopGeo, matMetal);
  loopMesh.position.set(0, L.pommelTopY - 0.014 * S, -L.rPommel * 1.04);
  loopMesh.rotation.y = Math.PI * 0.5;
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.yBase + L.totalH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.gripMidY, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_muddler_main',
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