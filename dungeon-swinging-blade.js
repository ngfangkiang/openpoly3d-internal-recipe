// Asset: dungeon_swinging_blade | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_swinging_blade',
  name: 'Dungeon Swinging Blade Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'blade', 'pendulum', 'hazard', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Floor corridor center beneath the pendulum arc for loot bait or rune VFX',
    top_stack: 'Top center of archway keystone crown for braziers, gargoyles, or status props',
    blade_fx: 'Bottom cutting edge of the swinging blade for slash trail or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'rusted_catacomb', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.70,
      min: 2.20,
      max: 3.30,
      step: 0.10
    },
    bladeStyle: {
      type: 'select',
      group: 'structure',
      default: 'crescent_scythe',
      options: ['crescent_scythe', 'double_axe', 'serrated_cleaver']
    },
    hasFloorTrigger: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: -1.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crypt Scythe',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        archHeight: 2.70,
        bladeStyle: 'crescent_scythe',
        hasFloorTrigger: true,
        swingAngle: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Catacomb Cleaver',
      values: {
        colorway: 'rusted_catacomb',
        accentColor: '',
        archHeight: 2.20,
        bladeStyle: 'serrated_cleaver',
        hasFloorTrigger: false,
        swingAngle: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sanctum Executioner',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '',
        archHeight: 3.30,
        bladeStyle: 'double_axe',
        hasFloorTrigger: true,
        swingAngle: -0.55,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Cursed Night Pendulum',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#FF3B6B',
        archHeight: 2.80,
        bladeStyle: 'crescent_scythe',
        hasFloorTrigger: true,
        swingAngle: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Gilded Twin-Axe Gate',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '#FF9E2C',
        archHeight: 2.50,
        bladeStyle: 'double_axe',
        hasFloorTrigger: false,
        swingAngle: -0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'dungeon_wall_lever_switch',
    'dungeon_brazier_stand',
    'dungeon_iron_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'rusted_catacomb', 'gilded_sanctum'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archHeight = clamp(options.archHeight, 2.20, 3.30, 2.70);
  const bladeStyle = pick(options.bladeStyle, ['crescent_scythe', 'double_axe', 'serrated_cleaver'], 'crescent_scythe');
  const hasFloorTrigger = options.hasFloorTrigger !== undefined ? Boolean(options.hasFloorTrigger) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, archHeight, bladeStyle, hasFloorTrigger, swingAngle, nightMode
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
    obsidian_crypt: {
      stone: '#5E6673',
      stoneTrim: '#454C57',
      wood: '#6B482C',
      iron: '#363D47',
      blade: '#C2CDD9',
      brass: '#D4A24C',
      rune: '#00E5FF'
    },
    rusted_catacomb: {
      stone: '#7A756B',
      stoneTrim: '#5B554C',
      wood: '#7A5030',
      iron: '#4C3B33',
      blade: '#AEB6BF',
      brass: '#B87B3E',
      rune: '#FF9E2C'
    },
    gilded_sanctum: {
      stone: '#8B877E',
      stoneTrim: '#6A655C',
      wood: '#8A5630',
      iron: '#3A414A',
      blade: '#D4DEE8',
      brass: '#E2B44F',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = archHeight / 2.70;
  const maxSwingDeg = 38;
  const maxSwingRad = (maxSwingDeg * Math.PI) / 180;
  const swingRad = swingAngle * maxSwingRad;

  const plinthH = 0.24 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.64 * S;
  const pillarW = 0.38 * S;
  const pillarD = 0.44 * S;
  const beamH = 0.30 * S;
  const beamD = 0.46 * S;
  const beamY = archHeight - beamH * 0.5;
  const pillarH = beamY - beamH * 0.5 - plinthH + 0.03 * S;
  const axleY = beamY - 0.02 * S;

  const bladeHalfH = 0.25 * S;
  const bladeCenterY = 0.58 * S;
  const armLen = axleY - bladeCenterY;
  const pillarInnerX = (armLen + bladeHalfH) * Math.sin(maxSwingRad) + 0.14 * S;
  const pillarX = pillarInnerX + pillarW * 0.5;
  const totalSpanW = pillarX * 2 + pillarW + 0.24 * S;
  const floorSlabH = 0.055 * S;
  const crownTopY = beamY + beamH * 0.5 + 0.34 * S;

  const L = strictLayout({
    S,
    archHeight,
    maxSwingDeg,
    maxSwingRad,
    swingRad,
    plinthH,
    plinthW,
    plinthD,
    pillarW,
    pillarD,
    pillarH,
    beamH,
    beamD,
    beamY,
    axleY,
    bladeHalfH,
    bladeCenterY,
    armLen,
    pillarInnerX,
    pillarX,
    totalSpanW,
    floorSlabH,
    crownTopY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_trap_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBlade = makeMat('mat_trap_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_trim) matByName.mat_trap_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_blade) matByName.mat_trap_blade.color.set(p.blade);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.45);
    }
  });

  // ---- 1. Twin Stone Plinths, Tapered Pillars, Iron Collars & Rivets ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.56, L.plinthD, 0.022 * S, 2, smoothVal));
  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.plinthH * 0.48, L.plinthD * 0.86, 0.018 * S, 2, smoothVal));
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, 2, smoothVal, 0.92));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.24, 0.14 * S, L.pillarD * 1.22, 0.018 * S, 2, smoothVal));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.08, 0.095 * S, L.pillarD * 1.08, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    const pBot = markNamedPart(makeMesh(`trap_plinth_base_${side}`, plinthBotGeo, matStoneTrim));
    pBot.position.set(px, L.plinthH * 0.28, 0);
    animGroup.add(pBot);

    const pTop = makeMesh(`trap_plinth_cap_${side}`, plinthTopGeo, matStone);
    pTop.position.set(px, L.plinthH * 0.76, 0);
    animGroup.add(pTop);

    const pillar = markNamedPart(makeMesh(`trap_pillar_${side}`, pillarGeo, matStone));
    pillar.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.015 * S, 0);
    pillar.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(pillar);

    const capital = makeMesh(`trap_capital_${side}`, capitalGeo, matStoneTrim);
    capital.position.set(px, L.beamY - L.beamH * 0.5 - 0.055 * S, 0);
    animGroup.add(capital);

    for (const [ci, cyFrac] of [[1, 0.24], [2, 0.72]]) {
      const cy = L.plinthH + L.pillarH * cyFrac;
      const collar = makeMesh(`trap_pillar_collar_${side}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        for (const rx of [-0.11 * S, 0.11 * S]) {
          const riv = makeMesh(`trap_collar_rivet_${side}_${ci}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? '1' : '2'}`, rivetGeo, matBrass);
          riv.position.set(px + rx, cy, sz * (L.pillarD * 0.54 + 0.008 * S));
          animGroup.add(riv);
        }
      }
    }

    // High corner diagonal knee brace (stays far above blade sweep envelope)
    const braceStart = [sx * (L.pillarInnerX + 0.02 * S), L.beamY - L.beamH * 0.5 - 0.42 * S, 0];
    const braceEnd = [sx * (L.pillarInnerX - 0.34 * S), L.beamY - L.beamH * 0.5 + 0.02 * S, 0];
    makeStrutBetween(`trap_knee_brace_${side}`, braceStart, braceEnd, [0.044 * S, 0.044 * S], matIron, {
      embed: 0.025 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }
  plinthBotGeo.dispose();
  plinthTopGeo.dispose();
  pillarGeo.dispose();
  capitalGeo.dispose();
  collarGeo.dispose();

  // ---- 2. Overhead Timber/Iron Crossbeam, Keystone Crown & Gear Housing ----
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpanW, L.beamH, L.beamD, 0.024 * S, 2, smoothVal));
  const beamMesh = markNamedPart(makeMesh('trap_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpanW + 0.10 * S, 0.085 * S, L.beamD + 0.08 * S, 0.018 * S, 2, smoothVal));
  const beamCap = makeMesh('trap_beam_cap', beamCapGeo, matStoneTrim);
  beamCap.position.set(0, L.beamY + L.beamH * 0.5 + 0.032 * S, 0);
  animGroup.add(beamCap);
  beamCapGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.beamH + 0.036 * S, L.beamD + 0.036 * S, 0.010 * S, 1, 2.8));
  for (const [si, sxPos] of [[1, -L.pillarX], [2, -L.pillarX * 0.48], [3, L.pillarX * 0.48], [4, L.pillarX]]) {
    const strap = makeMesh(`trap_beam_strap_${si}`, strapGeo, matIron);
    strap.position.set(sxPos, L.beamY, 0);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Cast-iron twin yoke bearings bracketing the pendulum axle (front +Z and rear -Z)
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.075 * S, 0.016 * S, 2, 2.6));
  for (const sz of [-1, 1]) {
    const yoke = markNamedPart(makeMesh(`trap_axle_yoke_${sz > 0 ? 'f' : 'b'}`, yokeGeo, matIron));
    yoke.position.set(0, L.axleY, sz * (L.beamD * 0.5 + 0.032 * S));
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // Keystone crown block + twin exposed drive cogwheels on top of crossbeam
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.28 * S, 0.36 * S, 0.022 * S, 2, smoothVal, 0.84));
  const crownMesh = markNamedPart(makeMesh('trap_keystone_crown', crownGeo, matStone));
  crownMesh.position.set(0, L.beamY + L.beamH * 0.5 + 0.19 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rMainCog = 0.17 * S;
  const rSideCog = 0.11 * S;
  const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, rMainCog, rMainCog * 0.78, 0.46), 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, rSideCog, rSideCog * 0.74, 0.48), 0.055 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));

  const mainCogF = markNamedPart(makeMesh('trap_drive_cog_f', mainCogGeo, matBrass));
  mainCogF.position.set(0, L.axleY, L.beamD * 0.5 + 0.088 * S);
  animGroup.add(mainCogF);

  const mainCogB = makeMesh('trap_drive_cog_b', mainCogGeo, matIron);
  mainCogB.position.set(0, L.axleY, -(L.beamD * 0.5 + 0.088 * S));
  animGroup.add(mainCogB);

  for (const sx of [-1, 1]) {
    const sc = makeMesh(`trap_crown_cog_${sx > 0 ? 'l' : 'r'}`, sideCogGeo, matIron);
    sc.position.set(sx * 0.42 * S, L.beamY + L.beamH * 0.5 + 0.18 * S, 0);
    sc.rotation.z = sx * 0.35;
    animGroup.add(sc);
  }
  mainCogGeo.dispose();
  sideCogGeo.dispose();

  // Horizontal steel axle pin spanning through beam and cogs
  const rAxle = 0.052 * S;
  const axleHalfL = L.beamD * 0.5 + 0.14 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL],
    [rAxle * 0.75, -axleHalfL],
    [rAxle, -axleHalfL + 0.025 * S],
    [rAxle, axleHalfL - 0.025 * S],
    [rAxle * 0.75, axleHalfL],
    [0, axleHalfL]
  ], 12);
  const axlePin = markNamedPart(makeMesh('trap_axle_shaft', axleGeo, matBrass));
  axlePin.rotation.x = Math.PI * 0.5;
  axlePin.position.set(0, L.axleY, 0);
  animGroup.add(axlePin);
  axleGeo.dispose();

  // Hazard warning crest decal on front face of keystone crown
  const matWarningDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w - 28, h - 24);
    ctx2d.lineTo(28, h - 24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.62, w - 70);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('trap_crown_warning_decal', crownMesh, matWarningDecal, [0.20 * S, 0.20 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 3. Optional Floor Threshold, Recessed Pressure Plate & Reset Lever ----
  if (hasFloorTrigger) {
    const slabW = L.pillarInnerX * 2 + 0.08 * S;
    const slabD = 0.72 * S;
    const slabGeo = makeRecessedPanel(slabW, L.floorSlabH, slabD, 0.11 * S, L.floorSlabH * 0.45, 0.012 * S, { upAxis: '+y' });
    const slabMesh = markNamedPart(makeMesh('trap_floor_threshold', slabGeo, matStoneTrim));
    slabMesh.position.set(0, L.floorSlabH * 0.5, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const plateW = 0.74 * S;
    const plateD = 0.44 * S;
    const plateH = 0.032 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.009 * S, 2, 2.5));
    const plateMesh = markNamedPart(makeMesh('trap_pressure_plate', plateGeo, matStone));
    plateMesh.position.set(0, L.floorSlabH * 0.58 + plateH * 0.5, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`trap_plate_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        stud.position.set(sx * (plateW * 0.42), L.floorSlabH * 0.58 + plateH + 0.004 * S, sz * (plateD * 0.38));
        animGroup.add(stud);
      }
    }

    const matRuneDecal = makeCanvasDecal('mat_trap_rune_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#252B33';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - w * 0.32);
      ctx2d.lineTo(cx + w * 0.28, cy + w * 0.20);
      ctx2d.lineTo(cx - w * 0.28, cy + w * 0.20);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = runeHex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + w * 0.04, w * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.24,
      metalness: 0.15,
      emissive: runeHex,
      emissiveIntensity: nightMode ? 1.35 : 0.25,
      dayEmissive: runeHex,
      dayEmissiveIntensity: 0.25,
      nightEmissive: runeHex,
      nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('trap_floor_rune_decal', plateMesh, matRuneDecal, [0.34 * S, 0.34 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Side reset lever mounted on front face of right pillar (-X)
    const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.08 * S, 0.012 * S, 1, 2.6));
    const leverBox = markNamedPart(makeMesh('trap_lever_housing', leverBoxGeo, matIron));
    leverBox.position.set(-L.pillarX, 1.18 * S, L.pillarD * 0.5 + 0.03 * S);
    animGroup.add(leverBox);
    leverBoxGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.pillarX, 1.18 * S, L.pillarD * 0.5 + 0.065 * S], {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: 0.5
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0.48, 0, 0] });

    makeStrutBetween('trap_lever_rod', [0, 0, 0], [0, 0.22 * S, 0], [0.016 * S, 0.014 * S], matBrass, {
      embedA: 0.015 * S,
      embedB: 0.01 * S,
      radialSeg: 8,
      parent: leverOffset
    });
    const gripGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.005 * S],
      [0.034 * S, 0.035 * S],
      [0.030 * S, 0.075 * S],
      [0.016 * S, 0.090 * S],
      [0, 0.095 * S]
    ], 10);
    const leverGrip = makeMesh('trap_lever_grip', gripGeo, matWood);
    leverGrip.position.set(0, 0.21 * S, 0);
    leverOffset.add(leverGrip);
    gripGeo.dispose();

    const leverGem = makeMesh('trap_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matRune, false);
    leverGem.position.set(0, 0.315 * S, 0);
    leverOffset.add(leverGem);
  }
  rivetGeo.dispose();

  // ---- 4. Swinging Pendulum Assembly (Zeroed Rest Pose + Offset Sink) ----
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxSwingDeg, L.maxSwingDeg] },
    defaultOpenRatio: (swingAngle + 1.0) * 0.5
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Central trunnion hub drum
  const rHub = 0.11 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.11 * S],
    [rHub * 0.88, -0.11 * S],
    [rHub, -0.09 * S],
    [rHub, 0.09 * S],
    [rHub * 0.88, 0.11 * S],
    [0, 0.11 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('pendulum_axle_hub', hubGeo, matIron));
  hubMesh.rotation.x = Math.PI * 0.5;
  pendulumOffset.add(hubMesh);
  hubGeo.dispose();

  // Counterweight finial above axle
  makeStrutBetween('pendulum_counter_neck', [0, 0.06 * S, 0], [0, 0.26 * S, 0], [0.032 * S, 0.026 * S], matIron, {
    embed: 0.02 * S,
    radialSeg: 8,
    parent: pendulumOffset
  });
  const counterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 1)));
  const counterWeight = markNamedPart(makeMesh('pendulum_counterweight', counterGeo, matBrass));
  counterWeight.position.set(0, 0.30 * S, 0);
  pendulumOffset.add(counterWeight);
  counterGeo.dispose();

  // Reinforced twin-rail pendulum shaft descending from axle to blade collar
  const shaftEndY = -L.armLen + 0.14 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `pendulum_shaft_rail_${sz > 0 ? 'f' : 'b'}`,
      [0, -0.04 * S, sz * 0.034 * S],
      [0, shaftEndY, sz * 0.022 * S],
      [0.026 * S, 0.022 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: pendulumOffset }
    );
  }

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.125 * S, 0.010 * S, 1, 2.8));
  for (const [bi, frac] of [[1, 0.25], [2, 0.55], [3, 0.84]]) {
    const band = makeMesh(`pendulum_shaft_collar_${bi}`, bandGeo, matBrass);
    band.position.set(0, -L.armLen * frac, 0);
    pendulumOffset.add(band);
  }
  bandGeo.dispose();

  // Blade mounting socket + arcane core_pivot
  const bladeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.16 * S, 0.018 * S, 2, 2.5));
  const bladeCollar = markNamedPart(makeMesh('pendulum_blade_collar', bladeCollarGeo, matIron));
  bladeCollar.position.set(0, -L.armLen + 0.12 * S, 0);
  pendulumOffset.add(bladeCollar);
  bladeCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendulumOffset, [0, -L.armLen + 0.12 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
  for (const sz of [-1, 1]) {
    const coreGem = makeMesh(`pendulum_core_gem_${sz > 0 ? 'f' : 'b'}`, coreGeo, matRune, false);
    coreGem.position.set(0, 0, sz * 0.088 * S);
    coreGem.scale.set(0.85, 1.25, 0.55);
    corePivot.add(coreGem);
  }
  coreGeo.dispose();

  // ---- 5. Structure-Driven Blade Silhouettes ----
  if (bladeStyle === 'crescent_scythe') {
    const crescentPts = [
      [-0.58 * S, 0.18 * S],
      [-0.44 * S, 0.05 * S],
      [-0.22 * S, 0.04 * S],
      [0.0, 0.08 * S],
      [0.22 * S, 0.04 * S],
      [0.44 * S, 0.05 * S],
      [0.58 * S, 0.18 * S],
      [0.48 * S, -0.08 * S],
      [0.26 * S, -0.21 * S],
      [0.0, -0.25 * S],
      [-0.26 * S, -0.21 * S],
      [-0.48 * S, -0.08 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.026 * S, 0.012 * S, {
      axis: 'z',
      bevelSegments: 2,
      cornerRadius: 0.008 * S
    }));
    const bladeMesh = markNamedPart(makeMesh('pendulum_crescent_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, -L.armLen, 0);
    pendulumOffset.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
      [-0.36 * S, 0.08 * S],
      [0.0, 0.12 * S],
      [0.36 * S, 0.08 * S],
      [0.30 * S, -0.04 * S],
      [0.0, -0.07 * S],
      [-0.30 * S, -0.04 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.054 * S, 0.010 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    const spineMesh = makeMesh('pendulum_blade_spine', spineGeo, matBrass);
    spineMesh.position.set(0, -L.armLen + 0.015 * S, 0);
    pendulumOffset.add(spineMesh);
    spineGeo.dispose();
  } else if (bladeStyle === 'double_axe') {
    const axePts = [
      [-0.46 * S, 0.22 * S],
      [-0.14 * S, 0.10 * S],
      [0.14 * S, 0.10 * S],
      [0.46 * S, 0.22 * S],
      [0.54 * S, 0.02 * S],
      [0.46 * S, -0.20 * S],
      [0.14 * S, -0.10 * S],
      [-0.14 * S, -0.10 * S],
      [-0.46 * S, -0.20 * S],
      [-0.54 * S, 0.02 * S]
    ];
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, 0.030 * S, 0.013 * S, {
      axis: 'z',
      bevelSegments: 2,
      cornerRadius: 0.010 * S
    }));
    const axeMesh = markNamedPart(makeMesh('pendulum_double_axe', axeGeo, matBlade));
    axeMesh.position.set(0, -L.armLen + 0.02 * S, 0);
    pendulumOffset.add(axeMesh);
    axeGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.076 * S, 0.014 * S, 2, 2.4));
    const cheekMesh = makeMesh('pendulum_axe_cheek', cheekGeo, matBrass);
    cheekMesh.position.set(0, -L.armLen + 0.02 * S, 0);
    pendulumOffset.add(cheekMesh);
    cheekGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, -0.02 * S],
      [0.022 * S, -0.12 * S],
      [0, -0.19 * S]
    ], 8);
    const finial = makeMesh('pendulum_axe_finial', finialGeo, matIron);
    finial.position.set(0, -L.armLen - 0.06 * S, 0);
    pendulumOffset.add(finial);
    finialGeo.dispose();
  } else {
    const cleaverPts = [
      [-0.48 * S, 0.11 * S],
      [0.48 * S, 0.11 * S],
      [0.52 * S, -0.16 * S],
      [0.36 * S, -0.24 * S],
      [0.24 * S, -0.15 * S],
      [0.12 * S, -0.25 * S],
      [0.0, -0.15 * S],
      [-0.12 * S, -0.25 * S],
      [-0.24 * S, -0.15 * S],
      [-0.36 * S, -0.24 * S],
      [-0.52 * S, -0.16 * S]
    ];
    const cleaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleaverPts, 0.028 * S, 0.011 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const cleaverMesh = markNamedPart(makeMesh('pendulum_serrated_cleaver', cleaverGeo, matBlade));
    cleaverMesh.position.set(0, -L.armLen, 0);
    pendulumOffset.add(cleaverMesh);
    cleaverGeo.dispose();

    const weightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.5));
    const weightBar = makeMesh('pendulum_cleaver_weightbar', weightBarGeo, matIron);
    weightBar.position.set(0, -L.armLen + 0.095 * S, 0);
    pendulumOffset.add(weightBar);
    weightBarGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, hasFloorTrigger ? L.floorSlabH + 0.03 * S : 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('blade_fx', pendulumOffset, [0, -L.armLen - L.bladeHalfH * 0.85, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pillarX, L.archHeight * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.archHeight * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pillarX, L.archHeight * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.archHeight * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_crossbeam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY + 0.08 * S, 0],
    halfExtents: [L.totalSpanW * 0.5, L.beamH * 0.85, L.beamD * 0.58],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pendulum_blade',
    type: 'box',
    parentNode: pendulumOffset,
    center: [0, -L.armLen, 0],
    halfExtents: [0.56 * S, L.bladeHalfH, 0.08 * S],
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