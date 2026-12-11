// Asset: stainless_shaker_tin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center
// Stylized 3-piece Cobbler / open Boston stainless steel cocktail shaker tin with optional companion jigger

export const meta = {
  id: 'stainless_shaker_tin',
  name: 'Stainless Shaker Tin',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_barware', 'customizable_colorway'],
  sceneTags: ['shaker', 'cocktail', 'stainless', 'barware', 'culinary', 'drink', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor on the shaker waist for bartender hand or countertop pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_rose', 'obsidian_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasStrainerCap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideJigger: {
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
      label: 'Classic Cobbler Shaker',
      values: { colorway: 'brushed_steel', accentColor: '', tinHeight: 0.36, hasStrainerCap: true, hasSideJigger: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boston Tin',
      values: { colorway: 'brushed_steel', accentColor: '', tinHeight: 0.28, hasStrainerCap: false, hasSideJigger: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Bar Set',
      values: { colorway: 'copper_rose', accentColor: '', tinHeight: 0.44, hasStrainerCap: true, hasSideJigger: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Lounge Shaker',
      values: { colorway: 'obsidian_matte', accentColor: '#00E5FF', tinHeight: 0.38, hasStrainerCap: true, hasSideJigger: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Mixing Tin & Jigger',
      values: { colorway: 'copper_rose', accentColor: '#FF9E2C', tinHeight: 0.34, hasStrainerCap: false, hasSideJigger: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'crystal_martini_glass',
    'wooden_bar_muddler',
    'citrus_garnish_tray',
    'chrome_ice_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_rose', 'obsidian_matte'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinHeight = clamp(options.tinHeight, 0.28, 0.46, 0.36);
  const hasStrainerCap = options.hasStrainerCap !== undefined ? Boolean(options.hasStrainerCap) : true;
  const hasSideJigger = options.hasSideJigger !== undefined ? Boolean(options.hasSideJigger) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinHeight, hasStrainerCap, hasSideJigger, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel:  { steel: '#C2CDD8', trim: '#E2E9F0', grip: '#2C333E', coaster: '#8E623B', drink: '#E86A33', citrus: '#6CC24A', accent: '#00E5FF' },
    copper_rose:    { steel: '#C97B5A', trim: '#E6B28A', grip: '#3A2B26', coaster: '#6E4726', drink: '#D93B58', citrus: '#F29F24', accent: '#FF9E2C' },
    obsidian_matte: { steel: '#3A414D', trim: '#B8C4D0', grip: '#1D222A', coaster: '#5A4232', drink: '#2EA8D9', citrus: '#8CD147', accent: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rBase = 0.068 * S;
  const rTop = 0.092 * S;
  const rCap = 0.044 * S;
  const padH = 0.014 * S;
  const weldH = 0.044 * S;
  const bodyH = tinHeight * S;
  const bodyTopY = padH + bodyH;
  const domeH = 0.078 * S;
  const capH = 0.062 * S;
  const gripYBot = padH + bodyH * 0.30;
  const gripYTop = padH + bodyH * 0.56;
  const rCoaster = 0.056 * S;
  const coasterH = 0.012 * S;
  const jiggerX = rTop * 1.06 + rCoaster + 0.022 * S;
  const jiggerZ = 0.042 * S;

  const L = strictLayout({
    S, rBase, rTop, rCap, padH, weldH, bodyH, bodyTopY, domeH, capH,
    gripYBot, gripYTop, rCoaster, coasterH, jiggerX, jiggerZ,
    smoothness: roleProfile.edgeStyle === 'crisp_faceted' ? 2.55 : 2.35
  });

  const evalTinR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.padH) / L.bodyH));
    return L.rBase + (L.rTop - L.rBase) * Math.pow(u, 0.92);
  };

  const matSteel = makeMat('mat_shaker_steel', 'primary_surface', {
    color: pal.steel, roughness: colorway === 'obsidian_matte' ? 0.34 : 0.24,
    metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal', aoAxis: 'y'
  });
  const matTrim = makeMat('mat_shaker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, microKind: 'metal'
  });
  const matGrip = makeMat('mat_shaker_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCoaster = makeMat('mat_shaker_coaster', 'wood_natural', {
    color: pal.coaster, roughness: 0.78, metalness: 0.02, microKind: 'cork'
  });
  const matAccent = makeMat('mat_shaker_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.15,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matDrink = makeMat('mat_shaker_drink', 'organic_skin', {
    color: pal.drink, roughness: 0.16, metalness: 0.04
  });
  const matIce = makeMat('mat_shaker_ice', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false
  });
  const matCitrus = makeMat('mat_shaker_citrus', 'organic_skin', {
    color: pal.citrus, roughness: 0.52, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_shaker_steel) matByName.mat_shaker_steel.color.set(p.steel);
    if (matByName.mat_shaker_trim) matByName.mat_shaker_trim.color.set(p.trim);
    if (matByName.mat_shaker_grip) matByName.mat_shaker_grip.color.set(p.grip);
    if (matByName.mat_shaker_coaster) matByName.mat_shaker_coaster.color.set(p.coaster);
    if (matByName.mat_shaker_drink) matByName.mat_shaker_drink.color.set(p.drink);
    if (matByName.mat_shaker_citrus) matByName.mat_shaker_citrus.color.set(p.citrus);
    if (matByName.mat_shaker_accent) {
      matByName.mat_shaker_accent.color.set(aHex);
      setDayEmissive(matByName.mat_shaker_accent, aHex, 0.15);
      setNightEmissive(matByName.mat_shaker_accent, aHex, 1.35);
    }
  });

  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase * 1.01, L.padH * 0.45],
    [L.rBase * 0.98, L.padH], [0, L.padH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('shaker_base_pad', basePadGeo, matGrip)));
  basePadGeo.dispose();

  const weightedBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH * 0.75], [L.rBase * 1.00, L.padH * 0.75],
    [L.rBase * 1.045, L.padH + L.weldH * 0.35],
    [evalTinR(L.padH + L.weldH) + 0.003 * S, L.padH + L.weldH * 0.90],
    [evalTinR(L.padH + L.weldH), L.padH + L.weldH],
    [0, L.padH + L.weldH]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('shaker_weighted_base', weightedBaseGeo, matTrim)));
  weightedBaseGeo.dispose();

  const tinPts = [
    [0, L.padH + L.weldH * 0.85],
    [evalTinR(L.padH + L.weldH * 0.85), L.padH + L.weldH * 0.85],
    [evalTinR(L.padH + L.bodyH * 0.35), L.padH + L.bodyH * 0.35],
    [evalTinR(L.padH + L.bodyH * 0.72), L.padH + L.bodyH * 0.72],
    [L.rTop, L.bodyTopY - 0.012 * S],
    [L.rTop * 1.055, L.bodyTopY - 0.004 * S],
    [L.rTop * 1.055, L.bodyTopY + 0.004 * S],
    [L.rTop * 0.96, L.bodyTopY + 0.006 * S]
  ];
  if (!hasStrainerCap) {
    tinPts.push(
      [L.rTop * 0.92, L.bodyTopY - 0.010 * S],
      [L.rTop * 0.88, L.bodyTopY - 0.085 * S],
      [0, L.bodyTopY - 0.085 * S]
    );
  } else {
    tinPts.push([0, L.bodyTopY + 0.002 * S]);
  }
  const tinBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(tinPts, 28));
  const tinBodyMesh = markNamedPart(makeMesh('shaker_tin_body', tinBodyGeo, matSteel));
  animGroup.add(tinBodyMesh);
  tinBodyGeo.dispose();

  const rGripBot = evalTinR(L.gripYBot) + 0.005 * S;
  const rGripMid = evalTinR((L.gripYBot + L.gripYTop) * 0.5) + 0.006 * S;
  const rGripTop = evalTinR(L.gripYTop) + 0.005 * S;
  const gripBandGeo = makeLatheProfile([
    [evalTinR(L.gripYBot) - 0.002 * S, L.gripYBot],
    [rGripBot, L.gripYBot + 0.004 * S],
    [rGripMid, (L.gripYBot + L.gripYTop) * 0.5],
    [rGripTop, L.gripYTop - 0.004 * S],
    [evalTinR(L.gripYTop) - 0.002 * S, L.gripYTop]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('shaker_grip_band', gripBandGeo, matGrip)));
  gripBandGeo.dispose();

  const ringBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [evalTinR(L.gripYBot) - 0.002 * S, L.gripYBot - 0.008 * S],
    [rGripBot + 0.003 * S, L.gripYBot - 0.004 * S],
    [rGripBot + 0.003 * S, L.gripYBot + 0.004 * S],
    [evalTinR(L.gripYBot) - 0.002 * S, L.gripYBot + 0.006 * S]
  ], 24));
  animGroup.add(makeMesh('shaker_ring_bot', ringBotGeo, matTrim));
  ringBotGeo.dispose();

  const ringTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [evalTinR(L.gripYTop) - 0.002 * S, L.gripYTop - 0.006 * S],
    [rGripTop + 0.003 * S, L.gripYTop - 0.003 * S],
    [rGripTop + 0.003 * S, L.gripYTop + 0.005 * S],
    [evalTinR(L.gripYTop) - 0.002 * S, L.gripYTop + 0.008 * S]
  ], 24));
  animGroup.add(makeMesh('shaker_ring_top', ringTopGeo, matTrim));
  ringTopGeo.dispose();

  const gripRibH = (L.gripYTop - L.gripYBot) * 0.78;
  const gripRibGeo = makeRoundedBox(0.009 * S, gripRibH, 0.008 * S, 0.003 * S, 1, 2.4);
  const gripMidY = (L.gripYBot + L.gripYTop) * 0.5;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`shaker_grip_rib_${i + 1}`, gripRibGeo, matTrim);
    rib.position.set(Math.sin(ang) * (rGripMid + 0.001 * S), gripMidY, Math.cos(ang) * (rGripMid + 0.001 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  const badgeY = L.padH + L.bodyH * 0.74;
  const rAtBadge = evalTinR(badgeY);
  const badgeSlope = Math.atan2(L.rTop - L.rBase, L.bodyH);
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.092 * S, 0.014 * S, 0.005 * S, 2, L.smoothness));
  const frontBadge = markNamedPart(makeMesh('shaker_front_badge', frontBadgeGeo, matTrim));
  frontBadge.position.set(0, badgeY, rAtBadge - 0.001 * S);
  frontBadge.rotation.x = -badgeSlope;
  animGroup.add(frontBadge);
  frontBadgeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_shaker_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6E0EB';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIX', w * 0.5, 56, w - 40);
    const ticks = ['6 oz', '4 oz', '2 oz'];
    for (let t = 0; t < ticks.length; t++) {
      const ty = 104 + t * 50;
      ctx2d.fillStyle = t === 0 ? accentHex : '#B8C4D0';
      ctx2d.fillRect(28, ty - 4, 48, 8);
      ctx2d.fillStyle = '#E8F0F8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(ticks[t], 88, ty + 8, w - 108);
    }
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.20, transparent: false });
  mountSurfaceDecal('shaker_front_decal', frontBadge, matGaugeDecal, [0.050 * S, 0.078 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.012 * S, 0.005 * S, 2, L.smoothness));
  const rearMedallion = makeMesh('shaker_rear_medallion', rearMedallionGeo, matTrim);
  rearMedallion.position.set(0, badgeY, -(rAtBadge - 0.001 * S));
  rearMedallion.rotation.x = badgeSlope;
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const dotGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const dotFront = makeMesh('shaker_night_dot_front', dotGeo, matAccent, false);
  dotFront.position.set(0, L.gripYTop + 0.016 * S, evalTinR(L.gripYTop + 0.016 * S) + 0.003 * S);
  const dotBack = makeMesh('shaker_night_dot_back', dotGeo, matAccent, false);
  dotBack.position.set(0, badgeY, -(rAtBadge + 0.006 * S));
  animGroup.add(dotFront, dotBack);
  dotGeo.dispose();

  if (hasStrainerCap) {
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.bodyTopY - 0.008 * S],
      [L.rTop * 1.02, L.bodyTopY - 0.008 * S],
      [L.rTop * 1.04, L.bodyTopY + 0.008 * S],
      [L.rTop * 0.90, L.bodyTopY + L.domeH * 0.44],
      [L.rCap * 1.24, L.bodyTopY + L.domeH * 0.86],
      [L.rCap * 1.02, L.bodyTopY + L.domeH],
      [0, L.bodyTopY + L.domeH]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('shaker_shoulder_dome', domeGeo, matSteel)));
    domeGeo.dispose();

    const seamCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rTop * 0.98, L.bodyTopY - 0.002 * S],
      [L.rTop * 1.065, L.bodyTopY + 0.002 * S],
      [L.rTop * 1.065, L.bodyTopY + 0.014 * S],
      [L.rTop * 0.98, L.bodyTopY + 0.016 * S]
    ], 28));
    animGroup.add(makeMesh('shaker_strainer_ring', seamCollarGeo, matTrim));
    seamCollarGeo.dispose();

    const capY0 = L.bodyTopY + L.domeH - 0.006 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, capY0],
      [L.rCap * 1.04, capY0],
      [L.rCap * 1.08, capY0 + 0.008 * S],
      [L.rCap * 0.94, capY0 + L.capH * 0.82],
      [L.rCap * 0.78, capY0 + L.capH],
      [L.rCap * 0.56, capY0 + L.capH - 0.004 * S],
      [0, capY0 + L.capH - 0.005 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('shaker_top_cap', capGeo, matTrim)));
    capGeo.dispose();

    const capGlowGeo = new THREE.TorusGeometry(L.rCap * 1.06, 0.0042 * S, 8, 24);
    const capGlow = makeMesh('shaker_cap_glow_ring', capGlowGeo, matAccent, false);
    capGlow.rotation.x = Math.PI * 0.5;
    capGlow.position.set(0, capY0 + 0.004 * S, 0);
    animGroup.add(capGlow);
    capGlowGeo.dispose();

    const knurlGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const knurl = makeMesh(`shaker_cap_knurl_${k + 1}`, knurlGeo, matSteel);
      knurl.position.set(Math.cos(a) * L.rCap * 1.01, capY0 + L.capH * 0.45, Math.sin(a) * L.rCap * 1.01);
      animGroup.add(knurl);
    }
    knurlGeo.dispose();
  } else {
    const drinkY = L.bodyTopY - 0.044 * S;
    const drinkGeo = makeLatheProfile([
      [0, L.bodyTopY - 0.082 * S],
      [L.rTop * 0.87, L.bodyTopY - 0.082 * S],
      [L.rTop * 0.89, drinkY],
      [0, drinkY + 0.002 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('shaker_inner_drink', drinkGeo, matDrink, false)));
    drinkGeo.dispose();

    const iceGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.034 * S, 0.007 * S, 2, 2.2);
    const iceLayout = [
      [1, -0.022, 0.004, 0.018],
      [2, 0.024, 0.008, -0.014],
      [3, -0.004, 0.002, -0.024]
    ];
    for (const [ii, ix, iy, iz] of iceLayout) {
      const ice = makeMesh(`shaker_ice_cube_${ii}`, iceGeo, matIce, false);
      ice.position.set(ix * S, drinkY + iy * S, iz * S);
      ice.rotation.set(0.25 + rand() * 0.35, rand() * Math.PI, -0.22 + rand() * 0.4);
      animGroup.add(ice);
    }
    iceGeo.dispose();

    const citrusGeo = makeLatheProfile([
      [0, -0.005 * S], [0.034 * S, -0.005 * S], [0.036 * S, 0],
      [0.034 * S, 0.005 * S], [0, 0.005 * S]
    ], 18);
    const citrus = markNamedPart(makeMesh('shaker_citrus_slice', citrusGeo, matCitrus));
    citrus.position.set(L.rTop * 0.94, L.bodyTopY + 0.010 * S, 0.012 * S);
    citrus.rotation.set(0.18, 0.25, -Math.PI * 0.42);
    animGroup.add(citrus);
    citrusGeo.dispose();

    const spoonPts = [
      [-L.rTop * 0.25, drinkY - 0.025 * S, -0.012 * S],
      [-L.rTop * 0.42, L.bodyTopY + 0.018 * S, -0.022 * S],
      [-L.rTop * 0.62, L.bodyTopY + 0.095 * S, -0.034 * S]
    ];
    const spoonGeo = makeTaperedTube(spoonPts, [0.0055 * S, 0.0045 * S, 0.0065 * S], 10, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('shaker_bar_spoon', spoonGeo, matTrim)));
    spoonGeo.dispose();
  }

  if (hasSideJigger) {
    const coasterGeo = makeLatheProfile([
      [0, 0], [L.rCoaster, 0], [L.rCoaster * 1.02, L.coasterH * 0.5],
      [L.rCoaster * 0.98, L.coasterH], [0, L.coasterH]
    ], 22);
    const coaster = markNamedPart(makeMesh('bar_cork_coaster', coasterGeo, matCoaster));
    coaster.position.set(L.jiggerX, 0, L.jiggerZ);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const jY0 = L.coasterH - 0.002 * S;
    const jH = 0.118 * S;
    const jiggerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, jY0],
      [0.030 * S, jY0],
      [0.033 * S, jY0 + 0.006 * S],
      [0.014 * S, jY0 + jH * 0.44],
      [0.014 * S, jY0 + jH * 0.54],
      [0.038 * S, jY0 + jH - 0.005 * S],
      [0.041 * S, jY0 + jH],
      [0.034 * S, jY0 + jH],
      [0.026 * S, jY0 + jH * 0.64],
      [0, jY0 + jH * 0.64]
    ], 22));
    const jigger = markNamedPart(makeMesh('bar_double_jigger', jiggerGeo, matSteel));
    jigger.position.set(L.jiggerX, 0, L.jiggerZ);
    animGroup.add(jigger);
    jiggerGeo.dispose();

    const waistRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 18);
    const waistRing = makeMesh('bar_jigger_waist_ring', waistRingGeo, matTrim);
    waistRing.rotation.x = Math.PI * 0.5;
    waistRing.position.set(L.jiggerX, jY0 + jH * 0.49, L.jiggerZ);
    animGroup.add(waistRing);
    waistRingGeo.dispose();

    const jiggerGlowGeo = new THREE.TorusGeometry(0.032 * S, 0.0032 * S, 8, 18);
    const jiggerGlow = makeMesh('bar_jigger_glow_ring', jiggerGlowGeo, matAccent, false);
    jiggerGlow.rotation.x = Math.PI * 0.5;
    jiggerGlow.position.set(L.jiggerX, jY0 + 0.008 * S, L.jiggerZ);
    animGroup.add(jiggerGlow);
    jiggerGlowGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.padH + L.bodyH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_shaker_main',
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