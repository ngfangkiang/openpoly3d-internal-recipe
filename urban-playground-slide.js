// Asset: urban_playground_slide | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Urban park playset featuring a bolted deck tower, wave U-trough chute, climbing ladder,
// interactive side panels, optional flared sun canopy, and asymmetric solar safety lamp.

export const meta = {
  id: 'urban_playground_slide',
  name: 'Urban Playground Slide',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_prop', 'playable_slide', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'park', 'playground', 'slide', 'recreation', 'kids', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground landing zone at the front exit of the slide chute',
    top_stack: 'Center of the elevated platform deck for standing characters or small props',
    seat_point_1: 'Launch lip at the top of the slide chute for seated sliding characters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_sunny',
      options: ['metro_sunny', 'botanical_park', 'pastel_plaza']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    chuteLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.65,
      step: 0.05
    },
    hasCanopyRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Sunny Metro Slide',
      values: { colorway: 'metro_sunny', accentColor: '', deckHeight: 1.35, chuteLength: 2.10, hasCanopyRoof: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Toddler Slide',
      values: { colorway: 'pastel_plaza', accentColor: '', deckHeight: 1.05, chuteLength: 1.65, hasCanopyRoof: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Park Tower Slide',
      values: { colorway: 'botanical_park', accentColor: '', deckHeight: 1.70, chuteLength: 2.65, hasCanopyRoof: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Park Lantern',
      values: { colorway: 'metro_sunny', accentColor: '#FF9E2C', deckHeight: 1.40, chuteLength: 2.15, hasCanopyRoof: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Sky Long Wave Slide',
      values: { colorway: 'botanical_park', accentColor: '#00E5FF', deckHeight: 1.25, chuteLength: 2.40, hasCanopyRoof: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_park_swing_set',
    'playground_spring_rider',
    'park_seesaw_plank',
    'urban_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_sunny', 'botanical_park', 'pastel_plaza'], 'metro_sunny');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckHeight = clamp(options.deckHeight, 1.05, 1.70, 1.35);
  const chuteLength = clamp(options.chuteLength, 1.65, 2.65, 2.10);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckHeight, chuteLength, hasCanopyRoof, nightMode, scale: scaleVal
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
    metro_sunny:    { chute: '#E84A3C', trim: '#F4B942', wood: '#A47144', steel: '#3B4859', pad: '#586470', padBorder: '#3C7A89', roof: '#2F6FD6', glow: '#FF9E2C', beadA: '#FF6B6B', beadB: '#4ECDC4', beadC: '#FFE66D' },
    botanical_park: { chute: '#F29F3D', trim: '#56A846', wood: '#8F6038', steel: '#37473F', pad: '#606B63', padBorder: '#4F7759', roof: '#2E6F40', glow: '#FFAE42', beadA: '#F29F3D', beadB: '#73C267', beadC: '#E2C285' },
    pastel_plaza:   { chute: '#3B9AE1', trim: '#FF85A1', wood: '#B88B61', steel: '#4B5568', pad: '#6D7280', padBorder: '#8D99AE', roof: '#FF7096', glow: '#00E5FF', beadA: '#FF85A1', beadB: '#72EFDD', beadC: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_sunny;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padH = 0.065 * S;
  const towerW = 1.18 * S;
  const towerD = 1.16 * S;
  const deckY = padH + deckHeight * S;
  const deckThick = 0.095 * S;
  const postW = 0.115 * S;
  const postInset = 0.08 * S;
  const postX = towerW * 0.5 - postInset;
  const postHalfZ = towerD * 0.5 - postInset;
  const chuteRunZ = chuteLength * S;
  const ladderRunZ = clamp(deckHeight * 0.52, 0.56, 0.92, 0.70) * S;
  const totalSpanZ = ladderRunZ + towerD + chuteRunZ;
  const towerZ = -totalSpanZ * 0.5 + ladderRunZ + towerD * 0.5;
  const towerFrontZ = towerZ + towerD * 0.5;
  const towerRearZ = towerZ - towerD * 0.5;

  const chuteHalfW = 0.34 * S;
  const chuteWallT = 0.055 * S;
  const chuteBedT = 0.058 * S;
  const chuteSideH = 0.24 * S;
  const chuteStartZ = towerFrontZ - 0.06 * S;
  const chuteEndZ = towerFrontZ + chuteRunZ;
  const chuteStartY = deckY - chuteBedT;
  const chuteEndY = padH + 0.24 * S;

  const guardH = 0.78 * S;
  const panelThick = 0.075 * S;
  const panelRecess = 0.028 * S;
  const canopyEaveY = deckY + 1.38 * S;
  const roofPitchH = 0.56 * S;
  const roofW = towerW + 0.34 * S;
  const roofD = towerD + 0.32 * S;
  const roofThick = 0.065 * S;
  const openPostTopY = deckY + 0.90 * S;
  const postTopY = hasCanopyRoof ? (canopyEaveY + 0.04 * S) : openPostTopY;

  const ladderHalfW = 0.30 * S;
  const ladderFootZ = towerRearZ - ladderRunZ;
  const rungCount = clampInt(Math.round(deckHeight * 3.6), 4, 6, 5);

  const padW = towerW + 0.56 * S;
  const padD = totalSpanZ + 0.58 * S;
  const padCenterZ = (ladderFootZ + chuteEndZ) * 0.5;

  const rRail = 0.026 * S;
  const rFlange = 0.095 * S;
  const rBolt = 0.013 * S;
  const rBead = 0.044 * S;
  const rLamp = 0.085 * S;
  const rFinial = 0.068 * S;

  const chutePitchRad = Math.atan2(chuteStartY - chuteEndY, chuteEndZ - chuteStartZ);
  const ladderPitchRad = Math.atan2(deckY - padH, ladderRunZ);

  const L = strictLayout({
    S, padH, padW, padD, padCenterZ,
    towerW, towerD, towerZ, towerFrontZ, towerRearZ,
    deckY, deckThick, postW, postInset, postX, postHalfZ, postTopY, openPostTopY,
    chuteRunZ, chuteHalfW, chuteWallT, chuteBedT, chuteSideH,
    chuteStartZ, chuteEndZ, chuteStartY, chuteEndY, chutePitchRad,
    guardH, panelThick, panelRecess,
    canopyEaveY, roofPitchH, roofW, roofD, roofThick,
    ladderHalfW, ladderRunZ, ladderFootZ, ladderPitchRad, rungCount,
    rRail, rFlange, rBolt, rBead, rLamp, rFinial
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matChute = makeMat('mat_slide_chute', 'primary_surface', {
    color: pal.chute, roughness: 0.24, metalness: 0.06,
    clearcoat: 0.55, clearcoatRoughness: 0.18, surfaceFinish: 'glossy'
  });
  const matRoof = makeMat('mat_slide_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.38, metalness: 0.05, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_slide_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matWood = makeMat('mat_slide_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.38
  });
  const matSteel = makeMat('mat_slide_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPad = makeMat('mat_slide_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.42
  });
  const matPadBorder = makeMat('mat_slide_pad_border', 'secondary_trim', {
    color: pal.padBorder, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matBeadA = makeMat('mat_slide_bead_a', 'cloth_accent', { color: pal.beadA, roughness: 0.36, metalness: 0.04 });
  const matBeadB = makeMat('mat_slide_bead_b', 'cloth_accent', { color: pal.beadB, roughness: 0.36, metalness: 0.04 });
  const matBeadC = makeMat('mat_slide_bead_c', 'cloth_accent', { color: pal.beadC, roughness: 0.36, metalness: 0.04 });
  const matGlass = makeMat('mat_slide_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_slide_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_sunny;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slide_chute) matByName.mat_slide_chute.color.set(p.chute);
    if (matByName.mat_slide_roof) matByName.mat_slide_roof.color.set(p.roof);
    if (matByName.mat_slide_trim) matByName.mat_slide_trim.color.set(p.trim);
    if (matByName.mat_slide_wood) matByName.mat_slide_wood.color.set(p.wood);
    if (matByName.mat_slide_steel) matByName.mat_slide_steel.color.set(p.steel);
    if (matByName.mat_slide_pad) matByName.mat_slide_pad.color.set(p.pad);
    if (matByName.mat_slide_pad_border) matByName.mat_slide_pad_border.color.set(p.padBorder);
    if (matByName.mat_slide_bead_a) matByName.mat_slide_bead_a.color.set(p.beadA);
    if (matByName.mat_slide_bead_b) matByName.mat_slide_bead_b.color.set(p.beadB);
    if (matByName.mat_slide_bead_c) matByName.mat_slide_bead_c.color.set(p.beadC);
    if (matByName.mat_slide_glow) {
      matByName.mat_slide_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slide_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_slide_glow, gHex, 1.45);
    }
  });

  // 1. Ground EPDM rubber safety pad + perimeter curb strips
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.024 * S, 2, smooth);
  const padMesh = markNamedPart(makeMesh('slide_safety_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, L.padCenterZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const curbThick = 0.048 * S;
  const curbH = L.padH * 0.78;
  const curbFBGeo = makeRoundedBox(L.padW + 0.06 * S, curbH, curbThick, 0.012 * S, 1, 2.4);
  for (const [sz, tag] of [[-1, 'rear'], [1, 'front']]) {
    const curb = makeMesh(`pad_curb_${tag}`, curbFBGeo, matPadBorder);
    curb.position.set(0, curbH * 0.5, L.padCenterZ + sz * (L.padD * 0.5 + curbThick * 0.25));
    animGroup.add(curb);
  }
  curbFBGeo.dispose();

  const curbLRGeo = makeRoundedBox(curbThick, curbH, L.padD - 0.04 * S, 0.012 * S, 1, 2.4);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const curb = makeMesh(`pad_curb_${tag}`, curbLRGeo, matPadBorder);
    curb.position.set(sx * (L.padW * 0.5 + curbThick * 0.25), curbH * 0.5, L.padCenterZ);
    animGroup.add(curb);
  }
  curbLRGeo.dispose();

  // 2. Four bolted corner posts + anchor flanges + rivets
  const postH = L.postTopY - L.padH + 0.02 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.022 * S, 2, smooth));
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.022 * S], [L.rFlange * 0.72, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.postW * 0.54, 0], [L.postW * 0.54, 0.026 * S], [L.rFinial * 0.72, 0.045 * S],
    [L.rFinial, 0.095 * S], [L.rFinial * 0.68, 0.145 * S], [0, 0.162 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.postX;
      const pz = L.towerZ + sz * L.postHalfZ;
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const post = makeMesh(`tower_post_${pTag}`, postGeo, matSteel);
      post.position.set(px, L.padH - 0.02 * S + postH * 0.5, pz);
      animGroup.add(post);

      const flange = makeMesh(`post_flange_${pTag}`, flangeGeo, matTrim);
      flange.position.set(px, L.padH - 0.006 * S, pz);
      animGroup.add(flange);

      for (const bAng of [Math.PI * 0.25, Math.PI * 1.25]) {
        const bolt = makeMesh(`post_bolt_${pTag}_${bAng > 1 ? 'a' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(px + Math.cos(bAng) * L.rFlange * 0.68, L.padH + 0.022 * S, pz + Math.sin(bAng) * L.rFlange * 0.68);
        animGroup.add(bolt);
      }

      if (!hasCanopyRoof) {
        const finial = makeMesh(`post_finial_${pTag}`, finialGeo, matTrim);
        finial.position.set(px, L.postTopY - 0.012 * S, pz);
        animGroup.add(finial);
      }
    }
  }
  postGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose(); finialGeo.dispose();

  // 3. Elevated platform deck + perimeter apron + under-deck cross bracing + deck threshold LED
  const deckGeo = makeRoundedBox(L.towerW, L.deckThick, L.towerD, 0.018 * S, 2, smooth);
  const deckMesh = markNamedPart(makeMesh('tower_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY - L.deckThick * 0.5, L.towerZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.04 * S, 0.068 * S, L.towerD - 0.04 * S, 0.014 * S, 1, 2.4));
  const apronMesh = makeMesh('tower_deck_apron', apronGeo, matTrim);
  apronMesh.position.set(0, L.deckY - L.deckThick - 0.026 * S, L.towerZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const deckLedGeo = makeRoundedBox(L.chuteHalfW * 1.65, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  const deckLed = makeMesh('deck_threshold_led', deckLedGeo, matGlow, false);
  deckLed.position.set(0, L.deckY - 0.014 * S, L.towerFrontZ + 0.006 * S);
  animGroup.add(deckLed);
  deckLedGeo.dispose();

  makeStrutBetween('under_brace_l', [L.postX, L.padH + 0.22 * S, L.towerZ - L.postHalfZ], [L.postX, L.deckY - L.deckThick, L.towerZ + L.postHalfZ], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('under_brace_r', [-L.postX, L.padH + 0.22 * S, L.towerZ - L.postHalfZ], [-L.postX, L.deckY - L.deckThick, L.towerZ + L.postHalfZ], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('under_tie_rear', [-L.postX, L.padH + 0.36 * S, L.towerZ - L.postHalfZ], [L.postX, L.padH + 0.36 * S, L.towerZ - L.postHalfZ], 0.022 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

  // 4. Side safety guard panels (+X sign panel, -X tactile abacus panel) + front safety bar
  const panelSpanZ = L.towerD - L.postInset * 2 - L.postW * 0.65;
  const panelCenterY = L.deckY + L.guardH * 0.5 - 0.01 * S;

  const guardLGeo = makeRecessedPanel(L.panelThick, L.guardH, panelSpanZ, 0.095 * S, L.panelRecess, 0.014 * S, { upAxis: '+x' });
  const guardL = markNamedPart(makeMesh('guard_panel_l', guardLGeo, matWood));
  guardL.position.set(L.postX, panelCenterY, L.towerZ);
  animGroup.add(guardL);
  guardLGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_slide_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4B942';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E84A3C';
    ctx2d.fillRect(28, h * 0.56, w - 56, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLAY ZONE', w * 0.5, h * 0.56 + 22, w - 72);
    ctx2d.fillStyle = '#3B4859';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('URBAN PARK', w * 0.5, h * 0.84, w - 56);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('guard_sign_decal', guardL, matSignDecal, [panelSpanZ * 0.68, L.guardH * 0.68], {
    face: '+x',
    insideRecess: true,
    recessDepth: L.panelRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const guardRGeo = makeRecessedPanel(L.panelThick, L.guardH, panelSpanZ, 0.095 * S, L.panelRecess, 0.014 * S, { upAxis: '-x' });
  const guardR = markNamedPart(makeMesh('guard_panel_r', guardRGeo, matWood));
  guardR.position.set(-L.postX, panelCenterY, L.towerZ);
  animGroup.add(guardR);
  guardRGeo.dispose();

  const beadGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rBead * 0.72, -0.026 * S], [L.rBead, 0],
    [L.rBead * 0.72, 0.026 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  beadGeo.rotateX(Math.PI * 0.5);
  const beadMats = [matBeadA, matBeadB, matBeadC];
  const abacusX = -L.postX - L.panelThick * 0.5 + L.panelRecess * 0.45;
  for (let row = 0; row < 3; row++) {
    const ry = panelCenterY + (row - 1) * (L.guardH * 0.22);
    makeStrutBetween(`abacus_rod_${row + 1}`, [abacusX, ry, L.towerZ - panelSpanZ * 0.36], [abacusX, ry, L.towerZ + panelSpanZ * 0.36], 0.012 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
    for (let col = 0; col < 3; col++) {
      const bz = L.towerZ + (col - 1) * (panelSpanZ * 0.19) + (row === 1 ? 0.03 * S : -0.02 * S);
      const bead = makeMesh(`abacus_bead_${row + 1}_${col + 1}`, beadGeo, beadMats[(row + col) % 3]);
      bead.position.set(abacusX, ry, bz);
      animGroup.add(bead);
    }
  }
  beadGeo.dispose();

  // Front entry safety arch bar above slide entrance
  const archY = L.deckY + L.guardH * 0.94;
  const entryArchGeo = makeTaperedTube([
    [-L.postX, archY - 0.14 * S, L.towerZ + L.postHalfZ],
    [-L.postX * 0.65, archY + 0.04 * S, L.towerZ + L.postHalfZ + 0.04 * S],
    [0, archY + 0.10 * S, L.towerZ + L.postHalfZ + 0.06 * S],
    [L.postX * 0.65, archY + 0.04 * S, L.towerZ + L.postHalfZ + 0.04 * S],
    [L.postX, archY - 0.14 * S, L.towerZ + L.postHalfZ]
  ], L.rRail, lodSeg(18, 12), lodSeg(8, 6));
  const entryArch = markNamedPart(makeMesh('slide_entry_bar', entryArchGeo, matTrim));
  animGroup.add(entryArch);
  entryArchGeo.dispose();

  // 5. Wave U-trough slide chute + twin safety handrails + exit support A-frame
  const evalChutePoint = (t) => {
    const s = t * t * (3 - 2 * t);
    const wave = Math.sin(t * Math.PI * 2) * 0.045 * S * Math.sin(t * Math.PI);
    const y = L.chuteStartY + (L.chuteEndY - L.chuteStartY) * s + wave;
    const z = L.chuteStartZ + (L.chuteEndZ - L.chuteStartZ) * t;
    return [0, y, z];
  };

  const chutePath = [];
  const chuteSamples = 18;
  for (let i = 0; i <= chuteSamples; i++) {
    chutePath.push(evalChutePoint(i / chuteSamples));
  }

  const hw = L.chuteHalfW;
  const iw = hw - L.chuteWallT;
  const bt = L.chuteBedT;
  const wh = L.chuteSideH;
  const chuteProfile = [
    [-hw * 0.86, 0],
    [ hw * 0.86, 0],
    [ hw, bt * 0.8],
    [ hw, wh * 0.92],
    [ hw - L.chuteWallT * 0.45, wh],
    [ iw, wh * 0.92],
    [ iw, bt * 1.15],
    [ iw * 0.72, bt],
    [-iw * 0.72, bt],
    [-iw, bt * 1.15],
    [-iw, wh * 0.92],
    [-hw + L.chuteWallT * 0.45, wh],
    [-hw, wh * 0.92],
    [-hw, bt * 0.8]
  ];

  const chuteGeo = makeLoftSurface(chutePath, [
    { t: 0.0, profile: chuteProfile, scaleX: 1.0, scaleY: 1.0 },
    { t: 0.5, profile: chuteProfile, scaleX: 1.0, scaleY: 1.0 },
    { t: 1.0, profile: chuteProfile, scaleX: 1.04, scaleY: 0.92 }
  ], {
    tubularSeg: lodSeg(24, 14),
    radialSeg: chuteProfile.length,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const chuteMesh = markNamedPart(makeMesh('slide_chute_body', chuteGeo, matChute));
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  for (const sx of [-1, 1]) {
    const railPts = chutePath.map(([, py, pz], idx) => {
      const t = idx / chuteSamples;
      return [sx * (hw - L.chuteWallT * 0.45), py + wh + 0.012 * S - t * 0.015 * S, pz];
    });
    const railGeo = makeTaperedTube(railPts, 0.022 * S, lodSeg(18, 10), lodSeg(8, 6));
    const railMesh = makeMesh(`slide_chute_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const supPt = evalChutePoint(0.86);
  const supFootGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.075 * S, 0.022 * S], [0.048 * S, 0.040 * S], [0, 0.040 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const legTop = [sx * (hw * 0.62), supPt[1] + 0.02 * S, supPt[2]];
    const legBot = [sx * (hw * 0.78), L.padH - 0.012 * S, supPt[2] + 0.04 * S];
    makeStrutBetween(`chute_support_leg_${sx > 0 ? 'l' : 'r'}`, legTop, legBot, 0.032 * S, matSteel, { embed: 0.018 * S, parent: animGroup });

    const sFoot = makeMesh(`chute_support_foot_${sx > 0 ? 'l' : 'r'}`, supFootGeo, matTrim);
    sFoot.position.set(legBot[0], L.padH - 0.005 * S, legBot[2]);
    animGroup.add(sFoot);
  }
  supFootGeo.dispose();

  // 6. Rear angled climbing ladder with curved safety grab handles + ribbed steps
  for (const sx of [-1, 1]) {
    const lx = sx * L.ladderHalfW;
    const stringerPts = [
      [lx, L.padH - 0.015 * S, L.ladderFootZ],
      [lx, (L.padH + L.deckY) * 0.5, (L.ladderFootZ + L.towerRearZ) * 0.5],
      [lx, L.deckY, L.towerRearZ + 0.02 * S],
      [lx, L.deckY + 0.48 * S, L.towerRearZ + 0.04 * S],
      [sx * (L.postX - 0.02 * S), L.deckY + 0.56 * S, L.towerZ - L.postHalfZ]
    ];
    const stringerGeo = makeTaperedTube(stringerPts, L.rRail * 1.15, lodSeg(20, 12), lodSeg(8, 6));
    const stringerMesh = markNamedPart(makeMesh(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matTrim));
    animGroup.add(stringerMesh);
    stringerGeo.dispose();
  }

  const rungW = L.ladderHalfW * 2 - L.rRail * 0.5;
  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(rungW, 0.042 * S, 0.115 * S, 0.010 * S, 1, 2.4));
  for (let i = 1; i <= L.rungCount; i++) {
    const u = i / (L.rungCount + 0.8);
    const ry = L.padH + (L.deckY - L.padH) * u;
    const rz = L.ladderFootZ + (L.towerRearZ - L.ladderFootZ) * u;
    const rung = makeMesh(`ladder_rung_${i}`, rungGeo, matSteel);
    rung.position.set(0, ry, rz);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // 7. Optional flared sun canopy roof (structure knob adds/removes roof assembly)
  if (hasCanopyRoof) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.055 * S, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('canopy_flared_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.canopyEaveY, L.towerZ);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.canopyEaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.055 * S, 'z') + L.roofThick * 0.45;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, L.roofD + 0.06 * S, 0.018 * S, 1, 2.4));
    const ridgeMesh = makeMesh('canopy_ridge_cap', ridgeGeo, matTrim);
    ridgeMesh.position.set(0, ridgeY, L.towerZ);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const gableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.12 * S, 0.16 * S, 0.055 * S, 0.014 * S, 1, 2.4));
    for (const [sz, tag] of [[-1, 'rear'], [1, 'front']]) {
      const gable = makeMesh(`canopy_fascia_${tag}`, gableGeo, matTrim);
      gable.position.set(0, L.canopyEaveY + 0.04 * S, L.towerZ + sz * (L.postHalfZ));
      animGroup.add(gable);
    }
    gableGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.052 * S, 0.055 * S], [0.072 * S, 0.11 * S],
      [0.036 * S, 0.175 * S], [0.016 * S, 0.25 * S], [0, 0.275 * S]
    ], lodSeg(12, 8));
    const spireMesh = markNamedPart(makeMesh('canopy_finial_spire', spireGeo, matChute));
    spireMesh.position.set(0, ridgeY + 0.025 * S, L.towerZ);
    animGroup.add(spireMesh);
    spireGeo.dispose();
  }

  // 8. Hero asymmetric solar park safety lamp on front-left (+X, +Z) tower post
  const lampMountY = hasCanopyRoof ? (L.canopyEaveY - 0.18 * S) : (L.openPostTopY - 0.12 * S);
  const lampHeadX = L.postX + 0.30 * S;
  const lampHeadY = lampMountY + 0.14 * S;
  const lampHeadZ = L.towerZ + L.postHalfZ + 0.08 * S;

  const armGeo = makeTaperedTube([
    [L.postX + 0.02 * S, lampMountY, L.towerZ + L.postHalfZ],
    [L.postX + 0.18 * S, lampMountY + 0.14 * S, L.towerZ + L.postHalfZ + 0.04 * S],
    [lampHeadX, lampHeadY + 0.05 * S, lampHeadZ],
    [lampHeadX, lampHeadY, lampHeadZ]
  ], 0.020 * S, lodSeg(14, 10), lodSeg(8, 6));
  const armMesh = markNamedPart(makeMesh('solar_lamp_bracket', armGeo, matSteel));
  animGroup.add(armMesh);
  armGeo.dispose();

  const lampCapGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.25, 0], [L.rLamp * 1.15, 0.032 * S], [L.rLamp * 0.45, 0.068 * S], [0, 0.074 * S]
  ], lodSeg(14, 8));
  const lampCap = makeMesh('solar_lamp_cap', lampCapGeo, matSteel);
  lampCap.position.set(lampHeadX, lampHeadY - 0.02 * S, lampHeadZ);
  animGroup.add(lampCap);
  lampCapGeo.dispose();

  const lampCoreGeo = new THREE.SphereGeometry(L.rLamp * 0.56, 12, 10);
  const lampCore = markNamedPart(makeMesh('solar_lamp_core', lampCoreGeo, matGlow, false));
  lampCore.position.set(lampHeadX, lampHeadY - L.rLamp * 0.78, lampHeadZ);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampGlobeGeo = new THREE.SphereGeometry(L.rLamp * 0.92, 14, 12);
  const lampGlobe = makeMesh('solar_lamp_globe', lampGlobeGeo, matGlass, false);
  lampGlobe.position.set(lampHeadX, lampHeadY - L.rLamp * 0.78, lampHeadZ);
  animGroup.add(lampGlobe);
  lampGlobeGeo.dispose();

  // 9. Standard sockets & analytical OBB colliders
  addSocket('front_entry', animGroup, [0, L.padH, L.chuteEndZ + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, L.towerZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('seat_point_1', animGroup, [0, L.deckY + 0.04 * S, L.towerFrontZ], [0, 0, 0], {
    accepts: ['character_rider']
  });

  const towerColTopY = hasCanopyRoof ? (L.canopyEaveY + L.roofPitchH) : (L.openPostTopY + 0.16 * S);
  addCollider({
    name: 'col_slide_tower',
    type: 'box',
    parentNode: animGroup,
    center: [0, towerColTopY * 0.5, L.towerZ],
    halfExtents: [L.towerW * 0.54, towerColTopY * 0.5, L.towerD * 0.54],
    layer: 'prop'
  });

  const chuteMidZ = (L.chuteStartZ + L.chuteEndZ) * 0.5;
  const chuteMidY = (L.chuteStartY + L.chuteEndY) * 0.5 + L.chuteSideH * 0.45;
  const chuteDiagLen = Math.hypot(L.chuteEndZ - L.chuteStartZ, L.chuteStartY - L.chuteEndY);
  addCollider({
    name: 'col_slide_chute',
    type: 'box',
    parentNode: animGroup,
    center: [0, chuteMidY, chuteMidZ],
    rot: [L.chutePitchRad, 0, 0],
    halfExtents: [L.chuteHalfW + 0.02 * S, L.chuteSideH * 0.65, chuteDiagLen * 0.5],
    layer: 'prop'
  });

  const ladderMidZ = (L.ladderFootZ + L.towerRearZ) * 0.5;
  const ladderMidY = (L.padH + L.deckY) * 0.5;
  const ladderDiagLen = Math.hypot(L.ladderRunZ, L.deckY - L.padH);
  addCollider({
    name: 'col_slide_ladder',
    type: 'box',
    parentNode: animGroup,
    center: [0, ladderMidY, ladderMidZ],
    rot: [-L.ladderPitchRad, 0, 0],
    halfExtents: [L.ladderHalfW + 0.04 * S, 0.09 * S, ladderDiagLen * 0.5],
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