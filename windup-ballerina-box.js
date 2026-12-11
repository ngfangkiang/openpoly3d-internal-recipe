// Asset: windup_ballerina_box | Pack: holiday | OpenPoly3D V1.0 Recipe
// Openable windup ballerina music box with hollow vaulted lid, spinning vinyl ballerina, brass clockwork drum, windup key, and optional velvet jewelry drawer.

export const meta = {
  id: 'windup_ballerina_box',
  name: 'Windup Ballerina Music Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['music_box', 'ballerina', 'windup', 'keepsake', 'holiday', 'clockwork', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside music box velvet cavity for tiny keepsakes or status sparkles',
    top_stack: 'Top center of closed vaulted lid for stacking ribbons, bows, or small ornaments',
    slot_1: 'Front jewelry drawer tray or plinth front slot for small rings and trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_gilt',
      options: ['rosewood_gilt', 'ivory_swan', 'midnight_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasJewelryDrawer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rosewood Ballerina Box',
      values: { colorway: 'rosewood_gilt', accentColor: '', boxWidth: 0.56, hasJewelryDrawer: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Ivory Keepsake',
      values: { colorway: 'ivory_swan', accentColor: '', boxWidth: 0.46, hasJewelryDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Opera Music Box',
      values: { colorway: 'rosewood_gilt', accentColor: '', boxWidth: 0.72, hasJewelryDrawer: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Midnight Box',
      values: { colorway: 'midnight_velvet', accentColor: '#00E5FF', boxWidth: 0.60, hasJewelryDrawer: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Stage Coffer',
      values: { colorway: 'ivory_swan', accentColor: '#FF9E2C', boxWidth: 0.68, hasJewelryDrawer: false, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'clockwork_tin_soldier',
    'festive_snow_globe',
    'brass_winding_key',
    'velvet_ring_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeVinylHead, buildStylizedEye, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeCogPoints,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_gilt', 'ivory_swan', 'midnight_velvet'], 'rosewood_gilt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.46, 0.72, 0.56);
  const hasJewelryDrawer = options.hasJewelryDrawer !== undefined ? Boolean(options.hasJewelryDrawer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasJewelryDrawer, openAmount, nightMode, scale: scaleVal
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
    rosewood_gilt:   { wood: '#7A362C', woodDark: '#54221C', trim: '#D8A84E', velvet: '#8E2438', tutu: '#F7C6D0', skin: '#F4C6A8', hair: '#4A2E20', steel: '#B8C4D0', gem: '#FF3B6B' },
    ivory_swan:      { wood: '#EDE3D2', woodDark: '#C8B9A0', trim: '#E0B85A', velvet: '#4A74A8', tutu: '#FFF6E5', skin: '#F6CCB0', hair: '#D9A441', steel: '#C4D0DC', gem: '#FF9E2C' },
    midnight_velvet: { wood: '#272E42', woodDark: '#1A1F2E', trim: '#C2CCD8', velvet: '#3E245C', tutu: '#9EC5FF', skin: '#F4C6A8', hair: '#232634', steel: '#B8C4D0', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_gilt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = 0.42 * S;
  const footH = 0.038 * S;
  const plinthH = 0.032 * S;
  const drawerZoneH = hasJewelryDrawer ? 0.088 * S : 0.0;
  const caseBotY = footH + plinthH + drawerZoneH;
  const caseH = 0.20 * S;
  const wallT = 0.040 * S;
  const cavityDepth = caseH * 0.78;
  const cavityFloorY = caseBotY + caseH - cavityDepth;
  const lidHingeY = caseBotY + caseH;
  const lidHingeZ = -baseD * 0.5;
  const lidH = 0.068 * S;
  const archH = 0.115 * S;
  const lidWallT = 0.026 * S;
  const stageX = -0.055 * S;
  const stageZ = 0.015 * S;
  const rStage = 0.092 * S;
  const stageTopY = cavityFloorY + 0.020 * S;
  const mechX = 0.105 * S;
  const mechZ = -0.008 * S;
  const drawerSlide = hasJewelryDrawer ? (openAmount > 0.45 ? 0.095 * S : 0.0) : 0.0;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, drawerZoneH, caseBotY, caseH,
    wallT, cavityDepth, cavityFloorY, lidHingeY, lidHingeZ,
    lidH, archH, lidWallT, stageX, stageZ, rStage, stageTopY,
    mechX, mechZ, drawerSlide, hasJewelryDrawer
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_comb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matTutu = makeMat('mat_ballerina_tutu', 'cloth_accent', {
    color: pal.tutu, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matSkin = makeMat('mat_ballerina_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.02
  });
  const matHair = makeMat('mat_ballerina_hair', 'secondary_trim', {
    color: pal.hair, roughness: 0.54, metalness: 0.04
  });
  const matGlass = makeMat('mat_dust_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matMirror = makeMat('mat_lid_mirror', 'glass_clear', {
    color: '#DCECF6', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_starlight_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_gilt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.trim);
    if (matByName.mat_comb_steel) matByName.mat_comb_steel.color.set(p.steel);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_ballerina_tutu) matByName.mat_ballerina_tutu.color.set(p.tutu);
    if (matByName.mat_ballerina_skin) matByName.mat_ballerina_skin.color.set(p.skin);
    if (matByName.mat_ballerina_hair) matByName.mat_ballerina_hair.color.set(p.hair);
    if (matByName.mat_starlight_gem) {
      matByName.mat_starlight_gem.color.set(gHex);
      setDayEmissive(matByName.mat_starlight_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_starlight_gem, gHex, 1.35);
    }
  });

  // 1. Turned Brass Bun Feet & Stepped Lower Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.030 * S, 0.025 * S],
    [0.020 * S, L.footH * 0.88],
    [0.026 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW + 0.024 * S, L.plinthH, L.baseD + 0.024 * S, 0.010 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('box_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Optional Jewelry Drawer Housing & Prismatic Drawer Pivot
  let drawerOffset = null;
  if (L.hasJewelryDrawer) {
    const housingGeo = makeRecessedPanel(L.baseW + 0.008 * S, L.drawerZoneH, L.baseD + 0.008 * S, 0.028 * S, L.baseD * 0.82, 0.008 * S, { upAxis: '+z' });
    const housingMesh = markNamedPart(makeMesh('drawer_housing', housingGeo, matWoodDark));
    housingMesh.position.set(0, L.footH + L.plinthH + L.drawerZoneH * 0.5, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.footH + L.plinthH + L.drawerZoneH * 0.5, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.14 * S] },
      defaultOpenRatio: L.drawerSlide > 0 ? 0.68 : 0.0
    }));
    drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, L.drawerSlide] });

    const dInnerW = L.baseW - 0.068 * S;
    const dInnerH = L.drawerZoneH - 0.018 * S;
    const dInnerD = L.baseD * 0.78;
    const trayGeo = makeRecessedPanel(dInnerW, dInnerH, dInnerD, 0.018 * S, dInnerH * 0.72, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('jewelry_drawer_tray', trayGeo, matVelvet));
    trayMesh.position.set(0, 0, L.baseD * 0.06);
    drawerOffset.add(trayMesh);
    trayGeo.dispose();

    const faceGeo = makeRoundedBox(L.baseW - 0.044 * S, L.drawerZoneH - 0.012 * S, 0.020 * S, 0.006 * S, 2, smoothVal);
    const faceMesh = makeMesh('jewelry_drawer_face', faceGeo, matWood);
    faceMesh.position.set(0, 0, L.baseD * 0.5 + 0.004 * S);
    drawerOffset.add(faceMesh);
    faceGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.007 * S, 0.010 * S],
      [0.016 * S, 0.016 * S], [0.014 * S, 0.026 * S], [0, 0.028 * S]
    ], 12);
    const knob = makeMesh('jewelry_drawer_knob', knobGeo, matBrass);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(0, 0, L.baseD * 0.5 + 0.010 * S);
    drawerOffset.add(knob);
    knobGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 16);
    const ring = makeMesh('drawer_keepsake_ring', ringGeo, matBrass);
    ring.rotation.set(Math.PI * 0.42, 0.3, 0.15);
    ring.position.set(-0.055 * S, -dInnerH * 0.12, L.baseD * 0.30);
    drawerOffset.add(ring);
    ringGeo.dispose();

    const ringGem = makeMesh('drawer_ring_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0))), matGem, false);
    ringGem.position.set(-0.055 * S, -dInnerH * 0.02, L.baseD * 0.315);
    drawerOffset.add(ringGem);
  }

  // 3. Main Hollow Music Box Case & Interior Velvet Lining
  const caseGeo = makeRecessedPanel(L.baseW, L.caseH, L.baseD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const caseMesh = markNamedPart(makeMesh('music_box_case', caseGeo, matWood));
  caseMesh.position.set(0, L.caseBotY + L.caseH * 0.5, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const velvetFloorGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.004 * S, 0.012 * S, L.baseD - L.wallT * 2 - 0.004 * S, 0.004 * S, 1, 2.4);
  const velvetFloor = makeMesh('cavity_velvet_floor', velvetFloorGeo, matVelvet);
  velvetFloor.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  // Corner Brass Filigree Pillars & Beaded Rim
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.caseH + 0.008 * S, 0.030 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBrass);
      pillar.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.caseBotY + L.caseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(pillar);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.caseBotY + L.caseH * 0.80, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  pillarGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Clasp Escutcheon & Starlight Gem
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.034 * S, -0.038 * S], [0, -0.056 * S], [-0.034 * S, -0.038 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('box_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGem = makeMesh('box_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGem, false);
  claspGem.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);

  // Front & Back Decals (Filigree Motif + Maker's Plaque)
  const matFrontDecal = makeCanvasDecal('mat_front_filigree_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C26E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWAN NOCTURNE', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('box_front_filigree', caseMesh, matFrontDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.050 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_back_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D48E';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = '13px Georgia, serif';
    ctx2d.fillText('NO. 1892', w * 0.5, h * 0.68, w - 24);
  }, { width: 160, height: 80, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('box_back_plaque', caseMesh, matBackDecal, [0.14 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Visible Clockwork Brass Music Cylinder, Steel Comb & Gears (Right Side of Cavity)
  const mechBedGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.21 * S, 0.004 * S, 1, 2.4);
  const mechBed = markNamedPart(makeMesh('clockwork_bedplate', mechBedGeo, matBrass));
  mechBed.position.set(L.mechX, L.cavityFloorY + 0.020 * S, L.mechZ);
  animGroup.add(mechBed);
  mechBedGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -0.056 * S], [0.024 * S, -0.056 * S],
    [0.026 * S, -0.050 * S], [0.026 * S, 0.050 * S],
    [0.024 * S, 0.056 * S], [0, 0.056 * S]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('clockwork_music_drum', drumGeo, matBrass));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(L.mechX - 0.018 * S, L.cavityFloorY + 0.052 * S, L.mechZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const combBaseGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.116 * S, 0.003 * S, 1, 2.6);
  const combBase = makeMesh('clockwork_comb_base', combBaseGeo, matSteel);
  combBase.position.set(L.mechX + 0.026 * S, L.cavityFloorY + 0.044 * S, L.mechZ);
  animGroup.add(combBase);
  combBaseGeo.dispose();

  const cogPts = makeCogPoints(10, 0.024 * S, 0.017 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.008 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }));
  const cogMesh = makeMesh('clockwork_drive_gear', cogGeo, matBrass);
  cogMesh.position.set(L.mechX - 0.018 * S, L.cavityFloorY + 0.052 * S, L.mechZ + 0.066 * S);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  const dustFrameGeo = makeRecessedPanel(0.124 * S, 0.012 * S, 0.22 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const dustFrame = makeMesh('clockwork_glass_frame', dustFrameGeo, matBrass);
  dustFrame.position.set(L.mechX, L.cavityFloorY + 0.088 * S, L.mechZ);
  animGroup.add(dustFrame);
  dustFrameGeo.dispose();

  const dustGlassGeo = makeRoundedBox(0.104 * S, 0.005 * S, 0.198 * S, 0.0015 * S, 1, 2.0);
  const dustGlass = makeMesh('clockwork_dust_glass', dustGlassGeo, matGlass, false);
  dustGlass.position.set(L.mechX, L.cavityFloorY + 0.089 * S, L.mechZ);
  animGroup.add(dustGlass);
  dustGlassGeo.dispose();

  // 5. Spinning Turntable & Vinyl Chibi Ballerina Figurine
  const stageRimGeo = makeLatheProfile([
    [0, 0], [L.rStage, 0], [L.rStage, 0.014 * S],
    [L.rStage * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 24);
  const stageRim = markNamedPart(makeMesh('ballerina_stage_ring', stageRimGeo, matBrass));
  stageRim.position.set(L.stageX, L.cavityFloorY + 0.004 * S, L.stageZ);
  animGroup.add(stageRim);
  stageRimGeo.dispose();

  const ballerinaPivot = markNamedPart(mountPivotAtLocal('ballerina_pivot', animGroup, [L.stageX, L.stageTopY, L.stageZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const discGeo = makeLatheProfile([
    [0, 0], [L.rStage * 0.86, 0], [L.rStage * 0.86, 0.008 * S],
    [L.rStage * 0.78, 0.011 * S], [0, 0.011 * S]
  ], 22);
  const discMesh = makeMesh('ballerina_turntable_disc', discGeo, matVelvet);
  ballerinaPivot.add(discMesh);
  discGeo.dispose();

  const standPinGeo = makeLatheProfile([
    [0, 0.006 * S], [0.014 * S, 0.006 * S], [0.009 * S, 0.016 * S],
    [0.007 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const standPin = makeMesh('ballerina_stand_pin', standPinGeo, matBrass);
  ballerinaPivot.add(standPin);
  standPinGeo.dispose();

  // Standing En-Pointe Leg & Raised Passé Leg
  const standLegGeo = makeTaperedTube(
    [[0, 0.016 * S, 0], [0.002 * S, 0.052 * S, 0.002 * S], [0, 0.094 * S, 0]],
    [0.0085 * S, 0.0115 * S, 0.013 * S], 10, 10
  );
  const standLeg = makeMesh('ballerina_leg_standing', standLegGeo, matSkin);
  ballerinaPivot.add(standLeg);
  standLegGeo.dispose();

  const slipperGeo = makeLatheProfile([
    [0, 0.012 * S], [0.007 * S, 0.014 * S], [0.010 * S, 0.026 * S],
    [0.009 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const slipper = makeMesh('ballerina_slipper_standing', slipperGeo, matTutu);
  ballerinaPivot.add(slipper);
  slipperGeo.dispose();

  const bentLegGeo = makeTaperedTube(
    [[0.006 * S, 0.092 * S, 0], [0.034 * S, 0.072 * S, 0.018 * S], [0.010 * S, 0.048 * S, 0.006 * S]],
    [0.012 * S, 0.0105 * S, 0.0075 * S], 10, 10
  );
  const bentLeg = makeMesh('ballerina_leg_raised', bentLegGeo, matSkin);
  ballerinaPivot.add(bentLeg);
  bentLegGeo.dispose();

  // Layered Ruffled Tutu Skirt & Corset Bodice
  const tutuGeo = makeLatheProfile([
    [0, 0.088 * S], [0.018 * S, 0.086 * S],
    [0.056 * S, 0.092 * S], [0.064 * S, 0.100 * S],
    [0.046 * S, 0.108 * S], [0.022 * S, 0.114 * S],
    [0, 0.114 * S]
  ], 24);
  const tutuMesh = markNamedPart(makeMesh('ballerina_tutu_skirt', tutuGeo, matTutu));
  ballerinaPivot.add(tutuMesh);
  tutuGeo.dispose();

  const tutuTrimGeo = new THREE.TorusGeometry(0.058 * S, 0.0038 * S, 8, 24);
  const tutuTrim = makeMesh('ballerina_tutu_lace', tutuTrimGeo, matBrass);
  tutuTrim.rotation.x = Math.PI * 0.5;
  tutuTrim.position.set(0, 0.098 * S, 0);
  ballerinaPivot.add(tutuTrim);
  tutuTrimGeo.dispose();

  const bodiceGeo = makeLatheProfile([
    [0, 0.108 * S], [0.018 * S, 0.110 * S],
    [0.016 * S, 0.126 * S], [0.023 * S, 0.146 * S],
    [0.018 * S, 0.156 * S], [0.010 * S, 0.162 * S],
    [0, 0.162 * S]
  ], 16);
  const bodice = markNamedPart(makeMesh('ballerina_bodice', bodiceGeo, matTutu));
  ballerinaPivot.add(bodice);
  bodiceGeo.dispose();

  // Overhead Fifth-Position Arched Ballet Arms
  for (const sx of [-1, 1]) {
    const armGeo = makeTaperedTube(
      [
        [sx * 0.019 * S, 0.150 * S, 0],
        [sx * 0.044 * S, 0.172 * S, 0.008 * S],
        [sx * 0.034 * S, 0.204 * S, 0.010 * S],
        [sx * 0.007 * S, 0.218 * S, 0.008 * S]
      ],
      [0.0082 * S, 0.0072 * S, 0.0064 * S, 0.0056 * S], 12, 10
    );
    const armMesh = makeMesh(`ballerina_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSkin);
    ballerinaPivot.add(armMesh);
    armGeo.dispose();
  }

  // Vinyl Chibi Head, Glossy Eyes, Hair Bun & Starlight Tiara
  const headH = 0.048 * S;
  const headCenterY = 0.180 * S;
  const headGeo = makeVinylHead(headH, 18);
  const headMesh = markNamedPart(makeMesh('ballerina_head', headGeo, matSkin));
  headMesh.position.set(0, headCenterY, 0);
  ballerinaPivot.add(headMesh);
  headGeo.dispose();

  for (const sx of [-1, 1]) {
    const eye = buildStylizedEye(`ballerina_eye_${sx > 0 ? 'l' : 'r'}`, {
      radius: 0.0052 * S,
      irisColor: '#2D4B7A',
      highlightStyle: 'anime_dual',
      showLash: true
    });
    eye.group.position.set(sx * 0.0105 * S, headCenterY + 0.001 * S, 0.0205 * S);
    eye.group.rotation.y = sx * 0.16;
    ballerinaPivot.add(eye.group);
  }

  const hairCapGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.02, seed: 3
  });
  const hairCap = makeMesh('ballerina_hair_cap', hairCapGeo, matHair);
  hairCap.position.set(0, headCenterY + 0.005 * S, -0.004 * S);
  ballerinaPivot.add(hairCap);
  hairCapGeo.dispose();

  const bunGeo = makeSmoothBlob(0.014 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 9
  });
  const bunMesh = makeMesh('ballerina_hair_bun', bunGeo, matHair);
  bunMesh.position.set(0, headCenterY + 0.022 * S, -0.014 * S);
  ballerinaPivot.add(bunMesh);
  bunGeo.dispose();

  const tiaraBandGeo = new THREE.TorusGeometry(0.018 * S, 0.0028 * S, 8, 18);
  const tiaraBand = makeMesh('ballerina_tiara_band', tiaraBandGeo, matBrass);
  tiaraBand.rotation.x = Math.PI * 0.42;
  tiaraBand.position.set(0, headCenterY + 0.019 * S, 0.006 * S);
  ballerinaPivot.add(tiaraBand);
  tiaraBandGeo.dispose();

  const tiaraGem = makeMesh('ballerina_tiara_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0))), matGem, false);
  tiaraGem.position.set(0, headCenterY + 0.024 * S, 0.022 * S);
  ballerinaPivot.add(tiaraGem);

  // 6. Side Windup Key Assembly (Right +X Side, Centered Spin Axis)
  const keyEscGeo = makeLatheProfile([
    [0, -0.012 * S], [0.026 * S, -0.012 * S],
    [0.026 * S, 0.008 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const keyEsc = makeMesh('windup_key_escutcheon', keyEscGeo, matBrass);
  keyEsc.rotation.z = -Math.PI * 0.5;
  keyEsc.position.set(L.baseW * 0.5, L.caseBotY + L.caseH * 0.48, 0);
  animGroup.add(keyEsc);
  keyEscGeo.dispose();

  const windupKeyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', animGroup, [L.baseW * 0.5 + 0.008 * S, L.caseBotY + L.caseH * 0.48, 0], {
    role: 'crank_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -10, spinAxis: 'x' }
  }));

  const keyShaftGeo = makeLatheProfile([
    [0, -0.016 * S], [0.009 * S, -0.016 * S],
    [0.009 * S, 0.048 * S], [0.014 * S, 0.056 * S],
    [0.010 * S, 0.068 * S], [0, 0.072 * S]
  ], 14);
  const keyShaft = makeMesh('windup_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.z = -Math.PI * 0.5;
  windupKeyPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const bowLoopGeo = new THREE.TorusGeometry(0.028 * S, 0.0068 * S, 10, 20);
  for (const sz of [-1, 1]) {
    const bow = makeMesh(`windup_key_bow_${sz > 0 ? 'f' : 'b'}`, bowLoopGeo, matBrass);
    bow.rotation.y = Math.PI * 0.5;
    bow.scale.set(1.0, 1.15, 0.85);
    bow.position.set(0.074 * S, 0, sz * 0.028 * S);
    windupKeyPivot.add(bow);
  }
  bowLoopGeo.dispose();

  const keyFinial = makeMesh('windup_key_finial', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
  keyFinial.position.set(0.098 * S, 0, 0);
  windupKeyPivot.add(keyFinial);

  // 7. Hinged Hollow Vaulted Lid, Gilt Trim Bands, Rear Hinges & Interior Mirror
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('music_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.042 * S, 0.044 * S, L.lidH + 0.010 * S, L.baseD + 0.016 * S, L.baseD + 0.018 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`lid_gilt_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.30), 0, -0.006 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('lid_front_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.006 * S, L.baseD + 0.009 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Interior Oval Gilded Mirror Mounted Inside Hollow Lid Vault
  const mirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.56, 0.014 * S, L.baseD * 0.52, 0.018 * S, 2, 2.4));
  const mirrorFrame = markNamedPart(makeMesh('lid_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.position.set(0, L.lidH + L.archH * 0.42, L.baseD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorPlateGeo = makeRoundedBox(L.baseW * 0.48, 0.008 * S, L.baseD * 0.44, 0.012 * S, 1, 2.2);
  const mirrorPlate = markNamedPart(makeMesh('lid_mirror_glass', mirrorPlateGeo, matMirror, false));
  mirrorPlate.position.set(0, L.lidH + L.archH * 0.42 - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(mirrorPlate);
  mirrorPlateGeo.dispose();

  const starStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`lid_mirror_star_${sx > 0 ? 'l' : 'r'}`, starStudGeo, matGem, false);
    stud.position.set(sx * (L.baseW * 0.25), L.lidH + L.archH * 0.42 - 0.008 * S, L.baseD * 0.5);
    lidOffset.add(stud);
  }
  starStudGeo.dispose();

  // Top Lid Floral Medallion Decal
  const matTopDecal = makeCanvasDecal('mat_lid_medallion_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C26E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E0A3';
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(w * 0.5 + Math.cos(ang) * w * 0.22, h * 0.5 + Math.sin(ang) * h * 0.22);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.11, h * 0.045, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#D8A84E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lid_top_medallion', lidMesh, matTopDecal, [0.15 * S, 0.15 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [L.stageX, L.stageTopY + 0.04 * S, L.stageZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOffset || animGroup, [0, drawerOffset ? 0 : L.footH + L.plinthH, drawerOffset ? L.baseD * 0.28 : L.baseD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([caseMesh, plinthMesh], {
    name: 'col_music_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_music_box_lid',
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