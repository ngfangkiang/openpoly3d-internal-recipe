// Asset: dungeon_swinging_axe | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing stone-and-iron dungeon pendulum axe trap with articulated axe_pivot, lever_pivot, core_pivot & optional pillar braziers.

export const meta = {
  id: 'dungeon_swinging_axe',
  name: 'Dungeon Swinging Axe',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'axe', 'pendulum', 'hazard', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor pressure-plate trigger inside the archway',
    top_stack: 'Top center of the overhead stone cornice for torches, gargoyles, or banners',
    slot_1: 'Moving axe blade hub for slash trails or elemental enchantment VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'obsidian_rune', 'gilded_sanctum']
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.50,
      max: 3.30,
      step: 0.10
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    bladeStyle: {
      type: 'select',
      group: 'structure',
      default: 'crescent_double',
      options: ['crescent_double', 'spiked_pendulum', 'halberd_cleaver']
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 15,
      min: -35,
      max: 35,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Pendulum Axe',
      values: { colorway: 'crypt_iron', frameWidth: 2.85, scale: 1.0, bladeStyle: 'crescent_double', hasSideBraziers: true, swingAngle: 15, nightMode: false }
    },
    compact_min: {
      label: 'Narrow Corridor Cleaver',
      values: { colorway: 'crypt_iron', frameWidth: 2.50, scale: 0.85, bladeStyle: 'halberd_cleaver', hasSideBraziers: false, swingAngle: 0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sanctum Guillotine',
      values: { colorway: 'gilded_sanctum', frameWidth: 3.30, scale: 1.15, bladeStyle: 'spiked_pendulum', hasSideBraziers: true, swingAngle: -25, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Rune Pendulum',
      values: { colorway: 'obsidian_rune', frameWidth: 2.95, scale: 1.0, bladeStyle: 'crescent_double', hasSideBraziers: true, swingAngle: 25, nightMode: true }
    },
    alt_silhouette: {
      label: 'Spiked Dungeon Pendulum',
      values: { colorway: 'gilded_sanctum', frameWidth: 2.70, scale: 1.0, bladeStyle: 'spiked_pendulum', hasSideBraziers: false, swingAngle: -15, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'dungeon_wall_lever',
    'iron_dungeon_brazier',
    'dungeon_portcullis_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'obsidian_rune', 'gilded_sanctum'], 'crypt_iron');
  const frameWidth = clamp(options.frameWidth, 2.50, 3.30, 2.85);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const bladeStyle = pick(options.bladeStyle, ['crescent_double', 'spiked_pendulum', 'halberd_cleaver'], 'crescent_double');
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const swingAngle = clamp(options.swingAngle, -35, 35, 15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, frameWidth, scale: scaleVal, bladeStyle, hasSideBraziers, swingAngle, nightMode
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
      stone: '#737B86', stoneDark: '#4D545E', wood: '#6E4726',
      iron: '#3A414A', blade: '#B8C4D0', brass: '#D4A24C', emissive: '#FF9E2C'
    },
    obsidian_rune: {
      stone: '#484D5B', stoneDark: '#2E323D', wood: '#4A362C',
      iron: '#2A303B', blade: '#A2B4C8', brass: '#8E99A8', emissive: '#00E5FF'
    },
    gilded_sanctum: {
      stone: '#8D8478', stoneDark: '#61594F', wood: '#8A5630',
      iron: '#423A36', blade: '#C9D2DC', brass: '#E2B24E', emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;

  const S = scaleVal;
  const archHalfW = frameWidth * 0.5 * S;
  const plinthW = 0.44 * S;
  const plinthH = 0.26 * S;
  const plinthD = 0.68 * S;
  const pillarW = 0.32 * S;
  const pillarD = 0.44 * S;
  const beamY = 2.42 * S;
  const beamH = 0.28 * S;
  const beamD = 0.48 * S;
  const beamW = frameWidth * S + 0.56 * S;
  const pillarSpanH = beamY - beamH * 0.5 - plinthH;
  const pillarH = pillarSpanH + 0.04 * S;
  const pillarY = plinthH + pillarSpanH * 0.5;
  const innerHalfW = archHalfW - pillarW * 0.5;
  const pivotY = beamY - beamH * 0.5 - 0.12 * S;
  const shaftLen = 1.40 * S;
  const bladeHalfW = 0.30 * S;
  const maxSwingDeg = Math.min(
    35,
    Math.floor((Math.asin(Math.min(0.92, Math.max(0.28, (innerHalfW - bladeHalfW - 0.04 * S) / shaftLen))) * 180) / Math.PI)
  );
  const clampedSwingDeg = clamp(swingAngle, -maxSwingDeg, maxSwingDeg, 0);
  const swingRad = (clampedSwingDeg * Math.PI) / 180;
  const leverY = plinthH + 0.72 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, archHalfW, plinthW, plinthH, plinthD,
    pillarW, pillarD, pillarH, pillarY, pillarSpanH,
    beamY, beamH, beamD, beamW, innerHalfW,
    pivotY, shaftLen, bladeHalfW, maxSwingDeg, swingRad, leverY, smooth
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBlade = makeMat('mat_trap_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmissive = makeMat('mat_trap_emissive', 'emissive_core', {
    color: pal.emissive, roughness: 0.14, metalness: 0.12,
    emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: pal.emissive, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_blade) matByName.mat_trap_blade.color.set(p.blade);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_emissive) {
      matByName.mat_trap_emissive.color.set(p.emissive);
      setDayEmissive(matByName.mat_trap_emissive, p.emissive, 0.24);
      setNightEmissive(matByName.mat_trap_emissive, p.emissive, 1.45);
    }
  });

  // --- Primary Structure: Twin Stone Plinths, Threshold Runner & Pillars ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, 0.18 * S, L.plinthD, 0.024 * S, 2, L.smooth));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.08 * S, 0.58 * S, 0.018 * S, 2, L.smooth));
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.026 * S, 2, L.smooth, 0.94));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.09 * S, 0.14 * S, L.pillarD + 0.09 * S, 0.020 * S, 2, L.smooth, 1.08));
  const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.028 * S, 0.062 * S, L.pillarD + 0.028 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.archHalfW;

    const pBase = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthBaseGeo, matStoneDark));
    pBase.position.set(px, 0.09 * S, 0);
    animGroup.add(pBase);

    const pCap = makeMesh(`stone_plinth_cap_${tag}`, plinthCapGeo, matStone);
    pCap.position.set(px, 0.22 * S, 0);
    animGroup.add(pCap);

    const pillar = markNamedPart(makeMesh(`stone_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, L.pillarY, 0);
    pillar.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(pillar);

    const capital = makeMesh(`pillar_capital_${tag}`, capitalGeo, matStoneDark);
    capital.position.set(px, L.beamY - L.beamH * 0.5 - 0.065 * S, 0);
    animGroup.add(capital);

    for (const [bIdx, byFrac] of [0.22, 0.55, 0.84].entries()) {
      const bandY = L.plinthH + L.pillarSpanH * byFrac;
      const band = makeMesh(`pillar_band_${tag}_${bIdx + 1}`, ironBandGeo, matIron);
      band.position.set(px, bandY, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`pillar_rivet_${tag}_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bolt.position.set(px, bandY, sz * (L.pillarD * 0.5 + 0.016 * S));
        animGroup.add(bolt);
      }
    }
  }
  plinthBaseGeo.dispose();
  plinthCapGeo.dispose();
  pillarGeo.dispose();
  capitalGeo.dispose();
  ironBandGeo.dispose();

  // Floor threshold runner & glowing pressure plate trigger
  const runnerW = (L.archHalfW - L.plinthW * 0.5) * 2 + 0.06 * S;
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW, 0.042 * S, 0.50 * S, 0.012 * S, 2, L.smooth));
  const runnerMesh = markNamedPart(makeMesh('floor_threshold_runner', runnerGeo, matStoneDark));
  runnerMesh.position.set(0, 0.021 * S, 0);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const plateGeo = makeRecessedPanel(0.72 * S, 0.032 * S, 0.36 * S, 0.048 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const plateMesh = markNamedPart(makeMesh('floor_trigger_plate', plateGeo, matIron));
  plateMesh.position.set(0, 0.042 * S + 0.016 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const floorRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.012 * S, 0.065 * S, 0.004 * S, 1, 2.4));
  const floorRune = makeMesh('floor_trigger_rune', floorRuneGeo, matEmissive, false);
  floorRune.position.set(0, 0.064 * S, 0);
  animGroup.add(floorRune);
  floorRuneGeo.dispose();

  // --- Overhead Crossbeam, Cornice Cap, Keystone & Arch Braces ---
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024 * S, 2, L.smooth));
  const beamMesh = markNamedPart(makeMesh('overhead_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.09 * S, 0.095 * S, L.beamD + 0.09 * S, 0.020 * S, 2, L.smooth));
  const corniceMesh = markNamedPart(makeMesh('beam_stone_cornice', corniceGeo, matStone));
  corniceMesh.position.set(0, L.beamY + L.beamH * 0.5 + 0.0475 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const beamClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.beamH + 0.028 * S, L.beamD + 0.032 * S, 0.012 * S, 1, 2.6));
  for (const [cIdx, cx] of [-L.archHalfW, -L.archHalfW * 0.46, L.archHalfW * 0.46, L.archHalfW].entries()) {
    const clampMesh = makeMesh(`beam_iron_clamp_${cIdx + 1}`, beamClampGeo, matIron);
    clampMesh.position.set(cx, L.beamY, 0);
    animGroup.add(clampMesh);
  }
  beamClampGeo.dispose();

  // Central carved stone keystone & circular heraldic warning decal
  const keystonePts = [
    [-0.24 * S, 0.22 * S], [0.24 * S, 0.22 * S],
    [0.19 * S, -0.18 * S], [0, -0.24 * S], [-0.19 * S, -0.18 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.beamD + 0.08 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStoneDark));
  keystoneMesh.position.set(0, L.beamY + 0.04 * S, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_trap_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.26);
    ctx2d.lineTo(cx + w * 0.20, cy + w * 0.14);
    ctx2d.lineTo(cx, cy + w * 0.24);
    ctx2d.lineTo(cx - w * 0.20, cy + w * 0.14);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.18);
    ctx2d.lineTo(cx, cy + w * 0.16);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('keystone_crest_decal', keystoneMesh, matCrestDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Curved iron/stone arch knee-braces high up in corners (clear of pendulum sweep)
  const bracePts = [
    [0, 0], [0.28 * S, 0], [0.28 * S, -0.06 * S],
    [0.14 * S, -0.10 * S], [0.06 * S, -0.26 * S], [0, -0.26 * S]
  ];
  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.16 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`arch_knee_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matIron);
    brace.position.set(sx * (L.innerHalfW + 0.01 * S), L.beamY - L.beamH * 0.5 + 0.01 * S, 0);
    if (sx > 0) brace.rotation.y = Math.PI;
    animGroup.add(brace);
  }
  braceGeo.dispose();

  // --- Pendulum Trunnion Housing, Axle & Rear Ratchet Pawl ---
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.26 * S, 0.056 * S, 0.016 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`trunnion_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matIron);
    cheek.position.set(0, L.pivotY + 0.05 * S, sz * 0.125 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.36 * S, 12);
  axleGeo.rotateX(Math.PI / 2);
  const axleMesh = markNamedPart(makeMesh('trunnion_axle', axleGeo, matBlade));
  axleMesh.position.set(0, L.pivotY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.032 * S, 12);
  bossGeo.rotateX(Math.PI / 2);
  for (const sz of [-1, 1]) {
    const boss = makeMesh(`trunnion_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
    boss.position.set(0, L.pivotY, sz * 0.168 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // Rear counterweight ratchet pawl & chain anchor (back_34 detail)
  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, 0.12 * S, 0.010 * S, 1, 2.5));
  const pawlMesh = makeMesh('rear_ratchet_pawl', pawlGeo, matIron);
  pawlMesh.position.set(0.12 * S, L.beamY - L.beamH * 0.5 - 0.02 * S, -0.18 * S);
  pawlMesh.rotation.z = -0.35;
  animGroup.add(pawlMesh);
  pawlGeo.dispose();

  // --- Articulated Pendulum Axe Rig (axe_pivot -> axe_swing_offset) ---
  const axePivot = markNamedPart(mountPivotAtLocal('axe_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxSwingDeg, L.maxSwingDeg] },
    idleMotion: { swayAmpDeg: Math.min(30, L.maxSwingDeg - 2), swayHz: 0.55 }
  }));
  const axeOffset = makeOffsetGroup(axePivot, 'axe_swing_offset', { rot: [0, 0, L.swingRad] });

  // Co-rotating forged ratchet gear
  const cogPts = makeCogPoints(12, 0.165 * S, 0.128 * S, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.044 * S, 0.008 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('pendulum_ratchet_gear', gearGeo, matIron));
  gearMesh.position.set(0, 0, -0.056 * S);
  axeOffset.add(gearMesh);
  gearGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.15 * S, 0.018 * S, 2, L.smooth));
  const yokeMesh = makeMesh('pendulum_yoke', yokeGeo, matIron);
  yokeMesh.position.set(0, -0.02 * S, 0);
  axeOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Heavy tapered pendulum shaft
  const shaftGeo = makeTaperedTube(
    [[0, -0.04 * S, 0], [0, -L.shaftLen * 0.48, 0], [0, -L.shaftLen + 0.04 * S, 0]],
    [0.044 * S, 0.036 * S, 0.048 * S],
    14, 10, { profile: 'rect', squareness: 0.65, capEnds: true }
  );
  const shaftMesh = markNamedPart(makeMesh('axe_pendulum_shaft', shaftGeo, matIron));
  axeOffset.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.052 * S, 0.115 * S, 0.010 * S, 1, 2.6));
  for (const [sIdx, sy] of [-0.34 * S, -0.76 * S, -1.12 * S].entries()) {
    const collar = makeMesh(`shaft_collar_${sIdx + 1}`, collarGeo, matBrass);
    collar.position.set(0, sy, 0);
    axeOffset.add(collar);
  }
  collarGeo.dispose();

  // Axe head central socket hub
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.25 * S, 0.115 * S, 0.018 * S, 2, L.smooth));
  const hubMesh = markNamedPart(makeMesh('axe_head_hub', hubGeo, matIron));
  hubMesh.position.set(0, -L.shaftLen, 0);
  axeOffset.add(hubMesh);
  hubGeo.dispose();

  // Standard core_pivot energy rune gem on axe head hub
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', axeOffset, [0, -L.shaftLen, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  for (const sz of [-1, 1]) {
    const rGem = makeMesh(`axe_core_gem_${sz > 0 ? 'f' : 'b'}`, runeGemGeo, matEmissive, false);
    rGem.position.set(0, 0, sz * 0.056 * S);
    rGem.scale.set(0.85, 1.35, 0.55);
    corePivot.add(rGem);
  }
  runeGemGeo.dispose();

  // Sculpted Axe Blade(s) by bladeStyle
  const crescentPts = [
    [0.05 * S, 0.085 * S], [0.16 * S, 0.135 * S], [0.25 * S, 0.235 * S],
    [0.30 * S, 0.130 * S], [0.315 * S, 0], [0.30 * S, -0.130 * S],
    [0.25 * S, -0.235 * S], [0.16 * S, -0.135 * S], [0.05 * S, -0.085 * S]
  ];
  const innerCheekPts = [
    [0.05 * S, 0.078 * S], [0.15 * S, 0.115 * S], [0.21 * S, 0.155 * S],
    [0.23 * S, 0], [0.21 * S, -0.155 * S], [0.15 * S, -0.115 * S], [0.05 * S, -0.078 * S]
  ];

  if (bladeStyle === 'halberd_cleaver') {
    const cleaverPts = [
      [0.05 * S, 0.10 * S], [0.24 * S, 0.24 * S], [0.31 * S, 0.08 * S],
      [0.30 * S, -0.14 * S], [0.22 * S, -0.25 * S], [0.05 * S, -0.11 * S]
    ];
    const cleaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleaverPts, 0.024 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const cleaver = markNamedPart(makeMesh('axe_blade_cleaver', cleaverGeo, matBlade));
    cleaver.position.set(0, -L.shaftLen, 0);
    axeOffset.add(cleaver);
    cleaverGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerCheekPts, 0.048 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const cheek = makeMesh('axe_blade_cheek_l', cheekGeo, matIron);
    cheek.position.set(0, -L.shaftLen, 0);
    axeOffset.add(cheek);
    cheekGeo.dispose();

    const flukePts = [
      [-0.05 * S, 0.065 * S], [-0.22 * S, 0.09 * S], [-0.29 * S, -0.05 * S],
      [-0.19 * S, -0.02 * S], [-0.05 * S, -0.065 * S]
    ];
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const fluke = markNamedPart(makeMesh('axe_back_fluke', flukeGeo, matBlade));
    fluke.position.set(0, -L.shaftLen, 0);
    axeOffset.add(fluke);
    flukeGeo.dispose();
  } else {
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.022 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerCheekPts, 0.048 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const bTag = sx > 0 ? 'l' : 'r';
      const blade = markNamedPart(makeMesh(`axe_blade_${bTag}`, bladeGeo, matBlade));
      blade.position.set(0, -L.shaftLen, 0);
      if (sx < 0) blade.rotation.y = Math.PI;
      axeOffset.add(blade);

      const cheek = makeMesh(`axe_blade_cheek_${bTag}`, cheekGeo, matIron);
      cheek.position.set(0, -L.shaftLen, 0);
      if (sx < 0) cheek.rotation.y = Math.PI;
      axeOffset.add(cheek);
    }
    bladeGeo.dispose();
    cheekGeo.dispose();

    if (bladeStyle === 'spiked_pendulum') {
      const spikePts = [
        [-0.042 * S, 0.02 * S], [0.042 * S, 0.02 * S], [0, -0.21 * S]
      ];
      const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.030 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2
      }));
      const bottomSpike = markNamedPart(makeMesh('axe_bottom_spike', spikeGeo, matBlade));
      bottomSpike.position.set(0, -L.shaftLen - 0.11 * S, 0);
      axeOffset.add(bottomSpike);
      spikeGeo.dispose();

      const barbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.11 * S, 6)));
      for (const sx of [-1, 1]) {
        const barb = makeMesh(`axe_upper_barb_${sx > 0 ? 'l' : 'r'}`, barbGeo, matBrass);
        barb.position.set(sx * 0.11 * S, -L.shaftLen + 0.14 * S, 0);
        barb.rotation.z = -sx * 0.65;
        axeOffset.add(barb);
      }
      barbGeo.dispose();
    }
  }

  // --- Wall-Mounted Trap Trigger Lever on Right Pillar (lever_pivot) ---
  const leverBoxX = -L.archHalfW;
  const leverBoxZ = L.pillarD * 0.5 + 0.028 * S;
  const switchBoxGeo = makeRecessedPanel(0.15 * S, 0.26 * S, 0.068 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
  const switchBox = markNamedPart(makeMesh('trap_lever_housing', switchBoxGeo, matIron));
  switchBox.position.set(leverBoxX, L.leverY, leverBoxZ);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX, L.leverY, leverBoxZ + 0.015 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: clampedSwingDeg !== 0 ? 1 : 0
  }));
  const leverPreviewRad = clampedSwingDeg !== 0 ? -0.58 : 0.45;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_handle_offset', { rot: [leverPreviewRad, 0, 0] });

  makeStrutBetween('lever_arm_bar', [0, 0, -0.015 * S], [0, 0.02 * S, 0.22 * S], [0.018 * S, 0.014 * S], matBlade, {
    embed: 0.008 * S, parent: leverOffset
  });
  const leverKnob = makeMesh('lever_grip_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 1))), matEmissive, false);
  leverKnob.position.set(0, 0.022 * S, 0.23 * S);
  leverOffset.add(leverKnob);

  // --- Optional Side Pillar Fire Braziers (hasSideBraziers structure knob) ---
  if (hasSideBraziers) {
    const bowlPairs = [
      [0, 0], [0.055 * S, 0], [0.075 * S, 0.035 * S],
      [0.125 * S, 0.095 * S], [0.135 * S, 0.135 * S],
      [0.105 * S, 0.135 * S], [0.085 * S, 0.065 * S], [0, 0.055 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlPairs, 12);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.032 * S, 0.008 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.archHalfW;
      const by = L.plinthH + L.pillarSpanH * 0.64;
      const bz = L.pillarD * 0.5 + 0.012 * S;

      const mPlate = makeMesh(`brazier_plate_${tag}`, mountPlateGeo, matIron);
      mPlate.position.set(bx, by, bz);
      animGroup.add(mPlate);

      makeStrutBetween(`brazier_arm_top_${tag}`, [bx, by + 0.05 * S, bz], [bx, by + 0.08 * S, bz + 0.18 * S], 0.016 * S, matIron, {
        embed: 0.012 * S, parent: animGroup
      });
      makeStrutBetween(`brazier_arm_bot_${tag}`, [bx, by - 0.07 * S, bz], [bx, by + 0.06 * S, bz + 0.17 * S], 0.014 * S, matBrass, {
        embed: 0.012 * S, parent: animGroup
      });

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, by + 0.04 * S, bz + 0.19 * S);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmissive, false);
      ember.position.set(bx, by + 0.165 * S, bz + 0.19 * S);
      ember.scale.set(1.0, 1.35, 1.0);
      ember.rotation.y = sx * 0.4;
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
    mountPlateGeo.dispose();
  }

  rivetGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, 0.072 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', axeOffset, [0, -L.shaftLen, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.archHalfW, (L.beamY - L.beamH * 0.5) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.beamY - L.beamH * 0.5) * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.archHalfW, (L.beamY - L.beamH * 0.5) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.beamY - L.beamH * 0.5) * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_crossbeam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY + 0.04 * S, 0],
    halfExtents: [L.beamW * 0.52, (L.beamH + 0.10 * S) * 0.5, (L.beamD + 0.08 * S) * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_axe_head',
    type: 'box',
    parentNode: axeOffset,
    center: [0, -L.shaftLen, 0],
    halfExtents: [L.bladeHalfW, 0.24 * S, 0.07 * S],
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