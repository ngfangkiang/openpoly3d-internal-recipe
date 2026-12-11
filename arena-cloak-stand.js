// Asset: arena_cloak_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_cloak_stand',
  name: 'Arena Cloak Stand',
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
  affordances: ['placeable_floor', 'equipment_display', 'light_source', 'customizable_colorway'],
  sceneTags: ['arena', 'cloak', 'stand', 'gladiator', 'armory', 'dungeon', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial dome for resting a champion helmet, crest, or crown',
    slot_1: 'Left crossbar brass hook for hanging a shield, cloak, or gear pouch',
    slot_2: 'Right crossbar brass hook for hanging a weapon belt, quiver, or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'obsidian_gladiator', 'imperial_laurel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.78,
      min: 1.45,
      max: 2.10,
      step: 0.05
    },
    hasArenaCloak: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHelmAndLantern: {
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
      label: 'Crimson Champion Stand',
      values: { colorway: 'crimson_champion', accentColor: '', standHeight: 1.78, hasArenaCloak: true, hasHelmAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Armory Rack',
      values: { colorway: 'obsidian_gladiator', accentColor: '', standHeight: 1.45, hasArenaCloak: false, hasHelmAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Stand',
      values: { colorway: 'imperial_laurel', accentColor: '', standHeight: 2.10, hasArenaCloak: true, hasHelmAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Torchlit Arena Rack',
      values: { colorway: 'obsidian_gladiator', accentColor: '#FF9E2C', standHeight: 1.85, hasArenaCloak: true, hasHelmAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Draped Laurel Stand',
      values: { colorway: 'imperial_laurel', accentColor: '#00E5FF', standHeight: 1.68, hasArenaCloak: true, hasHelmAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_training_dummy',
    'colosseum_brazier_stand',
    'champion_shield_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSubdividedSheet, bindAutoSkinByAxis,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_champion', 'obsidian_gladiator', 'imperial_laurel'], 'crimson_champion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.45, 2.10, 1.78);
  const hasArenaCloak = options.hasArenaCloak !== undefined ? Boolean(options.hasArenaCloak) : true;
  const hasHelmAndLantern = options.hasHelmAndLantern !== undefined ? Boolean(options.hasHelmAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasArenaCloak, hasHelmAndLantern, nightMode, scale: scaleVal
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
    crimson_champion: {
      wood: '#7A4C2A', stone: '#7C7872', iron: '#383F48', brass: '#D4A24C',
      cloak: '#B8323E', trim: '#5A3A22', ember: '#FF9E2C'
    },
    obsidian_gladiator: {
      wood: '#4B3A2E', stone: '#575D68', iron: '#2C323B', brass: '#B98B45',
      cloak: '#2E3B4E', trim: '#3D2B1F', ember: '#FF6B2B'
    },
    imperial_laurel: {
      wood: '#94663B', stone: '#9B9488', iron: '#434B56', brass: '#E2B652',
      cloak: '#2B5EA8', trim: '#6B4628', ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = standHeight * S;
  const footH = 0.048 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.46 * S;
  const plinthTopY = footH + plinthH;
  const stepH = 0.044 * S;
  const stepTopY = plinthTopY + stepH;
  const colBaseY = stepTopY - 0.016 * S;
  const finialH = 0.145 * S;
  const colTopY = totalH - finialH;
  const colH = colTopY - colBaseY;
  const rColBot = 0.072 * S;
  const rColMid = 0.046 * S;
  const rColTop = 0.056 * S;
  const yokeY = colTopY - 0.105 * S;
  const yokeHalfW = 0.36 * S;
  const lowerBarY = stepTopY + colH * 0.40;
  const lowerBarHalfW = 0.21 * S;
  const cloakTopY = yokeY + 0.030 * S;
  const cloakLen = Math.max(0.76 * S, (yokeY - stepTopY) * 0.86);
  const cloakTopW = yokeHalfW * 1.56;
  const lanternX = yokeHalfW + 0.115 * S;
  const lanternTopY = yokeY - 0.048 * S;
  const lanternH = 0.21 * S;
  const rLantern = 0.064 * S;
  const rHelm = 0.118 * S;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthH, plinthD, plinthTopY, stepH, stepTopY,
    colBaseY, finialH, colTopY, colH, rColBot, rColMid, rColTop,
    yokeY, yokeHalfW, lowerBarY, lowerBarHalfW,
    cloakTopY, cloakLen, cloakTopW,
    lanternX, lanternTopY, lanternH, rLantern, rHelm
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloak = makeMat('mat_stand_cloak', 'cloth_accent', {
    color: pal.cloak, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_stand_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_cloak) matByName.mat_stand_cloak.color.set(p.cloak);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_ember) {
      matByName.mat_stand_ember.color.set(eHex);
      setDayEmissive(matByName.mat_stand_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_stand_ember, eHex, 1.45);
    }
  });

  // 1. Primary Plinth, Corner Feet & Buttress Struts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothVal, 0.90));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, L.stepH, L.plinthD * 0.72, 0.014 * S, 2, smoothVal, 0.88));
  const stepMesh = markNamedPart(makeMesh('stand_plinth_step', stepGeo, matIron));
  stepMesh.position.set(0, L.plinthTopY + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.014 * S, 2, 2.5, 0.84));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.052 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.052 * S);
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, (L.footH + 0.010 * S) * 0.5, fz);
      animGroup.add(foot);

      makeStrutBetween(
        `stand_buttress_${tag}`,
        [sx * (L.plinthW * 0.34), L.plinthTopY - 0.008 * S, sz * (L.plinthD * 0.34)],
        [sx * (L.rColBot * 0.65), L.stepTopY + L.colH * 0.16, sz * (L.rColBot * 0.65)],
        [0.018 * S, 0.014 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.39), L.footH + L.plinthH * 0.52, sz * (L.plinthD * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 24, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA VII', w * 0.5, h * 0.54, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('plinth_front_crest', plinthMesh, matCrestDecal, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plinth_back_crest', plinthMesh, matCrestDecal, [0.20 * S, 0.064 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const plinthGem = markNamedPart(makeMesh(
    'plinth_rune_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
    matEmber,
    false
  ));
  plinthGem.position.set(0, L.plinthTopY + L.stepH * 0.52, L.plinthD * 0.36 + 0.006 * S);
  animGroup.add(plinthGem);

  // 2. Sculpted Central Turned Column & Brass Collars
  const colPts = [
    [0, 0],
    [L.rColBot * 1.25, 0],
    [L.rColBot * 1.22, L.colH * 0.05],
    [L.rColBot * 0.96, L.colH * 0.12],
    [L.rColBot * 1.04, L.colH * 0.17],
    [L.rColMid * 1.08, L.colH * 0.36],
    [L.rColMid * 1.28, L.colH * 0.42],
    [L.rColMid * 0.96, L.colH * 0.47],
    [L.rColMid * 0.92, L.colH * 0.72],
    [L.rColTop * 1.12, L.colH * 0.85],
    [L.rColTop * 1.26, L.colH * 0.94],
    [L.rColTop * 1.05, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colPts, lodSeg(18, 12));
  const colMesh = markNamedPart(makeMesh('stand_column', colGeo, matWood));
  colMesh.position.set(0, L.colBaseY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  for (const [rIdx, frac, rRing, hRing] of [
    [1, 0.17, L.rColBot * 1.12, 0.032 * S],
    [2, 0.42, L.rColMid * 1.34, 0.036 * S],
    [3, 0.86, L.rColTop * 1.22, 0.034 * S]
  ]) {
    const ringGeo = makeLatheProfile([
      [0, -hRing * 0.5],
      [rRing * 0.94, -hRing * 0.5],
      [rRing, -hRing * 0.18],
      [rRing, hRing * 0.18],
      [rRing * 0.94, hRing * 0.5],
      [0, hRing * 0.5]
    ], lodSeg(16, 10));
    const ringMesh = makeMesh(`column_collar_${rIdx}`, ringGeo, matBrass);
    ringMesh.position.set(0, L.colBaseY + L.colH * frac, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 3. Lower Accessory Crossbar & Pegs (Mid-Height Silhouette)
  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerBarHalfW * 2, 0.036 * S, 0.040 * S, 0.008 * S, 1, 2.4));
  const lowerBar = markNamedPart(makeMesh('stand_lower_bar', lowerBarGeo, matWood));
  lowerBar.position.set(0, L.lowerBarY, 0);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.042 * S], [0, 0.048 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lower_bar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.lowerBarHalfW - 0.008 * S), L.lowerBarY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 4. Upper Shoulder Yoke Crossbar, Central Clamp & 4 Brass Hooks
  const yokeCurvePts = [
    [-L.yokeHalfW, L.yokeY - 0.024 * S, -0.012 * S],
    [-L.yokeHalfW * 0.52, L.yokeY + 0.016 * S, 0.004 * S],
    [0, L.yokeY + 0.028 * S, 0.008 * S],
    [L.yokeHalfW * 0.52, L.yokeY + 0.016 * S, 0.004 * S],
    [L.yokeHalfW, L.yokeY - 0.024 * S, -0.012 * S]
  ];
  const yokeGeo = makeTaperedTube(
    yokeCurvePts,
    [0.024 * S, 0.031 * S, 0.036 * S, 0.031 * S, 0.024 * S],
    lodSeg(18, 12),
    10,
    { profile: 'rect', aspect: 0.85, capEnds: true }
  );
  const yokeMesh = markNamedPart(makeMesh('stand_shoulder_yoke', yokeGeo, matWood));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.118 * S, 0.132 * S, 0.014 * S, 2, 2.5));
  const clampMesh = markNamedPart(makeMesh('stand_yoke_clamp', clampGeo, matIron));
  clampMesh.position.set(0, L.yokeY + 0.016 * S, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.012 * S], [0.024 * S, 0.022 * S], [0, 0.026 * S]
  ], 14);
  for (const sz of [-1, 1]) {
    const boss = makeMesh(`yoke_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
    boss.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    boss.position.set(0, L.yokeY + 0.016 * S, sz * (0.062 * S));
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const yokeEndGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.024 * S], [0.022 * S, 0.052 * S], [0, 0.062 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const endFin = makeMesh(`yoke_end_finial_${sx > 0 ? 'l' : 'r'}`, yokeEndGeo, matBrass);
    endFin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endFin.position.set(sx * (L.yokeHalfW - 0.010 * S), L.yokeY - 0.024 * S, -0.012 * S);
    animGroup.add(endFin);

    for (const sz of [-1, 1]) {
      const hx = sx * (L.yokeHalfW * 0.72);
      const hy = L.yokeY + 0.002 * S;
      const hookPts = [
        [hx, hy, sz * 0.014 * S],
        [hx, hy - 0.032 * S, sz * 0.044 * S],
        [hx, hy - 0.056 * S, sz * 0.068 * S],
        [hx, hy - 0.034 * S, sz * 0.088 * S]
      ];
      const hookGeo = makeTaperedTube(hookPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.012 * S], 10, 8, { capEnds: true });
      const hookMesh = makeMesh(`yoke_hook_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hookGeo, matBrass);
      animGroup.add(hookMesh);
      hookGeo.dispose();
    }
  }
  yokeEndGeo.dispose();
  rivetGeo.dispose();

  // 5. Top Finial Dome Pedestal
  const finialPts = [
    [0, 0],
    [L.rColTop * 1.15, 0],
    [L.rColTop * 0.85, L.finialH * 0.22],
    [L.rColTop * 1.24, L.finialH * 0.45],
    [L.rColTop * 1.08, L.finialH * 0.72],
    [L.rColTop * 0.55, L.finialH * 0.92],
    [0, L.finialH]
  ];
  const finialGeo = makeLatheProfile(finialPts, lodSeg(16, 12));
  const finialMesh = markNamedPart(makeMesh('stand_top_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.colTopY - 0.010 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 6. Draped Arena Cloak (Skinned Cloth Chain + Mantle Collar + Clasps)
  if (hasArenaCloak) {
    const cloakPivot = markNamedPart(mountPivotAtLocal('cloak_pivot', animGroup, [0, L.cloakTopY, -0.022 * S], {
      role: 'cloth_chain',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-15, 30], z: [-15, 15] }
    }));

    const cloakSheetGeo = makeSubdividedSheet(L.cloakTopW, L.cloakLen, 0.016 * S, {
      segX: lodSeg(14, 10),
      segY: lodSeg(14, 10),
      topWidthRatio: 0.92,
      bottomWidthRatio: 1.28,
      curveZ: -0.072 * S,
      slopeZ: -0.045 * S,
      wrapCurvX: 1.45,
      pleatAmp: 0.024 * S,
      pleatCount: 4,
      centered: false
    });
    const cloakRig = bindAutoSkinByAxis('arena_cloak_drape', cloakSheetGeo, matCloak, {
      boneCount: 3,
      bonePrefix: 'cloak',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: cloakPivot,
      shadow: true
    });
    cloakSheetGeo.dispose();
    if (cloakRig && cloakRig.mesh) {
      cloakRig.mesh.receiveShadow = false;
      markNamedPart(cloakRig.mesh);
    }

    // Shoulder mantle collar wrapping over the yoke from front-left to front-right
    const mantlePts = [
      [-L.yokeHalfW * 0.58, L.yokeY - 0.022 * S, 0.078 * S],
      [-L.yokeHalfW * 0.68, L.yokeY + 0.044 * S, 0.012 * S],
      [-L.yokeHalfW * 0.36, L.yokeY + 0.056 * S, -0.046 * S],
      [0, L.yokeY + 0.060 * S, -0.056 * S],
      [L.yokeHalfW * 0.36, L.yokeY + 0.056 * S, -0.046 * S],
      [L.yokeHalfW * 0.68, L.yokeY + 0.044 * S, 0.012 * S],
      [L.yokeHalfW * 0.58, L.yokeY - 0.022 * S, 0.078 * S]
    ];
    const mantleGeo = makeTaperedTube(
      mantlePts,
      [0.036 * S, 0.046 * S, 0.048 * S, 0.050 * S, 0.048 * S, 0.046 * S, 0.036 * S],
      lodSeg(20, 12),
      10,
      { profile: 'ribbon', aspect: 0.55, capEnds: true }
    );
    const mantleMesh = markNamedPart(makeMesh('cloak_shoulder_mantle', mantleGeo, matCloak));
    animGroup.add(mantleMesh);
    mantleGeo.dispose();

    // Front leather trim lapels & gilded medallion clasps + catenary chain
    const claspGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.036 * S, 0.010 * S], [0.026 * S, 0.018 * S], [0, 0.021 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      const lapelGeo = makeRoundedBox(0.088 * S, 0.22 * S, 0.026 * S, 0.008 * S, 1, 2.3, 0.86);
      const lapel = makeMesh(`cloak_front_lapel_${sx > 0 ? 'l' : 'r'}`, lapelGeo, matTrim);
      lapel.position.set(sx * (L.yokeHalfW * 0.56), L.yokeY - 0.115 * S, 0.068 * S);
      lapel.rotation.set(0.08, sx * -0.18, sx * (0.04 + (rand() - 0.5) * 0.03));
      animGroup.add(lapel);
      lapelGeo.dispose();

      const clasp = makeMesh(`cloak_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      clasp.rotation.x = Math.PI * 0.5;
      clasp.position.set(sx * (L.yokeHalfW * 0.54), L.yokeY - 0.022 * S, 0.084 * S);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const chainPts = [
      [-L.yokeHalfW * 0.54, L.yokeY - 0.022 * S, 0.092 * S],
      [-L.yokeHalfW * 0.26, L.yokeY - 0.088 * S, 0.104 * S],
      [0, L.yokeY - 0.112 * S, 0.108 * S],
      [L.yokeHalfW * 0.26, L.yokeY - 0.088 * S, 0.104 * S],
      [L.yokeHalfW * 0.54, L.yokeY - 0.022 * S, 0.092 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.011 * S, 14, 8, { capEnds: true });
    const chainMesh = markNamedPart(makeMesh('cloak_clasp_chain', chainGeo, matBrass));
    animGroup.add(chainMesh);
    chainGeo.dispose();
  }

  // 7. Champion Arena Helm & Side Hanging Brazier Lantern
  if (hasHelmAndLantern) {
    const helmBaseY = L.colTopY + L.finialH * 0.42;
    const helmPts = [
      [0, 0],
      [L.rHelm * 0.96, 0],
      [L.rHelm * 1.02, L.rHelm * 0.35],
      [L.rHelm * 0.98, L.rHelm * 0.88],
      [L.rHelm * 0.74, L.rHelm * 1.32],
      [L.rHelm * 0.34, L.rHelm * 1.56],
      [0, L.rHelm * 1.62]
    ];
    const helmGeo = makeLatheProfile(helmPts, lodSeg(18, 12), [1.0, 1.0, 1.08]);
    const helmMesh = markNamedPart(makeMesh('arena_champion_helm', helmGeo, matIron));
    helmMesh.position.set(0, helmBaseY, 0);
    animGroup.add(helmMesh);
    helmGeo.dispose();

    const browBandGeo = makeLatheProfile([
      [0, 0], [L.rHelm * 1.06, 0], [L.rHelm * 1.08, 0.024 * S], [L.rHelm * 1.02, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(18, 12), [1.0, 1.0, 1.09]);
    const browBand = makeMesh('helm_brow_band', browBandGeo, matBrass);
    browBand.position.set(0, helmBaseY + L.rHelm * 0.28, 0);
    animGroup.add(browBand);
    browBandGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0.048 * S], [0.032 * S, 0.048 * S], [0.022 * S, -0.052 * S], [-0.018 * S, -0.062 * S]],
      0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`helm_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
      cheek.position.set(sx * (L.rHelm * 0.88), helmBaseY + 0.008 * S, L.rHelm * 0.44);
      cheek.rotation.y = sx * -0.32;
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Swept horsehair arena plume crest
    const crestPts = [
      [0, helmBaseY + L.rHelm * 1.25, L.rHelm * 0.65],
      [0, helmBaseY + L.rHelm * 2.08, L.rHelm * 0.20],
      [0, helmBaseY + L.rHelm * 2.04, -L.rHelm * 0.48],
      [0, helmBaseY + L.rHelm * 1.48, -L.rHelm * 1.08],
      [0, helmBaseY + L.rHelm * 0.86, -L.rHelm * 1.22]
    ];
    const crestGeo = makeTaperedTube(
      crestPts,
      [0.018 * S, 0.038 * S, 0.042 * S, 0.034 * S, 0.016 * S],
      16, 8,
      { profile: 'ribbon', aspect: 1.85, normalHint: [0, 1, 0], capEnds: true }
    );
    const crestMesh = markNamedPart(makeMesh('helm_plume_crest', crestGeo, matCloak));
    animGroup.add(crestMesh);
    crestGeo.dispose();

    // Asymmetric Side Hanging Brazier Lantern (+X)
    const armPts = [
      [L.yokeHalfW - 0.024 * S, L.yokeY - 0.020 * S, -0.012 * S],
      [L.yokeHalfW + 0.042 * S, L.yokeY + 0.022 * S, -0.006 * S],
      [L.lanternX, L.yokeY + 0.012 * S, 0],
      [L.lanternX, L.lanternTopY + 0.022 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_hang_chain',
      [L.lanternX, L.lanternTopY + 0.026 * S, 0],
      [L.lanternX, L.lanternTopY - 0.024 * S, 0],
      0.009 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const lRoofY = L.lanternTopY - 0.020 * S;
    const lBotY = lRoofY - L.lanternH;
    const lRoofGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.24, 0], [L.rLantern * 0.92, 0.042 * S], [L.rLantern * 0.34, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const lRoof = markNamedPart(makeMesh('lantern_cap', lRoofGeo, matIron));
    lRoof.position.set(L.lanternX, lRoofY - 0.062 * S, 0);
    animGroup.add(lRoof);
    lRoofGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.65, 0], [L.rLantern * 1.12, 0.034 * S], [0, 0.036 * S]
    ], 12);
    const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
    lBase.position.set(L.lanternX, lBotY, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassH = L.lanternH - 0.086 * S;
    const lGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.78, lGlassH, 12), matGlass, false);
    lGlass.position.set(L.lanternX, lBotY + 0.034 * S + lGlassH * 0.5, 0);
    animGroup.add(lGlass);

    const lEmber = markNamedPart(makeMesh(
      'lantern_ember_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0))),
      matEmber,
      false
    ));
    lEmber.position.set(L.lanternX, lBotY + 0.034 * S + lGlassH * 0.48, 0);
    lEmber.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lEmber);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bx = L.lanternX + Math.cos(ang) * L.rLantern * 0.94;
      const bz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${bi + 1}`,
        [bx, lBotY + 0.026 * S, bz],
        [bx, lRoofY - 0.056 * S, bz],
        0.007 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Standard Blind-Plug Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['helmet', 'hat', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.yokeHalfW * 0.72, L.yokeY - 0.048 * S, 0.072 * S], [0, 0, 0], {
    accepts: ['shield', 'cape_gear', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.yokeHalfW * 0.72, L.yokeY - 0.048 * S, 0.072 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'ammo_quiver', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_stand_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, yokeMesh], {
    name: 'col_stand_frame',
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