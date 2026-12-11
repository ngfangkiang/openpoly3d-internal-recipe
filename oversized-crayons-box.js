// Asset: oversized_crayons_box | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized hinged crayon box with dual-tier rainbow crayons, printed decals, and spilled floor cluster.

export const meta = {
  id: 'oversized_crayons_box',
  name: 'Oversized Crayons Box',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['crayons', 'toy', 'stationery', 'oversized', 'colorful', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow box cavity for oversized art pickups or sparkles',
    top_stack: 'Top center of hinged flip-top lid for stacking small toys or props',
    slot_1: 'Front-left floor staging spot beside the crayon box'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'pastel_studio', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.10,
      step: 0.06
    },
    hasSpilledCrayons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Jumbo Box',
      values: { colorway: 'classic_yellow', accentColor: '', boxWidth: 0.86, hasSpilledCrayons: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Pastel',
      values: { colorway: 'pastel_studio', accentColor: '', boxWidth: 0.62, hasSpilledCrayons: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega 16-Pack Open',
      values: { colorway: 'classic_yellow', accentColor: '', boxWidth: 1.10, hasSpilledCrayons: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Glow',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', boxWidth: 0.92, hasSpilledCrayons: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Tidy Box',
      values: { colorway: 'pastel_studio', accentColor: '#FF8A80', boxWidth: 1.04, hasSpilledCrayons: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oversized_pencil_cup',
    'giant_rubber_eraser',
    'colorful_doodle_sketchpad',
    'toy_building_blocks_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'pastel_studio', 'neon_arcade'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.62, 1.10, 0.86);
  const hasSpilledCrayons = options.hasSpilledCrayons !== undefined ? Boolean(options.hasSpilledCrayons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSpilledCrayons, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_yellow: {
      box: '#F7C948', trim: '#2E8B57', trimDark: '#23303E', wrapper: '#FFF4DC',
      metal: '#C5CFD8', star: '#FF5252', sharpener: '#2F6FD6',
      crayons: ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA']
    },
    pastel_studio: {
      box: '#F9D8D6', trim: '#6CC4B5', trimDark: '#4D4756', wrapper: '#FFFBF2',
      metal: '#D9C2A3', star: '#FF8A80', sharpener: '#F4A261',
      crayons: ['#FF6F7D', '#FFA96B', '#FFE066', '#6BD490', '#64B5F6', '#B388EB']
    },
    neon_arcade: {
      box: '#2B2F4A', trim: '#FF3B6B', trimDark: '#191C2E', wrapper: '#E6EEF8',
      metal: '#B8C4D0', star: '#00E5FF', sharpener: '#FF9E2C',
      crayons: ['#FF2E63', '#FF9A00', '#F9ED69', '#08D9D6', '#3A86FF', '#9B5DE5']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const starHex = resolveHex(accentColor, pal.star);

  const S = scaleVal;
  const colsPerRow = Math.max(4, Math.min(8, Math.round(boxWidth / 0.14)));
  const boxW = boxWidth * S;
  const boxH = 0.88 * S;
  const boxD = 0.34 * S;
  const footH = 0.044 * S;
  const wallT = 0.032 * S;
  const cavityDepth = boxH * 0.78;
  const cavityFloorY = footH + boxH - cavityDepth;
  const lidH = 0.16 * S;
  const lidArchH = 0.075 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallT * 2 - 0.016 * S;
  const innerD = boxD - wallT * 2 - 0.016 * S;
  const rCrayon = Math.min((innerW / colsPerRow) * 0.41, innerD * 0.21);
  const crayonLen = 0.80 * S;
  const backRiserH = 0.075 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, colsPerRow, boxW, boxH, boxD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, innerW, innerD, rCrayon, crayonLen,
    backRiserH, smooth
  });

  const matBox = makeMat('mat_crayon_box', 'primary_surface', {
    color: pal.box, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_crayon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.04, aoMode: 'warm'
  });
  const matTrimDark = makeMat('mat_crayon_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.72, metalness: 0.05
  });
  const matWrapper = makeMat('mat_crayon_wrapper', 'cloth_accent', {
    color: pal.wrapper, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold', normalScale: 0.16
  });
  const matMetal = makeMat('mat_crayon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSharpener = makeMat('mat_crayon_sharpener', 'secondary_trim', {
    color: pal.sharpener, roughness: 0.36, metalness: 0.06
  });
  const matStar = makeMat('mat_crayon_star', 'emissive_core', {
    color: starHex, roughness: 0.12, metalness: 0.15,
    emissive: starHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: starHex, dayEmissiveIntensity: 0.16,
    nightEmissive: starHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const crayonMats = pal.crayons.map((hex, idx) =>
    makeMat(`mat_wax_${idx}`, 'primary_surface', {
      color: hex, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const sHex = rHex(applied.accentColor, p.star);
    if (matByName.mat_crayon_box) matByName.mat_crayon_box.color.set(p.box);
    if (matByName.mat_crayon_trim) matByName.mat_crayon_trim.color.set(p.trim);
    if (matByName.mat_crayon_dark) matByName.mat_crayon_dark.color.set(p.trimDark);
    if (matByName.mat_crayon_wrapper) matByName.mat_crayon_wrapper.color.set(p.wrapper);
    if (matByName.mat_crayon_metal) matByName.mat_crayon_metal.color.set(p.metal);
    if (matByName.mat_crayon_sharpener) matByName.mat_crayon_sharpener.color.set(p.sharpener);
    if (matByName.mat_crayon_star) {
      matByName.mat_crayon_star.color.set(sHex);
      setDayEmissive(matByName.mat_crayon_star, sHex, 0.16);
      setNightEmissive(matByName.mat_crayon_star, sHex, 1.35);
    }
    p.crayons.forEach((hex, idx) => {
      const m = matByName[`mat_wax_${idx}`];
      if (m) m.color.set(hex);
    });
  });

  // 1. Hollow Box Base & Grounded Plinth Bumper
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW + 0.028 * S, L.footH, L.boxD + 0.028 * S, 0.016 * S, 2, L.smooth
  ));
  const plinthMesh = markNamedPart(makeMesh('crayon_box_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(
    L.boxW, L.boxH, L.boxD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('crayon_box_base', baseGeo, matBox));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Internal stadium-stepped riser for rear crayon row
  const riserGeo = makeRoundedBox(
    L.innerW - 0.008 * S, L.backRiserH, L.innerD * 0.46, 0.008 * S, 1, 2.5
  );
  const riserMesh = makeMesh('crayon_box_back_riser', riserGeo, matTrimDark);
  riserMesh.position.set(0, L.cavityFloorY + L.backRiserH * 0.5, -L.innerD * 0.25);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  // Corner bumper guards, upper chevron accent bands, and side grip ribs
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.044 * S, L.boxH + 0.008 * S, 0.044 * S, 0.012 * S, 2, L.smooth
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cGuard = makeMesh(`crayon_box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      cGuard.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(cGuard);

      const rivet = makeMesh(`crayon_box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.footH + L.boxH * 0.86, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    const sideRibGeo = makeRoundedBox(0.022 * S, L.boxH * 0.42, L.boxD * 0.52, 0.008 * S, 1, L.smooth);
    const sideRib = makeMesh(`crayon_box_side_grip_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.boxH * 0.48, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front & back upper collar trim bars
  const collarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.06 * S, 0.056 * S, 0.020 * S, 0.008 * S, 1, L.smooth));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const bar = makeMesh(`crayon_box_collar_${tag}`, collarBarGeo, matTrim);
    bar.position.set(0, L.lidHingeY - 0.052 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(bar);
  }
  collarBarGeo.dispose();

  // Front clasp plate & glowing star affordance badge
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.056 * S, -0.056 * S], [0, -0.082 * S], [-0.056 * S, -0.056 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('crayon_box_clasp_plate', claspPlateGeo, matMetal));
  claspPlate.position.set(0, L.lidHingeY - 0.052 * S, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? 0.036 * S : 0.016 * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const starBadge = markNamedPart(makeMesh('crayon_box_star_badge', starGeo, matStar, false));
  starBadge.position.set(0, L.lidHingeY - 0.052 * S, L.boxD * 0.5 + 0.026 * S);
  animGroup.add(starBadge);
  starGeo.dispose();

  // 2. Printed Front & Back Canvas Decals
  const totalPackCount = L.colsPerRow * 2;
  const matFrontDecal = makeCanvasDecal('mat_crayon_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.box;
    ctx2d.fillRect(0, 0, w, h);

    // Rainbow stripe band across bottom
    const stripeH = 38;
    const stripeW = w / pal.crayons.length;
    pal.crayons.forEach((c, i) => {
      ctx2d.fillStyle = c;
      ctx2d.fillRect(i * stripeW, h - stripeH - 22, stripeW + 1, stripeH);
    });

    // Wavy top decorative border
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.beginPath();
    for (let x = 0; x <= w; x += 32) {
      ctx2d.arc(x + 16, 52, 16, 0, Math.PI, false);
    }
    ctx2d.fill();

    // Central oval badge
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.45, w * 0.39, h * 0.24, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.trimDark;
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JUMBO', w * 0.5, h * 0.39, w * 0.66);

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('CRAYONS', w * 0.5, h * 0.52, w * 0.68);

    // Pack count pill
    ctx2d.fillStyle = pal.trimDark;
    ctx2d.fillRect(w * 0.26, h * 0.72, w * 0.48, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(`${totalPackCount} COLOR PACK`, w * 0.5, h * 0.72 + 23, w * 0.44);
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('crayon_box_front_label', baseMesh, matFrontDecal, [L.boxW * 0.78, L.boxH * 0.68], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crayon_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.trimDark;
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COLOR PALETTE', w * 0.5, 70, w * 0.8);

    // Swatch chips
    const swW = (w - 96) / 3;
    pal.crayons.forEach((c, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      ctx2d.fillStyle = c;
      ctx2d.fillRect(48 + col * swW + 8, 112 + row * 92, swW - 16, 68);
    });

    // Barcode & Non-toxic note
    ctx2d.fillStyle = pal.trimDark;
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 7 : 3;
      ctx2d.fillRect(72 + i * 15, h - 125, bw, 58);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NON-TOXIC · WASHABLE WAX', w * 0.5, h - 38, w * 0.84);
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('crayon_box_back_label', baseMesh, matBackDecal, [L.boxW * 0.76, L.boxH * 0.66], {
    face: '-z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Shared Watertight Oversized Crayon Geometries (Wax Core + Paper Wrapper + Accent Bands)
  const rWax = L.rCrayon;
  const tipH = rWax * 2.15;
  const shaftH = L.crayonLen - tipH;
  const crayonSeg = lodSeg(12, 8);

  const waxGeo = makeLatheProfile([
    [0, 0],
    [rWax * 0.90, 0],
    [rWax, rWax * 0.14],
    [rWax, shaftH],
    [rWax * 0.86, shaftH + tipH * 0.18],
    [rWax * 0.28, shaftH + tipH * 0.90],
    [rWax * 0.14, L.crayonLen - rWax * 0.06],
    [0, L.crayonLen]
  ], crayonSeg);

  const rWrap = rWax + 0.004 * S;
  const wrapBot = shaftH * 0.10;
  const wrapTop = shaftH * 0.90;
  const wrapperGeo = makeLatheProfile([
    [0, wrapBot],
    [rWrap * 0.96, wrapBot],
    [rWrap, wrapBot + 0.006 * S],
    [rWrap, wrapTop - 0.006 * S],
    [rWrap * 0.96, wrapTop],
    [0, wrapTop]
  ], crayonSeg);

  const rStripe = rWrap + 0.003 * S;
  const bandH = 0.024 * S;
  const bandGeo = makeLatheProfile([
    [0, 0],
    [rStripe, 0],
    [rStripe, bandH],
    [0, bandH]
  ], crayonSeg);

  const buildCrayonUnit = (prefix, colorIdx, parentNode) => {
    const grp = new THREE.Group();
    grp.name = prefix;
    const waxMat = crayonMats[colorIdx % crayonMats.length];
    const waxMesh = makeMesh(`${prefix}_wax`, waxGeo, waxMat);
    const wrapMesh = makeMesh(`${prefix}_wrap`, wrapperGeo, matWrapper);
    const bandBot = makeMesh(`${prefix}_band_b`, bandGeo, matTrimDark);
    bandBot.position.y = wrapBot + 0.036 * S;
    const bandTop = makeMesh(`${prefix}_band_t`, bandGeo, matTrimDark);
    bandTop.position.y = wrapTop - 0.036 * S - bandH;
    grp.add(waxMesh, wrapMesh, bandBot, bandTop);
    parentNode.add(grp);
    return grp;
  };

  // Populate 2 stadium-stepped rows strictly inside cavity bounds
  const colStep = L.innerW / L.colsPerRow;
  const rowConfigs = [
    { tag: 'front', z: L.innerD * 0.25, baseY: L.cavityFloorY + 0.004 * S, colorShift: 0 },
    { tag: 'back', z: -L.innerD * 0.25, baseY: L.cavityFloorY + L.backRiserH + 0.002 * S, colorShift: 2 }
  ];

  // Ensure closed lid clears the tallest crayon tips cleanly
  const maxSafeCrayonTop = L.lidHingeY + L.lidH + L.lidArchH - 0.038 * S;
  for (const row of rowConfigs) {
    for (let c = 0; c < L.colsPerRow; c++) {
      const cx = -L.innerW * 0.5 + colStep * (c + 0.5);
      const jitterY = (rand() - 0.5) * 0.018 * S;
      const seatedY = Math.min(row.baseY + jitterY, maxSafeCrayonTop - L.crayonLen);
      const unit = buildCrayonUnit(`crayon_${row.tag}_${c + 1}`, c + row.colorShift, animGroup);
      unit.position.set(cx, seatedY, row.z);
      unit.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI * 2, (rand() - 0.5) * 0.04);
    }
  }

  // 4. Hinged Flip-Top Lid (`lid_pivot` Zeroed Rest Pose -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.boxW * 1.01, L.boxW * 0.99, L.lidH, L.boxD * 1.01, L.boxD * 0.99, L.lidArchH,
    { hollow: true, wallThickness: 0.026 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crayon_box_lid', lidGeo, matBox));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid front tuck lip + thumb pull tab
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.94, 0.036 * S, 0.022 * S, 0.008 * S, 1, L.smooth));
  const lidLip = makeMesh('crayon_box_lid_lip', lidLipGeo, matTrim);
  lidLip.position.set(0, 0.018 * S, L.boxD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.026 * S, 0.010 * S, 1, L.smooth));
  const lidTab = markNamedPart(makeMesh('crayon_box_lid_tab', tabGeo, matMetal));
  lidTab.position.set(0, -0.008 * S, L.boxD + 0.014 * S);
  lidOffset.add(lidTab);
  tabGeo.dispose();

  // Rear hinge knuckles bridging box back and lid
  const rKnuckle = 0.018 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [rKnuckle, -0.055 * S], [rKnuckle, 0.055 * S], [0, 0.055 * S]
  ], 10);
  for (const [kIdx, kx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const knuckle = makeMesh(`crayon_box_hinge_${kIdx}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, 0, -0.006 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Top-down view lid emblem decal
  const matTopDecal = makeCanvasDecal('mat_crayon_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.box;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, h * 0.38, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JUMBO ART SET', w * 0.5, h * 0.5, w * 0.86);
  }, { width: 512, height: 192, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('crayon_box_top_label', lidMesh, matTopDecal, [L.boxW * 0.72, L.boxD * 0.56], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 5. Optional Spilled Crayons & Chunky Sharpener Cluster (Sum-of-Radii Grounded)
  if (hasSpilledCrayons) {
    const spillZ1 = L.boxD * 0.5 + L.rCrayon + 0.14 * S;
    const spilled1 = buildCrayonUnit('spilled_crayon_1', 0, animGroup);
    spilled1.rotation.set(0, 0.42, -Math.PI * 0.5);
    spilled1.position.set(-0.08 * S, L.rCrayon, spillZ1);

    const spillZ2 = spillZ1 + L.rCrayon * 2.5 + 0.07 * S;
    const spilled2 = buildCrayonUnit('spilled_crayon_2', 4, animGroup);
    spilled2.rotation.set(0, -0.28, Math.PI * 0.5);
    spilled2.position.set(0.32 * S, L.rCrayon, spillZ2);

    // Chunky oversized wedge sharpener seated flat on y = 0 at front-left
    const sharpW = 0.16 * S;
    const sharpH = 0.11 * S;
    const sharpD = 0.19 * S;
    const sharpX = -L.boxW * 0.5 - sharpW * 0.5 - 0.07 * S;
    const sharpZ = L.boxD * 0.22;

    const sharpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(sharpW, sharpH, sharpD, 0.018 * S, 2, L.smooth, 0.90));
    const sharpBody = markNamedPart(makeMesh('crayon_sharpener_body', sharpBodyGeo, matSharpener));
    sharpBody.position.set(sharpX, sharpH * 0.5, sharpZ);
    sharpBody.rotation.y = 0.35;
    animGroup.add(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = makeRoundedBox(sharpW * 0.54, 0.010 * S, sharpD * 0.62, 0.003 * S, 1, 2.5);
    const bladeMesh = makeMesh('crayon_sharpener_blade', bladeGeo, matMetal);
    bladeMesh.position.set(sharpX, sharpH + 0.003 * S, sharpZ);
    bladeMesh.rotation.y = 0.35;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const rScrew = 0.013 * S;
    const screwGeo = makeLatheProfile([[0, 0], [rScrew, 0], [rScrew, 0.012 * S], [0, 0.012 * S]], 8);
    const screwMesh = makeMesh('crayon_sharpener_screw', screwGeo, matTrimDark);
    screwMesh.position.set(sharpX, sharpH + 0.007 * S, sharpZ);
    animGroup.add(screwMesh);
    screwGeo.dispose();
  }

  waxGeo.dispose();
  wrapperGeo.dispose();
  bandGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.boxW * 0.5 - 0.16 * S, 0, L.boxD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crayon_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_crayon_box_lid',
    type: 'box',
    parentNode: lidOffset,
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