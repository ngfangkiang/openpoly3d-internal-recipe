// Asset: glass_wind_chime | Pack: holiday | OpenPoly3D V1.0 Recipe
// Artisan Japanese Glass Wind Chime (Furin) on Curved Cedar Display Stand
// Articulated swaying pendulum bell, inner firefly core clapper, & skinned washi tanzaku strip

export const meta = {
  id: 'glass_wind_chime',
  name: 'Artisan Glass Wind Chime',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ambient_audio_prop', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'furin', 'wind_chime', 'glass', 'summer', 'artisan', 'japanese', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    base_charm_slot: 'Front cedar plinth deck for resting tea candles, pebbles, or small seasonal charms',
    chime_vfx_core: 'Inner glass clapper core anchor for wind-chime sound ripples or firefly glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'summer_aqua',
      options: ['summer_aqua', 'sakura_blush', 'amber_goldfish']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chimeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    chimeCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'triple']
    },
    breezeSway: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Summer Aqua Furin',
      values: { colorway: 'summer_aqua', accentColor: '', chimeHeight: 0.86, chimeCount: 'single', breezeSway: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Sakura Chime',
      values: { colorway: 'sakura_blush', accentColor: '', chimeHeight: 0.68, chimeCount: 'single', breezeSway: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Triple Festival Chime',
      values: { colorway: 'amber_goldfish', accentColor: '', chimeHeight: 1.12, chimeCount: 'triple', breezeSway: 0.35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Night Furin',
      values: { colorway: 'summer_aqua', accentColor: '#FF9E2C', chimeHeight: 0.92, chimeCount: 'triple', breezeSway: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Windswept Trio Chime',
      values: { colorway: 'sakura_blush', accentColor: '#00E5FF', chimeHeight: 0.80, chimeCount: 'triple', breezeSway: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'paper_festival_lantern',
    'bamboo_garden_fountain',
    'wooden_tea_tray_set',
    'ceramic_incense_burner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['summer_aqua', 'sakura_blush', 'amber_goldfish'], 'summer_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chimeHeight = clamp(options.chimeHeight, 0.68, 1.12, 0.86);
  const chimeCount = pick(options.chimeCount, ['single', 'triple'], 'single');
  const breezeSway = clamp(options.breezeSway, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chimeHeight, chimeCount, breezeSway, nightMode, scale: scaleVal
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
    summer_aqua: {
      wood: '#94623B',
      woodDark: '#5A3821',
      brass: '#D4A24C',
      glass: '#8FD3F4',
      cord: '#2F6FD6',
      paperBg: '#FFF6E5',
      ink: '#1E3A5F',
      motif: '#2F80ED',
      stone: '#7A828E',
      core: '#00E5FF'
    },
    sakura_blush: {
      wood: '#8A563C',
      woodDark: '#4D2C20',
      brass: '#DFAF58',
      glass: '#F7B7C8',
      cord: '#C93B4B',
      paperBg: '#FFF4F6',
      ink: '#6B2435',
      motif: '#E85D75',
      stone: '#8B8589',
      core: '#FF6B9E'
    },
    amber_goldfish: {
      wood: '#7A4B2A',
      woodDark: '#422514',
      brass: '#E2B44F',
      glass: '#FFD27D',
      cord: '#C93B4B',
      paperBg: '#FFF8E7',
      ink: '#5C2C16',
      motif: '#E85D2A',
      stone: '#706C64',
      core: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.summer_aqua;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const standH = chimeHeight * S;
  const footH = 0.018 * S;
  const plinthW = 0.34 * S;
  const plinthH = 0.036 * S;
  const plinthD = 0.28 * S;
  const deckW = 0.29 * S;
  const deckH = 0.022 * S;
  const deckD = 0.23 * S;
  const plinthTopY = footH + plinthH + deckH - 0.008 * S;
  const postZ = -deckD * 0.34;
  const hookZ = 0.028 * S;
  const hookEyeY = standH - 0.056 * S;
  const topCordLen = 0.072 * S;
  const bellH = 0.145 * S;
  const rBell = 0.088 * S;
  const midCordLen = 0.048 * S;
  const tanzakuW = 0.068 * S;
  const tanzakuH = Math.min(0.24 * S, Math.max(0.14 * S, standH * 0.23));
  const spreadHalfX = 0.165 * S;
  const isTriple = chimeCount === 'triple';
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, standH, footH, plinthW, plinthH, plinthD, deckW, deckH, deckD,
    plinthTopY, postZ, hookZ, hookEyeY, topCordLen, bellH, rBell,
    midCordLen, tanzakuW, tanzakuH, spreadHalfX, isTriple, smoothVal
  });

  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_chime_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_chime_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_chime_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matGlass = makeMat('mat_chime_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    hdrClearcoat: 0.95,
    hdrClearcoatRoughness: 0.08
  });
  const matCore = makeMat('mat_chime_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTanzaku = makeCanvasDecal('mat_tanzaku_paper', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paperBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Stylized summer wave / petal motif at lower third
    ctx2d.fillStyle = pal.motif;
    for (let i = 0; i < 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * (0.28 + i * 0.22), h * 0.78 + (i % 2) * 14, 22, Math.PI, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.18, 16, 0, Math.PI * 2);
    ctx2d.fill();

    // Vertical festival inscription
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const glyphs = ['SUMMER', 'BREEZE', 'CHIME'];
    glyphs.forEach((word, idx) => {
      ctx2d.fillText(word, w * 0.5, h * (0.36 + idx * 0.13), w - 64);
    });
  }, {
    width: 256,
    height: 512,
    roughness: 0.86,
    metalness: 0.0,
    transparent: false,
    doubleSide: true
  });

  const matPlinthDecal = makeCanvasDecal('mat_plinth_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FURIN', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256,
    height: 96,
    roughness: 0.30,
    metalness: 0.35,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.summer_aqua;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_wood_dark) matByName.mat_chime_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_cord) matByName.mat_chime_cord.color.set(p.cord);
    if (matByName.mat_chime_stone) matByName.mat_chime_stone.color.set(p.stone);
    if (matByName.mat_chime_glass) matByName.mat_chime_glass.color.set(p.glass);
    if (matByName.mat_chime_core) {
      matByName.mat_chime_core.color.set(cHex);
      setDayEmissive(matByName.mat_chime_core, cHex, 0.22);
      setNightEmissive(matByName.mat_chime_core, cHex, 1.45);
    }
  });

  // ---- 1. Grounded Stepped Cedar Plinth & Pebble Tray ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smoothVal, 0.96);
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.008 * S, 2, L.smoothVal, 0.97);
  const deckMesh = markNamedPart(makeMesh('plinth_deck', deckGeo, matWoodDark));
  deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.007 * S, 1, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH * 0.72, 0.036 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.5 - 0.004 * S, sz * (L.plinthD * 0.5 - 0.012 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.84 - 0.004 * S, sz * (L.plinthD * 0.5 + 0.004 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Recessed front Zen pebble tray on deck
  const trayW = L.deckW * 0.62;
  const trayH = 0.018 * S;
  const trayD = L.deckD * 0.48;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('plinth_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.plinthTopY + trayH * 0.5 - 0.004 * S, L.deckD * 0.16);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const stoneSpecs = [
    [-0.032 * S, 0.018 * S, 0.006 * S, 1.25, 0.62, 0.95, 11],
    [0.028 * S, 0.015 * S, -0.010 * S, 1.10, 0.58, 1.15, 23],
    [0.002 * S, 0.013 * S, 0.018 * S, 0.95, 0.65, 1.05, 37]
  ];
  stoneSpecs.forEach(([ox, rStone, oz, scX, scY, scZ, sd], idx) => {
    const sGeo = makeSmoothBlob(rStone, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: sd });
    const stone = makeMesh(`plinth_stone_${idx + 1}`, sGeo, matStone);
    stone.position.set(ox, L.plinthTopY + 0.004 * S + rStone * scY * 0.45, L.deckD * 0.16 + oz);
    stone.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(stone);
    sGeo.dispose();
  });

  mountSurfaceDecal('plinth_front_crest', plinthMesh, matPlinthDecal, [0.11 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Curved Swept Cedar Arch Arm & Forged Brass Hook ----
  const collarGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S], [0.026 * S, 0.034 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('stand_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.plinthTopY - 0.006 * S, L.postZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const armPts = [
    [0, L.plinthTopY - 0.010 * S, L.postZ],
    [0, L.plinthTopY + L.standH * 0.34, L.postZ - 0.018 * S],
    [0, L.plinthTopY + L.standH * 0.68, L.postZ - 0.024 * S],
    [0, L.standH * 0.92, L.postZ * 0.42],
    [0, L.standH * 1.01, -0.018 * S],
    [0, L.standH * 0.995, L.hookZ + 0.018 * S]
  ];
  const armRadii = [0.021 * S, 0.019 * S, 0.017 * S, 0.0155 * S, 0.014 * S, 0.012 * S];
  const armGeo = makeTaperedTube(armPts, armRadii, 24, 10, {
    profile: 'rect', squareness: 0.45, aspect: 0.88, capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('stand_arm', armGeo, matWood));
  animGroup.add(armMesh);
  armGeo.dispose();

  // Rear structural brace & back-view medallion
  const braceMesh = makeStrutBetween(
    'stand_brace',
    [0, L.plinthTopY + 0.004 * S, L.postZ + 0.056 * S],
    [0, L.plinthTopY + L.standH * 0.22, L.postZ - 0.012 * S],
    [0.010 * S, 0.009 * S],
    matBrass,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(braceMesh);

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.016 * S], [0, 0.018 * S]
  ], 12));
  const rearMed = makeMesh('stand_rear_medallion', medGeo, matBrass);
  rearMed.rotation.x = -Math.PI * 0.5;
  rearMed.position.set(0, L.plinthTopY + L.standH * 0.55, L.postZ - 0.032 * S);
  animGroup.add(rearMed);
  medGeo.dispose();

  // Arch tip brass cap & forged S-hook
  const tipCapGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.010 * S], [0.013 * S, 0.022 * S], [0.006 * S, 0.030 * S], [0, 0.032 * S]
  ], 12);
  const tipCap = makeMesh('stand_tip_cap', tipCapGeo, matBrass);
  tipCap.rotation.x = Math.PI * 0.5;
  tipCap.position.set(0, L.standH * 0.995, L.hookZ + 0.010 * S);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  const hookPts = [
    [0, L.standH * 0.998, L.hookZ],
    [0, L.standH - 0.026 * S, L.hookZ],
    [0, L.hookEyeY + 0.010 * S, L.hookZ + 0.010 * S],
    [0, L.hookEyeY, L.hookZ],
    [0, L.hookEyeY + 0.008 * S, L.hookZ - 0.011 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0042 * S, 16, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('stand_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // ---- 3. Articulated Hanging Chime Assembly (chime_pivot -> chime_sway_offset) ----
  const chimePivot = markNamedPart(mountPivotAtLocal('chime_pivot', animGroup, [0, L.hookEyeY, L.hookZ], {
    role: 'chime_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
  }));
  const chimeSwayOffset = makeOffsetGroup(chimePivot, 'chime_sway_offset', {
    rot: [breezeSway * 0.18, 0, breezeSway * 0.28]
  });

  // Top silk suspension cord & decorative mizuhiki knot
  makeStrutBetween(
    'chime_top_cord',
    [0, 0.006 * S, 0],
    [0, -L.topCordLen - 0.010 * S, 0],
    0.0038 * S,
    matCord,
    { embed: 0.004 * S, radialSeg: 8, parent: chimeSwayOffset }
  );

  const knotBeadGeo = new THREE.SphereGeometry(0.013 * S, 12, 10);
  const knotBead = makeMesh('chime_knot_bead', knotBeadGeo, matWoodDark);
  knotBead.position.set(0, -L.topCordLen * 0.42, 0);
  chimeSwayOffset.add(knotBead);
  knotBeadGeo.dispose();

  const knotLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const loop = makeMesh(`chime_knot_loop_${sx > 0 ? 'l' : 'r'}`, knotLoopGeo, matCord);
    loop.position.set(sx * 0.015 * S, -L.topCordLen * 0.42, 0);
    loop.rotation.set(0.25, 0, sx * 0.35);
    chimeSwayOffset.add(loop);
  }
  knotLoopGeo.dispose();

  // Helper profile builder for double-walled watertight blown-glass bell
  const buildGlassBellGeo = (bH, rMax) => {
    const wallT = Math.max(0.0045 * S, rMax * 0.068);
    const rNeckOut = rMax * 0.24;
    const rNeckIn = Math.max(0.004 * S, rNeckOut - wallT * 0.75);
    const rRimOut = rMax * 0.86;
    const rRimIn = rRimOut - wallT;
    return makeLatheProfile([
      [0, 0],
      [rNeckOut, 0],
      [rMax * 0.62, -bH * 0.12],
      [rMax * 0.96, -bH * 0.36],
      [rMax, -bH * 0.56],
      [rMax * 0.94, -bH * 0.78],
      [rRimOut, -bH],
      [rRimIn, -bH - wallT * 0.25],
      [rMax * 0.94 - wallT, -bH * 0.78],
      [rMax - wallT, -bH * 0.56],
      [rMax * 0.96 - wallT, -bH * 0.36],
      [rMax * 0.62 - wallT, -bH * 0.14],
      [rNeckIn, -wallT],
      [0, -wallT]
    ], 24);
  };

  // Brass crown grommet & Hero Glass Bell
  const grommetGeo = makeLatheProfile([
    [0, 0.010 * S], [0.022 * S, 0.010 * S], [0.026 * S, 0.002 * S], [0.024 * S, -0.008 * S], [0, -0.008 * S]
  ], 16);
  const grommet = makeMesh('chime_bell_grommet', grommetGeo, matBrass);
  grommet.position.set(0, -L.topCordLen, 0);
  chimeSwayOffset.add(grommet);
  grommetGeo.dispose();

  const heroBellGeo = buildGlassBellGeo(L.bellH, L.rBell);
  const heroBell = markNamedPart(makeMesh('chime_bell_glass', heroBellGeo, matGlass));
  heroBell.position.set(0, -L.topCordLen, 0);
  chimeSwayOffset.add(heroBell);
  heroBellGeo.dispose();

  // Decorative external brass rim collar & 3 glass dew relief accents around belly
  const rimBandGeo = new THREE.TorusGeometry(L.rBell * 0.86 + 0.002 * S, 0.0038 * S, 8, 24);
  const rimBand = makeMesh('chime_bell_rim_band', rimBandGeo, matBrass);
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, -L.topCordLen - L.bellH + 0.004 * S, 0);
  chimeSwayOffset.add(rimBand);
  rimBandGeo.dispose();

  const dewGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.16;
    const dew = makeMesh(`chime_bell_dew_${i + 1}`, dewGeo, matBrass);
    dew.position.set(
      Math.cos(ang) * (L.rBell + 0.001 * S),
      -L.topCordLen - L.bellH * 0.52,
      Math.sin(ang) * (L.rBell + 0.001 * S)
    );
    dew.scale.set(0.75, 1.35, 0.75);
    chimeSwayOffset.add(dew);
  }
  dewGeo.dispose();

  // ---- 4. Inner Clapper, Firefly Core & Skinned Tanzaku Paper Strip ----
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeSwayOffset, [0, -L.topCordLen - 0.008 * S, 0], {
    role: 'clapper_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 11, swayHz: 1.15 }
  }));
  const clapperSwayOffset = makeOffsetGroup(clapperPivot, 'clapper_sway_offset', {
    rot: [breezeSway * 0.14, 0, breezeSway * 0.22]
  });

  const coreY = -L.bellH * 0.64;
  makeStrutBetween(
    'clapper_cord_upper',
    [0, 0.006 * S, 0],
    [0, coreY, 0],
    0.0028 * S,
    matCord,
    { embed: 0.004 * S, radialSeg: 6, parent: clapperSwayOffset }
  );

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', clapperSwayOffset, [0, coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.023 * S, 1)));
  const coreMesh = markNamedPart(makeMesh('clapper_core_gem', coreGeo, matCore, false));
  coreMesh.scale.set(0.92, 1.18, 0.92);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(0.0235 * S, 0.0032 * S, 8, 16);
  const coreBand = makeMesh('clapper_core_band', coreBandGeo, matBrass);
  coreBand.rotation.x = Math.PI * 0.5;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  const tanzakuTopY = -L.bellH - L.midCordLen;
  makeStrutBetween(
    'clapper_cord_lower',
    [0, coreY - 0.018 * S, 0],
    [0, tanzakuTopY - 0.006 * S, 0],
    0.0028 * S,
    matCord,
    { embed: 0.004 * S, radialSeg: 6, parent: clapperSwayOffset }
  );

  const tanzakuPivot = markNamedPart(mountPivotAtLocal('tanzaku_pivot', clapperSwayOffset, [0, tanzakuTopY, 0], {
    role: 'wind_catcher',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-30, 30] },
    idleMotion: { swayAmpDeg: 14, swayHz: 1.4 }
  }));

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tanzakuW * 1.06, 0.012 * S, 0.010 * S, 0.0025 * S, 1, 2.4));
  const clipMesh = makeMesh('tanzaku_clip', clipGeo, matBrass);
  clipMesh.position.set(0, -0.004 * S, 0);
  tanzakuPivot.add(clipMesh);
  clipGeo.dispose();

  const stripGeo = makeSubdividedSheet(L.tanzakuW, L.tanzakuH, 0.0035 * S, {
    segX: 4,
    segY: 10,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.04,
    curveZ: -0.014 * S * (0.45 + breezeSway),
    pleatAmp: 0.0025 * S,
    pleatCount: 2,
    centered: false
  });
  const tanzakuRig = bindAutoSkinByAxis('tanzaku_strip', stripGeo, matTanzaku, {
    boneCount: 3,
    bonePrefix: 'tanzaku',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: tanzakuPivot,
    shadow: true
  });
  tanzakuRig.mesh.receiveShadow = false;
  markNamedPart(tanzakuRig.mesh);
  stripGeo.dispose();

  // Wooden weight bead & silk tassel at tip of skinned tanzaku strip
  const tipPos = tanzakuRig.tipLocalPos;
  const tBeadGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const tBead = makeMesh('tanzaku_tassel_bead', tBeadGeo, matWoodDark);
  tBead.position.set(tipPos[0], tipPos[1] - 0.004 * S, tipPos[2]);
  tanzakuRig.tipBone.add(tBead);
  tBeadGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.011 * S, -0.018 * S], [0.014 * S, -0.042 * S], [0, -0.045 * S]
  ], 12);
  const tasselMesh = makeMesh('tanzaku_tassel', tasselGeo, matCord);
  tasselMesh.position.set(tipPos[0], tipPos[1] - 0.008 * S, tipPos[2]);
  tanzakuRig.tipBone.add(tasselMesh);
  tasselGeo.dispose();

  // ---- 5. Structure Variant: Triple Festival Spreader Bar & Flanking Mini Bells ----
  if (L.isTriple) {
    const barY = -L.topCordLen * 0.56;
    const barPts = [
      [-L.spreadHalfX - 0.018 * S, barY - 0.014 * S, 0],
      [-L.spreadHalfX * 0.5, barY + 0.008 * S, 0],
      [0, barY + 0.014 * S, 0],
      [L.spreadHalfX * 0.5, barY + 0.008 * S, 0],
      [L.spreadHalfX + 0.018 * S, barY - 0.014 * S, 0]
    ];
    const barGeo = makeTaperedTube(barPts, 0.0062 * S, 16, 8, { capEnds: true });
    const barMesh = markNamedPart(makeMesh('chime_spreader_bar', barGeo, matBrass));
    chimeSwayOffset.add(barMesh);
    barGeo.dispose();

    const miniBellH = L.bellH * 0.66;
    const rMiniBell = L.rBell * 0.64;
    const miniBellGeo = buildGlassBellGeo(miniBellH, rMiniBell);
    const miniRimGeo = new THREE.TorusGeometry(rMiniBell * 0.86 + 0.0018 * S, 0.0028 * S, 8, 18);
    const miniTagGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.0035 * S, 0.0012 * S, 1, 2.2);
    const miniBeadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const anchorX = sx * L.spreadHalfX;
      const anchorY = barY - 0.010 * S;
      const miniBellTopY = anchorY - 0.044 * S;

      makeStrutBetween(
        `mini_cord_top_${sideTag}`,
        [anchorX, anchorY + 0.004 * S, 0],
        [anchorX, miniBellTopY - 0.006 * S, 0],
        0.0026 * S,
        matCord,
        { embed: 0.003 * S, radialSeg: 6, parent: chimeSwayOffset }
      );

      const mBell = makeMesh(`mini_bell_glass_${sideTag}`, miniBellGeo, matGlass);
      mBell.position.set(anchorX, miniBellTopY, 0);
      chimeSwayOffset.add(mBell);

      const mRim = makeMesh(`mini_bell_rim_${sideTag}`, miniRimGeo, matBrass);
      mRim.rotation.x = Math.PI * 0.5;
      mRim.position.set(anchorX, miniBellTopY - miniBellH + 0.003 * S, 0);
      chimeSwayOffset.add(mRim);

      const mBeadY = miniBellTopY - miniBellH * 0.68;
      makeStrutBetween(
        `mini_cord_inner_${sideTag}`,
        [anchorX, miniBellTopY - 0.004 * S, 0],
        [anchorX, miniBellTopY - miniBellH - 0.036 * S, 0],
        0.0022 * S,
        matCord,
        { embed: 0.003 * S, radialSeg: 6, parent: chimeSwayOffset }
      );

      const mBead = makeMesh(`mini_clapper_${sideTag}`, miniBeadGeo, matCore, false);
      mBead.position.set(anchorX, mBeadY, 0);
      chimeSwayOffset.add(mBead);

      const mTag = makeMesh(`mini_tanzaku_${sideTag}`, miniTagGeo, matTanzaku);
      mTag.position.set(anchorX, miniBellTopY - miniBellH - 0.076 * S, 0);
      mTag.rotation.set(-breezeSway * 0.16, sx * 0.18, breezeSway * 0.14);
      chimeSwayOffset.add(mTag);
    }

    miniBellGeo.dispose();
    miniRimGeo.dispose();
    miniTagGeo.dispose();
    miniBeadGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Collider ----
  addSocket('base_charm_slot', animGroup, [0, L.plinthTopY + 0.004 * S, L.deckD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('chime_vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_wind_chime_stand',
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