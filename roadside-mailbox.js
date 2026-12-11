// Asset: roadside_mailbox | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow arched mailbox with articulated flap, flag & solar address sign

export const meta = {
  id: 'roadside_mailbox',
  name: 'Roadside Mailbox',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'interactive_flag'],
  sceneTags: ['mailbox', 'street', 'suburban', 'post', 'signage', 'prop', 'letter', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow arched mailbox cavity for letters, envelopes, or small parcel pickups',
    top_stack: 'Top crown of mailbox housing for perched birds, snow caps, or small decorative props',
    slot_1: 'Under-arm newspaper cubby slot for rolled newspapers, flyers, or small tubes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'postal_navy', 'mint_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasNewspaperBox: {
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
      label: 'Classic Crimson Mailbox',
      values: { colorway: 'classic_crimson', accentColor: '', postHeight: 1.08, hasNewspaperBox: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Navy Postbox',
      values: { colorway: 'postal_navy', accentColor: '', postHeight: 0.88, hasNewspaperBox: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cottage Delivery',
      values: { colorway: 'mint_cottage', accentColor: '', postHeight: 1.32, hasNewspaperBox: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Lit Mailbox',
      values: { colorway: 'postal_navy', accentColor: '#FF9E2C', postHeight: 1.12, hasNewspaperBox: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Mint Box (No Cubby)',
      values: { colorway: 'mint_cottage', accentColor: '#00E5FF', postHeight: 1.00, hasNewspaperBox: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_lamp_post',
    'wooden_garden_bench',
    'curbside_trash_bin',
    'neighborhood_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'postal_navy', 'mint_cottage'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.88, 1.32, 1.08);
  const hasNewspaperBox = options.hasNewspaperBox !== undefined ? Boolean(options.hasNewspaperBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasNewspaperBox, openAmount, nightMode, scale: scaleVal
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
    classic_crimson: { body: '#C93B4B', wood: '#9C6B3F', stone: '#7A828E', trim: '#D4A24C', iron: '#3A414A', flag: '#FF9E2C', paper: '#FFF6E5', glow: '#FF9E2C' },
    postal_navy:     { body: '#2F5FA8', wood: '#7D5432', stone: '#6E7682', trim: '#D4A24C', iron: '#323842', flag: '#E03C31', paper: '#FFF6E5', glow: '#FF9E2C' },
    mint_cottage:    { body: '#4FA88C', wood: '#A87C4F', stone: '#8B9096', trim: '#E0B45A', iron: '#434B54', flag: '#E85D4A', paper: '#FFF8EC', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const flagHex = resolveHex(accentColor, pal.flag);

  const S = scaleVal;
  const plinthW = 0.34 * S;
  const plinthH = 0.085 * S;
  const flangeH = 0.042 * S;
  const postW = 0.112 * S;
  const postZ = -0.02 * S;
  const postH = postHeight * S;
  const armH = 0.068 * S;
  const armD = 0.44 * S;
  const armY = postH - armH * 0.5;
  const saddleH = 0.026 * S;
  const boxBotY = postH + saddleH;
  const boxW = 0.28 * S;
  const boxStraightH = 0.115 * S;
  const rArch = boxW * 0.5;
  const boxH = boxStraightH + rArch;
  const boxTopY = boxBotY + boxH;
  const boxD = 0.48 * S;
  const boxFrontZ = boxD * 0.5;
  const boxRearZ = -boxD * 0.5;
  const wallT = 0.022 * S;
  const newsW = 0.185 * S;
  const newsH = 0.125 * S;
  const newsD = 0.34 * S;
  const newsCenterY = armY - armH * 0.5 - newsH * 0.5 - 0.024 * S;
  const newsFrontZ = newsD * 0.5 + 0.02 * S;
  const signArmY = postH - 0.24 * S;
  const signW = 0.22 * S;
  const signH = 0.12 * S;
  const signX = postW * 0.5 + signW * 0.5 + 0.048 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthW, plinthH, flangeH, postW, postZ, postH, armH, armD, armY,
    saddleH, boxBotY, boxW, boxStraightH, rArch, boxH, boxTopY, boxD,
    boxFrontZ, boxRearZ, wallT, newsW, newsH, newsD, newsCenterY, newsFrontZ,
    signArmY, signW, signH, signX, smooth
  });

  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matBody = makeMat('mat_mailbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18
  });
  const matTrim = makeMat('mat_mailbox_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_bracket', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matFlag = makeMat('mat_flag_accent', 'cloth_accent', {
    color: flagHex, roughness: 0.38, metalness: 0.06
  });
  const matPaper = makeMat('mat_paper_mail', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.flag);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_mailbox_body) matByName.mat_mailbox_body.color.set(p.body);
    if (matByName.mat_mailbox_trim) matByName.mat_mailbox_trim.color.set(p.trim);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_flag_accent) matByName.mat_flag_accent.color.set(fHex);
    if (matByName.mat_paper_mail) matByName.mat_paper_mail.color.set(p.paper);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
    if (matByName.mat_address_decal) {
      setDayEmissive(matByName.mat_address_decal, gHex, 0.0);
      setNightEmissive(matByName.mat_address_decal, gHex, 0.55);
    }
  });

  const buildArchPoints = (halfW, straightH, baseY, segs) => {
    const pts = [[-halfW, baseY], [halfW, baseY]];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      pts.push([Math.cos(a) * halfW, straightH + Math.sin(a) * halfW]);
    }
    return pts;
  };

  // 1. Concrete Plinth, Iron Post Shoe & Timber Support Post
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 }));
  const plinthMesh = markNamedPart(makeMesh('mailbox_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.postZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.075 * S, L.flangeH, L.postW + 0.075 * S, 0.010 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
  const flangeMesh = markNamedPart(makeMesh('post_iron_shoe', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, L.postZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.postW * 0.5 + 0.018 * S), L.plinthH + L.flangeH - 0.006 * S, L.postZ + sz * (L.postW * 0.5 + 0.018 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postSpanH = L.postH - L.plinthH + 0.02 * S;
  const postGeo = makeRoundedBox(L.postW, postSpanH, L.postW, 0.014 * S, { segments: 2, smoothness: L.smooth });
  const postMesh = markNamedPart(makeMesh('mailbox_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthH - 0.01 * S + postSpanH * 0.5, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const armGeo = makeRoundedBox(L.postW * 0.96, L.armH, L.armD, 0.012 * S, { segments: 2, smoothness: L.smooth });
  const armMesh = markNamedPart(makeMesh('post_cross_arm', armGeo, matWood));
  armMesh.position.set(0, L.armY, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, L.saddleH, L.boxD - 0.03 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const saddleMesh = markNamedPart(makeMesh('mailbox_saddle_board', saddleGeo, matWood));
  saddleMesh.position.set(0, L.postH + L.saddleH * 0.5 - 0.004 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  makeStrutBetween('post_front_brace', [0, L.armY - 0.26 * S, L.postZ + L.postW * 0.35], [0, L.armY - 0.01 * S, L.armD * 0.36], [0.028 * S, 0.024 * S], matWood, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('post_rear_brace', [0, L.armY - 0.22 * S, L.postZ - L.postW * 0.35], [0, L.armY - 0.01 * S, -L.armD * 0.36], [0.026 * S, 0.022 * S], matWood, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.026 * S, 0.044 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  for (const [idx, sy] of [[1, L.armY - 0.06 * S], [2, L.armY - 0.30 * S]]) {
    const collar = makeMesh(`post_iron_collar_${idx}`, strapGeo, matIron);
    collar.position.set(0, sy, L.postZ);
    animGroup.add(collar);
  }
  strapGeo.dispose();

  // 2. Side Hanging Illuminated Address Plaque (+X Hero Asymmetry)
  const bracketBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.065 * S, 0.020 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
  const bracketBar = markNamedPart(makeMesh('sign_bracket_arm', bracketBarGeo, matIron));
  bracketBar.position.set(L.postW * 0.5 + (L.signW + 0.045 * S) * 0.5 - 0.012 * S, L.signArmY + L.signH * 0.5 + 0.036 * S, L.postZ);
  animGroup.add(bracketBar);
  bracketBarGeo.dispose();

  makeStrutBetween('sign_bracket_stay', [L.postW * 0.42, L.signArmY - 0.04 * S, L.postZ], [L.signX + L.signW * 0.25, L.signArmY + L.signH * 0.5 + 0.034 * S, L.postZ], [0.009 * S, 0.008 * S], matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });

  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.024 * S, 0.007 * S, { segments: 2, smoothness: L.smooth }));
  const signBoard = markNamedPart(makeMesh('address_sign_board', signBoardGeo, matWood));
  signBoard.position.set(L.signX, L.signArmY, L.postZ);
  signBoard.rotation.z = (rand() - 0.5) * 0.035;
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`sign_chain_${sx > 0 ? 'l' : 'r'}`, [L.signX + sx * (L.signW * 0.34), L.signArmY + L.signH * 0.46, L.postZ], [L.signX + sx * (L.signW * 0.34), L.signArmY + L.signH * 0.5 + 0.034 * S, L.postZ], 0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
  }

  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.72, 0.026 * S, 0.048 * S, 0.006 * S, { segments: 1, smoothness: 2.6, taper: 0.82 }));
  const lampHood = markNamedPart(makeMesh('address_solar_hood', lampHoodGeo, matTrim));
  lampHood.position.set(L.signX, L.signArmY + L.signH * 0.5 + 0.012 * S, L.postZ + 0.020 * S);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampStripGeo = makeRoundedBox(L.signW * 0.56, 0.010 * S, 0.018 * S, 0.003 * S, { segments: 1, smoothness: 2.5 });
  const lampStrip = markNamedPart(makeMesh('address_solar_led', lampStripGeo, matLanternGlow, false));
  lampStrip.position.set(L.signX, L.signArmY + L.signH * 0.5 - 0.002 * S, L.postZ + 0.024 * S);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  const matAddressDecal = makeCanvasDecal('mat_address_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B211A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('No. 42', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('MAPLE LANE', w * 0.5, h * 0.78, w - 56);
  }, {
    width: 384, height: 224, roughness: 0.36, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: nightMode ? 0.55 : 0.0,
    nightUseAccent: true
  });
  mountSurfaceDecal('address_plaque_front', signBoard, matAddressDecal, [L.signW * 0.86, L.signH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });

  // 3. Hollow Arched Mailbox Tunnel + Rear Plate + Front Rolled Bezel
  const outerArchPts = buildArchPoints(L.boxW * 0.5, L.boxStraightH, 0, 14);
  const innerArchPts = buildArchPoints(L.boxW * 0.5 - L.wallT, L.boxStraightH, L.wallT, 12).reverse();
  const shellGeo = makeBeveledExtrude(outerArchPts, L.boxD, 0.007 * S, {
    axis: 'z', bevelSegments: 2, holes: [innerArchPts]
  });
  const shellMesh = markNamedPart(makeMesh('mailbox_hollow_shell', shellGeo, matBody));
  shellMesh.position.set(0, L.boxBotY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const backPlateGeo = makeBeveledExtrude(outerArchPts, L.wallT, 0.006 * S, { axis: 'z', bevelSegments: 2 });
  const backPlate = markNamedPart(makeMesh('mailbox_back_plate', backPlateGeo, matBody));
  backPlate.position.set(0, L.boxBotY, L.boxRearZ + L.wallT * 0.35);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const bezelOuterPts = buildArchPoints(L.boxW * 0.5 + 0.008 * S, L.boxStraightH, -0.006 * S, 14);
  const bezelInnerPts = buildArchPoints(L.boxW * 0.5 - L.wallT + 0.003 * S, L.boxStraightH, L.wallT - 0.003 * S, 12).reverse();
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.022 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1, holes: [bezelInnerPts]
  }));
  const frontBezel = markNamedPart(makeMesh('mailbox_front_bezel', bezelGeo, matTrim));
  frontBezel.position.set(0, L.boxBotY, L.boxFrontZ - 0.004 * S);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const rearBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.018 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1, holes: [bezelInnerPts]
  }));
  const rearBand = makeMesh('mailbox_rear_band', rearBandGeo, matIron);
  rearBand.position.set(0, L.boxBotY, L.boxRearZ + 0.014 * S);
  animGroup.add(rearBand);
  rearBandGeo.dispose();

  const rearMedallionGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.012 * S, 10);
  const rearMedallion = makeMesh('mailbox_rear_emblem', rearMedallionGeo, matTrim);
  rearMedallion.rotation.x = Math.PI * 0.5;
  rearMedallion.position.set(0, L.boxBotY + L.boxStraightH + 0.015 * S, L.boxRearZ - 0.006 * S);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const matSideCrest = makeCanvasDecal('mat_mail_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POST', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.40, metalness: 0.08 });
  mountSurfaceDecal('mailbox_side_decal', shellMesh, matSideCrest, [0.22 * S, 0.082 * S], {
    face: '+x',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Interior Letters & Wax Seal (Sitting inside hollow cavity)
  const envGeo = makeRoundedBox(0.165 * S, 0.013 * S, 0.22 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  for (let i = 0; i < 3; i++) {
    const env = makeMesh(`mailbox_letter_${i + 1}`, envGeo, matPaper);
    env.position.set((i - 1) * 0.012 * S, L.boxBotY + L.wallT + 0.007 * S + i * 0.014 * S, 0.04 * S - i * 0.018 * S);
    env.rotation.y = (i - 1) * 0.07;
    animGroup.add(env);
  }
  envGeo.dispose();

  const sealGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.006 * S, 10);
  const waxSeal = makeMesh('mailbox_letter_seal', sealGeo, matFlag);
  waxSeal.position.set(0.012 * S, L.boxBotY + L.wallT + 0.045 * S, 0.025 * S);
  animGroup.add(waxSeal);
  sealGeo.dispose();

  // 5. Articulated Drop-Down Front Door Flap (door_l_pivot, Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, L.boxBotY + 0.010 * S, L.boxFrontZ + 0.010 * S], {
    role: 'mailbox_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [openAmount * (Math.PI * 0.50), 0, 0] });

  const doorPts = buildArchPoints(L.boxW * 0.5 - 0.004 * S, L.boxStraightH - 0.006 * S, 0, 14);
  const doorGeo = makeBeveledExtrude(doorPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
  const doorMesh = markNamedPart(makeMesh('mailbox_front_door', doorGeo, matBody));
  doorMesh.position.set(0, -0.004 * S, 0.006 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.boxW * 0.72, 8);
  const hingePin = makeMesh('door_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, 0, 0);
  doorOffset.add(hingePin);
  hingePinGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.036 * S, 0.007 * S, { segments: 2, smoothness: L.smooth }));
  const doorHandle = markNamedPart(makeMesh('mailbox_door_handle', handleGeo, matTrim));
  doorHandle.position.set(0, L.boxH - 0.038 * S, 0.028 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.024 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
  const topCatch = makeMesh('mailbox_top_catch', catchGeo, matTrim);
  topCatch.position.set(0, L.boxTopY + 0.008 * S, L.boxFrontZ - 0.004 * S);
  animGroup.add(topCatch);
  catchGeo.dispose();

  // 6. Articulated Signal Mail Flag (lever_pivot on -X side, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.boxW * 0.5 - 0.016 * S, L.boxBotY + 0.056 * S, L.boxFrontZ - 0.095 * S], {
    role: 'flag_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 90] },
    defaultOpenRatio: openAmount
  }));
  const flagOffset = makeOffsetGroup(leverPivot, 'flag_raise_offset', { rot: [openAmount * (Math.PI * 0.48), 0, 0] });

  const pivotBossGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.022 * S, 10);
  const pivotBoss = makeMesh('flag_pivot_boss', pivotBossGeo, matTrim);
  pivotBoss.rotation.z = Math.PI * 0.5;
  pivotBoss.position.set(0.008 * S, 0, 0);
  flagOffset.add(pivotBoss);
  pivotBossGeo.dispose();

  const flagArmLen = 0.21 * S;
  const flagArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, flagArmLen, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const flagArm = markNamedPart(makeMesh('mail_flag_arm', flagArmGeo, matFlag));
  flagArm.position.set(-0.008 * S, 0, -flagArmLen * 0.5 + 0.012 * S);
  flagOffset.add(flagArm);
  flagArmGeo.dispose();

  const flagHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.072 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
  const flagHead = markNamedPart(makeMesh('mail_flag_pennant', flagHeadGeo, matFlag));
  flagHead.position.set(-0.008 * S, 0.024 * S, -flagArmLen + 0.044 * S);
  flagOffset.add(flagHead);
  flagHeadGeo.dispose();

  // 7. Optional Under-Slung Newspaper Cubby & Rolled Paper (Structure Knob)
  if (hasNewspaperBox) {
    const newsGeo = makeRecessedPanel(L.newsW, L.newsH, L.newsD, 0.018 * S, L.newsD - 0.024 * S, 0.008 * S, { upAxis: '+z' });
    const newsBox = markNamedPart(makeMesh('newspaper_cubby', newsGeo, matBody));
    newsBox.position.set(0, L.newsCenterY, 0.02 * S);
    animGroup.add(newsBox);
    newsGeo.dispose();

    const hangStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newsW + 0.020 * S, 0.024 * S, 0.026 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
    for (const [nIdx, nz] of [[1, -0.07 * S], [2, 0.11 * S]]) {
      const nStrap = makeMesh(`newspaper_mount_strap_${nIdx}`, hangStrapGeo, matIron);
      nStrap.position.set(0, L.newsCenterY + L.newsH * 0.5 + 0.012 * S, nz);
      animGroup.add(nStrap);
    }
    hangStrapGeo.dispose();

    const rRoll = 0.034 * S;
    const rollLen = 0.34 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rRoll * 0.96, -rollLen * 0.5],
      [rRoll, -rollLen * 0.35],
      [rRoll * 0.92, 0],
      [rRoll, rollLen * 0.35],
      [rRoll * 0.96, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 12);
    const paperRoll = markNamedPart(makeMesh('rolled_newspaper', rollGeo, matPaper));
    paperRoll.rotation.x = Math.PI * 0.5;
    paperRoll.rotation.z = 0.04;
    paperRoll.position.set(0.012 * S, L.newsCenterY - L.newsH * 0.5 + 0.018 * S + rRoll, 0.085 * S);
    animGroup.add(paperRoll);
    rollGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(rRoll * 0.96, 0.006 * S, 8, 14);
    const paperBand = makeMesh('newspaper_rubber_band', bandGeo, matFlag);
    paperBand.position.set(0.012 * S, L.newsCenterY - L.newsH * 0.5 + 0.018 * S + rRoll, 0.085 * S);
    animGroup.add(paperBand);
    bandGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.boxBotY + L.wallT + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.newsCenterY, L.newsFrontZ * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, postMesh, armMesh], {
    name: 'col_mailbox_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shellMesh, backPlate, saddleMesh], {
    name: 'col_mailbox_housing',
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