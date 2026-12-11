// Asset: inlaid_wooden_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Artisan marquetry wooden chest with hollow vaulted lid, pearl inlays, brass hardware, and heirloom interior.

export const meta = {
  id: 'inlaid_wooden_chest',
  name: 'Inlaid Wooden Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['chest', 'inlaid', 'wood', 'coffer', 'marquetry', 'treasure', 'dungeon', 'heirloom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for heirloom relics or loot pickups',
    top_stack: 'Crown of vaulted lid for stacking candles, ledgers, or small props',
    slot_1: 'Interior left compartment anchor for trinkets or vials',
    slot_2: 'Interior right compartment anchor for scrolls or keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_mother_of_pearl',
      options: ['walnut_mother_of_pearl', 'rosewood_brass', 'ebony_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.20,
      step: 0.04
    },
    inlayBandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeirloomContents: {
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
      label: 'Walnut & Mother-of-Pearl Coffer',
      values: { colorway: 'walnut_mother_of_pearl', accentColor: '', chestWidth: 0.94, inlayBandCount: 2, hasHeirloomContents: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Rosewood Keepsake Box',
      values: { colorway: 'rosewood_brass', accentColor: '', chestWidth: 0.72, inlayBandCount: 2, hasHeirloomContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ebony & Jade Treasury Chest',
      values: { colorway: 'ebony_jade', accentColor: '', chestWidth: 1.20, inlayBandCount: 4, hasHeirloomContents: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Arcane Reliquary',
      values: { colorway: 'ebony_jade', accentColor: '#00E5FF', chestWidth: 0.96, inlayBandCount: 3, hasHeirloomContents: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Rosewood Chest',
      values: { colorway: 'rosewood_brass', accentColor: '#FF9E2C', chestWidth: 1.08, inlayBandCount: 3, hasHeirloomContents: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'ornate_brass_key',
    'velvet_jewelry_tray',
    'inlaid_writing_desk',
    'brass_candelabra_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_mother_of_pearl', 'rosewood_brass', 'ebony_jade'], 'walnut_mother_of_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.20, 0.94);
  const inlayBandCount = clampInt(options.inlayBandCount, 2, 4, 2);
  const hasHeirloomContents = options.hasHeirloomContents !== undefined ? Boolean(options.hasHeirloomContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, inlayBandCount, hasHeirloomContents, openAmount, nightMode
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
    walnut_mother_of_pearl: {
      wood: '#6B4226', inlayWood: '#C99A63', pearl: '#ECEAE2',
      brass: '#D4A24C', bronze: '#4A3A2E', velvet: '#7E2438',
      gold: '#F2B83B', gem: '#FF3B6B'
    },
    rosewood_brass: {
      wood: '#5E2B25', inlayWood: '#D8A96B', pearl: '#F5E6C8',
      brass: '#E2B354', bronze: '#3E2B24', velvet: '#2E4C6D',
      gold: '#FFCA3A', gem: '#FF9E2C'
    },
    ebony_jade: {
      wood: '#332F35', inlayWood: '#8D6E4E', pearl: '#8FD1B6',
      brass: '#C9A45C', bronze: '#2C3138', velvet: '#1F5C4E',
      gold: '#E8B949', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_mother_of_pearl;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = chestWidth;
  const baseD = 0.56;
  const footH = 0.052;
  const plinthH = 0.044;
  const baseH = 0.36;
  const wallThick = 0.052;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.135;
  const archH = 0.115;
  const plinthY = footH + plinthH * 0.5;
  const baseY = footH + plinthH + baseH * 0.5;
  const lidHingeY = footH + plinthH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const L = strictLayout({
    baseW, baseD, footH, plinthH, baseH, wallThick, cavityDepth,
    lidH, archH, plinthY, baseY, lidHingeY, lidHingeZ, cavityFloorY,
    inlayBandCount, hasHeirloomContents
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matInlayWood = makeMat('mat_chest_inlay_wood', 'secondary_trim', {
    color: pal.inlayWood, roughness: 0.56, metalness: 0.04,
    microKind: 'wood'
  });
  const matPearl = makeMat('mat_chest_pearl', 'primary_surface', {
    color: pal.pearl, roughness: 0.20, metalness: 0.14,
    clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_chest_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_mother_of_pearl;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_inlay_wood) matByName.mat_chest_inlay_wood.color.set(p.inlayWood);
    if (matByName.mat_chest_pearl) matByName.mat_chest_pearl.color.set(p.pearl);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_bronze) matByName.mat_chest_bronze.color.set(p.bronze);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  // 1. Turned Bun Feet & Beveled Plinth Skirt
  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.048, 0.014], [0.052, 0.030],
    [0.040, 0.046], [0.044, L.footH + 0.012], [0, L.footH + 0.012]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chest_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068), 0, sz * (L.baseD * 0.5 - 0.068));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036, L.plinthH, L.baseD + 0.036, 0.014, 2, 2.3, 0.96));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.baseW + 0.044, 0.012, L.baseD + 0.044, 0.004, 1, 2.5);
  const plinthTrim = makeMesh('chest_plinth_inlay_trim', plinthTrimGeo, matInlayWood);
  plinthTrim.position.set(0, L.footH + L.plinthH * 0.42, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // 2. Hollow Chest Base & Velvet Interior Liner
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.baseY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallThick * 2 - 0.018;
  const innerD = L.baseD - L.wallThick * 2 - 0.018;
  const linerGeo = makeRoundedBox(innerW, 0.022, innerD, 0.006, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + 0.010, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 3. Marquetry Inlay Decals (Front & Back) + 3D Diamond Pearl Inlays
  const matMarquetryDecal = makeCanvasDecal('mat_chest_marquetry_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#4B2E1A';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D8A96B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#ECEAE2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#ECEAE2';
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (const dx of [-w * 0.24, 0, w * 0.24]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + dx, cy - 26);
      ctx2d.lineTo(cx + dx + 20, cy);
      ctx2d.lineTo(cx + dx, cy + 26);
      ctx2d.lineTo(cx + dx - 20, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(32, cy);
    ctx2d.lineTo(w - 32, cy);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  const frontPanelW = L.baseW * 0.27;
  const frontPanelH = L.baseH * 0.54;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    mountSurfaceDecal(`chest_front_inlay_${sideTag}`, baseMesh, matMarquetryDecal, [frontPanelW, frontPanelH], {
      face: '+z',
      offsetUV: [sx * L.baseW * 0.26, -0.012],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  mountSurfaceDecal('chest_back_inlay', baseMesh, matMarquetryDecal, [L.baseW * 0.62, frontPanelH], {
    face: '-z',
    offsetUV: [0, -0.012],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3D Sculpted Diamond Inlay Tiles on Front & Sides
  const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036], [0.026, 0], [0, -0.036], [-0.026, 0]],
    0.012, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const fDiamond = makeMesh(`chest_front_pearl_${sx > 0 ? 'l' : 'r'}`, diamondGeo, matPearl);
    fDiamond.position.set(sx * L.baseW * 0.26, L.baseY - 0.012, L.baseD * 0.5 + 0.007);
    animGroup.add(fDiamond);

    const sideFrameGeo = makeRoundedBox(0.014, L.baseH * 0.62, L.baseD * 0.64, 0.005, 1, 2.4);
    const sideFrame = makeMesh(`chest_side_inlay_frame_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matInlayWood);
    sideFrame.position.set(sx * (L.baseW * 0.5 + 0.002), L.baseY - 0.006, 0);
    animGroup.add(sideFrame);
    sideFrameGeo.dispose();

    for (const sz of [-1, 1]) {
      const sDiamond = makeMesh(`chest_side_pearl_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, diamondGeo, matPearl);
      sDiamond.rotation.y = sx * Math.PI * 0.5;
      sDiamond.position.set(sx * (L.baseW * 0.5 + 0.009), L.baseY - 0.006, sz * L.baseD * 0.19);
      animGroup.add(sDiamond);
    }
  }
  diamondGeo.dispose();

  // 4. Corner Brass Brackets, Domed Rivets & Sculpted Side Bail Handles
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.016, 0.056, 0.010, 2, 2.5));
  const rRivet = 0.012;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.014), L.baseY, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, L.footH + L.plinthH + L.baseH * 0.20], [2, L.footH + L.plinthH + L.baseH * 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012), ry, sz * (L.baseD * 0.5 + 0.012));
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.068], [0.058, 0], [0, -0.068], [-0.058, 0]],
      0.018, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
    ));
    const handlePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBronze);
    handlePlate.rotation.y = sx * Math.PI * 0.5;
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.010), L.baseY + 0.010, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const handleRing = makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.050, 0.011, 8, 16), matBrass);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.14;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.026), L.baseY - 0.018, 0);
    animGroup.add(handleRing);
  }
  cornerPostGeo.dispose();

  // 5. Rear Barrel Hinges (Back-3/4 Polish)
  const hingeXs = L.inlayBandCount === 2 ? [-L.baseW * 0.30, L.baseW * 0.30]
    : L.inlayBandCount === 3 ? [-L.baseW * 0.33, 0, L.baseW * 0.33]
    : [-L.baseW * 0.35, -L.baseW * 0.12, L.baseW * 0.12, L.baseW * 0.35];

  const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.076, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.088, 0.016, 0.005, 1, 2.5));
  for (const [hIdx, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`chest_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matBronze);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(knuckle);

    const strap = makeMesh(`chest_hinge_strap_${hIdx + 1}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.048, L.lidHingeZ - 0.006);
    animGroup.add(strap);
  }
  knuckleGeo.dispose();
  hingeStrapGeo.dispose();

  // 6. Front Ornate Escutcheon & Glowing Cabochon Lock Gem
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072, 0.062], [0.072, 0.062], [0.058, -0.056], [0, -0.098], [-0.058, -0.056]],
    0.024, 0.006, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const escutcheon = markNamedPart(makeMesh('chest_lock_escutcheon', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.008);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const lockGem = markNamedPart(makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.046, L.baseD * 0.5 + 0.026);
  animGroup.add(lockGem);

  // 7. Interior Heirloom Contents (Toggled by hasHeirloomContents)
  if (L.hasHeirloomContents) {
    const cushionGeo = makeSmoothBlob(L.baseW * 0.24, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.6, scaleX: 1.32, scaleY: 0.26, scaleZ: 0.72, seed: 11
    });
    const cushion = markNamedPart(makeMesh('chest_velvet_cushion', cushionGeo, matVelvet));
    cushion.position.set(0, L.cavityFloorY + 0.044, 0);
    animGroup.add(cushion);
    cushionGeo.dispose();

    const hoardGeo = makeSmoothBlob(L.baseW * 0.22, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.25, scaleY: 0.34, scaleZ: 0.68, seed: 19
    });
    const hoard = markNamedPart(makeMesh('chest_gold_hoard', hoardGeo, matGold));
    hoard.position.set(-L.baseW * 0.06, L.cavityFloorY + 0.068, 0.012);
    animGroup.add(hoard);
    hoardGeo.dispose();

    const keepsakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.064, 0.11, 0.010, 2, 2.4));
    const keepsake = makeMesh('chest_keepsake_box', keepsakeGeo, matInlayWood);
    keepsake.position.set(L.baseW * 0.16, L.cavityFloorY + 0.058, -0.018);
    keepsake.rotation.y = -0.22;
    animGroup.add(keepsake);
    keepsakeGeo.dispose();

    const keepsakePearl = makeMesh('chest_keepsake_clasp', makeRoundedBox(0.044, 0.014, 0.044, 0.004, 1, 2.4), matPearl);
    keepsakePearl.position.set(L.baseW * 0.16, L.cavityFloorY + 0.092, -0.018);
    keepsakePearl.rotation.y = -0.22;
    animGroup.add(keepsakePearl);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.15, 0.105, 0.045], [2, -0.02, 0.122, -0.032], [3, 0.06, 0.098, 0.058]]) {
      const gem = makeMesh(`chest_heirloom_gem_${gi}`, gemGeo, matGem, false);
      gem.position.set(gx, L.cavityFloorY + gy, gz);
      gem.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
      animGroup.add(gem);
    }
    gemGeo.dispose();
  }

  // 8. Articulated Hollow Vaulted Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.01, L.baseW * 1.03, L.lidH, L.baseD * 1.01, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Lower Lip Inlay Molding
  const lidLipGeo = makeRoundedBox(L.baseW * 1.03, 0.018, L.baseD * 1.03, 0.005, 1, 2.4);
  const lidLip = makeMesh('chest_lid_lip_trim', lidLipGeo, matInlayWood);
  lidLip.position.set(0, 0.012, L.baseD * 0.5);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // Hollow Vaulted Brass & Pearl-Inlaid Lid Bands (2..4 via inlayBandCount)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064, 0.068, L.lidH + 0.014, L.baseD + 0.024, L.baseD + 0.028, L.archH + 0.014,
    { hollow: true, wallThickness: 0.026 }
  ));
  const crownPearlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.028], [0.022, 0], [0, -0.028], [-0.022, 0]],
    0.010, 0.003, { axis: 'y', cornerRadius: 0.003, bevelSegments: 1 }
  ));
  for (const [bIdx, bx] of hingeXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const cPearl = makeMesh(`chest_lid_band_pearl_${bIdx + 1}`, crownPearlGeo, matPearl);
    cPearl.position.set(bx, L.lidH + L.archH + 0.014, L.baseD * 0.5);
    lidOffset.add(cPearl);

    const fRivet = makeMesh(`chest_lid_rivet_f_${bIdx + 1}`, rivetGeo, matBrass);
    fRivet.position.set(bx, L.lidH * 0.36, L.baseD + 0.016);
    lidOffset.add(fRivet);
  }
  bandGeo.dispose();
  crownPearlGeo.dispose();
  rivetGeo.dispose();

  // Top-Down Hero Marquetry Rosette Cartouche on Lid Crown
  const rosetteBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.066], [0.095, 0], [0, -0.066], [-0.095, 0]],
    0.014, 0.004, { axis: 'y', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const rosetteBase = markNamedPart(makeMesh('chest_lid_rosette_frame', rosetteBaseGeo, matInlayWood));
  rosetteBase.position.set(0, L.lidH + L.archH + 0.012, L.baseD * 0.5);
  lidOffset.add(rosetteBase);
  rosetteBaseGeo.dispose();

  const rosettePearlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.044], [0.064, 0], [0, -0.044], [-0.064, 0]],
    0.010, 0.003, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const rosettePearl = makeMesh('chest_lid_rosette_pearl', rosettePearlGeo, matPearl);
  rosettePearl.position.set(0, L.lidH + L.archH + 0.022, L.baseD * 0.5);
  lidOffset.add(rosettePearl);
  rosettePearlGeo.dispose();

  // Lid Front Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.096, 0.024, 0.008, 2, 2.5));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010, L.baseD + 0.018);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + 0.04, 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.cavityFloorY + 0.04, 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.028, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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