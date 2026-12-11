// Asset: giant_alphabet_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_alphabet_block',
  name: 'Giant Alphabet Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'obstacle_cover', 'customizable_colorway'],
  sceneTags: ['toy', 'alphabet', 'block', 'wooden', 'minigame', 'obstacle', 'playroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the block assembly for stacking additional blocks, toys, or pickups',
    slot_1: 'Front top rim anchor for small props or glowing status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'retro_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.80,
      step: 0.10
    },
    hasCornerGuards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopMiniBlock: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Primary ABC Block',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 1.20, hasCornerGuards: true, hasTopMiniBlock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Playroom Cube',
      values: { colorway: 'pastel_nursery', accentColor: '', blockSize: 0.80, hasCornerGuards: false, hasTopMiniBlock: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Colossal Arena Tower Block',
      values: { colorway: 'classic_primary', accentColor: '#FF9E2C', blockSize: 1.80, hasCornerGuards: true, hasTopMiniBlock: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glow-in-the-Dark Star Block',
      values: { colorway: 'retro_walnut', accentColor: '#00E5FF', blockSize: 1.25, hasCornerGuards: true, hasTopMiniBlock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heirloom Single Block',
      values: { colorway: 'retro_walnut', accentColor: '#FF3B6B', blockSize: 1.40, hasCornerGuards: true, hasTopMiniBlock: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_toy_train_car',
    'stacked_ring_pyramid',
    'giant_foam_die',
    'playroom_jack_in_the_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'retro_walnut'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.80, 1.80, 1.20);
  const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
  const hasTopMiniBlock = options.hasTopMiniBlock !== undefined ? Boolean(options.hasTopMiniBlock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasCornerGuards, hasTopMiniBlock, nightMode, scale: scaleVal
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
    classic_primary: {
      wood: '#D6A56E',
      dowel: '#8A5A32',
      frame: '#FFF4E0',
      red: '#D93B48',
      blue: '#2F6FD6',
      yellow: '#F2B83B',
      hardware: '#D4A24C',
      gem: '#FF9E2C'
    },
    pastel_nursery: {
      wood: '#E4C49F',
      dowel: '#A67C52',
      frame: '#FAF6F0',
      red: '#EE7B82',
      blue: '#6BAED6',
      yellow: '#7AC79B',
      hardware: '#C9B18A',
      gem: '#00E5FF'
    },
    retro_walnut: {
      wood: '#8C5B36',
      dowel: '#52321B',
      frame: '#EFE2C9',
      red: '#C44536',
      blue: '#3A6B8C',
      yellow: '#DCA036',
      hardware: '#C49442',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const cubeW = blockSize * S;
  const halfW = cubeW * 0.5;
  const rBevel = cubeW * 0.062;
  const panelW = cubeW * 0.78;
  const panelThick = 0.056 * S;
  const recessDepth = 0.028 * S;
  const frameBorder = panelW * 0.11;
  const frameBevel = 0.012 * S;
  const panelProtrude = 0.008 * S;
  const recessFloorOffset = halfW + panelProtrude;
  const letterDepth = 0.032 * S;
  const letterCenterOffset = recessFloorOffset + letterDepth * 0.5 - 0.008 * S;
  const letterH = panelW * 0.54;
  const letterW = panelW * 0.46;
  const strokeW = letterW * 0.21;
  const rStroke = strokeW * 0.22;
  const topFloorY = cubeW + panelProtrude;
  const topRimY = cubeW + panelProtrude + panelThick * 0.5;
  const miniW = cubeW * 0.32;
  const miniCenterX = -cubeW * 0.045;
  const miniCenterZ = cubeW * 0.035;
  const miniCenterY = topFloorY + miniW * 0.5 - 0.008 * S;
  const rDowel = 0.020 * S;
  const rRivet = 0.014 * S;
  const rGem = 0.022 * S;
  const rC = letterH * 0.42;
  const rRing = panelW * 0.24;

  const L = strictLayout({
    S, cubeW, halfW, rBevel, panelW, panelThick, recessDepth, frameBorder, frameBevel,
    panelProtrude, recessFloorOffset, letterDepth, letterCenterOffset,
    letterH, letterW, strokeW, rStroke, topFloorY, topRimY,
    miniW, miniCenterX, miniCenterZ, miniCenterY,
    rDowel, rRivet, rGem, rC, rRing
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDowel = makeMat('mat_block_dowel', 'wood_natural', {
    color: pal.dowel, roughness: 0.78, metalness: 0.02
  });
  const matFrame = makeMat('mat_block_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.56, metalness: 0.02, microKind: 'wood'
  });
  const matLetterRed = makeMat('mat_letter_red', 'cloth_accent', {
    color: pal.red, roughness: 0.36, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.28
  });
  const matLetterBlue = makeMat('mat_letter_blue', 'secondary_trim', {
    color: pal.blue, roughness: 0.36, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.28
  });
  const matLetterYellow = makeMat('mat_letter_yellow', 'secondary_trim', {
    color: pal.yellow, roughness: 0.36, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.28
  });
  const matHardware = makeMat('mat_block_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStarGem = makeMat('mat_star_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_dowel) matByName.mat_block_dowel.color.set(p.dowel);
    if (matByName.mat_block_frame) matByName.mat_block_frame.color.set(p.frame);
    if (matByName.mat_letter_red) matByName.mat_letter_red.color.set(p.red);
    if (matByName.mat_letter_blue) matByName.mat_letter_blue.color.set(p.blue);
    if (matByName.mat_letter_yellow) matByName.mat_letter_yellow.color.set(p.yellow);
    if (matByName.mat_block_hardware) matByName.mat_block_hardware.color.set(p.hardware);
    if (matByName.mat_star_gem) {
      matByName.mat_star_gem.color.set(gHex);
      setDayEmissive(matByName.mat_star_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_star_gem, gHex, 1.35);
    }
  });

  // 1. Primary sculpted wooden cube core
  const coreGeo = makeRoundedBox(L.cubeW, L.cubeW, L.cubeW, L.rBevel, { segments: 3, smoothness: smoothVal });
  const coreMesh = markNamedPart(makeMesh('block_core', coreGeo, matWood));
  coreMesh.position.set(0, L.halfW, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Five recessed painted picture-frame panels (+Z, -Z, +X, -X, +Y)
  const panelFrontGeo = makeRecessedPanel(L.panelW, L.panelW, L.panelThick, L.frameBorder, L.recessDepth, L.frameBevel, { upAxis: '+z' });
  const panelFront = markNamedPart(makeMesh('block_frame_front', panelFrontGeo, matFrame));
  panelFront.position.set(0, L.halfW, L.recessFloorOffset);
  animGroup.add(panelFront);
  panelFrontGeo.dispose();

  const panelBackGeo = makeRecessedPanel(L.panelW, L.panelW, L.panelThick, L.frameBorder, L.recessDepth, L.frameBevel, { upAxis: '-z' });
  const panelBack = markNamedPart(makeMesh('block_frame_back', panelBackGeo, matFrame));
  panelBack.position.set(0, L.halfW, -L.recessFloorOffset);
  animGroup.add(panelBack);
  panelBackGeo.dispose();

  const panelLeftGeo = makeRecessedPanel(L.panelThick, L.panelW, L.panelW, L.frameBorder, L.recessDepth, L.frameBevel, { upAxis: '+x' });
  const panelLeft = markNamedPart(makeMesh('block_frame_left', panelLeftGeo, matFrame));
  panelLeft.position.set(L.recessFloorOffset, L.halfW, 0);
  animGroup.add(panelLeft);
  panelLeftGeo.dispose();

  const panelRightGeo = makeRecessedPanel(L.panelThick, L.panelW, L.panelW, L.frameBorder, L.recessDepth, L.frameBevel, { upAxis: '-x' });
  const panelRight = markNamedPart(makeMesh('block_frame_right', panelRightGeo, matFrame));
  panelRight.position.set(-L.recessFloorOffset, L.halfW, 0);
  animGroup.add(panelRight);
  panelRightGeo.dispose();

  const panelTopGeo = makeRecessedPanel(L.panelW, L.panelThick, L.panelW, L.frameBorder, L.recessDepth, L.frameBevel, { upAxis: '+y' });
  const panelTop = markNamedPart(makeMesh('block_frame_top', panelTopGeo, matFrame));
  panelTop.position.set(0, L.topFloorY, 0);
  animGroup.add(panelTop);
  panelTopGeo.dispose();

  // 3. Front Face (+Z): Sculpted 3D Letter "A"
  const legLen = L.letterH * 1.03;
  const legTilt = 0.28;
  const aLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strokeW, legLen, L.letterDepth, L.rStroke, { segments: 2, smoothness: 2.4 }));
  const aLegL = markNamedPart(makeMesh('letter_a_leg_l', aLegGeo, matLetterRed));
  aLegL.position.set(-L.letterW * 0.23, L.halfW, L.letterCenterOffset);
  aLegL.rotation.z = -legTilt;
  animGroup.add(aLegL);

  const aLegR = makeMesh('letter_a_leg_r', aLegGeo, matLetterRed);
  aLegR.position.set(L.letterW * 0.23, L.halfW, L.letterCenterOffset);
  aLegR.rotation.z = legTilt;
  animGroup.add(aLegR);
  aLegGeo.dispose();

  const aBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.letterW * 0.58, L.strokeW * 0.90, L.letterDepth * 0.90, L.rStroke, { segments: 2, smoothness: 2.4 }));
  const aBar = makeMesh('letter_a_crossbar', aBarGeo, matLetterRed);
  aBar.position.set(0, L.halfW - L.letterH * 0.12, L.letterCenterOffset - 0.002 * S);
  animGroup.add(aBar);
  aBarGeo.dispose();

  const aCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strokeW * 1.42, L.strokeW * 1.02, L.letterDepth * 1.08, L.rStroke, { segments: 2, smoothness: 2.4 }));
  const aCap = makeMesh('letter_a_apex_cap', aCapGeo, matLetterRed);
  aCap.position.set(0, L.halfW + L.letterH * 0.44, L.letterCenterOffset + 0.002 * S);
  animGroup.add(aCap);
  aCapGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const aApexGem = makeMesh('letter_a_apex_gem', gemGeo, matStarGem, false);
  aApexGem.position.set(0, L.halfW + L.letterH * 0.44, L.letterCenterOffset + L.letterDepth * 0.56);
  animGroup.add(aApexGem);

  // 4. Left Face (+X, hero side in front_34): Sculpted 3D Letter "B" (reads L->R from +X view: +Z is left, -Z is right)
  const bStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.letterDepth, L.letterH, L.strokeW, L.rStroke, { segments: 2, smoothness: 2.4 }));
  const bStem = markNamedPart(makeMesh('letter_b_stem', bStemGeo, matLetterBlue));
  bStem.position.set(L.letterCenterOffset, L.halfW, L.letterW * 0.28);
  animGroup.add(bStem);
  bStemGeo.dispose();

  const bUpperPts = [];
  const bLowerPts = [];
  const rBowlUpper = L.letterH * 0.22;
  const rBowlLower = L.letterH * 0.245;
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = Math.PI * 0.5 - t * Math.PI;
    const zOffU = L.letterW * 0.24 - Math.cos(ang) * (L.letterW * 0.54);
    const yOffU = L.halfW + L.letterH * 0.225 + Math.sin(ang) * rBowlUpper;
    bUpperPts.push([0, yOffU, zOffU]);

    const zOffL = L.letterW * 0.24 - Math.cos(ang) * (L.letterW * 0.60);
    const yOffL = L.halfW - L.letterH * 0.215 + Math.sin(ang) * rBowlLower;
    bLowerPts.push([0, yOffL, zOffL]);
  }
  const bUpperGeo = bakeConvexEdgeHighlight(makeTaperedTube(bUpperPts, L.strokeW * 0.48, 12, 8, {
    profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0], capEnds: true
  }));
  const bUpper = makeMesh('letter_b_upper_bowl', bUpperGeo, matLetterBlue);
  bUpper.position.set(L.letterCenterOffset + 0.002 * S, 0, 0);
  animGroup.add(bUpper);
  bUpperGeo.dispose();

  const bLowerGeo = bakeConvexEdgeHighlight(makeTaperedTube(bLowerPts, L.strokeW * 0.50, 12, 8, {
    profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0], capEnds: true
  }));
  const bLower = makeMesh('letter_b_lower_bowl', bLowerGeo, matLetterBlue);
  bLower.position.set(L.letterCenterOffset + 0.002 * S, 0, 0);
  animGroup.add(bLower);
  bLowerGeo.dispose();

  // 5. Right Face (-X, visible in back_34): Sculpted 3D Letter "C" (opens toward +Z viewer-right)
  const cPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = (48 + t * 264) * (Math.PI / 180);
    cPts.push([0, L.halfW + Math.sin(ang) * L.rC, Math.cos(ang) * L.rC * 0.92]);
  }
  const cGeo = bakeConvexEdgeHighlight(makeTaperedTube(cPts, L.strokeW * 0.54, 16, 8, {
    profile: 'rect', aspect: 0.74, normalHint: [-1, 0, 0], capEnds: true
  }));
  const cMesh = markNamedPart(makeMesh('letter_c_arc', cGeo, matLetterYellow));
  cMesh.position.set(-L.letterCenterOffset, 0, 0);
  animGroup.add(cMesh);
  cGeo.dispose();

  // 6. Back Face (-Z, visible in back_34): Sculpted 5-Pointed 3D Toy Star + Center Glow Gem
  const starPts = [];
  const rStarOut = L.letterH * 0.52;
  const rStarIn = rStarOut * 0.44;
  for (let i = 0; i < 10; i++) {
    const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rStarOut : rStarIn;
    starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
  }
  const backStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.letterDepth, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const backStar = markNamedPart(makeMesh('block_back_star', backStarGeo, matLetterYellow));
  backStar.position.set(0, L.halfW, -L.letterCenterOffset);
  animGroup.add(backStar);
  backStarGeo.dispose();

  const backStarGem = makeMesh('block_back_star_gem', gemGeo, matStarGem, false);
  backStarGem.position.set(0, L.halfW, -(L.letterCenterOffset + L.letterDepth * 0.54));
  animGroup.add(backStarGem);

  // 7. Top Face (+Y, visible in top_down): Concentric Wooden Medallion Ring + Corner Pegs
  const topRingPts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    topRingPts.push([Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing]);
  }
  const topRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(topRingPts, 0.018 * S, 20, 8, {
    profile: 'round', closed: true, normalHint: [0, 1, 0]
  }));
  const topRing = markNamedPart(makeMesh('block_top_medallion_ring', topRingGeo, matLetterBlue));
  topRing.position.set(0, L.topFloorY + 0.009 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  const topStudGeo = new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6);
  const topStudSpan = L.panelW * 0.445;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`block_top_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topStudGeo, matHardware);
      stud.position.set(sx * topStudSpan, L.topRimY + 0.002 * S, sz * topStudSpan);
      animGroup.add(stud);
    }
  }
  topStudGeo.dispose();

  // 8. Front & Back Localized Corner Glow Inlays (nightMode focal accents, <= 10% area)
  const inlaySpan = L.panelW * 0.445;
  const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.68, 0)));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const inlay = makeMesh(
          `block_glow_inlay_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}`,
          inlayGeo, matStarGem, false
        );
        inlay.position.set(
          sx * inlaySpan,
          L.halfW + sy * inlaySpan,
          sz * (L.recessFloorOffset + L.panelThick * 0.5 + 0.004 * S)
        );
        animGroup.add(inlay);
      }
    }
  }
  inlayGeo.dispose();
  gemGeo.dispose();

  // 9. Wooden Joinery Dowel Pins along vertical stiles (always present)
  const dowelGeo = new THREE.CylinderGeometry(L.rDowel, L.rDowel, 0.022 * S, 8);
  dowelGeo.rotateX(Math.PI * 0.5);
  const dowelX = L.halfW * 0.87;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const dowel = makeMesh(`block_dowel_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}_${sz > 0 ? 'f' : 'b'}`, dowelGeo, matDowel);
        dowel.position.set(sx * dowelX, L.halfW + sy * L.halfW * 0.42, sz * (L.halfW + 0.004 * S));
        animGroup.add(dowel);
      }
    }
  }
  dowelGeo.dispose();

  // 10. Front Maker's Nameplate Plaque + Crisp Canvas Decal (unobstructed bottom margin)
  const plaqueW = L.cubeW * 0.36;
  const plaqueH = L.cubeW * 0.068;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const plaqueMesh = markNamedPart(makeMesh('block_front_plaque', plaqueGeo, matHardware));
  plaqueMesh.position.set(0, L.cubeW * 0.058, L.halfW + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_block_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABC · PLAYROOM', w * 0.5, h * 0.52, w - 26);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('block_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.74], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 11. Optional Structural Knob 1: Chunky Corner Bumper Guards + Oversized Brass Rivets
  if (hasCornerGuards) {
    const capSize = L.cubeW * 0.15;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capSize, capSize, capSize * 0.24, { segments: 2, smoothness: 2.3 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const capOffset = L.halfW - capSize * 0.38;
    const rivetOffset = L.halfW + capSize * 0.14;

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const cap = makeMesh(`block_corner_guard_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matHardware);
          cap.position.set(sx * capOffset, L.halfW + sy * capOffset, sz * capOffset);
          animGroup.add(cap);

          const rivet = makeMesh(`block_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
          rivet.position.set(sx * capOffset, L.halfW + sy * capOffset, sz * rivetOffset);
          animGroup.add(rivet);
        }
      }
    }
    capGeo.dispose();
    rivetGeo.dispose();
  }

  // 12. Optional Structural Knob 2: Playfully Tilted Stacked Mini Companion Block (Hero Asymmetry)
  let topStackY = L.topRimY;
  if (hasTopMiniBlock) {
    const miniGroup = new THREE.Group();
    miniGroup.name = 'mini_companion_group';
    miniGroup.position.set(L.miniCenterX, L.miniCenterY, L.miniCenterZ);
    miniGroup.rotation.y = 0.34;
    animGroup.add(miniGroup);

    const miniCoreGeo = makeRoundedBox(L.miniW, L.miniW, L.miniW, L.miniW * 0.08, { segments: 2, smoothness: smoothVal });
    const miniCore = markNamedPart(makeMesh('mini_block_core', miniCoreGeo, matWood));
    miniGroup.add(miniCore);
    miniCoreGeo.dispose();

    const miniPanelW = L.miniW * 0.76;
    const miniPanelThick = 0.024 * S;
    const miniRecess = 0.012 * S;
    const miniHalf = L.miniW * 0.5;

    const miniFrontGeo = makeRecessedPanel(miniPanelW, miniPanelW, miniPanelThick, miniPanelW * 0.13, miniRecess, 0.006 * S, { upAxis: '+z' });
    const miniFront = makeMesh('mini_block_frame_front', miniFrontGeo, matFrame);
    miniFront.position.set(0, 0, miniHalf + 0.004 * S);
    miniGroup.add(miniFront);
    miniFrontGeo.dispose();

    const miniTopGeo = makeRecessedPanel(miniPanelW, miniPanelThick, miniPanelW, miniPanelW * 0.13, miniRecess, 0.006 * S, { upAxis: '+y' });
    const miniTop = makeMesh('mini_block_frame_top', miniTopGeo, matFrame);
    miniTop.position.set(0, miniHalf + 0.004 * S, 0);
    miniGroup.add(miniTop);
    miniTopGeo.dispose();

    const zStroke = miniPanelW * 0.14;
    const zBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(miniPanelW * 0.46, zStroke, 0.016 * S, zStroke * 0.22, { segments: 1, smoothness: 2.4 }));
    const zTopBar = makeMesh('mini_letter_z_top', zBarGeo, matLetterBlue);
    zTopBar.position.set(0, miniPanelW * 0.20, miniHalf + 0.010 * S);
    miniGroup.add(zTopBar);

    const zBotBar = makeMesh('mini_letter_z_bot', zBarGeo, matLetterBlue);
    zBotBar.position.set(0, -miniPanelW * 0.20, miniHalf + 0.010 * S);
    miniGroup.add(zBotBar);
    zBarGeo.dispose();

    const zDiagGeo = bakeConvexEdgeHighlight(makeRoundedBox(miniPanelW * 0.54, zStroke * 0.90, 0.014 * S, zStroke * 0.20, { segments: 1, smoothness: 2.4 }));
    const zDiag = makeMesh('mini_letter_z_diag', zDiagGeo, matLetterBlue);
    zDiag.position.set(0, 0, miniHalf + 0.009 * S);
    zDiag.rotation.z = 0.72;
    miniGroup.add(zDiag);
    zDiagGeo.dispose();

    const miniStarPts = [];
    const rMiniStarOut = miniPanelW * 0.28;
    const rMiniStarIn = rMiniStarOut * 0.45;
    for (let i = 0; i < 10; i++) {
      const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rMiniStarOut : rMiniStarIn;
      miniStarPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const miniStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(miniStarPts, 0.016 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const miniStar = markNamedPart(makeMesh('mini_block_top_star', miniStarGeo, matLetterRed));
    miniStar.position.set(0, miniHalf + 0.010 * S, 0);
    miniGroup.add(miniStar);
    miniStarGeo.dispose();

    topStackY = L.miniCenterY + miniHalf + 0.004 * S + miniPanelThick * 0.5;
  }

  // 13. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [hasTopMiniBlock ? L.miniCenterX : 0, topStackY, hasTopMiniBlock ? L.miniCenterZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.topRimY, L.panelW * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_alphabet_block_body',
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