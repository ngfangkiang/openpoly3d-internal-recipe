// Asset: halloween_scarecrow | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi
// Features: Ribbed Jack-o'-Lantern head, crooked witch hat, patched coat, straw tufts, hanging lantern & perched crow

export const meta = {
  id: 'halloween_scarecrow',
  name: 'Halloween Scarecrow',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'night_luminaire', 'holiday_landmark', 'customizable_colorway'],
  sceneTags: ['halloween', 'scarecrow', 'pumpkin', 'autumn', 'holiday', 'lantern', 'spooky', 'farm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground front anchor for placing extra pumpkins, candles, or seasonal markers',
    familiar_perch: 'Left crossbar perch for crows, owls, or spooky companions',
    lantern_hook: 'Right crossbar hook for hanging lanterns or talismans',
    top_stack: 'Hat crown tip for floating wisps or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_amber',
      options: ['harvest_amber', 'midnight_hex', 'crimson_orchard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.75,
      max: 2.80,
      step: 0.05
    },
    hasHangingLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPerchedCrow: {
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
      label: 'Harvest Pumpkin Scarecrow',
      values: {
        colorway: 'harvest_amber',
        accentColor: '',
        postHeight: 2.25,
        hasHangingLantern: true,
        hasPerchedCrow: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Patch Scarecrow',
      values: {
        colorway: 'crimson_orchard',
        accentColor: '',
        postHeight: 1.75,
        hasHangingLantern: false,
        hasPerchedCrow: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Harvest Sentinel',
      values: {
        colorway: 'harvest_amber',
        accentColor: '',
        postHeight: 2.75,
        hasHangingLantern: true,
        hasPerchedCrow: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Hex Lantern',
      values: {
        colorway: 'midnight_hex',
        accentColor: '#FF9E2C',
        postHeight: 2.35,
        hasHangingLantern: true,
        hasPerchedCrow: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Crimson Orchard Watchman',
      values: {
        colorway: 'crimson_orchard',
        accentColor: '#00E5FF',
        postHeight: 2.10,
        hasHangingLantern: true,
        hasPerchedCrow: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern_cluster',
    'spooky_wooden_grave_fence',
    'wrought_iron_halloween_lamp',
    'autumn_hay_bale_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_amber', 'midnight_hex', 'crimson_orchard'], 'harvest_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.75, 2.80, 2.25);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const hasPerchedCrow = options.hasPerchedCrow !== undefined ? Boolean(options.hasPerchedCrow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasHangingLantern, hasPerchedCrow, nightMode, scale: scaleVal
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
    harvest_amber: {
      wood: '#7A5230',
      woodDark: '#56371E',
      coat: '#5E6B3C',
      patch: '#B85D32',
      burlap: '#C9A875',
      hat: '#3E2E2B',
      hatBand: '#A8382B',
      pumpkin: '#E67422',
      pumpkinStem: '#4C5E2D',
      straw: '#E5BE5C',
      soil: '#524033',
      stone: '#737A84',
      iron: '#363C45',
      brass: '#D8A24A',
      crow: '#262A34',
      glow: '#FF9E2C'
    },
    midnight_hex: {
      wood: '#5A4A42',
      woodDark: '#3B302C',
      coat: '#3B3556',
      patch: '#7C438A',
      burlap: '#A89680',
      hat: '#282238',
      hatBand: '#C94A6A',
      pumpkin: '#DF6E25',
      pumpkinStem: '#3D4D34',
      straw: '#D4B464',
      soil: '#3F373B',
      stone: '#666E7C',
      iron: '#2E3440',
      brass: '#C9A45C',
      crow: '#1F2330',
      glow: '#FF8C1A'
    },
    crimson_orchard: {
      wood: '#855836',
      woodDark: '#5E3A20',
      coat: '#8F3438',
      patch: '#D9933B',
      burlap: '#D4B684',
      hat: '#473028',
      hatBand: '#3B7A54',
      pumpkin: '#EB7E28',
      pumpkinStem: '#4E6630',
      straw: '#E8C566',
      soil: '#5A4434',
      stone: '#7A808A',
      iron: '#3A3E46',
      brass: '#E0AA4A',
      crow: '#2A2C34',
      glow: '#FFA438'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const rMound = 0.52 * S;
  const moundH = 0.16 * S;
  const rPost = 0.052 * S;
  const armY = totalH * 0.66;
  const armHalfSpan = 0.72 * S;
  const torsoBotY = totalH * 0.34;
  const torsoTopY = armY + 0.08 * S;
  const torsoH = torsoTopY - torsoBotY;
  const waistY = torsoBotY + torsoH * 0.36;
  const neckY = torsoTopY + 0.02 * S;
  const rHead = 0.215 * S;
  const headCenterY = neckY + rHead * 0.92;
  const hatBaseY = headCenterY + rHead * 0.68;
  const lanternHookX = -armHalfSpan * 0.84;
  const crowPerchX = armHalfSpan * 0.72;
  const rLantern = 0.105 * S;
  const lanternH = 0.24 * S;

  const L = strictLayout({
    S, totalH, rMound, moundH, rPost, armY, armHalfSpan,
    torsoBotY, torsoTopY, torsoH, waistY, neckY,
    rHead, headCenterY, hatBaseY,
    lanternHookX, crowPerchX, rLantern, lanternH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_scarecrow_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCoat = makeMat('mat_scarecrow_coat', 'primary_surface', {
    color: pal.coat, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPatch = makeMat('mat_scarecrow_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matBurlap = makeMat('mat_scarecrow_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matHat = makeMat('mat_scarecrow_hat', 'cloth_accent', {
    color: pal.hat, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matHatBand = makeMat('mat_scarecrow_hat_band', 'secondary_trim', {
    color: pal.hatBand, roughness: 0.72, metalness: 0.03
  });
  const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.46, metalness: 0.04,
    surfaceFinish: 'satin'
  });
  const matStem = makeMat('mat_scarecrow_stem', 'wood_natural', {
    color: pal.pumpkinStem, roughness: 0.76, metalness: 0.02
  });
  const matStraw = makeMat('mat_scarecrow_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.84, metalness: 0.02
  });
  const matSoil = makeMat('mat_scarecrow_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02
  });
  const matStone = makeMat('mat_scarecrow_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03
  });
  const matIron = makeMat('mat_scarecrow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrow = makeMat('mat_scarecrow_crow', 'organic_skin', {
    color: pal.crow, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_scarecrow_glass', 'glass_clear', {
    color: '#FFE7B8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scarecrow_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCavity = makeMat('mat_scarecrow_cavity', 'stone_mineral', {
    color: '#22140E', roughness: 0.92, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
    if (matByName.mat_scarecrow_wood_dark) matByName.mat_scarecrow_wood_dark.color.set(p.woodDark);
    if (matByName.mat_scarecrow_coat) matByName.mat_scarecrow_coat.color.set(p.coat);
    if (matByName.mat_scarecrow_patch) matByName.mat_scarecrow_patch.color.set(p.patch);
    if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.burlap);
    if (matByName.mat_scarecrow_hat) matByName.mat_scarecrow_hat.color.set(p.hat);
    if (matByName.mat_scarecrow_hat_band) matByName.mat_scarecrow_hat_band.color.set(p.hatBand);
    if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_scarecrow_stem) matByName.mat_scarecrow_stem.color.set(p.pumpkinStem);
    if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
    if (matByName.mat_scarecrow_soil) matByName.mat_scarecrow_soil.color.set(p.soil);
    if (matByName.mat_scarecrow_stone) matByName.mat_scarecrow_stone.color.set(p.stone);
    if (matByName.mat_scarecrow_iron) matByName.mat_scarecrow_iron.color.set(p.iron);
    if (matByName.mat_scarecrow_brass) matByName.mat_scarecrow_brass.color.set(p.brass);
    if (matByName.mat_scarecrow_crow) matByName.mat_scarecrow_crow.color.set(p.crow);
    if (matByName.mat_scarecrow_glow) {
      matByName.mat_scarecrow_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scarecrow_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_scarecrow_glow, gHex, 1.65);
    }
  });

  // 1. Ground Soil Mound, Anchor Stones, Dry Grass & Pumpkin Patch
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.35],
    [L.rMound * 0.72, L.moundH * 0.76],
    [L.rMound * 0.36, L.moundH],
    [0, L.moundH * 1.04]
  ], 18, [1.06, 1.0, 0.96]);
  const moundMesh = markNamedPart(makeMesh('scarecrow_soil_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const stoneSpecs = [
    [0.14, 0.08, 0.13, 0.075],
    [-0.15, 0.07, 0.12, 0.068],
    [0.09, 0.07, -0.15, 0.072],
    [-0.13, 0.06, -0.13, 0.064]
  ];
  for (const [idx, [sx, sy, sz, sr]] of stoneSpecs.entries()) {
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 11 + idx * 5
    })));
    const stoneMesh = makeMesh(`mound_anchor_stone_${idx + 1}`, stoneGeo, matStone);
    stoneMesh.position.set(sx * S, sy * S, sz * S);
    stoneMesh.rotation.set(0.1 * idx, 0.8 * idx, -0.08 * idx);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();
  }

  const grassPlacements = [
    [0.34, 0.04, 0.24, 0.18],
    [-0.36, 0.04, 0.18, 0.16],
    [0.28, 0.05, -0.28, 0.17],
    [-0.26, 0.05, -0.32, 0.15]
  ];
  for (const [gIdx, [gx, gy, gz, gh]] of grassPlacements.entries()) {
    const clump = makeGroundFoliageClump(`mound_straw_tuft_${gIdx + 1}`, matStraw, {
      blades: 7, width: 0.032 * S, height: gh * S, tiltDeg: 26
    });
    clump.position.set(gx * S, gy * S, gz * S);
    clump.rotation.y = gIdx * 1.45;
    animGroup.add(clump);
  }

  const basePumpkins = hasPerchedCrow
    ? [
        { name: 'patch_pumpkin_l', x: 0.36 * S, z: 0.16 * S, r: 0.135 * S, h: 0.18 * S, yaw: 0.35 },
        { name: 'patch_pumpkin_r', x: -0.34 * S, z: 0.22 * S, r: 0.115 * S, h: 0.155 * S, yaw: -0.5 },
        { name: 'patch_pumpkin_b', x: -0.24 * S, z: -0.26 * S, r: 0.105 * S, h: 0.14 * S, yaw: 1.1 }
      ]
    : [
        { name: 'patch_pumpkin_l', x: 0.35 * S, z: 0.18 * S, r: 0.13 * S, h: 0.175 * S, yaw: 0.3 }
      ];

  for (const [pIdx, pk] of basePumpkins.entries()) {
    const pGrp = makeGroup(pk.name);
    const bodyGeo = makeLatheProfile([
      [0, 0],
      [pk.r * 0.58, 0],
      [pk.r * 0.96, pk.h * 0.28],
      [pk.r * 1.02, pk.h * 0.55],
      [pk.r * 0.86, pk.h * 0.84],
      [pk.r * 0.42, pk.h * 0.98],
      [0, pk.h * 0.94]
    ], 14);
    pGrp.add(makeMesh(`${pk.name}_core`, bodyGeo, matPumpkin));
    bodyGeo.dispose();

    const ribGeo = makeSmoothBlob(pk.r * 0.46, {
      wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.72, scaleY: (pk.h / pk.r) * 0.92, scaleZ: 0.78, seed: 30 + pIdx
    });
    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2;
      const rib = makeMesh(`${pk.name}_rib_${rIdx + 1}`, ribGeo, matPumpkin);
      rib.position.set(Math.cos(ang) * pk.r * 0.56, pk.h * 0.50, Math.sin(ang) * pk.r * 0.56);
      rib.rotation.y = -ang;
      pGrp.add(rib);
    }
    ribGeo.dispose();

    const stemGeo = makeTaperedTube([
      [0, pk.h * 0.88, 0],
      [0.01 * S, pk.h * 1.12, 0.008 * S],
      [0.032 * S, pk.h * 1.24, 0.02 * S]
    ], [pk.r * 0.18, pk.r * 0.13, pk.r * 0.08], 6, 6);
    pGrp.add(makeMesh(`${pk.name}_stem`, stemGeo, matStem));
    stemGeo.dispose();

    pGrp.position.set(pk.x, L.moundH * 0.34, pk.z);
    pGrp.rotation.y = pk.yaw;
    animGroup.add(pGrp);
  }

  // 2. Timber Cross-Post Frame & Rope Lashing
  const postPoints = [
    [0, 0.04 * S, 0],
    [0.012 * S, L.totalH * 0.28, 0.006 * S],
    [-0.008 * S, L.totalH * 0.54, -0.006 * S],
    [0.004 * S, L.armY, 0],
    [0, L.headCenterY, 0]
  ];
  const postGeo = makeTaperedTube(postPoints, [L.rPost * 1.24, L.rPost * 1.06, L.rPost * 0.96, L.rPost * 0.90, L.rPost * 0.78], 14, 10);
  const postMesh = markNamedPart(makeMesh('scarecrow_vertical_post', postGeo, matWood));
  animGroup.add(postMesh);
  postGeo.dispose();

  const armTiltY = 0.045 * S;
  const crossbarPoints = [
    [-L.armHalfSpan, L.armY - armTiltY, -0.01 * S],
    [-L.armHalfSpan * 0.45, L.armY - armTiltY * 0.4, 0.006 * S],
    [0, L.armY, 0],
    [L.armHalfSpan * 0.45, L.armY + armTiltY * 0.4, 0.006 * S],
    [L.armHalfSpan, L.armY + armTiltY, -0.01 * S]
  ];
  const crossbarGeo = makeTaperedTube(crossbarPoints, [L.rPost * 0.74, L.rPost * 0.84, L.rPost * 0.90, L.rPost * 0.84, L.rPost * 0.74], 14, 10);
  const crossbarMesh = markNamedPart(makeMesh('scarecrow_crossbar', crossbarGeo, matWoodDark));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  // Lower Warning Signboard with 512px Canvas Decal
  const signGroup = makeGroup('scarecrow_warning_sign');
  const signW = 0.44 * S;
  const signH = 0.17 * S;
  const signD = 0.032 * S;
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.010 * S, 2, smoothVal));
  const signBoard = markNamedPart(makeMesh('scarecrow_sign_plank', signBoardGeo, matWoodDark));
  signGroup.add(signBoard);
  signBoardGeo.dispose();

  const nailGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const nx of [-0.045 * S, 0.045 * S]) {
    const nail = makeMesh(`sign_nail_${nx > 0 ? 'l' : 'r'}`, nailGeo, matIron);
    nail.position.set(nx, 0, signD * 0.52);
    signGroup.add(nail);
  }
  nailGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_scarecrow_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B311D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C98A42';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E67422';
    ctx2d.beginPath();
    ctx2d.arc(76, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#26140A';
    ctx2d.beginPath();
    ctx2d.moveTo(60, h * 0.42); ctx2d.lineTo(70, h * 0.42); ctx2d.lineTo(65, h * 0.34); ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(82, h * 0.42); ctx2d.lineTo(92, h * 0.42); ctx2d.lineTo(87, h * 0.34); ctx2d.fill();
    ctx2d.fillRect(58, h * 0.54, 36, 10);
    ctx2d.fillStyle = '#F8E3B5';
    ctx2d.font = 'bold 68px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEWARE', w * 0.61, h * 0.52, w * 0.58);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('scarecrow_sign_text', signBoard, matSignDecal, [signW * 0.90, signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signGroup
  });
  signGroup.position.set(0.015 * S, L.torsoBotY * 0.62, L.rPost * 1.15);
  signGroup.rotation.set(0.03, 0.06, -0.09);
  animGroup.add(signGroup);

  // 3. Stuffed Coat, Sleeves, Waist Rope, Patches & Straw Tufts
  const coatUpperGeo = makeRoundedBox(0.36 * S, L.torsoH * 0.66, 0.25 * S, 0.065 * S, 2, smoothVal, 1.14);
  const coatUpper = markNamedPart(makeMesh('scarecrow_coat_torso', coatUpperGeo, matCoat));
  coatUpper.position.set(0, L.waistY + L.torsoH * 0.33, 0);
  animGroup.add(coatUpper);
  coatUpperGeo.dispose();

  const coatSkirtGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.25 * S, L.torsoH * 0.08],
    [0.21 * S, L.torsoH * 0.26],
    [0.155 * S, L.torsoH * 0.42],
    [0, L.torsoH * 0.42]
  ], 16, [1.08, 1.0, 0.86]);
  const coatSkirt = markNamedPart(makeMesh('scarecrow_coat_skirt', coatSkirtGeo, matCoat));
  coatSkirt.position.set(0, L.torsoBotY, 0);
  animGroup.add(coatSkirt);
  coatSkirtGeo.dispose();

  // Front placket & chunky wooden buttons
  const placketGeo = makeRoundedBox(0.056 * S, L.torsoH * 0.92, 0.028 * S, 0.008 * S, 1, 2.5);
  const placket = makeMesh('scarecrow_coat_placket', placketGeo, matBurlap);
  placket.position.set(0, L.torsoBotY + L.torsoH * 0.48, 0.132 * S);
  animGroup.add(placket);
  placketGeo.dispose();

  const buttonGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.009 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (let bIdx = 0; bIdx < 3; bIdx++) {
    const btn = makeMesh(`scarecrow_button_${bIdx + 1}`, buttonGeo, matWoodDark);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(0, L.waistY + (0.08 + bIdx * 0.12) * S, 0.146 * S);
    animGroup.add(btn);
  }
  buttonGeo.dispose();

  // Front & back stitched fabric patches for 4-view richness
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.016 * S, 0.008 * S, 1, 2.4));
  const frontPatch = makeMesh('scarecrow_patch_front', patchGeo, matPatch);
  frontPatch.position.set(0.085 * S, L.torsoBotY + L.torsoH * 0.22, 0.168 * S);
  frontPatch.rotation.set(-0.14, 0.28, 0.12);
  animGroup.add(frontPatch);

  const chestPatch = makeMesh('scarecrow_patch_chest', patchGeo, matBurlap);
  chestPatch.position.set(-0.095 * S, L.waistY + L.torsoH * 0.34, 0.134 * S);
  chestPatch.rotation.set(0.04, -0.22, -0.15);
  chestPatch.scale.set(0.84, 0.84, 1.0);
  animGroup.add(chestPatch);

  const backPatch = makeMesh('scarecrow_patch_back', patchGeo, matPatch);
  backPatch.position.set(-0.045 * S, L.waistY + L.torsoH * 0.24, -0.134 * S);
  backPatch.rotation.set(-0.05, Math.PI - 0.18, 0.14);
  backPatch.scale.set(1.12, 1.05, 1.0);
  animGroup.add(backPatch);
  patchGeo.dispose();

  // Rope belt cinch & tied rear/side tails
  const beltGeo = wrapRibbonOnSurface(0.168 * S, -0.025 * S, 0.045 * S, {
    turns: 2.3, samples: 40, thickness: 0.018 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
  });
  const beltMesh = markNamedPart(makeMesh('scarecrow_rope_belt', beltGeo, matBurlap));
  beltMesh.position.set(0, L.waistY, 0);
  beltMesh.scale.set(1.06, 1.0, 0.84);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltKnotGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, seed: 44 });
  const beltKnot = makeMesh('scarecrow_belt_knot', beltKnotGeo, matBurlap);
  beltKnot.position.set(0.145 * S, L.waistY + 0.005 * S, 0.092 * S);
  animGroup.add(beltKnot);
  beltKnotGeo.dispose();

  for (const [tIdx, dx, dz] of [[1, 0.025, 0.02], [2, -0.02, 0.03]]) {
    const tailGeo = makeTaperedTube([
      [0.145 * S, L.waistY, 0.092 * S],
      [(0.165 + dx) * S, L.waistY - 0.11 * S, (0.11 + dz) * S],
      [(0.185 + dx * 1.4) * S, L.waistY - 0.22 * S, (0.12 + dz * 1.2) * S]
    ], [0.014 * S, 0.012 * S, 0.008 * S], 8, 6);
    animGroup.add(makeMesh(`scarecrow_belt_tail_${tIdx}`, tailGeo, matBurlap));
    tailGeo.dispose();
  }

  // Draped Sleeves on Left & Right Crossbar Arms + Bursting Straw Cuffs
  const strawBladeGeo = makeTaperedTube([
    [0, 0, 0], [0.006 * S, 0.09 * S, 0.004 * S], [0.014 * S, 0.18 * S, 0.008 * S]
  ], [0.011 * S, 0.008 * S, 0.003 * S], 5, 5);

  for (const [sideIdx, sgn] of [-1, 1].entries()) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xStart = sgn * 0.15 * S;
    const xEnd = sgn * (L.armHalfSpan * 0.68);
    const yStart = L.armY + sgn * armTiltY * 0.22;
    const yEnd = L.armY + sgn * armTiltY * 0.68;

    const sleeveGeo = makeTaperedTube([
      [xStart, yStart, 0],
      [(xStart + xEnd) * 0.5, (yStart + yEnd) * 0.5 - 0.032 * S, 0.005 * S],
      [xEnd, yEnd - 0.018 * S, 0]
    ], [0.105 * S, 0.096 * S, 0.088 * S], 10, 10);
    const sleeveMesh = markNamedPart(makeMesh(`scarecrow_sleeve_${tag}`, sleeveGeo, matCoat));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const cuffRopeGeo = makeLatheProfile([
      [0.068 * S, -0.022 * S],
      [0.098 * S, -0.018 * S],
      [0.104 * S, 0],
      [0.098 * S, 0.018 * S],
      [0.068 * S, 0.022 * S]
    ], 12);
    const cuffRope = makeMesh(`scarecrow_cuff_rope_${tag}`, cuffRopeGeo, matBurlap);
    cuffRope.position.set(xEnd - sgn * 0.035 * S, yEnd - 0.018 * S, 0);
    cuffRope.rotation.z = Math.PI * 0.5;
    animGroup.add(cuffRope);
    cuffRopeGeo.dispose();

    // Straw burst from each sleeve cuff
    for (let k = 0; k < 7; k++) {
      const ang = (k / 7) * Math.PI * 2 + sideIdx * 0.4;
      const straw = makeMesh(`sleeve_straw_${tag}_${k + 1}`, strawBladeGeo, matStraw);
      straw.position.set(xEnd - sgn * 0.02 * S, yEnd - 0.016 * S, 0);
      straw.rotation.set(
        Math.sin(ang) * 0.45,
        Math.cos(ang) * 0.35,
        -sgn * (Math.PI * 0.5) + Math.cos(ang) * 0.36 + (rand() - 0.5) * 0.14
      );
      animGroup.add(straw);
    }
  }

  // Straw tufts peeking beneath coat hem & around neck collar
  for (let hIdx = 0; hIdx < 10; hIdx++) {
    const ang = (hIdx / 10) * Math.PI * 2;
    const straw = makeMesh(`hem_straw_${hIdx + 1}`, strawBladeGeo, matStraw);
    straw.position.set(Math.cos(ang) * 0.18 * S, L.torsoBotY + 0.035 * S, Math.sin(ang) * 0.15 * S);
    straw.rotation.set(Math.PI + Math.sin(ang) * 0.32, ang, Math.cos(ang) * 0.28);
    animGroup.add(straw);
  }
  for (let nIdx = 0; nIdx < 8; nIdx++) {
    const ang = (nIdx / 8) * Math.PI * 2;
    const straw = makeMesh(`collar_straw_${nIdx + 1}`, strawBladeGeo, matStraw);
    straw.position.set(Math.cos(ang) * 0.11 * S, L.neckY - 0.02 * S, Math.sin(ang) * 0.095 * S);
    straw.rotation.set(Math.sin(ang) * 0.68, ang, -Math.cos(ang) * 0.68);
    straw.scale.set(0.85, 0.72, 0.85);
    animGroup.add(straw);
  }
  strawBladeGeo.dispose();

  // Asymmetric Burlap Neck Shawl / Collar
  const collarGeo = makeLatheProfile([
    [0.095 * S, 0.065 * S],
    [0.145 * S, 0.048 * S],
    [0.245 * S, -0.025 * S],
    [0.275 * S, -0.075 * S],
    [0.22 * S, -0.088 * S],
    [0.11 * S, 0.018 * S]
  ], 16, [1.14, 1.0, 0.92]);
  const collarMesh = markNamedPart(makeMesh('scarecrow_burlap_shawl', collarGeo, matBurlap));
  collarMesh.position.set(0, L.neckY + 0.015 * S, 0);
  collarMesh.rotation.z = 0.06;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Zeroed Head Pivot + Carved Jack-o'-Lantern Pumpkin Head + Crooked Witch Hat
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.neckY, 0], {
    role: 'head_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-28, 28], z: [-14, 14] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [0.05, 0.08, -0.09] });
  const localHeadY = L.headCenterY - L.neckY;

  const headCoreGeo = makeLatheProfile([
    [0, -L.rHead * 0.88],
    [L.rHead * 0.62, -L.rHead * 0.84],
    [L.rHead * 0.96, -L.rHead * 0.36],
    [L.rHead * 1.02, L.rHead * 0.05],
    [L.rHead * 0.90, L.rHead * 0.56],
    [L.rHead * 0.48, L.rHead * 0.86],
    [0, L.rHead * 0.82]
  ], 18);
  const headCore = markNamedPart(makeMesh('scarecrow_pumpkin_head', headCoreGeo, matPumpkin));
  headCore.position.set(0, localHeadY, 0);
  headOffset.add(headCore);
  headCoreGeo.dispose();

  const headRibGeo = makeSmoothBlob(L.rHead * 0.48, {
    wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.72, scaleY: 1.56, scaleZ: 0.78, seed: 71
  });
  for (let rIdx = 0; rIdx < 8; rIdx++) {
    const ang = (rIdx / 8) * Math.PI * 2;
    const rib = makeMesh(`head_pumpkin_rib_${rIdx + 1}`, headRibGeo, matPumpkin);
    rib.position.set(Math.cos(ang) * L.rHead * 0.56, localHeadY, Math.sin(ang) * L.rHead * 0.56);
    rib.rotation.y = -ang;
    headOffset.add(rib);
  }
  headRibGeo.dispose();

  // Carved Glowing Eyes, Nose & Jagged Grin (Emissive core framed by dark carved bezels)
  const eyeFrameGeo = makeLatheProfile([
    [0, -0.012 * S], [0.052 * S, -0.012 * S], [0.048 * S, 0.012 * S], [0, 0.012 * S]
  ], 3);
  const eyeGlowGeo = makeLatheProfile([
    [0, -0.010 * S], [0.038 * S, -0.010 * S], [0.034 * S, 0.010 * S], [0, 0.010 * S]
  ], 3);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyeFrame = makeMesh(`head_eye_bezel_${tag}`, eyeFrameGeo, matCavity);
    eyeFrame.position.set(sgn * 0.074 * S, localHeadY + 0.036 * S, L.rHead * 0.94);
    eyeFrame.rotation.set(Math.PI * 0.5, sgn * 0.24, sgn * 0.16);
    headOffset.add(eyeFrame);

    const eyeGlow = makeMesh(`head_eye_glow_${tag}`, eyeGlowGeo, matGlow, false);
    eyeGlow.position.set(sgn * 0.074 * S, localHeadY + 0.036 * S, L.rHead * 0.965);
    eyeGlow.rotation.set(Math.PI * 0.5, sgn * 0.24, sgn * 0.16);
    headOffset.add(eyeGlow);
  }

  const noseFrame = makeMesh('head_nose_bezel', eyeFrameGeo, matCavity);
  noseFrame.position.set(0, localHeadY - 0.012 * S, L.rHead * 0.97);
  noseFrame.rotation.set(Math.PI * 0.5, 0, Math.PI);
  noseFrame.scale.set(0.62, 1.0, 0.62);
  headOffset.add(noseFrame);

  const noseGlow = makeMesh('head_nose_glow', eyeGlowGeo, matGlow, false);
  noseGlow.position.set(0, localHeadY - 0.012 * S, L.rHead * 0.99);
  noseGlow.rotation.set(Math.PI * 0.5, 0, Math.PI);
  noseGlow.scale.set(0.54, 1.0, 0.54);
  headOffset.add(noseGlow);
  eyeFrameGeo.dispose();
  eyeGlowGeo.dispose();

  const grinBezelGeo = makeTaperedTube([
    [-0.105 * S, localHeadY - 0.056 * S, L.rHead * 0.84],
    [-0.052 * S, localHeadY - 0.088 * S, L.rHead * 0.96],
    [0, localHeadY - 0.096 * S, L.rHead * 0.99],
    [0.052 * S, localHeadY - 0.088 * S, L.rHead * 0.96],
    [0.105 * S, localHeadY - 0.056 * S, L.rHead * 0.84]
  ], [0.015 * S, 0.025 * S, 0.028 * S, 0.025 * S, 0.015 * S], 12, 8);
  headOffset.add(makeMesh('head_grin_bezel', grinBezelGeo, matCavity));
  grinBezelGeo.dispose();

  const grinGlowGeo = makeTaperedTube([
    [-0.095 * S, localHeadY - 0.058 * S, L.rHead * 0.86],
    [-0.048 * S, localHeadY - 0.086 * S, L.rHead * 0.98],
    [0, localHeadY - 0.094 * S, L.rHead * 1.01],
    [0.048 * S, localHeadY - 0.086 * S, L.rHead * 0.98],
    [0.095 * S, localHeadY - 0.058 * S, L.rHead * 0.86]
  ], [0.009 * S, 0.017 * S, 0.019 * S, 0.017 * S, 0.009 * S], 12, 8);
  headOffset.add(makeMesh('head_grin_glow', grinGlowGeo, matGlow, false));
  grinGlowGeo.dispose();

  // Crooked Pointed Harvest / Witch Hat
  const hatOffset = makeGroup('scarecrow_hat_group');
  hatOffset.position.set(0, L.hatBaseY - L.neckY, 0);
  hatOffset.rotation.set(-0.10, 0.14, 0.14);
  headOffset.add(hatOffset);

  const hatBrimGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.37 * S, -0.028 * S],
    [0.40 * S, -0.014 * S],
    [0.36 * S, 0.012 * S],
    [0.21 * S, 0.032 * S],
    [0, 0.026 * S]
  ], 22, [1.04, 1.0, 0.98]);
  hatOffset.add(markNamedPart(makeMesh('scarecrow_hat_brim', hatBrimGeo, matHat)));
  hatBrimGeo.dispose();

  const hatCrownGeo = makeTaperedTube([
    [0, 0.01 * S, 0],
    [-0.015 * S, 0.16 * S, -0.015 * S],
    [-0.065 * S, 0.32 * S, -0.055 * S],
    [-0.145 * S, 0.42 * S, -0.095 * S],
    [-0.195 * S, 0.38 * S, -0.115 * S]
  ], [0.205 * S, 0.155 * S, 0.092 * S, 0.042 * S, 0.014 * S], 14, 14);
  hatOffset.add(markNamedPart(makeMesh('scarecrow_hat_crown', hatCrownGeo, matHat)));
  hatCrownGeo.dispose();

  const hatBandGeo = makeLatheProfile([
    [0.186 * S, 0.02 * S],
    [0.216 * S, 0.022 * S],
    [0.208 * S, 0.074 * S],
    [0.178 * S, 0.072 * S]
  ], 18);
  hatOffset.add(makeMesh('scarecrow_hat_band', hatBandGeo, matHatBand));
  hatBandGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.064 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const buckleMesh = makeMesh('scarecrow_hat_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0.02 * S, 0.048 * S, 0.206 * S);
  hatOffset.add(buckleMesh);
  buckleGeo.dispose();

  // 5. Optional Hanging Wrought-Iron Lantern (Right Crossbar Arm, -X)
  const rightArmTipY = L.armY - armTiltY * 0.84;
  if (hasHangingLantern) {
    const hookRing = makeMesh('lantern_crossbar_ring', new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14), matIron);
    hookRing.position.set(L.lanternHookX, rightArmTipY, 0);
    hookRing.rotation.y = Math.PI * 0.5;
    animGroup.add(hookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternHookX, rightArmTipY - 0.048 * S, 0], {
      role: 'pendulum_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
    }));

    const chainLen = 0.14 * S;
    makeStrutBetween('lantern_chain_link', [0, 0.008 * S, 0], [0, -chainLen - 0.015 * S, 0], [0.009 * S, 0.009 * S], matIron, {
      embed: 0.008 * S, radialSeg: 8, parent: lanternPivot
    });

    const lTopY = -chainLen;
    const lBotY = lTopY - L.lanternH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lTopY - 0.055 * S],
      [L.rLantern * 1.12, lTopY - 0.055 * S],
      [L.rLantern * 0.72, lTopY - 0.012 * S],
      [L.rLantern * 0.28, lTopY + 0.008 * S],
      [0, lTopY + 0.008 * S]
    ], 8));
    lanternPivot.add(markNamedPart(makeMesh('lantern_cap', capGeo, matIron)));
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lBotY - 0.022 * S],
      [L.rLantern * 0.64, lBotY - 0.022 * S],
      [L.rLantern * 0.96, lBotY],
      [L.rLantern * 0.96, lBotY + 0.026 * S],
      [0, lBotY + 0.026 * S]
    ], 8));
    lanternPivot.add(makeMesh('lantern_base', baseGeo, matIron));
    baseGeo.dispose();

    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const ang = (cIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cxTop = Math.cos(ang) * L.rLantern * 0.94;
      const czTop = Math.sin(ang) * L.rLantern * 0.94;
      const cxBot = Math.cos(ang) * L.rLantern * 0.80;
      const czBot = Math.sin(ang) * L.rLantern * 0.80;
      makeStrutBetween(`lantern_cage_bar_${cIdx + 1}`, [cxTop, lTopY - 0.052 * S, czTop], [cxBot, lBotY + 0.022 * S, czBot], [0.009 * S, 0.009 * S], matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: lanternPivot
      });
    }

    const glassGeo = makeLatheProfile([
      [0, lBotY + 0.024 * S],
      [L.rLantern * 0.70, lBotY + 0.024 * S],
      [L.rLantern * 0.82, lTopY - 0.054 * S],
      [0, lTopY - 0.054 * S]
    ], 8);
    lanternPivot.add(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 88
    });
    const flameMesh = makeMesh('lantern_candle_flame', flameGeo, matGlow, false);
    flameMesh.position.set(0, (lTopY + lBotY) * 0.5 - 0.01 * S, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();
  }

  // 6. Optional Perched Stylized Crow (Left Crossbar Arm, +X)
  const leftArmPerchY = L.armY + armTiltY * 0.72 + L.rPost * 0.80;
  if (hasPerchedCrow) {
    const crowGrp = makeGroup('scarecrow_perched_crow');
    crowGrp.position.set(L.crowPerchX, leftArmPerchY, 0.005 * S);
    crowGrp.rotation.y = -0.52;

    const crowBodyGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.86, scaleY: 0.94, scaleZ: 1.38, seed: 91
    });
    const crowBody = markNamedPart(makeMesh('crow_body', crowBodyGeo, matCrow));
    crowBody.position.set(0, 0.085 * S, 0);
    crowBody.rotation.x = -0.32;
    crowGrp.add(crowBody);
    crowBodyGeo.dispose();

    const crowHeadGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.94, scaleY: 0.96, scaleZ: 1.06, seed: 92
    });
    const crowHead = makeMesh('crow_head', crowHeadGeo, matCrow);
    crowHead.position.set(0, 0.165 * S, 0.068 * S);
    crowGrp.add(crowHead);
    crowHeadGeo.dispose();

    const beakGeo = makeTaperedTube([
      [0, 0.162 * S, 0.105 * S],
      [0, 0.158 * S, 0.152 * S],
      [0, 0.145 * S, 0.185 * S]
    ], [0.024 * S, 0.015 * S, 0.004 * S], 6, 8);
    crowGrp.add(makeMesh('crow_beak', beakGeo, matBrass));
    beakGeo.dispose();

    const crowEyeGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const eye = makeMesh(`crow_eye_${sgn > 0 ? 'l' : 'r'}`, crowEyeGeo, matGlow, false);
      eye.position.set(sgn * 0.042 * S, 0.175 * S, 0.098 * S);
      crowGrp.add(eye);
    }
    crowEyeGeo.dispose();

    const wingGeo = makeCurvedPatch(0.085 * S, 0.145 * S, 0.020 * S, 0.35, 0.25, { segX: 6, segY: 8, oval: 0.85 });
    for (const sgn of [-1, 1]) {
      const wing = makeMesh(`crow_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCrow);
      wing.position.set(sgn * 0.072 * S, 0.085 * S, -0.008 * S);
      wing.rotation.set(-0.45, sgn * Math.PI * 0.44, sgn * 0.18);
      crowGrp.add(wing);
    }
    wingGeo.dispose();

    const tailGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.4, 1.25);
    const tail = makeMesh('crow_tail', tailGeo, matCrow);
    tail.position.set(0, 0.032 * S, -0.125 * S);
    tail.rotation.x = 0.42;
    crowGrp.add(tail);
    tailGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(`crow_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.032 * S, 0.042 * S, 0.01 * S], [sgn * 0.036 * S, -0.012 * S, 0.01 * S], [0.008 * S, 0.008 * S], matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: crowGrp
      });
    }
    animGroup.add(crowGrp);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('familiar_perch', animGroup, [L.crowPerchX, leftArmPerchY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_hook', animGroup, [L.lanternHookX, rightArmTipY - 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', hatOffset, [-0.195 * S, 0.41 * S, -0.115 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_scarecrow_trunk',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.totalH * 0.50, 0],
    halfExtents: [0.34 * S, L.totalH * 0.50, 0.34 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_scarecrow_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.armY, 0],
    halfExtents: [L.armHalfSpan, 0.14 * S, 0.16 * S],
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