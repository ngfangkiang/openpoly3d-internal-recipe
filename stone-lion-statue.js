// Asset: stone_lion_statue | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Imperial Guardian Stone Lion (Shishi) on a carved Sumeru pedestal with optional brocade orb, silk collar, and tripod brazier.
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stone_lion_statue',
  name: 'Imperial Stone Lion Statue',
  pack: 'ancient_china',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_guardian', 'night_glow', 'customizable_colorway'],
  sceneTags: ['ancient_china', 'stone', 'lion', 'statue', 'guardian', 'shishi', 'temple', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach at the pedestal base for incense altars or ceremonial offerings',
    roof_mount: 'Top crown anchor on the guardian lion head for snow caps, talismans, or aura VFX',
    paw_relic_slot: 'Pedestal deck anchor beneath the right front paw for brocade orbs or guardian relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_imperial',
      options: ['granite_imperial', 'jade_celadon', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.48,
      max: 1.12,
      step: 0.08
    },
    hasBrocadeBallAndRibbon: {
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
      label: 'Imperial Gate Lion',
      values: {
        colorway: 'granite_imperial',
        accentColor: '',
        pedestalHeight: 0.78,
        hasBrocadeBallAndRibbon: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Shrine Courtyard Cub',
      values: {
        colorway: 'sandstone_relic',
        accentColor: '',
        pedestalHeight: 0.48,
        hasBrocadeBallAndRibbon: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Palace Citadel Guardian',
      values: {
        colorway: 'granite_imperial',
        accentColor: '',
        pedestalHeight: 1.12,
        hasBrocadeBallAndRibbon: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Spirit-Lit Jade Lion',
      values: {
        colorway: 'jade_celadon',
        accentColor: '#00E5FF',
        pedestalHeight: 0.86,
        hasBrocadeBallAndRibbon: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Weathered Temple Monolith',
      values: {
        colorway: 'sandstone_relic',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.96,
        hasBrocadeBallAndRibbon: false,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'imperial_stone_archway',
    'temple_bronze_incense_burner',
    'palace_red_lantern_post',
    'carved_dragon_stair_rail'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeCreatureHeadLoft, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_imperial', 'jade_celadon', 'sandstone_relic'], 'granite_imperial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.48, 1.12, 0.78);
  const hasBrocadeBallAndRibbon = options.hasBrocadeBallAndRibbon !== undefined ? Boolean(options.hasBrocadeBallAndRibbon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasBrocadeBallAndRibbon, nightMode, scale: scaleVal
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
    granite_imperial: {
      stone: '#878E98',
      stoneDark: '#5A626E',
      brass: '#D4A24C',
      silk: '#C93B4B',
      glow: '#FF9E2C',
      motifBg: '#464D57'
    },
    jade_celadon: {
      stone: '#7AA899',
      stoneDark: '#4D7368',
      brass: '#DFB65C',
      silk: '#B8424D',
      glow: '#00E5FF',
      motifBg: '#39574E'
    },
    sandstone_relic: {
      stone: '#BCA27E',
      stoneDark: '#8C7456',
      brass: '#C99442',
      silk: '#A84434',
      glow: '#FF9E2C',
      motifBg: '#6B5740'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_imperial;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const footH = Math.max(0.11 * S, pedH * 0.17);
  const moldingH = Math.max(0.08 * S, pedH * 0.13);
  const capH = Math.max(0.10 * S, pedH * 0.15);
  const waistH = Math.max(0.16 * S, pedH - footH - moldingH * 2 - capH + 0.04 * S);
  const waistBotY = footH + moldingH - 0.02 * S;
  const waistTopY = waistBotY + waistH;
  const capBotY = waistTopY + moldingH - 0.02 * S;
  const pedTopY = capBotY + capH;

  const L = strictLayout({
    S,
    pedH,
    footH,
    moldingH,
    capH,
    waistH,
    waistBotY,
    waistTopY,
    capBotY,
    pedTopY,
    pedW: 1.04 * S,
    pedD: 1.18 * S,
    waistW: 0.78 * S,
    waistD: 0.90 * S,
    capW: 0.94 * S,
    capD: 1.08 * S,
    rBall: 0.132 * S,
    rEye: 0.042 * S,
    rBrazier: 0.095 * S,
    headY: pedTopY + 0.74 * S,
    headZ: 0.15 * S
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_lion_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm',
    aoBottom: 0.62
  });
  const matStoneDark = makeMat('mat_lion_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm',
    aoBottom: 0.58
  });
  const matBrass = makeMat('mat_lion_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilk = makeMat('mat_lion_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'cloth_fold'
  });
  const matEyeCore = makeMat('mat_lion_eye_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matReliefDecal = makeCanvasDecal('mat_lion_relief_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.motifBg,
      primaryColor: pal.brass,
      accentColor: pal.stone
    });
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_imperial;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lion_stone) matByName.mat_lion_stone.color.set(p.stone);
    if (matByName.mat_lion_stone_dark) matByName.mat_lion_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_lion_brass) matByName.mat_lion_brass.color.set(p.brass);
    if (matByName.mat_lion_silk) matByName.mat_lion_silk.color.set(p.silk);
    if (matByName.mat_lion_eye_core) {
      matByName.mat_lion_eye_core.color.set(gHex);
      setDayEmissive(matByName.mat_lion_eye_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lion_eye_core, gHex, 1.40);
    }
  });

  // ---- 1. Carved Sumeru Pedestal ----
  const pedestalGroup = makeGroup('pedestal_group');
  animGroup.add(pedestalGroup);

  const footSlab = markNamedPart(makeMesh(
    'pedestal_foot_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.footH, L.pedD, 0.032 * S, 2, smoothVal)),
    matStoneDark
  ));
  footSlab.position.set(0, L.footH * 0.5, 0);
  pedestalGroup.add(footSlab);

  const lowerLotus = makeMesh(
    'pedestal_lotus_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.09 * S, L.moldingH, L.pedD - 0.09 * S, 0.028 * S, 2, smoothVal, 0.88)),
    matStone
  );
  lowerLotus.position.set(0, L.footH + L.moldingH * 0.5 - 0.01 * S, 0);
  pedestalGroup.add(lowerLotus);

  const waistCore = markNamedPart(makeMesh(
    'pedestal_waist_core',
    makeRoundedBox(L.waistW, L.waistH, L.waistD, 0.026 * S, 2, smoothVal, 0.97),
    matStoneDark
  ));
  waistCore.position.set(0, L.waistBotY + L.waistH * 0.5, 0);
  pedestalGroup.add(waistCore);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.waistH + 0.012 * S, 0.088 * S, 0.018 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
      pilaster.position.set(
        sx * (L.waistW * 0.5 - 0.022 * S),
        L.waistBotY + L.waistH * 0.5,
        sz * (L.waistD * 0.5 - 0.022 * S)
      );
      pedestalGroup.add(pilaster);
    }
  }
  pilasterGeo.dispose();

  const panelW = L.waistW * 0.58;
  const panelH = Math.min(L.waistH * 0.70, 0.30 * S);
  const reliefFrameGeo = makeRecessedPanel(panelW, panelH, 0.056 * S, 0.032 * S, 0.028 * S, 0.010 * S);
  for (const [tag, sz, rotY] of [['front', 1, 0], ['back', -1, Math.PI]]) {
    const rFrame = makeMesh(`pedestal_relief_${tag}`, reliefFrameGeo, matStone);
    rFrame.position.set(0, L.waistBotY + L.waistH * 0.5, sz * (L.waistD * 0.5 + 0.008 * S));
    rFrame.rotation.y = rotY;
    pedestalGroup.add(rFrame);

    const decalSize = Math.min(panelW - 0.075 * S, panelH - 0.075 * S);
    mountSurfaceDecal(`pedestal_motif_${tag}`, rFrame, matReliefDecal, [decalSize, decalSize], {
      face: sz > 0 ? '+z' : '-z',
      insideRecess: true,
      recessDepth: 0.028 * S,
      surfaceOffset: 0.0045 * S,
      parent: pedestalGroup
    });
  }
  reliefFrameGeo.dispose();

  const upperLotus = makeMesh(
    'pedestal_lotus_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.14 * S, L.moldingH, L.pedD - 0.14 * S, 0.028 * S, 2, smoothVal, 1.12)),
    matStone
  );
  upperLotus.position.set(0, L.waistTopY + L.moldingH * 0.5 - 0.01 * S, 0);
  pedestalGroup.add(upperLotus);

  const capPlinth = markNamedPart(makeMesh(
    'pedestal_cap_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.030 * S, 2, smoothVal)),
    matStoneDark
  ));
  capPlinth.position.set(0, L.capBotY + L.capH * 0.5, 0);
  pedestalGroup.add(capPlinth);

  const studGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`pedestal_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(
        sx * (L.capW * 0.5 - 0.028 * S),
        L.capBotY + L.capH * 0.55,
        sz * (L.capD * 0.5 - 0.028 * S)
      );
      pedestalGroup.add(stud);
    }
  }
  studGeo.dispose();

  // ---- 2. Seated Guardian Stone Lion Body ----
  const lionGroup = makeGroup('lion_statue_group');
  animGroup.add(lionGroup);

  const torsoGeo = makeImplicitBlob([
    { pos: [0, 0.23 * S, -0.17 * S], rx: 0.27 * S, ry: 0.24 * S, rz: 0.27 * S, k: 0.12 * S },
    { pos: [0, 0.44 * S, 0.07 * S], rx: 0.25 * S, ry: 0.26 * S, rz: 0.24 * S, k: 0.14 * S },
    { type: 'muscle_bundle', a: [0, 0.24 * S, -0.15 * S], b: [0, 0.45 * S, 0.08 * S], r0: 0.21 * S, r1: 0.22 * S, bulge: 0.04 * S },
    { pos: [0.21 * S, 0.19 * S, -0.13 * S], rx: 0.14 * S, ry: 0.19 * S, rz: 0.21 * S, k: 0.09 * S },
    { pos: [-0.21 * S, 0.19 * S, -0.13 * S], rx: 0.14 * S, ry: 0.19 * S, rz: 0.21 * S, k: 0.09 * S },
    { pos: [0, 0.58 * S, 0.12 * S], rx: 0.17 * S, ry: 0.16 * S, rz: 0.16 * S, k: 0.09 * S }
  ], { resolution: 26, blend: 0.10 * S, noiseAmp: 0.008 * S, noiseFreq: 4.5, seed: 19 });
  const torsoMesh = markNamedPart(makeMesh('lion_torso_body', torsoGeo, matStone));
  torsoMesh.position.set(0, L.pedTopY - 0.016 * S, -0.02 * S);
  lionGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestRuff = makeMesh(
    'lion_chest_ruff',
    makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.15, scaleY: 1.25, scaleZ: 0.62, seed: 31 }),
    matStoneDark
  );
  chestRuff.position.set(0, L.pedTopY + 0.40 * S, 0.23 * S);
  lionGroup.add(chestRuff);

  // Rear paws & carved toe knuckles
  const pawBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.20 * S, 0.036 * S, 2, 2.3));
  const toeGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 0.85, scaleZ: 1.35, seed: 11 });
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rPaw = makeMesh(`lion_rear_paw_${sideTag}`, pawBaseGeo, matStone);
    rPaw.position.set(sx * 0.23 * S, L.pedTopY + 0.042 * S, -0.02 * S);
    rPaw.rotation.y = sx * 0.16;
    lionGroup.add(rPaw);

    for (const [ti, dx] of [[-1, -0.046], [0, 0], [1, 0.046]]) {
      const toe = makeMesh(`lion_rear_toe_${sideTag}_${ti + 2}`, toeGeo, matStoneDark);
      toe.position.set(sx * 0.23 * S + dx * S, L.pedTopY + 0.036 * S, 0.072 * S);
      lionGroup.add(toe);
    }
  }

  // Left foreleg (always planted flat on pedestal)
  const forelegLGeo = makeTaperedTube(
    [
      [0.19 * S, L.pedTopY + 0.48 * S, 0.12 * S],
      [0.18 * S, L.pedTopY + 0.28 * S, 0.20 * S],
      [0.17 * S, L.pedTopY + 0.07 * S, 0.25 * S]
    ],
    [0.105 * S, 0.088 * S, 0.076 * S],
    10,
    10
  );
  const forelegL = markNamedPart(makeMesh('lion_foreleg_l', forelegLGeo, matStone));
  lionGroup.add(forelegL);
  forelegLGeo.dispose();

  const frontPawL = markNamedPart(makeMesh('lion_front_paw_l', pawBaseGeo, matStone));
  frontPawL.position.set(0.17 * S, L.pedTopY + 0.042 * S, 0.27 * S);
  lionGroup.add(frontPawL);
  for (const [ti, dx] of [[-1, -0.046], [0, 0], [1, 0.046]]) {
    const toe = makeMesh(`lion_front_toe_l_${ti + 2}`, toeGeo, matStoneDark);
    toe.position.set(0.17 * S + dx * S, L.pedTopY + 0.036 * S, 0.365 * S);
    lionGroup.add(toe);
  }

  // Right foreleg (raised onto brocade ball when active, otherwise planted)
  if (hasBrocadeBallAndRibbon) {
    const ballPos = [-0.17 * S, L.pedTopY + L.rBall - 0.012 * S, 0.27 * S];
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 12, amp: 0.03, freq: 4.0, seed: 42 });
    const brocadeBall = markNamedPart(makeMesh('lion_brocade_ball', ballGeo, matStone));
    brocadeBall.position.set(ballPos[0], ballPos[1], ballPos[2]);
    lionGroup.add(brocadeBall);
    ballGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBall * 0.99, 0.013 * S, 8, 20);
    for (const [bi, rx, ry] of [[1, 0, 0], [2, Math.PI * 0.5, 0], [3, 0, Math.PI * 0.5]]) {
      const band = makeMesh(`brocade_ball_band_${bi}`, bandGeo, matBrass);
      band.position.set(ballPos[0], ballPos[1], ballPos[2]);
      band.rotation.set(rx, ry, 0);
      lionGroup.add(band);
    }
    bandGeo.dispose();

    const forelegRGeo = makeTaperedTube(
      [
        [-0.19 * S, L.pedTopY + 0.48 * S, 0.12 * S],
        [-0.18 * S, L.pedTopY + 0.38 * S, 0.22 * S],
        [-0.17 * S, L.pedTopY + L.rBall * 2.0 + 0.015 * S, 0.25 * S]
      ],
      [0.105 * S, 0.088 * S, 0.076 * S],
      10,
      10
    );
    const forelegR = markNamedPart(makeMesh('lion_foreleg_r', forelegRGeo, matStone));
    lionGroup.add(forelegR);
    forelegRGeo.dispose();

    const frontPawR = markNamedPart(makeMesh('lion_front_paw_r', pawBaseGeo, matStone));
    frontPawR.position.set(-0.17 * S, L.pedTopY + L.rBall * 2.0 + 0.008 * S, 0.275 * S);
    frontPawR.rotation.x = 0.24;
    lionGroup.add(frontPawR);
    for (const [ti, dx] of [[-1, -0.046], [0, 0], [1, 0.046]]) {
      const toe = makeMesh(`lion_front_toe_r_${ti + 2}`, toeGeo, matStoneDark);
      toe.position.set(-0.17 * S + dx * S, L.pedTopY + L.rBall * 2.0 - 0.012 * S, 0.365 * S);
      lionGroup.add(toe);
    }
  } else {
    const forelegRGeo = makeTaperedTube(
      [
        [-0.19 * S, L.pedTopY + 0.48 * S, 0.12 * S],
        [-0.18 * S, L.pedTopY + 0.28 * S, 0.20 * S],
        [-0.17 * S, L.pedTopY + 0.07 * S, 0.25 * S]
      ],
      [0.105 * S, 0.088 * S, 0.076 * S],
      10,
      10
    );
    const forelegR = markNamedPart(makeMesh('lion_foreleg_r', forelegRGeo, matStone));
    lionGroup.add(forelegR);
    forelegRGeo.dispose();

    const frontPawR = markNamedPart(makeMesh('lion_front_paw_r', pawBaseGeo, matStone));
    frontPawR.position.set(-0.17 * S, L.pedTopY + 0.042 * S, 0.27 * S);
    lionGroup.add(frontPawR);
    for (const [ti, dx] of [[-1, -0.046], [0, 0], [1, 0.046]]) {
      const toe = makeMesh(`lion_front_toe_r_${ti + 2}`, toeGeo, matStoneDark);
      toe.position.set(-0.17 * S + dx * S, L.pedTopY + 0.036 * S, 0.365 * S);
      lionGroup.add(toe);
    }
  }
  pawBaseGeo.dispose();
  toeGeo.dispose();

  // ---- 3. Hero Sculpted Lion Head, Roaring Jaw & Scrolled Mane Curls ----
  const headGeo = makeCreatureHeadLoft({
    headProfile: 'feline',
    headLen: 0.44 * S,
    craniumW: 0.36 * S,
    craniumH: 0.34 * S,
    snoutW: 0.24 * S,
    snoutH: 0.17 * S,
    snoutDrop: 0.02 * S,
    browRidge: 0.046 * S,
    cheekboneFlare: 0.044 * S,
    tubularSeg: 14,
    radialSeg: 16
  });
  const headMesh = markNamedPart(makeMesh('lion_head_cranium', headGeo, matStone));
  headMesh.position.set(0, L.headY, L.headZ - 0.06 * S);
  lionGroup.add(headMesh);
  headGeo.dispose();

  const noseBoss = makeMesh(
    'lion_nose_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.095 * S, 0.115 * S, 0.032 * S, 2, 2.25)),
    matStoneDark
  );
  noseBoss.position.set(0, L.headY - 0.015 * S, L.headZ + 0.245 * S);
  lionGroup.add(noseBoss);

  const lowerJaw = markNamedPart(makeMesh(
    'lion_lower_jaw',
    bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.088 * S, 0.19 * S, 0.028 * S, 2, 2.3)),
    matStone
  ));
  lowerJaw.position.set(0, L.headY - 0.128 * S, L.headZ + 0.165 * S);
  lowerJaw.rotation.x = 0.26;
  lionGroup.add(lowerJaw);

  const mouthPearl = makeMesh('lion_mouth_pearl', new THREE.SphereGeometry(0.038 * S, 10, 8), matStoneDark);
  mouthPearl.position.set(0, L.headY - 0.085 * S, L.headZ + 0.185 * S);
  lionGroup.add(mouthPearl);

  const fangGeo = new THREE.ConeGeometry(0.016 * S, 0.052 * S, 6);
  for (const sx of [-1, 1]) {
    const upperFang = makeMesh(`lion_fang_up_${sx > 0 ? 'l' : 'r'}`, fangGeo, matStoneDark);
    upperFang.position.set(sx * 0.064 * S, L.headY - 0.072 * S, L.headZ + 0.232 * S);
    upperFang.rotation.x = Math.PI;
    lionGroup.add(upperFang);

    const lowerFang = makeMesh(`lion_fang_low_${sx > 0 ? 'l' : 'r'}`, fangGeo, matStoneDark);
    lowerFang.position.set(sx * 0.054 * S, L.headY - 0.102 * S, L.headZ + 0.222 * S);
    lionGroup.add(lowerFang);
  }
  fangGeo.dispose();

  const eyeRimGeo = new THREE.TorusGeometry(L.rEye * 1.15, 0.014 * S, 8, 16);
  const eyeBallGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, 0.070 * S, 0.024 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyePos = [sx * 0.105 * S, L.headY + 0.045 * S, L.headZ + 0.168 * S];

    const eyeBall = makeMesh(`lion_eye_${tag}`, eyeBallGeo, matEyeCore, false);
    eyeBall.position.set(eyePos[0], eyePos[1], eyePos[2]);
    lionGroup.add(eyeBall);

    const eyeRim = makeMesh(`lion_eye_rim_${tag}`, eyeRimGeo, matStoneDark);
    eyeRim.position.set(eyePos[0], eyePos[1], eyePos[2] + 0.008 * S);
    eyeRim.rotation.y = sx * 0.34;
    lionGroup.add(eyeRim);

    const browGeo = makeTaperedTube(
      [
        [sx * 0.032 * S, L.headY + 0.088 * S, L.headZ + 0.205 * S],
        [sx * 0.112 * S, L.headY + 0.118 * S, L.headZ + 0.185 * S],
        [sx * 0.178 * S, L.headY + 0.095 * S, L.headZ + 0.122 * S]
      ],
      [0.022 * S, 0.030 * S, 0.018 * S],
      8,
      8
    );
    const brow = makeMesh(`lion_brow_${tag}`, browGeo, matStoneDark);
    lionGroup.add(brow);
    browGeo.dispose();

    const ear = makeMesh(`lion_ear_${tag}`, earGeo, matStone);
    ear.position.set(sx * 0.195 * S, L.headY + 0.145 * S, L.headZ - 0.015 * S);
    ear.rotation.set(-0.18, sx * 0.28, -sx * 0.52);
    lionGroup.add(ear);
  }
  eyeRimGeo.dispose();
  eyeBallGeo.dispose();
  earGeo.dispose();

  // Iconic Imperial Scrolled Mane Curls (front halo + back crown/nape for 4-view richness)
  const curlGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 4.2, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.85, seed: 77 });
  const manePositions = [
    [0, L.headY + 0.195 * S, L.headZ + 0.04 * S],
    [0.115 * S, L.headY + 0.175 * S, L.headZ + 0.05 * S],
    [-0.115 * S, L.headY + 0.175 * S, L.headZ + 0.05 * S],
    [0.205 * S, L.headY + 0.085 * S, L.headZ + 0.055 * S],
    [-0.205 * S, L.headY + 0.085 * S, L.headZ + 0.055 * S],
    [0.215 * S, L.headY - 0.025 * S, L.headZ + 0.045 * S],
    [-0.215 * S, L.headY - 0.025 * S, L.headZ + 0.045 * S],
    [0.165 * S, L.headY - 0.115 * S, L.headZ + 0.040 * S],
    [-0.165 * S, L.headY - 0.115 * S, L.headZ + 0.040 * S],
    // Back crown & nape curls (back-3/4 and top-down hero polish)
    [0, L.headY + 0.165 * S, L.headZ - 0.095 * S],
    [0.115 * S, L.headY + 0.115 * S, L.headZ - 0.115 * S],
    [-0.115 * S, L.headY + 0.115 * S, L.headZ - 0.115 * S],
    [0, L.headY + 0.045 * S, L.headZ - 0.155 * S],
    [0.115 * S, L.headY - 0.035 * S, L.headZ - 0.135 * S],
    [-0.115 * S, L.headY - 0.035 * S, L.headZ - 0.135 * S]
  ];
  for (const [ci, cp] of manePositions.entries()) {
    const curl = makeMesh(`lion_mane_curl_${ci + 1}`, curlGeo, ci % 2 === 0 ? matStone : matStoneDark);
    curl.position.set(cp[0], cp[1], cp[2]);
    curl.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25);
    lionGroup.add(curl);
  }
  curlGeo.dispose();

  // ---- 4. Sweeping Dorsal Flame Tail (Back-3/4 Signature) ----
  const tailGeo = makeTaperedTube(
    [
      [0, L.pedTopY + 0.15 * S, -0.34 * S],
      [0, L.pedTopY + 0.26 * S, -0.42 * S],
      [0, L.pedTopY + 0.44 * S, -0.37 * S],
      [0, L.pedTopY + 0.56 * S, -0.26 * S]
    ],
    [0.068 * S, 0.056 * S, 0.048 * S, 0.042 * S],
    12,
    10
  );
  const tailMesh = markNamedPart(makeMesh('lion_tail_sweep', tailGeo, matStone));
  lionGroup.add(tailMesh);
  tailGeo.dispose();

  const tailTuftGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.35, scaleY: 1.05, scaleZ: 0.72, seed: 53 });
  const tailTuft = makeMesh('lion_tail_tuft', tailTuftGeo, matStoneDark);
  tailTuft.position.set(0, L.pedTopY + 0.56 * S, -0.24 * S);
  lionGroup.add(tailTuft);
  tailTuftGeo.dispose();

  // ---- 5. Ceremonial Collar, Brass Bell & Asymmetric Tripod Brazier ----
  if (hasBrocadeBallAndRibbon) {
    const collarGeo = new THREE.TorusGeometry(0.195 * S, 0.032 * S, 10, 20);
    const collar = markNamedPart(makeMesh('lion_silk_collar', collarGeo, matSilk));
    collar.position.set(0, L.pedTopY + 0.565 * S, 0.11 * S);
    collar.rotation.x = Math.PI * 0.5 + 0.28;
    lionGroup.add(collar);
    collarGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, 0.055 * S],
      [0.022 * S, 0.048 * S],
      [0.046 * S, 0.015 * S],
      [0.042 * S, -0.032 * S],
      [0.020 * S, -0.052 * S],
      [0, -0.055 * S]
    ], 14);
    const bell = markNamedPart(makeMesh('lion_collar_bell', bellGeo, matBrass));
    bell.position.set(0, L.pedTopY + 0.495 * S, 0.295 * S);
    lionGroup.add(bell);
    bellGeo.dispose();

    const ribbonTailGeo = makeTaperedTube(
      [
        [0.14 * S, L.pedTopY + 0.54 * S, 0.20 * S],
        [0.24 * S, L.pedTopY + 0.44 * S, 0.19 * S],
        [0.27 * S, L.pedTopY + 0.28 * S, 0.13 * S]
      ],
      [0.030 * S, 0.036 * S, 0.024 * S],
      10,
      8,
      { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }
    );
    const ribbonTail = makeMesh('lion_ribbon_tail', ribbonTailGeo, matSilk);
    lionGroup.add(ribbonTail);
    ribbonTailGeo.dispose();

    // Asymmetric bronze tripod incense brazier clamped strictly inside front-left pedestal cap
    const brazierX = L.capW * 0.5 - L.rBrazier - 0.035 * S;
    const brazierZ = L.capD * 0.5 - L.rBrazier - 0.035 * S;
    const brazierGeo = makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.65, 0],
      [L.rBrazier * 0.55, 0.035 * S],
      [L.rBrazier * 0.96, 0.085 * S],
      [L.rBrazier * 0.84, 0.135 * S],
      [L.rBrazier * 1.02, 0.155 * S],
      [L.rBrazier * 0.72, 0.155 * S],
      [L.rBrazier * 0.65, 0.125 * S],
      [0, 0.125 * S]
    ], 14);
    const brazier = markNamedPart(makeMesh('plinth_incense_brazier', brazierGeo, matBrass));
    brazier.position.set(brazierX, L.pedTopY - 0.006 * S, brazierZ);
    pedestalGroup.add(brazier);
    brazierGeo.dispose();

    const emberCore = makeMesh('plinth_brazier_ember', new THREE.SphereGeometry(L.rBrazier * 0.54, 10, 8), matEyeCore, false);
    emberCore.scale.set(1.0, 0.45, 1.0);
    emberCore.position.set(brazierX, L.pedTopY + 0.132 * S, brazierZ);
    pedestalGroup.add(emberCore);
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.pedD * 0.5 + 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headY + 0.26 * S, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('paw_relic_slot', animGroup, [-0.17 * S, L.pedTopY + 0.01 * S, 0.27 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(pedestalGroup, {
    name: 'col_pedestal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lionGroup, {
    name: 'col_lion_statue',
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