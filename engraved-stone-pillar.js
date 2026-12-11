// Asset: engraved_stone_pillar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: static_diorama | 4-Sided Carved Rune Pillar

export const meta = {
  id: 'engraved_stone_pillar',
  name: 'Engraved Stone Pillar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'night_glow', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['dungeon', 'pillar', 'stone', 'engraved', 'rune', 'ruins', 'ancient', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the capital for placing torches, arcane orbs, or small relics',
    slot_1: 'Front plinth offering ledge for candles, scrolls, or dungeon pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_slate',
      options: ['ancient_slate', 'sunlit_sandstone', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.2,
      max: 3.8,
      step: 0.2
    },
    hasCrownBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVineAndRubble: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ancient Slate Rune Pillar',
      values: { colorway: 'ancient_slate', accentColor: '', pillarHeight: 3.0, hasCrownBrazier: true, hasVineAndRubble: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Sandstone Column',
      values: { colorway: 'sunlit_sandstone', accentColor: '', pillarHeight: 2.2, hasCrownBrazier: false, hasVineAndRubble: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Monolith',
      values: { colorway: 'ancient_slate', accentColor: '', pillarHeight: 3.8, hasCrownBrazier: true, hasVineAndRubble: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Arcane Beacon',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', pillarHeight: 3.2, hasCrownBrazier: true, hasVineAndRubble: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Desert Ruin Pillar',
      values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', pillarHeight: 2.8, hasCrownBrazier: false, hasVineAndRubble: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'carved_stone_altar',
    'wall_mounted_torch',
    'mossy_dungeon_rubble'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_slate', 'sunlit_sandstone', 'obsidian_crypt'], 'ancient_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.2, 3.8, 3.0);
  const hasCrownBrazier = options.hasCrownBrazier !== undefined ? Boolean(options.hasCrownBrazier) : true;
  const hasVineAndRubble = options.hasVineAndRubble !== undefined ? Boolean(options.hasVineAndRubble) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasCrownBrazier, hasVineAndRubble, nightMode, scale: scaleVal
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
    ancient_slate:    { stone: '#7C8592', trim: '#5B636E', metal: '#B58B47', moss: '#4C8F4A', rune: '#00E5FF', tabletBg: '#4E5661' },
    sunlit_sandstone: { stone: '#C9AE82', trim: '#A6885B', metal: '#C8923E', moss: '#659648', rune: '#FF9E2C', tabletBg: '#8F734A' },
    obsidian_crypt:   { stone: '#464C58', trim: '#313640', metal: '#8894A4', moss: '#3B6E5C', rune: '#FF3B6B', tabletBg: '#272C36' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = pillarHeight * S;
  const plinthLowW = 1.18 * S;
  const plinthLowH = 0.20 * S;
  const plinthMidW = 0.98 * S;
  const plinthMidH = 0.18 * S;
  const plinthCollarW = 0.84 * S;
  const plinthCollarH = 0.12 * S;
  const plinthTopY = plinthLowH + plinthMidH + plinthCollarH - 0.04 * S;

  const capNeckH = 0.16 * S;
  const capAbacusW = 1.04 * S;
  const capAbacusH = 0.16 * S;
  const shaftW = 0.68 * S;
  const shaftTaper = 0.90;
  const shaftBotY = plinthTopY - 0.03 * S;
  const shaftH = Math.max(1.15 * S, totalH - plinthTopY - capNeckH - capAbacusH + 0.09 * S);
  const shaftTopY = shaftBotY + shaftH;
  const capNeckBotY = shaftTopY - 0.03 * S;
  const capAbacusBotY = capNeckBotY + capNeckH - 0.02 * S;
  const capTopY = capAbacusBotY + capAbacusH;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, totalH,
    plinthLowW, plinthLowH, plinthMidW, plinthMidH, plinthCollarW, plinthCollarH, plinthTopY,
    shaftW, shaftTaper, shaftBotY, shaftH, shaftTopY,
    capNeckH, capNeckBotY, capAbacusW, capAbacusH, capAbacusBotY, capTopY,
    smoothness, hasCrownBrazier, hasVineAndRubble
  });

  const evalShaftHalfW = (y) => {
    const t = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0.5);
    return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
  };

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_pillar_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.78, metalness: 0.02
  });
  const matRune = makeMat('mat_pillar_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEngraveDecal = makeCanvasDecal('mat_pillar_engrave_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tabletBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = '#A8B2BF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    const cx = w * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, 56);
    ctx2d.lineTo(cx, h - 56);
    ctx2d.stroke();

    const glyphYs = [0.22, 0.41, 0.60, 0.79];
    for (let i = 0; i < glyphYs.length; i++) {
      const gy = h * glyphYs[i];
      const rx = w * 0.22;
      const ry = h * 0.055;
      ctx2d.beginPath();
      if (i % 2 === 0) {
        ctx2d.moveTo(cx, gy - ry);
        ctx2d.lineTo(cx + rx, gy);
        ctx2d.lineTo(cx, gy + ry);
        ctx2d.lineTo(cx - rx, gy);
        ctx2d.closePath();
      } else {
        ctx2d.moveTo(cx - rx, gy - ry * 0.7);
        ctx2d.lineTo(cx, gy + ry * 0.8);
        ctx2d.lineTo(cx + rx, gy - ry * 0.7);
        ctx2d.moveTo(cx - rx * 0.65, gy - ry * 0.1);
        ctx2d.lineTo(cx + rx * 0.65, gy - ry * 0.1);
      }
      ctx2d.stroke();
    }

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 512,
    roughness: 0.42,
    metalness: 0.08,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_slate;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
    if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
    if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
    if (matByName.mat_pillar_rune) {
      matByName.mat_pillar_rune.color.set(gHex);
      setDayEmissive(matByName.mat_pillar_rune, gHex, 0.24);
      setNightEmissive(matByName.mat_pillar_rune, gHex, 1.45);
    }
    if (matByName.mat_pillar_engrave_decal) {
      setDayEmissive(matByName.mat_pillar_engrave_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_pillar_engrave_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Plinth Base
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowW, 0.042 * S, 2, L.smoothness));
  const plinthLow = markNamedPart(makeMesh('pillar_plinth_low', plinthLowGeo, matTrim));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidW, 0.036 * S, 2, L.smoothness));
  const plinthMid = markNamedPart(makeMesh('pillar_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthLowH - 0.02 * S + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarW, 0.03 * S, 2, L.smoothness, 0.90));
  const plinthCollar = markNamedPart(makeMesh('pillar_plinth_collar', plinthCollarGeo, matTrim));
  plinthCollar.position.set(0, L.plinthLowH + L.plinthMidH - 0.04 * S + L.plinthCollarH * 0.5, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.026 * S, 2, L.smoothness, 0.78));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const buttress = makeMesh(`pillar_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
      buttress.position.set(sx * (L.plinthMidW * 0.44), L.plinthLowH + 0.08 * S, sz * (L.plinthMidW * 0.44));
      animGroup.add(buttress);
    }
  }
  buttressGeo.dispose();

  // 2. Main Tapered Stone Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.055 * S, 2, L.smoothness, L.shaftTaper));
  const shaftMesh = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. 4-Sided Recessed Engraved Stone Tablets + Carved Rune Decals
  const tabletH = L.shaftH * 0.62;
  const tabletW = L.shaftW * 0.60;
  const tabletD = 0.072 * S;
  const tabletRecess = 0.028 * S;
  const tabletCenterY = L.shaftBotY + L.shaftH * 0.50;
  const tabletBotY = tabletCenterY - tabletH * 0.5;
  const tabletWallOffset = evalShaftHalfW(tabletBotY) + 0.016 * S;

  const tabletFaces = [
    { key: 'front', face: '+z', size: [tabletW, tabletH, tabletD], pos: [0, tabletCenterY, tabletWallOffset] },
    { key: 'back',  face: '-z', size: [tabletW, tabletH, tabletD], pos: [0, tabletCenterY, -tabletWallOffset] },
    { key: 'left',  face: '+x', size: [tabletD, tabletH, tabletW], pos: [tabletWallOffset, tabletCenterY, 0] },
    { key: 'right', face: '-x', size: [tabletD, tabletH, tabletW], pos: [-tabletWallOffset, tabletCenterY, 0] }
  ];

  for (const tf of tabletFaces) {
    const tGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      tf.size[0], tf.size[1], tf.size[2], 0.048 * S, tabletRecess, 0.014 * S, { upAxis: tf.face }
    ));
    const tMesh = markNamedPart(makeMesh(`pillar_tablet_${tf.key}`, tGeo, matTrim));
    tMesh.position.set(tf.pos[0], tf.pos[1], tf.pos[2]);
    animGroup.add(tMesh);
    tGeo.dispose();

    mountSurfaceDecal(`pillar_rune_decal_${tf.key}`, tMesh, matEngraveDecal, [tabletW - 0.11 * S, tabletH - 0.11 * S], {
      face: tf.face,
      insideRecess: true,
      recessDepth: tabletRecess,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 4. Forged Metal Collar Bands & 1.5x Domed Rivets
  const bandYs = [
    { tag: 'low',  y: L.shaftBotY + L.shaftH * 0.13 },
    { tag: 'high', y: L.shaftBotY + L.shaftH * 0.87 }
  ];
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  for (const b of bandYs) {
    const bHalfW = evalShaftHalfW(b.y) + 0.026 * S;
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bHalfW * 2, 0.095 * S, bHalfW * 2, 0.018 * S, 2, 2.8));
    const bandMesh = markNamedPart(makeMesh(`pillar_band_${b.tag}`, bGeo, matMetal));
    bandMesh.position.set(0, b.y, 0);
    animGroup.add(bandMesh);
    bGeo.dispose();

    const rOff = bHalfW * 0.52;
    for (const sgn of [-1, 1]) {
      const rF = makeMesh(`pillar_rivet_${b.tag}_f_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
      rF.position.set(sgn * rOff, b.y, bHalfW + 0.005 * S);
      const rB = makeMesh(`pillar_rivet_${b.tag}_b_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
      rB.position.set(sgn * rOff, b.y, -(bHalfW + 0.005 * S));
      const rL = makeMesh(`pillar_rivet_${b.tag}_l_${sgn > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rL.position.set(bHalfW + 0.005 * S, b.y, sgn * rOff);
      const rR = makeMesh(`pillar_rivet_${b.tag}_r_${sgn > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rR.position.set(-(bHalfW + 0.005 * S), b.y, sgn * rOff);
      animGroup.add(rF, rB, rL, rR);
    }
  }
  rivetGeo.dispose();

  // 5. Flared Capital Crown & Top Recessed Medallion
  const capNeckW = evalShaftHalfW(L.shaftTopY) * 2 + 0.08 * S;
  const capNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(capNeckW, L.capNeckH, capNeckW, 0.032 * S, 2, L.smoothness, 1.18));
  const capNeck = markNamedPart(makeMesh('pillar_capital_neck', capNeckGeo, matTrim));
  capNeck.position.set(0, L.capNeckBotY + L.capNeckH * 0.5, 0);
  animGroup.add(capNeck);
  capNeckGeo.dispose();

  const capAbacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capAbacusW, L.capAbacusH, L.capAbacusW, 0.038 * S, 2, L.smoothness));
  const capAbacus = markNamedPart(makeMesh('pillar_capital_abacus', capAbacusGeo, matStone));
  capAbacus.position.set(0, L.capAbacusBotY + L.capAbacusH * 0.5, 0);
  animGroup.add(capAbacus);
  capAbacusGeo.dispose();

  const voluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.04 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const vol = makeMesh(`pillar_volute_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, voluteGeo, matTrim);
      vol.position.set(sx * (L.capAbacusW * 0.44), L.capAbacusBotY - 0.01 * S, sz * (L.capAbacusW * 0.44));
      animGroup.add(vol);
    }
  }
  voluteGeo.dispose();

  const topMedallionGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.capAbacusW * 0.72, 0.065 * S, L.capAbacusW * 0.72, 0.065 * S, 0.026 * S, 0.012 * S, { upAxis: '+y' }
  ));
  const topMedallion = markNamedPart(makeMesh('pillar_top_medallion', topMedallionGeo, matTrim));
  topMedallion.position.set(0, L.capTopY + 0.018 * S, 0);
  animGroup.add(topMedallion);
  topMedallionGeo.dispose();

  let topSocketY = L.capTopY + 0.05 * S;

  // 6. Optional Crown Brazier & Arcane Crystal Core (hasCrownBrazier)
  if (L.hasCrownBrazier) {
    const bowlBaseY = L.capTopY + 0.025 * S;
    const bowlProfile = [
      [0, 0],
      [0.20 * S, 0],
      [0.24 * S, 0.04 * S],
      [0.16 * S, 0.09 * S],
      [0.34 * S, 0.22 * S],
      [0.36 * S, 0.28 * S],
      [0.28 * S, 0.28 * S],
      [0.22 * S, 0.16 * S],
      [0, 0.15 * S]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 16));
    const bowlMesh = markNamedPart(makeMesh('pillar_crown_brazier', bowlGeo, matMetal));
    bowlMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (let pIdx = 0; pIdx < 4; pIdx++) {
      const ang = (pIdx * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const prongPts = [
        [ca * 0.26 * S, bowlBaseY + 0.21 * S, sa * 0.26 * S],
        [ca * 0.37 * S, bowlBaseY + 0.30 * S, sa * 0.37 * S],
        [ca * 0.30 * S, bowlBaseY + 0.44 * S, sa * 0.30 * S]
      ];
      const prongGeo = makeTaperedTube(prongPts, [0.026 * S, 0.022 * S, 0.012 * S], 10, 6);
      const prong = makeMesh(`pillar_crown_prong_${pIdx + 1}`, prongGeo, matMetal);
      animGroup.add(prong);
      prongGeo.dispose();
    }

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0)));
    coreGeo.scale(0.85, 1.48, 0.85);
    const coreMesh = markNamedPart(makeMesh('pillar_arcane_crystal', coreGeo, matRune, false));
    coreMesh.position.set(0, bowlBaseY + 0.33 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    shardGeo.scale(0.75, 1.4, 0.75);
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const sAng = sIdx * ((Math.PI * 2) / 3) + 0.4;
      const shard = makeMesh(`pillar_crystal_shard_${sIdx + 1}`, shardGeo, matRune, false);
      shard.position.set(Math.cos(sAng) * 0.14 * S, bowlBaseY + 0.22 * S, Math.sin(sAng) * 0.14 * S);
      shard.rotation.set(Math.sin(sAng) * 0.28, sAng, -Math.cos(sAng) * 0.28);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    topSocketY = bowlBaseY + 0.56 * S;
  }

  // 7. Optional Asymmetric Vines, Moss Cushions, Rubble & Iron Ring (hasVineAndRubble)
  if (L.hasVineAndRubble) {
    const mossGeoA = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.1, seed: 11 });
    const mossPlinth = markNamedPart(makeMesh('pillar_moss_plinth', mossGeoA, matMoss));
    mossPlinth.position.set(-L.plinthMidW * 0.34, L.plinthLowH + L.plinthMidH - 0.01 * S, L.plinthMidW * 0.32);
    animGroup.add(mossPlinth);
    mossGeoA.dispose();

    const mossGeoB = makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.45, scaleZ: 1.15, seed: 23 });
    const mossCap = makeMesh('pillar_moss_capital', mossGeoB, matMoss);
    mossCap.position.set(L.capAbacusW * 0.30, L.capTopY + 0.015 * S, -L.capAbacusW * 0.28);
    animGroup.add(mossCap);
    mossGeoB.dispose();

    const vineGeo = wrapRibbonOnSurface(
      (y) => evalShaftHalfW(y) * 1.14,
      L.shaftBotY + 0.04 * S,
      L.shaftBotY + L.shaftH * 0.34,
      { turns: 0.65, samples: 22, thickness: 0.032 * S, width: 0.048 * S, embed: 0.008 * S, startDeg: 135, profile: 'round' }
    );
    const vineMesh = markNamedPart(makeMesh('pillar_creeping_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const rubbleSpecs = [
      { id: 1, r: 0.13 * S, x: L.plinthLowW * 0.5 + 0.15 * S, z: L.plinthLowW * 0.36, sy: 0.62, seed: 31 },
      { id: 2, r: 0.095 * S, x: L.plinthLowW * 0.38, z: L.plinthLowW * 0.5 + 0.12 * S, sy: 0.58, seed: 47 }
    ];
    for (const rb of rubbleSpecs) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: rb.sy, scaleZ: 0.95, seed: rb.seed })));
      const rMesh = makeMesh(`pillar_rubble_${rb.id}`, rGeo, matTrim);
      rMesh.position.set(rb.x, rb.r * rb.sy * 0.82, rb.z);
      rMesh.rotation.y = (rand() - 0.5) * 1.2;
      animGroup.add(rMesh);
      rGeo.dispose();
    }

    const ringY = bandYs[1].y;
    const ringAnchorX = -(evalShaftHalfW(ringY) + 0.026 * S);
    makeStrutBetween(
      'pillar_iron_ring_mount',
      [ringAnchorX + 0.02 * S, ringY, 0],
      [ringAnchorX - 0.06 * S, ringY, 0],
      0.018 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
    const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
    const ironRing = markNamedPart(makeMesh('pillar_iron_ring', ringGeo, matMetal));
    ironRing.rotation.y = Math.PI * 0.5;
    ironRing.position.set(ringAnchorX - 0.06 * S, ringY - 0.062 * S, 0);
    animGroup.add(ironRing);
    ringGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowH, L.plinthLowW * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLow, plinthMid], {
    name: 'col_pillar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, capAbacus], {
    name: 'col_pillar_shaft',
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