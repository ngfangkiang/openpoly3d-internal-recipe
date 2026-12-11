// Asset: dungeon_pressure_plate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide + trip lever + core_pivot)
// Stylized arcane dungeon floor trigger with recessed spring well, rune decal, and mechanical ratchet.

export const meta = {
  id: 'dungeon_pressure_plate',
  name: 'Dungeon Pressure Plate',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'pressure_trigger', 'trap_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pressure_plate', 'trigger', 'rune', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of movable pressure slab for placing weights, crates, or trigger VFX',
    interior_socket: 'Recessed mechanical well beneath the slab for arcane burst or trap status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_slate',
      options: ['ancient_slate', 'obsidian_forge', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateSize: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCornerSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Ancient Slate Plate',
      values: { colorway: 'ancient_slate', accentColor: '', plateSize: 1.00, hasCornerSpikes: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Trigger',
      values: { colorway: 'obsidian_forge', accentColor: '', plateSize: 0.75, hasCornerSpikes: false, pressAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Trap',
      values: { colorway: 'obsidian_forge', accentColor: '', plateSize: 1.35, hasCornerSpikes: true, pressAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Arcane Plate',
      values: { colorway: 'ancient_slate', accentColor: '#00E5FF', plateSize: 1.05, hasCornerSpikes: true, pressAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Ruin Pad',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', plateSize: 1.15, hasCornerSpikes: false, pressAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_spike_trap',
    'wall_mounted_torch',
    'iron_dungeon_lever',
    'stone_arrow_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_slate', 'obsidian_forge', 'mossy_ruin'], 'ancient_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateSize = clamp(options.plateSize, 0.75, 1.35, 1.00);
  const hasCornerSpikes = options.hasCornerSpikes !== undefined ? Boolean(options.hasCornerSpikes) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateSize, hasCornerSpikes, pressAmount, nightMode, scale: scaleVal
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
    ancient_slate:  { stone: '#767E8A', stoneDark: '#525964', iron: '#3A414A', brass: '#D4A24C', grip: '#8C3B3B', rune: '#00E5FF' },
    obsidian_forge: { stone: '#464C58', stoneDark: '#2E333B', iron: '#2A2F38', brass: '#E2A84B', grip: '#B84A27', rune: '#FF9E2C' },
    mossy_ruin:     { stone: '#7C8478', stoneDark: '#556152', iron: '#444846', brass: '#C8A458', grip: '#5A3A22', rune: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const frameW = plateSize * S;
  const frameD = plateSize * S;
  const frameH = 0.115 * S;
  const borderW = 0.115 * S;
  const recessDepth = 0.068 * S;
  const wellFloorY = frameH - recessDepth;
  const plateGap = 0.014 * S;
  const plateW = frameW - borderW * 2 - plateGap * 2;
  const plateD = frameD - borderW * 2 - plateGap * 2;
  const plateH = 0.056 * S;
  const pressTravel = 0.036 * S;
  const plateRestBottomY = wellFloorY + pressTravel + 0.012 * S;
  const plateRestCenterY = plateRestBottomY + plateH * 0.5;
  const pressOffsetY = pressAmount * pressTravel;
  const housingW = 0.24 * S;
  const housingH = 0.145 * S;
  const housingD = 0.15 * S;
  const housingCenterZ = -frameD * 0.5 - housingD * 0.36;
  const leverAngle = pressAmount * 0.68;
  const decalDiam = Math.min(plateW, plateD) * 0.72;
  const rCoil = 0.024 * S;
  const rBezel = 0.092 * S;
  const rGem = 0.042 * S;
  const rSpike = 0.032 * S;
  const rRivet = 0.011 * S;
  const rAxle = 0.024 * S;
  const rGrip = 0.018 * S;

  const L = strictLayout({
    S, frameW, frameD, frameH, borderW, recessDepth, wellFloorY,
    plateGap, plateW, plateD, plateH, pressTravel, plateRestBottomY,
    plateRestCenterY, pressOffsetY, housingW, housingH, housingD,
    housingCenterZ, leverAngle, decalDiam,
    rCoil, rBezel, rGem, rSpike, rRivet, rAxle, rGrip
  });

  const dayGlow = pressAmount > 0.5 ? 0.55 : 0.20;
  const nightGlow = pressAmount > 0.5 ? 1.55 : 1.15;

  const matStone = makeMat('mat_plate_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_plate_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_plate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_plate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_plate_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.46;
    const rMid = w * 0.34;
    const rIn = w * 0.19;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rA = i % 2 === 0 ? rOut - 6 : rMid - 4;
      const x1 = cx + Math.cos(a) * rIn;
      const y1 = cy + Math.sin(a) * rIn;
      const x2 = cx + Math.cos(a) * rA;
      const y2 = cy + Math.sin(a) * rA;
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const x = cx + Math.cos(a) * rMid;
      const y = cy + Math.sin(a) * rMid;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_frame_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A3228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C374';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_slate;
    const rColor = rHex(applied.accentColor, p.rune);
    const pressed = Number(applied.pressAmount || 0) > 0.5;
    const dGlow = pressed ? 0.55 : 0.20;
    const nGlow = pressed ? 1.55 : 1.15;
    if (matByName.mat_plate_stone) matByName.mat_plate_stone.color.set(p.stone);
    if (matByName.mat_plate_stone_dark) matByName.mat_plate_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_plate_iron) matByName.mat_plate_iron.color.set(p.iron);
    if (matByName.mat_plate_brass) matByName.mat_plate_brass.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_rune_core, rColor, dGlow);
      setNightEmissive(matByName.mat_rune_core, rColor, nGlow);
    }
    if (matByName.mat_plate_rune_decal) {
      setDayEmissive(matByName.mat_plate_rune_decal, rColor, 0.16);
      setNightEmissive(matByName.mat_plate_rune_decal, rColor, 0.95);
    }
  });

  // 1. Primary Stone Plinth Frame (True Hollow Upward Cavity)
  const frameGeo = makeRecessedPanel(
    L.frameW, L.frameH, L.frameD,
    L.borderW, L.recessDepth, 0.015 * S,
    { upAxis: '+y' }
  );
  const frameMesh = markNamedPart(makeMesh('plate_frame_base', frameGeo, matStoneDark));
  frameMesh.position.set(0, L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  mountSurfaceDecal('frame_front_plaque_decal', frameMesh, matPlaqueDecal, [0.22 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Corner Stone Buttresses, Forged Iron Clamps, Rivets & Optional Spikes
  const buttressH = L.frameH + 0.014 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, buttressH, 0.155 * S, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88
  }));
  const clampH = buttressH + 0.010 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, clampH, 0.088 * S, 0.012 * S, {
    segments: 1, smoothness: 2.6, taper: 0.92
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const springH = L.plateRestBottomY - L.wellFloorY + 0.020 * S;
  const springGeo = makeLatheProfile([
    [0, 0],
    [L.rCoil * 1.15, 0],
    [L.rCoil * 1.15, springH * 0.14],
    [L.rCoil * 0.68, springH * 0.24],
    [L.rCoil * 1.08, springH * 0.38],
    [L.rCoil * 0.68, springH * 0.52],
    [L.rCoil * 1.08, springH * 0.66],
    [L.rCoil * 0.68, springH * 0.80],
    [L.rCoil * 1.12, springH * 0.90],
    [L.rCoil * 1.12, springH],
    [0, springH]
  ], 12);

  const spikeCollarGeo = hasCornerSpikes
    ? makeLatheProfile([
      [0, 0],
      [L.rSpike * 1.35, 0],
      [L.rSpike * 1.28, 0.022 * S],
      [L.rSpike * 0.95, 0.032 * S],
      [0, 0.032 * S]
    ], 10)
    : null;
  const spikeConeGeo = hasCornerSpikes
    ? bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSpike * 0.88, 0.095 * S, 6)))
    : null;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.frameW * 0.5 - 0.056 * S);
      const cz = sz * (L.frameD * 0.5 - 0.056 * S);

      const buttress = makeMesh(`frame_corner_buttress_${tag}`, buttressGeo, matStone);
      buttress.position.set(cx, buttressH * 0.5, cz);
      buttress.rotation.y = (rand() - 0.5) * 0.04;
      animGroup.add(buttress);

      const clampX = sx * (L.frameW * 0.5 - 0.028 * S);
      const clampZ = sz * (L.frameD * 0.5 - 0.028 * S);
      const clampMesh = makeMesh(`frame_corner_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(clampX, clampH * 0.5, clampZ);
      animGroup.add(clampMesh);

      const rivTop = makeMesh(`frame_corner_rivet_top_${tag}`, rivetGeo, matBrass);
      rivTop.position.set(clampX - sx * 0.018 * S, clampH + 0.002 * S, clampZ - sz * 0.018 * S);
      animGroup.add(rivTop);

      const rivSide = makeMesh(`frame_corner_rivet_side_${tag}`, rivetGeo, matBrass);
      rivSide.position.set(clampX + sx * 0.042 * S, clampH * 0.52, clampZ);
      animGroup.add(rivSide);

      const spring = makeMesh(`well_spring_piston_${tag}`, springGeo, matIron);
      spring.position.set(
        sx * (L.plateW * 0.5 - 0.065 * S),
        L.wellFloorY - 0.008 * S,
        sz * (L.plateD * 0.5 - 0.065 * S)
      );
      animGroup.add(spring);

      if (hasCornerSpikes && spikeCollarGeo && spikeConeGeo) {
        const collar = makeMesh(`corner_spike_collar_${tag}`, spikeCollarGeo, matBrass);
        collar.position.set(clampX, clampH - 0.004 * S, clampZ);
        animGroup.add(collar);

        const spike = markNamedPart(makeMesh(`corner_spike_cone_${tag}`, spikeConeGeo, matIron));
        spike.position.set(clampX, clampH + 0.022 * S + 0.0475 * S, clampZ);
        animGroup.add(spike);
      }
    }
  }
  buttressGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();
  springGeo.dispose();
  if (spikeCollarGeo) spikeCollarGeo.dispose();
  if (spikeConeGeo) spikeConeGeo.dispose();

  // 3. Rear Mechanical Ratchet Housing & Arming Trip Lever (Back-3/4 Focal Detail)
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.016 * S, {
    segments: 2, smoothness: 2.45, taper: 0.90
  }));
  const housingMesh = markNamedPart(makeMesh('trigger_ratchet_housing', housingGeo, matIron));
  housingMesh.position.set(0, L.housingH * 0.5, L.housingCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const housingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.78, 0.022 * S, L.housingD * 0.78, 0.008 * S, {
    segments: 1, smoothness: 2.6
  }));
  const housingCap = makeMesh('trigger_housing_cap', housingCapGeo, matBrass);
  housingCap.position.set(0, L.housingH + 0.006 * S, L.housingCenterZ);
  animGroup.add(housingCap);
  housingCapGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rAxle, -0.026 * S],
    [L.rAxle * 1.15, -0.012 * S],
    [L.rAxle * 1.15, 0.014 * S],
    [L.rAxle * 0.85, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const axleBoss = makeMesh('trigger_axle_boss', axleGeo, matBrass);
  axleBoss.rotation.z = -Math.PI * 0.5;
  axleBoss.position.set(L.housingW * 0.5 + 0.002 * S, L.housingH * 0.62, L.housingCenterZ);
  animGroup.add(axleBoss);
  axleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.housingW * 0.5 + 0.018 * S, L.housingH * 0.62, L.housingCenterZ],
    {
      role: 'trap_arming_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-42, 0] },
      defaultOpenRatio: pressAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-L.leverAngle, 0, 0], pos: [0, 0, 0] });

  const leverArm = makeStrutBetween('trigger_lever_arm', [0, 0, 0], [0.014 * S, 0.165 * S, 0.022 * S], [0.011 * S, 0.009 * S], matIron, {
    embedA: 0.010 * S,
    embedB: 0.008 * S,
    radialSeg: 8,
    parent: leverOffset
  });
  markNamedPart(leverArm);

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.72, 0],
    [L.rGrip * 1.12, 0.018 * S],
    [L.rGrip * 1.18, 0.044 * S],
    [L.rGrip * 0.86, 0.062 * S],
    [0, 0.066 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('trigger_lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0.014 * S, 0.155 * S, 0.022 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 4. Movable Pressure Slab Assembly (Prismatic Slide Pivot + Zeroed Rest Pose)
  const platePivot = markNamedPart(mountPivotAtLocal('drawer_plate_pivot', animGroup, [0, L.plateRestCenterY, 0], {
    role: 'pressure_plate_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -L.pressOffsetY, 0]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  }));
  const slabMesh = markNamedPart(makeMesh('pressure_slab_main', slabGeo, matStone));
  plateOffset.add(slabMesh);
  slabGeo.dispose();

  mountSurfaceDecal('slab_top_rune_decal', slabMesh, matRuneDecal, [L.decalDiam, L.decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // Perimeter Forged Iron Trim Rails around Slab (Stepped below slab top for zero Z-fighting)
  const railH = L.plateH * 0.56;
  const railThick = 0.018 * S;
  const railGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW - 0.036 * S, railH, railThick, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  const railGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railH, L.plateD - 0.036 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  for (const s of [-1, 1]) {
    const railFB = makeMesh(`slab_iron_rail_${s > 0 ? 'f' : 'b'}`, railGeoX, matIron);
    railFB.position.set(0, -0.005 * S, s * (L.plateD * 0.5 - 0.003 * S));
    plateOffset.add(railFB);

    const railLR = makeMesh(`slab_iron_rail_${s > 0 ? 'l' : 'r'}`, railGeoZ, matIron);
    railLR.position.set(s * (L.plateW * 0.5 - 0.003 * S), -0.005 * S, 0);
    plateOffset.add(railLR);
  }
  railGeoX.dispose();
  railGeoZ.dispose();

  // Center Arcane Trigger Medallion, Core Pivot & 4 Radial Brass Conduits
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBezel, 0],
    [L.rBezel * 0.96, 0.016 * S],
    [L.rBezel * 0.68, 0.022 * S],
    [L.rBezel * 0.55, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const bezelMesh = markNamedPart(makeMesh('slab_rune_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.plateH * 0.5 - 0.003 * S, 0);
  plateOffset.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.plateH * 0.5 + 0.018 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGem = markNamedPart(makeMesh('slab_rune_core_gem', coreGemGeo, matRuneCore, false));
  coreGem.scale.set(1.0, 0.62, 1.0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const indGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const diagDist = Math.min(L.plateW, L.plateD) * 0.34;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const dx = Math.cos(ang);
    const dz = Math.sin(ang);
    makeStrutBetween(
      `slab_conduit_rib_${i + 1}`,
      [dx * L.rBezel * 0.85, L.plateH * 0.5 + 0.005 * S, dz * L.rBezel * 0.85],
      [dx * diagDist, L.plateH * 0.5 + 0.005 * S, dz * diagDist],
      0.007 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: plateOffset }
    );

    const indGem = makeMesh(`slab_indicator_gem_${i + 1}`, indGemGeo, matRuneCore, false);
    indGem.position.set(dx * (diagDist + 0.008 * S), L.plateH * 0.5 + 0.010 * S, dz * (diagDist + 0.008 * S));
    indGem.scale.set(1.0, 0.65, 1.0);
    plateOffset.add(indGem);
  }
  indGemGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  addSocket('top_stack', plateOffset, [0, L.plateH * 0.5 + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pressure_plate_base',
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