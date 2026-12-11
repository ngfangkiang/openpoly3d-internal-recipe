// Asset: wooden_toy_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Heirloom wooden ABC toy block with recessed painted panels, joinery dowels, optional block stack & glow-in-the-dark star inlay

export const meta = {
  id: 'wooden_toy_block',
  name: 'Wooden Toy Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stackable_toy', 'customizable_colorway', 'glow_in_dark'],
  sceneTags: ['toy', 'wooden', 'block', 'alphabet', 'nursery', 'casual', 'playroom', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the wooden toy block stack for placing additional toys or figurines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'natural_montessori']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.42,
      step: 0.02
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCornerClasps: {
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
      label: 'Classic ABC Twin Stack',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 0.30, stackCount: 2, hasCornerClasps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Montessori Cube',
      values: { colorway: 'natural_montessori', accentColor: '', blockSize: 0.22, stackCount: 1, hasCornerClasps: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Playroom Tower',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 0.40, stackCount: 3, hasCornerClasps: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glow-in-Dark Nursery Stack',
      values: { colorway: 'pastel_nursery', accentColor: '#00E5FF', blockSize: 0.32, stackCount: 2, hasCornerClasps: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Natural Beech Spire',
      values: { colorway: 'natural_montessori', accentColor: '#FF9E2C', blockSize: 0.36, stackCount: 3, hasCornerClasps: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'colorful_ring_stacker',
    'playroom_toy_chest',
    'wooden_rocking_horse'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'natural_montessori'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.22, 0.42, 0.30);
  const stackCount = clampInt(options.stackCount, 1, 3, 2);
  const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, stackCount, hasCornerClasps, nightMode, scale: scaleVal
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
    classic_primary: {
      wood: '#C89B62',
      woodDark: '#8E6234',
      primary: '#D1434B',
      secondary: '#2F6FD6',
      tertiary: '#3B8C5A',
      cream: '#FFF5E1',
      brass: '#D4A24C',
      felt: '#4A433C',
      glow: '#FFCA3A'
    },
    pastel_nursery: {
      wood: '#D9B68C',
      woodDark: '#A67F54',
      primary: '#E88AA4',
      secondary: '#7DB7E8',
      tertiary: '#8CD1A6',
      cream: '#FFF9F0',
      brass: '#E2BE78',
      felt: '#6D6560',
      glow: '#00E5FF'
    },
    natural_montessori: {
      wood: '#BE8E56',
      woodDark: '#7C542C',
      primary: '#B85D3B',
      secondary: '#527866',
      tertiary: '#C99B3B',
      cream: '#F7ECD8',
      brass: '#C79642',
      felt: '#3F3A34',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const size = blockSize * S;
  const footH = 0.008 * S;
  const rBevel = size * 0.085;
  const frameD = 0.020 * S;
  const recessDepth = 0.009 * S;
  const baseTopY = footH + size + 0.014 * S;

  const midSize = size * 0.78;
  const midY = baseTopY - 0.003 * S;
  const midTopY = midY + midSize + 0.012 * S;

  const roofW = midSize * 0.96;
  const roofH = midSize * 0.68;
  const roofD = midSize * 0.86;
  const roofY = midTopY - 0.003 * S;
  const stackTopY = stackCount === 1 ? baseTopY : (stackCount === 2 ? midTopY : roofY + roofH);

  const L = strictLayout({
    S, size, footH, rBevel, frameD, recessDepth, baseTopY,
    midSize, midY, midTopY, roofW, roofH, roofD, roofY, stackTopY,
    stackCount, hasCornerClasps,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_block_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matPrimary = makeMat('mat_block_paint_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matSecondary = makeMat('mat_block_paint_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTertiary = makeMat('mat_block_paint_tertiary', 'secondary_trim', {
    color: pal.tertiary, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matCream = makeMat('mat_block_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.48, metalness: 0.02
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_block_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_block_glow_inlay', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_wood_dark) matByName.mat_block_wood_dark.color.set(p.woodDark);
    if (matByName.mat_block_paint_primary) matByName.mat_block_paint_primary.color.set(p.primary);
    if (matByName.mat_block_paint_secondary) matByName.mat_block_paint_secondary.color.set(p.secondary);
    if (matByName.mat_block_paint_tertiary) matByName.mat_block_paint_tertiary.color.set(p.tertiary);
    if (matByName.mat_block_cream) matByName.mat_block_cream.color.set(p.cream);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_felt) matByName.mat_block_felt.color.set(p.felt);
    if (matByName.mat_block_glow_inlay) {
      matByName.mat_block_glow_inlay.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow_inlay, gHex, 0.0);
      setNightEmissive(matByName.mat_block_glow_inlay, gHex, 1.35);
    }
  });

  const makeFaceDecalMat = (matName, label, bgHex, fgHex, borderHex, isStar) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = borderHex;
    ctx2d.lineWidth = Math.round(w * 0.055);
    ctx2d.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
    ctx2d.strokeStyle = fgHex;
    ctx2d.lineWidth = Math.round(w * 0.018);
    ctx2d.strokeRect(w * 0.13, h * 0.13, w * 0.74, h * 0.74);

    if (isStar) {
      ctx2d.fillStyle = fgHex;
      ctx2d.beginPath();
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOut = w * 0.27;
      const rIn = w * 0.115;
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? rOut : rIn;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    } else {
      ctx2d.fillStyle = fgHex;
      ctx2d.font = `900 ${Math.round(h * 0.56)}px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif`;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(label, w * 0.5, h * 0.53, w * 0.66);
    }
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.04 });

  const makeStarGeo = (rOuter, rInner, depth) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? rOuter : rInner;
      pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, depth, depth * 0.22, {
      axis: 'y', cornerRadius: rOuter * 0.06, bevelSegments: 1
    }));
  };

  const buildCubeBlock = (prefix, cubeSize, faceConfigs, opts) => {
    const grp = makeGroup(`${prefix}_group`);
    const halfC = cubeSize * 0.5;
    const rCBevel = cubeSize * 0.085;
    const fSpan = cubeSize * 0.78;
    const fBorder = cubeSize * 0.072;
    const fDepth = L.frameD * (cubeSize / L.size);
    const fRecess = L.recessDepth * (cubeSize / L.size);
    const fOffset = halfC + fDepth * 0.5 - 0.006 * S;
    const inlaySpan = fSpan - fBorder * 2 - 0.004 * S;
    const inlayThick = 0.005 * S;
    const inlayOffset = halfC + (fDepth - 0.006 * S) - fRecess + inlayThick * 0.5;

    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(cubeSize, cubeSize, cubeSize, rCBevel, 2, L.smoothness));
    const coreMesh = markNamedPart(makeMesh(`${prefix}_core`, coreGeo, matWood));
    coreMesh.position.set(0, halfC, 0);
    grp.add(coreMesh);
    coreGeo.dispose();

    for (const fc of faceConfigs) {
      const isX = fc.face === '+x' || fc.face === '-x';
      const isY = fc.face === '+y';
      const sgn = fc.face.startsWith('-') ? -1 : 1;
      const wF = isX ? fDepth : fSpan;
      const hF = isY ? fDepth : fSpan;
      const dF = (!isX && !isY) ? fDepth : fSpan;

      const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(wF, hF, dF, fBorder, fRecess, 0.004 * S, { upAxis: fc.face }));
      const panelMesh = makeMesh(`${prefix}_frame_${fc.tag}`, panelGeo, fc.frameMat);
      panelMesh.position.set(
        isX ? sgn * fOffset : 0,
        isY ? halfC + fOffset : halfC,
        (!isX && !isY) ? sgn * fOffset : 0
      );
      grp.add(panelMesh);
      panelGeo.dispose();

      const wI = isX ? inlayThick : inlaySpan;
      const hI = isY ? inlayThick : inlaySpan;
      const dI = (!isX && !isY) ? inlayThick : inlaySpan;
      const inlayGeo = makeRoundedBox(wI, hI, dI, 0.002 * S, 1, 2.4);
      const inlayMesh = makeMesh(`${prefix}_inlay_${fc.tag}`, inlayGeo, matCream);
      inlayMesh.position.set(
        isX ? sgn * inlayOffset : 0,
        isY ? halfC + inlayOffset : halfC,
        (!isX && !isY) ? sgn * inlayOffset : 0
      );
      grp.add(inlayMesh);
      inlayGeo.dispose();

      const decalMat = makeFaceDecalMat(
        `mat_${prefix}_decal_${fc.tag}`,
        fc.label,
        pal.cream,
        fc.fgHex,
        fc.borderHex,
        Boolean(fc.isStar)
      );
      mountSurfaceDecal(`${prefix}_decal_${fc.tag}`, inlayMesh, decalMat, [inlaySpan * 0.90, inlaySpan * 0.90], {
        face: fc.face,
        surfaceOffset: 0.0042 * S,
        parent: grp
      });
    }

    const rDowel = cubeSize * 0.026;
    const dowelGeo = new THREE.CylinderGeometry(rDowel, rDowel, 0.016 * S, 8);
    const dowelInset = halfC - cubeSize * 0.11;
    let dIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        dIdx++;
        const dTop = makeMesh(`${prefix}_dowel_top_${dIdx}`, dowelGeo, matWoodDark);
        dTop.position.set(sx * dowelInset, cubeSize - 0.003 * S, sz * dowelInset);
        grp.add(dTop);

        if (opts.bottomDowels) {
          const dSide = makeMesh(`${prefix}_dowel_front_${dIdx}`, dowelGeo, matWoodDark);
          dSide.rotation.x = Math.PI * 0.5;
          dSide.position.set(sx * dowelInset, halfC + sz * dowelInset * 0.78, halfC - 0.003 * S);
          grp.add(dSide);
        }
      }
    }
    dowelGeo.dispose();

    if (opts.cornerClasps) {
      const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(cubeSize * 0.13, cubeSize * 0.13, cubeSize * 0.13, cubeSize * 0.024, 1, 2.8));
      const studGeo = new THREE.SphereGeometry(cubeSize * 0.018, 8, 6);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
            const clasp = makeMesh(`${prefix}_clasp_${cTag}`, claspGeo, matBrass);
            clasp.position.set(
              sx * (halfC - cubeSize * 0.045),
              halfC + sy * (halfC - cubeSize * 0.045),
              sz * (halfC - cubeSize * 0.045)
            );
            grp.add(clasp);

            if (sy > 0 && sz > 0) {
              const stud = makeMesh(`${prefix}_stud_${cTag}`, studGeo, matGlow, false);
              stud.position.set(
                sx * (halfC - cubeSize * 0.032),
                halfC + sy * (halfC - cubeSize * 0.032),
                sz * (halfC + 0.018 * S)
              );
              grp.add(stud);
            }
          }
        }
      }
      claspGeo.dispose();
      studGeo.dispose();
    }

    if (opts.topStarRelief) {
      const starGeo = makeStarGeo(cubeSize * 0.17, cubeSize * 0.075, 0.014 * S);
      const starMesh = markNamedPart(makeMesh(`${prefix}_star_relief`, starGeo, matGlow, false));
      starMesh.position.set(0, halfC + inlayOffset + 0.006 * S, 0);
      grp.add(starMesh);
      starGeo.dispose();
    }

    return grp;
  };

  // 4 felt corner pads under the base block so it rests cleanly at y = 0
  const footGeo = new THREE.CylinderGeometry(L.size * 0.085, L.size * 0.095, L.footH + 0.006 * S, 10);
  let fIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fIdx++;
      const foot = makeMesh(`block_base_foot_${fIdx}`, footGeo, matFelt);
      foot.position.set(sx * (L.size * 0.34), (L.footH + 0.006 * S) * 0.5, sz * (L.size * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseFaces = [
    { face: '+z', tag: 'front', label: 'A', frameMat: matPrimary, fgHex: pal.primary, borderHex: pal.primary },
    { face: '-z', tag: 'back', label: 'B', frameMat: matSecondary, fgHex: pal.secondary, borderHex: pal.secondary },
    { face: '+x', tag: 'left', label: '1', frameMat: matTertiary, fgHex: pal.tertiary, borderHex: pal.tertiary },
    { face: '-x', tag: 'right', label: '2', frameMat: matPrimary, fgHex: pal.primary, borderHex: pal.primary },
    { face: '+y', tag: 'top', label: '', frameMat: matSecondary, fgHex: pal.secondary, borderHex: pal.secondary, isStar: true }
  ];

  const baseBlock = buildCubeBlock('block_base', L.size, baseFaces, {
    bottomDowels: true,
    cornerClasps: L.hasCornerClasps,
    topStarRelief: L.stackCount === 1
  });
  baseBlock.position.set(0, L.footH, 0);
  animGroup.add(baseBlock);

  // Sculpted front lower-corner wooden emblem pin on base block for tactile depth
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [0, 0.016 * S], [0.016 * S, 0], [0, -0.016 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const badgeMesh = markNamedPart(makeMesh('block_base_front_badge', badgeGeo, matGlow, false));
  badgeMesh.position.set(L.size * 0.36, L.footH + L.size * 0.14, L.size * 0.5 + 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  if (L.stackCount >= 2) {
    const midFaces = [
      { face: '+z', tag: 'front', label: 'C', frameMat: matSecondary, fgHex: pal.secondary, borderHex: pal.secondary },
      { face: '-z', tag: 'back', label: 'D', frameMat: matTertiary, fgHex: pal.tertiary, borderHex: pal.tertiary },
      { face: '+x', tag: 'left', label: '3', frameMat: matPrimary, fgHex: pal.primary, borderHex: pal.primary },
      { face: '-x', tag: 'right', label: '4', frameMat: matSecondary, fgHex: pal.secondary, borderHex: pal.secondary },
      { face: '+y', tag: 'top', label: '', frameMat: matTertiary, fgHex: pal.tertiary, borderHex: pal.tertiary, isStar: true }
    ];
    const midBlock = buildCubeBlock('block_mid', L.midSize, midFaces, {
      bottomDowels: false,
      cornerClasps: L.hasCornerClasps,
      topStarRelief: L.stackCount === 2
    });
    midBlock.position.set(0, L.midY, 0);
    midBlock.rotation.y = 0.24;
    animGroup.add(midBlock);
  }

  if (L.stackCount >= 3) {
    const roofGroup = makeGroup('block_roof_group');
    const prismPts = [
      [-L.roofW * 0.5, 0],
      [L.roofW * 0.5, 0],
      [0, L.roofH]
    ];
    const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.roofD, 0.012 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const prismMesh = markNamedPart(makeMesh('block_roof_prism', prismGeo, matPrimary));
    prismMesh.position.set(0, 0, 0);
    roofGroup.add(prismMesh);
    prismGeo.dispose();

    const gablePts = [
      [-L.roofW * 0.31, L.roofH * 0.14],
      [L.roofW * 0.31, L.roofH * 0.14],
      [0, L.roofH * 0.72]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.008 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const [gTag, sz] of [['front', 1], ['back', -1]]) {
      const gable = makeMesh(`block_roof_gable_${gTag}`, gableGeo, matCream);
      gable.position.set(0, 0, sz * (L.roofD * 0.5 + 0.006 * S));
      roofGroup.add(gable);
    }
    gableGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, L.roofD + 0.012 * S, 0.007 * S, 1, 2.5));
    const ridgeCap = makeMesh('block_roof_ridge_cap', ridgeGeo, matWood);
    ridgeCap.position.set(0, L.roofH - 0.006 * S, 0);
    roofGroup.add(ridgeCap);
    ridgeGeo.dispose();

    const starCrestGeo = makeStarGeo(L.roofW * 0.15, L.roofW * 0.065, 0.014 * S);
    const starCrest = markNamedPart(makeMesh('block_roof_star_crest', starCrestGeo, matGlow, false));
    starCrest.rotation.x = Math.PI * 0.5;
    starCrest.position.set(0, L.roofH * 0.40, L.roofD * 0.5 + 0.014 * S);
    roofGroup.add(starCrest);
    starCrestGeo.dispose();

    roofGroup.position.set(0, L.roofY, 0);
    roofGroup.rotation.y = -0.16;
    animGroup.add(roofGroup);
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_toy_block',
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