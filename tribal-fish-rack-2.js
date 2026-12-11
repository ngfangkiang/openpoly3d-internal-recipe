// Asset: tribal_fish_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Tribal timber A-frame fish drying & smoking rack with lashed poles, hanging sculpted fish, woven catch basket, and optional stone smoker pit.

export const meta = {
  id: 'tribal_fish_rack',
  name: 'Tribal Fish Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['tribal', 'fishing', 'rack', 'camp', 'drying', 'smoker', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crossbar hanger point for drying fish, herbs, or charms',
    slot_2: 'Center crossbar hanger point for hero catch or lantern',
    slot_3: 'Right crossbar hanger point for drying fish or gear',
    interior_socket: 'Ground center beneath rack for smoker fire pit or coals',
    top_stack: 'Top center of ridge bar for perched birds or tribal totems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_tribal',
      options: ['driftwood_tribal', 'charred_cedar', 'sunbleached_coast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.30,
      max: 2.20,
      step: 0.10
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSmokerPit: {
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
      label: 'Tribal Camp Fish Rack',
      values: { colorway: 'driftwood_tribal', accentColor: '', rackWidth: 1.70, fishCount: 5, hasSmokerPit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Coastal Rack',
      values: { colorway: 'sunbleached_coast', accentColor: '', rackWidth: 1.30, fishCount: 3, hasSmokerPit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chief Smokehouse Rack',
      values: { colorway: 'charred_cedar', accentColor: '', rackWidth: 2.20, fishCount: 7, hasSmokerPit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Embers Smoker Rack',
      values: { colorway: 'charred_cedar', accentColor: '#FF7A29', rackWidth: 1.80, fishCount: 5, hasSmokerPit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sun-Dry Shore Rack',
      values: { colorway: 'sunbleached_coast', accentColor: '#2EC4B6', rackWidth: 2.00, fishCount: 4, hasSmokerPit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tribal_fishing_spear',
    'woven_fish_trap_basket',
    'camp_stone_firepit',
    'driftwood_dock_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_tribal', 'charred_cedar', 'sunbleached_coast'], 'driftwood_tribal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.30, 2.20, 1.70);
  const fishCount = clampInt(options.fishCount, 3, 7, 5);
  const hasSmokerPit = options.hasSmokerPit !== undefined ? Boolean(options.hasSmokerPit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, fishCount, hasSmokerPit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    driftwood_tribal: {
      wood: '#8C6239', darkWood: '#5D3C22', rope: '#C8A878', stone: '#737B84',
      bone: '#EFE3CC', fishFresh: '#5D8AA8', fishSmoked: '#C97B3A', brass: '#D4A24C',
      ember: '#FF8C2E', paint: '#D94E3B'
    },
    charred_cedar: {
      wood: '#5C3D28', darkWood: '#3A2619', rope: '#B59363', stone: '#585E66',
      bone: '#E6D8BF', fishFresh: '#4E7A96', fishSmoked: '#B8642A', brass: '#C9933B',
      ember: '#FF6B1A', paint: '#E07A2F'
    },
    sunbleached_coast: {
      wood: '#A98B68', darkWood: '#7A6044', rope: '#DFC79E', stone: '#8E9399',
      bone: '#F6EEDF', fishFresh: '#4D94A8', fishSmoked: '#D9944A', brass: '#D8AE5C',
      ember: '#FFA63D', paint: '#2EC4B6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_tribal;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const frameHalfX = rackW * 0.38;
  const barHalfX = rackW * 0.54;
  const legSpreadZ = 0.42 * S;
  const crossY = 1.46 * S;
  const topTipY = 1.72 * S;
  const rPost = 0.042 * S;
  const rBar = 0.036 * S;
  const barY = crossY + rPost * 0.92;
  const tieY = 0.46 * S;
  const lowerBarY = 0.34 * S;
  const rPit = 0.34 * S;
  const rBasket = 0.19 * S;
  const basketH = 0.24 * S;
  const basketX = frameHalfX + 0.32 * S;
  const basketZ = 0.14 * S;
  const L = strictLayout({
    S, rackW, frameHalfX, barHalfX, legSpreadZ, crossY, topTipY,
    rPost, rBar, barY, tieY, lowerBarY, rPit, rBasket, basketH, basketX, basketZ,
    fishCount, hasSmokerPit
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBone = makeMat('mat_rack_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matFishFresh = makeMat('mat_fish_fresh', 'organic_skin', {
    color: pal.fishFresh, roughness: 0.34, metalness: 0.18,
    microTexture: true, microKind: 'scales'
  });
  const matFishSmoked = makeMat('mat_fish_smoked', 'organic_skin', {
    color: pal.fishSmoked, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'scales'
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1E242B', roughness: 0.10, metalness: 0.12
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matEmber = makeMat('mat_rack_ember', 'emissive_core', {
    color: emberHex, roughness: 0.46, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_tribal;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_bone) matByName.mat_rack_bone.color.set(p.bone);
    if (matByName.mat_fish_fresh) matByName.mat_fish_fresh.color.set(p.fishFresh);
    if (matByName.mat_fish_smoked) matByName.mat_fish_smoked.color.set(p.fishSmoked);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_ember) {
      matByName.mat_rack_ember.color.set(eHex);
      setDayEmissive(matByName.mat_rack_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_rack_ember, eHex, 1.45);
    }
  });

  const tipZFrac = (L.topTipY - L.crossY) / L.crossY;
  const footStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 11
  })));
  const lashTorusGeo = new THREE.TorusGeometry(L.rPost * 1.65, 0.014 * S, 8, 16);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const xOuter = sx * (L.frameHalfX + 0.022 * S);
    const xInner = sx * (L.frameHalfX - 0.022 * S);

    const frontPolePts = [
      [xOuter + sx * 0.03 * S, 0.0, L.legSpreadZ],
      [xOuter + sx * 0.015 * S, L.crossY * 0.5, L.legSpreadZ * 0.51],
      [xOuter, L.crossY, 0.0],
      [xOuter - sx * 0.008 * S, L.topTipY, -L.legSpreadZ * tipZFrac]
    ];
    const rearPolePts = [
      [xInner + sx * 0.03 * S, 0.0, -L.legSpreadZ],
      [xInner + sx * 0.015 * S, L.crossY * 0.5, -L.legSpreadZ * 0.51],
      [xInner, L.crossY, 0.0],
      [xInner - sx * 0.008 * S, L.topTipY, L.legSpreadZ * tipZFrac]
    ];

    const poleFGeo = makeTaperedTube(frontPolePts, [L.rPost * 1.15, L.rPost, L.rPost * 0.92, L.rPost * 0.72], 12, 8);
    const poleF = markNamedPart(makeMesh(`aframe_pole_f_${sideTag}`, poleFGeo, matWood));
    animGroup.add(poleF);
    poleFGeo.dispose();

    const poleBGeo = makeTaperedTube(rearPolePts, [L.rPost * 1.15, L.rPost, L.rPost * 0.92, L.rPost * 0.72], 12, 8);
    const poleB = markNamedPart(makeMesh(`aframe_pole_b_${sideTag}`, poleBGeo, matDarkWood));
    animGroup.add(poleB);
    poleBGeo.dispose();

    for (const sz of [-1, 1]) {
      const fStone = makeMesh(`foot_anchor_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footStoneGeo, matStone);
      fStone.position.set(sx * (L.frameHalfX + 0.03 * S), 0.034 * S, sz * L.legSpreadZ);
      fStone.rotation.y = (sideIdx * 1.2 + sz) * 0.7;
      animGroup.add(fStone);
    }

    const tieHalfZ = L.legSpreadZ * (1.0 - L.tieY / L.crossY);
    const tieBeam = makeStrutBetween(
      `aframe_tie_${sideTag}`,
      [sx * L.frameHalfX, L.tieY, tieHalfZ],
      [sx * L.frameHalfX, L.tieY, -tieHalfZ],
      [0.024 * S, 0.024 * S],
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(tieBeam);

    const braceDiag = makeStrutBetween(
      `aframe_brace_${sideTag}`,
      [sx * L.frameHalfX, L.crossY - 0.36 * S, 0],
      [sx * (L.frameHalfX - 0.32 * S), L.barY, 0],
      [0.020 * S, 0.018 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 7, parent: animGroup }
    );
    markNamedPart(braceDiag);

    for (const [li, rx, ry, rz] of [[1, 0.55, 0.25, 0.45], [2, -0.55, -0.25, 0.45], [3, 0.0, Math.PI * 0.5, 0.15]]) {
      const lash = makeMesh(`rope_lash_top_${sideTag}_${li}`, lashTorusGeo, matRope);
      lash.position.set(sx * L.frameHalfX, L.crossY + 0.012 * S, 0);
      lash.rotation.set(rx, ry, rz);
      animGroup.add(lash);
    }
  }
  footStoneGeo.dispose();
  lashTorusGeo.dispose();

  const ridgePts = [
    [-L.barHalfX, L.barY + 0.006 * S, 0],
    [-L.frameHalfX * 0.5, L.barY - 0.008 * S, 0.006 * S],
    [0, L.barY - 0.012 * S, 0],
    [L.frameHalfX * 0.5, L.barY - 0.006 * S, -0.005 * S],
    [L.barHalfX, L.barY + 0.008 * S, 0]
  ];
  const ridgeGeo = makeTaperedTube(ridgePts, [L.rBar * 0.82, L.rBar * 1.04, L.rBar * 1.06, L.rBar * 1.02, L.rBar * 0.80], 16, 9);
  const ridgeBar = markNamedPart(makeMesh('rack_ridge_bar', ridgeGeo, matWood));
  animGroup.add(ridgeBar);
  ridgeGeo.dispose();

  const rearRailZ = -L.legSpreadZ * (1.0 - L.lowerBarY / L.crossY);
  const rearRail = makeStrutBetween(
    'rack_rear_stretcher',
    [-L.frameHalfX - 0.02 * S, L.lowerBarY, rearRailZ],
    [L.frameHalfX + 0.02 * S, L.lowerBarY, rearRailZ],
    [0.026 * S, 0.026 * S],
    matDarkWood,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearRail);

  const eyeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);

  for (let i = 0; i < L.fishCount; i++) {
    const t = L.fishCount > 1 ? i / (L.fishCount - 1) : 0.5;
    const fx = (-L.frameHalfX * 0.68) + t * (L.frameHalfX * 1.36);
    const cordLen = (0.14 + (i % 3) * 0.032 + (rand() - 0.5) * 0.02) * S;
    const fishLen = (0.39 + (i % 2) * 0.065 + (rand() - 0.5) * 0.025) * S;
    const cordTopY = L.barY;
    const cordBotY = cordTopY - cordLen;
    const fishMat = i % 2 === 0 ? matFishFresh : matFishSmoked;

    const ring = makeMesh(`fish_bar_loop_${i + 1}`, hookRingGeo, matRope);
    ring.position.set(fx, L.barY, 0);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);

    makeStrutBetween(
      `fish_cord_${i + 1}`,
      [fx, cordTopY - 0.01 * S, 0],
      [fx, cordBotY - 0.015 * S, 0],
      [0.006 * S, 0.005 * S],
      matRope,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const fishGroup = new THREE.Group();
    fishGroup.name = `hanging_fish_${i + 1}`;
    fishGroup.position.set(fx, cordBotY - fishLen, 0);
    fishGroup.rotation.set(
      (rand() - 0.5) * 0.06,
      (i % 2 === 0 ? 0.28 : -0.28) + (rand() - 0.5) * 0.25,
      (rand() - 0.5) * 0.05
    );
    animGroup.add(fishGroup);

    const bodyProfile = [
      [0, 0],
      [0.018 * S, fishLen * 0.04],
      [0.046 * S, fishLen * 0.19],
      [0.058 * S, fishLen * 0.40],
      [0.050 * S, fishLen * 0.64],
      [0.028 * S, fishLen * 0.85],
      [0.015 * S, fishLen * 0.96],
      [0, fishLen]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 12, [0.56, 1.0, 1.15]);
    const bodyMesh = markNamedPart(makeMesh(`fish_body_${i + 1}`, bodyGeo, fishMat));
    fishGroup.add(bodyMesh);
    bodyGeo.dispose();

    const tailFinGeo = makeBeveledExtrude(
      [
        [0, 0],
        [0.062 * S, 0.095 * S],
        [0.012 * S, 0.055 * S],
        [-0.012 * S, 0.055 * S],
        [-0.062 * S, 0.095 * S]
      ],
      0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const tailFin = makeMesh(`fish_tail_${i + 1}`, tailFinGeo, fishMat);
    tailFin.position.set(0, fishLen * 0.94, 0);
    fishGroup.add(tailFin);
    tailFinGeo.dispose();

    const dorsalFinGeo = makeBeveledExtrude(
      [
        [0, 0],
        [0.048 * S, fishLen * 0.06],
        [0.036 * S, fishLen * 0.24],
        [0, fishLen * 0.30]
      ],
      0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const dorsalFin = makeMesh(`fish_dorsal_${i + 1}`, dorsalFinGeo, fishMat);
    dorsalFin.position.set(0, fishLen * 0.34, 0.044 * S);
    fishGroup.add(dorsalFin);
    dorsalFinGeo.dispose();

    for (const ex of [-1, 1]) {
      const eye = makeMesh(`fish_eye_${i + 1}_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matFishEye, false);
      eye.position.set(ex * 0.023 * S, fishLen * 0.16, 0.022 * S);
      fishGroup.add(eye);
    }
  }
  eyeGeo.dispose();
  hookRingGeo.dispose();

  const lanternX = -L.barHalfX + 0.09 * S;
  const lanternTopY = L.barY - 0.24 * S;
  makeStrutBetween(
    'lantern_hang_cord',
    [lanternX, L.barY, 0],
    [lanternX, lanternTopY + 0.02 * S, 0],
    [0.007 * S, 0.007 * S],
    matRope,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0.06 * S], [0.028 * S, 0.055 * S], [0.088 * S, 0.015 * S], [0.092 * S, 0], [0, 0]],
    10
  ));
  const lanternCap = markNamedPart(makeMesh('tribal_lantern_cap', lanternCapGeo, matDarkWood));
  lanternCap.position.set(lanternX, lanternTopY, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.072 * S, 0], [0.078 * S, 0.026 * S], [0.055 * S, 0.032 * S], [0, 0.028 * S]],
    10
  ));
  const lanternBase = makeMesh('tribal_lantern_base', lanternBaseGeo, matDarkWood);
  lanternBase.position.set(lanternX, lanternTopY - 0.18 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('tribal_lantern_core', lanternCoreGeo, matEmber, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.082 * S, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  for (let r = 0; r < 3; r++) {
    const ang = (r / 3) * Math.PI * 2 + 0.4;
    const rx = lanternX + Math.cos(ang) * 0.068 * S;
    const rz = Math.sin(ang) * 0.068 * S;
    makeStrutBetween(
      `lantern_rib_${r + 1}`,
      [rx, lanternTopY + 0.01 * S, rz],
      [rx, lanternTopY - 0.16 * S, rz],
      [0.007 * S, 0.007 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const charmX = -L.barHalfX + 0.22 * S;
  makeStrutBetween(
    'bone_charm_cord',
    [charmX, L.barY, 0],
    [charmX, L.barY - 0.18 * S, 0],
    [0.005 * S, 0.005 * S],
    matRope,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  const charmGeo = makeTaperedTube(
    [
      [charmX - 0.01 * S, L.barY - 0.16 * S, 0],
      [charmX + 0.012 * S, L.barY - 0.24 * S, 0.015 * S],
      [charmX - 0.006 * S, L.barY - 0.31 * S, 0.032 * S]
    ],
    [0.014 * S, 0.011 * S, 0.004 * S], 8, 7
  );
  const boneCharm = markNamedPart(makeMesh('tribal_bone_charm', charmGeo, matBone));
  animGroup.add(boneCharm);
  charmGeo.dispose();

  const plaqueY = 1.06 * S;
  const plaqueZ = L.legSpreadZ * (1.0 - plaqueY / L.crossY) + L.rPost * 0.95;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.26 * S, 0.028 * S, 0.010 * S, 2, 2.5, 0.92));
  const plaqueMesh = markNamedPart(makeMesh('tribal_totem_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(L.frameHalfX + 0.03 * S, plaqueY, plaqueZ);
  plaqueMesh.rotation.x = -0.26;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matTribalDecal = makeCanvasDecal('mat_tribal_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.bone;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.paint;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.46, 56, 32, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 42, h * 0.46);
    ctx2d.lineTo(w * 0.5 + 84, h * 0.32);
    ctx2d.lineTo(w * 0.5 + 84, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.bone;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 24, h * 0.44, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.bone;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(36, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.68, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.65, h * 0.84, w - 36, h * 0.76);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('tribal_plaque_emblem', plaqueMesh, matTribalDecal, [0.18 * S, 0.21 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const basketProfile = [
    [0, 0],
    [L.rBasket * 0.76, 0],
    [L.rBasket * 0.94, L.basketH * 0.35],
    [L.rBasket * 1.02, L.basketH * 0.84],
    [L.rBasket * 1.08, L.basketH * 0.96],
    [L.rBasket * 0.96, L.basketH],
    [L.rBasket * 0.86, L.basketH * 0.92],
    [L.rBasket * 0.78, L.basketH * 0.22],
    [0, L.basketH * 0.16]
  ];
  const basketGeo = makeLatheProfile(basketProfile, 16);
  const basketMesh = markNamedPart(makeMesh('woven_catch_basket', basketGeo, matRope));
  basketMesh.position.set(L.basketX, 0, L.basketZ);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const catchFishGeo = makeLatheProfile(
    [[0, 0], [0.025 * S, 0.05 * S], [0.045 * S, 0.14 * S], [0.028 * S, 0.24 * S], [0, 0.30 * S]],
    10, [0.58, 1.0, 1.1]
  );
  for (const [ci, cx, cz, rx, rz] of [[1, -0.04, 0.02, 0.42, -0.35], [2, 0.05, -0.03, -0.32, 0.45]]) {
    const cf = makeMesh(`basket_catch_fish_${ci}`, catchFishGeo, ci === 1 ? matFishFresh : matFishSmoked);
    cf.position.set(L.basketX + cx * S, L.basketH * 0.32, L.basketZ + cz * S);
    cf.rotation.set(rx, ci * 1.1, rz);
    animGroup.add(cf);
  }
  catchFishGeo.dispose();

  if (L.hasSmokerPit) {
    const pitStoneCount = 9;
    const pitStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.22, scaleY: 0.72, scaleZ: 1.05, seed: 23
    })));
    for (let s = 0; s < pitStoneCount; s++) {
      const ang = (s / pitStoneCount) * Math.PI * 2;
      const st = makeMesh(`smoker_ring_stone_${s + 1}`, pitStoneGeo, matStone);
      st.position.set(Math.cos(ang) * L.rPit, 0.048 * S, Math.sin(ang) * L.rPit);
      st.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
      animGroup.add(st);
    }
    pitStoneGeo.dispose();

    const ashGeo = makeSmoothBlob(L.rPit * 0.78, {
      wSeg: 12, hSeg: 7, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 31
    });
    const ashBed = markNamedPart(makeMesh('smoker_ash_bed', ashGeo, matStone));
    ashBed.position.set(0, 0.035 * S, 0);
    animGroup.add(ashBed);
    ashGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const a0 = (k / 3) * Math.PI * 2 + 0.3;
      const a1 = a0 + Math.PI * 0.85;
      makeStrutBetween(
        `smoker_log_${k + 1}`,
        [Math.cos(a0) * L.rPit * 0.62, 0.045 * S, Math.sin(a0) * L.rPit * 0.62],
        [Math.cos(a1) * L.rPit * 0.52, 0.135 * S, Math.sin(a1) * L.rPit * 0.52],
        [0.028 * S, 0.024 * S],
        matDarkWood,
        { embed: 0.01 * S, radialSeg: 7, parent: animGroup }
      );
    }

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const emberCoords = [
      [0, 0.095, 0], [-0.08, 0.082, 0.06], [0.09, 0.085, 0.04],
      [-0.05, 0.080, -0.08], [0.07, 0.078, -0.07]
    ];
    for (const [ei, [ex, ey, ez]] of emberCoords.entries()) {
      const em = makeMesh(`smoker_ember_${ei + 1}`, emberGeo, matEmber, false);
      em.position.set(ex * S, ey * S, ez * S);
      em.rotation.set(ei * 0.7, ei * 1.1, ei * 0.5);
      animGroup.add(em);
    }
    emberGeo.dispose();
  }

  addSocket('slot_1', animGroup, [-L.frameHalfX * 0.55, L.barY - L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.barY - L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.frameHalfX * 0.55, L.barY - L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, 0.15 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.barY + L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tribal_fish_rack',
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