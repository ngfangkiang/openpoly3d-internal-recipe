// Asset: stone_guardian_lion | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi imperial stone guardian lion (Shishi) on a stepped carved lotus plinth
// with optional carved brocade orb, asymmetric temple incense lantern, and night spirit glow.

export const meta = {
  id: 'stone_guardian_lion',
  name: 'Stone Guardian Lion',
  pack: 'ancient_china',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_statue', 'night_glow', 'customizable_colorway'],
  sceneTags: ['ancient_china', 'guardian_lion', 'shishi', 'statue', 'temple', 'stone', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front apron in front of the carved stone plinth for incense offerings or small props',
    roof_mount: 'Top crown of the guardian lion head for status effects or ceremonial ornaments',
    mouth_fx: 'Open roaring jaw cavity for spirit breath or energy orb VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_granite',
      options: ['imperial_granite', 'jade_celadon', 'obsidian_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.86,
      step: 0.04
    },
    hasBrocadeOrb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLantern: {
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
      label: 'Imperial Granite Shishi',
      values: {
        colorway: 'imperial_granite',
        accentColor: '',
        plinthHeight: 0.62,
        hasBrocadeOrb: true,
        hasSideLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Shrine Sentinel',
      values: {
        colorway: 'imperial_granite',
        accentColor: '',
        plinthHeight: 0.42,
        hasBrocadeOrb: false,
        hasSideLantern: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Obsidian Palace Guardian',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '',
        plinthHeight: 0.86,
        hasBrocadeOrb: true,
        hasSideLantern: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Jade Guardian',
      values: {
        colorway: 'jade_celadon',
        accentColor: '#FF9E2C',
        plinthHeight: 0.66,
        hasBrocadeOrb: true,
        hasSideLantern: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Gilded Orb Sentinel',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '#00E5FF',
        plinthHeight: 0.54,
        hasBrocadeOrb: true,
        hasSideLantern: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'ancient_china_temple_gate',
    'stone_incense_burner',
    'carved_dragon_pillar',
    'red_temple_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFlaredRoof, makeCreatureHeadLoft, makeSculptedPawOrHoof,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_granite', 'jade_celadon', 'obsidian_gilt'], 'imperial_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.42, 0.86, 0.62);
  const hasBrocadeOrb = options.hasBrocadeOrb !== undefined ? Boolean(options.hasBrocadeOrb) : true;
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasBrocadeOrb, hasSideLantern, nightMode, scale: S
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
    imperial_granite: {
      stone: '#8B9096',
      trim: '#6C727A',
      plinthDark: '#575D66',
      bronze: '#D4A24C',
      silk: '#C93B4B',
      jade: '#4CA688',
      glow: '#FF9E2C'
    },
    jade_celadon: {
      stone: '#7FA89B',
      trim: '#5E8579',
      plinthDark: '#48635B',
      bronze: '#DFB35C',
      silk: '#B83242',
      jade: '#9CE3C8',
      glow: '#FFBE42'
    },
    obsidian_gilt: {
      stone: '#484E58',
      trim: '#353A44',
      plinthDark: '#262A32',
      bronze: '#E6B84C',
      silk: '#B52B3C',
      jade: '#52C4D6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = plinthHeight * S;
  const footH = Math.min(0.14 * S, plinthH * 0.24);
  const collarH = Math.min(0.08 * S, plinthH * 0.14);
  const capH = Math.min(0.12 * S, plinthH * 0.22);
  const waistH = Math.max(0.12 * S, plinthH - footH - collarH - capH);

  const plinthW = 1.18 * S;
  const plinthD = 1.36 * S;
  const capW = plinthW * 0.94;
  const capD = plinthD * 0.94;
  const plinthTopY = footH + collarH + waistH + capH;

  const rOrb = 0.155 * S;
  const orbX = -0.22 * S;
  const orbZ = 0.30 * S;
  const orbY = plinthTopY + rOrb * 0.94;

  const headLen = 0.44 * S;
  const headY = plinthTopY + 0.86 * S;
  const headZ = 0.20 * S;
  const crownTopY = headY + 0.26 * S;

  const L = strictLayout({
    S,
    plinthH,
    footH,
    collarH,
    waistH,
    capH,
    plinthW,
    plinthD,
    capW,
    capD,
    plinthTopY,
    rOrb,
    orbX,
    orbY,
    orbZ,
    headLen,
    headY,
    headZ,
    crownTopY,
    hasBrocadeOrb,
    hasSideLantern
  });

  const matStone = makeMat('mat_lion_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matStoneTrim = makeMat('mat_lion_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matPlinthDark = makeMat('mat_lion_plinth_dark', 'stone_mineral', {
    color: pal.plinthDark,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_lion_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilk = makeMat('mat_lion_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.66,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matJade = makeMat('mat_lion_jade', 'primary_surface', {
    color: pal.jade,
    roughness: 0.16,
    metalness: 0.12
  });
  const matCavity = makeMat('mat_lion_cavity', 'secondary_trim', {
    color: '#23262C',
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_lion_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lion_stone) matByName.mat_lion_stone.color.set(p.stone);
    if (matByName.mat_lion_stone_trim) matByName.mat_lion_stone_trim.color.set(p.trim);
    if (matByName.mat_lion_plinth_dark) matByName.mat_lion_plinth_dark.color.set(p.plinthDark);
    if (matByName.mat_lion_bronze) matByName.mat_lion_bronze.color.set(p.bronze);
    if (matByName.mat_lion_silk) matByName.mat_lion_silk.color.set(p.silk);
    if (matByName.mat_lion_jade) matByName.mat_lion_jade.color.set(p.jade);
    if (matByName.mat_lion_glow) {
      matByName.mat_lion_glow.color.set(g);
      setDayEmissive(matByName.mat_lion_glow, g, 0.20);
      setNightEmissive(matByName.mat_lion_glow, g, 1.45);
    }
  });

  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.footH, L.plinthD, 0.032 * S, 2, 2.45, 0.96));
  const footMesh = markNamedPart(makeMesh('plinth_base_slab', footGeo, matPlinthDark));
  footMesh.position.set(0, L.footH * 0.5, 0);
  plinthGroup.add(footMesh);
  footGeo.dispose();

  const collarW = L.plinthW - 0.10 * S;
  const collarD = L.plinthD - 0.10 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarW, L.collarH + 0.012 * S, collarD, 0.024 * S, 2, 2.5, 0.92));
  const collarMesh = makeMesh('plinth_lotus_collar', collarGeo, matStoneTrim);
  collarMesh.position.set(0, L.footH + L.collarH * 0.5 - 0.004 * S, 0);
  plinthGroup.add(collarMesh);
  collarGeo.dispose();

  const waistW = L.plinthW - 0.20 * S;
  const waistD = L.plinthD - 0.20 * S;
  const waistY = L.footH + L.collarH + L.waistH * 0.5;
  const waistGeo = makeRoundedBox(waistW, L.waistH + 0.016 * S, waistD, 0.026 * S, 2, 2.55, 0.97);
  const waistMesh = markNamedPart(makeMesh('plinth_carved_waist', waistGeo, matStone));
  waistMesh.position.set(0, waistY, 0);
  plinthGroup.add(waistMesh);
  waistGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH + 0.012 * S, L.capD, 0.028 * S, 2, 2.4, 1.04));
  const capMesh = markNamedPart(makeMesh('plinth_cornice_cap', capGeo, matStoneTrim));
  capMesh.position.set(0, L.plinthTopY - L.capH * 0.5, 0);
  plinthGroup.add(capMesh);
  capGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.waistH + 0.01 * S, 0.095 * S, 0.016 * S, 1, 2.8));
  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`plinth_corner_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matPlinthDark);
      q.position.set(sx * (waistW * 0.5 - 0.025 * S), waistY, sz * (waistD * 0.5 - 0.025 * S));
      plinthGroup.add(q);

      const stud = makeMesh(`plinth_bronze_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBronze);
      stud.position.set(sx * (L.capW * 0.5 - 0.04 * S), L.plinthTopY - L.capH * 0.5, sz * (L.capD * 0.5 + 0.008 * S));
      plinthGroup.add(stud);
    }
  }
  quoinGeo.dispose();
  studGeo.dispose();

  const panelH = Math.max(0.10 * S, L.waistH * 0.72);
  const frontPanelGeo = makeRecessedPanel(waistW * 0.66, panelH, 0.048 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = makeMesh('plinth_relief_front', frontPanelGeo, matStoneTrim);
  frontPanel.position.set(0, waistY, waistD * 0.5 + 0.012 * S);
  plinthGroup.add(frontPanel);

  const backPanel = makeMesh('plinth_relief_back', frontPanelGeo, matStoneTrim);
  backPanel.position.set(0, waistY, -(waistD * 0.5 + 0.012 * S));
  backPanel.rotation.y = Math.PI;
  plinthGroup.add(backPanel);
  frontPanelGeo.dispose();

  const sidePanelGeo = makeRecessedPanel(0.048 * S, panelH, waistD * 0.64, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('plinth_relief_left', sidePanelGeo, matStoneTrim);
  sidePanelL.position.set(waistW * 0.5 + 0.012 * S, waistY, 0);
  plinthGroup.add(sidePanelL);
  sidePanelGeo.dispose();

  const sidePanelRGeo = makeRecessedPanel(0.048 * S, panelH, waistD * 0.64, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('plinth_relief_right', sidePanelRGeo, matStoneTrim);
  sidePanelR.position.set(-(waistW * 0.5 + 0.012 * S), waistY, 0);
  plinthGroup.add(sidePanelR);
  sidePanelRGeo.dispose();

  const matWadangDecal = makeCanvasDecal('mat_plinth_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.plinthDark,
      primaryColor: pal.bronze,
      accentColor: pal.silk
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, clipCircle: true });

  const plaqueSize = Math.min(panelH * 0.82, 0.22 * S);
  mountSurfaceDecal('plinth_front_medallion', frontPanel, matWadangDecal, [plaqueSize, plaqueSize], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    surfaceOffset: 0.005 * S,
    parent: plinthGroup
  });
  mountSurfaceDecal('plinth_back_medallion', backPanel, matWadangDecal, [plaqueSize, plaqueSize], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    surfaceOffset: 0.005 * S,
    parent: plinthGroup
  });

  const lionGroup = makeGroup('lion_statue_assembly');
  animGroup.add(lionGroup);

  const spinePath = [
    [0, L.plinthTopY + 0.18 * S, -0.32 * S],
    [0, L.plinthTopY + 0.34 * S, -0.16 * S],
    [0, L.plinthTopY + 0.52 * S, 0.04 * S],
    [0, L.plinthTopY + 0.68 * S, 0.16 * S]
  ];
  const torsoGeo = makeLoftSurface(spinePath, [
    { t: 0.0, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.18 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.22 * S },
    { t: 0.72, profile: 'circle', scaleX: 0.25 * S, scaleY: 0.25 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.18 * S }
  ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('lion_seated_torso', torsoGeo, matStone));
  lionGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestPuffGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 1.08, scaleY: 1.04, scaleZ: 0.92, seed: 11
  });
  const chestPuff = makeMesh('lion_chest_bosom', chestPuffGeo, matStone);
  chestPuff.position.set(0, L.plinthTopY + 0.56 * S, 0.16 * S);
  lionGroup.add(chestPuff);
  chestPuffGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.20 * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 0.78, scaleY: 0.96, scaleZ: 1.15, seed: 19
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const haunch = makeMesh(`lion_haunch_${tag}`, haunchGeo, matStone);
    haunch.position.set(sgn * 0.19 * S, L.plinthTopY + 0.21 * S, -0.22 * S);
    haunch.rotation.set(0.18, sgn * 0.14, 0);
    lionGroup.add(haunch);

    const rearPaw = makeSculptedPawOrHoof(`lion_rear_paw_${tag}`, 'feline_paw', {
      primary: matStone, claw: matStoneTrim, pad: matPlinthDark
    }, { scale: 0.78 * S });
    rearPaw.position.set(sgn * 0.23 * S, L.plinthTopY - 0.008 * S, -0.05 * S);
    rearPaw.rotation.y = sgn * 0.22;
    lionGroup.add(rearPaw);
  }
  haunchGeo.dispose();

  const frontLegLPts = [
    [0.20 * S, L.plinthTopY + 0.54 * S, 0.17 * S],
    [0.22 * S, L.plinthTopY + 0.32 * S, 0.24 * S],
    [0.21 * S, L.plinthTopY + 0.08 * S, 0.28 * S]
  ];
  const frontLegLGeo = makeTaperedTube(frontLegLPts, [0.105 * S, 0.084 * S, 0.072 * S], 10, 10, { capEnds: true });
  const frontLegL = markNamedPart(makeMesh('lion_foreleg_l', frontLegLGeo, matStone));
  lionGroup.add(frontLegL);
  frontLegLGeo.dispose();

  const frontPawL = makeSculptedPawOrHoof('lion_front_paw_l', 'feline_paw', {
    primary: matStone, claw: matStoneTrim, pad: matPlinthDark
  }, { scale: 0.84 * S });
  frontPawL.position.set(0.21 * S, L.plinthTopY - 0.008 * S, 0.30 * S);
  frontPawL.rotation.y = 0.08;
  lionGroup.add(frontPawL);

  const rightPawY = L.hasBrocadeOrb ? (L.orbY + L.rOrb - 0.025 * S) : (L.plinthTopY - 0.008 * S);
  const rightPawZ = L.hasBrocadeOrb ? L.orbZ : 0.30 * S;
  const frontLegRPts = L.hasBrocadeOrb
    ? [
        [-0.20 * S, L.plinthTopY + 0.54 * S, 0.17 * S],
        [-0.24 * S, L.plinthTopY + 0.44 * S, 0.27 * S],
        [L.orbX, rightPawY + 0.07 * S, rightPawZ - 0.01 * S]
      ]
    : [
        [-0.20 * S, L.plinthTopY + 0.54 * S, 0.17 * S],
        [-0.22 * S, L.plinthTopY + 0.32 * S, 0.24 * S],
        [-0.21 * S, L.plinthTopY + 0.08 * S, 0.28 * S]
      ];
  const frontLegRGeo = makeTaperedTube(frontLegRPts, [0.105 * S, 0.084 * S, 0.072 * S], 10, 10, { capEnds: true });
  const frontLegR = markNamedPart(makeMesh('lion_foreleg_r', frontLegRGeo, matStone));
  lionGroup.add(frontLegR);
  frontLegRGeo.dispose();

  const frontPawR = makeSculptedPawOrHoof('lion_front_paw_r', 'feline_paw', {
    primary: matStone, claw: matStoneTrim, pad: matPlinthDark
  }, { scale: 0.84 * S });
  frontPawR.position.set(L.hasBrocadeOrb ? L.orbX : -0.21 * S, rightPawY, rightPawZ);
  frontPawR.rotation.set(L.hasBrocadeOrb ? 0.24 : 0, -0.08, 0);
  lionGroup.add(frontPawR);

  const scrollPts = [
    [-0.07 * S, -0.04 * S], [0.07 * S, -0.05 * S], [0.09 * S, 0.02 * S],
    [0.03 * S, 0.07 * S], [-0.06 * S, 0.05 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S }));
  for (const sgn of [-1, 1]) {
    const shScroll = makeMesh(`lion_shoulder_scroll_${sgn > 0 ? 'l' : 'r'}`, scrollGeo, matStoneTrim);
    shScroll.position.set(sgn * 0.255 * S, L.plinthTopY + 0.52 * S, 0.14 * S);
    shScroll.rotation.z = sgn * 0.14;
    lionGroup.add(shScroll);
  }
  scrollGeo.dispose();

  if (L.hasBrocadeOrb) {
    const orbBaseGeo = makeLatheProfile([
      [0, 0], [0.13 * S, 0], [0.14 * S, 0.022 * S], [0.10 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const orbBase = makeMesh('lion_orb_cushion', orbBaseGeo, matStoneTrim);
    orbBase.position.set(L.orbX, L.plinthTopY - 0.006 * S, L.orbZ);
    lionGroup.add(orbBase);
    orbBaseGeo.dispose();

    const orbGeo = makeSmoothBlob(L.rOrb, {
      wSeg: 14, hSeg: 12, amp: 0.015, freq: 3.0, seed: 31
    });
    const orbMesh = markNamedPart(makeMesh('lion_brocade_orb', orbGeo, matStoneTrim));
    orbMesh.position.set(L.orbX, L.orbY, L.orbZ);
    lionGroup.add(orbMesh);
    orbGeo.dispose();

    const ribbonGeo = new THREE.TorusGeometry(L.rOrb + 0.008 * S, 0.016 * S, 8, 20);
    const ribA = makeMesh('lion_orb_ribbon_a', ribbonGeo, matBronze);
    ribA.position.set(L.orbX, L.orbY, L.orbZ);
    ribA.rotation.set(0.45, 0.55, 0);
    const ribB = makeMesh('lion_orb_ribbon_b', ribbonGeo, matBronze);
    ribB.position.set(L.orbX, L.orbY, L.orbZ);
    ribB.rotation.set(-0.45, -0.95, Math.PI * 0.5);
    lionGroup.add(ribA, ribB);
    ribbonGeo.dispose();

    const orbGem = makeMesh('lion_orb_front_jewel', new THREE.SphereGeometry(0.036 * S, 10, 8), matJade);
    orbGem.position.set(L.orbX, L.orbY, L.orbZ + L.rOrb - 0.008 * S);
    lionGroup.add(orbGem);
  }

  const collarPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rx = 0.215 * S;
    const rz = 0.205 * S;
    const dipY = Math.cos(a) > 0 ? -0.055 * S * Math.cos(a) : 0.025 * S * (-Math.cos(a));
    collarPts.push([Math.sin(a) * rx, L.plinthTopY + 0.67 * S + dipY, 0.17 * S + Math.cos(a) * rz]);
  }
  const neckCollarGeo = makeTaperedTube(collarPts, 0.028 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.35 });
  const neckCollar = markNamedPart(makeMesh('lion_ceremonial_collar', neckCollarGeo, matSilk));
  lionGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -0.058 * S], [0.044 * S, -0.048 * S], [0.062 * S, -0.012 * S],
    [0.056 * S, 0.032 * S], [0.024 * S, 0.058 * S], [0, 0.062 * S]
  ], 14);
  const bellMesh = markNamedPart(makeMesh('lion_bronze_bell', bellGeo, matBronze));
  bellMesh.position.set(0, L.plinthTopY + 0.56 * S, 0.39 * S);
  lionGroup.add(bellMesh);
  bellGeo.dispose();

  const tasselPts = [
    [0, L.plinthTopY + 0.50 * S, 0.39 * S],
    [0.012 * S, L.plinthTopY + 0.42 * S, 0.40 * S],
    [0.022 * S, L.plinthTopY + 0.34 * S, 0.395 * S]
  ];
  const tasselGeo = makeTaperedTube(tasselPts, [0.020 * S, 0.028 * S, 0.018 * S], 8, 8, { capEnds: true });
  const tasselMesh = makeMesh('lion_collar_tassel', tasselGeo, matSilk);
  lionGroup.add(tasselMesh);
  tasselGeo.dispose();

  const neckPts = [
    [0, L.plinthTopY + 0.62 * S, 0.14 * S],
    [0, L.plinthTopY + 0.74 * S, 0.18 * S],
    [0, L.headY - 0.02 * S, L.headZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.175 * S, 0.165 * S, 0.155 * S], 8, 12, { capEnds: true });
  const neckMesh = makeMesh('lion_neck_column', neckGeo, matStone);
  lionGroup.add(neckMesh);
  neckGeo.dispose();

  const headSpec = {
    headProfile: 'feline',
    headLen: L.headLen,
    craniumW: 0.36 * S,
    craniumH: 0.34 * S,
    snoutW: 0.24 * S,
    snoutH: 0.18 * S,
    snoutDrop: 0.03 * S,
    browRidge: 0.045 * S,
    cheekboneFlare: 0.042 * S
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('lion_sculpted_head', headGeo, matStone));
  headMesh.position.set(0, L.headY, L.headZ - 0.06 * S);
  lionGroup.add(headMesh);
  headGeo.dispose();

  const noseGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.38, scaleY: 0.76, scaleZ: 0.85, seed: 5
  });
  const noseMesh = makeMesh('lion_broad_nose', noseGeo, matStoneTrim);
  noseMesh.position.set(0, L.headY + 0.015 * S, L.headZ + 0.305 * S);
  lionGroup.add(noseMesh);
  noseGeo.dispose();

  const mouthCavGeo = makeRoundedBox(0.175 * S, 0.095 * S, 0.11 * S, 0.024 * S, 1, 2.4);
  const mouthCav = makeMesh('lion_mouth_cavity', mouthCavGeo, matCavity);
  mouthCav.position.set(0, L.headY - 0.075 * S, L.headZ + 0.235 * S);
  lionGroup.add(mouthCav);
  mouthCavGeo.dispose();

  const lowerJawGeo = makeRoundedBox(0.21 * S, 0.068 * S, 0.16 * S, 0.022 * S, 2, 2.4, 0.90);
  const lowerJaw = makeMesh('lion_lower_jaw', lowerJawGeo, matStone);
  lowerJaw.position.set(0, L.headY - 0.132 * S, L.headZ + 0.215 * S);
  lowerJaw.rotation.x = 0.16;
  lionGroup.add(lowerJaw);
  lowerJawGeo.dispose();

  const rPearl = 0.042 * S;
  const mouthPearl = markNamedPart(makeMesh('lion_mouth_pearl', new THREE.SphereGeometry(rPearl, 12, 10), matJade));
  mouthPearl.position.set(0, L.headY - 0.082 * S, L.headZ + 0.258 * S);
  lionGroup.add(mouthPearl);

  const fangGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.012 * S, -0.028 * S], [0, -0.052 * S]
  ], 8);
  for (const sgn of [-1, 1]) {
    const fangTop = makeMesh(`lion_fang_upper_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matStoneTrim);
    fangTop.position.set(sgn * 0.064 * S, L.headY - 0.032 * S, L.headZ + 0.275 * S);
    lionGroup.add(fangTop);

    const fangBot = makeMesh(`lion_fang_lower_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matStoneTrim);
    fangBot.position.set(sgn * 0.052 * S, L.headY - 0.112 * S, L.headZ + 0.268 * S);
    fangBot.rotation.x = Math.PI;
    lionGroup.add(fangBot);
  }
  fangGeo.dispose();

  const rEye = 0.044 * S;
  const eyeSocketGeo = new THREE.TorusGeometry(rEye + 0.012 * S, 0.016 * S, 8, 14);
  const eyeOrbGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const browPts = [
    [-0.075 * S, -0.018 * S], [0.065 * S, -0.025 * S], [0.085 * S, 0.032 * S],
    [0.010 * S, 0.046 * S], [-0.070 * S, 0.022 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ex = sgn * 0.112 * S;
    const ey = L.headY + 0.062 * S;
    const ez = L.headZ + 0.228 * S;

    const rim = makeMesh(`lion_eye_rim_${tag}`, eyeSocketGeo, matStoneTrim);
    rim.position.set(ex, ey, ez - 0.008 * S);
    rim.rotation.y = sgn * 0.36;
    lionGroup.add(rim);

    const eye = makeMesh(`lion_spirit_eye_${tag}`, eyeOrbGeo, matGlow, false);
    eye.position.set(ex, ey, ez);
    lionGroup.add(eye);

    const brow = makeMesh(`lion_flame_brow_${tag}`, browGeo, matStoneTrim);
    brow.position.set(sgn * 0.115 * S, ey + 0.068 * S, ez - 0.004 * S);
    brow.rotation.set(-0.18, sgn * 0.34, sgn * -0.22);
    lionGroup.add(brow);
  }
  eyeSocketGeo.dispose();
  eyeOrbGeo.dispose();
  browGeo.dispose();

  const crownCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.068 * S], [0.048 * S, 0.018 * S], [0.032 * S, -0.048 * S],
    [0, -0.032 * S], [-0.032 * S, -0.048 * S], [-0.048 * S, 0.018 * S]
  ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S }));
  const crownCrest = makeMesh('lion_forehead_crest', crownCrestGeo, matBronze);
  crownCrest.position.set(0, L.headY + 0.155 * S, L.headZ + 0.205 * S);
  crownCrest.rotation.x = -0.32;
  lionGroup.add(crownCrest);
  crownCrestGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.064 * S, 0.026 * S, 2, 2.3));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`lion_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matStoneTrim);
    ear.position.set(sgn * 0.185 * S, L.headY + 0.165 * S, L.headZ + 0.04 * S);
    ear.rotation.set(0.12, sgn * 0.28, sgn * -0.38);
    lionGroup.add(ear);
  }
  earGeo.dispose();

  const rCurl = 0.072 * S;
  const curlGeo = makeLatheProfile([
    [0, -0.038 * S], [rCurl * 0.82, -0.032 * S], [rCurl, 0],
    [rCurl * 0.84, 0.032 * S], [rCurl * 0.42, 0.044 * S], [0, 0.038 * S]
  ], 10);
  const manePlacements = [
    [0, 0.215, 0.08, 0.35, 0],
    [0.115, 0.195, 0.05, 0.25, 0.45],
    [-0.115, 0.195, 0.05, 0.25, -0.45],
    [0.215, 0.095, 0.07, 0.0, 0.85],
    [-0.215, 0.095, 0.07, 0.0, -0.85],
    [0.228, -0.025, 0.08, -0.1, 1.05],
    [-0.228, -0.025, 0.08, -0.1, -1.05],
    [0.185, -0.135, 0.06, -0.25, 0.95],
    [-0.185, -0.135, 0.06, -0.25, -0.95],
    [0, 0.155, -0.11, -0.65, 0],
    [0.125, 0.115, -0.11, -0.45, 0.65],
    [-0.125, 0.115, -0.11, -0.45, -0.65],
    [0, 0.015, -0.165, -1.15, 0],
    [0.135, -0.035, -0.145, -0.95, 0.72],
    [-0.135, -0.035, -0.145, -0.95, -0.72],
    [0, -0.125, -0.145, -1.35, 0]
  ];
  for (let i = 0; i < manePlacements.length; i++) {
    const [mx, my, mz, rx, rz] = manePlacements[i];
    const curl = makeMesh(`lion_mane_curl_${i + 1}`, curlGeo, i % 3 === 0 ? matStoneTrim : matStone);
    curl.position.set(mx * S, L.headY + my * S, L.headZ + mz * S);
    curl.rotation.set(rx + (rand() - 0.5) * 0.08, 0, rz + (rand() - 0.5) * 0.08);
    lionGroup.add(curl);
  }
  curlGeo.dispose();

  const tailPts = [
    [0, L.plinthTopY + 0.18 * S, -0.34 * S],
    [0.03 * S, L.plinthTopY + 0.30 * S, -0.46 * S],
    [-0.02 * S, L.plinthTopY + 0.48 * S, -0.44 * S],
    [0.02 * S, L.plinthTopY + 0.64 * S, -0.32 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.068 * S, 0.056 * S, 0.052 * S, 0.044 * S], 12, 10, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('lion_curled_tail', tailGeo, matStone));
  lionGroup.add(tailMesh);
  tailGeo.dispose();

  const plumeGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 1.05, scaleZ: 0.78, seed: 43
  });
  for (const [pi, px, py, pz] of [
    [1, 0.02 * S, L.plinthTopY + 0.68 * S, -0.32 * S],
    [2, -0.07 * S, L.plinthTopY + 0.61 * S, -0.37 * S],
    [3, 0.09 * S, L.plinthTopY + 0.62 * S, -0.37 * S]
  ]) {
    const plume = makeMesh(`lion_tail_plume_${pi}`, plumeGeo, matStoneTrim);
    plume.position.set(px, py, pz);
    lionGroup.add(plume);
  }
  plumeGeo.dispose();

  if (L.hasSideLantern) {
    const lantX = L.capW * 0.5 - 0.145 * S;
    const lantZ = L.capD * 0.5 - 0.145 * S;
    const lanternGroup = makeGroup('temple_incense_lantern');
    lanternGroup.position.set(lantX, L.plinthTopY - 0.008 * S, lantZ);
    animGroup.add(lanternGroup);

    const postGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.085 * S, 0.032 * S], [0.048 * S, 0.065 * S],
      [0.042 * S, 0.24 * S], [0.086 * S, 0.275 * S], [0.096 * S, 0.305 * S], [0, 0.305 * S]
    ], 10);
    const postMesh = markNamedPart(makeMesh('lantern_stone_post', postGeo, matPlinthDark));
    lanternGroup.add(postMesh);
    postGeo.dispose();

    const chamberH = 0.165 * S;
    const chamberY = 0.305 * S + chamberH * 0.5;
    const coreMesh = markNamedPart(makeMesh('lantern_ember_core', makeRoundedBox(0.095 * S, chamberH - 0.02 * S, 0.095 * S, 0.02 * S, 1, 2.4), matGlow, false));
    coreMesh.position.set(0, chamberY, 0);
    lanternGroup.add(coreMesh);

    const rLantern = 0.068 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * rLantern, 0.295 * S, sz * rLantern],
          [sx * rLantern, 0.305 * S + chamberH + 0.012 * S, sz * rLantern],
          0.014 * S,
          matStoneTrim,
          { parent: lanternGroup, embed: 0.01 * S }
        );
      }
    }

    const roofY = 0.305 * S + chamberH - 0.005 * S;
    const lanternRoof = markNamedPart(makeMesh('lantern_flared_roof', makeFlaredRoof(0.25 * S, 0.115 * S, 0.25 * S, 0.028 * S, 0.028 * S, { ridgeAxis: 'x' }), matStoneTrim));
    lanternRoof.position.set(0, roofY, 0);
    lanternGroup.add(lanternRoof);

    const finialGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.008 * S], [0.024 * S, 0.038 * S], [0.008 * S, 0.068 * S], [0, 0.075 * S]
    ], 8);
    const finial = makeMesh('lantern_lotus_finial', finialGeo, matBronze);
    finial.position.set(0, roofY + 0.105 * S, 0);
    lanternGroup.add(finial);
    finialGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.headY - 0.08 * S, L.headZ + 0.32 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_lion_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lionGroup, {
    name: 'col_lion_statue',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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