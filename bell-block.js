// Asset: bell_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Chunky interactive belfry chime block with hinged bronze bell, clapper, side strike lever, and day/night chime runes.
export const meta = {
  id: 'bell_block',
  name: 'Bell Block',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'chime_switch', 'customizable_colorway'],
  sceneTags: ['gameplay', 'trigger', 'bell', 'block', 'chime', 'switch', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for stacking bonus pickups, lanterns, or small props',
    interior_socket: 'Acoustic felt well beneath the hanging bell for chime crystals or pickups',
    slot_1: 'Swinging bell rim anchor for chime shockwave or musical note VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_arcade',
      options: ['gilded_arcade', 'temple_bronze', 'arcane_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasCrownFinial: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ringAmount: {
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
      label: 'Gilded Arcade Bell Block',
      values: { colorway: 'gilded_arcade', accentColor: '', blockWidth: 0.96, hasCrownFinial: true, ringAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Temple Chime Block',
      values: { colorway: 'temple_bronze', accentColor: '', blockWidth: 0.76, hasCrownFinial: false, ringAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ringing Belfry Block',
      values: { colorway: 'gilded_arcade', accentColor: '#FF9E2C', blockWidth: 1.20, hasCrownFinial: true, ringAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Chime Trigger',
      values: { colorway: 'arcane_iron', accentColor: '#00E5FF', blockWidth: 1.00, hasCrownFinial: true, ringAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat-Top Shrine Block',
      values: { colorway: 'temple_bronze', accentColor: '#FF3B6B', blockWidth: 1.12, hasCrownFinial: false, ringAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'spring_bounce_pad',
    'lever_gate_switch',
    'checkpoint_beacon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_arcade', 'temple_bronze', 'arcane_iron'], 'gilded_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.76, 1.20, 0.96);
  const hasCrownFinial = options.hasCrownFinial !== undefined ? Boolean(options.hasCrownFinial) : true;
  const ringAmount = clamp(options.ringAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasCrownFinial, ringAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    gilded_arcade: { wood: '#9C6B3F', stone: '#6E7682', brass: '#E2B04A', iron: '#3A414A', cloth: '#C93B4B', rune: '#FF9E2C' },
    temple_bronze: { wood: '#704427', stone: '#7A828E', brass: '#C69244', iron: '#363A40', cloth: '#3B8C5A', rune: '#FF3B6B' },
    arcane_iron:   { wood: '#485060', stone: '#525964', brass: '#B8C4D0', iron: '#2A303B', cloth: '#2F6FD6', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_arcade;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockD = blockWidth * 0.88 * S;
  const footH = 0.042 * S;
  const plinthH = 0.175 * S;
  const plinthTopY = footH + plinthH;
  const bayH = 0.56 * S;
  const crownBotY = plinthTopY + bayH;
  const crownH = 0.13 * S;
  const capStepH = 0.052 * S;
  const crownTopY = crownBotY + crownH + capStepH;
  const pillarW = 0.115 * S;
  const pillarX = blockW * 0.5 - pillarW * 0.5 - 0.018 * S;
  const pillarZ = blockD * 0.5 - pillarW * 0.5 - 0.018 * S;
  const bayInnerW = Math.max(0.28 * S, pillarX * 2 - pillarW);
  const bayInnerD = Math.max(0.24 * S, pillarZ * 2 - pillarW);
  const rBell = Math.min(bayInnerW * 0.34, bayInnerD * 0.36, bayH * 0.30);
  const bellH = Math.min(bayH * 0.60, rBell * 2.15);
  const crossbarY = crownBotY - 0.052 * S;
  const leverY = plinthTopY + bayH * 0.42;
  const leverX = -(blockW * 0.5 + 0.018 * S);
  const leverZ = pillarZ * 0.32;
  const topStackY = hasCrownFinial ? crownTopY + 0.225 * S : crownTopY;

  const L = strictLayout({
    S, blockW, blockD, footH, plinthH, plinthTopY, bayH, crownBotY, crownH, capStepH, crownTopY,
    pillarW, pillarX, pillarZ, bayInnerW, bayInnerD, rBell, bellH, crossbarY,
    leverY, leverX, leverZ, topStackY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_bell_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_bell_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_bell_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : (0.18 + ringAmount * 0.55),
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18 + ringAmount * 0.55,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_arcade;
    const gHex = rHex(applied.accentColor, p.rune);
    const rAmt = clamp(applied.ringAmount, 0, 1, 0);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_stone) matByName.mat_bell_stone.color.set(p.stone);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_cloth) matByName.mat_bell_cloth.color.set(p.cloth);
    if (matByName.mat_bell_rune) {
      matByName.mat_bell_rune.color.set(gHex);
      setDayEmissive(matByName.mat_bell_rune, gHex, 0.18 + rAmt * 0.55);
      setNightEmissive(matByName.mat_bell_rune, gHex, 1.45);
    }
  });

  // 1. Base Plinth, Feet & Acoustic Felt Well
  const plinthGeo = makeRecessedPanel(L.blockW, L.plinthH, L.blockD, 0.095 * S, 0.042 * S, 0.016 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('bell_block_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wellPadGeo = makeRoundedBox(L.blockW - 0.22 * S, 0.024 * S, L.blockD - 0.22 * S, 0.008 * S, 2, smoothVal);
  const wellPad = markNamedPart(makeMesh('bell_acoustic_pad', wellPadGeo, matCloth));
  wellPad.position.set(0, L.plinthTopY - 0.030 * S, 0);
  animGroup.add(wellPad);
  wellPadGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.018 * S, 0.032 * S, L.blockD + 0.018 * S, 0.008 * S, 2, smoothVal));
  const plinthCollar = makeMesh('bell_plinth_trim', plinthCollarGeo, matBrass);
  plinthCollar.position.set(0, L.footH + 0.026 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH + 0.012 * S, 0.13 * S, 0.014 * S, 2, smoothVal, 0.92));
  const pillarGeo = makeRoundedBox(L.pillarW, L.bayH + 0.032 * S, L.pillarW, 0.018 * S, 2, smoothVal, 0.96);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.016 * S, 0.056 * S, L.pillarW + 0.016 * S, 0.010 * S, 2, 2.5));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bell_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.blockW * 0.5 - 0.085 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.blockD * 0.5 - 0.085 * S));
      animGroup.add(foot);

      const pillar = makeMesh(`bell_pillar_${tag}`, pillarGeo, matWood);
      pillar.position.set(sx * L.pillarX, L.plinthTopY + L.bayH * 0.5, sz * L.pillarZ);
      animGroup.add(pillar);

      for (const [bIdx, by] of [[1, L.plinthTopY + 0.032 * S], [2, L.crownBotY - 0.032 * S]]) {
        const brk = makeMesh(`bell_bracket_${tag}_${bIdx}`, bracketGeo, matBrass);
        brk.position.set(sx * L.pillarX, by, sz * L.pillarZ);
        animGroup.add(brk);
      }

      const rivet = makeMesh(`bell_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * L.pillarX, L.crownBotY - 0.032 * S, sz * (L.pillarZ + L.pillarW * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  pillarGeo.dispose();
  bracketGeo.dispose();

  // 2. Side Acoustic Resonator Panels (+X and -X) & Front/Back Arch Headers (+Z and -Z)
  const panelThick = L.pillarW - 0.028 * S;
  const sidePanelH = L.bayH * 0.78;
  const sidePanelD = L.bayInnerD + 0.036 * S;
  const chimeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.bayInnerD * 0.76, 0.005 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideGeo = makeRecessedPanel(panelThick, sidePanelH, sidePanelD, 0.032 * S, 0.022 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sidePanel = markNamedPart(makeMesh(`bell_side_panel_${sideTag}`, sideGeo, matWood));
    sidePanel.position.set(sx * L.pillarX, L.plinthTopY + L.bayH * 0.5, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();

    for (const [ci, cyOff] of [[1, -0.095 * S], [2, 0], [3, 0.095 * S]]) {
      const bar = makeMesh(`bell_chime_bar_${sideTag}_${ci}`, chimeBarGeo, matBrass);
      bar.position.set(sx * (L.pillarX + panelThick * 0.34), L.plinthTopY + L.bayH * 0.5 + cyOff, 0);
      animGroup.add(bar);
    }
  }
  chimeBarGeo.dispose();

  const archSpanW = L.bayInnerW + 0.048 * S;
  const archPts = [
    [-archSpanW * 0.5, 0],
    [archSpanW * 0.5, 0],
    [archSpanW * 0.5, -0.095 * S],
    [archSpanW * 0.34, -0.095 * S],
    [archSpanW * 0.18, -0.045 * S],
    [0, -0.032 * S],
    [-archSpanW * 0.18, -0.045 * S],
    [-archSpanW * 0.34, -0.095 * S],
    [-archSpanW * 0.5, -0.095 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.pillarW - 0.022 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.038 * S], [0.048 * S, 0.038 * S], [0.036 * S, -0.042 * S], [-0.036 * S, -0.042 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));

  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const arch = markNamedPart(makeMesh(`bell_arch_${faceTag}`, archGeo, matWood));
    arch.position.set(0, L.crownBotY + 0.008 * S, sz * L.pillarZ);
    animGroup.add(arch);

    const key = makeMesh(`bell_keystone_${faceTag}`, keystoneGeo, matBrass);
    key.position.set(0, L.crownBotY - 0.028 * S, sz * (L.pillarZ + (L.pillarW - 0.022 * S) * 0.5 + 0.008 * S));
    animGroup.add(key);

    const gem = markNamedPart(makeMesh(`bell_rune_gem_${faceTag}`, runeGemGeo, matRune, false));
    gem.position.set(0, L.crownBotY - 0.028 * S, sz * (L.pillarZ + (L.pillarW - 0.022 * S) * 0.5 + 0.024 * S));
    animGroup.add(gem);
  }
  archGeo.dispose();
  keystoneGeo.dispose();
  runeGemGeo.dispose();

  // 3. Top Crown Cap & Optional Resonator Finial (Structure Knob)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.032 * S, L.crownH, L.blockD + 0.032 * S, 0.018 * S, 2, smoothVal, 0.94));
  const crownMesh = markNamedPart(makeMesh('bell_block_crown', crownGeo, matStone));
  crownMesh.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const capStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.095 * S, L.capStepH + 0.010 * S, L.blockD - 0.095 * S, 0.014 * S, 2, smoothVal, 0.90));
  const capStep = makeMesh('bell_crown_step', capStepGeo, matBrass);
  capStep.position.set(0, L.crownBotY + L.crownH + (L.capStepH - 0.010 * S) * 0.5, 0);
  animGroup.add(capStep);
  capStepGeo.dispose();

  if (hasCrownFinial) {
    const rFinial = 0.088 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rFinial * 1.15, 0],
      [rFinial * 1.05, 0.032 * S],
      [rFinial * 0.68, 0.068 * S],
      [rFinial * 0.92, 0.115 * S],
      [rFinial * 0.52, 0.165 * S],
      [rFinial * 0.18, 0.215 * S],
      [0, 0.232 * S]
    ], 16));
    const finialMesh = markNamedPart(makeMesh('bell_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.crownTopY - 0.008 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const finialRingGeo = new THREE.TorusGeometry(rFinial * 0.78, 0.014 * S, 8, 18);
    const finialRing = makeMesh('bell_finial_glow_ring', finialRingGeo, matRune, false);
    finialRing.rotation.x = Math.PI / 2;
    finialRing.position.set(0, L.crownTopY + 0.072 * S, 0);
    animGroup.add(finialRing);
    finialRingGeo.dispose();

    const miniOrbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.025 * S], [0.038 * S, 0.056 * S], [0.020 * S, 0.082 * S], [0, 0.094 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const orb = makeMesh(`bell_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, miniOrbGeo, matBrass);
        orb.position.set(sx * (L.pillarX - 0.012 * S), L.crownBotY + L.crownH - 0.008 * S, sz * (L.pillarZ - 0.012 * S));
        animGroup.add(orb);
      }
    }
    miniOrbGeo.dispose();
  }

  // 4. Crossbar & Hero Swinging Bell (`bell_pivot` -> `bell_swing_offset` -> `clapper_pivot`)
  const rCrossbar = 0.022 * S;
  const crossbar = markNamedPart(makeStrutBetween(
    'bell_crossbar',
    [-L.pillarX, L.crossbarY, 0],
    [L.pillarX, L.crossbarY, 0],
    rCrossbar,
    matIron,
    { embed: 0.02 * S, radialSeg: 12, parent: animGroup }
  ));
  crossbar.castShadow = true;

  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.crossbarY, 0], {
    role: 'bell_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: ringAmount
  }));
  const bellSwingOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [-ringAmount * 0.34, 0, 0] });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBell * 1.15, 0.068 * S, 0.068 * S, 0.014 * S, 2, smoothVal));
  const yoke = markNamedPart(makeMesh('bell_yoke', yokeGeo, matWood));
  yoke.position.set(0, 0, 0);
  bellSwingOffset.add(yoke);
  yokeGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.082 * S, 0.082 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`bell_yoke_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * L.rBell * 0.36, 0, 0);
    bellSwingOffset.add(strap);
  }
  strapGeo.dispose();

  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBell * 0.24, 0],
    [L.rBell * 0.28, -L.bellH * 0.12],
    [L.rBell * 0.56, -L.bellH * 0.20],
    [L.rBell * 0.62, -L.bellH * 0.32],
    [L.rBell * 0.68, -L.bellH * 0.58],
    [L.rBell * 0.84, -L.bellH * 0.80],
    [L.rBell * 1.00, -L.bellH * 0.94],
    [L.rBell * 0.96, -L.bellH * 1.00],
    [L.rBell * 0.80, -L.bellH * 0.94],
    [L.rBell * 0.64, -L.bellH * 0.72],
    [L.rBell * 0.48, -L.bellH * 0.28],
    [0, -L.bellH * 0.22]
  ], 24));
  const bellMesh = markNamedPart(makeMesh('bell_body', bellGeo, matBrass));
  bellMesh.position.set(0, -0.024 * S, 0);
  bellSwingOffset.add(bellMesh);
  bellGeo.dispose();

  const bellBandGeo = new THREE.TorusGeometry(L.rBell * 0.88, 0.012 * S, 8, 24);
  const bellBand = makeMesh('bell_sound_band', bellBandGeo, matIron);
  bellBand.rotation.x = Math.PI / 2;
  bellBand.position.set(0, -0.024 * S - L.bellH * 0.84, 0);
  bellSwingOffset.add(bellBand);
  bellBandGeo.dispose();

  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellSwingOffset, [0, -0.024 * S - L.bellH * 0.24, 0], {
    role: 'clapper_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-18, 18] },
    defaultOpenRatio: ringAmount
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [-ringAmount * 0.22, 0, 0] });
  const clapperLen = L.bellH * 0.82;
  makeStrutBetween('bell_clapper_rod', [0, 0.012 * S, 0], [0, -clapperLen, 0], 0.011 * S, matIron, {
    radialSeg: 8, parent: clapperOffset
  });
  const rClapper = Math.max(0.028 * S, L.rBell * 0.22);
  const clapperBall = markNamedPart(makeMesh('bell_clapper_ball', new THREE.SphereGeometry(rClapper, 12, 10), matBrass));
  clapperBall.position.set(0, -clapperLen, 0);
  clapperOffset.add(clapperBall);

  // 5. Articulated Side Strike Lever (`lever_pivot`)
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.14 * S, 0.010 * S, 2, 2.6));
  const leverPlate = markNamedPart(makeMesh('lever_mount_plate', leverPlateGeo, matIron));
  leverPlate.position.set(-(L.pillarX + L.pillarW * 0.5 + 0.012 * S), L.leverY, L.leverZ);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 36] },
    defaultOpenRatio: ringAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_strike_offset', { rot: [-ringAmount * 0.68, 0, 0] });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.042 * S, -0.028 * S], [0.046 * S, 0], [0.038 * S, 0.028 * S], [0, 0.028 * S]
  ], 14));
  const leverHub = makeMesh('lever_hub', hubGeo, matBrass);
  leverHub.rotation.z = Math.PI / 2;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const leverLen = 0.23 * S;
  makeStrutBetween('lever_arm', [-0.018 * S, 0, 0], [-0.036 * S, leverLen, 0], [0.014 * S, 0.012 * S], matIron, {
    embed: 0.015 * S, radialSeg: 10, parent: leverOffset
  });
  const knobGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.038 * S, 12, 10));
  const leverKnob = markNamedPart(makeMesh('lever_knob', knobGeo, matCloth));
  leverKnob.position.set(-0.036 * S, leverLen + 0.018 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const knobRing = makeMesh('lever_knob_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16), matRune, false);
  knobRing.rotation.x = Math.PI / 2;
  knobRing.position.set(-0.036 * S, leverLen - 0.012 * S, 0);
  leverOffset.add(knobRing);

  // 6. Front & Rear Plinth Badge Decals (256x128 Crisp Bell Icon)
  const matBadgeDecal = makeCanvasDecal('mat_bell_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B04A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized Bell Silhouette
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.44, 20, Math.PI, 0);
    ctx2d.lineTo(w * 0.28 + 28, h * 0.72);
    ctx2d.lineTo(w * 0.28 - 28, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.78, 7, 0, Math.PI * 2);
    ctx2d.fill();
    // Crisp Label
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHIME', w * 0.46, h * 0.52, w * 0.44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('bell_front_badge', plinthMesh, matBadgeDecal, [0.28 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('bell_back_badge', plinthMesh, matBadgeDecal, [0.28 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY - 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', bellSwingOffset, [0, -0.024 * S - L.bellH * 0.92, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_bell_block_body',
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