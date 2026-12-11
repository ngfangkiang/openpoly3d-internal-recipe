// Asset: terracotta_chimney_pot | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian rooftop terracotta chimney pot with stone plinth, hollow soot flue,
// optional castle crown battlements, wrought-iron rain cowl, and warm hearth glow.

export const meta = {
  id: 'terracotta_chimney_pot',
  name: 'Terracotta Chimney Pot',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_roof', 'smoke_exhaust', 'hearth_night_glow', 'customizable_colorway'],
  sceneTags: ['victorian', 'gothic', 'chimney', 'terracotta', 'rooftop', 'architecture', 'clay', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    flue_exhaust: 'Upper chimney throat exit for smoke plume VFX or flue pipe extensions',
    roof_mount: 'Top center anchor for rooftop weathervanes, perched birds, or ambient VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_terracotta',
      options: ['classic_terracotta', 'soot_weathered', 'buff_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.64,
      max: 1.16,
      step: 0.04
    },
    crownTier: {
      type: 'select',
      group: 'structure',
      default: 'castle_crown',
      options: ['castle_crown', 'rolled_rim']
    },
    hasRainCowl: {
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
      label: 'Victorian Crown Pot',
      values: {
        colorway: 'classic_terracotta',
        accentColor: '',
        potHeight: 0.88,
        crownTier: 'castle_crown',
        hasRainCowl: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Cottage Flue',
      values: {
        colorway: 'buff_sandstone',
        accentColor: '',
        potHeight: 0.64,
        crownTier: 'rolled_rim',
        hasRainCowl: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Tall Gothic Stack',
      values: {
        colorway: 'soot_weathered',
        accentColor: '',
        potHeight: 1.16,
        crownTier: 'castle_crown',
        hasRainCowl: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Warm Hearth Flue',
      values: {
        colorway: 'soot_weathered',
        accentColor: '#FF7A24',
        potHeight: 0.92,
        crownTier: 'castle_crown',
        hasRainCowl: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Crown Chimney',
      values: {
        colorway: 'buff_sandstone',
        accentColor: '#FF9E2C',
        potHeight: 1.00,
        crownTier: 'castle_crown',
        hasRainCowl: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'victorian_slate_dormer',
    'wrought_iron_weathervane',
    'brick_chimney_stack',
    'gothic_copper_gutter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_terracotta', 'soot_weathered', 'buff_sandstone'], 'classic_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potHeight = clamp(options.potHeight, 0.64, 1.16, 0.88);
  const crownTier = pick(options.crownTier, ['castle_crown', 'rolled_rim'], 'castle_crown');
  const hasRainCowl = options.hasRainCowl !== undefined ? Boolean(options.hasRainCowl) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potHeight, crownTier, hasRainCowl, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_terracotta: {
      clay: '#C65D3B',
      clayTrim: '#AE4C2E',
      stone: '#7A808A',
      mortar: '#61666F',
      soot: '#2D2A29',
      iron: '#363C45',
      brass: '#C99644',
      moss: '#4E7A42',
      ember: '#FF8A2B'
    },
    soot_weathered: {
      clay: '#9E442F',
      clayTrim: '#823524',
      stone: '#636973',
      mortar: '#4E535C',
      soot: '#242120',
      iron: '#2C313A',
      brass: '#B8843B',
      moss: '#3E6B40',
      ember: '#FF6E24'
    },
    buff_sandstone: {
      clay: '#D4A876',
      clayTrim: '#BA8E5E',
      stone: '#8C887E',
      mortar: '#706D65',
      soot: '#332E2B',
      iron: '#414744',
      brass: '#D4A24C',
      moss: '#5A8245',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_terracotta;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.56 * S;
  const haunchH = 0.085 * S;
  const potBaseY = plinthH + haunchH * 0.65;
  const potH = potHeight * S;
  const potTopY = potBaseY + potH;
  const rBase = 0.175 * S;
  const rShaft = 0.142 * S;
  const rNeck = 0.128 * S;
  const rCrown = 0.158 * S;
  const rInner = 0.102 * S;
  const merlonH = crownTier === 'castle_crown' ? 0.072 * S : 0;
  const cowlGap = 0.115 * S;
  const cowlBaseY = potTopY + merlonH + cowlGap;
  const cowlH = 0.155 * S;
  const rCowl = 0.215 * S;
  const topY = hasRainCowl ? cowlBaseY + cowlH + 0.065 * S : potTopY + merlonH;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    haunchH,
    potBaseY,
    potH,
    potTopY,
    rBase,
    rShaft,
    rNeck,
    rCrown,
    rInner,
    merlonH,
    cowlGap,
    cowlBaseY,
    cowlH,
    rCowl,
    topY
  });

  const matClay = makeMat('mat_chimney_terracotta', 'primary_surface', {
    color: pal.clay,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matClayTrim = makeMat('mat_chimney_clay_trim', 'secondary_trim', {
    color: pal.clayTrim,
    roughness: 0.78,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02
  });
  const matMortar = makeMat('mat_chimney_mortar', 'stone_mineral', {
    color: pal.mortar,
    roughness: 0.92,
    metalness: 0.02
  });
  const matSoot = makeMat('mat_chimney_soot', 'stone_mineral', {
    color: pal.soot,
    roughness: 0.92,
    metalness: 0.02
  });
  const matIron = makeMat('mat_chimney_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_chimney_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_chimney_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_chimney_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.08,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_terracotta;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_chimney_terracotta) matByName.mat_chimney_terracotta.color.set(p.clay);
    if (matByName.mat_chimney_clay_trim) matByName.mat_chimney_clay_trim.color.set(p.clayTrim);
    if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
    if (matByName.mat_chimney_mortar) matByName.mat_chimney_mortar.color.set(p.mortar);
    if (matByName.mat_chimney_soot) matByName.mat_chimney_soot.color.set(p.soot);
    if (matByName.mat_chimney_iron) matByName.mat_chimney_iron.color.set(p.iron);
    if (matByName.mat_chimney_brass) matByName.mat_chimney_brass.color.set(p.brass);
    if (matByName.mat_chimney_moss) matByName.mat_chimney_moss.color.set(p.moss);
    if (matByName.mat_chimney_ember) {
      matByName.mat_chimney_ember.color.set(eHex);
      setDayEmissive(matByName.mat_chimney_ember, eHex, 0.08);
      setNightEmissive(matByName.mat_chimney_ember, eHex, 1.55);
    }
  });

  // 1. Stone Chimney Stack Plinth & Stepped Drip Cap
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.45, 0.95));
  const plinthMesh = markNamedPart(makeMesh('chimney_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.044 * S, 0.036 * S, L.plinthD + 0.044 * S, 0.012 * S, 2, 2.5));
  const dripCap = markNamedPart(makeMesh('chimney_drip_cap', dripCapGeo, matStone));
  dripCap.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(dripCap);
  dripCapGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.plinthH * 0.72, 0.082 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`plinth_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matMortar);
      q.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH * 0.38, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(q);
    }
  }
  quoinGeo.dispose();

  // Sloped mortar haunch sealing the pot base to the stone stack
  const haunchPts = [
    [0, 0],
    [0.245 * S, 0],
    [0.240 * S, L.haunchH * 0.25],
    [L.rBase + 0.026 * S, L.haunchH * 0.85],
    [L.rBase + 0.012 * S, L.haunchH],
    [0, L.haunchH]
  ];
  const haunchGeo = makeLatheProfile(haunchPts, lodSeg(20, 12), null, 38);
  const haunchMesh = markNamedPart(makeMesh('chimney_mortar_haunch', haunchGeo, matMortar));
  haunchMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(haunchMesh);
  haunchGeo.dispose();

  // 2. Primary Hollow-Throat Terracotta Chimney Pot Body (Watertight Lathe)
  const h = L.potH;
  const potProfile = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.04, h * 0.05],
    [L.rBase * 0.96, h * 0.14],
    [L.rShaft * 1.10, h * 0.18],
    [L.rShaft * 1.02, h * 0.22],
    [L.rShaft * 0.98, h * 0.50],
    [L.rShaft * 1.08, h * 0.54],
    [L.rShaft * 1.08, h * 0.58],
    [L.rShaft * 0.95, h * 0.62],
    [L.rNeck, h * 0.78],
    [L.rCrown * 0.98, h * 0.85],
    [L.rCrown * 1.08, h * 0.91],
    [L.rCrown * 1.05, h * 0.97],
    [L.rCrown * 0.96, h],
    [L.rInner + 0.014 * S, h],
    [L.rInner, h * 0.94],
    [L.rInner * 0.94, h * 0.42],
    [0, h * 0.42]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(24, 16), null, 32);
  const potMesh = markNamedPart(makeMesh('chimney_pot_body', potGeo, matClay));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  // Upper soot-darkened inner throat lining & deep glowing hearth ember core
  const sootRingPts = [
    [0, 0],
    [L.rInner - 0.004 * S, 0],
    [L.rInner - 0.004 * S, h * 0.14],
    [L.rInner * 0.72, h * 0.14],
    [0, h * 0.11]
  ];
  const sootGeo = makeLatheProfile(sootRingPts, lodSeg(18, 12), null, 40);
  const sootCore = markNamedPart(makeMesh('chimney_soot_throat', sootGeo, matSoot));
  sootCore.position.set(0, L.potBaseY + h * 0.44, 0);
  animGroup.add(sootCore);
  sootGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rInner * 0.66, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 19
  });
  const emberCore = markNamedPart(makeMesh('chimney_flue_ember', emberGeo, matEmber, false));
  emberCore.position.set(0, L.potBaseY + h * 0.56, 0);
  animGroup.add(emberCore);
  emberGeo.dispose();

  // 3. Sculpted Octagonal Fluted Ribs & Molded Collar Rings
  const ribH = h * 0.34;
  const ribY = L.potBaseY + h * 0.37;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, ribH, 0.022 * S, 0.006 * S, 1, 2.6, 0.92));
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`chimney_flute_rib_${i + 1}`, ribGeo, matClayTrim);
    const rPlace = L.rShaft * 0.96;
    rib.position.set(Math.sin(ang) * rPlace, ribY, Math.cos(ang) * rPlace);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Decorative necking collar bead ring
  const collarRingGeo = new THREE.TorusGeometry(L.rNeck + 0.012 * S, 0.016 * S, lodSeg(8, 6), lodSeg(22, 14));
  const collarRing = markNamedPart(makeMesh('chimney_neck_collar', collarRingGeo, matClayTrim));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.potBaseY + h * 0.78, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  // 4. Structure Knob A: Victorian Castle Crown Battlements vs Rolled Rim
  if (crownTier === 'castle_crown') {
    const merlonCount = 8;
    const merlonW = 0.056 * S;
    const merlonD = 0.036 * S;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH + 0.018 * S, merlonD, 0.008 * S, 1, 2.5, 0.88));
    const rMerlon = (L.rCrown * 0.95 + L.rInner + 0.014 * S) * 0.5;
    for (let i = 0; i < merlonCount; i++) {
      const ang = (i / merlonCount) * Math.PI * 2;
      const m = makeMesh(`crown_crenel_${i + 1}`, merlonGeo, matClayTrim);
      m.position.set(Math.sin(ang) * rMerlon, L.potTopY + L.merlonH * 0.5 - 0.008 * S, Math.cos(ang) * rMerlon);
      m.rotation.y = ang;
      animGroup.add(m);
    }
    merlonGeo.dispose();
  } else {
    const rolledLipGeo = new THREE.TorusGeometry(L.rCrown * 0.92, 0.022 * S, lodSeg(10, 6), lodSeg(24, 14));
    const rolledLip = markNamedPart(makeMesh('chimney_rolled_lip', rolledLipGeo, matClayTrim));
    rolledLip.rotation.x = Math.PI * 0.5;
    rolledLip.position.set(0, L.potTopY - 0.004 * S, 0);
    animGroup.add(rolledLip);
    rolledLipGeo.dispose();
  }

  // 5. Structure Knob B: Wrought-Iron Conical Rain Cowl & Scroll Legs
  if (hasRainCowl) {
    const cowlPts = [
      [0, L.cowlH * 0.22],
      [L.rCowl * 0.86, 0.008 * S],
      [L.rCowl, 0],
      [L.rCowl * 1.03, 0.016 * S],
      [L.rCowl * 0.72, L.cowlH * 0.42],
      [L.rCowl * 0.26, L.cowlH * 0.86],
      [0.024 * S, L.cowlH],
      [0, L.cowlH]
    ];
    const cowlGeo = makeLatheProfile(cowlPts, lodSeg(24, 16), null, 34);
    const cowlHood = markNamedPart(makeMesh('rain_cowl_hood', cowlGeo, matIron));
    cowlHood.position.set(0, L.cowlBaseY, 0);
    animGroup.add(cowlHood);
    cowlGeo.dispose();

    const finialPts = [
      [0, 0],
      [0.024 * S, 0],
      [0.014 * S, 0.016 * S],
      [0.020 * S, 0.032 * S],
      [0.008 * S, 0.056 * S],
      [0, 0.072 * S]
    ];
    const finialGeo = makeLatheProfile(finialPts, lodSeg(12, 8), null, 30);
    const finial = markNamedPart(makeMesh('rain_cowl_finial', finialGeo, matBrass));
    finial.position.set(0, L.cowlBaseY + L.cowlH - 0.006 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const legCount = 4;
    const rLegBot = L.rCrown * 0.94;
    const rLegTop = L.rCowl * 0.68;
    const legBotY = L.potTopY - 0.012 * S;
    const legTopY = L.cowlBaseY + 0.028 * S;
    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < legCount; i++) {
      const ang = (i / legCount) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      makeStrutBetween(
        `cowl_leg_${i + 1}`,
        [sx * rLegBot, legBotY, cz * rLegBot],
        [sx * rLegTop, legTopY, cz * rLegTop],
        [0.010 * S, 0.008 * S],
        matIron,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
      );
      const rivet = makeMesh(`cowl_bolt_${i + 1}`, boltGeo, matBrass);
      rivet.position.set(sx * (rLegBot + 0.014 * S), L.potBaseY + h * 0.91, cz * (rLegBot + 0.014 * S));
      animGroup.add(rivet);
    }
    boltGeo.dispose();
  }

  // 6. Hero Asymmetric Focal Accents: Iron Tie-Clamp, Kiln Medallion, Rear Sweep Hatch & Moss Tufts
  const clampY = L.potBaseY + h * 0.56;
  const clampRingGeo = new THREE.TorusGeometry(L.rShaft * 1.09, 0.012 * S, lodSeg(8, 6), lodSeg(22, 14));
  const clampRing = markNamedPart(makeMesh('chimney_iron_clamp', clampRingGeo, matIron));
  clampRing.rotation.x = Math.PI * 0.5;
  clampRing.position.set(0, clampY, 0);
  animGroup.add(clampRing);
  clampRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.042 * S, 0.007 * S, 1, 2.6));
  const clampLug = markNamedPart(makeMesh('chimney_clamp_lug', lugGeo, matIron));
  clampLug.position.set(L.rShaft * 1.15, clampY, 0);
  animGroup.add(clampLug);
  lugGeo.dispose();

  const lugBolt = makeMesh('chimney_clamp_bolt', new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
  lugBolt.position.set(L.rShaft * 1.24, clampY, 0.016 * S);
  animGroup.add(lugBolt);

  // Front (+Z) raised circular kiln maker's medallion + 512px canvas decal
  const rBoss = 0.048 * S;
  const bossPts = [
    [0, 0],
    [rBoss, 0],
    [rBoss * 0.96, 0.016 * S],
    [rBoss * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ];
  const bossGeo = makeLatheProfile(bossPts, lodSeg(18, 12), null, 32);
  const medallionBoss = markNamedPart(makeMesh('chimney_makers_boss', bossGeo, matClayTrim));
  medallionBoss.rotation.x = Math.PI * 0.5;
  medallionBoss.position.set(0, L.potBaseY + h * 0.28, L.rShaft * 0.95);
  animGroup.add(medallionBoss);
  bossGeo.dispose();

  const matKilnDecal = makeCanvasDecal('mat_chimney_kiln_mark', (ctx2d, w, h2) => {
    const cx = w * 0.5;
    const cy = h2 * 0.5;
    const rad = Math.min(w, h2) * 0.46;
    ctx2d.fillStyle = '#7C3522';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E4C8';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1887', cx, cy - 26, rad * 1.45);
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillText('KILN IV', cx, cy + 32, rad * 1.40);
  }, {
    width: 256,
    height: 256,
    roughness: 0.48,
    metalness: 0.14,
    clipCircle: true
  });
  mountSurfaceDecal('chimney_kiln_decal', medallionBoss, matKilnDecal, [rBoss * 1.72, rBoss * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back (-Z) soot-sweep cleanout hatch on the stone plinth for back_34 richness
  const hatchGeo = makeRecessedPanel(0.18 * S, 0.095 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const sweepHatch = markNamedPart(makeMesh('chimney_sweep_hatch', hatchGeo, matIron));
  sweepHatch.position.set(0, L.plinthH * 0.48, -(L.plinthD * 0.5 + 0.006 * S));
  animGroup.add(sweepHatch);
  hatchGeo.dispose();

  const hatchHandle = makeMesh('sweep_hatch_ring', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12), matBrass);
  hatchHandle.position.set(0, L.plinthH * 0.48, -(L.plinthD * 0.5 + 0.020 * S));
  animGroup.add(hatchHandle);

  // Asymmetric damp moss tufts tucked safely inside the plinth footprint
  const mossConfigs = [
    [-0.175 * S, L.plinthH + 0.022 * S, 0.145 * S, 0.048 * S, 11],
    [-0.125 * S, L.plinthH + 0.036 * S, 0.180 * S, 0.036 * S, 23],
    [0.165 * S, L.plinthH + 0.020 * S, -0.155 * S, 0.042 * S, 37]
  ];
  for (let i = 0; i < mossConfigs.length; i++) {
    const [mx, my, mz, rMoss, seedVal] = mossConfigs[i];
    const mossGeo = makeSmoothBlob(rMoss, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.16,
      freq: 2.6,
      scaleX: 1.25,
      scaleY: 0.58,
      scaleZ: 1.10,
      seed: seedVal
    });
    const moss = makeMesh(`chimney_moss_tuft_${i + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('flue_exhaust', animGroup, [0, L.potTopY + L.merlonH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });
  addSocket('roof_mount', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_chimney_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(potMesh, {
    name: 'col_chimney_pot',
    type: 'capsule',
    axis: 'y',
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