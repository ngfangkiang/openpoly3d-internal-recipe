// Asset: wooden_bead_frame | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center
// Montessori wooden counting bead frame with prismatic sliding bead clusters and optional chalkboard header.

export const meta = {
  id: 'wooden_bead_frame',
  name: 'Wooden Bead Frame',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_prop', 'sliding_beads', 'customizable_colorway'],
  sceneTags: ['abacus', 'bead_frame', 'montessori', 'education', 'math', 'wood', 'science_edu', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center floating anchor for math telemetry badges or educational callouts',
    top_stack: 'Top crossbeam center for resting small study props or reward tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'montessori_rainbow',
      options: ['montessori_rainbow', 'nordic_pastel', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rowCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasChalkboardHeader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beadShift: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Montessori Rainbow Frame',
      values: { colorway: 'montessori_rainbow', accentColor: '', rowCount: 5, hasChalkboardHeader: true, beadShift: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic 4-Row',
      values: { colorway: 'nordic_pastel', accentColor: '', rowCount: 4, hasChalkboardHeader: false, beadShift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut 6-Row',
      values: { colorway: 'walnut_brass', accentColor: '', rowCount: 6, hasChalkboardHeader: true, beadShift: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Study Counter',
      values: { colorway: 'montessori_rainbow', accentColor: '#00E5FF', rowCount: 5, hasChalkboardHeader: true, beadShift: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Top Walnut 6-Row',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', rowCount: 6, hasChalkboardHeader: false, beadShift: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_alphabet_blocks',
    'classroom_globe_stand',
    'balance_scale_weights',
    'geometry_solid_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['montessori_rainbow', 'nordic_pastel', 'walnut_brass'], 'montessori_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rowCount = clampInt(options.rowCount, 4, 6, 5);
  const hasChalkboardHeader = options.hasChalkboardHeader !== undefined ? Boolean(options.hasChalkboardHeader) : true;
  const beadShift = clamp(options.beadShift, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rowCount, hasChalkboardHeader, beadShift, nightMode, scale: scaleVal
  });

  const PALETTES = {
    montessori_rainbow: {
      wood: '#C89B65',
      woodDark: '#9A6C3C',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      slate: '#26323B',
      glow: '#FF9E2C',
      beads: ['#E04F5F', '#F2994A', '#F2C94C', '#46B36E', '#3B82D6', '#8E63CE']
    },
    nordic_pastel: {
      wood: '#DFC5A4',
      woodDark: '#B3936D',
      brass: '#C9B38C',
      steel: '#C8D2DC',
      slate: '#323E48',
      glow: '#00E5FF',
      beads: ['#E58F8E', '#F0B78D', '#E8D58E', '#8FC1A9', '#88B4D8', '#B89FD0']
    },
    walnut_brass: {
      wood: '#6E4726',
      woodDark: '#4B2E17',
      brass: '#D8A648',
      steel: '#A6B0BC',
      slate: '#20262E',
      glow: '#FF9E2C',
      beads: ['#B8423D', '#C97B36', '#D4A24C', '#3A6B52', '#2E5880', '#8C5B3E']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.montessori_rainbow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthW = 1.08 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.36 * S;
  const plinthTopY = footH + plinthH;
  const frameW = 0.96 * S;
  const stileW = 0.082 * S;
  const stileD = 0.078 * S;
  const railH = 0.068 * S;
  const railD = 0.062 * S;
  const rowStepY = 0.112 * S;
  const frameInnerH = (rowCount + 0.55) * rowStepY;
  const stileH = frameInnerH + railH * 2;
  const frameTopY = plinthTopY + stileH;
  const innerW = frameW - stileW * 2;
  const bushingLen = 0.018 * S;
  const usableW = innerW - bushingLen * 2 - 0.016 * S;
  const beadW = 0.048 * S;
  const beadGap = 0.0025 * S;
  const beadPitch = beadW + beadGap;
  const rBead = 0.036 * S;
  const rRod = 0.0085 * S;
  const rBushing = 0.0155 * S;
  const rRivet = 0.0085 * S;
  const rFinial = 0.026 * S;
  const headerW = 0.64 * S;
  const headerH = 0.22 * S;
  const headerD = 0.056 * S;
  const headerY = frameTopY + 0.032 * S + headerH * 0.5;
  const topAnchorY = hasChalkboardHeader ? (frameTopY + 0.032 * S + headerH) : (frameTopY + 0.048 * S);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    frameW, stileW, stileD, railH, railD, rowStepY, frameInnerH, stileH, frameTopY,
    innerW, bushingLen, usableW, beadW, beadGap, beadPitch,
    rBead, rRod, rBushing, rRivet, rFinial,
    headerW, headerH, headerD, headerY, topAnchorY,
    rowCount, hasChalkboardHeader
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matWoodDark = makeMat('mat_frame_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
  const matBrass = makeMat('mat_frame_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matSteel = makeMat('mat_frame_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matSlate = makeMat('mat_frame_slate', 'secondary_trim', { color: pal.slate, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matChalk = makeMat('mat_chalk_stick', 'stone_mineral', { color: '#F5F3EC', roughness: 0.90, metalness: 0.0 });
  const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const beadMats = [];
  for (let i = 0; i < 6; i++) {
    beadMats.push(makeMat(`mat_bead_row_${i + 1}`, 'primary_surface', {
      color: pal.beads[i],
      roughness: 0.30,
      metalness: 0.04,
      hdrClearcoat: 0.72,
      hdrClearcoatRoughness: 0.16
    }));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.montessori_rainbow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_wood_dark) matByName.mat_frame_wood_dark.color.set(p.woodDark);
    if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
    if (matByName.mat_frame_slate) matByName.mat_frame_slate.color.set(p.slate);
    for (let i = 0; i < 6; i++) {
      const m = matByName[`mat_bead_row_${i + 1}`];
      if (m) m.color.set(p.beads[i]);
    }
    if (matByName.mat_counter_glow) {
      matByName.mat_counter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_counter_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_counter_glow, gHex, 1.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.4;

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, smooth, 0.96);
  const plinth = markNamedPart(makeMesh('bead_frame_plinth', plinthGeo, matWoodDark));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSlate);
      foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.074 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('bead_frame_plaque_bezel', plaqueBezelGeo, matBrass));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_abacus_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COUNTING FRAME · 10x', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(72, h * 0.74, w - 144, 10);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('bead_frame_plaque_face', plaqueHousing, matPlaque, [0.36 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const pip = makeMesh(`plaque_led_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
    pip.position.set(sx * 0.195 * S, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.016 * S);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(0.36 * S, 0.068 * S, 0.024 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearPlate = markNamedPart(makeMesh('plinth_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const stileGeo = makeRoundedBox(L.stileW, L.stileH + 0.016 * S, L.stileD, 0.016 * S, 2, smooth, 0.94);
  const railGeo = makeRoundedBox(L.innerW + 0.030 * S, L.railH, L.railD, 0.014 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.018 * S, 0.072 * S, L.stileD + 0.016 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 0.85, 0], [L.rFinial * 0.92, 0.012 * S],
    [L.rFinial * 0.55, 0.022 * S], [L.rFinial, 0.038 * S],
    [L.rFinial * 0.72, 0.056 * S], [0, 0.062 * S]
  ], lodSeg(12, 8));

  const stileX = L.frameW * 0.5 - L.stileW * 0.5;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stile = markNamedPart(makeMesh(`frame_stile_${tag}`, stileGeo, matWood));
    stile.position.set(sx * stileX, L.plinthTopY + L.stileH * 0.5 - 0.008 * S, 0.018 * S);
    animGroup.add(stile);

    for (const [bTag, by] of [['bot', L.plinthTopY + 0.038 * S], ['top', L.frameTopY - 0.034 * S]]) {
      const bracket = makeMesh(`frame_bracket_${tag}_${bTag}`, bracketGeo, matBrass);
      bracket.position.set(sx * stileX, by, 0.018 * S);
      animGroup.add(bracket);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`frame_rivet_${tag}_${bTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
        rivet.position.set(sx * stileX, by, 0.018 * S + sz * (L.stileD * 0.5 + 0.009 * S));
        animGroup.add(rivet);
      }
    }

    const finial = makeMesh(`frame_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * stileX, L.frameTopY - 0.006 * S, 0.018 * S);
    animGroup.add(finial);
  }
  stileGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose(); finialGeo.dispose();

  const botRail = markNamedPart(makeMesh('frame_rail_bottom', railGeo, matWood));
  botRail.position.set(0, L.plinthTopY + L.railH * 0.5 - 0.006 * S, 0.018 * S);
  const topRail = markNamedPart(makeMesh('frame_rail_top', railGeo, matWood));
  topRail.position.set(0, L.frameTopY - L.railH * 0.5, 0.018 * S);
  animGroup.add(botRail, topRail);
  railGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_top_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 1; n <= 10; n++) {
      const xPos = 32 + ((n - 0.5) / 10) * (w - 64);
      ctx2d.fillText(String(n), xPos, h * 0.52, 36);
    }
  }, { width: 512, height: 64, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('frame_top_ruler_face', topRail, matRulerDecal, [L.innerW * 0.88, L.railH * 0.62], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearTieGeo = makeRoundedBox(L.frameW * 0.88, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4);
  const rearTie = markNamedPart(makeMesh('frame_rear_tie_bar', rearTieGeo, matWood));
  rearTie.position.set(0, L.plinthTopY + 0.016 * S, -L.plinthD * 0.32);
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `frame_rear_brace_${tag}`,
      [sx * stileX, L.plinthTopY + L.stileH * 0.46, 0.018 * S - L.stileD * 0.35],
      [sx * (L.frameW * 0.39), L.plinthTopY + 0.022 * S, -L.plinthD * 0.32],
      [0.015 * S, 0.019 * S],
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const halfRodSpan = L.innerW * 0.5 + 0.016 * S;
  const rodProfile = [
    [0, -halfRodSpan],
    [L.rBushing, -halfRodSpan],
    [L.rBushing, -L.innerW * 0.5 + L.bushingLen],
    [L.rRod, -L.innerW * 0.5 + L.bushingLen + 0.004 * S],
    [L.rRod, L.innerW * 0.5 - L.bushingLen - 0.004 * S],
    [L.rBushing, L.innerW * 0.5 - L.bushingLen],
    [L.rBushing, halfRodSpan],
    [0, halfRodSpan]
  ];
  const rodGeo = makeLatheProfile(rodProfile, lodSeg(10, 8));

  const hb = L.beadW * 0.5;
  const beadProfile = [
    [0, -hb],
    [L.rBead * 0.52, -hb],
    [L.rBead * 0.90, -hb * 0.62],
    [L.rBead, 0],
    [L.rBead * 0.90, hb * 0.62],
    [L.rBead * 0.52, hb],
    [0, hb]
  ];
  const beadGeo = makeLatheProfile(beadProfile, lodSeg(10, 8));

  const leftCounts = [3, 5, 2, 6, 4, 7];
  const openGapW = Math.max(0.08 * S, L.usableW - 10 * L.beadPitch);
  const slideTravel = Math.max(0.04 * S, openGapW - 0.014 * S);
  const bottomRowY = L.plinthTopY + L.railH + L.rowStepY * 0.72;

  for (let r = 0; r < L.rowCount; r++) {
    const rowY = bottomRowY + r * L.rowStepY;
    const rod = markNamedPart(makeMesh(`abacus_rod_${r + 1}`, rodGeo, matSteel));
    rod.rotation.z = -Math.PI * 0.5;
    rod.position.set(0, rowY, 0.018 * S);
    animGroup.add(rod);

    const rowMat = beadMats[r % beadMats.length];
    const leftCount = leftCounts[r % leftCounts.length];
    const rightCount = 10 - leftCount;

    for (let i = 0; i < leftCount; i++) {
      const bx = -L.usableW * 0.5 + L.beadW * 0.5 + i * L.beadPitch;
      const bead = makeMesh(`bead_r${r + 1}_l${i + 1}`, beadGeo, rowMat);
      bead.rotation.z = Math.PI * 0.5;
      bead.position.set(bx, rowY, 0.018 * S);
      animGroup.add(bead);
    }

    let rightHost = animGroup;
    let rightBaseX = 0;
    let rightY = rowY;
    let rightZ = 0.018 * S;

    if (r < 3) {
      const slidePivot = markNamedPart(mountPivotAtLocal(`bead_slide_${r + 1}_pivot`, animGroup, [0, rowY, 0.018 * S], {
        role: 'bead_slider',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-slideTravel, 0] },
        defaultOpenRatio: beadShift
      }));
      const slideFactor = clamp(beadShift * (1.0 - r * 0.18), 0, 1, beadShift);
      rightHost = makeOffsetGroup(slidePivot, `bead_slide_${r + 1}_offset`, {
        rot: [0, 0, 0],
        pos: [-slideFactor * slideTravel, 0, 0]
      });
      rightY = 0;
      rightZ = 0;
    } else {
      const staticShift = clamp(beadShift * 0.45, 0, 1, 0.15) * slideTravel;
      rightBaseX = -staticShift;
    }

    for (let j = 0; j < rightCount; j++) {
      const bx = rightBaseX + L.usableW * 0.5 - L.beadW * 0.5 - j * L.beadPitch;
      const bead = makeMesh(`bead_r${r + 1}_r${j + 1}`, beadGeo, rowMat);
      bead.rotation.z = Math.PI * 0.5;
      bead.position.set(bx, rightY, rightZ);
      rightHost.add(bead);
    }
  }
  rodGeo.dispose();
  beadGeo.dispose();

  if (L.hasChalkboardHeader) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `header_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.headerW * 0.34), L.frameTopY - 0.014 * S, 0.018 * S],
        [sx * (L.headerW * 0.34), L.headerY - L.headerH * 0.42, 0.018 * S],
        0.015 * S,
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const headerFrameGeo = makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.014 * S, 2, smooth);
    const headerFrame = markNamedPart(makeMesh('chalkboard_header_frame', headerFrameGeo, matWoodDark));
    headerFrame.position.set(0, L.headerY, 0.018 * S);
    animGroup.add(headerFrame);
    headerFrameGeo.dispose();

    const slateGeo = makeRoundedBox(L.headerW * 0.88, L.headerH * 0.76, 0.014 * S, 0.004 * S, 1, 2.2);
    const slateBoard = markNamedPart(makeMesh('chalkboard_slate_panel', slateGeo, matSlate));
    slateBoard.position.set(0, L.headerY, 0.018 * S + L.headerD * 0.5 + 0.002 * S);
    animGroup.add(slateBoard);
    slateGeo.dispose();

    const matChalkDecal = makeCanvasDecal('mat_chalkboard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#233038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255, 250, 240, 0.35)';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#F7F4EA';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('3 + 5 = 8', w * 0.5, h * 0.44, w - 72);
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('ONES · TENS · HUNDREDS', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 192, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('chalkboard_math_face', slateBoard, matChalkDecal, [L.headerW * 0.82, L.headerH * 0.68], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const trayGeo = makeRoundedBox(L.headerW * 0.84, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const chalkTray = markNamedPart(makeMesh('chalkboard_tray', trayGeo, matWood));
    chalkTray.position.set(0, L.headerY - L.headerH * 0.44, 0.018 * S + L.headerD * 0.5 + 0.020 * S);
    animGroup.add(chalkTray);
    trayGeo.dispose();

    const chalkGeo = makeLatheProfile([
      [0, -0.028 * S], [0.0055 * S, -0.028 * S], [0.0055 * S, 0.028 * S], [0, 0.028 * S]
    ], 8);
    for (const [ci, cx] of [[1, -0.11 * S], [2, -0.03 * S]]) {
      const stick = makeMesh(`chalk_stick_${ci}`, chalkGeo, matChalk);
      stick.rotation.z = Math.PI * 0.5;
      stick.rotation.y = ci === 1 ? 0.08 : -0.06;
      stick.position.set(cx, L.headerY - L.headerH * 0.44 + 0.014 * S, 0.018 * S + L.headerD * 0.5 + 0.022 * S);
      animGroup.add(stick);
    }
    chalkGeo.dispose();

    const eraserGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.2);
    const eraser = makeMesh('chalk_eraser', eraserGeo, matWood);
    eraser.position.set(0.14 * S, L.headerY - L.headerH * 0.44 + 0.020 * S, 0.018 * S + L.headerD * 0.5 + 0.022 * S);
    animGroup.add(eraser);
    eraserGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topAnchorY + 0.14 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bead_frame_main',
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