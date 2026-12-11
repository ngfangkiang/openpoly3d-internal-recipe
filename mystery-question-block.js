// Asset: mystery_question_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vinyl-chibi mystery question block with 4-sided 3D embossed '?', hinged reward lid & glowing star core.

export const meta = {
  id: 'mystery_question_block',
  name: 'Mystery Question Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['platformer', 'arcade', 'mystery', 'question_block', 'prize', 'prop', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow block cavity for power-ups, coins, or relic pickups',
    top_stack: 'Top center of hinged lid for stacking coins, stars, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gold',
      options: ['classic_gold', 'emerald_bonus', 'obsidian_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasRewardCore: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Golden Block',
      values: { colorway: 'classic_gold', accentColor: '', blockWidth: 0.88, hasRewardCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Empty Block',
      values: { colorway: 'emerald_bonus', accentColor: '', blockWidth: 0.72, hasRewardCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Jackpot Block',
      values: { colorway: 'classic_gold', accentColor: '#FF9E2C', blockWidth: 1.08, hasRewardCore: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Mystery',
      values: { colorway: 'obsidian_hazard', accentColor: '#00E5FF', blockWidth: 0.92, hasRewardCore: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Spent Block',
      values: { colorway: 'emerald_bonus', accentColor: '#FF3B6B', blockWidth: 1.04, hasRewardCore: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spinning_gold_coin',
    'bouncing_spring_pad',
    'brick_break_block',
    'star_powerup_relic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gold', 'emerald_bonus', 'obsidian_hazard'], 'classic_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.68, 1.12, 0.88);
  const hasRewardCore = options.hasRewardCore !== undefined ? Boolean(options.hasRewardCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasRewardCore, openAmount, nightMode, scale: scaleVal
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
    classic_gold:    { body: '#F2A922', trim: '#B87324', iron: '#3A414A', glyph: '#FFF6E5', velvet: '#8B2635', gold: '#FFD147', gem: '#FF9E2C' },
    emerald_bonus:   { body: '#3B9E62', trim: '#D4A24C', iron: '#34423C', glyph: '#FFF8E8', velvet: '#1F4B38', gold: '#FFCA3A', gem: '#00E5FF' },
    obsidian_hazard: { body: '#3E4654', trim: '#D4A24C', iron: '#262B34', glyph: '#F5E6C8', velvet: '#3A1F47', gold: '#F2B83B', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = blockWidth * S;
  const boxD = blockWidth * S;
  const totalH = blockWidth * 0.96 * S;
  const plinthH = 0.048 * S;
  const lidH = totalH * 0.19;
  const baseH = totalH - plinthH - lidH;
  const wallT = Math.max(0.058 * S, boxW * 0.088);
  const recessD = baseH * 0.74;
  const innerW = boxW - wallT * 2;
  const bevel = 0.018 * S;
  const lidHingeY = plinthH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const faceCY = plinthH + baseH * 0.47;
  const qScale = Math.min(boxW, baseH) * 0.52;
  const rRivet = 0.020 * S;
  const rStar = Math.min(innerW * 0.27, recessD * 0.34);
  const rGem = 0.024 * S;

  const L = strictLayout({
    S, boxW, boxD, totalH, plinthH, lidH, baseH, wallT, recessD, innerW,
    bevel, lidHingeY, lidHingeZ, faceCY, qScale, rRivet, rStar, rGem
  });

  const matBody = makeMat('mat_qblock_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.12,
    hdrMetalness: 0.32,
    microTexture: true,
    microKind: roleProfile.primaryMicroKind || 'panel_lines'
  });
  const matTrim = makeMat('mat_qblock_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_qblock_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlyph = makeMat('mat_qblock_glyph', 'secondary_trim', {
    color: pal.glyph,
    roughness: 0.32,
    metalness: 0.04
  });
  const matVelvet = makeMat('mat_qblock_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_qblock_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_qblock_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_qblock_body) matByName.mat_qblock_body.color.set(p.body);
    if (matByName.mat_qblock_trim) matByName.mat_qblock_trim.color.set(p.trim);
    if (matByName.mat_qblock_iron) matByName.mat_qblock_iron.color.set(p.iron);
    if (matByName.mat_qblock_glyph) matByName.mat_qblock_glyph.color.set(p.glyph);
    if (matByName.mat_qblock_velvet) matByName.mat_qblock_velvet.color.set(p.velvet);
    if (matByName.mat_qblock_gold) matByName.mat_qblock_gold.color.set(p.gold);
    if (matByName.mat_qblock_gem) {
      matByName.mat_qblock_gem.color.set(gHex);
      setDayEmissive(matByName.mat_qblock_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_qblock_gem, gHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW - 0.048 * S, L.plinthH, L.boxD - 0.048 * S, 0.012 * S,
    { segments: 2, smoothness: 2.35, taper: 1.04 }
  ));
  const plinthMesh = markNamedPart(makeMesh('qblock_bump_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.recessD, L.bevel, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('qblock_base_shell', baseGeo, matBody));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.036 * S, L.innerW - 0.016 * S, 0.008 * S, 2, 2.3);
  const liningMesh = markNamedPart(makeMesh('qblock_velvet_lining', liningGeo, matVelvet));
  liningMesh.position.set(0, L.lidHingeY - L.recessD + 0.016 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const seamRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.026 * S, L.boxD + 0.016 * S, 0.007 * S, 2, 2.4));
  const botRail = makeMesh('qblock_bot_trim_rail', seamRailGeo, matTrim);
  botRail.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(botRail);
  seamRailGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.008 * S, 0.058 * S, 0.012 * S, 2, 2.45));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`qblock_corner_${tag}`, cornerGuardGeo, matTrim);
      corner.position.set(sx * (L.boxW * 0.5 - 0.018 * S), L.plinthH + L.baseH * 0.5, sz * (L.boxD * 0.5 - 0.018 * S));
      animGroup.add(corner);
    }
  }
  cornerGuardGeo.dispose();

  const qHookPts = [
    [-0.11, -0.14], [0.11, -0.14], [0.11, 0.04], [0.31, 0.14],
    [0.35, 0.34], [0.22, 0.48], [-0.22, 0.48], [-0.36, 0.34],
    [-0.36, 0.14], [-0.15, 0.14], [-0.15, 0.29], [0.13, 0.29],
    [0.13, 0.17], [-0.11, 0.07]
  ].map(([x, y]) => [x * L.qScale, y * L.qScale]);

  const qHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(qHookPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
  }));
  const qHookShadowGeo = makeBeveledExtrude(qHookPts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  });
  const qDotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * L.qScale, 0.20 * L.qScale, 0.028 * S, 0.007 * S, 2, 2.35));
  const qDotShadowGeo = makeRoundedBox(0.22 * L.qScale, 0.20 * L.qScale, 0.014 * S, 0.005 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const sideFaces = [
    { tag: 'front', rotY: 0 },
    { tag: 'back', rotY: Math.PI },
    { tag: 'left', rotY: Math.PI * 0.5 },
    { tag: 'right', rotY: -Math.PI * 0.5 }
  ];
  const rOffX = L.boxW * 0.5 - 0.095 * S;
  const rOffYBot = L.plinthH + 0.088 * S - L.faceCY;
  const rOffYTop = L.lidHingeY - 0.088 * S - L.faceCY;

  for (const sf of sideFaces) {
    const faceGrp = makeGroup(`qblock_face_${sf.tag}`);
    faceGrp.rotation.y = sf.rotY;
    faceGrp.position.set(0, L.faceCY, 0);
    animGroup.add(faceGrp);

    const zFace = L.boxD * 0.5;
    const hookMesh = makeMesh(`qblock_qhook_${sf.tag}`, qHookGeo, matGlyph);
    hookMesh.position.set(0, 0.02 * L.qScale, zFace + 0.012 * S);
    faceGrp.add(hookMesh);

    const hookShadow = makeMesh(`qblock_qhook_shadow_${sf.tag}`, qHookShadowGeo, matIron);
    hookShadow.position.set(0.024 * L.qScale, -0.004 * L.qScale, zFace + 0.003 * S);
    faceGrp.add(hookShadow);

    const dotMesh = makeMesh(`qblock_qdot_${sf.tag}`, qDotGeo, matGlyph);
    dotMesh.position.set(0, -0.32 * L.qScale, zFace + 0.012 * S);
    faceGrp.add(dotMesh);

    const dotShadow = makeMesh(`qblock_qdot_shadow_${sf.tag}`, qDotShadowGeo, matIron);
    dotShadow.position.set(0.024 * L.qScale, -0.344 * L.qScale, zFace + 0.003 * S);
    faceGrp.add(dotShadow);

    for (const [ri, rx, ry] of [
      ['tl', -rOffX, rOffYTop],
      ['tr', rOffX, rOffYTop],
      ['bl', -rOffX, rOffYBot],
      ['br', rOffX, rOffYBot]
    ]) {
      const rv = makeMesh(`qblock_rivet_${sf.tag}_${ri}`, rivetGeo, matIron);
      rv.scale.set(1, 1, 0.55);
      rv.position.set(rx, ry, zFace + 0.003 * S);
      faceGrp.add(rv);
    }
  }
  qHookGeo.dispose();
  qHookShadowGeo.dispose();
  qDotGeo.dispose();
  qDotShadowGeo.dispose();
  rivetGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.044 * S], [0.072 * S, 0.044 * S], [0.058 * S, -0.046 * S], [0, -0.068 * S], [-0.058 * S, -0.046 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('qblock_front_clasp', claspPlateGeo, matTrim));
  claspPlate.position.set(0, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const claspGem = markNamedPart(makeMesh('qblock_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.034 * S, L.boxD * 0.5 + 0.025 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.034 * S, 0.008 * S, 2, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.104 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', L.boxW * 0.28], ['r', -L.boxW * 0.28]]) {
    const hBody = makeMesh(`qblock_hinge_${hTag}`, hingeBodyGeo, matIron);
    hBody.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hBody);
    const hPin = makeMesh(`qblock_hinge_pin_${hTag}`, hingePinGeo, matTrim);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.024 * S);
    animGroup.add(hPin);
  }
  hingeBodyGeo.dispose();
  hingePinGeo.dispose();

  if (hasRewardCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - L.recessD * 0.44, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? L.rStar : L.rStar * 0.46;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh('qblock_reward_star', starGeo, matGold));
    corePivot.add(starMesh);
    starGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStar * 0.34, 0)));
    const coreGem = makeMesh('qblock_reward_core_gem', coreGemGeo, matGem, false);
    coreGem.position.set(0, 0, 0);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const pedGeo = new THREE.CylinderGeometry(L.rStar * 0.42, L.rStar * 0.56, 0.032 * S, 12);
    const pedMesh = makeMesh('qblock_reward_pedestal', pedGeo, matTrim);
    pedMesh.position.set(0, L.lidHingeY - L.recessD + 0.042 * S, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW + 0.016 * S, L.lidH, L.boxD + 0.016 * S, L.bevel,
    { segments: 2, smoothness: 2.35, taper: 0.94 }
  ));
  const lidCap = markNamedPart(makeMesh('qblock_lid_cap', lidCapGeo, matBody));
  lidCap.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW * 0.72, 0.022 * S, L.boxD * 0.72, 0.008 * S, 2, 2.35
  ));
  const lidBezel = markNamedPart(makeMesh('qblock_lid_bezel', lidBezelGeo, matTrim));
  lidBezel.position.set(0, L.lidH + 0.005 * S, L.boxD * 0.5);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const lidHasp = makeMesh('qblock_lid_hasp', lidHaspGeo, matTrim);
  lidHasp.position.set(0, 0.016 * S, L.boxD + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rRivet * 0.95, 8, 6);
  const lidStudOff = L.boxW * 0.41;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`qblock_lid_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matIron);
      stud.scale.set(1, 0.55, 1);
      stud.position.set(sx * lidStudOff, L.lidH + 0.002 * S, L.boxD * 0.5 + sz * lidStudOff);
      lidOffset.add(stud);
    }
  }
  studGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_qblock_top_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3A2A14';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFD147';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? rOuter * 0.54 : rOuter * 0.25;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });

  const topDecalDiam = L.boxW * 0.56;
  mountSurfaceDecal('qblock_top_emblem', lidBezel, matTopMedallion, [topDecalDiam, topDecalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.lidHingeY - L.recessD * 0.44, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_qblock_body',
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