// Asset: stone_lantern_toro | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese stone lantern (Toro) in vinyl_chibi diorama style with kasuga_hex / yukimi_broad variants.
// Features 6-tier carved granite silhouette, open hibukuro fire-box with bronze oil dish & flame, shimenawa rope, moss tufts & night glow.

export const meta = {
  id: 'stone_lantern_toro',
  name: 'Stone Lantern (Toro)',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'toro', 'stone_lantern', 'shrine', 'garden', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering step in front of the stone lantern for incense or small shrine props',
    roof_mount: 'Top finial apex above the hoju jewel for spirit wisps or status VFX',
    interior_socket: 'Inside the hibukuro fire-box chamber for flame VFX or glowing spirit orb'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'volcanic_basalt', 'sandstone_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    lanternStyle: {
      type: 'select',
      group: 'structure',
      default: 'kasuga_hex',
      options: ['kasuga_hex', 'yukimi_broad']
    },
    hasMossAndShimenawa: {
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
      label: 'Mossy Kasuga Toro',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        pillarHeight: 0.78,
        lanternStyle: 'kasuga_hex',
        hasMossAndShimenawa: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Yukimi Lantern',
      values: {
        colorway: 'sandstone_shrine',
        accentColor: '',
        pillarHeight: 0.55,
        lanternStyle: 'yukimi_broad',
        hasMossAndShimenawa: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Basalt Shrine Toro',
      values: {
        colorway: 'volcanic_basalt',
        accentColor: '',
        pillarHeight: 1.15,
        lanternStyle: 'kasuga_hex',
        hasMossAndShimenawa: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Amber Shrine Night Glow',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#FF9E2C',
        pillarHeight: 0.85,
        lanternStyle: 'kasuga_hex',
        hasMossAndShimenawa: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Spirit Yukimi Garden Lantern',
      values: {
        colorway: 'sandstone_shrine',
        accentColor: '#00E5FF',
        pillarHeight: 0.65,
        lanternStyle: 'yukimi_broad',
        hasMossAndShimenawa: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'torii_shrine_gate',
    'bamboo_shishi_odoshi',
    'stone_water_basin_tsukubai',
    'wooden_ema_prayer_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'volcanic_basalt', 'sandstone_shrine'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 0.55, 1.15, 0.78);
  const lanternStyle = pick(options.lanternStyle, ['kasuga_hex', 'yukimi_broad'], 'kasuga_hex');
  const hasMossAndShimenawa = options.hasMossAndShimenawa !== undefined ? Boolean(options.hasMossAndShimenawa) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, lanternStyle, hasMossAndShimenawa, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_granite: {
      stone: '#8B9096', trim: '#70767E', moss: '#4F8F46', rope: '#C8A76E',
      bronze: '#8C6E42', shoji: '#FFF2D6', glow: '#FF9E2C'
    },
    volcanic_basalt: {
      stone: '#525862', trim: '#3E444E', moss: '#3B7844', rope: '#B8945C',
      bronze: '#B88940', shoji: '#FCE8C8', glow: '#FF8A24'
    },
    sandstone_shrine: {
      stone: '#B8A88E', trim: '#98876D', moss: '#5A9448', rope: '#D4B67A',
      bronze: '#9A723A', shoji: '#FFF6E2', glow: '#FFB43B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);
  const isYukimi = lanternStyle === 'yukimi_broad';

  const plinthH = 0.14 * S;
  const rPlinth = (isYukimi ? 0.58 : 0.52) * S;
  const kisoH = (isYukimi ? 0.08 : 0.24) * S;
  const rKiso = (isYukimi ? 0.44 : 0.38) * S;
  const saoH = (isYukimi ? pillarHeight * 0.72 : pillarHeight) * S;
  const rSao = 0.135 * S;
  const chudaiBotY = plinthH + (isYukimi ? 0.02 * S : kisoH - 0.02 * S) + saoH;
  const chudaiH = 0.20 * S;
  const chudaiTopY = chudaiBotY + chudaiH;
  const rChudai = (isYukimi ? 0.36 : 0.32) * S;
  const hibukuroH = (isYukimi ? 0.34 : 0.38) * S;
  const rHibukuro = (isYukimi ? 0.27 : 0.23) * S;
  const kasaBotY = chudaiTopY + hibukuroH;
  const kasaH = (isYukimi ? 0.30 : 0.36) * S;
  const rKasa = (isYukimi ? 0.64 : 0.48) * S;
  const hojuBotY = kasaBotY + kasaH - 0.02 * S;
  const hojuH = 0.24 * S;
  const rHoju = 0.105 * S;

  const L = strictLayout({
    S,
    plinthH, rPlinth, kisoH, rKiso, saoH, rSao,
    chudaiBotY, chudaiH, chudaiTopY, rChudai,
    hibukuroH, rHibukuro, hibukuroMidY: chudaiTopY + hibukuroH * 0.5,
    kasaBotY, kasaH, rKasa,
    hojuBotY, hojuH, rHoju,
    apexY: hojuBotY + hojuH
  });

  const matStone = makeMat('mat_toro_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_toro_stone_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_toro_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.01
  });
  const matRope = makeMat('mat_toro_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matShide = makeMat('mat_toro_shide', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.72, metalness: 0.01
  });
  const matBronze = makeMat('mat_toro_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matShojiGlass = makeMat('mat_toro_shoji_glass', 'glass_clear', {
    color: pal.shoji, roughness: 0.18, metalness: 0.05,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_toro_flame_core', 'emissive_core', {
    color: '#FFE08A', roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 2.0,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toro_stone) matByName.mat_toro_stone.color.set(p.stone);
    if (matByName.mat_toro_stone_trim) matByName.mat_toro_stone_trim.color.set(p.trim);
    if (matByName.mat_toro_moss) matByName.mat_toro_moss.color.set(p.moss);
    if (matByName.mat_toro_rope) matByName.mat_toro_rope.color.set(p.rope);
    if (matByName.mat_toro_bronze) matByName.mat_toro_bronze.color.set(p.bronze);
    if (matByName.mat_toro_shoji_glass) {
      matByName.mat_toro_shoji_glass.color.set(p.shoji);
      setDayEmissive(matByName.mat_toro_shoji_glass, g, 0.08);
      setNightEmissive(matByName.mat_toro_shoji_glass, g, 0.65);
    }
    if (matByName.mat_toro_flame_core) {
      setDayEmissive(matByName.mat_toro_flame_core, g, 0.42);
      setNightEmissive(matByName.mat_toro_flame_core, g, 2.0);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.99, L.plinthH * 0.58],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 6));
  const plinthMesh = markNamedPart(makeMesh('toro_plinth', plinthGeo, matStoneTrim));
  plinthMesh.rotation.y = Math.PI / 6;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.plinthH * 0.72, 0.24 * S, 0.026 * S, 2, 2.4));
  const stepMesh = markNamedPart(makeMesh('toro_offering_step', stepGeo, matStone));
  stepMesh.position.set(0, L.plinthH * 0.36, L.rPlinth * 0.86 + 0.06 * S);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  if (isYukimi) {
    const legAnchorGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.74, 0],
      [L.rPlinth * 0.68, L.kisoH],
      [0, L.kisoH]
    ], 6);
    const legAnchor = markNamedPart(makeMesh('toro_yukimi_pad', legAnchorGeo, matStone));
    legAnchor.position.y = L.plinthH - 0.012 * S;
    legAnchor.rotation.y = Math.PI / 6;
    animGroup.add(legAnchor);
    legAnchorGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * 2 * Math.PI) / 3 + Math.PI / 3;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const rFoot = L.rPlinth * 0.56;
      const rMid = L.rPlinth * 0.52;
      const rTop = L.rChudai * 0.44;
      const legPts = [
        [sx * rFoot, L.plinthH + L.kisoH - 0.03 * S, sz * rFoot],
        [sx * rMid, L.plinthH + L.saoH * 0.48, sz * rMid],
        [sx * ((rMid + rTop) * 0.5), L.chudaiBotY - L.saoH * 0.16, sz * ((rMid + rTop) * 0.5)],
        [sx * rTop, L.chudaiBotY + 0.05 * S, sz * rTop]
      ];
      const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        legPts, [0.068 * S, 0.056 * S, 0.052 * S, 0.062 * S], 10, 8, { capEnds: true }
      ));
      const legMesh = markNamedPart(makeMesh(`toro_yukimi_leg_${i + 1}`, legGeo, matStone));
      animGroup.add(legMesh);
      legGeo.dispose();
    }
  } else {
    const kisoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rKiso, 0],
      [L.rKiso * 0.98, L.kisoH * 0.42],
      [L.rKiso * 0.84, L.kisoH * 0.62],
      [L.rKiso * 0.78, L.kisoH * 0.88],
      [L.rSao * 1.38, L.kisoH],
      [0, L.kisoH]
    ], 6));
    const kisoMesh = markNamedPart(makeMesh('toro_kiso_base', kisoGeo, matStone));
    kisoMesh.position.y = L.plinthH - 0.015 * S;
    kisoMesh.rotation.y = Math.PI / 6;
    animGroup.add(kisoMesh);
    kisoGeo.dispose();

    const saoGeo = makeLatheProfile([
      [0, 0],
      [L.rSao * 1.18, 0],
      [L.rSao * 1.06, L.saoH * 0.10],
      [L.rSao * 1.02, L.saoH * 0.46],
      [L.rSao * 1.16, L.saoH * 0.50],
      [L.rSao * 1.02, L.saoH * 0.54],
      [L.rSao * 0.96, L.saoH * 0.88],
      [L.rSao * 1.12, L.saoH],
      [0, L.saoH]
    ], 12);
    const saoMesh = markNamedPart(makeMesh('toro_sao_pillar', saoGeo, matStone));
    saoMesh.position.y = L.plinthH + L.kisoH - 0.03 * S;
    animGroup.add(saoMesh);
    saoGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rSao * 1.24, 0],
      [L.rSao * 1.24, 0.036 * S],
      [L.rSao * 1.14, 0.052 * S],
      [0, 0.052 * S]
    ], 12);
    const collarMesh = makeMesh('toro_sao_fushi_ring', collarGeo, matStoneTrim);
    collarMesh.position.y = L.plinthH + L.kisoH - 0.03 * S + L.saoH * 0.47;
    animGroup.add(collarMesh);
    collarGeo.dispose();
  }

  const chudaiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rChudai * 0.58, 0],
    [L.rChudai * 0.78, L.chudaiH * 0.34],
    [L.rChudai, L.chudaiH * 0.68],
    [L.rChudai * 0.96, L.chudaiH],
    [0, L.chudaiH]
  ], 6));
  const chudaiMesh = markNamedPart(makeMesh('toro_chudai_platform', chudaiGeo, matStone));
  chudaiMesh.position.y = L.chudaiBotY;
  chudaiMesh.rotation.y = Math.PI / 6;
  animGroup.add(chudaiMesh);
  chudaiGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.045 * S, 0.016 * S, 2, 2.3, 0.84));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const rPetal = L.rChudai * 0.78;
    const petal = makeMesh(`toro_lotus_petal_${i + 1}`, petalGeo, matStoneTrim);
    petal.position.set(Math.sin(ang) * rPetal, L.chudaiBotY + L.chudaiH * 0.42, Math.cos(ang) * rPetal);
    petal.rotation.set(-0.32, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.10 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('toro_front_plaque', plaqueGeo, matStoneTrim));
  plaqueMesh.position.set(0, L.chudaiBotY + L.chudaiH * 0.74, L.rChudai * 0.855 + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const wadangDecalMat = makeCanvasDecal('mat_toro_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.trim, primaryColor: '#E6C27A', accentColor: pal.bronze
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('toro_crest_medallion', plaqueMesh, wadangDecalMat, [0.082 * S, 0.082 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const hibSillGeo = makeLatheProfile([
    [0, 0],
    [L.rHibukuro * 1.05, 0],
    [L.rHibukuro * 1.02, 0.044 * S],
    [0, 0.044 * S]
  ], 6);
  const hibSill = makeMesh('toro_hibukuro_sill', hibSillGeo, matStoneTrim);
  hibSill.position.y = L.chudaiTopY - 0.01 * S;
  hibSill.rotation.y = Math.PI / 6;
  animGroup.add(hibSill);
  hibSillGeo.dispose();

  const hibLintelGeo = makeLatheProfile([
    [0, 0],
    [L.rHibukuro * 1.08, 0],
    [L.rHibukuro * 1.08, 0.048 * S],
    [0, 0.048 * S]
  ], 6);
  const hibLintel = makeMesh('toro_hibukuro_lintel', hibLintelGeo, matStoneTrim);
  hibLintel.position.y = L.kasaBotY - 0.036 * S;
  hibLintel.rotation.y = Math.PI / 6;
  animGroup.add(hibLintel);
  hibLintelGeo.dispose();

  const rCorner = L.rHibukuro * 0.90;
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.hibukuroH + 0.02 * S, 0.050 * S, 0.010 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i + 0.5) * (Math.PI / 3);
    const mullion = makeMesh(`toro_hibukuro_post_${i + 1}`, mullionGeo, matStone);
    mullion.position.set(Math.sin(ang) * rCorner, L.hibukuroMidY, Math.cos(ang) * rCorner);
    mullion.rotation.y = ang;
    animGroup.add(mullion);
  }
  mullionGeo.dispose();

  const barSpan = rCorner * 0.92;
  const latticeBarGeo = makeRoundedBox(barSpan, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  const rFace = rCorner * Math.cos(Math.PI / 6);
  for (let i = 0; i < 6; i++) {
    const faceAng = (i * Math.PI) / 3;
    const lowBar = makeMesh(`toro_lattice_bar_${i + 1}`, latticeBarGeo, matStoneTrim);
    lowBar.position.set(Math.sin(faceAng) * rFace, L.chudaiTopY + L.hibukuroH * 0.28, Math.cos(faceAng) * rFace);
    lowBar.rotation.y = faceAng;
    animGroup.add(lowBar);
  }
  latticeBarGeo.dispose();

  const oilDishGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.044 * S, 0.038 * S],
    [0.088 * S, 0.058 * S],
    [0.082 * S, 0.082 * S],
    [0.068 * S, 0.066 * S],
    [0, 0.062 * S]
  ], 12);
  const oilDish = markNamedPart(makeMesh('toro_bronze_oil_dish', oilDishGeo, matBronze));
  oilDish.position.y = L.chudaiTopY + 0.026 * S;
  animGroup.add(oilDish);
  oilDishGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.018 * S],
    [0.048 * S, 0.052 * S],
    [0.034 * S, 0.098 * S],
    [0.012 * S, 0.138 * S],
    [0, 0.156 * S]
  ], 12);
  const flameMesh = markNamedPart(makeMesh('toro_candle_flame', flameGeo, matFlameCore, false));
  flameMesh.position.y = L.chudaiTopY + 0.082 * S;
  animGroup.add(flameMesh);
  flameGeo.dispose();

  const shojiGeo = makeLatheProfile([
    [0, 0],
    [L.rHibukuro * 0.68, 0],
    [L.rHibukuro * 0.68, L.hibukuroH * 0.84],
    [0, L.hibukuroH * 0.84]
  ], 6);
  const shojiMesh = markNamedPart(makeMesh('toro_shoji_lantern_glass', shojiGeo, matShojiGlass, false));
  shojiMesh.position.y = L.chudaiTopY + 0.028 * S;
  shojiMesh.rotation.y = Math.PI / 6;
  animGroup.add(shojiMesh);
  shojiGeo.dispose();

  const kasaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHibukuro * 0.92, 0],
    [L.rKasa, 0.018 * S],
    [L.rKasa * 1.02, 0.065 * S],
    [L.rKasa * 0.72, L.kasaH * 0.36],
    [L.rKasa * 0.42, L.kasaH * 0.74],
    [L.rHoju * 1.45, L.kasaH],
    [0, L.kasaH]
  ], 6));
  const kasaMesh = markNamedPart(makeMesh('toro_kasa_roof', kasaGeo, matStone));
  kasaMesh.position.y = L.kasaBotY;
  kasaMesh.rotation.y = Math.PI / 6;
  animGroup.add(kasaMesh);
  kasaGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i + 0.5) * (Math.PI / 3);
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const ribPts = [
      [sx * (L.rHoju * 1.18), L.kasaBotY + L.kasaH - 0.008 * S, sz * (L.rHoju * 1.18)],
      [sx * (L.rKasa * 0.54), L.kasaBotY + L.kasaH * 0.54, sz * (L.rKasa * 0.54)],
      [sx * (L.rKasa * 0.96), L.kasaBotY + 0.068 * S, sz * (L.rKasa * 0.96)],
      [sx * (L.rKasa * 1.05), L.kasaBotY + 0.125 * S, sz * (L.rKasa * 1.05)]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      ribPts, [0.022 * S, 0.026 * S, 0.032 * S, 0.026 * S], 8, 6, { capEnds: true }
    ));
    const ribMesh = makeMesh(`toro_kasa_rib_${i + 1}`, ribGeo, matStoneTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.066 * S, 0.066 * S, 0.020 * S, 2, 2.2));
    const scrollMesh = makeMesh(`toro_warabite_scroll_${i + 1}`, scrollGeo, matStoneTrim);
    scrollMesh.position.set(sx * (L.rKasa * 1.03), L.kasaBotY + 0.122 * S, sz * (L.rKasa * 1.03));
    scrollMesh.rotation.set(0, ang, 0);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  const finialRingGeo = makeLatheProfile([
    [0, 0],
    [L.rHoju * 1.32, 0],
    [L.rHoju * 1.38, 0.028 * S],
    [L.rHoju * 1.12, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  const finialRing = makeMesh('toro_bronze_finial_collar', finialRingGeo, matBronze);
  finialRing.position.y = L.hojuBotY;
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const hojuGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHoju * 1.12, 0],
    [L.rHoju * 0.86, L.hojuH * 0.22],
    [L.rHoju * 1.04, L.hojuH * 0.44],
    [L.rHoju * 0.72, L.hojuH * 0.72],
    [L.rHoju * 0.22, L.hojuH * 0.90],
    [0, L.hojuH]
  ], 14));
  const hojuMesh = markNamedPart(makeMesh('toro_hoju_finial', hojuGeo, matStone));
  hojuMesh.position.y = L.hojuBotY + 0.032 * S;
  animGroup.add(hojuMesh);
  hojuGeo.dispose();

  if (hasMossAndShimenawa) {
    const ropeY = isYukimi ? (L.chudaiBotY + L.chudaiH * 0.22) : (L.plinthH + L.kisoH - 0.03 * S + L.saoH * 0.76);
    const rRope = isYukimi ? (L.rChudai * 0.76) : (L.rSao * 1.14);
    const ropePts = [];
    const ropeSegs = 18;
    for (let k = 0; k < ropeSegs; k++) {
      const a = (k / ropeSegs) * Math.PI * 2;
      const sag = Math.cos(a) * 0.012 * S;
      ropePts.push([Math.sin(a) * rRope, ropeY - sag, Math.cos(a) * rRope]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.024 * S, 20, 8, { closed: true });
    const ropeMesh = markNamedPart(makeMesh('toro_shimenawa_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const shideGeo = makeBeveledExtrude([
      [-0.018 * S, 0],
      [0.018 * S, 0],
      [0.012 * S, -0.042 * S],
      [0.028 * S, -0.048 * S],
      [0.014 * S, -0.092 * S],
      [0.024 * S, -0.098 * S],
      [0.002 * S, -0.140 * S],
      [-0.020 * S, -0.112 * S],
      [-0.008 * S, -0.104 * S],
      [-0.024 * S, -0.060 * S],
      [-0.010 * S, -0.052 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const [si, sAng] of [[1, -0.34], [2, 0.0], [3, 0.34]]) {
      const shide = makeMesh(`toro_shide_paper_${si}`, shideGeo, matShide);
      shide.position.set(Math.sin(sAng) * (rRope + 0.016 * S), ropeY - 0.012 * S, Math.cos(sAng) * (rRope + 0.016 * S));
      shide.rotation.set(0.08, sAng, 0);
      animGroup.add(shide);
    }
    shideGeo.dispose();

    const mossGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.12, seed: 19
    });
    const mossPlacements = [
      [1, -L.rKasa * 0.58, L.kasaBotY + L.kasaH * 0.36, L.rKasa * 0.24, 0.28, 0.2, 0.42, 1.05],
      [2, -L.rKasa * 0.32, L.kasaBotY + L.kasaH * 0.52, -L.rKasa * 0.34, -0.26, -0.5, 0.32, 0.85],
      [3, -L.rPlinth * 0.62, L.plinthH + 0.012 * S, L.rPlinth * 0.36, 0.06, 0.4, -0.08, 1.12],
      [4, L.rPlinth * 0.58, L.plinthH + 0.010 * S, -L.rPlinth * 0.38, -0.05, 1.1, 0.06, 0.92]
    ];
    for (const [mi, mx, my, mz, rx, ry, rz, ms] of mossPlacements) {
      const moss = makeMesh(`toro_moss_tuft_${mi}`, mossGeo, matMoss);
      moss.position.set(mx, my, mz);
      moss.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
      moss.scale.set(ms, ms, ms);
      animGroup.add(moss);
    }
    mossGeo.dispose();

    const bowlX = L.rPlinth * 0.54;
    const bowlZ = L.rPlinth * 0.44;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.072 * S, 0.032 * S],
      [0.066 * S, 0.056 * S],
      [0.054 * S, 0.038 * S],
      [0, 0.034 * S]
    ], 12);
    const bowlMesh = markNamedPart(makeMesh('toro_offering_bowl', bowlGeo, matBronze));
    bowlMesh.position.set(bowlX, L.plinthH - 0.008 * S, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.28, scaleY: 0.68, scaleZ: 1.05, seed: 31 });
    for (const [pi, px, pz, ps] of [[1, -L.rPlinth * 0.46, L.rPlinth * 0.52, 1.0], [2, -L.rPlinth * 0.58, L.rPlinth * 0.44, 0.72]]) {
      const pebble = makeMesh(`toro_garden_pebble_${pi}`, pebbleGeo, matStoneTrim);
      pebble.position.set(px, L.plinthH + 0.012 * S, pz);
      pebble.scale.set(ps, ps, ps);
      animGroup.add(pebble);
    }
    pebbleGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH * 0.72, L.rPlinth * 0.86 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.apexY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.chudaiTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toro_main',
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