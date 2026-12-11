// Asset: dungeon_brazier_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_brazier_stand',
  name: 'Dungeon Brazier Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'stand', 'lamp', 'torch', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed inside the iron fire bowl for custom flame or ritual VFX',
    top_stack: 'Above the fire bowl rim for smoke plumes, floating runes, or hanging accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.85,
      max: 1.85,
      step: 0.05
    },
    legCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasGuardCage: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Tripod',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 1.28, legCount: 3, hasGuardCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Basin',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 0.85, legCount: 3, hasGuardCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Brazier',
      values: { colorway: 'gilded_crypt', accentColor: '', standHeight: 1.80, legCount: 4, hasGuardCage: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Soulfire Night',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', standHeight: 1.35, legCount: 3, hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Four-Leg Altar',
      values: { colorway: 'gilded_crypt', accentColor: '#FF3B6B', standHeight: 1.10, legCount: 4, hasGuardCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'dungeon_iron_gate',
    'stone_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.85, 1.28);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, legCount, hasGuardCage, nightMode, scale: scaleVal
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
      stone: '#6B727D',
      iron: '#363D47',
      brass: '#C99642',
      charcoal: '#262428',
      ember: '#E85A1B',
      flame: '#FF9E2C'
    },
    gilded_crypt: {
      stone: '#7D7970',
      iron: '#3F3A36',
      brass: '#E2B34B',
      charcoal: '#2A2524',
      ember: '#E04826',
      flame: '#FFB833'
    },
    arcane_obsidian: {
      stone: '#484D5C',
      iron: '#2A303D',
      brass: '#9FAAB8',
      charcoal: '#1E212B',
      ember: '#1A9CE0',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH1 = 0.085 * S;
  const plinthH2 = 0.060 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.37 * S;
  const rPlinthMid = 0.33 * S;
  const rPlinthTop = 0.28 * S;

  const bowlH = 0.25 * S;
  const bowlTopY = totalH - 0.16 * S;
  const bowlBotY = bowlTopY - bowlH;
  const bowlInnerFloorY = bowlBotY + 0.075 * S;
  const rBowlBot = 0.145 * S;
  const rBowlMid = 0.285 * S;
  const rBowlTop = 0.325 * S;

  const rCol = 0.052 * S;
  const colSpanH = Math.max(0.28 * S, bowlBotY - plinthTopY);
  const midRingY = plinthTopY + colSpanH * 0.48;
  const rMidRing = 0.175 * S;
  const emberCenterY = bowlInnerFloorY + 0.065 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthH1,
    plinthH2,
    plinthTopY,
    rPlinthBot,
    rPlinthMid,
    rPlinthTop,
    bowlH,
    bowlTopY,
    bowlBotY,
    bowlInnerFloorY,
    rBowlBot,
    rBowlMid,
    rBowlTop,
    rCol,
    colSpanH,
    midRingY,
    rMidRing,
    emberCenterY,
    legCount,
    hasGuardCage
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.26,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.15 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.75);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 2.15);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Primary Grounded Base)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH1 * 0.72],
    [L.rPlinthMid, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('brazier_plinth_base', plinthBotGeo, matStone));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.010 * S],
    [L.rPlinthTop + 0.018 * S, L.plinthH1 - 0.010 * S],
    [L.rPlinthTop + 0.012 * S, L.plinthTopY - 0.016 * S],
    [L.rPlinthTop - 0.012 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('brazier_plinth_tier', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // Front Carved Crest Plaque + Decal on Plinth (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH1 * 0.52, L.rPlinthBot * 0.90);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B34B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('brazier_plaque_rune', plaqueMesh, matRuneDecal, [0.125 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Central Forged Iron Pedestal Column & Brass Collars
  const colBotY = L.plinthTopY - 0.020 * S;
  const colTopY = L.bowlBotY + 0.035 * S;
  const colMidY = (colBotY + colTopY) * 0.5;
  const colGeo = makeLatheProfile([
    [0, colBotY],
    [L.rCol * 1.95, colBotY],
    [L.rCol * 1.75, colBotY + 0.045 * S],
    [L.rCol * 1.15, colBotY + 0.095 * S],
    [L.rCol * 0.96, colMidY - 0.08 * S],
    [L.rCol * 1.48, colMidY],
    [L.rCol * 0.96, colMidY + 0.08 * S],
    [L.rCol * 1.18, colTopY - 0.06 * S],
    [L.rCol * 1.85, colTopY],
    [0, colTopY]
  ], 14);
  const colMesh = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rCol * 1.25, 0.018 * S, 8, 16);
  const collarLow = makeMesh('brazier_collar_low', collarGeo, matBrass);
  collarLow.rotation.x = Math.PI / 2;
  collarLow.position.set(0, colBotY + 0.055 * S, 0);
  animGroup.add(collarLow);

  const collarHigh = makeMesh('brazier_collar_high', collarGeo, matBrass);
  collarHigh.rotation.x = Math.PI / 2;
  collarHigh.position.set(0, colTopY - 0.048 * S, 0);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rMidRing, 0.020 * S, 10, 24);
  const midRing = markNamedPart(makeMesh('brazier_mid_brace_ring', midRingGeo, matIron));
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, L.midRingY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  // 3. Splayed Forged Iron Legs, Claw Feet, Struts & Rivets
  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.115 * S, 0.012 * S, 2, 2.4, 0.82));
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  const legPhase = L.legCount === 3 ? Math.PI / 6 : Math.PI / 4;
  for (let i = 0; i < L.legCount; i++) {
    const ang = legPhase + (i * Math.PI * 2) / L.legCount;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const rFoot = L.rPlinthTop * 0.78;
    const rKnee = L.rMidRing;
    const rUpper = L.rBowlMid * 0.86;

    const legPts = [
      [cx * rFoot, L.plinthTopY - 0.012 * S, cz * rFoot],
      [cx * (rFoot * 0.94), L.plinthTopY + L.colSpanH * 0.22, cz * (rFoot * 0.94)],
      [cx * rKnee, L.midRingY, cz * rKnee],
      [cx * (rUpper * 0.94), L.bowlBotY - 0.03 * S, cz * (rUpper * 0.94)],
      [cx * (rUpper * 0.88), L.bowlBotY + L.bowlH * 0.45, cz * (rUpper * 0.88)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.028 * S, 0.024 * S, 0.022 * S, 0.024 * S, 0.026 * S], 12, 6, {
      profile: 'rect',
      aspect: 1.35,
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footMesh = makeMesh(`brazier_claw_foot_${i + 1}`, clawFootGeo, matIron);
    footMesh.position.set(cx * (rFoot + 0.012 * S), L.plinthTopY + 0.014 * S, cz * (rFoot + 0.012 * S));
    footMesh.rotation.y = Math.atan2(cx, cz);
    animGroup.add(footMesh);

    makeStrutBetween(
      `brazier_leg_strut_${i + 1}`,
      [0, colMidY, 0],
      [cx * rKnee, L.midRingY, cz * rKnee],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const bossMesh = makeMesh(`brazier_leg_boss_${i + 1}`, bossGeo, matBrass);
    bossMesh.position.set(cx * (rUpper * 0.96), L.bowlBotY + L.bowlH * 0.36, cz * (rUpper * 0.96));
    bossMesh.rotation.y = Math.atan2(cx, cz);
    animGroup.add(bossMesh);

    const ringRivet = makeMesh(`brazier_ring_rivet_${i + 1}`, rivetGeo, matBrass);
    ringRivet.position.set(cx * (rKnee + 0.018 * S), L.midRingY, cz * (rKnee + 0.018 * S));
    animGroup.add(ringRivet);
  }
  clawFootGeo.dispose();
  bossGeo.dispose();

  // 4. Watertight Double-Walled Concave Fire Bowl
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + 0.015 * S],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.48],
    [L.rBowlTop, L.bowlTopY - 0.022 * S],
    [L.rBowlTop + 0.018 * S, L.bowlTopY - 0.008 * S],
    [L.rBowlTop + 0.010 * S, L.bowlTopY + 0.012 * S],
    [L.rBowlTop - 0.032 * S, L.bowlTopY + 0.012 * S],
    [L.rBowlTop - 0.052 * S, L.bowlTopY - 0.028 * S],
    [L.rBowlMid - 0.068 * S, L.bowlInnerFloorY + 0.045 * S],
    [L.rBowlBot - 0.045 * S, L.bowlInnerFloorY],
    [0, L.bowlInnerFloorY]
  ], 20);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBowlMid + 0.008 * S, 0.018 * S, 8, 24);
  const bellyBand = markNamedPart(makeMesh('brazier_bowl_band', bellyBandGeo, matBrass));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.bowlBotY + L.bowlH * 0.56, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const studCount = L.legCount * 2;
  for (let i = 0; i < studCount; i++) {
    const a = (i * Math.PI * 2) / studCount;
    const stud = makeMesh(`brazier_bowl_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(
      Math.cos(a) * (L.rBowlMid + 0.022 * S),
      L.bowlBotY + L.bowlH * 0.56,
      Math.sin(a) * (L.rBowlMid + 0.022 * S)
    );
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  // 5. Conditional Structure: Gothic Guard Cage Tines, Upper Hoop & Side Drop Rings
  if (L.hasGuardCage) {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, 0],
      [0.018 * S, 0],
      [0.026 * S, 0.075 * S],
      [0.010 * S, 0.145 * S],
      [0, 0.175 * S],
      [-0.012 * S, 0.140 * S],
      [-0.022 * S, 0.070 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));

    const tineCount = L.legCount * 2;
    for (let i = 0; i < tineCount; i++) {
      const a = (i * Math.PI * 2) / tineCount + Math.PI / tineCount;
      const tine = makeMesh(`brazier_guard_tine_${i + 1}`, finGeo, matIron);
      tine.position.set(
        Math.cos(a) * (L.rBowlTop - 0.006 * S),
        L.bowlTopY - 0.012 * S,
        Math.sin(a) * (L.rBowlTop - 0.006 * S)
      );
      tine.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
      tine.rotation.x = 0.14;
      animGroup.add(tine);
    }
    finGeo.dispose();

    const crownHoopGeo = new THREE.TorusGeometry(L.rBowlTop + 0.008 * S, 0.013 * S, 8, 24);
    const crownHoop = markNamedPart(makeMesh('brazier_crown_hoop', crownHoopGeo, matBrass));
    crownHoop.rotation.x = Math.PI / 2;
    crownHoop.position.set(0, L.bowlTopY + 0.072 * S, 0);
    animGroup.add(crownHoop);
    crownHoopGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.048 * S, 0.008 * S, 2, 2.5));
    const dropRingGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const ear = makeMesh(`brazier_ring_mount_${sideTag}`, earGeo, matBrass);
      ear.position.set(sx * (L.rBowlMid + 0.014 * S), L.bowlBotY + L.bowlH * 0.62, 0);
      animGroup.add(ear);

      const dropRing = makeMesh(`brazier_side_ring_${sideTag}`, dropRingGeo, matIron);
      dropRing.rotation.y = Math.PI / 2;
      dropRing.rotation.z = sx * 0.16;
      dropRing.position.set(sx * (L.rBowlMid + 0.036 * S), L.bowlBotY + L.bowlH * 0.42, 0);
      animGroup.add(dropRing);
    }
    earGeo.dispose();
    dropRingGeo.dispose();
  }

  // 6. Charcoal Mound, Glowing Embers & Sculpted Stylized Flame Core
  const ashGeo = makeSmoothBlob(L.rBowlMid * 0.72, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.09,
    freq: 3.2,
    scaleX: 1.0,
    scaleY: 0.34,
    scaleZ: 1.0,
    seed: 19
  });
  const ashMesh = markNamedPart(makeMesh('brazier_coal_bed', ashGeo, matCharcoal));
  ashMesh.position.set(0, L.bowlInnerFloorY + 0.032 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const coalPositions = [
    [-0.11, 0.025, 0.06],
    [0.10, 0.030, 0.07],
    [-0.06, 0.035, -0.10],
    [0.09, 0.024, -0.08],
    [0.0, 0.045, 0.09],
    [-0.12, 0.020, -0.03],
    [0.02, 0.042, -0.02]
  ];
  for (let i = 0; i < coalPositions.length; i++) {
    const [cx, cy, cz] = coalPositions[i];
    const isHot = i % 2 === 0;
    const coal = makeMesh(`brazier_coal_${i + 1}`, coalChunkGeo, isHot ? matEmber : matCharcoal, false);
    coal.position.set(cx * S, L.bowlInnerFloorY + (0.042 + cy) * S, cz * S);
    coal.rotation.set(rand() * 2.4, rand() * 2.4, rand() * 2.4);
    coal.scale.set(1.15, 0.72, 0.95);
    animGroup.add(coal);
  }
  coalChunkGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.5 }
  }));

  const heroFlamePts = [
    [0, 0, 0],
    [0.014 * S, 0.08 * S, 0.008 * S],
    [-0.012 * S, 0.17 * S, -0.010 * S],
    [0.010 * S, 0.27 * S, 0.004 * S]
  ];
  const heroFlameGeo = makeTaperedTube(heroFlamePts, [0.082 * S, 0.068 * S, 0.034 * S, 0.005 * S], 10, 8, {
    profile: 'round',
    capEnds: true
  });
  const heroFlame = markNamedPart(makeMesh('brazier_flame_core', heroFlameGeo, matFlame, false));
  corePivot.add(heroFlame);
  heroFlameGeo.dispose();

  const lickSpecs = [
    { ang: 0.4, r: 0.072, h: 0.19, rad: 0.046, tiltX: -0.18, tiltZ: 0.12 },
    { ang: 2.5, r: 0.068, h: 0.17, rad: 0.042, tiltX: 0.15, tiltZ: -0.20 },
    { ang: 4.5, r: 0.075, h: 0.16, rad: 0.040, tiltX: 0.12, tiltZ: 0.18 }
  ];
  for (let i = 0; i < lickSpecs.length; i++) {
    const sp = lickSpecs[i];
    const lx = Math.cos(sp.ang) * sp.r * S;
    const lz = Math.sin(sp.ang) * sp.r * S;
    const lickGeo = makeTaperedTube([
      [0, 0, 0],
      [lx * 0.25, sp.h * 0.45 * S, lz * 0.25],
      [-lx * 0.15, sp.h * S, -lz * 0.15]
    ], [sp.rad * S, sp.rad * 0.65 * S, 0.004 * S], 8, 7, {
      profile: 'round',
      capEnds: true
    });
    const lick = makeMesh(`brazier_flame_lick_${i + 1}`, lickGeo, i === 0 ? matFlame : matEmber, false);
    lick.position.set(lx, 0.008 * S, lz);
    lick.rotation.set(sp.tiltX, 0, sp.tiltZ);
    corePivot.add(lick);
    lickGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.emberCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_stand',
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