// Asset: wooden_rabbit_hutch | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi cozy artisan cedar rabbit hutch with hinged shingled roof (lid_pivot),
// hinged wire-mesh run door (door_r_pivot), hollow bedding interior, optional lower grass run, and warm night lantern.

export const meta = {
  id: 'wooden_rabbit_hutch',
  name: 'Wooden Rabbit Hutch',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['farm', 'backyard', 'rabbit', 'hutch', 'wood', 'cozy', 'outdoor', 'pet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hay-lined upper run for small pet figures, carrots, or feed bowls',
    slot_1: 'Right-side exterior wall mount for hanging small garden tools or accessories',
    top_stack: 'Top surface of the hinged shingled roof for stacking watering cans or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_cedar',
      options: ['honey_cedar', 'barn_red', 'sage_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hutchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.96,
      max: 1.44,
      step: 0.06
    },
    hasLowerRun: {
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
      label: 'Honey Cedar Hutch',
      values: { colorway: 'honey_cedar', accentColor: '', hutchWidth: 1.18, hasLowerRun: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Elevated Hutch',
      values: { colorway: 'sage_cottage', accentColor: '', hutchWidth: 0.96, hasLowerRun: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barn-Red Hutch',
      values: { colorway: 'barn_red', accentColor: '', hutchWidth: 1.44, hasLowerRun: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Hutch',
      values: { colorway: 'honey_cedar', accentColor: '#FF9E2C', hutchWidth: 1.24, hasLowerRun: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sage Hutch',
      values: { colorway: 'sage_cottage', accentColor: '#FF8A80', hutchWidth: 1.32, hasLowerRun: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_watering_can',
    'woven_carrot_basket',
    'garden_hay_bale',
    'rustic_farm_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_cedar', 'barn_red', 'sage_cottage'], 'honey_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hutchWidth = clamp(options.hutchWidth, 0.96, 1.44, 1.18);
  const hasLowerRun = options.hasLowerRun !== undefined ? Boolean(options.hasLowerRun) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hutchWidth, hasLowerRun, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    honey_cedar:  { wood: '#A47143', darkWood: '#6E4726', shingle: '#4E5763', trim: '#EEDEC5', brass: '#D4A24C', iron: '#3A414A', lantern: '#FF9E2C' },
    barn_red:     { wood: '#9E3D36', darkWood: '#5D3622', shingle: '#3D444E', trim: '#F4EDE0', brass: '#D9A84E', iron: '#343A42', lantern: '#FFB347' },
    sage_cottage: { wood: '#6F8D72', darkWood: '#5C4632', shingle: '#5B4D42', trim: '#F5EFE2', brass: '#CFA052', iron: '#3F464F', lantern: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_cedar;
  const lanternHex = resolveHex(accentColor, pal.lantern);
  const smooth = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const cabW = hutchWidth * S;
  const cabD = 0.62 * S;
  const legH = 0.42 * S;
  const cabH = 0.48 * S;
  const postW = 0.058 * S;
  const wallT = 0.032 * S;
  const floorT = 0.036 * S;
  const floorY = legH;
  const cabTopY = legH + cabH;
  const innerMinX = -(cabW * 0.5 - postW);
  const innerMaxX = cabW * 0.5 - postW;
  const innerSpanX = innerMaxX - innerMinX;
  const divX = innerMinX + innerSpanX * 0.37;
  const nestW = (divX - innerMinX) - 0.014 * S;
  const runW = (innerMaxX - divX) - 0.014 * S;
  const roofOverX = 0.082 * S;
  const roofOverZ = 0.072 * S;
  const roofW = cabW + roofOverX * 2;
  const roofD = cabD + roofOverZ * 2;
  const roofHingeY = cabTopY + 0.008 * S;
  const roofHingeZ = -(cabD * 0.5 - postW * 0.22);

  const L = strictLayout({
    S, cabW, cabD, legH, cabH, postW, wallT, floorT, floorY, cabTopY,
    innerMinX, innerMaxX, innerSpanX, divX, nestW, runW,
    roofOverX, roofOverZ, roofW, roofD, roofHingeY, roofHingeZ,
    hasLowerRun
  });

  const matWood = makeMat('mat_hutch_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
  const matDarkWood = makeMat('mat_hutch_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
  const matTrim = makeMat('mat_hutch_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.02, microKind: 'wood' });
  const matShingle = makeMat('mat_hutch_shingle', 'stone_mineral', { color: pal.shingle, roughness: 0.84, metalness: 0.04, microKind: 'roof_tiles', weathering: 'subtle' });
  const matBrass = makeMat('mat_hutch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_hutch_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
  const matWire = makeMat('mat_hutch_wire', 'metal_hardware', { color: '#AEB8C2', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
  const matHay = makeMat('mat_hutch_hay', 'cloth_accent', { color: '#E2BA5A', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
  const matGrass = makeMat('mat_hutch_grass', 'organic_skin', { color: '#56A846', roughness: 0.89, metalness: 0.0, aoBottom: 0.52 });
  const matCeramic = makeMat('mat_hutch_ceramic', 'secondary_trim', { color: '#D97B54', roughness: 0.18, metalness: 0.05 });
  const matCarrot = makeMat('mat_hutch_carrot', 'organic_skin', { color: '#F07427', roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_hutch_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_hutch_water', 'primary_surface', { color: '#5EC2E6', roughness: 0.14, metalness: 0.08 });
  const matLanternGlow = makeMat('mat_hutch_lantern_glow', 'emissive_core', {
    color: lanternHex, roughness: 0.14, metalness: 0.06,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_cedar;
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_hutch_wood) matByName.mat_hutch_wood.color.set(p.wood);
    if (matByName.mat_hutch_dark_wood) matByName.mat_hutch_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hutch_trim) matByName.mat_hutch_trim.color.set(p.trim);
    if (matByName.mat_hutch_shingle) matByName.mat_hutch_shingle.color.set(p.shingle);
    if (matByName.mat_hutch_brass) matByName.mat_hutch_brass.color.set(p.brass);
    if (matByName.mat_hutch_iron) matByName.mat_hutch_iron.color.set(p.iron);
    if (matByName.mat_hutch_lantern_glow) {
      matByName.mat_hutch_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_hutch_lantern_glow, lHex, 0.18);
      setNightEmissive(matByName.mat_hutch_lantern_glow, lHex, 1.65);
    }
  });

  // 1. Primary Structure: 4 Corner Posts + Foot Caps + Upper Cabin Floor
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cabTopY, L.postW, 0.011 * S, 2, smooth));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.030 * S, L.postW + 0.014 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cabW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.cabD * 0.5 - L.postW * 0.5);
      const post = markNamedPart(makeMesh(`hutch_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood));
      post.position.set(px, L.cabTopY * 0.5, pz);
      animGroup.add(post);

      const cap = makeMesh(`hutch_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(px, 0.015 * S, pz);
      animGroup.add(cap);
    }
  }
  postGeo.dispose();
  footCapGeo.dispose();

  const floorDeckGeo = makeRoundedBox(L.cabW - 0.018 * S, L.floorT, L.cabD - 0.018 * S, 0.009 * S, 2, smooth);
  const floorDeck = markNamedPart(makeMesh('hutch_cabin_floor', floorDeckGeo, matDarkWood));
  floorDeck.position.set(0, L.floorY, 0);
  floorDeck.userData.aoOccluder = false;
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  // Pull-out galvanized cleaning tray lip + brass handle beneath floor
  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanX - 0.016 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const trayLip = markNamedPart(makeMesh('hutch_tray_lip', trayLipGeo, matWire));
  trayLip.position.set(0, L.floorY - L.floorT * 0.5 - 0.011 * S, L.cabD * 0.5 - L.postW * 0.32);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const trayHandle = makeMesh('hutch_tray_handle', trayHandleGeo, matBrass);
  trayHandle.position.set(0, L.floorY - L.floorT * 0.5 - 0.011 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(trayHandle);
  trayHandleGeo.dispose();

  // 2. Hollow 5-Wall Upper Enclosure (Back, Left, Right, Divider, Front-Left Nest Panel)
  const wallH = L.cabH - L.floorT * 0.5 - 0.014 * S;
  const wallCy = L.floorY + L.floorT * 0.5 + wallH * 0.5;
  const backWallGeo = makeRoundedBox(L.innerSpanX + 0.016 * S, wallH, L.wallT, 0.008 * S, 2, smooth);
  const backWall = markNamedPart(makeMesh('hutch_back_wall', backWallGeo, matWood));
  backWall.position.set(0, wallCy, -(L.cabD * 0.5 - L.postW * 0.5));
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Back-3/4 horizontal clapboard trim battens
  const backBattenGeo = makeRoundedBox(L.innerSpanX + 0.006 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const [bi, frac] of [[1, 0.25], [2, 0.52], [3, 0.78]]) {
    const batten = makeMesh(`hutch_back_batten_${bi}`, backBattenGeo, matTrim);
    batten.position.set(0, L.floorY + L.floorT * 0.5 + wallH * frac, -(L.cabD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.005 * S);
    animGroup.add(batten);
  }
  backBattenGeo.dispose();

  const sideSpanZ = L.cabD - L.postW * 2 + 0.016 * S;
  const sideWallGeo = makeRoundedBox(L.wallT, wallH, sideSpanZ, 0.008 * S, 2, smooth);
  const sideBattenGeo = makeRoundedBox(0.014 * S, 0.024 * S, sideSpanZ - 0.010 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sw = markNamedPart(makeMesh(`hutch_side_wall_${sx > 0 ? 'r' : 'l'}`, sideWallGeo, matWood));
    sw.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), wallCy, 0);
    sw.userData.aoOccluder = false;
    animGroup.add(sw);

    for (const [bi, frac] of [[1, 0.30], [2, 0.70]]) {
      const sb = makeMesh(`hutch_side_batten_${sx > 0 ? 'r' : 'l'}_${bi}`, sideBattenGeo, matTrim);
      sb.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5 + L.wallT * 0.5 + 0.005 * S), L.floorY + L.floorT * 0.5 + wallH * frac, 0);
      animGroup.add(sb);
    }
  }
  sideWallGeo.dispose();
  sideBattenGeo.dispose();

  // Front top lintel rail & center mullion post
  const frontTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanX + 0.016 * S, 0.036 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const frontTopRail = markNamedPart(makeMesh('hutch_front_lintel', frontTopRailGeo, matTrim));
  frontTopRail.position.set(0, L.cabTopY - 0.018 * S, L.cabD * 0.5 - L.postW * 0.5);
  animGroup.add(frontTopRail);
  frontTopRailGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, wallH + 0.012 * S, 0.038 * S, 0.007 * S, 1, 2.8));
  const mullion = markNamedPart(makeMesh('hutch_center_mullion', mullionGeo, matDarkWood));
  mullion.position.set(L.divX, wallCy, L.cabD * 0.5 - L.postW * 0.5);
  animGroup.add(mullion);
  mullionGeo.dispose();

  // Interior partition wall with bunny doorway passage
  const partRearZ = -(L.cabD * 0.5 - L.postW - 0.008 * S);
  const partRearLen = (L.cabD - L.postW * 2) * 0.44;
  const partRearGeo = makeRoundedBox(0.028 * S, wallH - 0.008 * S, partRearLen, 0.006 * S, 1, 2.6);
  const partRear = makeMesh('hutch_interior_divider_rear', partRearGeo, matDarkWood);
  partRear.position.set(L.divX, wallCy, partRearZ + partRearLen * 0.5);
  partRear.userData.aoOccluder = false;
  animGroup.add(partRear);
  partRearGeo.dispose();

  const partLintelGeo = makeRoundedBox(0.028 * S, wallH * 0.34, L.cabD - L.postW * 2 - 0.012 * S, 0.006 * S, 1, 2.6);
  const partLintel = makeMesh('hutch_interior_divider_top', partLintelGeo, matDarkWood);
  partLintel.position.set(L.divX, L.floorY + L.floorT * 0.5 + wallH * 0.83, 0);
  partLintel.userData.aoOccluder = false;
  animGroup.add(partLintel);
  partLintelGeo.dispose();

  // Front-Left Sleeping Nest Box Panel + Trim Frame + Nameplate Decal + Brass Latch
  const nestCx = L.innerMinX + L.nestW * 0.5 + 0.005 * S;
  const nestPanelH = wallH - 0.022 * S;
  const nestPanelCy = L.floorY + L.floorT * 0.5 + nestPanelH * 0.5;
  const nestPanelGeo = makeRoundedBox(L.nestW, nestPanelH, 0.028 * S, 0.007 * S, 2, smooth);
  const nestPanel = markNamedPart(makeMesh('hutch_nest_panel', nestPanelGeo, matWood));
  nestPanel.position.set(nestCx, nestPanelCy, L.cabD * 0.5 - L.postW * 0.5);
  nestPanel.userData.aoOccluder = false;
  animGroup.add(nestPanel);
  nestPanelGeo.dispose();

  const nestFrameBarHGeo = makeRoundedBox(L.nestW - 0.018 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const [fi, fy] of [[1, nestPanelCy + nestPanelH * 0.40], [2, nestPanelCy - nestPanelH * 0.40]]) {
    const fb = makeMesh(`hutch_nest_trim_${fi}`, nestFrameBarHGeo, matTrim);
    fb.position.set(nestCx, fy, L.cabD * 0.5 - L.postW * 0.5 + 0.016 * S);
    animGroup.add(fb);
  }
  nestFrameBarHGeo.dispose();

  const nestLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const nestLatch = makeMesh('hutch_nest_latch', nestLatchGeo, matBrass);
  nestLatch.position.set(L.divX - 0.024 * S, nestPanelCy, L.cabD * 0.5 - L.postW * 0.5 + 0.022 * S);
  nestLatch.rotation.z = 0.22;
  animGroup.add(nestLatch);
  nestLatchGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_hutch_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8742B';
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.52);
    ctx2d.lineTo(66, h * 0.36);
    ctx2d.lineTo(66, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4B9B42';
    ctx2d.fillRect(66, h * 0.44, 12, h * 0.16);
    ctx2d.fillStyle = '#5B3A1E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BUNNY HUTCH', w * 0.58, h * 0.52, w - 92);
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.02 });
  mountSurfaceDecal('hutch_nest_nameplate', nestPanel, matNameplate, [Math.min(L.nestW * 0.78, 0.28 * S), 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Cozy Interior Details (Hay Mound + Ceramic Food Bowl + Sculpted Carrots)
  const runCx = L.divX + 0.014 * S + L.runW * 0.5;
  const hayGeo = makeSmoothBlob(Math.min(L.runW * 0.34, 0.22 * S), {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.28, scaleY: 0.34, scaleZ: 0.85, seed: 19
  });
  const hayMesh = markNamedPart(makeMesh('hutch_hay_bedding', hayGeo, matHay));
  hayMesh.position.set(runCx - L.runW * 0.12, L.floorY + L.floorT * 0.5 + 0.036 * S, -0.05 * S);
  animGroup.add(hayMesh);
  hayGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.072 * S, 0.026 * S], [0.070 * S, 0.052 * S],
    [0.056 * S, 0.052 * S], [0.050 * S, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const bowl = markNamedPart(makeMesh('hutch_feed_bowl', bowlGeo, matCeramic));
  bowl.position.set(runCx + L.runW * 0.22, L.floorY + L.floorT * 0.5 - 0.002 * S, 0.07 * S);
  animGroup.add(bowl);
  bowlGeo.dispose();

  const carrotGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.010 * S], [0.022 * S, 0.075 * S], [0.024 * S, 0.105 * S], [0, 0.112 * S]
  ], 10);
  const leafGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 0.8, scaleY: 1.4, scaleZ: 0.8, seed: 3 });
  for (const [ci, cx, cz, ry] of [[1, runCx + L.runW * 0.18, 0.06 * S, 0.45], [2, runCx - L.runW * 0.04, 0.09 * S, -0.62]]) {
    const cg = new THREE.Group();
    cg.name = `hutch_carrot_${ci}`;
    cg.position.set(cx, L.floorY + L.floorT * 0.5 + 0.030 * S, cz);
    cg.rotation.set(Math.PI * 0.44, ry, 0.12);
    const cm = makeMesh(`hutch_carrot_body_${ci}`, carrotGeo, matCarrot);
    const cl = makeMesh(`hutch_carrot_leaf_${ci}`, leafGeo, matGrass);
    cl.position.set(0, 0.118 * S, 0);
    cg.add(cm, cl);
    animGroup.add(cg);
  }
  carrotGeo.dispose();
  leafGeo.dispose();

  // 4. Hinged Front Wire-Mesh Door (door_r_pivot on +X outer post, +Y opens outward toward +Z)
  const doorW = L.runW - 0.008 * S;
  const doorH = wallH - 0.026 * S;
  const doorRailT = 0.030 * S;
  const doorDepth = 0.026 * S;
  const doorRPivot = markNamedPart(mountPivotAtLocal(
    'door_r_pivot',
    animGroup,
    [L.innerMaxX, L.floorY + L.floorT * 0.5 + doorH * 0.5 + 0.004 * S, L.cabD * 0.5 - L.postW * 0.38],
    {
      role: 'hutch_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 115] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.45, 0] });

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorRailT, doorDepth, 0.006 * S, 1, 2.6));
  for (const [ri, ry] of [[1, doorH * 0.5 - doorRailT * 0.5], [2, -(doorH * 0.5 - doorRailT * 0.5)]]) {
    const hr = makeMesh(`hutch_door_hrail_${ri}`, hRailGeo, matTrim);
    hr.position.set(-doorW * 0.5, ry, 0);
    doorROffset.add(hr);
  }
  hRailGeo.dispose();

  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorRailT, doorH - doorRailT * 2 + 0.008 * S, doorDepth - 0.006 * S, 0.005 * S, 1, 2.6));
  for (const [vi, vx] of [[1, -doorRailT * 0.5], [2, -(doorW - doorRailT * 0.5)]]) {
    const vr = makeMesh(`hutch_door_vrail_${vi}`, vRailGeo, matTrim);
    vr.position.set(vx, 0, 0);
    doorROffset.add(vr);
  }
  vRailGeo.dispose();

  // Galvanized wire mesh bars (vertical & horizontal stepped in Z by 0.007 * S for zero coplanar Z-fighting)
  const rWire = 0.0036 * S;
  const vWireCount = Math.max(5, Math.round(doorW / (0.072 * S)));
  const vWireGeo = new THREE.CylinderGeometry(rWire, rWire, doorH - doorRailT * 1.6, 6);
  for (let i = 1; i < vWireCount; i++) {
    const wx = -(i / vWireCount) * doorW;
    const vw = makeMesh(`hutch_door_vwire_${i}`, vWireGeo, matWire, false);
    vw.position.set(wx, 0, -0.0035 * S);
    doorROffset.add(vw);
  }
  vWireGeo.dispose();

  const hWireGeo = new THREE.CylinderGeometry(rWire, rWire, doorW - doorRailT * 1.6, 6);
  for (const [hi, frac] of [[1, -0.26], [2, 0], [3, 0.26]]) {
    const hw = makeMesh(`hutch_door_hwire_${hi}`, hWireGeo, matWire, false);
    hw.rotation.z = Math.PI * 0.5;
    hw.position.set(-doorW * 0.5, doorH * frac, 0.0035 * S);
    doorROffset.add(hw);
  }
  hWireGeo.dispose();

  const doorHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const dh = makeMesh(`hutch_door_hinge_${hi}`, doorHingeGeo, matBrass);
    dh.position.set(-0.016 * S, hy, doorDepth * 0.5 + 0.004 * S);
    doorROffset.add(dh);
  }
  doorHingeGeo.dispose();

  const doorKnobGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const doorKnob = markNamedPart(makeMesh('hutch_door_knob', doorKnobGeo, matBrass));
  doorKnob.position.set(-(doorW - doorRailT * 0.5), 0, doorDepth * 0.5 + 0.016 * S);
  doorROffset.add(doorKnob);
  doorKnobGeo.dispose();

  // 5. Hinged Slanted Shingled Roof (lid_pivot at upper-rear rim, -X opens upward)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.roofHingeY, L.roofHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const roofSlopeRise = 0.068 * S;
  const roofDeckThick = 0.036 * S;
  const roofCenterZ = L.cabD * 0.5 - L.postW * 0.22;
  const roofProfile = [
    [-L.roofOverZ, 0],
    [L.cabD + L.roofOverZ - L.postW * 0.22, roofSlopeRise],
    [L.cabD + L.roofOverZ - L.postW * 0.22, roofSlopeRise + roofDeckThick],
    [-L.roofOverZ, roofDeckThick]
  ];
  const roofBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofProfile, L.roofW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const roofBase = markNamedPart(makeMesh('hutch_roof_deck', roofBaseGeo, matDarkWood));
  lidOffset.add(roofBase);
  roofBaseGeo.dispose();

  // Chunky stylized shingle rows on top of the sloped roof (detailed top_down view)
  const roofSlopeAngle = Math.atan2(roofSlopeRise, L.roofD);
  const shingleRows = 4;
  const shingleCols = Math.max(5, Math.round(L.roofW / (0.20 * S)));
  const shW = (L.roofW - 0.036 * S) / shingleCols - 0.008 * S;
  const shD = (L.roofD / shingleRows) * 1.12;
  const shGeo = bakeConvexEdgeHighlight(makeRoundedBox(shW, 0.018 * S, shD, 0.005 * S, 1, 2.6));
  for (let row = 0; row < shingleRows; row++) {
    const t = (row + 0.5) / shingleRows;
    const zPos = -L.roofOverZ + t * L.roofD;
    const yPos = roofDeckThick + t * roofSlopeRise + 0.010 * S + row * 0.0025 * S;
    const stagger = (row % 2) * (shW * 0.22);
    for (let col = 0; col < shingleCols; col++) {
      const xPos = -(L.roofW * 0.5 - 0.024 * S) + (col + 0.5) * ((L.roofW - 0.048 * S) / shingleCols);
      const clampedX = Math.max(-(L.roofW * 0.5 - shW * 0.52), Math.min(L.roofW * 0.5 - shW * 0.52, xPos + (col % 2 === 0 ? stagger * 0.35 : -stagger * 0.2)));
      const sh = makeMesh(`hutch_shingle_${row}_${col}`, shGeo, matShingle);
      sh.position.set(clampedX, yPos, zPos);
      sh.rotation.set(-roofSlopeAngle + (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
      lidOffset.add(sh);
    }
  }
  shGeo.dispose();

  // Front fascia trim & rear iron lid hinges
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.010 * S, 0.038 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const fascia = makeMesh('hutch_roof_fascia', fasciaGeo, matTrim);
  fascia.position.set(0, roofSlopeRise + roofDeckThick * 0.45, L.cabD + L.roofOverZ - L.postW * 0.22 + 0.006 * S);
  lidOffset.add(fascia);
  fasciaGeo.dispose();

  const lidHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.042 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.cabW * 0.30], [2, L.cabW * 0.30]]) {
    const lh = makeMesh(`hutch_lid_hinge_${hi}`, lidHingeGeo, matIron);
    lh.position.set(hx, 0.004 * S, -0.012 * S);
    lidOffset.add(lh);
  }
  lidHingeGeo.dispose();

  // 6. Hero Asymmetric Accents: Left-Front Warm Hanging Lantern & Right-Side Water Bottle
  const lanternBracketX = -(L.cabW * 0.5);
  const lanternBracketY = L.cabTopY - 0.095 * S;
  const lanternBracketZ = L.cabD * 0.5 - L.postW * 0.5;
  makeStrutBetween(
    'hutch_lantern_arm',
    [lanternBracketX + 0.015 * S, lanternBracketY, lanternBracketZ],
    [lanternBracketX - 0.135 * S, lanternBracketY + 0.020 * S, lanternBracketZ],
    0.008 * S, matIron, { embed: 0.010 * S, parent: animGroup }
  );
  makeStrutBetween(
    'hutch_lantern_brace',
    [lanternBracketX + 0.015 * S, lanternBracketY - 0.095 * S, lanternBracketZ],
    [lanternBracketX - 0.095 * S, lanternBracketY + 0.012 * S, lanternBracketZ],
    0.0065 * S, matIron, { embed: 0.008 * S, parent: animGroup }
  );
  const lanternX = lanternBracketX - 0.125 * S;
  const lanternTopY = lanternBracketY + 0.012 * S;
  makeStrutBetween(
    'hutch_lantern_chain',
    [lanternX, lanternTopY, lanternBracketZ],
    [lanternX, lanternTopY - 0.055 * S, lanternBracketZ],
    0.005 * S, matBrass, { embed: 0.006 * S, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.044 * S, 0.026 * S], [0.018 * S, 0.042 * S], [0, 0.048 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('hutch_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.095 * S, lanternBracketZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0.008 * S], [0.036 * S, 0.052 * S], [0.026 * S, 0.090 * S], [0, 0.096 * S]
  ], 12);
  const lanternCore = markNamedPart(makeMesh('hutch_lantern_core', lanternCoreGeo, matLanternGlow, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.192 * S, lanternBracketZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const lanternBase = makeMesh('hutch_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - 0.212 * S, lanternBracketZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Right-Side Exterior Rabbit Water Bottle + Spout + Retaining Strap
  const bottleX = L.cabW * 0.5 + 0.034 * S;
  const bottleY = L.floorY + L.cabH * 0.44;
  const bottleZ = 0.08 * S;
  const bottleBodyGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.020 * S], [0.036 * S, 0.145 * S],
    [0.026 * S, 0.168 * S], [0, 0.172 * S]
  ], 14);
  const bottleGlass = markNamedPart(makeMesh('hutch_water_bottle', bottleBodyGeo, matGlass, false));
  bottleGlass.position.set(bottleX, bottleY, bottleZ);
  animGroup.add(bottleGlass);
  bottleBodyGeo.dispose();

  const waterFillGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.105 * S], [0, 0.108 * S]
  ], 12);
  const waterFill = makeMesh('hutch_water_fill', waterFillGeo, matWater, false);
  waterFill.position.set(bottleX, bottleY + 0.008 * S, bottleZ);
  animGroup.add(waterFill);
  waterFillGeo.dispose();

  const bottleCapGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.024 * S], [0, 0.026 * S]], 12);
  const bottleCap = makeMesh('hutch_water_cap', bottleCapGeo, matBrass);
  bottleCap.position.set(bottleX, bottleY - 0.022 * S, bottleZ);
  animGroup.add(bottleCap);
  bottleCapGeo.dispose();

  makeStrutBetween(
    'hutch_water_spout',
    [bottleX, bottleY - 0.016 * S, bottleZ],
    [L.cabW * 0.5 - L.postW * 0.4, bottleY - 0.068 * S, bottleZ],
    0.006 * S, matWire, { embed: 0.008 * S, parent: animGroup }
  );
  const bottleStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.086 * S, 0.006 * S, 1, 2.5));
  const bottleStrap = makeMesh('hutch_water_strap', bottleStrapGeo, matIron);
  bottleStrap.position.set(bottleX - 0.014 * S, bottleY + 0.092 * S, bottleZ);
  animGroup.add(bottleStrap);
  bottleStrapGeo.dispose();

  // 7. Structure Toggle: Lower Grass Run + Climbing Ramp vs Elevated Corner Knee Braces
  if (L.hasLowerRun) {
    const turfGeo = makeRoundedBox(L.cabW - 0.028 * S, 0.028 * S, L.cabD - 0.028 * S, 0.010 * S, 2, 2.2);
    const turf = markNamedPart(makeMesh('hutch_lower_turf', turfGeo, matGrass));
    turf.position.set(0, 0.014 * S, 0);
    animGroup.add(turf);
    turfGeo.dispose();

    const lowRailH = 0.032 * S;
    const lowRailGeoX = makeRoundedBox(L.innerSpanX + 0.014 * S, lowRailH, 0.028 * S, 0.006 * S, 1, 2.6);
    const lowRailGeoZ = makeRoundedBox(0.028 * S, lowRailH, sideSpanZ, 0.006 * S, 1, 2.6);
    for (const [ryi, ry] of [[1, 0.044 * S], [2, L.floorY - 0.048 * S]]) {
      const rb = makeMesh(`hutch_run_rail_back_${ryi}`, lowRailGeoX, matDarkWood);
      rb.position.set(0, ry, -(L.cabD * 0.5 - L.postW * 0.5));
      animGroup.add(rb);

      for (const sx of [-1, 1]) {
        const rs = makeMesh(`hutch_run_rail_${sx > 0 ? 'r' : 'l'}_${ryi}`, lowRailGeoZ, matDarkWood);
        rs.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), ry, 0);
        animGroup.add(rs);
      }
    }
    lowRailGeoX.dispose();
    lowRailGeoZ.dispose();

    // Lower front half-fence on left side + vertical wire bars around run
    const frontHalfW = L.nestW + 0.04 * S;
    const frontLowRailGeo = makeRoundedBox(frontHalfW, lowRailH, 0.028 * S, 0.006 * S, 1, 2.6);
    for (const [ryi, ry] of [[1, 0.044 * S], [2, L.floorY - 0.048 * S]]) {
      const rf = makeMesh(`hutch_run_rail_front_${ryi}`, frontLowRailGeo, matDarkWood);
      rf.position.set(L.innerMinX + frontHalfW * 0.5, ry, L.cabD * 0.5 - L.postW * 0.5);
      animGroup.add(rf);
    }
    frontLowRailGeo.dispose();

    const lowPostGeo = makeRoundedBox(0.034 * S, L.floorY - 0.02 * S, 0.034 * S, 0.006 * S, 1, 2.6);
    const lowPost = makeMesh('hutch_run_gate_post', lowPostGeo, matDarkWood);
    lowPost.position.set(L.innerMinX + frontHalfW, (L.floorY - 0.02 * S) * 0.5, L.cabD * 0.5 - L.postW * 0.5);
    animGroup.add(lowPost);
    lowPostGeo.dispose();

    const runBarGeo = new THREE.CylinderGeometry(rWire, rWire, L.floorY - 0.095 * S, 6);
    const backBars = Math.max(6, Math.round(L.innerSpanX / (0.12 * S)));
    for (let i = 1; i < backBars; i++) {
      const bx = L.innerMinX + (i / backBars) * L.innerSpanX;
      const bb = makeMesh(`hutch_run_back_bar_${i}`, runBarGeo, matWire, false);
      bb.position.set(bx, L.floorY * 0.5, -(L.cabD * 0.5 - L.postW * 0.5));
      animGroup.add(bb);
    }
    for (const sx of [-1, 1]) {
      for (let i = 1; i <= 4; i++) {
        const bz = -(L.cabD * 0.5 - L.postW) + (i / 5) * (L.cabD - L.postW * 2);
        const sb = makeMesh(`hutch_run_side_bar_${sx > 0 ? 'r' : 'l'}_${i}`, runBarGeo, matWire, false);
        sb.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.floorY * 0.5, bz);
        animGroup.add(sb);
      }
    }
    for (let i = 1; i <= 3; i++) {
      const fx = L.innerMinX + (i / 4) * frontHalfW;
      const fb = makeMesh(`hutch_run_front_bar_${i}`, runBarGeo, matWire, false);
      fb.position.set(fx, L.floorY * 0.5, L.cabD * 0.5 - L.postW * 0.5);
      animGroup.add(fb);
    }
    runBarGeo.dispose();

    // Angled wooden ramp with horizontal grip cleats leading from turf up toward cabin
    const rampLen = 0.56 * S;
    const rampW = 0.17 * S;
    const rampGroup = markNamedPart(new THREE.Group());
    rampGroup.name = 'hutch_climbing_ramp';
    rampGroup.position.set(runCx + L.runW * 0.06, L.floorY * 0.51, 0.04 * S);
    rampGroup.rotation.z = 0.64;
    const rampPlankGeo = makeRoundedBox(rampLen, 0.024 * S, rampW, 0.005 * S, 1, 2.5);
    const rampPlank = makeMesh('hutch_ramp_plank', rampPlankGeo, matWood);
    rampGroup.add(rampPlank);
    rampPlankGeo.dispose();

    const cleatGeo = makeRoundedBox(0.016 * S, 0.012 * S, rampW - 0.016 * S, 0.003 * S, 1, 2.4);
    for (let ci = -2; ci <= 2; ci++) {
      const cleat = makeMesh(`hutch_ramp_cleat_${ci + 3}`, cleatGeo, matTrim);
      cleat.position.set(ci * 0.095 * S, 0.016 * S, 0);
      rampGroup.add(cleat);
    }
    cleatGeo.dispose();
    animGroup.add(rampGroup);

    const tuftGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 41 });
    for (const [ti, tx, tz] of [[1, -L.cabW * 0.28, 0.08 * S], [2, L.cabW * 0.30, -0.10 * S]]) {
      const tf = makeMesh(`hutch_clover_tuft_${ti}`, tuftGeo, matGrass);
      tf.position.set(tx, 0.036 * S, tz);
      animGroup.add(tf);
    }
    tuftGeo.dispose();
  } else {
    // Elevated hutch silhouette: diagonal timber knee-braces supporting the cabin floor
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * (L.cabW * 0.5 - L.postW * 0.5);
        const pz = sz * (L.cabD * 0.5 - L.postW * 0.5);
        makeStrutBetween(
          `hutch_knee_brace_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`,
          [px, L.floorY - 0.14 * S, pz],
          [px - sx * 0.16 * S, L.floorY - 0.010 * S, pz],
          0.016 * S, matDarkWood, { embed: 0.012 * S, parent: animGroup }
        );
      }
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [runCx, L.floorY + L.floorT * 0.5 + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.5 + 0.02 * S, L.floorY + L.cabH * 0.55, -0.14 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, roofDeckThick + roofSlopeRise * 0.5 + 0.022 * S, roofCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hutch_body',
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