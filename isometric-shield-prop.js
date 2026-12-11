// Asset: isometric_shield_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric Heraldic Shield Prop with removable armory stand, wing crest finial, and day/night arcane boss.
export const meta = {
  id: 'isometric_shield_prop',
  name: 'Isometric Heraldic Shield Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_prop', 'armory_display', 'customizable_colorway'],
  sceneTags: ['isometric', 'shield', 'prop', 'dungeon', 'medieval', 'armory', 'heraldry', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor above shield finial for status VFX or decorative banners',
    interior_socket: 'Front plinth display spot for small companion relics or loot',
    wall_mount: 'Rear center mounting anchor for hanging on dungeon walls or racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_paladin',
      options: ['royal_paladin', 'iron_bastion', 'elven_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasStandRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWingCrest: {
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
      label: 'Royal Paladin Display',
      values: { colorway: 'royal_paladin', accentColor: '', shieldWidth: 0.68, hasStandRack: true, hasWingCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Buckler Prop',
      values: { colorway: 'iron_bastion', accentColor: '', shieldWidth: 0.54, hasStandRack: false, hasWingCrest: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Tower Display',
      values: { colorway: 'royal_paladin', accentColor: '#FF9E2C', shieldWidth: 0.86, hasStandRack: true, hasWingCrest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Elven Arcane Ward (Night)',
      values: { colorway: 'elven_ward', accentColor: '#00E5FF', shieldWidth: 0.72, hasStandRack: true, hasWingCrest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bastion Floor-Mounted Heater',
      values: { colorway: 'iron_bastion', accentColor: '#FF3B6B', shieldWidth: 0.78, hasStandRack: false, hasWingCrest: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'armory_weapon_rack',
    'medieval_broad_sword',
    'heraldic_wall_banner',
    'dungeon_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_paladin', 'iron_bastion', 'elven_ward'], 'royal_paladin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.54, 0.86, 0.68);
  const hasStandRack = options.hasStandRack !== undefined ? Boolean(options.hasStandRack) : true;
  const hasWingCrest = options.hasWingCrest !== undefined ? Boolean(options.hasWingCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasStandRack, hasWingCrest, nightMode, scale: scaleVal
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
    royal_paladin: {
      face: '#2F6FD6',
      trim: '#D4A24C',
      steel: '#B8C4D0',
      iron: '#3A414A',
      wood: '#8B5A32',
      leather: '#5A3A22',
      stone: '#7A828E',
      cloth: '#C93B4B',
      gem: '#00E5FF'
    },
    iron_bastion: {
      face: '#4A5260',
      trim: '#9BA6B5',
      steel: '#7B8594',
      iron: '#2E333B',
      wood: '#6E4726',
      leather: '#4B3220',
      stone: '#646C78',
      cloth: '#A8323E',
      gem: '#FF9E2C'
    },
    elven_ward: {
      face: '#2E6F40',
      trim: '#E2B857',
      steel: '#CBD6E2',
      iron: '#3B4845',
      wood: '#9C6B3F',
      leather: '#6A462B',
      stone: '#8C949E',
      cloth: '#FFF6E5',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_paladin;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const w = shieldWidth * S;
  const h = w * 1.28;
  const plinthW = w * 1.16;
  const plinthH = 0.082 * S;
  const plinthD = 0.48 * S;
  const plinthCapH = 0.026 * S;
  const standDeckY = plinthH + plinthCapH;
  const postH = h * 0.62;
  const shoeH = 0.078 * S;
  const shieldCenterY = hasStandRack ? (standDeckY + 0.045 * S + h * 0.5) : (shoeH * 0.42 + h * 0.5);
  const shieldCenterZ = hasStandRack ? 0.042 * S : 0.0;
  const shieldTiltX = hasStandRack ? -0.14 : 0.0;
  const bossY = h * 0.03;
  const rBoss = w * 0.145;
  const rGem = w * 0.056;
  const rRivet = 0.013 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, w, h, plinthW, plinthH, plinthD, plinthCapH, standDeckY, postH, shoeH,
    shieldCenterY, shieldCenterZ, shieldTiltX, bossY, rBoss, rGem, rRivet,
    hasStandRack, hasWingCrest
  });

  const matFace = makeMat('mat_shield_face', 'primary_surface', {
    color: pal.face, roughness: 0.44, metalness: 0.08, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_shield_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_shield_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_shield_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGem = makeMat('mat_shield_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_paladin;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_shield_face) matByName.mat_shield_face.color.set(p.face);
    if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
    if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
    if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
    if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
    if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
    if (matByName.mat_shield_stone) matByName.mat_shield_stone.color.set(p.stone);
    if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
    if (matByName.mat_shield_gem) {
      matByName.mat_shield_gem.color.set(gHex);
      setDayEmissive(matByName.mat_shield_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_shield_gem, gHex, 1.40);
    }
  });

  // 1. Base Structure: Full Armory Display Stand OR Compact Iron Floor Shoe
  if (L.hasStandRack) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smoothVal, 0.94));
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.055 * S, L.plinthCapH, L.plinthD - 0.055 * S, 0.008 * S, 2, smoothVal));
    const capMesh = markNamedPart(makeMesh('stand_plinth_deck', capGeo, matWood));
    capMesh.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.postH, 0.056 * S, 0.010 * S, 2, smoothVal));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.042 * S, 0.084 * S, 0.008 * S, 1, 2.8));
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.125 * S, 0.009 * S, 2, smoothVal));
    const postX = L.w * 0.28;
    const postZ = -0.045 * S;

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const post = markNamedPart(makeMesh(`stand_post_${side}`, postGeo, matWood));
      post.position.set(sx * postX, L.standDeckY + L.postH * 0.5 - 0.012 * S, postZ);
      post.rotation.z = sx * (rand() - 0.5) * 0.025;
      animGroup.add(post);

      const footBracket = makeMesh(`stand_post_collar_${side}`, bracketGeo, matIron);
      footBracket.position.set(sx * postX, L.standDeckY + 0.018 * S, postZ);
      animGroup.add(footBracket);

      const hook = makeMesh(`stand_cradle_hook_${side}`, hookGeo, matIron);
      hook.position.set(sx * postX, L.standDeckY + 0.082 * S, postZ + 0.072 * S);
      hook.rotation.x = -0.22;
      animGroup.add(hook);

      makeStrutBetween(
        `stand_rear_strut_${side}`,
        [sx * postX, L.standDeckY + 0.005 * S, -L.plinthD * 0.36],
        [sx * postX, L.standDeckY + L.postH * 0.82, postZ],
        [0.022 * S, 0.018 * S],
        matWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }
    postGeo.dispose(); bracketGeo.dispose(); hookGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.08 * S, 0.052 * S, 0.044 * S, 0.009 * S, 2, smoothVal));
    const crossBarBot = markNamedPart(makeMesh('stand_crossbar_bot', crossBarGeo, matWood));
    crossBarBot.position.set(0, L.standDeckY + 0.085 * S, postZ + 0.008 * S);
    animGroup.add(crossBarBot);

    const crossBarTop = makeMesh('stand_crossbar_top', crossBarGeo, matWood);
    crossBarTop.position.set(0, L.standDeckY + L.postH * 0.78, postZ + 0.008 * S);
    animGroup.add(crossBarTop);
    crossBarGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.42, 0.048 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const plaque = makeMesh('stand_front_plaque', plateGeo, matTrim);
    plaque.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(plaque);
    plateGeo.dispose();
  } else {
    const shoeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.56, L.shoeH, 0.22 * S, 0.014 * S, 2, smoothVal, 0.90));
    const shoeBase = markNamedPart(makeMesh('shield_floor_shoe', shoeBaseGeo, matIron));
    shoeBase.position.set(0, L.shoeH * 0.5, 0);
    animGroup.add(shoeBase);
    shoeBaseGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.shoeH * 1.35, 0.14 * S, 0.010 * S, 2, smoothVal));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`shield_shoe_clamp_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.w * 0.18), L.shoeH * 0.78, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();
  }

  // 2. Hero Shield Assembly (Mounted on angled display group; pivots remain zeroed)
  const shieldHost = makeGroup('shield_display_group');
  shieldHost.position.set(0, L.shieldCenterY, L.shieldCenterZ);
  shieldHost.rotation.set(L.shieldTiltX, 0, 0);
  animGroup.add(shieldHost);

  const outerPts = [
    [-L.w * 0.46, L.h * 0.45],
    [0, L.h * 0.50],
    [L.w * 0.46, L.h * 0.45],
    [L.w * 0.50, L.h * 0.14],
    [L.w * 0.39, -L.h * 0.16],
    [L.w * 0.21, -L.h * 0.37],
    [0, -L.h * 0.50],
    [-L.w * 0.21, -L.h * 0.37],
    [-L.w * 0.39, -L.h * 0.16],
    [-L.w * 0.50, L.h * 0.14]
  ];
  const innerPts = outerPts.map(([px, py]) => [px * 0.79, py * 0.81]);
  const facePts = outerPts.map(([px, py]) => [px * 0.83, py * 0.84]);

  const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const backPlate = markNamedPart(makeMesh('shield_back_plate', backPlateGeo, matWood));
  backPlate.position.set(0, 0, -0.020 * S);
  shieldHost.add(backPlate);
  backPlateGeo.dispose();

  const frontFaceGeo = makeBeveledExtrude(facePts, 0.024 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const frontFace = markNamedPart(makeMesh('shield_front_face', frontFaceGeo, matFace));
  frontFace.position.set(0, 0, 0.002 * S);
  shieldHost.add(frontFace);
  frontFaceGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.034 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [innerPts]
  }));
  const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
  rimMesh.position.set(0, 0, 0.012 * S);
  shieldHost.add(rimMesh);
  rimGeo.dispose();

  // Central Sculpted Boss + Arcane Energy Core under core_pivot
  const bossLathePts = [
    [0, 0],
    [L.rBoss * 1.12, 0],
    [L.rBoss * 1.12, 0.014 * S],
    [L.rBoss * 0.94, 0.022 * S],
    [L.rBoss * 0.72, 0.052 * S],
    [L.rBoss * 0.40, 0.068 * S],
    [0, 0.072 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossLathePts, 16, null, 38));
  const bossMesh = markNamedPart(makeMesh('shield_central_boss', bossGeo, matSteel));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.bossY, 0.012 * S);
  shieldHost.add(bossMesh);
  bossGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shieldHost, [0, L.bossY, 0.078 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('shield_boss_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.0, 1.22, 0.72);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(L.rBoss * 0.78, 0.0085 * S, 8, 20);
  const runeRing = makeMesh('shield_boss_rune_ring', runeRingGeo, matGem, false);
  runeRing.position.set(0, 0, -0.032 * S);
  corePivot.add(runeRing);
  runeRingGeo.dispose();

  // Horizontal & Vertical Metallic Cross-Straps on Front Face
  const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.h * 0.76, 0.014 * S, 0.004 * S, 1, 2.8));
  const vStrap = makeMesh('shield_front_strap_v', vStrapGeo, matSteel);
  vStrap.position.set(0, -L.h * 0.01, 0.018 * S);
  shieldHost.add(vStrap);
  vStrapGeo.dispose();

  const hStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.76, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const hStrap = makeMesh('shield_front_strap_h', hStrapGeo, matSteel);
  hStrap.position.set(0, L.bossY, 0.018 * S);
  shieldHost.add(hStrap);
  hStrapGeo.dispose();

  // Perimeter Chunky 1.5x Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-L.w * 0.41, L.h * 0.40], [L.w * 0.41, L.h * 0.40],
    [-L.w * 0.44, L.h * 0.14], [L.w * 0.44, L.h * 0.14],
    [-L.w * 0.34, -L.h * 0.14], [L.w * 0.34, -L.h * 0.14],
    [-L.w * 0.18, -L.h * 0.33], [L.w * 0.18, -L.h * 0.33],
    [0, -L.h * 0.44]
  ];
  for (let i = 0; i < rivetCoords.length; i++) {
    const [rx, ry] = rivetCoords[i];
    const rMesh = makeMesh(`shield_rivet_${i + 1}`, rivetGeo, matSteel);
    rMesh.position.set(rx, ry, 0.031 * S);
    shieldHost.add(rMesh);
  }
  rivetGeo.dispose();

  // Heraldic Canvas Decal on Upper Unobstructed Chief Zone
  const matHeraldryDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, cw, ch) => {
    drawCivilizationMotif(ctx2d, cw, ch, 'medieval_heraldry', {
      bgColor: pal.face,
      primaryColor: pal.trim,
      accentColor: pal.cloth,
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, transparent: true });
  mountSurfaceDecal('shield_heraldry_emblem', frontFace, matHeraldryDecal, [L.w * 0.44, L.w * 0.26], {
    face: '+z',
    offsetUV: [0, L.h * 0.23],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: shieldHost
  });

  // 3. Back-3/4 Polish: Reverse Wooden Braces, Sculpted Grip & Leather Forearm Straps
  const backBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.64, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [bIdx, by] of [[1, L.h * 0.20], [2, -L.h * 0.16]]) {
    const brace = makeMesh(`shield_back_brace_${bIdx}`, backBraceGeo, matIron);
    brace.position.set(0, by, -0.040 * S);
    shieldHost.add(brace);
  }
  backBraceGeo.dispose();

  const gripCurve = [
    [L.w * 0.15, L.h * 0.14, -0.032 * S],
    [L.w * 0.15, L.h * 0.10, -0.092 * S],
    [L.w * 0.15, -L.h * 0.06, -0.092 * S],
    [L.w * 0.15, -L.h * 0.10, -0.032 * S]
  ];
  const gripGeo = makeTaperedTube(gripCurve, [0.016 * S, 0.020 * S, 0.020 * S, 0.016 * S], 12, 8);
  const backGrip = markNamedPart(makeMesh('shield_back_grip', gripGeo, matLeather));
  shieldHost.add(backGrip);
  gripGeo.dispose();

  const strapCurve = [
    [-L.w * 0.16, L.h * 0.12, -0.032 * S],
    [-L.w * 0.16, L.h * 0.08, -0.102 * S],
    [-L.w * 0.16, -L.h * 0.04, -0.102 * S],
    [-L.w * 0.16, -L.h * 0.08, -0.032 * S]
  ];
  const armStrapGeo = makeTaperedTube(strapCurve, 0.018 * S, 12, 8, { profile: 'strap', aspect: 0.35 });
  const armStrap = markNamedPart(makeMesh('shield_arm_strap', armStrapGeo, matLeather));
  shieldHost.add(armStrap);
  armStrapGeo.dispose();

  // 4. Optional Structural Accent: Winged Crown Crest + Corner Finials + Asymmetric Draped Sash
  if (L.hasWingCrest) {
    const crownPts = [
      [-L.w * 0.24, 0],
      [-L.w * 0.32, 0.095 * S],
      [-L.w * 0.11, 0.055 * S],
      [0, 0.135 * S],
      [L.w * 0.11, 0.055 * S],
      [L.w * 0.32, 0.095 * S],
      [L.w * 0.24, 0]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.026 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const crownMesh = markNamedPart(makeMesh('shield_wing_crest', crownGeo, matTrim));
    crownMesh.position.set(0, L.h * 0.48, 0.014 * S);
    shieldHost.add(crownMesh);
    crownGeo.dispose();

    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.044 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const guard = makeMesh(`shield_corner_guard_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matSteel);
      guard.position.set(sx * L.w * 0.45, L.h * 0.43, 0.014 * S);
      guard.rotation.z = sx * -0.22;
      shieldHost.add(guard);
    }
    cornerGuardGeo.dispose();

    const sashGeo = makeSubdividedSheet(L.w * 0.20, L.h * 0.42, 0.009 * S, {
      segX: 6, segY: 10, topWidthRatio: 0.85, bottomWidthRatio: 1.15,
      curveZ: 0.028 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    const sashMesh = markNamedPart(makeMesh('shield_heraldic_sash', sashGeo, matCloth));
    sashMesh.receiveShadow = false;
    sashMesh.position.set(L.w * 0.34, L.h * 0.40, 0.032 * S);
    sashMesh.rotation.set(0.08, 0.14, -0.06);
    shieldHost.add(sashMesh);
    sashGeo.dispose();

    const claspGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
    const sashClasp = makeMesh('shield_sash_clasp', claspGeo, matTrim);
    sashClasp.position.set(L.w * 0.34, L.h * 0.40, 0.036 * S);
    shieldHost.add(sashClasp);
    claspGeo.dispose();
  }

  // 5. Hardware Sockets & Analytical Collider
  const topAnchorY = L.shieldCenterY + L.h * 0.50 + (L.hasWingCrest ? 0.135 * S : 0.01 * S);
  addSocket('top_stack', animGroup, [0, topAnchorY, L.shieldCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hasStandRack ? L.standDeckY : L.shoeH, L.hasStandRack ? L.plinthD * 0.32 : 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('wall_mount', shieldHost, [0, 0, -0.045 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_isometric_shield_prop',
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