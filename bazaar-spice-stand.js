// Asset: bazaar_spice_stand | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Stylized Arabian Bazaar Spice Stand with tiered woven sacks, glazed bowls, striped canopy & brass lantern.
export const meta = {
  id: 'bazaar_spice_stand',
  name: 'Arabian Bazaar Spice Stand',
  pack: 'arabian_bazaar',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'market_stall', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['arabian', 'bazaar', 'spice', 'stand', 'market', 'stall', 'desert', 'vinyl_chibi'],
  region: ['middle_east'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front bazaar customer walkway anchor on the sandstone plinth',
    roof_mount: 'Upper canopy ridge anchor for flags, pennants, or ambient effects',
    counter_slot_1: 'Front countertop display slot for extra spice jars or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saffron_crimson',
      options: ['saffron_crimson', 'oasis_turquoise', 'royal_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.85,
      max: 2.85,
      step: 0.15
    },
    spiceTierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasLanternAndScales: {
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
      label: 'Saffron Crimson Spice Stall',
      values: { colorway: 'saffron_crimson', accentColor: '', stallWidth: 2.30, spiceTierCount: 2, hasLanternAndScales: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oasis Cart',
      values: { colorway: 'oasis_turquoise', accentColor: '', stallWidth: 1.85, spiceTierCount: 1, hasLanternAndScales: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Indigo Emporium',
      values: { colorway: 'royal_indigo', accentColor: '', stallWidth: 2.85, spiceTierCount: 2, hasLanternAndScales: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Souk',
      values: { colorway: 'royal_indigo', accentColor: '#FF9E2C', stallWidth: 2.45, spiceTierCount: 2, hasLanternAndScales: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Tier Turquoise Stand',
      values: { colorway: 'oasis_turquoise', accentColor: '#FF9E2C', stallWidth: 2.15, spiceTierCount: 1, hasLanternAndScales: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arabian_carpet_stall',
    'brass_bazaar_lantern',
    'terracotta_spice_amphora',
    'desert_sandstone_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saffron_crimson', 'oasis_turquoise', 'royal_indigo'], 'saffron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 1.85, 2.85, 2.30);
  const spiceTierCount = clampInt(options.spiceTierCount, 1, 2, 2);
  const hasLanternAndScales = options.hasLanternAndScales !== undefined ? Boolean(options.hasLanternAndScales) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, stallWidth, spiceTierCount, hasLanternAndScales, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    saffron_crimson: { awningA: '#C2383E', awningB: '#F5E7CE', rug: '#9E2B32', wood: '#8C5832', woodDark: '#5E381E', ceramic: '#2B7A78', glow: '#FF9E2C' },
    oasis_turquoise: { awningA: '#238A8A', awningB: '#F7ECD8', rug: '#C96A2B', wood: '#96623B', woodDark: '#633D22', ceramic: '#C94B38', glow: '#FFB84D' },
    royal_indigo:    { awningA: '#35488A', awningB: '#F4E8D1', rug: '#8A2E5C', wood: '#784A2A', woodDark: '#4D2E1A', ceramic: '#D49A3A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.saffron_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const counterW = stallWidth * S;
  const counterH = 0.84 * S;
  const counterD = 0.96 * S;
  const plinthH = 0.16 * S;
  const plinthW = counterW + 0.72 * S;
  const plinthD = counterD + 0.86 * S;
  const counterBaseY = plinthH - 0.015 * S;
  const counterTopThick = 0.068 * S;
  const counterTopY = counterBaseY + counterH + counterTopThick * 0.5;
  const postHFront = 2.08 * S;
  const postHRear = 2.38 * S;
  const rPost = 0.056 * S;
  const postX = counterW * 0.455;
  const postZFront = counterD * 0.43;
  const postZRear = -counterD * 0.43;

  const L = strictLayout({
    S,
    counterW, counterH, counterD,
    plinthW, plinthH, plinthD,
    counterBaseY, counterTopThick, counterTopY,
    postHFront, postHRear, rPost,
    postX, postZFront, postZRear,
    spiceTierCount, hasLanternAndScales
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matSandstone = makeMat('mat_stand_sandstone', 'stone_mineral', { color: '#D8BD93', roughness: 0.88, metalness: 0.02 });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
  const matAwningA = makeMat('mat_stand_awning_main', 'cloth_accent', { color: pal.awningA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
  const matAwningB = makeMat('mat_stand_awning_stripe', 'cloth_accent', { color: pal.awningB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
  const matRug = makeMat('mat_stand_rug', 'cloth_accent', { color: pal.rug, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
  const matBurlap = makeMat('mat_stand_burlap', 'cloth_accent', { color: '#C6A372', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matCeramic = makeMat('mat_stand_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.20, metalness: 0.08 });
  const matTerracotta = makeMat('mat_stand_terracotta', 'stone_mineral', { color: '#B86240', roughness: 0.78, metalness: 0.02 });

  const SPICE_HEXES = ['#E8A824', '#C93B2B', '#E86A1F', '#6B9948', '#8F2D4E', '#D9B64E'];
  const spiceMats = SPICE_HEXES.map((hex, i) =>
    makeMat(`mat_spice_powder_${i + 1}`, 'primary_surface', { color: hex, roughness: 0.90, metalness: 0.01 })
  );

  const matLanternGlow = makeMat('mat_stand_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saffron_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_awning_main) matByName.mat_stand_awning_main.color.set(p.awningA);
    if (matByName.mat_stand_awning_stripe) matByName.mat_stand_awning_stripe.color.set(p.awningB);
    if (matByName.mat_stand_rug) matByName.mat_stand_rug.color.set(p.rug);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stand_ceramic) matByName.mat_stand_ceramic.color.set(p.ceramic);
    if (matByName.mat_stand_lantern_glow) {
      matByName.mat_stand_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_stand_lantern_glow, g, 0.25);
      setNightEmissive(matByName.mat_stand_lantern_glow, g, 1.55);
    }
  });

  // 1. Plinth & Front Bazaar Rug
  const plinth = markNamedPart(makeMesh('bazaar_sandstone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, smooth), matSandstone));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const rugMesh = markNamedPart(makeMesh('bazaar_front_rug', makeRoundedBox(L.counterW * 0.84, 0.022 * S, 0.34 * S, 0.008 * S, 1, 2.5), matRug));
  rugMesh.position.set(0, L.plinthH + 0.011 * S, L.counterD * 0.5 + 0.22 * S);
  animGroup.add(rugMesh);

  const rugTrim = makeMesh('bazaar_front_rug_trim', makeRoundedBox(L.counterW * 0.88, 0.014 * S, 0.38 * S, 0.006 * S, 1, 2.5), matAwningB);
  rugTrim.position.set(0, L.plinthH + 0.007 * S, L.counterD * 0.5 + 0.22 * S);
  animGroup.add(rugTrim);

  // 2. Main Counter Body, Moulded Countertop, Front & Back Panels
  const counterBody = markNamedPart(makeMesh('spice_counter_body', makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.04 * S, 2, smooth, 0.95), matWood));
  counterBody.position.set(0, L.counterBaseY + L.counterH * 0.5, 0);
  animGroup.add(counterBody);

  const counterSkirt = makeMesh('spice_counter_skirt', makeRoundedBox(L.counterW + 0.06 * S, 0.14 * S, L.counterD + 0.06 * S, 0.024 * S, 1, 2.5), matWoodDark);
  counterSkirt.position.set(0, L.counterBaseY + 0.07 * S, 0);
  animGroup.add(counterSkirt);

  const counterTop = markNamedPart(makeMesh('spice_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.12 * S, L.counterTopThick, L.counterD + 0.12 * S, 0.022 * S, 2, 2.6)), matWoodDark));
  counterTop.position.set(0, L.counterBaseY + L.counterH, 0);
  animGroup.add(counterTop);

  // Front recessed decorative panel & motif decal
  const frontPanel = makeMesh('counter_front_panel', makeRecessedPanel(L.counterW * 0.78, L.counterH * 0.64, 0.065 * S, 0.055 * S, 0.036 * S, 0.012 * S), matWoodDark);
  frontPanel.position.set(0, L.counterBaseY + L.counterH * 0.52, L.counterD * 0.5 + 0.008 * S);
  animGroup.add(frontPanel);

  const motifMat = makeCanvasDecal('mat_bazaar_front_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.awningA });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('counter_front_medallion', frontPanel, motifMat, [0.36 * S, 0.36 * S], {
    face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear storage alcove for back-3/4 visual polish
  const rearAlcove = markNamedPart(makeMesh('counter_rear_alcove', makeRecessedPanel(L.counterW * 0.76, L.counterH * 0.62, 0.09 * S, 0.06 * S, 0.06 * S, 0.012 * S, { upAxis: '-z' }), matWoodDark));
  rearAlcove.position.set(0, L.counterBaseY + L.counterH * 0.50, -(L.counterD * 0.5 + 0.008 * S));
  animGroup.add(rearAlcove);

  const rearCrateGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.24 * S, 0.018 * S, 1, 2.5);
  for (const [ci, cx] of [[1, -0.26 * S], [2, 0.24 * S]]) {
    const crate = makeMesh(`rear_storage_crate_${ci}`, rearCrateGeo, matWood);
    crate.position.set(cx, L.plinthH + 0.12 * S, -(L.counterD * 0.5 + 0.14 * S));
    crate.rotation.y = (ci === 1 ? 0.14 : -0.18);
    animGroup.add(crate);
  }
  rearCrateGeo.dispose();

  // 3. Corner Timber Posts, Brass Brackets, Beams & Diagonal Braces
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.08 * S, L.rPost * 2.55, 0.014 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.03 * S], [0.032 * S, 0.055 * S],
    [0.048 * S, 0.095 * S], [0.022 * S, 0.145 * S], [0, 0.175 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const isFront = sz > 0;
      const postH = isFront ? L.postHFront : L.postHRear;
      const px = sx * L.postX;
      const pz = isFront ? L.postZFront : L.postZRear;
      const tag = `${sx > 0 ? 'l' : 'r'}_${isFront ? 'f' : 'b'}`;

      const postGeo = makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.016 * S, 1, 2.5);
      const post = markNamedPart(makeMesh(`canopy_post_${tag}`, postGeo, matWoodDark));
      post.position.set(px, L.counterBaseY + postH * 0.5, pz);
      animGroup.add(post);
      postGeo.dispose();

      const collarBot = makeMesh(`post_collar_bot_${tag}`, collarGeo, matBrass);
      collarBot.position.set(px, L.counterTopY + 0.04 * S, pz);
      const collarTop = makeMesh(`post_collar_top_${tag}`, collarGeo, matBrass);
      collarTop.position.set(px, L.counterBaseY + postH - 0.06 * S, pz);
      const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(px, L.counterBaseY + postH - 0.01 * S, pz);
      animGroup.add(collarBot, collarTop, finial);
    }

    // Side rafters bridging rear post top to front post top
    const sideX = sx * L.postX;
    makeStrutBetween(
      `canopy_rafter_${sx > 0 ? 'l' : 'r'}`,
      [sideX, L.counterBaseY + L.postHRear - 0.05 * S, L.postZRear - 0.12 * S],
      [sideX, L.counterBaseY + L.postHFront - 0.05 * S, L.postZFront + 0.18 * S],
      0.042 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S }
    );
    // Side knee braces
    makeStrutBetween(
      `front_knee_brace_${sx > 0 ? 'l' : 'r'}`,
      [sideX, L.counterBaseY + L.postHFront - 0.36 * S, L.postZFront],
      [sideX - sx * 0.28 * S, L.counterBaseY + L.postHFront - 0.06 * S, L.postZFront],
      0.028 * S, matWood, { parent: animGroup, embed: 0.025 * S }
    );
  }
  collarGeo.dispose();
  finialGeo.dispose();

  // Front & rear header beams
  const beamW = L.counterW + 0.24 * S;
  const frontBeam = markNamedPart(makeMesh('canopy_beam_front', makeRoundedBox(beamW, 0.095 * S, 0.095 * S, 0.018 * S, 1, 2.5), matWoodDark));
  frontBeam.position.set(0, L.counterBaseY + L.postHFront - 0.06 * S, L.postZFront);
  const rearBeam = makeMesh('canopy_beam_rear', makeRoundedBox(beamW, 0.095 * S, 0.095 * S, 0.018 * S, 1, 2.5), matWoodDark);
  rearBeam.position.set(0, L.counterBaseY + L.postHRear - 0.06 * S, L.postZRear);
  animGroup.add(frontBeam, rearBeam);

  // 4. Sloped Striped Cloth Awning & Scalloped Front Valence
  const awningW = L.counterW + 0.36 * S;
  const awningRunZ = (L.postZFront - L.postZRear) + 0.56 * S;
  const awningRiseY = L.postHRear - L.postHFront;
  const awningSlopeAng = Math.atan2(awningRiseY, L.postZFront - L.postZRear);
  const awningLen = Math.hypot(awningRunZ, awningRunZ * Math.tan(awningSlopeAng));
  const awningMidY = L.counterBaseY + (L.postHFront + L.postHRear) * 0.5 + 0.04 * S;
  const awningMidZ = (L.postZFront + L.postZRear) * 0.5 + 0.08 * S;

  const stripeCount = 7;
  const stripeW = awningW / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW + 0.008 * S, 0.052 * S, awningLen, 0.016 * S, 2, 2.4);
  const valenceGeo = makeRoundedBox(stripeW - 0.012 * S, 0.17 * S, 0.042 * S, 0.032 * S, 2, 2.2);
  const frontOverhangZ = awningMidZ + Math.cos(awningSlopeAng) * (awningLen * 0.5) - 0.02 * S;
  const frontOverhangY = awningMidY - Math.sin(awningSlopeAng) * (awningLen * 0.5) - 0.075 * S;

  for (let i = 0; i < stripeCount; i++) {
    const sx = -awningW * 0.5 + (i + 0.5) * stripeW;
    const matS = i % 2 === 0 ? matAwningA : matAwningB;
    const strip = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, matS);
    strip.position.set(sx, awningMidY, awningMidZ);
    strip.rotation.x = awningSlopeAng;
    animGroup.add(strip);

    const val = makeMesh(`awning_valence_${i + 1}`, valenceGeo, matS);
    val.position.set(sx, frontOverhangY, frontOverhangZ);
    animGroup.add(val);
  }
  stripeGeo.dispose();
  valenceGeo.dispose();

  // Hanging Bazaar Signboard bridged by twin brass chains
  const signW = 0.72 * S;
  const signH = 0.22 * S;
  const signY = L.counterBaseY + L.postHFront - 0.28 * S;
  const signZ = L.postZFront + 0.02 * S;
  const signBoard = markNamedPart(makeMesh('bazaar_spice_sign', makeRoundedBox(signW, signH, 0.044 * S, 0.012 * S, 1, 2.5), matWoodDark));
  signBoard.position.set(0, signY, signZ);
  animGroup.add(signBoard);

  for (const dx of [-signW * 0.34, signW * 0.34]) {
    makeStrutBetween(
      `sign_chain_${dx > 0 ? 'l' : 'r'}`,
      [dx, L.counterBaseY + L.postHFront - 0.08 * S, signZ],
      [dx, signY + signH * 0.5, signZ],
      0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
    );
  }

  const signDecalMat = makeCanvasDecal('mat_bazaar_sign_text', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPICES', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('bazaar_sign_face', signBoard, signDecalMat, [signW * 0.90, signH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Row 1: Open Burlap Spice Sacks with Conical Spice Mounds
  const sackCount = stallWidth >= 2.55 ? 5 : 4;
  const rSack = 0.155 * S;
  const sackH = 0.23 * S;
  const sackSpanW = L.counterW * 0.78;
  const sackGeo = makeLatheProfile([
    [0, 0], [rSack * 0.78, 0], [rSack * 1.02, sackH * 0.30], [rSack * 0.96, sackH * 0.72],
    [rSack * 1.08, sackH * 0.88], [rSack * 0.94, sackH], [rSack * 0.78, sackH * 0.86], [0, sackH * 0.82]
  ], 14);
  const spiceMoundGeo = makeLatheProfile([
    [0, 0], [rSack * 0.80, 0], [rSack * 0.66, 0.055 * S], [rSack * 0.36, 0.115 * S], [0, 0.155 * S]
  ], 14);
  const scoopGeo = makeRoundedBox(0.036 * S, 0.13 * S, 0.022 * S, 0.008 * S, 1, 2.4);

  for (let i = 0; i < sackCount; i++) {
    const t = sackCount > 1 ? i / (sackCount - 1) - 0.5 : 0;
    const sx = t * sackSpanW;
    const sz = L.counterD * 0.22 + (i % 2 === 0 ? 0.015 * S : -0.015 * S);
    const tiltZ = (rand() - 0.5) * 0.08;
    const tiltX = (rand() - 0.5) * 0.06;

    const sack = markNamedPart(makeMesh(`spice_sack_${i + 1}`, sackGeo, matBurlap));
    sack.position.set(sx, L.counterTopY - 0.008 * S, sz);
    sack.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    animGroup.add(sack);

    const mound = makeMesh(`spice_mound_front_${i + 1}`, spiceMoundGeo, spiceMats[i % spiceMats.length]);
    mound.position.set(sx, L.counterTopY + sackH * 0.78, sz);
    mound.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(mound);

    if (i % 2 === 0) {
      const scoop = makeMesh(`spice_scoop_${i + 1}`, scoopGeo, matWood);
      scoop.position.set(sx + 0.035 * S, L.counterTopY + sackH * 0.98, sz + 0.02 * S);
      scoop.rotation.set(0.35, 0.4 * i, -0.42);
      animGroup.add(scoop);
    }
  }
  sackGeo.dispose();
  spiceMoundGeo.dispose();
  scoopGeo.dispose();

  // 6. Row 2 (Structure Knob): Stepped Wooden Riser + Glazed Ceramic Spice Bowls
  if (L.spiceTierCount >= 2) {
    const riserW = L.counterW * 0.82;
    const riserH = 0.18 * S;
    const riserD = 0.30 * S;
    const riserZ = -L.counterD * 0.20;
    const riser = markNamedPart(makeMesh('spice_tier_riser', makeRoundedBox(riserW, riserH, riserD, 0.022 * S, 1, 2.5), matWoodDark));
    riser.position.set(0, L.counterTopY + riserH * 0.5 - 0.008 * S, riserZ);
    animGroup.add(riser);

    const bowlCount = stallWidth >= 2.55 ? 4 : 3;
    const rBowl = 0.135 * S;
    const bowlH = 0.125 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.58, 0], [rBowl * 0.92, bowlH * 0.45],
      [rBowl, bowlH * 0.92], [rBowl * 0.88, bowlH], [rBowl * 0.74, bowlH * 0.84], [0, bowlH * 0.78]
    ], 14);
    const bowlMoundGeo = makeSmoothBlob(rBowl * 0.78, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 19 });
    const bowlSpanW = riserW * 0.74;

    for (let j = 0; j < bowlCount; j++) {
      const t = bowlCount > 1 ? j / (bowlCount - 1) - 0.5 : 0;
      const bx = t * bowlSpanW;
      const by = L.counterTopY + riserH - 0.012 * S;

      const bowl = markNamedPart(makeMesh(`spice_bowl_${j + 1}`, bowlGeo, matCeramic));
      bowl.position.set(bx, by, riserZ);
      animGroup.add(bowl);

      const bMound = makeMesh(`spice_mound_upper_${j + 1}`, bowlMoundGeo, spiceMats[(j + 2) % spiceMats.length]);
      bMound.position.set(bx, by + bowlH * 0.82, riserZ);
      animGroup.add(bMound);
    }
    bowlGeo.dispose();
    bowlMoundGeo.dispose();
  }

  // 7. Hero Asymmetry (Structure Knob): Hanging Brass Lantern, Balance Scale & Amphora
  if (L.hasLanternAndScales) {
    // Hanging brass bazaar lantern on front-right (-X) post
    const lanArmStart = [-L.postX, L.counterBaseY + L.postHFront - 0.18 * S, L.postZFront];
    const lanArmEnd = [-L.postX - 0.24 * S, L.counterBaseY + L.postHFront - 0.18 * S, L.postZFront + 0.18 * S];
    makeStrutBetween('lantern_bracket_arm', lanArmStart, lanArmEnd, 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_bracket_brace', [-L.postX, L.counterBaseY + L.postHFront - 0.36 * S, L.postZFront], [lanArmEnd[0] * 0.94, lanArmEnd[1], lanArmEnd[2] * 0.94], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanTopY = lanArmEnd[1] - 0.12 * S;
    makeStrutBetween('lantern_chain', lanArmEnd, [lanArmEnd[0], lanTopY, lanArmEnd[2]], 0.009 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    const rLantern = 0.095 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.12, 0], [rLantern * 0.95, 0.035 * S],
      [rLantern * 0.55, 0.085 * S], [rLantern * 0.22, 0.135 * S], [0, 0.165 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('bazaar_lantern_dome', lanCapGeo, matBrass));
    lanCap.position.set(lanArmEnd[0], lanTopY - 0.14 * S, lanArmEnd[2]);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.68, 0.02 * S], [rLantern * 0.84, 0.11 * S],
      [rLantern * 0.76, 0.19 * S], [0, 0.20 * S]
    ], 12);
    const lanCore = markNamedPart(makeMesh('bazaar_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanArmEnd[0], lanTopY - 0.33 * S, lanArmEnd[2]);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.22, 0.025 * S], [rLantern * 0.92, 0.065 * S], [rLantern * 1.05, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const lanBase = makeMesh('bazaar_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanArmEnd[0], lanTopY - 0.40 * S, lanArmEnd[2]);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    // Brass balance scale on left (+X) corner of countertop
    const scaleX = L.counterW * 0.41;
    const scaleZ = -L.counterD * 0.34;
    const scaleBase = markNamedPart(makeMesh('brass_scale_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.024 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]], 12), matBrass));
    scaleBase.position.set(scaleX, L.counterTopY - 0.006 * S, scaleZ);
    animGroup.add(scaleBase);

    const scaleTopY = L.counterTopY + 0.29 * S;
    makeStrutBetween('brass_scale_pillar', [scaleX, L.counterTopY + 0.02 * S, scaleZ], [scaleX, scaleTopY, scaleZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('brass_scale_beam', [scaleX - 0.11 * S, scaleTopY - 0.015 * S, scaleZ], [scaleX + 0.11 * S, scaleTopY - 0.015 * S, scaleZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

    const panGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.006 * S], [0.056 * S, 0.022 * S], [0.046 * S, 0.024 * S], [0, 0.010 * S]], 12);
    for (const dx of [-0.105 * S, 0.105 * S]) {
      const panY = scaleTopY - 0.15 * S;
      makeStrutBetween(`scale_cord_${dx > 0 ? 'l' : 'r'}`, [scaleX + dx, scaleTopY - 0.015 * S, scaleZ], [scaleX + dx, panY + 0.015 * S, scaleZ], 0.005 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
      const pan = makeMesh(`scale_pan_${dx > 0 ? 'l' : 'r'}`, panGeo, matBrass);
      pan.position.set(scaleX + dx, panY, scaleZ);
      animGroup.add(pan);
    }
    panGeo.dispose();

    // Terracotta spice amphora grounded strictly inside plinth (+X side)
    const rAmphora = 0.16 * S;
    const amphX = Math.min(L.counterW * 0.5 + rAmphora + 0.04 * S, L.plinthW * 0.5 - rAmphora - 0.04 * S);
    const amphZ = L.counterD * 0.18;
    const amphGeo = makeLatheProfile([
      [0, 0], [rAmphora * 0.56, 0], [rAmphora * 0.96, 0.18 * S], [rAmphora, 0.34 * S],
      [rAmphora * 0.62, 0.48 * S], [rAmphora * 0.38, 0.55 * S], [rAmphora * 0.52, 0.62 * S],
      [rAmphora * 0.42, 0.64 * S], [0, 0.60 * S]
    ], 14);
    const amphora = markNamedPart(makeMesh('side_terracotta_amphora', amphGeo, matTerracotta));
    amphora.position.set(amphX, L.plinthH - 0.01 * S, amphZ);
    animGroup.add(amphora);
    amphGeo.dispose();

    // Braided tie-back cord on left front post
    const cordGeo = makeTaperedTube([
      [L.postX + 0.055 * S, L.counterTopY + 0.58 * S, L.postZFront],
      [L.postX + 0.072 * S, L.counterTopY + 0.54 * S, L.postZFront + 0.055 * S],
      [L.postX, L.counterTopY + 0.52 * S, L.postZFront + 0.072 * S],
      [L.postX - 0.062 * S, L.counterTopY + 0.54 * S, L.postZFront + 0.050 * S]
    ], 0.014 * S, 10, 6);
    const cord = makeMesh('post_rope_tie', cordGeo, matBrass);
    animGroup.add(cord);
    cordGeo.dispose();
  }

  // 8. Standard Building Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.counterBaseY + L.postHRear + 0.12 * S, L.postZRear], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('counter_slot_1', animGroup, [0, L.counterTopY, L.counterD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bazaar_spice_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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