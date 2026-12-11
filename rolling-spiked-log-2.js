// Asset: rolling_spiked_log | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rolling_spiked_log',
  name: 'Rolling Spiked Log',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'rotary_obstacle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'rolling_log', 'spikes', 'obstacle', 'hazard', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of rolling log for dust trail, spark, or hazard aura VFX',
    port_a: 'Left axle hub port for drive chain, crank, or trap linkage',
    port_b: 'Right axle hub port for drive chain, crank, or trap linkage',
    top_stack: 'Upper clearance mount above log for warning signifier or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_oak',
      options: ['dungeon_oak', 'charred_crypt', 'mossy_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    logLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.05
    },
    spikeRows: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasEndCradles: {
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
      label: 'Dungeon Trap Roller',
      values: { colorway: 'dungeon_oak', accentColor: '', logLength: 1.65, spikeRows: 6, hasEndCradles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Log',
      values: { colorway: 'charred_crypt', accentColor: '', logLength: 1.20, spikeRows: 4, hasEndCradles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Siege Crusher',
      values: { colorway: 'dungeon_oak', accentColor: '#FF9E2C', logLength: 2.20, spikeRows: 8, hasEndCradles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runed Trap',
      values: { colorway: 'charred_crypt', accentColor: '#00E5FF', logLength: 1.75, spikeRows: 6, hasEndCradles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Free-Rolling Log',
      values: { colorway: 'mossy_timber', accentColor: '#FF3B6B', logLength: 1.95, spikeRows: 8, hasEndCradles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'wall_mounted_torch',
    'wooden_dungeon_crate',
    'iron_dungeon_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_oak', 'charred_crypt', 'mossy_timber'], 'dungeon_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const logLength = clamp(options.logLength, 1.20, 2.20, 1.65);
  const rawSpikeRows = clampInt(options.spikeRows, 4, 8, 6);
  const spikeRows = rawSpikeRows % 2 === 0 ? rawSpikeRows : rawSpikeRows - 1;
  const hasEndCradles = options.hasEndCradles !== undefined ? Boolean(options.hasEndCradles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, logLength, spikeRows, hasEndCradles, nightMode, scale: scaleVal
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
    dungeon_oak: {
      bark: '#7B4E2D', cutWood: '#C29463', iron: '#383F49', steel: '#B8C4D0',
      brass: '#D4A24C', stone: '#737B87', rune: '#FF9E2C', decalBg: '#3D2B1B'
    },
    charred_crypt: {
      bark: '#4B3E38', cutWood: '#8A7360', iron: '#2A3038', steel: '#AEB9C7',
      brass: '#C09652', stone: '#575F6B', rune: '#00E5FF', decalBg: '#272C34'
    },
    mossy_timber: {
      bark: '#5E5332', cutWood: '#B59B6B', iron: '#3E4645', steel: '#B4C2C7',
      brass: '#CCA14B', stone: '#68766E', rune: '#FF3B6B', decalBg: '#333C2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const logLen = logLength * S;
  const halfLen = logLen * 0.5;
  const rLog = 0.275 * S;
  const rBand = rLog + 0.022 * S;
  const spikeLen = 0.145 * S;
  const rSweep = rLog + spikeLen;
  const rAxle = 0.056 * S;
  const rRatchet = 0.145 * S;
  const axleHalfSpan = halfLen + (hasEndCradles ? 0.21 * S : 0.13 * S);
  const cradleX = halfLen + 0.155 * S;
  const plinthW = 0.22 * S;
  const plinthH = 0.18 * S;
  const plinthD = (rSweep * 2 + 0.22 * S);
  const hubY = hasEndCradles ? (rSweep + 0.055 * S) : (rSweep + 0.005 * S);
  const tieRailZ = rSweep + 0.055 * S;
  const L = strictLayout({
    S, logLen, halfLen, rLog, rBand, spikeLen, rSweep, rAxle, rRatchet,
    axleHalfSpan, cradleX, plinthW, plinthH, plinthD, hubY, tieRailZ,
    spikeRows, hasEndCradles: hasEndCradles ? 1 : 0, smoothness: roleProfile.smoothness
  });

  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matCutWood = makeMat('mat_log_heartwood', 'wood_natural', {
    color: pal.cutWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_cradle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRuneGlow = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.cutWood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_cradle_stone) matByName.mat_cradle_stone.color.set(p.stone);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rCol);
      setDayEmissive(matByName.mat_trap_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rCol, 1.45);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, 0], {
    role: 'log_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));

  const logPairs = [
    [0, -L.halfLen],
    [L.rLog * 0.88, -L.halfLen],
    [L.rLog * 0.96, -L.halfLen + 0.035 * S],
    [L.rLog * 0.99, -L.halfLen * 0.62],
    [L.rLog * 1.02, -L.halfLen * 0.26],
    [L.rLog * 1.03, 0],
    [L.rLog * 1.01, L.halfLen * 0.26],
    [L.rLog * 0.98, L.halfLen * 0.62],
    [L.rLog * 0.95, L.halfLen - 0.035 * S],
    [L.rLog * 0.88, L.halfLen],
    [0, L.halfLen]
  ];
  const logGeo = makeLatheProfile(logPairs, lodSeg(20, 12));
  const logMesh = markNamedPart(makeMesh('log_trunk_body', logGeo, matBark));
  logMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(logMesh);
  logGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLog * 0.84, 0],
    [L.rLog * 0.86, 0.012 * S],
    [L.rLog * 0.80, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const matRingDecal = makeCanvasDecal('mat_log_rings_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.cutWood;
    ctx2d.fillRect(0, 0, w, h);
    for (let ring = 1; ring <= 6; ring++) {
      ctx2d.strokeStyle = ring % 2 === 0 ? '#7A5230' : '#9B6C40';
      ctx2d.lineWidth = ring === 6 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, ring * (w * 0.072), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#53351C';
    ctx2d.lineWidth = 4;
    for (const ang of [0.4, 2.3, 4.5]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * 18, cy + Math.sin(ang) * 18);
      ctx2d.lineTo(cx + Math.cos(ang) * (w * 0.44), cy + Math.sin(ang) * (h * 0.44));
      ctx2d.stroke();
    }
  }, { size: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = markNamedPart(makeMesh(`log_endcap_${side}`, endCapGeo, matCutWood));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.halfLen - 0.008 * S), 0, 0);
    rotorPivot.add(cap);

    const ringDia = L.rLog * 1.48;
    mountSurfaceDecal(`log_rings_${side}`, cap, matRingDecal, [ringDia, ringDia], {
      face: sx > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: rotorPivot
    });
  }
  endCapGeo.dispose();

  const knotGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.056 * S, 0.032 * S],
    [0.044 * S, 0.058 * S],
    [0, 0.062 * S]
  ], 10);
  const knotMesh = markNamedPart(makeMesh('log_branch_knot', knotGeo, matBark));
  const knotAng = 0.65;
  knotMesh.position.set(L.halfLen * 0.34, Math.cos(knotAng) * (L.rLog - 0.022 * S), Math.sin(knotAng) * (L.rLog - 0.022 * S));
  knotMesh.rotation.set(knotAng, 0, -0.18);
  rotorPivot.add(knotMesh);
  knotGeo.dispose();

  const makeBandGeo = (bandW, rOuter) => bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -bandW * 0.5],
    [rOuter - 0.012 * S, -bandW * 0.5],
    [rOuter, -bandW * 0.42],
    [rOuter, bandW * 0.42],
    [rOuter - 0.012 * S, bandW * 0.5],
    [0, bandW * 0.5]
  ], lodSeg(20, 12)));

  const outerBandGeo = makeBandGeo(0.088 * S, L.rBand);
  const centerBandGeo = makeBandGeo(0.135 * S, L.rBand + 0.006 * S);
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const outerBandX = L.halfLen * 0.72;

  for (const [tag, bx] of [['l', outerBandX], ['r', -outerBandX]]) {
    const band = markNamedPart(makeMesh(`log_iron_band_${tag}`, outerBandGeo, matIron));
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(bx, 0, 0);
    rotorPivot.add(band);

    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2;
      const rivet = makeMesh(`log_band_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(bx, Math.cos(a) * (L.rBand + 0.004 * S), Math.sin(a) * (L.rBand + 0.004 * S));
      rotorPivot.add(rivet);
    }
  }
  outerBandGeo.dispose();
  rivetGeo.dispose();

  const centerBand = markNamedPart(makeMesh('log_center_collar', centerBandGeo, matIron));
  centerBand.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(centerBand);
  centerBandGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let gi = 0; gi < 4; gi++) {
    const ga = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rB = L.rBand + 0.008 * S;
    const bezel = makeMesh(`log_rune_bezel_${gi + 1}`, bezelGeo, matBrass);
    bezel.position.set(0, Math.cos(ga) * rB, Math.sin(ga) * rB);
    bezel.rotation.x = ga;
    rotorPivot.add(bezel);

    const gem = makeMesh(`log_rune_gem_${gi + 1}`, gemGeo, matRuneGlow, false);
    gem.position.set(0, Math.cos(ga) * (rB + 0.014 * S), Math.sin(ga) * (rB + 0.014 * S));
    gem.rotation.x = ga;
    rotorPivot.add(gem);
  }
  bezelGeo.dispose();
  gemGeo.dispose();

  const spikeBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.022 * S],
    [0.032 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 6)));
  const spikeTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.024 * S, L.spikeLen * 0.42],
    [0.008 * S, L.spikeLen * 0.85],
    [0, L.spikeLen]
  ], 6)));

  const axialRings = [-L.halfLen * 0.44, L.halfLen * 0.44];
  if (L.logLen >= 1.55 * S) {
    axialRings.push(-L.halfLen * 0.86, L.halfLen * 0.86);
  }
  let spikeIdx = 0;
  for (let rIdx = 0; rIdx < axialRings.length; rIdx++) {
    const sxPos = axialRings[rIdx];
    const phase = (rIdx % 2) * (Math.PI / spikeRows);
    const isOuterRing = Math.abs(sxPos) > L.halfLen * 0.65;
    const ringCount = isOuterRing ? Math.max(4, Math.floor(spikeRows * 0.5)) : spikeRows;
    for (let si = 0; si < ringCount; si++) {
      spikeIdx += 1;
      const ang = (si / ringCount) * Math.PI * 2 + phase;
      const microTilt = (rand() - 0.5) * 0.06;
      const rSeat = L.rLog - 0.018 * S;
      const cy = Math.cos(ang);
      const sz = Math.sin(ang);

      const collar = makeMesh(`log_spike_collar_${spikeIdx}`, spikeBaseGeo, matIron);
      collar.position.set(sxPos, cy * rSeat, sz * rSeat);
      collar.rotation.set(ang, 0, microTilt);
      rotorPivot.add(collar);

      const tip = makeMesh(`log_spike_tip_${spikeIdx}`, spikeTipGeo, matSteel);
      tip.position.set(sxPos, cy * (rSeat + 0.018 * S), sz * (rSeat + 0.018 * S));
      tip.rotation.set(ang, 0, microTilt);
      rotorPivot.add(tip);
    }
  }
  spikeBaseGeo.dispose();
  spikeTipGeo.dispose();

  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.axleHalfSpan],
    [L.rAxle * 0.82, -L.axleHalfSpan],
    [L.rAxle, -L.axleHalfSpan + 0.015 * S],
    [L.rAxle, L.axleHalfSpan - 0.015 * S],
    [L.rAxle * 0.82, L.axleHalfSpan],
    [0, L.axleHalfSpan]
  ], 12));
  const axleMesh = markNamedPart(makeMesh('log_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  const ratchetPts = makeCogPoints(10, L.rRatchet, L.rRatchet * 0.78, 0.45);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.036 * S, 0.007 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const hubBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAxle * 1.48, 0],
    [L.rAxle * 1.42, 0.032 * S],
    [L.rAxle * 1.12, 0.044 * S],
    [0, 0.044 * S]
  ], 12));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ratchet = markNamedPart(makeMesh(`log_ratchet_${side}`, ratchetGeo, matSteel));
    ratchet.position.set(sx * (L.halfLen + 0.046 * S), 0, 0);
    rotorPivot.add(ratchet);

    const boss = makeMesh(`log_axle_boss_${side}`, hubBossGeo, matBrass);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.axleHalfSpan - 0.022 * S), 0, 0);
    rotorPivot.add(boss);
  }
  ratchetGeo.dispose();
  hubBossGeo.dispose();

  if (hasEndCradles) {
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthD, 0.022 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }
    )));
    const pillarH = L.hubY - L.plinthH + 0.035 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
      L.plinthW * 0.72, pillarH, 0.24 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }
    )));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW * 0.82, 0.056 * S, 0.22 * S, 0.012 * S, 1, 2.8
    ));
    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 6);
    const stoneGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));

    const matWarnDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.20 });

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cx = sx * L.cradleX;
      const plinth = markNamedPart(makeMesh(`cradle_plinth_${side}`, plinthGeo, matStone));
      plinth.position.set(cx, L.plinthH * 0.5, 0);
      animGroup.add(plinth);

      const pillar = markNamedPart(makeMesh(`cradle_pillar_${side}`, pillarGeo, matStone));
      pillar.position.set(cx, L.plinthH + pillarH * 0.5 - 0.015 * S, 0);
      animGroup.add(pillar);

      const clampCap = markNamedPart(makeMesh(`cradle_clamp_${side}`, clampGeo, matIron));
      clampCap.position.set(cx, L.hubY + L.rAxle + 0.014 * S, 0);
      animGroup.add(clampCap);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`cradle_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(cx, L.hubY + L.rAxle + 0.044 * S, sz * 0.072 * S);
        animGroup.add(bolt);

        makeStrutBetween(
          `cradle_strut_${side}_${sz > 0 ? 'f' : 'b'}`,
          [cx, L.plinthH * 0.82, sz * (L.plinthD * 0.36)],
          [cx, L.hubY - 0.04 * S, sz * 0.08 * S],
          [0.022 * S, 0.018 * S],
          matIron,
          { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
      }

      const plinthGem = makeMesh(`cradle_rune_${side}`, stoneGemGeo, matRuneGlow, false);
      plinthGem.position.set(cx, L.plinthH * 0.52, L.plinthD * 0.5 + 0.008 * S);
      animGroup.add(plinthGem);

      if (side === 'l') {
        mountSurfaceDecal('cradle_warning_plaque', plinth, matWarnDecal, [0.16 * S, 0.068 * S], {
          face: '+x',
          surfaceOffset: 0.0045 * S,
          parent: animGroup
        });
      }

      addCollider({
        name: `col_cradle_${side}`,
        type: 'box',
        parentNode: animGroup,
        center: [cx, (L.hubY + L.rAxle) * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, (L.hubY + L.rAxle) * 0.5, L.plinthD * 0.5],
        layer: 'prop'
      });
    }

    for (const [rTag, rz] of [['f', L.tieRailZ], ['b', -L.tieRailZ]]) {
      makeStrutBetween(
        `trap_tie_rail_${rTag}`,
        [-L.cradleX, 0.042 * S, rz],
        [L.cradleX, 0.042 * S, rz],
        [0.024 * S, 0.024 * S],
        matIron,
        { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
      );
    }

    plinthGeo.dispose();
    pillarGeo.dispose();
    clampGeo.dispose();
    boltGeo.dispose();
    stoneGemGeo.dispose();
  }

  addSocket('vfx_origin', animGroup, [0, L.hubY, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });
  addSocket('port_a', rotorPivot, [-L.axleHalfSpan, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', rotorPivot, [L.axleHalfSpan, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.hubY + L.rSweep + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_log_drum',
    type: 'capsule',
    parentNode: rotorPivot,
    center: [0, 0, 0],
    radius: L.rLog + L.spikeLen * 0.78,
    height: L.logLen,
    axis: 'x',
    layer: 'mechanism'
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