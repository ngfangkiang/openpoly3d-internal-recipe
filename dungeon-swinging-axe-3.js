// Asset: dungeon_swinging_axe | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_swinging_axe',
  name: 'Dungeon Swinging Axe Trap',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'pendulum_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'axe', 'pendulum', 'hazard', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    blade_edge_fx: 'Cutting edge anchor on the swinging axe blade for arcane, fire, or slash trail VFX',
    top_stack: 'Top keystone plinth of the stone archway for mounting braziers, torches, or banners',
    trigger_rune_fx: 'Floor trigger center anchor for activation or warning status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'mossy_crypt', 'gilded_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.9,
      min: 2.4,
      max: 3.6,
      step: 0.1
    },
    bladeStyle: {
      type: 'select',
      group: 'structure',
      default: 'double_crescent',
      options: ['double_crescent', 'single_cleaver', 'serrated_halberd']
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
      label: 'Obsidian Crescent Trap',
      values: { colorway: 'obsidian_iron', accentColor: '', archHeight: 2.9, bladeStyle: 'double_crescent', hasFloorTrigger: true, swingAngle: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Cleaver',
      values: { colorway: 'mossy_crypt', accentColor: '', archHeight: 2.4, bladeStyle: 'single_cleaver', hasFloorTrigger: false, swingAngle: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Halberd',
      values: { colorway: 'gilded_vault', accentColor: '', archHeight: 3.6, bladeStyle: 'serrated_halberd', hasFloorTrigger: true, swingAngle: -0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Night Sentinel',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', archHeight: 3.0, bladeStyle: 'double_crescent', hasFloorTrigger: true, swingAngle: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Gilded Cleaver Gate',
      values: { colorway: 'gilded_vault', accentColor: '#FF3B6B', archHeight: 3.2, bladeStyle: 'single_cleaver', hasFloorTrigger: true, swingAngle: -0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'dungeon_wall_dart_turret',
    'iron_dungeon_portcullis',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'mossy_crypt', 'gilded_vault'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archHeight = clamp(options.archHeight, 2.4, 3.6, 2.9);
  const bladeStyle = pick(options.bladeStyle, ['double_crescent', 'single_cleaver', 'serrated_halberd'], 'double_crescent');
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
    obsidian_iron: { stone: '#68707D', stoneDark: '#474E5A', iron: '#343B46', steel: '#BCC8D4', brass: '#D4A24C', wood: '#6E4726', core: '#FF9E2C' },
    mossy_crypt:   { stone: '#6D7A6E', stoneDark: '#4B574D', iron: '#3A413E', steel: '#AAB8B4', brass: '#B89B58', wood: '#5E4228', core: '#3FB950' },
    gilded_vault:  { stone: '#868078', stoneDark: '#5D5750', iron: '#3C3633', steel: '#D0D6DC', brass: '#E6B84C', wood: '#7C4B27', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = archHeight / 2.9;
  const maxSwingRad = (45 * Math.PI) / 180;
  const swingRad = swingAngle * maxSwingRad;
  const plinthH = 0.22 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.62 * S;
  const pillarW = 0.36 * S;
  const pillarD = 0.42 * S;
  const beamH = 0.36 * S;
  const beamD = 0.46 * S;
  const beamY = archHeight - beamH * 0.5;
  const axleY = beamY - beamH * 0.5 - 0.16 * S;
  const armLen = axleY * 0.62;
  const bladeHalfW = (bladeStyle === 'single_cleaver' ? 0.34 : 0.42) * S;
  const bladeDrop = 0.24 * S;
  const maxReachX = (armLen + bladeDrop) * Math.sin(maxSwingRad) + bladeHalfW * Math.cos(maxSwingRad);
  const pillarSpanHalf = Math.max(archHeight * 0.52, maxReachX + pillarW * 0.5 + 0.14 * S);
  const pillarH = beamY - beamH * 0.42 - plinthH;
  const pillarCenterY = plinthH + pillarH * 0.5;
  const beamW = pillarSpanHalf * 2 + pillarW + 0.22 * S;
  const triggerW = Math.min(1.16 * S, (pillarSpanHalf - plinthW * 0.5) * 1.45);
  const triggerD = 0.84 * S;
  const triggerH = 0.064 * S;
  const leverY = plinthH + pillarH * 0.48;
  const rAxle = 0.052 * S;
  const rHub = 0.105 * S;
  const rCog = 0.145 * S;
  const rRivet = 0.015 * S;

  const L = strictLayout({
    S, archHeight, maxSwingRad, swingRad,
    plinthH, plinthW, plinthD, pillarW, pillarD, pillarH, pillarCenterY, pillarSpanHalf,
    beamH, beamD, beamW, beamY, axleY, armLen, bladeHalfW, bladeDrop,
    triggerW, triggerD, triggerH, leverY,
    rAxle, rHub, rCog, rRivet, hasFloorTrigger
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88 });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
  const matCore = makeMat('mat_trap_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_core) {
      matByName.mat_trap_core.color.set(cHex);
      setDayEmissive(matByName.mat_trap_core, cHex, 0.22);
      setNightEmissive(matByName.mat_trap_core, cHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.94 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.055 * S, 0.085 * S, L.pillarD + 0.055 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.14 * S, 0.14 * S, L.pillarD + 0.10 * S, 0.018 * S, { segments: 2, smoothness: smooth, taper: 1.12 }));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.036 * S, 0.055 * S, L.pillarD + 0.036 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const pillarRefs = [];

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarSpanHalf;

    const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matStoneDark));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pillar = markNamedPart(makeMesh(`gantry_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, L.pillarCenterY, 0);
    pillar.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(pillar);
    pillarRefs.push(pillar);

    const midCollar = makeMesh(`gantry_mid_collar_${tag}`, collarGeo, matStoneDark);
    midCollar.position.set(px, L.plinthH + L.pillarH * 0.50, 0);
    animGroup.add(midCollar);

    const capital = makeMesh(`gantry_capital_${tag}`, capitalGeo, matStoneDark);
    capital.position.set(px, L.beamY - L.beamH * 0.44 - 0.05 * S, 0);
    animGroup.add(capital);

    for (const [bIdx, frac] of [0.16, 0.82].entries()) {
      const band = makeMesh(`pillar_iron_band_${tag}_${bIdx + 1}`, bandGeo, matIron);
      band.position.set(px, L.plinthH + L.pillarH * frac, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        for (const rx of [-0.11 * S, 0.11 * S]) {
          const rv = makeMesh(`pillar_rivet_${tag}_${bIdx}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
          rv.position.set(px + rx, L.plinthH + L.pillarH * frac, sz * (L.pillarD * 0.5 + 0.022 * S));
          animGroup.add(rv);
        }
      }
    }

    const braceStart = [px - sx * (L.pillarW * 0.42), L.beamY - L.beamH * 0.5 - 0.36 * S, 0];
    const braceEnd = [px - sx * (L.pillarW * 0.5 + 0.24 * S), L.beamY - L.beamH * 0.34, 0];
    makeStrutBetween(`gantry_brace_${tag}`, braceStart, braceEnd, [0.028 * S, 0.032 * S], matIron, {
      embed: 0.03 * S, radialSeg: 8, parent: animGroup
    });

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    const finial = makeMesh(`gantry_finial_${tag}`, finialGeo, matIron);
    finial.scale.set(0.85, 1.45, 0.85);
    finial.position.set(px, L.archHeight + 0.095 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const capStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.14 * S, 0.075 * S, L.beamD + 0.08 * S, 0.014 * S, { segments: 2, smoothness: smooth }));
    const capStone = makeMesh(`gantry_cap_${tag}`, capStoneGeo, matStoneDark);
    capStone.position.set(px, L.archHeight + 0.02 * S, 0);
    animGroup.add(capStone);
    capStoneGeo.dispose();

    addAutoCollider([plinth, pillar, capital], {
      name: `col_pillar_${tag}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
    if (idx === 0) {
      void tag;
    }
  }
  plinthGeo.dispose(); pillarGeo.dispose(); collarGeo.dispose(); capitalGeo.dispose(); bandGeo.dispose();

  const halfBW = L.beamW * 0.5;
  const halfBH = L.beamH * 0.5;
  const lintelPts = [
    [-halfBW, halfBH],
    [halfBW, halfBH],
    [halfBW, -halfBH * 0.65],
    [L.pillarSpanHalf - L.pillarW * 0.3, -halfBH],
    [0.36 * S, -halfBH * 0.72],
    [-0.36 * S, -halfBH * 0.72],
    [-(L.pillarSpanHalf - L.pillarW * 0.3), -halfBH],
    [-halfBW, -halfBH * 0.65]
  ];
  const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.beamD, 0.018 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const lintelMesh = markNamedPart(makeMesh('gantry_lintel', lintelGeo, matStone));
  lintelMesh.position.set(0, L.beamY, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const keystonePts = [
    [-0.22 * S, 0.24 * S],
    [0.22 * S, 0.24 * S],
    [0.16 * S, -0.22 * S],
    [0, -0.26 * S],
    [-0.16 * S, -0.22 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.beamD + 0.09 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const keystoneMesh = markNamedPart(makeMesh('gantry_keystone', keystoneGeo, matStoneDark));
  keystoneMesh.position.set(0, L.beamY + 0.02 * S, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const topPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.08 * S, L.beamD + 0.06 * S, 0.014 * S, { segments: 2, smoothness: smooth }));
  const topPlinth = makeMesh('gantry_top_plinth', topPlinthGeo, matStoneDark);
  topPlinth.position.set(0, L.archHeight + 0.03 * S, 0);
  animGroup.add(topPlinth);
  topPlinthGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 32);
    ctx2d.lineTo(w - 38, h - 38);
    ctx2d.lineTo(38, h - 38);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('keystone_rune_front', keystoneMesh, matRuneDecal, [0.22 * S, 0.22 * S], {
    face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('keystone_rune_back', keystoneMesh, matRuneDecal, [0.22 * S, 0.22 * S], {
    face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beamY + 0.01 * S, L.beamD * 0.5 + 0.065 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreGem = makeMesh('trap_core_gem', coreGemGeo, matCore, false);
  coreGem.scale.set(0.85, 1.25, 0.55);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const cheekPts = [
    [-0.16 * S, 0.20 * S],
    [0.16 * S, 0.20 * S],
    [0.13 * S, -0.06 * S],
    [0.08 * S, -0.11 * S],
    [-0.08 * S, -0.11 * S],
    [-0.13 * S, -0.06 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.048 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const cogPts = makeCogPoints(10, L.rCog, L.rCog * 0.78, 0.48);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.032 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const cheekZ = 0.145 * S;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const cheek = makeMesh(`trunnion_cheek_${tag}`, cheekGeo, matIron);
    cheek.position.set(0, L.axleY, sz * cheekZ);
    animGroup.add(cheek);

    const cog = makeMesh(`trunnion_cog_${tag}`, cogGeo, matBrass);
    cog.position.set(0, L.axleY, sz * (cheekZ + 0.045 * S));
    animGroup.add(cog);
  }
  cheekGeo.dispose(); cogGeo.dispose();

  const axleHalfLen = cheekZ + 0.095 * S;
  const axleProfile = [
    [0, -axleHalfLen],
    [L.rAxle * 0.72, -axleHalfLen],
    [L.rAxle * 0.92, -axleHalfLen + 0.02 * S],
    [L.rAxle, -axleHalfLen + 0.04 * S],
    [L.rAxle, axleHalfLen - 0.04 * S],
    [L.rAxle * 0.92, axleHalfLen - 0.02 * S],
    [L.rAxle * 0.72, axleHalfLen],
    [0, axleHalfLen]
  ];
  const axleGeo = makeLatheProfile(axleProfile, 14);
  const axleMesh = markNamedPart(makeMesh('pendulum_axle_shaft', axleGeo, matSteel));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  addAutoCollider([lintelMesh, keystoneMesh, topPlinth], {
    name: 'col_lintel_top',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  const leverBoxX = L.pillarSpanHalf + L.pillarW * 0.5 + 0.045 * S;
  const leverBoxGeo = makeRecessedPanel(0.11 * S, 0.26 * S, 0.18 * S, 0.024 * S, 0.045 * S, 0.010 * S, { upAxis: '+x' });
  const leverBox = markNamedPart(makeMesh('arming_lever_housing', leverBoxGeo, matIron));
  leverBox.position.set(leverBoxX, L.leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX + 0.03 * S, L.leverY, 0], {
    role: 'trap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: hasFloorTrigger ? 0.5 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [hasFloorTrigger ? -0.42 : 0.35, 0, 0] });
  const leverRodGeo = makeTaperedTube([[0, 0, 0], [0.04 * S, 0.18 * S, 0], [0.05 * S, 0.34 * S, 0]], [0.018 * S, 0.016 * S, 0.014 * S], 10, 8);
  const leverRod = makeMesh('arming_lever_rod', leverRodGeo, matSteel);
  leverOffset.add(leverRod);
  leverRodGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0.01 * S], [0.034 * S, 0.06 * S], [0.030 * S, 0.12 * S], [0, 0.13 * S]
  ], 12);
  const leverGrip = makeMesh('arming_lever_grip', leverGripGeo, matWood);
  leverGrip.position.set(0.05 * S, 0.32 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const leverKnob = makeMesh('arming_lever_knob', leverKnobGeo, matCore, false);
  leverKnob.position.set(0.05 * S, 0.46 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] },
    defaultOpenRatio: swingAngle
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  const hubProfile = [
    [0, -0.095 * S],
    [L.rHub * 0.85, -0.095 * S],
    [L.rHub, -0.070 * S],
    [L.rHub, 0.070 * S],
    [L.rHub * 0.85, 0.095 * S],
    [0, 0.095 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 16);
  const hubMesh = markNamedPart(makeMesh('pendulum_hub', hubGeo, matIron));
  hubMesh.rotation.x = Math.PI * 0.5;
  pendulumOffset.add(hubMesh);
  hubGeo.dispose();

  const haftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.armLen + 0.06 * S, 0.064 * S, 0.012 * S, { segments: 2, smoothness: 2.5, taper: 0.86 }));
  const haftMesh = markNamedPart(makeMesh('pendulum_haft', haftGeo, matIron));
  haftMesh.position.set(0, -L.armLen * 0.5, 0);
  pendulumOffset.add(haftMesh);
  haftGeo.dispose();

  const haftRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.052 * S, 0.088 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  for (const [rIdx, frac] of [0.24, 0.52, 0.78].entries()) {
    const ring = makeMesh(`pendulum_haft_collar_${rIdx + 1}`, haftRingGeo, matBrass);
    ring.position.set(0, -L.armLen * frac, 0);
    pendulumOffset.add(ring);
  }
  haftRingGeo.dispose();

  const socketHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.115 * S, 0.016 * S, { segments: 2, smoothness: 2.4 }));
  const socketHead = markNamedPart(makeMesh('axe_head_socket', socketHeadGeo, matIron));
  socketHead.position.set(0, -L.armLen, 0);
  pendulumOffset.add(socketHead);
  socketHeadGeo.dispose();

  for (const sz of [-1, 1]) {
    for (const ry of [-0.06 * S, 0.06 * S]) {
      const rv = makeMesh(`axe_socket_rivet_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, -L.armLen + ry, sz * 0.062 * S);
      pendulumOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const bladeGroupNodes = [socketHead];
  if (bladeStyle === 'double_crescent') {
    const crescentPts = [
      [0.05 * S, 0.08 * S],
      [0.24 * S, 0.16 * S],
      [L.bladeHalfW, 0.24 * S],
      [L.bladeHalfW * 1.06, 0.0],
      [L.bladeHalfW, -L.bladeDrop],
      [0.24 * S, -L.bladeDrop * 0.72],
      [0.05 * S, -0.09 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.036 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const edgePts = [
      [L.bladeHalfW * 0.78, 0.20 * S],
      [L.bladeHalfW * 1.04, 0.25 * S],
      [L.bladeHalfW * 1.12, 0.0],
      [L.bladeHalfW * 1.04, -L.bladeDrop * 1.04],
      [L.bladeHalfW * 0.78, -L.bladeDrop * 0.85],
      [L.bladeHalfW * 0.88, 0.0]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, 0.018 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const blade = markNamedPart(makeMesh(`axe_blade_${sideTag}`, bladeGeo, matIron));
      blade.position.set(0, -L.armLen, 0);
      if (sx < 0) blade.rotation.y = Math.PI;
      pendulumOffset.add(blade);
      bladeGroupNodes.push(blade);

      const edge = makeMesh(`axe_edge_${sideTag}`, edgeGeo, matSteel);
      edge.position.set(0, -L.armLen, 0);
      if (sx < 0) edge.rotation.y = Math.PI;
      pendulumOffset.add(edge);
      bladeGroupNodes.push(edge);
    }
    bladeGeo.dispose(); edgeGeo.dispose();
  } else if (bladeStyle === 'single_cleaver') {
    const cleaverPts = [
      [0.04 * S, 0.14 * S],
      [L.bladeHalfW * 0.96, 0.22 * S],
      [L.bladeHalfW * 1.08, -0.02 * S],
      [L.bladeHalfW * 0.92, -L.bladeDrop * 1.08],
      [0.04 * S, -0.14 * S]
    ];
    const cleaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleaverPts, 0.040 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const cleaver = markNamedPart(makeMesh('axe_blade_cleaver', cleaverGeo, matSteel));
    cleaver.position.set(0, -L.armLen, 0);
    pendulumOffset.add(cleaver);
    bladeGroupNodes.push(cleaver);
    cleaverGeo.dispose();

    const pickPts = [
      [0.04 * S, 0.06 * S],
      [L.bladeHalfW * 0.82, 0.02 * S],
      [L.bladeHalfW * 0.95, -0.05 * S],
      [0.04 * S, -0.06 * S]
    ];
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, 0.032 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const counterPick = markNamedPart(makeMesh('axe_counter_pick', pickGeo, matIron));
    counterPick.position.set(0, -L.armLen, 0);
    counterPick.rotation.y = Math.PI;
    pendulumOffset.add(counterPick);
    bladeGroupNodes.push(counterPick);
    pickGeo.dispose();
  } else {
    const halberdPts = [
      [0.05 * S, 0.10 * S],
      [0.20 * S, 0.15 * S],
      [0.24 * S, 0.22 * S],
      [L.bladeHalfW * 1.05, 0.20 * S],
      [L.bladeHalfW * 0.95, 0.04 * S],
      [L.bladeHalfW * 1.08, -0.04 * S],
      [L.bladeHalfW * 0.98, -L.bladeDrop * 1.05],
      [0.22 * S, -L.bladeDrop * 0.82],
      [0.05 * S, -0.10 * S]
    ];
    const halberdGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(halberdPts, 0.034 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const blade = markNamedPart(makeMesh(`axe_halberd_${sideTag}`, halberdGeo, matSteel));
      blade.position.set(0, -L.armLen, 0);
      if (sx < 0) blade.rotation.y = Math.PI;
      pendulumOffset.add(blade);
      bladeGroupNodes.push(blade);
    }
    halberdGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.13 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
    const flange = makeMesh('axe_halberd_flange', flangeGeo, matBrass);
    flange.position.set(0, -L.armLen + 0.13 * S, 0);
    pendulumOffset.add(flange);
    flangeGeo.dispose();
  }

  const spikePts = [
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0, -0.22 * S]
  ];
  const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const bottomSpike = makeMesh('axe_bottom_spike', spikeGeo, matSteel);
  bottomSpike.position.set(0, -L.armLen - 0.10 * S, 0);
  pendulumOffset.add(bottomSpike);
  bladeGroupNodes.push(bottomSpike);
  spikeGeo.dispose();

  addAutoCollider(bladeGroupNodes, {
    name: 'col_axe_blade',
    type: 'box',
    parentNode: pendulumOffset,
    layer: 'mechanism'
  });

  if (L.hasFloorTrigger) {
    const frameGeo = makeRecessedPanel(L.triggerW, L.triggerH, L.triggerD, 0.09 * S, L.triggerH * 0.55, 0.012 * S, { upAxis: '+y' });
    const triggerFrame = markNamedPart(makeMesh('floor_trigger_frame', frameGeo, matStoneDark));
    triggerFrame.position.set(0, L.triggerH * 0.5, 0);
    animGroup.add(triggerFrame);
    frameGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.triggerW - 0.22 * S, 0.038 * S, L.triggerD - 0.22 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
    const triggerPlate = markNamedPart(makeMesh('floor_trigger_plate', plateGeo, matIron));
    triggerPlate.position.set(0, L.triggerH * 0.68, 0);
    animGroup.add(triggerPlate);
    plateGeo.dispose();

    const runeRingGeo = makeBeveledExtrude(
      [[-0.14 * S, 0], [0, 0.14 * S], [0.14 * S, 0], [0, -0.14 * S]],
      0.012 * S, 0.003 * S,
      { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
    );
    const triggerRune = makeMesh('floor_trigger_rune', runeRingGeo, matCore, false);
    triggerRune.position.set(0, L.triggerH + 0.010 * S, 0);
    animGroup.add(triggerRune);
    runeRingGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `floor_conduit_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.triggerW * 0.48), 0.022 * S, 0],
        [sx * (L.pillarSpanHalf - L.plinthW * 0.42), 0.022 * S, 0],
        [0.022 * S, 0.022 * S],
        matIron,
        { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  addSocket('blade_edge_fx', pendulumOffset, [0, -(L.armLen + L.bladeDrop * 0.65), 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archHeight + 0.07 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('trigger_rune_fx', animGroup, [0, L.hasFloorTrigger ? L.triggerH + 0.018 * S : 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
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