// Asset: ceramic_soup_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'ceramic_soup_bowl',
  name: 'Ceramic Soup Bowl',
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
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['food', 'soup', 'bowl', 'ceramic', 'culinary', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip point for carrying or inventory preview',
    top_steam_fx: 'Broth surface anchor for rising steam or aroma VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'cobalt_porcelain', 'terracotta_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.45,
      max: 0.88,
      step: 0.05
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.17,
      min: 0.13,
      max: 0.22,
      step: 0.01
    },
    hasSpoonAndGarnish: {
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
      label: 'Celadon Ramen Bowl',
      values: { colorway: 'celadon_jade', accentColor: '', fillRatio: 0.74, bowlHeight: 0.17, hasSpoonAndGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Shallow Broth Cup',
      values: { colorway: 'cobalt_porcelain', accentColor: '', fillRatio: 0.45, bowlHeight: 0.13, hasSpoonAndGarnish: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Hearty Hearth Tureen',
      values: { colorway: 'terracotta_hearth', accentColor: '', fillRatio: 0.88, bowlHeight: 0.22, hasSpoonAndGarnish: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Lantern Broth',
      values: { colorway: 'cobalt_porcelain', accentColor: '#FF9E2C', fillRatio: 0.78, bowlHeight: 0.18, hasSpoonAndGarnish: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Deep Terracotta Potage',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF5A36', fillRatio: 0.65, bowlHeight: 0.20, hasSpoonAndGarnish: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'artisan_bread_loaf',
    'glazed_tea_cup',
    'bamboo_steamer_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'cobalt_porcelain', 'terracotta_hearth'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
  const bowlHeight = clamp(options.bowlHeight, 0.13, 0.22, 0.17);
  const hasSpoonAndGarnish = options.hasSpoonAndGarnish !== undefined ? Boolean(options.hasSpoonAndGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, bowlHeight, hasSpoonAndGarnish, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_jade: {
      ceramic: '#8FB9A8',
      trim: '#3D6B5E',
      stone: '#C9B8A3',
      broth: '#D97B29',
      foam: '#F6E4C1',
      oil: '#FFB732',
      wood: '#9C6B3F',
      spoon: '#F4EFE6'
    },
    cobalt_porcelain: {
      ceramic: '#EEF3F7',
      trim: '#2B5B9E',
      stone: '#B8B0A4',
      broth: '#C84B31',
      foam: '#F8E7CE',
      oil: '#FF9E2C',
      wood: '#7A5130',
      spoon: '#E4ECF4'
    },
    terracotta_hearth: {
      ceramic: '#C46543',
      trim: '#5C3424',
      stone: '#9A6F56',
      broth: '#E0922B',
      foam: '#F7E7C8',
      oil: '#FFAE38',
      wood: '#6E4726',
      spoon: '#E8D8C3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const oilHex = resolveHex(accentColor, pal.oil);
  const brothHex = resolveHex(accentColor, pal.broth);

  const trivetH = hasSpoonAndGarnish ? 0.018 * S : 0;
  const bowlBaseY = hasSpoonAndGarnish ? trivetH - 0.002 * S : 0;
  const footH = 0.020 * S;
  const bowlH = bowlHeight * S;
  const rBase = 0.092 * S;
  const rBelly = 0.160 * S;
  const rRim = 0.172 * S;
  const rTrivet = 0.176 * S;
  const wallThick = 0.016 * S;
  const yFloor = bowlBaseY + footH + 0.014 * S;
  const yRimTop = bowlBaseY + bowlH;
  const soupY = yFloor + (yRimTop - yFloor - 0.018 * S) * fillRatio;

  const evalOuterR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const curve = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.56);
    return rBase + (rRim - rBase) * curve + (rBelly - rRim) * 0.18 * Math.sin(t * Math.PI);
  };

  const uSoup = Math.max(0.05, Math.min(0.96, (soupY - (bowlBaseY + footH)) / Math.max(0.01, bowlH - footH)));
  const rSoup = evalOuterR(uSoup) - wallThick + 0.004 * S;
  const rRimOuter = evalOuterR(1.0);

  const L = strictLayout({
    S, trivetH, bowlBaseY, footH, bowlH, rBase, rBelly, rRim, rRimOuter, rTrivet, wallThick, yFloor, yRimTop, soupY, rSoup
  });

  const matCeramic = makeMat('mat_bowl_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.24, metalness: 0.04, clearcoat: 0.48, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_bowl_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.20
  });
  const matStoneFoot = makeMat('mat_bowl_stone_foot', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matBroth = makeMat('mat_soup_broth', 'organic_skin', {
    color: brothHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.08, aoAxis: 'radial_y', aoMode: 'warm'
  });
  const matFoam = makeMat('mat_soup_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.62, metalness: 0.0, aoAxis: 'radial_y', aoMode: 'warm'
  });
  const matVegWarm = makeMat('mat_soup_veg_warm', 'organic_skin', {
    color: '#E66E2E', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
  });
  const matMushroom = makeMat('mat_soup_mushroom', 'organic_skin', {
    color: '#7A543E', roughness: 0.76, metalness: 0.0, aoMode: 'warm'
  });
  const matTofu = makeMat('mat_soup_tofu', 'organic_skin', {
    color: '#FFF4DC', roughness: 0.64, metalness: 0.0, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_soup_herb', 'organic_skin', {
    color: '#4E9A47', roughness: 0.66, metalness: 0.0, aoMode: 'warm'
  });
  const matCrouton = makeMat('mat_soup_crouton', 'wood_natural', {
    color: '#C78A42', roughness: 0.84, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matWood = makeMat('mat_bowl_trivet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matSpoon = makeMat('mat_soup_spoon', 'primary_surface', {
    color: pal.spoon, roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matEggYolk = makeMat('mat_soup_egg_yolk', 'organic_skin', {
    color: '#F49D1A', roughness: 0.16, metalness: 0.02, clearcoat: 0.55, clearcoatRoughness: 0.10
  });
  const matOilGlow = makeMat('mat_soup_oil', 'emissive_core', {
    color: oilHex, roughness: 0.10, metalness: 0.06,
    emissive: oilHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: oilHex, dayEmissiveIntensity: 0.12,
    nightEmissive: oilHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const oHex = rHex(applied.accentColor, p.oil);
    const bHex = rHex(applied.accentColor, p.broth);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.ceramic);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_bowl_stone_foot) matByName.mat_bowl_stone_foot.color.set(p.stone);
    if (matByName.mat_soup_broth) matByName.mat_soup_broth.color.set(bHex);
    if (matByName.mat_soup_foam) matByName.mat_soup_foam.color.set(p.foam);
    if (matByName.mat_bowl_trivet_wood) matByName.mat_bowl_trivet_wood.color.set(p.wood);
    if (matByName.mat_soup_spoon) matByName.mat_soup_spoon.color.set(p.spoon);
    if (matByName.mat_soup_oil) {
      matByName.mat_soup_oil.color.set(oHex);
      setDayEmissive(matByName.mat_soup_oil, oHex, 0.12);
      setNightEmissive(matByName.mat_soup_oil, oHex, 1.25);
    }
  });

  const footGeo = makeLatheProfile([
    [0, L.bowlBaseY + 0.005 * S],
    [L.rBase * 0.74, L.bowlBaseY + 0.005 * S],
    [L.rBase * 0.80, L.bowlBaseY],
    [L.rBase * 0.98, L.bowlBaseY],
    [L.rBase * 1.02, L.bowlBaseY + L.footH + 0.006 * S],
    [0, L.bowlBaseY + L.footH + 0.006 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('bowl_foot_ring', footGeo, matStoneFoot)));
  footGeo.dispose();

  const bodyPts = [[0, L.bowlBaseY + L.footH]];
  bodyPts.push([L.rBase * 0.96, L.bowlBaseY + L.footH]);
  const bodySegs = 8;
  for (let i = 0; i <= bodySegs; i++) {
    const u = i / bodySegs;
    const y = L.bowlBaseY + L.footH + u * (L.bowlH - L.footH);
    bodyPts.push([evalOuterR(u), y]);
  }
  bodyPts.push([L.rRimOuter - 0.003 * S, L.yRimTop + 0.004 * S]);
  bodyPts.push([L.rRimOuter - L.wallThick + 0.003 * S, L.yRimTop + 0.004 * S]);
  for (let i = bodySegs; i >= 1; i--) {
    const u = i / bodySegs;
    const y = Math.max(L.yFloor + 0.004 * S, L.bowlBaseY + L.footH + u * (L.bowlH - L.footH));
    bodyPts.push([Math.max(0.02 * S, evalOuterR(u) - L.wallThick), y]);
  }
  bodyPts.push([L.rBase * 0.72, L.yFloor]);
  bodyPts.push([0, L.yFloor]);

  const bowlGeo = makeLatheProfile(bodyPts, 22);
  const bowlMesh = markNamedPart(makeMesh('bowl_outer_body', bowlGeo, matCeramic));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimTrimGeo = makeLatheProfile([
    [L.rRimOuter - L.wallThick - 0.001 * S, L.yRimTop - 0.006 * S],
    [L.rRimOuter + 0.003 * S, L.yRimTop - 0.008 * S],
    [L.rRimOuter + 0.004 * S, L.yRimTop + 0.002 * S],
    [L.rRimOuter - 0.002 * S, L.yRimTop + 0.0065 * S],
    [L.rRimOuter - L.wallThick + 0.002 * S, L.yRimTop + 0.0065 * S],
    [L.rRimOuter - L.wallThick - 0.002 * S, L.yRimTop - 0.002 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('bowl_rim_trim', rimTrimGeo, matTrim)));
  rimTrimGeo.dispose();

  const bandU0 = 0.20;
  const bandU1 = 0.28;
  const bandY0 = L.bowlBaseY + L.footH + bandU0 * (L.bowlH - L.footH);
  const bandY1 = L.bowlBaseY + L.footH + bandU1 * (L.bowlH - L.footH);
  const rBand0 = evalOuterR(bandU0);
  const rBand1 = evalOuterR(bandU1);
  const bandGeo = makeLatheProfile([
    [rBand0 - 0.002 * S, bandY0],
    [rBand0 + 0.0035 * S, bandY0 + 0.002 * S],
    [rBand1 + 0.0035 * S, bandY1 - 0.002 * S],
    [rBand1 - 0.002 * S, bandY1]
  ], 20);
  animGroup.add(makeMesh('bowl_belly_band', bandGeo, matTrim));
  bandGeo.dispose();

  const hU0 = 0.46;
  const hU1 = 0.78;
  const hY0 = L.bowlBaseY + L.footH + hU0 * (L.bowlH - L.footH);
  const hY1 = L.bowlBaseY + L.footH + hU1 * (L.bowlH - L.footH);
  const hYMid = (hY0 + hY1) * 0.5;
  const rH0 = evalOuterR(hU0);
  const rH1 = evalOuterR(hU1);
  const rHMid = evalOuterR((hU0 + hU1) * 0.5);
  const collarGeo = makeLatheProfile([
    [0, -0.008 * S], [0.017 * S, -0.008 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hPts = [
      [sx * (rH1 - 0.012 * S), hY1, 0],
      [sx * (rH1 + 0.022 * S), hY1 + 0.004 * S, 0],
      [sx * (rHMid + 0.036 * S), hYMid, 0],
      [sx * (rH0 + 0.022 * S), hY0 - 0.004 * S, 0],
      [sx * (rH0 - 0.012 * S), hY0, 0]
    ];
    const hGeo = makeTaperedTube(hPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 8, {
      profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh(`bowl_ear_handle_${sideTag}`, hGeo, matCeramic)));
    hGeo.dispose();

    const colTop = makeMesh(`bowl_handle_collar_${sideTag}_top`, collarGeo, matTrim);
    colTop.position.set(sx * (rH1 + 0.001 * S), hY1, 0);
    colTop.rotation.z = -sx * Math.PI * 0.5;
    animGroup.add(colTop);

    const colBot = makeMesh(`bowl_handle_collar_${sideTag}_bot`, collarGeo, matTrim);
    colBot.position.set(sx * (rH0 + 0.001 * S), hY0, 0);
    colBot.rotation.z = -sx * Math.PI * 0.5;
    animGroup.add(colBot);
  }
  collarGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_bowl_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ceramic;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(
        w * 0.5 + Math.cos(a) * w * 0.16,
        h * 0.5 + Math.sin(a) * h * 0.16,
        w * 0.10, h * 0.055, a, 0, Math.PI * 2
      );
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.04, clipCircle: true });

  mountSurfaceDecal('bowl_front_emblem', bowlMesh, matEmblem, [0.062 * S, 0.062 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('bowl_back_emblem', bowlMesh, matEmblem, [0.052 * S, 0.052 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const brothGeo = makeLatheProfile([
    [0, L.yFloor + 0.004 * S],
    [L.rSoup * 0.88, L.yFloor + 0.004 * S],
    [L.rSoup, L.soupY - 0.004 * S],
    [L.rSoup, L.soupY + 0.0025 * S],
    [L.rSoup * 0.90, L.soupY],
    [0, L.soupY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('soup_broth_surface', brothGeo, matBroth)));
  brothGeo.dispose();

  const foamPts = [];
  const rFoam = L.rSoup * 0.72;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const wobble = 1.0 + 0.08 * Math.sin(a * 3.0);
    foamPts.push([Math.cos(a) * rFoam * wobble, L.soupY + 0.002 * S, Math.sin(a) * rFoam * wobble]);
  }
  const foamGeo = makeTaperedTube(foamPts, 0.0065 * S, 18, 6, { closed: true, profile: 'round' });
  animGroup.add(makeMesh('soup_broth_foam_ring', foamGeo, matFoam));
  foamGeo.dispose();

  const tofuGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.030 * S, 0.006 * S, 1, 2.3);
  const carrotGeo = makeLatheProfile([
    [0, -0.006 * S], [0.018 * S, -0.006 * S], [0.020 * S, 0], [0.018 * S, 0.006 * S], [0, 0.006 * S]
  ], 10);
  const mushGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.0, seed: 11 });

  const baseChunks = [
    { name: 'soup_tofu_1', geo: tofuGeo, mat: matTofu, x: -0.048, z: 0.036, dy: 0.002 },
    { name: 'soup_tofu_2', geo: tofuGeo, mat: matTofu, x: 0.052, z: 0.042, dy: 0.001 },
    { name: 'soup_carrot_1', geo: carrotGeo, mat: matVegWarm, x: -0.018, z: 0.068, dy: 0.003 },
    { name: 'soup_carrot_2', geo: carrotGeo, mat: matVegWarm, x: -0.066, z: -0.028, dy: 0.002 },
    { name: 'soup_mushroom_1', geo: mushGeo, mat: matMushroom, x: 0.028, z: -0.056, dy: 0.003 }
  ];
  for (const ch of baseChunks) {
    const m = makeMesh(ch.name, ch.geo, ch.mat);
    const scaleClamped = Math.min(1.0, (L.rSoup * 0.78) / 0.095);
    m.position.set(ch.x * S * scaleClamped, L.soupY + ch.dy * S, ch.z * S * scaleClamped);
    m.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(m);
  }
  tofuGeo.dispose();
  carrotGeo.dispose();
  mushGeo.dispose();

  const oilGeo = makeLatheProfile([
    [0, -0.001 * S], [0.009 * S, -0.001 * S], [0.008 * S, 0.0022 * S], [0, 0.0028 * S]
  ], 10);
  for (const [oi, ox, oz, os] of [
    [1, -0.012, 0.018, 1.1],
    [2, 0.042, 0.006, 0.85],
    [3, -0.038, -0.048, 0.95]
  ]) {
    const drop = makeMesh(`soup_oil_drop_${oi}`, oilGeo, matOilGlow, false);
    drop.position.set(ox * S, L.soupY + 0.002 * S, oz * S);
    drop.scale.setScalar(os);
    animGroup.add(drop);
  }
  oilGeo.dispose();

  if (hasSpoonAndGarnish) {
    const trivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTrivet * 0.94, 0],
      [L.rTrivet, L.trivetH * 0.42],
      [L.rTrivet * 0.96, L.trivetH],
      [L.rBase * 1.05, L.trivetH],
      [L.rBase * 1.01, L.trivetH - 0.004 * S],
      [0, L.trivetH - 0.004 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('bowl_wooden_trivet', trivetGeo, matWood)));
    trivetGeo.dispose();

    const eggWhiteGeo = makeSmoothBlob(0.032 * S, { wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.32, seed: 3 });
    const eggWhite = markNamedPart(makeMesh('garnish_egg_white', eggWhiteGeo, matTofu));
    eggWhite.position.set(-0.022 * S, L.soupY + 0.004 * S, -0.016 * S);
    eggWhite.rotation.set(0.06, 0.42, -0.05);
    animGroup.add(eggWhite);
    eggWhiteGeo.dispose();

    const eggYolkGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.05, seed: 5 });
    const eggYolk = makeMesh('garnish_egg_yolk', eggYolkGeo, matEggYolk);
    eggYolk.position.set(-0.020 * S, L.soupY + 0.011 * S, -0.010 * S);
    animGroup.add(eggYolk);
    eggYolkGeo.dispose();

    const croutonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.2));
    for (const [ci, cx, cz] of [[1, 0.034, 0.058], [2, -0.056, 0.008]]) {
      const cr = makeMesh(`garnish_crouton_${ci}`, croutonGeo, matCrouton);
      cr.position.set(cx * S, L.soupY + 0.006 * S, cz * S);
      cr.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
      animGroup.add(cr);
    }
    croutonGeo.dispose();

    const leafGeo = makeCurvedPatch(0.028 * S, 0.016 * S, 0.003 * S, 0.18, 0.10, { segX: 4, segY: 3, oval: 0.85 });
    for (const [li, lx, lz, lyaw] of [
      [1, 0.008, 0.028, 0.4],
      [2, -0.006, 0.044, 2.1],
      [3, 0.022, 0.012, -1.1]
    ]) {
      const lf = makeMesh(`garnish_herb_leaf_${li}`, leafGeo, matHerb);
      lf.position.set(lx * S, L.soupY + 0.008 * S, lz * S);
      lf.rotation.set(-Math.PI * 0.46 + (rand() - 0.5) * 0.12, lyaw, (rand() - 0.5) * 0.12);
      animGroup.add(lf);
    }
    leafGeo.dispose();

    const spoonAng = -0.68;
    const cs = Math.cos(spoonAng);
    const sn = Math.sin(spoonAng);
    const rDip = L.rSoup * 0.42;
    const rRest = L.rRimOuter - 0.004 * S;
    const rTip = L.rRimOuter + 0.072 * S;
    const yDip = L.soupY + 0.004 * S;
    const yRest = L.yRimTop + 0.012 * S;
    const yTip = L.yRimTop + 0.058 * S;

    const spoonPts = [
      [cs * rDip, yDip, sn * rDip],
      [cs * (rDip + rRest) * 0.5, (yDip + yRest) * 0.5 + 0.006 * S, sn * (rDip + rRest) * 0.5],
      [cs * rRest, yRest, sn * rRest],
      [cs * rTip, yTip, sn * rTip]
    ];
    const spoonHandleGeo = makeTaperedTube(spoonPts, [0.007 * S, 0.008 * S, 0.009 * S, 0.011 * S], 12, 8, {
      profile: 'strap', aspect: 0.48, capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('soup_spoon_handle', spoonHandleGeo, matSpoon)));
    spoonHandleGeo.dispose();

    const scoopGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.92, seed: 9 });
    const scoop = markNamedPart(makeMesh('soup_spoon_scoop', scoopGeo, matSpoon));
    scoop.position.set(cs * (rDip - 0.012 * S), yDip - 0.002 * S, sn * (rDip - 0.012 * S));
    scoop.rotation.set(0.28, -spoonAng, 0);
    animGroup.add(scoop);
    scoopGeo.dispose();

    const tipBandGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    const tipBand = makeMesh('soup_spoon_tip_trim', tipBandGeo, matTrim);
    tipBand.position.set(cs * (rTip - 0.008 * S), yTip - 0.004 * S, sn * (rTip - 0.008 * S));
    tipBand.rotation.set(0, -spoonAng, 0.45);
    animGroup.add(tipBand);
    tipBandGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_steam_fx', animGroup, [0, L.soupY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_soup_bowl',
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