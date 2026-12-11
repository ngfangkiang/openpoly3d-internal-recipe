// Asset: key_door_lock_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized interactive dungeon/puzzle Key Door Lock Block with twin hinged shutters,
// overlapping giant keyhole escutcheon, sliding top deadbolt/shackle, optional inserted key & core crystal.

export const meta = {
  id: 'key_door_lock_block',
  name: 'Key Door Lock Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lock', 'openable_barrier', 'puzzle_trigger', 'customizable_colorway'],
  sceneTags: ['puzzle', 'lock', 'key', 'door', 'block', 'dungeon', 'trigger', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    key_slot: 'Front keyhole cylinder anchor for inserting a matching dungeon key pickup',
    interior_socket: 'Recessed lock core chamber behind the front shutter doors for hidden relics or VFX',
    top_stack: 'Top center of the lock block deadbolt cap for stacking props or pickups',
    slot_1: 'Upper-front cornice indicator anchor for status VFX or lock runes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_gold',
      options: ['dungeon_gold', 'obsidian_arcane', 'forged_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasReinforcedChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInsertedKey: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Dungeon Lock Block',
      values: { colorway: 'dungeon_gold', accentColor: '', blockWidth: 1.0, hasReinforcedChains: true, hasInsertedKey: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Iron Lockbox',
      values: { colorway: 'forged_iron', accentColor: '', blockWidth: 0.80, hasReinforcedChains: false, hasInsertedKey: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Unlocked Grand Vault Block',
      values: { colorway: 'dungeon_gold', accentColor: '', blockWidth: 1.25, hasReinforcedChains: true, hasInsertedKey: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Runic Lock Block',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', blockWidth: 1.05, hasReinforcedChains: true, hasInsertedKey: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unchained Keyed Gate Block',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', blockWidth: 1.10, hasReinforcedChains: false, hasInsertedKey: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'ornate_dungeon_key',
    'stone_pressure_plate',
    'iron_floor_lever',
    'runic_barrier_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_gold', 'obsidian_arcane', 'forged_iron'], 'dungeon_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.80, 1.25, 1.0);
  const hasReinforcedChains = options.hasReinforcedChains !== undefined ? Boolean(options.hasReinforcedChains) : true;
  const hasInsertedKey = options.hasInsertedKey !== undefined ? Boolean(options.hasInsertedKey) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasReinforcedChains, hasInsertedKey, openAmount, nightMode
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
    dungeon_gold:    { stone: '#68717D', iron: '#383F49', brass: '#D8A448', wood: '#7E5230', recess: '#22262E', core: '#FF9E2C' },
    obsidian_arcane: { stone: '#3E4352', iron: '#282C36', brass: '#9CA8BA', wood: '#4A394F', recess: '#181B24', core: '#00E5FF' },
    forged_iron:     { stone: '#767D86', iron: '#343B44', brass: '#C48D44', wood: '#6B472B', recess: '#20242A', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = 0.72 + 0.28 * blockWidth;
  const W = blockWidth;
  const H = 0.94 * S;
  const D = 0.84 * S;
  const plinthH = 0.078 * S;
  const capH = 0.072 * S;
  const capTopH = 0.038 * S;
  const bodyY = plinthH + H * 0.5;
  const borderW = Math.min(W, H) * 0.165;
  const cavityW = W - 2 * borderW;
  const cavityH = H - 2 * borderW;
  const cavityDepth = D * 0.34;
  const doorW = (cavityW - 0.014 * S) * 0.5;
  const doorH = cavityH - 0.016 * S;
  const doorThick = 0.044 * S;
  const doorHingeX = cavityW * 0.5;
  const doorHingeZ = D * 0.5 - 0.012 * S;
  const boltBaseY = plinthH + H + capH;
  const boltCapH = 0.068 * S;
  const shackleRise = hasReinforcedChains ? 0.21 * S : 0.0;
  const boltCapTopY = capTopH + boltCapH + shackleRise;
  const L = strictLayout({
    S, W, H, D, plinthH, capH, capTopH, bodyY, borderW,
    cavityW, cavityH, cavityDepth, doorW, doorH, doorThick,
    doorHingeX, doorHingeZ, boltBaseY, boltCapH, shackleRise, boltCapTopY,
    hasReinforcedChains, hasInsertedKey, openAmount
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_lock_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_lock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_lock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRecess = makeMat('mat_lock_recess', 'secondary_trim', {
    color: pal.recess, roughness: 0.88, metalness: 0.04
  });
  const matCore = makeMat('mat_lock_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lock_stone) matByName.mat_lock_stone.color.set(p.stone);
    if (matByName.mat_lock_iron) matByName.mat_lock_iron.color.set(p.iron);
    if (matByName.mat_lock_brass) matByName.mat_lock_brass.color.set(p.brass);
    if (matByName.mat_lock_wood) matByName.mat_lock_wood.color.set(p.wood);
    if (matByName.mat_lock_recess) matByName.mat_lock_recess.color.set(p.recess);
    if (matByName.mat_lock_core) {
      matByName.mat_lock_core.color.set(cHex);
      setDayEmissive(matByName.mat_lock_core, cHex, 0.22);
      setNightEmissive(matByName.mat_lock_core, cHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.085 * S, L.plinthH, L.D + 0.085 * S, 0.018 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('lock_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.W, L.H, L.D, L.borderW, L.cavityDepth, 0.020 * S, { face: '+z' });
  const bodyMesh = markNamedPart(makeMesh('lock_block_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.062 * S, L.capH, L.D + 0.062 * S, 0.016 * S, 2, smoothVal, 0.95));
  const capMesh = markNamedPart(makeMesh('lock_top_cap', capGeo, matIron));
  capMesh.position.set(0, L.plinthH + L.H + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.72, L.capTopH, L.D * 0.72, 0.012 * S, 2, smoothVal, 0.94));
  const capTierMesh = markNamedPart(makeMesh('lock_top_capstone', capTierGeo, matStone));
  capTierMesh.position.set(0, L.boltBaseY + L.capTopH * 0.5 - 0.010 * S, 0);
  animGroup.add(capTierMesh);
  capTierGeo.dispose();

  const matTopSealDecal = makeCanvasDecal('mat_lock_top_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D8A448';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - w * 0.07, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.06, cy);
    ctx2d.lineTo(cx + w * 0.06, cy);
    ctx2d.lineTo(cx + w * 0.10, cy + w * 0.21);
    ctx2d.lineTo(cx - w * 0.10, cy + w * 0.21);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('lock_top_seal_decal', capTierMesh, matTopSealDecal, [Math.min(L.W, L.D) * 0.54, Math.min(L.W, L.D) * 0.54], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.H + 0.016 * S, 0.088 * S, 0.014 * S, 2, 2.5));
  const rRivet = 0.015 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const cornerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`lock_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.W * 0.5 - 0.024 * S), L.bodyY, sz * (L.D * 0.5 - 0.024 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const riv = makeMesh(`lock_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matIron);
        riv.position.set(sx * (L.W * 0.5 - 0.012 * S), L.plinthH + L.H * ryFrac, sz * (L.D * 0.5 + 0.018 * S));
        animGroup.add(riv);
      }

      if (sz > 0) {
        const runePip = makeMesh(`lock_front_rune_${sx > 0 ? 'l' : 'r'}`, cornerRuneGeo, matCore, false);
        runePip.position.set(sx * (L.W * 0.5 - 0.024 * S), L.plinthH + L.H * 0.5, L.D * 0.5 + 0.020 * S);
        animGroup.add(runePip);
      }
    }
  }
  cornerGeo.dispose();
  cornerRuneGeo.dispose();

  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, L.D - 0.06 * S, 0.008 * S, 1, 2.6));
  const sideBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, 0.16 * S, 0.010 * S, 2, 2.5));
  const sideRingGeo = new THREE.TorusGeometry(0.072 * S, 0.015 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [bIdx, yFrac] of [[1, 0.24], [2, 0.76]]) {
      const band = makeMesh(`lock_side_band_${sideTag}_${bIdx}`, sideBandGeo, matIron);
      band.position.set(sx * (L.W * 0.5 + 0.004 * S), L.plinthH + L.H * yFrac, 0);
      animGroup.add(band);
    }

    const boss = makeMesh(`lock_side_boss_${sideTag}`, sideBossGeo, matBrass);
    boss.position.set(sx * (L.W * 0.5 + 0.008 * S), L.bodyY, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`lock_side_ring_${sideTag}`, sideRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.16;
    ring.position.set(sx * (L.W * 0.5 + 0.032 * S), L.bodyY - 0.048 * S, 0);
    animGroup.add(ring);
  }
  sideBandGeo.dispose();
  sideBossGeo.dispose();
  sideRingGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.H - 0.08 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const [rIdx, rx] of [[1, -L.W * 0.28], [2, L.W * 0.28]]) {
    const rib = makeMesh(`lock_back_rib_${rIdx}`, backRibGeo, matIron);
    rib.position.set(rx, L.bodyY, -L.D * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const cogPts = makeCogPoints(12, Math.min(L.W, L.H) * 0.23, Math.min(L.W, L.H) * 0.185, 0.52);
  const backSealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.034 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
  const backSeal = markNamedPart(makeMesh('lock_back_vault_seal', backSealGeo, matBrass));
  backSeal.position.set(0, L.bodyY, -L.D * 0.5 - 0.012 * S);
  animGroup.add(backSeal);
  backSealGeo.dispose();

  const backCoreGem = makeMesh('lock_back_rune_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))), matCore, false);
  backCoreGem.position.set(0, L.bodyY, -L.D * 0.5 - 0.036 * S);
  animGroup.add(backCoreGem);

  const innerBackZ = L.D * 0.5 - L.cavityDepth;
  const cradleGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.10 * S, 0.035 * S], [0.065 * S, 0.065 * S], [0.085 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const cradleMesh = makeMesh('lock_inner_cradle', cradleGeo, matBrass);
  cradleMesh.position.set(0, L.bodyY - L.cavityH * 0.42, innerBackZ + 0.10 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const tumblerGeo = new THREE.TorusGeometry(Math.min(L.cavityW, L.cavityH) * 0.28, 0.018 * S, 8, 18);
  const tumblerRing = makeMesh('lock_inner_tumbler_ring', tumblerGeo, matIron);
  tumblerRing.position.set(0, L.bodyY, innerBackZ + 0.025 * S);
  animGroup.add(tumblerRing);
  tumblerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyY, innerBackZ + 0.10 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('lock_core_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.82, 1.32, 0.82);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyY, L.doorHingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.bodyY, L.doorHingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.004 * S, L.doorH, L.doorThick, 0.010 * S, 2, 2.4));
  const doorInlayGeo = makeRoundedBox(L.doorW * 0.72, L.doorH * 0.76, 0.014 * S, 0.006 * S, 1, 2.5);
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.020 * S, -0.042 * S], [0.024 * S, -0.028 * S], [0.024 * S, 0.028 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);

  for (const [sideTag, sgn, host] of [['l', -1, doorLOffset], ['r', 1, doorROffset]]) {
    const panel = markNamedPart(makeMesh(`lock_door_${sideTag}_panel`, doorPanelGeo, matIron));
    panel.position.set(sgn * L.doorW * 0.5, 0, -L.doorThick * 0.25);
    host.add(panel);

    const inlay = makeMesh(`lock_door_${sideTag}_inlay`, doorInlayGeo, matWood);
    inlay.position.set(sgn * L.doorW * 0.5, 0, L.doorThick * 0.28);
    host.add(inlay);

    for (const [hIdx, hy] of [[1, -L.doorH * 0.30], [2, L.doorH * 0.30]]) {
      const knuckle = makeMesh(`lock_hinge_${sideTag}_${hIdx}`, hingeKnuckleGeo, matBrass);
      knuckle.position.set(0, hy, L.doorThick * 0.28);
      host.add(knuckle);

      const dRiv = makeMesh(`lock_door_${sideTag}_rivet_${hIdx}`, rivetGeo, matBrass);
      dRiv.position.set(sgn * L.doorW * 0.82, hy, L.doorThick * 0.38);
      host.add(dRiv);
    }
  }
  doorPanelGeo.dispose();
  doorInlayGeo.dispose();
  hingeKnuckleGeo.dispose();

  const escOuterPts = [
    [-0.145 * S, 0.145 * S], [0, 0.205 * S], [0.145 * S, 0.145 * S],
    [0.135 * S, -0.105 * S], [0, -0.215 * S], [-0.135 * S, -0.105 * S]
  ];
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escOuterPts, 0.032 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const escMesh = markNamedPart(makeMesh('lock_keyhole_escutcheon', escGeo, matBrass));
  escMesh.position.set(L.doorW, 0, L.doorThick * 0.35 + 0.014 * S);
  doorROffset.add(escMesh);
  escGeo.dispose();

  const keyholeBackGeo = makeBeveledExtrude(
    [[-0.088 * S, 0.095 * S], [0.088 * S, 0.095 * S], [0.078 * S, -0.125 * S], [-0.078 * S, -0.125 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  );
  const keyholeBack = makeMesh('lock_keyhole_recess_plate', keyholeBackGeo, matIron);
  keyholeBack.position.set(L.doorW, -0.006 * S, L.doorThick * 0.35 + 0.030 * S);
  doorROffset.add(keyholeBack);
  keyholeBackGeo.dispose();

  const keyholeTopCyl = makeMesh('lock_keyhole_bore', new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.016 * S, 16), matRecess);
  keyholeTopCyl.rotation.x = Math.PI * 0.5;
  keyholeTopCyl.position.set(L.doorW, 0.034 * S, L.doorThick * 0.35 + 0.036 * S);
  doorROffset.add(keyholeTopCyl);

  const keyholeSlotGeo = makeBeveledExtrude(
    [[-0.022 * S, 0.025 * S], [0.022 * S, 0.025 * S], [0.038 * S, -0.105 * S], [-0.038 * S, -0.105 * S]],
    0.016 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  );
  const keyholeSlot = markNamedPart(makeMesh('lock_keyhole_slot', keyholeSlotGeo, matRecess));
  keyholeSlot.position.set(L.doorW, -0.006 * S, L.doorThick * 0.35 + 0.036 * S);
  doorROffset.add(keyholeSlot);
  keyholeSlotGeo.dispose();

  const keyholeRim = makeMesh('lock_keyhole_glow_ring', new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 18), matCore, false);
  keyholeRim.position.set(L.doorW, 0.034 * S, L.doorThick * 0.35 + 0.044 * S);
  doorROffset.add(keyholeRim);

  if (hasInsertedKey) {
    const keyPivot = markNamedPart(mountPivotAtLocal('key_pivot', doorROffset, [L.doorW, 0.034 * S, L.doorThick * 0.35 + 0.042 * S], {
      role: 'key_turn',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-90, 90] },
      defaultOpenRatio: openAmount
    }));
    const keyOffset = makeOffsetGroup(keyPivot, 'key_turn_offset', { rot: [0, 0, -openAmount * 1.25] });

    const keyShaftGeo = makeLatheProfile([
      [0, -0.03 * S], [0.020 * S, -0.03 * S], [0.020 * S, 0.14 * S],
      [0.036 * S, 0.15 * S], [0.036 * S, 0.175 * S], [0.024 * S, 0.185 * S], [0, 0.185 * S]
    ], 12);
    const keyShaft = markNamedPart(makeMesh('lock_inserted_key_shaft', keyShaftGeo, matBrass));
    keyShaft.rotation.x = Math.PI * 0.5;
    keyOffset.add(keyShaft);
    keyShaftGeo.dispose();

    const keyBowGeo = new THREE.TorusGeometry(0.088 * S, 0.019 * S, 10, 20);
    const keyBow = markNamedPart(makeMesh('lock_inserted_key_bow', keyBowGeo, matBrass));
    keyBow.position.set(0, 0, 0.255 * S);
    keyOffset.add(keyBow);
    keyBowGeo.dispose();

    const keyCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4));
    const keyCross = makeMesh('lock_inserted_key_crossbar', keyCrossGeo, matBrass);
    keyCross.position.set(0, 0, 0.255 * S);
    keyOffset.add(keyCross);
    keyCrossGeo.dispose();

    const keyGem = makeMesh('lock_inserted_key_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matCore, false);
    keyGem.position.set(0, 0, 0.255 * S);
    keyOffset.add(keyGem);
  }

  const boltPivot = markNamedPart(mountPivotAtLocal('bolt_pivot', animGroup, [0, L.boltBaseY, 0], {
    role: 'deadbolt_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.16 * S] },
    defaultOpenRatio: openAmount
  }));
  const boltOffset = makeOffsetGroup(boltPivot, 'bolt_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * 0.14 * S, 0] });

  const boltCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.36, L.boltCapH, L.D * 0.26, 0.014 * S, 2, 2.4));
  const boltCap = markNamedPart(makeMesh('lock_top_deadbolt', boltCapGeo, matBrass));
  boltCap.position.set(0, L.capTopH + L.boltCapH * 0.5 - 0.008 * S, 0);
  boltOffset.add(boltCap);
  boltCapGeo.dispose();

  if (hasReinforcedChains) {
    const shackleSpanX = L.W * 0.24;
    const shackleBaseY = L.capTopH + L.boltCapH * 0.5;
    const shacklePts = [
      [-shackleSpanX, shackleBaseY - 0.04 * S, 0],
      [-shackleSpanX, shackleBaseY + 0.10 * S, 0],
      [-shackleSpanX * 0.65, shackleBaseY + L.shackleRise, 0],
      [0, shackleBaseY + L.shackleRise + 0.025 * S, 0],
      [shackleSpanX * 0.65, shackleBaseY + L.shackleRise, 0],
      [shackleSpanX, shackleBaseY + 0.10 * S, 0],
      [shackleSpanX, shackleBaseY - 0.04 * S, 0]
    ];
    const shackleGeo = makeTaperedTube(shacklePts, 0.036 * S, 20, 10, { profile: 'round' });
    const shackleMesh = markNamedPart(makeMesh('lock_top_shackle_arch', shackleGeo, matIron));
    boltOffset.add(shackleMesh);
    shackleGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 7, 12);
    const chainYTop = L.plinthH + L.H * 0.84;
    const chainYBot = L.plinthH + L.H * 0.16;
    const zBack = -L.D * 0.5 - 0.026 * S;

    for (const [cIdx, cy] of [[1, chainYTop], [2, chainYBot]]) {
      const linkCount = 7;
      for (let i = 0; i < linkCount; i++) {
        const t = i / (linkCount - 1);
        const lx = (-L.W * 0.42) + t * (L.W * 0.84);
        const link = makeMesh(`lock_back_chain_${cIdx}_${i}`, linkGeo, matIron);
        link.position.set(lx, cy, zBack);
        link.rotation.x = (i % 2 === 0) ? 0.18 : Math.PI * 0.5;
        animGroup.add(link);
      }
    }
    linkGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('key_slot', doorROffset, [L.doorW, 0.034 * S, L.doorThick * 0.35 + 0.046 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyY - L.cavityH * 0.18, innerBackZ + 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', boltOffset, [0, L.boltCapTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + L.H + L.capH * 0.5, L.D * 0.5 + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lock_block_body',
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