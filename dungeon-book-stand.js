// Asset: dungeon_book_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_book_stand',
  name: 'Dungeon Book Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lectern', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lectern', 'book_stand', 'grimoire', 'spellbook', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Sloped reading desk surface for placing custom tomes, scrolls, or arcane relics',
    interior_socket: 'Hidden velvet-lined secret compartment inside the lectern desk cabinet',
    slot_1: 'Left wrought-iron candle sconce mount for flames or small alchemy props',
    slot_2: 'Right wrought-iron candle sconce mount for flames or small alchemy props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_oak',
      options: ['arcane_oak', 'obsidian_crypt', 'gilded_abbey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.96,
      max: 1.42,
      step: 0.05
    },
    hasSpellbook: {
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
      label: 'Arcane Oak Lectern',
      values: { colorway: 'arcane_oak', accentColor: '', standHeight: 1.18, hasSpellbook: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crypt Stand',
      values: { colorway: 'obsidian_crypt', accentColor: '', standHeight: 0.96, hasSpellbook: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Abbey Lectern',
      values: { colorway: 'gilded_abbey', accentColor: '', standHeight: 1.40, hasSpellbook: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Midnight Grimoire',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', standHeight: 1.22, hasSpellbook: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Reliquary Desk',
      values: { colorway: 'gilded_abbey', accentColor: '#FF9E2C', standHeight: 1.10, hasSpellbook: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_arcane_grimoire',
    'iron_wall_sconce',
    'ancient_scroll_rack',
    'dungeon_alchemy_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_oak', 'obsidian_crypt', 'gilded_abbey'], 'arcane_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.96, 1.42, 1.18);
  const hasSpellbook = options.hasSpellbook !== undefined ? Boolean(options.hasSpellbook) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSpellbook, openAmount, nightMode, scale: scaleVal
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
    arcane_oak:     { wood: '#7C4E2B', stone: '#6E7682', iron: '#3A414A', brass: '#D4A24C', leather: '#6A2E35', velvet: '#8B2635', glow: '#00E5FF' },
    obsidian_crypt: { wood: '#4A3A32', stone: '#4B525E', iron: '#2A3038', brass: '#9AA6B8', leather: '#3C2846', velvet: '#4E2A5C', glow: '#FF3B6B' },
    gilded_abbey:   { wood: '#8D5B34', stone: '#868A90', iron: '#433D3A', brass: '#E2B44F', leather: '#5A3A22', velvet: '#A62E3C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.14 * S;
  const rPlinthBot = 0.30 * S;
  const rPlinthTop = 0.23 * S;
  const deskBoxH = 0.14 * S;
  const deskW = 0.62 * S;
  const deskD = 0.44 * S;
  const lidThick = 0.032 * S;
  const deskTiltRad = 0.34;
  const colBotY = plinthH - 0.012 * S;
  const deskPivotY = totalH - deskBoxH * 0.45;
  const colTopY = deskPivotY - 0.04 * S;
  const colH = Math.max(0.42 * S, colTopY - colBotY);
  const lidHingeY = deskPivotY + deskD * 0.5 * Math.sin(deskTiltRad);
  const lidHingeZ = -deskD * 0.5 * Math.cos(deskTiltRad);
  const sconceY = colBotY + colH * 0.74;
  const sconceOutX = deskW * 0.5 + 0.11 * S;
  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    deskBoxH, deskW, deskD, lidThick, deskTiltRad,
    colBotY, colTopY, colH, deskPivotY, lidHingeY, lidHingeZ,
    sconceY, sconceOutX, hasSpellbook
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matPages = makeMat('mat_book_pages', 'secondary_trim', {
    color: '#EFE2C6', roughness: 0.84, metalness: 0.0
  });
  const matVelvet = makeMat('mat_velvet_cloth', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: '#F4E8D0', roughness: 0.48, metalness: 0.02
  });
  const matGlow = makeMat('mat_arcane_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FFBE4F', roughness: 0.12, metalness: 0.0,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.75 : 0.48,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.48,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_velvet_cloth) matByName.mat_velvet_cloth.color.set(p.velvet);
    if (matByName.mat_arcane_glow) {
      matByName.mat_arcane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_glow, gHex, 1.55);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.48);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.75);
    }
    if (matByName.mat_rune_page_r) {
      setDayEmissive(matByName.mat_rune_page_r, gHex, 0.08);
      setNightEmissive(matByName.mat_rune_page_r, gHex, 0.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Iron Buttress Claw Feet
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.44],
    [L.rPlinthBot * 0.88, L.plinthH * 0.56],
    [0, L.plinthH * 0.56]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('stand_plinth_base', plinthBotGeo, matStone));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH * 0.52],
    [L.rPlinthTop, L.plinthH * 0.52],
    [L.rPlinthTop, L.plinthH * 0.88],
    [L.rPlinthTop * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('stand_plinth_tier', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [0.145 * S, L.plinthH - 0.01 * S],
    [0.155 * S, L.plinthH + 0.018 * S],
    [0.125 * S, L.plinthH + 0.045 * S],
    [0, L.plinthH + 0.045 * S]
  ], 12));
  const baseCollar = makeMesh('stand_base_collar', baseCollarGeo, matIron);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.08 * S, 0.004 * S],
    [0.26 * S, 0.004 * S],
    [0.24 * S, 0.055 * S],
    [0.17 * S, 0.13 * S],
    [0.105 * S, 0.25 * S],
    [0.065 * S, 0.23 * S]
  ], 0.042 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const clawGroup = makeGroup(`stand_claw_grp_${i + 1}`);
    clawGroup.rotation.y = ang;
    const claw = makeMesh(`stand_claw_foot_${i + 1}`, clawGeo, matIron);
    clawGroup.add(claw);
    const rv = makeMesh(`stand_claw_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(0.185 * S, 0.095 * S, 0);
    clawGroup.add(rv);
    animGroup.add(clawGroup);
  }
  clawGeo.dispose();

  // 2. Turned Central Column, Iron Tension Bands & Front Arcane Medallion
  const colProfile = [
    [0, 0],
    [0.118 * S, 0],
    [0.108 * S, L.colH * 0.14],
    [0.084 * S, L.colH * 0.30],
    [0.098 * S, L.colH * 0.52],
    [0.078 * S, L.colH * 0.74],
    [0.112 * S, L.colH * 0.90],
    [0.145 * S, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 12);
  const colMesh = markNamedPart(makeMesh('stand_column', colGeo, matWood));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const bandHeights = [L.colBotY + L.colH * 0.28, L.colBotY + L.colH * 0.72];
  const bandRadii = [0.094 * S, 0.090 * S];
  for (let b = 0; b < 2; b++) {
    const rBand = bandRadii[b];
    const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [rBand, -0.022 * S],
      [rBand + 0.008 * S, 0],
      [rBand, 0.022 * S],
      [0, 0.022 * S]
    ], 12));
    const bMesh = makeMesh(`stand_col_band_${b + 1}`, bGeo, matIron);
    bMesh.position.set(0, bandHeights[b], 0);
    animGroup.add(bMesh);
    bGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5 + Math.PI * 0.25;
      const rv = makeMesh(`stand_band_${b + 1}_rivet_${k + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(a) * (rBand + 0.007 * S), bandHeights[b], Math.sin(a) * (rBand + 0.007 * S));
      animGroup.add(rv);
    }
  }

  // Front Medallion Crest & Rear Iron Spine Chain (4-view polish)
  const medBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.068 * S, -0.012 * S],
    [0.072 * S, 0.006 * S],
    [0.062 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  const medBase = markNamedPart(makeMesh('stand_front_medallion', medBaseGeo, matBrass));
  medBase.rotation.x = Math.PI * 0.5;
  medBase.position.set(0, L.colBotY + L.colH * 0.52, 0.096 * S);
  animGroup.add(medBase);
  medBaseGeo.dispose();

  const matMedDecal = makeCanvasDecal('mat_medallion_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A1F18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rIn = i % 2 === 0 ? w * 0.30 : w * 0.14;
      const px = cx + Math.cos(a) * rIn;
      const py = cy + Math.sin(a) * rIn;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('stand_medallion_decal', medBase, matMedDecal, [0.108 * S, 0.108 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: medBase
  });

  const rearChainGeo = makeTaperedTube([
    [0, L.colBotY + L.colH * 0.72, -0.088 * S],
    [0, L.colBotY + L.colH * 0.54, -0.155 * S],
    [0, L.colBotY + L.colH * 0.28, -0.092 * S]
  ], 0.013 * S, 10, 8, { profile: 'round' });
  const rearChain = makeMesh('stand_rear_chain', rearChainGeo, matIron);
  animGroup.add(rearChain);
  rearChainGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.62, 0.075 * S, L.deskD * 0.58, 0.016 * S, 2, 2.5, 1.18));
  const corbel = markNamedPart(makeMesh('stand_capital_corbel', corbelGeo, matWood));
  corbel.position.set(0, L.colTopY + 0.01 * S, 0);
  animGroup.add(corbel);
  corbelGeo.dispose();

  // 3. Twin Wrought-Iron Side Candle Sconces (Clear of Lid Sweep Arc)
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.056 * S, 0.016 * S],
    [0.048 * S, 0.022 * S],
    [0.026 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 12));
  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.025 * S, 0.055 * S],
    [0.022 * S, 0.115 * S],
    [0.014 * S, 0.122 * S],
    [0, 0.116 * S]
  ], 10);
  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.014 * S],
    [0.013 * S, 0.030 * S],
    [0.006 * S, 0.052 * S],
    [0, 0.064 * S]
  ], 8);

  for (const [idx, sx] of [[1, 1], [2, -1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armGeo = makeTaperedTube([
      [sx * 0.068 * S, L.sconceY - 0.03 * S, 0],
      [sx * (L.sconceOutX * 0.52), L.sconceY - 0.08 * S, 0],
      [sx * (L.sconceOutX * 0.88), L.sconceY - 0.05 * S, 0],
      [sx * L.sconceOutX, L.sconceY + 0.012 * S, 0]
    ], [0.016 * S, 0.013 * S, 0.012 * S, 0.014 * S], 12, 8, { profile: 'rect' });
    const arm = makeMesh(`stand_sconce_arm_${tag}`, armGeo, matIron);
    animGroup.add(arm);
    armGeo.dispose();

    const saucer = makeMesh(`stand_sconce_saucer_${tag}`, saucerGeo, matBrass);
    saucer.position.set(sx * L.sconceOutX, L.sconceY + 0.008 * S, 0);
    animGroup.add(saucer);

    const candle = makeMesh(`stand_candle_${tag}`, candleGeo, matWax);
    candle.position.set(sx * L.sconceOutX, L.sconceY + 0.016 * S, 0);
    candle.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(candle);

    const flame = makeMesh(`stand_candle_flame_${tag}`, flameGeo, matFlame, false);
    flame.position.set(sx * L.sconceOutX, L.sconceY + 0.132 * S, 0);
    animGroup.add(flame);

    addSocket(`slot_${idx}`, animGroup, [sx * L.sconceOutX, L.sconceY + 0.14 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }
  saucerGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();

  // 4. Hollow Recessed Lectern Cabinet (Tilted Toward +Z Viewer, Anchored at Hinge)
  const deskCabinetGroup = makeGroup('stand_desk_cabinet_tilt');
  deskCabinetGroup.position.set(0, L.lidHingeY, L.lidHingeZ);
  deskCabinetGroup.rotation.x = L.deskTiltRad;
  animGroup.add(deskCabinetGroup);

  const cabinetGeo = makeRecessedPanel(
    L.deskW, L.deskBoxH, L.deskD,
    0.044 * S, L.deskBoxH * 0.74, 0.012 * S,
    { upAxis: '+y' }
  );
  const cabinetMesh = markNamedPart(makeMesh('stand_desk_cabinet', cabinetGeo, matWood));
  cabinetMesh.position.set(0, -L.deskBoxH * 0.5, L.deskD * 0.5);
  deskCabinetGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.deskW - 0.098 * S, 0.018 * S, L.deskD - 0.098 * S, 0.006 * S, 1, 2.2);
  const velvetPad = makeMesh('stand_interior_velvet', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, -L.deskBoxH * 0.72, L.deskD * 0.5);
  deskCabinetGroup.add(velvetPad);
  velvetPadGeo.dispose();

  // Secret Compartment Interior Loot: Ancient Scroll + Glowing Arcane Shard
  const scrollGeo = makeLatheProfile([
    [0, -0.13 * S],
    [0.024 * S, -0.13 * S],
    [0.026 * S, 0],
    [0.024 * S, 0.13 * S],
    [0, 0.13 * S]
  ], 10);
  const scrollMesh = makeMesh('stand_secret_scroll', scrollGeo, matPages);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = 0.12;
  scrollMesh.position.set(-0.07 * S, -L.deskBoxH * 0.52, L.deskD * 0.48);
  deskCabinetGroup.add(scrollMesh);
  scrollGeo.dispose();

  const sealGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.032 * S, 10);
  const sealMesh = makeMesh('stand_scroll_seal', sealGeo, matVelvet);
  sealMesh.rotation.z = Math.PI * 0.5;
  sealMesh.rotation.y = 0.12;
  sealMesh.position.set(-0.07 * S, -L.deskBoxH * 0.52, L.deskD * 0.48);
  deskCabinetGroup.add(sealMesh);
  sealGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const shardMesh = markNamedPart(makeMesh('stand_relic_shard', shardGeo, matGlow, false));
  shardMesh.scale.set(0.75, 1.35, 0.75);
  shardMesh.rotation.set(0.35, 0.5, 0.9);
  shardMesh.position.set(0.14 * S, -L.deskBoxH * 0.50, L.deskD * 0.52);
  deskCabinetGroup.add(shardMesh);
  shardGeo.dispose();

  // Front Keyhole Lock Escutcheon on Cabinet
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, 0.036 * S],
    [0.038 * S, 0.036 * S],
    [0.030 * S, -0.036 * S],
    [0, -0.052 * S],
    [-0.030 * S, -0.036 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const escMesh = makeMesh('stand_desk_escutcheon', escGeo, matBrass);
  escMesh.position.set(0, -L.deskBoxH * 0.48, L.deskD + 0.006 * S);
  deskCabinetGroup.add(escMesh);
  escGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const lockGem = makeMesh('stand_desk_lock_gem', lockGemGeo, matGlow, false);
  lockGem.position.set(0, -L.deskBoxH * 0.46, L.deskD + 0.017 * S);
  deskCabinetGroup.add(lockGem);
  lockGemGeo.dispose();

  // 5. Hinged Reading Desk Lid (`lid_pivot` Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidSlopeGroup = makeGroup('stand_lid_slope');
  lidSlopeGroup.rotation.x = L.deskTiltRad;
  lidOffset.add(lidSlopeGroup);

  const lidW = L.deskW + 0.044 * S;
  const lidD = L.deskD + 0.044 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidThick, lidD, 0.012 * S, 2, 2.4);
  const lidMesh = markNamedPart(makeMesh('stand_reading_desk', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5 + 0.002 * S, L.deskD * 0.5);
  lidSlopeGroup.add(lidMesh);
  lidGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.02 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const ledge = markNamedPart(makeMesh('stand_book_ledge', ledgeGeo, matWood));
  ledge.position.set(0, L.lidThick + 0.018 * S, lidD - 0.032 * S);
  lidSlopeGroup.add(ledge);
  ledgeGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.lidThick + 0.012 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`stand_desk_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      cb.position.set(
        sx * (lidW * 0.5 - 0.026 * S),
        L.lidThick * 0.5 + 0.002 * S,
        L.deskD * 0.5 + sz * (lidD * 0.5 - 0.026 * S)
      );
      lidSlopeGroup.add(cb);
    }
  }
  cornerBracketGeo.dispose();

  // Rear Strap Hinges & Cylindrical Knuckles (Back-3/4 Mechanical Integrity)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.11 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`stand_hinge_strap_${tag}`, hingeStrapGeo, matIron);
    strap.position.set(sx * L.deskW * 0.34, L.lidThick + 0.006 * S, 0.04 * S);
    lidSlopeGroup.add(strap);

    const knuckle = makeMesh(`stand_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.deskW * 0.34, 0, -0.012 * S);
    lidPivot.add(knuckle);
  }
  hingeStrapGeo.dispose(); knuckleGeo.dispose(); rivetGeo.dispose();

  // 6. Open Ancient Dungeon Grimoire (Structure Toggle: hasSpellbook)
  if (hasSpellbook) {
    const bookGroup = makeGroup('stand_spellbook_group');
    bookGroup.position.set(0, L.lidThick + 0.002 * S, L.deskD * 0.52);
    lidSlopeGroup.add(bookGroup);

    const halfBookW = 0.215 * S;
    const bookD = 0.31 * S;
    const coverH = 0.014 * S;
    const pageH = 0.036 * S;

    const spineGeo = makeRoundedBox(0.056 * S, coverH + 0.012 * S, bookD + 0.014 * S, 0.009 * S, 2, 2.4);
    const spine = markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeather));
    spine.position.set(0, coverH * 0.6, 0);
    bookGroup.add(spine);
    spineGeo.dispose();

    const coverGeo = makeRoundedBox(halfBookW, coverH, bookD, 0.006 * S, 1, 2.4);
    const pageBlockGeo = makeRoundedBox(halfBookW - 0.018 * S, pageH, bookD - 0.026 * S, 0.008 * S, 2, 2.2);
    const bookCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, coverH + 0.008 * S, 0.042 * S, 0.005 * S, 1, 2.8));

    const matRunePageL = makeCanvasDecal('mat_rune_page_l', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE2C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A4E2D';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#5A2B24';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANA', w * 0.5, 66, w - 64);
      ctx2d.strokeStyle = '#4B3324';
      ctx2d.lineWidth = 4;
      for (let r = 0; r < 6; r++) {
        const y = 96 + r * 30;
        ctx2d.beginPath();
        ctx2d.moveTo(42, y);
        ctx2d.lineTo(w - 42, y);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#8B2635';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.72, 62, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 384, roughness: 0.84, metalness: 0.0 });

    const matRunePageR = makeCanvasDecal('mat_rune_page_r', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE2C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A4E2D';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      const cx = w * 0.5;
      const cy = h * 0.44;
      ctx2d.strokeStyle = '#00B8D4';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 74, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI * 0.5;
        const px = cx + Math.cos(a) * 68;
        const py = cy + Math.sin(a) * 68;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#3B261A';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SIGIL IV', cx, h - 54, w - 64);
    }, {
      width: 256, height: 384, roughness: 0.80, metalness: 0.0,
      emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
      nightUseAccent: true
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const leafGroup = makeGroup(`grimoire_leaf_${tag}`);
      leafGroup.position.set(sx * 0.016 * S, coverH * 0.5, 0);
      leafGroup.rotation.z = sx * 0.08;
      bookGroup.add(leafGroup);

      const cover = markNamedPart(makeMesh(`grimoire_cover_${tag}`, coverGeo, matLeather));
      cover.position.set(sx * halfBookW * 0.5, 0, 0);
      leafGroup.add(cover);

      const pages = markNamedPart(makeMesh(`grimoire_pages_${tag}`, pageBlockGeo, matPages));
      pages.position.set(sx * (halfBookW * 0.48), coverH * 0.5 + pageH * 0.5, 0);
      leafGroup.add(pages);

      mountSurfaceDecal(`grimoire_decal_${tag}`, pages, sx > 0 ? matRunePageL : matRunePageR, [
        (halfBookW - 0.036 * S), (bookD - 0.044 * S)
      ], {
        face: '+y',
        surfaceOffset: 0.004 * S,
        parent: leafGroup
      });

      for (const sz of [-1, 1]) {
        const bc = makeMesh(`grimoire_corner_${tag}_${sz > 0 ? 'f' : 'b'}`, bookCornerGeo, matBrass);
        bc.position.set(sx * (halfBookW - 0.018 * S), 0.002 * S, sz * (bookD * 0.5 - 0.018 * S));
        leafGroup.add(bc);
      }
    }
    coverGeo.dispose(); pageBlockGeo.dispose(); bookCornerGeo.dispose();

    // Gently curled turning page for organic silhouette
    const turnPageGeo = makeSubdividedSheet(halfBookW * 0.84, bookD * 0.86, 0.004 * S, {
      segX: 8, segY: 6, curveZ: 0.035 * S, centered: false
    });
    const turnPage = makeMesh('grimoire_turning_page', turnPageGeo, matPages);
    turnPage.rotation.x = Math.PI * 0.5;
    turnPage.rotation.z = -0.32;
    turnPage.position.set(0.006 * S, coverH + pageH + 0.004 * S, -bookD * 0.43);
    bookGroup.add(turnPage);
    turnPageGeo.dispose();

    // Crimson Silk Ribbon Bookmark + Brass Tassel Weight
    const ribbonGeo = makeTaperedTube([
      [0, coverH + pageH * 0.85, 0.02 * S],
      [0.018 * S, coverH + pageH * 0.82, bookD * 0.48],
      [0.024 * S, coverH + 0.032 * S, bookD * 0.58],
      [0.026 * S, -0.028 * S, bookD * 0.64]
    ], 0.012 * S, 10, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
    const ribbon = makeMesh('grimoire_ribbon_bookmark', ribbonGeo, matVelvet);
    bookGroup.add(ribbon);
    ribbonGeo.dispose();

    const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [0.012 * S, -0.018 * S],
      [0.007 * S, 0],
      [0, 0]
    ], 8));
    const tassel = makeMesh('grimoire_ribbon_tassel', tasselGeo, matBrass);
    tassel.position.set(0.026 * S, -0.028 * S, bookD * 0.64);
    bookGroup.add(tassel);
    tasselGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidSlopeGroup, [
    0, L.lidThick + (hasSpellbook ? 0.068 * S : 0.005 * S), L.deskD * 0.5
  ], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', deskCabinetGroup, [
    0, -L.deskBoxH * 0.46, L.deskD * 0.5
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBot, colMesh, cabinetMesh], {
    name: 'col_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_stand_lid',
    type: 'box',
    parentNode: lidOffset,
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