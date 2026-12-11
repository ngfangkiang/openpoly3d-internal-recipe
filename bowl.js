// Asset: bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan glazed ceramic bowl on woven bamboo coaster with optional culinary garnish & utensils
// Archetype: loot_pickup (#6) | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bowl',
  name: 'Artisan Ceramic Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'placeable_tabletop', 'customizable_colorway'],
  sceneTags: ['bowl', 'ceramic', 'food', 'ramen', 'soup', 'kitchen', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at bowl center for hand carry or tabletop placement',
    interior_socket: 'Hollow interior floor anchor for swapping toppings, soup, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_ceramic',
      options: ['celadon_ceramic', 'indigo_porcelain', 'terracotta_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.15,
      max: 0.28,
      step: 0.01
    },
    hasGarnishContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUtensils: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Ramen Bowl',
      values: { colorway: 'celadon_ceramic', accentColor: '', bowlHeight: 0.20, hasGarnishContents: true, hasUtensils: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Porcelain Rice Bowl',
      values: { colorway: 'indigo_porcelain', accentColor: '', bowlHeight: 0.15, hasGarnishContents: false, hasUtensils: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Lacquer Feast Bowl',
      values: { colorway: 'terracotta_lacquer', accentColor: '', bowlHeight: 0.27, hasGarnishContents: true, hasUtensils: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Midnight Broth',
      values: { colorway: 'indigo_porcelain', accentColor: '#FF9E2C', bowlHeight: 0.22, hasGarnishContents: true, hasUtensils: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Shallow Serving Bowl & Utensils',
      values: { colorway: 'terracotta_lacquer', accentColor: '#D4A24C', bowlHeight: 0.17, hasGarnishContents: false, hasUtensils: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_tea_cup',
    'bamboo_steamer_basket',
    'wooden_serving_tray',
    'stoneware_soup_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_ceramic', 'indigo_porcelain', 'terracotta_lacquer'], 'celadon_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.15, 0.28, 0.20);
  const hasGarnishContents = options.hasGarnishContents !== undefined ? Boolean(options.hasGarnishContents) : true;
  const hasUtensils = options.hasUtensils !== undefined ? Boolean(options.hasUtensils) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, hasGarnishContents, hasUtensils, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_ceramic: {
      ceramic: '#6FA392',
      ceramicBand: '#436E63',
      stoneware: '#C9B296',
      coaster: '#9C6B3F',
      trim: '#D4A24C',
      broth: '#C87828',
      noodle: '#F2DC9B',
      herb: '#48984C',
      wood: '#7A4C2A',
      accent: '#FF9E2C'
    },
    indigo_porcelain: {
      ceramic: '#EEF3F7',
      ceramicBand: '#2D4F8C',
      stoneware: '#B8B0A4',
      coaster: '#6E4726',
      trim: '#D4A24C',
      broth: '#B85C28',
      noodle: '#F6E5B2',
      herb: '#3F8E4E',
      wood: '#5A3A22',
      accent: '#00E5FF'
    },
    terracotta_lacquer: {
      ceramic: '#B84A36',
      ceramicBand: '#3A2A28',
      stoneware: '#A68368',
      coaster: '#5A3A22',
      trim: '#E6B84C',
      broth: '#D48A2C',
      noodle: '#F4DF9E',
      herb: '#56A846',
      wood: '#8C5832',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_ceramic;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const coasterH = 0.020 * S;
  const rCoaster = 0.178 * S;
  const footH = 0.022 * S;
  const rFoot = 0.092 * S;
  const bowlH = bowlHeight * S;
  const rBelly = 0.162 * S;
  const rRim = 0.172 * S;
  const wallT = 0.016 * S;
  const baseStartY = coasterH - 0.003 * S;
  const footTopY = baseStartY + footH;
  const bowlTopY = baseStartY + bowlH;
  const innerFloorY = footTopY + 0.016 * S;
  const waistY = footTopY + (bowlTopY - footTopY) * 0.56;
  const brothY = innerFloorY + (bowlTopY - innerFloorY) * 0.66;

  const L = strictLayout({
    S, coasterH, rCoaster, footH, rFoot, bowlH, rBelly, rRim, wallT,
    baseStartY, footTopY, bowlTopY, innerFloorY, waistY, brothY
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footTopY) / Math.max(0.01, L.bowlTopY - L.footTopY)));
    if (u < 0.55) {
      const t = u / 0.55;
      return L.rFoot + (L.rBelly - L.rFoot) * Math.sin(t * Math.PI * 0.5);
    }
    const t = (u - 0.55) / 0.45;
    return L.rBelly + (L.rRim - L.rBelly) * t;
  };

  const matCeramic = makeMat('mat_bowl_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matCeramicBand = makeMat('mat_bowl_band', 'secondary_trim', {
    color: pal.ceramicBand,
    roughness: 0.44,
    metalness: 0.05,
    aoMode: 'warm'
  });
  const matStoneware = makeMat('mat_bowl_stoneware', 'stone_mineral', {
    color: pal.stoneware,
    roughness: 0.86,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matCoaster = makeMat('mat_bowl_coaster', 'wood_natural', {
    color: pal.coaster,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matTrim = makeMat('mat_bowl_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBroth = makeMat('mat_bowl_broth', 'organic_skin', {
    color: pal.broth,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12
  });
  const matNoodle = makeMat('mat_bowl_noodle', 'organic_skin', {
    color: pal.noodle,
    roughness: 0.74,
    metalness: 0.0
  });
  const matEggWhite = makeMat('mat_bowl_egg_white', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.34,
    metalness: 0.02
  });
  const matEggYolk = makeMat('mat_bowl_egg_yolk', 'organic_skin', {
    color: '#F59B23',
    roughness: 0.16,
    metalness: 0.04
  });
  const matHerb = makeMat('mat_bowl_herb', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.58,
    metalness: 0.0
  });
  const matWoodUtensil = makeMat('mat_bowl_utensil_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02
  });
  const matEmissive = makeMat('mat_bowl_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_ceramic;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.ceramic);
    if (matByName.mat_bowl_band) matByName.mat_bowl_band.color.set(p.ceramicBand);
    if (matByName.mat_bowl_stoneware) matByName.mat_bowl_stoneware.color.set(p.stoneware);
    if (matByName.mat_bowl_coaster) matByName.mat_bowl_coaster.color.set(p.coaster);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_bowl_broth) matByName.mat_bowl_broth.color.set(p.broth);
    if (matByName.mat_bowl_noodle) matByName.mat_bowl_noodle.color.set(p.noodle);
    if (matByName.mat_bowl_herb) matByName.mat_bowl_herb.color.set(p.herb);
    if (matByName.mat_bowl_utensil_wood) matByName.mat_bowl_utensil_wood.color.set(p.wood);
    if (matByName.mat_bowl_emissive) {
      matByName.mat_bowl_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_bowl_emissive, gHex, 0.16);
      setNightEmissive(matByName.mat_bowl_emissive, gHex, 1.30);
    }
  });

  // 1. Woven Bamboo Coaster Base, Braided Rim & 4 Corner Pads
  const coasterGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rCoaster * 0.94, 0.004 * S],
    [L.rCoaster, 0.010 * S],
    [L.rCoaster, L.coasterH - 0.004 * S],
    [L.rCoaster * 0.95, L.coasterH],
    [0, L.coasterH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bowl_coaster_base', coasterGeo, matCoaster)));
  coasterGeo.dispose();

  const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoaster - 0.008 * S, 0.006 * S],
    [L.rCoaster + 0.008 * S, 0.008 * S],
    [L.rCoaster + 0.008 * S, L.coasterH + 0.002 * S],
    [L.rCoaster - 0.008 * S, L.coasterH + 0.002 * S],
    [L.rCoaster - 0.008 * S, 0.006 * S]
  ], 24));
  animGroup.add(makeMesh('bowl_coaster_rim', coasterRimGeo, matWoodUtensil));
  coasterRimGeo.dispose();

  const padGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const pad = makeMesh(`bowl_coaster_foot_${i + 1}`, padGeo, matStoneware);
    pad.position.set(Math.cos(ang) * L.rCoaster * 0.78, 0.004 * S, Math.sin(ang) * L.rCoaster * 0.78);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Unglazed Stoneware Foot Ring
  const footGeo = makeLatheProfile([
    [0, L.baseStartY + 0.006 * S],
    [L.rFoot * 0.78, L.baseStartY + 0.006 * S],
    [L.rFoot * 0.80, L.baseStartY],
    [L.rFoot * 1.02, L.baseStartY],
    [L.rFoot * 1.05, L.footTopY + 0.008 * S],
    [0, L.footTopY + 0.008 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bowl_foot_ring', footGeo, matStoneware)));
  footGeo.dispose();

  // 3. Watertight Double-Walled Glazed Ceramic Bowl Shell
  const spanH = L.bowlTopY - L.footTopY;
  const bowlShellGeo = makeLatheProfile([
    [0, L.footTopY],
    [L.rFoot, L.footTopY],
    [L.rFoot + (L.rBelly - L.rFoot) * 0.52, L.footTopY + spanH * 0.18],
    [L.rBelly * 0.96, L.footTopY + spanH * 0.40],
    [L.rBelly, L.footTopY + spanH * 0.58],
    [L.rRim * 0.985, L.footTopY + spanH * 0.82],
    [L.rRim, L.bowlTopY - 0.006 * S],
    [L.rRim - L.wallT * 0.42, L.bowlTopY + 0.005 * S],
    [L.rRim - L.wallT, L.bowlTopY - 0.004 * S],
    [L.rBelly - L.wallT, L.footTopY + spanH * 0.56],
    [L.rBelly * 0.82 - L.wallT, L.footTopY + spanH * 0.24],
    [L.rFoot * 0.68, L.innerFloorY + 0.006 * S],
    [0, L.innerFloorY]
  ], 28);
  const bowlMesh = markNamedPart(makeMesh('bowl_outer_shell', bowlShellGeo, matCeramic));
  animGroup.add(bowlMesh);
  bowlShellGeo.dispose();

  // 4. Contrasting Mid-Belly Glaze Band & Kintsugi Metallic Rim Trim
  const rWaist = evalOuterR(L.waistY);
  const waistBandGeo = makeLatheProfile([
    [rWaist - 0.004 * S, L.waistY - 0.016 * S],
    [rWaist + 0.0045 * S, L.waistY - 0.013 * S],
    [rWaist + 0.0055 * S, L.waistY + 0.013 * S],
    [rWaist - 0.004 * S, L.waistY + 0.016 * S],
    [rWaist - 0.004 * S, L.waistY - 0.016 * S]
  ], 28);
  animGroup.add(markNamedPart(makeMesh('bowl_waist_band', waistBandGeo, matCeramicBand)));
  waistBandGeo.dispose();

  const rimTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim - L.wallT * 0.72, L.bowlTopY - 0.002 * S],
    [L.rRim + 0.004 * S, L.bowlTopY - 0.007 * S],
    [L.rRim + 0.003 * S, L.bowlTopY + 0.003 * S],
    [L.rRim - L.wallT * 0.42, L.bowlTopY + 0.008 * S],
    [L.rRim - L.wallT * 0.72, L.bowlTopY - 0.002 * S]
  ], 28));
  animGroup.add(markNamedPart(makeMesh('bowl_rim_trim', rimTrimGeo, matTrim)));
  rimTrimGeo.dispose();

  // 5. Sculpted Side Lug Ears (+/-X) & Front/Back Artisan Medallions
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`bowl_side_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matCeramicBand));
    ear.position.set(sx * (rWaist + 0.006 * S), L.waistY + 0.008 * S, 0);
    ear.rotation.z = -sx * 0.14;
    animGroup.add(ear);
  }
  earGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.016 * S, 0.014 * S, 2, 2.4));
  const medFront = markNamedPart(makeMesh('bowl_medallion_front', medGeo, matTrim));
  medFront.position.set(0, L.waistY, rWaist + 0.004 * S);
  medFront.rotation.x = -0.10;
  animGroup.add(medFront);

  const medBack = makeMesh('bowl_medallion_back', medGeo, matTrim);
  medBack.position.set(0, L.waistY, -(rWaist + 0.004 * S));
  medBack.rotation.x = 0.10;
  animGroup.add(medBack);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bowl_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 3; k++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * (0.64 - k * 0.14), w * (0.14 + k * 0.05), Math.PI * 1.12, Math.PI * 1.88);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('bowl_front_crest', medFront, matCrestDecal, [0.044 * S, 0.044 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Localized Ceramic Stud Accents (4) & Interior Kiln Stamp
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`bowl_waist_stud_${i + 1}`, studGeo, matEmissive, false);
    stud.position.set(Math.cos(ang) * (rWaist + 0.006 * S), L.waistY, Math.sin(ang) * (rWaist + 0.006 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const stampGeo = makeLatheProfile([
    [0, L.innerFloorY - 0.002 * S],
    [L.rFoot * 0.42, L.innerFloorY - 0.002 * S],
    [L.rFoot * 0.40, L.innerFloorY + 0.004 * S],
    [0, L.innerFloorY + 0.004 * S]
  ], 16);
  animGroup.add(makeMesh('bowl_inner_stamp', stampGeo, matCeramicBand));
  stampGeo.dispose();

  // 7. Optional Culinary Broth & Sculpted Garnish Cluster
  if (hasGarnishContents) {
    const rBroth = evalOuterR(L.brothY) - L.wallT - 0.002 * S;
    const brothGeo = makeLatheProfile([
      [0, L.innerFloorY + 0.006 * S],
      [rBroth * 0.86, L.innerFloorY + 0.006 * S],
      [rBroth, L.brothY - 0.004 * S],
      [rBroth * 0.96, L.brothY],
      [0, L.brothY + 0.003 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('bowl_broth_surface', brothGeo, matBroth)));
    brothGeo.dispose();

    const noodleGeo = makeSmoothBlob(rBroth * 0.58, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.12, scaleY: 0.46, scaleZ: 1.04, seed: 11
    });
    const noodleMesh = markNamedPart(makeMesh('bowl_noodle_mound', noodleGeo, matNoodle));
    noodleMesh.position.set(-0.012 * S, L.brothY + 0.004 * S, 0.008 * S);
    animGroup.add(noodleMesh);
    noodleGeo.dispose();

    const eggWhiteGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.88, seed: 3
    });
    const eggWhite = markNamedPart(makeMesh('bowl_egg_white', eggWhiteGeo, matEggWhite));
    eggWhite.position.set(0.048 * S, L.brothY + 0.014 * S, 0.032 * S);
    eggWhite.rotation.set(0.18 + (rand() - 0.5) * 0.08, 0.42, -0.14);
    animGroup.add(eggWhite);
    eggWhiteGeo.dispose();

    const eggYolkGeo = makeSmoothBlob(0.020 * S, {
      wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 5
    });
    const eggYolk = makeMesh('bowl_egg_yolk', eggYolkGeo, matEggYolk);
    eggYolk.position.set(0.050 * S, L.brothY + 0.023 * S, 0.034 * S);
    animGroup.add(eggYolk);
    eggYolkGeo.dispose();

    const cakeGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.048 * S, 0.012 * S, 2, 2.3);
    for (const [ci, cx, cy, cz, rx, ry] of [
      [1, -0.056, 0.016, 0.034, 0.22, 0.35],
      [2, -0.044, 0.014, -0.046, -0.18, -0.40]
    ]) {
      const cake = makeMesh(`bowl_garnish_slice_${ci}`, cakeGeo, matEggWhite);
      cake.position.set(cx * S, L.brothY + cy * S, cz * S);
      cake.rotation.set(rx, ry, (rand() - 0.5) * 0.12);
      animGroup.add(cake);
    }
    cakeGeo.dispose();

    const herbGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.4, scaleY: 0.48, scaleZ: 0.85, seed: 19
    });
    for (const [hi, hx, hz, hr] of [
      [1, 0.012, -0.026, 0.4],
      [2, -0.016, 0.046, 1.3],
      [3, 0.038, -0.042, -0.7]
    ]) {
      const herb = makeMesh(`bowl_herb_garnish_${hi}`, herbGeo, matHerb);
      herb.position.set(hx * S, L.brothY + 0.019 * S, hz * S);
      herb.rotation.set((rand() - 0.5) * 0.14, hr, (rand() - 0.5) * 0.14);
      animGroup.add(herb);
    }
    herbGeo.dispose();

    const oilDropGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [oi, ox, oz] of [[1, 0.018, 0.064], [2, -0.068, -0.010], [3, 0.068, -0.018]]) {
      const drop = makeMesh(`bowl_broth_spark_${oi}`, oilDropGeo, matEmissive, false);
      drop.position.set(ox * S, L.brothY + 0.002 * S, oz * S);
      drop.scale.set(1.2, 0.35, 1.2);
      animGroup.add(drop);
    }
    oilDropGeo.dispose();
  }

  // 8. Optional Wooden Chopsticks & Ceramic Soup Spoon Resting on Rim
  if (hasUtensils) {
    const stickY = L.bowlTopY + 0.007 * S;
    for (const [si, sz, zTilt] of [[1, L.rRim * 0.40, 0.012 * S], [2, L.rRim * 0.52, -0.010 * S]]) {
      const stickGeo = makeTaperedTube(
        [[-L.rRim * 1.28, stickY, sz], [0, stickY, sz + zTilt * 0.4], [L.rRim * 1.40, stickY + 0.003 * S, sz + zTilt]],
        [0.0042 * S, 0.0062 * S, 0.0085 * S],
        10, 8, { profile: 'round' }
      );
      animGroup.add(markNamedPart(makeMesh(`bowl_chopstick_${si}`, stickGeo, matWoodUtensil)));
      stickGeo.dispose();
    }

    const spoonHandleGeo = makeTaperedTube(
      [
        [-L.rRim * 0.44, L.bowlTopY - 0.032 * S, -L.rRim * 0.44],
        [-L.rRim * 0.76, L.bowlTopY + 0.008 * S, -L.rRim * 0.76],
        [-L.rRim * 1.02, L.bowlTopY + 0.056 * S, -L.rRim * 1.02]
      ],
      [0.012 * S, 0.009 * S, 0.011 * S],
      10, 8, { profile: 'strap', aspect: 0.45 }
    );
    animGroup.add(markNamedPart(makeMesh('bowl_spoon_handle', spoonHandleGeo, matCeramic)));
    spoonHandleGeo.dispose();

    const spoonScoopGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.85, seed: 23
    });
    const spoonScoop = makeMesh('bowl_spoon_scoop', spoonScoopGeo, matCeramic);
    spoonScoop.position.set(-L.rRim * 0.36, L.bowlTopY - 0.042 * S, -L.rRim * 0.36);
    spoonScoop.rotation.set(0.35, Math.PI * 0.25, 0.28);
    animGroup.add(spoonScoop);
    spoonScoopGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.coasterH + L.bowlH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bowl_main',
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