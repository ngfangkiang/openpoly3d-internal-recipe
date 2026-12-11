// Asset: frenzy_flame_iron_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Forged dark-iron ritual brazier with basalt plinth, clawed legs, optional ember cage & frenzy flame vortex

export const meta = {
  id: 'frenzy_flame_iron_brazier',
  name: 'Frenzy Flame Iron Brazier',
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
  affordances: ['placeable_floor', 'light_source', 'ritual_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'flame', 'iron', 'fantasy', 'ritual', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed inside the iron fire bowl for ritual offerings or flame VFX',
    top_stack: 'Crown apex above the flame or ember cage for status signifiers or rising smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frenzy_amber',
      options: ['frenzy_amber', 'ashen_eclipse', 'crimson_heresy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.85,
      step: 0.05
    },
    hasEmberCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingChains: {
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
      label: 'Frenzy Amber Brazier',
      values: { colorway: 'frenzy_amber', accentColor: '', brazierHeight: 1.38, hasEmberCage: true, hasHangingChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Fire Bowl',
      values: { colorway: 'ashen_eclipse', accentColor: '', brazierHeight: 1.05, hasEmberCage: false, hasHangingChains: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Heresy Beacon',
      values: { colorway: 'crimson_heresy', accentColor: '', brazierHeight: 1.80, hasEmberCage: true, hasHangingChains: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Frenzy Pyre',
      values: { colorway: 'frenzy_amber', accentColor: '#FF9E2C', brazierHeight: 1.45, hasEmberCage: true, hasHangingChains: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Chained Censer',
      values: { colorway: 'ashen_eclipse', accentColor: '#FF3B6B', brazierHeight: 1.25, hasEmberCage: false, hasHangingChains: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'frenzy_wall_iron_sconce',
    'charred_ritual_altar',
    'spiked_dungeon_chandelier',
    'molten_ember_offering_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeErodedVortexGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    inferSpatialPropRoleProfile, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frenzy_amber', 'ashen_eclipse', 'crimson_heresy'], 'frenzy_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.05, 1.85, 1.38);
  const hasEmberCage = options.hasEmberCage !== undefined ? Boolean(options.hasEmberCage) : true;
  const hasHangingChains = options.hasHangingChains !== undefined ? Boolean(options.hasHangingChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasEmberCage, hasHangingChains, nightMode, scale: scaleVal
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
    frenzy_amber: {
      stone: '#484D56',
      iron: '#2F343D',
      brass: '#C99642',
      charcoal: '#242226',
      ember: '#FF6A1A',
      flame: '#FFB82E',
      halo: '#FF8C1A'
    },
    ashen_eclipse: {
      stone: '#525660',
      iron: '#3A404A',
      brass: '#A59B82',
      charcoal: '#26282E',
      ember: '#E04826',
      flame: '#FFD15C',
      halo: '#FF9E2C'
    },
    crimson_heresy: {
      stone: '#3E383C',
      iron: '#28252B',
      brass: '#B8763C',
      charcoal: '#1F1B1E',
      ember: '#D92B3A',
      flame: '#FF5E2B',
      halo: '#FF3B4E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frenzy_amber;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.16 * S;
  const rPlinthBot = 0.42 * S;
  const rPlinthTop = 0.34 * S;
  const bowlH = 0.32 * S;
  const rBowlBot = 0.17 * S;
  const rBowlMid = 0.34 * S;
  const rBowlRim = 0.39 * S;
  const rBowlInner = 0.31 * S;
  const stemH = Math.max(0.32 * S, totalH - plinthH - bowlH - (hasEmberCage ? 0.34 * S : 0.22 * S));
  const bowlBotY = plinthH + stemH;
  const bowlRimY = bowlBotY + bowlH;
  const bowlFloorY = bowlBotY + bowlH * 0.46;
  const rColBase = 0.125 * S;
  const rColWaist = 0.082 * S;
  const rColTop = 0.135 * S;
  const cageH = 0.34 * S;
  const rCageTop = 0.24 * S;
  const rFlameBase = 0.17 * S;
  const flameH = (hasEmberCage ? 0.42 : 0.48) * S;
  const rMedallion = 0.072 * S;
  const topSocketY = hasEmberCage ? bowlRimY + cageH + 0.10 * S : bowlRimY + flameH + 0.04 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    bowlH, rBowlBot, rBowlMid, rBowlRim, rBowlInner,
    stemH, bowlBotY, bowlRimY, bowlFloorY,
    rColBase, rColWaist, rColTop,
    cageH, rCageTop, rFlameBase, flameH, rMedallion, topSocketY,
    hasEmberCage, hasHangingChains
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
    roughness: 0.40,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'secondary_trim', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_frenzy_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.20,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const flameTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128,
    wrap: 'repeat',
    steps: 4,
    seed: 19,
    colorRamp: ['#FFF3B0', flameHex, emberHex, '#7A1608']
  });
  const matFlame = makeMat('mat_frenzy_flame', 'emissive_core', {
    color: flameHex,
    map: flameTex,
    roughness: 0.14,
    metalness: 0.0,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  registerMaterialEffect(matFlame, {
    scrollUV: [0, -0.55],
    pulseHz: 2.2,
    pulseAmpRange: [0.85, 1.25]
  });

  const matHalo = makeMat('mat_frenzy_halo', 'emissive_core', {
    color: pal.halo,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.34 : 0.18,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    emissive: pal.halo,
    emissiveIntensity: nightMode ? 1.4 : 0.42,
    dayEmissive: pal.halo,
    dayEmissiveIntensity: 0.42,
    nightEmissive: pal.halo,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matSigilDecal = makeCanvasDecal('mat_frenzy_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E1A22';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = w * 0.065;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.28, h * 0.15, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFE066';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.055, h * 0.13, 0, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FF6A1A';
    ctx2d.lineWidth = w * 0.028;
    for (const dx of [-0.14, 0, 0.14]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + w * dx, cy - h * 0.30);
      ctx2d.quadraticCurveTo(cx + w * dx * 0.5, cy - h * 0.18, cx + w * dx * 0.35, cy - h * 0.10);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.25,
    clipCircle: true,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frenzy_amber;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_frenzy_ember) {
      matByName.mat_frenzy_ember.color.set(eHex);
      setDayEmissive(matByName.mat_frenzy_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_frenzy_ember, eHex, 1.55);
    }
    if (matByName.mat_frenzy_flame) {
      matByName.mat_frenzy_flame.color.set(fHex);
      setDayEmissive(matByName.mat_frenzy_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_frenzy_flame, fHex, 1.85);
    }
    if (matByName.mat_frenzy_halo) {
      matByName.mat_frenzy_halo.color.set(hHex);
      setDayEmissive(matByName.mat_frenzy_halo, hHex, 0.42);
      setNightEmissive(matByName.mat_frenzy_halo, hHex, 1.4);
    }
    if (matByName.mat_frenzy_sigil_decal) {
      setDayEmissive(matByName.mat_frenzy_sigil_decal, eHex, 0.16);
      setNightEmissive(matByName.mat_frenzy_sigil_decal, fHex, 1.15);
    }
  });

  // 1. Stepped octagonal basalt plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.48],
    [L.rPlinthBot * 0.90, L.plinthH * 0.58],
    [L.rPlinthTop * 1.04, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Iron base flange seated onto plinth
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.014 * S],
    [L.rPlinthTop * 0.72, L.plinthH - 0.014 * S],
    [L.rPlinthTop * 0.70, L.plinthH + 0.028 * S],
    [L.rColBase * 1.18, L.plinthH + 0.048 * S],
    [0, L.plinthH + 0.048 * S]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('brazier_base_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // 2. Central forged iron pedestal column with sculpted waist rings
  const colY0 = L.plinthH + 0.032 * S;
  const colY1 = L.bowlBotY + 0.035 * S;
  const colMid = (colY0 + colY1) * 0.5;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, colY0],
    [L.rColBase, colY0],
    [L.rColBase * 0.88, colY0 + L.stemH * 0.16],
    [L.rColWaist, colMid - 0.045 * S],
    [L.rColWaist * 1.38, colMid - 0.018 * S],
    [L.rColWaist * 1.38, colMid + 0.018 * S],
    [L.rColWaist * 1.04, colMid + 0.048 * S],
    [L.rColTop * 0.92, colY1 - L.stemH * 0.14],
    [L.rColTop, colY1],
    [0, colY1]
  ], 16));
  const colMesh = markNamedPart(makeMesh('brazier_central_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rColWaist * 1.42, 0.014 * S, 8, 16);
  const waistRing = makeMesh('brazier_column_collar', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI / 2;
  waistRing.position.set(0, colMid, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 3. Four sculpted clawed iron legs + cross-braces + rivets
  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.115 * S, 0.012 * S, 1, 2.5, 0.84));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const legKneePositions = [];

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const footR = L.rPlinthTop * 0.84;
    const kneeR = L.rPlinthTop * 0.78;
    const kneeY = L.plinthH + L.stemH * 0.44;
    const upperR = L.rBowlMid * 0.62;
    const upperY = L.bowlBotY + L.bowlH * 0.22;

    const legPts = [
      [ca * footR, L.plinthH - 0.008 * S, sa * footR],
      [ca * (footR + 0.025 * S), L.plinthH + L.stemH * 0.20, sa * (footR + 0.025 * S)],
      [ca * kneeR, kneeY, sa * kneeR],
      [ca * (L.rColWaist * 1.45), L.plinthH + L.stemH * 0.72, sa * (L.rColWaist * 1.45)],
      [ca * upperR, upperY, sa * upperR]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.036 * S, 0.032 * S, 0.034 * S, 0.028 * S, 0.030 * S],
      10, 6, { profile: 'rect', aspect: 1.35, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_iron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const clawFoot = makeMesh(`brazier_claw_foot_${i + 1}`, clawFootGeo, matIron);
    clawFoot.position.set(ca * footR, L.plinthH + 0.014 * S, sa * footR);
    clawFoot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(clawFoot);

    const kneePos = [ca * kneeR, kneeY, sa * kneeR];
    legKneePositions.push(kneePos);

    makeStrutBetween(
      `brazier_leg_brace_${i + 1}`,
      [ca * (L.rColWaist * 0.9), kneeY - 0.02 * S, sa * (L.rColWaist * 0.9)],
      kneePos,
      [0.015 * S, 0.013 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const kneeRivet = makeMesh(`brazier_leg_rivet_${i + 1}`, rivetGeo, matBrass);
    kneeRivet.position.set(ca * (kneeR + 0.028 * S), kneeY, sa * (kneeR + 0.028 * S));
    animGroup.add(kneeRivet);
  }
  clawFootGeo.dispose();

  // 4. Forged iron fire bowl (hollow watertight lathe profile)
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY - 0.012 * S],
    [L.rBowlBot, L.bowlBotY - 0.012 * S],
    [L.rBowlMid * 0.88, L.bowlBotY + L.bowlH * 0.28],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlRim, L.bowlRimY - 0.026 * S],
    [L.rBowlRim * 1.03, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY],
    [L.rBowlInner * 0.90, L.bowlFloorY + 0.04 * S],
    [L.rBowlInner * 0.52, L.bowlFloorY],
    [0, L.bowlFloorY]
  ], 18));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim * 1.005, 0.022 * S, 8, 24);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlRimY - 0.016 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // Jagged iron rim spikes & chunky rivets (8 around perimeter)
  const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.014 * S, 0.088 * S], [0, 0.118 * S], [-0.014 * S, 0.088 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const spike = makeMesh(`brazier_rim_spike_${i + 1}`, spikeGeo, matIron);
    spike.position.set(ca * (L.rBowlRim * 0.96), L.bowlRimY - 0.012 * S, sa * (L.rBowlRim * 0.96));
    spike.rotation.y = -ang + Math.PI / 2;
    spike.rotation.x = -0.22;
    animGroup.add(spike);

    const rimRivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rimRivet.position.set(ca * (L.rBowlRim * 1.02), L.bowlRimY - 0.016 * S, sa * (L.rBowlRim * 1.02));
    animGroup.add(rimRivet);
  }
  spikeGeo.dispose();

  // Four iron handle lugs & rings around the bowl belly
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.044 * S, 0.010 * S, 1, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 14);
  const lugAttachPositions = [];

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const lugR = L.rBowlMid * 1.02;
    const lugY = L.bowlBotY + L.bowlH * 0.56;

    const lug = makeMesh(`brazier_handle_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(ca * lugR, lugY, sa * lugR);
    lug.rotation.y = -ang + Math.PI / 2;
    animGroup.add(lug);

    const hRing = makeMesh(`brazier_handle_ring_${i + 1}`, handleRingGeo, matBrass);
    hRing.position.set(ca * (lugR + 0.028 * S), lugY - 0.036 * S, sa * (lugR + 0.028 * S));
    hRing.rotation.y = -ang + Math.PI / 2;
    hRing.rotation.x = 0.24;
    animGroup.add(hRing);

    lugAttachPositions.push([ca * (lugR + 0.026 * S), lugY - 0.072 * S, sa * (lugR + 0.026 * S)]);
  }
  lugGeo.dispose();
  handleRingGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Frenzy Flame Medallion Plaque & Circular Sigil Decal (+Z face)
  const medY = L.plinthH + L.stemH * 0.50;
  const medZ = L.rColWaist * 1.48;
  const medBezelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rMedallion * 1.14, L.rMedallion * 1.18, 0.026 * S, 18));
  const medBezel = markNamedPart(makeMesh('brazier_sigil_bezel', medBezelGeo, matBrass));
  medBezel.rotation.x = Math.PI / 2;
  medBezel.position.set(0, medY, medZ);
  animGroup.add(medBezel);
  medBezelGeo.dispose();

  const medPlateGeo = new THREE.CylinderGeometry(L.rMedallion, L.rMedallion, 0.028 * S, 18);
  const medPlate = markNamedPart(makeMesh('brazier_sigil_plate', medPlateGeo, matIron));
  medPlate.rotation.x = Math.PI / 2;
  medPlate.position.set(0, medY, medZ + 0.008 * S);
  animGroup.add(medPlate);
  medPlateGeo.dispose();

  mountSurfaceDecal('brazier_frenzy_sigil', medPlate, matSigilDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Wrought-Iron Ember Cage Crown (structural knob)
  if (L.hasEmberCage) {
    const crownY = L.bowlRimY + L.cageH;
    const crownRingGeo = new THREE.TorusGeometry(L.rCageTop, 0.020 * S, 8, 20);
    const crownRing = markNamedPart(makeMesh('brazier_cage_crown_ring', crownRingGeo, matIron));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, crownY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0], [0.022 * S, 0], [0.008 * S, 0.082 * S], [0, 0.108 * S], [-0.008 * S, 0.082 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rBowlRim * 0.94), L.bowlRimY - 0.018 * S, sa * (L.rBowlRim * 0.94)],
        [ca * (L.rBowlRim * 1.05), L.bowlRimY + L.cageH * 0.38, sa * (L.rBowlRim * 1.05)],
        [ca * (L.rCageTop * 1.18), L.bowlRimY + L.cageH * 0.78, sa * (L.rCageTop * 1.18)],
        [ca * L.rCageTop, crownY + 0.008 * S, sa * L.rCageTop]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        ribPts,
        [0.022 * S, 0.019 * S, 0.018 * S, 0.017 * S],
        10, 6, { profile: 'rect', aspect: 1.25, capEnds: true }
      ));
      const ribMesh = markNamedPart(makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron));
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const finial = makeMesh(`brazier_crown_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(ca * L.rCageTop, crownY + 0.006 * S, sa * L.rCageTop);
      finial.rotation.y = -ang + Math.PI / 2;
      finial.rotation.x = 0.14;
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 7. Optional Draped Iron Chains from Bowl Lugs to Leg Knees (structural knob)
  if (L.hasHangingChains) {
    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);
    for (let i = 0; i < 4; i++) {
      const pTop = lugAttachPositions[i];
      const pBot = legKneePositions[i];
      const linkCount = 4;
      for (let k = 0; k < linkCount; k++) {
        const t = (k + 0.5) / linkCount;
        const sag = Math.sin(t * Math.PI) * 0.036 * S;
        const lx = pTop[0] + (pBot[0] - pTop[0]) * t;
        const ly = pTop[1] + (pBot[1] - pTop[1]) * t - sag;
        const lz = pTop[2] + (pBot[2] - pTop[2]) * t;
        const link = makeMesh(`brazier_chain_${i + 1}_link_${k + 1}`, linkGeo, matIron);
        link.position.set(lx, ly, lz);
        link.rotation.y = (i * Math.PI) / 2 + (k % 2 === 0 ? 0 : Math.PI / 2);
        animGroup.add(link);
      }
      makeStrutBetween(
        `brazier_chain_core_${i + 1}`,
        pTop,
        pBot,
        [0.008 * S, 0.008 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }
    linkGeo.dispose();
  }

  // 8. Charred Coal Mound & Glowing Magma Ember Chunks
  const coalGeo = makeSmoothBlob(L.rBowlInner * 0.86, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 23
  });
  const coalMesh = markNamedPart(makeMesh('brazier_charcoal_bed', coalGeo, matCharcoal));
  coalMesh.position.set(0, L.bowlFloorY + 0.045 * S, 0);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const emberCoords = [
    [0, 0.068, 0, 1.35],
    [0.12, 0.056, 0.08, 1.0],
    [-0.13, 0.052, 0.06, 0.92],
    [0.07, 0.054, -0.12, 0.96],
    [-0.09, 0.058, -0.10, 1.05],
    [0.02, 0.062, 0.14, 0.85]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, esc] = emberCoords[i];
    const chunk = makeMesh(`brazier_ember_chunk_${i + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(ex * S, L.bowlFloorY + ey * S, ez * S);
    chunk.scale.set(esc, esc * 0.72, esc);
    chunk.rotation.set(rand() * 0.8, rand() * Math.PI, rand() * 0.8);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  // 9. Frenzy Flame Core Pivot (Volumetric Vortex + Swirling Tendrils + Floating Sparks)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlFloorY + 0.06 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.25 }
  }));

  const vortexGeo = makeErodedVortexGeo(L.rFlameBase, L.rFlameBase * 0.24, L.flameH, {
    radialSeg: 14,
    heightSeg: 8,
    twistTurns: 0.75,
    waistPinch: 0.34,
    vfxFadeEnds: true
  });
  const flamePair = makeVolumetricShellPair('frenzy_flame_vortex', vortexGeo, matFlame, matHalo, {
    coreScale: 0.86,
    gltfSafeOpaqueCore: true
  });
  flamePair.group.position.set(0, L.flameH * 0.44, 0);
  corePivot.add(flamePair.group);
  vortexGeo.dispose();

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + 0.3;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const r0 = L.rFlameBase * 0.72;
    const hT = L.flameH * (0.76 + (i % 3) * 0.14);
    const wispPts = [
      [ca * r0, 0.01 * S, sa * r0],
      [ca * r0 * 1.18 - sa * 0.04 * S, hT * 0.36, sa * r0 * 1.18 + ca * 0.04 * S],
      [ca * r0 * 0.56 - sa * 0.07 * S, hT * 0.74, sa * r0 * 0.56 + ca * 0.07 * S],
      [ca * 0.02 * S, hT, sa * 0.02 * S]
    ];
    const wispGeo = makeTaperedTube(
      wispPts,
      [0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S],
      10, 6, { profile: 'ribbon', aspect: 1.5, capEnds: true, vfxFadeEnds: true }
    );
    const wisp = makeMesh(`frenzy_flame_tendril_${i + 1}`, wispGeo, matFlame, false);
    corePivot.add(wisp);
    wispGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + 0.65;
    const sr = (0.08 + (i % 2) * 0.06) * S;
    const spark = makeMesh(`frenzy_ember_spark_${i + 1}`, sparkGeo, matEmber, false);
    spark.position.set(Math.cos(ang) * sr, L.flameH * (0.68 + i * 0.08), Math.sin(ang) * sr);
    spark.scale.set(0.8, 1.55, 0.8);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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