// Asset: arena_weapon_pedestal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated arena weapon spawner plinth with hinged containment clamps, sliding power-cell bay, and glowing rune emitter.

export const meta = {
  id: 'arena_weapon_pedestal',
  name: 'Arena Weapon Pedestal',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'weapon_spawner', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['arena', 'pedestal', 'weapon', 'spawner', 'trigger', 'gameplay', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper weapon cradle hover point for melee weapons, firearms, shields, or relic pickups',
    interior_socket: 'Inside the front sliding power-cell bay for energy cells or small pickup items',
    slot_1: 'Center of the rotating energy emitter core for status or spawn VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_gold',
      options: ['colosseum_gold', 'cyber_arena', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.70,
      max: 1.30,
      step: 0.05
    },
    hasPylonFins: {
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
      label: 'Colosseum Champion Pedestal',
      values: { colorway: 'colosseum_gold', accentColor: '', pedestalHeight: 0.95, hasPylonFins: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arena Pad',
      values: { colorway: 'cyber_arena', accentColor: '', pedestalHeight: 0.70, hasPylonFins: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Forge Armory Stand',
      values: { colorway: 'obsidian_forge', accentColor: '', pedestalHeight: 1.25, hasPylonFins: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cyber Spawner',
      values: { colorway: 'cyber_arena', accentColor: '#00E5FF', pedestalHeight: 1.00, hasPylonFins: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Plinth',
      values: { colorway: 'colosseum_gold', accentColor: '#FF9E2C', pedestalHeight: 1.10, hasPylonFins: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_powerup_pad',
    'wall_weapon_rack',
    'energy_ammo_crate',
    'arena_capture_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_gold', 'cyber_arena', 'obsidian_forge'], 'colosseum_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.70, 1.30, 0.95);
  const hasPylonFins = options.hasPylonFins !== undefined ? Boolean(options.hasPylonFins) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasPylonFins, openAmount, nightMode, scale: scaleVal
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
    colosseum_gold: { stone: '#6E7480', frame: '#3A414A', trim: '#D4A24C', pad: '#7D2E3A', core: '#00E5FF' },
    cyber_arena:    { stone: '#323846', frame: '#232832', trim: '#A8B6C8', pad: '#2B313C', core: '#FF3B6B' },
    obsidian_forge: { stone: '#3E3A44', frame: '#282A32', trim: '#C8823E', pad: '#5A3824', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = pedestalHeight * S;
  const baseH = 0.12 * S;
  const stepH = 0.08 * S;
  const deckH = 0.13 * S;
  const rBase = 0.46 * S;
  const rStep = 0.37 * S;
  const rCol = 0.23 * S;
  const rDeck = 0.35 * S;
  const rEmitter = 0.21 * S;
  const colBotY = baseH + stepH - 0.014 * S;
  const colTopY = totalH - deckH + 0.014 * S;
  const colH = Math.max(0.24 * S, colTopY - colBotY);
  const bayW = 0.22 * S;
  const bayH = Math.min(0.20 * S, colH * 0.56);
  const bayD = 0.13 * S;
  const bayCenterY = colBotY + colH * 0.48;
  const bayCenterZ = rCol * 0.80;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const clampX = rDeck * 0.76;
  const clampHingeY = totalH - 0.028 * S;

  const L = strictLayout({
    S, totalH, baseH, stepH, deckH,
    rBase, rStep, rCol, rDeck, rEmitter,
    colBotY, colTopY, colH,
    bayW, bayH, bayD, bayCenterY, bayCenterZ, bayFrontZ,
    clampX, clampHingeY, hasPylonFins
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_pedestal_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pedestal_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_pedestal_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matCore = makeMat('mat_pedestal_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matTopRune = makeCanvasDecal('mat_pedestal_top_rune', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * w * 0.22, cy + Math.sin(ang) * h * 0.22);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.41, cy + Math.sin(ang) * h * 0.41);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.25,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.10 : 0.18,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matFrontSign = makeCanvasDecal('mat_pedestal_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // 01', w * 0.5, h * 0.46, w - 40);
    ctx2d.fillStyle = coreHex;
    ctx2d.fillRect(w * 0.22, h * 0.72, w * 0.56, 8);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_frame) matByName.mat_pedestal_frame.color.set(p.frame);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.trim);
    if (matByName.mat_pedestal_pad) matByName.mat_pedestal_pad.color.set(p.pad);
    if (matByName.mat_pedestal_core) {
      matByName.mat_pedestal_core.color.set(cHex);
      setDayEmissive(matByName.mat_pedestal_core, cHex, 0.24);
      setNightEmissive(matByName.mat_pedestal_core, cHex, 1.40);
    }
    if (matByName.mat_pedestal_top_rune) {
      setDayEmissive(matByName.mat_pedestal_top_rune, cHex, 0.18);
      setNightEmissive(matByName.mat_pedestal_top_rune, cHex, 1.10);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase), L.baseH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('pedestal_base_plinth', baseGeo, matStone));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rStep), L.stepH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2
  }));
  const stepMesh = markNamedPart(makeMesh('pedestal_mid_step', stepGeo, matFrame));
  stepMesh.position.set(0, L.baseH + L.stepH * 0.5 - 0.008 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`pedestal_base_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * (L.rBase - 0.048 * S), L.baseH + 0.004 * S, Math.sin(a) * (L.rBase - 0.048 * S));
    bolt.scale.set(1.0, 0.55, 1.0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const colSegs = lodSeg(16, 12);
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.14, 0],
    [L.rCol * 1.10, L.colH * 0.14],
    [L.rCol * 0.88, L.colH * 0.45],
    [L.rCol * 0.90, L.colH * 0.68],
    [L.rCol * 1.12, L.colH * 0.88],
    [L.rCol * 1.16, L.colH],
    [0, L.colH]
  ], colSegs, null, 28);
  const colMesh = markNamedPart(makeMesh('pedestal_column_core', colGeo, matStone));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const ringGeoBot = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCol * 1.06, 0.018 * S, 8, colSegs));
  const colRingBot = makeMesh('pedestal_collar_bot', ringGeoBot, matTrim);
  colRingBot.rotation.x = Math.PI * 0.5;
  colRingBot.position.set(0, L.colBotY + L.colH * 0.16, 0);
  animGroup.add(colRingBot);
  ringGeoBot.dispose();

  const ringGeoTop = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCol * 1.08, 0.018 * S, 8, colSegs));
  const colRingTop = makeMesh('pedestal_collar_top', ringGeoTop, matTrim);
  colRingTop.rotation.x = Math.PI * 0.5;
  colRingTop.position.set(0, L.colBotY + L.colH * 0.86, 0);
  animGroup.add(colRingTop);
  ringGeoTop.dispose();

  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.026 * S, L.bayD * 0.68, 0.008 * S, { face: '+z' }));
  const bayMesh = markNamedPart(makeMesh('pedestal_front_bay', bayGeo, matFrame));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.bayCenterY, L.bayFrontZ - L.bayD * 0.34], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.16 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.14 * S] });

  const drawerW = L.bayW - 0.068 * S;
  const drawerH = L.bayH - 0.068 * S;
  const drawerD = L.bayD * 0.62;
  const drawerGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.014 * S, drawerH * 0.55, 0.005 * S, { upAxis: '+y' });
  const drawerMesh = markNamedPart(makeMesh('power_drawer_tray', drawerGeo, matTrim));
  drawerMesh.position.set(0, 0, 0);
  drawerOffset.add(drawerMesh);
  drawerGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW * 0.52, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const drawerHandle = makeMesh('power_drawer_handle', handleGeo, matFrame);
  drawerHandle.position.set(0, 0, drawerD * 0.5 + 0.009 * S);
  drawerOffset.add(drawerHandle);
  handleGeo.dispose();

  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW * 0.54, drawerH * 0.42, drawerD * 0.48, 0.008 * S, 1, 2.4));
  const powerCell = makeMesh('power_drawer_cell', cellGeo, matCore, false);
  powerCell.position.set(0, 0.004 * S, 0);
  drawerOffset.add(powerCell);
  cellGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('pedestal_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.baseH * 0.58, L.rBase * 0.90);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('pedestal_front_sign_decal', frontPlaque, matFrontSign, [0.20 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.colH * 0.44, 0.085 * S, 0.012 * S, 2, 2.5));
  const rearManifold = markNamedPart(makeMesh('pedestal_rear_manifold', rearBoxGeo, matFrame));
  rearManifold.position.set(0, L.colBotY + L.colH * 0.46, -L.rCol * 0.92);
  animGroup.add(rearManifold);
  rearBoxGeo.dispose();

  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [vi, vy] of [[-0.042, 1], [0.0, 2], [0.042, 3]]) {
    const vent = makeMesh(`pedestal_rear_vent_${vy}`, rearVentGeo, matTrim);
    vent.position.set(0, L.colBotY + L.colH * 0.46 + vi * S, -L.rCol * 0.92 - 0.044 * S);
    animGroup.add(vent);
  }
  rearVentGeo.dispose();

  for (const [ci, sx] of [[-1, 'r'], [1, 'l']]) {
    const cablePts = [
      [ci * 0.065 * S, L.totalH - L.deckH * 0.55, -L.rCol * 0.78],
      [ci * 0.088 * S, L.colBotY + L.colH * 0.72, -L.rCol * 1.18],
      [ci * 0.095 * S, L.colBotY + L.colH * 0.30, -L.rCol * 1.24],
      [ci * 0.075 * S, L.baseH + L.stepH * 0.45, -L.rStep * 0.80]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.018 * S, 12, 8, { profile: 'round' });
    const cable = makeMesh(`pedestal_rear_cable_${sx}`, cableGeo, matPad);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('pedestal_cradle_deck', deckGeo, matFrame));
  deckMesh.position.set(0, L.totalH - L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEmitter + 0.022 * S, 0.022 * S, 8, lodSeg(20, 14)));
  const bezelMesh = markNamedPart(makeMesh('pedestal_emitter_bezel', bezelGeo, matTrim));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.totalH + 0.004 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const emitterDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rEmitter, 0],
    [L.rEmitter, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(20, 14), null, 30);
  const emitterDisc = markNamedPart(makeMesh('pedestal_emitter_disc', emitterDiscGeo, matFrame));
  emitterDisc.position.set(0, L.totalH - 0.012 * S, 0);
  animGroup.add(emitterDisc);
  emitterDiscGeo.dispose();

  mountSurfaceDecal('pedestal_top_rune_decal', emitterDisc, matTopRune, [L.rEmitter * 1.72, L.rEmitter * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.totalH + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));

  const coreCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.068 * S, -0.016 * S],
    [0.052 * S, 0.020 * S],
    [0.036 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 10, null, 28));
  const coreCollar = makeMesh('core_emitter_collar', coreCollarGeo, matTrim);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('energy_core_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.056 * S, 0);
  coreCrystal.scale.set(0.85, 1.35, 0.85);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const clampSides = [
    { tag: 'l', sx: 1, pivotName: 'door_l_pivot', limits: [-55, 0], openSign: -1 },
    { tag: 'r', sx: -1, pivotName: 'door_r_pivot', limits: [0, 55], openSign: 1 }
  ];
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const clampArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0],
    [0.028 * S, 0],
    [0.034 * S, 0.14 * S],
    [-0.018 * S, 0.24 * S],
    [-0.056 * S, 0.22 * S],
    [-0.016 * S, 0.13 * S]
  ], 0.072 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const clampPadGeo = makeRoundedBox(0.022 * S, 0.11 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  const clampPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

  for (const side of clampSides) {
    const knuckle = makeMesh(`clamp_knuckle_${side.tag}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(side.sx * L.clampX, L.clampHingeY, 0);
    animGroup.add(knuckle);

    const clampPivot = markNamedPart(mountPivotAtLocal(side.pivotName, animGroup, [side.sx * L.clampX, L.clampHingeY + 0.012 * S, 0], {
      role: 'weapon_clamp',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: side.limits },
      defaultOpenRatio: openAmount
    }));
    const clampOffset = makeOffsetGroup(clampPivot, `clamp_${side.tag}_offset`, { rot: [0, 0, side.openSign * openAmount * 0.88] });

    const arm = markNamedPart(makeMesh(`weapon_clamp_arm_${side.tag}`, clampArmGeo, matFrame));
    if (side.sx < 0) arm.rotation.y = Math.PI;
    clampOffset.add(arm);

    const pad = makeMesh(`weapon_clamp_pad_${side.tag}`, clampPadGeo, matPad);
    pad.position.set(-side.sx * 0.024 * S, 0.155 * S, 0);
    pad.rotation.z = side.sx * 0.36;
    clampOffset.add(pad);

    const pip = makeMesh(`weapon_clamp_pip_${side.tag}`, clampPipGeo, matCore, false);
    pip.position.set(side.sx * 0.024 * S, 0.145 * S, 0);
    clampOffset.add(pip);
  }
  hingeKnuckleGeo.dispose();
  clampArmGeo.dispose();
  clampPadGeo.dispose();
  clampPipGeo.dispose();

  if (L.hasPylonFins) {
    const finH = L.colH * 0.86;
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.095 * S, 0],
      [0.068 * S, finH * 0.72],
      [0.024 * S, finH],
      [-0.015 * S, finH * 0.88],
      [-0.015 * S, 0]
    ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.028 * S, 0.006 * S, 1, 2.4));

    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const rFin = L.rCol * 1.02;

      const fin = makeMesh(`pedestal_pylon_fin_${i + 1}`, finGeo, matTrim);
      fin.position.set(cosA * rFin, L.baseH + L.stepH * 0.55, sinA * rFin);
      fin.rotation.y = -ang;
      animGroup.add(fin);

      const cap = makeMesh(`pedestal_pylon_cap_${i + 1}`, capGeo, matCore, false);
      cap.position.set(cosA * (rFin + 0.036 * S), L.baseH + L.stepH * 0.55 + finH - 0.024 * S, sinA * (rFin + 0.036 * S));
      cap.rotation.y = -ang;
      animGroup.add(cap);

      makeStrutBetween(
        `pedestal_pylon_strut_${i + 1}`,
        [cosA * (rFin + 0.042 * S), L.baseH + L.stepH * 0.55 + finH * 0.70, sinA * (rFin + 0.042 * S)],
        [cosA * (L.rDeck * 0.82), L.totalH - L.deckH * 0.52, sinA * (L.rDeck * 0.82)],
        [0.014 * S, 0.012 * S],
        matFrame,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }
    finGeo.dispose();
    capGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.totalH + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'shield', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedestal_body',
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