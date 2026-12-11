// Asset: blacksmith_tongs_and_hammer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi blacksmith forge tool tray with articulated hinged tongs, cross-peen hammer, and optional glowing ingot.
// Rig: hinge_mechanism (lever_pivot -> lever_open_offset) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'blacksmith_tongs_and_hammer',
  name: 'Blacksmith Tongs and Hammer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station_prop', 'articulated_tongs', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'tongs', 'hammer', 'crafting', 'tools', 'anvil', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the forge tool tray for small crafting pickups or glowing ember VFX',
    top_stack: 'Upper clear plane above the tray for stacking blueprints or small forge props',
    slot_1: 'Right cradle slot holding the forged cross-peen hammer',
    slot_2: 'Articulated tong jaw grip point that moves with the hinged lever'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_iron',
      options: ['forge_iron', 'royal_brass', 'dwarven_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.74,
      max: 1.16,
      step: 0.04
    },
    hasGlowingIngot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    jawOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Forge Iron Tool Set',
      values: { colorway: 'forge_iron', accentColor: '', trayWidth: 0.90, hasGlowingIngot: true, jawOpenAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apprentice Kit',
      values: { colorway: 'forge_iron', accentColor: '', trayWidth: 0.74, hasGlowingIngot: false, jawOpenAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Dwarven Forge Kit',
      values: { colorway: 'dwarven_ember', accentColor: '', trayWidth: 1.14, hasGlowingIngot: true, jawOpenAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ember Forge Kit',
      values: { colorway: 'dwarven_ember', accentColor: '#FF9E2C', trayWidth: 0.96, hasGlowingIngot: true, jawOpenAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Brass Guild Kit',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', trayWidth: 1.06, hasGlowingIngot: false, jawOpenAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_horn_anvil',
    'forge_quench_barrel',
    'glowing_steel_ingot_stack',
    'leather_blacksmith_apron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeLoftSurface, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_iron', 'royal_brass', 'dwarven_ember'], 'forge_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.74, 1.16, 0.90);
  const hasGlowingIngot = options.hasGlowingIngot !== undefined ? Boolean(options.hasGlowingIngot) : true;
  const jawOpenAmount = clamp(options.jawOpenAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasGlowingIngot, jawOpenAmount, nightMode, scale: scaleVal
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
    forge_iron:    { wood: '#8E5E36', handle: '#A97444', leather: '#563622', iron: '#3A414A', steel: '#A8B5C4', brass: '#D4A24C', ember: '#FF7B29' },
    royal_brass:   { wood: '#704426', handle: '#9C6B3F', leather: '#4B2E1E', iron: '#454C59', steel: '#C2CEDB', brass: '#E8BC52', ember: '#00E5FF' },
    dwarven_ember: { wood: '#5B3A26', handle: '#875734', leather: '#3F271B', iron: '#2F343D', steel: '#909DAB', brass: '#CF8A3E', ember: '#FF5E1F' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.62 * S;
  const trayH = 0.11 * S;
  const footH = 0.032 * S;
  const wallBorder = 0.048 * S;
  const recessDepth = 0.056 * S;
  const deckY = footH + trayH - recessDepth;
  const matH = 0.016 * S;
  const matTopY = deckY + matH - 0.004 * S;

  const tongsX = -trayW * 0.21;
  const tongsBossZ = 0.075 * S;
  const tongsMidY = matTopY + 0.022 * S;
  const hammerX = trayW * 0.21;
  const hammerHeadZ = 0.115 * S;
  const hammerY = matTopY + 0.052 * S;

  const rRivet = 0.011 * S;
  const rBossPin = 0.017 * S;
  const rRing = 0.032 * S;
  const rHandle = 0.021 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallBorder, recessDepth, deckY, matH, matTopY,
    tongsX, tongsBossZ, tongsMidY, hammerX, hammerHeadZ, hammerY,
    rRivet, rBossPin, rRing, rHandle
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHandle = makeMat('mat_hammer_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_tray_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.18,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_hammer_handle) matByName.mat_hammer_handle.color.set(p.handle);
    if (matByName.mat_tray_leather) matByName.mat_tray_leather.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.45);
    }
  });

  // 1. Primary: Recessed Oak Forge Tool Tray + Corner Hardware & Back Details
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('forge_tool_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const leatherGeo = makeRoundedBox(L.trayW - L.wallBorder * 2.15, L.matH, L.trayD - L.wallBorder * 2.15, 0.008 * S, 1, 2.4);
  const leatherMatMesh = markNamedPart(makeMesh('tray_leather_pad', leatherGeo, matLeather));
  leatherMatMesh.position.set(0, L.deckY + L.matH * 0.5 - 0.004 * S, 0);
  animGroup.add(leatherMatMesh);
  leatherGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.trayH + 0.012 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.trayW * 0.5 - 0.055 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.trayD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.016 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.trayW * 0.5 - 0.018 * S), L.footH + L.trayH + 0.006 * S, sz * (L.trayD * 0.5 - 0.018 * S));
      animGroup.add(rivetTop);
    }

    const sideRing = makeMesh(`tray_carry_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 14), matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sx * (L.trayW * 0.5 + 0.016 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(sideRing);

    const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, 2.6));
    const ringMount = makeMesh(`tray_ring_mount_${sx > 0 ? 'l' : 'r'}`, ringMountGeo, matBrass);
    ringMount.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.footH + L.trayH * 0.55, 0);
    animGroup.add(ringMount);
    ringMountGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear iron reinforcement straps for back_34 visual interest
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.trayH + 0.010 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [idx, bx] of [[-L.trayW * 0.22], [L.trayW * 0.22]].map((v, i) => [i + 1, v[0]])) {
    const strap = makeMesh(`tray_rear_strap_${idx}`, rearStrapGeo, matIron);
    strap.position.set(bx, L.footH + L.trayH * 0.5, -L.trayD * 0.5 - 0.003 * S);
    animGroup.add(strap);
  }
  rearStrapGeo.dispose();

  // Front maker's brass plaque + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.058 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.trayH * 0.5, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matForgeDecal = makeCanvasDecal('mat_forge_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE KIT', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('tray_plaque_label', plaqueMesh, matForgeDecal, [0.18 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Articulated Forged Blacksmith Tongs (Left Side)
  const tongsGroup = makeGroup('tongs_assembly');
  animGroup.add(tongsGroup);

  // Small forged iron cradle under tong boss so the tool rests visibly seated
  const tongRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.068 * S, 0.007 * S, 1, 2.6));
  const tongRest = makeMesh('tongs_cradle_pad', tongRestGeo, matIron);
  tongRest.position.set(L.tongsX, L.matTopY + 0.007 * S, L.tongsBossZ);
  tongsGroup.add(tongRest);
  tongRestGeo.dispose();

  // Fixed tong half (inner side: rein runs -Z, boss at origin, curved jaw runs +Z)
  const fixedReinPts = [
    [L.tongsX + 0.040 * S, L.tongsMidY - 0.006 * S, L.tongsBossZ - 0.275 * S],
    [L.tongsX + 0.032 * S, L.tongsMidY - 0.005 * S, L.tongsBossZ - 0.160 * S],
    [L.tongsX + 0.014 * S, L.tongsMidY - 0.005 * S, L.tongsBossZ - 0.055 * S],
    [L.tongsX,             L.tongsMidY - 0.005 * S, L.tongsBossZ],
    [L.tongsX - 0.012 * S, L.tongsMidY - 0.005 * S, L.tongsBossZ + 0.055 * S],
    [L.tongsX - 0.034 * S, L.tongsMidY - 0.003 * S, L.tongsBossZ + 0.108 * S],
    [L.tongsX - 0.020 * S, L.tongsMidY - 0.002 * S, L.tongsBossZ + 0.148 * S]
  ];
  const fixedReinRadii = [0.010 * S, 0.011 * S, 0.013 * S, 0.018 * S, 0.015 * S, 0.016 * S, 0.012 * S];
  const fixedArmGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(fixedReinPts, fixedReinRadii, 18, 10, { profile: 'rect', aspect: 0.68, squareness: 0.35 })
  );
  const fixedArmMesh = markNamedPart(makeMesh('tongs_fixed_arm', fixedArmGeo, matIron));
  tongsGroup.add(fixedArmMesh);
  fixedArmGeo.dispose();

  // Forged boss collar + brass pivot pin
  const bossCollarGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.006 * S], [0.032 * S, 0.022 * S],
    [0.026 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const bossCollar = markNamedPart(makeMesh('tongs_boss_collar', bossCollarGeo, matIron));
  bossCollar.position.set(L.tongsX, L.tongsMidY - 0.014 * S, L.tongsBossZ);
  tongsGroup.add(bossCollar);
  bossCollarGeo.dispose();

  const bossPinGeo = makeLatheProfile([
    [0, 0], [L.rBossPin, 0], [L.rBossPin, 0.036 * S],
    [L.rBossPin * 0.72, 0.044 * S], [0, 0.046 * S]
  ], 12);
  const bossPin = markNamedPart(makeMesh('tongs_pivot_rivet', bossPinGeo, matBrass));
  bossPin.position.set(L.tongsX, L.tongsMidY - 0.016 * S, L.tongsBossZ);
  tongsGroup.add(bossPin);
  bossPinGeo.dispose();

  // Articulated movable tong arm mounted on zeroed lever_pivot
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tongsGroup, [L.tongsX, L.tongsMidY, L.tongsBossZ], {
    role: 'tong_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-24, 0] },
    defaultOpenRatio: jawOpenAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -jawOpenAmount * 0.34, 0] });

  const movReinPts = [
    [-0.040 * S, 0.008 * S, -0.275 * S],
    [-0.032 * S, 0.008 * S, -0.160 * S],
    [-0.014 * S, 0.008 * S, -0.055 * S],
    [ 0.0,       0.008 * S,  0.0],
    [ 0.012 * S, 0.008 * S,  0.055 * S],
    [ 0.034 * S, 0.006 * S,  0.108 * S],
    [ 0.020 * S, 0.005 * S,  0.148 * S]
  ];
  const movArmGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(movReinPts, fixedReinRadii, 18, 10, { profile: 'rect', aspect: 0.68, squareness: 0.35 })
  );
  const movArmMesh = markNamedPart(makeMesh('tongs_movable_arm', movArmGeo, matSteel));
  leverOffset.add(movArmMesh);
  movArmGeo.dispose();

  // Jaw grip serration caps on both tong tips
  const jawPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.048 * S, 0.004 * S, 1, 2.4));
  const fixedJawPad = makeMesh('tongs_fixed_jaw_pad', jawPadGeo, matSteel);
  fixedJawPad.position.set(L.tongsX - 0.024 * S, L.tongsMidY - 0.002 * S, L.tongsBossZ + 0.124 * S);
  fixedJawPad.rotation.y = 0.24;
  tongsGroup.add(fixedJawPad);

  const movJawPad = makeMesh('tongs_movable_jaw_pad', jawPadGeo, matSteel);
  movJawPad.position.set(0.024 * S, 0.005 * S, 0.124 * S);
  movJawPad.rotation.y = -0.24;
  leverOffset.add(movJawPad);
  jawPadGeo.dispose();

  // Leather grip sleeves on tong rein ends
  const reinTipGeo = makeLatheProfile([
    [0, -0.042 * S], [0.013 * S, -0.042 * S], [0.015 * S, 0], [0.013 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const fixedReinTip = makeMesh('tongs_fixed_grip_end', reinTipGeo, matLeather);
  fixedReinTip.rotation.x = Math.PI * 0.5;
  fixedReinTip.position.set(L.tongsX + 0.039 * S, L.tongsMidY - 0.006 * S, L.tongsBossZ - 0.242 * S);
  tongsGroup.add(fixedReinTip);

  const movReinTip = makeMesh('tongs_movable_grip_end', reinTipGeo, matLeather);
  movReinTip.rotation.x = Math.PI * 0.5;
  movReinTip.position.set(-0.039 * S, 0.008 * S, -0.242 * S);
  leverOffset.add(movReinTip);
  reinTipGeo.dispose();

  // Optional Structure Knob: Glowing Forged Steel Ingot & Ember Cradle
  if (hasGlowingIngot) {
    const ingotCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.016 * S, 0.095 * S, 0.005 * S, 1, 2.5));
    const ingotCradle = makeMesh('ember_ingot_cradle', ingotCradleGeo, matIron);
    ingotCradle.position.set(L.tongsX, L.matTopY + 0.004 * S, L.tongsBossZ + 0.116 * S);
    animGroup.add(ingotCradle);
    ingotCradleGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.078 * S, 0.007 * S, 1, 2.5, 0.88));
    const ingotMesh = markNamedPart(makeMesh('glowing_forged_ingot', ingotGeo, matEmber, false));
    ingotMesh.position.set(L.tongsX, L.matTopY + 0.022 * S, L.tongsBossZ + 0.116 * S);
    animGroup.add(ingotMesh);
    ingotGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.0, seed: 11 })));
    for (const [ci, cx, cz] of [[1, -0.026, -0.024], [2, 0.028, -0.018], [3, 0.022, 0.028]]) {
      const coal = makeMesh(`forge_ember_coal_${ci}`, coalGeo, matEmber, false);
      coal.position.set(L.tongsX + cx * S, L.matTopY + 0.013 * S, L.tongsBossZ + 0.116 * S + cz * S);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // 3. Chunky Forged Cross-Peen Blacksmith Hammer (Right Side)
  const hammerGroup = makeGroup('hammer_assembly');
  animGroup.add(hammerGroup);

  // Sculpted twin oak cradle rests seated in leather pad
  const cradleFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.055 * S, 0], [0.055 * S, 0], [0.048 * S, 0.028 * S],
    [0.026 * S, 0.028 * S], [0.020 * S, 0.016 * S], [-0.020 * S, 0.016 * S],
    [-0.026 * S, 0.028 * S], [-0.048 * S, 0.028 * S]
  ], 0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const cradleFront = makeMesh('hammer_cradle_front', cradleFrontGeo, matWood);
  cradleFront.position.set(L.hammerX, L.matTopY - 0.003 * S, L.hammerHeadZ - 0.092 * S);
  hammerGroup.add(cradleFront);

  const cradleRear = makeMesh('hammer_cradle_rear', cradleFrontGeo, matWood);
  cradleRear.position.set(L.hammerX, L.matTopY - 0.003 * S, L.hammerHeadZ - 0.255 * S);
  hammerGroup.add(cradleRear);
  cradleFrontGeo.dispose();

  // Sculpted hickory hammer handle via loft surface along Z
  const handlePath = [
    [L.hammerX, L.hammerY, L.hammerHeadZ - 0.310 * S],
    [L.hammerX, L.hammerY, L.hammerHeadZ - 0.220 * S],
    [L.hammerX, L.hammerY, L.hammerHeadZ - 0.115 * S],
    [L.hammerX, L.hammerY, L.hammerHeadZ + 0.025 * S]
  ];
  const handleStations = [
    { t: 0.0,  profile: 'circle', scaleX: L.rHandle * 1.15, scaleY: L.rHandle * 0.96 },
    { t: 0.28, profile: 'circle', scaleX: L.rHandle * 1.05, scaleY: L.rHandle * 0.88 },
    { t: 0.70, profile: 'circle', scaleX: L.rHandle * 0.88, scaleY: L.rHandle * 0.78 },
    { t: 1.0,  profile: 'circle', scaleX: L.rHandle * 0.98, scaleY: L.rHandle * 0.86 }
  ];
  const handleGeo = makeLoftSurface(handlePath, handleStations, {
    tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const handleMesh = markNamedPart(makeMesh('hammer_wood_handle', handleGeo, matHandle));
  hammerGroup.add(handleMesh);
  handleGeo.dispose();

  // Spiral leather grip wrap around lower handle
  const gripWrapGeo = wrapRibbonOnSurface(L.rHandle * 1.06, -0.072 * S, 0.072 * S, {
    turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap'
  });
  const gripWrapMesh = markNamedPart(makeMesh('hammer_leather_wrap', gripWrapGeo, matLeather));
  gripWrapMesh.rotation.x = Math.PI * 0.5;
  gripWrapMesh.position.set(L.hammerX, L.hammerY, L.hammerHeadZ - 0.218 * S);
  hammerGroup.add(gripWrapMesh);
  gripWrapGeo.dispose();

  // Brass pommel cap & neck ferrule collar
  const pommelGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHandle * 1.24, -0.018 * S], [L.rHandle * 1.28, 0.006 * S],
    [L.rHandle * 1.12, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const pommelMesh = makeMesh('hammer_pommel_cap', pommelGeo, matBrass);
  pommelMesh.rotation.x = Math.PI * 0.5;
  pommelMesh.position.set(L.hammerX, L.hammerY, L.hammerHeadZ - 0.308 * S);
  hammerGroup.add(pommelMesh);
  pommelGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rHandle * 1.14, -0.018 * S], [L.rHandle * 1.18, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const ferruleMesh = makeMesh('hammer_neck_ferrule', ferruleGeo, matBrass);
  ferruleMesh.rotation.x = Math.PI * 0.5;
  ferruleMesh.position.set(L.hammerX, L.hammerY, L.hammerHeadZ - 0.056 * S);
  hammerGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // Chunky Forged Steel Cross-Peen Hammer Head (spans X axis across handle)
  const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.088 * S, 0.088 * S, 0.014 * S, 2, 2.5));
  const headCore = markNamedPart(makeMesh('hammer_head_core', headCoreGeo, matIron));
  headCore.position.set(L.hammerX, L.hammerY, L.hammerHeadZ);
  hammerGroup.add(headCore);
  headCoreGeo.dispose();

  // Polished Steel Striking Face (+X side of head)
  const faceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.012 * S], [0.046 * S, 0.036 * S],
    [0.040 * S, 0.048 * S], [0, 0.050 * S]
  ], 14));
  const strikingFace = markNamedPart(makeMesh('hammer_striking_face', faceGeo, matSteel));
  strikingFace.rotation.z = -Math.PI * 0.5;
  strikingFace.position.set(L.hammerX + 0.052 * S, L.hammerY, L.hammerHeadZ);
  hammerGroup.add(strikingFace);
  faceGeo.dispose();

  // Tapered Forged Cross-Peen Wedge (-X side of head)
  const peenPts = [
    [-0.068 * S, -0.014 * S],
    [ 0.0,       -0.038 * S],
    [ 0.0,        0.038 * S],
    [-0.068 * S,  0.014 * S]
  ];
  const peenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(peenPts, 0.072 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const peenMesh = markNamedPart(makeMesh('hammer_cross_peen', peenGeo, matSteel));
  peenMesh.position.set(L.hammerX - 0.050 * S, L.hammerY, L.hammerHeadZ);
  hammerGroup.add(peenMesh);
  peenGeo.dispose();

  // Brass cheek reinforcement bands + top eye wedge pin
  const cheekBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.094 * S, 0.094 * S, 0.005 * S, 1, 2.6));
  for (const [ci, cx] of [[1, -0.036 * S], [2, 0.036 * S]]) {
    const band = makeMesh(`hammer_cheek_band_${ci}`, cheekBandGeo, matBrass);
    band.position.set(L.hammerX + cx, L.hammerY, L.hammerHeadZ);
    hammerGroup.add(band);
  }
  cheekBandGeo.dispose();

  const eyeWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const eyeWedge = makeMesh('hammer_eye_wedge', eyeWedgeGeo, matBrass);
  eyeWedge.position.set(L.hammerX, L.hammerY, L.hammerHeadZ + 0.044 * S);
  hammerGroup.add(eyeWedge);
  eyeWedgeGeo.dispose();

  // 4. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.matTopY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.trayH + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', hammerGroup, [L.hammerX, L.hammerY, L.hammerHeadZ - 0.12 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', leverOffset, [0, 0.005 * S, 0.116 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(trayMesh, {
    name: 'col_forge_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tongsGroup, {
    name: 'col_tongs_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hammerGroup, {
    name: 'col_hammer_assembly',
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