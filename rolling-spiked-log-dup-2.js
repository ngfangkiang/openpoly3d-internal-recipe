// Asset: rolling_spiked_log | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted dungeon trap roller with forged iron hoops, faceted steel spikes,
// optional stone-and-iron trunnion cradle, ratchet cogwheel, and arcane rune trigger.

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
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'rotary_obstacle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'spiked_log', 'roller', 'obstacle', 'medieval', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of rolling log axle for motion trails, sparks, or elemental aura VFX',
    slot_1: 'Left cradle top or upper log clearance mount for status sigils or dungeon torches',
    slot_2: 'Right cradle top or front impact zone for hazard markers or trigger VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_oak',
      options: ['dungeon_oak', 'charred_obsidian', 'frost_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    logLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.40,
      step: 0.10
    },
    spikeRows: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSupportCradle: {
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
      label: 'Dungeon Oak Trap',
      values: { colorway: 'dungeon_oak', accentColor: '', logLength: 1.60, spikeRows: 4, hasSupportCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Roller',
      values: { colorway: 'frost_pine', accentColor: '', logLength: 1.10, spikeRows: 2, hasSupportCradle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Siege Roller',
      values: { colorway: 'charred_obsidian', accentColor: '', logLength: 2.40, spikeRows: 6, hasSupportCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Trap',
      values: { colorway: 'charred_obsidian', accentColor: '#00E5FF', logLength: 1.70, spikeRows: 5, hasSupportCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Frost Log',
      values: { colorway: 'frost_pine', accentColor: '#FF9E2C', logLength: 1.90, spikeRows: 4, hasSupportCradle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_plate',
    'wall_mounted_swinging_blade',
    'dungeon_tripwire_lever',
    'ironbound_dungeon_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_oak', 'charred_obsidian', 'frost_pine'], 'dungeon_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const logLength = clamp(options.logLength, 1.10, 2.40, 1.60);
  const spikeRows = clampInt(options.spikeRows, 2, 6, 4);
  const hasSupportCradle = options.hasSupportCradle !== undefined ? Boolean(options.hasSupportCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, logLength, spikeRows, hasSupportCradle, nightMode, scale: scaleVal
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
    dungeon_oak:      { wood: '#8A5A34', endWood: '#B98756', stone: '#6E7682', iron: '#38404A', steel: '#B4C0CC', brass: '#D4A24C', rune: '#FF9E2C' },
    charred_obsidian: { wood: '#4A3A32', endWood: '#745B4C', stone: '#4C525E', iron: '#2A2F38', steel: '#9CA8B8', brass: '#C48A3B', rune: '#FF3B6B' },
    frost_pine:       { wood: '#7D6A58', endWood: '#B7A48E', stone: '#7C8B99', iron: '#3B4856', steel: '#C8D6E4', brass: '#D8B36A', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const drumLen = logLength * S;
  const halfLen = drumLen * 0.5;
  const rLog = 0.24 * S;
  const rFlatCap = rLog * 0.84;
  const hoopThick = 0.020 * S;
  const hoopW = 0.068 * S;
  const spikeLen = 0.145 * S;
  const rSpikeBase = 0.036 * S;
  const rAxle = 0.052 * S;
  const axleHalfLen = hasSupportCradle ? halfLen + 0.24 * S : halfLen + 0.11 * S;
  const axleY = hasSupportCradle ? rLog + spikeLen + 0.09 * S : rLog + spikeLen * 0.96;
  const plinthW = 0.22 * S;
  const plinthD = 0.62 * S;
  const plinthH = Math.max(0.18 * S, axleY - 0.19 * S);
  const plinthX = halfLen + 0.14 * S;
  const plinthTopY = plinthH;
  const rRivet = 0.014 * S;
  const rRatchet = 0.115 * S;

  const L = strictLayout({
    S, drumLen, halfLen, rLog, rFlatCap, hoopThick, hoopW,
    spikeLen, rSpikeBase, rAxle, axleHalfLen, axleY,
    plinthW, plinthD, plinthH, plinthX, plinthTopY, rRivet, rRatchet,
    spikeRows, hasSupportCradle
  });

  const matWood = makeMat('mat_log_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matEndWood = makeMat('mat_log_endwood', 'wood_natural', {
    color: pal.endWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_oak;
    const glow = rHex(applied.accentColor, p.rune);
    if (matByName.mat_log_wood) matByName.mat_log_wood.color.set(p.wood);
    if (matByName.mat_log_endwood) matByName.mat_log_endwood.color.set(p.endWood);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(glow);
      setDayEmissive(matByName.mat_trap_rune, glow, 0.22);
      setNightEmissive(matByName.mat_trap_rune, glow, 1.45);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'x' }
  }));

  const logSeg = lodSeg(18, 12);
  const logProfile = [
    [0, -L.halfLen],
    [L.rFlatCap, -L.halfLen],
    [L.rLog * 0.96, -L.halfLen + 0.03 * S],
    [L.rLog * 1.02, -L.halfLen * 0.55],
    [L.rLog * 0.985, 0],
    [L.rLog * 1.03, L.halfLen * 0.52],
    [L.rLog * 0.96, L.halfLen - 0.03 * S],
    [L.rFlatCap, L.halfLen],
    [0, L.halfLen]
  ];
  const logGeo = makeLatheProfile(logProfile, logSeg, null, 28);
  const logMesh = markNamedPart(makeMesh('log_drum', logGeo, matWood));
  logMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(logMesh);
  logGeo.dispose();

  const endPlugGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rFlatCap * 0.96, -0.012 * S],
    [L.rFlatCap * 0.96, 0.008 * S],
    [L.rFlatCap * 0.90, 0.014 * S],
    [0, 0.014 * S]
  ], logSeg, null, 35);

  const matEndGrainDecal = makeCanvasDecal('mat_log_endgrain_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B98756';
    ctx2d.fillRect(0, 0, w, h);
    for (let r = 18; r < w * 0.46; r += 16) {
      ctx2d.strokeStyle = r % 32 === 18 ? '#7A4F2B' : '#96653B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#533219';
    ctx2d.lineWidth = 4;
    for (const ang of [0.4, 2.2, 4.1, 5.5]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * 28, cy + Math.sin(ang) * 28);
      ctx2d.lineTo(cx + Math.cos(ang) * (w * 0.44), cy + Math.sin(ang) * (h * 0.44));
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const endCapDiam = L.rFlatCap * 1.66;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plug = makeMesh(`log_end_plug_${tag}`, endPlugGeo, matEndWood);
    plug.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    plug.position.set(sx * (L.halfLen - 0.002 * S), 0, 0);
    rotorPivot.add(plug);

    mountSurfaceDecal(`log_end_grain_${tag}`, plug, matEndGrainDecal, [endCapDiam, endCapDiam], {
      face: sx > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: rotorPivot
    });
  }
  endPlugGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -L.axleHalfLen],
    [L.rAxle * 0.86, -L.axleHalfLen],
    [L.rAxle, -L.axleHalfLen + 0.015 * S],
    [L.rAxle, L.axleHalfLen - 0.015 * S],
    [L.rAxle * 0.86, L.axleHalfLen],
    [0, L.axleHalfLen]
  ], lodSeg(12, 8), null, 30);
  const axleMesh = markNamedPart(makeMesh('log_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAxle * 1.75, 0],
    [L.rAxle * 1.82, 0.018 * S],
    [L.rAxle * 1.55, 0.042 * S],
    [L.rAxle * 1.15, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(12, 8), null, 35));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`log_axle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.halfLen + 0.004 * S), 0, 0);
    rotorPivot.add(boss);
  }
  bossGeo.dispose();

  const hoopCount = L.drumLen > 1.85 * S ? 4 : 3;
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLog * 0.94, -L.hoopW * 0.5],
    [L.rLog + L.hoopThick, -L.hoopW * 0.44],
    [L.rLog + L.hoopThick * 1.15, -L.hoopW * 0.24],
    [L.rLog + L.hoopThick * 1.15, L.hoopW * 0.24],
    [L.rLog + L.hoopThick, L.hoopW * 0.44],
    [L.rLog * 0.94, L.hoopW * 0.5]
  ], lodSeg(16, 12), null, 32));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 4);

  for (let hIdx = 0; hIdx < hoopCount; hIdx++) {
    const t = hoopCount === 1 ? 0.5 : hIdx / (hoopCount - 1);
    const hx = -L.halfLen + 0.14 * S + t * (L.drumLen - 0.28 * S);
    const hoop = markNamedPart(makeMesh(`log_iron_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoop.rotation.z = -Math.PI * 0.5;
    hoop.position.set(hx, 0, 0);
    rotorPivot.add(hoop);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + (hIdx % 2) * (Math.PI / 6);
      const rDist = L.rLog + L.hoopThick * 1.08;
      const rivet = makeMesh(`log_hoop_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass, false);
      rivet.position.set(hx, Math.cos(ang) * rDist, Math.sin(ang) * rDist);
      rotorPivot.add(rivet);
    }
  }
  hoopGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.022 * S],
    [L.rSpikeBase * 1.32, -0.022 * S],
    [L.rSpikeBase * 1.38, 0.012 * S],
    [L.rSpikeBase * 0.95, 0.024 * S],
    [L.rSpikeBase * 0.52, L.spikeLen * 0.58],
    [0.004 * S, L.spikeLen],
    [0, L.spikeLen]
  ], 6, null, 20)));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rSpikeBase * 1.52, -0.012 * S],
    [L.rSpikeBase * 1.48, 0.014 * S],
    [L.rSpikeBase * 1.05, 0.022 * S],
    [0, 0.022 * S]
  ], 8, null, 35));

  const spikesPerRing = 6;
  const spikeSpan = L.drumLen - 0.34 * S;
  for (let row = 0; row < L.spikeRows; row++) {
    const u = L.spikeRows === 1 ? 0.5 : row / (L.spikeRows - 1);
    const sx = -spikeSpan * 0.5 + u * spikeSpan;
    const phase = (row % 2) * (Math.PI / spikesPerRing);
    for (let k = 0; k < spikesPerRing; k++) {
      const theta = phase + (k / spikesPerRing) * Math.PI * 2;
      const ny = Math.cos(theta);
      const nz = Math.sin(theta);
      const rMount = L.rLog - 0.008 * S;
      const tiltJitter = (rand() - 0.5) * 0.05;

      const spike = makeMesh(`log_spike_${row + 1}_${k + 1}`, spikeGeo, matSteel);
      spike.position.set(sx, ny * rMount, nz * rMount);
      spike.rotation.set(theta, 0, tiltJitter);
      rotorPivot.add(spike);

      const collar = makeMesh(`log_spike_collar_${row + 1}_${k + 1}`, collarGeo, matIron, false);
      collar.position.set(sx, ny * (rMount + 0.002 * S), nz * (rMount + 0.002 * S));
      collar.rotation.set(theta, 0, tiltJitter);
      rotorPivot.add(collar);
    }
  }
  spikeGeo.dispose();
  collarGeo.dispose();

  if (L.hasSupportCradle) {
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.45),
      0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchetGear = markNamedPart(makeMesh('log_ratchet_gear', cogGeo, matBrass));
    ratchetGear.position.set(-L.halfLen - 0.068 * S, 0, 0);
    rotorPivot.add(ratchetGear);
    cogGeo.dispose();

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW + 0.048 * S, 0.056 * S, L.plinthD + 0.056 * S, 0.014 * S, 1, 2.8
    ));
    const plinthBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH - 0.052 * S, L.plinthD, 0.018 * S,
      { segments: 2, smoothness: 2.5, taper: 0.90 }
    ));
    const stanchionPts = [
      [-0.145 * S, 0],
      [0.145 * S, 0],
      [0.088 * S, L.axleY - L.plinthH + 0.055 * S],
      [-0.088 * S, L.axleY - L.plinthH + 0.055 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      stanchionPts, 0.072 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));
    const bearingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.088 * S, 0.052 * S, 0.148 * S, 0.012 * S, 1, 2.6
    ));
    const bushingGeo = makeLatheProfile([
      [L.rAxle * 1.04, -0.044 * S],
      [L.rAxle * 1.48, -0.044 * S],
      [L.rAxle * 1.48, 0.044 * S],
      [L.rAxle * 1.04, 0.044 * S]
    ], lodSeg(12, 8), null, 30);
    const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 6, 12);

    let plinthRightMesh = null;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.plinthX;

      const foot = makeMesh(`cradle_foot_${tag}`, plinthBaseGeo, matStone);
      foot.position.set(px, 0.028 * S, 0);
      animGroup.add(foot);

      const plinth = markNamedPart(makeMesh(`cradle_plinth_${tag}`, plinthBodyGeo, matStone));
      plinth.position.set(px, 0.052 * S + (L.plinthH - 0.052 * S) * 0.5, 0);
      animGroup.add(plinth);
      if (sx < 0) plinthRightMesh = plinth;

      const stanchion = markNamedPart(makeMesh(`cradle_stanchion_${tag}`, stanchionGeo, matIron));
      stanchion.position.set(px, L.plinthH - 0.012 * S, 0);
      animGroup.add(stanchion);

      const cap = makeMesh(`cradle_bearing_cap_${tag}`, bearingCapGeo, matBrass);
      cap.position.set(px, L.axleY + L.rAxle + 0.018 * S, 0);
      animGroup.add(cap);

      const bushing = makeMesh(`cradle_bushing_${tag}`, bushingGeo, matBrass);
      bushing.rotation.z = -Math.PI * 0.5;
      bushing.position.set(px, L.axleY, 0);
      animGroup.add(bushing);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`cradle_cap_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel, false);
        bolt.position.set(px, L.axleY + L.rAxle + 0.044 * S, sz * 0.052 * S);
        animGroup.add(bolt);

        makeStrutBetween(
          `cradle_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
          [px, L.plinthH + 0.015 * S, sz * (L.plinthD * 0.38)],
          [px, L.axleY - 0.02 * S, sz * 0.068 * S],
          0.016 * S, matIron, { embed: 0.018 * S, parent: animGroup }
        );
      }

      const rearRing = makeMesh(`cradle_chain_ring_${tag}`, ringGeo, matIron);
      rearRing.position.set(px, L.plinthH * 0.56, -L.plinthD * 0.5 - 0.012 * S);
      animGroup.add(rearRing);
    }

    plinthBaseGeo.dispose();
    plinthBodyGeo.dispose();
    stanchionGeo.dispose();
    bearingCapGeo.dispose();
    bushingGeo.dispose();
    ringGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthX * 2 - L.plinthW * 0.4, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.8
    ));
    const tieBeam = markNamedPart(makeMesh('cradle_tie_beam', tieBeamGeo, matIron));
    tieBeam.position.set(0, 0.022 * S, 0);
    animGroup.add(tieBeam);
    tieBeamGeo.dispose();

    const runeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.026 * S, 0.010 * S, 1, 2.8));
    const runeFrame = markNamedPart(makeMesh('trap_rune_frame', runeFrameGeo, matBrass));
    runeFrame.position.set(L.plinthX, L.plinthH * 0.56, L.plinthD * 0.46 + 0.008 * S);
    animGroup.add(runeFrame);
    runeFrameGeo.dispose();

    const runeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const runeCrystal = markNamedPart(makeMesh('trap_rune_crystal', runeCrystalGeo, matRune, false));
    runeCrystal.position.set(L.plinthX, L.plinthH * 0.56, L.plinthD * 0.46 + 0.024 * S);
    runeCrystal.scale.set(0.9, 1.2, 0.55);
    animGroup.add(runeCrystal);
    runeCrystalGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 22);
      ctx2d.lineTo(w * 0.72, h - 42);
      ctx2d.lineTo(w * 0.28, h - 42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#2B2F36';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('!', w * 0.5, h - 50, w - 48);
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('TRAP', w * 0.5, h - 16, w - 32);
    }, { width: 192, height: 128, roughness: 0.36, metalness: 0.25 });

    if (plinthRightMesh) {
      mountSurfaceDecal('cradle_hazard_plaque', plinthRightMesh, matHazardDecal, [0.145 * S, 0.096 * S], {
        face: '+z',
        offsetUV: [0, 0.01 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
      });
    }
  } else {
    const runeBandGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    for (const sx of [-1, 1]) {
      const capRune = makeMesh(`log_end_rune_${sx > 0 ? 'l' : 'r'}`, runeBandGeo, matRune, false);
      capRune.position.set(sx * (L.axleHalfLen + 0.008 * S), 0, 0);
      capRune.scale.set(0.55, 1.0, 1.0);
      rotorPivot.add(capRune);
    }
    runeBandGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('vfx_origin', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasSupportCradle ? [L.plinthX, L.axleY + L.rAxle + 0.048 * S, 0] : [0, L.axleY + L.rLog + L.spikeLen + 0.04 * S, 0],
    [0, 0, 0],
    { accepts: ['vfx_status', 'prop_small'] }
  );
  addSocket(
    'slot_2',
    animGroup,
    L.hasSupportCradle ? [-L.plinthX, L.axleY + L.rAxle + 0.048 * S, 0] : [0, 0.04 * S, L.rLog + L.spikeLen + 0.10 * S],
    [0, 0, 0],
    { accepts: ['vfx_impact', 'prop_small'] }
  );

  addAutoCollider(rotorPivot, {
    name: 'col_log_roller',
    type: 'capsule',
    axis: 'x',
    parentNode: rotorPivot,
    layer: 'mechanism'
  });
  if (L.hasSupportCradle) {
    addAutoCollider(animGroup, {
      name: 'col_trap_frame',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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