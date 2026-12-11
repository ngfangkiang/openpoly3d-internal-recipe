// Asset: ceramic_sake_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Vinyl-chibi glazed Japanese tokkuri ceramic sake bottle with dipped shoulder glaze, mizuhiki cord, fuda tag, and optional ochoko cup on cedar tray.

export const meta = {
  id: 'ceramic_sake_bottle',
  name: 'Ceramic Sake Bottle',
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
  affordances: ['collectible_pickup', 'consumable_beverage', 'customizable_colorway'],
  sceneTags: ['sake', 'tokkuri', 'ceramic', 'bottle', 'japanese', 'food', 'drink', 'pottery', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center-of-mass pickup and hand-carry anchor for the ceramic sake bottle set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_celadon',
      options: ['indigo_celadon', 'vermilion_lacquer', 'black_tenmoku']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasOchokoAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCordAndTag: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Indigo Celadon Tokkuri Set',
      values: {
        colorway: 'indigo_celadon',
        accentColor: '',
        bodyHeight: 0.36,
        hasOchokoAndTray: true,
        hasCordAndTag: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tenmoku Flask',
      values: {
        colorway: 'black_tenmoku',
        accentColor: '',
        bodyHeight: 0.28,
        hasOchokoAndTray: false,
        hasCordAndTag: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Vermilion Banquet Set',
      values: {
        colorway: 'vermilion_lacquer',
        accentColor: '',
        bodyHeight: 0.46,
        hasOchokoAndTray: true,
        hasCordAndTag: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Lantern Izakaya Tenmoku',
      values: {
        colorway: 'black_tenmoku',
        accentColor: '#00E5FF',
        bodyHeight: 0.38,
        hasOchokoAndTray: true,
        hasCordAndTag: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Vermilion Solo Bottle',
      values: {
        colorway: 'vermilion_lacquer',
        accentColor: '#E6B84C',
        bodyHeight: 0.42,
        hasOchokoAndTray: false,
        hasCordAndTag: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ceramic_ochoko_cup_set',
    'lacquer_sushi_platter',
    'steaming_ramen_bowl',
    'bamboo_tea_whisk_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_celadon', 'vermilion_lacquer', 'black_tenmoku'], 'indigo_celadon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.46, 0.36);
  const hasOchokoAndTray = options.hasOchokoAndTray !== undefined ? Boolean(options.hasOchokoAndTray) : true;
  const hasCordAndTag = options.hasCordAndTag !== undefined ? Boolean(options.hasCordAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bodyHeight,
    hasOchokoAndTray,
    hasCordAndTag,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    indigo_celadon: {
      ceramic: '#EFE8D8',
      glaze: '#2B4C7E',
      clay: '#A86E4E',
      wood: '#9C6B3F',
      cork: '#C89E5C',
      cord: '#C93B4B',
      brass: '#D4A24C',
      sake: '#F7EED6',
      glow: '#FF9E2C'
    },
    vermilion_lacquer: {
      ceramic: '#C93B4B',
      glaze: '#343A44',
      clay: '#78523B',
      wood: '#6E4726',
      cork: '#B0854D',
      cord: '#E6B84C',
      brass: '#E6B84C',
      sake: '#FFF4D8',
      glow: '#FFCA3A'
    },
    black_tenmoku: {
      ceramic: '#2B303A',
      glaze: '#8C4A2F',
      clay: '#8A7E72',
      wood: '#855A34',
      cork: '#D4B483',
      cord: '#3B8C5A',
      brass: '#D4A24C',
      sake: '#F3ECD8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_celadon;
  const cordHex = resolveHex(accentColor, pal.cord);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bottleH = bodyHeight * S;
  const rBelly = clamp(bodyHeight * 0.275, 0.078, 0.122, 0.099) * S;
  const rFoot = rBelly * 0.62;
  const rNeck = rBelly * 0.29;
  const rLip = rNeck * 1.38;
  const rCupOuter = 0.048 * S;
  const rCupFoot = 0.028 * S;
  const cupH = 0.068 * S;
  const trayFootH = 0.014 * S;
  const trayWallH = 0.024 * S;
  const trayRecessDepth = 0.011 * S;
  const trayBorder = 0.018 * S;
  const trayW = rBelly * 2 + rCupOuter * 2 + 0.095 * S;
  const trayD = rBelly * 2 + 0.075 * S;
  const trayDeckY = trayFootH + trayWallH - trayRecessDepth;
  const bottleBaseY = hasOchokoAndTray ? trayDeckY - 0.002 * S : 0;
  const bottleX = hasOchokoAndTray ? -(rCupOuter + 0.018 * S) : 0;
  const bottleZ = hasOchokoAndTray ? -0.008 * S : 0;
  const cupX = rBelly + 0.016 * S;
  const cupZ = 0.022 * S;

  const L = strictLayout({
    S,
    bottleH,
    rBelly,
    rFoot,
    rNeck,
    rLip,
    rCupOuter,
    rCupFoot,
    cupH,
    trayFootH,
    trayWallH,
    trayRecessDepth,
    trayBorder,
    trayW,
    trayD,
    trayDeckY,
    bottleBaseY,
    bottleX,
    bottleZ,
    cupX,
    cupZ
  });

  const matCeramic = makeMat('mat_sake_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.24,
    metalness: 0.05,
    clearcoat: 0.45,
    clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_sake_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.68,
    clearcoatRoughness: 0.10
  });
  const matClay = makeMat('mat_sake_clay_foot', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_sake_cedar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03
  });
  const matCork = makeMat('mat_sake_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matCord = makeMat('mat_sake_silk_cord', 'cloth_accent', {
    color: cordHex,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_sake_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matInnerVoid = makeMat('mat_sake_inner_void', 'stone_mineral', {
    color: '#221C18',
    roughness: 0.90,
    metalness: 0.0
  });
  const matSakeLiquid = makeMat('mat_ochoko_sake_liquid', 'organic_skin', {
    color: pal.sake,
    roughness: 0.10,
    metalness: 0.04,
    clearcoat: 0.80,
    clearcoatRoughness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matSealGem = makeMat('mat_sake_seal_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_celadon;
    const cHex = rHex(applied.accentColor, p.cord);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sake_ceramic) matByName.mat_sake_ceramic.color.set(p.ceramic);
    if (matByName.mat_sake_glaze) matByName.mat_sake_glaze.color.set(p.glaze);
    if (matByName.mat_sake_clay_foot) matByName.mat_sake_clay_foot.color.set(p.clay);
    if (matByName.mat_sake_cedar_wood) matByName.mat_sake_cedar_wood.color.set(p.wood);
    if (matByName.mat_sake_cork) matByName.mat_sake_cork.color.set(p.cork);
    if (matByName.mat_sake_silk_cord) matByName.mat_sake_silk_cord.color.set(cHex);
    if (matByName.mat_sake_brass) matByName.mat_sake_brass.color.set(p.brass);
    if (matByName.mat_ochoko_sake_liquid) {
      matByName.mat_ochoko_sake_liquid.color.set(p.sake);
      setDayEmissive(matByName.mat_ochoko_sake_liquid, gHex, 0.0);
      setNightEmissive(matByName.mat_ochoko_sake_liquid, gHex, 0.22);
    }
    if (matByName.mat_sake_seal_gem) {
      matByName.mat_sake_seal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_sake_seal_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_sake_seal_gem, gHex, 1.35);
    }
  });

  const profileKnots = [
    [0.00, L.rFoot],
    [0.08, L.rFoot * 1.04],
    [0.22, L.rBelly * 0.88],
    [0.44, L.rBelly],
    [0.64, L.rBelly * 0.90],
    [0.76, L.rNeck * 1.24],
    [0.84, L.rNeck],
    [0.94, L.rNeck * 1.08],
    [1.00, L.rLip]
  ];

  const evalOuterR = (yVal) => {
    const u = Math.max(0, Math.min(1, yVal / L.bottleH));
    for (let i = 0; i < profileKnots.length - 1; i++) {
      const [u0, r0] = profileKnots[i];
      const [u1, r1] = profileKnots[i + 1];
      if (u >= u0 && u <= u1) {
        const t = (u - u0) / Math.max(1e-5, u1 - u0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rLip;
  };

  const bottleGroup = makeGroup('sake_bottle_group');
  bottleGroup.position.set(L.bottleX, L.bottleBaseY, L.bottleZ);
  animGroup.add(bottleGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.04, L.bottleH * 0.06],
    [L.rFoot * 1.06, L.bottleH * 0.095],
    [0, L.bottleH * 0.095]
  ], 20);
  bottleGroup.add(markNamedPart(makeMesh('sake_foot_ring', footGeo, matClay)));
  footGeo.dispose();

  const bodyPts = [[0, L.bottleH * 0.08]];
  for (let i = 1; i < profileKnots.length; i++) {
    bodyPts.push([profileKnots[i][1], profileKnots[i][0] * L.bottleH]);
  }
  bodyPts.push([L.rLip * 0.72, L.bottleH]);
  bodyPts.push([L.rNeck * 0.68, L.bottleH * 0.88]);
  bodyPts.push([0, L.bottleH * 0.88]);
  const bodyGeo = makeLatheProfile(bodyPts, 22);
  const bodyMesh = markNamedPart(makeMesh('sake_body_ceramic', bodyGeo, matCeramic));
  bottleGroup.add(bodyMesh);
  bodyGeo.dispose();

  const glazeStartY = L.bottleH * 0.62;
  const glazePts = [[0, glazeStartY]];
  for (let k = 0; k <= 8; k++) {
    const y = glazeStartY + (k / 8) * (L.bottleH - glazeStartY);
    glazePts.push([evalOuterR(y) + 0.0028 * S, y]);
  }
  glazePts.push([L.rLip * 0.76, L.bottleH + 0.002 * S]);
  glazePts.push([L.rNeck * 0.72, L.bottleH * 0.92]);
  glazePts.push([0, L.bottleH * 0.92]);
  const glazeGeo = makeLatheProfile(glazePts, 22);
  bottleGroup.add(markNamedPart(makeMesh('sake_glaze_shoulder', glazeGeo, matGlaze)));
  glazeGeo.dispose();

  const dripSpecs = [
    [1, 0.35, 0.13, 0.0085],
    [2, 1.85, 0.17, 0.0095],
    [3, 3.45, 0.12, 0.0080],
    [4, 4.95, 0.15, 0.0090]
  ];
  for (const [di, ang, dropFrac, dripRad] of dripSpecs) {
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const yTop = L.bottleH * 0.65;
    const yBot = L.bottleH * (0.62 - dropFrac);
    const dripPts = [];
    for (let k = 0; k <= 5; k++) {
      const y = yTop - (k / 5) * (yTop - yBot);
      const r = evalOuterR(y) + 0.0022 * S;
      dripPts.push([c * r, y, s * r]);
    }
    const dripGeo = makeTaperedTube(
      dripPts,
      [dripRad * 0.75 * S, dripRad * 0.62 * S, dripRad * 0.85 * S, dripRad * 1.12 * S, dripRad * 0.55 * S],
      8,
      7
    );
    bottleGroup.add(makeMesh(`sake_glaze_drip_${di}`, dripGeo, matGlaze));
    dripGeo.dispose();
  }

  const neckRibGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.96, L.bottleH * 0.825],
    [L.rNeck * 1.18, L.bottleH * 0.835],
    [L.rNeck * 1.18, L.bottleH * 0.855],
    [L.rNeck * 0.96, L.bottleH * 0.865]
  ], 18));
  bottleGroup.add(makeMesh('sake_neck_rib', neckRibGeo, matGlaze));
  neckRibGeo.dispose();

  const lipRimGeo = makeLatheProfile([
    [L.rLip * 0.74, L.bottleH - 0.006 * S],
    [L.rLip * 1.06, L.bottleH - 0.004 * S],
    [L.rLip * 1.08, L.bottleH + 0.006 * S],
    [L.rLip * 0.76, L.bottleH + 0.006 * S]
  ], 20);
  bottleGroup.add(markNamedPart(makeMesh('sake_lip_rim', lipRimGeo, matGlaze)));
  lipRimGeo.dispose();

  const innerVoidGeo = makeLatheProfile([
    [0, L.bottleH * 0.90],
    [L.rNeck * 0.64, L.bottleH * 0.90],
    [L.rLip * 0.70, L.bottleH + 0.001 * S],
    [0, L.bottleH + 0.001 * S]
  ], 14);
  bottleGroup.add(makeMesh('sake_inner_neck_void', innerVoidGeo, matInnerVoid, false));
  innerVoidGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, L.bottleH * 0.91],
    [L.rNeck * 0.62, L.bottleH * 0.91],
    [L.rNeck * 0.84, L.bottleH + 0.032 * S],
    [0, L.bottleH + 0.036 * S]
  ], 14);
  bottleGroup.add(markNamedPart(makeMesh('sake_cork_stopper', corkGeo, matCork)));
  corkGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, L.bottleH + 0.028 * S],
    [L.rNeck * 1.02, L.bottleH + 0.028 * S],
    [L.rNeck * 1.12, L.bottleH + 0.044 * S],
    [L.rNeck * 0.94, L.bottleH + 0.058 * S],
    [0, L.bottleH + 0.062 * S]
  ], 16);
  bottleGroup.add(markNamedPart(makeMesh('sake_stopper_cap', capGeo, matWood)));
  capGeo.dispose();

  const capBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.96, L.bottleH + 0.031 * S],
    [L.rNeck * 1.15, L.bottleH + 0.034 * S],
    [L.rNeck * 1.15, L.bottleH + 0.044 * S],
    [L.rNeck * 0.96, L.bottleH + 0.047 * S]
  ], 16));
  bottleGroup.add(makeMesh('sake_stopper_brass_band', capBandGeo, matBrass));
  capBandGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const sealGem = markNamedPart(makeMesh('sake_stopper_spirit_gem', sealGemGeo, matSealGem, false));
  sealGem.position.set(0, L.bottleH + 0.068 * S, 0);
  bottleGroup.add(sealGem);
  sealGemGeo.dispose();

  const frontMedallionY = L.bottleH * 0.44;
  const frontMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.005 * S],
    [0.023 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 16));
  const frontMedallion = markNamedPart(makeMesh('sake_front_medallion', frontMedallionGeo, matBrass));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, frontMedallionY, evalOuterR(frontMedallionY) - 0.002 * S);
  bottleGroup.add(frontMedallion);
  frontMedallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sake_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B4C7E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.68);
    ctx2d.lineTo(w * 0.50, h * 0.30);
    ctx2d.lineTo(w * 0.76, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.41, h * 0.44);
    ctx2d.lineTo(w * 0.50, h * 0.30);
    ctx2d.lineTo(w * 0.59, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAKE', w * 0.5, h * 0.78, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });
  mountSurfaceDecal('sake_front_crest_decal', frontMedallion, matCrestDecal, [0.042 * S, 0.042 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: bottleGroup
  });

  const backMarkY = L.bottleH * 0.22;
  const backMarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const backMark = makeMesh('sake_back_kiln_stamp', backMarkGeo, matClay);
  backMark.position.set(0, backMarkY, -(evalOuterR(backMarkY) + 0.001 * S));
  backMark.rotation.z = (rand() - 0.5) * 0.08;
  bottleGroup.add(backMark);
  backMarkGeo.dispose();

  if (hasCordAndTag) {
    const cordWrapGeo = wrapRibbonOnSurface(
      (y) => evalOuterR(y) + 0.0035 * S,
      L.bottleH * 0.805,
      L.bottleH * 0.875,
      { turns: 2.5, samples: 40, thickness: 0.0045 * S, width: 0.0065 * S, embed: 0.001 * S, profile: 'round' }
    );
    bottleGroup.add(markNamedPart(makeMesh('sake_neck_cord_wrap', cordWrapGeo, matCord)));
    cordWrapGeo.dispose();

    const knotY = L.bottleH * 0.835;
    const knotZ = evalOuterR(knotY) + 0.008 * S;
    const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85, seed: 11 });
    const knotMesh = makeMesh('sake_cord_knot', knotGeo, matCord);
    knotMesh.position.set(0, knotY, knotZ);
    bottleGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const loopPts = [
        [0, knotY, knotZ],
        [sx * 0.018 * S, knotY + 0.012 * S, knotZ + 0.008 * S],
        [sx * 0.028 * S, knotY - 0.002 * S, knotZ + 0.004 * S],
        [sx * 0.014 * S, knotY - 0.010 * S, knotZ + 0.002 * S],
        [0, knotY, knotZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 10, 6);
      bottleGroup.add(makeMesh(`sake_cord_bow_${sideTag}`, loopGeo, matCord));
      loopGeo.dispose();
    }

    const tagAz = -0.68;
    const sAz = Math.sin(tagAz);
    const cAz = Math.cos(tagAz);
    const tagYTop = L.bottleH * 0.72;
    const tagYBot = L.bottleH * 0.48;
    let maxTagSpanR = 0;
    for (let k = 0; k <= 6; k++) {
      const ySample = tagYBot + (k / 6) * (tagYTop - tagYBot);
      maxTagSpanR = Math.max(maxTagSpanR, evalOuterR(ySample));
    }
    const tagRadius = maxTagSpanR + 0.011 * S;
    const tagCenterY = (tagYTop + tagYBot) * 0.5;

    const cordStringPts = [
      [0, knotY, knotZ],
      [sAz * (L.rNeck + 0.016 * S), L.bottleH * 0.78, cAz * (L.rNeck + 0.016 * S)],
      [sAz * tagRadius, tagYTop + 0.006 * S, cAz * tagRadius]
    ];
    const cordStringGeo = makeTaperedTube(cordStringPts, 0.0032 * S, 10, 6);
    bottleGroup.add(makeMesh('sake_tag_string', cordStringGeo, matCord));
    cordStringGeo.dispose();

    const tagGroup = makeGroup('sake_wooden_tag_group');
    tagGroup.position.set(sAz * tagRadius, tagCenterY, cAz * tagRadius);
    tagGroup.rotation.set(0, tagAz, 0.06);
    bottleGroup.add(tagGroup);

    const tagW = 0.036 * S;
    const tagH = 0.072 * S;
    const tagGeo = makeRoundedBox(tagW, tagH, 0.008 * S, 0.003 * S, 1, 2.3);
    const tagMesh = markNamedPart(makeMesh('sake_fuda_tag', tagGeo, matWood));
    tagGroup.add(tagMesh);
    tagGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 10);
    const eyeletMesh = makeMesh('sake_tag_eyelet', eyeletGeo, matBrass);
    eyeletMesh.position.set(0, tagH * 0.44, 0);
    tagGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_sake_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5E8CE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B2420';
      ctx2d.font = 'bold 40px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('JUN', w * 0.5, h * 0.34, w * 0.72);
      ctx2d.fillText('MAI', w * 0.5, h * 0.62, w * 0.72);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.38, h * 0.76, w * 0.24, h * 0.12);
    }, { width: 128, height: 256, roughness: 0.66, metalness: 0.02 });
    mountSurfaceDecal('sake_fuda_tag_decal', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0022 * S,
      parent: tagGroup
    });
  }

  if (hasOchokoAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayWallH, L.trayD, L.trayBorder, L.trayRecessDepth, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('sake_serving_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayWallH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = makeRoundedBox(0.028 * S, L.trayFootH + 0.004 * S, 0.028 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tf = makeMesh(`sake_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matWood);
        tf.position.set(sx * (L.trayW * 0.5 - 0.028 * S), (L.trayFootH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.028 * S));
        animGroup.add(tf);
      }
    }
    trayFootGeo.dispose();

    const cupGroup = makeGroup('ochoko_cup_group');
    cupGroup.position.set(L.cupX, L.trayDeckY - 0.002 * S, L.cupZ);
    animGroup.add(cupGroup);

    const cupFootGeo = makeLatheProfile([
      [0, 0],
      [L.rCupFoot, 0],
      [L.rCupFoot * 1.06, L.cupH * 0.16],
      [0, L.cupH * 0.16]
    ], 16);
    cupGroup.add(makeMesh('ochoko_foot_ring', cupFootGeo, matClay));
    cupFootGeo.dispose();

    const cupBodyGeo = makeLatheProfile([
      [0, L.cupH * 0.14],
      [L.rCupFoot * 1.04, L.cupH * 0.14],
      [L.rCupOuter * 0.86, L.cupH * 0.45],
      [L.rCupOuter, L.cupH * 0.96],
      [L.rCupOuter * 0.96, L.cupH],
      [L.rCupOuter * 0.84, L.cupH],
      [L.rCupOuter * 0.72, L.cupH * 0.42],
      [L.rCupFoot * 0.66, L.cupH * 0.24],
      [0, L.cupH * 0.24]
    ], 18);
    cupGroup.add(markNamedPart(makeMesh('ochoko_cup_body', cupBodyGeo, matCeramic)));
    cupBodyGeo.dispose();

    const cupRimGeo = makeLatheProfile([
      [L.rCupOuter * 0.83, L.cupH * 0.84],
      [L.rCupOuter * 1.03, L.cupH * 0.84],
      [L.rCupOuter * 1.04, L.cupH + 0.002 * S],
      [L.rCupOuter * 0.82, L.cupH + 0.002 * S]
    ], 18);
    cupGroup.add(makeMesh('ochoko_rim_glaze', cupRimGeo, matGlaze));
    cupRimGeo.dispose();

    const sakePoolY = L.cupH * 0.76;
    const sakePoolGeo = makeLatheProfile([
      [0, L.cupH * 0.28],
      [L.rCupFoot * 0.62, L.cupH * 0.28],
      [L.rCupOuter * 0.78, sakePoolY],
      [0, sakePoolY - 0.003 * S]
    ], 16);
    cupGroup.add(markNamedPart(makeMesh('ochoko_sake_liquid', sakePoolGeo, matSakeLiquid, false)));
    sakePoolGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bottleBaseY + L.bottleH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(bottleGroup, {
    name: 'col_sake_bottle',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  if (hasOchokoAndTray) {
    addAutoCollider(animGroup, {
      name: 'col_sake_tray_set',
      type: 'box',
      parentNode: animGroup,
      layer: 'pickup'
    });
  }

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