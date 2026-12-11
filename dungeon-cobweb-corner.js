// Asset: dungeon_cobweb_corner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 90-degree dungeon stone corner with multi-tier 3D cobwebs, gossamer veil,
// optional stylized spider & egg sacs, rusted iron sconce, and dusty floor relics.

export const meta = {
  id: 'dungeon_cobweb_corner',
  name: 'Dungeon Cobweb Corner',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'corner_dressing', 'ambient_light_accent', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cobweb', 'spider', 'corner', 'stone', 'prop', 'fantasy', 'crypt'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inner floor corner alcove for placing chests, crates, or dungeon loot',
    top_stack: 'Flat top of the stone corner pillar for candles, gargoyles, or small props',
    wall_mount: 'Right inner stone wall face for mounting torches, banners, or wall plaques'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_slate',
      options: ['crypt_slate', 'mossy_catacomb', 'obsidian_lair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.1
    },
    webDensity: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSpiderAndSacs: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Slate Cobweb Corner',
      values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 1.55, webDensity: 4, hasSpiderAndSacs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Abandoned Alcove',
      values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 1.15, webDensity: 2, hasSpiderAndSacs: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overgrown Catacomb Lair',
      values: { colorway: 'mossy_catacomb', accentColor: '', wallHeight: 2.05, webDensity: 5, hasSpiderAndSacs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Obsidian Nest',
      values: { colorway: 'obsidian_lair', accentColor: '#00E5FF', wallHeight: 1.65, webDensity: 4, hasSpiderAndSacs: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Empty Shrine Corner',
      values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', wallHeight: 1.35, webDensity: 3, hasSpiderAndSacs: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'wooden_dungeon_crate',
    'dungeon_skull_pile',
    'hanging_iron_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_slate', 'mossy_catacomb', 'obsidian_lair'], 'crypt_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 1.15, 2.05, 1.55);
  const webDensity = clampInt(options.webDensity, 2, 5, 4);
  const hasSpiderAndSacs = options.hasSpiderAndSacs !== undefined ? Boolean(options.hasSpiderAndSacs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wallHeight, webDensity, hasSpiderAndSacs, nightMode, scale: scaleVal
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
    crypt_slate: {
      stone: '#737B87', stoneDark: '#4F5662', moss: '#4A6E44',
      silk: '#EDEAE0', spider: '#32293A', spiderStripe: '#9B4D6A',
      iron: '#3B424D', glass: '#7FC8D6', glow: '#FF9E2C'
    },
    mossy_catacomb: {
      stone: '#6D7A6E', stoneDark: '#4B574D', moss: '#3F7D43',
      silk: '#E8EBD8', spider: '#2F3B30', spiderStripe: '#C8A24A',
      iron: '#454840', glass: '#8CD4A4', glow: '#7CFF6B'
    },
    obsidian_lair: {
      stone: '#484D5C', stoneDark: '#2E323D', moss: '#424E66',
      silk: '#DCE6F2', spider: '#241F33', spiderStripe: '#3A7BD5',
      iron: '#323744', glass: '#7FA8E6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const wallH = wallHeight * S;
  const wallLen = 1.08 * S;
  const wallT = 0.16 * S;
  const pillarW = wallT + 0.044 * S;
  const floorH = 0.08 * S;
  const copingH = 0.068 * S;
  const zCorner = -0.38 * S;
  const diag = Math.SQRT1_2;
  const L = strictLayout({
    S, wallH, wallLen, wallT, pillarW, floorH, copingH, zCorner, diag,
    webDensity, hasSpiderAndSacs
  });

  const matStone = makeMat('mat_corner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_corner_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matMoss = makeMat('mat_corner_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'bark'
  });
  const matSilk = makeMat('mat_cobweb_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.62, metalness: 0.04,
    aoMode: 'warm'
  });
  const matSpider = makeMat('mat_spider_body', 'organic_skin', {
    color: pal.spider, roughness: 0.42, metalness: 0.06
  });
  const matSpiderStripe = makeMat('mat_spider_stripe', 'secondary_trim', {
    color: pal.spiderStripe, roughness: 0.46, metalness: 0.04
  });
  const matIron = makeMat('mat_corner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_relic_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matGlow = makeMat('mat_corner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_corner_stone) matByName.mat_corner_stone.color.set(p.stone);
    if (matByName.mat_corner_stone_dark) matByName.mat_corner_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_corner_moss) matByName.mat_corner_moss.color.set(p.moss);
    if (matByName.mat_cobweb_silk) matByName.mat_cobweb_silk.color.set(p.silk);
    if (matByName.mat_spider_body) matByName.mat_spider_body.color.set(p.spider);
    if (matByName.mat_spider_stripe) matByName.mat_spider_stripe.color.set(p.spiderStripe);
    if (matByName.mat_corner_iron) matByName.mat_corner_iron.color.set(p.iron);
    if (matByName.mat_relic_glass) matByName.mat_relic_glass.color.set(p.glass);
    if (matByName.mat_corner_glow) {
      matByName.mat_corner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_corner_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_corner_glow, gHex, 1.45);
    }
  });

  // Helper: map wing-local (dist along wall from corner, height y, inset from inner wall face) to world Vec3
  const wallInnerPt = (side, dist, y, inset = 0.015 * S) => {
    const lz = L.wallT * 0.5 - inset;
    if (side === 'l') {
      return [(-dist + lz) * L.diag, y, L.zCorner + (dist + lz) * L.diag];
    }
    return [(dist - lz) * L.diag, y, L.zCorner + (dist + lz) * L.diag];
  };

  // ---- 1. FLOOR CORNER PLINTH & FLAGSTONES ----
  const spanX = (L.wallLen + 0.08 * S) * L.diag;
  const floorPts = [
    [0, -L.zCorner + 0.14 * S],
    [spanX, -(L.zCorner + spanX)],
    [spanX * 0.72, -(L.zCorner + spanX * 1.18)],
    [0, -(L.zCorner + spanX * 1.32)],
    [-spanX * 0.72, -(L.zCorner + spanX * 1.18)],
    [-spanX, -(L.zCorner + spanX)]
  ];
  const floorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(floorPts, L.floorH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const floorMesh = markNamedPart(makeMesh('corner_floor_plinth', floorGeo, matStoneDark));
  floorMesh.position.set(0, L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const flagSpecs = [
    { name: 'floor_flag_center', w: 0.42 * S, d: 0.36 * S, x: 0.02 * S, z: L.zCorner + 0.46 * S, ry: 0.12 },
    { name: 'floor_flag_left', w: 0.32 * S, d: 0.28 * S, x: -0.34 * S, z: L.zCorner + 0.62 * S, ry: -0.25 },
    { name: 'floor_flag_right', w: 0.30 * S, d: 0.26 * S, x: 0.36 * S, z: L.zCorner + 0.58 * S, ry: 0.32 }
  ];
  for (const fs of flagSpecs) {
    const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fs.w, 0.028 * S, fs.d, 0.010 * S, 2, 2.4));
    const fm = makeMesh(fs.name, fGeo, matStone);
    fm.position.set(fs.x, L.floorH + 0.008 * S, fs.z);
    fm.rotation.y = fs.ry;
    animGroup.add(fm);
    fGeo.dispose();
  }

  // ---- 2. CORNER QUOIN PILLAR & TWO 90-DEGREE STONE WALL WINGS ----
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.wallH, L.pillarW, 0.018 * S, 2, 2.4));
  const pillarMesh = markNamedPart(makeMesh('corner_quoin_pillar', pillarGeo, matStoneDark));
  pillarMesh.position.set(0, L.floorH + L.wallH * 0.5 - 0.01 * S, L.zCorner);
  pillarMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.06 * S, L.copingH + 0.014 * S, L.pillarW + 0.06 * S, 0.016 * S, 2, 2.3));
  const pillarCap = markNamedPart(makeMesh('corner_pillar_cap', pillarCapGeo, matStone));
  pillarCap.position.set(0, L.floorH + L.wallH + L.copingH * 0.5 - 0.012 * S, L.zCorner);
  pillarCap.rotation.y = Math.PI * 0.25;
  animGroup.add(pillarCap);
  pillarCapGeo.dispose();

  // Exterior corner iron straps & rivets for back_34 polish
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.024 * S, 0.048 * S, L.pillarW + 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);
  for (const [si, syFrac] of [[1, 0.24], [2, 0.72]]) {
    const strap = makeMesh(`corner_iron_strap_${si}`, strapGeo, matIron);
    strap.position.set(0, L.floorH + L.wallH * syFrac, L.zCorner);
    strap.rotation.y = Math.PI * 0.25;
    animGroup.add(strap);
    for (const rSgn of [-1, 1]) {
      const rv = makeMesh(`corner_strap_rivet_${si}_${rSgn > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      rv.position.set(rSgn * 0.065 * S, L.floorH + L.wallH * syFrac, L.zCorner - L.pillarW * 0.72);
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const buildWallWing = (side) => {
    const sgn = side === 'l' ? -1 : 1;
    const wing = makeGroup(`wall_wing_${side}`);
    wing.position.set(0, 0, L.zCorner);
    wing.rotation.y = side === 'l' ? Math.PI * 0.25 : -Math.PI * 0.25;
    animGroup.add(wing);

    const wGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallLen, L.wallH, L.wallT, 0.018 * S, 2, 2.4));
    const wMesh = markNamedPart(makeMesh(`stone_wall_${side}`, wGeo, matStone));
    wMesh.position.set(sgn * L.wallLen * 0.5, L.floorH + L.wallH * 0.5 - 0.01 * S, 0);
    wing.add(wMesh);
    wGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallLen + 0.03 * S, L.copingH, L.wallT + 0.048 * S, 0.014 * S, 2, 2.35));
    const capMesh = makeMesh(`wall_coping_${side}`, capGeo, matStoneDark);
    capMesh.position.set(sgn * (L.wallLen * 0.5 + 0.01 * S), L.floorH + L.wallH + L.copingH * 0.5 - 0.016 * S, 0);
    wing.add(capMesh);
    capGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallLen + 0.02 * S, 0.09 * S, L.wallT + 0.036 * S, 0.012 * S, 2, 2.4));
    const baseTrim = makeMesh(`wall_base_trim_${side}`, baseTrimGeo, matStoneDark);
    baseTrim.position.set(sgn * L.wallLen * 0.5, L.floorH + 0.035 * S, 0);
    wing.add(baseTrim);
    baseTrimGeo.dispose();

    // Sculpted protruding ashlar masonry stones on both inner (+Z) and back (-Z) faces
    const ashlarRows = [
      { d: 0.28, y: 0.24, w: 0.24, h: 0.15, f: 1 },
      { d: 0.68, y: 0.36, w: 0.26, h: 0.16, f: 1 },
      { d: 0.44, y: 0.68, w: 0.28, h: 0.15, f: 1 },
      { d: 0.84, y: 0.78, w: 0.22, h: 0.14, f: 1 },
      { d: 0.34, y: 0.44, w: 0.26, h: 0.16, f: -1 },
      { d: 0.76, y: 0.64, w: 0.24, h: 0.15, f: -1 }
    ];
    for (const [bi, b] of ashlarRows.entries()) {
      const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(b.w * S, b.h * S, 0.036 * S, 0.010 * S, 1, 2.5));
      const bm = makeMesh(`wall_ashlar_${side}_${bi + 1}`, bGeo, bi % 2 === 0 ? matStoneDark : matStone);
      bm.position.set(sgn * b.d * L.wallLen, L.floorH + b.y * L.wallH, b.f * (L.wallT * 0.5 + 0.006 * S));
      bm.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
      wing.add(bm);
      bGeo.dispose();
    }

    return wMesh;
  };

  const wallLeftMesh = buildWallWing('l');
  const wallRightMesh = buildWallWing('r');

  // Subtle carved dungeon rune/masonry decal on right inner wall
  const matWallDecal = makeCanvasDecal('mat_wall_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(30, 34, 42, 0.55)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 38);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 38);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.02, alphaTest: 0.25, transparent: false });
  mountSurfaceDecal('wall_right_rune_decal', wallRightMesh, matWallDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [0.06 * S, 0.05 * S],
    surfaceOffset: 0.005 * S,
    parent: wallRightMesh.parent
  });

  // ---- 3. WALL-MOUNTED RUSTED IRON SCONCE (Left Inner Wall) ----
  const sconceHost = wallLeftMesh.parent;
  const sconceX = -L.wallLen * 0.64;
  const sconceY = L.floorH + L.wallH * 0.58;
  const sconceZ = L.wallT * 0.5;

  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.095 * S], [0.042 * S, 0.095 * S], [0.052 * S, 0], [0, -0.095 * S], [-0.052 * S, 0]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const backplate = markNamedPart(makeMesh('sconce_backplate', backplateGeo, matIron));
  backplate.position.set(sconceX, sconceY, sconceZ + 0.004 * S);
  sconceHost.add(backplate);
  backplateGeo.dispose();

  makeStrutBetween('sconce_arm', [sconceX, sconceY - 0.02 * S, sconceZ], [sconceX, sconceY + 0.035 * S, sconceZ + 0.14 * S], [0.014 * S, 0.011 * S], matIron, {
    embed: 0.015 * S, radialSeg: 7, parent: sconceHost
  });
  const cupGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.036 * S, 0.025 * S], [0.046 * S, 0.055 * S], [0.034 * S, 0.058 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));
  const cupMesh = makeMesh('sconce_cup', cupGeo, matIron);
  cupMesh.position.set(sconceX, sconceY + 0.025 * S, sconceZ + 0.14 * S);
  sconceHost.add(cupMesh);
  cupGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const sconceCrystal = markNamedPart(makeMesh('sconce_arcane_ember', crystalGeo, matGlow, false));
  sconceCrystal.position.set(sconceX, sconceY + 0.092 * S, sconceZ + 0.14 * S);
  sconceCrystal.scale.set(0.85, 1.35, 0.85);
  sconceHost.add(sconceCrystal);
  crystalGeo.dispose();

  // ---- 4. PRIMARY UPPER CORNER COBWEB (3D Silk Spokes + Catenary Rings + Gossamer Veil) ----
  const webGroup = makeGroup('cobweb_upper_assembly');
  animGroup.add(webGroup);

  const webTopY = L.floorH + L.wallH - 0.06 * S;
  const webBotY = L.floorH + L.wallH * 0.42;
  const webSpan = L.wallLen * 0.84;
  // Slightly asymmetric hub for organic dungeon realism
  const hubPt = [0.035 * S, L.floorH + L.wallH * 0.74, L.zCorner + 0.34 * S];

  const anchorPoints = [
    wallInnerPt('l', webSpan * 0.96, webTopY - 0.02 * S),
    wallInnerPt('l', webSpan * 0.92, webTopY - (webTopY - webBotY) * 0.36),
    wallInnerPt('l', webSpan * 0.72, webBotY + 0.06 * S),
    wallInnerPt('l', webSpan * 0.24, webBotY - 0.05 * S),
    [0, webBotY - 0.10 * S, L.zCorner + L.pillarW * 0.45],
    wallInnerPt('r', webSpan * 0.28, webBotY - 0.04 * S),
    wallInnerPt('r', webSpan * 0.76, webBotY + 0.08 * S),
    wallInnerPt('r', webSpan * 0.94, webTopY - (webTopY - webBotY) * 0.32),
    wallInnerPt('r', webSpan * 0.96, webTopY - 0.01 * S)
  ];

  const spokeCount = L.webDensity >= 4 ? 9 : 7;
  const activeAnchors = spokeCount === 9
    ? anchorPoints
    : [anchorPoints[0], anchorPoints[1], anchorPoints[2], anchorPoints[4], anchorPoints[6], anchorPoints[7], anchorPoints[8]];

  const rSpoke = 0.0055 * S;
  const evalSpokePt = (anchor, t, sag = 0.025 * S) => [
    hubPt[0] + (anchor[0] - hubPt[0]) * t,
    hubPt[1] + (anchor[1] - hubPt[1]) * t - Math.sin(t * Math.PI) * sag,
    hubPt[2] + (anchor[2] - hubPt[2]) * t
  ];

  for (const [si, anchor] of activeAnchors.entries()) {
    const pts = [
      hubPt,
      evalSpokePt(anchor, 0.35, 0.018 * S),
      evalSpokePt(anchor, 0.72, 0.024 * S),
      anchor
    ];
    const spokeGeo = makeTaperedTube(pts, [rSpoke * 1.15, rSpoke * 0.9, rSpoke * 0.85, rSpoke * 1.3], {
      tubularSeg: lodSeg(8, 5), radialSeg: lodSeg(6, 5)
    });
    const spokeMesh = makeMesh(`cobweb_spoke_${si + 1}`, spokeGeo, matSilk, false);
    webGroup.add(spokeMesh);
    spokeGeo.dispose();
  }

  // Concentric drooping catenary spiral rings
  const ringCount = L.webDensity;
  const rRing = 0.0042 * S;
  for (let ri = 0; ri < ringCount; ri++) {
    const frac = 0.24 + (ri / Math.max(1, ringCount - 1)) * 0.62;
    const ringPts = [];
    for (let si = 0; si < activeAnchors.length; si++) {
      const pA = evalSpokePt(activeAnchors[si], frac, 0.02 * S);
      ringPts.push(pA);
      if (si < activeAnchors.length - 1) {
        const pB = evalSpokePt(activeAnchors[si + 1], frac, 0.02 * S);
        const sagDrop = (0.022 + ri * 0.010) * S;
        ringPts.push([
          (pA[0] + pB[0]) * 0.5,
          (pA[1] + pB[1]) * 0.5 - sagDrop,
          (pA[2] + pB[2]) * 0.5
        ]);
      }
    }
    const ringGeo = makeTaperedTube(ringPts, rRing, {
      tubularSeg: lodSeg(activeAnchors.length * 4, 14), radialSeg: 5
    });
    const ringMesh = markNamedPart(makeMesh(`cobweb_ring_${ri + 1}`, ringGeo, matSilk, false));
    webGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Gossamer translucent radial cobweb veil sheet (RGBA alphaTest MASK)
  const matWebVeil = makeCanvasDecal('mat_cobweb_veil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.44;
    const rad = w * 0.46;
    ctx2d.strokeStyle = 'rgba(238, 236, 226, 0.88)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.stroke();
    }
    for (let r = 1; r <= 5; r++) {
      const rr = (r / 5) * rad * 0.92;
      ctx2d.lineWidth = r === 5 ? 3.5 : 2.2;
      ctx2d.beginPath();
      for (let i = 0; i <= 10; i++) {
        const a0 = (i / 10) * Math.PI * 2;
        const a1 = ((i + 0.5) / 10) * Math.PI * 2;
        const x0 = cx + Math.cos(a0) * rr;
        const y0 = cy + Math.sin(a0) * rr;
        if (i === 0) ctx2d.moveTo(x0, y0);
        else {
          const xm = cx + Math.cos(a1) * rr * 0.86;
          const ym = cy + Math.sin(a1) * rr * 0.86;
          ctx2d.quadraticCurveTo(xm, ym, x0, y0);
        }
      }
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.65, metalness: 0.0,
    alphaTest: 0.35, transparent: false, doubleSide: true
  });

  const veilW = webSpan * 1.18;
  const veilH = (webTopY - webBotY) * 0.96;
  const veilGeo = makeSubdividedSheet(veilW, veilH, 0.002 * S, {
    segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.48, curveZ: 0.08 * S, centered: true
  });
  const veilMesh = markNamedPart(makeMesh('cobweb_gossamer_veil', veilGeo, matWebVeil, false));
  veilMesh.receiveShadow = false;
  veilMesh.position.set(0, (webTopY + webBotY) * 0.52, L.zCorner + 0.42 * S);
  veilMesh.rotation.x = 0.24;
  webGroup.add(veilMesh);
  veilGeo.dispose();

  // ---- 5. SECONDARY LOWER CORNER WEB & HANGING SILK SWAGS ----
  const lowHub = [-0.04 * S, L.floorH + 0.34 * S, L.zCorner + 0.28 * S];
  const lowAnchors = [
    wallInnerPt('l', L.wallLen * 0.56, L.floorH + 0.52 * S),
    wallInnerPt('l', L.wallLen * 0.48, L.floorH + 0.14 * S),
    wallInnerPt('r', L.wallLen * 0.42, L.floorH + 0.16 * S),
    wallInnerPt('r', L.wallLen * 0.52, L.floorH + 0.48 * S)
  ];
  for (const [li, la] of lowAnchors.entries()) {
    const lGeo = makeTaperedTube([lowHub, [
      (lowHub[0] + la[0]) * 0.5, (lowHub[1] + la[1]) * 0.5 - 0.015 * S, (lowHub[2] + la[2]) * 0.5
    ], la], rSpoke * 0.85, { tubularSeg: 6, radialSeg: 5 });
    const lm = makeMesh(`cobweb_lower_spoke_${li + 1}`, lGeo, matSilk, false);
    webGroup.add(lm);
    lGeo.dispose();
  }
  const lowRingPts = lowAnchors.map((la) => [
    lowHub[0] + (la[0] - lowHub[0]) * 0.58,
    lowHub[1] + (la[1] - lowHub[1]) * 0.58 - 0.018 * S,
    lowHub[2] + (la[2] - lowHub[2]) * 0.58
  ]);
  const lowRingGeo = makeTaperedTube(lowRingPts, rRing * 0.9, { tubularSeg: 12, radialSeg: 5 });
  const lowRing = makeMesh('cobweb_lower_ring', lowRingGeo, matSilk, false);
  webGroup.add(lowRing);
  lowRingGeo.dispose();

  // Hanging silk swag connecting upper left coping down to the sconce
  const swagLeftA = wallInnerPt('l', L.wallLen * 0.26, webTopY);
  const swagLeftB = wallInnerPt('l', L.wallLen * 0.86, webTopY - 0.06 * S);
  const swagGeo = makeTaperedTube([
    swagLeftA,
    [(swagLeftA[0] + swagLeftB[0]) * 0.5, webTopY - 0.22 * S, (swagLeftA[2] + swagLeftB[2]) * 0.5 + 0.04 * S],
    swagLeftB
  ], [rSpoke * 1.1, rSpoke * 0.8, rSpoke * 1.1], { tubularSeg: 8, radialSeg: 5 });
  const swagMesh = makeMesh('cobweb_hanging_swag', swagGeo, matSilk, false);
  webGroup.add(swagMesh);
  swagGeo.dispose();

  // Subtle glowing dewdrop/spore beads along upper web (localized emissive <= 10%)
  const rDew = 0.011 * S;
  const dewGeo = new THREE.SphereGeometry(rDew, 8, 6);
  const dewCoords = [
    evalSpokePt(activeAnchors[1], 0.55, 0.02 * S),
    evalSpokePt(activeAnchors[activeAnchors.length - 2], 0.48, 0.02 * S),
    evalSpokePt(activeAnchors[0], 0.72, 0.02 * S)
  ];
  for (const [di, dp] of dewCoords.entries()) {
    const dew = makeMesh(`cobweb_dew_bead_${di + 1}`, dewGeo, matGlow, false);
    dew.position.set(dp[0], dp[1], dp[2]);
    webGroup.add(dew);
  }
  dewGeo.dispose();

  // ---- 6. OPTIONAL STYLIZED DUNGEON SPIDER & HANGING EGG SACS ----
  if (L.hasSpiderAndSacs) {
    const spiderGroup = makeGroup('dungeon_spider');
    spiderGroup.position.set(hubPt[0] + 0.04 * S, hubPt[1] - 0.03 * S, hubPt[2] + 0.032 * S);
    spiderGroup.rotation.set(0.55, -0.22, 0.18);
    animGroup.add(spiderGroup);

    const rSpiderAbd = 0.068 * S;
    const abdGeo = makeSmoothBlob(rSpiderAbd, {
      wSeg: 12, hSeg: 9, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.18, seed: 11
    });
    const abdMesh = markNamedPart(makeMesh('spider_abdomen', abdGeo, matSpider));
    abdMesh.position.set(0, 0.012 * S, -0.048 * S);
    spiderGroup.add(abdMesh);
    abdGeo.dispose();

    const stripeGeo = makeSmoothBlob(rSpiderAbd * 0.56, {
      wSeg: 10, hSeg: 7, amp: 0.03, freq: 2.0, scaleX: 0.95, scaleY: 0.42, scaleZ: 1.15, seed: 12
    });
    const stripeMesh = makeMesh('spider_abdomen_mark', stripeGeo, matSpiderStripe);
    stripeMesh.position.set(0, 0.056 * S, -0.052 * S);
    spiderGroup.add(stripeMesh);
    stripeGeo.dispose();

    const thoraxGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.5, scaleX: 0.96, scaleY: 0.85, scaleZ: 1.05, seed: 13
    });
    const thoraxMesh = markNamedPart(makeMesh('spider_thorax', thoraxGeo, matSpider));
    thoraxMesh.position.set(0, 0, 0.042 * S);
    spiderGroup.add(thoraxMesh);
    thoraxGeo.dispose();

    // 4 glossy glowing eyes
    const eyeBigGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const eyeSmallGeo = new THREE.SphereGeometry(0.008 * S, 7, 5);
    for (const sx of [-1, 1]) {
      const eBig = makeMesh(`spider_eye_main_${sx > 0 ? 'l' : 'r'}`, eyeBigGeo, matGlow, false);
      eBig.position.set(sx * 0.016 * S, 0.010 * S, 0.082 * S);
      spiderGroup.add(eBig);
      const eSmall = makeMesh(`spider_eye_side_${sx > 0 ? 'l' : 'r'}`, eyeSmallGeo, matGlow, false);
      eSmall.position.set(sx * 0.032 * S, 0.012 * S, 0.072 * S);
      spiderGroup.add(eSmall);
    }
    eyeBigGeo.dispose();
    eyeSmallGeo.dispose();

    // 8 articulated bent spider legs embedded into thorax and gripping web
    const legSpecs = [
      { zOff: 0.052, spreadZ: 0.095, reachX: 0.145, liftY: 0.055 },
      { zOff: 0.036, spreadZ: 0.035, reachX: 0.165, liftY: 0.062 },
      { zOff: 0.020, spreadZ: -0.032, reachX: 0.160, liftY: 0.058 },
      { zOff: 0.004, spreadZ: -0.098, reachX: 0.140, liftY: 0.048 }
    ];
    for (const sx of [-1, 1]) {
      for (const [li, ls] of legSpecs.entries()) {
        const legPts = [
          [sx * 0.024 * S, -0.004 * S, ls.zOff * S],
          [sx * ls.reachX * 0.56 * S, ls.liftY * S, (ls.zOff + ls.spreadZ * 0.45) * S],
          [sx * ls.reachX * S, -0.036 * S, (ls.zOff + ls.spreadZ) * S]
        ];
        const legGeo = makeTaperedTube(legPts, [0.011 * S, 0.009 * S, 0.005 * S], {
          tubularSeg: 7, radialSeg: 5
        });
        const legMesh = makeMesh(`spider_leg_${sx > 0 ? 'l' : 'r'}_${li + 1}`, legGeo, matSpider);
        spiderGroup.add(legMesh);
        legGeo.dispose();
      }
    }

    // Two hanging silk egg sacs anchored cleanly to upper right wall & web
    const sacConfigs = [
      { idx: 1, top: wallInnerPt('r', L.wallLen * 0.58, webTopY - 0.02 * S, 0.012 * S), drop: 0.24 * S, r: 0.046 * S },
      { idx: 2, top: wallInnerPt('r', L.wallLen * 0.72, webTopY - 0.04 * S, 0.012 * S), drop: 0.16 * S, r: 0.034 * S }
    ];
    for (const sc of sacConfigs) {
      const bot = [sc.top[0], sc.top[1] - sc.drop, sc.top[2] + 0.04 * S];
      makeStrutBetween(`egg_sac_cord_${sc.idx}`, sc.top, bot, [0.0045 * S, 0.0045 * S], matSilk, {
        embed: 0.012 * S, radialSeg: 5, shadow: false, parent: webGroup
      });
      const sacGeo = makeSmoothBlob(sc.r, {
        wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 0.86, scaleY: 1.32, scaleZ: 0.86, seed: 20 + sc.idx
      });
      const sacMesh = markNamedPart(makeMesh(`cobweb_egg_sac_${sc.idx}`, sacGeo, matSilk));
      sacMesh.position.set(bot[0], bot[1] - sc.r * 0.85, bot[2]);
      webGroup.add(sacMesh);
      sacGeo.dispose();
    }
  }

  // ---- 7. FLOOR CORNER RELICS, DUSTY BOTTLE & MOSS CLUSTERS ----
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.064 * S, 0.03 * S], [0.060 * S, 0.10 * S],
    [0.024 * S, 0.145 * S], [0.022 * S, 0.185 * S], [0.028 * S, 0.195 * S], [0, 0.195 * S]
  ], lodSeg(12, 8));
  const bottleMesh = markNamedPart(makeMesh('corner_dusty_bottle', bottleGeo, matGlass));
  bottleMesh.position.set(-0.22 * S, L.floorH - 0.004 * S, L.zCorner + 0.42 * S);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]
  ], 8);
  const corkMesh = makeMesh('corner_bottle_cork', corkGeo, matStoneDark);
  corkMesh.position.set(-0.22 * S, L.floorH + 0.184 * S, L.zCorner + 0.42 * S);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const mossClusters = [
    { name: 'corner_moss_base_1', x: 0.02 * S, y: L.floorH + 0.02 * S, z: L.zCorner + 0.18 * S, rx: 0.12, ry: 0.055, rz: 0.10, seed: 31 },
    { name: 'corner_moss_base_2', x: 0.34 * S, y: L.floorH + 0.018 * S, z: L.zCorner + 0.44 * S, rx: 0.09, ry: 0.042, rz: 0.08, seed: 32 },
    { name: 'corner_moss_top_1', x: -0.28 * S, y: L.floorH + L.wallH + L.copingH - 0.01 * S, z: L.zCorner + 0.28 * S, rx: 0.085, ry: 0.035, rz: 0.075, seed: 33 }
  ];
  for (const mc of mossClusters) {
    const mGeo = makeSmoothBlob(1.0 * S, {
      wSeg: 9, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: mc.rx, scaleY: mc.ry, scaleZ: mc.rz, seed: mc.seed
    });
    const mm = makeMesh(mc.name, mGeo, matMoss);
    mm.position.set(mc.x, mc.y, mc.z);
    animGroup.add(mm);
    mGeo.dispose();
  }

  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.062 * S, 0)));
  for (const [ri, rx, rz, rs] of [[1, 0.16, 0.34, 1.0], [2, 0.25, 0.38, 0.72]]) {
    const rMesh = makeMesh(`corner_rubble_${ri}`, rubbleGeo, matStone);
    rMesh.position.set(rx * S, L.floorH + 0.026 * S * rs, L.zCorner + rz * S);
    rMesh.scale.set(rs * 1.15, rs * 0.65, rs * 0.95);
    rMesh.rotation.set(0.2 * ri, 0.8 * ri, 0.15 * ri);
    animGroup.add(rMesh);
  }
  rubbleGeo.dispose();

  // ---- 8. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('interior_socket', animGroup, [0, L.floorH + 0.01 * S, L.zCorner + 0.48 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.floorH + L.wallH + L.copingH, L.zCorner], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const wallMountPt = wallInnerPt('r', L.wallLen * 0.54, L.floorH + L.wallH * 0.56, 0);
  addSocket('wall_mount', animGroup, wallMountPt, [0, -Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_wall_left',
    type: 'box',
    parentNode: animGroup,
    center: [(-L.wallLen * 0.5) * L.diag, L.floorH + L.wallH * 0.5, L.zCorner + (L.wallLen * 0.5) * L.diag],
    rot: [0, Math.PI * 0.25, 0],
    halfExtents: [L.wallLen * 0.52, L.wallH * 0.52, L.wallT * 0.6],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_wall_right',
    type: 'box',
    parentNode: animGroup,
    center: [(L.wallLen * 0.5) * L.diag, L.floorH + L.wallH * 0.5, L.zCorner + (L.wallLen * 0.5) * L.diag],
    rot: [0, -Math.PI * 0.25, 0],
    halfExtents: [L.wallLen * 0.52, L.wallH * 0.52, L.wallT * 0.6],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_floor_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.floorH * 0.5, L.zCorner + spanX * 0.65],
    halfExtents: [spanX * 0.85, L.floorH * 0.55, spanX * 0.68],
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