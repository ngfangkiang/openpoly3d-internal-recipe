// Asset: holiday_gift_box | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'holiday_gift_box',
  name: 'Festive Gift Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'gift', 'present', 'box', 'ribbon', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside gift box cavity for surprise toys, pickups, or glowing aura VFX',
    top_stack: 'Top center above the satin bow for stacking smaller gift boxes or ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festive_crimson',
      options: ['festive_crimson', 'royal_sapphire', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.84,
      step: 0.04
    },
    hasSurpriseInside: {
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
      label: 'Festive Crimson Gift',
      values: { colorway: 'festive_crimson', accentColor: '', boxWidth: 0.62, hasSurpriseInside: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Empty Mint Box',
      values: { colorway: 'mint_pastel', accentColor: '', boxWidth: 0.46, hasSurpriseInside: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sapphire Present',
      values: { colorway: 'royal_sapphire', accentColor: '', boxWidth: 0.82, hasSurpriseInside: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Starlight Midnight Gift',
      values: { colorway: 'royal_sapphire', accentColor: '#00E5FF', boxWidth: 0.66, hasSurpriseInside: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pastel Keepsake Box',
      values: { colorway: 'mint_pastel', accentColor: '#FF9E2C', boxWidth: 0.74, hasSurpriseInside: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_ornament_bauble',
    'festive_wreath_door',
    'candy_cane_lamp',
    'holiday_stocking_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festive_crimson', 'royal_sapphire', 'mint_pastel'], 'festive_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.84, 0.62);
  const hasSurpriseInside = options.hasSurpriseInside !== undefined ? Boolean(options.hasSurpriseInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSurpriseInside, openAmount, nightMode, scale: scaleVal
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
    festive_crimson: {
      paper: '#C93B4B',
      ribbon: '#E8B84B',
      trim: '#FFF6E5',
      brass: '#D4A24C',
      tissue: '#F8E3D4',
      glow: '#FF9E2C'
    },
    royal_sapphire: {
      paper: '#2F6FD6',
      ribbon: '#F2C96B',
      trim: '#EEF5FB',
      brass: '#C8D4E2',
      tissue: '#D8ECFA',
      glow: '#00E5FF'
    },
    mint_pastel: {
      paper: '#4DB68A',
      ribbon: '#F26B8A',
      trim: '#FFF6E5',
      brass: '#E2B45A',
      tissue: '#FDE8EF',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festive_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = boxWidth * 0.94 * S;
  const baseH = 0.42 * S;
  const footH = 0.026 * S;
  const wallT = 0.044 * S;
  const lidW = baseW + 0.044 * S;
  const lidD = baseD + 0.044 * S;
  const lidH = 0.115 * S;
  const lidWallT = 0.032 * S;
  const ribbonW = Math.max(0.068 * S, baseW * 0.145);
  const ribbonT = 0.012 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const lidTopY = lidH - 0.012 * S;
  const rRivet = 0.011 * S;
  const rEyelet = 0.014 * S;
  const rBauble = 0.046 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.5, 2.35);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT,
    lidW, lidD, lidH, lidWallT, ribbonW, ribbonT,
    lidHingeY, lidHingeZ, lidTopY, rRivet, rEyelet, rBauble, smooth
  });

  const matPaper = makeMat('mat_box_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: 'none'
  });
  const matRibbon = makeMat('mat_ribbon_satin', 'cloth_accent', {
    color: ribbonHex, roughness: 0.30, metalness: 0.18, hdrMetalness: 0.42,
    clearcoat: 0.35, clearcoatRoughness: 0.25, weathering: 'none'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, weathering: 'none'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTissue = makeMat('mat_tissue_liner', 'cloth_accent', {
    color: pal.tissue, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', weathering: 'none'
  });
  const matGlow = makeMat('mat_surprise_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festive_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const ribHex = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_box_paper) matByName.mat_box_paper.color.set(p.paper);
    if (matByName.mat_ribbon_satin) matByName.mat_ribbon_satin.color.set(ribHex);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_tissue_liner) matByName.mat_tissue_liner.color.set(p.tissue);
    if (matByName.mat_surprise_glow) {
      matByName.mat_surprise_glow.color.set(gHex);
      setDayEmissive(matByName.mat_surprise_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_surprise_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Box Base + Plinth + Corner Feet & Brass Protectors
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('gift_box_base', baseGeo, matPaper));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.036 * S, L.baseD + 0.022 * S, 0.010 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('gift_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.012 * S, 2, L.smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.86, 0.044 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`gift_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const corner = makeMesh(`gift_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`gift_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // 2. Vertical Satin Ribbon Straps (Proud by 8mm, Zero Z-Fighting)
  const ribFrontBackGeo = makeRoundedBox(L.ribbonW, L.baseH + 0.006 * S, L.ribbonT, 0.004 * S, 2, L.smooth);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rib = makeMesh(`gift_ribbon_${tag}`, ribFrontBackGeo, matRibbon);
    rib.position.set(0, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + L.ribbonT * 0.5 + 0.002 * S));
    animGroup.add(rib);
  }
  ribFrontBackGeo.dispose();

  const ribSideGeo = makeRoundedBox(L.ribbonT, L.baseH + 0.006 * S, L.ribbonW, 0.004 * S, 2, L.smooth);
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const rib = makeMesh(`gift_ribbon_${tag}`, ribSideGeo, matRibbon);
    rib.position.set(sx * (L.baseW * 0.5 + L.ribbonT * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(rib);
  }
  ribSideGeo.dispose();

  // 3. Front Clasp Affordance + Rear Brass Hinge Knuckles + Front/Back Medallion Decals
  const claspPts = [
    [-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S],
    [0.038 * S, -0.046 * S], [0, -0.068 * S], [-0.038 * S, -0.046 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const claspMesh = markNamedPart(makeMesh('gift_clasp_plate', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + L.ribbonT + 0.008 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const claspGem = markNamedPart(makeMesh('gift_clasp_gem', claspGemGeo, matGlow, false));
  claspGem.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + L.ribbonT + 0.022 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.032 * S, 0.009 * S, 2, L.smooth));
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const hinge = makeMesh(`gift_hinge_${hTag}`, hingeGeo, matBrass);
    hinge.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_gift_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? w * 0.30 : w * 0.12;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.5 + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });

  const emblemDiam = Math.min(0.115 * S, (L.baseW * 0.5 - L.ribbonW * 0.5) * 0.62);
  mountSurfaceDecal('gift_front_emblem', baseMesh, matEmblemDecal, [emblemDiam, emblemDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [L.baseW * 0.27, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('gift_back_emblem', baseMesh, matEmblemDecal, [emblemDiam, emblemDiam], {
    face: '-z',
    shape: 'circle',
    offsetUV: [-L.baseW * 0.27, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Liner & Surprise Contents
  const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const cavityFloorY = L.footH + L.baseH * 0.22;

  const linerGeo = makeRoundedBox(innerW, 0.036 * S, innerD, 0.010 * S, 2, L.smooth);
  const linerMesh = markNamedPart(makeMesh('gift_inner_liner', linerGeo, matTissue));
  linerMesh.position.set(0, cavityFloorY + 0.018 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasSurpriseInside) {
    const tissueGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.24, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.15, seed: 11
    });
    const tissueBed = markNamedPart(makeMesh('gift_tissue_bed', tissueGeo, matTissue));
    tissueBed.position.set(0, cavityFloorY + 0.056 * S, 0);
    animGroup.add(tissueBed);
    tissueGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? 0.095 * S : 0.044 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.038 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh('gift_surprise_star', starGeo, matGlow, false));
    starMesh.position.set(0, cavityFloorY + 0.115 * S, 0.01 * S);
    starMesh.rotation.set(0.18, 0.35, -0.10);
    animGroup.add(starMesh);
    starGeo.dispose();

    const packed = packObjectsInBounds(
      [
        { id: 'bauble_1', radius: L.rBauble },
        { id: 'bauble_2', radius: L.rBauble * 0.88 },
        { id: 'bauble_3', radius: L.rBauble * 0.82 }
      ],
      innerW * 0.86,
      innerD * 0.86,
      0.018 * S
    );
    const baubleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rBauble, 1)));
    const baubleMats = [matRibbon, matBrass, matPaper];
    packed.forEach((item, idx) => {
      if (item.overflow) return;
      const bMesh = makeMesh(`gift_surprise_${item.id}`, baubleGeo, baubleMats[idx % baubleMats.length]);
      const sc = item.radius / L.rBauble;
      bMesh.scale.set(sc, sc, sc);
      bMesh.position.set(item.x, cavityFloorY + 0.078 * S + item.radius * 0.65, item.z);
      bMesh.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
      animGroup.add(bMesh);
    });
    baubleGeo.dispose();
  }

  // 5. Hinged Lid Rig (Zeroed Rest Pose) + Hollow Overhanging Cap
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.lidWallT, L.lidH * 0.64, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('gift_lid', lidGeo, matPaper));
  lidMesh.position.set(0, L.lidH * 0.5 - 0.012 * S, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.012 * S, 0.022 * S, L.lidD + 0.012 * S, 0.008 * S, 2, L.smooth));
  const lidRim = makeMesh('gift_lid_rim', lidRimGeo, matTrim);
  lidRim.position.set(0, -0.002 * S, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Crossed Lid Ribbons (Offset 8mm in Y to guarantee zero Z-fighting)
  const lidRibXGeo = makeRoundedBox(L.lidW + 0.016 * S, L.lidH + 0.010 * S, L.ribbonW, 0.006 * S, 2, L.smooth);
  const lidRibX = makeMesh('gift_lid_ribbon_x', lidRibXGeo, matRibbon);
  lidRibX.position.set(0, L.lidH * 0.5 - 0.010 * S, L.baseD * 0.5);
  lidOffset.add(lidRibX);
  lidRibXGeo.dispose();

  const lidRibZGeo = makeRoundedBox(L.ribbonW, L.lidH + 0.018 * S, L.lidD + 0.018 * S, 0.006 * S, 2, L.smooth);
  const lidRibZ = makeMesh('gift_lid_ribbon_z', lidRibZGeo, matRibbon);
  lidRibZ.position.set(0, L.lidH * 0.5 - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidRibZ);
  lidRibZGeo.dispose();

  // 6. Sculpted 3D Satin Bow (Knot + 4 Volumetric Ribbon Loops + 2 Draped Tails)
  const bowCenterY = L.lidTopY + 0.026 * S;
  const bowCenterZ = L.baseD * 0.5;
  const knotGeo = makeRoundedBox(0.088 * S, 0.056 * S, 0.088 * S, 0.024 * S, 2, 2.2);
  const bowKnot = markNamedPart(makeMesh('gift_bow_knot', knotGeo, matRibbon));
  bowKnot.position.set(0, bowCenterY, bowCenterZ);
  lidOffset.add(bowKnot);
  knotGeo.dispose();

  const loopSpan = Math.min(L.lidW, L.lidD) * 0.34;
  const loopHeight = 0.125 * S;
  const loopAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  loopAngles.forEach((ang, idx) => {
    const jitter = (rand() - 0.5) * 0.08;
    const a = ang + jitter;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const pts = [
      [ca * 0.015 * S, bowCenterY - 0.004 * S, bowCenterZ + sa * 0.015 * S],
      [ca * loopSpan * 0.58, bowCenterY + loopHeight, bowCenterZ + sa * loopSpan * 0.58],
      [ca * loopSpan, bowCenterY + loopHeight * 0.42, bowCenterZ + sa * loopSpan],
      [ca * loopSpan * 0.52, bowCenterY - 0.006 * S, bowCenterZ + sa * loopSpan * 0.52],
      [ca * 0.015 * S, bowCenterY - 0.008 * S, bowCenterZ + sa * 0.015 * S]
    ];
    const loopGeo = makeTaperedTube(
      pts,
      [0.024 * S, 0.044 * S, 0.046 * S, 0.036 * S, 0.022 * S],
      18, 10,
      { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0], capEnds: true }
    );
    const loopMesh = markNamedPart(makeMesh(`gift_bow_loop_${idx + 1}`, loopGeo, matRibbon));
    lidOffset.add(loopMesh);
    loopGeo.dispose();
  });

  const tailConfigs = [
    { name: 'gift_bow_tail_l', sx: 1, sz: 1 },
    { name: 'gift_bow_tail_r', sx: -1, sz: -1 }
  ];
  tailConfigs.forEach(({ name, sx, sz }) => {
    const tailPts = [
      [sx * 0.020 * S, bowCenterY - 0.006 * S, bowCenterZ + sz * 0.020 * S],
      [sx * loopSpan * 0.55, L.lidTopY + 0.032 * S, bowCenterZ + sz * loopSpan * 0.48],
      [sx * loopSpan * 0.96, L.lidTopY + 0.016 * S, bowCenterZ + sz * loopSpan * 0.88],
      [sx * (L.lidW * 0.44), L.lidTopY + 0.012 * S, bowCenterZ + sz * (L.lidD * 0.42)]
    ];
    const tailGeo = makeTaperedTube(
      tailPts,
      [0.022 * S, 0.030 * S, 0.034 * S, 0.028 * S],
      14, 8,
      { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true }
    );
    const tailMesh = makeMesh(name, tailGeo, matRibbon);
    lidOffset.add(tailMesh);
    tailGeo.dispose();
  });

  // 7. Asymmetric Focal Accent: Scalloped Gift Tag + String + "FOR YOU" Canvas Decal
  const tagX = -L.lidW * 0.26;
  const tagZ = bowCenterZ + L.lidD * 0.25;
  const tagPts = [
    [-0.072 * S, -0.042 * S], [0.054 * S, -0.042 * S],
    [0.082 * S, 0], [0.054 * S, 0.042 * S], [-0.072 * S, 0.042 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const tagMesh = markNamedPart(makeMesh('gift_tag_card', tagGeo, matTrim));
  tagMesh.position.set(tagX, L.lidTopY + 0.016 * S, tagZ);
  tagMesh.rotation.y = 0.36;
  lidOffset.add(tagMesh);
  tagGeo.dispose();

  const eyeletMesh = makeMesh('gift_tag_eyelet', new THREE.TorusGeometry(L.rEyelet, 0.004 * S, 8, 12), matBrass);
  eyeletMesh.rotation.x = Math.PI * 0.5;
  eyeletMesh.position.set(tagX + 0.050 * S, L.lidTopY + 0.022 * S, tagZ - 0.018 * S);
  lidOffset.add(eyeletMesh);

  const stringGeo = makeTaperedTube(
    [
      [0, bowCenterY - 0.004 * S, bowCenterZ],
      [tagX * 0.45, L.lidTopY + 0.036 * S, bowCenterZ + L.lidD * 0.14],
      [tagX + 0.050 * S, L.lidTopY + 0.022 * S, tagZ - 0.018 * S]
    ],
    0.005 * S, 10, 6, { capEnds: true }
  );
  const stringMesh = makeMesh('gift_tag_string', stringGeo, matBrass);
  lidOffset.add(stringMesh);
  stringGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOR YOU', w * 0.46, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('gift_tag_text', tagMesh, matTagDecal, [0.118 * S, 0.062 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    offsetUV: [-0.010 * S, 0],
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY + 0.14 * S, bowCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_gift_box_body',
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