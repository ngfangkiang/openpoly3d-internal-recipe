// Asset: pointed_wooden_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Pointed gable-lid wooden box with hollow cavity, brass straps, rear hinges, and optional stowed relics.
export const meta = {
  id: 'pointed_wooden_box',
  name: 'Pointed Wooden Box',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['wooden', 'box', 'pointed', 'gable', 'coffer', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow wooden box cavity for relics, scrolls, or pickups',
    top_stack: 'Apex ridge of the pointed wooden lid for small charms or lightweight props',
    slot_1: 'Left interior compartment slot for small items',
    slot_2: 'Right interior compartment slot for small items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'weathered_pine', 'ebony_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.08,
      step: 0.05
    },
    peakHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.16,
      max: 0.40,
      step: 0.02
    },
    hasInteriorContents: {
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
      label: 'Warm Cedar Pointed Box',
      values: { colorway: 'warm_cedar', accentColor: '', boxWidth: 0.78, peakHeight: 0.26, hasInteriorContents: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Pine Box',
      values: { colorway: 'weathered_pine', accentColor: '', boxWidth: 0.58, peakHeight: 0.16, hasInteriorContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ebony Reliquary',
      values: { colorway: 'ebony_reliquary', accentColor: '', boxWidth: 1.08, peakHeight: 0.40, hasInteriorContents: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Night Reliquary',
      values: { colorway: 'ebony_reliquary', accentColor: '#00E5FF', boxWidth: 0.84, peakHeight: 0.30, hasInteriorContents: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Gable Supply Box',
      values: { colorway: 'weathered_pine', accentColor: '#FF9E2C', boxWidth: 0.96, peakHeight: 0.36, hasInteriorContents: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_storage_crate',
    'brass_padlock_key',
    'wax_sealed_scroll_bundle',
    'iron_lantern_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'weathered_pine', 'ebony_reliquary'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.58, 1.08, 0.78);
  const peakHeight = clamp(options.peakHeight, 0.16, 0.40, 0.26);
  const hasInteriorContents = options.hasInteriorContents !== undefined ? Boolean(options.hasInteriorContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, peakHeight, hasInteriorContents, openAmount, nightMode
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
    warm_cedar:      { wood: '#9C6B3F', woodDark: '#6E4726', trim: '#D4A24C', iron: '#3A414A', lining: '#8C2F39', scroll: '#EFE2C6', gem: '#FF9E2C' },
    weathered_pine:  { wood: '#B0895A', woodDark: '#7D5C38', trim: '#C29552', iron: '#4B525C', lining: '#3B6E52', scroll: '#F2E7D0', gem: '#3FB950' },
    ebony_reliquary: { wood: '#4D3C33', woodDark: '#302520', trim: '#D9AE5B', iron: '#2A3038', lining: '#3A2E5C', scroll: '#E5D8BE', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.50 * S;
  const footH = 0.042 * S;
  const wallT = 0.046 * S;
  const recessD = baseH * 0.74;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidSkirtH = 0.052 * S;
  const lidPeakH = peakHeight * S;
  const lidOverhang = 0.026 * S;
  const lidPanelThick = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const halfRun = baseD * 0.5 + lidOverhang;
  const slopeLen = Math.hypot(halfRun, lidPeakH);
  const slopeAng = Math.atan2(lidPeakH, halfRun);
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY, innerW, innerD,
    lidSkirtH, lidPeakH, lidOverhang, lidPanelThick, lidHingeY, lidHingeZ,
    halfRun, slopeLen, slopeAng, smoothVal
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLining = makeMat('mat_box_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matScroll = makeMat('mat_box_scroll', 'primary_surface', {
    color: pal.scroll, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matGem = makeMat('mat_box_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_lining) matByName.mat_box_lining.color.set(p.lining);
    if (matByName.mat_box_scroll) matByName.mat_box_scroll.color.set(p.scroll);
    if (matByName.mat_box_gem) {
      matByName.mat_box_gem.color.set(gHex);
      setDayEmissive(matByName.mat_box_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_box_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Wooden Box Base + Velvet Cavity Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.022 * S, L.innerD - 0.012 * S, 0.008 * S, 2, 2.3);
  const liningMesh = markNamedPart(makeMesh('box_velvet_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // Horizontal wooden plinth & rim battens (stepped proud >= 0.010m to prevent coplanar Z-fighting)
  const battenFBGeo = makeRoundedBox(L.baseW - 0.09 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, L.smoothVal);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const battenLow = makeMesh(`box_batten_low_${tag}`, battenFBGeo, matWoodDark);
    battenLow.position.set(0, L.footH + 0.044 * S, sz * (L.baseD * 0.5 + 0.005 * S));
    animGroup.add(battenLow);
  }
  battenFBGeo.dispose();

  // Corner feet, vertical brass corner brackets, and 1.5x domed rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.010 * S, 0.105 * S, 0.012 * S, 2, 2.8, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH + 0.014 * S, 0.052 * S, 0.010 * S, 2, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`box_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH * 0.5 + 0.005 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const post = makeMesh(`box_corner_${sideTag}_${fbTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.015 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.015 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`box_rivet_${sideTag}_${fbTag}_${ryIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.011 * S));
        animGroup.add(rivet);
      }
    }

    // Side forged carry handle plates + bail rings
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.115 * S, 0.006 * S, 1, 2.6));
    const handlePlate = makeMesh(`box_handle_plate_${sideTag}`, plateGeo, matIron);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const rHandle = 0.048 * S;
    const handleRing = makeMesh(`box_handle_ring_${sideTag}`, new THREE.TorusGeometry(rHandle, 0.011 * S, 8, 14), matIron);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Rear twin iron strap hinges + back-3/4 maker's plaque
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.135 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.072 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`box_rear_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.068 * S, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(strap);

    const barrel = makeMesh(`box_rear_hinge_barrel_${hIdx}`, hingeBarrelGeo, matIron);
    barrel.position.set(hx, L.lidHingeY, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(barrel);
  }
  hingeStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  // Front lock escutcheon + faceted glowing lock gem + front artisan crest decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.054 * S, -0.052 * S], [0, -0.088 * S], [-0.054 * S, -0.052 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('box_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'box_lock_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.023 * S, 0))),
    matGem,
    false
  ));
  lockGem.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.023 * S);
  animGroup.add(lockGem);

  const matCrestDecal = makeCanvasDecal('mat_box_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('box_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Optional Interior Stowed Contents (Scrolls, Keepsake Block & Rune Crystal)
  if (hasInteriorContents) {
    const rScroll = 0.032 * S;
    const scrollLen = Math.min(L.innerW * 0.44, 0.28 * S);
    const scrollGeo = new THREE.CylinderGeometry(rScroll, rScroll, scrollLen, 12);
    scrollGeo.rotateZ(Math.PI * 0.5);
    const bandScrollGeo = new THREE.CylinderGeometry(rScroll + 0.003 * S, rScroll + 0.003 * S, 0.024 * S, 12);
    bandScrollGeo.rotateZ(Math.PI * 0.5);

    const scrollSpecs = [
      { id: 1, x: -L.innerW * 0.16, y: L.cavityFloorY + 0.022 * S + rScroll, z: -0.055 * S, ry: (rand() - 0.5) * 0.12 },
      { id: 2, x: -L.innerW * 0.12, y: L.cavityFloorY + 0.022 * S + rScroll, z: 0.048 * S, ry: (rand() - 0.5) * 0.14 }
    ];
    for (const sc of scrollSpecs) {
      const sMesh = markNamedPart(makeMesh(`box_scroll_${sc.id}`, scrollGeo, matScroll));
      sMesh.position.set(sc.x, sc.y, sc.z);
      sMesh.rotation.y = sc.ry;
      animGroup.add(sMesh);

      const sBand = makeMesh(`box_scroll_ribbon_${sc.id}`, bandScrollGeo, matLining);
      sBand.position.set(sc.x, sc.y, sc.z);
      sBand.rotation.y = sc.ry;
      animGroup.add(sBand);
    }
    scrollGeo.dispose();
    bandScrollGeo.dispose();

    const trayGeo = makeRoundedBox(L.innerW * 0.34, 0.068 * S, L.innerD * 0.56, 0.010 * S, 2, 2.4);
    const trayMesh = markNamedPart(makeMesh('box_inner_keepsake', trayGeo, matWoodDark));
    trayMesh.position.set(L.innerW * 0.22, L.cavityFloorY + 0.022 * S + 0.034 * S, 0.01 * S);
    trayMesh.rotation.y = (rand() - 0.5) * 0.10;
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    const innerCrystal = markNamedPart(makeMesh('box_inner_crystal', innerCrystalGeo, matGem, false));
    innerCrystal.position.set(L.innerW * 0.22, L.cavityFloorY + 0.090 * S + 0.036 * S, 0.01 * S);
    innerCrystal.rotation.set(0.22, 0.65, 0.18);
    animGroup.add(innerCrystal);
    innerCrystalGeo.dispose();
  }

  // 3. Hinged Pointed / Gabled Hollow Wooden Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Eave skirt boards (front & back, hollow interior)
  const eaveSkirtGeo = makeRoundedBox(L.baseW + 0.012 * S, L.lidSkirtH, 0.036 * S, 0.008 * S, 2, L.smoothVal);
  const lidEaveFront = makeMesh('lid_eave_front', eaveSkirtGeo, matWoodDark);
  lidEaveFront.position.set(0, L.lidSkirtH * 0.5, L.baseD - 0.018 * S);
  lidOffset.add(lidEaveFront);

  const lidEaveBack = makeMesh('lid_eave_back', eaveSkirtGeo, matWoodDark);
  lidEaveBack.position.set(0, L.lidSkirtH * 0.5, 0.018 * S);
  lidOffset.add(lidEaveBack);
  eaveSkirtGeo.dispose();

  // Left & Right pointed triangular wooden gable end-walls (hollow between them)
  const gableHalfD = L.baseD * 0.5;
  const gableGeo = makeBeveledExtrude(
    [
      [-gableHalfD, -L.lidSkirtH],
      [gableHalfD, -L.lidSkirtH],
      [gableHalfD, 0],
      [0, L.lidPeakH],
      [-gableHalfD, 0]
    ],
    0.036 * S,
    0.006 * S,
    { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  );
  for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
    const gable = markNamedPart(makeMesh(`lid_gable_${gTag}`, gableGeo, matWood));
    gable.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.lidSkirtH, L.baseD * 0.5);
    lidOffset.add(gable);
  }
  gableGeo.dispose();

  // Front & Back pitched wooden roof slopes forming the pointed apex
  const roofWidth = L.baseW + L.lidOverhang * 2;
  const slopePanelGeo = makeRoundedBox(roofWidth, L.lidPanelThick, L.slopeLen + 0.010 * S, 0.009 * S, 2, L.smoothVal);
  const cosA = Math.cos(L.slopeAng);
  const sinA = Math.sin(L.slopeAng);
  const slopeMidY = L.lidSkirtH + L.lidPeakH * 0.5;
  const normOffset = L.lidPanelThick * 0.5;

  const lidSlopeFront = markNamedPart(makeMesh('lid_slope_front', slopePanelGeo, matWood));
  lidSlopeFront.position.set(0, slopeMidY + cosA * normOffset, L.baseD * 0.5 + L.halfRun * 0.5 + sinA * normOffset);
  lidSlopeFront.rotation.x = L.slopeAng;
  lidOffset.add(lidSlopeFront);

  const lidSlopeBack = markNamedPart(makeMesh('lid_slope_back', slopePanelGeo, matWood));
  lidSlopeBack.position.set(0, slopeMidY + cosA * normOffset, L.baseD * 0.5 - L.halfRun * 0.5 - sinA * normOffset);
  lidSlopeBack.rotation.x = -L.slopeAng;
  lidOffset.add(lidSlopeBack);
  slopePanelGeo.dispose();

  // Pointed wooden ridge beam + brass apex crest cap + gable finials
  const ridgeBeamGeo = makeRoundedBox(roofWidth + 0.018 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.4);
  const ridgeBeam = markNamedPart(makeMesh('lid_ridge_beam', ridgeBeamGeo, matWoodDark));
  ridgeBeam.position.set(0, L.lidSkirtH + L.lidPeakH + 0.018 * S, L.baseD * 0.5);
  lidOffset.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0, 0.036 * S]],
    roofWidth + 0.024 * S,
    0.005 * S,
    { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const ridgeCap = markNamedPart(makeMesh('lid_ridge_cap', ridgeCapGeo, matTrim));
  ridgeCap.position.set(0, L.lidSkirtH + L.lidPeakH + 0.032 * S, L.baseD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeCapGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
    const finial = makeMesh(`lid_finial_${fTag}`, finialGeo, matTrim);
    finial.position.set(sx * (roofWidth * 0.5 + 0.022 * S), L.lidSkirtH + L.lidPeakH + 0.032 * S, L.baseD * 0.5);
    finial.scale.set(1.2, 0.9, 0.9);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  // Twin brass roof straps + domed rivets on both front & back pitched slopes
  const strapThick = 0.014 * S;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, strapThick, L.slopeLen - 0.016 * S, 0.005 * S, 1, 2.6));
  const strapNormOffset = L.lidPanelThick + strapThick * 0.45;
  const rivetNormOffset = L.lidPanelThick + strapThick + 0.002 * S;

  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strapF = makeMesh(`lid_strap_f_${bIdx}`, strapGeo, matTrim);
    strapF.position.set(bx, slopeMidY + cosA * strapNormOffset, L.baseD * 0.5 + L.halfRun * 0.5 + sinA * strapNormOffset);
    strapF.rotation.x = L.slopeAng;
    lidOffset.add(strapF);

    const strapB = makeMesh(`lid_strap_b_${bIdx}`, strapGeo, matTrim);
    strapB.position.set(bx, slopeMidY + cosA * strapNormOffset, L.baseD * 0.5 - L.halfRun * 0.5 - sinA * strapNormOffset);
    strapB.rotation.x = -L.slopeAng;
    lidOffset.add(strapB);

    const rF = makeMesh(`lid_rivet_f_${bIdx}`, rivetGeo, matTrim);
    rF.position.set(bx, slopeMidY + cosA * rivetNormOffset, L.baseD * 0.5 + L.halfRun * 0.5 + sinA * rivetNormOffset);
    lidOffset.add(rF);

    const rB = makeMesh(`lid_rivet_b_${bIdx}`, rivetGeo, matTrim);
    rB.position.set(bx, slopeMidY + cosA * rivetNormOffset, L.baseD * 0.5 - L.halfRun * 0.5 - sinA * rivetNormOffset);
    lidOffset.add(rB);
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Front brass hasp descending over the lock plate when closed
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.020 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.015 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Strongly-Bound Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.040 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.040 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidSkirtH + L.lidPeakH + 0.068 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pointed_wooden_box',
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