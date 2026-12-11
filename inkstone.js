// Asset: inkstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Carved Duan inkstone in a hinged rosewood box with glossy ink pool, inkstick, water dropper, and mountain brush rest.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | 5-tier PBR roughness spread | Day/Night jade seal glow.

export const meta = {
  id: 'inkstone',
  name: 'Carved Duan Inkstone',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['inkstone', 'calligraphy', 'scholar', 'east_asian', 'crafting', 'prop', 'duan'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of inkstone grinding basin for resting inksticks, seals, or glowing charms',
    top_stack: 'Top center of closed rosewood lid for stacking scrolls, brushes, or small props',
    slot_1: 'Front-left scholar ledge for calligraphy brushes or miniature desk tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'duan_purple',
      options: ['duan_purple', 'she_obsidian', 'tao_celadon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Duan Inkstone',
      values: { colorway: 'duan_purple', accentColor: '', stoneWidth: 0.70, hasAccessories: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Inkbox',
      values: { colorway: 'she_obsidian', accentColor: '', stoneWidth: 0.56, hasAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Scholar Tao Inkstone',
      values: { colorway: 'tao_celadon', accentColor: '', stoneWidth: 0.88, hasAccessories: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Study Inkstone',
      values: { colorway: 'she_obsidian', accentColor: '#00E5FF', stoneWidth: 0.74, hasAccessories: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Carved Stone Slab',
      values: { colorway: 'tao_celadon', accentColor: '#FF9E2C', stoneWidth: 0.80, hasAccessories: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'calligraphy_brush_rack',
    'carved_jade_seal',
    'rolled_rice_paper_scroll',
    'porcelain_brush_washer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['duan_purple', 'she_obsidian', 'tao_celadon'], 'duan_purple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneWidth = clamp(options.stoneWidth, 0.56, 0.88, 0.70);
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneWidth, hasAccessories, openAmount, nightMode, scale: scaleVal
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
    duan_purple:  { stone: '#5B4A54', wood: '#6E3B2B', silk: '#9E343B', brass: '#D4A24C', celadon: '#8EB59E', bamboo: '#B58B52', jade: '#52C48A' },
    she_obsidian: { stone: '#363C45', wood: '#4A3428', silk: '#2C4D75', brass: '#C8A054', celadon: '#7B9AA8', bamboo: '#9A7444', jade: '#00E5FF' },
    tao_celadon:  { stone: '#52685B', wood: '#7D4F32', silk: '#B87A35', brass: '#DFB35B', celadon: '#A7C7B2', bamboo: '#C29B5E', jade: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.duan_purple;
  const jadeHex = resolveHex(accentColor, pal.jade);

  const S = scaleVal;
  const boxW = stoneWidth * S;
  const boxD = stoneWidth * 0.70 * S;
  const footH = 0.026 * S;
  const boxH = 0.088 * S;
  const boxWall = 0.032 * S;
  const boxRecessD = 0.056 * S;
  const lidH = 0.068 * S;
  const lidRecessD = 0.048 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const stoneW = boxW - boxWall * 2 - 0.010 * S;
  const stoneD = boxD - boxWall * 2 - 0.010 * S;
  const stoneH = 0.072 * S;
  const stoneRim = 0.036 * S;
  const stoneRecessD = 0.030 * S;
  const stoneTopY = lidHingeY + 0.012 * S;
  const basinFloorY = stoneTopY - stoneRecessD;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boxW, boxD, footH, boxH, boxWall, boxRecessD,
    lidH, lidRecessD, lidHingeY, lidHingeZ,
    stoneW, stoneD, stoneH, stoneRim, stoneRecessD, stoneTopY, basinFloorY,
    smoothness
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_inkstone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSilk = makeMat('mat_silk_lining', 'cloth_accent', {
    color: pal.silk, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInk = makeMat('mat_liquid_ink', 'primary_surface', {
    color: '#101218', roughness: 0.09, metalness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.08
  });
  const matInkstick = makeMat('mat_inkstick', 'secondary_trim', {
    color: '#22252C', roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matCeladon = makeMat('mat_celadon', 'secondary_trim', {
    color: pal.celadon, roughness: 0.20, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matBamboo = makeMat('mat_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.58, metalness: 0.02, microKind: 'wood'
  });
  const matBristle = makeMat('mat_bristle', 'cloth_accent', {
    color: '#252224', roughness: 0.76, metalness: 0.02
  });
  const matJade = makeMat('mat_jade_accent', 'emissive_core', {
    color: jadeHex, roughness: 0.14, metalness: 0.12,
    emissive: jadeHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: jadeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: jadeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.duan_purple;
    const jHex = rHex(applied.accentColor, p.jade);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_inkstone) matByName.mat_inkstone.color.set(p.stone);
    if (matByName.mat_silk_lining) matByName.mat_silk_lining.color.set(p.silk);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_celadon) matByName.mat_celadon.color.set(p.celadon);
    if (matByName.mat_bamboo) matByName.mat_bamboo.color.set(p.bamboo);
    if (matByName.mat_jade_accent) {
      matByName.mat_jade_accent.color.set(jHex);
      setDayEmissive(matByName.mat_jade_accent, jHex, 0.14);
      setNightEmissive(matByName.mat_jade_accent, jHex, 1.35);
    }
  });

  // 1. Rosewood Cradle Base & Hardware
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.boxWall, L.boxRecessD, 0.010 * S, { upAxis: '+y' });
  const boxBase = markNamedPart(makeMesh('inkbox_base', boxGeo, matWood));
  boxBase.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(boxBase);
  boxGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.078 * S, 0.010 * S, 2, L.smoothness, 0.88));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH * 0.72, 0.036 * S, 0.006 * S, 2, 2.5));
  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`inkbox_foot_${tag}`, footGeo, matWood);
      foot.position.set(sx * (L.boxW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.boxD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const clasp = makeMesh(`inkbox_clasp_${tag}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.footH + L.boxH * 0.48, sz * (L.boxD * 0.5 - 0.010 * S));
      animGroup.add(clasp);

      const rivet = makeMesh(`inkbox_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + L.boxH * 0.68, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  claspGeo.dispose();

  // Front Brass Cloud Lock Plate & Jade Clasp Gem
  const lockPts = [
    [-0.068 * S, 0.022 * S], [0.068 * S, 0.022 * S],
    [0.052 * S, -0.024 * S], [0, -0.036 * S], [-0.052 * S, -0.024 * S]
  ];
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const lockPlate = markNamedPart(makeMesh('inkbox_lock_plate', lockGeo, matBrass));
  lockPlate.position.set(0, L.footH + L.boxH * 0.54, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(lockPlate);
  lockGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const lockGem = markNamedPart(makeMesh('inkbox_jade_clasp', lockGemGeo, matJade, false));
  lockGem.position.set(0, L.footH + L.boxH * 0.54, L.boxD * 0.5 + 0.018 * S);
  lockGem.scale.set(1.15, 0.85, 0.65);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Rear Brass Barrel Hinges (Back-3/4 detail)
  const rHinge = 0.011 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.064 * S, 8);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  for (const [idx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`inkbox_hinge_barrel_${idx}`, hingeBarrelGeo, matBrass);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`inkbox_hinge_leaf_${idx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Front Wood Plaque Decal
  const matFrontPlaque = makeCanvasDecal('mat_front_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUAN YAN', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('inkbox_front_plaque', boxBase, matFrontPlaque, [0.15 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.25, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hero Carved Duan Inkstone Slab
  const stoneGeo = makeRecessedPanel(L.stoneW, L.stoneH, L.stoneD, L.stoneRim, L.stoneRecessD, 0.008 * S, { upAxis: '+y' });
  const stoneSlab = markNamedPart(makeMesh('inkstone_slab', stoneGeo, matStone));
  stoneSlab.position.set(0, L.stoneTopY - L.stoneH * 0.5, 0);
  animGroup.add(stoneSlab);
  stoneGeo.dispose();

  // Sloped Front Grinding Terrace (Yantang)
  const innerW = L.stoneW - L.stoneRim * 2 - 0.012 * S;
  const innerD = L.stoneD - L.stoneRim * 2 - 0.012 * S;
  const deckGeo = makeRoundedBox(innerW, 0.014 * S, innerD * 0.54, 0.005 * S, 2, 2.4);
  const grindingDeck = markNamedPart(makeMesh('inkstone_grinding_deck', deckGeo, matStone));
  grindingDeck.position.set(0, L.basinFloorY + 0.004 * S, innerD * 0.20);
  grindingDeck.rotation.x = -0.055;
  animGroup.add(grindingDeck);
  deckGeo.dispose();

  // Deep Rear Glossy Sumi Ink Pool (Mochi)
  const poolGeo = makeRoundedBox(innerW * 0.96, 0.010 * S, innerD * 0.42, 0.004 * S, 2, 2.2);
  const inkPool = markNamedPart(makeMesh('inkstone_ink_pool', poolGeo, matInk));
  inkPool.position.set(0, L.basinFloorY + 0.0045 * S, -innerD * 0.25);
  animGroup.add(inkPool);
  poolGeo.dispose();

  // Subtle Glossy Ripple Ring on Ink Surface
  const rippleGeo = new THREE.TorusGeometry(innerD * 0.11, 0.0028 * S, 6, 18);
  rippleGeo.rotateX(Math.PI / 2);
  const inkRipple = makeMesh('inkstone_ink_ripple', rippleGeo, matInk);
  inkRipple.position.set(-innerW * 0.08, L.basinFloorY + 0.0092 * S, -innerD * 0.24);
  animGroup.add(inkRipple);
  rippleGeo.dispose();

  // Carved Auspicious Cloud-Mountain Relief Crest along Rear Stone Rim
  const crestData = [
    [-L.stoneW * 0.20, 0.022 * S, 1.35, 0.85],
    [0, 0.028 * S, 1.65, 1.0],
    [L.stoneW * 0.20, 0.021 * S, 1.30, 0.82]
  ];
  for (const [ci, [cx, cr, sx, sy]] of crestData.entries()) {
    const cGeo = makeSmoothBlob(cr, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: 0.55, seed: 11 + ci * 7
    });
    const crest = makeMesh(`inkstone_cloud_crest_${ci + 1}`, cGeo, matStone);
    crest.position.set(cx, L.stoneTopY + 0.008 * S, -L.stoneD * 0.5 + L.stoneRim * 0.52);
    crest.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(crest);
    cGeo.dispose();
  }

  // Prized Duan "Stone Eye" (Yanyan) Jade Mineral Inlay on Upper-Left Rim
  const eyeGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const stoneEye = markNamedPart(makeMesh('inkstone_yanyan_eye', eyeGeo, matJade, false));
  stoneEye.position.set(-L.stoneW * 0.34, L.stoneTopY + 0.001 * S, -L.stoneD * 0.5 + L.stoneRim * 0.52);
  stoneEye.scale.set(1.2, 0.35, 1.0);
  animGroup.add(stoneEye);
  eyeGeo.dispose();

  // 3. Hinged Carved Rosewood Lid (Zeroed Rest Pose + Offset Preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW, L.lidH, L.boxD, L.boxWall, L.lidRecessD, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('inkbox_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Interior Silk Brocade Panel inside Lid Ceiling
  const silkGeo = makeRoundedBox(
    L.boxW - L.boxWall * 2 - 0.012 * S,
    0.008 * S,
    L.boxD - L.boxWall * 2 - 0.012 * S,
    0.003 * S, 1, 2.2
  );
  const silkLining = markNamedPart(makeMesh('inkbox_lid_silk', silkGeo, matSilk));
  silkLining.position.set(0, L.lidRecessD - 0.006 * S, L.boxD * 0.5);
  lidOffset.add(silkLining);
  silkGeo.dispose();

  // Auspicious Seal Motif Decal on Underside Silk Lining (Visible when Opened!)
  const matLidSeal = makeCanvasDecal('mat_lid_seal_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.silk,
      primaryColor: '#E6B84C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('inkbox_lid_inner_seal', silkLining, matLidSeal, [0.16 * S, 0.16 * S], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Top Outer Carved Rim Frame & Jade Medallion (Visible when Closed / Back-3/4)
  const lidFrameGeo = makeRecessedPanel(L.boxW * 0.82, 0.014 * S, L.boxD * 0.78, 0.028 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' });
  const lidFrame = makeMesh('inkbox_lid_top_frame', lidFrameGeo, matWood);
  lidFrame.position.set(0, L.lidH + 0.004 * S, L.boxD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const medRingGeo = new THREE.TorusGeometry(0.058 * S, 0.009 * S, 8, 20);
  medRingGeo.rotateX(Math.PI / 2);
  const medRing = makeMesh('inkbox_lid_medallion_ring', medRingGeo, matBrass);
  medRing.position.set(0, L.lidH + 0.007 * S, L.boxD * 0.5);
  lidOffset.add(medRing);
  medRingGeo.dispose();

  const medJadeGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.007 * S], [0.042 * S, 0.013 * S], [0, 0.015 * S]
  ], 16);
  const medJade = markNamedPart(makeMesh('inkbox_lid_jade_disc', medJadeGeo, matJade, false));
  medJade.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.5);
  lidOffset.add(medJade);
  medJadeGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`inkbox_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(
        sx * (L.boxW * 0.5 - 0.010 * S),
        L.lidH - 0.010 * S,
        L.boxD * 0.5 + sz * (L.boxD * 0.5 - 0.010 * S)
      );
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const lidHasp = makeMesh('inkbox_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, 0.006 * S, L.boxD + 0.008 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 4. Optional Scholar Accessories (Structure Knob: adds/removes 10 meshes)
  if (hasAccessories) {
    // A. Pine-Soot Inkstick resting diagonally on the right grinding terrace
    const stickW = 0.048 * S;
    const stickH = 0.020 * S;
    const stickLen = Math.min(0.185 * S, innerD * 0.64);
    const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(stickW, stickH, stickLen, 0.005 * S, 2, 2.3));
    const inkstick = markNamedPart(makeMesh('scholar_inkstick', stickGeo, matInkstick));
    inkstick.position.set(innerW * 0.25, L.basinFloorY + 0.019 * S, innerD * 0.04);
    inkstick.rotation.set(-0.06, -0.34, 0.02);
    animGroup.add(inkstick);
    stickGeo.dispose();

    const matStickGold = makeCanvasDecal('mat_inkstick_gold_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2C95D';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PINE INK', w * 0.5, h * 0.52, w - 26);
    }, { width: 128, height: 256, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('inkstick_gold_inscription', inkstick, matStickGold, [stickW * 0.78, stickLen * 0.72], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: inkstick
    });

    // B. Miniature Celadon Peach Water Dropper (Shuicheng) on Left Basin Shelf
    const rDropper = 0.036 * S;
    const dropperGeo = makeLatheProfile([
      [0, 0],
      [rDropper * 0.62, 0],
      [rDropper * 0.96, 0.012 * S],
      [rDropper * 1.0, 0.024 * S],
      [rDropper * 0.76, 0.036 * S],
      [rDropper * 0.36, 0.041 * S],
      [0, 0.042 * S]
    ], 16);
    const dropperX = -innerW * 0.28;
    const dropperZ = -innerD * 0.14;
    const dropperBaseY = L.basinFloorY + 0.004 * S;
    const dropper = markNamedPart(makeMesh('water_dropper_body', dropperGeo, matCeladon));
    dropper.position.set(dropperX, dropperBaseY, dropperZ);
    animGroup.add(dropper);
    dropperGeo.dispose();

    const spoutGeo = makeTaperedTube([
      [dropperX + rDropper * 0.65, dropperBaseY + 0.022 * S, dropperZ],
      [dropperX + rDropper * 1.28, dropperBaseY + 0.029 * S, dropperZ - 0.006 * S],
      [dropperX + rDropper * 1.56, dropperBaseY + 0.036 * S, dropperZ - 0.010 * S]
    ], [0.0085 * S, 0.006 * S, 0.004 * S], 8, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('water_dropper_spout', spoutGeo, matBrass));
    spoutGeo.dispose();

    const handleGeo = makeTaperedTube([
      [dropperX - rDropper * 0.65, dropperBaseY + 0.030 * S, dropperZ],
      [dropperX - rDropper * 1.24, dropperBaseY + 0.024 * S, dropperZ],
      [dropperX - rDropper * 0.78, dropperBaseY + 0.010 * S, dropperZ]
    ], [0.005 * S, 0.0055 * S, 0.005 * S], 8, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('water_dropper_handle', handleGeo, matBrass));
    handleGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const dropperKnob = makeMesh('water_dropper_knob', knobGeo, matBrass);
    dropperKnob.position.set(dropperX, dropperBaseY + 0.045 * S, dropperZ);
    animGroup.add(dropperKnob);
    knobGeo.dispose();

    // C. Three-Peak Celadon Mountain Brush Rest (Bishan) + Resting Calligraphy Brush
    const mtnPts = [
      [-0.056 * S, 0],
      [-0.048 * S, 0.018 * S],
      [-0.034 * S, 0.028 * S],
      [-0.020 * S, 0.016 * S],
      [0, 0.038 * S],
      [0.020 * S, 0.016 * S],
      [0.034 * S, 0.026 * S],
      [0.048 * S, 0.016 * S],
      [0.056 * S, 0]
    ];
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mtnPts, 0.020 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const restX = -innerW * 0.24;
    const restZ = innerD * 0.27;
    const brushRest = markNamedPart(makeMesh('mountain_brush_rest', restGeo, matCeladon));
    brushRest.position.set(restX, L.basinFloorY + 0.005 * S, restZ);
    animGroup.add(brushRest);
    restGeo.dispose();

    const rBrush = 0.0075 * S;
    const brushLen = Math.min(0.24 * S, innerW * 0.62);
    const brushY = L.basinFloorY + 0.031 * S;
    const brushX = restX + 0.042 * S;
    const shaftGeo = makeLatheProfile([
      [0, -brushLen * 0.55],
      [rBrush * 0.85, -brushLen * 0.55],
      [rBrush, 0],
      [rBrush * 1.12, brushLen * 0.35],
      [0, brushLen * 0.35]
    ], 10);
    shaftGeo.rotateZ(-Math.PI / 2);
    const brushShaft = markNamedPart(makeMesh('calligraphy_brush_shaft', shaftGeo, matBamboo));
    brushShaft.position.set(brushX, brushY, restZ);
    brushShaft.rotation.y = 0.14;
    animGroup.add(brushShaft);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rBrush * 1.18, 0],
      [rBrush * 1.24, 0.018 * S],
      [0, 0.018 * S]
    ], 10);
    ferruleGeo.rotateZ(-Math.PI / 2);
    const brushFerrule = makeMesh('calligraphy_brush_ferrule', ferruleGeo, matBrass);
    brushFerrule.position.set(brushX + Math.cos(0.14) * brushLen * 0.34, brushY, restZ - Math.sin(0.14) * brushLen * 0.34);
    brushFerrule.rotation.y = 0.14;
    animGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [rBrush * 1.10, 0.002 * S],
      [rBrush * 0.92, 0.018 * S],
      [rBrush * 0.38, 0.036 * S],
      [0, 0.044 * S]
    ], 10);
    tipGeo.rotateZ(-Math.PI / 2);
    const brushTip = makeMesh('calligraphy_brush_tip', tipGeo, matBristle);
    brushTip.position.set(brushX + Math.cos(0.14) * (brushLen * 0.34 + 0.016 * S), brushY, restZ - Math.sin(0.14) * (brushLen * 0.34 + 0.016 * S));
    brushTip.rotation.y = 0.14;
    animGroup.add(brushTip);
    tipGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, L.basinFloorY + 0.036 * S, innerD * 0.27], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_inkstone_box',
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