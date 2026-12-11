// Asset: seasoned_cast_iron_pan | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Watertight lathe cast-iron skillet with dual pour spouts, helper loop,
// crossed oak camp trivet, optional stitched leather handle sleeve, and herb-butter garnish.

export const meta = {
  id: 'seasoned_cast_iron_pan',
  name: 'Seasoned Cast Iron Pan',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_prop', 'campfire_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'skillet', 'cast_iron', 'kitchen', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the seasoned cooking surface for food, herbs, or sizzling VFX',
    top_stack: 'Upper rim plane for stacking lids, foil covers, or nested cookware',
    slot_1: 'Main handle grip anchor for hooks, potholders, or character hand mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_black',
      options: ['heirloom_black', 'campfire_bronze', 'enameled_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasLeatherSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSizzleGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Heirloom Camp Skillet',
      values: {
        colorway: 'heirloom_black',
        accentColor: '',
        panDiameter: 0.34,
        hasLeatherSleeve: true,
        hasSizzleGarnish: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Trail Skillet',
      values: {
        colorway: 'campfire_bronze',
        accentColor: '',
        panDiameter: 0.24,
        hasLeatherSleeve: false,
        hasSizzleGarnish: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Enameled Dutch Skillet',
      values: {
        colorway: 'enameled_crimson',
        accentColor: '',
        panDiameter: 0.44,
        hasLeatherSleeve: true,
        hasSizzleGarnish: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Campfire Hearth Sear',
      values: {
        colorway: 'heirloom_black',
        accentColor: '#FF9E2C',
        panDiameter: 0.36,
        hasLeatherSleeve: true,
        hasSizzleGarnish: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare-Handle Field Skillet',
      values: {
        colorway: 'campfire_bronze',
        accentColor: '#FF6B35',
        panDiameter: 0.40,
        hasLeatherSleeve: false,
        hasSizzleGarnish: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'campfire_tripod_grate',
    'enamel_camp_kettle',
    'wooden_cutting_board',
    'cast_iron_dutch_oven'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_black', 'campfire_bronze', 'enameled_crimson'], 'heirloom_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panDiameter = clamp(options.panDiameter, 0.24, 0.44, 0.34);
  const hasLeatherSleeve = options.hasLeatherSleeve !== undefined ? Boolean(options.hasLeatherSleeve) : true;
  const hasSizzleGarnish = options.hasSizzleGarnish !== undefined ? Boolean(options.hasSizzleGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panDiameter, hasLeatherSleeve, hasSizzleGarnish, nightMode, scale: scaleVal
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
    heirloom_black:   { iron: '#2A2F36', seasoned: '#1E2228', wood: '#9C6B3F', leather: '#6E4226', brass: '#D4A24C', ember: '#FF9E2C' },
    campfire_bronze:  { iron: '#3A322C', seasoned: '#282320', wood: '#7D512D', leather: '#5A3A22', brass: '#E2B45A', ember: '#FF7B29' },
    enameled_crimson: { iron: '#A8323E', seasoned: '#22262C', wood: '#A9794A', leather: '#4E3424', brass: '#E0B556', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_black;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rOuterTop = panDiameter * 0.5 * S;
  const rOuterBot = rOuterTop * 0.80;
  const wallThick = 0.015 * S;
  const rInnerTop = rOuterTop - wallThick;
  const rInnerFloor = rOuterBot - wallThick * 1.15;
  const panH = 0.068 * S;
  const trivetFootH = 0.012 * S;
  const trivetBarH = 0.024 * S;
  const trivetBarW = 0.056 * S;
  const trivetSpan = rOuterTop * 2.18;
  const trivetTopY = trivetFootH + trivetBarH;
  const panBaseY = trivetTopY - 0.004 * S;
  const panTopY = panBaseY + panH;
  const innerFloorY = panBaseY + 0.015 * S;
  const handleLen = 0.195 * S;
  const handleW = 0.044 * S;
  const handleThick = 0.016 * S;
  const handleTilt = -0.10;
  const handleStartZ = rOuterTop - 0.018 * S;
  const handleMidZ = handleStartZ + handleLen * 0.48;
  const handleEndZ = handleStartZ + handleLen;
  const handleY = panTopY - 0.013 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rOuterTop, rOuterBot, wallThick, rInnerTop, rInnerFloor, panH,
    trivetFootH, trivetBarH, trivetBarW, trivetSpan, trivetTopY,
    panBaseY, panTopY, innerFloorY,
    handleLen, handleW, handleThick, handleTilt,
    handleStartZ, handleMidZ, handleEndZ, handleY, smoothK,
    hasLeatherSleeve, hasSizzleGarnish
  });

  const matIron = makeMat('mat_cast_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.54,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.36,
    weathering: 'subtle'
  });
  const matSeasoned = makeMat('mat_seasoned_glaze', 'secondary_trim', {
    color: pal.seasoned,
    roughness: 0.22,
    metalness: 0.48,
    hdrMetalness: 0.84,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24
  });
  const matWood = makeMat('mat_trivet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matLeather = makeMat('mat_handle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matButter = makeMat('mat_herb_butter', 'organic_skin', {
    color: '#F6D365',
    roughness: 0.16,
    metalness: 0.02
  });
  const matGarlic = makeMat('mat_roasted_garlic', 'organic_skin', {
    color: '#E8C58E',
    roughness: 0.46,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_rosemary_herb', 'cloth_accent', {
    color: '#3B8C5A',
    roughness: 0.68,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.28,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_black;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_seasoned_glaze) matByName.mat_seasoned_glaze.color.set(p.seasoned);
    if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
    if (matByName.mat_handle_leather) matByName.mat_handle_leather.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.14);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.45);
    }
  });

  // 1. Crossed Oak Camp Trivet (stepped Z-bar prevents coplanar Z-fighting)
  const trivetArmXGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.trivetSpan, L.trivetBarH, L.trivetBarW, 0.006 * S, 2, L.smoothK)
  );
  const trivetArmX = markNamedPart(makeMesh('trivet_arm_x', trivetArmXGeo, matWood));
  trivetArmX.position.set(0, L.trivetFootH + L.trivetBarH * 0.5, 0);
  animGroup.add(trivetArmX);
  trivetArmXGeo.dispose();

  const trivetArmZGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.trivetBarW, L.trivetBarH - 0.004 * S, L.trivetSpan, 0.006 * S, 2, L.smoothK)
  );
  const trivetArmZ = markNamedPart(makeMesh('trivet_arm_z', trivetArmZGeo, matWood));
  trivetArmZ.position.set(0, L.trivetFootH + (L.trivetBarH - 0.004 * S) * 0.5, 0);
  animGroup.add(trivetArmZ);
  trivetArmZGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trivetFootH + 0.003 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.006 * S, 8);
  const armEndOffset = L.trivetSpan * 0.5 - 0.026 * S;
  const footCoords = [
    ['l', -armEndOffset, 0],
    ['r', armEndOffset, 0],
    ['f', 0, armEndOffset],
    ['b', 0, -armEndOffset]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`trivet_foot_${tag}`, footGeo, matIron);
    foot.position.set(fx, L.trivetFootH * 0.5, fz);
    animGroup.add(foot);

    const pin = makeMesh(`trivet_pin_${tag}`, pinGeo, matBrass);
    const barTop = tag === 'l' || tag === 'r' ? L.trivetTopY : L.trivetTopY - 0.004 * S;
    pin.position.set(fx, barTop + 0.0015 * S, fz);
    animGroup.add(pin);
  }
  footGeo.dispose();
  pinGeo.dispose();

  const hubRingGeo = new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, 16);
  const hubRing = makeMesh('trivet_hub_ring', hubRingGeo, matBrass);
  hubRing.rotation.x = Math.PI * 0.5;
  hubRing.position.set(0, L.trivetFootH + 0.004 * S, 0);
  animGroup.add(hubRing);
  hubRingGeo.dispose();

  const emberStripGeo = makeRoundedBox(L.rOuterBot * 0.72, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const emberX = markNamedPart(makeMesh('trivet_ember_x', emberStripGeo, matEmber, false));
  emberX.position.set(0, L.trivetFootH + 0.003 * S, 0);
  animGroup.add(emberX);
  const emberZ = makeMesh('trivet_ember_z', emberStripGeo, matEmber, false);
  emberZ.rotation.y = Math.PI * 0.5;
  emberZ.position.set(0, L.trivetFootH + 0.001 * S, 0);
  animGroup.add(emberZ);
  emberStripGeo.dispose();

  // Foundry Nameplate Decal on front oak trivet arm
  const matFoundryDecal = makeCanvasDecal('mat_foundry_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.10 IRON', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('trivet_foundry_plate', trivetArmZ, matFoundryDecal, [L.trivetBarW * 0.84, (L.trivetBarH - 0.004 * S) * 0.76], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Watertight Seasoned Cast Iron Skillet Basin
  const latheSegs = lodSeg(32, 20);
  const basinProfile = [
    [0, 0.003 * S],
    [L.rOuterBot * 0.76, 0.003 * S],
    [L.rOuterBot * 0.80, 0],
    [L.rOuterBot * 0.94, 0],
    [L.rOuterBot * 0.99, 0.005 * S],
    [L.rOuterBot * 1.02, 0.015 * S],
    [L.rOuterTop * 0.985, L.panH * 0.86],
    [L.rOuterTop, L.panH * 0.96],
    [L.rOuterTop - L.wallThick * 0.45, L.panH],
    [L.rInnerTop, L.panH * 0.95],
    [L.rInnerFloor * 1.04, 0.022 * S],
    [L.rInnerFloor, 0.015 * S],
    [0, 0.015 * S]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, latheSegs, null, 38), 0.12);
  const basinMesh = markNamedPart(makeMesh('skillet_basin', basinGeo, matIron));
  basinMesh.position.set(0, L.panBaseY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Polymerized Oil-Seasoned Interior Cooking Surface
  const seasonedProfile = [
    [0, 0.0168 * S],
    [L.rInnerFloor * 0.95, 0.0168 * S],
    [L.rInnerFloor * 0.93, 0.0190 * S],
    [0, 0.0192 * S]
  ];
  const seasonedGeo = makeLatheProfile(seasonedProfile, latheSegs, null, 45);
  const seasonedMesh = markNamedPart(makeMesh('skillet_seasoned_surface', seasonedGeo, matSeasoned));
  seasonedMesh.position.set(0, L.panBaseY, 0);
  animGroup.add(seasonedMesh);
  seasonedGeo.dispose();

  // 3. Dual Flared Pour Spouts (+X and -X)
  const spoutPts = [
    [-0.026 * S, -0.006 * S],
    [0.026 * S, -0.006 * S],
    [0.016 * S, 0.024 * S],
    [0, 0.030 * S],
    [-0.016 * S, 0.024 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(spoutPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 })
  );
  for (const sx of [-1, 1]) {
    const spout = markNamedPart(makeMesh(`pour_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matIron));
    spout.rotation.set(Math.PI * 0.5, 0, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
    spout.position.set(sx * (L.rOuterTop - 0.006 * S), L.panTopY - 0.010 * S, 0);
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  // 4. Sculpted Main Handle (+Z) with Open Teardrop Hanging Eye & Brass Grommet
  const shaftLen = L.handleLen * 0.78;
  const shaftGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.handleW, L.handleThick, shaftLen, 0.005 * S, 2, L.smoothK, 0.92)
  );
  const shaftMesh = markNamedPart(makeMesh('main_handle_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, L.handleY + Math.sin(-L.handleTilt) * shaftLen * 0.5, L.handleStartZ + shaftLen * 0.5);
  shaftMesh.rotation.x = L.handleTilt;
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.handleW * 0.72, 0.022 * S, 0.048 * S, 0.005 * S, 2, 2.3)
  );
  const gussetMesh = makeMesh('main_handle_gusset', gussetGeo, matIron);
  gussetMesh.position.set(0, L.handleY - 0.012 * S, L.handleStartZ + 0.016 * S);
  gussetMesh.rotation.x = 0.24;
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const thumbGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.handleW * 0.64, 0.010 * S, 0.042 * S, 0.004 * S, 2, 2.3)
  );
  const thumbMesh = makeMesh('main_handle_thumb_rest', thumbGeo, matIron);
  thumbMesh.position.set(0, L.handleY + L.handleThick * 0.5 + 0.002 * S, L.handleStartZ + 0.032 * S);
  thumbMesh.rotation.x = L.handleTilt;
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  const eyeCenterZ = L.handleStartZ + shaftLen + 0.018 * S;
  const eyeCenterY = L.handleY + Math.sin(-L.handleTilt) * (shaftLen + 0.018 * S);
  const eyePts = [];
  const eyeSegs = 14;
  for (let i = 0; i < eyeSegs; i++) {
    const a = (i / eyeSegs) * Math.PI * 2;
    const ex = Math.sin(a) * (L.handleW * 0.48);
    const ez = Math.cos(a) * (0.028 * S);
    eyePts.push([ex, 0, ez]);
  }
  const eyeLoopGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(eyePts, 0.0085 * S, 18, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.92 })
  );
  const eyeLoopMesh = markNamedPart(makeMesh('main_handle_eye_loop', eyeLoopGeo, matIron));
  eyeLoopMesh.position.set(0, eyeCenterY, eyeCenterZ);
  eyeLoopMesh.rotation.x = L.handleTilt;
  animGroup.add(eyeLoopMesh);
  eyeLoopGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 16);
  const grommetMesh = markNamedPart(makeMesh('main_handle_grommet', grommetGeo, matBrass));
  grommetMesh.rotation.x = Math.PI * 0.5 + L.handleTilt;
  grommetMesh.position.set(0, eyeCenterY, eyeCenterZ);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // 5. Rear Helper Loop Handle (-Z back-3/4 silhouette detail)
  const helperY = L.panTopY - 0.018 * S;
  const helperAttachZ = -(L.rOuterTop - 0.014 * S);
  const helperPts = [
    [-0.044 * S, helperY, helperAttachZ],
    [-0.046 * S, helperY + 0.004 * S, helperAttachZ - 0.036 * S],
    [-0.022 * S, helperY + 0.007 * S, helperAttachZ - 0.056 * S],
    [0, helperY + 0.008 * S, helperAttachZ - 0.060 * S],
    [0.022 * S, helperY + 0.007 * S, helperAttachZ - 0.056 * S],
    [0.046 * S, helperY + 0.004 * S, helperAttachZ - 0.036 * S],
    [0.044 * S, helperY, helperAttachZ]
  ];
  const helperGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(helperPts, 0.009 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.88 })
  );
  const helperMesh = markNamedPart(makeMesh('helper_handle_loop', helperGeo, matIron));
  animGroup.add(helperMesh);
  helperGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.3));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`helper_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matIron);
    boss.position.set(sx * 0.042 * S, helperY, helperAttachZ - 0.004 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 6. Optional Stitched Saddle-Leather Handle Sleeve (Structure Knob)
  if (L.hasLeatherSleeve) {
    const sleeveLen = shaftLen * 0.72;
    const sleeveZ = L.handleStartZ + shaftLen * 0.56;
    const sleeveY = L.handleY + Math.sin(-L.handleTilt) * (shaftLen * 0.56);

    const sleeveGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.handleW + 0.015 * S, L.handleThick + 0.014 * S, sleeveLen, 0.008 * S, 2, 2.2)
    );
    const sleeveMesh = markNamedPart(makeMesh('leather_sleeve_body', sleeveGeo, matLeather));
    sleeveMesh.position.set(0, sleeveY, sleeveZ);
    sleeveMesh.rotation.x = L.handleTilt;
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const weltGeo = makeRoundedBox(0.010 * S, 0.007 * S, sleeveLen * 0.94, 0.003 * S, 1, 2.2);
    const weltMesh = makeMesh('leather_sleeve_welt', weltGeo, matLeather);
    weltMesh.position.set(0, sleeveY + (L.handleThick + 0.014 * S) * 0.5 + 0.001 * S, sleeveZ);
    weltMesh.rotation.x = L.handleTilt;
    animGroup.add(weltMesh);
    weltGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (let ri = 0; ri < 4; ri++) {
      const frac = -0.34 + ri * 0.225;
      const rz = sleeveZ + frac * sleeveLen;
      const ry = L.handleY + Math.sin(-L.handleTilt) * (rz - L.handleStartZ);
      const rivet = makeMesh(`leather_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(0, ry + (L.handleThick + 0.014 * S) * 0.5 + 0.004 * S, rz);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const thongPts = [
      [0, eyeCenterY, eyeCenterZ + 0.008 * S],
      [0.012 * S, eyeCenterY - 0.006 * S, eyeCenterZ + 0.044 * S],
      [0, eyeCenterY - 0.010 * S, eyeCenterZ + 0.064 * S],
      [-0.012 * S, eyeCenterY - 0.006 * S, eyeCenterZ + 0.044 * S],
      [0, eyeCenterY, eyeCenterZ + 0.008 * S]
    ];
    const thongGeo = makeTaperedTube(thongPts, 0.0036 * S, 14, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
    const thongMesh = makeMesh('leather_hang_thong', thongGeo, matLeather);
    animGroup.add(thongMesh);
    thongGeo.dispose();
  }

  // 7. Optional Sizzling Herb-Butter & Roasted Garlic Garnish (Structure Knob)
  if (L.hasSizzleGarnish) {
    const surfaceY = L.panBaseY + 0.019 * S;

    const poolGeo = makeSmoothBlob(L.rInnerFloor * 0.42, {
      wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.15, scaleY: 0.08, scaleZ: 0.92, seed: 19
    });
    const poolMesh = markNamedPart(makeMesh('butter_melt_pool', poolGeo, matButter));
    poolMesh.position.set(-0.012 * S, surfaceY + 0.001 * S, 0.008 * S);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const patGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.042 * S, 0.005 * S, 2, 2.2));
    const patMesh = markNamedPart(makeMesh('butter_pat_cube', patGeo, matButter));
    patMesh.position.set(-0.014 * S, surfaceY + 0.008 * S, 0.006 * S);
    patMesh.rotation.set(0.04, 0.42 + (rand() - 0.5) * 0.14, -0.03);
    animGroup.add(patMesh);
    patGeo.dispose();

    const garlicGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 31
    });
    const garlicSpecs = [
      [1, 0.046, 0.022, 0.6],
      [2, 0.056, -0.016, 1.9],
      [3, 0.024, -0.046, -0.8]
    ];
    for (const [gi, gx, gz, gyaw] of garlicSpecs) {
      const clove = makeMesh(`garlic_clove_${gi}`, garlicGeo, matGarlic);
      clove.position.set(gx * S, surfaceY + 0.009 * S, gz * S);
      clove.rotation.set((rand() - 0.5) * 0.12, gyaw, (rand() - 0.5) * 0.12);
      animGroup.add(clove);
    }
    garlicGeo.dispose();

    const leafGeo = makeSmoothBlob(0.007 * S, {
      wSeg: 6, hSeg: 5, amp: 0.04, freq: 2.0, scaleX: 0.42, scaleY: 0.35, scaleZ: 1.95, seed: 43
    });
    const sprigConfigs = [
      { id: 1, x0: -0.062 * S, z0: -0.034 * S, x1: 0.018 * S, z1: 0.048 * S, yLift: 0.011 * S },
      { id: 2, x0: -0.044 * S, z0: 0.046 * S, x1: 0.042 * S, z1: -0.024 * S, yLift: 0.014 * S }
    ];
    for (const sp of sprigConfigs) {
      const stemPts = [
        [sp.x0, surfaceY + 0.005 * S, sp.z0],
        [(sp.x0 + sp.x1) * 0.5, surfaceY + sp.yLift, (sp.z0 + sp.z1) * 0.5],
        [sp.x1, surfaceY + 0.006 * S, sp.z1]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0028 * S, 0.0022 * S, 0.0016 * S], 8, 6);
      const stemMesh = makeMesh(`rosemary_stem_${sp.id}`, stemGeo, matWood);
      animGroup.add(stemMesh);
      stemGeo.dispose();

      const dx = sp.x1 - sp.x0;
      const dz = sp.z1 - sp.z0;
      const baseYaw = Math.atan2(dx, dz);
      for (let li = 0; li < 4; li++) {
        const t = 0.22 + li * 0.19;
        const lx = sp.x0 + dx * t;
        const lz = sp.z0 + dz * t;
        const ly = surfaceY + 0.006 * S + Math.sin(t * Math.PI) * (sp.yLift - 0.005 * S);
        const sgn = li % 2 === 0 ? 1 : -1;
        const leaf = makeMesh(`rosemary_leaf_${sp.id}_${li + 1}`, leafGeo, matHerb);
        leaf.position.set(lx, ly + 0.002 * S, lz);
        leaf.rotation.set(0.18, baseYaw + sgn * 0.58, sgn * 0.15);
        animGroup.add(leaf);
      }
    }
    leafGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.panTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.handleY + Math.sin(-L.handleTilt) * (L.handleLen * 0.48), L.handleMidZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([trivetArmX, trivetArmZ, basinMesh, helperMesh], {
    name: 'col_pan_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, eyeLoopMesh], {
    name: 'col_pan_handle',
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