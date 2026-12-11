// Asset: park_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'park_signpost',
  name: 'Park Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['park', 'signpost', 'wayfinding', 'trail', 'outdoor', 'lantern', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown of the signpost for perched birds or seasonal toppers',
    lantern_fx: 'Center of the hanging park lantern (or upper bracket hook) for warm glow or firefly VFX',
    base_scatter_1: 'Stepped stone plinth ledge for small park props or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_heritage',
      options: ['cedar_heritage', 'botanical_green', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.6,
      step: 0.2
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLantern: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Park Signpost',
      values: { colorway: 'cedar_heritage', accentColor: '', postHeight: 2.8, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Marker',
      values: { colorway: 'alpine_slate', accentColor: '', postHeight: 2.4, signCount: 2, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Botanical Junction',
      values: { colorway: 'botanical_green', accentColor: '', postHeight: 3.4, signCount: 4, hasLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Lantern Signpost',
      values: { colorway: 'cedar_heritage', accentColor: '#FF9E2C', postHeight: 3.0, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Timber Post',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', postHeight: 3.2, signCount: 4, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'park_trail_map_kiosk',
    'park_cast_iron_lamp',
    'park_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeGroundFoliageClump, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_heritage', 'botanical_green', 'alpine_slate'], 'cedar_heritage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 3.6, 2.8);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, nightMode, scale: scaleVal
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
    cedar_heritage: {
      wood: '#9C6B3F',
      board: '#B37D4B',
      stone: '#7E8690',
      iron: '#363E47',
      brass: '#D4A24C',
      foliage: '#4E9A42',
      glass: '#BCE6FA',
      glow: '#FF9E2C',
      decalBg: '#5C3A1E',
      decalInk: '#FFF6E5'
    },
    botanical_green: {
      wood: '#6E4A2E',
      board: '#2F6B48',
      stone: '#88908A',
      iron: '#2E3834',
      brass: '#DFB054',
      foliage: '#56A846',
      glass: '#C4F0E8',
      glow: '#FFB84D',
      decalBg: '#224F35',
      decalInk: '#FFF8E7'
    },
    alpine_slate: {
      wood: '#735742',
      board: '#4B5868',
      stone: '#6B727E',
      iron: '#2E333B',
      brass: '#C9A86A',
      foliage: '#3B7A4B',
      glass: '#AED9F2',
      glow: '#5CE1FF',
      decalBg: '#36404D',
      decalInk: '#F0F6FC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_heritage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW1 = 0.62 * S;
  const plinthH1 = 0.14 * S;
  const plinthW2 = 0.44 * S;
  const plinthH2 = 0.11 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const collarH = 0.22 * S;
  const totalH = postHeight * S;
  const postW = 0.16 * S;
  const postBaseY = plinthTopY - 0.02 * S;
  const postTopY = totalH - 0.18 * S;
  const postH = postTopY - postBaseY;
  const finialBaseY = postTopY - 0.015 * S;
  const finialTopY = totalH;
  const boardLen = 0.72 * S;
  const boardH = 0.175 * S;
  const boardThick = 0.038 * S;
  const signTopY = postTopY - 0.14 * S;
  const signStepY = 0.235 * S;
  const badgeY = postBaseY + postH * 0.44;
  const rBadge = 0.072 * S;
  const armY = postTopY - 0.16 * S;
  const armLen = 0.56 * S;
  const lanternTopY = armY - 0.09 * S;
  const lanternH = 0.34 * S;
  const rLantern = 0.105 * S;

  const L = strictLayout({
    S, plinthW1, plinthH1, plinthW2, plinthH2, plinthTopY,
    collarH, totalH, postW, postBaseY, postTopY, postH,
    finialBaseY, finialTopY, boardLen, boardH, boardThick,
    signTopY, signStepY, badgeY, rBadge, armY, armLen,
    lanternTopY, lanternH, rLantern, signCount, hasLantern
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_signpost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_signpost_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matBoard = makeMat('mat_signpost_board', 'primary_surface', {
    color: pal.board, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matIron = makeMat('mat_signpost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_signpost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoliage = makeMat('mat_signpost_foliage', 'secondary_trim', {
    color: pal.foliage, roughness: 0.82, metalness: 0.02
  });
  const matGlass = makeMat('mat_signpost_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_signpost_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_heritage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_signpost_stone) matByName.mat_signpost_stone.color.set(p.stone);
    if (matByName.mat_signpost_wood) matByName.mat_signpost_wood.color.set(p.wood);
    if (matByName.mat_signpost_board) matByName.mat_signpost_board.color.set(p.board);
    if (matByName.mat_signpost_iron) matByName.mat_signpost_iron.color.set(p.iron);
    if (matByName.mat_signpost_brass) matByName.mat_signpost_brass.color.set(p.brass);
    if (matByName.mat_signpost_foliage) matByName.mat_signpost_foliage.color.set(p.foliage);
    if (matByName.mat_signpost_glass) matByName.mat_signpost_glass.color.set(p.glass);
    if (matByName.mat_signpost_glow) {
      matByName.mat_signpost_glow.color.set(gHex);
      setDayEmissive(matByName.mat_signpost_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_signpost_glow, gHex, 1.65);
    }
  });

  // 1. Stepped Stone Plinth + Organic Park Base Detail
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthW1, 0.024 * S, 2, smoothVal, 0.94));
  const plinth1 = markNamedPart(makeMesh('signpost_plinth_base', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthW2, 0.020 * S, 2, smoothVal, 0.92));
  const plinth2 = markNamedPart(makeMesh('signpost_plinth_cap', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const rockCoords = [
    [-0.24 * S, 0.045 * S, 0.22 * S, 0.072 * S, 1.15, 0.72, 0.92, 11],
    [0.25 * S, 0.040 * S, -0.20 * S, 0.064 * S, 0.95, 0.68, 1.12, 23],
    [-0.22 * S, 0.036 * S, -0.23 * S, 0.056 * S, 1.05, 0.66, 0.90, 37]
  ];
  for (const [idx, [rx, ry, rz, rad, sx, sy, sz, sd]] of rockCoords.entries()) {
    const rGeo = makeSmoothBlob(rad, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
    const rock = makeMesh(`signpost_base_rock_${idx + 1}`, rGeo, matStone);
    rock.position.set(rx, ry, rz);
    rock.rotation.y = (rand() - 0.5) * 2.4;
    animGroup.add(rock);
    rGeo.dispose();
  }

  const grassCoords = [
    [0.24 * S, 0.01 * S, 0.24 * S, 0.14 * S],
    [-0.26 * S, 0.01 * S, 0.12 * S, 0.12 * S],
    [0.14 * S, 0.01 * S, -0.25 * S, 0.13 * S]
  ];
  for (const [idx, [gx, gy, gz, gh]] of grassCoords.entries()) {
    const tuft = makeGroundFoliageClump(`signpost_grass_tuft_${idx + 1}`, matFoliage, {
      blades: 5, width: 0.032 * S, height: gh, tiltDeg: 26
    });
    tuft.position.set(gx, gy, gz);
    tuft.rotation.y = idx * 1.9 + 0.4;
    animGroup.add(tuft);
  }

  // 2. Cast-Iron Anchor Collar + Bolts
  const collarProfile = [
    [0, 0],
    [0.155 * S, 0],
    [0.155 * S, 0.032 * S],
    [0.128 * S, 0.055 * S],
    [0.112 * S, L.collarH * 0.62],
    [0.120 * S, L.collarH * 0.78],
    [0.102 * S, L.collarH],
    [0, L.collarH]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 12));
  const collarMesh = markNamedPart(makeMesh('signpost_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.014 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 6);
  for (const [bi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const bolt = makeMesh(`signpost_collar_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.132 * S, L.plinthTopY + 0.022 * S, Math.sin(ang) * 0.132 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Main Chamfered Timber Post + Sculpted Finial Cap
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.024 * S, 2, smoothVal, 0.90);
  const postMesh = markNamedPart(makeMesh('signpost_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const capMoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, 0.048 * S, L.postW * 1.32, 0.012 * S, 2, smoothVal, 1.08));
  const capMold = markNamedPart(makeMesh('signpost_cap_molding', capMoldGeo, matIron));
  capMold.position.set(0, L.finialBaseY + 0.024 * S, 0);
  animGroup.add(capMold);
  capMoldGeo.dispose();

  const finialH = L.finialTopY - (L.finialBaseY + 0.042 * S);
  const finialProfile = [
    [0, 0],
    [0.092 * S, 0],
    [0.072 * S, finialH * 0.28],
    [0.044 * S, finialH * 0.45],
    [0.056 * S, finialH * 0.68],
    [0.042 * S, finialH * 0.88],
    [0, finialH]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 14));
  const finialMesh = markNamedPart(makeMesh('signpost_finial_cap', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY + 0.038 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 4. Mid-Post Circular Trail Emblem Plaque (+Z Face)
  const badgeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBadge * 1.12, 0],
    [L.rBadge * 1.12, 0.022 * S],
    [L.rBadge * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ], 18));
  const badgeRim = markNamedPart(makeMesh('signpost_trail_badge', badgeRimGeo, matBrass));
  badgeRim.rotation.x = Math.PI * 0.5;
  badgeRim.position.set(0, L.badgeY, L.postW * 0.46);
  animGroup.add(badgeRim);
  badgeRimGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_trail_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized pine tree icon
    ctx2d.fillStyle = '#6BCB63';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.58);
    ctx2d.lineTo(w * 0.28, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL 04', w * 0.5, h * 0.74, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  const badgeFaceGeo = new THREE.CylinderGeometry(L.rBadge * 0.92, L.rBadge * 0.92, 0.012 * S, 18);
  const badgeFace = makeMesh('signpost_trail_badge_face', badgeFaceGeo, matBoard);
  badgeFace.rotation.x = Math.PI * 0.5;
  badgeFace.position.set(0, L.badgeY, L.postW * 0.46 + 0.022 * S);
  animGroup.add(badgeFace);
  badgeFaceGeo.dispose();

  mountSurfaceDecal('signpost_trail_badge_decal', badgeFace, matBadgeDecal, [L.rBadge * 1.66, L.rBadge * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Directional Arrow Signboards (2 to 4 Boards + Brackets + Dual-Sided Decals)
  const SIGN_SPECS = [
    { label: 'BOTANICAL GARDEN', dist: '250m', yawDeg: 12 },
    { label: 'LAKEVIEW TRAIL', dist: '400m', yawDeg: 158 },
    { label: 'PICNIC GROVE', dist: '120m', yawDeg: -38 },
    { label: 'VISITOR CENTER', dist: '600m', yawDeg: 112 }
  ];

  const arrowPts = [
    [-0.08 * S, -L.boardH * 0.5],
    [L.boardLen - 0.18 * S, -L.boardH * 0.5],
    [L.boardLen, 0],
    [L.boardLen - 0.18 * S, L.boardH * 0.5],
    [-0.08 * S, L.boardH * 0.5]
  ];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.boardThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, L.boardH * 0.52, L.postW * 1.18, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < L.signCount; i++) {
    const spec = SIGN_SPECS[i];
    const signY = L.signTopY - i * L.signStepY;
    const signGroup = markNamedPart(makeGroup(`signpost_board_group_${i + 1}`));
    signGroup.position.set(0, signY, 0);
    signGroup.rotation.set(0, THREE.MathUtils.degToRad(spec.yawDeg), (rand() - 0.5) * 0.06);
    animGroup.add(signGroup);

    const clampBand = makeMesh(`signpost_board_bracket_${i + 1}`, bracketGeo, matIron);
    clampBand.position.set(0, 0, 0);
    signGroup.add(clampBand);

    const boardMesh = markNamedPart(makeMesh(`signpost_board_${i + 1}`, arrowGeo, matBoard));
    boardMesh.position.set(0.04 * S, 0, L.postW * 0.42 + L.boardThick * 0.5);
    signGroup.add(boardMesh);

    for (const rz of [-1, 1]) {
      const rvt = makeMesh(`signpost_board_rivet_${i + 1}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(0.03 * S, 0, L.postW * 0.42 + L.boardThick * 0.5 + rz * (L.boardThick * 0.5 + 0.004 * S));
      signGroup.add(rvt);
    }

    const matSignDecal = makeCanvasDecal(`mat_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.label, 26, h * 0.42, w - 120);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(spec.dist, 26, h * 0.76, w - 120);
      // Arrow glyph on right
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 76, h * 0.34);
      ctx2d.lineTo(w - 42, h * 0.50);
      ctx2d.lineTo(w - 76, h * 0.66);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.05 });

    mountSurfaceDecal(`signpost_board_decal_f_${i + 1}`, boardMesh, matSignDecal, [0.46 * S, L.boardH * 0.72], {
      face: '+z',
      offsetUV: [-0.055 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
    mountSurfaceDecal(`signpost_board_decal_b_${i + 1}`, boardMesh, matSignDecal, [0.46 * S, L.boardH * 0.72], {
      face: '-z',
      offsetUV: [0.055 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }
  arrowGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Overhanging Wrought-Iron Scroll Arm + Hanging Park Lantern
  let lanternFxPos = [0, L.armY, 0];
  if (L.hasLantern) {
    const lanternArmGroup = markNamedPart(makeGroup('signpost_lantern_assembly'));
    lanternArmGroup.position.set(0, 0, 0);
    lanternArmGroup.rotation.y = THREE.MathUtils.degToRad(-122);
    animGroup.add(lanternArmGroup);

    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.085 * S, L.postW * 1.24, 0.012 * S, 1, 2.8));
    const armCollar = makeMesh('signpost_arm_collar', armCollarGeo, matIron);
    armCollar.position.set(0, L.armY, 0);
    lanternArmGroup.add(armCollar);
    armCollarGeo.dispose();

    const armCurvePts = [
      [0.02 * S, L.armY, 0],
      [L.armLen * 0.45, L.armY + 0.045 * S, 0],
      [L.armLen * 0.85, L.armY + 0.025 * S, 0],
      [L.armLen, L.armY - 0.035 * S, 0]
    ];
    const armTubeGeo = makeTaperedTube(armCurvePts, [0.022 * S, 0.019 * S, 0.017 * S, 0.015 * S], 16, 8);
    const armTube = markNamedPart(makeMesh('signpost_lantern_arm', armTubeGeo, matIron));
    lanternArmGroup.add(armTube);
    armTubeGeo.dispose();

    const scrollPts = [
      [0.04 * S, L.armY - 0.24 * S, 0],
      [L.armLen * 0.26, L.armY - 0.18 * S, 0],
      [L.armLen * 0.44, L.armY - 0.08 * S, 0],
      [L.armLen * 0.56, L.armY + 0.02 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8);
    const scrollMesh = makeMesh('signpost_arm_scroll', scrollGeo, matIron);
    lanternArmGroup.add(scrollMesh);
    scrollGeo.dispose();

    // Twin chain/ring bridge from arm tip to lantern top (zero floating!)
    makeStrutBetween('signpost_lantern_chain_1', [L.armLen, L.armY - 0.025 * S, -0.014 * S], [L.armLen, L.lanternTopY + 0.012 * S, -0.010 * S], 0.008 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: lanternArmGroup
    });
    makeStrutBetween('signpost_lantern_chain_2', [L.armLen, L.armY - 0.025 * S, 0.014 * S], [L.armLen, L.lanternTopY + 0.012 * S, 0.010 * S], 0.008 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: lanternArmGroup
    });

    const lCenterX = L.armLen;
    const lRoofBaseY = L.lanternTopY - 0.11 * S;
    const lBaseY = L.lanternTopY - L.lanternH;

    // Lantern Roof Hood (Watertight Lathe)
    const roofProfile = [
      [0, 0],
      [L.rLantern * 1.24, 0],
      [L.rLantern * 1.15, 0.020 * S],
      [L.rLantern * 0.52, 0.078 * S],
      [L.rLantern * 0.34, 0.095 * S],
      [L.rLantern * 0.24, 0.115 * S],
      [0, 0.125 * S]
    ];
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile(roofProfile, 6));
    const roofMesh = markNamedPart(makeMesh('signpost_lantern_roof', roofGeo, matIron));
    roofMesh.position.set(lCenterX, lRoofBaseY, 0);
    lanternArmGroup.add(roofMesh);
    roofGeo.dispose();

    // Lantern Bottom Plinth Cup (Watertight Lathe)
    const cupProfile = [
      [0, 0],
      [L.rLantern * 0.24, 0.018 * S],
      [L.rLantern * 0.82, 0.048 * S],
      [L.rLantern * 0.94, 0.068 * S],
      [0, 0.068 * S]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 6));
    const cupMesh = makeMesh('signpost_lantern_base', cupGeo, matIron);
    cupMesh.position.set(lCenterX, lBaseY, 0);
    lanternArmGroup.add(cupMesh);
    cupGeo.dispose();

    // 4 Corner Mullions Connecting Roof & Base Cup
    for (const [mi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
      const mxTop = lCenterX + Math.cos(ang) * L.rLantern * 0.92;
      const mzTop = Math.sin(ang) * L.rLantern * 0.92;
      const mxBot = lCenterX + Math.cos(ang) * L.rLantern * 0.78;
      const mzBot = Math.sin(ang) * L.rLantern * 0.78;
      makeStrutBetween(`signpost_lantern_mullion_${mi + 1}`, [mxTop, lRoofBaseY + 0.008 * S, mzTop], [mxBot, lBaseY + 0.056 * S, mzBot], 0.009 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: lanternArmGroup
      });
    }

    // Closed Translucent Glass Enclosure (FrontSide, depthWrite: false)
    const glassH = (lRoofBaseY - (lBaseY + 0.062 * S)) + 0.012 * S;
    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.72, glassH, 6);
    const glassMesh = markNamedPart(makeMesh('signpost_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(lCenterX, lBaseY + 0.062 * S + glassH * 0.5 - 0.004 * S, 0);
    lanternArmGroup.add(glassMesh);
    glassGeo.dispose();

    // Inner Opaque Emissive Filament Bulb Core
    const bulbY = lBaseY + 0.062 * S + glassH * 0.48;
    const bulbGeo = makeLatheProfile([
      [0, -0.048 * S],
      [0.022 * S, -0.042 * S],
      [0.038 * S, -0.010 * S],
      [0.032 * S, 0.034 * S],
      [0, 0.050 * S]
    ], 12);
    const bulbMesh = markNamedPart(makeMesh('signpost_lantern_core', bulbGeo, matGlow, false));
    bulbMesh.position.set(lCenterX, bulbY, 0);
    lanternArmGroup.add(bulbMesh);
    bulbGeo.dispose();

    const armYawRad = THREE.MathUtils.degToRad(-122);
    lanternFxPos = [Math.cos(armYawRad) * lCenterX, bulbY, -Math.sin(armYawRad) * lCenterX];
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_fx', animGroup, lanternFxPos, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('base_scatter_1', animGroup, [0.22 * S, L.plinthH1, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_post_trunk',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, 0],
    halfExtents: [L.plinthW1 * 0.5, L.totalH * 0.5, L.plinthW1 * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sign_head',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.signTopY - (L.signCount - 1) * L.signStepY * 0.5, 0],
    halfExtents: [L.boardLen * 0.85, (L.signCount * L.signStepY) * 0.55, L.boardLen * 0.85],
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