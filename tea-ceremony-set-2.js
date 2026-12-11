// Asset: tea_ceremony_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | SubCategory: culinary_food / tray_kit
// Multi-item Japanese tea ceremony tray with kyusu teapot, warmer, yunomi cups, and utensils.

export const meta = {
  id: 'tea_ceremony_set',
  name: 'Tea Ceremony Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_potion', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['tea', 'ceremony', 'teapot', 'matcha', 'food', 'tray', 'japanese', 'cozy', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grab point centered above the lacquer tea tray',
    teapot_steam_fx: 'Above the teapot lid vent for rising steam or aroma VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kyoto_matcha',
      options: ['kyoto_matcha', 'celadon_jade', 'tetsubin_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.62,
      step: 0.03
    },
    cupCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasUtensilSet: {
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
      label: 'Kyoto Matcha Ceremony',
      values: { colorway: 'kyoto_matcha', accentColor: '', trayWidth: 0.54, cupCount: 3, hasUtensilSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tetsubin Pair',
      values: { colorway: 'tetsubin_iron', accentColor: '', trayWidth: 0.44, cupCount: 2, hasUtensilSet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Celadon Banquet',
      values: { colorway: 'celadon_jade', accentColor: '', trayWidth: 0.62, cupCount: 4, hasUtensilSet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Hearth Brew',
      values: { colorway: 'tetsubin_iron', accentColor: '#FF9E2C', trayWidth: 0.56, cupCount: 3, hasUtensilSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Cup Celadon Service',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', trayWidth: 0.50, cupCount: 4, hasUtensilSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'matcha_whisk_bowl',
    'wagashi_sweet_platter',
    'bamboo_incense_burner',
    'lacquer_bento_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kyoto_matcha', 'celadon_jade', 'tetsubin_iron'], 'kyoto_matcha');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.44, 0.62, 0.54);
  const cupCount = clampInt(options.cupCount, 2, 4, 3);
  const hasUtensilSet = options.hasUtensilSet !== undefined ? Boolean(options.hasUtensilSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cupCount, hasUtensilSet, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kyoto_matcha: {
      wood: '#7B4B2A',
      coaster: '#9C6B3F',
      ceramic: '#4E6E52',
      ceramicTrim: '#E8DFCA',
      tea: '#5A9E3C',
      cloth: '#C94B4B',
      bamboo: '#D6B676',
      brass: '#D4A24C',
      caddy: '#3B2520',
      sweet: '#F5B8C4',
      ember: '#FF9E2C'
    },
    celadon_jade: {
      wood: '#5E3B28',
      coaster: '#8A5C38',
      ceramic: '#87B5A0',
      ceramicTrim: '#F3EFE2',
      tea: '#8BB34A',
      cloth: '#355E7A',
      bamboo: '#DFC384',
      brass: '#E2B659',
      caddy: '#2C423B',
      sweet: '#FFF0C8',
      ember: '#FFAE42'
    },
    tetsubin_iron: {
      wood: '#4B3326',
      coaster: '#734E34',
      ceramic: '#3A414A',
      ceramicTrim: '#9AA3AE',
      tea: '#B87A28',
      cloth: '#8A3B3B',
      bamboo: '#C9A462',
      brass: '#D4A24C',
      caddy: '#2A2322',
      sweet: '#D9E5B2',
      ember: '#FF8A2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kyoto_matcha;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = trayWidth * 0.70 * S;
  const trayBorder = 0.024 * S;
  const trayH = 0.036 * S;
  const trayRecess = 0.022 * S;
  const footH = 0.016 * S;
  const trayFloorY = footH + (trayH - trayRecess);
  const clothH = 0.006 * S;
  const innerW = trayW - 2 * trayBorder;
  const innerD = trayD - 2 * trayBorder;

  const rWarmer = 0.052 * S;
  const warmerH = 0.028 * S;
  const rPot = 0.064 * S;
  const potH = 0.098 * S;
  const potX = -innerW * 0.26;
  const potZ = -innerD * 0.15;
  const potBaseY = trayFloorY + clothH + warmerH - 0.004 * S;

  const rCoaster = 0.034 * S;
  const coasterH = 0.008 * S;
  const rCup = 0.027 * S;
  const cupH = 0.046 * S;

  const rCaddy = 0.028 * S;
  const caddyH = 0.064 * S;
  const caddyX = innerW * 0.03;
  const caddyZ = -innerD * 0.24;

  const rWhisk = 0.022 * S;
  const whiskH = 0.082 * S;
  const whiskX = innerW * 0.19;
  const whiskZ = -innerD * 0.24;

  const rDish = 0.034 * S;
  const dishX = -innerW * 0.34;
  const dishZ = innerD * 0.24;

  const L = strictLayout({
    S, trayW, trayD, trayBorder, trayH, trayRecess, footH, trayFloorY, clothH, innerW, innerD,
    rWarmer, warmerH, rPot, potH, potX, potZ, potBaseY,
    rCoaster, coasterH, rCup, cupH,
    rCaddy, caddyH, caddyX, caddyZ,
    rWhisk, whiskH, whiskX, whiskZ,
    rDish, dishX, dishZ, cupCount
  });

  const matWood = makeMat('mat_tea_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
  const matCoaster = makeMat('mat_tea_coaster', 'wood_natural', { color: pal.coaster, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
  const matCeramic = makeMat('mat_tea_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.06 });
  const matCeramicTrim = makeMat('mat_tea_ceramic_trim', 'secondary_trim', { color: pal.ceramicTrim, roughness: 0.48, metalness: 0.04 });
  const matTea = makeMat('mat_tea_liquid', 'glass_clear', { color: pal.tea, roughness: 0.10, metalness: 0.08 });
  const matCloth = makeMat('mat_tea_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matBamboo = makeMat('mat_tea_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
  const matBrass = makeMat('mat_tea_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matCaddy = makeMat('mat_tea_caddy', 'secondary_trim', { color: pal.caddy, roughness: 0.34, metalness: 0.08 });
  const matSweet = makeMat('mat_tea_sweet', 'organic_skin', { color: pal.sweet, roughness: 0.62, metalness: 0.02 });
  const matEmber = makeMat('mat_tea_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kyoto_matcha;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tea_wood) matByName.mat_tea_wood.color.set(p.wood);
    if (matByName.mat_tea_coaster) matByName.mat_tea_coaster.color.set(p.coaster);
    if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
    if (matByName.mat_tea_ceramic_trim) matByName.mat_tea_ceramic_trim.color.set(p.ceramicTrim);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(p.tea);
    if (matByName.mat_tea_cloth) matByName.mat_tea_cloth.color.set(p.cloth);
    if (matByName.mat_tea_bamboo) matByName.mat_tea_bamboo.color.set(p.bamboo);
    if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
    if (matByName.mat_tea_caddy) matByName.mat_tea_caddy.color.set(p.caddy);
    if (matByName.mat_tea_sweet) matByName.mat_tea_sweet.color.set(p.sweet);
    if (matByName.mat_tea_ember) {
      matByName.mat_tea_ember.color.set(eHex);
      setDayEmissive(matByName.mat_tea_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_tea_ember, eHex, 1.45);
    }
  });

  // 1. Primary Mass: Recessed Lacquer Tea Tray + Corner Feet + Brass Corner Brackets + Cloth Runner
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.056 * S, 0.008 * S, 2, 2.4));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.004 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const cap = makeMesh(`tray_corner_brass_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.trayD * 0.34, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hBar = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matBrass);
    hBar.position.set(sx * (L.trayW * 0.5 + 0.005 * S), L.footH + L.trayH * 0.58, 0);
    animGroup.add(hBar);
  }
  handleBarGeo.dispose();

  const clothGeo = makeRoundedBox(L.innerW * 0.90, L.clothH, L.innerD * 0.86, 0.003 * S, 2, 2.3);
  const clothMesh = markNamedPart(makeMesh('tea_cloth_runner', clothGeo, matCloth));
  clothMesh.position.set(0, L.trayFloorY + L.clothH * 0.5, 0);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const matTrayDecal = makeCanvasDecal('mat_tray_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A2316',
      primaryColor: '#D4A24C',
      accentColor: '#F3E5AB'
    });
  }, { width: 128, height: 64, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('tray_front_crest', trayMesh, matTrayDecal, [0.11 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Hero Teapot + Ceramic Candle Warmer Stand
  const surfaceY = L.trayFloorY + L.clothH;

  const warmerGeo = makeLatheProfile([
    [0, 0], [L.rWarmer * 1.04, 0], [L.rWarmer, L.warmerH * 0.45],
    [L.rWarmer * 0.92, L.warmerH], [L.rWarmer * 0.72, L.warmerH],
    [L.rWarmer * 0.66, L.warmerH * 0.35], [0, L.warmerH * 0.35]
  ], 18);
  const warmerMesh = markNamedPart(makeMesh('teapot_warmer_base', warmerGeo, matCeramicTrim));
  warmerMesh.position.set(L.potX, surfaceY - 0.002 * S, L.potZ);
  animGroup.add(warmerMesh);
  warmerGeo.dispose();

  const emberGeo = makeLatheProfile([
    [0, 0], [L.rWarmer * 0.52, 0], [L.rWarmer * 0.56, L.warmerH * 0.55],
    [L.rWarmer * 0.32, L.warmerH * 0.85], [0, L.warmerH * 0.92]
  ], 12);
  const emberMesh = markNamedPart(makeMesh('teapot_warmer_ember', emberGeo, matEmber, false));
  emberMesh.position.set(L.potX, surfaceY + 0.005 * S, L.potZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const ventStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const vs = makeMesh(`warmer_vent_glow_${i + 1}`, ventStudGeo, matEmber, false);
    vs.position.set(L.potX + Math.cos(a) * L.rWarmer * 0.96, surfaceY + L.warmerH * 0.48, L.potZ + Math.sin(a) * L.rWarmer * 0.96);
    vs.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(vs);
  }
  ventStudGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.68, 0], [L.rPot * 0.94, L.potH * 0.24],
    [L.rPot, L.potH * 0.48], [L.rPot * 0.88, L.potH * 0.76],
    [L.rPot * 0.62, L.potH * 0.94], [L.rPot * 0.56, L.potH],
    [0, L.potH]
  ], 22);
  const potMesh = markNamedPart(makeMesh('teapot_body', potGeo, matCeramic));
  potMesh.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(potMesh);
  potGeo.dispose();

  const potBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPot * 0.98, L.potH * 0.44], [L.rPot * 1.035, L.potH * 0.46],
    [L.rPot * 1.035, L.potH * 0.54], [L.rPot * 0.98, L.potH * 0.56]
  ], 20));
  const potBand = makeMesh('teapot_waist_band', potBandGeo, matBrass);
  potBand.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(potBand);
  potBandGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.58, 0], [L.rPot * 0.60, 0.010 * S],
    [L.rPot * 0.42, 0.022 * S], [L.rPot * 0.16, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const lidMesh = markNamedPart(makeMesh('teapot_lid', lidGeo, matCeramicTrim));
  lidMesh.position.set(L.potX, L.potBaseY + L.potH - 0.002 * S, L.potZ);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.006 * S, 0.008 * S],
    [0.014 * S, 0.015 * S], [0.010 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const knobMesh = markNamedPart(makeMesh('teapot_lid_knob', knobGeo, matBrass));
  knobMesh.position.set(L.potX, L.potBaseY + L.potH + 0.022 * S, L.potZ);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  const spoutAng = 0.34;
  const spC = Math.cos(spoutAng);
  const spS = Math.sin(spoutAng);
  const spoutPts = [
    [L.potX + spC * (L.rPot * 0.72), L.potBaseY + L.potH * 0.40, L.potZ + spS * (L.rPot * 0.72)],
    [L.potX + spC * (L.rPot * 1.18), L.potBaseY + L.potH * 0.52, L.potZ + spS * (L.rPot * 1.18)],
    [L.potX + spC * (L.rPot * 1.46), L.potBaseY + L.potH * 0.76, L.potZ + spS * (L.rPot * 1.46)],
    [L.potX + spC * (L.rPot * 1.62), L.potBaseY + L.potH * 0.88, L.potZ + spS * (L.rPot * 1.62)]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.016 * S, 0.013 * S, 0.010 * S, 0.0085 * S], 14, 10);
  const spoutMesh = markNamedPart(makeMesh('teapot_spout', spoutGeo, matCeramic));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const handlePts = [
    [L.potX, L.potBaseY + L.potH * 0.84, L.potZ - L.rPot * 0.62],
    [L.potX, L.potBaseY + L.potH * 1.44, L.potZ - L.rPot * 0.58],
    [L.potX, L.potBaseY + L.potH * 1.64, L.potZ],
    [L.potX, L.potBaseY + L.potH * 1.44, L.potZ + L.rPot * 0.58],
    [L.potX, L.potBaseY + L.potH * 0.84, L.potZ + L.rPot * 0.62]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.0065 * S, 0.0075 * S, 0.008 * S, 0.0075 * S, 0.0065 * S], 18, 8);
  const handleMesh = markNamedPart(makeMesh('teapot_arch_handle', handleGeo, matBamboo));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const lug = makeMesh(`teapot_handle_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
    lug.position.set(L.potX, L.potBaseY + L.potH * 0.84, L.potZ + sz * L.rPot * 0.62);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 3. Yunomi Teacups + Coasters + Glossy Tea Liquid (2 to 4 cups via cupCount)
  const cupSlots = [
    [L.innerW * 0.33, L.innerD * 0.22],
    [L.innerW * 0.11, L.innerD * 0.25],
    [L.innerW * 0.34, -L.innerD * 0.15],
    [-L.innerW * 0.12, L.innerD * 0.25]
  ];

  const coasterGeo = makeLatheProfile([
    [0, 0], [L.rCoaster * 0.88, 0], [L.rCoaster, L.coasterH * 0.45],
    [L.rCoaster * 0.94, L.coasterH], [L.rCoaster * 0.72, L.coasterH * 0.65],
    [0, L.coasterH * 0.65]
  ], 16);
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.62, 0], [L.rCup * 0.66, 0.006 * S],
    [L.rCup * 0.96, L.cupH * 0.38], [L.rCup, L.cupH * 0.82],
    [L.rCup * 0.96, L.cupH], [L.rCup * 0.82, L.cupH],
    [L.rCup * 0.78, L.cupH * 0.76], [0, L.cupH * 0.76]
  ], 18);
  const teaLiqGeo = makeLatheProfile([
    [0, L.cupH * 0.74], [L.rCup * 0.79, L.cupH * 0.74],
    [L.rCup * 0.81, L.cupH * 0.84], [0, L.cupH * 0.85]
  ], 14);

  for (let i = 0; i < L.cupCount; i++) {
    const [cx, cz] = cupSlots[i];
    const microYaw = (rand() - 0.5) * 0.45;
    const coaster = makeMesh(`tea_coaster_${i + 1}`, coasterGeo, matCoaster);
    coaster.position.set(cx, surfaceY - 0.001 * S, cz);
    animGroup.add(coaster);

    const cup = markNamedPart(makeMesh(`tea_cup_${i + 1}`, cupGeo, i % 2 === 0 ? matCeramic : matCeramicTrim));
    cup.position.set(cx, surfaceY + L.coasterH * 0.58, cz);
    cup.rotation.y = microYaw;
    animGroup.add(cup);

    const liq = makeMesh(`tea_cup_liquid_${i + 1}`, teaLiqGeo, matTea, false);
    liq.position.set(cx, surfaceY + L.coasterH * 0.58, cz);
    animGroup.add(liq);
  }
  coasterGeo.dispose();
  cupGeo.dispose();
  teaLiqGeo.dispose();

  // 4. Optional Traditional Utensil Set (Natsume Caddy, Chasen Whisk, Chashaku Scoop & Wagashi Dish)
  if (hasUtensilSet) {
    const caddyBodyGeo = makeLatheProfile([
      [0, 0], [L.rCaddy * 0.72, 0], [L.rCaddy * 0.96, L.caddyH * 0.32],
      [L.rCaddy, L.caddyH * 0.68], [L.rCaddy * 0.94, L.caddyH * 0.80], [0, L.caddyH * 0.80]
    ], 18);
    const caddyBody = markNamedPart(makeMesh('natsume_caddy_body', caddyBodyGeo, matCaddy));
    caddyBody.position.set(L.caddyX, surfaceY - 0.001 * S, L.caddyZ);
    animGroup.add(caddyBody);
    caddyBodyGeo.dispose();

    const caddyLidGeo = makeLatheProfile([
      [0, L.caddyH * 0.76], [L.rCaddy * 1.03, L.caddyH * 0.76],
      [L.rCaddy * 1.02, L.caddyH * 0.94], [L.rCaddy * 0.84, L.caddyH], [0, L.caddyH]
    ], 18);
    const caddyLid = markNamedPart(makeMesh('natsume_caddy_lid', caddyLidGeo, matCaddy));
    caddyLid.position.set(L.caddyX, surfaceY - 0.001 * S, L.caddyZ);
    animGroup.add(caddyLid);
    caddyLidGeo.dispose();

    const matCaddyDecal = makeCanvasDecal('mat_caddy_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1B17';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B659';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E2B659';
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('caddy_lid_crest', caddyLid, matCaddyDecal, [L.rCaddy * 1.45, L.rCaddy * 1.45], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const scoopPts = [
      [L.caddyX - 0.048 * S, surfaceY + L.caddyH + 0.005 * S, L.caddyZ + 0.006 * S],
      [L.caddyX - 0.006 * S, surfaceY + L.caddyH + 0.006 * S, L.caddyZ + 0.002 * S],
      [L.caddyX + 0.036 * S, surfaceY + L.caddyH + 0.005 * S, L.caddyZ - 0.003 * S],
      [L.caddyX + 0.048 * S, surfaceY + L.caddyH - 0.003 * S, L.caddyZ - 0.004 * S]
    ];
    const scoopGeo = makeTaperedTube(scoopPts, [0.0035 * S, 0.0042 * S, 0.0045 * S, 0.0055 * S], 12, 6, { profile: 'strap' });
    const scoopMesh = markNamedPart(makeMesh('bamboo_tea_scoop', scoopGeo, matBamboo));
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const whiskHolderGeo = makeLatheProfile([
      [0, 0], [L.rWhisk * 0.92, 0], [L.rWhisk * 0.96, 0.012 * S],
      [L.rWhisk * 0.68, 0.026 * S], [L.rWhisk * 0.56, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const whiskHolder = makeMesh('whisk_ceramic_stand', whiskHolderGeo, matCeramicTrim);
    whiskHolder.position.set(L.whiskX, surfaceY - 0.001 * S, L.whiskZ);
    animGroup.add(whiskHolder);
    whiskHolderGeo.dispose();

    const whiskGeo = makeLatheProfile([
      [0, 0.020 * S], [L.rWhisk * 0.56, 0.020 * S], [L.rWhisk * 0.58, 0.046 * S],
      [L.rWhisk * 0.98, 0.064 * S], [L.rWhisk * 1.02, L.whiskH * 0.94],
      [L.rWhisk * 0.82, L.whiskH], [L.rWhisk * 0.68, L.whiskH * 0.92],
      [0, L.whiskH * 0.82]
    ], 18);
    const whiskMesh = markNamedPart(makeMesh('bamboo_matcha_whisk', whiskGeo, matBamboo));
    whiskMesh.position.set(L.whiskX, surfaceY, L.whiskZ);
    animGroup.add(whiskMesh);
    whiskGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.64, 0], [L.rDish, 0.009 * S],
      [L.rDish * 0.94, 0.013 * S], [L.rDish * 0.62, 0.006 * S], [0, 0.006 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('wagashi_sweet_dish', dishGeo, matCeramicTrim));
    dishMesh.position.set(L.dishX, surfaceY - 0.001 * S, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const sweetGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.12, seed: 11
    });
    const sweetMesh = markNamedPart(makeMesh('wagashi_mochi_sweet', sweetGeo, matSweet));
    sweetMesh.position.set(L.dishX, surfaceY + 0.014 * S, L.dishZ);
    sweetMesh.rotation.y = 0.4;
    animGroup.add(sweetMesh);
    sweetGeo.dispose();

    const garnishGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.3);
    const garnishMesh = makeMesh('wagashi_leaf_garnish', garnishGeo, matTea);
    garnishMesh.position.set(L.dishX + 0.006 * S, surfaceY + 0.025 * S, L.dishZ - 0.003 * S);
    garnishMesh.rotation.set(0.18, 0.55, -0.14);
    animGroup.add(garnishMesh);
    garnishGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.trayFloorY + 0.08 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('teapot_steam_fx', animGroup, [L.potX, L.potBaseY + L.potH + 0.026 * S, L.potZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tea_ceremony_set',
    type: 'box',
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