// Asset: wooden_compost_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan slatted wooden compost bin with hinged top lid, front harvest hatch, organic compost mound, and side garden lantern.
export const meta = {
  id: 'wooden_compost_bin',
  name: 'Wooden Compost Bin',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['compost', 'bin', 'wooden', 'garden', 'farm', 'crafting', 'organic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the wooden compost chamber for organic scraps, fertilizer drops, or status VFX',
    top_stack: 'Top center of the hinged lid for stacking watering cans, buckets, or seed packets',
    slot_1: 'Side utility peg on the right flank for hanging garden tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_garden',
      options: ['cedar_garden', 'weathered_oak', 'mossy_pine']
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.20,
      step: 0.06
    },
    slatCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCompostPile: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Garden Bin',
      values: { colorway: 'cedar_garden', binWidth: 0.94, slatCount: 4, hasCompostPile: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'weathered_oak', binWidth: 0.74, slatCount: 3, hasCompostPile: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mossy Composter',
      values: { colorway: 'mossy_pine', binWidth: 1.20, slatCount: 5, hasCompostPile: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Garden Glow',
      values: { colorway: 'cedar_garden', binWidth: 0.98, slatCount: 4, hasCompostPile: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Oak Bin',
      values: { colorway: 'weathered_oak', binWidth: 1.08, slatCount: 5, hasCompostPile: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'garden_watering_can',
    'wooden_wheelbarrow',
    'fertilizer_sack_bundle',
    'potting_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_garden', 'weathered_oak', 'mossy_pine'], 'cedar_garden');
  const binWidth = clamp(options.binWidth, 0.74, 1.20, 0.94);
  const slatCount = clampInt(options.slatCount, 3, 5, 4);
  const hasCompostPile = options.hasCompostPile !== undefined ? Boolean(options.hasCompostPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, binWidth, slatCount, hasCompostPile, openAmount, nightMode, scale: scaleVal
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
    cedar_garden:  { wood: '#A46C3E', darkWood: '#6B4324', iron: '#3B424C', brass: '#D6A54B', soil: '#4A3423', leaf: '#4E9A44', scrap: '#E68A2E', glow: '#FF9E2C' },
    weathered_oak: { wood: '#8A6E53', darkWood: '#564230', iron: '#363C44', brass: '#C49B54', soil: '#3F2E21', leaf: '#639347', scrap: '#D96B38', glow: '#FFB84D' },
    mossy_pine:    { wood: '#8B673D', darkWood: '#4E4229', iron: '#38413D', brass: '#CFA24E', soil: '#3D3222', leaf: '#3E8C49', scrap: '#E0A832', glow: '#8BE85A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_garden;

  const S = scaleVal;
  const binW = binWidth * S;
  const binD = 0.76 * S;
  const postW = 0.072 * S;
  const footH = 0.068 * S;
  const postH = 0.84 * S;
  const slatThick = 0.032 * S;
  const slatSpanX = binW - postW * 1.45;
  const slatSpanZ = binD - postW * 1.45;
  const hatchH = 0.25 * S;
  const hatchW = binW - postW * 2.25;
  const lidThick = 0.044 * S;
  const lidOverhang = 0.036 * S;
  const lidW = binW + lidOverhang * 2;
  const lidD = binD + lidOverhang * 2;
  const lidHingeY = postH;
  const lidHingeZ = -binD * 0.5;
  const hatchHingeY = footH + 0.014 * S;
  const hatchHingeZ = binD * 0.5 - 0.008 * S;
  const rRivet = 0.011 * S;
  const rLantern = 0.048 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, binW, binD, postW, footH, postH, slatThick, slatSpanX, slatSpanZ,
    hatchH, hatchW, lidThick, lidOverhang, lidW, lidD,
    lidHingeY, lidHingeZ, hatchHingeY, hatchHingeZ, rRivet, rLantern,
    slatCount, hasCompostPile
  });

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_bin_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'cork'
  });
  const matLeaf = makeMat('mat_compost_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.02
  });
  const matScrap = makeMat('mat_compost_scrap', 'organic_skin', {
    color: pal.scrap, roughness: 0.46, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_dark_wood) matByName.mat_bin_dark_wood.color.set(p.darkWood);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_compost_soil) matByName.mat_compost_soil.color.set(p.soil);
    if (matByName.mat_compost_leaf) matByName.mat_compost_leaf.color.set(p.leaf);
    if (matByName.mat_compost_scrap) matByName.mat_compost_scrap.color.set(p.scrap);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
  });

  // 1. Structural Corner Posts, Iron Foot Shoes & Corner Brackets
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.011 * S, 2, smooth);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, L.footH, L.postW + 0.018 * S, 0.010 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.056 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.binW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.binD * 0.5 - L.postW * 0.5);

      const post = markNamedPart(makeMesh(`bin_post_${tag}`, postGeo, matDarkWood));
      post.position.set(px, L.postH * 0.5, pz);
      animGroup.add(post);

      const foot = makeMesh(`bin_foot_${tag}`, footGeo, matIron);
      foot.position.set(px, L.footH * 0.5, pz);
      animGroup.add(foot);

      const collar = makeMesh(`bin_collar_${tag}`, collarGeo, matIron);
      collar.position.set(px, L.postH - 0.055 * S, pz);
      animGroup.add(collar);

      const rivetF = makeMesh(`bin_rivet_z_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(px, L.postH - 0.055 * S, pz + sz * (L.postW * 0.5 + 0.010 * S));
      animGroup.add(rivetF);

      const rivetX = makeMesh(`bin_rivet_x_${tag}`, rivetGeo, matBrass);
      rivetX.position.set(px + sx * (L.postW * 0.5 + 0.010 * S), L.postH - 0.055 * S, pz);
      animGroup.add(rivetX);
    }
  }
  postGeo.dispose(); footGeo.dispose(); collarGeo.dispose();

  // 2. Inner Drainage Floor Base
  const floorGeo = makeRoundedBox(L.binW - L.postW * 1.1, 0.048 * S, L.binD - L.postW * 1.1, 0.008 * S, 1, 2.5);
  const floorMesh = markNamedPart(makeMesh('bin_drain_floor', floorGeo, matDarkWood));
  floorMesh.position.set(0, L.footH * 0.72, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // 3. Ventilated Horizontal Wood Slats (Left, Right, Back, and Upper Front)
  const slatUsableH = L.postH - L.footH - 0.045 * S;
  const slatGap = 0.022 * S;
  const slatH = Math.max(0.068 * S, (slatUsableH - slatGap * (L.slatCount - 1)) / L.slatCount);
  const sideSlatGeo = makeRoundedBox(L.slatThick, slatH, L.slatSpanZ, 0.008 * S, 2, smooth);
  const backSlatGeo = makeRoundedBox(L.slatSpanX, slatH, L.slatThick, 0.008 * S, 2, smooth);

  for (let i = 0; i < L.slatCount; i++) {
    const sy = L.footH + 0.022 * S + slatH * 0.5 + i * (slatH + slatGap);

    for (const sx of [-1, 1]) {
      const sMesh = makeMesh(`bin_slat_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideSlatGeo, matWood);
      sMesh.position.set(sx * (L.binW * 0.5 - L.postW * 0.45), sy, 0);
      sMesh.rotation.set((rand() - 0.5) * 0.024, 0, (rand() - 0.5) * 0.014);
      sMesh.userData.aoOccluder = false;
      animGroup.add(sMesh);
    }

    const bMesh = makeMesh(`bin_slat_back_${i + 1}`, backSlatGeo, matWood);
    bMesh.position.set(0, sy, -(L.binD * 0.5 - L.postW * 0.45));
    bMesh.rotation.set(0, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.022);
    bMesh.userData.aoOccluder = false;
    animGroup.add(bMesh);
  }

  // Back-3/4 Diagonal Structural Cross-Brace
  makeStrutBetween(
    'bin_back_brace',
    [-(L.binW * 0.5 - L.postW * 0.55), L.footH + 0.05 * S, -(L.binD * 0.5 + 0.008 * S)],
    [(L.binW * 0.5 - L.postW * 0.55), L.postH - 0.08 * S, -(L.binD * 0.5 + 0.008 * S)],
    [0.024 * S, 0.024 * S],
    matDarkWood,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  // Upper Front Slats (above the harvest hatch)
  const frontUpperStart = L.footH + L.hatchH + 0.052 * S;
  const frontUpperCount = Math.max(2, L.slatCount - 1);
  const frontUpperUsable = L.postH - 0.026 * S - frontUpperStart;
  const frontSlatH = Math.max(0.068 * S, (frontUpperUsable - slatGap * (frontUpperCount - 1)) / frontUpperCount);
  const frontSlatGeo = makeRoundedBox(L.slatSpanX, frontSlatH, L.slatThick, 0.008 * S, 2, smooth);
  let decalHostSlat = null;

  for (let i = 0; i < frontUpperCount; i++) {
    const fy = frontUpperStart + frontSlatH * 0.5 + i * (frontSlatH + slatGap);
    const fMesh = makeMesh(`bin_slat_front_${i + 1}`, frontSlatGeo, matWood);
    fMesh.position.set(0, fy, L.binD * 0.5 - L.postW * 0.45);
    fMesh.rotation.set(0, 0, i === frontUpperCount - 1 ? 0 : (rand() - 0.5) * 0.018);
    fMesh.userData.aoOccluder = false;
    animGroup.add(fMesh);
    if (i === frontUpperCount - 1) decalHostSlat = fMesh;
  }
  sideSlatGeo.dispose(); backSlatGeo.dispose(); frontSlatGeo.dispose();

  // Front Stencil Placard Decal on Top Front Slat
  if (decalHostSlat) {
    const matPlacardDecal = makeCanvasDecal('mat_compost_placard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3E2613';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D6A54B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#56A846';
      ctx2d.beginPath();
      ctx2d.ellipse(42, h * 0.5, 16, 10, -0.45, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF3DC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('COMPOST', w * 0.56, h * 0.52, w - 88);
    }, { width: 256, height: 96, roughness: 0.55, metalness: 0.08 });

    mountSurfaceDecal('bin_front_placard', decalHostSlat, matPlacardDecal, [Math.min(0.42 * S, L.slatSpanX * 0.62), Math.min(0.11 * S, frontSlatH * 0.86)], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 4. Lower Front Harvest Hatch Frame & Articulated Hatch Pivot
  const lintelGeo = makeRoundedBox(L.slatSpanX, 0.042 * S, L.postW * 0.72, 0.008 * S, 1, 2.6);
  const lintel = markNamedPart(makeMesh('bin_hatch_lintel', lintelGeo, matDarkWood));
  lintel.position.set(0, L.footH + L.hatchH + 0.022 * S, L.binD * 0.5 - L.postW * 0.36);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'harvest_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 85] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [openAmount * 0.58, 0, 0] });

  const hatchPanelGeo = makeRoundedBox(L.hatchW, L.hatchH - 0.012 * S, L.slatThick * 1.15, 0.008 * S, 2, smooth);
  const hatchPanel = markNamedPart(makeMesh('bin_harvest_hatch', hatchPanelGeo, matWood));
  hatchPanel.position.set(0, L.hatchH * 0.5, 0);
  hatchOffset.add(hatchPanel);
  hatchPanelGeo.dispose();

  const hatchStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hatchH * 0.84, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`hatch_strap_${sx > 0 ? 'l' : 'r'}`, hatchStrapGeo, matIron);
    strap.position.set(sx * (L.hatchW * 0.32), L.hatchH * 0.46, L.slatThick * 0.62);
    hatchOffset.add(strap);
  }
  hatchStrapGeo.dispose();

  const hatchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const hatchHandle = makeMesh('hatch_pull_handle', hatchHandleGeo, matBrass);
  hatchHandle.position.set(0, L.hatchH * 0.78, L.slatThick * 0.92);
  hatchOffset.add(hatchHandle);
  hatchHandleGeo.dispose();

  // 5. Interior Rich Compost Mound, Organic Scraps & Side Garden Trowel
  if (L.hasCompostPile) {
    const moundR = Math.min(L.binW, L.binD) * 0.38;
    const moundGeo = makeSmoothBlob(moundR, {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.1,
      scaleX: (L.binW - L.postW * 1.7) / (moundR * 2),
      scaleY: 0.78,
      scaleZ: (L.binD - L.postW * 1.7) / (moundR * 2),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('compost_soil_mound', moundGeo, matSoil));
    mound.position.set(0, L.footH + L.postH * 0.42, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const clodGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 31 });
    for (const [ci, cx, cy, cz] of [[1, -0.14, 0.02, 0.06], [2, 0.13, 0.03, -0.05], [3, 0.02, 0.06, 0.02]]) {
      const clod = makeMesh(`compost_clod_${ci}`, clodGeo, matSoil);
      clod.position.set(cx * S, L.postH * 0.68 + cy * S, cz * S);
      clod.rotation.set(0.2 * ci, 0.9 * ci, 0.15 * ci);
      animGroup.add(clod);
    }
    clodGeo.dispose();

    const leafGeo = makeBeveledExtrude(
      [[0, 0.065 * S], [0.036 * S, 0.018 * S], [0.024 * S, -0.052 * S], [0, -0.068 * S], [-0.024 * S, -0.052 * S], [-0.036 * S, 0.018 * S]],
      0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
    );
    for (const [li, lx, ly, lz, ry] of [[1, -0.11, 0.07, -0.06, 0.6], [2, 0.09, 0.08, 0.08, -0.9], [3, -0.02, 0.09, 0.03, 1.4]]) {
      const leaf = makeMesh(`compost_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx * S, L.postH * 0.72 + ly * S, lz * S);
      leaf.rotation.set(0.18, ry, -0.14);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const scrapGeo = makeSmoothBlob(0.036 * S, { wSeg: 9, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.95, seed: 47 });
    for (const [si, sx, sy, sz] of [[1, 0.12, 0.07, -0.01], [2, -0.08, 0.08, 0.09]]) {
      const scrap = makeMesh(`compost_scrap_${si}`, scrapGeo, matScrap);
      scrap.position.set(sx * S, L.postH * 0.71 + sy * S, sz * S);
      scrap.rotation.set(0.4 * si, 1.1 * si, 0.3 * si);
      animGroup.add(scrap);
    }
    scrapGeo.dispose();

    // Hanging Hand Trowel on Right Flank (-X)
    const hookX = -(L.binW * 0.5 + 0.016 * S);
    const hookY = L.postH * 0.68;
    const pegMesh = makeMesh('trowel_hook_peg', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.048 * S, 8), matBrass);
    pegMesh.rotation.z = Math.PI / 2;
    pegMesh.position.set(hookX, hookY, 0.02 * S);
    animGroup.add(pegMesh);

    const handleLathe = makeLatheProfile(
      [[0, 0], [0.014 * S, 0.010 * S], [0.018 * S, 0.055 * S], [0.013 * S, 0.115 * S], [0, 0.122 * S]],
      10
    );
    const trowelHandle = markNamedPart(makeMesh('trowel_handle', handleLathe, matDarkWood));
    trowelHandle.position.set(hookX - 0.016 * S, hookY - 0.105 * S, 0.02 * S);
    animGroup.add(trowelHandle);
    handleLathe.dispose();

    const bladeGeo = makeBeveledExtrude(
      [[-0.032 * S, 0.065 * S], [0.032 * S, 0.065 * S], [0.038 * S, -0.020 * S], [0, -0.078 * S], [-0.038 * S, -0.020 * S]],
      0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    );
    const trowelBlade = makeMesh('trowel_blade', bakeConvexEdgeHighlight(bladeGeo), matIron);
    trowelBlade.position.set(hookX - 0.016 * S, hookY - 0.165 * S, 0.02 * S);
    animGroup.add(trowelBlade);
    bladeGeo.dispose();
  }

  // 6. Asymmetric Cozy Brass Garden Lantern on Left Flank (+X, clears lid swing)
  const lanternX = L.binW * 0.5 + 0.078 * S;
  const lanternY = L.postH * 0.60;
  const lanternZ = L.binD * 0.24;

  const bracketPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const bracketPlate = makeMesh('lantern_wall_plate', bracketPlateGeo, matIron);
  bracketPlate.position.set(L.binW * 0.5 + 0.004 * S, lanternY + 0.065 * S, lanternZ);
  animGroup.add(bracketPlate);
  bracketPlateGeo.dispose();

  makeStrutBetween(
    'lantern_arm_top',
    [L.binW * 0.5, lanternY + 0.095 * S, lanternZ],
    [lanternX, lanternY + 0.095 * S, lanternZ],
    [0.010 * S, 0.010 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm_brace',
    [L.binW * 0.5, lanternY + 0.025 * S, lanternZ],
    [lanternX - 0.018 * S, lanternY + 0.092 * S, lanternZ],
    [0.008 * S, 0.008 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const capGeo = makeLatheProfile(
    [[0, 0], [L.rLantern * 1.18, 0.004 * S], [L.rLantern * 0.82, 0.032 * S], [L.rLantern * 0.25, 0.052 * S], [0, 0.058 * S]],
    12
  );
  const lanternCap = markNamedPart(makeMesh('garden_lantern_cap', capGeo, matBrass));
  lanternCap.position.set(lanternX, lanternY + 0.042 * S, lanternZ);
  animGroup.add(lanternCap);
  capGeo.dispose();

  const lanternBaseGeo = makeLatheProfile(
    [[0, 0], [L.rLantern * 0.72, 0.004 * S], [L.rLantern * 0.96, 0.022 * S], [0, 0.024 * S]],
    12
  );
  const lanternBase = makeMesh('garden_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternY - 0.066 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlass = makeMesh('garden_lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.68, 0.092 * S, 12), matGlass, false);
  lanternGlass.position.set(lanternX, lanternY - 0.002 * S, lanternZ);
  animGroup.add(lanternGlass);

  const lanternCore = makeMesh('garden_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.36, 10, 8), matGlow, false);
  lanternCore.position.set(lanternX, lanternY - 0.006 * S, lanternZ);
  animGroup.add(lanternCore);

  // 7. Hinged Slanted Wooden Top Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const railSideGeo = makeRoundedBox(0.058 * S, L.lidThick, L.lidD, 0.010 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`lid_frame_side_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matDarkWood);
    rMesh.position.set(sx * (L.lidW * 0.5 - 0.029 * S), L.lidThick * 0.5, L.binD * 0.5);
    lidOffset.add(rMesh);
  }
  railSideGeo.dispose();

  const railFrontGeo = makeRoundedBox(L.lidW - 0.116 * S, L.lidThick, 0.056 * S, 0.010 * S, 2, smooth);
  for (const [tag, rz] of [['front', L.binD + L.lidOverhang - 0.028 * S], ['rear', -L.lidOverhang + 0.028 * S]]) {
    const rMesh = makeMesh(`lid_frame_${tag}`, railFrontGeo, matDarkWood);
    rMesh.position.set(0, L.lidThick * 0.5, rz);
    lidOffset.add(rMesh);
  }
  railFrontGeo.dispose();

  const lidBoardCount = 5;
  const lidInnerD = L.lidD - 0.116 * S;
  const lidBoardD = (lidInnerD - 0.008 * S * (lidBoardCount - 1)) / lidBoardCount;
  const lidBoardGeo = makeRoundedBox(L.lidW - 0.116 * S, L.lidThick * 0.78, lidBoardD, 0.007 * S, 2, smooth);
  for (let i = 0; i < lidBoardCount; i++) {
    const bz = -L.lidOverhang + 0.058 * S + lidBoardD * 0.5 + i * (lidBoardD + 0.008 * S);
    const board = makeMesh(`lid_board_${i + 1}`, lidBoardGeo, matWood);
    board.position.set(0, L.lidThick * 0.54, bz);
    lidOffset.add(board);
  }
  lidBoardGeo.dispose();

  // Top Cross Battens & Rear Strap Hinges (Top-Down & Back-3/4 Polish)
  const battenGeo = makeRoundedBox(0.052 * S, 0.018 * S, L.lidD - 0.08 * S, 0.005 * S, 1, 2.6);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.18 * S, 0.004 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.binW * 0.30], [2, L.binW * 0.30]]) {
    const batten = makeMesh(`lid_batten_${hi}`, battenGeo, matDarkWood);
    batten.position.set(hx, L.lidThick + 0.008 * S, L.binD * 0.5);
    lidOffset.add(batten);

    const hingeStrap = makeMesh(`lid_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    hingeStrap.position.set(hx, L.lidThick + 0.012 * S, 0.068 * S);
    lidOffset.add(hingeStrap);

    const hRivet = makeMesh(`lid_hinge_rivet_${hi}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.lidThick + 0.022 * S, 0.125 * S);
    lidOffset.add(hRivet);
  }
  battenGeo.dispose(); hingeStrapGeo.dispose(); rivetGeo.dispose();

  // Front Lid Lift Handle (High-Contrast Focal Affordance)
  const lidHandleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.028 * S, 0.009 * S, 1, 2.8));
  const lidHandleBar = markNamedPart(makeMesh('lid_lift_handle', lidHandleBarGeo, matBrass));
  lidHandleBar.position.set(0, L.lidThick * 0.52, L.binD + L.lidOverhang + 0.032 * S);
  lidOffset.add(lidHandleBar);
  lidHandleBarGeo.dispose();

  const standoffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const st = makeMesh(`lid_handle_standoff_${sx > 0 ? 'l' : 'r'}`, standoffGeo, matIron);
    st.position.set(sx * 0.082 * S, L.lidThick * 0.52, L.binD + L.lidOverhang + 0.014 * S);
    lidOffset.add(st);
  }
  standoffGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.postH * 0.74, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.020 * S, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.binW * 0.5 + 0.042 * S), L.postH * 0.68, 0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_compost_bin_body',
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