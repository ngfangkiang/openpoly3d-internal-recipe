// Asset: giant_plastic_brick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_plastic_brick',
  name: 'Giant Plastic Brick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'plastic', 'brick', 'block', 'minigame', 'arcade', 'obstacle', 'playroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center stud deck for stacking additional bricks, trophies, or small props',
    slot_1: 'Left upper stud cluster for offset prop or pickup placement',
    slot_2: 'Right upper stud cluster for offset prop or pickup placement',
    wall_mount: 'Front wall center anchor for status badges or minigame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'cobalt_arcade', 'sunburst_yellow', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    studCols: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSideSockets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccentTile: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 2x4 Toy Brick',
      values: { colorway: 'crimson_classic', accentColor: '', studCols: 4, hasSideSockets: true, hasAccentTile: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2x2 Cube Brick',
      values: { colorway: 'sunburst_yellow', accentColor: '', studCols: 2, hasSideSockets: false, hasAccentTile: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega 2x6 Arena Beam',
      values: { colorway: 'cobalt_arcade', accentColor: '', studCols: 6, hasSideSockets: true, hasAccentTile: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Brick',
      values: { colorway: 'cobalt_arcade', accentColor: '#00E5FF', studCols: 4, hasSideSockets: true, hasAccentTile: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel 2x3 Tile Block',
      values: { colorway: 'mint_pastel', accentColor: '#FF9E2C', studCols: 3, hasSideSockets: false, hasAccentTile: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_plastic_arch_brick',
    'oversized_foam_dice',
    'arcade_bumper_peg',
    'toy_block_ramp_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'cobalt_arcade', 'sunburst_yellow', 'mint_pastel'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const studCols = clampInt(options.studCols, 2, 6, 4);
  const hasSideSockets = options.hasSideSockets !== undefined ? Boolean(options.hasSideSockets) : true;
  const hasAccentTile = options.hasAccentTile !== undefined ? Boolean(options.hasAccentTile) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, studCols, hasSideSockets, hasAccentTile, nightMode, scale: scaleVal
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
    crimson_classic: { body: '#D9383A', trim: '#FFF6E5', tile: '#F5C43D', rubber: '#323842', metal: '#B8C4D0', glow: '#FF9E2C' },
    cobalt_arcade:   { body: '#2F6FD6', trim: '#EEF5FB', tile: '#FF5E5B', rubber: '#2B313C', metal: '#C2CDD8', glow: '#00E5FF' },
    sunburst_yellow: { body: '#F2B830', trim: '#FFF8E6', tile: '#2F6FD6', rubber: '#3A3F4A', metal: '#B8C4D0', glow: '#FF3B6B' },
    mint_pastel:     { body: '#49B88E', trim: '#FFF6E5', tile: '#FF7B89', rubber: '#3C434F', metal: '#C4CFD9', glow: '#FFE066' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const studRows = 2;
  const studPitch = 0.36 * S;
  const brickW = studCols * studPitch;
  const brickD = studRows * studPitch;
  const brickH = 0.46 * S;
  const wallThick = 0.052 * S;
  const recessDepth = brickH * 0.68;
  const bevel = 0.018 * S;
  const rStud = 0.112 * S;
  const studH = 0.088 * S;
  const rClutch = 0.095 * S;
  const rPin = 0.076 * S;
  const rLed = 0.014 * S;
  const tileH = studH + 0.022 * S;
  const tileW = studPitch - 0.020 * S;
  const tileD = brickD - 0.028 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, studCols, studRows, studPitch, brickW, brickD, brickH,
    wallThick, recessDepth, bevel, rStud, studH, rClutch, rPin, rLed,
    tileH, tileW, tileD, smoothness
  });

  const matBody = makeMat('mat_brick_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'glossy',
    weathering: 'none'
  });
  const matTrim = makeMat('mat_brick_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.02,
    surfaceFinish: 'satin',
    weathering: 'none'
  });
  const matTile = makeMat('mat_brick_tile', 'cloth_accent', {
    color: pal.tile,
    roughness: 0.22,
    metalness: 0.05,
    clearcoat: 0.50,
    clearcoatRoughness: 0.14,
    surfaceFinish: 'glossy',
    weathering: 'none'
  });
  const matRubber = makeMat('mat_brick_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matMetal = makeMat('mat_brick_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_brick_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brick_body) matByName.mat_brick_body.color.set(p.body);
    if (matByName.mat_brick_trim) matByName.mat_brick_trim.color.set(p.trim);
    if (matByName.mat_brick_tile) matByName.mat_brick_tile.color.set(p.tile);
    if (matByName.mat_brick_rubber) matByName.mat_brick_rubber.color.set(p.rubber);
    if (matByName.mat_brick_metal) matByName.mat_brick_metal.color.set(p.metal);
    if (matByName.mat_brick_glow) {
      matByName.mat_brick_glow.color.set(gHex);
      setDayEmissive(matByName.mat_brick_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_brick_glow, gHex, 1.45);
    }
  });

  // Primary hollow-underside plastic brick shell
  const bodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.brickW, L.brickH, L.brickD, L.wallThick, L.recessDepth, L.bevel, { upAxis: '-y' }),
    0.08
  );
  const bodyMesh = markNamedPart(makeMesh('brick_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.brickH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Molded hollow perimeter base skirt & upper lip trim (zero underside occlusion, stepped proud by 10mm)
  const makePerimeterBand = (outerW, outerD, innerW, innerD, height) => {
    const hw = outerW * 0.5;
    const hd = outerD * 0.5;
    const ihw = innerW * 0.5;
    const ihd = innerD * 0.5;
    const outerPts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
    const holePts = [[-ihw, -ihd], [-ihw, ihd], [ihw, ihd], [ihw, -ihd]];
    return bakeConvexEdgeHighlight(
      makeBeveledExtrude(outerPts, height, 0.006 * S, {
        axis: 'y',
        cornerRadius: 0.022 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        holes: [holePts]
      }),
      0.06
    );
  };

  const skirtGeo = makePerimeterBand(
    L.brickW + 0.020 * S, L.brickD + 0.020 * S,
    L.brickW - L.wallThick * 0.5, L.brickD - L.wallThick * 0.5,
    0.032 * S
  );
  const skirtMesh = markNamedPart(makeMesh('brick_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, 0.028 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const topRimGeo = makePerimeterBand(
    L.brickW + 0.016 * S, L.brickD + 0.016 * S,
    L.brickW - L.wallThick * 0.7, L.brickD - L.wallThick * 0.7,
    0.026 * S
  );
  const topRimMesh = markNamedPart(makeMesh('brick_top_rim', topRimGeo, matBody));
  topRimMesh.position.set(0, L.brickH - 0.024 * S, 0);
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  // Sculpted top interlocking studs + halo glow rings + center molded pips
  const studSegs = lodSeg(20, 12);
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStud * 1.08, 0],
    [L.rStud * 1.07, 0.010 * S],
    [L.rStud, 0.022 * S],
    [L.rStud * 0.99, L.studH - 0.014 * S],
    [L.rStud * 0.88, L.studH],
    [L.rStud * 0.68, L.studH],
    [L.rStud * 0.62, L.studH - 0.008 * S],
    [0, L.studH - 0.008 * S]
  ], studSegs), 0.08);

  const ringSegs = lodSeg(16, 10);
  const studRingGeo = makeLatheProfile([
    [0, 0],
    [L.rStud * 0.64, 0],
    [L.rStud * 0.64, 0.011 * S],
    [L.rStud * 0.58, 0.014 * S],
    [0, 0.014 * S]
  ], ringSegs);

  const studPipGeo = makeLatheProfile([
    [0, 0],
    [L.rStud * 0.42, 0],
    [L.rStud * 0.40, 0.014 * S],
    [L.rStud * 0.28, 0.020 * S],
    [0, 0.021 * S]
  ], ringSegs);

  for (let c = 0; c < L.studCols; c++) {
    const sx = (c - (L.studCols - 1) * 0.5) * L.studPitch;
    const isCoveredByTile = hasAccentTile && c === L.studCols - 1;
    for (let r = 0; r < L.studRows; r++) {
      const sz = (r - 0.5) * L.studPitch;
      if (!isCoveredByTile) {
        const stud = makeMesh(`brick_stud_${c}_${r}`, studGeo, matBody);
        stud.position.set(sx, L.brickH - 0.008 * S, sz);
        animGroup.add(stud);

        const ring = makeMesh(`brick_stud_ring_${c}_${r}`, studRingGeo, matGlow, false);
        ring.position.set(sx, L.brickH + L.studH - 0.015 * S, sz);
        animGroup.add(ring);

        const pip = makeMesh(`brick_stud_core_${c}_${r}`, studPipGeo, matBody);
        pip.position.set(sx, L.brickH + L.studH - 0.013 * S, sz);
        animGroup.add(pip);
      }
    }
  }
  studGeo.dispose();
  studRingGeo.dispose();
  studPipGeo.dispose();

  // Underside clutch tubes & internal end stiffening ribs
  const clutchH = L.recessDepth - 0.018 * S;
  const clutchGeo = makeLatheProfile([
    [0, 0],
    [L.rClutch * 0.62, 0],
    [L.rClutch * 0.64, clutchH * 0.14],
    [L.rClutch, clutchH * 0.14],
    [L.rClutch, clutchH],
    [0, clutchH]
  ], lodSeg(16, 10));
  const clutchCount = Math.max(1, L.studCols - 1);
  for (let i = 0; i < clutchCount; i++) {
    const cx = (i - (clutchCount - 1) * 0.5) * L.studPitch;
    const tube = makeMesh(`brick_clutch_tube_${i}`, clutchGeo, matTrim);
    tube.position.set(cx, L.brickH - L.recessDepth + 0.016 * S, 0);
    animGroup.add(tube);
  }
  clutchGeo.dispose();

  const ribGeo = makeRoundedBox(0.026 * S, clutchH * 0.82, L.brickD - L.wallThick * 2.1, 0.005 * S, 1, 2.4);
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const rib = makeMesh(`brick_rib_${tag}`, ribGeo, matTrim);
    rib.position.set(sx * (L.brickW * 0.5 - L.wallThick - 0.016 * S), L.brickH - L.recessDepth + clutchH * 0.48, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Asymmetric snap-on accent tile covering the rightmost 2x1 stud column
  if (hasAccentTile) {
    const tileX = ((L.studCols - 1) * 0.5) * L.studPitch;
    const tileGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.016 * S, 2, L.smoothness),
      0.08
    );
    const tileMesh = markNamedPart(makeMesh('brick_accent_tile', tileGeo, matTile));
    tileMesh.position.set(tileX, L.brickH + L.tileH * 0.5 - 0.006 * S, 0);
    animGroup.add(tileMesh);
    tileGeo.dispose();

    const matTileDecal = makeCanvasDecal('mat_brick_tile_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
        const rad = i % 2 === 0 ? 58 : 26;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.05 });

    mountSurfaceDecal('brick_tile_emblem', tileMesh, matTileDecal, [L.tileW * 0.72, L.tileW * 0.72], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Optional side Technic-style pin sockets, steel cross-pins, LED dots & corner rubber bumpers
  if (hasSideSockets) {
    const bumperGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.068 * S, L.brickH * 0.68, 0.068 * S, 0.016 * S, 2, 2.2),
      0.05
    );
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const b = makeMesh(`brick_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        b.position.set(sx * (L.brickW * 0.5 - 0.014 * S), L.brickH * 0.5, sz * (L.brickD * 0.5 - 0.014 * S));
        animGroup.add(b);
      }
    }
    bumperGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPin * 1.12, 0],
      [L.rPin * 1.08, 0.022 * S],
      [L.rPin * 0.92, 0.032 * S],
      [L.rPin * 0.66, 0.032 * S],
      [L.rPin * 0.62, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(16, 10)), 0.07);

    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rPin * 0.60, 0],
      [L.rPin * 0.60, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(14, 8));

    const crossBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.rPin * 0.86, 0.026 * S, L.rPin * 0.24, 0.004 * S, 1, 2.4),
      0.08
    );
    const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);

    const mountPinSocket = (prefix, pos, rotXYZ, addLed) => {
      const bz = makeMesh(`${prefix}_bezel`, bezelGeo, matTrim);
      bz.position.set(pos[0], pos[1], pos[2]);
      bz.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
      animGroup.add(bz);

      const cup = makeMesh(`${prefix}_cup`, cupGeo, matRubber);
      cup.position.set(pos[0], pos[1], pos[2]);
      cup.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
      animGroup.add(cup);

      const pinA = makeMesh(`${prefix}_pin_a`, crossBarGeo, matMetal);
      pinA.position.set(pos[0], pos[1], pos[2]);
      pinA.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
      animGroup.add(pinA);

      if (addLed) {
        const led = makeMesh(`${prefix}_led`, ledGeo, matGlow, false);
        led.position.set(pos[0], pos[1] + L.rPin * 1.38, pos[2] + (pos[2] > 0 ? 0.010 * S : -0.010 * S));
        animGroup.add(led);
      }
    };

    // Always place pin sockets on -X and +X end walls
    mountPinSocket('brick_socket_end_l', [L.brickW * 0.5 - 0.006 * S, L.brickH * 0.5, 0], [0, 0, -Math.PI * 0.5], false);
    mountPinSocket('brick_socket_end_r', [-L.brickW * 0.5 + 0.006 * S, L.brickH * 0.5, 0], [0, 0, Math.PI * 0.5], false);

    // Place outer front/back pin sockets when studCols >= 3 (keeps center wall clear for badges)
    if (L.studCols >= 3) {
      const pinX = L.brickW * 0.5 - L.studPitch * 0.55;
      for (const [sTag, sx] of [['l', -pinX], ['r', pinX]]) {
        mountPinSocket(`brick_socket_f_${sTag}`, [sx, L.brickH * 0.5, L.brickD * 0.5 - 0.006 * S], [Math.PI * 0.5, 0, 0], true);
        mountPinSocket(`brick_socket_b_${sTag}`, [sx, L.brickH * 0.5, -L.brickD * 0.5 + 0.006 * S], [-Math.PI * 0.5, 0, 0], true);
      }
    }

    bezelGeo.dispose();
    cupGeo.dispose();
    crossBarGeo.dispose();
    ledGeo.dispose();
  }

  // Front & rear molded spec decals (unobstructed center panels for front_34 and back_34 polish)
  const matFrontBadge = makeCanvasDecal('mat_brick_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5C43D';
    ctx2d.fillRect(22, 22, 26, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`2x${studCols} BLOCK`, w * 0.56, h * 0.52, w - 92);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.08 });

  mountSurfaceDecal('brick_front_badge', bodyMesh, matFrontBadge, [0.30 * S, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearBadge = makeCanvasDecal('mat_brick_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABS-HD // 01', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('brick_rear_badge', bodyMesh, matRearBadge, [0.28 * S, 0.105 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.brickH + L.studH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.studPitch * 0.5, L.brickH + L.studH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.studPitch * 0.5, L.brickH + L.studH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.brickH * 0.5, L.brickD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_plastic_brick',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}