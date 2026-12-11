// Asset: ceramic_noodle_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted glazed ceramic ramen bowl on a wooden trivet with broth, wavy noodles, deluxe toppings, chopsticks, and ceramic spoon.

export const meta = {
  id: 'ceramic_noodle_bowl',
  name: 'Ceramic Noodle Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['noodle', 'ramen', 'bowl', 'ceramic', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the ceramic noodle bowl for pickup and hand-held carrying'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_porcelain',
      options: ['indigo_porcelain', 'vermilion_lacquer', 'celadon_stoneware']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.23,
      step: 0.01
    },
    hasChopsticksAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeluxeToppings: {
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
      label: 'Indigo Tonkotsu Ramen',
      values: { colorway: 'indigo_porcelain', accentColor: '', bowlRadius: 0.18, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Celadon Noodle Bowl',
      values: { colorway: 'celadon_stoneware', accentColor: '', bowlRadius: 0.14, hasChopsticksAndSpoon: false, hasDeluxeToppings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vermilion Feast Bowl',
      values: { colorway: 'vermilion_lacquer', accentColor: '', bowlRadius: 0.23, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Izakaya Bowl',
      values: { colorway: 'vermilion_lacquer', accentColor: '#FF9E2C', bowlRadius: 0.19, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Celadon With Utensils',
      values: { colorway: 'celadon_stoneware', accentColor: '#3B8C5A', bowlRadius: 0.20, hasChopsticksAndSpoon: true, hasDeluxeToppings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bamboo_steamer_basket',
    'porcelain_tea_cup',
    'wooden_chopstick_rest',
    'glazed_dumpling_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_porcelain', 'vermilion_lacquer', 'celadon_stoneware'], 'indigo_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.14, 0.23, 0.18);
  const hasChopsticksAndSpoon = options.hasChopsticksAndSpoon !== undefined ? Boolean(options.hasChopsticksAndSpoon) : true;
  const hasDeluxeToppings = options.hasDeluxeToppings !== undefined ? Boolean(options.hasDeluxeToppings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasChopsticksAndSpoon, hasDeluxeToppings, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    indigo_porcelain:  { bowl: '#2B4268', rim: '#F2E8D5', foot: '#B8A894', broth: '#C87D32', oil: '#FFAE38', wood: '#8B5A32', motif: '#F2E8D5', spoon: '#F5EFE2' },
    vermilion_lacquer: { bowl: '#B8332A', rim: '#2A2524', foot: '#6E5A4B', broth: '#B55824', oil: '#FF9E2C', wood: '#5C3A22', motif: '#E6B84C', spoon: '#C83A30' },
    celadon_stoneware: { bowl: '#7AA38F', rim: '#D8C9AE', foot: '#A49684', broth: '#D49A42', oil: '#FFC24A', wood: '#9C6B3F', motif: '#3B594A', spoon: '#DCE8DF' }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_porcelain;
  const oilHex = resolveHex(accentColor, pal.oil);

  const rBowl = bowlRadius * S;
  const rFoot = rBowl * 0.50;
  const rTrivet = rBowl * 0.86;
  const trivetH = 0.022 * S;
  const footH = 0.024 * S;
  const bowlH = rBowl * 0.86;
  const wallT = Math.max(0.011 * S, rBowl * 0.072);
  const rimY = trivetH + bowlH;
  const brothY = trivetH + bowlH * 0.74;
  const rBroth = rBowl * 0.84;
  const rInnerRim = rBowl - wallT;

  const L = strictLayout({
    S, rBowl, rFoot, rTrivet, trivetH, footH, bowlH, wallT, rimY, brothY, rBroth, rInnerRim,
    hasChopsticksAndSpoon, hasDeluxeToppings
  });

  const matBowl = makeMat('mat_bowl_ceramic', 'primary_surface', {
    color: pal.bowl, roughness: 0.22, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_bowl_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.24, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.16
  });
  const matFoot = makeMat('mat_bowl_foot', 'stone_mineral', {
    color: pal.foot, roughness: 0.88, metalness: 0.0
  });
  const matWood = makeMat('mat_trivet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBroth = makeMat('mat_ramen_broth', 'secondary_trim', {
    color: pal.broth, roughness: 0.14, metalness: 0.04, clearcoat: 0.75, clearcoatRoughness: 0.08
  });
  const matOilGlow = makeMat('mat_broth_oil_glow', 'emissive_core', {
    color: oilHex, roughness: 0.12, metalness: 0.04,
    emissive: oilHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: oilHex, dayEmissiveIntensity: 0.08,
    nightEmissive: oilHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matNoodle = makeMat('mat_ramen_noodle', 'organic_skin', {
    color: '#F2D27A', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matScallion = makeMat('mat_scallion_green', 'organic_skin', {
    color: '#4DA84B', roughness: 0.52, metalness: 0.02, aoMode: 'warm'
  });
  const matPorkEdge = makeMat('mat_chashu_sear', 'organic_skin', {
    color: '#7A4224', roughness: 0.54, metalness: 0.02, aoMode: 'warm'
  });
  const matPorkMeat = makeMat('mat_chashu_meat', 'organic_skin', {
    color: '#D6A47C', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
    color: '#FFF6E6', roughness: 0.36, metalness: 0.02, aoMode: 'warm'
  });
  const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
    color: '#F58A1F', roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.10
  });
  const matNori = makeMat('mat_nori_seaweed', 'cloth_accent', {
    color: '#1F2B21', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBambooShoot = makeMat('mat_menma_shoot', 'organic_skin', {
    color: '#C99752', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matFishCake = makeMat('mat_naruto_base', 'organic_skin', {
    color: '#FFF4EA', roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matChopstick = makeMat('mat_chopstick_bamboo', 'wood_natural', {
    color: '#C79252', roughness: 0.62, metalness: 0.02
  });
  const matGoldBand = makeMat('mat_utensil_gold', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSpoon = makeMat('mat_ceramic_spoon', 'secondary_trim', {
    color: pal.spoon, roughness: 0.20, metalness: 0.05, clearcoat: 0.60, clearcoatRoughness: 0.14
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_porcelain;
    const oHex = rHex(applied.accentColor, p.oil);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.bowl);
    if (matByName.mat_bowl_rim) matByName.mat_bowl_rim.color.set(p.rim);
    if (matByName.mat_bowl_foot) matByName.mat_bowl_foot.color.set(p.foot);
    if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
    if (matByName.mat_ramen_broth) matByName.mat_ramen_broth.color.set(p.broth);
    if (matByName.mat_ceramic_spoon) matByName.mat_ceramic_spoon.color.set(p.spoon);
    if (matByName.mat_broth_oil_glow) {
      matByName.mat_broth_oil_glow.color.set(oHex);
      setDayEmissive(matByName.mat_broth_oil_glow, oHex, 0.08);
      setNightEmissive(matByName.mat_broth_oil_glow, oHex, 0.95);
    }
  });

  const trivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTrivet * 0.92, 0],
    [L.rTrivet, L.trivetH * 0.35],
    [L.rTrivet * 0.98, L.trivetH],
    [L.rFoot * 1.12, L.trivetH],
    [L.rFoot * 1.06, L.trivetH * 0.72],
    [0, L.trivetH * 0.72]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('wooden_coaster_base', trivetGeo, matWood)));
  trivetGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, L.trivetH * 0.68],
    [L.rFoot * 0.96, L.trivetH * 0.68],
    [L.rFoot * 1.02, L.trivetH + L.footH],
    [0, L.trivetH + L.footH]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('bowl_foot_ring_base', footGeo, matFoot)));
  footGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, L.trivetH + L.footH - 0.004 * S],
    [L.rFoot * 1.01, L.trivetH + L.footH - 0.004 * S],
    [L.rBowl * 0.72, L.trivetH + L.bowlH * 0.24],
    [L.rBowl * 0.90, L.trivetH + L.bowlH * 0.56],
    [L.rBowl * 0.98, L.trivetH + L.bowlH * 0.84],
    [L.rBowl, L.rimY],
    [L.rBowl - L.wallT * 0.45, L.rimY + 0.005 * S],
    [L.rInnerRim, L.rimY],
    [L.rInnerRim * 0.92, L.trivetH + L.bowlH * 0.66],
    [L.rInnerRim * 0.72, L.trivetH + L.bowlH * 0.34],
    [L.rFoot * 0.76, L.trivetH + L.footH + 0.018 * S],
    [0, L.trivetH + L.footH + 0.016 * S]
  ], 26);
  const bowlMesh = markNamedPart(makeMesh('bowl_outer_shell', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl * 0.975, L.rimY - 0.018 * S],
    [L.rBowl + 0.0045 * S, L.rimY - 0.015 * S],
    [L.rBowl + 0.0055 * S, L.rimY + 0.003 * S],
    [L.rBowl - L.wallT * 0.45, L.rimY + 0.0075 * S],
    [L.rInnerRim - 0.002 * S, L.rimY + 0.002 * S],
    [L.rInnerRim - 0.001 * S, L.rimY - 0.010 * S]
  ], 26));
  animGroup.add(markNamedPart(makeMesh('bowl_rim_band', rimBandGeo, matRim)));
  rimBandGeo.dispose();

  const matBowlMotif = makeCanvasDecal('mat_bowl_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 20);
    ctx2d.lineTo(w - 16, 20);
    ctx2d.moveTo(16, h - 20);
    ctx2d.lineTo(w - 16, h - 20);
    ctx2d.stroke();
    const cells = 6;
    const step = (w - 32) / cells;
    ctx2d.lineWidth = 5;
    for (let i = 0; i < cells; i++) {
      const cx = 16 + i * step + step * 0.5;
      const cy = h * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 10, step * 0.40, Math.PI, 0, false);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 10, step * 0.22, Math.PI, 0, false);
      ctx2d.stroke();
    }
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.08 });

  mountSurfaceDecal('bowl_exterior_motif_front', bowlMesh, matBowlMotif, [L.rBowl * 0.88, L.bowlH * 0.30], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('bowl_exterior_motif_back', bowlMesh, matBowlMotif, [L.rBowl * 0.88, L.bowlH * 0.30], {
    face: '-z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const brothGeo = makeLatheProfile([
    [0, L.brothY - 0.022 * S],
    [L.rBroth * 0.96, L.brothY - 0.022 * S],
    [L.rBroth, L.brothY],
    [0, L.brothY]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('broth_surface', brothGeo, matBroth)));
  brothGeo.dispose();

  const oilGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.25, scaleY: 0.22, scaleZ: 0.95, seed: 11 });
  for (const [oi, ox, oz, os] of [
    [1, -0.34, 0.42, 1.05],
    [2, 0.38, 0.34, 0.85],
    [3, -0.10, 0.56, 0.78],
    [4, 0.24, -0.46, 0.92]
  ]) {
    const drop = makeMesh(`broth_oil_droplet_${oi}`, oilGeo, matOilGlow, false);
    drop.position.set(ox * L.rBroth, L.brothY + 0.0015 * S, oz * L.rBroth);
    drop.scale.setScalar(os);
    drop.rotation.y = rand() * Math.PI;
    animGroup.add(drop);
  }
  oilGeo.dispose();

  const noodleMoundGeo = makeSmoothBlob(L.rBroth * 0.56, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.6, scaleX: 1.08, scaleY: 0.36, scaleZ: 0.98, seed: 17
  });
  const noodleMound = markNamedPart(makeMesh('noodle_mound_core', noodleMoundGeo, matNoodle));
  noodleMound.position.set(0.008 * S, L.brothY - 0.004 * S, 0.012 * S);
  animGroup.add(noodleMound);
  noodleMoundGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const t = (u - 0.5) * 1.15;
      const radial = L.rBroth * (0.14 + 0.44 * Math.abs(t));
      const wave = Math.sin(u * Math.PI * 3.0 + i * 1.1) * 0.018 * S;
      const x = Math.cos(ang) * radial * (t >= 0 ? 1 : -1) - Math.sin(ang) * wave;
      const z = Math.sin(ang) * radial * (t >= 0 ? 1 : -1) + Math.cos(ang) * wave;
      const y = L.brothY + (0.004 + Math.sin(u * Math.PI) * 0.024) * S;
      pts.push([x, y, z]);
    }
    const strandGeo = makeTaperedTube(pts, 0.0068 * S, 14, 6, { capEnds: true });
    animGroup.add(makeMesh(`noodle_strand_${i + 1}`, strandGeo, matNoodle));
    strandGeo.dispose();
  }

  const scallionGeo = makeLatheProfile([
    [0.0045 * S, 0],
    [0.0115 * S, 0],
    [0.0115 * S, 0.0065 * S],
    [0.0045 * S, 0.0065 * S],
    [0.0045 * S, 0]
  ], 10);
  for (const [si, sx, sy, sz] of [
    [1, 0.02, 0.025, 0.06],
    [2, -0.14, 0.022, 0.16],
    [3, 0.16, 0.021, 0.18],
    [4, -0.05, 0.026, -0.08],
    [5, 0.11, 0.020, -0.02]
  ]) {
    const ring = makeMesh(`scallion_ring_${si}`, scallionGeo, matScallion);
    ring.position.set(sx * L.rBroth, L.brothY + sy * S, sz * L.rBroth);
    ring.rotation.set((rand() - 0.5) * 0.38, rand() * Math.PI, (rand() - 0.5) * 0.38);
    animGroup.add(ring);
  }
  scallionGeo.dispose();

  if (L.hasDeluxeToppings) {
    const rChashu = L.rBroth * 0.30;
    const chashuOuterGeo = makeLatheProfile([
      [0, 0],
      [rChashu, 0],
      [rChashu * 1.03, 0.006 * S],
      [rChashu, 0.013 * S],
      [0, 0.013 * S]
    ], 16);
    const chashuInnerGeo = makeLatheProfile([
      [0, 0.002 * S],
      [rChashu * 0.84, 0.002 * S],
      [rChashu * 0.84, 0.0155 * S],
      [0, 0.0155 * S]
    ], 14);
    for (const [ci, cx, cy, cz, rx, ry, rz] of [
      [1, -0.36, 0.014, 0.24, 0.22, 0.45, -0.26],
      [2, -0.14, 0.018, 0.42, 0.28, -0.18, -0.12]
    ]) {
      const sliceGroup = new THREE.Group();
      sliceGroup.name = `chashu_slice_group_${ci}`;
      sliceGroup.position.set(cx * L.rBroth, L.brothY + cy * S, cz * L.rBroth);
      sliceGroup.rotation.set(rx, ry, rz);
      sliceGroup.add(markNamedPart(makeMesh(`chashu_slice_${ci}`, chashuOuterGeo, matPorkEdge)));
      sliceGroup.add(makeMesh(`chashu_meat_${ci}`, chashuInnerGeo, matPorkMeat));
      animGroup.add(sliceGroup);
    }
    chashuOuterGeo.dispose();
    chashuInnerGeo.dispose();

    const eggWhiteGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.86, scaleY: 0.48, scaleZ: 1.18, seed: 23
    });
    const eggYolkGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.95, scaleY: 0.56, scaleZ: 1.02, seed: 29
    });
    for (const [ei, ex, ez, ry, tiltZ] of [
      [1, 0.34, 0.22, -0.45, 0.16],
      [2, 0.44, -0.12, 0.38, 0.22]
    ]) {
      const eggHost = new THREE.Group();
      eggHost.name = `ajitama_egg_${ei}`;
      eggHost.position.set(ex * L.rBroth, L.brothY + 0.013 * S, ez * L.rBroth);
      eggHost.rotation.set(0.12, ry, tiltZ);
      eggHost.add(markNamedPart(makeMesh(`egg_white_half_${ei}`, eggWhiteGeo, matEggWhite)));
      const yolk = makeMesh(`egg_yolk_${ei}`, eggYolkGeo, matEggYolk);
      yolk.position.set(0, 0.009 * S, -0.004 * S);
      eggHost.add(yolk);
      animGroup.add(eggHost);
    }
    eggWhiteGeo.dispose();
    eggYolkGeo.dispose();

    const narutoPts = [];
    const rNaruto = 0.028 * S;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const r = rNaruto * (0.90 + 0.10 * Math.cos(k * Math.PI * 0.5));
      narutoPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const narutoGeo = makeBeveledExtrude(narutoPts, 0.011 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
    const narutoMesh = markNamedPart(makeMesh('narutomaki_slice_1', narutoGeo, matFishCake));
    narutoMesh.position.set(0.08 * L.rBroth, L.brothY + 0.025 * S, -0.34 * L.rBroth);
    narutoMesh.rotation.set(-Math.PI * 0.42, 0.18, 0.25);
    animGroup.add(narutoMesh);
    narutoGeo.dispose();

    const matNarutoSwirl = makeCanvasDecal('mat_naruto_swirl_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F26B8A';
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let t = 0; t <= 42; t++) {
        const ang = t * 0.34;
        const rad = t * (w * 0.0092);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (t === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.40, metalness: 0.02 });
    mountSurfaceDecal('narutomaki_swirl_1', narutoMesh, matNarutoSwirl, [rNaruto * 1.48, rNaruto * 1.48], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0028 * S,
      parent: animGroup
    });

    const noriGeo = makeSubdividedSheet(0.068 * S, 0.088 * S, 0.003 * S, {
      segX: 5, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.0, curveZ: 0.012 * S, wrapCurvX: 1.2, centered: false
    });
    for (const [ni, nx, nz, ry, rx] of [
      [1, -0.36, -0.58, 0.48, -0.22],
      [2, -0.06, -0.68, 0.12, -0.28]
    ]) {
      const nori = markNamedPart(makeMesh(`nori_sheet_${ni}`, noriGeo, matNori));
      nori.position.set(nx * L.rBroth, L.brothY - 0.012 * S, nz * L.rBroth);
      nori.rotation.set(rx, ry, 0);
      animGroup.add(nori);
    }
    noriGeo.dispose();

    const shootGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.4);
    for (const [bi, bx, bz, ry] of [
      [1, -0.44, -0.18, 0.55],
      [2, -0.34, -0.28, 0.82],
      [3, -0.50, -0.05, 0.34]
    ]) {
      const shoot = makeMesh(`bamboo_shoot_${bi}`, shootGeo, matBambooShoot);
      shoot.position.set(bx * L.rBroth, L.brothY + 0.012 * S, bz * L.rBroth);
      shoot.rotation.set(0.14, ry, (rand() - 0.5) * 0.15);
      animGroup.add(shoot);
    }
    shootGeo.dispose();
  }

  if (L.hasChopsticksAndSpoon) {
    const stickY = L.rimY + 0.0085 * S;
    const stickConfigs = [
      { idx: 1, xBack: L.rBowl * 0.62, xTip: L.rBowl * 0.56 },
      { idx: 2, xBack: L.rBowl * 0.77, xTip: L.rBowl * 0.68 }
    ];
    for (const cfg of stickConfigs) {
      const zBack = -L.rBowl * 1.18;
      const zTip = L.rBowl * 1.14;
      const stickGeo = makeTaperedTube(
        [[cfg.xBack, stickY, zBack], [(cfg.xBack + cfg.xTip) * 0.5, stickY + 0.001 * S, 0], [cfg.xTip, stickY - 0.001 * S, zTip]],
        [0.0072 * S, 0.0056 * S, 0.0034 * S],
        10, 6, { capEnds: true }
      );
      animGroup.add(markNamedPart(makeMesh(`chopstick_${cfg.idx}`, stickGeo, matChopstick)));
      stickGeo.dispose();

      const bandZ0 = zBack + 0.025 * S;
      const bandZ1 = zBack + 0.055 * S;
      const bx0 = cfg.xBack + (cfg.xTip - cfg.xBack) * ((bandZ0 - zBack) / (zTip - zBack));
      const bx1 = cfg.xBack + (cfg.xTip - cfg.xBack) * ((bandZ1 - zBack) / (zTip - zBack));
      const bandGeo = makeTaperedTube(
        [[bx0, stickY, bandZ0], [bx1, stickY, bandZ1]],
        [0.0078 * S, 0.0074 * S],
        4, 8, { capEnds: true }
      );
      animGroup.add(makeMesh(`chopstick_band_${cfg.idx}`, bandGeo, matGoldBand));
      bandGeo.dispose();
    }

    const spoonHandleGeo = makeTaperedTube([
      [-L.rBowl * 0.58, L.brothY + 0.008 * S, -L.rBowl * 0.24],
      [-L.rBowl * 0.80, L.rimY + 0.010 * S, -L.rBowl * 0.42],
      [-L.rBowl * 1.06, L.rimY + 0.052 * S, -L.rBowl * 0.58]
    ], [0.009 * S, 0.011 * S, 0.013 * S], 10, 8, { profile: 'strap', aspect: 0.48, capEnds: true });
    animGroup.add(markNamedPart(makeMesh('ceramic_spoon_handle', spoonHandleGeo, matSpoon)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.85, scaleY: 0.34, scaleZ: 1.32, seed: 31
    });
    const spoonBowl = markNamedPart(makeMesh('ceramic_spoon_bowl', spoonBowlGeo, matSpoon));
    spoonBowl.position.set(-L.rBowl * 0.48, L.brothY + 0.005 * S, -L.rBowl * 0.16);
    spoonBowl.rotation.set(0.28, -0.95, 0.18);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.trivetH + L.bowlH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_noodle_bowl',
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