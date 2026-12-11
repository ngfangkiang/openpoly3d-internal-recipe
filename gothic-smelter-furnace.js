// Asset: gothic_smelter_furnace | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_smelter_furnace',
  name: 'Gothic Smelter Furnace',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_firebox', 'night_glow', 'customizable_colorway'],
  sceneTags: ['gothic', 'smelter', 'furnace', 'forge', 'crafting', 'dungeon', 'medieval', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed smelting hearth for crucibles, ore, or molten fire VFX',
    top_stack: 'Chimney crown exhaust port for smoke plume or ember VFX',
    slot_1: 'Side cooling tray for freshly cast ingots or forging tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'cathedral_stone', 'crimson_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chimneyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.75,
      max: 1.65,
      step: 0.05
    },
    hasSideBellowsAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Gothic Smelter',
      values: { colorway: 'obsidian_iron', accentColor: '', chimneyHeight: 1.15, hasSideBellowsAndTray: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Hearth',
      values: { colorway: 'cathedral_stone', accentColor: '', chimneyHeight: 0.75, hasSideBellowsAndTray: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Foundry',
      values: { colorway: 'crimson_foundry', accentColor: '', chimneyHeight: 1.65, hasSideBellowsAndTray: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Forge',
      values: { colorway: 'obsidian_iron', accentColor: '#FF6B1A', chimneyHeight: 1.25, hasSideBellowsAndTray: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Spire Smelter',
      values: { colorway: 'cathedral_stone', accentColor: '#00E5FF', chimneyHeight: 1.45, hasSideBellowsAndTray: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_blacksmith_anvil',
    'molten_crucible_pot',
    'iron_ingot_stack',
    'forge_quench_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'cathedral_stone', 'crimson_foundry'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chimneyHeight = clamp(options.chimneyHeight, 0.75, 1.65, 1.15);
  const hasSideBellowsAndTray = options.hasSideBellowsAndTray !== undefined ? Boolean(options.hasSideBellowsAndTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chimneyHeight, hasSideBellowsAndTray, openAmount, nightMode, scale: scaleVal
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
    obsidian_iron:   { stone: '#4E5460', iron: '#343A44', darkIron: '#252A32', brass: '#D4A24C', wood: '#6E4726', leather: '#5A3A22', molten: '#FF7B1C' },
    cathedral_stone: { stone: '#7A828E', iron: '#434B57', darkIron: '#2F3540', brass: '#C9A154', wood: '#7D5330', leather: '#634128', molten: '#FF9E2C' },
    crimson_foundry: { stone: '#584C52', iron: '#3B3238', darkIron: '#272228', brass: '#DF9B42', wood: '#5C3420', leather: '#6B2F2A', molten: '#FF4E1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const moltenHex = resolveHex(accentColor, pal.molten);

  const S = scaleVal;
  const plinthW = 1.24 * S;
  const plinthD = 1.04 * S;
  const plinthH = 0.13 * S;
  const apronW = 1.12 * S;
  const apronD = 0.94 * S;
  const apronH = 0.07 * S;
  const bodyBotY = plinthH + apronH;
  const bodyW = 0.96 * S;
  const bodyH = 0.92 * S;
  const bodyD = 0.84 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const fireboxBorder = 0.16 * S;
  const fireboxW = bodyW - fireboxBorder * 2;
  const fireboxH = bodyH - fireboxBorder * 2;
  const fireboxDepth = 0.44 * S;
  const corniceH = 0.095 * S;
  const corniceY = bodyBotY + bodyH + corniceH * 0.5;
  const hoodBotY = bodyBotY + bodyH + corniceH;
  const hoodH = 0.46 * S;
  const chimneyBotY = hoodBotY + hoodH - 0.04 * S;
  const chimneyH = chimneyHeight * S;
  const chimneyTopY = chimneyBotY + chimneyH;
  const rFlue = 0.165 * S;
  const rGauge = 0.092 * S;
  const doorHingeX = -fireboxW * 0.5 - 0.012 * S;
  const doorHingeY = bodyCenterY;
  const doorHingeZ = bodyD * 0.5 + 0.020 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, apronW, apronD, apronH,
    bodyBotY, bodyW, bodyH, bodyD, bodyCenterY,
    fireboxBorder, fireboxW, fireboxH, fireboxDepth,
    corniceH, corniceY, hoodBotY, hoodH,
    chimneyBotY, chimneyH, chimneyTopY, rFlue, rGauge,
    doorHingeX, doorHingeY, doorHingeZ,
    hasSideBellowsAndTray
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_furnace_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_furnace_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_furnace_dark_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_furnace_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_furnace_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matLeather = makeMat('mat_furnace_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matMolten = makeMat('mat_furnace_molten', 'emissive_core', {
    color: moltenHex, roughness: 0.14, metalness: 0.10,
    emissive: moltenHex, emissiveIntensity: nightMode ? 1.45 : 0.48,
    dayEmissive: moltenHex, dayEmissiveIntensity: 0.48,
    nightEmissive: moltenHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_furnace_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const mHex = rHex(applied.accentColor, p.molten);
    if (matByName.mat_furnace_stone) matByName.mat_furnace_stone.color.set(p.stone);
    if (matByName.mat_furnace_iron) matByName.mat_furnace_iron.color.set(p.iron);
    if (matByName.mat_furnace_dark_iron) matByName.mat_furnace_dark_iron.color.set(p.darkIron);
    if (matByName.mat_furnace_brass) matByName.mat_furnace_brass.color.set(p.brass);
    if (matByName.mat_furnace_wood) matByName.mat_furnace_wood.color.set(p.wood);
    if (matByName.mat_furnace_leather) matByName.mat_furnace_leather.color.set(p.leather);
    if (matByName.mat_furnace_molten) {
      matByName.mat_furnace_molten.color.set(mHex);
      setDayEmissive(matByName.mat_furnace_molten, mHex, 0.48);
      setNightEmissive(matByName.mat_furnace_molten, mHex, 1.45);
    }
  });

  // 1. Stepped Gothic Stone Plinth & Apron
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('furnace_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH + 0.015 * S, L.apronD, 0.018 * S, 2, smooth));
  const apronMesh = makeMesh('furnace_apron', apronGeo, matDarkIron);
  apronMesh.position.set(0, L.plinthH + L.apronH * 0.5 - 0.005 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Front hearth lip step
  const hearthLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW + 0.14 * S, 0.045 * S, 0.14 * S, 0.010 * S, 1, 2.5));
  const hearthLip = makeMesh('furnace_hearth_lip', hearthLipGeo, matStone);
  hearthLip.position.set(0, L.bodyBotY + 0.022 * S, L.bodyD * 0.5 + 0.042 * S);
  animGroup.add(hearthLip);
  hearthLipGeo.dispose();

  // 2. Main Furnace Body with True Hollow +Z Firebox Cavity
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.fireboxBorder, L.fireboxDepth, 0.022 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('furnace_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Recessed Firebox Interior: Iron Grate, Glowing Coal Bed & Molten Crucible
  const fireboxFloorY = L.bodyBotY + L.fireboxBorder;
  const fireboxBackZ = L.bodyD * 0.5 - L.fireboxDepth;
  const coalGeo = makeSmoothBlob(L.fireboxW * 0.34, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.38, scaleZ: 0.85, seed: 11
  });
  const coalBed = markNamedPart(makeMesh('firebox_ember_bed', coalGeo, matMolten, false));
  coalBed.position.set(0, fireboxFloorY + 0.055 * S, fireboxBackZ + 0.20 * S);
  animGroup.add(coalBed);
  coalGeo.dispose();

  const grateBarGeo = makeRoundedBox(0.022 * S, 0.022 * S, L.fireboxDepth - 0.06 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const gx = (-0.36 + i * 0.18) * L.fireboxW;
    const bar = makeMesh(`firebox_grate_bar_${i + 1}`, grateBarGeo, matDarkIron);
    bar.position.set(gx, fireboxFloorY + 0.014 * S, fireboxBackZ + L.fireboxDepth * 0.5);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const rCrucible = 0.125 * S;
  const crucibleGeo = makeLatheProfile([
    [0, 0],
    [rCrucible * 0.72, 0],
    [rCrucible * 0.96, 0.07 * S],
    [rCrucible, 0.19 * S],
    [rCrucible * 1.06, 0.22 * S],
    [rCrucible * 0.84, 0.22 * S],
    [rCrucible * 0.80, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  const crucibleMesh = markNamedPart(makeMesh('firebox_crucible', crucibleGeo, matIron));
  crucibleMesh.position.set(0, fireboxFloorY + 0.065 * S, fireboxBackZ + 0.20 * S);
  animGroup.add(crucibleMesh);
  crucibleGeo.dispose();

  const moltenPoolGeo = makeLatheProfile([
    [0, 0],
    [rCrucible * 0.80, 0],
    [rCrucible * 0.78, 0.028 * S],
    [0, 0.036 * S]
  ], 12);
  const moltenPool = makeMesh('firebox_molten_pool', moltenPoolGeo, matMolten, false);
  moltenPool.position.set(0, fireboxFloorY + 0.235 * S, fireboxBackZ + 0.20 * S);
  animGroup.add(moltenPool);
  moltenPoolGeo.dispose();

  // 4. Gothic Corner Buttresses, Pinnacles & Riveted Iron Bands
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.bodyH + 0.08 * S, 0.14 * S, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.82 }));
  const pinnacleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.052 * S, 0.04 * S],
    [0.036 * S, 0.14 * S],
    [0.046 * S, 0.16 * S],
    [0.014 * S, 0.25 * S],
    [0, 0.27 * S]
  ], 8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.bodyW * 0.5 - 0.018 * S);
      const bz = sz * (L.bodyD * 0.5 - 0.018 * S);
      const buttress = makeMesh(`gothic_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matIron);
      buttress.position.set(bx, L.bodyCenterY + 0.02 * S, bz);
      animGroup.add(buttress);

      const pinnacle = makeMesh(`gothic_pinnacle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinnacleGeo, matStone);
      pinnacle.position.set(bx, L.bodyBotY + L.bodyH + L.corniceH - 0.01 * S, bz);
      animGroup.add(pinnacle);

      for (const ry of [0.22, 0.52, 0.80]) {
        const rivet = makeMesh(`buttress_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 10)}`, rivetGeo, matBrass);
        rivet.position.set(bx + sx * 0.058 * S, L.bodyBotY + L.bodyH * ry, bz + sz * 0.058 * S);
        animGroup.add(rivet);
      }
    }
  }
  buttressGeo.dispose();
  pinnacleGeo.dispose();

  // Gothic Pointed Arch Surround Framing the Firebox Opening
  const archHalfW = L.fireboxW * 0.5 + 0.038 * S;
  const archSpringY = L.bodyBotY + L.fireboxBorder + L.fireboxH * 0.55;
  const archApexY = L.bodyBotY + L.bodyH - 0.018 * S;
  const archZ = L.bodyD * 0.5 + 0.016 * S;
  for (const sx of [-1, 1]) {
    const archGeo = makeTaperedTube([
      [sx * archHalfW, L.bodyBotY + 0.04 * S, archZ],
      [sx * archHalfW, archSpringY, archZ],
      [sx * archHalfW * 0.68, archSpringY + (archApexY - archSpringY) * 0.62, archZ],
      [0, archApexY, archZ]
    ], [0.032 * S, 0.030 * S, 0.028 * S, 0.024 * S], 14, 8, { profile: 'd_trim' });
    const archMesh = makeMesh(`gothic_arch_rib_${sx > 0 ? 'l' : 'r'}`, archGeo, matDarkIron);
    animGroup.add(archMesh);
    archGeo.dispose();
  }

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.055 * S], [0.065 * S, 0.055 * S], [0.046 * S, -0.055 * S], [0, -0.088 * S], [-0.046 * S, -0.055 * S]],
    0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keystone = markNamedPart(makeMesh('gothic_arch_keystone', keystoneGeo, matBrass));
  keystone.position.set(0, archApexY - 0.01 * S, archZ + 0.012 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // 5. Stepped Gothic Cornice, Tapered Hood & Riveted Chimney Flue
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.16 * S, L.corniceH, L.bodyD + 0.14 * S, 0.020 * S, 2, smooth));
  const corniceMesh = markNamedPart(makeMesh('furnace_cornice', corniceGeo, matDarkIron));
  corniceMesh.position.set(0, L.corniceY, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.hoodH, L.bodyD * 0.78, 0.026 * S, {
    segments: 2, smoothness: smooth, taper: 0.56
  }));
  const hoodMesh = markNamedPart(makeMesh('furnace_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.hoodBotY + L.hoodH * 0.5 - 0.012 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Four diagonal iron hood ribs
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pBot = [sx * L.bodyW * 0.40, L.hoodBotY + 0.01 * S, sz * L.bodyD * 0.37];
      const pTop = [sx * L.bodyW * 0.23, L.hoodBotY + L.hoodH - 0.02 * S, sz * L.bodyD * 0.21];
      makeStrutBetween(`hood_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, [0.022 * S, 0.018 * S], matBrass, {
        embed: 0.02 * S, radialSeg: 8, parent: animGroup
      });
    }
  }

  // Octagonal Gothic Chimney Flue (closed watertight with recessed dark flue throat)
  const flueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlue * 1.24, 0],
    [L.rFlue * 1.18, 0.08 * S],
    [L.rFlue * 1.02, L.chimneyH * 0.45],
    [L.rFlue * 1.12, L.chimneyH * 0.48],
    [L.rFlue * 1.12, L.chimneyH * 0.54],
    [L.rFlue * 0.96, L.chimneyH * 0.56],
    [L.rFlue * 0.92, L.chimneyH * 0.88],
    [L.rFlue * 1.22, L.chimneyH * 0.94],
    [L.rFlue * 1.22, L.chimneyH],
    [L.rFlue * 0.82, L.chimneyH],
    [L.rFlue * 0.78, L.chimneyH - 0.14 * S],
    [0, L.chimneyH - 0.14 * S]
  ], 8));
  const flueMesh = markNamedPart(makeMesh('furnace_chimney_flue', flueGeo, matIron));
  flueMesh.position.set(0, L.chimneyBotY, 0);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  // Glowing deep flue ember core visible from top-down view
  const flueGlowGeo = makeLatheProfile([
    [0, 0],
    [L.rFlue * 0.72, 0],
    [L.rFlue * 0.68, 0.03 * S],
    [0, 0.035 * S]
  ], 8);
  const flueGlow = makeMesh('chimney_ember_core', flueGlowGeo, matMolten, false);
  flueGlow.position.set(0, L.chimneyTopY - 0.125 * S, 0);
  animGroup.add(flueGlow);
  flueGlowGeo.dispose();

  // Gothic Battlement Crown Finials around Chimney Top
  const crownSpireGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.12 * S, 0.055 * S, 0.008 * S, { segments: 1, smoothness: 2.6, taper: 0.45 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const spire = makeMesh(`chimney_crown_spire_${i + 1}`, crownSpireGeo, matBrass);
    spire.position.set(Math.cos(ang) * L.rFlue * 1.08, L.chimneyTopY + 0.048 * S, Math.sin(ang) * L.rFlue * 1.08);
    spire.rotation.y = ang;
    animGroup.add(spire);
  }
  crownSpireGeo.dispose();

  // 6. Front Pyrometer Gauge & Gothic Foundry Crest Decals
  const gaugeZ = L.bodyD * 0.345;
  const gaugeY = L.hoodBotY + L.hoodH * 0.48;
  const gaugeHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.12, 0],
    [L.rGauge * 1.12, 0.036 * S],
    [L.rGauge * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const gaugeHousing = markNamedPart(makeMesh('furnace_pyrometer_housing', gaugeHousingGeo, matBrass));
  gaugeHousing.rotation.x = Math.PI / 2;
  gaugeHousing.position.set(0, gaugeY, gaugeZ);
  animGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_furnace_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2C1A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    // Danger heat arc
    ctx2d.strokeStyle = '#D93B2B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, -Math.PI * 0.22, Math.PI * 0.25);
    ctx2d.stroke();
    // Tick marks
    ctx2d.strokeStyle = '#2A2218';
    ctx2d.lineWidth = 5;
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    // Label
    ctx2d.fillStyle = '#2A2218';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMELT', cx, cy + rad * 0.54, rad * 1.1);
    // Needle
    const nAng = -Math.PI * 0.12;
    ctx2d.strokeStyle = '#B82018';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(nAng) * 16, cy - Math.sin(nAng) * 16);
    ctx2d.lineTo(cx + Math.cos(nAng) * rad * 0.68, cy + Math.sin(nAng) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2C1A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08 });

  mountSurfaceDecal('furnace_pyrometer_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.90, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.32);
  const lensMesh = makeMesh('furnace_pyrometer_lens', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.set(0, gaugeY, gaugeZ + 0.022 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 7. Back-3/4 Mechanical Detail: Cleanout Hatch, Steam Conduit & Brass Pressure Valve
  const rearHatchGeo = makeRecessedPanel(0.42 * S, 0.34 * S, 0.055 * S, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('furnace_rear_cleanout', rearHatchGeo, matDarkIron));
  rearHatch.position.set(0, L.bodyBotY + 0.34 * S, -L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearPipeGeo = makeTaperedTube([
    [0.24 * S, L.bodyBotY + 0.24 * S, -L.bodyD * 0.5 + 0.02 * S],
    [0.24 * S, L.bodyBotY + 0.24 * S, -L.bodyD * 0.5 - 0.11 * S],
    [0.24 * S, L.hoodBotY + 0.18 * S, -L.bodyD * 0.5 - 0.11 * S],
    [0.18 * S, L.hoodBotY + 0.24 * S, -L.bodyD * 0.30]
  ], [0.036 * S, 0.034 * S, 0.034 * S, 0.030 * S], 18, 10);
  const rearPipe = makeMesh('furnace_rear_conduit', rearPipeGeo, matIron);
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  const rValve = 0.072 * S;
  const valveWheel = makeMesh('furnace_rear_valve', new THREE.TorusGeometry(rValve, 0.013 * S, 8, 16), matBrass);
  valveWheel.position.set(0.24 * S, L.bodyCenterY + 0.08 * S, -L.bodyD * 0.5 - 0.145 * S);
  animGroup.add(valveWheel);
  const valveSpokeGeo = makeRoundedBox(rValve * 1.9, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (let k = 0; k < 2; k++) {
    const spoke = makeMesh(`furnace_rear_valve_spoke_${k + 1}`, valveSpokeGeo, matBrass);
    spoke.position.copy(valveWheel.position);
    spoke.rotation.z = k * (Math.PI / 2);
    animGroup.add(spoke);
  }
  valveSpokeGeo.dispose();

  // 8. Primary Articulated Joint: Hinged Gothic Iron Firebox Door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'firebox_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.fireboxW + 0.03 * S;
  const doorH = L.fireboxH + 0.02 * S;
  const doorThick = 0.042 * S;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, doorThick, 0.085 * S, 0.024 * S, 0.009 * S, { upAxis: '+z' }));
  const doorSlab = markNamedPart(makeMesh('firebox_door_slab', doorSlabGeo, matIron));
  doorSlab.position.set(doorW * 0.5, 0, 0);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  // Glowing ember viewing slit + wrought-iron vertical bars on door front
  const slitGlowGeo = makeRoundedBox(doorW * 0.44, doorH * 0.24, 0.016 * S, 0.004 * S, 1, 2.4);
  const slitGlow = makeMesh('firebox_door_ember_slit', slitGlowGeo, matMolten, false);
  slitGlow.position.set(doorW * 0.5, doorH * 0.14, 0.004 * S);
  doorOffset.add(slitGlow);
  slitGlowGeo.dispose();

  const doorBarGeo = makeRoundedBox(0.016 * S, doorH * 0.30, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let b = -1; b <= 1; b++) {
    const dBar = makeMesh(`firebox_door_bar_${b + 2}`, doorBarGeo, matDarkIron);
    dBar.position.set(doorW * 0.5 + b * 0.075 * S, doorH * 0.14, 0.016 * S);
    doorOffset.add(dBar);
  }
  doorBarGeo.dispose();

  // Forged strap hinges & brass door latch handle
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.62, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10);
  for (const [hIdx, hy] of [[1, doorH * 0.28], [2, -doorH * 0.28]]) {
    const strap = makeMesh(`door_strap_hinge_${hIdx}`, strapGeo, matBrass);
    strap.position.set(doorW * 0.31, hy, doorThick * 0.5 + 0.006 * S);
    doorOffset.add(strap);

    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, knuckleGeo, matDarkIron);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  strapGeo.dispose();
  knuckleGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.024 * S, 0.13 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const doorHandle = makeMesh('firebox_door_handle', handleBarGeo, matBrass);
  doorHandle.position.set(doorW - 0.055 * S, -0.02 * S, doorThick * 0.5 + 0.034 * S);
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  makeStrutBetween('door_handle_top_pin', [doorW - 0.055 * S, 0.032 * S, doorThick * 0.4], [doorW - 0.055 * S, 0.032 * S, doorThick * 0.5 + 0.034 * S], 0.010 * S, matBrass, { parent: doorOffset });
  makeStrutBetween('door_handle_bot_pin', [doorW - 0.055 * S, -0.072 * S, doorThick * 0.4], [doorW - 0.055 * S, -0.072 * S, doorThick * 0.5 + 0.034 * S], 0.010 * S, matBrass, { parent: doorOffset });

  // 9. Secondary Articulated Joint: Brass Draft Damper Lever (lever_pivot) on +X Flank
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.14 * S, 0.008 * S, 1, 2.5));
  const leverPlate = makeMesh('damper_quadrant_plate', leverPlateGeo, matDarkIron);
  leverPlate.position.set(L.bodyW * 0.5 + 0.014 * S, L.bodyBotY + L.bodyH * 0.76, 0.16 * S);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.032 * S, L.bodyBotY + L.bodyH * 0.76, 0.16 * S], {
    role: 'draft_damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 1.15, 0, 0] });
  makeStrutBetween('damper_lever_arm', [0, 0, 0], [0.025 * S, 0.21 * S, 0], [0.013 * S, 0.011 * S], matBrass, { embed: 0.01 * S, parent: leverOffset });
  const leverKnobGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const leverKnob = makeMesh('damper_lever_grip', leverKnobGeo, matWood);
  leverKnob.position.set(0.025 * S, 0.225 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 10. Asymmetric Hero Structure Knob: Side Bellows (+X) & Ingot Cooling Tray (-X Rear)
  const sideGroup = makeGroup('furnace_side_attachments');
  animGroup.add(sideGroup);

  if (L.hasSideBellowsAndTray) {
    // +X Side: Gothic Dual-Board Bellows on Timber Frame + Curved Iron Tuyere Pipe
    const bellowsX = L.bodyW * 0.5 + 0.30 * S;
    const bellowsZ = -0.04 * S;
    const standH = 0.34 * S;
    const legGeo = makeRoundedBox(0.055 * S, standH, 0.055 * S, 0.009 * S, 1, 2.5);
    for (const [li, lx, lz] of [[1, -0.14, -0.15], [2, 0.14, -0.15], [3, -0.14, 0.15], [4, 0.14, 0.15]]) {
      const leg = makeMesh(`bellows_stand_leg_${li}`, legGeo, matWood);
      leg.position.set(bellowsX + lx * S, standH * 0.5, bellowsZ + lz * S);
      sideGroup.add(leg);
    }
    legGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.22 * S, -0.14 * S], [0.16 * S, -0.20 * S], [0.24 * S, 0], [0.16 * S, 0.20 * S], [-0.22 * S, 0.14 * S]],
      0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 }
    ));
    const botBoard = markNamedPart(makeMesh('bellows_lower_board', boardGeo, matWood));
    botBoard.position.set(bellowsX, standH, bellowsZ);
    sideGroup.add(botBoard);

    const topBoard = makeMesh('bellows_upper_board', boardGeo, matWood);
    topBoard.position.set(bellowsX + 0.02 * S, standH + 0.19 * S, bellowsZ);
    topBoard.rotation.z = 0.24;
    sideGroup.add(topBoard);
    boardGeo.dispose();

    const pleatGeo = makeBeveledExtrude(
      [[-0.19 * S, -0.12 * S], [0.14 * S, -0.17 * S], [0.20 * S, 0], [0.14 * S, 0.17 * S], [-0.19 * S, 0.12 * S]],
      0.16 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }
    );
    const leatherBody = makeMesh('bellows_leather_pleat', pleatGeo, matLeather);
    leatherBody.position.set(bellowsX, standH + 0.095 * S, bellowsZ);
    sideGroup.add(leatherBody);
    pleatGeo.dispose();

    // Curved tuyere air pipe from bellows nozzle into furnace +X wall
    const tuyereGeo = makeTaperedTube([
      [bellowsX - 0.18 * S, standH + 0.08 * S, bellowsZ],
      [L.bodyW * 0.5 + 0.08 * S, standH + 0.10 * S, bellowsZ],
      [L.bodyW * 0.5 - 0.03 * S, standH + 0.14 * S, bellowsZ]
    ], [0.038 * S, 0.032 * S, 0.030 * S], 12, 10);
    const tuyereMesh = makeMesh('bellows_tuyere_pipe', tuyereGeo, matBrass);
    sideGroup.add(tuyereMesh);
    tuyereGeo.dispose();

    // -X Rear-Flank: Wrought-Iron Ingot Cooling Shelf (positioned cleanly behind front door sweep)
    const trayX = -L.bodyW * 0.5 - 0.16 * S;
    const trayY = L.bodyBotY + 0.42 * S;
    const trayZ = -0.08 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.055 * S, 0.44 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('ingot_cooling_tray', trayGeo, matDarkIron));
    trayMesh.position.set(trayX, trayY, trayZ);
    sideGroup.add(trayMesh);
    trayGeo.dispose();

    for (const tz of [-0.14 * S, 0.14 * S]) {
      makeStrutBetween(
        `tray_bracket_${tz > 0 ? 'f' : 'b'}`,
        [-L.bodyW * 0.5 + 0.02 * S, trayY - 0.18 * S, trayZ + tz],
        [trayX - 0.08 * S, trayY - 0.015 * S, trayZ + tz],
        0.018 * S, matIron, { embed: 0.015 * S, parent: sideGroup }
      );
    }

    // 3 freshly cast ingots resting on the tray
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.082 * S, 0.008 * S, { segments: 1, smoothness: 2.5, taper: 0.74 }));
    for (const [idx, iz, useHot] of [[1, -0.11 * S, false], [2, 0.0, false], [3, 0.11 * S, true]]) {
      const ingot = makeMesh(`cast_ingot_${idx}`, ingotGeo, useHot ? matBrass : matIron);
      ingot.position.set(trayX, trayY + 0.024 * S, trayZ + iz);
      ingot.rotation.y = (rand() - 0.5) * 0.14;
      sideGroup.add(ingot);
    }
    ingotGeo.dispose();
  }

  rivetGeo.dispose();

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, fireboxFloorY + 0.14 * S, fireboxBackZ + 0.20 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chimneyTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });
  addSocket('slot_1', animGroup, [
    L.hasSideBellowsAndTray ? (-L.bodyW * 0.5 - 0.16 * S) : (-L.bodyW * 0.5 - 0.04 * S),
    L.hasSideBellowsAndTray ? (L.bodyBotY + 0.46 * S) : (L.plinthH + 0.02 * S),
    -0.08 * S
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider([plinthMesh, bodyMesh, hoodMesh], {
    name: 'col_furnace_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flueMesh, {
    name: 'col_furnace_chimney',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasSideBellowsAndTray) {
    addAutoCollider(sideGroup, {
      name: 'col_furnace_side_rig',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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