// Asset: dungeon_bone_stack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized ossuary bone pyramid on chiseled crypt stone plinth with forged iron cradle,
// skull cairn, curved ribs, ritual candle affordance, and localized nightMode soul-rune emissive.

export const meta = {
  id: 'dungeon_bone_stack',
  name: 'Dungeon Bone Stack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_cover', 'loot_marker', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bones', 'skull', 'ossuary', 'crypt', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the bone stack for placing lanterns, relics, or quest skulls',
    slot_1: 'Front-left plinth ledge for small offerings, keys, or potion vials',
    slot_2: 'Front-right plinth ledge for candles, coins, or scroll pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_crypt',
      options: ['aged_crypt', 'charred_catacomb', 'cursed_ossuary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.65,
      max: 1.25,
      step: 0.05
    },
    hasSkullCairn: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronRack: {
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
      label: 'Aged Crypt Ossuary',
      values: { colorway: 'aged_crypt', accentColor: '', stackHeight: 0.90, hasSkullCairn: true, hasIronRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Charred Pile',
      values: { colorway: 'charred_catacomb', accentColor: '', stackHeight: 0.65, hasSkullCairn: false, hasIronRack: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bone Cairn',
      values: { colorway: 'aged_crypt', accentColor: '', stackHeight: 1.25, hasSkullCairn: true, hasIronRack: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cursed Soul Ossuary',
      values: { colorway: 'cursed_ossuary', accentColor: '#00E5FF', stackHeight: 0.95, hasSkullCairn: true, hasIronRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unbound Catacomb Mound',
      values: { colorway: 'charred_catacomb', accentColor: '#FF9E2C', stackHeight: 1.10, hasSkullCairn: true, hasIronRack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crypt_stone_sarcophagus',
    'dungeon_iron_brazier',
    'wooden_dungeon_crate',
    'hanging_skeleton_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_crypt', 'charred_catacomb', 'cursed_ossuary'], 'aged_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clamp(options.stackHeight, 0.65, 1.25, 0.90);
  const hasSkullCairn = options.hasSkullCairn !== undefined ? Boolean(options.hasSkullCairn) : true;
  const hasIronRack = options.hasIronRack !== undefined ? Boolean(options.hasIronRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, hasSkullCairn, hasIronRack, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aged_crypt:       { stone: '#6E7580', stoneDark: '#4D535E', bone: '#EAE0C8', boneAged: '#CBB994', iron: '#3A404A', brass: '#D4A24C', cloth: '#7A3038', glow: '#FF9E2C' },
    charred_catacomb: { stone: '#545860', stoneDark: '#3A3D44', bone: '#D6C7B2', boneAged: '#9C8A76', iron: '#2F333B', brass: '#B88940', cloth: '#5B3A29', glow: '#FF6B2B' },
    cursed_ossuary:   { stone: '#586072', stoneDark: '#3B4252', bone: '#DFE6E8', boneAged: '#A5B2BA', iron: '#2D3442', brass: '#A9B6C4', cloth: '#4C3366', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tierCount = stackHeight >= 0.85 ? 3 : 2;
  const plinthW = 1.08 * S;
  const plinthD = 0.86 * S;
  const plinthH = 0.11 * S;
  const stepH = 0.055 * S;
  const plinthTopY = plinthH + stepH;
  const rBone = (0.062 + (stackHeight - 0.65) * 0.022) * S;
  const boneLen = (0.64 + (stackHeight - 0.65) * 0.08) * S;
  const rKnuckle = rBone * 1.18;
  const rowGapX = rBone * 2.18;
  const yRow1 = plinthTopY + rBone * 0.78;
  const yRow2 = yRow1 + rBone * 1.72;
  const yRow3 = yRow2 + rBone * 1.68;
  const bonePileTopY = tierCount === 3 ? (yRow3 + rBone * 1.05) : (yRow2 + rBone * 1.05);
  const rSkull = 0.135 * S;
  const rackPostH = (bonePileTopY - plinthTopY) + 0.16 * S;
  const stackTopY = hasSkullCairn ? (bonePileTopY + rSkull * 1.85) : (bonePileTopY + 0.04 * S);

  const L = strictLayout({
    S, tierCount, plinthW, plinthD, plinthH, stepH, plinthTopY,
    rBone, boneLen, rKnuckle, rowGapX, yRow1, yRow2, yRow3,
    bonePileTopY, rSkull, rackPostH, stackTopY
  });

  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_crypt_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBone = makeMat('mat_bone_primary', 'organic_skin', {
    color: pal.bone, roughness: 0.62, metalness: 0.02,
    aoMode: 'warm', microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged, roughness: 0.72, metalness: 0.02,
    aoMode: 'warm', microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crypt_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSocketVoid = makeMat('mat_skull_void', 'secondary_trim', {
    color: '#1A1D24', roughness: 0.92, metalness: 0.0
  });
  const matGlow = makeMat('mat_soul_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_stone_dark) matByName.mat_crypt_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_crypt_cloth) matByName.mat_crypt_cloth.color.set(p.cloth);
    if (matByName.mat_soul_emissive) {
      matByName.mat_soul_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_soul_emissive, gHex, 0.16);
      setNightEmissive(matByName.mat_soul_emissive, gHex, 1.45);
    }
  });

  const makeOctagonPts = (halfW, halfD, cut) => [
    [-halfW + cut, halfD],
    [halfW - cut, halfD],
    [halfW, halfD - cut],
    [halfW, -halfD + cut],
    [halfW - cut, -halfD],
    [-halfW + cut, -halfD],
    [-halfW, -halfD + cut],
    [-halfW, halfD - cut]
  ];

  // Primary 1: Chiseled stepped crypt stone plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.plinthW * 0.5, L.plinthD * 0.5, 0.12 * S),
    L.plinthH, 0.016 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('bone_plinth_base', plinthBaseGeo, matStoneDark));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.plinthW * 0.45, L.plinthD * 0.44, 0.095 * S),
    L.stepH, 0.012 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const plinthStep = markNamedPart(makeMesh('bone_plinth_step', plinthStepGeo, matStone));
  plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  // Shared sculpted femur geometries (watertight flared shaft + dual condyle knuckles)
  const halfBL = L.boneLen * 0.5;
  const femurShaftGeo = makeLatheProfile([
    [0, -halfBL],
    [L.rBone * 1.15, -halfBL + 0.018 * S],
    [L.rBone * 1.24, -halfBL * 0.78],
    [L.rBone * 0.86, -halfBL * 0.48],
    [L.rBone * 0.72, 0],
    [L.rBone * 0.86, halfBL * 0.48],
    [L.rBone * 1.24, halfBL * 0.78],
    [L.rBone * 1.15, halfBL - 0.018 * S],
    [0, halfBL]
  ], lodSeg(10, 8), null, 45);
  const knuckleGeo = new THREE.SphereGeometry(L.rKnuckle * 0.74, lodSeg(8, 6), lodSeg(6, 5));

  const placeFemur = (name, pos, rotXYZ, lenScale, mat) => {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

    const shaft = makeMesh(`${name}_shaft`, femurShaftGeo, mat);
    shaft.rotation.x = Math.PI * 0.5;
    shaft.scale.set(1, lenScale, 1);
    g.add(shaft);

    const endZ = halfBL * lenScale - L.rKnuckle * 0.24;
    const knOffX = L.rBone * 0.56;
    for (const [eIdx, sz] of [[0, -1], [1, 1]]) {
      for (const [kIdx, sx] of [[0, -1], [1, 1]]) {
        const kn = makeMesh(`${name}_kn_${eIdx}_${kIdx}`, knuckleGeo, mat);
        kn.position.set(sx * knOffX, (sz > 0 ? 0.006 : -0.006) * S, sz * endZ);
        kn.scale.set(0.95, 0.88, 1.12);
        g.add(kn);
      }
    }
    animGroup.add(g);
    return g;
  };

  // Primary 2: Analytical pyramid bone stack (Row 1 = 4 bones, Row 2 = 3 bones, Row 3 = 2 bones)
  let boneIdx = 0;
  const rowDefs = [
    { count: 4, y: L.yRow1, lenBase: 1.04 },
    { count: 3, y: L.yRow2, lenBase: 0.96 }
  ];
  if (L.tierCount >= 3) {
    rowDefs.push({ count: 2, y: L.yRow3, lenBase: 0.88 });
  }

  for (const [rIdx, row] of rowDefs.entries()) {
    const startX = -((row.count - 1) * L.rowGapX) * 0.5;
    for (let i = 0; i < row.count; i++) {
      boneIdx++;
      const bx = startX + i * L.rowGapX;
      const bz = (rand() - 0.5) * 0.032 * S;
      const yawJitter = (rand() - 0.5) * 0.09;
      const rollJitter = (rand() - 0.5) * 0.35;
      const matPick = (boneIdx % 3 === 0) ? matBoneAged : matBone;
      const femur = placeFemur(
        `bone_femur_r${rIdx + 1}_${i + 1}`,
        [bx, row.y, bz],
        [0, yawJitter, rollJitter],
        row.lenBase + (rand() - 0.5) * 0.06,
        matPick
      );
      if (rIdx === 0 && i === 0) markNamedPart(femur);
    }
  }

  // Asymmetric cross-stacked side femur leaning solidly on plinth + stack flank
  const leanFemur = placeFemur(
    'bone_femur_side_lean',
    [L.rowGapX * 1.62, L.plinthTopY + L.rBone * 1.45, 0.08 * S],
    [-0.18, 0.42, 0.58],
    0.86,
    matBoneAged
  );
  markNamedPart(leanFemur);

  femurShaftGeo.dispose();
  knuckleGeo.dispose();

  // Secondary 1: Sculpted curved ribcage arches tucked into rear & left flanks (4-view polish)
  const ribSpecs = [
    { name: 'bone_rib_rear_l', x: -0.22 * S, z: -0.26 * S, ry: 0.35, sc: 1.0 },
    { name: 'bone_rib_rear_r', x: 0.24 * S, z: -0.24 * S, ry: -0.45, sc: 0.92 },
    { name: 'bone_rib_side_l', x: -0.34 * S, z: 0.04 * S, ry: 1.25, sc: 0.85 }
  ];
  for (const [idx, rb] of ribSpecs.entries()) {
    const sRib = rb.sc * S;
    const ribGeo = makeTaperedTube(
      [
        [0, 0, 0],
        [0.06 * sRib, 0.14 * sRib, -0.02 * sRib],
        [0.02 * sRib, 0.27 * sRib, 0.05 * sRib],
        [-0.08 * sRib, 0.33 * sRib, 0.12 * sRib]
      ],
      [0.024 * sRib, 0.022 * sRib, 0.017 * sRib, 0.011 * sRib],
      { tubularSeg: lodSeg(10, 8), radialSeg: lodSeg(7, 6), profile: 'd_trim', aspect: 0.65 }
    );
    const ribMesh = makeMesh(rb.name, ribGeo, idx === 1 ? matBoneAged : matBone);
    ribMesh.position.set(rb.x, L.plinthTopY - 0.012 * S, rb.z);
    ribMesh.rotation.y = rb.ry;
    if (idx === 0) markNamedPart(ribMesh);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Secondary 2 (Structure Knob): Forged Iron Ossuary Cradle & Binding Straps
  if (hasIronRack) {
    const postHalfX = L.rowGapX * 1.98;
    const postHalfZ = L.boneLen * 0.32;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rackPostH, 0.056 * S, 0.010 * S, 1, 2.6));
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.036 * S, 0.078 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 6, 5);

    const postPositions = [];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * postHalfX;
        const pz = sz * postHalfZ;
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        postPositions.push({ sx, sz, px, pz });

        const post = makeMesh(`iron_rack_post_${tag}`, postGeo, matIron);
        post.position.set(px, L.plinthTopY + L.rackPostH * 0.5 - 0.015 * S, pz);
        if (sx === 1 && sz === 1) markNamedPart(post);
        animGroup.add(post);

        const collar = makeMesh(`iron_rack_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(px, L.plinthTopY + 0.014 * S, pz);
        animGroup.add(collar);

        const finial = makeMesh(`iron_rack_finial_${tag}`, finialGeo, matIron);
        finial.position.set(px, L.plinthTopY + L.rackPostH - 0.004 * S, pz);
        finial.scale.set(0.85, 1.45, 0.85);
        animGroup.add(finial);

        const rivet = makeMesh(`iron_rack_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(px, L.plinthTopY + L.rackPostH * 0.72, pz + sz * 0.030 * S);
        animGroup.add(rivet);
      }

      // Side connecting rails along Z
      const railY = L.plinthTopY + L.rackPostH * 0.54;
      makeStrutBetween(
        `iron_rack_rail_${sx > 0 ? 'l' : 'r'}`,
        [sx * postHalfX, railY, -postHalfZ],
        [sx * postHalfX, railY, postHalfZ],
        0.018 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Perimeter forged iron binding band arching over the bone stack
    const bandZList = [-0.14 * S, 0.14 * S];
    for (const [bIdx, bz] of bandZList.entries()) {
      const bandPts = [
        [-postHalfX, L.plinthTopY + 0.04 * S, bz],
        [-postHalfX * 0.82, L.yRow2 + L.rBone * 0.35, bz],
        [-postHalfX * 0.38, L.bonePileTopY + 0.012 * S, bz],
        [0, L.bonePileTopY + 0.028 * S, bz],
        [postHalfX * 0.38, L.bonePileTopY + 0.012 * S, bz],
        [postHalfX * 0.82, L.yRow2 + L.rBone * 0.35, bz],
        [postHalfX, L.plinthTopY + 0.04 * S, bz]
      ];
      const bandGeo = makeTaperedTube(bandPts, 0.016 * S, {
        tubularSeg: lodSeg(14, 10), radialSeg: 6, profile: 'strap', aspect: 2.1, normalHint: [0, 0, 1]
      });
      const bandMesh = makeMesh(`iron_binding_strap_${bIdx + 1}`, bandGeo, matIron);
      if (bIdx === 0) markNamedPart(bandMesh);
      animGroup.add(bandMesh);
      bandGeo.dispose();
    }

    postGeo.dispose(); finialGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();
  }

  // Secondary 3 (Structure Knob): Crowned Stylized Skull Cairn + Glowing Soul Sockets
  const buildStylizedSkull = (name, pos, rotXYZ, skullScale, isHero) => {
    const sg = new THREE.Group();
    sg.name = name;
    sg.position.set(pos[0], pos[1], pos[2]);
    sg.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

    const rS = L.rSkull * skullScale;
    const craniumGeo = makeSmoothBlob(rS, {
      wSeg: lodSeg(12, 10), hSeg: lodSeg(9, 7), amp: 0.04, freq: 2.2,
      scaleX: 0.96, scaleY: 0.94, scaleZ: 1.06, seed: isHero ? 11 : 23
    });
    const cranium = makeMesh(`${name}_cranium`, craniumGeo, isHero ? matBone : matBoneAged);
    cranium.position.set(0, rS * 0.78, -rS * 0.06);
    sg.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(rS * 1.12, rS * 0.56, rS * 0.88, rS * 0.14, 1, 2.4, 0.86);
    const jaw = makeMesh(`${name}_maxilla`, jawGeo, isHero ? matBone : matBoneAged);
    jaw.position.set(0, rS * 0.30, rS * 0.42);
    sg.add(jaw);
    jawGeo.dispose();

    const browGeo = makeRoundedBox(rS * 1.32, rS * 0.24, rS * 0.36, rS * 0.08, 1, 2.4);
    const brow = makeMesh(`${name}_brow`, browGeo, isHero ? matBone : matBoneAged);
    brow.position.set(0, rS * 0.94, rS * 0.72);
    sg.add(brow);
    browGeo.dispose();

    const eyeVoidGeo = new THREE.SphereGeometry(rS * 0.27, 8, 6);
    const soulOrbGeo = new THREE.OctahedronGeometry(rS * 0.13, 0);
    for (const [eIdx, sx] of [[0, -1], [1, 1]]) {
      const eyeVoid = makeMesh(`${name}_eye_void_${eIdx}`, eyeVoidGeo, matSocketVoid, false);
      eyeVoid.position.set(sx * rS * 0.34, rS * 0.66, rS * 0.76);
      eyeVoid.scale.set(1.0, 0.92, 0.55);
      sg.add(eyeVoid);

      if (isHero) {
        const orb = makeMesh(`${name}_soul_eye_${eIdx}`, soulOrbGeo, matGlow, false);
        orb.position.set(sx * rS * 0.34, rS * 0.66, rS * 0.84);
        sg.add(orb);
      }
    }
    eyeVoidGeo.dispose(); soulOrbGeo.dispose();

    const noseVoidGeo = makeFaceted(new THREE.ConeGeometry(rS * 0.12, rS * 0.24, 3));
    const noseVoid = makeMesh(`${name}_nasal`, noseVoidGeo, matSocketVoid, false);
    noseVoid.position.set(0, rS * 0.44, rS * 0.86);
    noseVoid.rotation.x = 0.25;
    sg.add(noseVoid);
    noseVoidGeo.dispose();

    const toothGeo = makeRoundedBox(rS * 0.16, rS * 0.18, rS * 0.12, rS * 0.03, 1, 2.5);
    for (const [tIdx, tx] of [[-1, -0.24], [0, 0], [1, 0.24]]) {
      const tooth = makeMesh(`${name}_tooth_${tIdx + 1}`, toothGeo, matBone);
      tooth.position.set(tx * rS, rS * 0.09, rS * 0.84);
      sg.add(tooth);
    }
    toothGeo.dispose();

    animGroup.add(sg);
    return sg;
  };

  if (hasSkullCairn) {
    const heroSkull = buildStylizedSkull(
      'skull_cairn_hero',
      [0, L.bonePileTopY - 0.018 * S, 0.04 * S],
      [-0.08, 0.14, -0.05],
      1.05,
      true
    );
    markNamedPart(heroSkull);

    buildStylizedSkull(
      'skull_cairn_flank_l',
      [-L.rowGapX * 0.95, L.yRow2 + L.rBone * 0.72, 0.12 * S],
      [0.10, -0.52, 0.16],
      0.74,
      false
    );

    buildStylizedSkull(
      'skull_cairn_rear',
      [L.rowGapX * 0.72, L.yRow2 + L.rBone * 0.68, -0.16 * S],
      [0.06, 2.65, -0.14],
      0.76,
      false
    );
  }

  // Tertiary 1: Asymmetric ritual brass candle & glowing soul flame on front-left plinth ledge
  const candleX = -L.plinthW * 0.34;
  const candleZ = L.plinthD * 0.31;
  const cupGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.058 * S, 0.016 * S], [0.036 * S, 0.022 * S],
    [0.048 * S, 0.044 * S], [0.042 * S, 0.048 * S], [0, 0.036 * S]
  ], lodSeg(12, 8), null, 40);
  const candleCup = markNamedPart(makeMesh('ritual_candle_cup', cupGeo, matBrass));
  candleCup.position.set(candleX, L.plinthTopY - 0.004 * S, candleZ);
  animGroup.add(candleCup);
  cupGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.065 * S], [0.028 * S, 0.115 * S],
    [0.022 * S, 0.125 * S], [0, 0.120 * S]
  ], lodSeg(10, 8), null, 45);
  const candleWax = makeMesh('ritual_candle_wax', waxGeo, matBone);
  candleWax.position.set(candleX, L.plinthTopY + 0.032 * S, candleZ);
  animGroup.add(candleWax);
  waxGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.016 * S], [0.013 * S, 0.036 * S], [0.006 * S, 0.056 * S], [0, 0.068 * S]
  ], 8, null, 60);
  const candleFlame = markNamedPart(makeMesh('ritual_candle_flame', flameGeo, matGlow, false));
  candleFlame.position.set(candleX, L.plinthTopY + 0.150 * S, candleZ);
  animGroup.add(candleFlame);
  flameGeo.dispose();

  // Tertiary 2: Tattered crypt ribbon strap draped asymmetrically across front-right bone end
  const ribbonGeo = makeTaperedTube(
    [
      [L.rowGapX * 0.65, L.yRow2 + L.rBone * 0.65, L.boneLen * 0.28],
      [L.rowGapX * 0.95, L.yRow1 + L.rBone * 0.95, L.boneLen * 0.36],
      [L.rowGapX * 1.08, L.plinthTopY + 0.05 * S, L.boneLen * 0.42],
      [L.rowGapX * 1.15, L.plinthTopY + 0.012 * S, L.boneLen * 0.48]
    ],
    [0.024 * S, 0.026 * S, 0.028 * S, 0.022 * S],
    { tubularSeg: 10, radialSeg: 6, profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] }
  );
  const ribbonMesh = markNamedPart(makeMesh('crypt_ribbon_drape', ribbonGeo, matCloth));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // Tertiary 3: Faceted crypt stone chips & glowing rune shard on plinth corners
  const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  const chipPlacements = [
    [-0.36, 0.020, -0.26, 1.2, 0.7, 1.0],
    [0.39, 0.018, -0.28, 1.0, 0.6, 1.3],
    [0.34, 0.016, 0.28, 0.9, 0.6, 0.9],
    [-0.12, 0.014, 0.34, 1.1, 0.5, 0.8]
  ];
  for (const [cIdx, c] of chipPlacements.entries()) {
    const chip = makeMesh(`plinth_stone_chip_${cIdx + 1}`, chipGeo, cIdx % 2 === 0 ? matStoneDark : matStone);
    chip.position.set(c[0] * S, L.plinthTopY + c[1] * S - 0.010 * S, c[2] * S);
    chip.scale.set(c[3], c[4], c[5]);
    chip.rotation.set(0.3 * cIdx, 0.8 * cIdx, 0.2 * cIdx);
    animGroup.add(chip);
  }
  chipGeo.dispose();

  const runeShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const runeShard = makeMesh('plinth_soul_shard', runeShardGeo, matGlow, false);
  runeShard.position.set(L.plinthW * 0.28, L.plinthTopY + 0.022 * S, L.plinthD * 0.30);
  runeShard.scale.set(0.75, 1.35, 0.75);
  runeShard.rotation.set(0.18, 0.52, -0.22);
  animGroup.add(runeShard);
  runeShardGeo.dispose();

  // Tertiary 4: Chiseled Front & Rear Crypt Plaque Decals
  const matPlaqueDecal = makeCanvasDecal('mat_crypt_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333842';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA7B3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OSSUARY IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.72, metalness: 0.12 });

  mountSurfaceDecal('plinth_front_plaque', plinthBase, matPlaqueDecal, [0.34 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plinth_rear_plaque', plinthBase, matPlaqueDecal, [0.30 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [candleX + 0.14 * S, L.plinthTopY, candleZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.plinthW * 0.28, L.plinthTopY, L.plinthD * 0.30], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bone_stack_main',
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