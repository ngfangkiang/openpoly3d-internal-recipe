// Asset: colored_twist_cube | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl speedcube puzzle with articulated twist slices, glowing internal core, and optional cradle stand.

export const meta = {
  id: 'colored_twist_cube',
  name: 'Colored Twist Cube',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'puzzle_toy', 'interactive_twist', 'customizable_colorway'],
  sceneTags: ['puzzle', 'cube', 'twist', 'boardgame', 'toy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or inspecting the twist cube',
    top_stack: 'Top center face of the rotating upper cube slice for status badges or mini props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_macaron', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gridOrder: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    twistAngleDeg: {
      type: 'number',
      group: 'state',
      default: 24,
      min: -45,
      max: 45,
      step: 15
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
      label: 'Classic 3x3 Speedcube',
      values: { colorway: 'classic_primary', accentColor: '', gridOrder: 3, hasDisplayStand: true, twistAngleDeg: 24, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket 2x2 Pastel Cube',
      values: { colorway: 'pastel_macaron', accentColor: '', gridOrder: 2, hasDisplayStand: false, twistAngleDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Collector 3x3',
      values: { colorway: 'classic_primary', accentColor: '', gridOrder: 3, hasDisplayStand: true, twistAngleDeg: 30, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cyber Neon Night Cube',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', gridOrder: 3, hasDisplayStand: true, twistAngleDeg: -30, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Macaron 2x2 Desk Display',
      values: { colorway: 'pastel_macaron', accentColor: '#FF8A80', gridOrder: 2, hasDisplayStand: true, twistAngleDeg: 15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_chess_king',
    'polyhedral_dice_set',
    'domino_tile_stack',
    'velvet_dice_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_macaron', 'cyber_neon'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gridOrder = clampInt(options.gridOrder, 2, 3, 3);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const twistAngleDeg = clamp(options.twistAngleDeg, -45, 45, 24);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, gridOrder, hasDisplayStand, twistAngleDeg, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_primary: {
      core: '#232830', stand: '#2B313C', velvet: '#3A4252', metal: '#D4A24C', glow: '#FF9E2C',
      up: '#F4F6FA', down: '#FFD22E', front: '#E53935', back: '#FF7A1A', left: '#2962FF', right: '#2EA84A'
    },
    pastel_macaron: {
      core: '#EAE3D8', stand: '#5C5468', velvet: '#746A84', metal: '#D9A78B', glow: '#FF8A80',
      up: '#FFF8EE', down: '#FFE380', front: '#FF9E8A', back: '#F48FB1', left: '#7CC6FE', right: '#7ED8B2'
    },
    cyber_neon: {
      core: '#171B24', stand: '#1E2430', velvet: '#272F40', metal: '#98AAB8', glow: '#00E5FF',
      up: '#E0F7FA', down: '#FFAB00', front: '#FF3B6B', back: '#9D4EDD', left: '#00E5FF', right: '#76FF03'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cubeSize = 0.34 * S;
  const cubieGap = 0.006 * S;
  const cubieSize = (cubeSize - (gridOrder - 1) * cubieGap) / gridOrder;
  const cubieStep = cubieSize + cubieGap;
  const cubieRadius = cubieSize * 0.16;
  const tileW = cubieSize * 0.80;
  const tileThick = 0.009 * S;
  const tileEmbed = 0.003 * S;
  const tileOffset = cubieSize * 0.5 + tileThick * 0.5 - tileEmbed;

  const footH = 0.018 * S;
  const standH = 0.068 * S;
  const standRecessDepth = 0.026 * S;
  const standBorder = 0.030 * S;
  const standGap = 0.014 * S;
  const standW = cubeSize + 2 * (standBorder + standGap);
  const standD = standW;
  const cubeBottomY = hasDisplayStand ? (footH + standH - standRecessDepth + 0.003 * S) : 0;
  const cubeCenterY = cubeBottomY + cubeSize * 0.5;
  const halfSpan = (gridOrder - 1) * 0.5;
  const topLayerY = cubeCenterY + halfSpan * cubieStep;
  const botLayerY = cubeCenterY - halfSpan * cubieStep;
  const twistRad = (twistAngleDeg * Math.PI) / 180;
  const rCore = cubeSize * 0.24;
  const rAxle = cubieSize * 0.14;
  const rBezel = tileW * 0.36;

  const L = strictLayout({
    S, gridOrder, cubeSize, cubieGap, cubieSize, cubieStep, cubieRadius,
    tileW, tileThick, tileEmbed, tileOffset,
    footH, standH, standRecessDepth, standBorder, standGap, standW, standD,
    cubeBottomY, cubeCenterY, halfSpan, topLayerY, botLayerY, twistRad,
    rCore, rAxle, rBezel
  });

  const matCore = makeMat('mat_cube_core', 'secondary_trim', {
    color: pal.core, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matStand = makeMat('mat_stand_base', 'secondary_trim', {
    color: pal.stand, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_hardware_trim', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const tileParams = (hex) => ({
    color: hex, roughness: 0.18, metalness: 0.06,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
  });
  const matUp = makeMat('mat_tile_up', 'primary_surface', tileParams(pal.up));
  const matDown = makeMat('mat_tile_down', 'primary_surface', tileParams(pal.down));
  const matFront = makeMat('mat_tile_front', 'primary_surface', tileParams(pal.front));
  const matBack = makeMat('mat_tile_back', 'primary_surface', tileParams(pal.back));
  const matLeft = makeMat('mat_tile_left', 'primary_surface', tileParams(pal.left));
  const matRight = makeMat('mat_tile_right', 'primary_surface', tileParams(pal.right));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cube_core) matByName.mat_cube_core.color.set(p.core);
    if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.stand);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_hardware_trim) matByName.mat_hardware_trim.color.set(p.metal);
    if (matByName.mat_tile_up) matByName.mat_tile_up.color.set(p.up);
    if (matByName.mat_tile_down) matByName.mat_tile_down.color.set(p.down);
    if (matByName.mat_tile_front) matByName.mat_tile_front.color.set(p.front);
    if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(p.back);
    if (matByName.mat_tile_left) matByName.mat_tile_left.color.set(p.left);
    if (matByName.mat_tile_right) matByName.mat_tile_right.color.set(p.right);
    if (matByName.mat_core_glow) {
      matByName.mat_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_core_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_core_glow, gHex, 1.45);
    }
  });

  if (hasDisplayStand) {
    const standGeo = makeRecessedPanel(L.standW, L.standH, L.standD, L.standBorder, L.standRecessDepth, 0.010 * S, { upAxis: '+y' });
    const standMesh = markNamedPart(makeMesh('cube_display_stand', standGeo, matStand));
    standMesh.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();

    const innerPadW = L.standW - L.standBorder * 2 - 0.008 * S;
    const padGeo = makeRoundedBox(innerPadW, 0.008 * S, innerPadW, 0.003 * S, 1, 2.4);
    const padMesh = makeMesh('stand_velvet_pad', padGeo, matVelvet);
    padMesh.position.set(0, L.footH + L.standH - L.standRecessDepth + 0.002 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const footGeo = makeRoundedBox(0.064 * S, L.footH, 0.064 * S, 0.008 * S, 1, 2.5);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.standH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const footOff = L.standW * 0.5 - 0.042 * S;
    const clipOff = L.standW * 0.5 - 0.014 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`stand_foot_${tag}`, footGeo, matCore);
        foot.position.set(sx * footOff, L.footH * 0.5, sz * footOff);
        animGroup.add(foot);

        const clip = makeMesh(`stand_corner_clip_${tag}`, clipGeo, matMetal);
        clip.position.set(sx * clipOff, L.footH + L.standH * 0.5 + 0.002 * S, sz * clipOff);
        animGroup.add(clip);
      }
    }
    footGeo.dispose();
    clipGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matMetal));
    mountOnBounds(plaqueMesh, standMesh, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F4F6FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`${gridOrder}x${gridOrder} TWIST CUBE`, w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_label', plaqueMesh, matPlaqueDecal, [0.138 * S, 0.026 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  corePivot.add(markNamedPart(makeMesh('cube_internal_core', coreGeo, matGlow, false)));
  coreGeo.dispose();

  const axleLen = L.cubeSize * 0.72;
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, axleLen, 8);
  const axleY = makeMesh('cube_core_axle_y', axleGeo, matMetal);
  const axleX = makeMesh('cube_core_axle_x', axleGeo, matMetal);
  axleX.rotation.z = Math.PI * 0.5;
  const axleZ = makeMesh('cube_core_axle_z', axleGeo, matMetal);
  axleZ.rotation.x = Math.PI * 0.5;
  corePivot.add(axleY, axleX, axleZ);
  axleGeo.dispose();

  const topLayerPivot = markNamedPart(mountPivotAtLocal('top_layer_pivot', animGroup, [0, L.topLayerY, 0], {
    role: 'twist_slice_top',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const topLayerOffset = makeOffsetGroup(topLayerPivot, 'top_layer_offset', { rot: [0, L.twistRad, 0] });

  const botLayerPivot = markNamedPart(mountPivotAtLocal('bot_layer_pivot', animGroup, [0, L.botLayerY, 0], {
    role: 'twist_slice_bottom',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  let midLayerPivot = null;
  if (gridOrder === 3) {
    midLayerPivot = markNamedPart(mountPivotAtLocal('mid_layer_pivot', animGroup, [0, L.cubeCenterY, 0], {
      role: 'twist_slice_mid',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
  }

  const cubieGeo = makeRoundedBox(L.cubieSize, L.cubieSize, L.cubieSize, L.cubieRadius, 1, 2.5);
  const tileGeoY = makeRoundedBox(L.tileW, L.tileThick, L.tileW, L.tileThick * 0.42, 1, 2.4);
  const tileGeoZ = makeRoundedBox(L.tileW, L.tileW, L.tileThick, L.tileThick * 0.42, 1, 2.4);
  const tileGeoX = makeRoundedBox(L.tileThick, L.tileW, L.tileW, L.tileThick * 0.42, 1, 2.4);
  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.0038 * S, 6, 16);

  const matLogoDecal = makeCanvasDecal('mat_cube_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.74, h * 0.36);
    ctx2d.lineTo(w * 0.74, h * 0.64);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.26, h * 0.64);
    ctx2d.lineTo(w * 0.26, h * 0.36);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const lastIdx = gridOrder - 1;
  let topCenterTileMesh = null;
  let frontCenterTileMesh = null;

  for (let iy = 0; iy < gridOrder; iy++) {
    const isTop = iy === lastIdx;
    const isBot = iy === 0;
    const hostNode = isTop ? topLayerOffset : (isBot ? botLayerPivot : midLayerPivot);

    for (let ix = 0; ix < gridOrder; ix++) {
      for (let iz = 0; iz < gridOrder; iz++) {
        const isInterior = gridOrder === 3 && ix === 1 && iy === 1 && iz === 1;
        if (isInterior) continue;

        const cx = (ix - L.halfSpan) * L.cubieStep;
        const cz = (iz - L.halfSpan) * L.cubieStep;
        const tag = `${ix}_${iy}_${iz}`;

        const cubie = makeMesh(`cubie_${tag}`, cubieGeo, matCore);
        cubie.position.set(cx, 0, cz);
        hostNode.add(cubie);

        if (iy === lastIdx) {
          const tile = makeMesh(`tile_u_${tag}`, tileGeoY, matUp);
          tile.position.set(cx, L.tileOffset, cz);
          hostNode.add(tile);
          if (gridOrder === 3 && ix === 1 && iz === 1) {
            topCenterTileMesh = tile;
            const ring = makeMesh('center_bezel_top', bezelGeo, matMetal);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(cx, L.tileOffset + L.tileThick * 0.5 + 0.001 * S, cz);
            hostNode.add(ring);
          }
        }
        if (iy === 0) {
          const tile = makeMesh(`tile_d_${tag}`, tileGeoY, matDown);
          tile.position.set(cx, -L.tileOffset, cz);
          hostNode.add(tile);
        }
        if (iz === lastIdx) {
          const tile = makeMesh(`tile_f_${tag}`, tileGeoZ, matFront);
          tile.position.set(cx, 0, cz + L.tileOffset);
          hostNode.add(tile);
          if (gridOrder === 3 && ix === 1 && iy === 1) {
            frontCenterTileMesh = tile;
            const ring = makeMesh('center_bezel_front', bezelGeo, matMetal);
            ring.position.set(cx, 0, cz + L.tileOffset + L.tileThick * 0.5 + 0.001 * S);
            hostNode.add(ring);
          }
        }
        if (iz === 0) {
          const tile = makeMesh(`tile_b_${tag}`, tileGeoZ, matBack);
          tile.position.set(cx, 0, cz - L.tileOffset);
          hostNode.add(tile);
        }
        if (ix === lastIdx) {
          const tile = makeMesh(`tile_l_${tag}`, tileGeoX, matLeft);
          tile.position.set(cx + L.tileOffset, 0, cz);
          hostNode.add(tile);
        }
        if (ix === 0) {
          const tile = makeMesh(`tile_r_${tag}`, tileGeoX, matRight);
          tile.position.set(cx - L.tileOffset, 0, cz);
          hostNode.add(tile);
        }
      }
    }
  }

  cubieGeo.dispose();
  tileGeoY.dispose();
  tileGeoZ.dispose();
  tileGeoX.dispose();
  bezelGeo.dispose();

  const logoDiam = L.rBezel * 1.72;
  if (topCenterTileMesh) {
    mountSurfaceDecal('cube_top_logo', topCenterTileMesh, matLogoDecal, [logoDiam, logoDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: topLayerOffset
    });
  }
  if (frontCenterTileMesh && midLayerPivot) {
    mountSurfaceDecal('cube_front_logo', frontCenterTileMesh, matLogoDecal, [logoDiam, logoDiam], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: midLayerPivot
    });
  }

  addSocket('pickup_center', animGroup, [0, L.cubeCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', topLayerOffset, [0, L.cubieSize * 0.5 + L.tileThick, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_twist_cube_main',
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