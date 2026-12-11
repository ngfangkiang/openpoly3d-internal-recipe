// Asset: deadfall_log_trap | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'deadfall_log_trap',
  name: 'Deadfall Log Trap',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['trap', 'deadfall', 'log', 'woodland', 'dungeon', 'trigger', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Kill-zone bait pad beneath the deadfall log for placing bait pickups or trap VFX',
    top_stack: 'Top crest of the deadfall log for extra ballast props or small loot',
    slot_1: 'Front trigger rune plate for status VFX or sensor pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_timber',
      options: ['forest_timber', 'ironbound_crypt', 'bog_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    logLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    spikeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Armed Forest Deadfall',
      values: { colorway: 'forest_timber', accentColor: '', logLength: 1.55, spikeCount: 4, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sprung Bog Snare',
      values: { colorway: 'bog_moss', accentColor: '', logLength: 1.20, spikeCount: 0, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crypt Crusher',
      values: { colorway: 'ironbound_crypt', accentColor: '', logLength: 1.95, spikeCount: 6, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Rune Deadfall',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', logLength: 1.60, spikeCount: 4, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Cocked Ambush Trap',
      values: { colorway: 'forest_timber', accentColor: '#FF9E2C', logLength: 1.75, spikeCount: 2, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_bear_trap',
    'tripwire_stake_kit',
    'spike_pit_cover',
    'hunter_bait_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_timber', 'ironbound_crypt', 'bog_moss'], 'forest_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const logLength = clamp(options.logLength, 1.20, 1.95, 1.55);
  const spikeCount = clampInt(options.spikeCount, 0, 6, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, logLength, spikeCount, openAmount, nightMode, scale: scaleVal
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
    forest_timber:   { bark: '#7D512D', wood: '#A47144', stone: '#767E87', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A56E', gem: '#FF9E2C' },
    ironbound_crypt: { bark: '#524238', wood: '#705A4A', stone: '#5F6673', iron: '#2C323B', brass: '#9AA5B4', rope: '#8C7A64', gem: '#00E5FF' },
    bog_moss:        { bark: '#5C5134', wood: '#7E6E46', stone: '#647364', iron: '#3B423D', brass: '#B89B54', rope: '#9E8D62', gem: '#56E37A' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_timber;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const logLen = logLength * S;
  const rLogRear = 0.175 * S;
  const rLogMid = 0.195 * S;
  const rLogFront = 0.165 * S;
  const rBed = 0.095 * S;
  const bedLen = 0.92 * S;
  const bedTopY = rBed * 1.72;
  const rFulcrum = 0.115 * S;
  const fulcrumLen = 0.76 * S;
  const fulcrumY = bedTopY + rLogMid + 0.014 * S;
  const hingeZ = -logLen * 0.44;
  const frontEndZ = hingeZ + logLen;
  const postHalfX = rLogMid + 0.075 * S;
  const postH = 0.76 * S;
  const rPost = 0.046 * S;
  const padW = 0.46 * S;
  const padH = 0.055 * S;
  const padD = 0.40 * S;
  const padZ = hingeZ + logLen * 0.74;
  const maxLiftRad = 0.56;
  const liftRad = openAmount * maxLiftRad;
  const propLocalZ = logLen * 0.80;
  const propX = 0.11 * S;
  const rStick = 0.022 * S;
  const spikeLen = 0.105 * S;
  const rSpike = 0.024 * S;

  const L = strictLayout({
    S, logLen, rLogRear, rLogMid, rLogFront, rBed, bedLen, bedTopY,
    rFulcrum, fulcrumLen, fulcrumY, hingeZ, frontEndZ,
    postHalfX, postH, rPost, padW, padH, padD, padZ,
    maxLiftRad, liftRad, propLocalZ, propX, rStick, spikeLen, rSpike,
    spikeCount
  });

  const matBark = makeMat('mat_trap_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_trap_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGem = makeMat('mat_trap_rune_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_timber;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_trap_bark) matByName.mat_trap_bark.color.set(p.bark);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rope) matByName.mat_trap_rope.color.set(p.rope);
    if (matByName.mat_trap_rune_gem) {
      matByName.mat_trap_rune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_trap_rune_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_trap_rune_gem, gHex, 1.45);
    }
  });

  // ---- Primary Ground Base: Rear Fulcrum, Front Bed Timber, Anchor Boulders ----
  const fulcrumGeo = makeLatheProfile([
    [0, -L.fulcrumLen * 0.5],
    [L.rFulcrum * 0.90, -L.fulcrumLen * 0.5],
    [L.rFulcrum * 1.04, -L.fulcrumLen * 0.22],
    [L.rFulcrum * 0.96, 0],
    [L.rFulcrum * 1.05, L.fulcrumLen * 0.26],
    [L.rFulcrum * 0.90, L.fulcrumLen * 0.5],
    [0, L.fulcrumLen * 0.5]
  ], 12);
  fulcrumGeo.rotateZ(-Math.PI * 0.5);
  const rearFulcrum = markNamedPart(makeMesh('rear_fulcrum_log', fulcrumGeo, matBark));
  rearFulcrum.position.set(0, L.rFulcrum * 0.95, L.hingeZ);
  animGroup.add(rearFulcrum);
  fulcrumGeo.dispose();

  const cradleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.fulcrumY - L.rLogRear * 0.72, 0.22 * S, 0.016 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const cradle = makeMesh(`fulcrum_cradle_${sx > 0 ? 'l' : 'r'}`, cradleBlockGeo, matWood);
    cradle.position.set(sx * (L.rLogRear + 0.055 * S), (L.fulcrumY - L.rLogRear * 0.72) * 0.5, L.hingeZ);
    animGroup.add(cradle);
  }
  cradleBlockGeo.dispose();

  const bedGeo = makeLatheProfile([
    [0, -L.bedLen * 0.5],
    [L.rBed * 0.88, -L.bedLen * 0.5],
    [L.rBed * 1.02, -L.bedLen * 0.20],
    [L.rBed * 0.95, 0],
    [L.rBed * 1.03, L.bedLen * 0.22],
    [L.rBed * 0.88, L.bedLen * 0.5],
    [0, L.bedLen * 0.5]
  ], 12);
  bedGeo.rotateZ(-Math.PI * 0.5);
  const bedLog = markNamedPart(makeMesh('bed_catch_log', bedGeo, matBark));
  bedLog.position.set(0, L.rBed * 0.86, L.hingeZ + L.logLen * 0.52);
  animGroup.add(bedLog);
  bedGeo.dispose();

  for (const [ri, sx, rx, rz, rad] of [
    [1, -1, -(L.postHalfX + 0.16 * S), L.hingeZ - 0.05 * S, 0.18 * S],
    [2, 1, L.postHalfX + 0.15 * S, L.hingeZ + 0.08 * S, 0.16 * S],
    [3, -1, -(L.postHalfX + 0.14 * S), L.hingeZ + L.logLen * 0.56, 0.13 * S]
  ]) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.08, seed: 10 + ri * 7
    })));
    const rock = markNamedPart(makeMesh(`anchor_boulder_${ri}`, rockGeo, matStone));
    rock.position.set(rx, rad * 0.52, rz);
    rock.rotation.set(0, sx * 0.45 * ri, 0);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // ---- Four Staked Guide Posts & Hemp Lashings ----
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.02, L.postH * 0.45],
    [L.rPost * 0.90, L.postH * 0.86],
    [L.rPost * 0.42, L.postH * 0.96],
    [0, L.postH]
  ], 8);
  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPost * 1.28, -0.028 * S],
    [L.rPost * 1.36, 0],
    [L.rPost * 1.28, 0.028 * S],
    [0, 0.028 * S]
  ], 10);

  const postCoords = [
    ['fl', 1, L.hingeZ + L.logLen * 0.52],
    ['fr', -1, L.hingeZ + L.logLen * 0.52],
    ['rl', 1, L.hingeZ + 0.06 * S],
    ['rr', -1, L.hingeZ + 0.06 * S]
  ];
  for (const [tag, sx, pz] of postCoords) {
    const post = markNamedPart(makeMesh(`guide_post_${tag}`, postGeo, matWood));
    const tiltZ = sx * (0.04 + rand() * 0.03);
    const tiltX = (rand() - 0.5) * 0.05;
    post.position.set(sx * L.postHalfX, 0, pz);
    post.rotation.set(tiltX, rand() * 0.5, tiltZ);
    animGroup.add(post);

    const collar = makeMesh(`guide_rope_${tag}`, collarGeo, matRope);
    collar.position.set(sx * L.postHalfX, L.postH * 0.72, pz);
    collar.rotation.copy(post.rotation);
    animGroup.add(collar);
  }
  postGeo.dispose();
  collarGeo.dispose();

  // ---- Kill-Zone Pressure Pad, Warning Rune Decal & Glowing Core ----
  const padFrameGeo = makeRecessedPanel(L.padW, L.padH, L.padD, 0.048 * S, L.padH * 0.45, 0.010 * S, { upAxis: '+y' });
  const padFrame = markNamedPart(makeMesh('trigger_pad_frame', padFrameGeo, matStone));
  padFrame.position.set(0, L.padH * 0.5, L.padZ);
  animGroup.add(padFrame);
  padFrameGeo.dispose();

  const padPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.105 * S, L.padH * 0.58, L.padD - 0.105 * S, 0.008 * S, 2, 2.5));
  const padPlate = markNamedPart(makeMesh('trigger_pad_plate', padPlateGeo, matWood));
  padPlate.position.set(0, L.padH * 0.66, L.padZ);
  animGroup.add(padPlate);
  padPlateGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_trap_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w - 48, h - 48);
    ctx2d.lineTo(48, h - 48);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP', w * 0.5, h * 0.68, w - 80);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.15 });
  mountSurfaceDecal('trigger_pad_decal', padPlate, matRuneDecal, [L.padW * 0.68, L.padD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.padH + 0.028 * S, L.padZ + L.padD * 0.34], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const runeGem = markNamedPart(makeMesh('trigger_rune_gem', runeGemGeo, matGem, false));
  corePivot.add(runeGem);
  runeGemGeo.dispose();

  const gemBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const gemBezel = makeMesh('trigger_rune_bezel', gemBezelGeo, matIron);
  gemBezel.position.set(0, L.padH * 0.85, L.padZ + L.padD * 0.34);
  animGroup.add(gemBezel);
  gemBezelGeo.dispose();

  // ---- Articulated Deadfall Log Assembly (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.fulcrumY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.liftRad, 0, 0] });

  const deadfallGeo = makeLatheProfile([
    [0, -0.08 * S],
    [L.rLogRear * 0.92, -0.08 * S],
    [L.rLogRear * 1.03, L.logLen * 0.14],
    [L.rLogMid * 1.02, L.logLen * 0.44],
    [L.rLogMid * 0.96, L.logLen * 0.68],
    [L.rLogFront * 1.04, L.logLen * 0.88],
    [L.rLogFront * 0.92, L.logLen],
    [0, L.logLen]
  ], 16);
  deadfallGeo.rotateX(Math.PI * 0.5);
  const deadfallLog = markNamedPart(makeMesh('deadfall_log_body', deadfallGeo, matBark));
  lidOffset.add(deadfallLog);
  deadfallGeo.dispose();

  const matEndGrain = makeCanvasDecal('mat_log_end_grain', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#C6955E';
    ctx2d.fillRect(0, 0, w, h);
    for (let r = w * 0.44; r > 10; r -= 16) {
      ctx2d.strokeStyle = r % 32 === 0 ? '#7D512D' : '#9B6B3F';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#5B391E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.36, cy - h * 0.16);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - w * 0.28, cy + h * 0.24);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.70, metalness: 0.02 });

  mountSurfaceDecal('log_front_grain_decal', deadfallLog, matEndGrain, [L.rLogFront * 1.62, L.rLogFront * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });
  mountSurfaceDecal('log_rear_grain_decal', deadfallLog, matEndGrain, [L.rLogRear * 1.62, L.rLogRear * 1.62], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Iron binding hoops + chunky brass rivets around deadfall log
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const hoopSpecs = [
    [1, L.logLen * 0.16, L.rLogRear * 1.06],
    [2, L.logLen * 0.54, L.rLogMid * 1.04],
    [3, L.logLen * 0.84, L.rLogFront * 1.06]
  ];
  for (const [hi, hz, rHoop] of hoopSpecs) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * S],
      [rHoop + 0.016 * S, -0.032 * S],
      [rHoop + 0.020 * S, 0],
      [rHoop + 0.016 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 16));
    hoopGeo.rotateX(Math.PI * 0.5);
    const hoop = markNamedPart(makeMesh(`log_iron_hoop_${hi}`, hoopGeo, matIron));
    hoop.position.set(0, 0, hz);
    lidOffset.add(hoop);
    hoopGeo.dispose();

    for (const ang of [-Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75]) {
      const rv = makeMesh(`log_hoop_rivet_${hi}_${Math.round(ang * 10)}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (rHoop + 0.021 * S), Math.cos(ang) * (rHoop + 0.021 * S), hz);
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Rear iron hinge straps bridging fulcrum cradles to log
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.24 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.rLogRear + 0.012 * S), -0.02 * S, 0.06 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Asymmetric top ballast stone lashed to upper crest of deadfall log
  const ballastGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.74, scaleZ: 1.35, seed: 42
  })));
  const ballastRock = markNamedPart(makeMesh('log_ballast_boulder', ballastGeo, matStone));
  ballastRock.position.set(-0.025 * S, L.rLogMid + 0.072 * S, L.logLen * 0.54);
  ballastRock.rotation.set(0.05, 0.24, -0.08);
  lidOffset.add(ballastRock);
  ballastGeo.dispose();

  const lashPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rx = (L.rLogMid + 0.026 * S) * Math.cos(a);
    const ry = a < Math.PI ? (L.rLogMid + 0.17 * S) * Math.sin(a) : (L.rLogMid + 0.024 * S) * Math.sin(a);
    lashPts.push([rx, ry, L.logLen * 0.54]);
  }
  const lashGeo = makeTaperedTube(lashPts, 0.018 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.65 });
  const ballastRope = markNamedPart(makeMesh('log_ballast_rope', lashGeo, matRope));
  lidOffset.add(ballastRope);
  lashGeo.dispose();

  // Structure Knob: Forged Iron Crushing Spikes along underside of deadfall log
  if (L.spikeCount > 0) {
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rSpike * 1.25, 0],
      [L.rSpike * 1.10, -0.018 * S],
      [L.rSpike * 0.72, -L.spikeLen * 0.55],
      [0, -L.spikeLen]
    ], 6)));
    const pairs = Math.floor(L.spikeCount / 2);
    for (let i = 0; i < pairs; i++) {
      const t = pairs === 1 ? 0.64 : 0.34 + (i / (pairs - 1)) * 0.50;
      const sz = L.logLen * t;
      for (const sx of [-1, 1]) {
        const sp = makeMesh(`log_iron_spike_${i + 1}_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron);
        sp.position.set(sx * 0.072 * S, -L.rLogMid * 0.88, sz);
        sp.rotation.z = sx * 0.10;
        lidOffset.add(sp);
      }
    }
    spikeGeo.dispose();
  }

  // ---- Figure-4 Trigger Mechanism (`lever_pivot` + Prop Strut + Bait Lure) ----
  const propTopY = L.fulcrumY + (-L.rLogFront * Math.cos(L.liftRad) + L.propLocalZ * Math.sin(L.liftRad));
  const propTopZ = L.hingeZ + (L.rLogFront * Math.sin(L.liftRad) + L.propLocalZ * Math.cos(L.liftRad));
  const leverY = openAmount >= 0.15 ? Math.max(0.14 * S, propTopY * 0.44) : L.rStick * 1.2;

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.propX, leverY, L.padZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [openAmount >= 0.15 ? 0 : 0.12, 0, 0] });

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.34 * S, 0.006 * S, 1, 2.5));
  const leverBar = markNamedPart(makeMesh('trigger_lever_bar', leverBarGeo, matWood));
  leverBar.position.set(0, 0, -0.02 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  const toggleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.040 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const toggleCap = makeMesh('trigger_lever_cap', toggleCapGeo, matBrass);
  toggleCap.position.set(0, 0, 0.14 * S);
  leverOffset.add(toggleCap);
  toggleCapGeo.dispose();

  if (openAmount >= 0.15) {
    const uprightH = Math.max(0.22 * S, propTopY * 0.72);
    const uprightGeo = makeLatheProfile([
      [0, 0],
      [L.rStick * 1.15, 0],
      [L.rStick * 0.98, uprightH * 0.85],
      [L.rStick * 0.55, uprightH],
      [0, uprightH]
    ], 8);
    const uprightStick = markNamedPart(makeMesh('trigger_upright_stick', uprightGeo, matWood));
    uprightStick.position.set(L.propX, L.padH * 0.75, L.padZ - 0.06 * S);
    animGroup.add(uprightStick);
    uprightGeo.dispose();

    const propStrut = makeStrutBetween(
      'trigger_prop_strut',
      [L.propX, L.padH * 0.75 + uprightH * 0.88, L.padZ - 0.06 * S],
      [L.propX, propTopY + 0.022 * S, propTopZ],
      [L.rStick * 0.95, L.rStick * 0.85],
      matWood,
      { embedA: 0.015 * S, embedB: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(propStrut);
  } else {
    // Sprung state: toppled trigger stick resting flat beside the pad (zero floor dip)
    const fallenGeo = makeLatheProfile([
      [0, -0.18 * S],
      [L.rStick, -0.18 * S],
      [L.rStick * 0.92, 0.18 * S],
      [0, 0.18 * S]
    ], 8);
    fallenGeo.rotateZ(-Math.PI * 0.5);
    const fallenStick = markNamedPart(makeMesh('trigger_fallen_stick', fallenGeo, matWood));
    fallenStick.position.set(L.propX + 0.24 * S, L.rStick, L.padZ + 0.06 * S);
    fallenStick.rotation.y = 0.42;
    animGroup.add(fallenStick);
    fallenGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.padH + 0.012 * S, L.padZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.rLogMid + 0.16 * S, L.logLen * 0.54], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.padH + 0.065 * S, L.padZ + L.padD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([rearFulcrum, bedLog, padFrame], {
    name: 'col_trap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deadfallLog, ballastRock], {
    name: 'col_deadfall_log',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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