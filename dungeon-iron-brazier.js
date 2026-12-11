// Asset: dungeon_iron_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing forged-iron dungeon brazier with stepped stone plinth, swept legs, hollow fire bowl, optional iron fire-cage, coals & stylized flame core.

export const meta = {
  id: 'dungeon_iron_brazier',
  name: 'Dungeon Iron Brazier',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'lamp', 'iron', 'fantasy', 'prop', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember basin for attaching dynamic fire, smoke, or arcane flame VFX',
    top_stack: 'Upper rim center above the fire bowl for status markers or overhead flame plumes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_temple', 'arcane_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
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
    hasFireBasket: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Dungeon Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.18, legCount: 3, hasFireBasket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Open Coal Basin',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 0.90, legCount: 3, hasFireBasket: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Temple Brazier',
      values: { colorway: 'gilded_temple', accentColor: '', brazierHeight: 1.55, legCount: 4, hasFireBasket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Crypt Night Brazier',
      values: { colorway: 'arcane_crypt', accentColor: '#00E5FF', brazierHeight: 1.25, legCount: 3, hasFireBasket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Legged Crimson Basin',
      values: { colorway: 'gilded_temple', accentColor: '#FF3B6B', brazierHeight: 1.10, legCount: 4, hasFireBasket: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_candelabra',
    'carved_stone_pillar',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_temple', 'arcane_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.90, 1.55, 1.18);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasFireBasket = options.hasFireBasket !== undefined ? Boolean(options.hasFireBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasFireBasket, nightMode, scale: scaleVal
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
    forged_iron:   { stone: '#6E7580', iron: '#383F49', trim: '#C99642', charcoal: '#2B292C', ember: '#FF6A1A', flame: '#FFAE33' },
    gilded_temple: { stone: '#8D867A', iron: '#4B433C', trim: '#E2B44F', charcoal: '#302A26', ember: '#FF7B24', flame: '#FFD04A' },
    arcane_crypt:  { stone: '#5B6270', iron: '#2C3340', trim: '#8F9DB0', charcoal: '#242730', ember: '#00C2FF', flame: '#66F0FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH1 = 0.085 * S;
  const plinthH2 = 0.065 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.34 * S;
  const rPlinthMid = 0.285 * S;
  const rPlinthTop = 0.235 * S;

  const bowlH = 0.28 * S;
  const bowlRimY = totalH - (hasFireBasket ? 0.16 * S : 0.04 * S);
  const bowlBotY = bowlRimY - bowlH;
  const bowlInnerFloorY = bowlBotY + 0.095 * S;
  const rBowlBelly = 0.33 * S;
  const rBowlRim = 0.365 * S;
  const rBowlInner = 0.275 * S;

  const colBotY = plinthTopY - 0.015 * S;
  const colTopY = bowlBotY + 0.025 * S;
  const colMidY = colBotY + (colTopY - colBotY) * 0.48;
  const rColBase = 0.105 * S;
  const rColWaist = 0.068 * S;

  const emberY = bowlInnerFloorY + 0.045 * S;
  const cageTopY = bowlRimY + 0.18 * S;
  const rCageTop = rBowlRim * 0.78;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY,
    rPlinthBot, rPlinthMid, rPlinthTop,
    bowlH, bowlRimY, bowlBotY, bowlInnerFloorY,
    rBowlBelly, rBowlRim, rBowlInner,
    colBotY, colTopY, colMidY, rColBase, rColWaist,
    emberY, cageTopY, rCageTop, legCount, hasFireBasket, smoothK
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matTrim = makeMat('mat_brazier_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'secondary_trim', {
    color: pal.charcoal, roughness: 0.90, metalness: 0.02, microKind: 'bark'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.36,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.36);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.30);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.35);
    }
  });

  // 1. Stepped octagonal stone plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH1 * 0.72],
    [L.rPlinthBot - 0.022 * S, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinthBase = markNamedPart(makeMesh('brazier_plinth_base', plinthBaseGeo, matStone));
  plinthBase.rotation.y = Math.PI / 8;
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.008 * S],
    [L.rPlinthMid, L.plinthH1 - 0.008 * S],
    [L.rPlinthMid, L.plinthH1 + L.plinthH2 * 0.65],
    [L.rPlinthTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthCap = markNamedPart(makeMesh('brazier_plinth_cap', plinthCapGeo, matStone));
  plinthCap.rotation.y = Math.PI / 8;
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // 2. Central forged iron baluster column + decorative brass collar
  const colSeg = lodSeg(14, 10);
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.colBotY],
    [L.rColBase * 1.18, L.colBotY],
    [L.rColBase, L.colBotY + 0.05 * S],
    [L.rColWaist, L.colMidY - 0.06 * S],
    [L.rColBase * 0.96, L.colMidY],
    [L.rColWaist * 0.92, L.colMidY + 0.08 * S],
    [L.rColBase * 1.12, L.colTopY - 0.03 * S],
    [L.rColBase * 1.35, L.colTopY],
    [0, L.colTopY]
  ], colSeg));
  const colMesh = markNamedPart(makeMesh('brazier_central_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const colCollarGeo = new THREE.TorusGeometry(L.rColBase * 0.96, 0.022 * S, 8, lodSeg(16, 10));
  const colCollar = makeMesh('brazier_column_collar', colCollarGeo, matTrim);
  colCollar.rotation.x = Math.PI / 2;
  colCollar.position.set(0, L.colMidY, 0);
  animGroup.add(colCollar);
  colCollarGeo.dispose();

  // Front circular brass crest medallion + rune decal on the stone plinth
  const medBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.064 * S, -0.014 * S],
    [0.068 * S, 0.0],
    [0.058 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  const medBoss = markNamedPart(makeMesh('brazier_front_medallion', medBossGeo, matTrim));
  medBoss.rotation.x = Math.PI / 2;
  medBoss.position.set(0, L.plinthH1 * 0.56, L.rPlinthBot * 0.92);
  animGroup.add(medBoss);
  medBossGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.5, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.48, w * 0.5, h * 0.18);
    ctx2d.fill();
  }, {
    width: 128, height: 128, clipCircle: true,
    roughness: 0.30, metalness: 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('brazier_rune_decal', medBoss, matRuneDecal, [0.098 * S, 0.098 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Hollow sculpted iron fire bowl
  const bowlSeg = lodSeg(18, 12);
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [0.14 * S, L.bowlBotY + 0.012 * S],
    [L.rBowlBelly * 0.82, L.bowlBotY + L.bowlH * 0.26],
    [L.rBowlBelly, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlRim, L.bowlRimY - 0.025 * S],
    [L.rBowlRim + 0.018 * S, L.bowlRimY],
    [L.rBowlRim - 0.018 * S, L.bowlRimY + 0.016 * S],
    [L.rBowlInner + 0.024 * S, L.bowlRimY - 0.006 * S],
    [L.rBowlInner, L.bowlBotY + L.bowlH * 0.52],
    [L.rBowlInner * 0.62, L.bowlInnerFloorY + 0.012 * S],
    [0, L.bowlInnerFloorY]
  ], bowlSeg));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Brass rim collar + lower belly band + 1.5x domed rivets
  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim + 0.006 * S, 0.020 * S, 8, lodSeg(20, 12));
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matTrim));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlRimY - 0.008 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBowlBelly + 0.004 * S, 0.014 * S, 8, lodSeg(20, 12));
  const bellyBand = makeMesh('brazier_belly_band', bellyBandGeo, matTrim);
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.bowlBotY + L.bowlH * 0.58, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetCount = L.legCount * 4;
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
    const rPos = L.rBowlRim + 0.016 * S;
    const rivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * rPos, L.bowlRimY - 0.008 * S, Math.cos(ang) * rPos);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Swept forged-iron legs, foot pads, diagonal struts, side ring handles & optional fire-cage
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.115 * S, 0.012 * S, 1, L.smoothK));
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.010 * S, 1, L.smoothK));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

  const startAng = L.legCount === 3 ? Math.PI / 3 : Math.PI / 4;
  for (let i = 0; i < L.legCount; i++) {
    const ang = startAng + (i / L.legCount) * Math.PI * 2;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const rFoot = L.rPlinthTop - 0.015 * S;
    const rKnee = L.rBowlBelly + 0.055 * S;
    const rTopLeg = L.rBowlRim + 0.012 * S;
    const legKneeY = L.colMidY + 0.04 * S;

    const footPad = makeMesh(`brazier_foot_pad_${i + 1}`, footPadGeo, matIron);
    footPad.position.set(sinA * rFoot, L.plinthTopY + 0.016 * S, cosA * rFoot);
    footPad.rotation.y = ang;
    animGroup.add(footPad);

    const legPts = [
      [sinA * (rFoot - 0.01 * S), L.plinthTopY + 0.018 * S, cosA * (rFoot - 0.01 * S)],
      [sinA * (rFoot + 0.045 * S), L.plinthTopY + (legKneeY - L.plinthTopY) * 0.48, cosA * (rFoot + 0.045 * S)],
      [sinA * rKnee, legKneeY, cosA * rKnee],
      [sinA * (L.rBowlBelly + 0.025 * S), L.bowlBotY + L.bowlH * 0.42, cosA * (L.rBowlBelly + 0.025 * S)],
      [sinA * rTopLeg, L.bowlRimY + 0.018 * S, cosA * rTopLeg]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.036 * S, 0.030 * S, 0.028 * S, 0.030 * S, 0.026 * S],
      lodSeg(14, 10),
      8,
      { profile: 'rect', aspect: 0.72 }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    // Mechanical diagonal cross-brace from column collar to leg knee
    makeStrutBetween(
      `brazier_brace_${i + 1}`,
      [sinA * (L.rColBase * 0.85), L.colMidY, cosA * (L.rColBase * 0.85)],
      [sinA * (rKnee - 0.01 * S), legKneeY, cosA * (rKnee - 0.01 * S)],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    // Carrying ring boss & heavy hanging ring on outer bowl wall
    const bossR = L.rBowlBelly + 0.012 * S;
    const boss = makeMesh(`brazier_ring_boss_${i + 1}`, bossGeo, matTrim);
    boss.position.set(sinA * bossR, L.bowlBotY + L.bowlH * 0.56, cosA * bossR);
    boss.rotation.y = ang;
    animGroup.add(boss);

    const ringR = bossR + 0.022 * S;
    const ring = makeMesh(`brazier_carry_ring_${i + 1}`, ringGeo, matTrim);
    ring.position.set(sinA * ringR, L.bowlBotY + L.bowlH * 0.42, cosA * ringR);
    ring.rotation.set(0.24, ang, 0);
    animGroup.add(ring);

    // Leg top finial spear/diamond
    const finial = makeMesh(`brazier_finial_${i + 1}`, finialGeo, matTrim);
    finial.scale.set(0.75, 1.45, 0.75);
    finial.position.set(sinA * rTopLeg, L.bowlRimY + 0.048 * S, cosA * rTopLeg);
    animGroup.add(finial);

    // Optional upper iron fire-cage crown ribs
    if (L.hasFireBasket) {
      const cagePts = [
        [sinA * (rTopLeg - 0.008 * S), L.bowlRimY - 0.010 * S, cosA * (rTopLeg - 0.008 * S)],
        [sinA * (rTopLeg + 0.032 * S), L.bowlRimY + 0.085 * S, cosA * (rTopLeg + 0.032 * S)],
        [sinA * L.rCageTop, L.cageTopY, cosA * L.rCageTop]
      ];
      const cageRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        cagePts,
        [0.016 * S, 0.014 * S, 0.013 * S],
        10,
        6,
        { profile: 'rect', aspect: 0.78 }
      ));
      const cageRib = makeMesh(`brazier_cage_rib_${i + 1}`, cageRibGeo, matIron);
      animGroup.add(cageRib);
      cageRibGeo.dispose();
    }
  }
  footPadGeo.dispose();
  bossGeo.dispose();
  ringGeo.dispose();
  finialGeo.dispose();

  if (L.hasFireBasket) {
    const cageRingGeo = new THREE.TorusGeometry(L.rCageTop, 0.015 * S, 8, lodSeg(20, 12));
    const cageRing = markNamedPart(makeMesh('brazier_cage_ring', cageRingGeo, matTrim));
    cageRing.rotation.x = Math.PI / 2;
    cageRing.position.set(0, L.cageTopY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 5. Glowing ember bed & faceted charred coals inside the hollow basin
  const emberBedGeo = makeSmoothBlob(L.rBowlInner * 0.78, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('brazier_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.emberY, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalSpecs = [
    [-0.10, 0.025, 0.06, 0.068, 1.35, 0.65, 0.85],
    [0.11, 0.022, 0.05, 0.064, 1.20, 0.62, 0.90],
    [0.02, 0.032, -0.10, 0.070, 1.40, 0.60, 0.82],
    [-0.08, 0.020, -0.07, 0.058, 1.15, 0.68, 0.88],
    [0.08, 0.036, -0.02, 0.054, 1.10, 0.72, 0.86]
  ];
  for (let ci = 0; ci < coalSpecs.length; ci++) {
    const [cx, cy, cz, cr, sx, sy, sz] = coalSpecs[ci];
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cr * S, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ci * 7
    })));
    const coal = makeMesh(`brazier_coal_${ci + 1}`, coalGeo, matCharcoal);
    coal.position.set(cx * S, L.emberY + cy * S, cz * S);
    coal.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
    animGroup.add(coal);
    coalGeo.dispose();
  }

  // 6. Standard energy core pivot + sculpted stylized flame tongues (localized accent <= 10% surface area)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberY + 0.03 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 1.5 }
  }));

  const centerFlameGeo = makeTaperedTube(
    [
      [0, -0.015 * S, 0],
      [0.012 * S, 0.065 * S, 0.008 * S],
      [-0.010 * S, 0.145 * S, -0.006 * S],
      [0.004 * S, 0.215 * S, 0.004 * S]
    ],
    [0.056 * S, 0.044 * S, 0.022 * S, 0.004 * S],
    10,
    8,
    { profile: 'round' }
  );
  const centerFlame = markNamedPart(makeMesh('brazier_flame_core', centerFlameGeo, matFlame, false));
  corePivot.add(centerFlame);
  centerFlameGeo.dispose();

  for (let fi = 0; fi < 3; fi++) {
    const fAng = (fi / 3) * Math.PI * 2 + 0.45;
    const rOff = 0.062 * S;
    const fPts = [
      [Math.sin(fAng) * rOff, -0.01 * S, Math.cos(fAng) * rOff],
      [Math.sin(fAng + 0.22) * (rOff * 1.12), 0.055 * S, Math.cos(fAng + 0.22) * (rOff * 1.12)],
      [Math.sin(fAng + 0.48) * (rOff * 0.55), 0.135 * S, Math.cos(fAng + 0.48) * (rOff * 0.55)]
    ];
    const tongueGeo = makeTaperedTube(fPts, [0.032 * S, 0.022 * S, 0.004 * S], 8, 6, { profile: 'round' });
    const tongue = makeMesh(`brazier_flame_tongue_${fi + 1}`, tongueGeo, matEmber, false);
    corePivot.add(tongue);
    tongueGeo.dispose();
  }

  // 7. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.emberY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.hasFireBasket ? L.cageTopY : L.bowlRimY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
    type: 'capsule',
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