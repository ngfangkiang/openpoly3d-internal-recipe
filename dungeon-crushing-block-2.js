// Asset: dungeon_crushing_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic crusher + trigger lever)
// Visual Direction: Vinyl-chibi dungeon stone trap with forged iron gantry, spikes, and arcane runes

export const meta = {
  id: 'dungeon_crushing_block',
  name: 'Dungeon Crushing Block',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'crusher', 'stone', 'hazard', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the impact pad beneath the crushing block for bait loot or trap VFX',
    top_stack: 'Top center of the overhead gantry beam for stacking torches, gargoyles, or debris',
    slot_1: 'Front face of the crushing block for impact shockwave or arcane warning VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_forge', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Granite Crusher',
      values: { colorway: 'crypt_granite', accentColor: '', blockWidth: 1.15, hasSpikes: true, dropAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Block',
      values: { colorway: 'mossy_ruin', accentColor: '', blockWidth: 0.90, hasSpikes: false, dropAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Colossal Obsidian Slammer',
      values: { colorway: 'obsidian_forge', accentColor: '', blockWidth: 1.50, hasSpikes: true, dropAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Trap',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', blockWidth: 1.20, hasSpikes: true, dropAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Anvil Monolith',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', blockWidth: 1.35, hasSpikes: false, dropAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'iron_portcullis_gate',
    'wall_mounted_lever_switch',
    'stone_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_forge', 'mossy_ruin'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.90, 1.50, 1.15);
  const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasSpikes, dropAmount, nightMode, scale: scaleVal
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
    crypt_granite:  { stone: '#7A828E', stoneDark: '#525964', iron: '#3A414A', brass: '#D4A24C', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#444954', stoneDark: '#2C3038', iron: '#343A44', brass: '#E09A48', rune: '#FF3B6B' },
    mossy_ruin:     { stone: '#6E7B71', stoneDark: '#4D5A52', iron: '#43494E', brass: '#C79B4B', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.78 * S;
  const blockD = 0.78 * S;
  const plinthH = 0.20 * S;
  const plinthW = blockW + 0.58 * S;
  const plinthD = blockD + 0.44 * S;
  const pillarX = blockW * 0.5 + 0.16 * S;
  const pillarW = 0.16 * S;
  const pillarD = 0.22 * S;
  const spikeLen = hasSpikes ? 0.14 * S : 0;
  const dropTravel = 0.68 * S;
  const blockMinBotY = plinthH + (hasSpikes ? spikeLen + 0.018 * S : 0.018 * S);
  const blockMaxBotY = blockMinBotY + dropTravel;
  const gantryBotY = blockMaxBotY + blockH + 0.14 * S;
  const gantryH = 0.22 * S;
  const gantryW = plinthW + 0.08 * S;
  const gantryD = pillarD + 0.14 * S;
  const pillarH = gantryBotY - plinthH + 0.05 * S;
  const leverPedX = -plinthW * 0.5 + 0.15 * S;
  const leverPedZ = plinthD * 0.5 - 0.13 * S;
  const leverPedH = 0.24 * S;

  const L = strictLayout({
    S, blockW, blockH, blockD, plinthH, plinthW, plinthD,
    pillarX, pillarW, pillarD, spikeLen, dropTravel,
    blockMinBotY, blockMaxBotY, gantryBotY, gantryH, gantryW, gantryD,
    pillarH, leverPedX, leverPedZ, leverPedH, hasSpikes
  });

  const smoothStone = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rCol);
      setDayEmissive(matByName.mat_trap_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rCol, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, smoothStone, 0.96));
  const plinthMesh = markNamedPart(makeMesh('trap_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = makeRecessedPanel(L.blockW + 0.08 * S, 0.044 * S, L.blockD + 0.08 * S, 0.055 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' });
  const padMesh = markNamedPart(makeMesh('trap_impact_pad', padGeo, matStone));
  padMesh.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const runePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, 0], [0, 0.22 * S], [0.22 * S, 0], [0, -0.22 * S]],
    0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 }
  ));
  const runePlate = markNamedPart(makeMesh('trap_pressure_rune', runePlateGeo, matRune, false));
  runePlate.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(runePlate);
  runePlateGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH + 0.022 * S, 0.14 * S, 0.016 * S, 1, 2.8));
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.05 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.05 * S));
      animGroup.add(corner);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.045 * S), L.plinthH + 0.018 * S, sz * (L.plinthD * 0.5 - 0.045 * S));
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.018 * S, 2, 2.5));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.pillarH - 0.04 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.048 * S, 0.08 * S, L.pillarD + 0.048 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const py = L.plinthH - 0.025 * S + L.pillarH * 0.5;
    const pillar = markNamedPart(makeMesh(`guide_pillar_${sideTag}`, pillarGeo, matStoneDark));
    pillar.position.set(px, py, 0);
    animGroup.add(pillar);

    const rail = makeMesh(`guide_rail_${sideTag}`, railGeo, matIron);
    rail.position.set(px - sx * (L.pillarW * 0.5 + 0.012 * S), py, 0);
    animGroup.add(rail);

    for (const [ci, cy] of [[1, L.plinthH + 0.036 * S], [2, L.gantryBotY - 0.036 * S]]) {
      const col = makeMesh(`pillar_collar_${sideTag}_${ci}`, collarGeo, matIron);
      col.position.set(px, cy, 0);
      animGroup.add(col);
    }

    makeStrutBetween(
      `pillar_buttress_${sideTag}`,
      [px + sx * 0.04 * S, L.plinthH + 0.44 * S, 0],
      [px + sx * (L.pillarW * 0.5 + 0.08 * S), L.plinthH - 0.01 * S, 0],
      [0.032 * S, 0.046 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pillarGeo.dispose(); railGeo.dispose(); collarGeo.dispose();

  const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, L.gantryH, L.gantryD, 0.022 * S, 2, smoothStone));
  const gantryMesh = markNamedPart(makeMesh('gantry_beam', gantryGeo, matStone));
  gantryMesh.position.set(0, L.gantryBotY + L.gantryH * 0.5, 0);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  const gantryCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW + 0.06 * S, 0.064 * S, L.gantryD + 0.06 * S, 0.014 * S, 1, 2.6, 0.94));
  const gantryCap = makeMesh('gantry_cap', gantryCapGeo, matStoneDark);
  gantryCap.position.set(0, L.gantryBotY + L.gantryH + 0.022 * S, 0);
  animGroup.add(gantryCap);
  gantryCapGeo.dispose();

  const rDrum = 0.082 * S;
  const drumGeo = makeLatheProfile(
    [[0, -0.18 * S], [rDrum * 1.15, -0.18 * S], [rDrum * 1.15, -0.14 * S], [rDrum, -0.13 * S], [rDrum, 0.13 * S], [rDrum * 1.15, 0.14 * S], [rDrum * 1.15, 0.18 * S], [0, 0.18 * S]],
    14
  );
  const winchDrum = markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matIron));
  winchDrum.rotation.z = Math.PI * 0.5;
  winchDrum.position.set(0, L.gantryBotY + L.gantryH + 0.095 * S, 0);
  animGroup.add(winchDrum);
  drumGeo.dispose();

  const rGear = 0.125 * S;
  const gearPts = makeCogPoints(10, rGear, rGear * 0.74, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gear = makeMesh(`winch_gear_${sx > 0 ? 'l' : 'r'}`, gearGeo, matBrass);
    gear.position.set(sx * 0.21 * S, L.gantryBotY + L.gantryH + 0.095 * S, 0);
    animGroup.add(gear);

    const cheek = makeMesh(`winch_cheek_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.18 * S, 0.16 * S, 0.010 * S, 1, 2.8)), matIron);
    cheek.position.set(sx * 0.26 * S, L.gantryBotY + L.gantryH + 0.08 * S, 0);
    animGroup.add(cheek);
  }
  gearGeo.dispose();

  const matGantryDecal = makeCanvasDecal('mat_gantry_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.25 + i * 0.25);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.22);
      ctx2d.lineTo(cx + 18, h * 0.5);
      ctx2d.lineTo(cx, h * 0.78);
      ctx2d.lineTo(cx - 18, h * 0.5);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('gantry_front_rune', gantryMesh, matGantryDecal, [0.46 * S, 0.14 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const leverPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.leverPedH, 0.18 * S, 0.018 * S, 1, 2.6, 0.92));
  const leverPed = markNamedPart(makeMesh('lever_pedestal', leverPedGeo, matStone));
  leverPed.position.set(L.leverPedX, L.plinthH + L.leverPedH * 0.5 - 0.015 * S, L.leverPedZ);
  animGroup.add(leverPed);
  leverPedGeo.dispose();

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, 0.13 * S, 0.012 * S, 1, 2.8));
  const leverHousing = makeMesh('lever_housing', leverHousingGeo, matIron);
  leverHousing.position.set(L.leverPedX, L.plinthH + L.leverPedH + 0.005 * S, L.leverPedZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPedX, L.plinthH + L.leverPedH + 0.015 * S, L.leverPedZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: dropAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.55 + dropAmount * 1.10, 0, 0] });

  const leverShaftGeo = makeLatheProfile([[0, -0.02 * S], [0.018 * S, -0.02 * S], [0.016 * S, 0.26 * S], [0.026 * S, 0.28 * S], [0, 0.28 * S]], 10);
  const leverShaft = makeMesh('lever_shaft', leverShaftGeo, matIron);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const rPommel = 0.042 * S;
  const leverKnob = makeMesh('lever_knob', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rPommel, 1))), matBrass);
  leverKnob.position.set(0, 0.30 * S, 0);
  leverOffset.add(leverKnob);

  const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_block_pivot', animGroup, [0, L.blockMaxBotY, 0], {
    role: 'crusher_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.dropTravel, 0] },
    defaultOpenRatio: dropAmount
  }));
  const crusherOffset = makeOffsetGroup(crusherPivot, 'crusher_slide_offset', { rot: [0, 0, 0], pos: [0, -dropAmount * L.dropTravel, 0] });

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.048 * S, 2, smoothStone));
  const blockMesh = markNamedPart(makeMesh('crusher_block_body', blockGeo, matStone));
  blockMesh.position.set(0, L.blockH * 0.5, 0);
  crusherOffset.add(blockMesh);
  blockGeo.dispose();

  const bandHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.036 * S, 0.072 * S, L.blockD + 0.036 * S, 0.014 * S, 1, 2.8));
  for (const [bi, by] of [[1, 0.095 * S], [2, L.blockH - 0.095 * S]]) {
    const band = makeMesh(`crusher_band_${bi}`, bandHorizGeo, matIron);
    band.position.set(0, by, 0);
    crusherOffset.add(band);
  }
  bandHorizGeo.dispose();

  const cornerStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.blockH + 0.024 * S, 0.088 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cStrut = makeMesh(`crusher_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrutGeo, matIron);
      cStrut.position.set(sx * (L.blockW * 0.5 - 0.022 * S), L.blockH * 0.5, sz * (L.blockD * 0.5 - 0.022 * S));
      crusherOffset.add(cStrut);

      for (const [ri, ry] of [[1, 0.095 * S], [2, L.blockH - 0.095 * S]]) {
        const rv = makeMesh(`crusher_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.blockW * 0.5 - 0.018 * S), ry, sz * (L.blockD * 0.5 + 0.022 * S));
        crusherOffset.add(rv);
      }
    }
  }
  cornerStrutGeo.dispose();
  rivetGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const shoe = markNamedPart(makeMesh(`crusher_guide_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron));
    shoe.position.set(sx * (L.blockW * 0.5 + 0.075 * S), L.blockH * 0.5, 0);
    crusherOffset.add(shoe);
  }
  shoeGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.68, 0.095 * S, 0.085 * S, 0.018 * S, 1, 2.5));
  const browMesh = markNamedPart(makeMesh('crusher_face_brow', browGeo, matStoneDark));
  browMesh.position.set(0, L.blockH * 0.66, L.blockD * 0.5 + 0.018 * S);
  crusherOffset.add(browMesh);
  browGeo.dispose();

  const rEye = 0.056 * S;
  const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.05 * S, 0.014 * S, 1, 2.8));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEye, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sock = makeMesh(`crusher_eye_socket_${tag}`, eyeSocketGeo, matIron);
    sock.position.set(sx * (L.blockW * 0.20), L.blockH * 0.54, L.blockD * 0.5 + 0.008 * S);
    crusherOffset.add(sock);

    const eye = makeMesh(`crusher_eye_gem_${tag}`, eyeGemGeo, matRune, false);
    eye.position.set(sx * (L.blockW * 0.20), L.blockH * 0.54, L.blockD * 0.5 + 0.028 * S);
    eye.scale.set(1.2, 0.72, 0.65);
    crusherOffset.add(eye);
  }
  eyeSocketGeo.dispose(); eyeGemGeo.dispose();

  const mouthGeo = makeRecessedPanel(L.blockW * 0.54, 0.16 * S, 0.06 * S, 0.032 * S, 0.038 * S, 0.010 * S, { upAxis: '+z' });
  const mouthMesh = markNamedPart(makeMesh('crusher_face_mouth', mouthGeo, matStoneDark));
  mouthMesh.position.set(0, L.blockH * 0.29, L.blockD * 0.5 + 0.006 * S);
  crusherOffset.add(mouthMesh);
  mouthGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.068 * S, 4)));
  for (const [ti, tx] of [[1, -0.14], [2, -0.045], [3, 0.045], [4, 0.14]]) {
    const tooth = makeMesh(`crusher_tooth_${ti}`, toothGeo, matBrass);
    tooth.rotation.x = Math.PI;
    tooth.position.set(tx * S, L.blockH * 0.32, L.blockD * 0.5 + 0.022 * S);
    crusherOffset.add(tooth);
  }
  toothGeo.dispose();

  const backHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.48, L.blockH * 0.46, 0.044 * S, 0.014 * S, 1, 2.8));
  const backHatch = markNamedPart(makeMesh('crusher_back_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.blockH * 0.5, -L.blockD * 0.5 - 0.008 * S);
  crusherOffset.add(backHatch);
  backHatchGeo.dispose();

  const matBackSeal = makeCanvasDecal('mat_back_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('crusher_back_seal', backHatch, matBackSeal, [0.28 * S, 0.28 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: crusherOffset
  });

  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.016 * S, 1, 2.8));
  const shackle = makeMesh('crusher_top_shackle', shackleGeo, matBrass);
  shackle.position.set(0, L.blockH + 0.025 * S, 0);
  crusherOffset.add(shackle);
  shackleGeo.dispose();

  const chainTopLocalY = (L.gantryBotY - L.blockMaxBotY) + dropAmount * L.dropTravel + 0.08 * S;
  makeStrutBetween(
    'crusher_hoist_shaft',
    [0, L.blockH + 0.02 * S, 0],
    [0, chainTopLocalY, 0],
    [0.044 * S, 0.044 * S],
    matIron,
    { embed: 0.03 * S, radialSeg: 8, parent: crusherOffset }
  );

  const linkCount = 4;
  const linkGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 12);
  for (let i = 0; i < linkCount; i++) {
    const t = (i + 0.5) / linkCount;
    const ly = L.blockH + 0.04 * S + t * Math.max(0.08 * S, chainTopLocalY - L.blockH - 0.08 * S);
    const link = makeMesh(`hoist_chain_link_${i + 1}`, linkGeo, matIron);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    crusherOffset.add(link);
  }
  linkGeo.dispose();

  if (L.hasSpikes) {
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.068 * S, L.spikeLen, 4)));
    const spikeCols = [-L.blockW * 0.30, 0, L.blockW * 0.30];
    const spikeRows = [-L.blockD * 0.28, 0, L.blockD * 0.28];
    let sIdx = 1;
    for (const sx of spikeCols) {
      for (const sz of spikeRows) {
        const sp = makeMesh(`crusher_spike_${sIdx++}`, spikeGeo, matIron);
        sp.rotation.x = Math.PI;
        sp.rotation.y = Math.PI * 0.25;
        sp.position.set(sx, -L.spikeLen * 0.44, sz);
        crusherOffset.add(sp);
      }
    }
    spikeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.gantryBotY + L.gantryH + 0.056 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', crusherOffset, [0, L.blockH * 0.5, L.blockD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_trap_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(blockMesh, {
    name: 'col_crusher_block',
    type: 'box',
    parentNode: crusherOffset,
    layer: 'mechanism'
  });
  addAutoCollider(gantryMesh, {
    name: 'col_trap_gantry',
    type: 'box',
    parentNode: animGroup,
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