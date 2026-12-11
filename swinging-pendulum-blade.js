// Asset: swinging_pendulum_blade | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Monumental dungeon stone archway housing a zeroed-pivot swinging crescent pendulum blade,
// side reset lever, forged-iron gear counterweight, and floor pressure-plate trigger.

export const meta = {
  id: 'swinging_pendulum_blade',
  name: 'Swinging Pendulum Blade',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trap', 'kinetic_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pendulum', 'blade', 'hazard', 'mechanism', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor pressure-plate trigger beneath the blade arc for runes or hazard VFX',
    top_stack: 'Top center of the overhead gantry capstone for braziers, lanterns, or dungeon props',
    slot_1: 'Left pillar iron sconce bracket for warning torches or status lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_sanctum', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.6,
      step: 0.1
    },
    hasGearCounterweight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Crypt Iron Pendulum',
      values: { colorway: 'crypt_iron', accentColor: '', archWidth: 3.0, hasGearCounterweight: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Passage Trap',
      values: { colorway: 'obsidian_forge', accentColor: '', archWidth: 2.6, hasGearCounterweight: false, swingAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Executioner',
      values: { colorway: 'gilded_sanctum', accentColor: '', archWidth: 3.6, hasGearCounterweight: true, swingAngle: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Forge Swing',
      values: { colorway: 'obsidian_forge', accentColor: '#FF3B6B', archWidth: 3.2, hasGearCounterweight: true, swingAngle: -0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Gilded Gantry',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', archWidth: 3.3, hasGearCounterweight: false, swingAngle: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'floor_spike_trap',
    'dungeon_wall_lever',
    'iron_portcullis_gate',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_sanctum', 'obsidian_forge'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 2.6, 3.6, 3.0);
  const hasGearCounterweight = options.hasGearCounterweight !== undefined ? Boolean(options.hasGearCounterweight) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasGearCounterweight, swingAngle, nightMode, scale: scaleVal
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
    crypt_iron: {
      stone: '#737B87', stoneTrim: '#4E5561', wood: '#6E4726',
      iron: '#3A414A', blade: '#B8C4D0', brass: '#D4A24C', rune: '#00E5FF'
    },
    gilded_sanctum: {
      stone: '#8C857B', stoneTrim: '#5E574E', wood: '#7D4E2B',
      iron: '#3F424A', blade: '#CFD8E3', brass: '#E6B84C', rune: '#FF9E2C'
    },
    obsidian_forge: {
      stone: '#484D59', stoneTrim: '#2E323B', wood: '#52341E',
      iron: '#2B3038', blade: '#9BA7B5', brass: '#C48A3D', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const spanW = archWidth * S;
  const pillarX = spanW * 0.5;
  const plinthW = 0.44 * S;
  const plinthH = 0.18 * S;
  const plinthD = 0.58 * S;
  const pillarW = 0.32 * S;
  const pillarH = 2.12 * S;
  const pillarD = 0.44 * S;
  const archTopY = plinthH + pillarH;
  const beamW = spanW + pillarW + 0.24 * S;
  const beamH = 0.24 * S;
  const beamD = 0.50 * S;
  const capH = 0.095 * S;
  const thresholdH = 0.055 * S;
  const thresholdD = 0.42 * S;
  const pivotY = archTopY - 0.06 * S;
  const armLen = 1.48 * S;
  const bladeHalfW = 0.36 * S;
  const bladeDrop = 0.25 * S;
  const maxSwingDeg = 28;
  const swingRad = (swingAngle * maxSwingDeg * Math.PI) / 180;
  const leverY = plinthH + pillarH * 0.46;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, spanW, pillarX, plinthW, plinthH, plinthD,
    pillarW, pillarH, pillarD, archTopY,
    beamW, beamH, beamD, capH, thresholdH, thresholdD,
    pivotY, armLen, bladeHalfW, bladeDrop, maxSwingDeg, swingRad, leverY,
    hasGearCounterweight
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_trap_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBlade = makeMat('mat_trap_blade', 'primary_surface', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_trim) matByName.mat_trap_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_blade) matByName.mat_trap_blade.color.set(p.blade);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.20);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.35);
    }
  });

  // --- Primary Structure: Floor Threshold & Trigger Plate ---
  const threshW = L.spanW - L.plinthW + 0.08 * S;
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(threshW, L.thresholdH, L.thresholdD, 0.014 * S, 2, smoothVal));
  const threshMesh = markNamedPart(makeMesh('trap_floor_threshold', threshGeo, matStoneTrim));
  threshMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const plateW = 0.56 * S;
  const plateH = 0.024 * S;
  const plateD = 0.34 * S;
  const plateGeo = makeRecessedPanel(plateW, plateH, plateD, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const plateMesh = markNamedPart(makeMesh('trap_pressure_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.thresholdH + plateH * 0.5 - 0.004 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matFloorRuneDecal = makeCanvasDecal('mat_trap_floor_rune', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#252A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.55, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy);
    ctx2d.moveTo(cx, cy - rad * 0.48);
    ctx2d.lineTo(cx + rad * 0.42, cy);
    ctx2d.lineTo(cx, cy + rad * 0.48);
    ctx2d.lineTo(cx - rad * 0.42, cy);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('trap_floor_rune_decal', plateMesh, matFloorRuneDecal, [0.24 * S, 0.24 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Primary Structure: Left & Right Stone Pillars ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothVal, 0.92));
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.018 * S, 2, smoothVal, 0.96));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.96, 0.14 * S, L.plinthD * 0.94, 0.016 * S, 2, smoothVal, 1.08));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.032 * S, 0.075 * S, L.pillarD + 0.032 * S, 0.010 * S, 1, 2.8));
  const alcoveGeoF = makeRecessedPanel(0.16 * S, 0.44 * S, 0.045 * S, 0.024 * S, 0.024 * S, 0.006 * S, { face: '+z' });
  const alcoveGeoB = makeRecessedPanel(0.16 * S, 0.44 * S, 0.045 * S, 0.024 * S, 0.024 * S, 0.006 * S, { face: '-z' });
  const pillarGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const matWarnSignDecal = makeCanvasDecal('mat_trap_warning_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BLADE ARC', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  let leftShaftMesh = null;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    const plinth = markNamedPart(makeMesh(`trap_plinth_${sideTag}`, plinthGeo, matStoneTrim));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(`trap_pillar_${sideTag}`, shaftGeo, matStone));
    shaft.position.set(px, L.plinthH + L.pillarH * 0.5, 0);
    animGroup.add(shaft);
    if (sx > 0) leftShaftMesh = shaft;

    const capital = makeMesh(`trap_capital_${sideTag}`, capitalGeo, matStoneTrim);
    capital.position.set(px, L.archTopY - 0.065 * S, 0);
    animGroup.add(capital);

    for (const [bIdx, by] of [0.22, 0.52, 0.80].entries()) {
      const band = makeMesh(`trap_pillar_band_${sideTag}_${bIdx + 1}`, bandGeo, matIron);
      band.position.set(px, L.plinthH + L.pillarH * by, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`trap_pillar_rivet_${sideTag}_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, L.plinthH + L.pillarH * by, sz * (L.pillarD * 0.5 + 0.022 * S));
        animGroup.add(rv);
      }
    }

    const alcoveF = makeMesh(`trap_alcove_f_${sideTag}`, alcoveGeoF, matStoneTrim);
    alcoveF.position.set(px, L.plinthH + L.pillarH * 0.66, L.pillarD * 0.5 + 0.012 * S);
    animGroup.add(alcoveF);

    const alcoveB = makeMesh(`trap_alcove_b_${sideTag}`, alcoveGeoB, matStoneTrim);
    alcoveB.position.set(px, L.plinthH + L.pillarH * 0.66, -(L.pillarD * 0.5 + 0.012 * S));
    animGroup.add(alcoveB);

    const gemF = makeMesh(`trap_pillar_rune_f_${sideTag}`, pillarGemGeo, matRune, false);
    gemF.position.set(px, L.plinthH + L.pillarH * 0.66, L.pillarD * 0.5 + 0.024 * S);
    animGroup.add(gemF);

    const gemB = makeMesh(`trap_pillar_rune_b_${sideTag}`, pillarGemGeo, matRune, false);
    gemB.position.set(px, L.plinthH + L.pillarH * 0.66, -(L.pillarD * 0.5 + 0.024 * S));
    animGroup.add(gemB);

    // Diagonal forged-iron knee brace
    makeStrutBetween(
      `trap_knee_brace_${sideTag}`,
      [px - sx * (L.pillarW * 0.48), L.archTopY - 0.44 * S, 0],
      [px - sx * (L.pillarW * 0.5 + 0.36 * S), L.archTopY + 0.03 * S, 0],
      [0.034 * S, 0.034 * S],
      matIron,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capitalGeo.dispose();
  bandGeo.dispose(); alcoveGeoF.dispose(); alcoveGeoB.dispose(); pillarGemGeo.dispose();

  // Left pillar warning plaque & sconce bracket (asymmetric focal accent)
  if (leftShaftMesh) {
    mountSurfaceDecal('trap_warning_plaque_decal', leftShaftMesh, matWarnSignDecal, [0.22 * S, 0.11 * S], {
      face: '+z',
      offsetUV: [0, -0.32 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  const sconceBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.8));
  const sconceBase = makeMesh('trap_sconce_base', sconceBaseGeo, matIron);
  sconceBase.position.set(L.pillarX - L.pillarW * 0.5 - 0.015 * S, L.plinthH + L.pillarH * 0.58, L.pillarD * 0.5 + 0.012 * S);
  animGroup.add(sconceBase);
  sconceBaseGeo.dispose();

  const sconceRing = makeMesh('trap_sconce_ring', new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 12), matBrass);
  sconceRing.rotation.x = Math.PI * 0.5;
  sconceRing.position.set(L.pillarX - L.pillarW * 0.5 - 0.055 * S, L.plinthH + L.pillarH * 0.62, L.pillarD * 0.5 + 0.055 * S);
  animGroup.add(sconceRing);

  makeStrutBetween(
    'trap_sconce_arm',
    [L.pillarX - L.pillarW * 0.5 - 0.015 * S, L.plinthH + L.pillarH * 0.58, L.pillarD * 0.5 + 0.012 * S],
    [L.pillarX - L.pillarW * 0.5 - 0.055 * S, L.plinthH + L.pillarH * 0.62, L.pillarD * 0.5 + 0.055 * S],
    [0.012 * S, 0.010 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // Right pillar articulated Trap Reset Lever (standard hinge_mechanism lever_pivot)
  const leverBoxGeo = makeRecessedPanel(0.08 * S, 0.24 * S, 0.14 * S, 0.016 * S, 0.032 * S, 0.006 * S, { face: '-x' });
  const leverBox = markNamedPart(makeMesh('trap_lever_housing', leverBoxGeo, matIron));
  leverBox.position.set(-(L.pillarX + L.pillarW * 0.5 + 0.028 * S), L.leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [-(L.pillarX + L.pillarW * 0.5 + 0.048 * S), L.leverY, 0],
    {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-42, 42] },
      defaultOpenRatio: (swingAngle + 1) * 0.5
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [swingAngle * 0.58, 0, 0] });

  const leverArmGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.015 * S, 0.22 * S], [0.022 * S, 0.24 * S],
    [0.028 * S, 0.28 * S], [0.024 * S, 0.34 * S], [0, 0.35 * S]
  ], 10);
  const leverArm = makeMesh('trap_lever_handle', leverArmGeo, matWood);
  leverArm.rotation.z = 0.38;
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = makeMesh('trap_lever_knob', new THREE.SphereGeometry(0.034 * S, 10, 8), matBrass);
  leverKnob.position.set(-Math.sin(0.38) * 0.34 * S, Math.cos(0.38) * 0.34 * S, 0);
  leverOffset.add(leverKnob);

  // --- Overhead Lintel Crossbeam & Capstone ---
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.020 * S, 2, smoothVal));
  const beamMesh = markNamedPart(makeMesh('trap_overhead_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.archTopY + L.beamH * 0.5, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.08 * S, L.capH, L.beamD + 0.06 * S, 0.016 * S, 2, smoothVal, 0.94));
  const capMesh = markNamedPart(makeMesh('trap_capstone', capGeo, matStoneTrim));
  capMesh.position.set(0, L.archTopY + L.beamH + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.beamH + 0.024 * S, L.beamD + 0.028 * S, 0.010 * S, 1, 2.8));
  for (const [sIdx, bx] of [-L.pillarX, -L.pillarX * 0.42, L.pillarX * 0.42, L.pillarX].entries()) {
    const strap = makeMesh(`trap_beam_strap_${sIdx + 1}`, strapGeo, matIron);
    strap.position.set(bx, L.archTopY + L.beamH * 0.5, 0);
    animGroup.add(strap);
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`trap_beam_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(bx, L.archTopY + L.beamH * 0.5, sz * (L.beamD * 0.5 + 0.018 * S));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  // Central Cast-Iron Trunnion Saddle Housing
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.17 * S, 0.14 * S], [0.17 * S, 0.14 * S], [0.13 * S, -0.14 * S], [0, -0.19 * S], [-0.13 * S, -0.14 * S]],
    0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  for (const sz of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`trap_trunnion_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matIron));
    cheek.position.set(0, L.pivotY + 0.04 * S, sz * 0.14 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.22 * S], [0.052 * S, -0.22 * S], [0.068 * S, -0.19 * S],
    [0.068 * S, 0.19 * S], [0.052 * S, 0.22 * S], [0, 0.22 * S]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('trap_main_axle', axleGeo, matBrass));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.pivotY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // --- Structure Toggle: Upper Gear Counterweight & Floor Guide Rails ---
  if (L.hasGearCounterweight) {
    const gearY = L.archTopY + L.beamH + L.capH;
    const gearBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.12 * S, 0.36 * S, 0.014 * S, 2, smoothVal));
    const gearBase = markNamedPart(makeMesh('trap_gearbox_base', gearBaseGeo, matIron));
    gearBase.position.set(0, gearY + 0.05 * S, 0);
    animGroup.add(gearBase);
    gearBaseGeo.dispose();

    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(14, 0.24 * S, 0.19 * S, 0.48),
      0.06 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(10, 0.15 * S, 0.115 * S, 0.48),
      0.055 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const mainCog = markNamedPart(makeMesh('trap_gear_main', mainCogGeo, matIron));
    mainCog.position.set(0, gearY + 0.22 * S, 0);
    animGroup.add(mainCog);

    const cogBossGeo = makeLatheProfile([
      [0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    const cogBoss = makeMesh('trap_gear_main_boss', cogBossGeo, matBrass);
    cogBoss.rotation.x = Math.PI * 0.5;
    cogBoss.position.set(0, gearY + 0.22 * S, 0);
    animGroup.add(cogBoss);

    for (const sx of [-1, 1]) {
      const sideCog = makeMesh(`trap_gear_side_${sx > 0 ? 'l' : 'r'}`, sideCogGeo, matBrass);
      sideCog.position.set(sx * 0.34 * S, gearY + 0.16 * S, 0);
      sideCog.rotation.z = sx * 0.25;
      animGroup.add(sideCog);

      makeStrutBetween(
        `trap_tension_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.40 * S, gearY + 0.09 * S, 0],
        [sx * (L.pillarX - 0.04 * S), L.archTopY + L.beamH + 0.04 * S, 0],
        [0.018 * S, 0.018 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    mainCogGeo.dispose(); sideCogGeo.dispose(); cogBossGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(threshW * 0.84, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`trap_floor_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matIron);
      rail.position.set(0, L.thresholdH + 0.008 * S, sz * (L.thresholdD * 0.5 - 0.042 * S));
      animGroup.add(rail);
    }
    railGeo.dispose();
  }

  // --- Articulated Hero Assembly: Swinging Pendulum Blade (Zeroed Rest Pose) ---
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxSwingDeg, L.maxSwingDeg] },
    defaultOpenRatio: (swingAngle + 1) * 0.5,
    idleMotion: { swayAmpDeg: 26, swayHz: 0.65 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Hub Collar & Arcane Core Gems
  const hubCollarGeo = makeLatheProfile([
    [0, -0.095 * S], [0.11 * S, -0.095 * S], [0.125 * S, -0.07 * S],
    [0.125 * S, 0.07 * S], [0.11 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const hubCollar = markNamedPart(makeMesh('pendulum_hub_collar', hubCollarGeo, matIron));
  hubCollar.rotation.x = Math.PI * 0.5;
  pendulumOffset.add(hubCollar);
  hubCollarGeo.dispose();

  const hubCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  for (const sz of [-1, 1]) {
    const core = makeMesh(`pendulum_hub_rune_${sz > 0 ? 'f' : 'b'}`, hubCoreGeo, matRune, false);
    core.position.set(0, 0, sz * 0.215 * S);
    pendulumOffset.add(core);
  }
  hubCoreGeo.dispose();

  // Pendulum Arm Spine & Twin Side Tension Rods
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.armLen, 0.056 * S, 0.012 * S, 1, 2.6, 0.82));
  const spineMesh = markNamedPart(makeMesh('pendulum_arm_spine', spineGeo, matIron));
  spineMesh.position.set(0, -L.armLen * 0.5, 0);
  pendulumOffset.add(spineMesh);
  spineGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pendulum_side_rod_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.088 * S, -0.06 * S, 0],
      [sx * 0.14 * S, -L.armLen + 0.04 * S, 0],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: pendulumOffset }
    );
  }

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  for (const [rIdx, frac] of [0.30, 0.62].entries()) {
    const rib = makeMesh(`pendulum_arm_rib_${rIdx + 1}`, ribGeo, matBrass);
    rib.position.set(0, -L.armLen * frac, 0);
    pendulumOffset.add(rib);
  }
  ribGeo.dispose();

  // Sculpted Hero Crescent Executioner Blade
  const crescentPts = [
    [-L.bladeHalfW, 0.13 * S],
    [-L.bladeHalfW * 0.68, 0.03 * S],
    [-L.bladeHalfW * 0.28, 0.01 * S],
    [0, 0.035 * S],
    [L.bladeHalfW * 0.28, 0.01 * S],
    [L.bladeHalfW * 0.68, 0.03 * S],
    [L.bladeHalfW, 0.13 * S],
    [L.bladeHalfW * 0.86, -0.09 * S],
    [L.bladeHalfW * 0.52, -0.20 * S],
    [0, -L.bladeDrop],
    [-L.bladeHalfW * 0.52, -0.20 * S],
    [-L.bladeHalfW * 0.86, -0.09 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    crescentPts,
    0.022 * S,
    0.012 * S,
    { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.24 }
  ));
  const bladeMesh = markNamedPart(makeMesh('pendulum_crescent_blade', bladeGeo, matBlade));
  bladeMesh.position.set(0, -L.armLen, 0);
  pendulumOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Blade Tang Clamp Collar & Chunky Rivets
  const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, 0.09 * S], [0.22 * S, 0.09 * S], [0.18 * S, -0.06 * S], [0, -0.10 * S], [-0.18 * S, -0.06 * S]],
    0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const tangMesh = markNamedPart(makeMesh('pendulum_blade_tang', tangGeo, matIron));
  tangMesh.position.set(0, -L.armLen + 0.02 * S, 0);
  pendulumOffset.add(tangMesh);
  tangGeo.dispose();

  for (const [rvIdx, rx] of [-0.14 * S, -0.07 * S, 0, 0.07 * S, 0.14 * S].entries()) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pendulum_tang_rivet_${rvIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(rx, -L.armLen + 0.03 * S, sz * 0.042 * S);
      pendulumOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Localized Glowing Blade Fuller Rune Strip (<= 5% surface area)
  const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.20 * S, -0.06 * S], [0, -0.125 * S], [0.20 * S, -0.06 * S], [0.16 * S, -0.095 * S], [0, -0.155 * S], [-0.16 * S, -0.095 * S]],
    0.036 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const fullerMesh = makeMesh('pendulum_blade_rune_inlay', fullerGeo, matRune, false);
  fullerMesh.position.set(0, -L.armLen, 0);
  pendulumOffset.add(fullerMesh);
  fullerGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.thresholdH + plateH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY + L.beamH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pillarX - L.pillarW * 0.5 - 0.055 * S, L.plinthH + L.pillarH * 0.65, L.pillarD * 0.5 + 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pillarX, (L.archTopY + L.beamH) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.archTopY + L.beamH) * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pillarX, (L.archTopY + L.beamH) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.archTopY + L.beamH) * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addAutoCollider(bladeMesh, {
    name: 'col_pendulum_blade',
    type: 'box',
    parentNode: pendulumOffset,
    pad: 0.02 * S,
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