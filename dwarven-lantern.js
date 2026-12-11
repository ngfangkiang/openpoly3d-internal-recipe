// Asset: dwarven_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Dwarven Runic Lantern: stepped octagonal basalt-and-iron plinth, hinged brass door, glowing hearth-crystal core, optional rune cage & swinging bail.

export const meta = {
  id: 'dwarven_lantern',
  name: 'Dwarven Runic Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['dwarf', 'lantern', 'lamp', 'dungeon', 'forge', 'fantasy', 'rune', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lantern chamber for swapping glowing rune crystals, candles, or ember cores',
    top_stack: 'Top suspension ring anchor for hanging from wall brackets, chains, or hooks',
    slot_1: 'Side brass charm loop for hanging runic talismans or small trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_brass',
      options: ['forge_brass', 'iron_citadel', 'runic_mithril']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.04
    },
    hasRuneCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forge Brass Lantern',
      values: { colorway: 'forge_brass', accentColor: '', lanternHeight: 0.56, hasRuneCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Miner Lantern',
      values: { colorway: 'iron_citadel', accentColor: '', lanternHeight: 0.42, hasRuneCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hallway Beacon',
      values: { colorway: 'forge_brass', accentColor: '#FF9E2C', lanternHeight: 0.76, hasRuneCage: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Mithril Rune Nightglow',
      values: { colorway: 'runic_mithril', accentColor: '#00E5FF', lanternHeight: 0.60, hasRuneCage: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open-Glass Citadel Lamp',
      values: { colorway: 'iron_citadel', accentColor: '#FF3B6B', lanternHeight: 0.68, hasRuneCage: false, openAmount: 0.7, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'dwarven_wall_sconce_bracket',
    'dwarven_anvil_forge',
    'runic_hearth_crystal',
    'ironbound_mining_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_brass', 'iron_citadel', 'runic_mithril'], 'forge_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.76, 0.56);
  const hasRuneCage = options.hasRuneCage !== undefined ? Boolean(options.hasRuneCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasRuneCage, openAmount, nightMode, scale: scaleVal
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
    forge_brass:   { iron: '#3A414A', brass: '#D4A24C', stone: '#585F6B', leather: '#5A3A22', glass: '#B5E4F7', core: '#FF9E2C' },
    iron_citadel:  { iron: '#2C323B', brass: '#9AA6B5', stone: '#4B525C', leather: '#473124', glass: '#9CD2EB', core: '#FF6B35' },
    runic_mithril: { iron: '#4A5568', brass: '#B8C8DC', stone: '#5F6B7A', leather: '#3A324A', glass: '#A8EEFF', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.032 * S;
  const plinthH = 0.068 * S;
  const plinthW = 0.28 * S;
  const collarH = 0.034 * S;
  const chamberY0 = footH + plinthH + collarH;
  const hoodH = 0.125 * S;
  const chimneyH = 0.058 * S;
  const chamberH = Math.max(0.18 * S, totalH - chamberY0 - hoodH - chimneyH);
  const chamberY1 = chamberY0 + chamberH;
  const chamberMidY = (chamberY0 + chamberY1) * 0.5;
  const cageHalfW = 0.105 * S;
  const cageHalfD = 0.105 * S;
  const pillarW = 0.030 * S;
  const doorW = (cageHalfW * 2) - pillarW * 0.72;
  const doorHalfW = doorW * 0.5;
  const doorH = chamberH - 0.016 * S;
  const doorThick = 0.016 * S;
  const burnerTopY = chamberY0 + 0.044 * S;
  const coreH = Math.min(chamberH * 0.54, 0.14 * S);
  const hoodY0 = chamberY1;
  const hoodTopY = hoodY0 + hoodH;
  const chimneyTopY = hoodTopY + chimneyH;
  const rPlinth = plinthW * 0.52;
  const rBurner = cageHalfW * 0.54;
  const rCore = Math.min(cageHalfW * 0.34, coreH * 0.36);
  const rRing = 0.032 * S;
  const rRivet = 0.0075 * S;
  const bailSpanX = cageHalfW * 1.12;
  const bailArchH = 0.125 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthW, collarH,
    chamberY0, chamberH, chamberY1, chamberMidY,
    cageHalfW, cageHalfD, pillarW,
    doorW, doorHalfW, doorH, doorThick,
    burnerTopY, coreH, hoodH, chimneyH, hoodY0, hoodTopY, chimneyTopY,
    rPlinth, rBurner, rCore, rRing, rRivet, bailSpanX, bailArchH
  });

  const matIron = makeMat('mat_lantern_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_core, cHex, 0.35);
      setNightEmissive(matByName.mat_lantern_core, cHex, 1.65);
    }
  });

  // Helper points for chamfered dwarven octagon
  const makeOctPts = (halfSpan, chamfRatio = 0.32) => {
    const a = halfSpan;
    const b = halfSpan * (1 - chamfRatio);
    return [[-b, a], [b, a], [a, b], [a, -b], [b, -a], [-b, -a], [-a, -b], [-a, b]];
  };

  // 1. Stepped Dwarven Plinth & Forged Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.5, 0.30), L.plinthH, 0.008 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('lantern_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.5 + 0.008 * S, 0.30), 0.020 * S, 0.004 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const plinthBand = makeMesh('lantern_plinth_band', plinthBandGeo, matBrass);
  plinthBand.position.set(0, L.footH + L.plinthH * 0.52, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.43, 0.28), L.collarH + 0.010 * S, 0.006 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const collarMesh = markNamedPart(makeMesh('lantern_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.012 * S, 0.056 * S, 0.010 * S, 2, 2.5, 0.84));
  const footOff = L.plinthW * 0.36;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lantern_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * footOff, (L.footH + 0.012 * S) * 0.5, sz * footOff);
      foot.rotation.y = Math.PI * 0.25;
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front dwarven rune decal on plinth
  const matRunePlaque = makeCanvasDecal('mat_dwarven_rune_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.32, h * 0.32);
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.32, h * 0.68);
    ctx2d.moveTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.68, h * 0.32);
    ctx2d.moveTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.68, h * 0.68);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('lantern_front_rune_plaque', plinthMesh, matRunePlaque, [0.115 * S, 0.046 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Corner Stanchions, Rivets, & Static Glass Panes
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.chamberH + 0.032 * S, L.pillarW, 0.006 * S, 2, 2.4));
  const capRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.32, 0.022 * S, L.pillarW * 1.32, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.cageHalfW;
      const pz = sz * L.cageHalfD;

      const pillar = markNamedPart(makeMesh(`lantern_pillar_${tag}`, pillarGeo, matIron));
      pillar.position.set(px, L.chamberMidY, pz);
      animGroup.add(pillar);

      for (const [cTag, cy] of [['bot', L.chamberY0 + 0.014 * S], ['top', L.chamberY1 - 0.014 * S]]) {
        const cap = makeMesh(`lantern_pillar_cap_${tag}_${cTag}`, capRingGeo, matBrass);
        cap.position.set(px, cy, pz);
        animGroup.add(cap);

        const riv = makeMesh(`lantern_rivet_${tag}_${cTag}`, rivetGeo, matBrass);
        riv.position.set(px + sx * (L.pillarW * 0.68), cy, pz + sz * (L.pillarW * 0.68));
        animGroup.add(riv);
      }
    }
  }
  pillarGeo.dispose(); capRingGeo.dispose(); rivetGeo.dispose();

  // Horizontal base & cornice rails framing the 3 fixed glass sides
  const railSpan = L.cageHalfW * 2 - L.pillarW * 0.5;
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, railSpan, 0.004 * S, 1, 2.5));
  for (const [ryTag, ry] of [['bot', L.chamberY0 + 0.008 * S], ['top', L.chamberY1 - 0.008 * S]]) {
    const rBack = makeMesh(`lantern_rail_back_${ryTag}`, railZGeo, matBrass);
    rBack.position.set(0, ry, -L.cageHalfD);
    animGroup.add(rBack);
    for (const sx of [-1, 1]) {
      const rSide = makeMesh(`lantern_rail_${sx > 0 ? 'l' : 'r'}_${ryTag}`, railXGeo, matBrass);
      rSide.position.set(sx * L.cageHalfW, ry, 0);
      animGroup.add(rSide);
    }
  }
  railZGeo.dispose(); railXGeo.dispose();

  // Static glass panes (back, left, right)
  const glassW = L.cageHalfW * 2 - L.pillarW * 0.85;
  const glassH = L.chamberH - 0.016 * S;
  const glassBackGeo = makeRoundedBox(glassW, glassH, 0.006 * S, 0.002 * S, 1, 2.0);
  const glassBack = makeMesh('lantern_glass_back', glassBackGeo, matGlass, false);
  glassBack.position.set(0, L.chamberMidY, -L.cageHalfD);
  animGroup.add(glassBack);
  glassBackGeo.dispose();

  const glassSideGeo = makeRoundedBox(0.006 * S, glassH, glassW, 0.002 * S, 1, 2.0);
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`lantern_glass_${sx > 0 ? 'l' : 'r'}`, glassSideGeo, matGlass, false);
    gSide.position.set(sx * L.cageHalfW, L.chamberMidY, 0);
    animGroup.add(gSide);
  }
  glassSideGeo.dispose();

  // Rear forged brass anvil-crest plate & mounting lug (Back-3/4 visual richness)
  const rearMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0.044 * S], [0.038 * S, 0.044 * S], [0.052 * S, 0], [0.026 * S, -0.048 * S], [-0.026 * S, -0.048 * S], [-0.052 * S, 0]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rearMedallion = markNamedPart(makeMesh('lantern_rear_crest', rearMedallionGeo, matBrass));
  rearMedallion.position.set(0, L.chamberMidY, -L.cageHalfD - 0.010 * S);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const rearHookGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12);
  const rearHook = makeMesh('lantern_rear_hook', rearHookGeo, matIron);
  rearHook.rotation.y = Math.PI * 0.5;
  rearHook.position.set(0, L.chamberMidY + 0.012 * S, -L.cageHalfD - 0.024 * S);
  animGroup.add(rearHook);
  rearHookGeo.dispose();

  // Side brass charm loop (matches slot_1)
  const sideLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12);
  const sideLoop = makeMesh('lantern_side_loop', sideLoopGeo, matBrass);
  sideLoop.position.set(L.cageHalfW + 0.020 * S, L.chamberY0 + 0.016 * S, 0);
  animGroup.add(sideLoop);
  sideLoopGeo.dispose();

  // 3. Optional Dwarven Rune Cage Guard Bars (Structure Knob)
  if (hasRuneCage) {
    const barOff = L.cageHalfW + 0.012 * S;
    const yLo = L.chamberY0 + 0.012 * S;
    const yHi = L.chamberY1 - 0.012 * S;
    const span = L.cageHalfW - L.pillarW * 0.45;
    const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.026 * S], [0.022 * S, 0], [0, -0.026 * S], [-0.022 * S, 0]],
      0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const xBar = sx * barOff;
      makeStrutBetween(`lantern_cage_diag1_${sTag}`, [xBar, yLo, -span], [xBar, yHi, span], 0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
      makeStrutBetween(`lantern_cage_diag2_${sTag}`, [xBar, yHi, -span], [xBar, yLo, span], 0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
      const med = makeMesh(`lantern_cage_medallion_${sTag}`, diamondGeo, matIron);
      med.position.set(xBar + sx * 0.003 * S, L.chamberMidY, 0);
      animGroup.add(med);
    }
    diamondGeo.dispose();

    const zBar = -barOff;
    makeStrutBetween('lantern_cage_diag1_back', [-span, yLo, zBar], [span, yHi, zBar], 0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('lantern_cage_diag2_back', [-span, yHi, zBar], [span, yLo, zBar], 0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }

  // 4. Hinged Front Access Door (Zeroed Rest Pose + Outward -Y Swing)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHalfW, L.chamberMidY, L.cageHalfD], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const frameThick = 0.015 * S;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, frameThick, L.doorThick, 0.004 * S, 1, 2.5));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.doorH - frameThick * 1.4, L.doorThick, 0.004 * S, 1, 2.5));

  for (const [bTag, by] of [['top', L.doorH * 0.5 - frameThick * 0.5], ['bot', -L.doorH * 0.5 + frameThick * 0.5]]) {
    const hBar = makeMesh(`lantern_door_rail_${bTag}`, hBarGeo, matBrass);
    hBar.position.set(L.doorHalfW, by, 0);
    doorOffset.add(hBar);
  }
  for (const [sTag, sx] of [['hinge', frameThick * 0.5], ['latch', L.doorW - frameThick * 0.5]]) {
    const vBar = makeMesh(`lantern_door_stile_${sTag}`, vBarGeo, matBrass);
    vBar.position.set(sx, 0, 0);
    doorOffset.add(vBar);
  }
  hBarGeo.dispose(); vBarGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - frameThick * 1.6, L.doorH - frameThick * 1.6, 0.006 * S, 0.002 * S, 1, 2.0);
  const doorGlass = makeMesh('lantern_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorHalfW, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  if (hasRuneCage) {
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.doorH - frameThick * 1.5, 0.008 * S, 0.002 * S, 1, 2.4));
    const vMul = makeMesh('lantern_door_mullion_v', mullionGeo, matBrass);
    vMul.position.set(L.doorHalfW, 0, L.doorThick * 0.35);
    doorOffset.add(vMul);
    mullionGeo.dispose();

    const hMulGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - frameThick * 1.5, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4));
    const hMul = makeMesh('lantern_door_mullion_h', hMulGeo, matBrass);
    hMul.position.set(L.doorHalfW, 0, L.doorThick * 0.35);
    doorOffset.add(hMul);
    hMulGeo.dispose();
  }

  // Twin brass hinge knuckles at x=0 and forged latch clasp + gem on latch edge
  const knuckleGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.028 * S, 8);
  for (const [kTag, ky] of [['top', L.doorH * 0.30], ['bot', -L.doorH * 0.30]]) {
    const kn = makeMesh(`lantern_hinge_knuckle_${kTag}`, knuckleGeo, matIron);
    kn.position.set(0, ky, L.doorThick * 0.45);
    doorOffset.add(kn);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('lantern_door_latch', latchGeo, matIron));
  latchMesh.position.set(L.doorW - 0.006 * S, 0, L.doorThick * 0.65);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const latchGem = makeMesh('lantern_latch_gem', latchGemGeo, matCore, false);
  latchGem.position.set(L.doorW - 0.006 * S, 0, L.doorThick * 1.15);
  doorOffset.add(latchGem);
  latchGemGeo.dispose();

  // 5. Interior Burner Pedestal & Glowing Hearth-Crystal Core (core_pivot)
  const burnerGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner, 0],
    [L.rBurner * 0.92, 0.014 * S],
    [L.rBurner * 0.64, 0.024 * S],
    [L.rBurner * 0.78, 0.036 * S],
    [L.rBurner * 0.56, 0.044 * S],
    [0, 0.044 * S]
  ], 10);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_pedestal', burnerGeo, matBrass));
  burnerMesh.position.set(0, L.chamberY0 - 0.004 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.burnerTopY + L.coreH * 0.46, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.9 }
  }));

  const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  mainCrystalGeo.scale(0.86, 1.48, 0.86);
  const mainCrystal = markNamedPart(makeMesh('lantern_hearth_crystal', mainCrystalGeo, matCore, false));
  corePivot.add(mainCrystal);
  mainCrystalGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.52, 0)));
  shardGeo.scale(0.75, 1.45, 0.75);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.35;
    const shard = makeMesh(`lantern_crystal_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(Math.cos(ang) * L.rCore * 0.62, -L.rCore * 0.38, Math.sin(ang) * L.rCore * 0.62);
    shard.rotation.set(Math.sin(ang) * 0.34, ang, -Math.cos(ang) * 0.34);
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 6. Tiered Dwarven Hood, Vented Chimney & Finial (Top-Down Polish)
  const corniceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.52, 0.30), 0.026 * S, 0.006 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const corniceMesh = markNamedPart(makeMesh('lantern_cornice', corniceGeo, matBrass));
  corniceMesh.position.set(0, L.hoodY0 + 0.010 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.plinthW * 0.54, 0],
    [L.plinthW * 0.48, L.hoodH * 0.30],
    [L.plinthW * 0.34, L.hoodH * 0.72],
    [L.plinthW * 0.24, L.hoodH],
    [0, L.hoodH]
  ], 8)));
  const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
  hoodMesh.rotation.y = Math.PI / 8;
  hoodMesh.position.set(0, L.hoodY0 + 0.018 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [L.plinthW * 0.22, 0],
    [L.plinthW * 0.22, L.chimneyH * 0.68],
    [L.plinthW * 0.28, L.chimneyH * 0.78],
    [L.plinthW * 0.18, L.chimneyH],
    [0, L.chimneyH]
  ], 8);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney', chimneyGeo, matBrass));
  chimneyMesh.rotation.y = Math.PI / 8;
  chimneyMesh.position.set(0, L.hoodTopY + 0.012 * S, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const ventGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const rVent = L.plinthW * 0.21;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const vent = makeMesh(`lantern_chimney_vent_${i + 1}`, ventGeo, matStone);
    vent.position.set(Math.sin(ang) * rVent, L.hoodTopY + L.chimneyH * 0.40, Math.cos(ang) * rVent);
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const topFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.022 * S, 0.016 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.040 * S]
  ], 8));
  const topFinial = makeMesh('lantern_finial', topFinialGeo, matIron);
  topFinial.position.set(0, L.chimneyTopY + 0.008 * S, 0);
  animGroup.add(topFinial);
  topFinialGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 16);
  const topRing = markNamedPart(makeMesh('lantern_suspension_ring', topRingGeo, matBrass));
  topRing.position.set(0, L.chimneyTopY + 0.044 * S + L.rRing * 0.65, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // 7. Articulated Swinging Carry Bail Handle (handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.hoodY0 + L.hoodH * 0.55, 0], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 70] }
  }));

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * L.bailSpanX * 0.92, L.hoodY0 + L.hoodH * 0.55, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const bailPts = [];
  const bailSteps = 14;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * (1 - t);
    bailPts.push([
      Math.cos(ang) * L.bailSpanX,
      Math.sin(ang) * (L.bailArchH + L.chimneyH * 0.85),
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.008 * S, 18, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_arch', bailGeo, matIron));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.4);
  const gripMesh = makeMesh('lantern_bail_grip', gripGeo, matLeather);
  gripMesh.position.set(0, L.bailArchH + L.chimneyH * 0.85, 0);
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.burnerTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chimneyTopY + 0.044 * S + L.rRing * 1.65, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cageHalfW + 0.036 * S, L.chamberY0 + 0.016 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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