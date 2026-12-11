// Asset: origami_paper_frog | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese jumping origami paper frog with articulated Z-spring pleat,
// layered duo-sided Washi folds, hanko seal decal, lotus pad, and foil crown.

export const meta = {
  id: 'origami_paper_frog',
  name: 'Origami Paper Frog',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'interactive_spring_toy', 'customizable_colorway', 'collectible_craft'],
  sceneTags: ['origami', 'frog', 'paper', 'craft', 'toy', 'minigame', 'japanese', 'washi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Dorsal diamond back facet for tiny paper charms or mini props',
    interior_socket: 'Folded under-belly pocket for glowing lantern charm or pickup',
    rear_spring_fx: 'Rear Z-fold spring launch edge for jump-hop VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'washi_emerald',
      options: ['washi_emerald', 'sakura_pink', 'indigo_shibori', 'golden_crane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    accessoryMode: {
      type: 'select',
      group: 'structure',
      default: 'lotus_and_crown',
      options: ['lotus_and_crown', 'lotus_only', 'crown_only', 'bare_frog']
    },
    springCompression: {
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
      label: 'Washi Emerald Frog',
      values: { colorway: 'washi_emerald', accentColor: '', bodyLength: 0.52, accessoryMode: 'lotus_and_crown', springCompression: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Sakura Frog',
      values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.42, accessoryMode: 'bare_frog', springCompression: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Festival Gold Frog',
      values: { colorway: 'golden_crane', accentColor: '', bodyLength: 0.62, accessoryMode: 'lotus_and_crown', springCompression: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Indigo Hopper',
      values: { colorway: 'indigo_shibori', accentColor: '#00E5FF', bodyLength: 0.54, accessoryMode: 'lotus_only', springCompression: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Sakura Leaper',
      values: { colorway: 'sakura_pink', accentColor: '#FF5C8D', bodyLength: 0.58, accessoryMode: 'crown_only', springCompression: 0.5, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'origami_paper_crane',
    'origami_lotus_lantern',
    'wooden_craft_tray',
    'paper_shuriken_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeBeveledExtrude, makeRoundedBox,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['washi_emerald', 'sakura_pink', 'indigo_shibori', 'golden_crane'], 'washi_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.42, 0.64, 0.52);
  const accessoryMode = pick(options.accessoryMode, ['lotus_and_crown', 'lotus_only', 'crown_only', 'bare_frog'], 'lotus_and_crown');
  const springCompression = clamp(options.springCompression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, accessoryMode, springCompression, nightMode, scale: scaleVal
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    washi_emerald: {
      paper: '#4FA85A',
      reverse: '#F5EEDB',
      foil: '#E0B44A',
      pad: '#2E7D52',
      glow: '#FF9E2C',
      stamp: '#C93B4B'
    },
    sakura_pink: {
      paper: '#E88AA4',
      reverse: '#FFF4EA',
      foil: '#D99B52',
      pad: '#3B8C5A',
      glow: '#FF5C8D',
      stamp: '#B83248'
    },
    indigo_shibori: {
      paper: '#355C9A',
      reverse: '#EFE8D8',
      foil: '#D8B458',
      pad: '#2A6B58',
      glow: '#00E5FF',
      stamp: '#C93B4B'
    },
    golden_crane: {
      paper: '#D8A038',
      reverse: '#C93B4B',
      foil: '#EBC864',
      pad: '#2F6F4A',
      glow: '#FFE066',
      stamp: '#8E2430'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.washi_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasLotusPad = accessoryMode === 'lotus_and_crown' || accessoryMode === 'lotus_only';
  const hasOrigamiCrown = accessoryMode === 'lotus_and_crown' || accessoryMode === 'crown_only';

  const S = scaleVal;
  const bodyL = bodyLength * S;
  const bodyW = bodyL * 0.56;
  const padH = hasLotusPad ? 0.016 * S : 0;
  const baseY = hasLotusPad ? 0.014 * S : 0;
  const paperThick = 0.011 * S;
  const springHingeY = baseY + bodyL * 0.21;
  const springHingeZ = -bodyL * 0.26;
  const rPad = bodyL * 0.66;
  const rEye = bodyL * 0.044;
  const rDew = 0.014 * S;

  const L = strictLayout({
    S, bodyL, bodyW, padH, baseY, paperThick,
    springHingeY, springHingeZ, rPad, rEye, rDew,
    hasLotusPad, hasOrigamiCrown
  });

  const matPaper = makeMat('mat_washi_primary', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matReverse = makeMat('mat_washi_reverse', 'secondary_trim', {
    color: pal.reverse, roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matFoil = makeMat('mat_foil_crease', 'metal_hardware', {
    color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPad = makeMat('mat_lotus_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matEye = makeMat('mat_frog_eye_gloss', 'glass_clear', {
    color: '#1A1E26', roughness: 0.09, metalness: 0.14
  });
  const matCatchlight = makeMat('mat_eye_catchlight', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.08, metalness: 0.05
  });
  const matDew = makeMat('mat_lotus_dew', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.washi_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_washi_primary) matByName.mat_washi_primary.color.set(p.paper);
    if (matByName.mat_washi_reverse) matByName.mat_washi_reverse.color.set(p.reverse);
    if (matByName.mat_foil_crease) matByName.mat_foil_crease.color.set(p.foil);
    if (matByName.mat_lotus_pad) matByName.mat_lotus_pad.color.set(p.pad);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // --- 1. Optional Folded Origami Lotus Pad Base ---
  if (L.hasLotusPad) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * L.rPad * 0.88, Math.sin(a) * L.rPad * 0.88]);
    }
    const padCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      octPts, L.padH, 0.0025 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 22 }
    )));
    const padCore = markNamedPart(makeMesh('lotus_pad_base', padCoreGeo, matPad));
    padCore.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padCore);
    padCoreGeo.dispose();

    const innerPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      innerPts.push([Math.cos(a) * L.rPad * 0.56, Math.sin(a) * L.rPad * 0.56]);
    }
    const padInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      innerPts, 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
    )));
    const padInner = makeMesh('lotus_pad_liner', padInnerGeo, matReverse);
    padInner.position.set(0, L.padH + 0.0025 * S, 0);
    animGroup.add(padInner);
    padInnerGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[-0.058 * S, 0], [0.058 * S, 0], [0.036 * S, 0.075 * S], [0, 0.118 * S], [-0.036 * S, 0.075 * S]],
      0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
    )));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const petal = makeMesh(`lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matPad : matReverse);
      petal.position.set(Math.sin(a) * L.rPad * 0.72, L.padH * 0.55, Math.cos(a) * L.rPad * 0.72);
      petal.rotation.order = 'YXZ';
      petal.rotation.y = a;
      petal.rotation.x = -0.30;
      animGroup.add(petal);
    }
    petalGeo.dispose();

    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    const dew = makeMesh('lotus_asymmetric_dew', dewGeo, matDew, false);
    dew.position.set(-L.rPad * 0.56, L.padH + L.rDew * 0.55, L.rPad * 0.42);
    animGroup.add(dew);
    dewGeo.dispose();
  }

  // --- 2. Primary Origami Diamond Body (Waterbomb / Kite Fold Loft) ---
  const bodyProfile = (halfW, topH, botH, shoulderW) => [
    [-halfW, 0],
    [-shoulderW, topH * 0.58],
    [0, topH],
    [shoulderW, topH * 0.58],
    [halfW, 0],
    [halfW * 0.62, -botH],
    [-halfW * 0.62, -botH]
  ];

  const bodyLoftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
    [
      [0, L.baseY + L.bodyL * 0.16, -L.bodyL * 0.30],
      [0, L.baseY + L.bodyL * 0.24, -L.bodyL * 0.02],
      [0, L.baseY + L.bodyL * 0.28, L.bodyL * 0.22],
      [0, L.baseY + L.bodyL * 0.24, L.bodyL * 0.46]
    ],
    [
      { t: 0.00, profile: bodyProfile(L.bodyW * 0.40, L.bodyL * 0.11, L.bodyL * 0.055, L.bodyW * 0.22), scale: 1 },
      { t: 0.38, profile: bodyProfile(L.bodyW * 0.52, L.bodyL * 0.17, L.bodyL * 0.075, L.bodyW * 0.30), scale: 1 },
      { t: 0.74, profile: bodyProfile(L.bodyW * 0.38, L.bodyL * 0.125, L.bodyL * 0.062, L.bodyW * 0.22), scale: 1 },
      { t: 1.00, profile: bodyProfile(L.bodyW * 0.06, L.bodyL * 0.024, L.bodyL * 0.016, L.bodyW * 0.035), scale: 1 }
    ],
    { tubularSeg: 6, radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  )));
  const bodyMesh = markNamedPart(makeMesh('frog_body_hull', bodyLoftGeo, matPaper));
  animGroup.add(bodyMesh);
  bodyLoftGeo.dispose();

  // Reverse-side paper belly plinth
  const bellyGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [0, L.bodyL * 0.36],
      [L.bodyW * 0.36, L.bodyL * 0.08],
      [L.bodyW * 0.30, -L.bodyL * 0.26],
      [-L.bodyW * 0.30, -L.bodyL * 0.26],
      [-L.bodyW * 0.36, L.bodyL * 0.08]
    ],
    L.paperThick * 1.4, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 22 }
  )));
  const bellyMesh = markNamedPart(makeMesh('frog_belly_fold', bellyGeo, matReverse));
  bellyMesh.position.set(0, L.baseY + L.bodyL * 0.165, L.bodyL * 0.04);
  bellyMesh.rotation.x = -0.19;
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Raised dorsal diamond kite plate (hosts the hanko decal cleanly)
  const dorsalGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [0, L.bodyL * 0.22],
      [L.bodyW * 0.32, 0],
      [0, -L.bodyL * 0.22],
      [-L.bodyW * 0.32, 0]
    ],
    L.paperThick, 0.0022 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  const dorsalMesh = markNamedPart(makeMesh('frog_dorsal_diamond', dorsalGeo, matPaper));
  dorsalMesh.position.set(0, L.baseY + L.bodyL * 0.395, L.bodyL * 0.01);
  dorsalMesh.rotation.x = -0.15;
  animGroup.add(dorsalMesh);
  dorsalGeo.dispose();

  // Gold foil central spine ridge
  const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
    [
      [0, L.baseY + L.bodyL * 0.275, -L.bodyL * 0.27],
      [0, L.baseY + L.bodyL * 0.415, -L.bodyL * 0.01],
      [0, L.baseY + L.bodyL * 0.410, L.bodyL * 0.22],
      [0, L.baseY + L.bodyL * 0.266, L.bodyL * 0.445]
    ],
    [0.004 * S, 0.0065 * S, 0.0055 * S, 0.003 * S],
    10, 4, { profile: 'd_trim', normalHint: [0, 1, 0] }
  )));
  animGroup.add(markNamedPart(makeMesh('frog_spine_foil', spineGeo, matFoil)));
  spineGeo.dispose();

  // Japanese Hanko artisan seal & fold-line decal on dorsal diamond
  const matHankoDecal = makeCanvasDecal('mat_origami_hanko_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(224, 180, 74, 0.85)';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w - 16, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.lineTo(16, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    // Asymmetric red artisan hanko stamp
    const sx = w * 0.64;
    const sy = h * 0.54;
    const sz = 46;
    ctx2d.fillStyle = pal.stamp;
    ctx2d.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
    ctx2d.strokeStyle = '#FFF4E2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(sx - sz * 0.4, sy - sz * 0.4, sz * 0.8, sz * 0.8);
    ctx2d.fillStyle = '#FFF4E2';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('蛙', sx, sy + 1, sz * 0.72);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.08 });

  mountSurfaceDecal('frog_dorsal_hanko', dorsalMesh, matHankoDecal, [L.bodyW * 0.42, L.bodyL * 0.30], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Layered side flank wing-flaps + contrasting reverse-paper edge liners
  const sideFlapGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [0, L.bodyL * 0.24],
      [L.bodyW * 0.26, -L.bodyL * 0.04],
      [L.bodyW * 0.16, -L.bodyL * 0.26],
      [-0.015 * S, -L.bodyL * 0.14]
    ],
    L.paperThick, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  const sideLinerGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [0, L.bodyL * 0.20],
      [L.bodyW * 0.24, -L.bodyL * 0.05],
      [L.bodyW * 0.14, -L.bodyL * 0.22],
      [-0.012 * S, -L.bodyL * 0.12]
    ],
    L.paperThick * 0.85, 0.0018 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const flap = makeMesh(`frog_flank_flap_${tag}`, sideFlapGeo, matPaper);
    flap.position.set(sgn * L.bodyW * 0.31, L.baseY + L.bodyL * 0.245, L.bodyL * 0.02);
    flap.rotation.order = 'YXZ';
    flap.rotation.set(-0.18, sgn > 0 ? 0 : Math.PI, -sgn * 0.56);
    if (sgn < 0) flap.rotation.set(0.18, Math.PI, -0.56);
    animGroup.add(flap);

    const liner = makeMesh(`frog_flank_liner_${tag}`, sideLinerGeo, matReverse);
    liner.position.set(sgn * L.bodyW * 0.29, L.baseY + L.bodyL * 0.228, L.bodyL * 0.015);
    liner.rotation.order = 'YXZ';
    liner.rotation.set(sgn > 0 ? -0.18 : 0.18, sgn > 0 ? 0 : Math.PI, sgn > 0 ? -0.52 : -0.52);
    animGroup.add(liner);
  }
  sideFlapGeo.dispose();
  sideLinerGeo.dispose();

  // --- 3. Raised Origami Eye-Tabs & Glossy Sumi-Ink Eyes ---
  const eyeTabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.020 * S, 0.056 * S], [-0.020 * S, 0.056 * S]],
    0.018 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 20 }
  )));
  const eyeLidGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.044 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.4
  )));
  const eyeBallGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const catchGeo = new THREE.SphereGeometry(L.rEye * 0.30, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ex = sgn * L.bodyW * 0.23;
    const ey = L.baseY + L.bodyL * 0.345;
    const ez = L.bodyL * 0.215;

    const tab = markNamedPart(makeMesh(`frog_eye_tab_${tag}`, eyeTabGeo, matPaper));
    tab.position.set(ex, ey, ez);
    tab.rotation.set(0.18, sgn * 0.34, -sgn * 0.16);
    animGroup.add(tab);

    const lid = makeMesh(`frog_eye_foil_brow_${tag}`, eyeLidGeo, matFoil);
    lid.position.set(ex * 1.02, ey + 0.054 * S, ez + 0.006 * S);
    lid.rotation.set(0.18, sgn * 0.34, -sgn * 0.16);
    animGroup.add(lid);

    const eye = makeMesh(`frog_eye_${tag}`, eyeBallGeo, matEye);
    eye.position.set(ex + sgn * 0.006 * S, ey + 0.030 * S, ez + 0.016 * S);
    eye.scale.set(0.95, 1.05, 0.65);
    eye.rotation.y = sgn * 0.32;
    animGroup.add(eye);

    const cl = makeMesh(`frog_eye_catchlight_${tag}`, catchGeo, matCatchlight, false);
    cl.position.set(ex + sgn * 0.010 * S, ey + 0.038 * S, ez + 0.028 * S);
    animGroup.add(cl);
  }
  eyeTabGeo.dispose();
  eyeLidGeo.dispose();
  eyeBallGeo.dispose();
  catchGeo.dispose();

  // --- 4. Folded Front Forelegs & Triangular Forefeet (Planted at y = baseY) ---
  const foreArmGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.034 * S, L.bodyL * 0.25, 0.022 * S, 0.003 * S, 1, 2.4, 0.85
  )));
  const foreFootGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0, 0.068 * S], [0.046 * S, -0.022 * S], [0.018 * S, -0.008 * S], [0, -0.032 * S], [-0.018 * S, -0.008 * S], [-0.046 * S, -0.022 * S]],
    0.010 * S, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const shoulderX = sgn * L.bodyW * 0.34;
    const shoulderY = L.baseY + L.bodyL * 0.205;
    const shoulderZ = L.bodyL * 0.21;

    const upperArm = makeMesh(`frog_forearm_upper_${tag}`, foreArmGeo, matPaper);
    upperArm.position.set(shoulderX + sgn * 0.038 * S, shoulderY - L.bodyL * 0.08, shoulderZ + 0.028 * S);
    upperArm.rotation.set(0.26, sgn * 0.22, sgn * 0.42);
    animGroup.add(upperArm);

    const foreFoot = markNamedPart(makeMesh(`frog_forefoot_${tag}`, foreFootGeo, matReverse));
    foreFoot.position.set(shoulderX + sgn * 0.072 * S, L.baseY + 0.005 * S, shoulderZ + 0.068 * S);
    foreFoot.rotation.y = sgn * 0.46;
    animGroup.add(foreFoot);
  }
  foreArmGeo.dispose();
  foreFootGeo.dispose();

  // --- 5. Glowing Belly Lantern Charm (Localized Night Accent <= 10%) ---
  const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const lantern = markNamedPart(makeMesh('frog_belly_lantern', lanternGeo, matGlow, false));
  lantern.position.set(0, L.baseY + L.bodyL * 0.11, -L.bodyL * 0.02);
  lantern.scale.set(1.15, 0.72, 1.15);
  animGroup.add(lantern);
  lanternGeo.dispose();

  const cordGeo = makeTaperedTube(
    [[0, L.baseY + L.bodyL * 0.165, -L.bodyL * 0.02], [0, L.baseY + L.bodyL * 0.11, -L.bodyL * 0.02]],
    0.005 * S, 4, 6
  );
  animGroup.add(makeMesh('frog_lantern_cord', cordGeo, matFoil));
  cordGeo.dispose();

  // --- 6. Articulated Rear Z-Spring Pleat & Hind Legs (`lever_pivot`) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.springHingeY, L.springHingeZ], {
    role: 'spring_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 36] },
    defaultOpenRatio: springCompression
  }));
  const springOffset = makeOffsetGroup(leverPivot, 'spring_fold_offset', {
    rot: [springCompression * 0.44, 0, 0]
  });

  // Upper spring plate (angles down-back from rear crease)
  const springPlateW = L.bodyW * 0.74;
  const springUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [-springPlateW * 0.48, 0.018 * S],
      [springPlateW * 0.48, 0.018 * S],
      [springPlateW * 0.42, -L.bodyL * 0.22],
      [-springPlateW * 0.42, -L.bodyL * 0.22]
    ],
    L.paperThick * 1.15, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  const springUpper = markNamedPart(makeMesh('frog_spring_upper', springUpperGeo, matPaper));
  springUpper.position.set(0, 0, 0);
  springUpper.rotation.x = 0.26;
  springOffset.add(springUpper);
  springUpperGeo.dispose();

  // Middle Z-pleat reverse fold (tucks forward beneath upper plate)
  const springMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [-springPlateW * 0.42, L.bodyL * 0.18],
      [springPlateW * 0.42, L.bodyL * 0.18],
      [springPlateW * 0.38, -0.012 * S],
      [-springPlateW * 0.38, -0.012 * S]
    ],
    L.paperThick * 1.05, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  const springMid = markNamedPart(makeMesh('frog_spring_mid', springMidGeo, matReverse));
  springMid.position.set(0, -L.bodyL * 0.068, -L.bodyL * 0.205);
  springMid.rotation.x = -0.30;
  springOffset.add(springMid);
  springMidGeo.dispose();

  // Lower Z-pleat launch plate (kicks back along floor)
  const springLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [
      [-springPlateW * 0.40, 0.015 * S],
      [springPlateW * 0.40, 0.015 * S],
      [springPlateW * 0.46, -L.bodyL * 0.22],
      [-springPlateW * 0.46, -L.bodyL * 0.22]
    ],
    L.paperThick * 1.15, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));
  const springLow = markNamedPart(makeMesh('frog_spring_lower', springLowGeo, matPaper));
  springLow.position.set(0, -L.bodyL * 0.132, -L.bodyL * 0.035);
  springLow.rotation.x = 0.24;
  springOffset.add(springLow);
  springLowGeo.dispose();

  // Foil rear crease bar (visual affordance showing where to press to make the frog jump!)
  const pressBarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    springPlateW * 0.72, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.4
  )));
  const pressBar = markNamedPart(makeMesh('frog_spring_press_bar', pressBarGeo, matFoil));
  pressBar.position.set(0, -L.bodyL * 0.052, -L.bodyL * 0.210);
  springOffset.add(pressBar);
  pressBarGeo.dispose();

  // Splayed Folded Hind Legs (Thigh -> Shin -> Triangular Webbed Foot planted at y = baseY)
  const thighGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.044 * S, 0.028 * S, L.bodyL * 0.30, 0.004 * S, 1, 2.4, 0.90
  )));
  const shinGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.036 * S, 0.024 * S, L.bodyL * 0.26, 0.003 * S, 1, 2.4, 0.88
  )));
  const hindFootGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0, 0.088 * S], [0.060 * S, -0.026 * S], [0.022 * S, -0.010 * S], [0, -0.036 * S], [-0.022 * S, -0.010 * S], [-0.060 * S, -0.026 * S]],
    0.011 * S, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
  )));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const thigh = makeMesh(`frog_hind_thigh_${tag}`, thighGeo, matPaper);
    thigh.position.set(sgn * (L.bodyW * 0.48), -L.bodyL * 0.065, -L.bodyL * 0.035);
    thigh.rotation.set(0.28, sgn * 0.52, -sgn * 0.22);
    springOffset.add(thigh);

    const shin = makeMesh(`frog_hind_shin_${tag}`, shinGeo, matReverse);
    shin.position.set(sgn * (L.bodyW * 0.56), -L.bodyL * 0.140, -L.bodyL * 0.080);
    shin.rotation.set(-0.22, -sgn * 0.42, sgn * 0.14);
    springOffset.add(shin);

    // Hind feet sit anchored on the floor/pad directly beneath the spring shins
    const hFoot = markNamedPart(makeMesh(`frog_hind_foot_${tag}`, hindFootGeo, matPaper));
    hFoot.position.set(sgn * (L.bodyW * 0.62), L.baseY + 0.0055 * S, L.springHingeZ - L.bodyL * 0.13);
    hFoot.rotation.y = sgn * 0.72;
    animGroup.add(hFoot);
  }
  thighGeo.dispose();
  shinGeo.dispose();
  hindFootGeo.dispose();

  // --- 7. Optional Folded Metallic Foil Origami Crown (Asymmetric Jaunty Tilt) ---
  if (L.hasOrigamiCrown) {
    const crownGroup = new THREE.Group();
    crownGroup.name = 'origami_crown_group';
    crownGroup.position.set(-0.012 * S, L.baseY + L.bodyL * 0.415, L.bodyL * 0.175);
    crownGroup.rotation.set(-0.18, 0.12, -0.14);
    animGroup.add(crownGroup);

    const rCrown = 0.044 * S;
    const bandPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      bandPts.push([Math.cos(a) * rCrown, Math.sin(a) * rCrown]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      bandPts, 0.020 * S, 0.002 * S, { axis: 'y', bevelSegments: 1, creaseDeg: 20 }
    )));
    const band = markNamedPart(makeMesh('frog_crown_band', bandGeo, matFoil));
    band.position.set(0, 0.006 * S, 0);
    crownGroup.add(band);
    bandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[-0.018 * S, 0], [0.018 * S, 0], [0, 0.042 * S]],
      0.008 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 20 }
    )));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = makeMesh(`frog_crown_point_${i + 1}`, spikeGeo, matFoil);
      spike.position.set(Math.sin(a) * rCrown * 0.80, 0.014 * S, Math.cos(a) * rCrown * 0.80);
      spike.rotation.order = 'YXZ';
      spike.rotation.y = a;
      spike.rotation.x = -0.22;
      crownGroup.add(spike);
    }
    spikeGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const gem = makeMesh('frog_crown_gem', gemGeo, matGlow, false);
    gem.position.set(0, 0.018 * S, rCrown * 0.96);
    crownGroup.add(gem);
    gemGeo.dispose();
  }

  // --- 8. Standard Sockets & Analytical Collider ---
  addSocket('top_stack', animGroup, [0, L.baseY + L.bodyL * 0.415, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.baseY + L.bodyL * 0.11, -L.bodyL * 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('rear_spring_fx', springOffset, [0, -L.bodyL * 0.06, -L.bodyL * 0.22], [0, Math.PI, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_origami_frog',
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