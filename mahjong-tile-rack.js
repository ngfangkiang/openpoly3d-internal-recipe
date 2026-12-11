// Asset: mahjong_tile_rack | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'mahjong_tile_rack',
  name: 'Mahjong Tile Rack',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'customizable_colorway'],
  sceneTags: ['mahjong', 'boardgame', 'tile', 'rack', 'tabletop', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the center of the mahjong rack',
    slot_1: 'Front felt tray slot for placing drawn tiles, dice, or wind markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_rosewood',
      options: ['imperial_rosewood', 'jade_bamboo', 'midnight_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileCount: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 6,
      max: 13,
      step: 1
    },
    hasPusherAndChips: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Rosewood Set',
      values: { colorway: 'imperial_rosewood', accentColor: '', tileCount: 10, hasPusherAndChips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Bamboo Rack',
      values: { colorway: 'jade_bamboo', accentColor: '', tileCount: 6, hasPusherAndChips: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament Hand',
      values: { colorway: 'midnight_lacquer', accentColor: '', tileCount: 13, hasPusherAndChips: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Parlor Night Glow',
      values: { colorway: 'midnight_lacquer', accentColor: '#00E5FF', tileCount: 11, hasPusherAndChips: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Jade Rack',
      values: { colorway: 'jade_bamboo', accentColor: '#FF9E2C', tileCount: 8, hasPusherAndChips: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'mahjong_wind_compass',
    'lacquer_tile_case',
    'jade_scoring_sticks_bundle',
    'ivory_mahjong_dice_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_rosewood', 'jade_bamboo', 'midnight_lacquer'], 'imperial_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileCount = clampInt(options.tileCount, 6, 13, 10);
  const hasPusherAndChips = options.hasPusherAndChips !== undefined ? Boolean(options.hasPusherAndChips) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tileCount, hasPusherAndChips, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    imperial_rosewood: {
      wood: '#7A3E2A', felt: '#23593D', brass: '#D4A24C',
      ivory: '#FBF4E4', tileBack: '#2E7D52', rubber: '#2C3038', gem: '#FF9E2C'
    },
    jade_bamboo: {
      wood: '#B08448', felt: '#1F5C48', brass: '#C89B42',
      ivory: '#FFF8EB', tileBack: '#399668', rubber: '#3A352E', gem: '#3FB950'
    },
    midnight_lacquer: {
      wood: '#2C2F3A', felt: '#7C2434', brass: '#E0B45A',
      ivory: '#F5EFE2', tileBack: '#B83244', rubber: '#1C1F26', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
  const gemHex = resolveHex(accentColor, pal.gem);

  const tileW = 0.030 * S;
  const tileH = 0.042 * S;
  const tileFaceD = 0.014 * S;
  const tileBackD = 0.009 * S;
  const tileTotalD = tileFaceD + tileBackD;
  const tileGap = 0.0022 * S;
  const tileRowW = tileCount * tileW + (tileCount - 1) * tileGap;

  const rackW = Math.max(0.32 * S, tileRowW + (hasPusherAndChips ? 0.118 : 0.068) * S);
  const halfD = 0.056 * S;
  const footH = 0.009 * S;
  const baseThick = 0.018 * S;
  const bedY = footH + baseThick;
  const frontLipH = 0.027 * S;
  const backWallH = 0.058 * S;
  const tileRowCenterX = hasPusherAndChips ? -0.024 * S : 0;
  const rChip = 0.015 * S;
  const rPeg = 0.0036 * S;
  const rFoot = 0.011 * S;
  const rRiv = 0.0042 * S;

  const L = strictLayout({
    S, tileCount, hasPusherAndChips,
    tileW, tileH, tileFaceD, tileBackD, tileTotalD, tileGap, tileRowW,
    rackW, halfD, footH, baseThick, bedY, frontLipH, backWallH, tileRowCenterX,
    rChip, rPeg, rFoot, rRiv
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matFelt = makeMat('mat_rack_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIvory = makeMat('mat_tile_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.34, metalness: 0.02, clearcoat: 0.30, clearcoatRoughness: 0.24
  });
  const matTileBack = makeMat('mat_tile_back', 'secondary_trim', {
    color: pal.tileBack, roughness: 0.20, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matRubber = makeMat('mat_rack_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.84, metalness: 0.0, microKind: 'rubber'
  });
  const matChipRed = makeMat('mat_chip_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.32, metalness: 0.04
  });
  const matChipBlue = makeMat('mat_chip_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.32, metalness: 0.04
  });
  const matGem = makeMat('mat_rack_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_felt) matByName.mat_rack_felt.color.set(p.felt);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_tile_ivory) matByName.mat_tile_ivory.color.set(p.ivory);
    if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(p.tileBack);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_gem) {
      matByName.mat_rack_gem.color.set(gHex);
      setDayEmissive(matByName.mat_rack_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_gem, gHex, 1.35);
    }
  });

  // Procedural Mahjong tile face decals (4 iconic faces)
  const makeTileDecal = (name, drawInner) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(138, 108, 66, 0.45)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    drawInner(ctx2d, w, h);
  }, { width: 128, height: 192, roughness: 0.30, metalness: 0.04 });

  const decalZhong = makeTileDecal('mat_tile_decal_zhong', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C62828';
    ctx2d.font = 'bold 96px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('中', w * 0.5, h * 0.52, w - 36);
  });

  const decalFa = makeTileDecal('mat_tile_decal_fa', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E7A44';
    ctx2d.font = 'bold 90px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('發', w * 0.5, h * 0.52, w - 36);
  });

  const decalTong = makeTileDecal('mat_tile_decal_tong', (ctx2d, w, h) => {
    const dots = [
      [w * 0.34, h * 0.28, '#1E7A44'],
      [w * 0.66, h * 0.28, '#1E7A44'],
      [w * 0.50, h * 0.50, '#C62828'],
      [w * 0.34, h * 0.72, '#1D4E89'],
      [w * 0.66, h * 0.72, '#1D4E89']
    ];
    for (const [cx, cy, col] of dots) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 17, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF8EB';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  });

  const decalWan = makeTileDecal('mat_tile_decal_wan', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D4E89';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('八', w * 0.5, h * 0.32, w - 40);
    ctx2d.fillStyle = '#C62828';
    ctx2d.font = 'bold 68px serif';
    ctx2d.fillText('萬', w * 0.5, h * 0.68, w - 40);
  });

  const tileDecals = [decalZhong, decalTong, decalWan, decalFa];

  // Primary Massing: Extruded Wooden Rack Profile (u = Z, v = Y, extruded along X)
  const rackProfile = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD, L.footH + L.frontLipH],
    [L.halfD - 0.013 * S, L.footH + L.frontLipH],
    [L.halfD - 0.017 * S, L.bedY],
    [-L.halfD + 0.025 * S, L.bedY],
    [-L.halfD + 0.015 * S, L.footH + L.backWallH],
    [-L.halfD, L.footH + L.backWallH]
  ];
  const rackBodyGeo = makeBeveledExtrude(rackProfile, L.rackW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
  });
  const rackBody = markNamedPart(makeMesh('rack_body', rackBodyGeo, matWood));
  animGroup.add(rackBody);
  rackBodyGeo.dispose();

  // Recessed Felt Trough Liner (stepped proud of bedY by +0.002 * S, inset in X)
  const feltD = (L.halfD - 0.019 * S) - (-L.halfD + 0.027 * S);
  const feltCenterZ = ((L.halfD - 0.019 * S) + (-L.halfD + 0.027 * S)) * 0.5;
  const feltGeo = makeRoundedBox(L.rackW - 0.016 * S, 0.004 * S, feltD, 0.0015 * S, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('rack_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.bedY + 0.002 * S, feltCenterZ);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Secondary Hardware: Brass End-Caps, Corner Feet, Rivets, Front Crest & Back Nameplate
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.halfD - 0.004 * S, L.footH - 0.001 * S],
    [L.halfD + 0.004 * S, L.footH - 0.001 * S],
    [L.halfD + 0.004 * S, L.footH + L.frontLipH + 0.004 * S],
    [-L.halfD - 0.004 * S, L.footH + L.backWallH + 0.004 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.80, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
  ], lodSeg(12, 8));
  const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`rack_endcap_${tag}`, endCapGeo, matBrass));
    cap.position.set(sx * (L.rackW * 0.5 + 0.005 * S), 0, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rack_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.024 * S), 0, sz * (L.halfD - 0.018 * S));
      animGroup.add(foot);

      const riv = makeMesh(`rack_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      riv.position.set(
        sx * (L.rackW * 0.5 + 0.013 * S),
        L.footH + (sz > 0 ? L.frontLipH * 0.55 : L.backWallH * 0.65),
        sz * (L.halfD - 0.012 * S)
      );
      animGroup.add(riv);
    }
  }
  endCapGeo.dispose();
  footGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Crest + Focal Gem Accent
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const crestMesh = markNamedPart(makeMesh('rack_front_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.footH + L.frontLipH * 0.5, L.halfD + 0.004 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const frontGem = markNamedPart(makeMesh('rack_crest_gem', gemGeo, matGem, false));
  frontGem.position.set(0, L.footH + L.frontLipH * 0.5, L.halfD + 0.009 * S);
  frontGem.scale.set(1.2, 0.9, 0.65);
  animGroup.add(frontGem);
  gemGeo.dispose();

  // Back-3/4 Polish: Rear Brass Nameplate + Engraved Decal
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const backPlaque = markNamedPart(makeMesh('rack_back_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, L.footH + L.backWallH * 0.54, -L.halfD - 0.004 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const plaqueDecalMat = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6D37A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('雀 聖 · MAHJONG', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rack_back_plaque_decal', backPlaque, plaqueDecalMat, [0.094 * S, 0.020 * S], {
    face: '-z', surfaceOffset: 0.002 * S, parent: animGroup
  });

  // Hero Row of Two-Tone Mahjong Tiles
  const tileFaceGeo = makeRoundedBox(L.tileW, L.tileH, L.tileFaceD, 0.0032 * S, 1, 2.35);
  const tileBackGeo = makeRoundedBox(L.tileW * 0.985, L.tileH * 0.985, L.tileBackD, 0.0030 * S, 1, 2.35);
  const tileTiltX = -0.22;
  const tileCenterY = L.bedY + 0.003 * S + L.tileH * 0.5 * Math.cos(-tileTiltX) + L.tileTotalD * 0.5 * Math.sin(-tileTiltX);
  const tileCenterZ = -0.020 * S;
  const rowStartX = L.tileRowCenterX - L.tileRowW * 0.5 + L.tileW * 0.5;

  for (let i = 0; i < L.tileCount; i++) {
    const tx = rowStartX + i * (L.tileW + L.tileGap);
    const microYaw = (rand() - 0.5) * 0.032;
    const microRoll = (rand() - 0.5) * 0.018;

    const tileHolder = new THREE.Group();
    tileHolder.name = `mahjong_tile_group_${i + 1}`;
    tileHolder.position.set(tx, tileCenterY, tileCenterZ);
    tileHolder.rotation.set(tileTiltX, microYaw, microRoll);
    animGroup.add(tileHolder);

    const faceMesh = makeMesh(`mahjong_tile_face_${i + 1}`, tileFaceGeo, matIvory);
    faceMesh.position.set(0, 0, L.tileBackD * 0.5);
    tileHolder.add(faceMesh);

    const backMesh = makeMesh(`mahjong_tile_back_${i + 1}`, tileBackGeo, matTileBack);
    backMesh.position.set(0, 0, -L.tileFaceD * 0.5 + 0.0008 * S);
    tileHolder.add(backMesh);

    const decalMat = tileDecals[i % tileDecals.length];
    mountSurfaceDecal(`mahjong_tile_decal_${i + 1}`, faceMesh, decalMat, [L.tileW * 0.80, L.tileH * 0.80], {
      face: '+z', surfaceOffset: 0.0018 * S, parent: tileHolder
    });
  }
  tileFaceGeo.dispose();
  tileBackGeo.dispose();

  // Structure Knob: Articulated Brass Pusher Arm + Scoring Chip Peg + Mini Dice
  if (L.hasPusherAndChips) {
    const hingeX = -L.rackW * 0.5 - 0.006 * S;
    const hingeY = L.footH + L.backWallH * 0.62;
    const hingeZ = -L.halfD - 0.010 * S;

    const knuckleGeo = makeLatheProfile([
      [0, -0.012 * S], [0.0075 * S, -0.012 * S], [0.0085 * S, 0],
      [0.0075 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(10, 8));
    const knuckle = markNamedPart(makeMesh('pusher_hinge_knuckle', knuckleGeo, matBrass));
    knuckle.position.set(hingeX, hingeY, hingeZ);
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const pusherPivot = markNamedPart(mountPivotAtLocal('pusher_pivot', animGroup, [hingeX, hingeY, hingeZ], {
      role: 'pusher_arm_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 120] },
      defaultOpenRatio: 0.15
    }));
    const pusherOffset = makeOffsetGroup(pusherPivot, 'pusher_swing_offset', { rot: [0, 0.16, 0] });

    const armLen = L.rackW * 0.82;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
    const armMesh = markNamedPart(makeMesh('pusher_arm_bar', armGeo, matBrass));
    armMesh.position.set(armLen * 0.5, 0, -0.004 * S);
    pusherOffset.add(armMesh);
    armGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, -0.009 * S], [0.008 * S, -0.009 * S], [0.011 * S, 0],
      [0.008 * S, 0.009 * S], [0, 0.009 * S]
    ], lodSeg(12, 8));
    const knobMesh = makeMesh('pusher_arm_knob', knobGeo, matWood);
    knobMesh.position.set(armLen + 0.004 * S, 0, -0.004 * S);
    pusherOffset.add(knobMesh);
    knobGeo.dispose();

    const knobGem = makeMesh('pusher_knob_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.005 * S, 0))), matGem, false);
    knobGem.position.set(armLen + 0.004 * S, 0.011 * S, -0.004 * S);
    pusherOffset.add(knobGem);

    // Brass Scoring Chip Peg + 4 Stacked Chips on Right End
    const pegX = L.rackW * 0.5 - 0.036 * S;
    const pegZ = -0.008 * S;
    const pegGeo = makeLatheProfile([
      [0, 0], [L.rPeg * 2.2, 0], [L.rPeg * 2.2, 0.004 * S],
      [L.rPeg, 0.006 * S], [L.rPeg, 0.036 * S], [L.rPeg * 1.6, 0.041 * S], [0, 0.043 * S]
    ], lodSeg(12, 8));
    const pegMesh = markNamedPart(makeMesh('rack_chip_peg', pegGeo, matBrass));
    pegMesh.position.set(pegX, L.bedY + 0.002 * S, pegZ);
    animGroup.add(pegMesh);
    pegGeo.dispose();

    const chipH = 0.0055 * S;
    const chipGeo = makeLatheProfile([
      [L.rPeg * 1.15, 0], [L.rChip, 0], [L.rChip, chipH], [L.rPeg * 1.15, chipH]
    ], lodSeg(14, 10));
    const chipMats = [matChipRed, matChipBlue, matChipRed, matBrass];
    for (let c = 0; c < 4; c++) {
      const chip = makeMesh(`scoring_chip_${c + 1}`, chipGeo, chipMats[c]);
      chip.position.set(pegX, L.bedY + 0.006 * S + c * (chipH + 0.0008 * S), pegZ);
      animGroup.add(chip);
    }
    chipGeo.dispose();

    // Pair of Mini Mahjong Dice in Front-Right Felt Zone
    const dieSize = 0.014 * S;
    const dieGeo = makeRoundedBox(dieSize, dieSize, dieSize, 0.0025 * S, 1, 2.5);
    const diePositions = [
      [pegX - 0.010 * S, L.bedY + 0.004 * S + dieSize * 0.5, 0.022 * S, 0.28],
      [pegX + 0.012 * S, L.bedY + 0.004 * S + dieSize * 0.5, 0.018 * S, -0.45]
    ];
    for (const [idx, [dx, dy, dz, dyaw]] of diePositions.entries()) {
      const die = makeMesh(`mahjong_die_${idx + 1}`, dieGeo, matIvory);
      die.position.set(dx, dy, dz);
      die.rotation.y = dyaw;
      animGroup.add(die);
    }
    dieGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.backWallH * 0.6, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', animGroup, [0, L.bedY + 0.004 * S, 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_mahjong_rack',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}