// Asset: hanging_sausage_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Rustic timber & wrought-iron curing rack with pull-out seasoning drawer, swaying sausage bars, and optional brass lantern/herbs.

export const meta = {
  id: 'hanging_sausage_rack',
  name: 'Hanging Sausage Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['butcher', 'smokehouse', 'sausage', 'rack', 'kitchen', 'tavern', 'crafting', 'food'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pull-out curing salt and spice drawer',
    slot_1: 'Center of the lower butcher-block prep countertop',
    slot_2: 'Center hook point on the upper swaying curing bar',
    top_stack: 'Top ridge of the smokehouse canopy header'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'smokehouse_oak',
      options: ['smokehouse_oak', 'tavern_charred', 'market_cedar']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.68,
      step: 0.08
    },
    sausageRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasLanternAndHerbs: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Smokehouse Oak Rack',
      values: { colorway: 'smokehouse_oak', rackWidth: 1.28, sausageRows: 2, hasLanternAndHerbs: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Market Rail',
      values: { colorway: 'market_cedar', rackWidth: 0.96, sausageRows: 1, hasLanternAndHerbs: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Butcher Curing Rack',
      values: { colorway: 'smokehouse_oak', rackWidth: 1.68, sausageRows: 2, hasLanternAndHerbs: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Tavern Smokehouse',
      values: { colorway: 'tavern_charred', rackWidth: 1.36, sausageRows: 2, hasLanternAndHerbs: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Cedar Rack',
      values: { colorway: 'market_cedar', rackWidth: 1.52, sausageRows: 1, hasLanternAndHerbs: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'butcher_chopping_block',
    'wooden_spice_barrel',
    'iron_smokehouse_hearth',
    'hanging_herb_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFlaredRoof, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['smokehouse_oak', 'tavern_charred', 'market_cedar'], 'smokehouse_oak');
  const rackWidth = clamp(options.rackWidth, 0.96, 1.68, 1.28);
  const sausageRows = clampInt(options.sausageRows, 1, 2, 2);
  const hasLanternAndHerbs = options.hasLanternAndHerbs !== undefined ? Boolean(options.hasLanternAndHerbs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, rackWidth, sausageRows, hasLanternAndHerbs, openAmount, nightMode, scale: scaleVal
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
    smokehouse_oak: {
      wood: '#946239', woodDark: '#5E3B20', iron: '#383F49', brass: '#D4A24C',
      sausageSmoked: '#8E2B24', sausageCured: '#B84A27', sausageHerb: '#6B2D26',
      twine: '#D8C39E', garlic: '#F2E7D3', herb: '#496E3C', flame: '#FF9E2C'
    },
    tavern_charred: {
      wood: '#5E4332', woodDark: '#3A281E', iron: '#2C323B', brass: '#C9963E',
      sausageSmoked: '#7A231E', sausageCured: '#A63E22', sausageHerb: '#592420',
      twine: '#C9B38C', garlic: '#EADEC6', herb: '#3E5E36', flame: '#FF8C24'
    },
    market_cedar: {
      wood: '#B07446', woodDark: '#7C4B27', iron: '#434B56', brass: '#E0AE52',
      sausageSmoked: '#9E3128', sausageCured: '#C9562A', sausageHerb: '#75332A',
      twine: '#E2CFA9', garlic: '#F7EFE0', herb: '#527D42', flame: '#FFA73B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.smokehouse_oak;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.56 * S;
  const footH = 0.062 * S;
  const postW = 0.088 * S;
  const postD = 0.088 * S;
  const postX = rackW * 0.5 - postW * 0.5;
  const cabW = Math.max(0.56 * S, rackW - postW * 2 - 0.024 * S);
  const cabH = 0.34 * S;
  const cabD = 0.42 * S;
  const cabBotY = footH + 0.10 * S;
  const counterY = cabBotY + cabH;
  const topSlabW = rackW + 0.08 * S;
  const topSlabH = 0.056 * S;
  const topSlabD = 0.48 * S;
  const topSlabTopY = counterY + topSlabH;
  const headerY = 1.72 * S;
  const headerH = 0.11 * S;
  const headerD = 0.12 * S;
  const roofW = rackW + 0.24 * S;
  const roofD = 0.46 * S;
  const roofPitchH = 0.15 * S;
  const roofBaseY = headerY + headerH * 0.5 - 0.012 * S;
  const barTopY = headerY - 0.15 * S;
  const barDropY = 0.42 * S;
  const barLen = postX * 2 - postW - 0.02 * S;
  const maxDrawerSlide = 0.24 * S;
  const L = strictLayout({
    S, rackW, rackD, footH, postW, postD, postX,
    cabW, cabH, cabD, cabBotY, counterY,
    topSlabW, topSlabH, topSlabD, topSlabTopY,
    headerY, headerH, headerD, roofW, roofD, roofPitchH, roofBaseY,
    barTopY, barDropY, barLen, maxDrawerSlide
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weath = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weath
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: weath
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: weath
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSausageSmoked = makeMat('mat_sausage_smoked', 'organic_skin', {
    color: pal.sausageSmoked, roughness: 0.36, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matSausageCured = makeMat('mat_sausage_cured', 'organic_skin', {
    color: pal.sausageCured, roughness: 0.42, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matSausageHerb = makeMat('mat_sausage_herb', 'organic_skin', {
    color: pal.sausageHerb, roughness: 0.46, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matTwine = makeMat('mat_rack_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGarlic = makeMat('mat_rack_garlic', 'primary_surface', {
    color: pal.garlic, roughness: 0.84, metalness: 0.0
  });
  const matHerb = makeMat('mat_rack_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40,
    side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_rack_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.smokehouse_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_sausage_smoked) matByName.mat_sausage_smoked.color.set(p.sausageSmoked);
    if (matByName.mat_sausage_cured) matByName.mat_sausage_cured.color.set(p.sausageCured);
    if (matByName.mat_sausage_herb) matByName.mat_sausage_herb.color.set(p.sausageHerb);
    if (matByName.mat_rack_twine) matByName.mat_rack_twine.color.set(p.twine);
    if (matByName.mat_rack_garlic) matByName.mat_rack_garlic.color.set(p.garlic);
    if (matByName.mat_rack_herb) matByName.mat_rack_herb.color.set(p.herb);
    if (matByName.mat_rack_flame) {
      matByName.mat_rack_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_rack_flame, p.flame, 0.22);
      setNightEmissive(matByName.mat_rack_flame, p.flame, 1.65);
    }
  });

  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, L.rackD, 0.014 * S, 2, smooth, 0.94));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.headerY - L.footH * 0.6, L.postD, 0.014 * S, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.064 * S, L.postD + 0.022 * S, 0.010 * S, 1, 3.0));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWoodDark));
    sled.position.set(px, L.footH * 0.5, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`rack_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      pad.position.set(px, 0.011 * S, sz * (L.rackD * 0.5 - 0.055 * S));
      animGroup.add(pad);

      makeStrutBetween(
        `rack_foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.footH * 0.65, sz * (L.rackD * 0.5 - 0.07 * S)],
        [px, L.cabBotY + 0.06 * S, sz * (L.postD * 0.35)],
        0.022 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH * 0.6 + (L.headerY - L.footH * 0.6) * 0.5, 0);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.footH + 0.04 * S], [2, L.counterY - 0.03 * S], [3, L.headerY - 0.05 * S]]) {
      const collar = makeMesh(`rack_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`rack_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px, cy, sz * (L.postD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }

    makeStrutBetween(
      `rack_knee_brace_${tag}`,
      [px, L.headerY - 0.26 * S, 0],
      [px - sx * 0.24 * S, L.headerY - 0.02 * S, 0],
      0.024 * S, matWoodDark, { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
  }
  sledGeo.dispose(); footPadGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2, 0.056 * S, 0.064 * S, 0.010 * S, 1, smooth));
  for (const sz of [-1, 1]) {
    const stretcher = makeMesh(`rack_lower_stretcher_${sz > 0 ? 'f' : 'b'}`, stretcherGeo, matWoodDark);
    stretcher.position.set(0, L.cabBotY - 0.02 * S, sz * (L.cabD * 0.5 - 0.055 * S));
    animGroup.add(stretcher);
  }
  stretcherGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.038 * S, L.cabD * 0.80, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_lower_cabinet', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  makeStrutBetween(
    'rack_back_xbrace_1',
    [-L.cabW * 0.44, L.cabBotY + 0.04 * S, -L.cabD * 0.5 - 0.012 * S],
    [L.cabW * 0.44, L.counterY - 0.04 * S, -L.cabD * 0.5 - 0.012 * S],
    0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'rack_back_xbrace_2',
    [L.cabW * 0.44, L.cabBotY + 0.04 * S, -L.cabD * 0.5 - 0.012 * S],
    [-L.cabW * 0.44, L.counterY - 0.04 * S, -L.cabD * 0.5 - 0.012 * S],
    0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
  );

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topSlabW, L.topSlabH, L.topSlabD, 0.016 * S, 2, smooth));
  const slabMesh = markNamedPart(makeMesh('rack_butcher_counter', slabGeo, matWood));
  slabMesh.position.set(0, L.counterY + L.topSlabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const dripRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topSlabW - 0.08 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const dripBack = makeMesh('rack_counter_lip_b', dripRimGeo, matWoodDark);
  dripBack.position.set(0, L.topSlabTopY + 0.006 * S, -L.topSlabD * 0.5 + 0.024 * S);
  animGroup.add(dripBack);
  dripRimGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_salt_pivot', animGroup, [0, L.cabBotY + L.cabH * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxDrawerSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.maxDrawerSlide]
  });

  const drwW = L.cabW - 0.092 * S;
  const drwH = L.cabH - 0.092 * S;
  const drwD = L.cabD * 0.74;
  const drwBoxGeo = makeRecessedPanel(drwW, drwH, drwD, 0.024 * S, drwH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drwBox = markNamedPart(makeMesh('drawer_salt_box', drwBoxGeo, matWoodDark));
  drwBox.position.set(0, 0, 0.02 * S);
  drawerOffset.add(drwBox);
  drwBoxGeo.dispose();

  const drwFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW + 0.036 * S, drwH + 0.028 * S, 0.032 * S, 0.010 * S, 2, smooth));
  const drwFront = makeMesh('drawer_salt_face', drwFrontGeo, matWood);
  drwFront.position.set(0, 0, L.cabD * 0.5 + 0.004 * S);
  drawerOffset.add(drwFront);
  drwFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matIron);
  pullPlate.position.set(0, 0, L.cabD * 0.5 + 0.022 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullHandleGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 14, Math.PI);
  const pullHandle = makeMesh('drawer_pull_handle', pullHandleGeo, matBrass);
  pullHandle.rotation.z = Math.PI;
  pullHandle.position.set(0, 0.006 * S, L.cabD * 0.5 + 0.036 * S);
  drawerOffset.add(pullHandle);
  pullHandleGeo.dispose();

  const saltGeo = makeSmoothBlob(drwW * 0.16, { wSeg: 10, hSeg: 7, amp: 0.08, freq: 3.0, scaleX: 1.5, scaleY: 0.45, scaleZ: 0.95, seed: 11 });
  const saltMound = makeMesh('drawer_curing_salt', saltGeo, matGarlic);
  saltMound.position.set(-drwW * 0.16, -drwH * 0.12, 0.04 * S);
  drawerOffset.add(saltMound);
  saltGeo.dispose();

  const jarGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.02 * S], [0.036 * S, 0.08 * S],
    [0.024 * S, 0.10 * S], [0.028 * S, 0.115 * S], [0, 0.115 * S]
  ], lodSeg(12, 8));
  for (const [ji, jx] of [[1, drwW * 0.18], [2, drwW * 0.30]]) {
    const jar = makeMesh(`drawer_spice_jar_${ji}`, jarGeo, ji === 1 ? matSausageCured : matHerb);
    jar.position.set(jx, -drwH * 0.28, 0.04 * S);
    drawerOffset.add(jar);
  }
  jarGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.024 * S, 0.20 * S, 0.008 * S, 1, smooth));
  const cuttingBoard = makeMesh('counter_cutting_board', boardGeo, matWoodDark);
  cuttingBoard.position.set(-L.topSlabW * 0.28, L.topSlabTopY + 0.010 * S, 0.02 * S);
  cuttingBoard.rotation.y = 0.08;
  animGroup.add(cuttingBoard);
  boardGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0.038 * S, 0.018 * S],
    [0.042 * S, 0.052 * S], [0.038 * S, 0.086 * S], [0.046 * S, 0.090 * S],
    [0.046 * S, 0.104 * S], [0, 0.104 * S]
  ], lodSeg(12, 8));
  const twineSpool = makeMesh('counter_twine_spool', spoolGeo, matTwine);
  twineSpool.position.set(L.topSlabW * 0.30, L.topSlabTopY - 0.004 * S, -0.04 * S);
  animGroup.add(twineSpool);
  spoolGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.18 * S, L.headerH, L.headerD, 0.016 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.034 * S, 0.012 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('rack_canopy_roof', roofGeo, matWood));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.03 * S, 0.032 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const ridgeCap = makeMesh('rack_roof_ridge_cap', ridgeCapGeo, matIron);
  ridgeCap.position.set(0, L.roofBaseY + L.roofPitchH + 0.014 * S, 0);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.016 * S, 0.032 * S], [0.024 * S, 0.056 * S], [0, 0.082 * S]
  ], lodSeg(10, 6));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`rack_roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.5 - 0.02 * S), L.roofBaseY + L.roofPitchH + 0.024 * S, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.135 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('rack_sign_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.headerY + 0.005 * S, L.headerD * 0.5 + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_rack_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKEHOUSE', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CURED LINKS', w * 0.5, h * 0.75, w - 48);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('rack_sign_decal', plaqueMesh, matSignDecal, [0.42 * S, 0.112 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rackBarPivot = markNamedPart(mountPivotAtLocal('rack_bar_pivot', animGroup, [0, L.barTopY, 0], {
    role: 'hanging_bar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));
  const barOffset = makeOffsetGroup(rackBarPivot, 'rack_bar_sway_offset', {
    rot: [openAmount * 0.09, 0, 0]
  });

  const rBar = 0.016 * S;
  const barRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const strapX = sx * (L.barLen * 0.44);
    makeStrutBetween(
      `rack_bar_hanger_${sx > 0 ? 'l' : 'r'}`,
      [strapX, L.headerY - 0.02 * S, 0],
      [strapX, L.barTopY + 0.012 * S, 0],
      0.010 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );
    const ring = makeMesh(`rack_bar_ring_${sx > 0 ? 'l' : 'r'}`, barRingGeo, matBrass);
    ring.position.set(strapX, 0, 0);
    ring.rotation.y = Math.PI * 0.5;
    barOffset.add(ring);
  }
  barRingGeo.dispose();

  const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.barLen, lodSeg(12, 8));
  barGeo.rotateZ(Math.PI * 0.5);
  const topBar = markNamedPart(makeMesh('rack_iron_bar_top', barGeo, matIron));
  barOffset.add(topBar);

  if (sausageRows >= 2) {
    const botBar = markNamedPart(makeMesh('rack_iron_bar_bot', barGeo, matIron));
    botBar.position.set(0, -L.barDropY, 0);
    barOffset.add(botBar);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rack_tier_drop_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.barLen * 0.44), 0, 0],
        [sx * (L.barLen * 0.44), -L.barDropY, 0],
        0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: barOffset }
      );
    }
  }
  barGeo.dispose();

  const sHookGeo = makeTaperedTube([
    [0, 0.022 * S, -0.014 * S],
    [0, 0.026 * S, 0.014 * S],
    [0, -0.008 * S, 0.016 * S],
    [0, -0.044 * S, -0.012 * S],
    [0, -0.068 * S, 0.012 * S],
    [0, -0.056 * S, 0.024 * S]
  ], 0.0052 * S, 12, 6);

  const rSausage = 0.025 * S;
  const linkGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.006 * S],
    [rSausage * 0.88, 0.028 * S],
    [rSausage, 0.070 * S],
    [rSausage * 0.90, 0.114 * S],
    [0.008 * S, 0.136 * S],
    [0.007 * S, 0.148 * S],
    [rSausage * 0.90, 0.170 * S],
    [rSausage * 1.02, 0.214 * S],
    [rSausage * 0.88, 0.258 * S],
    [0.008 * S, 0.280 * S],
    [0, 0.286 * S]
  ], lodSeg(12, 8));

  const rSalami = 0.034 * S;
  const salamiGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.008 * S],
    [rSalami * 0.92, 0.036 * S],
    [rSalami, 0.125 * S],
    [rSalami * 0.94, 0.210 * S],
    [0.010 * S, 0.238 * S],
    [0, 0.246 * S]
  ], lodSeg(12, 8));

  const kielbasaGeo = makeTaperedTube([
    [0, -0.012 * S, 0],
    [-0.032 * S, -0.068 * S, 0.008 * S],
    [-0.038 * S, -0.155 * S, 0.010 * S],
    [0, -0.220 * S, 0.006 * S],
    [0.038 * S, -0.155 * S, -0.008 * S],
    [0.032 * S, -0.068 * S, -0.006 * S],
    [0, -0.012 * S, 0]
  ], [
    0.009 * S, 0.022 * S, 0.026 * S, 0.027 * S, 0.026 * S, 0.022 * S, 0.009 * S
  ], 16, lodSeg(10, 8));

  const twineCollarGeo = new THREE.TorusGeometry(0.011 * S, 0.0042 * S, 6, 10);
  const salamiBandGeo = new THREE.TorusGeometry(rSalami + 0.002 * S, 0.0038 * S, 6, 12);
  const sausageMats = [matSausageSmoked, matSausageCured, matSausageHerb];

  const rowCount = sausageRows;
  for (let row = 0; row < rowCount; row++) {
    const rowY = row === 0 ? 0 : -L.barDropY;
    const usableSpan = L.barLen * 0.78;
    const itemCount = Math.max(4, Math.min(8, Math.round(rackWidth * (row === 0 ? 4.6 : 3.9))));
    const stepX = usableSpan / Math.max(1, itemCount - 1);

    for (let i = 0; i < itemCount; i++) {
      const ix = -usableSpan * 0.5 + i * stepX;
      const station = makeGroup(`sausage_station_r${row + 1}_${i + 1}`);
      station.position.set(ix, rowY, 0);
      barOffset.add(station);

      const hook = makeMesh(`sausage_hook_r${row + 1}_${i + 1}`, sHookGeo, matIron);
      station.add(hook);

      const matChoice = sausageMats[(i + row * 2) % sausageMats.length];
      const kind = (i + row) % 3;
      const yawJitter = (rand() - 0.5) * 0.42;
      const tiltJitter = (rand() - 0.5) * 0.08;

      if (kind === 0) {
        const links = makeMesh(`sausage_links_r${row + 1}_${i + 1}`, linkGeo, matChoice);
        links.position.set(0, -0.062 * S - 0.286 * S, 0.008 * S);
        links.rotation.set(tiltJitter, yawJitter, (rand() - 0.5) * 0.06);
        station.add(links);

        const knotMid = makeMesh(`sausage_twine_mid_r${row + 1}_${i + 1}`, twineCollarGeo, matTwine);
        knotMid.rotation.x = Math.PI * 0.5;
        knotMid.position.set(0, -0.062 * S - 0.144 * S, 0.008 * S);
        station.add(knotMid);
      } else if (kind === 1) {
        const kielbasa = makeMesh(`sausage_ring_r${row + 1}_${i + 1}`, kielbasaGeo, matChoice);
        kielbasa.position.set(0, -0.056 * S, 0.008 * S);
        kielbasa.rotation.set(tiltJitter, yawJitter, 0);
        station.add(kielbasa);

        const knotTop = makeMesh(`sausage_twine_top_r${row + 1}_${i + 1}`, twineCollarGeo, matTwine);
        knotTop.rotation.x = Math.PI * 0.5;
        knotTop.position.set(0, -0.068 * S, 0.008 * S);
        station.add(knotTop);
      } else {
        const salami = makeMesh(`sausage_salami_r${row + 1}_${i + 1}`, salamiGeo, matChoice);
        salami.position.set(0, -0.062 * S - 0.246 * S, 0.008 * S);
        salami.rotation.set(tiltJitter, yawJitter, 0);
        station.add(salami);

        for (const [bi, by] of [[1, -0.145 * S], [2, -0.225 * S]]) {
          const band = makeMesh(`salami_band_r${row + 1}_${i + 1}_${bi}`, salamiBandGeo, matTwine);
          band.rotation.x = Math.PI * 0.5;
          band.position.set(0, by, 0.008 * S);
          station.add(band);
        }
      }
    }
  }
  sHookGeo.dispose(); linkGeo.dispose(); salamiGeo.dispose(); kielbasaGeo.dispose();
  twineCollarGeo.dispose(); salamiBandGeo.dispose();

  if (hasLanternAndHerbs) {
    const armOriginX = L.postX + L.postW * 0.42;
    const armY = L.headerY - 0.26 * S;
    const lanternX = armOriginX + 0.22 * S;

    makeStrutBetween(
      'lantern_crane_top',
      [armOriginX - 0.02 * S, armY, 0],
      [lanternX, armY, 0],
      0.011 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_crane_brace',
      [armOriginX - 0.02 * S, armY - 0.16 * S, 0],
      [lanternX - 0.05 * S, armY, 0],
      0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternGrp = makeGroup('smokehouse_lantern');
    lanternGrp.position.set(lanternX, armY - 0.03 * S, 0);
    animGroup.add(lanternGrp);

    const lRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matBrass);
    lRing.position.set(0, 0.010 * S, 0);
    lanternGrp.add(lRing);

    const rLantern = 0.068 * S;
    const lCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.15, 0], [rLantern * 0.85, 0.042 * S],
      [0.024 * S, 0.072 * S], [0, 0.082 * S]
    ], lodSeg(10, 8));
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lCap.position.set(0, -0.088 * S, 0);
    lanternGrp.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.96, 0], [rLantern * 1.08, 0.024 * S],
      [rLantern * 0.90, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(10, 8));
    const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lBase.position.set(0, -0.265 * S, 0);
    lanternGrp.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(rLantern * 0.78, rLantern * 0.68, 0.145 * S, lodSeg(10, 8));
    const lGlass = makeMesh('lantern_glass_chimney', lGlassGeo, matGlass, false);
    lGlass.position.set(0, -0.155 * S, 0);
    lanternGrp.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0.016 * S], [0.022 * S, 0.042 * S],
      [0.012 * S, 0.072 * S], [0, 0.092 * S]
    ], lodSeg(8, 6));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(0, -0.205 * S, 0);
    lanternGrp.add(flameMesh);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * rLantern * 0.92;
      const cz = Math.sin(ang) * rLantern * 0.92;
      makeStrutBetween(
        `lantern_cage_strut_${ci + 1}`,
        [cx, -0.086 * S, cz],
        [cx, -0.228 * S, cz],
        0.0055 * S, matIron, { embed: 0.008 * S, radialSeg: 5, parent: lanternGrp }
      );
    }

    const sidePegX = -L.postX - L.postW * 0.45;
    makeStrutBetween(
      'herb_side_peg',
      [sidePegX + 0.02 * S, L.headerY - 0.34 * S, 0],
      [sidePegX - 0.14 * S, L.headerY - 0.31 * S, 0],
      0.010 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const garlicBulbGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 4.5, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 23 });
    for (let gi = 0; gi < 4; gi++) {
      const bulb = makeMesh(`garlic_braid_bulb_${gi + 1}`, garlicBulbGeo, matGarlic);
      bulb.position.set(
        sidePegX - 0.10 * S + (gi % 2 === 0 ? -0.014 * S : 0.014 * S),
        L.headerY - 0.40 * S - gi * 0.056 * S,
        (gi % 2 === 0 ? 0.012 * S : -0.012 * S)
      );
      animGroup.add(bulb);
    }
    garlicBulbGeo.dispose();

    const braidStemGeo = makeTaperedTube([
      [sidePegX - 0.10 * S, L.headerY - 0.32 * S, 0],
      [sidePegX - 0.10 * S, L.headerY - 0.60 * S, 0]
    ], [0.007 * S, 0.012 * S], 8, 6);
    const braidStem = makeMesh('garlic_braid_stem', braidStemGeo, matTwine);
    animGroup.add(braidStem);
    braidStemGeo.dispose();

    const herbGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 5.2, scaleX: 0.72, scaleY: 1.65, scaleZ: 0.72, seed: 37 });
    const herbBundle = markNamedPart(makeMesh('hanging_herb_bundle', herbGeo, matHerb));
    herbBundle.position.set(sidePegX - 0.045 * S, L.headerY - 0.46 * S, 0.065 * S);
    herbBundle.rotation.z = 0.12;
    animGroup.add(herbBundle);
    herbGeo.dispose();

    const cleaverBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.16 * S, 0], [0.16 * S, -0.088 * S], [0.01 * S, -0.082 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const cleaverGrp = makeGroup('butcher_cleaver');
    cleaverGrp.position.set(-L.postX - L.postW * 0.5 - 0.014 * S, L.counterY + 0.34 * S, 0);
    cleaverGrp.rotation.y = Math.PI * 0.5;
    cleaverGrp.rotation.z = -Math.PI * 0.5;
    animGroup.add(cleaverGrp);

    const cleaverBlade = makeMesh('cleaver_blade', cleaverBladeGeo, matIron);
    cleaverGrp.add(cleaverBlade);
    cleaverBladeGeo.dispose();

    const cleaverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.4));
    const cleaverGrip = makeMesh('cleaver_handle', cleaverGripGeo, matWoodDark);
    cleaverGrip.position.set(-0.055 * S, -0.018 * S, 0);
    cleaverGrp.add(cleaverGrip);
    cleaverGripGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('interior_socket', drawerOffset, [0, 0, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.topSlabTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', barOffset, [0, -0.06 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.roofPitchH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_salt_drawer',
    type: 'box',
    parentNode: drawerOffset,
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