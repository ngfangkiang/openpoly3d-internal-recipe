// Asset: toy_puzzle_cube | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'toy_puzzle_cube',
  name: 'Toy Puzzle Cube',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'interactive_puzzle', 'customizable_colorway'],
  sceneTags: ['toy', 'puzzle', 'cube', 'boardgame', 'speedcube', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the puzzle cube for hand pickup or tabletop placement',
    top_stack: 'Top center tile surface for stacking mini tokens or badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_macaron', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    twistRatio: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Speedcube',
      values: { colorway: 'classic_primary', accentColor: '', cubeSize: 0.36, hasDisplayStand: true, twistRatio: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Mini Cube',
      values: { colorway: 'pastel_macaron', accentColor: '', cubeSize: 0.28, hasDisplayStand: false, twistRatio: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Collector Showcase Cube',
      values: { colorway: 'classic_primary', accentColor: '', cubeSize: 0.48, hasDisplayStand: true, twistRatio: 0.55, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cyber Glow Cube',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', cubeSize: 0.38, hasDisplayStand: true, twistRatio: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twisted Macaron Cube',
      values: { colorway: 'pastel_macaron', accentColor: '#FF3B6B', cubeSize: 0.40, hasDisplayStand: false, twistRatio: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chess_king',
    'polyhedral_dice_set',
    'retro_handheld_console',
    'mini_gacha_capsule'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_macaron', 'neon_cyber'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.28, 0.48, 0.36);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const twistRatio = clamp(options.twistRatio, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasDisplayStand, twistRatio, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_primary: {
      body: '#2C313A', stand: '#8B5A32', trim: '#D4A24C', core: '#00E5FF',
      faces: ['#E53935', '#1E88E5', '#FDD835', '#43A047', '#FB8C00', '#F5F7FA']
    },
    pastel_macaron: {
      body: '#EFE9E1', stand: '#C89F72', trim: '#E0B46A', core: '#FF3B6B',
      faces: ['#FF8A9B', '#7CC6FE', '#FFE07D', '#7CE0A8', '#FFB37B', '#FFF9F0']
    },
    neon_cyber: {
      body: '#1D222C', stand: '#3A414A', trim: '#B8C4D0', core: '#00E5FF',
      faces: ['#FF2E7E', '#00B8FF', '#FFE600', '#2EE87A', '#FF7A00', '#DCE6F2']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const cubeW = cubeSize * S;
  const pitch = cubeW / 3;
  const cubieW = pitch * 0.91;
  const rCubie = cubieW * 0.14;
  const tileW = cubieW * 0.80;
  const tileThick = Math.max(0.008 * S, cubieW * 0.09);
  const rTile = tileW * 0.16;
  const standH = hasDisplayStand ? 0.058 * S : 0;
  const standW = cubeW * 1.18;
  const standD = cubeW * 1.18;
  const cubeBaseY = hasDisplayStand ? standH - 0.010 * S : 0;
  const layerY0 = cubeBaseY + pitch * 0.5;
  const layerY1 = cubeBaseY + pitch * 1.5;
  const layerY2 = cubeBaseY + pitch * 2.5;
  const topTwistRad = twistRatio * (Math.PI * 0.25);
  const midTwistRad = -twistRatio * (Math.PI * 0.10);

  const L = strictLayout({
    S, cubeW, pitch, cubieW, rCubie, tileW, tileThick, rTile,
    standH, standW, standD, cubeBaseY, layerY0, layerY1, layerY2,
    topTwistRad, midTwistRad
  });

  const matBody = makeMat('mat_cube_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
  });
  const matStand = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.stand, roughness: 0.78, metalness: 0.02
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_core_glow', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const tileMatNames = ['mat_tile_f0', 'mat_tile_f1', 'mat_tile_f2', 'mat_tile_f3', 'mat_tile_f4', 'mat_tile_f5'];
  const tileMats = tileMatNames.map((mName, idx) =>
    makeMat(mName, 'secondary_trim', {
      color: pal.faces[idx],
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_cube_body) matByName.mat_cube_body.color.set(p.body);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    for (let i = 0; i < 6; i++) {
      const m = matByName[tileMatNames[i]];
      if (m) m.color.set(p.faces[i]);
    }
    if (matByName.mat_core_glow) {
      matByName.mat_core_glow.color.set(cHex);
      setDayEmissive(matByName.mat_core_glow, cHex, 0.18);
      setNightEmissive(matByName.mat_core_glow, cHex, 1.35);
    }
  });

  // 1. Optional Sculpted Display Stand
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.standW, L.standH * 0.56, L.standD, 0.014 * S, 2, 2.35, 0.94);
    const plinthMesh = markNamedPart(makeMesh('cube_stand_plinth', plinthGeo, matStand));
    plinthMesh.position.set(0, L.standH * 0.28, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleGeo = makeRecessedPanel(L.standW * 0.92, L.standH * 0.56, L.standD * 0.92, 0.028 * S, L.standH * 0.24, 0.008 * S, { upAxis: '+y' });
    const cradleMesh = markNamedPart(makeMesh('cube_stand_cradle', cradleGeo, matBody));
    cradleMesh.position.set(0, L.standH * 0.72, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.standH * 0.78, 0.036 * S, 0.006 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const brk = makeMesh(`stand_corner_${tag}`, bracketGeo, matTrim);
        brk.position.set(sx * (L.standW * 0.45), L.standH * 0.52, sz * (L.standD * 0.45));
        animGroup.add(brk);

        const riv = makeMesh(`stand_rivet_${tag}`, rivetGeo, matTrim);
        riv.position.set(sx * (L.standW * 0.45), L.standH * 0.92, sz * (L.standD * 0.45));
        animGroup.add(riv);
      }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.42, L.standH * 0.44, 0.012 * S, 0.004 * S, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matTrim));
    plaqueMesh.position.set(0, L.standH * 0.36, L.standD * 0.495);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B241B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PUZZLE 3x3', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 80, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('stand_plaque_label', plaqueMesh, matPlaqueDecal, [L.standW * 0.36, L.standH * 0.32], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 2. Central Magnetic Core Pivot & Layer Pivots (Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.layerY1, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 12, spinAxis: 'y' }
  }));

  const coreBallGeo = new THREE.SphereGeometry(L.pitch * 0.42, 14, 10);
  corePivot.add(markNamedPart(makeMesh('cube_magnetic_core', coreBallGeo, matCore, false)));
  coreBallGeo.dispose();

  const coreAxleGeo = makeLatheProfile([
    [0, -L.cubeW * 0.40], [L.pitch * 0.34, -L.cubeW * 0.40],
    [L.pitch * 0.34, L.cubeW * 0.40], [0, L.cubeW * 0.40]
  ], 12);
  corePivot.add(makeMesh('cube_core_axle', coreAxleGeo, matBody));
  coreAxleGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.pitch * 0.52, 0.008 * S, 8, 18);
  const coreRing = makeMesh('cube_core_glow_ring', coreRingGeo, matCore, false);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const layerMidPivot = markNamedPart(mountPivotAtLocal('layer_mid_pivot', animGroup, [0, L.layerY1, 0], {
    role: 'layer_rotary',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const layerMidOffset = makeOffsetGroup(layerMidPivot, 'layer_mid_offset', { rot: [0, L.midTwistRad, 0] });

  const layerTopPivot = markNamedPart(mountPivotAtLocal('layer_top_pivot', animGroup, [0, L.layerY2, 0], {
    role: 'layer_rotary',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const layerTopOffset = makeOffsetGroup(layerTopPivot, 'layer_top_offset', { rot: [0, L.topTwistRad, 0] });

  // Internal layer track plates ensure watertight physical bonding across all 9 cubies per layer
  const trackGeo = makeRoundedBox(L.cubeW * 0.80, L.cubieW * 0.40, L.cubeW * 0.80, 0.016 * S, 1, 2.2);
  const botTrack = makeMesh('cube_track_bottom', trackGeo, matBody);
  botTrack.position.set(0, L.layerY0, 0);
  animGroup.add(botTrack);
  layerMidOffset.add(makeMesh('cube_track_mid', trackGeo, matBody));
  layerTopOffset.add(makeMesh('cube_track_top', trackGeo, matBody));
  trackGeo.dispose();

  // 3. Shared Cubie, Tile & Center-Cap Hardware Geometries
  const cubieGeo = makeRoundedBox(L.cubieW, L.cubieW, L.cubieW, L.rCubie, 1, 2.35);
  const tileGeoZ = makeRoundedBox(L.tileW, L.tileW, L.tileThick, L.rTile, 1, 2.4);
  const tileGeoX = makeRoundedBox(L.tileThick, L.tileW, L.tileW, L.rTile, 1, 2.4);
  const tileGeoY = makeRoundedBox(L.tileW, L.tileThick, L.tileW, L.rTile, 1, 2.4);
  const centerRingGeo = new THREE.TorusGeometry(L.tileW * 0.30, 0.0045 * S, 6, 14);
  const tileOffset = L.cubieW * 0.5 + L.tileThick * 0.25;

  // Deterministic playfully scrambled color index helper per face
  // Faces: 0:+Z(Red), 1:+X(Blue), 2:+Y(Yellow), 3:-Z(Green), 4:-X(Orange), 5:-Y(White)
  const pickTileMatIdx = (faceIdx, ix, iy, iz) => {
    if ((faceIdx === 0 || faceIdx === 3) && ix === 0 && iy === 1) return faceIdx;
    if ((faceIdx === 1 || faceIdx === 4) && iz === 0 && iy === 1) return faceIdx;
    if ((faceIdx === 2 || faceIdx === 5) && ix === 0 && iz === 0) return faceIdx;
    const h = Math.abs(faceIdx * 7 + (ix + 2) * 3 + (iy + 1) * 5 + (iz + 2) * 11) % 9;
    if (h === 1) return (faceIdx + 1) % 6;
    if (h === 4) return (faceIdx + 2) % 6;
    if (h === 7) return (faceIdx + 4) % 6;
    return faceIdx;
  };

  let topCenterTileMesh = null;

  for (let iy = 0; iy < 3; iy++) {
    const layerParent = iy === 0 ? animGroup : (iy === 1 ? layerMidOffset : layerTopOffset);
    const localY = iy === 0 ? L.layerY0 : 0;

    for (let ix = -1; ix <= 1; ix++) {
      for (let iz = -1; iz <= 1; iz++) {
        if (iy === 1 && ix === 0 && iz === 0) continue;
        const cx = ix * L.pitch;
        const cz = iz * L.pitch;
        const cTag = `${iy}_${ix + 1}_${iz + 1}`;
        const cubie = makeMesh(`cubie_${cTag}`, cubieGeo, matBody);
        cubie.position.set(cx, localY, cz);
        layerParent.add(cubie);

        // +Z Front Face (0)
        if (iz === 1) {
          const tMat = tileMats[pickTileMatIdx(0, ix, iy, iz)];
          const tMesh = makeMesh(`tile_pz_${cTag}`, tileGeoZ, tMat);
          tMesh.position.set(cx, localY, cz + tileOffset);
          layerParent.add(tMesh);
          if (ix === 0 && iy === 1) {
            const capRing = makeMesh('center_ring_pz', centerRingGeo, matTrim);
            capRing.position.set(cx, localY, cz + tileOffset + L.tileThick * 0.48);
            layerParent.add(capRing);
          }
        }
        // -Z Back Face (3)
        if (iz === -1) {
          const tMat = tileMats[pickTileMatIdx(3, ix, iy, iz)];
          const tMesh = makeMesh(`tile_nz_${cTag}`, tileGeoZ, tMat);
          tMesh.position.set(cx, localY, cz - tileOffset);
          layerParent.add(tMesh);
          if (ix === 0 && iy === 1) {
            const capRing = makeMesh('center_ring_nz', centerRingGeo, matTrim);
            capRing.position.set(cx, localY, cz - tileOffset - L.tileThick * 0.48);
            layerParent.add(capRing);
          }
        }
        // +X Left Face (1)
        if (ix === 1) {
          const tMat = tileMats[pickTileMatIdx(1, ix, iy, iz)];
          const tMesh = makeMesh(`tile_px_${cTag}`, tileGeoX, tMat);
          tMesh.position.set(cx + tileOffset, localY, cz);
          layerParent.add(tMesh);
          if (iz === 0 && iy === 1) {
            const capRing = makeMesh('center_ring_px', centerRingGeo, matTrim);
            capRing.rotation.y = Math.PI * 0.5;
            capRing.position.set(cx + tileOffset + L.tileThick * 0.48, localY, cz);
            layerParent.add(capRing);
          }
        }
        // -X Right Face (4)
        if (ix === -1) {
          const tMat = tileMats[pickTileMatIdx(4, ix, iy, iz)];
          const tMesh = makeMesh(`tile_nx_${cTag}`, tileGeoX, tMat);
          tMesh.position.set(cx - tileOffset, localY, cz);
          layerParent.add(tMesh);
          if (iz === 0 && iy === 1) {
            const capRing = makeMesh('center_ring_nx', centerRingGeo, matTrim);
            capRing.rotation.y = Math.PI * 0.5;
            capRing.position.set(cx - tileOffset - L.tileThick * 0.48, localY, cz);
            layerParent.add(capRing);
          }
        }
        // +Y Top Face (2)
        if (iy === 2) {
          const tMat = tileMats[pickTileMatIdx(2, ix, iy, iz)];
          const tMesh = makeMesh(`tile_py_${cTag}`, tileGeoY, tMat);
          tMesh.position.set(cx, localY + tileOffset, cz);
          layerParent.add(tMesh);
          if (ix === 0 && iz === 0) {
            topCenterTileMesh = markNamedPart(tMesh);
          }
        }
        // -Y Bottom Face (5)
        if (iy === 0) {
          const tMat = tileMats[pickTileMatIdx(5, ix, iy, iz)];
          const tMesh = makeMesh(`tile_ny_${cTag}`, tileGeoY, tMat);
          tMesh.position.set(cx, localY - tileOffset, cz);
          layerParent.add(tMesh);
        }
      }
    }
  }

  cubieGeo.dispose();
  tileGeoZ.dispose();
  tileGeoX.dispose();
  tileGeoY.dispose();
  centerRingGeo.dispose();

  // 4. Top-Center Speedcube Emblem Decal (Moves with layerTopOffset)
  if (topCenterTileMesh) {
    const matLogoDecal = makeCanvasDecal('mat_cube_logo_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#232830';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 48px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OP3D', w * 0.5, h * 0.52, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.22 });

    mountSurfaceDecal('cube_brand_emblem', topCenterTileMesh, matLogoDecal, [L.tileW * 0.72, L.tileW * 0.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: layerTopOffset
    });
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.layerY1, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', layerTopOffset, [0, L.cubieW * 0.5 + L.tileThick * 0.75, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_puzzle_cube',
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