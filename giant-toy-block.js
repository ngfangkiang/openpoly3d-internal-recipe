// Asset: giant_toy_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Giant hollow wooden ABC toy block with hinged stud lid, 4-face decals, and surprise toys.

export const meta = {
  id: 'giant_toy_block',
  name: 'Giant Toy Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'block', 'abc', 'minigame', 'casual', 'obstacle', 'playroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow toy block cavity for surprise pickups or bouncy props',
    top_stack: 'Top center of closed lid for stacking additional giant toy blocks or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'arcade_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasTopStuds: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSurpriseToys: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic ABC Toy Block',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 1.20, hasTopStuds: true, hasSurpriseToys: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Smooth Montessori Block',
      values: { colorway: 'pastel_nursery', accentColor: '', blockSize: 0.90, hasTopStuds: false, hasSurpriseToys: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Mega Open Toybox Block',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 1.50, hasTopStuds: true, hasSurpriseToys: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcade Nightlight Block',
      values: { colorway: 'arcade_neon', accentColor: '#00E5FF', blockSize: 1.25, hasTopStuds: true, hasSurpriseToys: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pastel Flat-Top Surprise Block',
      values: { colorway: 'pastel_nursery', accentColor: '#FF9E2C', blockSize: 1.10, hasTopStuds: false, hasSurpriseToys: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'oversized_rubber_duck',
    'giant_domino_tile',
    'bouncy_spring_pad',
    'toy_castle_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'arcade_neon'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.90, 1.50, 1.20);
  const hasTopStuds = options.hasTopStuds !== undefined ? Boolean(options.hasTopStuds) : true;
  const hasSurpriseToys = options.hasSurpriseToys !== undefined ? Boolean(options.hasSurpriseToys) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasTopStuds, hasSurpriseToys, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_primary: {
      wood: '#E6C291', primary: '#D9434E', secondary: '#2F6FD6', tertiary: '#3B8C5A',
      brass: '#D4A24C', cushion: '#FFF4DC', glow: '#FF9E2C', letterBg: '#FFF6E5'
    },
    pastel_nursery: {
      wood: '#EDD4B2', primary: '#F28B82', secondary: '#7AB8E8', tertiary: '#81C995',
      brass: '#D9B166', cushion: '#FFF9F0', glow: '#FFD166', letterBg: '#FFFDF8'
    },
    arcade_neon: {
      wood: '#B89572', primary: '#E03E7E', secondary: '#3454D1', tertiary: '#2BB673',
      brass: '#C4CCD6', cushion: '#2B3142', glow: '#00E5FF', letterBg: '#F4F7FC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = blockSize / 1.20;
  const baseW = blockSize;
  const footH = 0.045 * S;
  const bodyH = 0.94 * S;
  const lidH = 0.145 * S;
  const wallThick = 0.085 * S;
  const cavityDepth = bodyH * 0.78;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -baseW * 0.5;
  const postW = 0.092 * S;
  const plaqueW = baseW - 0.24 * S;
  const plaqueH = bodyH * 0.66;
  const plaqueD = 0.026 * S;
  const rStud = 0.145 * S;
  const studH = 0.095 * S;
  const rPeg = 0.020 * S;
  const rHinge = 0.026 * S;
  const miniSize = 0.28 * S;
  const rBall = 0.13 * S;
  const L = strictLayout({
    S, baseW, footH, bodyH, lidH, wallThick, cavityDepth, lidHingeY, lidHingeZ,
    postW, plaqueW, plaqueH, plaqueD, rStud, studH, rPeg, rHinge, miniSize, rBall,
    smoothness: Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.35))
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matPrimary = makeMat('mat_block_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.04
  });
  const matSecondary = makeMat('mat_block_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.46, metalness: 0.04
  });
  const matTertiary = makeMat('mat_block_tertiary', 'cloth_accent', {
    color: pal.tertiary, roughness: 0.54, metalness: 0.03
  });
  const matCushion = makeMat('mat_block_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_block_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_primary) matByName.mat_block_primary.color.set(p.primary);
    if (matByName.mat_block_secondary) matByName.mat_block_secondary.color.set(p.secondary);
    if (matByName.mat_block_tertiary) matByName.mat_block_tertiary.color.set(p.tertiary);
    if (matByName.mat_block_cushion) matByName.mat_block_cushion.color.set(p.cushion);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_glow) {
      matByName.mat_block_glow.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_block_glow, gHex, 1.35);
    }
  });

  const makeStar2D = (rOuter, rInner) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + Math.PI * 0.5;
      const r = i % 2 === 0 ? rOuter : rInner;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const makeBlockFaceDecal = (name, label, borderHex, fgHex, isMotif = false) =>
    makeCanvasDecal(name, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.letterBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = borderHex;
      ctx2d.lineWidth = 22;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = pal.wood;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(40, 40, w - 80, h - 80);

      for (const [cx, cy] of [[68, 68], [w - 68, 68], [68, h - 68], [w - 68, h - 68]]) {
        ctx2d.fillStyle = borderHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
      }

      if (isMotif) {
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.fillStyle = fgHex;
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5 - Math.PI * 0.5;
          const r = i % 2 === 0 ? w * 0.25 : w * 0.115;
          if (i === 0) ctx2d.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx2d.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = 10;
        ctx2d.strokeStyle = borderHex;
        ctx2d.stroke();
        ctx2d.restore();
      } else {
        ctx2d.fillStyle = fgHex;
        ctx2d.font = '900 290px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(label, w * 0.5, h * 0.53, w - 120);
      }
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.02 });

  const baseGeo = makeRecessedPanel(L.baseW, L.bodyH, L.baseW, L.wallThick, L.cavityDepth, 0.024 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('block_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.014 * S, 0.18 * S, 0.018 * S, 2, L.smoothness));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.bodyH + 0.016 * S, L.postW, 0.020 * S, 2, L.smoothness));
  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPeg, 0], [L.rPeg, 0.014 * S], [L.rPeg * 0.72, 0.024 * S], [0, 0.026 * S]
  ], 12));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`block_foot_${tag}`, footGeo, matSecondary);
      foot.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseW * 0.5 - 0.11 * S));
      animGroup.add(foot);

      const post = makeMesh(`block_corner_${tag}`, postGeo, matPrimary);
      post.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.footH + L.bodyH * 0.5, sz * (L.baseW * 0.5 - 0.032 * S));
      animGroup.add(post);

      for (const [pyIdx, py] of [[1, L.footH + L.bodyH * 0.18], [2, L.footH + L.bodyH * 0.82]]) {
        const peg = makeMesh(`block_peg_${tag}_${pyIdx}`, pegGeo, matBrass);
        peg.position.set(sx * (L.baseW * 0.5 - 0.026 * S), py, sz * (L.baseW * 0.5 + 0.008 * S));
        peg.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(peg);
      }
    }
  }
  footGeo.dispose();
  postGeo.dispose();
  pegGeo.dispose();

  const plaqueY = L.footH + L.bodyH * 0.45;
  const plaqueGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.010 * S, 2, L.smoothness));
  const plaqueGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueD, L.plaqueH, L.plaqueW, 0.010 * S, 2, L.smoothness));

  const plaqueFront = markNamedPart(makeMesh('block_plaque_front', plaqueGeoZ, matPrimary));
  plaqueFront.position.set(0, plaqueY, L.baseW * 0.5 + 0.004 * S);
  animGroup.add(plaqueFront);

  const plaqueBack = markNamedPart(makeMesh('block_plaque_back', plaqueGeoZ, matTertiary));
  plaqueBack.position.set(0, plaqueY, -(L.baseW * 0.5 + 0.004 * S));
  animGroup.add(plaqueBack);

  const plaqueLeft = markNamedPart(makeMesh('block_plaque_left', plaqueGeoX, matSecondary));
  plaqueLeft.position.set(L.baseW * 0.5 + 0.004 * S, plaqueY, 0);
  animGroup.add(plaqueLeft);

  const plaqueRight = markNamedPart(makeMesh('block_plaque_right', plaqueGeoX, matPrimary));
  plaqueRight.position.set(-(L.baseW * 0.5 + 0.004 * S), plaqueY, 0);
  animGroup.add(plaqueRight);

  plaqueGeoZ.dispose();
  plaqueGeoX.dispose();

  const matDecalA = makeBlockFaceDecal('mat_block_decal_a', 'A', pal.primary, pal.primary, false);
  const matDecalB = makeBlockFaceDecal('mat_block_decal_b', 'B', pal.secondary, pal.secondary, false);
  const matDecalC = makeBlockFaceDecal('mat_block_decal_c', 'C', pal.tertiary, pal.tertiary, false);
  const matDecalStar = makeBlockFaceDecal('mat_block_decal_star', '', pal.tertiary, pal.brass, true);

  const decalW = L.plaqueW * 0.86;
  const decalH = L.plaqueH * 0.86;
  mountSurfaceDecal('block_decal_front_a', plaqueFront, matDecalA, [decalW, decalH], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('block_decal_left_b', plaqueLeft, matDecalB, [decalW, decalH], {
    face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('block_decal_right_c', plaqueRight, matDecalC, [decalW, decalH], {
    face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('block_decal_back_star', plaqueBack, matDecalStar, [decalW, decalH], {
    face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.028 * S, 0.012 * S, 2, L.smoothness));
  const claspPlate = markNamedPart(makeMesh('block_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseW * 0.5 + 0.012 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const latchStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStar2D(0.042 * S, 0.020 * S), 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const latchStar = markNamedPart(makeMesh('block_star_latch', latchStarGeo, matGlow, false));
  latchStar.position.set(0, L.lidHingeY - 0.052 * S, L.baseW * 0.5 + 0.028 * S);
  animGroup.add(latchStar);
  latchStarGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.06 * S], [L.rHinge, -0.06 * S], [L.rHinge, 0.06 * S], [0, 0.06 * S]
  ], 14));
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const hinge = makeMesh(`block_hinge_${hTag}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  const matInnerFloor = makeRoundedBox(L.baseW - L.wallThick * 2.15, 0.036 * S, L.baseW - L.wallThick * 2.15, 0.012 * S, 2, L.smoothness);
  const cushionMesh = markNamedPart(makeMesh('block_interior_cushion', matInnerFloor, matCushion));
  const interiorFloorY = L.footH + (L.bodyH - L.cavityDepth) + 0.018 * S;
  cushionMesh.position.set(0, interiorFloorY, 0);
  animGroup.add(cushionMesh);
  matInnerFloor.dispose();

  if (hasSurpriseToys) {
    const floorTopY = interiorFloorY + 0.018 * S;
    const toyCubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.miniSize, L.miniSize, L.miniSize, 0.022 * S, 2, L.smoothness));

    const innerBlock1 = markNamedPart(makeMesh('block_toy_cube_1', toyCubeGeo, matPrimary));
    innerBlock1.position.set(-0.20 * S, floorTopY + L.miniSize * 0.5 - 0.004 * S, 0.08 * S);
    innerBlock1.rotation.y = 0.28;
    animGroup.add(innerBlock1);

    const innerBlock2 = makeMesh('block_toy_cube_2', toyCubeGeo, matSecondary);
    innerBlock2.position.set(0.18 * S, floorTopY + L.miniSize * 0.5 - 0.004 * S, -0.10 * S);
    innerBlock2.rotation.y = -0.42;
    animGroup.add(innerBlock2);

    const floorCompanion = markNamedPart(makeMesh('block_companion_mini', toyCubeGeo, matTertiary));
    const compX = -(L.baseW * 0.5 + L.miniSize * 0.62 + 0.08 * S);
    const compZ = L.baseW * 0.26;
    floorCompanion.position.set(compX, L.miniSize * 0.5, compZ);
    floorCompanion.rotation.y = 0.36;
    animGroup.add(floorCompanion);
    toyCubeGeo.dispose();

    const ballGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(L.rBall, 18, 14));
    const toyBall = makeMesh('block_toy_ball', ballGeo, matTertiary);
    toyBall.position.set(0.16 * S, floorTopY + L.rBall - 0.004 * S, 0.18 * S);
    animGroup.add(toyBall);
    ballGeo.dispose();

    const plushStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStar2D(0.17 * S, 0.082 * S), 0.085 * S, 0.018 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const plushStar = markNamedPart(makeMesh('block_surprise_star', plushStarGeo, matGlow, false));
    plushStar.position.set(-0.18 * S, floorTopY + L.miniSize + 0.042 * S, 0.08 * S);
    plushStar.rotation.y = 0.52;
    animGroup.add(plushStar);
    plushStarGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.015, L.lidH, L.baseW * 1.015, 0.026 * S, 2, L.smoothness));
  const lidMesh = markNamedPart(makeMesh('block_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseW * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.90, 0.024 * S, L.baseW * 0.90, 0.010 * S, 2, L.smoothness));
  const lidTrim = makeMesh('block_lid_trim', lidTrimGeo, matSecondary);
  lidTrim.position.set(0, L.lidH + 0.004 * S, L.baseW * 0.5);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const matDecalTop = makeBlockFaceDecal('mat_block_decal_top', '123', pal.secondary, pal.primary, false);
  mountSurfaceDecal('block_decal_top', lidTrim, matDecalTop, [L.baseW * 0.76, L.baseW * 0.76], {
    face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: lidOffset
  });

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.024 * S, 0.009 * S, 2, L.smoothness));
  const lidHasp = makeMesh('block_lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, 0.012 * S, L.baseW + 0.016 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  if (hasTopStuds) {
    const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rStud, 0],
      [L.rStud, L.studH * 0.76],
      [L.rStud * 0.93, L.studH * 0.92],
      [L.rStud * 0.80, L.studH],
      [0, L.studH]
    ], 20));
    const studOff = L.baseW * 0.24;
    const studMats = [matPrimary, matSecondary, matTertiary, matPrimary];
    const studCoords = [[-studOff, -studOff], [studOff, -studOff], [-studOff, studOff], [studOff, studOff]];
    for (let i = 0; i < studCoords.length; i++) {
      const [sx, sz] = studCoords[i];
      const stud = makeMesh(`block_stud_${i + 1}`, studGeo, studMats[i]);
      stud.position.set(sx, L.lidH + 0.010 * S, L.baseW * 0.5 + sz);
      lidOffset.add(stud);
    }
    studGeo.dispose();
  } else {
    const medallionGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.14 * S, 0], [0.12 * S, 0.026 * S], [0, 0.032 * S]
    ], 8)));
    const medallion = makeMesh('block_top_medallion', medallionGeo, matBrass);
    medallion.position.set(0, L.lidH + 0.012 * S, L.baseW * 0.5);
    lidOffset.add(medallion);
    medallionGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + (hasTopStuds ? L.studH + 0.010 * S : 0.018 * S), L.baseW * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_block_body',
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