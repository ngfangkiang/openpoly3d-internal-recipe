// Asset: volcanic_cauldron | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'volcanic_cauldron',
  name: 'Volcanic Cauldron',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['volcanic', 'cauldron', 'magma', 'lava', 'alchemy', 'forge', 'crafting', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the volcanic magma basin for ingredients, crucibles, or bubbling VFX',
    top_stack: 'Top center of the hinged iron lid for stacking small tongs, scrolls, or relics',
    slot_1: 'Front-left basalt hearth ledge for placing an alchemy flask, ore chunk, or ember stone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'dwarven_bronze', 'eldritch_sulfur']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasLadleAndFlasks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Obsidian Magma Cauldron',
      values: { colorway: 'obsidian_magma', accentColor: '', cauldronWidth: 0.94, hasLadleAndFlasks: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forge Pot',
      values: { colorway: 'dwarven_bronze', accentColor: '', cauldronWidth: 0.72, hasLadleAndFlasks: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Crucible Vat',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5500', cauldronWidth: 1.22, hasLadleAndFlasks: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eldritch Sulfur Brew',
      values: { colorway: 'eldritch_sulfur', accentColor: '#00E5FF', cauldronWidth: 0.96, hasLadleAndFlasks: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Sealed Bronze Kettle',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF9E2C', cauldronWidth: 1.10, hasLadleAndFlasks: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'obsidian_forging_anvil',
    'volcanic_brazier_stand',
    'magma_alchemy_flask',
    'basalt_ore_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'dwarven_bronze', 'eldritch_sulfur'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.72, 1.22, 0.94);
  const hasLadleAndFlasks = options.hasLadleAndFlasks !== undefined ? Boolean(options.hasLadleAndFlasks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasLadleAndFlasks, openAmount, nightMode, scale: scaleVal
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
    obsidian_magma: {
      iron: '#343942',
      stone: '#4D525C',
      trim: '#C99242',
      wood: '#6E4528',
      magma: '#FF6A1A',
      ember: '#FF9E2C',
      glass: '#8FD3F4'
    },
    dwarven_bronze: {
      iron: '#4A3E36',
      stone: '#635C56',
      trim: '#E0AA4E',
      wood: '#7C4B2A',
      magma: '#FF8C1A',
      ember: '#FFB833',
      glass: '#B2EBF2'
    },
    eldritch_sulfur: {
      iron: '#2E3540',
      stone: '#3D424E',
      trim: '#8E9AA8',
      wood: '#4F3A32',
      magma: '#38E89A',
      ember: '#00E5FF',
      glass: '#A7F3D0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = cauldronWidth * 0.44 * S;
  const rMouth = rBelly * 0.74;
  const rPlinth = rBelly * 1.24;
  const plinthH = 0.11 * S;
  const potBotY = plinthH + 0.12 * S;
  const potH = 0.56 * S * (0.86 + 0.14 * (cauldronWidth / 0.94));
  const rimY = potBotY + potH;
  const rLid = rMouth + 0.042 * S;
  const lidDomeH = 0.115 * S;
  const lidHingeZ = -(rMouth + 0.036 * S);

  const L = strictLayout({
    S,
    rBelly,
    rMouth,
    rPlinth,
    plinthH,
    potBotY,
    potH,
    rimY,
    rLid,
    lidDomeH,
    lidHingeZ
  });

  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_cauldron_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    aoBottom: 0.52,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cauldron_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matMagma = makeMat('mat_cauldron_magma', 'emissive_core', {
    color: magmaHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: magmaHex,
    emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: magmaHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: magmaHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_cauldron_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_cauldron_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });

  registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.88, 1.14] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_stone) matByName.mat_cauldron_stone.color.set(p.stone);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_cauldron_glass) matByName.mat_cauldron_glass.color.set(p.glass);
    if (matByName.mat_cauldron_magma) {
      matByName.mat_cauldron_magma.color.set(mHex);
      setDayEmissive(matByName.mat_cauldron_magma, mHex, 0.42);
      setNightEmissive(matByName.mat_cauldron_magma, mHex, 1.45);
    }
    if (matByName.mat_cauldron_ember) {
      matByName.mat_cauldron_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cauldron_ember, eHex, 0.30);
      setNightEmissive(matByName.mat_cauldron_ember, eHex, 1.25);
    }
  });

  // 1. Stepped Chiseled Basalt Plinth & Ember Hearth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.45],
    [L.rPlinth * 0.93, L.plinthH * 0.52],
    [L.rPlinth * 0.90, L.plinthH],
    [L.rBelly * 0.56, L.plinthH],
    [L.rBelly * 0.48, L.plinthH * 0.58],
    [0, L.plinthH * 0.58]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('basalt_hearth_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rBelly * 0.48, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const emberMound = markNamedPart(makeMesh('hearth_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.plinthH * 0.82, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.055 * S, {
    wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.8, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.95, seed: 19
  })));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.28;
    const rad = L.rBelly * (0.34 + (i % 2) * 0.10);
    const coal = makeMesh(`hearth_coal_${i + 1}`, coalGeo, matStone);
    coal.position.set(Math.cos(ang) * rad, L.plinthH * 0.95, Math.sin(ang) * rad);
    coal.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 2. Three Heavy Forged Iron Tripod Legs + Claw Feet
  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.055 * S, 0.145 * S, 0.014 * S, 2, 2.4, 0.84));
  const kneeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.095 * S, 0.012 * S, 2, 2.5));

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rLegBase = L.rBelly * 0.86;
    const rLegMid = L.rBelly * 0.96;
    const rLegTop = L.rBelly * 0.72;

    const legPts = [
      [ca * rLegBase, L.plinthH - 0.018 * S, sa * rLegBase],
      [ca * rLegMid, L.plinthH + 0.11 * S, sa * rLegMid],
      [ca * (L.rBelly * 0.89), L.potBotY + L.potH * 0.28, sa * (L.rBelly * 0.89)],
      [ca * rLegTop, L.potBotY + L.potH * 0.42, sa * rLegTop]
    ];
    const legGeo = makeTaperedTube(legPts, [0.044 * S, 0.038 * S, 0.040 * S, 0.046 * S], 12, 8, {
      profile: 'rect', squareness: 0.55, capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`cauldron_tripod_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const foot = makeMesh(`cauldron_claw_foot_${i + 1}`, clawFootGeo, matTrim);
    foot.position.set(ca * (rLegBase + 0.014 * S), L.plinthH + 0.018 * S, sa * (rLegBase + 0.014 * S));
    foot.rotation.y = Math.atan2(ca, sa);
    animGroup.add(foot);

    const collar = makeMesh(`cauldron_leg_collar_${i + 1}`, kneeCollarGeo, matTrim);
    collar.position.set(ca * (L.rBelly * 0.92), L.potBotY + L.potH * 0.24, sa * (L.rBelly * 0.92));
    collar.rotation.y = Math.atan2(ca, sa);
    animGroup.add(collar);
  }
  clawFootGeo.dispose();
  kneeCollarGeo.dispose();

  // 3. Sculpted Hollow Cauldron Body (Watertight Double-Walled Lathe)
  const segRadial = lodSeg(24, 16);
  const bodyProfile = [
    [0, L.potBotY],
    [L.rBelly * 0.48, L.potBotY + 0.015 * S],
    [L.rBelly * 0.82, L.potBotY + L.potH * 0.16],
    [L.rBelly, L.potBotY + L.potH * 0.44],
    [L.rBelly * 0.95, L.potBotY + L.potH * 0.68],
    [L.rMouth * 0.96, L.rimY - 0.075 * S],
    [L.rMouth + 0.048 * S, L.rimY - 0.036 * S],
    [L.rMouth + 0.046 * S, L.rimY],
    [L.rMouth - 0.012 * S, L.rimY + 0.008 * S],
    [L.rMouth - 0.046 * S, L.rimY - 0.025 * S],
    [L.rMouth - 0.042 * S, L.potBotY + L.potH * 0.48],
    [0, L.potBotY + L.potH * 0.44]
  ];
  const cauldronGeo = makeLatheProfile(bodyProfile, segRadial, null, 38);
  const cauldronBody = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  animGroup.add(cauldronBody);
  cauldronGeo.dispose();

  // Bronze Belly Girdle Band & Rim Collar (stepped proud by 14mm)
  const bellyBandY = L.potBotY + L.potH * 0.45;
  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly - 0.008 * S, bellyBandY - 0.034 * S],
    [L.rBelly + 0.016 * S, bellyBandY - 0.028 * S],
    [L.rBelly + 0.018 * S, bellyBandY + 0.028 * S],
    [L.rBelly - 0.008 * S, bellyBandY + 0.034 * S]
  ], segRadial, null, 32));
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bellyBandGeo, matTrim));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rMouth * 0.94, L.rimY - 0.095 * S],
    [L.rMouth + 0.018 * S, L.rimY - 0.088 * S],
    [L.rMouth + 0.020 * S, L.rimY - 0.056 * S],
    [L.rMouth * 0.94, L.rimY - 0.048 * S]
  ], segRadial, null, 32));
  const neckCollar = makeMesh('cauldron_neck_collar', neckCollarGeo, matTrim);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`cauldron_band_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.cos(a) * (L.rBelly + 0.017 * S), bellyBandY, Math.sin(a) * (L.rBelly + 0.017 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Twin Side Forged Ring Handles (+X Left, -X Right)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.095 * S, 0.012 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.015 * S, 8, 16);
  const handleY = L.potBotY + L.potH * 0.60;

  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const boss = makeMesh(`cauldron_handle_boss_${tag}`, bossGeo, matTrim);
    boss.position.set(sgn * (L.rBelly * 0.96), handleY, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`cauldron_handle_ring_${tag}`, ringGeo, matIron));
    ring.position.set(sgn * (L.rBelly * 0.96 + 0.036 * S), handleY - 0.045 * S, 0);
    ring.rotation.set(0, Math.PI * 0.5, sgn * 0.22);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  // Front Volcanic Rune Medallion (+Z Hero Focal Accent)
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(a) * 0.095 * S, Math.sin(a) * 0.095 * S]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const medMesh = markNamedPart(makeMesh('cauldron_front_medallion', medGeo, matTrim));
  medMesh.position.set(0, bellyBandY, L.rBelly + 0.010 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.46);
    grad.addColorStop(0, '#2A1810');
    grad.addColorStop(1, '#1A1416');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0AA4E';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = magmaHex;
    ctx2d.lineWidth = w * 0.055;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.22, cy + w * 0.16);
    ctx2d.lineTo(cx - w * 0.22, cy + w * 0.16);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = emberHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.03, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20,
    dayEmissive: magmaHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: magmaHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  mountSurfaceDecal('cauldron_front_rune', medMesh, matRuneDecal, [0.145 * S, 0.145 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Pressure-Relief Vent Boss (-Z Back-3/4 Polish)
  const ventBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.065 * S, 0.012 * S, 2, 2.4));
  const ventBox = markNamedPart(makeMesh('cauldron_rear_vent_boss', ventBoxGeo, matTrim));
  ventBox.position.set(0, bellyBandY, -(L.rBelly + 0.005 * S));
  animGroup.add(ventBox);
  ventBoxGeo.dispose();

  for (const [vIdx, vx] of [[1, -0.036 * S], [2, 0.036 * S]]) {
    const pipeGeo = makeTaperedTube([
      [vx, bellyBandY, -(L.rBelly + 0.015 * S)],
      [vx, bellyBandY - 0.015 * S, -(L.rBelly + 0.068 * S)],
      [vx, bellyBandY - 0.075 * S, -(L.rBelly + 0.078 * S)]
    ], [0.016 * S, 0.015 * S, 0.018 * S], 10, 8, { capEnds: true });
    const pipe = makeMesh(`cauldron_rear_vent_pipe_${vIdx}`, pipeGeo, matIron);
    animGroup.add(pipe);
    pipeGeo.dispose();
  }

  // 4. Bubbling Molten Magma Pool Inside Basin
  const magmaY = L.rimY - 0.072 * S;
  const magmaGeo = makeSmoothBlob(L.rMouth - 0.044 * S, {
    wSeg: 16, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.10, scaleZ: 1.0, seed: 23
  });
  const magmaPool = markNamedPart(makeMesh('cauldron_magma_pool', magmaGeo, matMagma, false));
  magmaPool.position.set(0, magmaY, 0);
  animGroup.add(magmaPool);
  magmaGeo.dispose();

  const crustGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.065 * S, {
    wSeg: 7, hSeg: 5, amp: 0.15, freq: 2.6, scaleX: 1.35, scaleY: 0.30, scaleZ: 0.90, seed: 31
  })));
  const crustCoords = [
    [-0.10 * S, 0.012 * S, 0.07 * S, 0.4],
    [0.11 * S, 0.010 * S, -0.05 * S, 1.8],
    [-0.02 * S, 0.014 * S, -0.11 * S, 2.7]
  ];
  for (let i = 0; i < crustCoords.length; i++) {
    const [cx, cy, cz, ry] = crustCoords[i];
    const crust = makeMesh(`magma_crust_${i + 1}`, crustGeo, matStone);
    crust.position.set(cx, magmaY + cy, cz);
    crust.rotation.y = ry;
    animGroup.add(crust);
  }
  crustGeo.dispose();

  const bubbleSpecs = [
    [0.036 * S, -0.06 * S, 0.018 * S, -0.02 * S],
    [0.028 * S, 0.08 * S, 0.020 * S, 0.08 * S],
    [0.022 * S, 0.02 * S, 0.014 * S, -0.08 * S],
    [0.030 * S, -0.11 * S, 0.016 * S, -0.06 * S],
    [0.019 * S, 0.12 * S, 0.012 * S, -0.01 * S]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [rBub, bx, by, bz] = bubbleSpecs[i];
    const bGeo = new THREE.SphereGeometry(rBub, 10, 8);
    const bub = makeMesh(`magma_bubble_${i + 1}`, bGeo, matEmber, false);
    bub.position.set(bx, magmaY + by, bz);
    animGroup.add(bub);
    bGeo.dispose();
  }

  // 5. Articulated Hinged Vented Iron Lid (Zeroed Rest Pose)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, 2.4));
  const hingeBracket = makeMesh('cauldron_hinge_bracket', hingeBracketGeo, matTrim);
  hingeBracket.position.set(0, L.rimY - 0.018 * S, L.lidHingeZ);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidProfile = [
    [0, L.lidDomeH * 0.58],
    [L.rLid * 0.45, L.lidDomeH * 0.52],
    [L.rLid * 0.85, 0.012 * S],
    [L.rLid, 0],
    [L.rLid + 0.014 * S, 0.022 * S],
    [L.rLid * 0.84, L.lidDomeH * 0.58],
    [L.rLid * 0.42, L.lidDomeH * 0.94],
    [L.rLid * 0.22, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, segRadial, null, 36);
  const lidMesh = markNamedPart(makeMesh('cauldron_lid_dome', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, L.rLid * 1.92, 0.008 * S, 2, 2.5));
  for (let i = 0; i < 2; i++) {
    const strap = makeMesh(`cauldron_lid_strap_${i + 1}`, lidStrapGeo, matTrim);
    strap.position.set(0, L.lidDomeH * 0.52, lidCenterZ);
    strap.rotation.y = i * Math.PI * 0.5;
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidDomeH - 0.015 * S],
    [0.072 * S, L.lidDomeH - 0.015 * S],
    [0.060 * S, L.lidDomeH + 0.048 * S],
    [0.078 * S, L.lidDomeH + 0.062 * S],
    [0.042 * S, L.lidDomeH + 0.062 * S],
    [0.036 * S, L.lidDomeH + 0.010 * S],
    [0, L.lidDomeH + 0.010 * S]
  ], 12, null, 34));
  const ventCap = markNamedPart(makeMesh('cauldron_lid_vent', ventCapGeo, matTrim));
  ventCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(ventCap);
  ventCapGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.085 * S, L.lidDomeH * 0.72, lidCenterZ + 0.095 * S],
    [-0.062 * S, L.lidDomeH + 0.055 * S, lidCenterZ + 0.135 * S],
    [0.062 * S, L.lidDomeH + 0.055 * S, lidCenterZ + 0.135 * S],
    [0.085 * S, L.lidDomeH * 0.72, lidCenterZ + 0.095 * S]
  ], 0.015 * S, 12, 8, { capEnds: true });
  const lidHandle = makeMesh('cauldron_lid_handle', lidHandleGeo, matIron);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.036 * S, 0.009 * S, 2, 2.4));
  const lidLatch = makeMesh('cauldron_lid_latch', latchGeo, matTrim);
  lidLatch.position.set(0, 0.008 * S, lidCenterZ + L.rLid + 0.008 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 6. Optional Hero Asymmetry: Forged Ladle + Basalt Plinth Alchemy Flasks & Ember Crystals
  if (hasLadleAndFlasks) {
    const ladleX = -(L.rBelly * 0.96 + 0.058 * S);
    const ladleTopY = handleY - 0.018 * S;
    const ladleBotY = L.plinthH + 0.085 * S;

    const ladleShaftGeo = makeTaperedTube([
      [ladleX - 0.018 * S, ladleTopY + 0.022 * S, 0.025 * S],
      [ladleX + 0.012 * S, ladleTopY + 0.032 * S, 0.010 * S],
      [ladleX, ladleTopY - 0.02 * S, 0],
      [ladleX - 0.012 * S, ladleBotY + 0.05 * S, 0.010 * S]
    ], [0.012 * S, 0.014 * S, 0.013 * S, 0.015 * S], 12, 8, { capEnds: true });
    const ladleShaft = markNamedPart(makeMesh('volcanic_ladle_shaft', ladleShaftGeo, matIron));
    animGroup.add(ladleShaft);
    ladleShaftGeo.dispose();

    const gripWrapGeo = makeLatheProfile([
      [0, ladleTopY - 0.14 * S],
      [0.021 * S, ladleTopY - 0.13 * S],
      [0.022 * S, ladleTopY - 0.035 * S],
      [0, ladleTopY - 0.028 * S]
    ], 10);
    const gripWrap = makeMesh('volcanic_ladle_grip', gripWrapGeo, matWood);
    gripWrap.position.set(ladleX - 0.003 * S, 0, 0.003 * S);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const ladleBowlGeo = makeLatheProfile([
      [0, ladleBotY],
      [0.068 * S, ladleBotY + 0.012 * S],
      [0.080 * S, ladleBotY + 0.058 * S],
      [0.066 * S, ladleBotY + 0.060 * S],
      [0.056 * S, ladleBotY + 0.024 * S],
      [0, ladleBotY + 0.018 * S]
    ], 14, null, 34);
    const ladleBowl = markNamedPart(makeMesh('volcanic_ladle_bowl', ladleBowlGeo, matTrim));
    ladleBowl.position.set(ladleX - 0.018 * S, 0, 0.018 * S);
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    // Two Alchemy Flasks on Front-Right Plinth Ledge (clamped strictly inside rPlinth)
    const flaskSpecs = [
      { name: 'alchemy_flask_1', x: L.rPlinth * 0.44, z: L.rPlinth * 0.62, rFlask: 0.062 * S, hFlask: 0.165 * S },
      { name: 'alchemy_flask_2', x: L.rPlinth * 0.60, z: L.rPlinth * 0.48, rFlask: 0.048 * S, hFlask: 0.135 * S }
    ];
    for (let i = 0; i < flaskSpecs.length; i++) {
      const f = flaskSpecs[i];
      const fGeo = makeLatheProfile([
        [0, 0],
        [f.rFlask * 0.78, 0],
        [f.rFlask, f.hFlask * 0.34],
        [f.rFlask * 0.88, f.hFlask * 0.58],
        [f.rFlask * 0.34, f.hFlask * 0.72],
        [f.rFlask * 0.34, f.hFlask * 0.92],
        [f.rFlask * 0.44, f.hFlask],
        [0, f.hFlask]
      ], 14);
      const flaskMesh = markNamedPart(makeMesh(f.name, fGeo, matGlass, false));
      flaskMesh.position.set(f.x, L.plinthH - 0.004 * S, f.z);
      animGroup.add(flaskMesh);
      fGeo.dispose();

      const liqGeo = new THREE.SphereGeometry(f.rFlask * 0.76, 10, 8);
      const liqMesh = makeMesh(`${f.name}_liquid`, liqGeo, i === 0 ? matMagma : matEmber, false);
      liqMesh.scale.set(1.0, 0.78, 1.0);
      liqMesh.position.set(f.x, L.plinthH + f.hFlask * 0.30, f.z);
      animGroup.add(liqMesh);
      liqGeo.dispose();

      const corkGeo = makeLatheProfile([
        [0, 0],
        [f.rFlask * 0.28, 0],
        [f.rFlask * 0.34, 0.028 * S],
        [0, 0.028 * S]
      ], 8);
      const cork = makeMesh(`${f.name}_cork`, corkGeo, matWood);
      cork.position.set(f.x, L.plinthH + f.hFlask - 0.010 * S, f.z);
      animGroup.add(cork);
      corkGeo.dispose();
    }

    // Asymmetric Ember Crystal Cluster on Left-Rear Plinth Edge
    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    const crysData = [
      [-L.rPlinth * 0.62, -L.rPlinth * 0.42, 1.0, 1.9, 0.22, -0.18],
      [-L.rPlinth * 0.54, -L.rPlinth * 0.54, 0.75, 1.45, -0.25, 0.24],
      [-L.rPlinth * 0.68, -L.rPlinth * 0.30, 0.62, 1.2, 0.16, 0.32]
    ];
    for (let i = 0; i < crysData.length; i++) {
      const [cx, cz, sx, sy, rx, rz] = crysData[i];
      const crys = makeMesh(`plinth_ember_crystal_${i + 1}`, crysGeo, matEmber, false);
      crys.scale.set(sx, sy, sx);
      crys.position.set(cx, L.plinthH + 0.032 * S * sy, cz);
      crys.rotation.set(rx, i * 0.9, rz);
      animGroup.add(crys);
    }
    crysGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.065 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rPlinth * 0.52, L.plinthH, L.rPlinth * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_cauldron_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronBody, {
    name: 'col_cauldron_body',
    type: 'capsule',
    axis: 'y',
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