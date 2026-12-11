// Asset: wooden_mailbox_cottage | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy storybook cottage wooden mailbox with hollow cavity, hinged door, raising mail flag & hanging brass lantern.

export const meta = {
  id: 'wooden_mailbox_cottage',
  name: 'Wooden Cottage Mailbox',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['cottage', 'mailbox', 'cozy', 'village', 'wood', 'garden', 'lantern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow mailbox cavity for letters, parcels, or small quest pickups',
    top_stack: 'Top of cottage mailbox gable ridge for perched birds or small garden props',
    slot_1: 'Lower under-platform cubby shelf for rolled newspapers or small packages'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_cottage',
      options: ['honey_cottage', 'sage_garden', 'berry_storybook']
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.75,
      max: 1.15,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSideLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMailBundle: {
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
      label: 'Honey Cottage Mailbox',
      values: { colorway: 'honey_cottage', postHeight: 0.92, scale: 1.0, hasSideLantern: true, hasMailBundle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Garden Post',
      values: { colorway: 'sage_garden', postHeight: 0.75, scale: 0.8, hasSideLantern: false, hasMailBundle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Storybook Mailbox',
      values: { colorway: 'berry_storybook', postHeight: 1.15, scale: 1.25, hasSideLantern: true, hasMailBundle: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Post',
      values: { colorway: 'honey_cottage', postHeight: 0.95, scale: 1.05, hasSideLantern: true, hasMailBundle: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Sage Cottage Post',
      values: { colorway: 'sage_garden', postHeight: 1.05, scale: 1.0, hasSideLantern: false, hasMailBundle: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'cottage_garden_fence_gate',
    'wooden_village_signpost',
    'cozy_cobble_lantern_post',
    'wicker_delivery_parcel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_cottage', 'sage_garden', 'berry_storybook'], 'honey_cottage');
  const postHeight = clamp(options.postHeight, 0.75, 1.15, 0.92);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const hasMailBundle = options.hasMailBundle !== undefined ? Boolean(options.hasMailBundle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, postHeight, scale: scaleVal, hasSideLantern, hasMailBundle, openAmount, nightMode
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
    honey_cottage:   { wood: '#9E6B3E', darkWood: '#6B4424', roof: '#B84A39', trim: '#F4E6CE', flag: '#D93B3B', stone: '#848B94', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    sage_garden:     { wood: '#8E6B4A', darkWood: '#5C442E', roof: '#4F7A5B', trim: '#EFE8D8', flag: '#D9534F', stone: '#7C858C', iron: '#363E46', brass: '#CFA052', glow: '#FFB347' },
    berry_storybook: { wood: '#8A5638', darkWood: '#593420', roof: '#8A3B5E', trim: '#FFF3E0', flag: '#E04848', stone: '#898690', iron: '#383B44', brass: '#DFB054', glow: '#FFA53B' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_cottage;

  const S = scaleVal;
  const plinthW = 0.42 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.42 * S;
  const capW = 0.34 * S;
  const capH = 0.055 * S;
  const capD = 0.34 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const postH = postHeight * S;
  const postBotY = plinthH + capH - 0.04 * S;
  const postTopY = postBotY + postH;
  const platW = 0.42 * S;
  const platH = 0.046 * S;
  const platD = 0.58 * S;
  const platZ = 0.03 * S;
  const platTopY = postTopY + platH - 0.012 * S;
  const boxW = 0.36 * S;
  const boxH = 0.34 * S;
  const boxD = 0.50 * S;
  const boxZ = 0.03 * S;
  const wallBorder = 0.034 * S;
  const boxBotY = platTopY - 0.008 * S;
  const boxCenterY = boxBotY + boxH * 0.5;
  const boxTopY = boxBotY + boxH;
  const boxFrontZ = boxZ + boxD * 0.5;
  const boxBackZ = boxZ - boxD * 0.5;
  const roofW = boxW + 0.16 * S;
  const roofPitchH = 0.22 * S;
  const roofD = boxD + 0.16 * S;
  const roofThick = 0.034 * S;
  const roofSag = 0.024 * S;
  const roofBaseY = boxTopY - 0.012 * S;
  const doorW = boxW - wallBorder * 1.45;
  const doorH = boxH - wallBorder * 1.45;
  const doorThick = 0.024 * S;
  const flagLen = 0.14 * S;
  const flagPivotY = boxBotY + 0.11 * S;
  const lanternArmY = postTopY - 0.16 * S;
  const lanternX = -(postW * 0.5 + 0.20 * S);
  const lanternDropY = lanternArmY - 0.12 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, capW, capH, capD,
    postW, postD, postH, postBotY, postTopY,
    platW, platH, platD, platZ, platTopY,
    boxW, boxH, boxD, boxZ, wallBorder,
    boxBotY, boxCenterY, boxTopY, boxFrontZ, boxBackZ,
    roofW, roofPitchH, roofD, roofThick, roofSag, roofBaseY,
    doorW, doorH, doorThick, flagLen, flagPivotY,
    lanternArmY, lanternX, lanternDropY,
    hasSideLantern, hasMailBundle
  });

  const matWood = makeMat('mat_cottage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_cottage_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_cottage_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.66, metalness: 0.03, microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cottage_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.02
  });
  const matFlag = makeMat('mat_mailbox_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.42, metalness: 0.06
  });
  const matStone = makeMat('mat_cottage_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cottage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cottage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_mail_paper', 'secondary_trim', {
    color: '#F6EEDB', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_cottage;
    if (matByName.mat_cottage_wood) matByName.mat_cottage_wood.color.set(p.wood);
    if (matByName.mat_cottage_dark_wood) matByName.mat_cottage_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cottage_roof) matByName.mat_cottage_roof.color.set(p.roof);
    if (matByName.mat_cottage_trim) matByName.mat_cottage_trim.color.set(p.trim);
    if (matByName.mat_mailbox_flag) matByName.mat_mailbox_flag.color.set(p.flag);
    if (matByName.mat_cottage_stone) matByName.mat_cottage_stone.color.set(p.stone);
    if (matByName.mat_cottage_iron) matByName.mat_cottage_iron.color.set(p.iron);
    if (matByName.mat_cottage_brass) matByName.mat_cottage_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.85);
    }
  });

  // 1. Stone Plinth Base & Decorative Cobble Stones
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
  const plinthMesh = markNamedPart(makeMesh('mailbox_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.94 }));
  const capMesh = makeMesh('mailbox_stone_cap', capGeo, matStone);
  capMesh.position.set(0, L.plinthH + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const cobbleGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.4, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 19 });
  for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const stone = makeMesh(`mailbox_cobble_${ci}`, cobbleGeo, matStone);
    stone.position.set(sx * (L.plinthW * 0.44), 0.032 * S, sz * (L.plinthD * 0.44));
    stone.rotation.set((rand() - 0.5) * 0.06, ci * 1.15, (rand() - 0.5) * 0.06);
    animGroup.add(stone);
  }
  cobbleGeo.dispose();

  // 2. Timber Post, Iron Collar & Cantilever Platform
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.96 }));
  const postMesh = markNamedPart(makeMesh('mailbox_post', postGeo, matDarkWood));
  postMesh.position.set(0, L.postBotY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.072 * S, L.postD + 0.024 * S, 0.010 * S, 2, 2.5));
  const ironCollar = makeMesh('mailbox_post_collar', ironCollarGeo, matIron);
  ironCollar.position.set(0, L.plinthH + L.capH + 0.026 * S, 0);
  animGroup.add(ironCollar);
  ironCollarGeo.dispose();

  const platGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platD, 0.014 * S, { segments: 2, smoothness: 2.35 }));
  const platMesh = markNamedPart(makeMesh('mailbox_platform', platGeo, matDarkWood));
  platMesh.position.set(0, L.platTopY - L.platH * 0.5, L.platZ);
  animGroup.add(platMesh);
  platGeo.dispose();

  const braceStartY = L.postTopY - 0.24 * S;
  const braceEndY = L.platTopY - L.platH + 0.008 * S;
  makeStrutBetween('mailbox_brace_front', [0, braceStartY, L.postD * 0.42], [0, braceEndY, L.platZ + L.platD * 0.36], 0.024 * S, matDarkWood, { embed: 0.020 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_back', [0, braceStartY, -L.postD * 0.42], [0, braceEndY, L.platZ - L.platD * 0.36], 0.024 * S, matDarkWood, { embed: 0.020 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_left', [L.postW * 0.42, braceStartY + 0.04 * S, 0], [L.platW * 0.38, braceEndY, L.platZ], 0.020 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('mailbox_brace_right', [-L.postW * 0.42, braceStartY + 0.04 * S, 0], [-L.platW * 0.38, braceEndY, L.platZ], 0.020 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

  // 3. Hollow Cottage Mailbox Body & Corner Timber Trim
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallBorder, L.boxD * 0.80, 0.012 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('mailbox_house_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.boxCenterY, L.boxZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.boxH + 0.008 * S, 0.032 * S, 0.007 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 7, 5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const batten = makeMesh(`mailbox_batten_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, battenGeo, matTrim);
      batten.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.boxCenterY, L.boxZ + sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(batten);

      const bolt = makeMesh(`mailbox_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.boxW * 0.5 + 0.009 * S), L.boxBotY + 0.045 * S, L.boxZ + sz * (L.boxD * 0.5 - 0.032 * S));
      animGroup.add(bolt);
    }
  }
  battenGeo.dispose();
  rivetGeo.dispose();

  // Rear Cottage Window & Shutters (Back-3/4 Polish)
  const rearWinFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const rearWinFrame = makeMesh('mailbox_rear_window_frame', rearWinFrameGeo, matTrim);
  rearWinFrame.position.set(0, L.boxCenterY + 0.015 * S, L.boxBackZ - 0.008 * S);
  animGroup.add(rearWinFrame);
  rearWinFrameGeo.dispose();

  const rearWinGlowGeo = makeRoundedBox(0.105 * S, 0.105 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const rearWinGlow = makeMesh('mailbox_rear_window_glow', rearWinGlowGeo, matGlow, false);
  rearWinGlow.position.set(0, L.boxCenterY + 0.015 * S, L.boxBackZ - 0.016 * S);
  animGroup.add(rearWinGlow);
  rearWinGlowGeo.dispose();

  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const shutter = makeMesh(`mailbox_rear_shutter_${sx > 0 ? 'l' : 'r'}`, shutterGeo, matRoof);
    shutter.position.set(sx * 0.095 * S, L.boxCenterY + 0.015 * S, L.boxBackZ - 0.010 * S);
    animGroup.add(shutter);
  }
  shutterGeo.dispose();

  // 4. Flared Gable Roof, Pediment Infills, Ridge Beam & Miniature Stone Chimney
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('mailbox_gable_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, L.boxZ);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const gableHalfW = L.boxW * 0.48;
  const gableH = L.roofPitchH - 0.018 * S;
  const pedimentGeo = makeBeveledExtrude(
    [[-gableHalfW, 0], [gableHalfW, 0], [0, gableH]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const frontPediment = markNamedPart(makeMesh('mailbox_front_pediment', pedimentGeo, matTrim));
  frontPediment.position.set(0, L.boxTopY - 0.010 * S, L.boxFrontZ - 0.016 * S);
  animGroup.add(frontPediment);

  const backPediment = makeMesh('mailbox_back_pediment', pedimentGeo, matTrim);
  backPediment.position.set(0, L.boxTopY - 0.010 * S, L.boxBackZ + 0.016 * S);
  animGroup.add(backPediment);
  pedimentGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, L.roofD + 0.028 * S, 0.012 * S, 2, 2.5));
  const ridgeBeam = makeMesh('mailbox_roof_ridge', ridgeBeamGeo, matDarkWood);
  ridgeBeam.position.set(0, L.roofBaseY + L.roofPitchH + 0.010 * S, L.boxZ);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const chimX = -L.boxW * 0.26;
  const chimZ = L.boxZ - L.boxD * 0.18;
  const chimRoofY = L.roofBaseY + evalFlaredRoofY(chimX, chimZ - L.boxZ, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'z' });
  const chimH = 0.16 * S;
  const chimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, chimH, 0.072 * S, 0.010 * S, 2, 2.5, 0.92));
  const chimMesh = markNamedPart(makeMesh('mailbox_chimney', chimGeo, matStone));
  chimMesh.position.set(chimX, chimRoofY + chimH * 0.5 - 0.032 * S, chimZ);
  animGroup.add(chimMesh);
  chimGeo.dispose();

  const chimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.026 * S, 0.092 * S, 0.008 * S, 1, 2.5));
  const chimCap = makeMesh('mailbox_chimney_cap', chimCapGeo, matStone);
  chimCap.position.set(chimX, chimRoofY + chimH - 0.026 * S, chimZ);
  animGroup.add(chimCap);
  chimCapGeo.dispose();

  // Cottage Address Nameplate Decal on Side Wall (+X)
  const matPlaqueDecal = makeCanvasDecal('mat_cottage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POST · 42', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('mailbox_side_plaque', bodyMesh, matPlaqueDecal, [0.22 * S, 0.092 * S], {
    face: '-x',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Hinged Front Cottage Door (`door_l_pivot` -> `-Y` outward swing)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.boxCenterY, L.boxFrontZ + 0.004 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, 2.4));
  const doorPanel = markNamedPart(makeMesh('mailbox_front_door', doorPanelGeo, matWood));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const mailSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const mailSlot = makeMesh('mailbox_door_slot_bezel', mailSlotGeo, matBrass);
  mailSlot.position.set(L.doorW * 0.5, L.doorH * 0.22, L.doorThick + 0.005 * S);
  doorOffset.add(mailSlot);
  mailSlotGeo.dispose();

  const doorKnobGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const doorKnob = makeMesh('mailbox_door_knob', doorKnobGeo, matBrass);
  doorKnob.position.set(L.doorW - 0.038 * S, -0.012 * S, L.doorThick + 0.018 * S);
  doorOffset.add(doorKnob);
  doorKnobGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  for (const [hi, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const strap = makeMesh(`mailbox_door_hinge_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(0.032 * S, hy, L.doorThick + 0.004 * S);
    doorOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  // 6. Hinged Red Mail Flag (`lever_pivot` -> `+X` swings horizontal `-Z` up to vertical `+Y`)
  const flagBossGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.026 * S, 10);
  const flagBoss = makeMesh('mailbox_flag_boss', flagBossGeo, matBrass);
  flagBoss.rotation.z = Math.PI * 0.5;
  flagBoss.position.set(L.boxW * 0.5 + 0.006 * S, L.flagPivotY, L.boxZ + 0.08 * S);
  animGroup.add(flagBoss);
  flagBossGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5 + 0.020 * S, L.flagPivotY, L.boxZ + 0.08 * S], {
    role: 'mail_flag_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 90] },
    defaultOpenRatio: openAmount
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'flag_raise_offset', { rot: [openAmount * (Math.PI * 0.5), 0, 0] });

  const flagStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, L.flagLen, 0.004 * S, 1, 2.5));
  const flagStem = markNamedPart(makeMesh('mailbox_flag_stem', flagStemGeo, matFlag));
  flagStem.position.set(0, 0, -L.flagLen * 0.5);
  flagOffset.add(flagStem);
  flagStemGeo.dispose();

  const flagTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.062 * S, 0.048 * S, 0.004 * S, 1, 2.5));
  const flagTab = makeMesh('mailbox_flag_tab', flagTabGeo, matFlag);
  flagTab.position.set(0, 0.032 * S, -L.flagLen + 0.022 * S);
  flagOffset.add(flagTab);
  flagTabGeo.dispose();

  // 7. Interior Mail Bundle & Lower Newspaper Cubby (`hasMailBundle`)
  if (L.hasMailBundle) {
    const envGeo = makeRoundedBox(0.16 * S, 0.016 * S, 0.22 * S, 0.004 * S, 1, 2.5);
    for (const [ei, dy, ry] of [[1, 0, 0.08], [2, 0.019 * S, -0.06], [3, 0.038 * S, 0.04]]) {
      const env = makeMesh(`mailbox_letter_${ei}`, envGeo, matPaper);
      env.position.set((ei - 2) * 0.012 * S, L.boxBotY + L.wallBorder + 0.012 * S + dy, L.boxZ + 0.02 * S);
      env.rotation.y = ry;
      animGroup.add(env);
    }
    envGeo.dispose();

    const rSeal = 0.016 * S;
    const sealGeo = new THREE.CylinderGeometry(rSeal, rSeal, 0.006 * S, 10);
    const sealMesh = makeMesh('mailbox_wax_seal', sealGeo, matFlag);
    sealMesh.position.set(0.012 * S, L.boxBotY + L.wallBorder + 0.060 * S, L.boxZ + 0.05 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const cubbyGeo = makeRecessedPanel(0.18 * S, 0.13 * S, 0.34 * S, 0.020 * S, 0.30 * S, 0.008 * S, { upAxis: '+z' });
    const cubbyMesh = markNamedPart(makeMesh('mailbox_newspaper_cubby', cubbyGeo, matWood));
    cubbyMesh.position.set(0, L.platTopY - L.platH - 0.058 * S, L.platZ + 0.04 * S);
    animGroup.add(cubbyMesh);
    cubbyGeo.dispose();

    const rRoll = 0.034 * S;
    const rollGeo = makeLatheProfile([[0, -0.14 * S], [rRoll, -0.14 * S], [rRoll, 0.14 * S], [0, 0.14 * S]], 12);
    const rollMesh = makeMesh('mailbox_newspaper_roll', rollGeo, matPaper);
    rollMesh.rotation.x = Math.PI * 0.5;
    rollMesh.position.set(0, L.platTopY - L.platH - 0.066 * S, L.platZ + 0.08 * S);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const twineGeo = new THREE.TorusGeometry(rRoll + 0.003 * S, 0.0045 * S, 6, 12);
    const twineMesh = makeMesh('mailbox_newspaper_twine', twineGeo, matFlag);
    twineMesh.position.set(0, L.platTopY - L.platH - 0.066 * S, L.platZ + 0.12 * S);
    animGroup.add(twineMesh);
    twineGeo.dispose();
  }

  // 8. Side Hanging Brass Cottage Lantern (`hasSideLantern`)
  if (L.hasSideLantern) {
    const scrollPts = [
      [-L.postW * 0.35, L.lanternArmY, 0],
      [-L.postW * 0.5 - 0.07 * S, L.lanternArmY + 0.025 * S, 0],
      [-L.postW * 0.5 - 0.15 * S, L.lanternArmY + 0.032 * S, 0],
      [L.lanternX, L.lanternArmY + 0.006 * S, 0]
    ];
    const armGeo = makeTaperedTube(scrollPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S], 12, 8, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh('mailbox_lantern_bracket', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween('mailbox_lantern_brace', [-L.postW * 0.40, L.lanternArmY - 0.11 * S, 0], [-L.postW * 0.5 - 0.11 * S, L.lanternArmY + 0.018 * S, 0], 0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('mailbox_lantern_chain', [L.lanternX, L.lanternArmY + 0.004 * S, 0], [L.lanternX, L.lanternDropY + 0.055 * S, 0], 0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });

    const rLanternCap = 0.066 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0.062 * S], [0.018 * S, 0.054 * S], [rLanternCap, 0.008 * S],
      [rLanternCap, 0], [0, 0]
    ], 8);
    const lanCap = markNamedPart(makeMesh('mailbox_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, L.lanternDropY + 0.006 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.5));
    const lanBase = makeMesh('mailbox_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(L.lanternX, L.lanternDropY - 0.115 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.046 * S, 0.038 * S, 0.112 * S, 8);
    const lanGlass = makeMesh('mailbox_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(L.lanternX, L.lanternDropY - 0.052 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    const lanCore = makeMesh('mailbox_lantern_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(L.lanternX, L.lanternDropY - 0.058 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `mailbox_lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [L.lanternX + sx * 0.044 * S, L.lanternDropY + 0.006 * S, sz * 0.044 * S],
          [L.lanternX + sx * 0.038 * S, L.lanternDropY - 0.110 * S, sz * 0.038 * S],
          0.005 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxCenterY - 0.04 * S, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.roofPitchH + 0.034 * S, L.boxZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.platTopY - L.platH - 0.066 * S, L.platZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_mailbox_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([platMesh, bodyMesh, roofMesh], {
    name: 'col_mailbox_house',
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