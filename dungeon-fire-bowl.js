// Asset: dungeon_fire_bowl | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Sculpted dungeon iron brazier on a chiseled octagonal stone plinth with glowing embers, charred logs, and arcane rune medallions.

export const meta = {
  id: 'dungeon_fire_bowl',
  name: 'Dungeon Fire Bowl',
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
  affordances: ['placeable_floor', 'light_source', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'fire_bowl', 'brazier', 'flame', 'lighting', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the fire bowl hearth for flame VFX, offerings, or glowing relics',
    top_stack: 'Upper emitter anchor above the brazier bowl for light, smoke, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_sanctum', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasFlamesAndRunes: {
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
      label: 'Forged Iron Brazier',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        bowlHeight: 1.15,
        legCount: 3,
        hasFlamesAndRunes: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Smoldering Bowl',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        bowlHeight: 0.80,
        legCount: 3,
        hasFlamesAndRunes: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sanctum Fire Bowl',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '',
        bowlHeight: 1.50,
        legCount: 4,
        hasFlamesAndRunes: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Soulfire Crypt Brazier',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        bowlHeight: 1.25,
        legCount: 4,
        hasFlamesAndRunes: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Wide Quad-Legged Hearth',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '#FF3B6B',
        bowlHeight: 0.95,
        legCount: 4,
        hasFlamesAndRunes: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'stone_dungeon_pillar',
    'stylized_treasure_chest',
    'iron_dungeon_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_sanctum', 'obsidian_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.80, 1.55, 1.15);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasFlamesAndRunes = options.hasFlamesAndRunes !== undefined ? Boolean(options.hasFlamesAndRunes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, legCount, hasFlamesAndRunes, nightMode, scale: scaleVal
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
    forged_iron: {
      stone: '#737B86',
      iron: '#3A414A',
      brass: '#D4A24C',
      charcoal: '#2E2A28',
      ember: '#FF6B1A',
      flameCore: '#FFE27A',
      flameOuter: '#FF8A1F'
    },
    gilded_sanctum: {
      stone: '#9C9488',
      iron: '#48433E',
      brass: '#E2B44F',
      charcoal: '#332C26',
      ember: '#FF7B24',
      flameCore: '#FFF1A8',
      flameOuter: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#525964',
      iron: '#2C323B',
      brass: '#9AA6B5',
      charcoal: '#23262C',
      ember: '#38B6FF',
      flameCore: '#B8F6FF',
      flameOuter: '#00C8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? '#FFF6E5' : pal.flameCore;

  const S = scaleVal;
  const totalH = bowlHeight * S;
  const plinthH = 0.13 * S;
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.36 * S;
  const bowlH = clamp(totalH * 0.34, 0.28 * S, 0.44 * S, 0.36 * S);
  const bowlTopY = totalH;
  const bowlBotY = bowlTopY - bowlH;
  const rBowlBot = 0.21 * S;
  const rBowlMid = 0.41 * S;
  const rBowlRim = 0.47 * S;
  const bowlWallThick = 0.044 * S;
  const rCenterCol = 0.105 * S;
  const emberY = bowlTopY - bowlH * 0.30;
  const rPlaque = 0.068 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    bowlH, bowlTopY, bowlBotY, rBowlBot, rBowlMid, rBowlRim, bowlWallThick,
    rCenterCol, emberY, rPlaque, legCount, hasFlamesAndRunes
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'secondary_trim', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: false
  });

  registerMaterialEffect(matEmber, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });
  registerMaterialEffect(matFlameOuter, { pulseHz: 2.2, pulseAmpRange: [0.82, 1.30] });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#242931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = w * 0.04;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.lineTo(cx + r * 0.34, cy);
    ctx2d.lineTo(cx, cy + r * 0.56);
    ctx2d.lineTo(cx - r * 0.34, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.lineTo(cx, cy + r * 0.56);
    ctx2d.stroke();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.10 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fOuterHex = rHex(applied.accentColor, p.flameOuter);
    const fCoreHex = applied.accentColor ? '#FFF6E5' : p.flameCore;
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame_outer) {
      matByName.mat_brazier_flame_outer.color.set(fOuterHex);
      setDayEmissive(matByName.mat_brazier_flame_outer, fOuterHex, 0.55);
      setNightEmissive(matByName.mat_brazier_flame_outer, fOuterHex, 1.65);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(fCoreHex);
      setDayEmissive(matByName.mat_brazier_flame_core, fCoreHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame_core, fCoreHex, 1.85);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, eHex, 0.22);
      setNightEmissive(matByName.mat_brazier_rune_decal, eHex, 1.10);
    }
  });

  // 1. Octagonal chiseled stone plinth + inset upper collar
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.48],
    [L.rPlinthBot * 0.90, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.68],
    [L.rPlinthTop, L.plinthH * 0.92],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rCenterCol * 1.62, L.plinthH - 0.012 * S],
    [L.rCenterCol * 1.54, L.plinthH + 0.036 * S],
    [L.rCenterCol * 1.32, L.plinthH + 0.052 * S],
    [0, L.plinthH + 0.052 * S]
  ], lodSeg(16, 10)));
  const plinthCollar = markNamedPart(makeMesh('brazier_plinth_collar', plinthCollarGeo, matIron));
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  // 2. Central forged baluster column + brass collar rings
  const colBotY = L.plinthH + 0.028 * S;
  const colTopY = L.bowlBotY + 0.042 * S;
  const colSpan = Math.max(0.18 * S, colTopY - colBotY);
  const colGeo = makeLatheProfile([
    [0, colBotY],
    [L.rCenterCol * 1.24, colBotY],
    [L.rCenterCol * 0.94, colBotY + colSpan * 0.22],
    [L.rCenterCol * 1.32, colBotY + colSpan * 0.50],
    [L.rCenterCol * 0.88, colBotY + colSpan * 0.78],
    [L.rCenterCol * 1.28, colTopY],
    [0, colTopY]
  ], lodSeg(18, 12));
  const colMesh = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const colRingGeo = new THREE.TorusGeometry(L.rCenterCol * 1.32, 0.018 * S, 8, lodSeg(18, 12));
  const colRingMid = makeMesh('brazier_col_ring_mid', colRingGeo, matBrass);
  colRingMid.rotation.x = Math.PI * 0.5;
  colRingMid.position.set(0, colBotY + colSpan * 0.50, 0);
  animGroup.add(colRingMid);
  colRingGeo.dispose();

  const colRingTopGeo = new THREE.TorusGeometry(L.rCenterCol * 1.26, 0.016 * S, 8, lodSeg(18, 12));
  const colRingTop = makeMesh('brazier_col_ring_top', colRingTopGeo, matBrass);
  colRingTop.rotation.x = Math.PI * 0.5;
  colRingTop.position.set(0, colTopY - 0.022 * S, 0);
  animGroup.add(colRingTop);
  colRingTopGeo.dispose();

  // 3. Sculpted hollow iron fire bowl basin (watertight concave lathe)
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot * 0.78, L.bowlBotY + 0.008 * S],
    [L.rBowlBot, L.bowlBotY + L.bowlH * 0.14],
    [L.rBowlMid * 0.84, L.bowlBotY + L.bowlH * 0.36],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlRim * 0.96, L.bowlTopY - 0.048 * S],
    [L.rBowlRim, L.bowlTopY - 0.022 * S],
    [L.rBowlRim, L.bowlTopY],
    [L.rBowlRim - L.bowlWallThick, L.bowlTopY],
    [L.rBowlRim - L.bowlWallThick * 1.15, L.bowlTopY - 0.036 * S],
    [L.rBowlMid - L.bowlWallThick * 1.25, L.bowlBotY + L.bowlH * 0.54],
    [L.rBowlBot * 0.82, L.bowlBotY + L.bowlH * 0.24],
    [0, L.bowlBotY + L.bowlH * 0.20]
  ], lodSeg(24, 16), null, 34);
  const bowlMesh = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 4. Forged brass rim hoop, belly hoop, and chunky domed rivets
  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim + 0.004 * S, 0.022 * S, 10, lodSeg(24, 16));
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.bowlTopY - 0.026 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBowlMid * 0.87, 0.015 * S, 8, lodSeg(24, 16));
  const bellyBand = makeMesh('brazier_belly_band', bellyBandGeo, matBrass);
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, L.bowlBotY + L.bowlH * 0.38, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetCount = L.legCount * 3;
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (let ri = 0; ri < rivetCount; ri++) {
    const ang = (ri / rivetCount) * Math.PI * 2;
    const rivet = makeMesh(`brazier_rim_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rBowlRim + 0.018 * S),
      L.bowlTopY - 0.026 * S,
      Math.sin(ang) * (L.rBowlRim + 0.018 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Curved forged iron support legs, foot claws, cross-struts, and hanging side rings
  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.115 * S, 0.014 * S, 1, 2.5));
  const bossGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, lodSeg(16, 10));
  const legStartAngle = L.legCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25;

  for (let li = 0; li < L.legCount; li++) {
    const ang = legStartAngle + (li / L.legCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const p0 = [ca * L.rPlinthTop * 0.80, L.plinthH - 0.015 * S, sa * L.rPlinthTop * 0.80];
    const p1 = [ca * L.rPlinthBot * 0.94, L.plinthH + (L.bowlBotY - L.plinthH) * 0.36, sa * L.rPlinthBot * 0.94];
    const p2 = [ca * L.rBowlMid * 0.90, L.bowlBotY + L.bowlH * 0.10, sa * L.rBowlMid * 0.90];
    const p3 = [ca * (L.rBowlMid + 0.012 * S), L.bowlBotY + L.bowlH * 0.58, sa * (L.rBowlMid + 0.012 * S)];
    const p4 = [ca * (L.rBowlRim + 0.008 * S), L.bowlTopY - 0.020 * S, sa * (L.rBowlRim + 0.008 * S)];

    const legGeo = makeTaperedTube([p0, p1, p2, p3, p4], [0.032 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.022 * S], lodSeg(16, 10), 8, {
      profile: 'rect',
      aspect: 1.35,
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${li + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const claw = makeMesh(`brazier_foot_claw_${li + 1}`, clawGeo, matBrass);
    claw.position.set(ca * L.rPlinthTop * 0.82, L.plinthH + 0.014 * S, sa * L.rPlinthTop * 0.82);
    claw.rotation.y = Math.atan2(ca, sa);
    animGroup.add(claw);

    const strutA = [ca * L.rCenterCol * 0.85, colBotY + colSpan * 0.44, sa * L.rCenterCol * 0.85];
    const strutB = [ca * L.rPlinthBot * 0.90, L.plinthH + (L.bowlBotY - L.plinthH) * 0.42, sa * L.rPlinthBot * 0.90];
    makeStrutBetween(`brazier_leg_strut_${li + 1}`, strutA, strutB, [0.018 * S, 0.016 * S], matIron, {
      embed: 0.020 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const bossPos = [ca * (L.rBowlMid + 0.024 * S), L.bowlBotY + L.bowlH * 0.58, sa * (L.rBowlMid + 0.024 * S)];
    const boss = makeMesh(`brazier_ring_boss_${li + 1}`, bossGeo, matBrass);
    boss.position.set(bossPos[0], bossPos[1], bossPos[2]);
    animGroup.add(boss);

    const ring = makeMesh(`brazier_side_ring_${li + 1}`, ringGeo, matIron);
    ring.position.set(
      ca * (L.rBowlMid + 0.044 * S),
      L.bowlBotY + L.bowlH * 0.58 - 0.048 * S,
      sa * (L.rBowlMid + 0.044 * S)
    );
    ring.rotation.y = Math.atan2(ca, sa);
    ring.rotation.x = 0.14;
    animGroup.add(ring);
  }
  clawGeo.dispose();
  bossGeo.dispose();
  ringGeo.dispose();

  // 6. Hearth ember mound, charred logs, and glowing coal chunks
  const emberGeo = makeSmoothBlob(L.rBowlRim * 0.64, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.10,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.34,
    scaleZ: 1.0,
    seed: 19
  });
  const emberMound = markNamedPart(makeMesh('brazier_ember_mound', emberGeo, matEmber, false));
  emberMound.position.set(0, L.emberY, 0);
  animGroup.add(emberMound);
  emberGeo.dispose();

  const logHalfLen = L.rBowlRim * 0.54;
  for (let ci = 0; ci < 4; ci++) {
    const yaw = (ci / 4) * Math.PI + (rand() - 0.5) * 0.22;
    const tilt = 0.16 + rand() * 0.12;
    const liftY = L.emberY + 0.036 * S + (ci % 2) * 0.028 * S;
    const dx = Math.cos(yaw) * logHalfLen;
    const dz = Math.sin(yaw) * logHalfLen;
    const logGeo = makeTaperedTube(
      [[-dx, -Math.sin(tilt) * logHalfLen * 0.45, -dz], [0, 0.016 * S, 0], [dx, Math.sin(tilt) * logHalfLen * 0.65, dz]],
      [0.036 * S, 0.042 * S, 0.032 * S],
      8,
      7,
      { capEnds: true }
    );
    const logMesh = makeMesh(`brazier_charred_log_${ci + 1}`, logGeo, matCharcoal);
    logMesh.position.set((rand() - 0.5) * 0.05 * S, liftY, (rand() - 0.5) * 0.05 * S);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.042 * S, 0)));
  for (let ki = 0; ki < 5; ki++) {
    const a = (ki / 5) * Math.PI * 2 + 0.35;
    const rad = L.rBowlRim * (0.28 + (ki % 2) * 0.14);
    const coal = makeMesh(`brazier_glowing_coal_${ki + 1}`, coalGeo, ki % 2 === 0 ? matEmber : matCharcoal, false);
    coal.position.set(Math.cos(a) * rad, L.emberY + 0.035 * S + (ki % 2) * 0.015 * S, Math.sin(a) * rad);
    coal.rotation.set(0.4 * ki, 0.9 * ki, 0.25 * ki);
    coal.scale.set(1.15, 0.78, 0.96);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 7. Conditional stylized flame cluster (under core_pivot) & front/back arcane rune plaques
  if (L.hasFlamesAndRunes) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberY + 0.03 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.3 }
    }));

    const coreFlameGeo = makeTaperedTube([
      [0, -0.02 * S, 0],
      [0.018 * S, 0.09 * S, -0.012 * S],
      [-0.014 * S, 0.21 * S, 0.014 * S],
      [0.006 * S, 0.34 * S, 0]
    ], [0.095 * S, 0.078 * S, 0.042 * S, 0.004 * S], lodSeg(12, 8), 8, { capEnds: true });
    const coreFlame = markNamedPart(makeMesh('brazier_flame_core', coreFlameGeo, matFlameCore, false));
    corePivot.add(coreFlame);
    coreFlameGeo.dispose();

    for (let fi = 0; fi < 4; fi++) {
      const fa = (fi / 4) * Math.PI * 2 + 0.42;
      const ca = Math.cos(fa);
      const sa = Math.sin(fa);
      const rOff = 0.115 * S;
      const tipH = (0.23 + (fi % 2) * 0.065) * S;
      const outerGeo = makeTaperedTube([
        [ca * rOff * 0.72, -0.015 * S, sa * rOff * 0.72],
        [ca * rOff * 1.18, tipH * 0.36, sa * rOff * 1.18],
        [ca * rOff * 0.82 - sa * 0.032 * S, tipH * 0.72, sa * rOff * 0.82 + ca * 0.032 * S],
        [ca * rOff * 0.35, tipH, sa * rOff * 0.35]
      ], [0.064 * S, 0.052 * S, 0.028 * S, 0.004 * S], lodSeg(10, 7), 7, { capEnds: true });
      const outerFlame = makeMesh(`brazier_flame_tongue_${fi + 1}`, outerGeo, matFlameOuter, false);
      corePivot.add(outerFlame);
      outerGeo.dispose();
    }

    const discPts = [];
    for (let di = 0; di < 12; di++) {
      const a = (di / 12) * Math.PI * 2;
      discPts.push([Math.cos(a) * L.rPlaque, Math.sin(a) * L.rPlaque]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.024 * S, 0.005 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    for (const [tag, sz, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
      const plaque = markNamedPart(makeMesh(`brazier_rune_plaque_${tag}`, plaqueGeo, matBrass));
      plaque.position.set(0, L.bowlBotY + L.bowlH * 0.56, sz * (L.rBowlMid + 0.006 * S));
      animGroup.add(plaque);
      const decalDiameter = L.rPlaque * 1.66;
      mountSurfaceDecal(`brazier_rune_decal_${tag}`, plaque, matRuneDecal, [decalDiameter, decalDiameter], {
        face,
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
    plaqueGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.emberY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + (L.hasFlamesAndRunes ? 0.34 * S : 0.06 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_fire_bowl_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}