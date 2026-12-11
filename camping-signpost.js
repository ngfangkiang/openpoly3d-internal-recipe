// Asset: camping_signpost | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden trail signpost with directional arrow boards, cairn base & hanging brass camp lantern.
// Rig: static_diorama (optional zeroed lantern_pivot sway) | Align: bottom-only | Faces +Z.

export const meta = {
  id: 'camping_signpost',
  name: 'Camping Trail Signpost',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'signpost', 'trail', 'lantern', 'wood', 'forest'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the wooden post rain-cap for perched birds or quest signifiers',
    slot_1: 'Side hook mount for hanging a camp lantern, canteen, or trail pack',
    front_entry: 'Ground-level front trailhead approach marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'pine_ranger', 'birch_alpine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 2.0,
      max: 3.1,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Trailhead Signpost',
      values: { colorway: 'cedar_park', accentColor: '', postHeight: 2.5, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Path Marker',
      values: { colorway: 'birch_alpine', accentColor: '', postHeight: 2.0, signCount: 2, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ranger Crossroads',
      values: { colorway: 'pine_ranger', accentColor: '', postHeight: 3.1, signCount: 4, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Trail',
      values: { colorway: 'cedar_park', accentColor: '#FF9E2C', postHeight: 2.6, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Alpine Post',
      values: { colorway: 'birch_alpine', accentColor: '#3FB950', postHeight: 2.4, signCount: 4, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_canvas_tent',
    'stone_ring_campfire',
    'wooden_picnic_table',
    'ranger_trail_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFlaredRoof,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeGroundFoliageClump, makeFoliageAlphaTexture,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'pine_ranger', 'birch_alpine'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.0, 3.1, 2.5);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    cedar_park: {
      wood: '#946239', woodBoard: '#B27C4B', woodDark: '#5E3D22',
      iron: '#3A414A', brass: '#D4A24C', stone: '#7C848E',
      turf: '#4F8F42', rope: '#C9AD7E', glow: '#FF9E2C', badge: '#2F6F44'
    },
    pine_ranger: {
      wood: '#7A5233', woodBoard: '#9B6F46', woodDark: '#4D321E',
      iron: '#343B44', brass: '#CFA049', stone: '#707884',
      turf: '#3C7A3D', rope: '#BFA272', glow: '#FFB347', badge: '#C93B4B'
    },
    birch_alpine: {
      wood: '#C2A27A', woodBoard: '#D8BD96', woodDark: '#7C5D3E',
      iron: '#424B57', brass: '#DFB35C', stone: '#8C95A1',
      turf: '#5CA651', rope: '#D4BE94', glow: '#FFAE42', badge: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const glowHex = resolveHex(accentColor, pal.glow);
  const badgeHex = resolveHex(accentColor, pal.badge);

  const S = scaleVal;
  const postH = postHeight * S;
  const postW = 0.165 * S;
  const postHalfW = postW * 0.5;
  const rMound = 0.34 * S;
  const moundH = 0.11 * S;
  const capW = 0.31 * S;
  const capD = 0.31 * S;
  const capH = 0.12 * S;
  const boardH = 0.175 * S;
  const boardThick = 0.036 * S;
  const boardLen = 0.78 * S;
  const boardStepY = 0.245 * S;
  const topBoardY = postH - 0.32 * S;
  const armY = postH - 0.17 * S;
  const armLen = 0.44 * S;
  const rLantern = 0.095 * S;
  const lanternH = 0.26 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, postH, postW, postHalfW, rMound, moundH,
    capW, capD, capH, boardH, boardThick, boardLen, boardStepY, topBoardY,
    armY, armLen, rLantern, lanternH, smoothness, signCount, hasLantern: hasLantern ? 1 : 0
  });

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matBoard = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.woodBoard, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_cap_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_cairn_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matTurf = makeMat('mat_moss_turf', 'stone_mineral', {
    color: pal.turf, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matRope = makeMat('mat_lashing_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBadge = makeMat('mat_trail_badge', 'secondary_trim', {
    color: badgeHex, roughness: 0.44, metalness: 0.08
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.95 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.95,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128, seed: 19, baseColor: '#3B7A34', tipColor: '#76BA59'
  });
  const matGrass = makeMat('mat_grass_tuft', 'cloth_accent', {
    color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
    roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.badge);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.woodBoard);
    if (matByName.mat_cap_wood) matByName.mat_cap_wood.color.set(p.woodDark);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cairn_stone) matByName.mat_cairn_stone.color.set(p.stone);
    if (matByName.mat_moss_turf) matByName.mat_moss_turf.color.set(p.turf);
    if (matByName.mat_lashing_rope) matByName.mat_lashing_rope.color.set(p.rope);
    if (matByName.mat_trail_badge) matByName.mat_trail_badge.color.set(bHex);
    if (matByName.mat_lantern_glass) {
      setDayEmissive(matByName.mat_lantern_glass, gHex, 0.0);
      setNightEmissive(matByName.mat_lantern_glass, gHex, 0.38);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.95);
    }
  });

  const postGroup = makeGroup('signpost_structure');
  animGroup.add(postGroup);

  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.35],
    [L.rMound * 0.78, L.moundH * 0.78],
    [L.rMound * 0.52, L.moundH],
    [0, L.moundH]
  ], 16, [1.04, 1.0, 0.96]);
  const moundMesh = markNamedPart(makeMesh('base_turf_mound', moundGeo, matTurf));
  postGroup.add(moundMesh);
  moundGeo.dispose();

  const rockAngles = [0.25, 1.35, 2.35, 3.45, 4.55, 5.55];
  for (const [idx, ang] of rockAngles.entries()) {
    const rRock = (0.068 + (idx % 3) * 0.016) * S;
    const rawRock = makeSmoothBlob(rRock, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6,
      scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31 + idx * 7
    });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
    const rockDist = L.postHalfW + rRock * 1.15;
    const rock = makeMesh(`cairn_stone_${idx + 1}`, rockGeo, matStone);
    rock.position.set(
      Math.cos(ang) * rockDist,
      L.moundH * 0.52 + rRock * 0.32,
      Math.sin(ang) * rockDist
    );
    rock.rotation.set((rand() - 0.5) * 0.16, ang + idx * 0.4, (rand() - 0.5) * 0.16);
    postGroup.add(rock);
    rockGeo.dispose();
  }

  for (const [gIdx, gAng] of [0.82, 2.92, 5.02].entries()) {
    const tuft = makeGroundFoliageClump(`base_grass_${gIdx + 1}`, matGrass, {
      blades: 5, width: 0.055 * S, height: 0.14 * S, tiltDeg: 24, shadow: false
    });
    const gd = L.rMound * 0.72;
    tuft.position.set(Math.cos(gAng) * gd, L.moundH * 0.45, Math.sin(gAng) * gd);
    tuft.rotation.y = gAng;
    postGroup.add(tuft);
  }

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW, L.postH, L.postW, 0.022 * S, 2, L.smoothness, 0.90
  ));
  const postMesh = markNamedPart(makeMesh('main_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.postH * 0.5 + 0.01 * S, 0);
  postGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW + 0.026 * S, 0.09 * S, L.postW + 0.026 * S, 0.012 * S, 1, 2.6
  ));
  const collarMesh = markNamedPart(makeMesh('post_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.moundH + 0.08 * S, 0);
  postGroup.add(collarMesh);
  collarGeo.dispose();

  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rx, rz] of [[1, 0, 1], [2, 0, -1], [3, 1, 0], [4, -1, 0]]) {
    const rv = makeMesh(`collar_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx * (L.postHalfW + 0.014 * S), L.moundH + 0.08 * S, rz * (L.postHalfW + 0.014 * S));
    postGroup.add(rv);
  }

  const ropeY0 = L.postH * 0.34;
  const ropeY1 = L.postH * 0.43;
  const ropeGeo = wrapRibbonOnSurface(
    (y) => {
      const frac = y / L.postH;
      const halfWAtY = L.postHalfW * (1.0 - 0.10 * frac);
      return halfWAtY * 1.12;
    },
    ropeY0, ropeY1,
    { turns: 4.5, samples: 64, thickness: 0.016 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeMesh = markNamedPart(makeMesh('post_rope_lashing', ropeGeo, matRope));
  postGroup.add(ropeMesh);
  ropeGeo.dispose();

  const capGroup = makeGroup('post_rain_cap');
  capGroup.position.set(0, L.postH - 0.015 * S, 0);
  postGroup.add(capGroup);

  const capNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW * 1.12, 0.042 * S, L.postW * 1.12, 0.010 * S, 1, 2.5
  ));
  const capNeck = makeMesh('cap_molding_collar', capNeckGeo, matWoodDark);
  capNeck.position.set(0, 0.012 * S, 0);
  capGroup.add(capNeck);
  capNeckGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(
    L.capW, L.capH, L.capD, 0.030 * S, 0.014 * S, { ridgeAxis: 'x' }
  ));
  const roofMesh = markNamedPart(makeMesh('post_cap_roof', roofGeo, matWoodDark));
  roofMesh.position.set(0, 0.026 * S, 0);
  capGroup.add(roofMesh);
  roofGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.024 * S, 0.020 * S],
    [0.034 * S, 0.048 * S],
    [0.016 * S, 0.074 * S],
    [0, 0.086 * S]
  ], 12);
  const finialMesh = makeMesh('post_cap_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.capH + 0.028 * S, 0);
  capGroup.add(finialMesh);
  finialGeo.dispose();

  const mapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.145 * S, 0.175 * S, 0.024 * S, 0.008 * S, 1, 2.4
  ));
  const mapFrame = markNamedPart(makeMesh('trail_map_plaque', mapFrameGeo, matWoodDark));
  mapFrame.position.set(0, L.postH * 0.50, L.postHalfW + 0.004 * S);
  postGroup.add(mapFrame);
  mapFrameGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_trail_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5E3D22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(46, h - 42);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.52, w - 44, 54);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w - 44, 54, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2F6F44';
    ctx2d.beginPath();
    ctx2d.moveTo(54, 96);
    ctx2d.lineTo(80, 52);
    ctx2d.lineTo(106, 96);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL MAP', w * 0.5, h - 22, w - 36);
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('trail_map_graphic', mapFrame, matMapDecal, [0.118 * S, 0.146 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: postGroup
  });

  const backBadgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.068 * S], [0.056 * S, 0], [0, -0.068 * S], [-0.056 * S, 0]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const backBadge = markNamedPart(makeMesh('rear_trail_marker', backBadgeGeo, matBadge));
  backBadge.position.set(0, L.postH * 0.56, -(L.postHalfW + 0.004 * S));
  postGroup.add(backBadge);
  backBadgeGeo.dispose();

  const rearRivet = makeMesh('rear_badge_rivet', rivetGeo, matBrass);
  rearRivet.position.set(0, L.postH * 0.56, -(L.postHalfW + 0.016 * S));
  postGroup.add(rearRivet);

  const SIGN_SPECS = [
    { label: 'CAMPGROUND', dist: '0.4 KM', dir: 1, yawDeg: -14, tiltDeg: 2.0, icon: 'tent' },
    { label: 'LAKE TRAIL', dist: '1.2 KM', dir: -1, yawDeg: 16, tiltDeg: -1.8, icon: 'wave' },
    { label: 'PINE SUMMIT', dist: '2.5 KM', dir: 1, yawDeg: 8, tiltDeg: 1.5, icon: 'peak' },
    { label: 'RANGER HUT', dist: '0.8 KM', dir: -1, yawDeg: -18, tiltDeg: -2.2, icon: 'cabin' }
  ];

  const signMeshes = [];
  const halfH = L.boardH * 0.5;
  const tailX = 0.25 * S;
  const bodyTipX = 0.36 * S;
  const pointX = 0.50 * S;

  for (let i = 0; i < signCount; i++) {
    const spec = SIGN_SPECS[i];
    const dir = spec.dir;
    const boardY = L.topBoardY - i * L.boardStepY;

    const boardGroup = makeGroup(`signboard_${i + 1}_group`);
    boardGroup.position.set(0, boardY, 0);
    boardGroup.rotation.set(0, THREE.MathUtils.degToRad(spec.yawDeg), THREE.MathUtils.degToRad(spec.tiltDeg));
    postGroup.add(boardGroup);

    const pts = dir > 0
      ? [
        [-tailX, -halfH],
        [bodyTipX, -halfH * 0.94],
        [pointX, 0],
        [bodyTipX, halfH * 0.94],
        [-tailX, halfH],
        [-tailX + 0.022 * S, 0]
      ]
      : [
        [tailX, halfH],
        [-bodyTipX, halfH * 0.94],
        [-pointX, 0],
        [-bodyTipX, -halfH * 0.94],
        [tailX, -halfH],
        [tailX - 0.022 * S, 0]
      ];

    const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.boardThick, 0.006 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const plankMesh = markNamedPart(makeMesh(`signboard_plank_${i + 1}`, plankGeo, matBoard));
    const plankZ = L.postHalfW + L.boardThick * 0.5 - 0.008 * S;
    plankMesh.position.set(0, 0, plankZ);
    boardGroup.add(plankMesh);
    signMeshes.push(plankMesh);
    plankGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.postW + 0.028 * S, L.boardH * 0.62, L.postW + 0.024 * S, 0.008 * S, 1, 2.5
    ));
    const strapMesh = makeMesh(`signboard_strap_${i + 1}`, strapGeo, matIron);
    strapMesh.position.set(0, 0, 0);
    boardGroup.add(strapMesh);
    strapGeo.dispose();

    const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.11 * S, L.boardH * 0.56, 0.024 * S, 0.006 * S, 1, 2.4
    ));
    const rearCleat = makeMesh(`signboard_rear_cleat_${i + 1}`, rearCleatGeo, matWoodDark);
    rearCleat.position.set(0, 0, -(L.postHalfW + 0.010 * S));
    boardGroup.add(rearCleat);
    rearCleatGeo.dispose();

    for (const sy of [-0.042 * S, 0.042 * S]) {
      const boltF = makeMesh(`signboard_${i + 1}_bolt_f_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      boltF.position.set(0, sy, plankZ + L.boardThick * 0.5 + 0.006 * S);
      boardGroup.add(boltF);

      const boltB = makeMesh(`signboard_${i + 1}_bolt_b_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      boltB.position.set(0, sy, -(L.postHalfW + 0.022 * S));
      boardGroup.add(boltB);
    }

    const matSignDecal = makeCanvasDecal(`mat_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B2412';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.label, w * 0.5, h * 0.36, w - 34);
      ctx2d.fillStyle = '#FFF3DC';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(spec.dist, w * 0.5, h * 0.72, w - 60);
    }, { width: 256, height: 96, roughness: 0.65, metalness: 0.02 });

    mountSurfaceDecal(`signboard_text_${i + 1}`, plankMesh, matSignDecal, [0.46 * S, 0.135 * S], {
      face: '+z',
      offsetUV: [dir * 0.035 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: boardGroup
    });
  }

  let lanternHookPos = [-L.armLen, L.armY - 0.04 * S, 0];

  if (hasLantern) {
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.armLen + 0.08 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.5
    ));
    const armMesh = markNamedPart(makeMesh('lantern_support_arm', armGeo, matWoodDark));
    armMesh.position.set(-L.armLen * 0.5, L.armY, 0);
    postGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [-L.postHalfW + 0.015 * S, L.armY - 0.24 * S, 0],
      [-L.armLen * 0.66, L.armY - 0.01 * S, 0],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: postGroup }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14), matIron);
    hookRing.position.set(-L.armLen, L.armY - 0.036 * S, 0);
    postGroup.add(hookRing);

    lanternHookPos = [-L.armLen, L.armY - 0.056 * S, 0];

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', postGroup, lanternHookPos, {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-16, 16], z: [-16, 16] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    }));

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14), matBrass);
    bailRing.rotation.y = Math.PI * 0.5;
    bailRing.position.set(0, -0.022 * S, 0);
    lanternPivot.add(bailRing);

    const capTopY = -0.044 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, capTopY],
      [0.028 * S, capTopY - 0.006 * S],
      [0.034 * S, capTopY - 0.032 * S],
      [L.rLantern * 1.06, capTopY - 0.068 * S],
      [L.rLantern * 1.12, capTopY - 0.082 * S],
      [0, capTopY - 0.082 * S]
    ], 14);
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const glassTopY = capTopY - 0.078 * S;
    const glassBotY = glassTopY - L.lanternH * 0.54;
    const glassGeo = makeLatheProfile([
      [0, glassTopY],
      [L.rLantern * 0.72, glassTopY],
      [L.rLantern * 0.88, (glassTopY + glassBotY) * 0.5],
      [L.rLantern * 0.72, glassBotY],
      [0, glassBotY]
    ], 14);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const rFlame = 0.032 * S;
    const flameGeo = makeSmoothBlob(rFlame, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.75, scaleY: 1.45, scaleZ: 0.75, seed: 5
    });
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(0, (glassTopY + glassBotY) * 0.5 - 0.006 * S, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();

    const tankTopY = glassBotY + 0.006 * S;
    const tankBotY = tankTopY - 0.072 * S;
    const tankGeo = makeLatheProfile([
      [0, tankTopY],
      [L.rLantern * 0.94, tankTopY],
      [L.rLantern * 1.04, (tankTopY + tankBotY) * 0.5],
      [L.rLantern * 0.82, tankBotY],
      [0, tankBotY]
    ], 14);
    const lanternTank = markNamedPart(makeMesh('lantern_fuel_tank', tankGeo, matBrass));
    lanternPivot.add(lanternTank);
    tankGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const cAng = ci * (Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(cAng) * L.rLantern * 0.92;
      const cz = Math.sin(cAng) * L.rLantern * 0.92;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, glassTopY + 0.008 * S, cz],
        [cx, glassBotY - 0.008 * S, cz],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternPivot }
      );
    }
  } else {
    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.4));
    const pegMesh = makeMesh('side_utility_peg', pegGeo, matIron);
    pegMesh.position.set(-(L.postHalfW + 0.042 * S), L.postH * 0.62, 0);
    postGroup.add(pegMesh);
    pegGeo.dispose();
    lanternHookPos = [-(L.postHalfW + 0.088 * S), L.postH * 0.62, 0];
  }

  rivetGeo.dispose();

  addSocket('top_stack', postGroup, [0, L.postH + L.capH + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', postGroup, lanternHookPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('front_entry', postGroup, [0, 0, L.rMound + 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([moundMesh, postMesh, roofMesh], {
    name: 'col_signpost_trunk',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signMeshes.length > 0) {
    addAutoCollider(signMeshes, {
      name: 'col_signboards',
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