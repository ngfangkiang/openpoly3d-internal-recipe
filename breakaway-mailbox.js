// Asset: breakaway_mailbox | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Breakaway roadside mailbox with shear-bolt base hinge, hollow arched tunnel, hinged front door, mail flag lever, and optional newspaper tube.

export const meta = {
  id: 'breakaway_mailbox',
  name: 'Breakaway Roadside Mailbox',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['mailbox', 'breakaway', 'roadside', 'street', 'destructible', 'suburban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow mailbox chamber for letters, parcels, or pickup drops',
    top_stack: 'Top crown of arched mailbox shell for birds, snow caps, or small props',
    slot_1: 'Under-shelf newspaper tube cavity or side mounting bracket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_suburban',
      options: ['classic_suburban', 'postal_blue', 'rustic_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasNewspaperTube: {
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
      label: 'Classic Suburban Mailbox',
      values: { colorway: 'classic_suburban', accentColor: '', postHeight: 1.05, hasNewspaperTube: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Curbside Box',
      values: { colorway: 'postal_blue', accentColor: '', postHeight: 0.85, hasNewspaperTube: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Rural Express',
      values: { colorway: 'rustic_ranch', accentColor: '', postHeight: 1.30, hasNewspaperTube: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Solar Beacon',
      values: { colorway: 'postal_blue', accentColor: '#FF9E2C', postHeight: 1.10, hasNewspaperTube: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Minimal Post Box',
      values: { colorway: 'rustic_ranch', accentColor: '#00E5FF', postHeight: 1.15, hasNewspaperTube: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'breakaway_fire_hydrant',
    'wooden_picket_fence_section',
    'suburban_trash_bin',
    'street_corner_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_suburban', 'postal_blue', 'rustic_ranch'], 'classic_suburban');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.85, 1.35, 1.05);
  const hasNewspaperTube = options.hasNewspaperTube !== undefined ? Boolean(options.hasNewspaperTube) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasNewspaperTube, openAmount, nightMode, scale: scaleVal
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
    classic_suburban: {
      body: '#2F3845',
      trim: '#B8C4D0',
      post: '#9C6B3F',
      concrete: '#7E8691',
      steel: '#444D59',
      brass: '#D4A24C',
      flag: '#D93B43',
      tube: '#3B6EA8',
      paper: '#F4EDE0',
      glow: '#FF9E2C'
    },
    postal_blue: {
      body: '#2B5EA8',
      trim: '#E4ECF4',
      post: '#525B68',
      concrete: '#757D88',
      steel: '#363E4A',
      brass: '#C99B42',
      flag: '#E64545',
      tube: '#23477D',
      paper: '#F7F3EA',
      glow: '#00E5FF'
    },
    rustic_ranch: {
      body: '#356E4C',
      trim: '#D4A24C',
      post: '#6E4726',
      concrete: '#8A847A',
      steel: '#3E3A36',
      brass: '#DFAD52',
      flag: '#E0523C',
      tube: '#8C4D2D',
      paper: '#F3E8D2',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_suburban;
  const flagHex = resolveHex(accentColor, pal.flag);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footingW = 0.30 * S;
  const footingH = 0.085 * S;
  const footingD = 0.30 * S;
  const flangeH = 0.024 * S;
  const collarH = 0.088 * S;
  const breakawayY = footingH + flangeH + collarH * 0.52;
  const postW = 0.112 * S;
  const postD = 0.112 * S;
  const shelfY = postHeight * S;
  const shelfW = 0.25 * S;
  const shelfH = 0.036 * S;
  const shelfD = 0.56 * S;
  const postH = Math.max(0.45 * S, shelfY - breakawayY + 0.018 * S);

  const boxW = 0.24 * S;
  const boxSideH = 0.135 * S;
  const rArch = boxW * 0.5;
  const boxH = boxSideH + rArch;
  const boxD = 0.52 * S;
  const wallT = 0.016 * S;
  const boxBotY = shelfY + shelfH * 0.5 - 0.006 * S;
  const boxTopY = boxBotY + boxH;
  const doorThick = 0.018 * S;

  const tubeW = 0.135 * S;
  const tubeH = 0.115 * S;
  const tubeD = 0.40 * S;
  const tubeX = -(postW * 0.5 + tubeW * 0.5 + 0.030 * S);
  const tubeY = shelfY - shelfH * 0.5 - tubeH * 0.5 - 0.032 * S;

  const L = strictLayout({
    S, footingW, footingH, footingD, flangeH, collarH, breakawayY,
    postW, postD, postH, shelfY, shelfW, shelfH, shelfD,
    boxW, boxSideH, rArch, boxH, boxD, wallT, boxBotY, boxTopY, doorThick,
    tubeW, tubeH, tubeD, tubeX, tubeY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matConcrete = makeMat('mat_mb_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
  const matPost = makeMat('mat_mb_post', 'wood_natural', { color: pal.post, roughness: 0.74, metalness: 0.02 });
  const matBody = makeMat('mat_mb_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_mb_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matSteel = makeMat('mat_mb_steel', 'metal_hardware', { color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
  const matBrass = makeMat('mat_mb_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
  const matFlag = makeMat('mat_mb_flag', 'cloth_accent', { color: flagHex, roughness: 0.38, metalness: 0.14 });
  const matTube = makeMat('mat_mb_tube', 'secondary_trim', { color: pal.tube, roughness: 0.46, metalness: 0.22 });
  const matPaper = makeMat('mat_mb_paper', 'cloth_accent', { color: pal.paper, roughness: 0.84, metalness: 0.01 });
  const matBeacon = makeMat('mat_mb_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_suburban;
    const fHex = rHex(applied.accentColor, p.flag);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mb_concrete) matByName.mat_mb_concrete.color.set(p.concrete);
    if (matByName.mat_mb_post) matByName.mat_mb_post.color.set(p.post);
    if (matByName.mat_mb_body) matByName.mat_mb_body.color.set(p.body);
    if (matByName.mat_mb_trim) matByName.mat_mb_trim.color.set(p.trim);
    if (matByName.mat_mb_steel) matByName.mat_mb_steel.color.set(p.steel);
    if (matByName.mat_mb_brass) matByName.mat_mb_brass.color.set(p.brass);
    if (matByName.mat_mb_flag) matByName.mat_mb_flag.color.set(fHex);
    if (matByName.mat_mb_tube) matByName.mat_mb_tube.color.set(p.tube);
    if (matByName.mat_mb_paper) matByName.mat_mb_paper.color.set(p.paper);
    if (matByName.mat_mb_beacon) {
      matByName.mat_mb_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_mb_beacon, gHex, 0.12);
      setNightEmissive(matByName.mat_mb_beacon, gHex, 1.45);
    }
  });

  // Helper to build arched 2D mailbox cross-section points
  const buildArchProfile = (halfW, sideH, inset = 0) => {
    const hw = halfW - inset;
    const sh = Math.max(0.01 * S, sideH);
    const rA = hw;
    const pts = [[-hw, inset], [hw, inset], [hw, sh]];
    const arcSegs = 12;
    for (let i = 1; i < arcSegs; i++) {
      const a = (i / arcSegs) * Math.PI;
      pts.push([Math.cos(a) * rA, sh + Math.sin(a) * rA]);
    }
    pts.push([-hw, sh]);
    return pts;
  };

  // 1. Static Ground Footing & Lower Breakaway Slip-Base (stays anchored to ground)
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.018 * S, 2, smooth, 0.88));
  const footingMesh = markNamedPart(makeMesh('concrete_footing', footingGeo, matConcrete));
  footingMesh.position.set(0, L.footingH * 0.5, 0);
  animGroup.add(footingMesh);
  footingGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW * 0.78, L.flangeH, L.footingD * 0.78, 0.008 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('base_flange_plate', flangeGeo, matSteel));
  flangeMesh.position.set(0, L.footingH + L.flangeH * 0.5 - 0.004 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.08, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.footingW * 0.28, L.footingH + L.flangeH + 0.003 * S, sz * L.footingD * 0.28);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, L.collarH * 0.56, L.postD + 0.044 * S, 0.010 * S, 1, 2.8));
  const lowerCollar = markNamedPart(makeMesh('breakaway_lower_sleeve', lowerCollarGeo, matSteel));
  lowerCollar.position.set(0, L.footingH + L.flangeH + L.collarH * 0.26 - 0.006 * S, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_mb_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(18, h * 0.24, w - 36, h * 0.52);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREAKAWAY', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('breakaway_hazard_label', lowerCollar, matHazardDecal, [L.postW + 0.022 * S, L.collarH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shearPinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.postW + 0.072 * S, 8);
  shearPinGeo.rotateZ(Math.PI * 0.5);
  const shearPin = markNamedPart(makeMesh('breakaway_shear_pin', shearPinGeo, matBrass));
  shearPin.position.set(0, L.breakawayY, 0);
  animGroup.add(shearPin);
  shearPinGeo.dispose();

  // 2. Breakaway Upper Assembly Pivot (zeroed rest pose, tilts cleanly on impact)
  const breakawayPivot = markNamedPart(mountPivotAtLocal('breakaway_pivot', animGroup, [0, L.breakawayY, 0], {
    role: 'breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-85, 85], z: [-85, 85] }
  }));
  const toLocalY = (worldY) => worldY - L.breakawayY;

  const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, L.collarH * 0.52, L.postD + 0.032 * S, 0.009 * S, 1, 2.8));
  const upperCollar = markNamedPart(makeMesh('breakaway_upper_collar', upperCollarGeo, matTrim));
  upperCollar.position.set(0, L.collarH * 0.26, 0);
  breakawayPivot.add(upperCollar);
  upperCollarGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smooth);
  const postMesh = markNamedPart(makeMesh('mailbox_post', postGeo, matPost));
  postMesh.position.set(0, L.postH * 0.5 + 0.008 * S, 0);
  breakawayPivot.add(postMesh);
  postGeo.dispose();

  // Rear reflector strip on post for back_34 visual richness + night glow
  const reflHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.56, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const reflHousing = makeMesh('post_rear_reflector_frame', reflHousingGeo, matSteel);
  reflHousing.position.set(0, toLocalY(L.shelfY - 0.24 * S), -L.postD * 0.5 - 0.005 * S);
  breakawayPivot.add(reflHousing);
  reflHousingGeo.dispose();

  const reflLensGeo = makeRoundedBox(L.postW * 0.38, 0.105 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const reflLens = makeMesh('post_rear_reflector_lens', reflLensGeo, matBeacon, false);
  reflLens.position.set(0, toLocalY(L.shelfY - 0.24 * S), -L.postD * 0.5 - 0.013 * S);
  breakawayPivot.add(reflLens);
  reflLensGeo.dispose();

  // Cantilevered mounting shelf + diagonal knee-brace
  const shelfGeo = makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.009 * S, 2, smooth);
  const shelfMesh = markNamedPart(makeMesh('mailbox_shelf', shelfGeo, matPost));
  shelfMesh.position.set(0, toLocalY(L.shelfY), 0.045 * S);
  breakawayPivot.add(shelfMesh);
  shelfGeo.dispose();

  makeStrutBetween(
    'shelf_knee_brace',
    [0, toLocalY(L.shelfY - 0.26 * S), L.postD * 0.42],
    [0, toLocalY(L.shelfY - L.shelfH * 0.35), L.shelfD * 0.36],
    [0.028 * S, 0.024 * S],
    matPost,
    { embed: 0.018 * S, radialSeg: 8, parent: breakawayPivot }
  );

  const braceBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const braceBot = makeMesh('brace_bracket_bot', braceBracketGeo, matSteel);
  braceBot.position.set(0, toLocalY(L.shelfY - 0.26 * S), L.postD * 0.5 + 0.006 * S);
  breakawayPivot.add(braceBot);
  const braceTop = makeMesh('brace_bracket_top', braceBracketGeo, matSteel);
  braceTop.position.set(0, toLocalY(L.shelfY - L.shelfH * 0.5 - 0.008 * S), L.shelfD * 0.35);
  breakawayPivot.add(braceTop);
  braceBracketGeo.dispose();

  // Rear solar cap beacon behind the mailbox on shelf tail (back_34 & top_down focal detail)
  const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.072 * S, 0.007 * S, 1, 2.8));
  const capBase = makeMesh('solar_cap_base', capBaseGeo, matSteel);
  capBase.position.set(0, toLocalY(L.shelfY + L.shelfH * 0.5 + 0.008 * S), -L.boxD * 0.5 - 0.032 * S);
  breakawayPivot.add(capBase);
  capBaseGeo.dispose();

  const capGlowGeo = makeRoundedBox(0.054 * S, 0.014 * S, 0.054 * S, 0.004 * S, 1, 2.4);
  const capGlow = makeMesh('solar_cap_beacon', capGlowGeo, matBeacon, false);
  capGlow.position.set(0, toLocalY(L.shelfY + L.shelfH * 0.5 + 0.024 * S), -L.boxD * 0.5 - 0.032 * S);
  breakawayPivot.add(capGlow);
  capGlowGeo.dispose();

  // 3. Main Hollow Arched Mailbox Shell (watertight extruded tunnel + sealed rear arch plate)
  const outerPts = buildArchProfile(L.boxW * 0.5, L.boxSideH, 0);
  const innerPts = buildArchProfile(L.boxW * 0.5, L.boxSideH, L.wallT);
  const shellGeo = makeBeveledExtrude(outerPts, L.boxD, 0.006 * S, {
    axis: 'z',
    holes: [innerPts],
    bevelSegments: 2
  });
  const shellMesh = markNamedPart(makeMesh('mailbox_shell', shellGeo, matBody));
  shellMesh.position.set(0, toLocalY(L.boxBotY), 0.045 * S);
  breakawayPivot.add(shellMesh);
  shellGeo.dispose();

  const rearCapPts = buildArchProfile(L.boxW * 0.5 - 0.003 * S, L.boxSideH, 0);
  const rearCapGeo = makeBeveledExtrude(rearCapPts, L.wallT * 1.4, 0.005 * S, { axis: 'z', bevelSegments: 1 });
  const rearCapMesh = markNamedPart(makeMesh('mailbox_rear_cap', rearCapGeo, matBody));
  rearCapMesh.position.set(0, toLocalY(L.boxBotY), 0.045 * S - L.boxD * 0.5 + L.wallT * 0.7);
  breakawayPivot.add(rearCapMesh);
  rearCapGeo.dispose();

  // Raised metal trim ribs around front and rear of mailbox shell
  const ribOuter = buildArchProfile(L.boxW * 0.5 + 0.008 * S, L.boxSideH, 0);
  const ribInner = buildArchProfile(L.boxW * 0.5 - 0.004 * S, L.boxSideH, 0.004 * S);
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribOuter, 0.026 * S, 0.004 * S, {
    axis: 'z',
    holes: [ribInner],
    bevelSegments: 1
  }));
  for (const [rIdx, rz] of [[1, 0.045 * S + L.boxD * 0.5 - 0.028 * S], [2, 0.045 * S - L.boxD * 0.5 + 0.028 * S]]) {
    const rib = makeMesh(`mailbox_trim_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(0, toLocalY(L.boxBotY), rz);
    breakawayPivot.add(rib);
  }
  ribGeo.dispose();

  // Top-front spring latch catch
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const latchMesh = makeMesh('mailbox_top_latch', latchGeo, matBrass);
  latchMesh.position.set(0, toLocalY(L.boxTopY + 0.006 * S), 0.045 * S + L.boxD * 0.5 - 0.006 * S);
  breakawayPivot.add(latchMesh);
  latchGeo.dispose();

  // Crisp side address number decals on +X and -X side walls
  const matNumberDecal = makeCanvasDecal('mat_mb_number_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('428', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OAK LANE', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.15 });

  mountSurfaceDecal('mailbox_number_l', shellMesh, matNumberDecal, [0.16 * S, 0.078 * S], {
    face: '+x',
    offsetUV: [-0.04 * S, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: breakawayPivot
  });
  mountSurfaceDecal('mailbox_number_r', shellMesh, matNumberDecal, [0.16 * S, 0.078 * S], {
    face: '-x',
    offsetUV: [0.04 * S, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: breakawayPivot
  });

  // Interior mail letters & parcel (revealed when door opens)
  const envGeo = makeRoundedBox(0.145 * S, 0.012 * S, 0.20 * S, 0.003 * S, 1, 2.4);
  const env1 = markNamedPart(makeMesh('interior_letter_1', envGeo, matPaper));
  env1.position.set(-0.012 * S, toLocalY(L.boxBotY + L.wallT + 0.008 * S), 0.045 * S + 0.04 * S);
  env1.rotation.y = 0.09;
  breakawayPivot.add(env1);

  const env2 = makeMesh('interior_letter_2', envGeo, matPaper);
  env2.position.set(0.014 * S, toLocalY(L.boxBotY + L.wallT + 0.022 * S), 0.045 * S + 0.01 * S);
  env2.rotation.set(0.04, -0.14, 0.06);
  breakawayPivot.add(env2);
  envGeo.dispose();

  const parcelGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.14 * S, 0.008 * S, 1, 2.6);
  const parcel = makeMesh('interior_mail_parcel', parcelGeo, matPost);
  parcel.position.set(0, toLocalY(L.boxBotY + L.wallT + 0.036 * S), 0.045 * S - 0.13 * S);
  breakawayPivot.add(parcel);
  parcelGeo.dispose();

  // 4. Hinged Front Mailbox Door (bottom-front hinge, positive +X rotation swings forward & down)
  const doorHingeZ = 0.045 * S + L.boxD * 0.5 + 0.005 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('mailbox_door_pivot', breakawayPivot, [0, toLocalY(L.boxBotY + L.wallT * 0.5), doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [openAmount * (105 * Math.PI / 180), 0, 0] });

  const doorPts = buildArchProfile(L.boxW * 0.5 + 0.004 * S, L.boxSideH, 0);
  const doorPanelGeo = makeBeveledExtrude(doorPts, L.doorThick, 0.005 * S, { axis: 'z', bevelSegments: 2 });
  const doorPanel = markNamedPart(makeMesh('mailbox_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(0, -L.wallT * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorEmbossPts = buildArchProfile(L.boxW * 0.36, L.boxSideH * 0.78, 0);
  const doorEmbossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorEmbossPts, 0.010 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const doorEmboss = makeMesh('mailbox_door_emboss', doorEmbossGeo, matTrim);
  doorEmboss.position.set(0, 0.018 * S, L.doorThick + 0.004 * S);
  doorOffset.add(doorEmboss);
  doorEmbossGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const doorHandle = markNamedPart(makeMesh('mailbox_door_handle', handleGeo, matBrass));
  doorHandle.position.set(0, L.boxH - 0.024 * S, L.doorThick + 0.018 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.boxW * 0.78, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('mailbox_door_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(0, 0, 0);
  doorOffset.add(hingePin);
  hingePinGeo.dispose();

  // 5. Hinged Red Mail Flag Lever (standard lever_pivot on +X side wall)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    breakawayPivot,
    [L.boxW * 0.5 + 0.012 * S, toLocalY(L.boxBotY + L.boxSideH * 0.48), 0.045 * S + L.boxD * 0.24],
    {
      role: 'flag_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: openAmount > 0.25 ? 0 : 1
    }
  ));
  const flagFoldRad = openAmount > 0.25 ? -(85 * Math.PI / 180) : 0;
  const flagOffset = makeOffsetGroup(leverPivot, 'flag_lever_offset', { rot: [flagFoldRad, 0, 0] });

  const flagHubGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 10);
  flagHubGeo.rotateZ(Math.PI * 0.5);
  const flagHub = makeMesh('flag_pivot_hub', flagHubGeo, matBrass);
  flagHub.position.set(-0.008 * S, 0, 0);
  flagOffset.add(flagHub);
  flagHubGeo.dispose();

  const flagArmGeo = makeRoundedBox(0.012 * S, 0.195 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  const flagArm = markNamedPart(makeMesh('flag_lever_arm', flagArmGeo, matFlag));
  flagArm.position.set(0.004 * S, 0.095 * S, 0);
  flagOffset.add(flagArm);
  flagArmGeo.dispose();

  const flagPennantGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.088 * S, 0.004 * S, 1, 2.6));
  const flagPennant = markNamedPart(makeMesh('flag_pennant', flagPennantGeo, matFlag));
  flagPennant.position.set(0.004 * S, 0.165 * S, -0.042 * S);
  flagOffset.add(flagPennant);
  flagPennantGeo.dispose();

  // 6. Optional Under-Shelf Side Newspaper Tube + Rolled Paper (structure knob)
  if (hasNewspaperTube) {
    const newsArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.8));
    for (const [bIdx, bz] of [[1, 0.045 * S + 0.11 * S], [2, 0.045 * S - 0.11 * S]]) {
      const arm = makeMesh(`news_bracket_${bIdx}`, newsArmGeo, matSteel);
      arm.position.set(-(L.postW * 0.5 + 0.025 * S), toLocalY(L.tubeY + L.tubeH * 0.5 + 0.006 * S), bz);
      breakawayPivot.add(arm);
    }
    newsArmGeo.dispose();

    const tubeGeo = makeRecessedPanel(L.tubeW, L.tubeH, L.tubeD, 0.014 * S, L.tubeD * 0.86, 0.010 * S, { upAxis: '+z' });
    const tubeMesh = markNamedPart(makeMesh('newspaper_tube', tubeGeo, matTube));
    tubeMesh.position.set(L.tubeX, toLocalY(L.tubeY), 0.045 * S);
    breakawayPivot.add(tubeMesh);
    tubeGeo.dispose();

    const rRoll = 0.032 * S;
    const rollGeo = new THREE.CylinderGeometry(rRoll, rRoll * 0.96, L.tubeD * 0.94, 12);
    rollGeo.rotateX(Math.PI * 0.5);
    const rollMesh = markNamedPart(makeMesh('rolled_newspaper', rollGeo, matPaper));
    rollMesh.position.set(L.tubeX, toLocalY(L.tubeY - L.tubeH * 0.12), 0.045 * S + 0.055 * S);
    breakawayPivot.add(rollMesh);
    rollGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(rRoll + 0.002 * S, 0.004 * S, 6, 14);
    const bandMesh = makeMesh('newspaper_rubber_band', bandGeo, matFlag);
    bandMesh.position.set(L.tubeX, toLocalY(L.tubeY - L.tubeH * 0.12), 0.045 * S + 0.145 * S);
    breakawayPivot.add(bandMesh);
    bandGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', breakawayPivot, [0, toLocalY(L.boxBotY + L.wallT + 0.045 * S), 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', breakawayPivot, [0, toLocalY(L.boxTopY), 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', breakawayPivot, [hasNewspaperTube ? L.tubeX : -(L.postW * 0.5 + 0.02 * S), toLocalY(L.tubeY), 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([footingMesh, flangeMesh, lowerCollar], {
    name: 'col_mailbox_footing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(breakawayPivot, {
    name: 'col_mailbox_upper',
    type: 'box',
    parentNode: breakawayPivot,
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