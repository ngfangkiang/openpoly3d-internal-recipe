// Asset: dungeon_crushing_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Arcane dungeon crushing block trap with floor plinth, corner guide rods, articulated prismatic drop & trigger lever.
// Rig: hinge_mechanism (crusher_pivot prismatic_slide + lever_pivot rigid_pivot, zeroed rest pose, bottom-only alignment).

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
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'crushing_block', 'hazard', 'stone', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed impact pit and arcane trigger plate for floor hazards or bait loot',
    top_stack: 'Top center of the stone crushing block for stacking braziers, runes, or small props',
    slot_1: 'Trigger lever handle tip for status VFX or arcane lock indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_basalt',
      options: ['crypt_basalt', 'mossy_ruin', 'obsidian_forge']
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
    spikeStyle: {
      type: 'select',
      group: 'structure',
      default: 'iron_fangs',
      options: ['iron_fangs', 'heavy_studs', 'smooth_slab']
    },
    hasGuideFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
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
      label: 'Crypt Basalt Crusher',
      values: { colorway: 'crypt_basalt', accentColor: '', blockWidth: 1.15, spikeStyle: 'iron_fangs', hasGuideFrame: true, dropAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Slammed Ruin Monolith',
      values: { colorway: 'mossy_ruin', accentColor: '', blockWidth: 0.90, spikeStyle: 'smooth_slab', hasGuideFrame: false, dropAmount: 1.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Forge Press',
      values: { colorway: 'obsidian_forge', accentColor: '#FF5722', blockWidth: 1.50, spikeStyle: 'iron_fangs', hasGuideFrame: true, dropAmount: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Runic Crusher',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', blockWidth: 1.25, spikeStyle: 'heavy_studs', hasGuideFrame: true, dropAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Studded Temple Piston',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', blockWidth: 1.35, spikeStyle: 'heavy_studs', hasGuideFrame: false, dropAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_spike_pit_trap',
    'wall_mounted_torch',
    'dungeon_pressure_plate',
    'iron_dungeon_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_basalt', 'mossy_ruin', 'obsidian_forge'], 'crypt_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.90, 1.50, 1.15);
  const spikeStyle = pick(options.spikeStyle, ['iron_fangs', 'heavy_studs', 'smooth_slab'], 'iron_fangs');
  const hasGuideFrame = options.hasGuideFrame !== undefined ? Boolean(options.hasGuideFrame) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockWidth, spikeStyle, hasGuideFrame, dropAmount, nightMode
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
    crypt_basalt:   { stone: '#68707D', trim: '#848E9E', iron: '#343B44', brass: '#D4A24C', rune: '#FF9E2C' },
    mossy_ruin:     { stone: '#6D7A6E', trim: '#8B9988', iron: '#3E423D', brass: '#C79B46', rune: '#56E39F' },
    obsidian_forge: { stone: '#3E414C', trim: '#595F6E', iron: '#282C34', brass: '#E09F3E', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const blockW = blockWidth;
  const blockD = blockWidth * 0.92;
  const blockH = blockWidth * 1.04;
  const plinthH = 0.22;
  const plinthBorder = 0.18;
  const plinthW = blockW + 0.44;
  const plinthD = blockD + 0.44;
  const pitDepth = plinthH * 0.42;
  const pitFloorY = plinthH - pitDepth;
  const spikeLen = spikeStyle === 'iron_fangs' ? 0.16 : (spikeStyle === 'heavy_studs' ? 0.055 : 0.032);
  const maxDropY = 0.56;
  const blockSlamY = pitFloorY + 0.014 + spikeLen + blockH * 0.5;
  const blockRestY = blockSlamY + maxDropY;
  const currentBlockY = blockRestY - dropAmount * maxDropY;
  const frameTopY = blockRestY + blockH * 0.5 + 0.36;
  const rodX = blockW * 0.5 + 0.105;
  const rodZ = blockD * 0.5 + 0.105;
  const rRod = 0.026;
  const rRivet = 0.014;
  const rSpike = 0.048;
  const rPulley = 0.075;
  const gantryHalfW = plinthW * 0.5 - 0.075;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    blockW, blockD, blockH, plinthH, plinthBorder, plinthW, plinthD,
    pitDepth, pitFloorY, spikeLen, maxDropY, blockSlamY, blockRestY,
    currentBlockY, frameTopY, rodX, rodZ, rRod, rRivet, rSpike, rPulley,
    gantryHalfW, smoothness
  });

  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTriggerDecal = makeCanvasDecal('mat_trigger_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#252932';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const x1 = cx + Math.cos(a) * rOuter * 0.68;
      const y1 = cy + Math.sin(a) * rOuter * 0.68;
      const x2 = cx + Math.cos(a + Math.PI / 2) * rOuter * 0.68;
      const y2 = cy + Math.sin(a + Math.PI / 2) * rOuter * 0.68;
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSigilDecal = makeCanvasDecal('mat_block_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, 36);
    ctx2d.lineTo(w - 42, cy);
    ctx2d.lineTo(cx, h - 36);
    ctx2d.lineTo(42, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.38,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_basalt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(rColor);
      setDayEmissive(matByName.mat_rune_glow, rColor, 0.22);
      setNightEmissive(matByName.mat_rune_glow, rColor, 1.55);
    }
    if (matByName.mat_trigger_rune_decal) {
      setDayEmissive(matByName.mat_trigger_rune_decal, rColor, 0.16);
      setNightEmissive(matByName.mat_trigger_rune_decal, rColor, 1.25);
    }
    if (matByName.mat_block_sigil_decal) {
      setDayEmissive(matByName.mat_block_sigil_decal, rColor, 0.14);
      setNightEmissive(matByName.mat_block_sigil_decal, rColor, 1.15);
    }
  });

  // 1. Floor Plinth & Recessed Impact Pit
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.plinthBorder, L.pitDepth, 0.022, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const triggerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.62, 0.026, L.blockD * 0.62, 0.008, { segments: 2, smoothness: 2.4 }));
  const triggerPlate = markNamedPart(makeMesh('trigger_plate', triggerPlateGeo, matStoneTrim));
  triggerPlate.position.set(0, L.pitFloorY + 0.011, 0);
  animGroup.add(triggerPlate);
  triggerPlateGeo.dispose();

  const plateDecalSize = Math.min(L.blockW, L.blockD) * 0.52;
  mountSurfaceDecal('trigger_rune_decal', triggerPlate, matTriggerDecal, [plateDecalSize, plateDecalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Plinth corner bumpers, guide rod bases, and vertical guide rods
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.plinthH + 0.024, 0.16, 0.018, { segments: 2, smoothness: 2.3 }));
  const rodBaseGeo = makeLatheProfile([
    [0, 0], [0.058, 0], [0.062, 0.018], [0.048, 0.044], [0.036, 0.056], [0, 0.056]
  ], 12);
  const rodCapGeo = makeLatheProfile([
    [0, 0], [0.042, 0], [0.046, 0.022], [0.032, 0.052], [0.012, 0.068], [0, 0.072]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rodTopY = hasGuideFrame ? (L.frameTopY - 0.03) : (L.blockRestY + L.blockH * 0.44);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`plinth_bumper_${tag}`, bumperGeo, matStoneTrim);
      bumper.position.set(sx * (L.plinthW * 0.5 - 0.072), (L.plinthH + 0.024) * 0.5, sz * (L.plinthD * 0.5 - 0.072));
      animGroup.add(bumper);

      const rodBase = makeMesh(`guide_rod_base_${tag}`, rodBaseGeo, matIron);
      rodBase.position.set(sx * L.rodX, L.plinthH - 0.010, sz * L.rodZ);
      animGroup.add(rodBase);

      makeStrutBetween(
        `guide_rod_${tag}`,
        [sx * L.rodX, L.plinthH * 0.45, sz * L.rodZ],
        [sx * L.rodX, rodTopY, sz * L.rodZ],
        L.rRod,
        matIron,
        { embed: 0.02, radialSeg: 10, parent: animGroup }
      );

      if (!hasGuideFrame) {
        const cap = makeMesh(`guide_rod_cap_${tag}`, rodCapGeo, matBrass);
        cap.position.set(sx * L.rodX, rodTopY - 0.006, sz * L.rodZ);
        animGroup.add(cap);
      }

      const bolt = makeMesh(`plinth_bolt_${tag}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.072), L.plinthH + 0.026, sz * (L.plinthD * 0.5 - 0.072));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  rodBaseGeo.dispose();
  rodCapGeo.dispose();

  // 2. Side Trigger Lever Mechanism (Zeroed Rest Pose + Interactive Affordance)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.15, 0.18, 0.014, { segments: 2, smoothness: 2.3 }));
  const leverHousing = markNamedPart(makeMesh('trigger_lever_housing', leverHousingGeo, matIron));
  leverHousing.position.set(-L.plinthW * 0.5 - 0.028, L.plinthH * 0.62, 0.16);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.plinthW * 0.5 - 0.058, L.plinthH * 0.72, 0.16], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: dropAmount
  }));
  const leverTiltRad = (-0.52) + dropAmount * 1.04;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverTiltRad, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.052, 10);
  const leverHub = makeMesh('trigger_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('trigger_lever_arm', [0, 0, 0], [0, 0.30, 0], [0.016, 0.013], matIron, {
    embed: 0.015, radialSeg: 8, parent: leverOffset
  });
  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.026, 0.008], [0.036, 0.032], [0.030, 0.062], [0.016, 0.074], [0, 0.078]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('trigger_lever_grip', leverGripGeo, matRune, false));
  leverGrip.position.set(0, 0.285, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 3. Articulated Crushing Block Assembly (Prismatic Slide along -Y)
  const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_pivot', animGroup, [0, L.blockRestY, 0], {
    role: 'crusher_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.maxDropY, 0] },
    slideAxis: [0, -1, 0],
    defaultOpenRatio: dropAmount
  }));
  const crusherOffset = makeOffsetGroup(crusherPivot, 'crusher_drop_offset', {
    rot: [0, 0, 0],
    pos: [0, -dropAmount * L.maxDropY, 0]
  });

  // Primary Monolith Stone Body
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.062, {
    segments: 2, smoothness: L.smoothness, taper: 0.94
  }));
  const bodyMesh = markNamedPart(makeMesh('crusher_stone_body', bodyGeo, matStone));
  crusherOffset.add(bodyMesh);
  bodyGeo.dispose();

  // Stepped Top Stone Cap (Inset for Zero Z-Fighting & Top-Down Polish)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.80, 0.075, L.blockD * 0.78, 0.022, {
    segments: 2, smoothness: 2.3, taper: 0.90
  }));
  const topCap = markNamedPart(makeMesh('crusher_top_cap', topCapGeo, matStoneTrim));
  topCap.position.set(0, L.blockH * 0.5 + 0.022, 0);
  crusherOffset.add(topCap);
  topCapGeo.dispose();

  // Iron Corner Armor Guards, Upper/Lower Cinch Bands & Guide-Rod Bushings
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.blockH * 0.94, 0.095, 0.016, { segments: 2, smoothness: 2.4 }));
  const bushingGeo = makeLatheProfile([
    [0, -0.085], [0.052, -0.085], [0.058, -0.068], [0.054, 0.068], [0.052, 0.085], [0, 0.085]
  ], 12);
  const collarArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.082, 0.14, 0.014, { segments: 1, smoothness: 2.4 }));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`block_corner_guard_${tag}`, cornerGuardGeo, matIron);
      guard.position.set(sx * (L.blockW * 0.5 - 0.032), 0, sz * (L.blockD * 0.5 - 0.032));
      crusherOffset.add(guard);

      // Sliding collar bushing wrapping around each vertical guide rod
      const bushing = makeMesh(`block_guide_bushing_${tag}`, bushingGeo, matIron);
      bushing.position.set(sx * L.rodX, 0.04, sz * L.rodZ);
      crusherOffset.add(bushing);

      const collarArm = makeMesh(`block_collar_arm_${tag}`, collarArmGeo, matIron);
      collarArm.position.set(sx * (L.blockW * 0.5 + 0.042), 0.04, sz * (L.blockD * 0.5 + 0.042));
      crusherOffset.add(collarArm);

      const bushingRivet = makeMesh(`block_bushing_rivet_${tag}`, rivetGeo, matBrass);
      bushingRivet.position.set(sx * (L.rodX + 0.048), 0.04, sz * (L.rodZ + 0.048));
      crusherOffset.add(bushingRivet);
    }
  }
  cornerGuardGeo.dispose();
  bushingGeo.dispose();
  collarArmGeo.dispose();

  // Horizontal Forged-Iron Cinch Bands (Upper & Lower)
  const bandYList = [L.blockH * 0.34, -L.blockH * 0.34];
  for (const [bIdx, by] of bandYList.entries()) {
    const scaleBand = by > 0 ? 0.96 : 1.00;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * scaleBand + 0.045, 0.068, L.blockD * scaleBand + 0.045, 0.014, {
      segments: 1, smoothness: 2.5
    }));
    const band = makeMesh(`block_iron_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    crusherOffset.add(band);
    bandGeo.dispose();
  }

  // Front (+Z) Sculpted Guardian Face (Iconic Dungeon Trap Silhouette)
  const frontZ = L.blockD * 0.5;
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.blockW * 0.34, 0.065],
    [0, -0.025],
    [L.blockW * 0.34, 0.065],
    [L.blockW * 0.31, -0.045],
    [0, -0.105],
    [-L.blockW * 0.31, -0.045]
  ], 0.085, 0.014, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 }));
  const browMesh = markNamedPart(makeMesh('block_face_brow', browGeo, matStoneTrim));
  browMesh.position.set(0, L.blockH * 0.16, frontZ + 0.012);
  crusherOffset.add(browMesh);
  browGeo.dispose();

  const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, 0.055, 0.016, { segments: 2, smoothness: 2.3 }));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const socket = makeMesh(`block_eye_socket_${side}`, eyeSocketGeo, matIron);
    socket.position.set(sx * L.blockW * 0.20, L.blockH * 0.045, frontZ + 0.008);
    socket.rotation.z = -sx * 0.18;
    crusherOffset.add(socket);

    const eyeGem = makeMesh(`block_eye_glow_${side}`, eyeGemGeo, matRune, false);
    eyeGem.position.set(sx * L.blockW * 0.20, L.blockH * 0.045, frontZ + 0.032);
    eyeGem.scale.set(1.25, 0.78, 0.65);
    eyeGem.rotation.z = -sx * 0.18;
    crusherOffset.add(eyeGem);
  }
  eyeSocketGeo.dispose();
  eyeGemGeo.dispose();

  // Grimacing Jaw Recess & Chiseled Teeth
  const jawFrameGeo = makeRecessedPanel(L.blockW * 0.56, L.blockH * 0.20, 0.072, 0.036, 0.046, 0.010, { upAxis: '+z' });
  const jawFrame = markNamedPart(makeMesh('block_face_jaw', jawFrameGeo, matStoneTrim));
  jawFrame.position.set(0, -L.blockH * 0.17, frontZ + 0.014);
  crusherOffset.add(jawFrame);
  jawFrameGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.064, 0.042, 0.010, { segments: 1, smoothness: 2.4 }));
  for (const [ti, tx] of [-0.18, -0.06, 0.06, 0.18].entries()) {
    const tooth = makeMesh(`block_jaw_tooth_${ti + 1}`, toothGeo, matStone);
    tooth.position.set(tx * L.blockW, -L.blockH * 0.155 + (ti % 2 === 0 ? 0.012 : -0.012), frontZ + 0.022);
    tooth.rotation.z = (rand() - 0.5) * 0.08;
    crusherOffset.add(tooth);
  }
  toothGeo.dispose();

  // Forehead Arcane Sigil Decal (+Z)
  mountSurfaceDecal('block_forehead_sigil', bodyMesh, matSigilDecal, [0.22, 0.22], {
    face: '+z',
    offsetUV: [0, L.blockH * 0.30],
    surfaceOffset: 0.0045,
    parent: crusherOffset
  });

  // Back (-Z) 3/4 Polish: Iron Inspection Hatch, Diagonal X-Straps & Rear Rune Seal
  const rearHatchGeo = makeRecessedPanel(L.blockW * 0.58, L.blockH * 0.52, 0.065, 0.048, 0.038, 0.010, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('block_rear_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, 0, -L.blockD * 0.5 - 0.008);
  crusherOffset.add(rearHatch);
  rearHatchGeo.dispose();

  makeStrutBetween(
    'block_rear_brace_1',
    [-L.blockW * 0.24, -L.blockH * 0.20, -L.blockD * 0.5 - 0.012],
    [L.blockW * 0.24, L.blockH * 0.20, -L.blockD * 0.5 - 0.012],
    0.018, matBrass, { embed: 0.012, radialSeg: 8, parent: crusherOffset }
  );
  makeStrutBetween(
    'block_rear_brace_2',
    [L.blockW * 0.24, -L.blockH * 0.20, -L.blockD * 0.5 - 0.012],
    [-L.blockW * 0.24, L.blockH * 0.20, -L.blockD * 0.5 - 0.012],
    0.018, matBrass, { embed: 0.012, radialSeg: 8, parent: crusherOffset }
  );
  mountSurfaceDecal('block_rear_sigil', bodyMesh, matSigilDecal, [0.20, 0.20], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: crusherOffset
  });

  // Side (±X) Relief Wear Plates & Brass Rivets
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.blockH * 0.44, L.blockD * 0.48, 0.012, { segments: 1, smoothness: 2.3 }));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`block_side_plate_${side}`, sidePlateGeo, matStoneTrim);
    plate.position.set(sx * (L.blockW * 0.5 + 0.006), 0, 0);
    crusherOffset.add(plate);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`block_side_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.blockW * 0.5 + 0.026), 0, sz * L.blockD * 0.18);
      crusherOffset.add(rv);
    }
  }
  sidePlateGeo.dispose();

  // Top Lifting Rings / Hoist Shackles
  const ringGeo = new THREE.TorusGeometry(0.056, 0.014, 8, 14);
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.048, 0.088, 0.010, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const mnt = makeMesh(`block_hoist_mount_${side}`, ringMountGeo, matIron);
    mnt.position.set(sx * L.blockW * 0.28, L.blockH * 0.5 + 0.058, 0);
    crusherOffset.add(mnt);

    const ring = makeMesh(`block_hoist_ring_${side}`, ringGeo, matBrass);
    ring.position.set(sx * L.blockW * 0.28, L.blockH * 0.5 + 0.115, 0);
    crusherOffset.add(ring);
  }
  ringGeo.dispose();
  ringMountGeo.dispose();

  // Structure Knob: Bottom Crushing Spikes / Heavy Studs / Smooth Impact Slab
  const bottomY = -L.blockH * 0.5;
  if (spikeStyle === 'iron_fangs') {
    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSpike, L.spikeLen, 4)));
    let sIdx = 0;
    for (const gx of [-1, 0, 1]) {
      for (const gz of [-1, 0, 1]) {
        sIdx++;
        const fang = makeMesh(`crusher_spike_${sIdx}`, fangGeo, matIron);
        fang.position.set(gx * L.blockW * 0.29, bottomY - L.spikeLen * 0.44, gz * L.blockD * 0.28);
        fang.rotation.x = Math.PI;
        fang.rotation.y = Math.PI * 0.25 + (rand() - 0.5) * 0.12;
        crusherOffset.add(fang);
      }
    }
    // 4 Perimeter Brow/Flank Spikes for Iconic Silhouette
    const flankFangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036, 0.11, 4)));
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const fFang = makeMesh(`crusher_flank_spike_${side}`, flankFangGeo, matIron);
      fFang.position.set(sx * (L.blockW * 0.5 + 0.042), L.blockH * 0.24, 0);
      fFang.rotation.z = -sx * Math.PI * 0.5;
      crusherOffset.add(fFang);
    }
    fangGeo.dispose();
    flankFangGeo.dispose();
  } else if (spikeStyle === 'heavy_studs') {
    const studGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.054, -0.022], [0.038, -0.048], [0.014, -L.spikeLen], [0, -L.spikeLen]
    ], 10);
    let stIdx = 0;
    for (const gx of [-1, 0, 1]) {
      for (const gz of [-1, 0, 1]) {
        stIdx++;
        const stud = makeMesh(`crusher_stud_${stIdx}`, studGeo, matBrass);
        stud.position.set(gx * L.blockW * 0.29, bottomY + 0.008, gz * L.blockD * 0.28);
        crusherOffset.add(stud);
      }
    }
    studGeo.dispose();
  } else {
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.88, L.spikeLen + 0.024, L.blockD * 0.86, 0.012, {
      segments: 2, smoothness: 2.4
    }));
    const slab = markNamedPart(makeMesh('crusher_impact_slab', slabGeo, matIron));
    slab.position.set(0, bottomY - L.spikeLen * 0.42, 0);
    crusherOffset.add(slab);
    slabGeo.dispose();
  }

  // 4. Structure Knob: Overhead Forged-Iron Guide Gantry & Hoist Chains
  if (hasGuideFrame) {
    const pillarH = L.frameTopY - L.plinthH * 0.5;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, pillarH, 0.14, 0.016, { segments: 2, smoothness: 2.4 }));
    const pulleyGeo = makeLatheProfile([
      [0, -0.042], [L.rPulley, -0.042], [L.rPulley, -0.024], [L.rPulley * 0.72, -0.014],
      [L.rPulley * 0.72, 0.014], [L.rPulley, 0.024], [L.rPulley, 0.042], [0, 0.042]
    ], 14);
    const chainTopY = L.frameTopY - 0.10;
    const chainBotY = L.currentBlockY + L.blockH * 0.5 + 0.115;

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const pillar = markNamedPart(makeMesh(`gantry_pillar_${side}`, pillarGeo, matIron));
      pillar.position.set(sx * L.gantryHalfW, L.plinthH * 0.5 + pillarH * 0.5, 0);
      animGroup.add(pillar);

      // Diagonal top gusset brace
      makeStrutBetween(
        `gantry_gusset_${side}`,
        [sx * (L.gantryHalfW - 0.02), L.frameTopY - 0.30, 0],
        [sx * (L.gantryHalfW - 0.28), L.frameTopY - 0.02, 0],
        0.024, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
      );

      // Grooved overhead pulley drum & brass hub
      const pulley = makeMesh(`gantry_pulley_${side}`, pulleyGeo, matIron);
      pulley.position.set(sx * L.blockW * 0.28, chainTopY, 0);
      pulley.rotation.z = Math.PI * 0.5;
      animGroup.add(pulley);

      const hub = makeMesh(`gantry_pulley_hub_${side}`, rivetGeo, matBrass);
      hub.position.set(sx * L.blockW * 0.28, chainTopY, 0.046);
      animGroup.add(hub);

      // Taut vertical hoist chain from pulley down to crushing block shackle
      makeStrutBetween(
        `hoist_chain_${side}`,
        [sx * L.blockW * 0.28, chainTopY, 0],
        [sx * L.blockW * 0.28, chainBotY, 0],
        0.018, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup }
      );

      // Decorative chain link collars along the hoist span
      const chainSpan = Math.max(0.08, chainTopY - chainBotY);
      const linkCount = Math.max(2, Math.min(6, Math.round(chainSpan / 0.12)));
      const linkGeo = new THREE.TorusGeometry(0.026, 0.008, 6, 10);
      for (let li = 1; li < linkCount; li++) {
        const ly = chainBotY + (chainSpan * li) / linkCount;
        const link = makeMesh(`hoist_link_${side}_${li}`, linkGeo, matBrass);
        link.position.set(sx * L.blockW * 0.28, ly, 0);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }
      linkGeo.dispose();
    }
    pillarGeo.dispose();
    pulleyGeo.dispose();

    // Overhead Iron Crossbeam Yoke & Keystone Crest
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryHalfW * 2 + 0.18, 0.14, 0.20, 0.020, { segments: 2, smoothness: 2.35 }));
    const beam = markNamedPart(makeMesh('gantry_crossbeam', beamGeo, matIron));
    beam.position.set(0, L.frameTopY, 0);
    animGroup.add(beam);
    beamGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14, 0.11], [0.14, 0.11], [0.09, -0.09], [-0.09, -0.09]
    ], 0.075, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('gantry_keystone', keystoneGeo, matStoneTrim));
    keystone.position.set(0, L.frameTopY + 0.02, 0.088);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keystoneGem = makeMesh('gantry_keystone_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0))), matRune, false);
    keystoneGem.position.set(0, L.frameTopY + 0.02, 0.132);
    animGroup.add(keystoneGem);
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.035, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', crusherOffset, [0, L.blockH * 0.5 + 0.062, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, 0.36, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crusherOffset, {
    name: 'col_crusher_block',
    type: 'box',
    parentNode: crusherOffset,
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