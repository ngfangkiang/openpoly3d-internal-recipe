// Asset: isometric_heraldic_shield_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric floor-standing heraldic shield display prop with sculpted rim, rune boss & optional crossed blades.
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'isometric_heraldic_shield_prop',
  name: 'Isometric Heraldic Shield Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'trophy_display', 'isometric_landmark', 'customizable_colorway'],
  sceneTags: ['isometric', 'shield', 'prop', 'dungeon', 'medieval', 'heraldry', 'rpg'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the shield for mounting banners, crests, or status icons',
    front_entry: 'Front plinth deck facing +Z for offering candles or status VFX',
    slot_1: 'Side plinth corner slot for small potions, keys, or dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_bastion',
      options: ['royal_bastion', 'iron_citadel', 'sunforged_paladin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.04
    },
    shieldStyle: {
      type: 'select',
      group: 'structure',
      default: 'heater',
      options: ['heater', 'kite', 'tower']
    },
    hasCrossedBlades: {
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
      label: 'Royal Bastion Trophy',
      values: { colorway: 'royal_bastion', accentColor: '', shieldWidth: 0.76, shieldStyle: 'heater', hasCrossedBlades: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Citadel Buckler',
      values: { colorway: 'iron_citadel', accentColor: '', shieldWidth: 0.62, shieldStyle: 'heater', hasCrossedBlades: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunforged Tower',
      values: { colorway: 'sunforged_paladin', accentColor: '', shieldWidth: 0.92, shieldStyle: 'tower', hasCrossedBlades: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Sentinel',
      values: { colorway: 'iron_citadel', accentColor: '#00E5FF', shieldWidth: 0.78, shieldStyle: 'kite', hasCrossedBlades: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lone Kite Ward',
      values: { colorway: 'sunforged_paladin', accentColor: '#FF9E2C', shieldWidth: 0.72, shieldStyle: 'kite', hasCrossedBlades: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_weapon_rack',
    'heraldic_wall_banner',
    'knight_armor_stand',
    'dungeon_stone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_bastion', 'iron_citadel', 'sunforged_paladin'], 'royal_bastion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.62, 0.92, 0.76);
  const shieldStyle = pick(options.shieldStyle, ['heater', 'kite', 'tower'], 'heater');
  const hasCrossedBlades = options.hasCrossedBlades !== undefined ? Boolean(options.hasCrossedBlades) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, shieldStyle, hasCrossedBlades, nightMode, scale: scaleVal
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
    royal_bastion:     { field: '#2F5FA8', trim: '#D4A24C', steel: '#A8B5C4', wood: '#7E5230', stone: '#6E7682', leather: '#5A3A22', gem: '#00E5FF' },
    iron_citadel:      { field: '#46505E', trim: '#98A4B3', steel: '#5B6573', wood: '#5B402D', stone: '#545B66', leather: '#3F2A1D', gem: '#FF3B6B' },
    sunforged_paladin: { field: '#B83642', trim: '#E6B84C', steel: '#C2CDD9', wood: '#8F5E36', stone: '#86817A', leather: '#6B4226', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_bastion;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const shW = shieldWidth * S;
  const shH = (shieldStyle === 'kite' ? 1.18 : shieldStyle === 'tower' ? 1.12 : 0.96) * S;
  const shieldThick = 0.064 * S;
  const rimWidth = 0.056 * S;
  const plinthW = Math.max(0.74 * S, shW * 1.08);
  const plinthH = 0.13 * S;
  const plinthD = 0.56 * S;
  const capH = 0.048 * S;
  const standTopY = plinthH + capH;
  const shieldBaseY = standTopY + 0.052 * S;
  const shieldCenterY = shieldBaseY + shH * 0.5;
  const shieldZ = 0.032 * S;
  const tiltRad = -0.11;
  const bossLocalY = shieldStyle === 'kite' ? shH * 0.11 : shH * 0.06;
  const rBoss = Math.min(shW * 0.20, 0.145 * S);
  const rGem = 0.036 * S;
  const rRivet = 0.013 * S;
  const postX = shW * 0.25;
  const postTopY = shieldBaseY + shH * 0.72;
  const postZ = -0.055 * S;

  const L = strictLayout({
    S, shW, shH, shieldThick, rimWidth,
    plinthW, plinthH, plinthD, capH, standTopY,
    shieldBaseY, shieldCenterY, shieldZ, tiltRad,
    bossLocalY, rBoss, rGem, rRivet, postX, postTopY, postZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matField = makeMat('mat_shield_field', 'primary_surface', {
    color: pal.field, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_shield_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_shield_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matLeather = makeMat('mat_shield_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCore = makeMat('mat_shield_core', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.42 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_bastion;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
    if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
    if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
    if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
    if (matByName.mat_shield_stone) matByName.mat_shield_stone.color.set(p.stone);
    if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
    if (matByName.mat_shield_core) {
      matByName.mat_shield_core.color.set(gHex);
      setDayEmissive(matByName.mat_shield_core, gHex, 0.22);
      setNightEmissive(matByName.mat_shield_core, gHex, 1.42);
    }
  });

  // 1. Stepped Stone & Timber Plinth Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('shield_plinth_stone', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = makeRoundedBox(L.plinthW - 0.07 * S, L.capH, L.plinthD - 0.07 * S, 0.012 * S, {
    segments: 2, smoothness: 2.4, taper: 0.96
  });
  const capMesh = markNamedPart(makeMesh('shield_plinth_cap', capGeo, matWood));
  capMesh.position.set(0, L.plinthH + L.capH * 0.5 - 0.004 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.78, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.44, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(brk);

      const brkRiv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      brkRiv.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.plinthH * 0.58, sz * (L.plinthD * 0.5 + 0.004 * S));
      animGroup.add(brkRiv);
    }
  }
  bracketGeo.dispose();

  // Front Brass Nameplate + Crisp Heraldic Decal
  const plaqueW = Math.min(0.32 * S, L.plinthW * 0.44);
  const plaqueH = L.plinthH * 0.56;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.plinthH * 0.48, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B2118',
      primaryColor: '#D4A24C',
      accentColor: '#F6D67A',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28, transparent: false });
  mountSurfaceDecal('plinth_heraldry_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. A-Frame Timber & Iron Display Stand (Back-3/4 Detail & Grounded Support)
  const postH = L.postTopY - L.standTopY + 0.02 * S;
  const postGeo = makeRoundedBox(0.056 * S, postH, 0.056 * S, 0.010 * S, 1, 2.6);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.125 * S, 0.010 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = makeMesh(`stand_post_${tag}`, postGeo, matWood);
    post.position.set(sx * L.postX, L.standTopY + postH * 0.5 - 0.015 * S, L.postZ);
    animGroup.add(post);

    const collar = makeMesh(`stand_collar_${tag}`, collarGeo, matSteel);
    collar.position.set(sx * L.postX, L.standTopY + 0.022 * S, L.postZ);
    animGroup.add(collar);

    const cradle = makeMesh(`stand_cradle_${tag}`, cradleGeo, matSteel);
    cradle.position.set(sx * L.postX * 0.82, L.standTopY + 0.034 * S, L.shieldZ + 0.008 * S);
    animGroup.add(cradle);

    makeStrutBetween(
      `stand_rear_brace_${tag}`,
      [sx * L.postX, L.postTopY - 0.08 * S, L.postZ - 0.01 * S],
      [sx * (L.postX + 0.04 * S), L.standTopY - 0.01 * S, -L.plinthD * 0.36],
      [0.022 * S, 0.026 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); collarGeo.dispose(); cradleGeo.dispose();

  const crossbarGeo = makeRoundedBox(L.postX * 2 + 0.12 * S, 0.052 * S, 0.048 * S, 0.010 * S, 1, 2.6);
  const crossbar = markNamedPart(makeMesh('stand_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.standTopY + (L.postTopY - L.standTopY) * 0.56, L.postZ - 0.006 * S);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // 3. Shield Contours (Outer, Inner Rim Hole, & Contour Sampling)
  const hw = L.shW * 0.5;
  const hh = L.shH * 0.5;
  const getProfile = (wScale, hScale) => {
    const x = hw * wScale;
    const y = hh * hScale;
    if (shieldStyle === 'kite') {
      return [
        [0, y],
        [x * 0.72, y * 0.88],
        [x, y * 0.42],
        [x * 0.82, -y * 0.14],
        [x * 0.44, -y * 0.64],
        [0, -y],
        [-x * 0.44, -y * 0.64],
        [-x * 0.82, -y * 0.14],
        [-x, y * 0.42],
        [-x * 0.72, y * 0.88]
      ];
    }
    if (shieldStyle === 'tower') {
      return [
        [0, y],
        [x * 0.92, y * 0.92],
        [x, y * 0.58],
        [x * 0.96, -y * 0.52],
        [x * 0.72, -y * 0.86],
        [0, -y],
        [-x * 0.72, -y * 0.86],
        [-x * 0.96, -y * 0.52],
        [-x, y * 0.58],
        [-x * 0.92, y * 0.92]
      ];
    }
    return [
      [0, y],
      [x * 0.94, y * 0.92],
      [x, y * 0.28],
      [x * 0.84, -y * 0.36],
      [x * 0.46, -y * 0.76],
      [0, -y],
      [-x * 0.46, -y * 0.76],
      [-x * 0.84, -y * 0.36],
      [-x, y * 0.28],
      [-x * 0.94, y * 0.92]
    ];
  };

  const shieldGroup = makeGroup('shield_assembly');
  shieldGroup.position.set(0, L.shieldCenterY, L.shieldZ);
  shieldGroup.rotation.set(L.tiltRad, 0, 0);
  animGroup.add(shieldGroup);

  const bodyPts = getProfile(0.95, 0.96);
  const shieldBodyGeo = makeBeveledExtrude(bodyPts, L.shieldThick, 0.014 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, smoothBevel: true
  });
  const shieldBody = markNamedPart(makeMesh('shield_body', shieldBodyGeo, matField));
  shieldGroup.add(shieldBody);
  shieldBodyGeo.dispose();

  const rimOuterPts = getProfile(1.03, 1.02);
  const rimInnerPts = getProfile(0.84, 0.86);
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.shieldThick + 0.020 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2, smoothBevel: true, holes: [rimInnerPts]
  }));
  const shieldRim = markNamedPart(makeMesh('shield_rim', rimGeo, matTrim));
  shieldGroup.add(shieldRim);
  rimGeo.dispose();

  // Perimeter Rim Rivets
  const rivetPts = getProfile(0.935, 0.94);
  for (let i = 0; i < rivetPts.length; i++) {
    const [rx, ry] = rivetPts[i];
    const rMesh = makeMesh(`shield_rim_rivet_${i + 1}`, rivetGeo, matSteel);
    rMesh.position.set(rx, ry, L.shieldThick * 0.5 + 0.012 * S);
    shieldGroup.add(rMesh);
  }

  // Heraldic Front Ribs (Vertical Spine + Upper V-Chevron + Crown Crest)
  const spineH = L.shH * 0.74;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, spineH, 0.018 * S, 0.006 * S, 1, 2.8));
  const spineMesh = markNamedPart(makeMesh('shield_center_rib', spineGeo, matTrim));
  spineMesh.position.set(0, -0.01 * S, L.shieldThick * 0.5 + 0.008 * S);
  shieldGroup.add(spineMesh);
  spineGeo.dispose();

  const chevronLen = L.shW * 0.38;
  const chevronGeo = bakeConvexEdgeHighlight(makeRoundedBox(chevronLen, 0.038 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const chev = makeMesh(`shield_chevron_${sx > 0 ? 'l' : 'r'}`, chevronGeo, matSteel);
    chev.position.set(sx * chevronLen * 0.42, L.bossLocalY + 0.045 * S, L.shieldThick * 0.5 + 0.009 * S);
    chev.rotation.z = sx * 0.34;
    shieldGroup.add(chev);
  }
  chevronGeo.dispose();

  // Central Sculpted Boss (Umbo) + Standard core_pivot Energy Rune Gem
  const bossProfile = [
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss * 0.98, 0.016 * S],
    [L.rBoss * 0.78, 0.036 * S],
    [L.rBoss * 0.44, 0.052 * S],
    [0, 0.058 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 18, null, 28));
  const bossMesh = markNamedPart(makeMesh('shield_boss_dome', bossGeo, matSteel));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.bossLocalY, L.shieldThick * 0.5 - 0.004 * S);
  shieldGroup.add(bossMesh);
  bossGeo.dispose();

  const bossRingGeo = new THREE.TorusGeometry(L.rBoss * 0.96, 0.014 * S, 8, 20);
  const bossRing = makeMesh('shield_boss_ring', bossRingGeo, matTrim);
  bossRing.position.set(0, L.bossLocalY, L.shieldThick * 0.5 + 0.012 * S);
  shieldGroup.add(bossRing);
  bossRingGeo.dispose();

  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const bRiv = makeMesh(`shield_boss_rivet_${b + 1}`, rivetGeo, matTrim);
    bRiv.position.set(
      Math.cos(ang) * L.rBoss * 0.96,
      L.bossLocalY + Math.sin(ang) * L.rBoss * 0.96,
      L.shieldThick * 0.5 + 0.020 * S
    );
    shieldGroup.add(bRiv);
  }
  rivetGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shieldGroup, [0, L.bossLocalY, L.shieldThick * 0.5 + 0.048 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreMesh = markNamedPart(makeMesh('shield_core_gem', coreGeo, matCore, false));
  coreMesh.scale.set(0.88, 1.18, 0.65);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Back-Face Authentic Harness (Arm Straps + Wooden Grip Bar for Back-3/4 Polish)
  const backGripGeo = makeRoundedBox(0.036 * S, 0.22 * S, 0.036 * S, 0.010 * S, 1, 2.5);
  const backGrip = markNamedPart(makeMesh('shield_back_grip', backGripGeo, matWood));
  backGrip.position.set(0.11 * S, L.bossLocalY, -L.shieldThick * 0.5 - 0.032 * S);
  shieldGroup.add(backGrip);
  backGripGeo.dispose();

  const strapGeo = makeRoundedBox(0.28 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  for (const [si, sy] of [[1, L.bossLocalY + 0.085 * S], [2, L.bossLocalY - 0.085 * S]]) {
    const strap = makeMesh(`shield_arm_strap_${si}`, strapGeo, matLeather);
    strap.position.set(-0.04 * S, sy, -L.shieldThick * 0.5 - 0.018 * S);
    shieldGroup.add(strap);
  }
  strapGeo.dispose();

  // 4. Optional Crossed Ceremonial Blades (Structure Knob)
  if (hasCrossedBlades) {
    const bladeLen = L.shH * 0.86;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.072 * S, 0.058 * S, 0.018 * S, 0.16));
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.038 * S, 0.042 * S, 0.009 * S, 1, 2.8));
    const gripProfile = [
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.04 * S], [0.019 * S, 0.09 * S],
      [0.024 * S, 0.14 * S], [0.021 * S, 0.18 * S], [0, 0.18 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 10, null, 24);
    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.8));

    for (const [idx, sgn] of [[1, -1], [2, 1]]) {
      const swordGrp = makeGroup(`crossed_sword_${idx}`);
      swordGrp.position.set(0, L.bossLocalY - 0.02 * S, -L.shieldThick * 0.5 - 0.028 * S - (idx - 1) * 0.018 * S);
      swordGrp.rotation.z = sgn * 0.54;
      shieldGroup.add(swordGrp);

      const blade = markNamedPart(makeMesh(`crossed_blade_${idx}`, bladeGeo, matSteel));
      blade.rotation.z = Math.PI;
      blade.position.set(0, 0.24 * S, 0);
      swordGrp.add(blade);

      const guard = makeMesh(`crossed_guard_${idx}`, guardGeo, matTrim);
      guard.position.set(0, 0.25 * S, 0);
      swordGrp.add(guard);

      const grip = makeMesh(`crossed_grip_${idx}`, gripGeo, matLeather);
      grip.position.set(0, 0.265 * S, 0);
      swordGrp.add(grip);

      const pommel = makeMesh(`crossed_pommel_${idx}`, pommelGeo, matTrim);
      pommel.position.set(0, 0.462 * S, 0);
      swordGrp.add(pommel);

      const brk = makeMesh(`crossed_mount_clamp_${idx}`, clampGeo, matSteel);
      brk.position.set(0, 0.04 * S, 0.016 * S);
      swordGrp.add(brk);
    }
    bladeGeo.dispose(); guardGeo.dispose(); gripGeo.dispose(); pommelGeo.dispose(); clampGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', shieldGroup, [0, L.shH * 0.5 + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.standTopY, L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, L.standTopY, L.plinthD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_shield_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shieldBody, {
    name: 'col_shield_body',
    type: 'box',
    parentNode: shieldGroup,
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