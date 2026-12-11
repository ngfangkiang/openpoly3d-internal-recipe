// Asset: counterweight_trebuchet_arm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Medieval Counterweight Trebuchet Arm Assembly — Hinged Throwing Beam, Plumb Ballast Hopper & Rear Windlass

export const meta = {
  id: 'counterweight_trebuchet_arm',
  name: 'Counterweight Trebuchet Arm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hinge_mechanism', 'customizable_colorway'],
  sceneTags: ['trebuchet', 'siege', 'medieval', 'counterweight', 'catapult', 'mechanism', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Rear throwing arm sling cradle for siege boulders, firepots, or payloads',
    top_stack: 'Top of counterweight ballast hopper for stacking extra stone weights or props',
    interior_socket: 'Base projectile loading trough between the A-frame trestle sills'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'iron_siege', 'crimson_banner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.00,
      step: 0.10
    },
    hasProjectile: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockedAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Trebuchet',
      values: { colorway: 'royal_oak', accentColor: '', armLength: 2.50, hasProjectile: true, cockedAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Frame',
      values: { colorway: 'iron_siege', accentColor: '', armLength: 2.00, hasProjectile: false, cockedAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Siege Warwolf',
      values: { colorway: 'crimson_banner', accentColor: '', armLength: 3.00, hasProjectile: true, cockedAmount: 0.80, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Firepot Cocked',
      values: { colorway: 'iron_siege', accentColor: '#FF9E2C', armLength: 2.60, hasProjectile: true, cockedAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Arm Crimson Rig',
      values: { colorway: 'crimson_banner', accentColor: '#00E5FF', armLength: 2.80, hasProjectile: false, cockedAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'siege_boulder_ammo_pile',
    'fortress_drawbridge_winch',
    'castle_battlement_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_banner'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 2.00, 3.00, 2.50);
  const hasProjectile = options.hasProjectile !== undefined ? Boolean(options.hasProjectile) : true;
  const cockedAmount = clamp(options.cockedAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasProjectile, cockedAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_oak: {
      wood: '#946239', darkWood: '#644024', iron: '#3A414C', brass: '#D4A24C',
      stone: '#7C838E', leather: '#5A3820', rope: '#C9B182', heraldBg: '#284B7A', glow: '#FF9E2C'
    },
    iron_siege: {
      wood: '#6E5038', darkWood: '#4A3626', iron: '#2E343E', brass: '#B8C4D0',
      stone: '#6B727D', leather: '#442C1E', rope: '#B5A27A', heraldBg: '#343B46', glow: '#FF6B2C'
    },
    crimson_banner: {
      wood: '#885230', darkWood: '#5B331E', iron: '#383E48', brass: '#E0AE4E',
      stone: '#838A94', leather: '#6B2B2B', rope: '#D1BA8C', heraldBg: '#A62D3B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const armLen = armLength * S;
  const shortArmLen = armLen * 0.26;
  const longArmLen = armLen * 0.74;
  const armTiltRad = 0.22 - cockedAmount * 0.88;

  const L = strictLayout({
    S,
    armLen,
    shortArmLen,
    longArmLen,
    armTiltRad,
    frameW: 1.38 * S,
    frameD: 2.16 * S,
    sillW: 0.16 * S,
    sillH: 0.16 * S,
    sillX: 0.61 * S,
    towerTopX: 0.42 * S,
    axleY: 1.62 * S,
    axleZ: 0.24 * S,
    rAxle: 0.052 * S,
    troughTopY: 0.21 * S,
    cwW: 0.56 * S,
    cwH: 0.52 * S,
    cwD: 0.48 * S,
    cwYokeDrop: 0.30 * S,
    winchY: 0.46 * S,
    winchZ: -0.84 * S,
    rWinch: 0.085 * S,
    rRatchet: 0.19 * S,
    rRivet: 0.015 * S
  });

  const matWood = makeMat('mat_treb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_treb_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_treb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_treb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_treb_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matLeather = makeMat('mat_treb_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matRope = makeMat('mat_treb_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_treb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_treb_wood) matByName.mat_treb_wood.color.set(p.wood);
    if (matByName.mat_treb_dark_wood) matByName.mat_treb_dark_wood.color.set(p.darkWood);
    if (matByName.mat_treb_iron) matByName.mat_treb_iron.color.set(p.iron);
    if (matByName.mat_treb_brass) matByName.mat_treb_brass.color.set(p.brass);
    if (matByName.mat_treb_stone) matByName.mat_treb_stone.color.set(p.stone);
    if (matByName.mat_treb_leather) matByName.mat_treb_leather.color.set(p.leather);
    if (matByName.mat_treb_rope) matByName.mat_treb_rope.color.set(p.rope);
    if (matByName.mat_treb_glow) {
      matByName.mat_treb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_treb_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_treb_glow, gHex, 1.55);
    }
  });

  // ---- 1. Base Timber Sill Frame, Outriggers & Projectile Loading Trough ----
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.frameD, 0.022 * S, 2, 2.5));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.024 * S, L.sillH + 0.016 * S, 0.14 * S, 0.016 * S, 1, 2.6));
  const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.sillH * 0.86, 0.22 * S, 0.018 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sill = markNamedPart(makeMesh(`treb_base_sill_${tag}`, sillGeo, matDarkWood));
    sill.position.set(sx * L.sillX, L.sillH * 0.5, 0);
    animGroup.add(sill);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`treb_sill_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(sx * L.sillX, L.sillH * 0.5 + 0.004 * S, sz * (L.frameD * 0.5 - 0.08 * S));
      animGroup.add(shoe);
    }

    const outrigger = makeMesh(`treb_outrigger_${tag}`, outriggerGeo, matDarkWood);
    outrigger.position.set(sx * (L.sillX + 0.14 * S), L.sillH * 0.43, L.axleZ);
    animGroup.add(outrigger);
  }
  sillGeo.dispose(); shoeGeo.dispose(); outriggerGeo.dispose();

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.sillW * 1.4, L.sillH * 0.82, 0.15 * S, 0.018 * S, 1, 2.5));
  for (const [ci, cz] of [[1, 0.92 * S], [2, 0.24 * S], [3, -0.34 * S], [4, -0.88 * S]]) {
    const cb = makeMesh(`treb_crossbeam_${ci}`, crossGeo, matWood);
    cb.position.set(0, L.sillH * 0.48, cz);
    animGroup.add(cb);
  }
  crossGeo.dispose();

  const troughDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.07 * S, 1.24 * S, 0.014 * S, 1, 2.5));
  const troughDeck = markNamedPart(makeMesh('treb_trough_deck', troughDeckGeo, matWood));
  troughDeck.position.set(0, L.troughTopY - 0.035 * S, -0.32 * S);
  animGroup.add(troughDeck);
  troughDeckGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.085 * S, 1.20 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`treb_trough_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDarkWood);
    rail.position.set(sx * 0.205 * S, L.troughTopY + 0.036 * S, -0.32 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // ---- 2. Twin A-Frame Timber Trestle Towers & Axle Bearings ----
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.30 * S, 0.022 * S, 2, 2.5));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, -0.09 * S], [0.14 * S, -0.09 * S], [0.09 * S, 0.11 * S], [-0.09 * S, 0.11 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const bearingGeo = makeLatheProfile([
    [0, -0.055 * S], [0.092 * S, -0.055 * S], [0.092 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  bearingGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const frontLeg = markNamedPart(makeStrutBetween(
      `treb_aframe_front_${tag}`,
      [sx * L.sillX, L.sillH * 0.72, 0.88 * S],
      [sx * L.towerTopX, L.axleY - 0.02 * S, L.axleZ + 0.05 * S],
      [0.072 * S, 0.062 * S], matWood, { embed: 0.03 * S, radialSeg: 8 }
    ));
    const rearLeg = markNamedPart(makeStrutBetween(
      `treb_aframe_rear_${tag}`,
      [sx * L.sillX, L.sillH * 0.72, -0.56 * S],
      [sx * L.towerTopX, L.axleY - 0.02 * S, L.axleZ - 0.05 * S],
      [0.072 * S, 0.062 * S], matWood, { embed: 0.03 * S, radialSeg: 8 }
    ));
    const sideButtress = makeStrutBetween(
      `treb_aframe_buttress_${tag}`,
      [sx * (L.sillX + 0.22 * S), L.sillH * 0.68, L.axleZ],
      [sx * (L.towerTopX + 0.02 * S), L.axleY - 0.12 * S, L.axleZ],
      [0.058 * S, 0.050 * S], matDarkWood, { embed: 0.03 * S, radialSeg: 8 }
    );
    const midTie = makeStrutBetween(
      `treb_aframe_tie_${tag}`,
      [sx * 0.52 * S, 0.82 * S, 0.62 * S],
      [sx * 0.52 * S, 0.82 * S, -0.22 * S],
      0.048 * S, matDarkWood, { embed: 0.03 * S, radialSeg: 8 }
    );
    animGroup.add(frontLeg, rearLeg, sideButtress, midTie);

    const cap = markNamedPart(makeMesh(`treb_bearing_cap_${tag}`, capGeo, matDarkWood));
    cap.position.set(sx * L.towerTopX, L.axleY, L.axleZ);
    animGroup.add(cap);

    const gusset = makeMesh(`treb_apex_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(sx * (L.towerTopX + 0.095 * S), L.axleY - 0.02 * S, L.axleZ);
    animGroup.add(gusset);

    const bearing = makeMesh(`treb_bronze_bearing_${tag}`, bearingGeo, matBrass);
    bearing.position.set(sx * (L.towerTopX - 0.075 * S), L.axleY, L.axleZ);
    animGroup.add(bearing);

    for (const [ri, ry, rz] of [[1, 0.06, 0.06], [2, 0.06, -0.06], [3, -0.07, 0.08], [4, -0.07, -0.08]]) {
      const rv = makeMesh(`treb_gusset_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.towerTopX + 0.112 * S), L.axleY - 0.02 * S + ry * S, L.axleZ + rz * S);
      animGroup.add(rv);
    }
  }
  capGeo.dispose(); gussetGeo.dispose(); bearingGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.58 * S], [L.rAxle * 1.32, -0.58 * S], [L.rAxle * 1.32, -0.53 * S],
    [L.rAxle, -0.53 * S], [L.rAxle, 0.53 * S],
    [L.rAxle * 1.32, 0.53 * S], [L.rAxle * 1.32, 0.58 * S], [0, 0.58 * S]
  ], 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  const mainAxle = markNamedPart(makeMesh('treb_main_axle', axleGeo, matIron));
  mainAxle.position.set(0, L.axleY, L.axleZ);
  animGroup.add(mainAxle);
  axleGeo.dispose();

  // ---- 3. Pivoting Main Throwing Arm (lever_pivot -> lever_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'throwing_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 42] },
    defaultOpenRatio: cockedAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.armTiltRad, 0, 0] });

  const armBeamGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, 0, -L.longArmLen], [0, 0, -L.longArmLen * 0.45], [0, 0, 0], [0, 0, L.shortArmLen]],
    [
      { t: 0.0, profile: 'rect', scaleX: 0.076 * S, scaleY: 0.088 * S },
      { t: 0.40, profile: 'rect', scaleX: 0.116 * S, scaleY: 0.136 * S },
      { t: 0.74, profile: 'rect', scaleX: 0.150 * S, scaleY: 0.180 * S },
      { t: 1.0, profile: 'rect', scaleX: 0.132 * S, scaleY: 0.158 * S }
    ],
    { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  ));
  const armBeam = markNamedPart(makeMesh('treb_throwing_beam', armBeamGeo, matWood));
  leverOffset.add(armBeam);
  armBeamGeo.dispose();

  const hubCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.184 * S, 0.214 * S, 0.28 * S, 0.018 * S, 2, 2.5));
  const hubCollar = markNamedPart(makeMesh('treb_arm_hub_collar', hubCollarGeo, matIron));
  leverOffset.add(hubCollar);
  hubCollarGeo.dispose();

  for (const [bi, zFrac, bw, bh] of [
    [1, -0.24, 0.156, 0.184],
    [2, -0.52, 0.136, 0.158],
    [3, -0.80, 0.112, 0.130],
    [4, 0.18, 0.158, 0.186]
  ]) {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw * S, bh * S, 0.064 * S, 0.010 * S, 1, 2.6));
    const band = makeMesh(`treb_arm_band_${bi}`, bandGeo, bi === 4 ? matBrass : matIron);
    band.position.set(0, 0, zFrac * L.armLen);
    leverOffset.add(band);
    bandGeo.dispose();
  }

  const releaseProngGeo = makeTaperedTube(
    [[0, 0.02 * S, -L.longArmLen + 0.03 * S], [0, 0.05 * S, -L.longArmLen - 0.12 * S], [0, 0.14 * S, -L.longArmLen - 0.18 * S]],
    [0.028 * S, 0.022 * S, 0.012 * S], 10, 8
  );
  const releaseProng = markNamedPart(makeMesh('treb_release_prong', releaseProngGeo, matBrass));
  leverOffset.add(releaseProng);
  releaseProngGeo.dispose();

  const slingCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.26 * S, 0.020 * S, 2, 2.4, 1.12));
  const slingCup = markNamedPart(makeMesh('treb_sling_cradle', slingCupGeo, matLeather));
  slingCup.position.set(0, 0.068 * S, -L.longArmLen + 0.14 * S);
  leverOffset.add(slingCup);
  slingCupGeo.dispose();

  if (hasProjectile) {
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 19
    })));
    const boulder = markNamedPart(makeMesh('treb_siege_projectile', boulderGeo, matStone));
    boulder.position.set(0, 0.185 * S, -L.longArmLen + 0.14 * S);
    leverOffset.add(boulder);
    boulderGeo.dispose();

    const emberCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.082 * S, 0));
    const emberCore = makeMesh('treb_firepot_ember', emberCoreGeo, matGlow, false);
    emberCore.position.set(0, 0.27 * S, -L.longArmLen + 0.14 * S);
    leverOffset.add(emberCore);
    emberCoreGeo.dispose();

    for (const sx of [-1, 1]) {
      const ropeStrut = makeStrutBetween(
        `treb_sling_cord_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.09 * S, 0.08 * S, -L.longArmLen + 0.14 * S],
        [sx * 0.02 * S, 0.06 * S, -L.longArmLen - 0.10 * S],
        0.012 * S, matRope, { embed: 0.015 * S, radialSeg: 6 }
      );
      leverOffset.add(ropeStrut);
    }
  }

  // ---- 4. Articulated Plumb Counterweight Hopper (counterweight_pivot -> counterweight_offset) ----
  const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', leverOffset, [0, 0, L.shortArmLen], {
    role: 'counterweight_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] }
  }));
  const cwOffset = makeOffsetGroup(cwPivot, 'counterweight_offset', { rot: [-L.armTiltRad, 0, 0] });

  const cwPinGeo = makeLatheProfile([
    [0, -0.20 * S], [0.042 * S, -0.20 * S], [0.042 * S, 0.20 * S], [0, 0.20 * S]
  ], 10);
  cwPinGeo.rotateZ(Math.PI * 0.5);
  cwOffset.add(makeMesh('treb_cw_hanger_pin', cwPinGeo, matBrass));
  cwPinGeo.dispose();

  for (const sx of [-1, 1]) {
    const yokeArm = makeStrutBetween(
      `treb_cw_yoke_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.14 * S, 0, 0],
      [sx * (L.cwW * 0.42), -L.cwYokeDrop - 0.04 * S, 0],
      [0.030 * S, 0.028 * S], matIron, { embed: 0.02 * S, radialSeg: 8 }
    );
    cwOffset.add(yokeArm);
  }

  const cwBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.026 * S, 2, 2.45, 0.84));
  const cwBox = markNamedPart(makeMesh('treb_cw_hopper', cwBoxGeo, matDarkWood));
  cwBox.position.set(0, -L.cwYokeDrop - L.cwH * 0.5, 0);
  cwOffset.add(cwBox);
  cwBoxGeo.dispose();

  for (const [bi, by, bScale] of [[1, -L.cwYokeDrop - 0.10 * S, 0.92], [2, -L.cwYokeDrop - L.cwH + 0.10 * S, 1.01]]) {
    const cwBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.cwW * bScale + 0.024 * S, 0.062 * S, L.cwD * bScale + 0.024 * S, 0.012 * S, 1, 2.6
    ));
    const cwBand = makeMesh(`treb_cw_band_${bi}`, cwBandGeo, matIron);
    cwBand.position.set(0, by, 0);
    cwOffset.add(cwBand);
    cwBandGeo.dispose();
  }

  for (const [si, sx, sz, rStone] of [
    [1, -0.11, 0.05, 0.105], [2, 0.11, -0.04, 0.110], [3, 0.0, 0.09, 0.095], [4, -0.03, -0.09, 0.098]
  ]) {
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 30 + si
    })));
    const stone = makeMesh(`treb_cw_ballast_stone_${si}`, stoneGeo, matStone);
    stone.position.set(sx * S, -L.cwYokeDrop + 0.035 * S, sz * S);
    stone.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    cwOffset.add(stone);
    stoneGeo.dispose();
  }

  const matHeraldry = makeCanvasDecal('mat_treb_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('treb_cw_front_crest', cwBox, matHeraldry, [L.cwW * 0.58, L.cwH * 0.58], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cwOffset
  });
  mountSurfaceDecal('treb_cw_rear_crest', cwBox, matHeraldry, [L.cwW * 0.58, L.cwH * 0.58], {
    face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cwOffset
  });

  // ---- 5. Rear Windlass Winch, Ratchet Gear & Trigger Rope ----
  const winchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.12 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const post = makeMesh(`treb_winch_post_${sx > 0 ? 'l' : 'r'}`, winchPostGeo, matDarkWood);
    post.position.set(sx * 0.36 * S, L.sillH + 0.19 * S, L.winchZ);
    animGroup.add(post);
  }
  winchPostGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0, L.winchY, L.winchZ], {
    role: 'windlass_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const drumGeo = makeLatheProfile([
    [0, -0.44 * S], [0.044 * S, -0.44 * S], [0.044 * S, -0.30 * S],
    [L.rWinch, -0.30 * S], [L.rWinch, 0.30 * S],
    [0.044 * S, 0.30 * S], [0.044 * S, 0.44 * S], [0, 0.44 * S]
  ], 14);
  drumGeo.rotateZ(Math.PI * 0.5);
  winchPivot.add(markNamedPart(makeMesh('treb_winch_drum', drumGeo, matWood)));
  drumGeo.dispose();

  const ropeRingGeo = new THREE.TorusGeometry(L.rWinch + 0.012 * S, 0.016 * S, 8, 16);
  ropeRingGeo.rotateY(Math.PI * 0.5);
  for (let ri = 0; ri < 5; ri++) {
    const ring = makeMesh(`treb_winch_rope_coil_${ri + 1}`, ropeRingGeo, matRope);
    ring.position.set((-0.14 + ri * 0.07) * S, 0, 0);
    winchPivot.add(ring);
  }
  ropeRingGeo.dispose();

  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.44), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchet = markNamedPart(makeMesh('treb_winch_ratchet', ratchetGeo, matIron));
  ratchet.position.set(-0.44 * S, 0, 0);
  winchPivot.add(ratchet);
  ratchetGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(0.24 * S, 0.026 * S, 8, 18);
  wheelRimGeo.rotateY(Math.PI * 0.5);
  const handWheelRim = markNamedPart(makeMesh('treb_windlass_wheel', wheelRimGeo, matBrass));
  handWheelRim.position.set(0.45 * S, 0, 0);
  winchPivot.add(handWheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(0.028 * S, 0.46 * S, 0.032 * S, 0.007 * S, 1, 2.6);
  for (let si = 0; si < 2; si++) {
    const sp = makeMesh(`treb_windlass_spoke_${si + 1}`, spokeGeo, matDarkWood);
    sp.position.set(0.45 * S, 0, 0);
    sp.rotation.x = si * Math.PI * 0.5;
    winchPivot.add(sp);
  }
  spokeGeo.dispose();

  const latchPawl = makeStrutBetween(
    'treb_ratchet_pawl',
    [-0.44 * S, L.winchY + 0.24 * S, L.winchZ + 0.14 * S],
    [-0.44 * S, L.winchY + 0.15 * S, L.winchZ + 0.02 * S],
    0.018 * S, matBrass, { embed: 0.01 * S, radialSeg: 6 }
  );
  animGroup.add(latchPawl);

  // ---- 6. Asymmetric Front-Left Siege Signal Lantern (Hero Asymmetry & Night Accent) ----
  const lanternPost = makeStrutBetween(
    'treb_lantern_post',
    [L.sillX, L.sillH * 0.85, 0.92 * S],
    [L.sillX, L.sillH + 0.64 * S, 0.92 * S],
    [0.032 * S, 0.024 * S], matIron, { embed: 0.025 * S, radialSeg: 8 }
  );
  const lanternHook = makeStrutBetween(
    'treb_lantern_arm',
    [L.sillX, L.sillH + 0.60 * S, 0.92 * S],
    [L.sillX + 0.16 * S, L.sillH + 0.60 * S, 0.92 * S],
    0.018 * S, matIron, { embed: 0.015 * S, radialSeg: 6 }
  );
  animGroup.add(lanternPost, lanternHook);

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.068 * S, 0.055 * S], [0.016 * S, 0.095 * S], [0, 0.095 * S]
  ], 8);
  const lanternCap = makeMesh('treb_lantern_cap', lanternCapGeo, matIron);
  lanternCap.position.set(L.sillX + 0.16 * S, L.sillH + 0.50 * S, 0.92 * S);
  const lanternFlame = markNamedPart(makeMesh('treb_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), matGlow, false));
  lanternFlame.position.set(L.sillX + 0.16 * S, L.sillH + 0.44 * S, 0.92 * S);
  const lanternBase = makeMesh('treb_lantern_base', makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6), matBrass);
  lanternBase.position.set(L.sillX + 0.16 * S, L.sillH + 0.375 * S, 0.92 * S);
  animGroup.add(lanternCap, lanternFlame, lanternBase);
  lanternCapGeo.dispose();

  rivetGeo.dispose();

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('slot_1', leverOffset, [0, 0.12 * S, -L.longArmLen + 0.14 * S], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small']
  });
  addSocket('top_stack', cwOffset, [0, -L.cwYokeDrop + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.troughTopY + 0.02 * S, -0.32 * S], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_trebuchet_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(leverOffset, { name: 'col_trebuchet_arm', type: 'box', parentNode: leverOffset, layer: 'mechanism' });
  addAutoCollider(cwOffset, { name: 'col_trebuchet_counterweight', type: 'box', parentNode: cwOffset, layer: 'mechanism' });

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