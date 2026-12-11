// Asset: abacus_wooden_beads | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Upright artisan wooden bead abacus on G2-beveled plinth with rear A-frame braces, brass rods, lathe-turned beads & sliding tally bead.

export const meta = {
  id: 'abacus_wooden_beads',
  name: 'Abacus Wooden Beads',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_manipulative', 'customizable_colorway'],
  sceneTags: ['abacus', 'wood', 'beads', 'math', 'education', 'science_edu', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center above the abacus frame for floating formula or count labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'montessori_rainbow',
      options: ['montessori_rainbow', 'classic_walnut', 'pastel_nursery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    rodCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasDividerBeam: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Montessori Classroom Abacus',
      values: { colorway: 'montessori_rainbow', accentColor: '', frameWidth: 1.04, rodCount: 5, hasDividerBeam: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nursery Counter',
      values: { colorway: 'pastel_nursery', accentColor: '', frameWidth: 0.84, rodCount: 4, hasDividerBeam: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Master Abacus',
      values: { colorway: 'classic_walnut', accentColor: '', frameWidth: 1.28, rodCount: 7, hasDividerBeam: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Illuminated Study Abacus',
      values: { colorway: 'montessori_rainbow', accentColor: '#FF9E2C', frameWidth: 1.08, rodCount: 6, hasDividerBeam: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Frame Heritage Abacus',
      values: { colorway: 'classic_walnut', accentColor: '#00E5FF', frameWidth: 1.16, rodCount: 5, hasDividerBeam: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_balance_scale',
    'classroom_desk_globe',
    'geometric_solid_blocks',
    'chalkboard_easel_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['montessori_rainbow', 'classic_walnut', 'pastel_nursery'], 'montessori_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.84, 1.28, 1.04);
  const rodCount = clampInt(options.rodCount, 4, 7, 5);
  const hasDividerBeam = options.hasDividerBeam !== undefined ? Boolean(options.hasDividerBeam) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, rodCount, hasDividerBeam, nightMode, scale: S
  });

  const PALETTES = {
    montessori_rainbow: {
      frameWood: '#B58352',
      darkWood: '#6E4726',
      rubber: '#2D323A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      beads: ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D4A24C', '#E07A5F']
    },
    classic_walnut: {
      frameWood: '#8A5A36',
      darkWood: '#4E311C',
      rubber: '#262320',
      brass: '#C99846',
      glow: '#FF9E2C',
      beads: ['#5A3A22', '#A8703E', '#D8A866', '#3F2718', '#8C4E32']
    },
    pastel_nursery: {
      frameWood: '#D2A97E',
      darkWood: '#9C734B',
      rubber: '#4A515C',
      brass: '#D9B166',
      glow: '#00E5FF',
      beads: ['#E58680', '#79ABD4', '#78B38A', '#E6C673', '#A68EC9']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.montessori_rainbow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = (frameWidth + 0.16) * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.44 * S;
  const footH = 0.026 * S;
  const plinthY = footH + plinthH * 0.5;
  const frameW = frameWidth * S;
  const stileW = 0.068 * S;
  const stileD = 0.105 * S;
  const railH = 0.064 * S;
  const railD = 0.092 * S;
  const innerW = frameW - stileW * 2;
  const rowPitch = 0.118 * S;
  const beamH = hasDividerBeam ? 0.044 * S : 0;
  const beamGap = hasDividerBeam ? 0.036 * S : 0;
  const innerH = rodCount * rowPitch + beamH + beamGap + 0.032 * S;
  const frameBotY = footH + plinthH + 0.026 * S;
  const stileH = innerH + railH * 2;
  const frameTopY = frameBotY + stileH;
  const frameZ = 0.035 * S;
  const rRod = 0.0085 * S;
  const rBead = 0.042 * S;
  const beadW = 0.056 * S;
  const rFerrule = 0.018 * S;
  const rRivet = 0.011 * S;
  const upperRows = hasDividerBeam ? Math.max(1, Math.floor(rodCount / 3)) : 0;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, plinthY,
    frameW, stileW, stileD, railH, railD, innerW,
    rowPitch, beamH, beamGap, innerH, frameBotY, stileH, frameTopY, frameZ,
    rRod, rBead, beadW, rFerrule, rRivet, upperRows
  });

  const matFrameWood = makeMat('mat_abacus_frame_wood', 'wood_natural', {
    color: pal.frameWood, roughness: 0.72, metalness: 0.03
  });
  const matDarkWood = makeMat('mat_abacus_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03
  });
  const matRubber = makeMat('mat_abacus_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_abacus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_abacus_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const beadMats = [];
  for (let i = 0; i < 5; i++) {
    beadMats.push(makeMat(`mat_abacus_bead_${i}`, 'primary_surface', {
      color: pal.beads[i], roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.38
    }));
  }

  const matPlaque = makeCanvasDecal('mat_abacus_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241912';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABACUS · BASE 10', w * 0.5, h * 0.44, w - 72);
    const dotColors = ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D4A24C', '#E07A5F'];
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = dotColors[i];
      ctx2d.beginPath();
      ctx2d.arc(w * 0.26 + i * (w * 0.12), h * 0.74, 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 160, roughness: 0.34, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.montessori_rainbow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_abacus_frame_wood) matByName.mat_abacus_frame_wood.color.set(p.frameWood);
    if (matByName.mat_abacus_dark_wood) matByName.mat_abacus_dark_wood.color.set(p.darkWood);
    if (matByName.mat_abacus_rubber) matByName.mat_abacus_rubber.color.set(p.rubber);
    if (matByName.mat_abacus_brass) matByName.mat_abacus_brass.color.set(p.brass);
    for (let i = 0; i < 5; i++) {
      const m = matByName[`mat_abacus_bead_${i}`];
      if (m) m.color.set(p.beads[i]);
    }
    if (matByName.mat_abacus_glow) {
      matByName.mat_abacus_glow.color.set(g);
      setDayEmissive(matByName.mat_abacus_glow, g, 0.22);
      setNightEmissive(matByName.mat_abacus_glow, g, 1.35);
    }
    if (matByName.mat_abacus_plaque_decal) {
      setDayEmissive(matByName.mat_abacus_plaque_decal, g, 0.14);
      setNightEmissive(matByName.mat_abacus_plaque_decal, g, 0.85);
    }
  });

  const smooth = roleProfile.smoothness || 2.35;

  // 1. Plinth base, non-slip rubber feet & front spec plaque
  const plinth = markNamedPart(makeMesh(
    'abacus_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, smooth),
    matDarkWood
  ));
  plinth.position.set(0, L.plinthY, 0);
  animGroup.add(plinth);

  const plinthTrim = makeMesh(
    'abacus_plinth_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036 * S, 0.022 * S, L.plinthD - 0.036 * S, 0.008 * S, 2, smooth)),
    matBrass
  );
  plinthTrim.position.set(0, L.footH + L.plinthH + 0.004 * S, 0);
  animGroup.add(plinthTrim);

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.006 * S, 0.11 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`abacus_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.40), (L.footH + 0.006 * S) * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueHousing = markNamedPart(makeMesh(
    'abacus_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.078 * S, 0.034 * S, 0.010 * S, 2, 2.5)),
    matBrass
  ));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('abacus_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear plinth recessed maker plate for back_34 visual richness
  const rearPlate = makeMesh(
    'abacus_rear_plate',
    makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.64, 0.026 * S, 0.014 * S, 0.014 * S, 0.005 * S),
    matBrass
  );
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, L.plinthY, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);

  // 2. Upright timber frame, mortise collars, brass corner brackets & rear A-frame braces
  const stileGeo = makeRoundedBox(L.stileW, L.stileH, L.stileD, 0.016 * S, 2, smooth);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.028 * S, 0.044 * S, L.stileD + 0.028 * S, 0.010 * S, 2, smooth));
  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.076 * S, 0.010 * S, 2, smooth));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, L.stileD + 0.016 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const stileX = sx * (L.frameW * 0.5 - L.stileW * 0.5);

    const stile = markNamedPart(makeMesh(`abacus_stile_${sideTag}`, stileGeo, matFrameWood));
    stile.position.set(stileX, L.frameBotY + L.stileH * 0.5, L.frameZ);
    animGroup.add(stile);

    const collar = makeMesh(`abacus_stile_collar_${sideTag}`, collarGeo, matBrass);
    collar.position.set(stileX, L.footH + L.plinthH + 0.018 * S, L.frameZ);
    animGroup.add(collar);

    const heelZ = -L.plinthD * 0.35;
    const heel = makeMesh(`abacus_rear_heel_${sideTag}`, heelGeo, matBrass);
    heel.position.set(stileX, L.footH + L.plinthH + 0.018 * S, heelZ);
    animGroup.add(heel);

    // Angled rear A-frame brace connecting upper stile to rear plinth heel
    const braceTopY = L.frameBotY + L.stileH * 0.62;
    makeStrutBetween(
      `abacus_rear_brace_${sideTag}`,
      [stileX, braceTopY, L.frameZ - L.stileD * 0.34],
      [stileX, L.footH + L.plinthH + 0.022 * S, heelZ],
      [0.022 * S, 0.026 * S],
      matDarkWood,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );

    // Corner brass brackets & front/rear domed rivets
    for (const [cyTag, cy] of [['top', L.frameTopY - L.railH * 0.5], ['bot', L.frameBotY + L.railH * 0.5]]) {
      const brk = makeMesh(`abacus_bracket_${sideTag}_${cyTag}`, bracketGeo, matBrass);
      brk.position.set(stileX, cy, L.frameZ);
      animGroup.add(brk);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`abacus_rivet_${sideTag}_${cyTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(stileX, cy, L.frameZ + sz * (L.stileD * 0.5 + 0.010 * S));
        animGroup.add(riv);
      }
    }
  }
  stileGeo.dispose(); collarGeo.dispose(); heelGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Rear horizontal cross-stretcher between the two A-frame braces
  const rearStretchY = L.footH + L.plinthH + (L.stileH * 0.28);
  const rearStretchZ = L.frameZ - L.stileD * 0.34 + ((-L.plinthD * 0.35) - (L.frameZ - L.stileD * 0.34)) * 0.56;
  makeStrutBetween(
    'abacus_rear_stretcher',
    [-(L.frameW * 0.5 - L.stileW * 0.5), rearStretchY, rearStretchZ],
    [+(L.frameW * 0.5 - L.stileW * 0.5), rearStretchY, rearStretchZ],
    [0.015 * S, 0.015 * S],
    matBrass,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  // Top & bottom horizontal rails
  const railGeo = makeRoundedBox(L.innerW + 0.028 * S, L.railH, L.railD, 0.014 * S, 2, smooth);
  const topRail = markNamedPart(makeMesh('abacus_top_rail', railGeo, matFrameWood));
  topRail.position.set(0, L.frameTopY - L.railH * 0.5, L.frameZ);
  const botRail = markNamedPart(makeMesh('abacus_bot_rail', railGeo, matFrameWood));
  botRail.position.set(0, L.frameBotY + L.railH * 0.5, L.frameZ);
  animGroup.add(topRail, botRail);
  railGeo.dispose();

  // 3. Compute rod Y coordinates & optional traditional horizontal divider beam
  const rodYs = [];
  let beamY = 0;
  if (hasDividerBeam) {
    const lowerRows = rodCount - L.upperRows;
    const baseInnerY = L.frameBotY + L.railH + 0.016 * S;
    for (let r = 0; r < lowerRows; r++) {
      rodYs.push(baseInnerY + (r + 0.5) * L.rowPitch);
    }
    beamY = baseInnerY + lowerRows * L.rowPitch + L.beamGap * 0.5 + L.beamH * 0.5;
    const upperStartY = beamY + L.beamH * 0.5 + L.beamGap * 0.5;
    for (let r = 0; r < L.upperRows; r++) {
      rodYs.push(upperStartY + (r + 0.5) * L.rowPitch);
    }

    const dividerMesh = markNamedPart(makeMesh(
      'abacus_divider_beam',
      makeRoundedBox(L.innerW + 0.026 * S, L.beamH, L.railD * 0.90, 0.010 * S, 2, smooth),
      matDarkWood
    ));
    dividerMesh.position.set(0, beamY, L.frameZ);
    animGroup.add(dividerMesh);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.beamH + 0.014 * S, L.railD * 0.98, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const cl = makeMesh(`abacus_divider_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
      cl.position.set(sx * (L.innerW * 0.5 - 0.010 * S), beamY, L.frameZ);
      animGroup.add(cl);
    }
    clampGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let p = -1; p <= 1; p++) {
      const pip = makeMesh(`abacus_divider_pip_${p + 2}`, pipGeo, matGlow, false);
      pip.position.set(p * (L.innerW * 0.28), beamY, L.frameZ + L.railD * 0.45 + 0.004 * S);
      animGroup.add(pip);
    }
    pipGeo.dispose();
  } else {
    const baseInnerY = L.frameBotY + L.railH + 0.016 * S;
    for (let r = 0; r < rodCount; r++) {
      rodYs.push(baseInnerY + (r + 0.5) * L.rowPitch);
    }
  }

  // 4. Horizontal brass rods, end ferrules & lathe-turned wooden beads
  const beadHalfW = L.beadW * 0.5;
  const beadProfile = [
    [0, -beadHalfW],
    [L.rBead * 0.46, -beadHalfW],
    [L.rBead * 0.86, -beadHalfW * 0.68],
    [L.rBead * 1.00, -beadHalfW * 0.22],
    [L.rBead * 1.00, +beadHalfW * 0.22],
    [L.rBead * 0.86, +beadHalfW * 0.68],
    [L.rBead * 0.46, +beadHalfW],
    [0, +beadHalfW]
  ];
  const beadGeo = makeLatheProfile(beadProfile, 12);
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.innerW + 0.032 * S, 10);
  const ferruleGeo = new THREE.CylinderGeometry(L.rFerrule, L.rFerrule, 0.022 * S, 10);

  const countPatterns = [
    [4, 2], [2, 4], [5, 1], [3, 2], [1, 5], [4, 2], [2, 4]
  ];
  const midRow = Math.floor(rodCount / 2);
  const beadStep = L.beadW + 0.005 * S;
  const leftEdgeX = -L.innerW * 0.5 + 0.026 * S + beadHalfW;
  const rightEdgeX = L.innerW * 0.5 - 0.026 * S - beadHalfW;

  for (let r = 0; r < rodCount; r++) {
    const ry = rodYs[r];
    const rowMat = beadMats[r % beadMats.length];

    const rodMesh = makeMesh(`abacus_rod_${r + 1}`, rodGeo, matBrass);
    rodMesh.rotation.z = -Math.PI * 0.5;
    rodMesh.position.set(0, ry, L.frameZ);
    animGroup.add(rodMesh);

    for (const sx of [-1, 1]) {
      const fer = makeMesh(`abacus_ferrule_${r + 1}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
      fer.rotation.z = -Math.PI * 0.5;
      fer.position.set(sx * (L.innerW * 0.5 - 0.006 * S), ry, L.frameZ);
      animGroup.add(fer);
    }

    const [leftCount, rightCount] = countPatterns[r % countPatterns.length];

    for (let b = 0; b < leftCount; b++) {
      const bead = makeMesh(`abacus_bead_r${r + 1}_l${b + 1}`, beadGeo, rowMat);
      bead.rotation.set((rand() - 0.5) * 0.05, 0, -Math.PI * 0.5);
      bead.position.set(leftEdgeX + b * beadStep, ry, L.frameZ);
      animGroup.add(bead);
    }

    for (let b = 0; b < rightCount; b++) {
      const bead = makeMesh(`abacus_bead_r${r + 1}_r${b + 1}`, beadGeo, rowMat);
      bead.rotation.set((rand() - 0.5) * 0.05, 0, -Math.PI * 0.5);
      bead.position.set(rightEdgeX - b * beadStep, ry, L.frameZ);
      animGroup.add(bead);
    }

    // Hero sliding tally bead on the middle row (prismatic_slide along X)
    if (r === midRow) {
      const slidePivot = markNamedPart(mountPivotAtLocal('bead_slide_pivot', animGroup, [0.02 * S, ry, L.frameZ], {
        role: 'bead_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.07 * S, 0.07 * S] }
      }));
      const heroBead = markNamedPart(makeMesh('abacus_hero_bead', beadGeo, rowMat));
      heroBead.rotation.z = -Math.PI * 0.5;
      slidePivot.add(heroBead);

      const heroRing = makeMesh('abacus_hero_bead_ring', new THREE.TorusGeometry(L.rBead * 1.01, 0.0065 * S, 8, 16), matGlow, false);
      heroRing.rotation.y = Math.PI * 0.5;
      slidePivot.add(heroRing);
    }
  }
  beadGeo.dispose(); rodGeo.dispose(); ferruleGeo.dispose();

  // 5. Top crown finial & rotating arithmetic emblem on core_pivot
  const finialPost = makeMesh(
    'abacus_crown_post',
    makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.036 * S, 0.016 * S], [0.018 * S, 0.042 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]
    ], 12),
    matBrass
  );
  finialPost.position.set(0, L.frameTopY - 0.006 * S, L.frameZ);
  animGroup.add(finialPost);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.frameTopY + 0.078 * S, L.frameZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreRing = makeMesh('abacus_crown_ring', new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 18), matBrass);
  const coreGem = makeMesh(
    'abacus_crown_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))),
    matGlow,
    false
  );
  corePivot.add(coreRing, coreGem);

  // 6. Standard socket & analytical collider
  addSocket('label_anchor', animGroup, [0, L.frameTopY + 0.18 * S, L.frameZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_abacus_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}