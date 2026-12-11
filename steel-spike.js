// Asset: steel_spike | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted floor-mounted steel spike trap with recessed armored grate, prismatic spike carriage, and side arming lever.

export const meta = {
  id: 'steel_spike',
  name: 'Steel Spike',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['trap', 'spike', 'steel', 'dungeon', 'hazard', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the central steel spike for impact or status VFX',
    interior_socket: 'Center of the recessed floor grate pit for hazard aura VFX',
    slot_1: 'Grip tip of the side arming lever for interaction prompts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_steel',
      options: ['forged_steel', 'obsidian_crypt', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spikeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.35,
      max: 0.85,
      step: 0.05
    },
    spikePattern: {
      type: 'select',
      group: 'structure',
      default: 'cluster_5',
      options: ['cluster_5', 'grid_9', 'hero_monolith']
    },
    hasCornerGuards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      label: 'Forged 5-Spike Trap',
      values: { colorway: 'forged_steel', accentColor: '', spikeHeight: 0.58, spikePattern: 'cluster_5', hasCornerGuards: true, triggered: 0.8, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Spike',
      values: { colorway: 'forged_steel', accentColor: '', spikeHeight: 0.35, spikePattern: 'hero_monolith', hasCornerGuards: false, triggered: 0.5, nightMode: false }
    },
    grand_max: {
      label: 'Industrial 9-Spike Array',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', spikeHeight: 0.85, spikePattern: 'grid_9', hasCornerGuards: true, triggered: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Crypt Night Trap',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', spikeHeight: 0.65, spikePattern: 'cluster_5', hasCornerGuards: true, triggered: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Obsidian Impale Monolith',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF3B6B', spikeHeight: 0.75, spikePattern: 'hero_monolith', hasCornerGuards: true, triggered: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'stone_pressure_plate',
    'wall_dart_dispenser',
    'iron_bear_trap',
    'floor_lever_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_steel', 'obsidian_crypt', 'hazard_industrial'], 'forged_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spikeHeight = clamp(options.spikeHeight, 0.35, 0.85, 0.58);
  const spikePattern = pick(options.spikePattern, ['cluster_5', 'grid_9', 'hero_monolith'], 'cluster_5');
  const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spikeHeight, spikePattern, hasCornerGuards, triggered, nightMode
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
    forged_steel:      { stone: '#68707C', iron: '#3A414C', steel: '#BCC8D4', brass: '#D4A24C', grip: '#C93B4B', core: '#FF9E2C' },
    obsidian_crypt:    { stone: '#464A57', iron: '#2A2F3A', steel: '#9AA8BA', brass: '#B89352', grip: '#8B3A62', core: '#00E5FF' },
    hazard_industrial: { stone: '#5B6068', iron: '#343A42', steel: '#C5CFD8', brass: '#E2A93B', grip: '#D9483B', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_steel;
  const coreHex = resolveHex(accentColor, pal.core);

  const baseW = 0.96;
  const baseD = 0.96;
  const plinthH = 0.14;
  const deckW = 0.84;
  const deckD = 0.84;
  const deckH = 0.09;
  const deckOverlap = 0.012;
  const deckCenterY = plinthH + deckH * 0.5 - deckOverlap;
  const deckTopY = plinthH + deckH - deckOverlap;
  const recessDepth = deckH * 0.68;
  const pitFloorY = deckTopY - recessDepth;
  const spikesPivotY = 0.045;
  const slideStroke = 0.115;
  const carriageLocalY = 0.014;
  const spikeBaseLocalY = 0.022;
  const spikeTotalLen = spikeHeight + (deckTopY - (spikesPivotY + slideStroke + spikeBaseLocalY));
  const leverBoxX = baseW * 0.5 + 0.036;
  const leverBoxY = plinthH * 0.62;
  const leverBoxZ = 0.08;
  const leverHingeY = leverBoxY + 0.042;
  const L = strictLayout({
    baseW, baseD, plinthH, deckW, deckD, deckH, deckOverlap,
    deckCenterY, deckTopY, recessDepth, pitFloorY,
    spikesPivotY, slideStroke, carriageLocalY, spikeBaseLocalY,
    spikeHeight, spikeTotalLen,
    leverBoxX, leverBoxY, leverBoxZ, leverHingeY
  });

  const matStone = makeMat('mat_spike_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_spike_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_spike_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_spike_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_spike_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.56,
    metalness: 0.06,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matCore = makeMat('mat_spike_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_steel;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_spike_plinth) matByName.mat_spike_plinth.color.set(p.stone);
    if (matByName.mat_spike_iron) matByName.mat_spike_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_spike_brass) matByName.mat_spike_brass.color.set(p.brass);
    if (matByName.mat_spike_grip) matByName.mat_spike_grip.color.set(p.grip);
    if (matByName.mat_spike_core) {
      matByName.mat_spike_core.color.set(cHex);
      setDayEmissive(matByName.mat_spike_core, cHex, 0.22);
      setNightEmissive(matByName.mat_spike_core, cHex, 1.45);
    }
  });

  // Primary Mass: Tapered stone plinth & recessed armored floor deck
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.024, 2, roleProfile.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('spike_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.082, L.recessDepth, 0.015, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('spike_armored_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const pitPlateGeo = makeRoundedBox(L.deckW - 0.19, 0.022, L.deckD - 0.19, 0.006, 1, 2.5);
  const pitPlate = makeMesh('spike_pit_liner', pitPlateGeo, matStone);
  pitPlate.position.set(0, L.pitFloorY + 0.008, 0);
  animGroup.add(pitPlate);
  pitPlateGeo.dispose();

  // Compute spike layout coordinates by pattern
  const spikeSpecs = [];
  if (spikePattern === 'hero_monolith') {
    spikeSpecs.push({ tag: 'center', x: 0, z: 0, hMul: 1.06, rMul: 1.72, sides: 6 });
  } else if (spikePattern === 'grid_9') {
    const step = 0.21;
    let idx = 1;
    for (const gx of [-1, 0, 1]) {
      for (const gz of [-1, 0, 1]) {
        const isCenter = gx === 0 && gz === 0;
        const isCorner = gx !== 0 && gz !== 0;
        spikeSpecs.push({
          tag: `g${idx++}`,
          x: gx * step,
          z: gz * step,
          hMul: isCenter ? 1.0 : (isCorner ? 0.74 : 0.86),
          rMul: isCenter ? 1.08 : (isCorner ? 0.82 : 0.92),
          sides: 4
        });
      }
    }
  } else {
    spikeSpecs.push({ tag: 'center', x: 0, z: 0, hMul: 1.0, rMul: 1.18, sides: 6 });
    const dOff = 0.21;
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
      spikeSpecs.push({ tag, x: sx * dOff, z: sz * dOff, hMul: 0.78, rMul: 0.90, sides: 4 });
    }
  }

  // Stationary floor aperture collars seated on the pit liner
  for (const sp of spikeSpecs) {
    const rCollarOuter = 0.068 * sp.rMul;
    const rCollarInner = 0.048 * sp.rMul;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0],
      [rCollarOuter, 0.0],
      [rCollarOuter * 0.96, 0.022],
      [rCollarInner * 1.18, 0.036],
      [rCollarInner, 0.036],
      [0, 0.032]
    ], 10));
    const collarMesh = makeMesh(`spike_collar_${sp.tag}`, collarGeo, matIron);
    collarMesh.position.set(sp.x, L.pitFloorY + 0.012, sp.z);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ringTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0],
      [rCollarOuter * 0.86, 0.0],
      [rCollarOuter * 0.82, 0.012],
      [0, 0.012]
    ], 10));
    const ringTrim = makeMesh(`spike_collar_ring_${sp.tag}`, ringTrimGeo, matBrass);
    ringTrim.position.set(sp.x, L.pitFloorY + 0.038, sp.z);
    animGroup.add(ringTrim);
    ringTrimGeo.dispose();
  }

  // Prismatic Kinetic Assembly: Spikes Carriage Pivot
  const spikesPivot = markNamedPart(mountPivotAtLocal('spikes_pivot', animGroup, [0, L.spikesPivotY, 0], {
    role: 'spike_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.slideStroke] },
    defaultOpenRatio: triggered
  }));
  const spikesOffset = makeOffsetGroup(spikesPivot, 'spikes_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, triggered * L.slideStroke, 0]
  });

  const carriageGeo = makeRoundedBox(L.deckW - 0.22, 0.026, L.deckD - 0.22, 0.008, 1, 2.8);
  const carriageMesh = markNamedPart(makeMesh('spike_carriage_plate', carriageGeo, matIron));
  carriageMesh.position.set(0, L.carriageLocalY, 0);
  spikesOffset.add(carriageMesh);
  carriageGeo.dispose();

  for (const sp of spikeSpecs) {
    const spLen = L.spikeTotalLen * sp.hMul;
    const rBase = 0.044 * sp.rMul;
    const rMid = 0.028 * sp.rMul;
    const rNeck = 0.011 * sp.rMul;
    const spikeRaw = makeLatheProfile([
      [0, 0.0],
      [rBase * 1.12, 0.0],
      [rBase * 1.12, 0.024],
      [rBase * 0.94, 0.042],
      [rBase * 0.88, spLen * 0.22],
      [rMid, spLen * 0.62],
      [rNeck, spLen * 0.88],
      [0, spLen]
    ], sp.sides);
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(spikeRaw));
    const spikeMesh = markNamedPart(makeMesh(`steel_spike_${sp.tag}`, spikeGeo, matSteel));
    spikeMesh.position.set(sp.x, L.spikeBaseLocalY, sp.z);
    spikeMesh.rotation.y = sp.sides === 4 ? Math.PI * 0.25 : 0;
    spikesOffset.add(spikeMesh);
    spikeGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0],
      [rBase * 1.24, 0.0],
      [rBase * 1.18, 0.018],
      [rBase * 0.98, 0.032],
      [0, 0.032]
    ], sp.sides * 2));
    const flangeMesh = makeMesh(`spike_root_flange_${sp.tag}`, flangeGeo, matIron);
    flangeMesh.position.set(sp.x, L.spikeBaseLocalY - 0.004, sp.z);
    spikesOffset.add(flangeMesh);
    flangeGeo.dispose();
  }

  // Hero Monolith extra forged buttress fins for strong silhouette
  if (spikePattern === 'hero_monolith') {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.0, 0.0], [0.11, 0.0], [0.06, 0.14], [0.0, 0.24]],
      0.024, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
    ));
    for (let fi = 0; fi < 4; fi++) {
      const ang = fi * (Math.PI * 0.5) + Math.PI * 0.25;
      const fin = makeMesh(`monolith_buttress_${fi + 1}`, finGeo, matIron);
      fin.position.set(Math.cos(ang) * 0.038, L.spikeBaseLocalY + 0.018, Math.sin(ang) * 0.038);
      fin.rotation.y = -ang;
      spikesOffset.add(fin);
    }
    finGeo.dispose();
  }

  // Side Arming Lever Housing & Hinged Kinetic Lever
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.12, 0.18, 0.014, 1, 2.8));
  const leverBox = markNamedPart(makeMesh('spike_lever_housing', leverBoxGeo, matIron));
  leverBox.position.set(L.leverBoxX, L.leverBoxY, L.leverBoxZ);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverBoxX, L.leverHingeY, L.leverBoxZ], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(triggered - 0.5) * 1.15, 0, 0]
  });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026], [0.032, -0.026], [0.036, 0.0], [0.032, 0.026], [0, 0.026]
  ], 10));
  const leverHub = makeMesh('lever_trunnion_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.22, 0.024, 0.006, 1, 2.6));
  const leverShaft = makeMesh('lever_arm_shaft', leverShaftGeo, matSteel);
  leverShaft.position.set(0, 0.11, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0], [0.022, 0.0], [0.030, 0.036], [0.028, 0.072], [0.016, 0.090], [0, 0.094]
  ], 12));
  const leverGrip = markNamedPart(makeMesh('lever_grip_handle', leverGripGeo, matGrip));
  leverGrip.position.set(0, 0.205, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Energy Core Trigger Indicator Bar (Front Threshold)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckTopY + 0.004, L.deckD * 0.5 - 0.040], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.026, 0.044, 0.006, 1, 2.8));
  const coreBezel = makeMesh('trigger_core_bezel', coreBezelGeo, matBrass);
  coreBezel.position.set(0, 0.008, 0);
  corePivot.add(coreBezel);
  coreBezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18, 0.020, 0.024, 0.005, 1, 2.4)));
  const coreGem = markNamedPart(makeMesh('trigger_core_crystal', coreGemGeo, matCore, false));
  coreGem.position.set(0, 0.018, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Optional Corner Armor Guards, Bracing Struts & Anchor Bolts
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0], [0.022, 0.0], [0.022, 0.018], [0.015, 0.026], [0, 0.026]
  ], 6));

  if (hasCornerGuards) {
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.plinthH + 0.036, 0.13, 0.018, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const gx = sx * (L.baseW * 0.5 - 0.044);
        const gz = sz * (L.baseD * 0.5 - 0.044);
        const guard = makeMesh(`corner_guard_${tag}`, guardGeo, matIron);
        guard.position.set(gx, (L.plinthH + 0.036) * 0.5, gz);
        animGroup.add(guard);

        const capBolt = makeMesh(`corner_cap_bolt_${tag}`, boltGeo, matBrass);
        capBolt.position.set(gx, L.plinthH + 0.034, gz);
        animGroup.add(capBolt);

        const rivet = makeMesh(`corner_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(gx + sx * 0.056, L.plinthH * 0.72, gz + sz * 0.060);
        animGroup.add(rivet);

        makeStrutBetween(
          `corner_brace_${tag}`,
          [gx, L.plinthH + 0.018, gz],
          [sx * (L.deckW * 0.5 - 0.02), L.deckTopY - 0.018, sz * (L.deckD * 0.5 - 0.02)],
          0.015,
          matSteel,
          { embed: 0.016, radialSeg: 8, parent: animGroup }
        );
      }
    }
    guardGeo.dispose();
  } else {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bolt = makeMesh(`deck_anchor_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.deckW * 0.5 - 0.042), L.deckTopY - 0.002, sz * (L.deckD * 0.5 - 0.042));
        animGroup.add(bolt);
      }
    }
  }
  rivetGeo.dispose();
  boltGeo.dispose();

  // Front & Rear Nameplates + Surface Decals (4-view polish)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.072, 0.022, 0.006, 1, 2.8));
  const frontPlate = makeMesh('spike_front_plate', plateGeo, matIron);
  frontPlate.position.set(0, L.plinthH * 0.52, L.baseD * 0.5 * 0.96 + 0.006);
  animGroup.add(frontPlate);

  const rearPlate = makeMesh('spike_rear_plate', plateGeo, matIron);
  rearPlate.position.set(0, L.plinthH * 0.52, -(L.baseD * 0.5 * 0.96 + 0.006));
  animGroup.add(rearPlate);
  plateGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_spike_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E2A93B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x + 16 - h * 0.5, h);
      ctx2d.lineTo(x - h * 0.5, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(36, 18, w - 72, h - 36);
    ctx2d.strokeStyle = '#E2A93B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 18, w - 72, h - 36);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.5 + 2, w - 96);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('spike_front_decal', frontPlate, matFrontDecal, [0.28, 0.056], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_spike_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A96A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C5CFD8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-IV', w * 0.5, h * 0.5 + 2, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('spike_rear_decal', rearPlate, matRearDecal, [0.28, 0.056], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Hardware Interface Sockets & Analytical Colliders
  const centerMul = spikePattern === 'hero_monolith' ? 1.06 : 1.0;
  addSocket('top_stack', spikesOffset, [0, L.spikeBaseLocalY + L.spikeTotalLen * centerMul, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.03, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0, 0.295, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, deckMesh, leverBox], {
    name: 'col_spike_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spikesOffset, {
    name: 'col_spike_cluster',
    type: 'box',
    parentNode: spikesOffset,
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