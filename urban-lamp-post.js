// Asset: urban_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted urban street lamp with fluted cast-iron column, single/twin cantilevered lanterns, civic banner, and day/night emissive core.

export const meta = {
  id: 'urban_lamp_post',
  name: 'Urban Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'lamp', 'post', 'lighting', 'luminaire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lamp_vfx_1: 'Primary luminaire core anchor for volumetric glow halo or ambient insect VFX',
    banner_mount: 'Mid-column bracket anchor for municipal pennants or seasonal street signage',
    base_prop_slot: 'Curb plinth side ledge for small street props, flyers, or utility cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_iron',
      options: ['heritage_iron', 'metro_steel', 'bronze_avenue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.5,
      max: 4.0,
      step: 0.1
    },
    armLayout: {
      type: 'select',
      group: 'structure',
      default: 'single_cantilever',
      options: ['single_cantilever', 'twin_boulevard']
    },
    hasStreetBanner: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Sidewalk Lamp',
      values: {
        colorway: 'heritage_iron',
        accentColor: '',
        postHeight: 3.2,
        armLayout: 'single_cantilever',
        hasStreetBanner: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Alley Lamp',
      values: {
        colorway: 'metro_steel',
        accentColor: '',
        postHeight: 2.5,
        armLayout: 'single_cantilever',
        hasStreetBanner: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: {
        colorway: 'bronze_avenue',
        accentColor: '',
        postHeight: 4.0,
        armLayout: 'twin_boulevard',
        hasStreetBanner: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Evening Boulevard Glow',
      values: {
        colorway: 'heritage_iron',
        accentColor: '#FF9E2C',
        postHeight: 3.3,
        armLayout: 'twin_boulevard',
        hasStreetBanner: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Modern Metro Twin Post',
      values: {
        colorway: 'metro_steel',
        accentColor: '#00E5FF',
        postHeight: 3.5,
        armLayout: 'twin_boulevard',
        hasStreetBanner: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'city_trash_bin',
    'street_bollard_post',
    'vintage_mailbox_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_iron', 'metro_steel', 'bronze_avenue'], 'heritage_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.5, 4.0, 3.2);
  const armLayout = pick(options.armLayout, ['single_cantilever', 'twin_boulevard'], 'single_cantilever');
  const hasStreetBanner = options.hasStreetBanner !== undefined ? Boolean(options.hasStreetBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, armLayout, hasStreetBanner, nightMode, scale: scaleVal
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
    heritage_iron: {
      iron: '#363E47',
      brass: '#D4A24C',
      plinth: '#7E8691',
      banner: '#2F5E8E',
      bannerAccent: '#F2C96B',
      glass: '#DFF4FF',
      glow: '#FF9E2C'
    },
    metro_steel: {
      iron: '#55606E',
      brass: '#B8C4D0',
      plinth: '#8A919B',
      banner: '#2E7A66',
      bannerAccent: '#E8F4F0',
      glass: '#E2F7FF',
      glow: '#00E5FF'
    },
    bronze_avenue: {
      iron: '#4C3D34',
      brass: '#DFAD52',
      plinth: '#8C8478',
      banner: '#8E3540',
      bannerAccent: '#F6D37B',
      glass: '#FFF4DC',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.14 * S;
  const pedestalH = 0.72 * S;
  const shaftBotY = plinthH + pedestalH;
  const capitalY = totalH - 0.18 * S;
  const armAttachY = totalH * 0.86;
  const bannerTopY = totalH * 0.62;
  const bannerH = 0.56 * S;
  const bannerW = 0.34 * S;
  const bannerThick = 0.018 * S;
  const armReach = (armLayout === 'twin_boulevard' ? 0.56 : 0.62) * S;
  const armRise = 0.24 * S;
  const lanternH = 0.44 * S;
  const rPedestalBase = 0.21 * S;
  const rShaftBot = 0.082 * S;
  const rShaftTop = 0.052 * S;
  const rArm = 0.026 * S;
  const rLanternTop = 0.175 * S;
  const rLanternBot = 0.088 * S;
  const rGlobe = 0.105 * S;
  const rCore = 0.046 * S;
  const rRod = 0.014 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, pedestalH, shaftBotY, capitalY,
    armAttachY, bannerTopY, bannerH, bannerW, bannerThick,
    armReach, armRise, lanternH,
    rPedestalBase, rShaftBot, rShaftTop, rArm,
    rLanternTop, rLanternBot, rGlobe, rCore, rRod
  });

  const matPlinth = makeMat('mat_lamp_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.44,
    hdrMetalness: 0.80,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBanner = makeMat('mat_lamp_banner', 'cloth_accent', {
    color: pal.banner,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_plinth) matByName.mat_lamp_plinth.color.set(p.plinth);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_banner) matByName.mat_lamp_banner.color.set(p.banner);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
  });

  const radialSeg = lodSeg(16, 10);
  const smallSeg = lodSeg(10, 6);

  // 1. Concrete Curb Plinth & Stepped Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('lamp_curb_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, 0.036 * S, L.plinthW * 0.78, 0.012 * S, {
    segments: 2,
    smoothness: 2.4
  }));
  const collarPad = makeMesh('lamp_base_flange', collarPadGeo, matIron);
  collarPad.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(collarPad);
  collarPadGeo.dispose();

  // 4 Corner Anchor Bolts
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.028 * S, 6);
  const boltOffset = L.plinthW * 0.31;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`lamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * boltOffset, L.plinthH + 0.034 * S, sz * boltOffset);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal & Tapered Column
  const pedProfile = [
    [0, 0],
    [L.rPedestalBase, 0],
    [L.rPedestalBase, 0.06 * S],
    [L.rPedestalBase * 0.88, 0.11 * S],
    [L.rPedestalBase * 0.76, 0.18 * S],
    [L.rPedestalBase * 0.72, L.pedestalH * 0.56],
    [L.rPedestalBase * 0.82, L.pedestalH * 0.64],
    [L.rPedestalBase * 0.64, L.pedestalH * 0.74],
    [L.rShaftBot * 1.38, L.pedestalH * 0.88],
    [L.rShaftBot * 1.48, L.pedestalH * 0.94],
    [L.rShaftBot * 1.12, L.pedestalH],
    [0, L.pedestalH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, radialSeg));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal_base', pedGeo, matIron));
  pedMesh.position.set(0, L.plinthH + 0.022 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const shaftLen = L.capitalY - L.shaftBotY + 0.03 * S;
  const shaftProfile = [
    [0, 0],
    [L.rShaftBot * 1.05, 0],
    [L.rShaftBot, 0.04 * S],
    [L.rShaftBot * 0.88, shaftLen * 0.35],
    [L.rShaftBot * 0.96, shaftLen * 0.38],
    [L.rShaftBot * 0.84, shaftLen * 0.41],
    [L.rShaftTop * 1.06, shaftLen * 0.92],
    [L.rShaftTop * 1.24, shaftLen * 0.96],
    [L.rShaftTop, shaftLen],
    [0, shaftLen]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, radialSeg);
  const shaftMesh = markNamedPart(makeMesh('lamp_main_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, L.shaftBotY - 0.015 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Brass Decorative Mid-Collar & Upper Capital Ring
  const midRingProfile = [
    [0, 0],
    [L.rShaftBot * 1.18, 0],
    [L.rShaftBot * 1.26, 0.024 * S],
    [L.rShaftBot * 1.26, 0.056 * S],
    [L.rShaftBot * 1.18, 0.08 * S],
    [0, 0.08 * S]
  ];
  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(midRingProfile, radialSeg));
  const midRing = makeMesh('lamp_mid_brass_collar', midRingGeo, matBrass);
  midRing.position.set(0, L.shaftBotY + shaftLen * 0.355, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  // Upper Capital Crown & Spire Finial
  const capitalProfile = [
    [0, 0],
    [L.rShaftTop * 1.15, 0],
    [L.rShaftTop * 1.65, 0.05 * S],
    [L.rShaftTop * 1.80, 0.085 * S],
    [L.rShaftTop * 1.35, 0.12 * S],
    [L.rShaftTop * 0.72, 0.16 * S],
    [L.rShaftTop * 0.92, 0.20 * S],
    [L.rShaftTop * 0.32, 0.25 * S],
    [0.012 * S, 0.31 * S],
    [0, 0.33 * S]
  ];
  const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile(capitalProfile, radialSeg));
  const capitalMesh = markNamedPart(makeMesh('lamp_top_capital', capitalGeo, matBrass));
  capitalMesh.position.set(0, L.capitalY - 0.01 * S, 0);
  animGroup.add(capitalMesh);
  capitalGeo.dispose();

  // 3. Front Electrical Inspection Hatch & Municipal Serial Decal
  const hatchY = L.plinthH + L.pedestalH * 0.36;
  const hatchZ = L.rPedestalBase * 0.74;
  const hatchGeo = makeRecessedPanel(0.145 * S, 0.22 * S, 0.036 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const hatchMesh = markNamedPart(makeMesh('lamp_access_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, hatchY, hatchZ);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hatchLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const hatchLock = makeMesh('lamp_hatch_latch', hatchLockGeo, matBrass);
  hatchLock.position.set(0.036 * S, hatchY, hatchZ + 0.016 * S);
  animGroup.add(hatchLock);
  hatchLockGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LP-04', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('240V AC', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('lamp_serial_plaque', hatchMesh, matPlaqueDecal, [0.095 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Utility Conduit Box & Cable Pipe (-Z)
  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const conduitBox = markNamedPart(makeMesh('lamp_rear_conduit', conduitBoxGeo, matIron));
  conduitBox.position.set(0, L.plinthH + L.pedestalH * 0.32, -L.rPedestalBase * 0.80);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const conduitPipeGeo = makeTaperedTube([
    [0, L.plinthH + 0.02 * S, -L.rPedestalBase * 0.84],
    [0, L.plinthH + L.pedestalH * 0.25, -L.rPedestalBase * 0.84],
    [0, L.plinthH + L.pedestalH * 0.42, -L.rPedestalBase * 0.84],
    [0, L.plinthH + L.pedestalH * 0.52, -L.rPedestalBase * 0.62]
  ], 0.015 * S, 10, smallSeg);
  const conduitPipe = makeMesh('lamp_rear_pipe', conduitPipeGeo, matBrass);
  animGroup.add(conduitPipe);
  conduitPipeGeo.dispose();

  // 4. Cantilevered Arm(s) & Open-Frame Lantern Assembly Helper
  const armSpecs = armLayout === 'twin_boulevard'
    ? [
        { tag: 'l', dirX: 1, dirZ: 0 },
        { tag: 'r', dirX: -1, dirZ: 0 }
      ]
    : [{ tag: 'f', dirX: 0, dirZ: 1 }];

  const lanternCorePositions = [];

  for (const spec of armSpecs) {
    const { tag, dirX, dirZ } = spec;
    const armPts = [
      [dirX * (L.rShaftTop * 0.55), L.armAttachY - 0.04 * S, dirZ * (L.rShaftTop * 0.55)],
      [dirX * (L.armReach * 0.28), L.armAttachY + L.armRise * 0.65, dirZ * (L.armReach * 0.28)],
      [dirX * (L.armReach * 0.68), L.armAttachY + L.armRise * 1.05, dirZ * (L.armReach * 0.68)],
      [dirX * L.armReach, L.armAttachY + L.armRise * 0.86, dirZ * L.armReach],
      [dirX * L.armReach, L.armAttachY + L.armRise * 0.62, dirZ * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [L.rArm * 1.25, L.rArm * 1.1, L.rArm, L.rArm * 0.95, L.rArm * 0.9], 14, smallSeg);
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Sculpted Scroll Brace under Arm
    const scrollPts = [
      [dirX * (L.rShaftTop * 0.65), L.armAttachY - 0.28 * S, dirZ * (L.rShaftTop * 0.65)],
      [dirX * (L.armReach * 0.30), L.armAttachY - 0.14 * S, dirZ * (L.armReach * 0.30)],
      [dirX * (L.armReach * 0.44), L.armAttachY + 0.02 * S, dirZ * (L.armReach * 0.44)],
      [dirX * (L.armReach * 0.62), L.armAttachY + L.armRise * 0.82, dirZ * (L.armReach * 0.62)]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.014 * S, 12, smallSeg);
    const scrollMesh = makeMesh(`lamp_scroll_brace_${tag}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const tipX = dirX * L.armReach;
    const tipZ = dirZ * L.armReach;
    const hoodTopY = L.armAttachY + L.armRise * 0.64;

    // Lantern Bell Hood & Ventilation Finial
    const hoodProfile = [
      [0, 0],
      [L.rLanternTop, 0],
      [L.rLanternTop * 0.96, 0.022 * S],
      [L.rLanternTop * 0.72, 0.075 * S],
      [L.rLanternTop * 0.44, 0.12 * S],
      [L.rLanternTop * 0.36, 0.16 * S],
      [L.rArm * 1.2, 0.19 * S],
      [0, 0.20 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodProfile, radialSeg));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
    hoodMesh.position.set(tipX, hoodTopY - 0.16 * S, tipZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hoodRimY = hoodTopY - 0.155 * S;
    const cupY = hoodRimY - L.lanternH * 0.64;

    // Lower Lantern Base Cup & Hanging Drop Finial
    const cupProfile = [
      [0, 0],
      [0.016 * S, 0.02 * S],
      [L.rLanternBot * 0.45, 0.055 * S],
      [L.rLanternBot * 0.92, 0.088 * S],
      [L.rLanternBot * 1.05, 0.108 * S],
      [L.rLanternBot * 0.82, 0.115 * S],
      [0, 0.115 * S]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, radialSeg));
    const cupMesh = makeMesh(`lantern_cup_${tag}`, cupGeo, matBrass);
    cupMesh.position.set(tipX, cupY - 0.095 * S, tipZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // 4 Lantern Cage Strut Ribs
    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const pTop = [tipX + cosA * (L.rLanternTop * 0.86), hoodRimY + 0.012 * S, tipZ + sinA * (L.rLanternTop * 0.86)];
      const pBot = [tipX + cosA * (L.rLanternBot * 0.90), cupY + 0.006 * S, tipZ + sinA * (L.rLanternBot * 0.90)];
      makeStrutBetween(`lantern_rib_${tag}_${ri + 1}`, pTop, pBot, 0.009 * S, matIron, {
        embed: 0.010 * S,
        radialSeg: 6,
        parent: animGroup
      });
    }

    // Closed Frosted Glass Diffuser Globe
    const globeH = (hoodRimY - cupY) * 0.92;
    const globeProfile = [
      [0, 0],
      [L.rLanternBot * 0.72, 0],
      [L.rGlobe * 0.94, globeH * 0.35],
      [L.rGlobe, globeH * 0.65],
      [L.rLanternTop * 0.66, globeH],
      [0, globeH]
    ];
    const globeGeo = makeLatheProfile(globeProfile, radialSeg);
    const globeMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, globeGeo, matGlass, false));
    globeMesh.position.set(tipX, cupY + 0.012 * S, tipZ);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    // Opaque Emissive Bulb Core inside Glass
    const coreH = globeH * 0.56;
    const coreProfile = [
      [0, 0],
      [L.rCore * 0.58, 0.015 * S],
      [L.rCore, coreH * 0.45],
      [L.rCore * 0.85, coreH * 0.82],
      [L.rCore * 0.48, coreH],
      [0, coreH]
    ];
    const coreGeo = makeLatheProfile(coreProfile, smallSeg);
    const coreMesh = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matCore, false));
    const coreCenterY = cupY + globeH * 0.28;
    coreMesh.position.set(tipX, coreCenterY, tipZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    lanternCorePositions.push([tipX, coreCenterY + coreH * 0.45, tipZ]);
  }

  // 5. Optional Asymmetric Street Banner (Side-Mounted on +X for single, +Z for twin)
  const bannerDirX = armLayout === 'twin_boulevard' ? 0 : 1;
  const bannerDirZ = armLayout === 'twin_boulevard' ? 1 : 0;
  const bannerOffsetDist = L.rShaftBot + 0.075 * S + L.bannerW * 0.5;
  const bannerCenterY = L.bannerTopY - L.bannerH * 0.5;

  if (hasStreetBanner) {
    const rodLen = L.rShaftBot + 0.14 * S + L.bannerW;
    const barYs = [L.bannerTopY + 0.024 * S, L.bannerTopY - L.bannerH - 0.024 * S];

    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rShaftBot * 1.15, 0],
      [L.rShaftBot * 1.15, 0.042 * S],
      [0, 0.042 * S]
    ], radialSeg));

    const ballGeo = new THREE.SphereGeometry(L.rRod * 1.65, 8, 6);

    for (const [bIdx, by] of barYs.entries()) {
      const bTag = bIdx === 0 ? 'top' : 'bot';
      const clampMesh = makeMesh(`banner_clamp_${bTag}`, clampGeo, matBrass);
      clampMesh.position.set(0, by - 0.021 * S, 0);
      animGroup.add(clampMesh);

      const pStart = [0, by, 0];
      const pEnd = [bannerDirX * rodLen, by, bannerDirZ * rodLen];
      makeStrutBetween(`banner_rod_${bTag}`, pStart, pEnd, L.rRod, matIron, {
        embedA: 0.015 * S,
        embedB: 0.008 * S,
        radialSeg: 8,
        parent: animGroup
      });

      const ball = makeMesh(`banner_finial_${bTag}`, ballGeo, matBrass);
      ball.position.set(bannerDirX * (rodLen + 0.01 * S), by, bannerDirZ * (rodLen + 0.01 * S));
      animGroup.add(ball);

      // Twin Suspension Rings Bridging Banner to Crossbar
      for (const [rIdx, frac] of [0.28, 0.72].entries()) {
        const dist = L.rShaftBot + 0.075 * S + L.bannerW * frac;
        const pBar = [bannerDirX * dist, by, bannerDirZ * dist];
        const pCloth = [bannerDirX * dist, bIdx === 0 ? L.bannerTopY - 0.012 * S : L.bannerTopY - L.bannerH + 0.012 * S, bannerDirZ * dist];
        makeStrutBetween(`banner_ring_${bTag}_${rIdx + 1}`, pBar, pCloth, 0.008 * S, matBrass, {
          embed: 0.008 * S,
          radialSeg: 6,
          parent: animGroup
        });
      }
    }
    clampGeo.dispose();
    ballGeo.dispose();

    const bx = bannerDirX > 0 ? L.bannerW : L.bannerThick;
    const bz = bannerDirZ > 0 ? L.bannerW : L.bannerThick;
    const clothGeo = makeRoundedBox(bx, L.bannerH, bz, 0.006 * S, { segments: 1, smoothness: 2.3 });
    const clothMesh = markNamedPart(makeMesh('lamp_street_banner', clothGeo, matBanner));
    clothMesh.position.set(bannerDirX * bannerOffsetDist, bannerCenterY, bannerDirZ * bannerOffsetDist);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_lamp_banner_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.banner;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.bannerAccent;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(16, 16, w - 32, h - 32);
      ctx2d.fillStyle = pal.bannerAccent;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.34, w * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.banner;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.34, w * 0.13, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('METRO', w * 0.5, h * 0.67, w - 56);
      ctx2d.fillStyle = pal.bannerAccent;
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('DISTRICT', w * 0.5, h * 0.80, w - 56);
    }, { width: 256, height: 512, roughness: 0.74, metalness: 0.02 });

    const decalFaces = bannerDirX > 0 ? ['+z', '-z'] : ['+x', '-x'];
    for (const face of decalFaces) {
      mountSurfaceDecal(`banner_art_${face.replace('+', 'p').replace('-', 'n')}`, clothMesh, matBannerDecal, [L.bannerW * 0.84, L.bannerH * 0.88], {
        face,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 6. Standard Sockets & Colliders
  const primaryCorePos = lanternCorePositions[0] || [0, L.armAttachY, L.armReach];
  addSocket('lamp_vfx_1', animGroup, primaryCorePos, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('banner_mount', animGroup, [bannerDirX * (L.rShaftBot + 0.04 * S), L.bannerTopY, bannerDirZ * (L.rShaftBot + 0.04 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_prop_slot', animGroup, [-L.plinthW * 0.34, L.plinthH, L.plinthW * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, capitalMesh], {
    name: 'col_lamp_column',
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