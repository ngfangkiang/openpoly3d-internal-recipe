// Asset: siege_trebuchet_arm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Articulated medieval counterweight trebuchet arm with plumb hopper, winch & mantlet shield
// Rig: hinge_mechanism (lever_pivot -> arm_cock_offset -> counterweight_pivot)

export const meta = {
  id: 'siege_trebuchet_arm',
  name: 'Siege Trebuchet Arm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'siege_launcher', 'customizable_colorway'],
  sceneTags: ['siege', 'trebuchet', 'medieval', 'catapult', 'trigger', 'mechanism', 'fortress'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of projectile trough for spare ammo or trigger runes',
    top_stack: 'Throwing arm sling cradle for boulders, fire pots, or custom payloads',
    slot_1: 'Side utility bracket for lanterns, banners, or siege status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_bastion', 'emerald_bastille']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.80,
      max: 2.80,
      step: 0.10
    },
    hasWinchAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armCockRatio: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Siege Trebuchet',
      values: { colorway: 'royal_siege', accentColor: '', armLength: 2.30, hasWinchAndShield: true, armCockRatio: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Frame',
      values: { colorway: 'iron_bastion', accentColor: '', armLength: 1.80, hasWinchAndShield: false, armCockRatio: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Fortress Trebuchet',
      values: { colorway: 'emerald_bastille', accentColor: '', armLength: 2.80, hasWinchAndShield: true, armCockRatio: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Fire-Pot Cocked',
      values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', armLength: 2.40, hasWinchAndShield: true, armCockRatio: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Light Open Bastille Arm',
      values: { colorway: 'emerald_bastille', accentColor: '#00E5FF', armLength: 2.10, hasWinchAndShield: false, armCockRatio: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_boulder_rack',
    'wooden_battering_ram',
    'medieval_ballista_turret',
    'castle_portcullis_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_bastion', 'emerald_bastille'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.80, 2.80, 2.30);
  const hasWinchAndShield = options.hasWinchAndShield !== undefined ? Boolean(options.hasWinchAndShield) : true;
  const armCockRatio = clamp(options.armCockRatio, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasWinchAndShield, armCockRatio, nightMode, scale: scaleVal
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
    royal_siege:      { wood: '#8F5E34', woodDark: '#5C3A1E', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', stone: '#7A828E', rope: '#C9A875', glow: '#FF9E2C' },
    iron_bastion:     { wood: '#694930', woodDark: '#422C1C', iron: '#303640', brass: '#B8C4D0', cloth: '#2F6FD6', stone: '#68707C', rope: '#B89B6E', glow: '#00E5FF' },
    emerald_bastille: { wood: '#7D5432', woodDark: '#4D331D', iron: '#3B4542', brass: '#E0B24C', cloth: '#3B8C5A', stone: '#7C8488', rope: '#D1B382', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 1.28 * S;
  const baseD = 2.08 * S;
  const skidW = 0.16 * S;
  const skidH = 0.15 * S;
  const frameHalfW = (baseW - skidW) * 0.5;
  const axleY = 1.56 * S;
  const axleZ = 0.24 * S;
  const totalArmLen = armLength * S;
  const shortArmLen = totalArmLen * 0.28;
  const longArmLen = totalArmLen * 0.72;
  const rAxle = 0.056 * S;
  const rDrum = 0.095 * S;
  const rRatchet = 0.18 * S;
  const rBoulder = 0.14 * S;
  const rBrazier = 0.085 * S;
  const cockRad = 0.55 - armCockRatio * 1.15;

  const L = strictLayout({
    S, baseW, baseD, skidW, skidH, frameHalfW, axleY, axleZ,
    totalArmLen, shortArmLen, longArmLen, rAxle, rDrum, rRatchet, rBoulder, rBrazier, cockRad,
    hasWinchAndShield: hasWinchAndShield ? 1 : 0
  });

  const matWood = makeMat('mat_treb_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matWoodDark = makeMat('mat_treb_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.68, metalness: 0.04, weathering: roleProfile.weatheringPreset });
  const matIron = makeMat('mat_treb_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
  const matBrass = makeMat('mat_treb_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matCloth = makeMat('mat_treb_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
  const matStone = makeMat('mat_treb_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matRope = makeMat('mat_treb_rope', 'secondary_trim', { color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket', aoAxis: 'radial_x' });
  const matEmber = makeMat('mat_treb_ember', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_treb_wood) matByName.mat_treb_wood.color.set(p.wood);
    if (matByName.mat_treb_wood_dark) matByName.mat_treb_wood_dark.color.set(p.woodDark);
    if (matByName.mat_treb_iron) matByName.mat_treb_iron.color.set(p.iron);
    if (matByName.mat_treb_brass) matByName.mat_treb_brass.color.set(p.brass);
    if (matByName.mat_treb_cloth) matByName.mat_treb_cloth.color.set(p.cloth);
    if (matByName.mat_treb_stone) matByName.mat_treb_stone.color.set(p.stone);
    if (matByName.mat_treb_rope) matByName.mat_treb_rope.color.set(p.rope);
    if (matByName.mat_treb_ember) {
      matByName.mat_treb_ember.color.set(g);
      setDayEmissive(matByName.mat_treb_ember, g, 0.32);
      setNightEmissive(matByName.mat_treb_ember, g, 1.60);
    }
  });

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.020 * S, 2, 2.4);
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.14 * S], [0.050 * S, 0.17 * S], [0.044 * S, 0.21 * S], [0, 0.21 * S]], 8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.028 * S, L.skidH + 0.018 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`treb_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.frameHalfW, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const brk = makeMesh(`treb_skid_bracket_${tag}_${zTag}`, bracketGeo, matIron);
      brk.position.set(sx * L.frameHalfW, L.skidH * 0.5 + 0.008 * S, sz * (L.baseD * 0.42));
      animGroup.add(brk);

      const stake = makeMesh(`treb_anchor_stake_${tag}_${zTag}`, stakeGeo, matIron);
      stake.position.set(sx * (L.frameHalfW + L.skidW * 0.5 + 0.035 * S), 0, sz * (L.baseD * 0.36));
      animGroup.add(stake);

      const riv = makeMesh(`treb_skid_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.frameHalfW + L.skidW * 0.5 + 0.016 * S), L.skidH * 0.56, sz * (L.baseD * 0.42));
      animGroup.add(riv);
    }
  }
  skidGeo.dispose(); stakeGeo.dispose(); bracketGeo.dispose();

  const crossGeo = makeRoundedBox(L.baseW - L.skidW * 0.4, L.skidH * 0.84, 0.15 * S, 0.016 * S, 2, 2.4);
  for (const [ci, cz] of [[1, -L.baseD * 0.40], [2, 0.02 * S], [3, L.baseD * 0.38]]) {
    const cross = makeMesh(`treb_crossbeam_${ci}`, crossGeo, matWoodDark);
    cross.position.set(0, L.skidH * 0.48, cz);
    animGroup.add(cross);
  }
  crossGeo.dispose();

  const troughW = 0.44 * S;
  const troughH = 0.11 * S;
  const troughD = L.baseD * 0.64;
  const troughGeo = makeRecessedPanel(troughW, troughH, troughD, 0.055 * S, troughH * 0.55, 0.014 * S, { upAxis: '+y' });
  const trough = markNamedPart(makeMesh('treb_projectile_trough', troughGeo, matWood));
  trough.position.set(0, L.skidH * 0.86 + troughH * 0.5, -0.06 * S);
  animGroup.add(trough);
  troughGeo.dispose();

  const trunnionBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.020 * S, 2, 2.5));
  const bushingGeo = makeLatheProfile([[0, -0.04 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 14);
  bushingGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * L.frameHalfW;
    const xTop = sx * (L.frameHalfW * 0.76);

    makeStrutBetween(`treb_aframe_front_${tag}`, [xBase, L.skidH * 0.72, L.baseD * 0.34], [xTop, L.axleY - 0.04 * S, L.axleZ + 0.03 * S], [0.068 * S, 0.058 * S], matWood, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`treb_aframe_rear_${tag}`, [xBase, L.skidH * 0.72, -L.baseD * 0.32], [xTop, L.axleY - 0.04 * S, L.axleZ - 0.03 * S], [0.068 * S, 0.058 * S], matWood, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`treb_aframe_midtie_${tag}`, [xBase * 0.90, L.axleY * 0.54, L.baseD * 0.26], [xBase * 0.90, L.axleY * 0.54, -L.baseD * 0.14], 0.046 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`treb_aframe_outbrace_${tag}`, [xBase, L.skidH * 0.75, L.axleZ], [xTop, L.axleY * 0.88, L.axleZ], 0.048 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    const block = markNamedPart(makeMesh(`treb_trunnion_block_${tag}`, trunnionBlockGeo, matIron));
    block.position.set(xTop, L.axleY, L.axleZ);
    animGroup.add(block);

    const bush = makeMesh(`treb_trunnion_bushing_${tag}`, bushingGeo, matBrass);
    bush.position.set(xTop + sx * 0.095 * S, L.axleY, L.axleZ);
    animGroup.add(bush);
  }
  trunnionBlockGeo.dispose(); bushingGeo.dispose();

  const axleSpan = L.frameHalfW * 1.52 + 0.28 * S;
  const axleGeo = makeLatheProfile([[0, -axleSpan * 0.5], [L.rAxle, -axleSpan * 0.5], [L.rAxle, axleSpan * 0.5], [0, axleSpan * 0.5]], 14);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axleShaft = markNamedPart(makeMesh('treb_main_axle', axleGeo, matIron));
  axleShaft.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleShaft);
  axleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 75] },
    defaultOpenRatio: armCockRatio
  }));
  const armCockOffset = makeOffsetGroup(leverPivot, 'arm_cock_offset', { rot: [L.cockRad, 0, 0] });

  const armCenterZ = (L.shortArmLen - L.longArmLen) * 0.5;
  const armBeamGeo = makeRoundedBox(0.14 * S, 0.16 * S, L.totalArmLen, 0.022 * S, 2, 2.45);
  const armBeam = markNamedPart(makeMesh('treb_throwing_arm', armBeamGeo, matWood));
  armBeam.position.set(0, 0, armCenterZ);
  armCockOffset.add(armBeam);
  armBeamGeo.dispose();

  const hubCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.5));
  armCockOffset.add(markNamedPart(makeMesh('treb_arm_hub_collar', hubCollarGeo, matIron)));
  hubCollarGeo.dispose();

  const armBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.185 * S, 0.065 * S, 0.012 * S, 1, 2.6));
  for (const [bi, bz] of [[1, L.shortArmLen * 0.55], [2, -L.longArmLen * 0.25], [3, -L.longArmLen * 0.58], [4, -L.longArmLen * 0.88]]) {
    const band = makeMesh(`treb_arm_band_${bi}`, armBandGeo, matIron);
    band.position.set(0, 0, bz);
    armCockOffset.add(band);

    const bRiv = makeMesh(`treb_arm_rivet_${bi}`, rivetGeo, matBrass);
    bRiv.position.set(0, 0.098 * S, bz);
    armCockOffset.add(bRiv);
  }
  armBandGeo.dispose();

  const prongPts = [[-0.03 * S, 0], [0.03 * S, 0], [0.025 * S, 0.16 * S], [0.08 * S, 0.22 * S], [0.05 * S, 0.25 * S], [-0.02 * S, 0.17 * S]];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.038 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
  const prong = markNamedPart(makeMesh('treb_release_prong', prongGeo, matIron));
  prong.position.set(0, 0.04 * S, -L.longArmLen - 0.01 * S);
  armCockOffset.add(prong);
  prongGeo.dispose();

  const cupGeo = makeLatheProfile([[0, 0], [0.15 * S, 0.02 * S], [0.19 * S, 0.08 * S], [0.16 * S, 0.12 * S], [0.12 * S, 0.06 * S], [0, 0.05 * S]], 12);
  const slingCup = markNamedPart(makeMesh('treb_sling_cup', cupGeo, matCloth));
  slingCup.position.set(0, 0.065 * S, -L.longArmLen + 0.12 * S);
  armCockOffset.add(slingCup);
  cupGeo.dispose();

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, seed: 19 })));
  const boulder = markNamedPart(makeMesh('treb_siege_boulder', boulderGeo, matStone));
  boulder.position.set(0, 0.19 * S, -L.longArmLen + 0.12 * S);
  armCockOffset.add(boulder);
  boulderGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
  const payloadCore = makeMesh('treb_payload_ember', coreGeo, matEmber, false);
  payloadCore.position.set(0, 0.27 * S, -L.longArmLen + 0.12 * S);
  armCockOffset.add(payloadCore);

  const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', armCockOffset, [0, 0, L.shortArmLen - 0.04 * S], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));
  const cwPlumbOffset = makeOffsetGroup(cwPivot, 'cw_plumb_offset', { rot: [-L.cockRad, 0, 0] });

  const cwBarGeo = makeLatheProfile([[0, -0.22 * S], [0.036 * S, -0.22 * S], [0.036 * S, 0.22 * S], [0, 0.22 * S]], 10);
  cwBarGeo.rotateZ(Math.PI * 0.5);
  cwPlumbOffset.add(makeMesh('treb_cw_axle', cwBarGeo, matIron));
  cwBarGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.075 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const yoke = makeMesh(`treb_cw_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matIron);
    yoke.position.set(sx * 0.18 * S, -0.17 * S, 0);
    cwPlumbOffset.add(yoke);
  }
  yokeGeo.dispose();

  const hopperW = 0.50 * S;
  const hopperH = 0.40 * S;
  const hopperD = 0.38 * S;
  const hopperGeo = makeRoundedBox(hopperW, hopperH, hopperD, 0.025 * S, { segments: 2, smoothness: 2.5, taper: 0.84 });
  const hopper = markNamedPart(makeMesh('treb_counterweight_hopper', hopperGeo, matWoodDark));
  hopper.position.set(0, -0.46 * S, 0);
  cwPlumbOffset.add(hopper);
  hopperGeo.dispose();

  const hopperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(hopperW * 0.96, 0.048 * S, hopperD * 0.98, 0.009 * S, 1, 2.6));
  for (const [hi, hy] of [[1, -0.34 * S], [2, -0.56 * S]]) {
    const hBand = makeMesh(`treb_cw_band_${hi}`, hopperBandGeo, matIron);
    hBand.position.set(0, hy, 0);
    cwPlumbOffset.add(hBand);
  }
  hopperBandGeo.dispose();

  const ballastGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, seed: 31 })));
  for (const [si, sx, sz] of [[1, -0.10, 0.02], [2, 0.10, -0.02], [3, 0.0, 0.04]]) {
    const stone = makeMesh(`treb_cw_ballast_${si}`, ballastGeo, matStone);
    stone.position.set(sx * S, -0.25 * S + si * 0.012 * S, sz * S);
    cwPlumbOffset.add(stone);
  }
  ballastGeo.dispose();

  const matHeraldry = makeCanvasDecal('mat_treb_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('treb_cw_crest', hopper, matHeraldry, [0.22 * S, 0.22 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: cwPlumbOffset
  });

  const brazierX = L.frameHalfW + 0.18 * S;
  const brazierZ = -0.18 * S;
  makeStrutBetween('treb_brazier_post', [L.frameHalfW, L.skidH * 0.65, brazierZ], [brazierX, 0.86 * S, brazierZ], 0.032 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  const brazierBowlGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.105 * S, 0.09 * S], [0.092 * S, 0.12 * S], [0.065 * S, 0.05 * S], [0, 0.04 * S]], 10);
  const brazierBowl = markNamedPart(makeMesh('treb_brazier_bowl', brazierBowlGeo, matIron));
  brazierBowl.position.set(brazierX, 0.84 * S, brazierZ);
  animGroup.add(brazierBowl);
  brazierBowlGeo.dispose();

  const brazierFlame = makeMesh('treb_brazier_ember', coreGeo, matEmber, false);
  brazierFlame.position.set(brazierX, 0.94 * S, brazierZ);
  animGroup.add(brazierFlame);
  coreGeo.dispose();

  if (hasWinchAndShield) {
    const winchY = L.skidH + 0.30 * S;
    const winchZ = -L.baseD * 0.41;
    const postGeo = makeRoundedBox(0.085 * S, 0.38 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const wPost = makeMesh(`treb_winch_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matWoodDark);
      wPost.position.set(sx * L.frameHalfW, L.skidH + 0.17 * S, winchZ);
      animGroup.add(wPost);
    }
    postGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0, winchY, winchZ], {
      role: 'winch_drum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const drumSpan = L.frameHalfW * 2.0 - 0.12 * S;
    const drumGeo = makeLatheProfile([[0, -drumSpan * 0.5], [L.rDrum, -drumSpan * 0.5], [L.rDrum * 1.06, -drumSpan * 0.25], [L.rDrum * 1.08, 0], [L.rDrum * 1.06, drumSpan * 0.25], [L.rDrum, drumSpan * 0.5], [0, drumSpan * 0.5]], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('treb_winch_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRatchet, L.rRatchet * 0.78, 0.44), 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const ratchet = makeMesh('treb_winch_ratchet', ratchetGeo, matIron);
    ratchet.position.set(L.frameHalfW + 0.08 * S, 0, 0);
    winchPivot.add(ratchet);
    ratchetGeo.dispose();

    const handleGeo = makeRoundedBox(0.14 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const hArm = makeMesh(`treb_winch_crank_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
      hArm.position.set(sx * (L.frameHalfW + 0.16 * S), sx * 0.11 * S, 0);
      winchPivot.add(hArm);
    }
    handleGeo.dispose();

    const shieldW = L.baseW * 0.94;
    const shieldH = 0.66 * S;
    const shieldZ = L.baseD * 0.47;
    const shieldGeo = makeRoundedBox(shieldW, shieldH, 0.075 * S, 0.016 * S, 2, 2.5);
    const shield = markNamedPart(makeMesh('treb_mantlet_shield', shieldGeo, matWood));
    shield.position.set(0, L.skidH + shieldH * 0.46, shieldZ);
    shield.rotation.x = -0.14;
    animGroup.add(shield);
    shieldGeo.dispose();

    const sBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.02 * S, 0.055 * S, 0.095 * S, 0.010 * S, 1, 2.6));
    for (const [sbi, sby] of [[1, L.skidH + shieldH * 0.22], [2, L.skidH + shieldH * 0.72]]) {
      const sb = makeMesh(`treb_shield_band_${sbi}`, sBandGeo, matIron);
      sb.position.set(0, sby, shieldZ - (sby - (L.skidH + shieldH * 0.46)) * 0.14);
      sb.rotation.x = -0.14;
      animGroup.add(sb);
    }
    sBandGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`treb_shield_brace_${sx > 0 ? 'l' : 'r'}`, [sx * L.frameHalfW, L.skidH * 0.85, L.baseD * 0.22], [sx * (shieldW * 0.38), L.skidH + shieldH * 0.62, shieldZ - 0.03 * S], 0.034 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }

    mountSurfaceDecal('treb_shield_crest', shield, matHeraldry, [0.34 * S, 0.34 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.skidH + 0.10 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', armCockOffset, [0, 0.10 * S, -L.longArmLen + 0.12 * S], [0, 0, 0], {
    accepts: ['projectile', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [brazierX, 0.98 * S, brazierZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_trebuchet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(armCockOffset, { name: 'col_trebuchet_arm', type: 'box', parentNode: armCockOffset, layer: 'mechanism' });
  addAutoCollider(cwPlumbOffset, { name: 'col_counterweight', type: 'box', parentNode: cwPlumbOffset, layer: 'mechanism' });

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