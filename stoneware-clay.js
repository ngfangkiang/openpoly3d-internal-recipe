// Asset: stoneware_clay | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan wedged stoneware clay loaves on a timber wedging plinth with optional glazed slip crock and potter tools.

export const meta = {
  id: 'stoneware_clay',
  name: 'Stoneware Clay',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'clay', 'stoneware', 'pottery', 'resource', 'artisan', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the wedged clay stack for placing ceramic stamps, sponges, or small tools',
    slot_1: 'Right plinth deck slot for stoneware slip crock or auxiliary crafting tools',
    slot_2: 'Front-left plinth deck slot for clay wedges or pottery ribs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'buff_speckled',
      options: ['buff_speckled', 'terracotta_red', 'porcelain_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clayBlockCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPotteryTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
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
      label: 'Speckled Buff Stoneware',
      values: { colorway: 'buff_speckled', accentColor: '', clayBlockCount: 2, hasPotteryTools: true, plinthWidth: 0.88, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Terracotta Loaf',
      values: { colorway: 'terracotta_red', accentColor: '', clayBlockCount: 1, hasPotteryTools: false, plinthWidth: 0.72, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Potter Supply Stack',
      values: { colorway: 'buff_speckled', accentColor: '', clayBlockCount: 3, hasPotteryTools: true, plinthWidth: 1.12, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Kiln-Side Porcelain Ash',
      values: { colorway: 'porcelain_ash', accentColor: '#FF9E2C', clayBlockCount: 2, hasPotteryTools: true, plinthWidth: 0.92, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple Red Clay Bricks',
      values: { colorway: 'terracotta_red', accentColor: '#00E5FF', clayBlockCount: 3, hasPotteryTools: false, plinthWidth: 1.04, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'terracotta_pottery_wheel',
    'kiln_brick_stack',
    'glazed_ceramic_amphora',
    'potter_clay_extruder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['buff_speckled', 'terracotta_red', 'porcelain_ash'], 'buff_speckled');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clayBlockCount = clampInt(options.clayBlockCount, 1, 3, 2);
  const hasPotteryTools = options.hasPotteryTools !== undefined ? Boolean(options.hasPotteryTools) : true;
  const plinthWidth = clamp(options.plinthWidth, 0.72, 1.12, 0.88);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clayBlockCount, hasPotteryTools, plinthWidth, nightMode, scale: scaleVal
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
    buff_speckled:  { clay: '#A8937A', wet: '#8C7860', wood: '#8F623B', linen: '#DDD2BE', glaze: '#3B6E75', brass: '#D4A24C', iron: '#3E454E', ember: '#FF9E2C' },
    terracotta_red: { clay: '#B56245', wet: '#944B33', wood: '#754C2C', linen: '#E0D5C2', glaze: '#2F6F6D', brass: '#DCA84E', iron: '#3A3E45', ember: '#FF8A3D' },
    porcelain_ash:  { clay: '#C4C2BC', wet: '#9E9D97', wood: '#6E5038', linen: '#C9C4B8', glaze: '#365880', brass: '#C9A45C', iron: '#343B44', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.buff_speckled;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.084 * S;
  const deckY = footH + plinthH;
  const clothH = 0.016 * S;
  const clothW = (hasPotteryTools ? plinthW * 0.54 : plinthW * 0.68);
  const clothD = plinthD * 0.76;
  const clayX = hasPotteryTools ? -plinthW * 0.17 : 0;
  const clayZ = -0.02 * S;
  const clothTopY = deckY + clothH - 0.003 * S;
  const blockW = plinthW * 0.43;
  const blockH = 0.135 * S;
  const blockD = 0.27 * S;
  const rMound = 0.072 * S;
  const rCrock = 0.084 * S;
  const crockH = 0.185 * S;
  const crockX = plinthW * 0.28;
  const crockZ = -0.055 * S;
  const rMarker = 0.032 * S;
  const markerX = plinthW * 0.37;
  const markerZ = -plinthD * 0.34;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, plinthW, plinthD, footH, plinthH, deckY,
    clothH, clothW, clothD, clothTopY,
    clayX, clayZ, blockW, blockH, blockD, rMound,
    rCrock, crockH, crockX, crockZ,
    rMarker, markerX, markerZ, smooth,
    clayBlockCount, hasPotteryTools
  });

  const matClay = makeMat('mat_stoneware_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.55,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matClayWet = makeMat('mat_stoneware_wet', 'stone_mineral', {
    color: pal.wet, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'stone', normalScale: 0.35,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matLinen = makeMat('mat_damp_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.4,
    aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_crock_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.15, metalness: 0.08,
    clearcoat: 0.65, clearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matEmber = makeMat('mat_kiln_ember', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.buff_speckled;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stoneware_clay) matByName.mat_stoneware_clay.color.set(p.clay);
    if (matByName.mat_stoneware_wet) matByName.mat_stoneware_wet.color.set(p.wet);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_damp_linen) matByName.mat_damp_linen.color.set(p.linen);
    if (matByName.mat_crock_glaze) matByName.mat_crock_glaze.color.set(p.glaze);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_kiln_ember) {
      matByName.mat_kiln_ember.color.set(eHex);
      setDayEmissive(matByName.mat_kiln_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_kiln_ember, eHex, 1.35);
    }
  });

  // Primary Wooden Wedging Plinth & Hardware
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('clay_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH + 0.012 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`clay_plinth_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`clay_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.012 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`clay_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.68, sz * (L.plinthD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }

    const handleGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14);
    const handle = markNamedPart(makeMesh(`clay_plinth_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron));
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.plinthW * 0.5 + 0.010 * S), L.footH + L.plinthH * 0.52, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Rear Kiln-Grade Ceramic Test Tile (back_34 detail)
  const testTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const testTile = markNamedPart(makeMesh('clay_back_test_tile', testTileGeo, matGlaze));
  testTile.position.set(-L.plinthW * 0.14, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(testTile);
  testTileGeo.dispose();

  // Damp Linen Wedging Cloth
  const clothGeo = makeRoundedBox(L.clothW, L.clothH, L.clothD, 0.006 * S, 2, 2.2);
  const clothMesh = markNamedPart(makeMesh('clay_linen_cloth', clothGeo, matLinen));
  clothMesh.position.set(L.clayX, L.deckY + L.clothH * 0.5 - 0.003 * S, L.clayZ);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  // Wedged Stoneware Clay Loaf Stack (1..3 blocks)
  let topStackY = L.clothTopY;
  let primaryClayMesh = null;
  let topBlockX = L.clayX;
  let topBlockZ = L.clayZ;

  for (let i = 0; i < L.clayBlockCount; i++) {
    const scaleStep = i === 2 ? 0.80 : (i === 1 ? 0.90 : 1.0);
    const bw = L.blockW * scaleStep;
    const bh = L.blockH * (i === 2 ? 0.84 : 1.0);
    const bd = L.blockD * scaleStep;
    const blockGeo = makeRoundedBox(bw, bh, bd, 0.022 * S, 2, 2.25, 0.94);
    const blockMesh = markNamedPart(makeMesh(`clay_block_${i + 1}`, blockGeo, i === 1 ? matClayWet : matClay));
    const jitterX = i === 0 ? 0 : (i === 1 ? 0.014 * S : -0.012 * S);
    const jitterZ = i === 0 ? 0 : (i === 1 ? -0.010 * S : 0.012 * S);
    const yaw = i === 0 ? 0 : (i === 1 ? 0.085 : -0.11);
    const embed = 0.009 * S;
    const cy = topStackY + bh * 0.5 - embed;
    blockMesh.position.set(L.clayX + jitterX, cy, L.clayZ + jitterZ);
    blockMesh.rotation.set(0, yaw, 0);
    animGroup.add(blockMesh);
    blockGeo.dispose();

    if (i === 0) primaryClayMesh = blockMesh;
    topStackY = cy + bh * 0.5;
    topBlockX = L.clayX + jitterX;
    topBlockZ = L.clayZ + jitterZ;
  }

  // Freshly Wedged Spiral Clay Mound crowning the stack
  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.18, scaleY: 0.66, scaleZ: 1.05, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('clay_wedged_mound', moundGeo, matClayWet));
  moundMesh.position.set(topBlockX + 0.012 * S, topStackY + L.rMound * 0.42 - 0.012 * S, topBlockZ - 0.008 * S);
  moundMesh.rotation.set(0, (rand() - 0.5) * 0.3, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const stackCrownY = topStackY + L.rMound * 0.92;

  // Ceramic Potter's Stamp Medallion on front of primary clay loaf
  const matStampDecal = makeCanvasDecal('mat_clay_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#5C4330';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6CFA8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E6CC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('C6', w * 0.5, h * 0.52, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.62, metalness: 0.05 });

  if (primaryClayMesh) {
    mountSurfaceDecal('clay_maker_stamp', primaryClayMesh, matStampDecal, [0.068 * S, 0.068 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Front Plinth Stencil Label
  const matLabelDecal = makeCanvasDecal('mat_plinth_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2DEC0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STONEWARE CLAY', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('CONE 6 · HIGH FIRE', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('clay_front_label_decal', plinthMesh, matLabelDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized Kiln Cone Ember Marker (rear-right corner, <= 10% night accent)
  const markerBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rMarker, 0],
    [L.rMarker * 1.06, 0.016 * S],
    [L.rMarker * 0.82, 0.044 * S],
    [L.rMarker * 0.62, 0.052 * S],
    [0, 0.052 * S]
  ], 12);
  const markerBase = markNamedPart(makeMesh('clay_kiln_marker_base', markerBaseGeo, matIron));
  markerBase.position.set(L.markerX, L.deckY - 0.006 * S, L.markerZ);
  animGroup.add(markerBase);
  markerBaseGeo.dispose();

  const markerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const markerCore = markNamedPart(makeMesh('clay_kiln_marker_core', markerCoreGeo, matEmber, false));
  markerCore.position.set(L.markerX, L.deckY + 0.056 * S, L.markerZ);
  markerCore.rotation.set(0.25, 0.6, 0.15);
  animGroup.add(markerCore);
  markerCoreGeo.dispose();

  // Optional Glazed Slip Crock, Wire Clay Cutter & Wooden Shaping Rib
  if (L.hasPotteryTools) {
    const crockGeo = makeLatheProfile([
      [0, 0],
      [L.rCrock * 0.78, 0],
      [L.rCrock * 0.96, L.crockH * 0.28],
      [L.rCrock, L.crockH * 0.58],
      [L.rCrock * 0.84, L.crockH * 0.84],
      [L.rCrock * 0.90, L.crockH * 0.96],
      [L.rCrock * 0.76, L.crockH],
      [L.rCrock * 0.68, L.crockH * 0.82],
      [0, L.crockH * 0.80]
    ], 18);
    const crockMesh = markNamedPart(makeMesh('clay_slip_crock', crockGeo, matGlaze));
    crockMesh.position.set(L.crockX, L.deckY - 0.006 * S, L.crockZ);
    animGroup.add(crockMesh);
    crockGeo.dispose();

    const crockBandGeo = new THREE.TorusGeometry(L.rCrock * 0.91, 0.008 * S, 8, 18);
    const crockBand = makeMesh('clay_crock_brass_collar', crockBandGeo, matBrass);
    crockBand.rotation.x = Math.PI * 0.5;
    crockBand.position.set(L.crockX, L.deckY + L.crockH * 0.84, L.crockZ);
    animGroup.add(crockBand);
    crockBandGeo.dispose();

    const slipPoolGeo = new THREE.CylinderGeometry(L.rCrock * 0.69, L.rCrock * 0.69, 0.010 * S, 14);
    const slipPool = makeMesh('clay_slip_pool', slipPoolGeo, matClayWet);
    slipPool.position.set(L.crockX, L.deckY + L.crockH * 0.80, L.crockZ);
    animGroup.add(slipPool);
    slipPoolGeo.dispose();

    // Wire Clay Cutter (two turned wooden toggles + curved brass wire)
    const rToggle = 0.014 * S;
    const toggleLen = 0.072 * S;
    const toggleGeo = makeLatheProfile([
      [0, -toggleLen * 0.5],
      [rToggle * 0.82, -toggleLen * 0.46],
      [rToggle, -toggleLen * 0.22],
      [rToggle * 0.72, 0],
      [rToggle, toggleLen * 0.22],
      [rToggle * 0.82, toggleLen * 0.46],
      [0, toggleLen * 0.5]
    ], 10);

    const toggleLeftPos = [L.crockX - 0.082 * S, L.deckY + rToggle - 0.004 * S, 0.145 * S];
    const toggleRightPos = [L.crockX + 0.078 * S, L.deckY + rToggle - 0.004 * S, 0.132 * S];

    const toggleL = markNamedPart(makeMesh('clay_wire_toggle_l', toggleGeo, matWood));
    toggleL.position.set(toggleLeftPos[0], toggleLeftPos[1], toggleLeftPos[2]);
    toggleL.rotation.set(Math.PI * 0.5, 0.22, 0);
    animGroup.add(toggleL);

    const toggleR = markNamedPart(makeMesh('clay_wire_toggle_r', toggleGeo, matWood));
    toggleR.position.set(toggleRightPos[0], toggleRightPos[1], toggleRightPos[2]);
    toggleR.rotation.set(Math.PI * 0.5, -0.30, 0);
    animGroup.add(toggleR);
    toggleGeo.dispose();

    const wirePts = [
      toggleLeftPos,
      [L.crockX - 0.032 * S, L.deckY + 0.012 * S, 0.195 * S],
      [L.crockX + 0.028 * S, L.deckY + 0.012 * S, 0.190 * S],
      toggleRightPos
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0032 * S, 14, 6, { capEnds: true });
    const wireMesh = markNamedPart(makeMesh('clay_cutting_wire', wireGeo, matBrass));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    // Sculpted Wooden Potter's Rib resting beside crock
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, -0.022 * S],
      [0.046 * S, -0.026 * S],
      [0.054 * S, 0.008 * S],
      [0.018 * S, 0.030 * S],
      [-0.038 * S, 0.024 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    const ribMesh = markNamedPart(makeMesh('clay_potter_rib', ribGeo, matWood));
    ribMesh.position.set(L.crockX + 0.012 * S, L.deckY + 0.005 * S - 0.002 * S, 0.068 * S);
    ribMesh.rotation.set(0, -0.35, 0);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [topBlockX, stackCrownY, topBlockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.crockX, L.deckY, L.crockZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.clayX, L.deckY, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_stoneware_clay',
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