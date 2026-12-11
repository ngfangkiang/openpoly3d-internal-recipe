// Asset: pastel_chalk_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged wooden/tin artist pastel chalk box with fluted tray, paper-wrapped chalk sticks, and foreground blending kit.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, Zeroed Rest Pose via lid_open_offset).

export const meta = {
  id: 'pastel_chalk_set',
  name: 'Pastel Chalk Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['art', 'pastel', 'chalk', 'stationery', 'craft', 'studio', 'box'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of chalk tray cavity for swapping art tools or pigment pickups',
    top_stack: 'Top center of hinged box lid for stacking sketchbooks or small studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_birch',
      options: ['studio_birch', 'walnut_atelier', 'mint_tin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasLooseChalks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Studio Birch 8-Set',
      values: { colorway: 'studio_birch', accentColor: '', stickCount: 8, hasLooseChalks: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Tin 6-Set',
      values: { colorway: 'mint_tin', accentColor: '', stickCount: 6, hasLooseChalks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Atelier 12-Set',
      values: { colorway: 'walnut_atelier', accentColor: '', stickCount: 12, hasLooseChalks: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Studio Night Set',
      values: { colorway: 'walnut_atelier', accentColor: '#00E5FF', stickCount: 10, hasLooseChalks: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mint Case Ajar',
      values: { colorway: 'mint_tin', accentColor: '#FF9E2C', stickCount: 12, hasLooseChalks: false, openAmount: 0.25, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_art_easel',
    'ceramic_paint_palette',
    'charcoal_sketch_book',
    'brass_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_birch', 'walnut_atelier', 'mint_tin'], 'studio_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickCount = clampInt(Math.round(clamp(options.stickCount, 6, 12, 8) / 2) * 2, 6, 12, 8);
  const hasLooseChalks = options.hasLooseChalks !== undefined ? Boolean(options.hasLooseChalks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickCount, hasLooseChalks, openAmount, nightMode, scale: scaleVal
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
    studio_birch:   { box: '#C99B6B', trim: '#9B6C40', hardware: '#D4A24C', liner: '#383B45', paper: '#FFF6E5', gem: '#FF6F8E' },
    walnut_atelier: { box: '#6E4726', trim: '#4B2E18', hardware: '#E2B45A', liner: '#2B2D36', paper: '#F7ECD8', gem: '#FF9E2C' },
    mint_tin:       { box: '#7EC4B2', trim: '#569988', hardware: '#C8D2DC', liner: '#333C45', paper: '#FFFBF0', gem: '#FF5C8A' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_birch;
  const gemHex = resolveHex(accentColor, pal.gem);

  const CHALK_COLORS = [
    '#F28B8B',
    '#F7B27A',
    '#F6DD7A',
    '#8FD6A8',
    '#89C4F4',
    '#B89CF2'
  ];

  const S = scaleVal;
  const wallT = 0.032 * S;
  const baseW = (0.056 * stickCount + 0.11) * S;
  const baseD = 0.34 * S;
  const baseH = 0.096 * S;
  const recessD = 0.068 * S;
  const footH = 0.020 * S;
  const lidH = 0.044 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH - recessD;
  const linerThick = 0.008 * S;
  const trayTopY = cavityFloorY + linerThick;
  const slotPitch = (innerW - 0.020 * S) / stickCount;
  const stickW = Math.min(0.028 * S, slotPitch * 0.56);
  const stickH = 0.025 * S;
  const stickLen = innerD - 0.036 * S;
  const sleeveW = stickW + 0.008 * S;
  const sleeveH = stickH + 0.008 * S;
  const sleeveLen = stickLen * 0.54;
  const rHinge = 0.011 * S;
  const rRivet = 0.007 * S;
  const rStump = 0.013 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, wallT, baseW, baseD, baseH, recessD, footH, lidH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, linerThick, trayTopY,
    slotPitch, stickW, stickH, stickLen, sleeveW, sleeveH, sleeveLen,
    rHinge, rRivet, rStump, smooth, stickCount, hasLooseChalks
  });

  const matBox = makeMat('mat_chalk_box', 'wood_natural', {
    color: pal.box, roughness: 0.70, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.04
  });
  const matHardware = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_chalk_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matFoot = makeMat('mat_box_foot', 'secondary_trim', {
    color: '#3A3F47', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.32 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  const chalkMats = CHALK_COLORS.map((hex, idx) =>
    makeMat(`mat_chalk_pigment_${idx + 1}`, 'stone_mineral', {
      color: hex, roughness: 0.91, metalness: 0.0
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_birch;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chalk_box) matByName.mat_chalk_box.color.set(p.box);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.hardware);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
    if (matByName.mat_chalk_paper) matByName.mat_chalk_paper.color.set(p.paper);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.32);
    }
  });

  // 1. Hollow Box Base (upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chalk_box_base', baseGeo, matBox));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower plinth skirt trim
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.018 * S, L.baseD + 0.014 * S, 0.006 * S, 2, L.smooth));
  const skirtMesh = makeMesh('chalk_box_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 4 corner rubberized feet, 4 brass corner protectors, and rivets
  const footGeo = makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.008 * S, 2, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.008 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matFoot);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matHardware);
      corner.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`box_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.005 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Twin rear brass barrel hinges (back_34 detail)
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.056 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [hIdx, hx] of [[-1, -L.baseW * 0.28], [1, L.baseW * 0.28]]) {
    const side = hIdx < 0 ? 'r' : 'l';
    const barrel = makeMesh(`box_hinge_barrel_${side}`, hingeBarrelGeo, matHardware);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`box_hinge_leaf_${side}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Front clasp escutcheon & luminous studio cabochon
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.024 * S], [0.044 * S, 0.024 * S], [0.036 * S, -0.028 * S], [0, -0.042 * S], [-0.036 * S, -0.028 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('box_clasp_plate', claspPlateGeo, matHardware));
  claspPlate.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', claspGemGeo, matGem, false));
  claspGem.scale.set(1.0, 1.0, 0.65);
  claspGem.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front nameplate decal
  const matFrontBadge = makeCanvasDecal('mat_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PASTEL NO.1', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('box_front_badge', baseMesh, matFrontBadge, [0.14 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.26, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Velvet/Foam Tray Liner & Fluted Divider Ribs
  const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, L.linerThick, L.innerD - 0.008 * S, 0.003 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('chalk_tray_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + L.linerThick * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const divGeo = makeRoundedBox(0.005 * S, L.stickH * 0.72, L.innerD - 0.022 * S, 0.002 * S, 1, 2.2);
  const startX = -((L.stickCount - 1) * L.slotPitch) * 0.5;
  for (let i = 0; i < L.stickCount - 1; i++) {
    const divX = startX + (i + 0.5) * L.slotPitch;
    const divMesh = makeMesh(`tray_divider_${i + 1}`, divGeo, matLiner);
    divMesh.position.set(divX, L.trayTopY + L.stickH * 0.34, 0);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  // 3. Arranged Soft Pastel Chalk Sticks + Paper Sleeves
  const sleeveGeo = makeRoundedBox(L.sleeveW, L.sleeveH, L.sleeveLen, 0.005 * S, 2, 2.4);
  for (let i = 0; i < L.stickCount; i++) {
    const sx = startX + i * L.slotPitch;
    const lenJitter = 1.0 - (rand() * 0.08);
    const curLen = L.stickLen * lenJitter;
    const yawJitter = (rand() - 0.5) * 0.036;
    const zJitter = (rand() - 0.5) * 0.008 * S;
    const matChalk = chalkMats[i % chalkMats.length];

    const stickGeo = makeRoundedBox(L.stickW, L.stickH, curLen, L.stickW * 0.26, 2, 2.35);
    const stickMesh = makeMesh(`chalk_stick_${i + 1}`, stickGeo, matChalk);
    stickMesh.position.set(sx, L.trayTopY + L.stickH * 0.5, zJitter);
    stickMesh.rotation.y = yawJitter;
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const sleeveMesh = makeMesh(`chalk_sleeve_${i + 1}`, sleeveGeo, matPaper);
    sleeveMesh.position.set(sx, L.trayTopY + L.sleeveH * 0.5 - 0.001 * S, zJitter - curLen * 0.06);
    sleeveMesh.rotation.y = yawJitter;
    animGroup.add(sleeveMesh);
  }
  sleeveGeo.dispose();

  // 4. Hinged Lid (Zeroed Rest Pose via lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.58, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chalk_box_lid', lidGeo, matBox));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Decorative beveled lid top frame rails
  const lidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.036 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.6));
  for (const [rIdx, rz] of [[1, 0.028 * S], [2, L.baseD - 0.028 * S]]) {
    const rail = makeMesh(`lid_top_rail_${rIdx}`, lidRailGeo, matTrim);
    rail.position.set(0, L.lidH + 0.003 * S, rz);
    lidOffset.add(rail);
  }
  lidRailGeo.dispose();

  // Front clasp tongue attached to lid
  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const tongue = makeMesh('lid_clasp_tongue', tongueGeo, matHardware);
  tongue.position.set(0, 0.004 * S, L.baseD + 0.007 * S);
  lidOffset.add(tongue);
  tongueGeo.dispose();

  // Outer Lid Brand Decal (+y)
  const matTopLabel = makeCanvasDecal('mat_lid_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B6B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    const barW = (w - 96) / CHALK_COLORS.length;
    CHALK_COLORS.forEach((c, idx) => {
      ctx2d.fillStyle = c;
      ctx2d.fillRect(48 + idx * barW, 44, barW - 6, 36);
    });

    ctx2d.fillStyle = '#3B2C20';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOFT PASTELS', w * 0.5, 138, w - 80);

    ctx2d.fillStyle = '#7A5D44';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('FINE ARTIST CHALK · ATELIER', w * 0.5, 192, w - 90);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('lid_outer_label', lidMesh, matTopLabel, [L.baseW * 0.68, L.baseD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Inner Lid Swatch Chart Decal (visible when open)
  const matInnerChart = makeCanvasDecal('mat_lid_inner_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C6B4A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2C20';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COLOR SWATCH INDEX', w * 0.5, 44, w - 60);

    const cols = 6;
    const swW = (w - 84) / cols;
    for (let i = 0; i < cols; i++) {
      ctx2d.fillStyle = CHALK_COLORS[i];
      ctx2d.fillRect(42 + i * swW, 74, swW - 10, 118);
      ctx2d.strokeStyle = '#4A3B30';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(42 + i * swW, 74, swW - 10, 118);
      ctx2d.fillStyle = '#4A3B30';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(`P0${i + 1}`, 42 + i * swW + (swW - 10) * 0.5, 214, swW - 6);
    }
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('lid_inner_swatch_chart', lidMesh, matInnerChart, [L.innerW * 0.84, L.innerD * 0.76], {
    face: '-y',
    insideRecess: true,
    recessDepth: L.lidH * 0.58,
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 5. Optional Foreground Loose Broken Pastel Chalk, Blending Stump & Dust
  if (L.hasLooseChalks) {
    const frontClearZ = L.baseD * 0.5 + 0.068 * S;

    // Main loose coral pastel stick
    const looseLen = 0.135 * S;
    const looseStickGeo = makeRoundedBox(L.stickW * 1.04, L.stickH, looseLen, L.stickW * 0.26, 2, 2.35);
    const looseStick = markNamedPart(makeMesh('loose_chalk_main', looseStickGeo, chalkMats[0]));
    looseStick.position.set(-0.085 * S, L.stickH * 0.5, frontClearZ);
    looseStick.rotation.y = 1.24;
    animGroup.add(looseStick);
    looseStickGeo.dispose();

    const looseSleeveGeo = makeRoundedBox(L.sleeveW * 1.02, L.sleeveH, looseLen * 0.52, 0.005 * S, 2, 2.4);
    const looseSleeve = makeMesh('loose_chalk_sleeve', looseSleeveGeo, matPaper);
    looseSleeve.position.set(-0.095 * S, L.sleeveH * 0.5, frontClearZ + 0.003 * S);
    looseSleeve.rotation.y = 1.24;
    animGroup.add(looseSleeve);
    looseSleeveGeo.dispose();

    // Snapped-off chalk tip beside it
    const brokenGeo = makeRoundedBox(L.stickW * 1.02, L.stickH, 0.044 * S, L.stickW * 0.24, 2, 2.3);
    const brokenTip = makeMesh('loose_chalk_tip', brokenGeo, chalkMats[0]);
    brokenTip.position.set(0.028 * S, L.stickH * 0.5, frontClearZ - 0.016 * S);
    brokenTip.rotation.y = 0.68;
    animGroup.add(brokenTip);
    brokenGeo.dispose();

    // Paper blending stump (tortillon) via closed watertight LatheProfile
    const stumpLen = 0.165 * S;
    const stumpGeo = makeLatheProfile([
      [0, 0],
      [0.002 * S, 0.002 * S],
      [L.rStump * 0.55, 0.026 * S],
      [L.rStump, 0.050 * S],
      [L.rStump, stumpLen - 0.036 * S],
      [L.rStump * 0.45, stumpLen - 0.010 * S],
      [0.002 * S, stumpLen - 0.001 * S],
      [0, stumpLen]
    ], 12);
    stumpGeo.rotateZ(-Math.PI * 0.5);
    const stumpMesh = markNamedPart(makeMesh('blending_stump', stumpGeo, matPaper));
    stumpMesh.position.set(0.055 * S, L.rStump, frontClearZ + 0.028 * S);
    stumpMesh.rotation.y = -0.24;
    animGroup.add(stumpMesh);
    stumpGeo.dispose();

    // Soft chalk dust smudge & 2 tiny pigment crumbs
    const dustGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.16, scaleZ: 0.95, seed: 19
    });
    const dustMesh = makeMesh('chalk_dust_smudge', dustGeo, chalkMats[4]);
    dustMesh.position.set(0.008 * S, 0.004 * S, frontClearZ + 0.018 * S);
    animGroup.add(dustMesh);
    dustGeo.dispose();

    const crumbGeo = makeFaceted(new THREE.DodecahedronGeometry(0.007 * S, 0));
    for (const [cIdx, cx, cz, mIdx] of [[1, 0.048, 0.004, 0], [2, -0.014, 0.026, 2]]) {
      const crumb = makeMesh(`chalk_crumb_${cIdx}`, crumbGeo, chalkMats[mIdx]);
      crumb.position.set(cx * S, 0.006 * S, frontClearZ + cz * S);
      crumb.rotation.set(0.4 * cIdx, 1.1 * cIdx, 0.2 * cIdx);
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.trayTopY + L.stickH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pastel_chalk_box',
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