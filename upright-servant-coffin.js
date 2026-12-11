// Asset: upright_servant_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Upright hexagonal gothic servant coffin with hollow velvet cavity, forged iron hinge door, sconces & night runes.

export const meta = {
  id: 'upright_servant_coffin',
  name: 'Upright Servant Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'lore_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'coffin', 'crypt', 'servant', 'prop', 'vampire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow coffin cavity for relics, spirits, or servant props',
    slot_1: 'Interior floor base inside the upright coffin for standing items',
    top_stack: 'Flat gothic crown top of the coffin for candles, skulls, or small urns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ebony_crypt',
      options: ['ebony_crypt', 'royal_crimson', 'weathered_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    hasSideSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Ebony Servant Coffin',
      values: { colorway: 'ebony_crypt', accentColor: '', coffinHeight: 2.05, hasSideSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Crypt Casket',
      values: { colorway: 'weathered_oak', accentColor: '', coffinHeight: 1.75, hasSideSconces: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Sarcophagus',
      values: { colorway: 'royal_crimson', accentColor: '', coffinHeight: 2.35, hasSideSconces: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Night Reliquary',
      values: { colorway: 'ebony_crypt', accentColor: '#00E5FF', coffinHeight: 2.10, hasSideSconces: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unlit Standing Coffin',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', coffinHeight: 2.25, hasSideSconces: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_candelabra',
    'crypt_stone_altar',
    'iron_dungeon_shackles',
    'haunted_reliquary_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ebony_crypt', 'royal_crimson', 'weathered_oak'], 'ebony_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinHeight = clamp(options.coffinHeight, 1.75, 2.35, 2.05);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinHeight, hasSideSconces, openAmount, nightMode, scale: scaleVal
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
    ebony_crypt: {
      wood: '#3E3338',
      woodTrim: '#52444B',
      velvet: '#6D1D34',
      stone: '#5E6570',
      iron: '#323842',
      brass: '#C99B49',
      glow: '#FF9E2C'
    },
    royal_crimson: {
      wood: '#5A2B2C',
      woodTrim: '#783B3A',
      velvet: '#8C1D2E',
      stone: '#6B6870',
      iron: '#36353E',
      brass: '#E2B44F',
      glow: '#FF3B6B'
    },
    weathered_oak: {
      wood: '#7A5638',
      woodTrim: '#634329',
      velvet: '#455A4A',
      stone: '#777D84',
      iron: '#3E454E',
      brass: '#B8914B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ebony_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.13 * S;
  const crownCapH = 0.065 * S;
  const bodyH = Math.max(1.35 * S, coffinHeight * S - plinthH - crownCapH);
  const halfH = bodyH * 0.5;
  const footHalfW = 0.25 * S;
  const shoulderHalfW = 0.41 * S;
  const crownHalfW = 0.24 * S;
  const shoulderYLocal = bodyH * 0.19;
  const wallT = 0.056 * S;
  const cavityD = 0.40 * S;
  const backT = 0.042 * S;
  const lidT = 0.050 * S;
  const bodyCenterY = plinthH + halfH;
  const frontZ = cavityD * 0.5;
  const hingeX = shoulderHalfW + 0.016 * S;
  const hingeZ = frontZ + 0.008 * S;
  const rHinge = 0.022 * S;
  const rRivet = 0.012 * S;
  const rRing = 0.048 * S;
  const rCuff = 0.046 * S;

  const L = strictLayout({
    S,
    plinthH,
    crownCapH,
    bodyH,
    halfH,
    footHalfW,
    shoulderHalfW,
    crownHalfW,
    shoulderYLocal,
    wallT,
    cavityD,
    backT,
    lidT,
    bodyCenterY,
    frontZ,
    hingeX,
    hingeZ,
    rHinge,
    rRivet,
    rRing,
    rCuff,
    smoothness: roleProfile.smoothness || 2.35
  });

  const makeHexProfile = (inset = 0) => {
    const fw = Math.max(0.08 * S, L.footHalfW - inset);
    const sw = Math.max(0.12 * S, L.shoulderHalfW - inset);
    const cw = Math.max(0.08 * S, L.crownHalfW - inset);
    const botY = -L.halfH + inset;
    const topY = L.halfH - inset;
    const shY = L.shoulderYLocal;
    return [
      [-fw, botY],
      [fw, botY],
      [sw, shY],
      [cw, topY],
      [-cw, topY],
      [-sw, shY]
    ];
  };

  const outerHex = makeHexProfile(0);
  const innerHex = makeHexProfile(L.wallT);
  const backHex = makeHexProfile(-0.012 * S);
  const linerHex = makeHexProfile(L.wallT + 0.010 * S);
  const lidOuterHex = makeHexProfile(-0.006 * S);
  const lidRecessOuter = makeHexProfile(0.058 * S);
  const lidRecessInner = makeHexProfile(0.098 * S);

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matWoodTrim = makeMat('mat_coffin_wood_trim', 'wood_natural', {
    color: pal.woodTrim,
    roughness: 0.68,
    metalness: 0.04
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_coffin_glass', 'glass_clear', {
    color: '#B8DCF2',
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_coffin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ebony_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_trim) matByName.mat_coffin_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_glow) {
      matByName.mat_coffin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Forged Corner Claw Feet
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.footHalfW * 2.52, L.plinthH * 0.56, L.cavityD + 0.18 * S, 0.018 * S, 2, L.smoothness, 0.94)
  ));
  const plinthBot = markNamedPart(makeMesh('coffin_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthH * 0.28, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.footHalfW * 2.24, L.plinthH * 0.48, L.cavityD + 0.10 * S, 0.014 * S, 2, L.smoothness, 0.96)
  );
  const plinthTop = markNamedPart(makeMesh('coffin_plinth_tier', plinthTopGeo, matWoodTrim));
  plinthTop.position.set(0, L.plinthH * 0.78, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH * 0.62, 0.088 * S, 0.014 * S, 1, 2.5, 0.85));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffin_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.footHalfW * 1.18), L.plinthH * 0.31, sz * (L.cavityD * 0.5 + 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow Hexagonal Coffin Body & Stepped Rear Backboard
  const shellGeo = makeBeveledExtrude(outerHex, L.cavityD, 0.012 * S, {
    axis: 'z',
    holes: [innerHex],
    cornerRadius: 0.014 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const shellMesh = markNamedPart(makeMesh('coffin_hollow_shell', shellGeo, matWood));
  shellMesh.userData.aoOccluder = false;
  shellMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const backGeo = makeBeveledExtrude(backHex, L.backT, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const backMesh = markNamedPart(makeMesh('coffin_back_panel', backGeo, matWoodTrim));
  backMesh.userData.aoOccluder = false;
  backMesh.position.set(0, L.bodyCenterY, -L.cavityD * 0.5 - L.backT * 0.42);
  animGroup.add(backMesh);
  backGeo.dispose();

  // Back-3/4 Polish: Rear Iron Cross-Battens & Forged Carrying Rings
  const rearZ = -L.cavityD * 0.5 - L.backT * 0.92;
  const battenWidths = [L.crownHalfW * 1.85, L.shoulderHalfW * 1.88, L.footHalfW * 2.05];
  const battenYs = [L.bodyCenterY + L.halfH * 0.72, L.bodyCenterY + L.shoulderYLocal, L.bodyCenterY - L.halfH * 0.62];
  for (let i = 0; i < 3; i++) {
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenWidths[i], 0.055 * S, 0.026 * S, 0.008 * S, 1, 2.5));
    const bat = makeMesh(`coffin_rear_batten_${i + 1}`, batGeo, matIron);
    bat.position.set(0, battenYs[i], rearZ - 0.012 * S);
    animGroup.add(bat);
    batGeo.dispose();
  }

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 16);
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rMount = makeMesh(`coffin_rear_mount_${sx > 0 ? 'l' : 'r'}`, ringMountGeo, matBrass);
    rMount.position.set(sx * (L.shoulderHalfW * 0.56), L.bodyCenterY + L.shoulderYLocal, rearZ - 0.018 * S);
    animGroup.add(rMount);

    const rRingMesh = makeMesh(`coffin_rear_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    rRingMesh.position.set(sx * (L.shoulderHalfW * 0.56), L.bodyCenterY + L.shoulderYLocal - 0.042 * S, rearZ - 0.032 * S);
    animGroup.add(rRingMesh);
  }
  ringGeo.dispose();
  ringMountGeo.dispose();

  // 3. Crown Molding Cap & Top Gothic Finial (Top-Down Polish)
  const crownGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.crownHalfW * 2.28, L.crownCapH, L.cavityD + 0.08 * S, 0.014 * S, 2, L.smoothness, 0.90)
  );
  const crownMesh = markNamedPart(makeMesh('coffin_crown_cap', crownGeo, matWoodTrim));
  crownMesh.position.set(0, L.plinthH + L.bodyH + L.crownCapH * 0.44, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.058 * S, 0.022 * S],
    [0.032 * S, 0.046 * S],
    [0.044 * S, 0.072 * S],
    [0.016 * S, 0.115 * S],
    [0, 0.135 * S]
  ], 12));
  const finial = markNamedPart(makeMesh('coffin_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.plinthH + L.bodyH + L.crownCapH * 0.86, -0.02 * S);
  animGroup.add(finial);
  finialGeo.dispose();

  // 4. Interior Velvet Lining, Pillow, Foot Cushion & Servant Wrist Shackles
  const linerGeo = makeBeveledExtrude(linerHex, 0.026 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1,
    smoothBevel: true
  });
  const linerMesh = markNamedPart(makeMesh('coffin_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.bodyCenterY, -L.cavityD * 0.5 + 0.020 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const pillowGeo = makeRoundedBox(L.shoulderHalfW * 1.12, 0.19 * S, 0.11 * S, 0.044 * S, 2, 2.2);
  const pillow = markNamedPart(makeMesh('coffin_head_pillow', pillowGeo, matVelvet));
  pillow.position.set(0, L.bodyCenterY + L.halfH * 0.58, -L.cavityD * 0.5 + 0.072 * S);
  animGroup.add(pillow);
  pillowGeo.dispose();

  const innerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const innerRune = makeMesh('coffin_inner_sigil', innerRuneGeo, matGlow, false);
  innerRune.scale.set(1.0, 1.35, 0.45);
  innerRune.position.set(0, L.bodyCenterY + L.halfH * 0.78, -L.cavityD * 0.5 + 0.042 * S);
  animGroup.add(innerRune);
  innerRuneGeo.dispose();

  const cuffGeo = new THREE.TorusGeometry(L.rCuff, 0.013 * S, 8, 14);
  const shacklePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const anchorX = sx * (L.shoulderHalfW - L.wallT - 0.08 * S);
    const anchorY = L.bodyCenterY + L.shoulderYLocal - 0.08 * S;
    const anchorZ = -L.cavityD * 0.5 + 0.038 * S;

    const sPlate = makeMesh(`coffin_shackle_plate_${sx > 0 ? 'l' : 'r'}`, shacklePlateGeo, matIron);
    sPlate.position.set(anchorX, anchorY, anchorZ);
    animGroup.add(sPlate);

    const cuffPos = [anchorX * 0.88, anchorY - 0.14 * S, anchorZ + 0.048 * S];
    makeStrutBetween(`coffin_shackle_chain_${sx > 0 ? 'l' : 'r'}`, [anchorX, anchorY, anchorZ], cuffPos, 0.009 * S, matIron, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const cuff = makeMesh(`coffin_wrist_cuff_${sx > 0 ? 'l' : 'r'}`, cuffGeo, matIron);
    cuff.position.set(cuffPos[0], cuffPos[1], cuffPos[2]);
    cuff.rotation.set(0.35, sx * 0.25, 0);
    animGroup.add(cuff);
  }
  cuffGeo.dispose();
  shacklePlateGeo.dispose();

  // 5. Optional Side Gothic Lantern Sconces (Mounted Behind Hinge Plane for 100% Sweep Clearance)
  if (hasSideSconces) {
    const sconceY = L.bodyCenterY + L.shoulderYLocal + 0.02 * S;
    const sconceZ = -0.02 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.056 * S, 0.018 * S],
      [0.024 * S, 0.058 * S],
      [0, 0.072 * S]
    ], 8));
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.048 * S, 0.026 * S],
      [0.054 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 8));
    const glassGeo = new THREE.CylinderGeometry(0.044 * S, 0.036 * S, 0.115 * S, 8);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.shoulderHalfW - 0.012 * S);
      const lanternX = sx * (L.shoulderHalfW + 0.115 * S);

      makeStrutBetween(`coffin_sconce_arm_${sideTag}`, [wallX, sconceY - 0.05 * S, sconceZ], [lanternX, sconceY - 0.05 * S, sconceZ], 0.013 * S, matIron, {
        embed: 0.018 * S,
        radialSeg: 8,
        parent: animGroup
      });
      makeStrutBetween(`coffin_sconce_brace_${sideTag}`, [wallX, sconceY - 0.15 * S, sconceZ], [lanternX - sx * 0.025 * S, sconceY - 0.05 * S, sconceZ], 0.010 * S, matIron, {
        embed: 0.018 * S,
        radialSeg: 8,
        parent: animGroup
      });

      const lBase = makeMesh(`coffin_sconce_base_${sideTag}`, baseGeo, matIron);
      lBase.position.set(lanternX, sconceY - 0.072 * S, sconceZ);
      animGroup.add(lBase);

      const lGlass = makeMesh(`coffin_sconce_glass_${sideTag}`, glassGeo, matGlass, false);
      lGlass.position.set(lanternX, sconceY + 0.025 * S, sconceZ);
      animGroup.add(lGlass);

      const lFlame = makeMesh(`coffin_sconce_flame_${sideTag}`, flameGeo, matGlow, false);
      lFlame.scale.set(0.85, 1.45, 0.85);
      lFlame.position.set(lanternX, sconceY + 0.024 * S, sconceZ);
      animGroup.add(lFlame);

      const lCap = makeMesh(`coffin_sconce_cap_${sideTag}`, capGeo, matBrass);
      lCap.position.set(lanternX, sconceY + 0.080 * S, sconceZ);
      animGroup.add(lCap);
    }
    capGeo.dispose();
    baseGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
  }

  // 6. Hinged Front Coffin Lid (Zeroed door_l_pivot + Preview openAmount in door_open_offset)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.bodyCenterY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const lidGeo = makeBeveledExtrude(lidOuterHex, L.lidT, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const lidMesh = markNamedPart(makeMesh('coffin_lid_panel', lidGeo, matWood));
  lidMesh.position.set(-L.hingeX, 0, L.lidT * 0.5);
  doorOffset.add(lidMesh);
  lidGeo.dispose();

  const lidFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidRecessOuter, 0.022 * S, 0.008 * S, {
    axis: 'z',
    holes: [lidRecessInner],
    cornerRadius: 0.010 * S,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const lidFrame = markNamedPart(makeMesh('coffin_lid_molding', lidFrameGeo, matWoodTrim));
  lidFrame.position.set(-L.hingeX, 0, L.lidT + 0.010 * S);
  doorOffset.add(lidFrame);
  lidFrameGeo.dispose();

  // Raised Gothic Cross Relief on Front Lid
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.44, 0.024 * S, 0.008 * S, 1, 2.6));
  const crossV = makeMesh('coffin_lid_cross_v', crossVGeo, matBrass);
  crossV.position.set(-L.hingeX, -L.halfH * 0.16, L.lidT + 0.014 * S);
  doorOffset.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderHalfW * 0.92, 0.054 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const crossH = makeMesh('coffin_lid_cross_h', crossHGeo, matBrass);
  crossH.position.set(-L.hingeX, L.shoulderYLocal * 0.12, L.lidT + 0.018 * S);
  doorOffset.add(crossH);
  crossHGeo.dispose();

  // Forged Iron Lid Straps & 1.5x Domed Rivets
  const strapSpecs = [
    [1, L.halfH * 0.68, L.crownHalfW * 1.92],
    [2, L.shoulderYLocal, L.shoulderHalfW * 1.92],
    [3, -L.halfH * 0.58, L.footHalfW * 2.12]
  ];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [sIdx, sy, sw] of strapSpecs) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, 0.054 * S, 0.020 * S, 0.008 * S, 1, 2.5));
    const strap = makeMesh(`coffin_lid_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(-L.hingeX, sy, L.lidT + 0.012 * S);
    doorOffset.add(strap);
    strapGeo.dispose();

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`coffin_lid_rivet_${sIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(-L.hingeX + sx * (sw * 0.41), sy, L.lidT + 0.022 * S);
      doorOffset.add(riv);
    }
  }
  rivetGeo.dispose();

  // Focal Affordance: Gothic Servant Lock Clasp & Glowing Seal Gem on Opening Edge (-X)
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.065 * S], [0.068 * S, 0.065 * S], [0.052 * S, -0.072 * S], [0, -0.102 * S], [-0.052 * S, -0.072 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_clasp', lockPlateGeo, matBrass));
  lockPlate.position.set(-L.hingeX - L.shoulderHalfW * 0.68, L.shoulderYLocal - 0.16 * S, L.lidT + 0.018 * S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(-L.hingeX - L.shoulderHalfW * 0.68, L.shoulderYLocal - 0.16 * S, L.lidT + 0.036 * S);
  doorOffset.add(lockGem);
  lockGemGeo.dispose();

  // Engraved Servant Crest Plaque Decal on Unobstructed Upper Lid Panel
  const matPlaqueDecal = makeCanvasDecal('mat_coffin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2226';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6B32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVUS IV', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('coffin_servant_plaque', lidMesh, matPlaqueDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, L.halfH * 0.42],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 7. Physical Iron Hinge Barrels & Structural Strap Bridges (Zero Air Gaps)
  const hingeYs = [L.shoulderYLocal, -L.halfH * 0.42];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.052 * S],
    [L.rHinge * 0.9, -0.052 * S],
    [L.rHinge, -0.042 * S],
    [L.rHinge, 0.042 * S],
    [L.rHinge * 0.9, 0.052 * S],
    [0, 0.052 * S]
  ], 10));

  for (let i = 0; i < hingeYs.length; i++) {
    const hyLocal = hingeYs[i];
    const hyWorld = L.bodyCenterY + hyLocal;

    const barrel = makeMesh(`coffin_hinge_barrel_${i + 1}`, barrelGeo, matIron);
    barrel.position.set(L.hingeX, hyWorld, L.hingeZ);
    animGroup.add(barrel);

    // Body-side iron strap bridging hinge barrel into coffin wall
    const wallEdgeX = i === 0 ? L.shoulderHalfW - 0.025 * S : L.footHalfW + (L.shoulderHalfW - L.footHalfW) * 0.40;
    makeStrutBetween(`coffin_hinge_body_arm_${i + 1}`, [L.hingeX, hyWorld, L.hingeZ], [wallEdgeX, hyWorld, L.frontZ - 0.04 * S], 0.014 * S, matIron, {
      embed: 0.022 * S,
      radialSeg: 8,
      parent: animGroup
    });

    // Lid-side iron strap bridging hinge barrel onto moving lid face
    makeStrutBetween(`coffin_hinge_lid_arm_${i + 1}`, [0, hyLocal, 0], [-0.14 * S, hyLocal, L.lidT + 0.010 * S], 0.014 * S, matIron, {
      embed: 0.018 * S,
      radialSeg: 8,
      parent: doorOffset
    });
  }
  barrelGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + L.wallT + 0.01 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH + L.bodyH + L.crownCapH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, shellMesh, backMesh, crownMesh], {
    name: 'col_coffin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidMesh, lidFrame], {
    name: 'col_coffin_door',
    type: 'box',
    parentNode: doorOffset,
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