// Asset: gothic_coffin_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_coffin_stone',
  name: 'Gothic Stone Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'coffin', 'sarcophagus', 'stone', 'crypt', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stone burial cavity for relics, weapons, or status VFX',
    top_stack: 'Top center of hinged stone lid for candles, offerings, or small props',
    slot_1: 'Front-left stepped plinth ledge for crypt candles or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_cathedral', 'mossy_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.55,
      max: 2.25,
      step: 0.05
    },
    hasCryptOrnament: {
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
      label: 'Crypt Granite Sarcophagus',
      values: { colorway: 'crypt_granite', accentColor: '', coffinLength: 1.92, hasCryptOrnament: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Weathered Tomb',
      values: { colorway: 'mossy_limestone', accentColor: '', coffinLength: 1.55, hasCryptOrnament: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Sarcophagus',
      values: { colorway: 'obsidian_cathedral', accentColor: '', coffinLength: 2.25, hasCryptOrnament: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Crypt Seal',
      values: { colorway: 'obsidian_cathedral', accentColor: '#00E5FF', coffinLength: 2.00, hasCryptOrnament: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unsealed Limestone Vault',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', coffinLength: 1.80, hasCryptOrnament: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'dungeon_hanging_brazier',
    'carved_gargoyle_statue'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_cathedral', 'mossy_limestone'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.55, 2.25, 1.92);
  const hasCryptOrnament = options.hasCryptOrnament !== undefined ? Boolean(options.hasCryptOrnament) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasCryptOrnament, openAmount, nightMode, scale: scaleVal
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
    crypt_granite:      { stone: '#767E8A', stoneDark: '#4D5460', iron: '#353B44', brass: '#C79B4B', velvet: '#7E2434', wax: '#EFE4CE', rune: '#00E5FF', flame: '#FF9E2C' },
    obsidian_cathedral: { stone: '#444A56', stoneDark: '#2A2F38', iron: '#232830', brass: '#D4A24C', velvet: '#5C1B3A', wax: '#E8DEC8', rune: '#FF3B6B', flame: '#FF9E2C' },
    mossy_limestone:    { stone: '#8E9285', stoneDark: '#5B6454', iron: '#41464B', brass: '#B68E4C', velvet: '#4A5D3B', wax: '#F2E7D0', rune: '#3FB950', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = coffinLength * S;
  const baseH = 0.44 * S;
  const baseD = 0.76 * S;
  const wallThick = 0.072 * S;
  const cavityDepth = baseH * 0.74;
  const plinthLowerH = 0.075 * S;
  const plinthUpperH = 0.065 * S;
  const plinthLowerW = baseW + 0.30 * S;
  const plinthLowerD = baseD + 0.28 * S;
  const plinthUpperW = baseW + 0.14 * S;
  const plinthUpperD = baseD + 0.12 * S;
  const baseBotY = plinthLowerH + plinthUpperH;
  const cavityFloorY = baseBotY + (baseH - cavityDepth);
  const lidW = baseW + 0.05 * S;
  const lidD = baseD + 0.05 * S;
  const lidH = 0.11 * S;
  const archH = 0.125 * S;
  const lidHingeY = baseBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallThick, cavityDepth,
    plinthLowerH, plinthUpperH, plinthLowerW, plinthLowerD,
    plinthUpperW, plinthUpperD, baseBotY, cavityFloorY,
    lidW, lidD, lidH, archH, lidHingeY, lidHingeZ, smooth
  });

  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_coffin_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_coffin_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_coffin_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.10, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_stone_dark) matByName.mat_coffin_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_wax) matByName.mat_coffin_wax.color.set(p.wax);
    if (matByName.mat_coffin_rune) {
      matByName.mat_coffin_rune.color.set(rColor);
      setDayEmissive(matByName.mat_coffin_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_coffin_rune, rColor, 1.45);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.55);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.85);
    }
  });

  // 1. Stepped Gothic Stone Plinth
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.016 * S, 2, L.smooth));
  const plinthLower = markNamedPart(makeMesh('coffin_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.014 * S, 2, L.smooth));
  const plinthUpper = markNamedPart(makeMesh('coffin_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Hollow Stone Sarcophagus Basin
  const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' }));
  const baseMesh = markNamedPart(makeMesh('coffin_base', baseGeo, matStone));
  baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Corner Buttress Pilasters & Capitals
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.baseH + 0.012 * S, 0.115 * S, 0.014 * S, 2, L.smooth, 0.88));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.036 * S, 0.138 * S, 0.008 * S, 2, L.smooth, 1.08));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - 0.028 * S);
      const pz = sz * (L.baseD * 0.5 - 0.028 * S);

      const pilaster = makeMesh(`coffin_pilaster_${tag}`, pilasterGeo, matStoneDark);
      pilaster.position.set(px, L.baseBotY + L.baseH * 0.5, pz);
      animGroup.add(pilaster);

      const capital = makeMesh(`coffin_capital_${tag}`, capitalGeo, matStone);
      capital.position.set(px, L.baseBotY + L.baseH - 0.012 * S, pz);
      animGroup.add(capital);

      const cornerRivet = makeMesh(`coffin_corner_rivet_${tag}`, rivetGeo, matIron);
      cornerRivet.position.set(px, L.baseBotY + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.024 * S));
      animGroup.add(cornerRivet);
    }
  }
  pilasterGeo.dispose();
  capitalGeo.dispose();

  // 4. Gothic Pointed-Arch Arcade Reliefs (Front +Z & Back -Z for 4-view polish)
  const archSpanW = (L.baseW - 0.34 * S) / 3;
  const archW = Math.min(0.24 * S, archSpanW * 0.74);
  const archHRel = L.baseH * 0.62;
  const archOuterPts = [
    [-archW * 0.5, -archHRel * 0.5],
    [archW * 0.5, -archHRel * 0.5],
    [archW * 0.5, archHRel * 0.14],
    [archW * 0.32, archHRel * 0.36],
    [0, archHRel * 0.52],
    [-archW * 0.32, archHRel * 0.36],
    [-archW * 0.5, archHRel * 0.14]
  ];
  const archHolePts = [
    [-archW * 0.32, -archHRel * 0.36],
    [-archW * 0.32, archHRel * 0.08],
    [-archW * 0.18, archHRel * 0.24],
    [0, archHRel * 0.34],
    [archW * 0.18, archHRel * 0.24],
    [archW * 0.32, archHRel * 0.08],
    [archW * 0.32, -archHRel * 0.36]
  ];
  const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuterPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [archHolePts]
  }));
  const archBackGeo = makeRoundedBox(archW * 0.62, archHRel * 0.68, 0.012 * S, 0.004 * S, 1, 2.4);

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [idx, ox] of [-archSpanW, 0, archSpanW].entries()) {
      if (sz > 0 && idx === 1) continue;
      const archFrame = makeMesh(`coffin_arch_${faceTag}_${idx + 1}`, archFrameGeo, matStoneDark);
      archFrame.position.set(ox, L.baseBotY + L.baseH * 0.48, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(archFrame);

      const archBack = makeMesh(`coffin_arch_recess_${faceTag}_${idx + 1}`, archBackGeo, matIron);
      archBack.position.set(ox, L.baseBotY + L.baseH * 0.44, sz * (L.baseD * 0.5 + 0.002 * S));
      animGroup.add(archBack);
    }
  }
  archFrameGeo.dispose();
  archBackGeo.dispose();

  // 5. Front Lock Escutcheon, Glowing Rune Seal & Engraved Inscription Decal
  const lockShieldPts = [
    [-0.085 * S, 0.068 * S],
    [0.085 * S, 0.068 * S],
    [0.072 * S, -0.048 * S],
    [0, -0.105 * S],
    [-0.072 * S, -0.048 * S]
  ];
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockShieldPts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const lockRune = markNamedPart(makeMesh('coffin_lock_rune', lockRuneGeo, matRune, false));
  lockRune.position.set(0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockRune);
  lockRuneGeo.dispose();

  const matInscriptionDecal = makeCanvasDecal('mat_coffin_inscription_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C79B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#767E8A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.18 });
  mountSurfaceDecal('coffin_front_inscription', baseMesh, matInscriptionDecal, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Side Carrying Rings & Stone Brackets (+X and -X)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.11 * S, 0.11 * S, 0.010 * S, 2, L.smooth));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`coffin_end_bracket_${tag}`, bracketGeo, matStoneDark);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.baseBotY + L.baseH * 0.52, 0);
    animGroup.add(bracket);

    const ring = makeMesh(`coffin_carry_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.036 * S), L.baseBotY + L.baseH * 0.44, 0);
    animGroup.add(ring);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  // 7. Interior Velvet Liner & Optional Burial Relic
  const innerW = L.baseW - L.wallThick * 2 - 0.035 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.035 * S;
  const linerH = 0.048 * S;
  const linerGeo = makeRoundedBox(innerW, linerH, innerD, 0.016 * S, 2, 2.2);
  const linerMesh = markNamedPart(makeMesh('coffin_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasCryptOrnament) {
    const pillowGeo = makeSmoothBlob(0.16 * S, {
      wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 0.72, scaleY: 0.42, scaleZ: 1.25, seed: 11
    });
    const pillow = makeMesh('coffin_burial_pillow', pillowGeo, matVelvet);
    pillow.position.set(-innerW * 0.34, L.cavityFloorY + linerH + 0.042 * S, 0);
    animGroup.add(pillow);
    pillowGeo.dispose();

    const relicY = L.cavityFloorY + linerH + 0.032 * S;
    const bladeLen = Math.min(innerW * 0.54, 0.88 * S);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.072 * S, 0.048 * S, 0.018 * S, 0.82));
    const relicBlade = markNamedPart(makeMesh('coffin_relic_blade', bladeGeo, matIron));
    relicBlade.rotation.z = -Math.PI * 0.5;
    relicBlade.position.set(-0.08 * S, relicY, 0);
    animGroup.add(relicBlade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.24 * S, 0.008 * S, 2, 2.6));
    const relicGuard = makeMesh('coffin_relic_guard', guardGeo, matBrass);
    relicGuard.position.set(-0.10 * S, relicY, 0);
    animGroup.add(relicGuard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.095 * S], [0.016 * S, -0.095 * S], [0.020 * S, 0], [0.016 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const relicGrip = makeMesh('coffin_relic_grip', gripGeo, matBrass);
    relicGrip.rotation.z = Math.PI * 0.5;
    relicGrip.position.set(-0.20 * S, relicY, 0);
    animGroup.add(relicGrip);
    gripGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const relicPommel = makeMesh('coffin_relic_pommel', pommelGemGeo, matRune, false);
    relicPommel.position.set(-0.31 * S, relicY, 0);
    animGroup.add(relicPommel);
    pommelGemGeo.dispose();
  }

  // 8. Articulated Hinged Stone Lid (Zeroed Rest Pose + Hollow Vaulted Geometry)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.90, L.archH, {
    hollow: true, wallThickness: 0.044 * S
  }));
  const lidMesh = markNamedPart(makeMesh('coffin_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Forged Iron Rear Hinge Knuckles (Bridging Base & Lid)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.052 * S, 0.064 * S, 0.012 * S, 2, 2.4));
  for (const [hIdx, hx] of [-L.baseW * 0.34, 0, L.baseW * 0.34].entries()) {
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hIdx + 1}`, hingeGeo, matIron);
    knuckle.position.set(hx, 0.008 * S, -0.008 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Hollow Iron Lid Straps & Rivets
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.014 * S, L.lidD + 0.022 * S, L.lidD * 0.90 + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`coffin_lid_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const sz of [-1, 1]) {
      const bRivet = makeMesh(`coffin_lid_rivet_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(bx, L.lidH * 0.55, L.baseD * 0.5 + sz * (L.lidD * 0.5 + 0.012 * S));
      lidOffset.add(bRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Sculpted Gothic Cross Relief & Glowing Crown Medallion on Lid Top (Top-Down Hero Detail)
  const lidCrownY = L.lidH + L.archH;
  const crossLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.72, 0.036 * S, 0.105 * S, 0.010 * S, 2, L.smooth));
  const crossLong = markNamedPart(makeMesh('coffin_lid_cross_long', crossLongGeo, matStoneDark));
  crossLong.position.set(0, lidCrownY + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(crossLong);
  crossLongGeo.dispose();

  const crossArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, L.lidD * 0.56, 0.010 * S, 2, L.smooth));
  const crossArm = markNamedPart(makeMesh('coffin_lid_cross_arm', crossArmGeo, matStoneDark));
  crossArm.position.set(-L.lidW * 0.14, lidCrownY + 0.012 * S, L.baseD * 0.5);
  lidOffset.add(crossArm);
  crossArmGeo.dispose();

  const medallionBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.030 * S, 0.155 * S, 0.018 * S, 2, 2.2));
  const medallionBezel = makeMesh('coffin_lid_medallion_bezel', medallionBezelGeo, matBrass);
  medallionBezel.position.set(-L.lidW * 0.14, lidCrownY + 0.028 * S, L.baseD * 0.5);
  medallionBezel.rotation.y = Math.PI * 0.25;
  lidOffset.add(medallionBezel);
  medallionBezelGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const crownGem = markNamedPart(makeMesh('coffin_lid_rune_gem', crownGemGeo, matRune, false));
  crownGem.position.set(-L.lidW * 0.14, lidCrownY + 0.052 * S, L.baseD * 0.5);
  crownGem.scale.set(1.0, 0.55, 1.0);
  lidOffset.add(crownGem);
  crownGemGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.026 * S, 0.008 * S, 2, 2.6));
  const lidHasp = makeMesh('coffin_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.012 * S, L.baseD + 0.024 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 9. Optional Crypt Ornaments: Asymmetric Pillar Candles & Draped Iron Chains
  if (hasCryptOrnament) {
    const candleSpecs = [
      { name: 'candle_fl_tall',  x:  L.plinthLowerW * 0.44, z:  L.plinthLowerD * 0.40, r: 0.032 * S, h: 0.175 * S },
      { name: 'candle_fl_short', x:  L.plinthLowerW * 0.37, z:  L.plinthLowerD * 0.43, r: 0.026 * S, h: 0.115 * S },
      { name: 'candle_fr_solo',  x: -L.plinthLowerW * 0.43, z:  L.plinthLowerD * 0.41, r: 0.030 * S, h: 0.145 * S }
    ];
    const flameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.012 * S], [0.014 * S, 0.026 * S], [0.006 * S, 0.044 * S], [0, 0.054 * S]
    ], 8);

    for (const c of candleSpecs) {
      const waxPoolGeo = makeLatheProfile([
        [0, 0], [c.r * 1.45, 0], [c.r * 1.32, 0.014 * S], [0, 0.018 * S]
      ], 10);
      const waxPool = makeMesh(`${c.name}_pool`, waxPoolGeo, matWax);
      waxPool.position.set(c.x, L.plinthLowerH - 0.006 * S, c.z);
      animGroup.add(waxPool);
      waxPoolGeo.dispose();

      const bodyGeo = makeLatheProfile([
        [0, 0], [c.r * 1.04, 0], [c.r * 0.96, c.h * 0.55], [c.r * 1.02, c.h * 0.94], [c.r * 0.85, c.h], [0, c.h]
      ], 10);
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;
      const candleBody = makeMesh(c.name, bodyGeo, matWax);
      candleBody.position.set(c.x, L.plinthLowerH - 0.008 * S, c.z);
      candleBody.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(candleBody);
      bodyGeo.dispose();

      const flame = makeMesh(`${c.name}_flame`, flameGeo, matFlame, false);
      flame.position.set(
        c.x - Math.sin(tiltZ) * c.h,
        L.plinthLowerH + c.h - 0.004 * S,
        c.z + Math.sin(tiltX) * c.h
      );
      animGroup.add(flame);
    }
    flameGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const chainPts = [
        [sx * (L.baseW * 0.5 + 0.034 * S), L.baseBotY + L.baseH * 0.40, 0],
        [sx * (L.baseW * 0.5 + 0.085 * S), L.baseBotY + L.baseH * 0.20, 0.04 * S],
        [sx * (L.plinthUpperW * 0.5 + 0.012 * S), L.plinthLowerH + L.plinthUpperH * 0.45, 0.14 * S],
        [sx * (L.plinthLowerW * 0.46), L.plinthLowerH - 0.012 * S, 0.22 * S]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.016 * S, 12, 8, { profile: 'round' });
      const chain = makeMesh(`coffin_anchor_chain_${tag}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }
  }

  // 10. Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidCrownY + 0.045 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthLowerW * 0.42, L.plinthLowerH, L.plinthLowerD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper, baseMesh], {
    name: 'col_coffin_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidMesh], {
    name: 'col_coffin_lid',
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