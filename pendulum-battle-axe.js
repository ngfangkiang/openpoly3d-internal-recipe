// Asset: pendulum_battle_axe | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing dungeon stone archway with overhead trunnion gearhouse, side trigger lever, and swinging double-bitted pendulum battle axe.

export const meta = {
  id: 'pendulum_battle_axe',
  name: 'Pendulum Battle Axe',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trap', 'swinging_pendulum', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pendulum', 'battle_axe', 'axe', 'hazard', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Center floor pressure-plate zone beneath the swinging axe arc for bait loot or floor VFX',
    top_stack: 'Top keystone plinth of the stone archway for braziers, torches, or dungeon banners',
    blade_fx_slot: 'Lower edge of the swinging battle axe head for slash-trail or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crypt',
      options: ['iron_crypt', 'obsidian_forge', 'gilded_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.35,
      max: 3.40,
      step: 0.05
    },
    hasGuardSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.22,
      min: -1.0,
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Iron Crypt Pendulum',
      values: { colorway: 'iron_crypt', accentColor: '', archHeight: 2.85, hasGuardSpikes: true, swingAngle: 0.22, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Trap',
      values: { colorway: 'iron_crypt', accentColor: '', archHeight: 2.35, hasGuardSpikes: false, swingAngle: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Citadel Guillotine',
      values: { colorway: 'gilded_citadel', accentColor: '', archHeight: 3.35, hasGuardSpikes: true, swingAngle: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Obsidian Forge Night Trap',
      values: { colorway: 'obsidian_forge', accentColor: '#FF3B6B', archHeight: 2.95, hasGuardSpikes: true, swingAngle: -0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Gilded Archway',
      values: { colorway: 'gilded_citadel', accentColor: '#00E5FF', archHeight: 2.75, hasGuardSpikes: false, swingAngle: -0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'floor_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crypt', 'obsidian_forge', 'gilded_citadel'], 'iron_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archHeight = clamp(options.archHeight, 2.35, 3.40, 2.85);
  const hasGuardSpikes = options.hasGuardSpikes !== undefined ? Boolean(options.hasGuardSpikes) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.22);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, archHeight, hasGuardSpikes, swingAngle, nightMode, scale: scaleVal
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
    iron_crypt:     { stone: '#6E7684', stoneDark: '#4D5461', wood: '#6E4726', iron: '#383F49', steel: '#BCC7D4', brass: '#D4A24C', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#3E424D', stoneDark: '#2A2D36', wood: '#4D3222', iron: '#282D35', steel: '#A8B6C8', brass: '#C87F3A', rune: '#FF3B6B' },
    gilded_citadel: { stone: '#8E8A80', stoneDark: '#69655C', wood: '#7D4E2A', iron: '#3E4450', steel: '#CAD5E2', brass: '#E2B44B', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const archH = archHeight * S;
  const sillH = 0.085 * S;
  const sillD = 0.62 * S;
  const plinthH = 0.22 * S;
  const pillarW = 0.36 * S;
  const pillarD = 0.42 * S;
  const beamH = 0.30 * S;
  const beamD = 0.46 * S;
  const keystoneH = 0.22 * S;
  const axleY = archH - beamH - 0.14 * S;
  const armLen = Math.max(1.20 * S, axleY - 0.56 * S);
  const axeHalfW = 0.38 * S;
  const axeHalfH = 0.24 * S;
  const maxSwingDeg = 38;
  const maxSwingRad = (maxSwingDeg * Math.PI) / 180;
  const swingRad = swingAngle * maxSwingRad;
  const sweepClearX = armLen * Math.sin(maxSwingRad) + axeHalfW * Math.cos(maxSwingRad) + 0.12 * S;
  const pillarInnerX = Math.max(1.12 * S, sweepClearX);
  const pillarX = pillarInnerX + pillarW * 0.5;
  const beamW = (pillarX + pillarW * 0.5 + 0.16 * S) * 2;
  const pillarH = archH - beamH - plinthH;
  const archTopY = archH + keystoneH;
  const rAxle = 0.055 * S;
  const rHub = 0.125 * S;
  const rCog = 0.19 * S;
  const rRivet = 0.015 * S;
  const rCrystal = 0.068 * S;

  const L = strictLayout({
    S, archH, sillH, sillD, plinthH, pillarW, pillarD, beamH, beamD, keystoneH,
    axleY, armLen, axeHalfW, axeHalfH, maxSwingDeg, maxSwingRad, swingRad,
    pillarInnerX, pillarX, beamW, pillarH, archTopY,
    rAxle, rHub, rCog, rRivet, rCrystal,
    smooth: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_arch_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_arch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_axe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE7B3', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.65, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_arch_wood) matByName.mat_arch_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rCol);
      setDayEmissive(matByName.mat_trap_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rCol, 1.45);
    }
  });

  // 1. Floor Threshold Sill & Recessed Pressure Plate
  const sillW = L.pillarInnerX * 2 + 0.06 * S;
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(sillW, L.sillH, L.sillD, 0.018 * S, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('trap_floor_sill', sillGeo, matStoneDark));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const plateW = 0.68 * S;
  const plateD = 0.44 * S;
  const plateH = 0.028 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plateW, plateH, plateD, 0.055 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' }));
  const plateMesh = markNamedPart(makeMesh('trap_pressure_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.sillH + plateH * 0.5 - 0.004 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matFloorRuneDecal = makeCanvasDecal('mat_floor_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.80, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.20, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP', w * 0.5, h * 0.5, w * 0.52);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.30,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });
  mountSurfaceDecal('floor_rune_seal', plateMesh, matFloorRuneDecal, [0.30 * S, 0.30 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Twin Stone Archway Pillars, Plinths, Iron Bands & Capitals
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.12 * S, L.plinthH, L.pillarD + 0.12 * S, 0.022 * S, 2, L.smooth, 0.92));
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.024 * S, 2, L.smooth, 0.90));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.10 * S, 0.14 * S, L.pillarD + 0.10 * S, 0.018 * S, 2, L.smooth, 1.08));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.024 * S, 0.058 * S, L.pillarD + 0.024 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const pillarLeftMeshes = [];
  const pillarRightMeshes = [];

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.pillarX;
    const pList = sx > 0 ? pillarLeftMeshes : pillarRightMeshes;

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${sideTag}`, plinthGeo, matStoneDark));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    pList.push(plinth);

    const shaft = markNamedPart(makeMesh(`pillar_shaft_${sideTag}`, shaftGeo, matStone));
    shaft.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.01 * S, 0);
    animGroup.add(shaft);
    pList.push(shaft);

    const cap = makeMesh(`pillar_cap_${sideTag}`, capGeo, matStoneDark);
    cap.position.set(px, L.archH - L.beamH - 0.06 * S, 0);
    animGroup.add(cap);
    pList.push(cap);

    for (const [bIdx, bFrac] of [[1, 0.24], [2, 0.68]]) {
      const bandY = L.plinthH + L.pillarH * bFrac;
      const band = makeMesh(`pillar_band_${sideTag}_${bIdx}`, bandGeo, matIron);
      band.position.set(px, bandY, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`pillar_rivet_${sideTag}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, bandY, sz * (L.pillarD * 0.5 + 0.014 * S));
        animGroup.add(rv);
      }
    }

    // Diagonal knee-brace strut connecting pillar inner top to overhead beam
    const braceStart = [px - sx * (L.pillarW * 0.42), L.archH - L.beamH - 0.34 * S, 0];
    const braceEnd = [px - sx * (L.pillarW * 0.42 + 0.30 * S), L.archH - L.beamH + 0.02 * S, 0];
    makeStrutBetween(`arch_brace_${sideTag}`, braceStart, braceEnd, [0.036 * S, 0.036 * S], matIron, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); bandGeo.dispose();

  // 3. Overhead Timber-and-Stone Crossbeam Lintel & Keystone Plinth
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024 * S, 2, L.smooth));
  const beamMesh = markNamedPart(makeMesh('arch_lintel_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.archH - L.beamH * 0.5, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.08 * S, 0.075 * S, L.beamD + 0.08 * S, 0.016 * S, 2, L.smooth));
  const beamCap = makeMesh('arch_lintel_cap', beamCapGeo, matStoneDark);
  beamCap.position.set(0, L.archH + 0.028 * S, 0);
  animGroup.add(beamCap);
  beamCapGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.keystoneH, L.beamD + 0.04 * S, 0.022 * S, 2, L.smooth, 0.84));
  const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matStone));
  keystoneMesh.position.set(0, L.archH + L.keystoneH * 0.5 - 0.01 * S, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  // Iron straps wrapping lintel ends
  const lintelStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.beamH + 0.028 * S, L.beamD + 0.028 * S, 0.010 * S, 1, 2.8));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const strap = makeMesh(`lintel_strap_${sTag}`, lintelStrapGeo, matIron);
    strap.position.set(sx * (L.pillarX), L.archH - L.beamH * 0.5, 0);
    animGroup.add(strap);
  }
  lintelStrapGeo.dispose();

  // Arcane Core Crystal inside Keystone (Standard core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archH + L.keystoneH * 0.45, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  for (const [cTag, sz] of [['f', 1], ['b', -1]]) {
    const cr = makeMesh(`keystone_core_gem_${cTag}`, crystalGeo, matRune, false);
    cr.position.set(0, 0, sz * (L.beamD * 0.5 + 0.018 * S));
    cr.scale.set(0.85, 1.25, 0.65);
    corePivot.add(cr);
  }
  crystalGeo.dispose();

  // 4. Overhead Trunnion Housing, Z-Axle & Back-3/4 Cogwheel Escapement
  const cheekPts = [
    [-0.22 * S, 0.16 * S], [0.22 * S, 0.16 * S],
    [0.16 * S, -0.14 * S], [0.09 * S, -0.20 * S],
    [-0.09 * S, -0.20 * S], [-0.16 * S, -0.14 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.055 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  for (const [cTag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = markNamedPart(makeMesh(`trunnion_cheek_${cTag}`, cheekGeo, matIron));
    cheek.position.set(0, L.axleY + 0.04 * S, sz * (0.14 * S));
    animGroup.add(cheek);

    const bush = makeMesh(`trunnion_bushing_${cTag}`, new THREE.TorusGeometry(L.rAxle * 1.18, 0.018 * S, 8, 16), matBrass);
    bush.position.set(0, L.axleY, sz * (0.172 * S));
    animGroup.add(bush);
  }
  cheekGeo.dispose();

  const axlePts = [
    [0, -0.24 * S], [L.rAxle * 1.15, -0.24 * S], [L.rAxle * 1.15, -0.20 * S],
    [L.rAxle, -0.19 * S], [L.rAxle, 0.19 * S],
    [L.rAxle * 1.15, 0.20 * S], [L.rAxle * 1.15, 0.24 * S], [0, 0.24 * S]
  ];
  const axleGeo = makeLatheProfile(axlePts, 14);
  const axleMesh = markNamedPart(makeMesh('pendulum_axle_shaft', axleGeo, matSteel));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Rear ratchet cogwheel for rich back_34 silhouette
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rCog, L.rCog * 0.76, 0.48), 0.042 * S, 0.008 * S,
    { axis: 'z', bevelSegments: 1 }
  ));
  const cogRear = markNamedPart(makeMesh('escapement_cog_rear', cogGeo, matBrass));
  cogRear.position.set(0, L.axleY, -0.215 * S);
  animGroup.add(cogRear);
  cogGeo.dispose();

  // 5. Side Trigger Mechanism & Interactive Reset Lever (Macro Asymmetry + hinge_mechanism lever_pivot)
  const leverBoxY = L.plinthH + L.pillarH * 0.42;
  const leverBoxX = -L.pillarX - L.pillarW * 0.5 - 0.055 * S;
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.26 * S, 0.20 * S, 0.016 * S, 2, L.smooth));
  const leverBox = markNamedPart(makeMesh('trigger_lever_box', leverBoxGeo, matIron));
  leverBox.position.set(leverBoxX, leverBoxY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX - 0.045 * S, leverBoxY, 0], {
    role: 'trap_trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: swingAngle > 0 ? 0.65 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_handle_offset', { rot: [swingAngle >= 0 ? -0.42 : 0.35, 0, 0] });
  makeStrutBetween('lever_arm', [0, 0, 0], [-0.04 * S, 0.24 * S, 0], [0.018 * S, 0.014 * S], matSteel, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.022 * S, 2, 2.2));
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matRune, false));
  leverKnob.position.set(-0.04 * S, 0.255 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Swinging Pendulum Pivot & Double-Bitted Battle Axe Assembly
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxSwingDeg, L.maxSwingDeg] },
    idleMotion: { swayAmpDeg: L.maxSwingDeg * 0.85, swayHz: 0.55 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Upper Hub Collar & Counterweight Fin
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHub * 1.9, L.rHub * 2.1, 0.16 * S, 0.028 * S, 2, L.smooth));
  const hubMesh = markNamedPart(makeMesh('pendulum_hub', hubGeo, matIron));
  hubMesh.position.set(0, 0, 0);
  pendulumOffset.add(hubMesh);
  hubGeo.dispose();

  const cwPts = [[-0.07 * S, 0.06 * S], [0.07 * S, 0.06 * S], [0.11 * S, 0.22 * S], [0, 0.30 * S], [-0.11 * S, 0.22 * S]];
  const cwGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cwPts, 0.065 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const cwMesh = makeMesh('pendulum_counterweight', cwGeo, matBrass);
  cwMesh.position.set(0, 0.04 * S, 0);
  pendulumOffset.add(cwMesh);
  cwGeo.dispose();

  // Main Pendulum Arm Shaft (Tapered Tube + Twin Forged Side Ribs + Binding Bands)
  const shaftPts = [
    [0, -0.06 * S, 0],
    [0, -L.armLen * 0.45, 0],
    [0, -L.armLen * 0.85, 0],
    [0, -L.armLen - 0.06 * S, 0]
  ];
  const shaftRadii = [0.048 * S, 0.042 * S, 0.046 * S, 0.052 * S];
  const armShaftGeo = makeTaperedTube(shaftPts, shaftRadii, 12, 10, { profile: 'round' });
  const armShaftMesh = markNamedPart(makeMesh('pendulum_shaft', armShaftGeo, matWood));
  pendulumOffset.add(armShaftMesh);
  armShaftGeo.dispose();

  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `pendulum_rib_${rTag}`,
      [sx * 0.052 * S, -0.08 * S, 0],
      [sx * 0.062 * S, -L.armLen + 0.04 * S, 0],
      [0.016 * S, 0.018 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: pendulumOffset }
    );
  }

  const armBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.055 * S, 0.115 * S, 0.012 * S, 1, 2.8));
  for (const [abIdx, abFrac] of [[1, 0.28], [2, 0.62]]) {
    const ab = makeMesh(`pendulum_band_${abIdx}`, armBandGeo, matBrass);
    ab.position.set(0, -L.armLen * abFrac, 0);
    pendulumOffset.add(ab);
  }
  armBandGeo.dispose();

  // Double-Bitted Crescent Battle Axe Head (Hero Silhouette)
  const axeY = -L.armLen;
  const axeBodyPts = [
    [0, L.axeHalfH * 0.52],
    [L.axeHalfW * 0.24, L.axeHalfH * 0.44],
    [L.axeHalfW * 0.62, L.axeHalfH * 0.92],
    [L.axeHalfW * 0.88, L.axeHalfH * 0.45],
    [L.axeHalfW * 0.92, -L.axeHalfH * 0.06],
    [L.axeHalfW * 0.80, -L.axeHalfH * 0.68],
    [L.axeHalfW * 0.48, -L.axeHalfH * 0.96],
    [L.axeHalfW * 0.20, -L.axeHalfH * 0.48],
    [0, -L.axeHalfH * 0.56],
    [-L.axeHalfW * 0.20, -L.axeHalfH * 0.48],
    [-L.axeHalfW * 0.48, -L.axeHalfH * 0.96],
    [-L.axeHalfW * 0.80, -L.axeHalfH * 0.68],
    [-L.axeHalfW * 0.92, -L.axeHalfH * 0.06],
    [-L.axeHalfW * 0.88, L.axeHalfH * 0.45],
    [-L.axeHalfW * 0.62, L.axeHalfH * 0.92],
    [-L.axeHalfW * 0.24, L.axeHalfH * 0.44]
  ];
  const axeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeBodyPts, 0.056 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const axeBodyMesh = markNamedPart(makeMesh('axe_head_body', axeBodyGeo, matIron));
  axeBodyMesh.position.set(0, axeY, 0);
  pendulumOffset.add(axeBodyMesh);
  axeBodyGeo.dispose();

  // Honed Steel Cutting Edges (Stepped thinner in Z, wider in X -> zero Z-fighting)
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    const edgePts = [
      [sx * L.axeHalfW * 0.56, L.axeHalfH * 0.94],
      [sx * L.axeHalfW * 0.94, L.axeHalfH * 0.52],
      [sx * L.axeHalfW * 1.02, -L.axeHalfH * 0.04],
      [sx * L.axeHalfW * 0.88, -L.axeHalfH * 0.72],
      [sx * L.axeHalfW * 0.46, -L.axeHalfH * 1.02],
      [sx * L.axeHalfW * 0.54, -L.axeHalfH * 0.68],
      [sx * L.axeHalfW * 0.76, -L.axeHalfH * 0.06],
      [sx * L.axeHalfW * 0.68, L.axeHalfH * 0.48]
    ];
    if (sx < 0) edgePts.reverse();
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, 0.026 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const edgeMesh = markNamedPart(makeMesh(`axe_cutting_edge_${eTag}`, edgeGeo, matSteel));
    edgeMesh.position.set(0, axeY, 0);
    pendulumOffset.add(edgeMesh);
    edgeGeo.dispose();
  }

  // Central Forged Axe Socket Collar, Rivets & Glowing Rune Core
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.25 * S, 0.135 * S, 0.022 * S, 2, L.smooth));
  const collarMesh = markNamedPart(makeMesh('axe_socket_collar', collarGeo, matBrass));
  collarMesh.position.set(0, axeY, 0);
  pendulumOffset.add(collarMesh);
  collarGeo.dispose();

  const axeRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
    const ar = makeMesh(`axe_collar_rune_${fTag}`, axeRuneGeo, matRune, false);
    ar.position.set(0, axeY, sz * 0.072 * S);
    ar.scale.set(0.85, 1.35, 0.55);
    pendulumOffset.add(ar);

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`axe_collar_rivet_${fTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      rv.position.set(sx * 0.062 * S, axeY + 0.082 * S, sz * 0.068 * S);
      pendulumOffset.add(rv);
    }
  }
  axeRuneGeo.dispose();

  // Lower Spear-Point Pommel Spike (Watertight Lathe)
  const spikePts = [
    [0, -0.22 * S], [0.012 * S, -0.18 * S], [0.044 * S, -0.06 * S],
    [0.056 * S, 0], [0, 0]
  ];
  const botSpikeGeo = makeLatheProfile(spikePts, 10);
  const botSpikeMesh = markNamedPart(makeMesh('axe_bottom_spike', botSpikeGeo, matSteel));
  botSpikeMesh.position.set(0, axeY - 0.10 * S, 0);
  pendulumOffset.add(botSpikeMesh);
  botSpikeGeo.dispose();

  // 7. Structure Knob: Guard Spikes, Tension Chains & Outer Archway Lanterns
  if (hasGuardSpikes) {
    const guardSpikePts = [
      [0, 0], [0.042 * S, 0], [0.034 * S, 0.05 * S], [0.012 * S, 0.16 * S], [0, 0.19 * S]
    ];
    const guardSpikeGeo = makeLatheProfile(guardSpikePts, 8);
    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.05 * S, 0.15 * S, 0.012 * S, 1, 2.5));
    const lanternGlassGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.014 * S, 1, 2.4);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const outerX = sx * (L.pillarX + L.pillarW * 0.5);

      // 3 outer flank guard spikes per pillar (pointing outward, zero swing interference)
      for (const [spIdx, yFrac] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
        const sp = makeMesh(`guard_spike_${sTag}_${spIdx}`, guardSpikeGeo, matSteel);
        sp.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        sp.position.set(outerX - sx * 0.015 * S, L.plinthH + L.pillarH * yFrac, 0);
        animGroup.add(sp);
      }

      // Upper diagonal tension tie-rod from keystone flank to outer beam end
      makeStrutBetween(
        `keystone_tie_${sTag}`,
        [sx * 0.24 * S, L.archH + L.keystoneH * 0.65, 0],
        [sx * (L.pillarX + 0.08 * S), L.archH + 0.04 * S, 0],
        [0.018 * S, 0.018 * S],
        matBrass,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );

      // Hanging Dungeon Sconce Lantern on upper outer pillar flank
      const lanY = L.archH - L.beamH - 0.18 * S;
      const lanX = outerX + sx * 0.22 * S;
      makeStrutBetween(
        `lantern_arm_${sTag}`,
        [outerX - sx * 0.02 * S, lanY + 0.14 * S, 0],
        [lanX, lanY + 0.14 * S, 0],
        [0.018 * S, 0.015 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_chain_${sTag}`,
        [lanX, lanY + 0.14 * S, 0],
        [lanX, lanY + 0.04 * S, 0],
        [0.012 * S, 0.012 * S],
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
      const lTop = makeMesh(`lantern_cap_${sTag}`, lanternCapGeo, matIron);
      lTop.position.set(lanX, lanY + 0.02 * S, 0);
      animGroup.add(lTop);

      const lBot = makeMesh(`lantern_base_${sTag}`, lanternCapGeo, matIron);
      lBot.position.set(lanX, lanY - 0.16 * S, 0);
      animGroup.add(lBot);

      const lGlass = makeMesh(`lantern_glass_${sTag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lanX, lanY - 0.07 * S, 0);
      animGroup.add(lGlass);

      const lCore = makeMesh(`lantern_flame_${sTag}`, lanternCoreGeo, matRune, false);
      lCore.position.set(lanX, lanY - 0.07 * S, 0);
      animGroup.add(lCore);
    }

    guardSpikeGeo.dispose(); lanternCapGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.sillH + plateH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('blade_fx_slot', pendulumOffset, [0, axeY - L.axeHalfH * 0.95, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  addAutoCollider(pillarLeftMeshes, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarRightMeshes, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([beamMesh, keystoneMesh], { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([axeBodyMesh, collarMesh], { name: 'col_pendulum_axe', type: 'box', parentNode: pendulumOffset, layer: 'mechanism' });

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