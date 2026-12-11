// Asset: temple_incense_cauldron | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Courtyard bronze tripod incense cauldron (Ding) with stepped carved stone plinth, wadang relief plaques, glowing ember bed, asymmetric plinth offering cluster, and optional pagoda canopy.

export const meta = {
  id: 'temple_incense_cauldron',
  name: 'Temple Incense Cauldron',
  pack: 'ancient_china',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'courtyard_landmark', 'night_embers', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['temple', 'incense', 'cauldron', 'censer', 'ancient_china', 'bronze', 'courtyard', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering step facing +Z for worshippers or ritual props',
    roof_mount: 'Top lotus finial or rim crown mount for decorative ornaments or smoke VFX',
    vfx_emitter: 'Ember bed center inside the cauldron for rising incense smoke and sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_bronze',
      options: ['imperial_bronze', 'verdigris_jade', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasPagodaCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferingCluster: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Bronze Censer',
      values: { colorway: 'imperial_bronze', accentColor: '', cauldronRadius: 0.56, hasPagodaCanopy: true, hasOfferingCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Courtyard Ding',
      values: { colorway: 'verdigris_jade', accentColor: '', cauldronRadius: 0.44, hasPagodaCanopy: false, hasOfferingCluster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Pavilion',
      values: { colorway: 'obsidian_gold', accentColor: '', cauldronRadius: 0.72, hasPagodaCanopy: true, hasOfferingCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Vigil',
      values: { colorway: 'imperial_bronze', accentColor: '#FF9E2C', cauldronRadius: 0.60, hasPagodaCanopy: true, hasOfferingCluster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Jade Offering Bowl',
      values: { colorway: 'verdigris_jade', accentColor: '#00E5FF', cauldronRadius: 0.64, hasPagodaCanopy: false, hasOfferingCluster: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'temple_stone_lantern',
    'carved_dragon_pillar',
    'crimson_paifang_arch',
    'courtyard_offering_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_bronze', 'verdigris_jade', 'obsidian_gold'], 'imperial_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.44, 0.72, 0.56);
  const hasPagodaCanopy = options.hasPagodaCanopy !== undefined ? Boolean(options.hasPagodaCanopy) : true;
  const hasOfferingCluster = options.hasOfferingCluster !== undefined ? Boolean(options.hasOfferingCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasPagodaCanopy, hasOfferingCluster, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_bronze: { bronze: '#6A4E36', brass: '#D9A84E', stone: '#7C838C', roof: '#8E3538', wood: '#7B3E26', ember: '#FF9E2C', ash: '#9A968E', smoke: '#EDE8DF' },
    verdigris_jade:  { bronze: '#3E6E64', brass: '#CFA656', stone: '#7E8684', roof: '#2E665A', wood: '#6E472B', ember: '#FF8A3D', ash: '#949894', smoke: '#E7F0EE' },
    obsidian_gold:   { bronze: '#363B44', brass: '#E8B94F', stone: '#5F6670', roof: '#4A3648', wood: '#5A3222', ember: '#FF6B35', ash: '#838182', smoke: '#E8E4EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const rBowl = cauldronRadius * S;
  const plinthBotW = Math.max(1.56 * S, rBowl * 3.05);
  const plinthBotH = 0.16 * S;
  const plinthTopW = plinthBotW - 0.28 * S;
  const plinthTopH = 0.14 * S;
  const plinthTopY = plinthBotH + plinthTopH - 0.012 * S;
  const legH = 0.44 * S;
  const bowlBotY = plinthTopY + legH - 0.06 * S;
  const bowlH = 0.62 * S;
  const rimTopY = bowlBotY + bowlH;
  const rRim = rBowl * 0.94;
  const rBelly = rBowl * 1.04;
  const ashY = rimTopY - 0.12 * S;
  const canopyPillarH = 0.56 * S;
  const canopyBaseY = rimTopY + canopyPillarH - 0.03 * S;
  const canopyW = rBowl * 2.55;
  const canopyD = rBowl * 2.55;
  const canopyPitchH = 0.46 * S;
  const canopyThick = 0.07 * S;
  const canopySag = Math.max(0.06 * S, roleProfile.roofSag * 0.55 * S);
  const finialBaseY = canopyBaseY + canopyPitchH + 0.03 * S;
  const finialH = 0.34 * S;

  const L = strictLayout({
    S, rBowl, plinthBotW, plinthBotH, plinthTopW, plinthTopH, plinthTopY,
    legH, bowlBotY, bowlH, rimTopY, rRim, rBelly, ashY,
    canopyPillarH, canopyBaseY, canopyW, canopyD, canopyPitchH, canopyThick, canopySag,
    finialBaseY, finialH
  });

  const matStone = makeMat('mat_cauldron_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_cauldron_bronze', 'primary_surface', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRoof = makeMat('mat_cauldron_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.48, microKind: 'roof_tiles'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matAsh = makeMat('mat_cauldron_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.01, microKind: 'stone'
  });
  const matSmoke = makeMat('mat_cauldron_smoke', 'cloth_accent', {
    color: pal.smoke, roughness: 0.54, metalness: 0.0, aoMode: 'cool'
  });
  const matEmber = makeMat('mat_cauldron_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_stone) matByName.mat_cauldron_stone.color.set(p.stone);
    if (matByName.mat_cauldron_bronze) matByName.mat_cauldron_bronze.color.set(p.bronze);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_cauldron_roof) matByName.mat_cauldron_roof.color.set(p.roof);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_cauldron_ash) matByName.mat_cauldron_ash.color.set(p.ash);
    if (matByName.mat_cauldron_smoke) matByName.mat_cauldron_smoke.color.set(p.smoke);
    if (matByName.mat_cauldron_ember) {
      matByName.mat_cauldron_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cauldron_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_cauldron_ember, eHex, 1.55);
    }
  });

  // 1. Stepped Carved Stone Plinth (2 distinct inset tiers + corner bollards + front step)
  const plinthLower = markNamedPart(makeMesh(
    'cauldron_plinth_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.036 * S, 2, 2.4, 0.96)),
    matStone
  ));
  plinthLower.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthLower);

  const plinthUpper = markNamedPart(makeMesh(
    'cauldron_plinth_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.032 * S, 2, 2.4, 0.94)),
    matStone
  ));
  plinthUpper.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthUpper);

  const frontStep = makeMesh(
    'cauldron_front_step',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW * 0.52, L.plinthBotH * 0.68, 0.26 * S, 0.024 * S, 2, 2.45)),
    matStone
  );
  frontStep.position.set(0, L.plinthBotH * 0.34, L.plinthBotW * 0.5 + 0.09 * S);
  animGroup.add(frontStep);

  const cornerStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.024 * S, 2, 2.4));
  const cornerCapGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.028 * S], [0.032 * S, 0.068 * S], [0, 0.082 * S]
  ], 10);
  const cornerOff = L.plinthBotW * 0.5 - 0.10 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStoneGeo, matStone);
      post.position.set(sx * cornerOff, L.plinthBotH + 0.055 * S, sz * cornerOff);
      const cap = makeMesh(`plinth_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * cornerOff, L.plinthBotH + 0.12 * S, sz * cornerOff);
      animGroup.add(post, cap);
    }
  }
  cornerStoneGeo.dispose();
  cornerCapGeo.dispose();

  // 2. Three Sculpted Cabriole Tripod Legs (front-left, front-right, rear)
  const rLegBase = L.rBowl * 0.72;
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.122 * S, 0.036 * S], [0.092 * S, 0.085 * S], [0, 0.095 * S]
  ], 12);
  const kneeBossGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });

  for (const [li, ang] of [[1, Math.PI / 3], [2, -Math.PI / 3], [3, Math.PI]]) {
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const footX = dirX * rLegBase;
    const footZ = dirZ * rLegBase;

    const footPad = makeMesh(`cauldron_foot_pad_${li}`, footPadGeo, matBrass);
    footPad.position.set(footX, L.plinthTopY - 0.015 * S, footZ);
    animGroup.add(footPad);

    const legPts = [
      [footX, L.plinthTopY + 0.04 * S, footZ],
      [dirX * (rLegBase + 0.07 * S), L.plinthTopY + L.legH * 0.42, dirZ * (rLegBase + 0.07 * S)],
      [dirX * (L.rBowl * 0.74), L.bowlBotY + 0.09 * S, dirZ * (L.rBowl * 0.74)],
      [dirX * (L.rBowl * 0.56), L.bowlBotY + 0.22 * S, dirZ * (L.rBowl * 0.56)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.072 * S, 0.064 * S, 0.086 * S, 0.092 * S], 14, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`cauldron_tripod_leg_${li}`, legGeo, matBronze));
    animGroup.add(legMesh);
    legGeo.dispose();

    const kneeBoss = makeMesh(`cauldron_leg_mask_${li}`, kneeBossGeo, matBrass);
    kneeBoss.position.set(dirX * (L.rBowl * 0.80), L.bowlBotY + 0.11 * S, dirZ * (L.rBowl * 0.80));
    animGroup.add(kneeBoss);
  }
  footPadGeo.dispose();
  kneeBossGeo.dispose();

  // 3. Watertight Bronze Cauldron Bowl with Hollow Interior Ash Cavity
  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rBowl * 0.42, L.bowlBotY + 0.01 * S],
    [L.rBowl * 0.84, L.bowlBotY + L.bowlH * 0.16],
    [L.rBelly, L.bowlBotY + L.bowlH * 0.46],
    [L.rBowl * 0.96, L.bowlBotY + L.bowlH * 0.72],
    [L.rBowl * 0.82, L.bowlBotY + L.bowlH * 0.84],
    [L.rRim * 1.06, L.rimTopY - 0.03 * S],
    [L.rRim * 1.05, L.rimTopY],
    [L.rRim * 0.84, L.rimTopY],
    [L.rRim * 0.78, L.rimTopY - 0.06 * S],
    [L.rRim * 0.74, L.ashY],
    [0, L.ashY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 24);
  const bowlMesh = markNamedPart(makeMesh('cauldron_bowl_body', bowlGeo, matBronze));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Upper & lower bronze relief collar rings + 6 cast flange ribs + 12 domed studs
  const waistRingGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.024 * S, 8, 24);
  const waistRing = makeMesh('cauldron_waist_ring', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.bowlBotY + L.bowlH * 0.46, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rRim * 1.03, 0.022 * S, 8, 24);
  const rimBand = makeMesh('cauldron_rim_band', rimBandGeo, matBrass);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.rimTopY - 0.018 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.bowlH * 0.56, 0.078 * S, 0.010 * S, 1, 2.8));
  for (let fi = 0; fi < 6; fi++) {
    const a = (fi * Math.PI) / 3 + Math.PI / 6;
    const flange = makeMesh(`cauldron_flange_${fi + 1}`, flangeGeo, matBrass);
    flange.position.set(Math.sin(a) * (L.rBelly * 0.97), L.bowlBotY + L.bowlH * 0.44, Math.cos(a) * (L.rBelly * 0.97));
    flange.rotation.y = a;
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (let si = 0; si < 12; si++) {
    const a = (si * Math.PI * 2) / 12;
    const stud = makeMesh(`cauldron_stud_${si + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(a) * (L.rBowl * 0.94), L.bowlBotY + L.bowlH * 0.72, Math.cos(a) * (L.rBowl * 0.94));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 4. Twin Sculpted Dragon-Ear Loop Handles (+X / -X)
  const earBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.05 * S, -0.09 * S], [0.05 * S, -0.09 * S], [0.07 * S, 0.06 * S], [0, 0.11 * S], [-0.07 * S, 0.06 * S]
  ], 0.065 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * (L.rBelly * 0.92), L.bowlBotY + L.bowlH * 0.44, 0],
      [sgn * (L.rBelly + 0.18 * S), L.bowlBotY + L.bowlH * 0.56, 0],
      [sgn * (L.rBelly + 0.21 * S), L.rimTopY + 0.06 * S, 0],
      [sgn * (L.rRim * 1.04), L.rimTopY + 0.14 * S, 0],
      [sgn * (L.rRim * 0.92), L.rimTopY - 0.02 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.044 * S, 0.038 * S, 0.042 * S, 0.046 * S, 0.040 * S], 16, 10, { capEnds: true });
    const handle = markNamedPart(makeMesh(`cauldron_ear_handle_${side}`, handleGeo, matBrass));
    animGroup.add(handle);
    handleGeo.dispose();

    const earBr = makeMesh(`cauldron_ear_bracket_${side}`, earBracketGeo, matBronze);
    earBr.position.set(sgn * (L.rBelly * 0.98), L.bowlBotY + L.bowlH * 0.46, 0);
    animGroup.add(earBr);
  }
  earBracketGeo.dispose();

  // 5. Front & Back Relief Medallion Plaques (512px East Asian Wadang Civilization Motif)
  const wadangDecalMat = makeCanvasDecal('mat_cauldron_wadang', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.bronze, primaryColor: pal.brass, accentColor: pal.roof
    });
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.32, clipCircle: true });

  const plaqueDiam = 0.28 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [plaqueDiam * 0.5, 0], [plaqueDiam * 0.5, 0.034 * S], [plaqueDiam * 0.45, 0.044 * S], [0, 0.044 * S]
  ], 18));
  for (const [pTag, sz, face] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`cauldron_plaque_${pTag}`, plaqueGeo, matBrass));
    plaque.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    plaque.position.set(0, L.bowlBotY + L.bowlH * 0.46, sz * (L.rBelly - 0.014 * S));
    animGroup.add(plaque);

    mountSurfaceDecal(`cauldron_wadang_${pTag}`, plaque, wadangDecalMat, [plaqueDiam * 0.84, plaqueDiam * 0.84], {
      face, shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 6. Sacred Ash Mound & Glowing Ember Coals
  const ashGeo = makeSmoothBlob(L.rRim * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('cauldron_ash_mound', ashGeo, matAsh));
  ashMesh.position.set(0, L.ashY + 0.035 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (const [ci, cx, cz, sc] of [
    [1, 0, 0, 1.15], [2, 0.14, 0.09, 0.88], [3, -0.13, 0.07, 0.92],
    [4, 0.08, -0.14, 0.85], [5, -0.10, -0.11, 0.90]
  ]) {
    const coal = makeMesh(`cauldron_ember_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, L.ashY + 0.09 * S, cz * S);
    coal.scale.set(sc, sc * 0.68, sc);
    coal.rotation.set(0.3 * ci, 0.9 * ci, 0.2 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 7. Structure Knob A: Joss Incense Sticks, Stylized Smoke Curls & Asymmetric Plinth Offering Cluster
  if (hasOfferingCluster) {
    const stickGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.34 * S, 6);
    const tipGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
    for (let j = 0; j < 7; j++) {
      const a = (j / 7) * Math.PI * 2 + 0.3;
      const rad = (j === 0 ? 0.02 : 0.10 + (j % 3) * 0.05) * S;
      const tiltX = (rand() - 0.5) * 0.22;
      const tiltZ = (rand() - 0.5) * 0.22;
      const sx = Math.sin(a) * rad;
      const sz = Math.cos(a) * rad;
      const stick = makeMesh(`incense_stick_${j + 1}`, stickGeo, matWood);
      stick.position.set(sx, L.ashY + 0.22 * S, sz);
      stick.rotation.set(tiltX, a, tiltZ);
      animGroup.add(stick);

      const tip = makeMesh(`incense_ember_tip_${j + 1}`, tipGeo, matEmber, false);
      tip.position.set(
        sx + Math.sin(tiltZ) * 0.17 * S,
        L.ashY + 0.22 * S + Math.cos(tiltX) * Math.cos(tiltZ) * 0.17 * S,
        sz + Math.sin(tiltX) * 0.17 * S
      );
      animGroup.add(tip);
    }
    stickGeo.dispose();
    tipGeo.dispose();

    // Stylized rising vinyl smoke wisps anchored into the ember bed
    const wispSpecs = [
      [[0, L.ashY + 0.34 * S, 0], [0.05 * S, L.ashY + 0.48 * S, 0.03 * S], [-0.04 * S, L.ashY + 0.62 * S, -0.02 * S], [0.02 * S, L.ashY + 0.74 * S, 0.02 * S]],
      [[0.10 * S, L.ashY + 0.32 * S, 0.06 * S], [0.14 * S, L.ashY + 0.45 * S, 0.02 * S], [0.08 * S, L.ashY + 0.58 * S, 0.06 * S]]
    ];
    for (const [wi, pts] of wispSpecs.entries()) {
      const wispGeo = makeTaperedTube(pts, [0.012 * S, 0.026 * S, 0.020 * S, 0.008 * S], 14, 8, { capEnds: true });
      const wisp = makeMesh(`incense_smoke_wisp_${wi + 1}`, wispGeo, matSmoke, false);
      animGroup.add(wisp);
      wispGeo.dispose();
    }

    // Hero Asymmetric Offering Tray + Ritual Bell + Incense Bundle on front-right upper plinth corner
    const trayX = -(L.plinthTopW * 0.5 - 0.18 * S);
    const trayZ = L.plinthTopW * 0.5 - 0.17 * S;
    const tray = markNamedPart(makeMesh(
      'offering_wood_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.20 * S, 0.012 * S, 2, 2.5)),
      matWood
    ));
    tray.position.set(trayX, L.plinthTopY + 0.015 * S, trayZ);
    tray.rotation.y = 0.24;
    animGroup.add(tray);

    const bellGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.056 * S, 0.018 * S], [0.040 * S, 0.065 * S],
      [0.028 * S, 0.105 * S], [0.016 * S, 0.125 * S], [0.024 * S, 0.148 * S], [0, 0.162 * S]
    ], 14);
    const bell = makeMesh('offering_ritual_bell', bellGeo, matBrass);
    bell.position.set(trayX - 0.05 * S, L.plinthTopY + 0.032 * S, trayZ - 0.01 * S);
    animGroup.add(bell);
    bellGeo.dispose();

    const bundleGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const bundle = makeMesh('offering_incense_bundle', bundleGeo, matRoof);
    bundle.position.set(trayX + 0.055 * S, L.plinthTopY + 0.048 * S, trayZ + 0.018 * S);
    bundle.rotation.y = 0.36;
    animGroup.add(bundle);
    bundleGeo.dispose();
  }

  // 8. Structure Knob B: 4-Pillar Bronze Pagoda Canopy, Flared Roof, Hanging Plaque & Lotus Finial
  if (hasPagodaCanopy) {
    const pillarOff = L.rRim * 0.62;
    const pillarGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.056 * S, 0.045 * S], [0.038 * S, 0.08 * S],
      [0.034 * S, L.canopyPillarH - 0.07 * S], [0.052 * S, L.canopyPillarH - 0.03 * S],
      [0.056 * S, L.canopyPillarH], [0, L.canopyPillarH]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`canopy_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBronze);
        pil.position.set(sx * pillarOff, L.rimTopY - 0.02 * S, sz * pillarOff);
        animGroup.add(pil);
      }
    }
    pillarGeo.dispose();

    const lintelFrame = makeMesh(
      'canopy_eave_collar',
      bakeConvexEdgeHighlight(makeRoundedBox(pillarOff * 2.25, 0.085 * S, pillarOff * 2.25, 0.020 * S, 2, 2.4)),
      matBronze
    );
    lintelFrame.position.set(0, L.canopyBaseY - 0.01 * S, 0);
    animGroup.add(lintelFrame);

    const roofMesh = markNamedPart(makeMesh(
      'cauldron_pagoda_roof',
      makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, L.canopyThick, L.canopySag, { ridgeAxis: 'x' }),
      matRoof
    ));
    roofMesh.position.set(0, L.canopyBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
      'canopy_ridge_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.78, 0.088 * S, 0.095 * S, 0.018 * S, 2, 2.5)),
      matBrass
    );
    ridgeBeam.position.set(0, L.canopyBaseY + L.canopyPitchH + 0.025 * S, 0);
    animGroup.add(ridgeBeam);

    // Sculpted bronze lotus finial spire + glowing sacred pearl
    const finialGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.125 * S, 0.055 * S], [0.068 * S, 0.11 * S],
      [0.092 * S, 0.17 * S], [0.042 * S, 0.24 * S], [0.022 * S, L.finialH], [0, L.finialH]
    ], 16);
    const finial = markNamedPart(makeMesh('canopy_lotus_finial', finialGeo, matBrass));
    finial.position.set(0, L.finialBaseY, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const pearl = makeMesh('canopy_finial_pearl', new THREE.SphereGeometry(0.052 * S, 12, 10), matEmber, false);
    pearl.position.set(0, L.finialBaseY + L.finialH + 0.032 * S, 0);
    animGroup.add(pearl);

    // Hanging front gilded temple plaque bridged by twin bronze chains
    const signZ = pillarOff * 1.12;
    const signY = L.canopyBaseY - 0.18 * S;
    const signBoard = markNamedPart(makeMesh(
      'canopy_hanging_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.042 * S, 0.012 * S, 2, 2.5)),
      matWood
    ));
    signBoard.position.set(0, signY, signZ);
    animGroup.add(signBoard);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `plaque_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.13 * S, L.canopyBaseY - 0.02 * S, signZ],
        [sx * 0.13 * S, signY + 0.07 * S, signZ],
        0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const plaqueTextMat = makeCanvasDecal('mat_cauldron_plaque_text', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B1E14';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8B94F';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#F7D274';
      ctx2d.font = 'bold 74px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('香 鼎', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('canopy_plaque_decal', signBoard, plaqueTextMat, [0.34 * S, 0.13 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 9. Standard Sockets & Analytical Colliders
  const topCrownY = hasPagodaCanopy ? (L.finialBaseY + L.finialH + 0.08 * S) : L.rimTopY;
  addSocket('front_entry', animGroup, [0, L.plinthBotH * 0.68, L.plinthBotW * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.ashY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_cauldron_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(bowlMesh, {
    name: 'col_cauldron_body',
    type: 'capsule',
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