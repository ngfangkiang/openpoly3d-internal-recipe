// Asset: concert_xylophone | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Standing concert xylophone with two-tier tone bars, swept resonator bank, sliding mallet drawer, and hinged sheet-music stand.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'concert_xylophone',
  name: 'Concert Stage Xylophone',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_equipment', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'xylophone', 'percussion', 'instrument', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the tone bar deck for resting percussion mallets or small stage props',
    mallet_slot_l: 'Left end-cheek mallet rest anchor',
    mallet_slot_r: 'Right end-cheek mallet rest anchor',
    interior_socket: 'Inside the front sliding mallet drawer for spare beaters and tuning keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'rainbow_studio', 'obsidian_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasResonatorTubes: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Rosewood Xylophone',
      values: { colorway: 'rosewood_brass', accentColor: '', widthSpan: 1.38, hasResonatorTubes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Xylophone',
      values: { colorway: 'rainbow_studio', accentColor: '', widthSpan: 1.10, hasResonatorTubes: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Symphony Xylophone',
      values: { colorway: 'obsidian_stage', accentColor: '', widthSpan: 1.65, hasResonatorTubes: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Stage Spotlight Xylophone',
      values: { colorway: 'obsidian_stage', accentColor: '#00E5FF', widthSpan: 1.42, hasResonatorTubes: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Frame Studio Xylophone',
      values: { colorway: 'rainbow_studio', accentColor: '#FF9E2C', widthSpan: 1.28, hasResonatorTubes: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_drum_kit',
    'grand_concert_piano',
    'stage_microphone_stand',
    'brass_orchestra_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'rainbow_studio', 'obsidian_stage'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.10, 1.65, 1.38);
  const hasResonatorTubes = options.hasResonatorTubes !== undefined ? Boolean(options.hasResonatorTubes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasResonatorTubes, openAmount, nightMode, scale: S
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
    rosewood_brass: {
      woodFrame: '#7B4A28',
      barLow: '#6E3524',
      barMid: '#7C3E2A',
      barHigh: '#8B4830',
      barAcc: '#4E2418',
      brass: '#D4A24C',
      frame: '#2E333B',
      felt: '#3C3633',
      malletHead: '#C93B4B',
      malletShaft: '#D8B98E',
      glow: '#FF9E2C'
    },
    rainbow_studio: {
      woodFrame: '#D4B082',
      barLow: '#E05252',
      barMid: '#56A846',
      barHigh: '#2F6FD6',
      barAcc: '#3A414A',
      brass: '#C4CFD9',
      frame: '#424B57',
      felt: '#5A4A42',
      malletHead: '#FF9E2C',
      malletShaft: '#E8CFA6',
      glow: '#00E5FF'
    },
    obsidian_stage: {
      woodFrame: '#3A3538',
      barLow: '#4B3A3E',
      barMid: '#584448',
      barHigh: '#665054',
      barAcc: '#2C2629',
      brass: '#E0B862',
      frame: '#22262E',
      felt: '#2A2D34',
      malletHead: '#2F6FD6',
      malletShaft: '#C8B08A',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = widthSpan * S;
  const deckY = 0.80 * S;
  const zFront = 0.22 * S;
  const zBassBack = -0.36 * S;
  const zTrebleBack = -0.10 * S;
  const rWheel = 0.032 * S;
  const footBeamY = 0.095 * S;
  const drawerW = Math.min(0.46 * S, frameW * 0.36);
  const drawerH = 0.068 * S;
  const drawerD = 0.155 * S;
  const drawerStroke = 0.14 * S;
  const standPostZ = -0.27 * S;
  const standTopY = deckY + 0.34 * S;

  const L = strictLayout({
    S,
    frameW,
    halfW: frameW * 0.5,
    deckY,
    zFront,
    zBassBack,
    zTrebleBack,
    rWheel,
    footBeamY,
    xStandL: -frameW * 0.5 + 0.085 * S,
    xStandR: frameW * 0.5 - 0.085 * S,
    apronH: 0.096 * S,
    apronY: deckY - 0.062 * S,
    barThick: 0.022 * S,
    accLiftY: 0.046 * S,
    drawerW,
    drawerH,
    drawerD,
    drawerStroke,
    drawerY: deckY - 0.072 * S,
    standPostZ,
    standTopY,
    naturalCount: 11,
    hasResonatorTubes
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWoodFrame = makeMat('mat_xylo_wood', 'wood_natural', { color: pal.woodFrame, roughness: 0.72, metalness: 0.02 });
  const matBarLow = makeMat('mat_xylo_bar_low', 'wood_natural', { color: pal.barLow, roughness: 0.62, metalness: 0.03 });
  const matBarMid = makeMat('mat_xylo_bar_mid', 'wood_natural', { color: pal.barMid, roughness: 0.62, metalness: 0.03 });
  const matBarHigh = makeMat('mat_xylo_bar_high', 'wood_natural', { color: pal.barHigh, roughness: 0.62, metalness: 0.03 });
  const matBarAcc = makeMat('mat_xylo_bar_acc', 'wood_natural', { color: pal.barAcc, roughness: 0.60, metalness: 0.04 });
  const matBrass = makeMat('mat_xylo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matFrame = makeMat('mat_xylo_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
  const matFelt = makeMat('mat_xylo_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matRubber = makeMat('mat_xylo_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
  const matMalletHead = makeMat('mat_xylo_mallet_head', 'cloth_accent', { color: pal.malletHead, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
  const matMalletShaft = makeMat('mat_xylo_mallet_shaft', 'wood_natural', { color: pal.malletShaft, roughness: 0.68, metalness: 0.02 });
  const matGlow = makeMat('mat_xylo_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_xylo_wood) matByName.mat_xylo_wood.color.set(p.woodFrame);
    if (matByName.mat_xylo_bar_low) matByName.mat_xylo_bar_low.color.set(p.barLow);
    if (matByName.mat_xylo_bar_mid) matByName.mat_xylo_bar_mid.color.set(p.barMid);
    if (matByName.mat_xylo_bar_high) matByName.mat_xylo_bar_high.color.set(p.barHigh);
    if (matByName.mat_xylo_bar_acc) matByName.mat_xylo_bar_acc.color.set(p.barAcc);
    if (matByName.mat_xylo_brass) matByName.mat_xylo_brass.color.set(p.brass);
    if (matByName.mat_xylo_frame) matByName.mat_xylo_frame.color.set(p.frame);
    if (matByName.mat_xylo_felt) matByName.mat_xylo_felt.color.set(p.felt);
    if (matByName.mat_xylo_mallet_head) matByName.mat_xylo_mallet_head.color.set(p.malletHead);
    if (matByName.mat_xylo_mallet_shaft) matByName.mat_xylo_mallet_shaft.color.set(p.malletShaft);
    if (matByName.mat_xylo_glow) {
      matByName.mat_xylo_glow.color.set(g);
      setDayEmissive(matByName.mat_xylo_glow, g, 0.22);
      setNightEmissive(matByName.mat_xylo_glow, g, 1.45);
    }
  });

  // 1. Floor Stands, Locking Stage Casters & Lower Crossbars
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  const legPostGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, L.apronY - L.footBeamY + 0.02 * S], [0, L.apronY - L.footBeamY + 0.02 * S]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);

  const standSpecs = [
    { tag: 'bass', x: L.xStandL, zF: L.zFront - 0.02 * S, zB: L.zBassBack + 0.03 * S },
    { tag: 'treble', x: L.xStandR, zF: L.zFront - 0.02 * S, zB: L.zTrebleBack + 0.03 * S }
  ];

  for (const st of standSpecs) {
    const footLen = (st.zF - st.zB) + 0.08 * S;
    const footMidZ = (st.zF + st.zB) * 0.5;
    const footBeam = markNamedPart(makeMesh(
      `xylo_foot_beam_${st.tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.042 * S, footLen, 0.010 * S, 2, 2.5)),
      matFrame
    ));
    footBeam.position.set(st.x, L.footBeamY, footMidZ);
    animGroup.add(footBeam);

    for (const [czTag, cz] of [['f', st.zF], ['b', st.zB]]) {
      const wheel = makeMesh(`xylo_caster_wheel_${st.tag}_${czTag}`, wheelGeo, matRubber);
      wheel.position.set(st.x, L.rWheel, cz);
      const fork = makeMesh(`xylo_caster_fork_${st.tag}_${czTag}`, forkGeo, matBrass);
      fork.position.set(st.x, L.rWheel + 0.038 * S, cz);
      animGroup.add(wheel, fork);

      const postZ = czTag === 'f' ? st.zF - 0.04 * S : st.zB + 0.04 * S;
      const post = markNamedPart(makeMesh(`xylo_leg_${st.tag}_${czTag}`, legPostGeo, matFrame));
      post.position.set(st.x, L.footBeamY + 0.010 * S, postZ);
      const collar = makeMesh(`xylo_leg_collar_${st.tag}_${czTag}`, collarGeo, matBrass);
      collar.position.set(st.x, L.footBeamY + 0.016 * S, postZ);
      animGroup.add(post, collar);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();
  legPostGeo.dispose();
  collarGeo.dispose();

  const lowerBraceY = 0.25 * S;
  const bassMidZ = (L.zFront + L.zBassBack) * 0.5;
  const trebleMidZ = (L.zFront + L.zTrebleBack) * 0.5;
  makeStrutBetween('xylo_lower_crossbar', [L.xStandL, lowerBraceY, bassMidZ], [L.xStandR, lowerBraceY, trebleMidZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('xylo_diag_brace_bass', [L.xStandL, lowerBraceY, bassMidZ], [L.xStandL + 0.16 * S, L.apronY, bassMidZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('xylo_diag_brace_treble', [L.xStandR, lowerBraceY, trebleMidZ], [L.xStandR - 0.16 * S, L.apronY, trebleMidZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

  // 2. Sculpted End Cheeks, Trapezoidal Frame Rails & Front Brass Plaque
  for (const st of standSpecs) {
    const cheekD = (st.zF - st.zB) + 0.12 * S;
    const cheekMidZ = (st.zF + st.zB) * 0.5;
    const hCheek = 0.145 * S;
    const pts2D = [
      [-cheekD * 0.5, -hCheek * 0.5],
      [cheekD * 0.5, -hCheek * 0.5],
      [cheekD * 0.5, hCheek * 0.34],
      [cheekD * 0.15, hCheek * 0.52],
      [-cheekD * 0.5, hCheek * 0.58]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, 0.036 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const cheek = markNamedPart(makeMesh(`xylo_end_cheek_${st.tag}`, cheekGeo, matWoodFrame));
    cheek.position.set(st.x, L.deckY - 0.034 * S, cheekMidZ);
    animGroup.add(cheek);
    cheekGeo.dispose();

    const malletHook = makeMesh(`xylo_mallet_hook_${st.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.080 * S, 0.006 * S, 1, 2.6)), matBrass);
    malletHook.position.set(st.x + (st.tag === 'bass' ? -0.028 * S : 0.028 * S), L.deckY - 0.030 * S, cheekMidZ + 0.04 * S);
    animGroup.add(malletHook);
  }

  const frontApron = markNamedPart(makeMesh(
    'xylo_front_apron',
    makeRecessedPanel(L.frameW - 0.14 * S, L.apronH, 0.034 * S, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' }),
    matWoodFrame
  ));
  frontApron.position.set(0, L.apronY, L.zFront);
  animGroup.add(frontApron);

  const plaqueFrame = markNamedPart(makeMesh(
    'xylo_brand_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontApron, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_xylo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE68';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7DC94';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT XYLOPHONE', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('xylo_plaque_decal', plaqueFrame, matPlaqueDecal, [0.22 * S, 0.046 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Angled rear structural rail & bar support rails
  makeStrutBetween('xylo_rear_frame_rail', [L.xStandL, L.apronY + 0.01 * S, L.zBassBack + 0.02 * S], [L.xStandR, L.apronY + 0.01 * S, L.zTrebleBack + 0.02 * S], 0.020 * S, matWoodFrame, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('xylo_felt_rail_front', [L.xStandL, L.deckY - 0.018 * S, L.zFront - 0.075 * S], [L.xStandR, L.deckY - 0.018 * S, L.zFront - 0.075 * S], 0.012 * S, matFelt, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('xylo_felt_rail_mid', [L.xStandL, L.deckY - 0.018 * S, L.zBassBack + 0.16 * S], [L.xStandR, L.deckY - 0.018 * S, L.zTrebleBack + 0.10 * S], 0.012 * S, matFelt, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('xylo_felt_rail_acc_f', [L.xStandL, L.deckY + L.accLiftY - 0.018 * S, L.zBassBack + 0.19 * S], [L.xStandR, L.deckY + L.accLiftY - 0.018 * S, L.zTrebleBack + 0.12 * S], 0.011 * S, matFelt, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('xylo_felt_rail_acc_b', [L.xStandL, L.deckY + L.accLiftY - 0.018 * S, L.zBassBack + 0.06 * S], [L.xStandR, L.deckY + L.accLiftY - 0.018 * S, L.zTrebleBack + 0.04 * S], 0.011 * S, matFelt, { parent: animGroup, embed: 0.015 * S });

  // 3. Two-Tier Tone Bars (11 Natural + 7 Accidental) with Brass Mounting Pins
  const barSpanW = L.frameW - 0.24 * S;
  const xStart = -barSpanW * 0.5;
  const barStep = barSpanW / L.naturalCount;
  const barW = barStep * 0.80;
  const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.028 * S, 6);
  const naturalMats = [matBarLow, matBarMid, matBarHigh];

  for (let i = 0; i < L.naturalCount; i++) {
    const t = i / (L.naturalCount - 1);
    const bx = xStart + (i + 0.5) * barStep;
    const barLen = (0.37 - t * 0.18) * S;
    const bzCenter = (L.zFront - 0.032 * S) - barLen * 0.5;
    const barMat = naturalMats[Math.min(2, Math.floor(t * 2.99))];

    const barGeo = makeRoundedBox(barW, L.barThick, barLen, 0.006 * S, 2, smoothVal);
    const barMesh = makeMesh(`xylo_bar_nat_${i + 1}`, barGeo, barMat);
    barMesh.position.set(bx, L.deckY, bzCenter);
    animGroup.add(barMesh);
    barGeo.dispose();

    for (const pzOff of [-barLen * 0.30, barLen * 0.30]) {
      const pin = makeMesh(`xylo_pin_nat_${i + 1}_${pzOff > 0 ? 'f' : 'b'}`, pinGeo, matBrass, false);
      pin.position.set(bx, L.deckY + 0.004 * S, bzCenter + pzOff);
      animGroup.add(pin);
    }
  }

  const accSlots = [0, 1, 3, 4, 5, 7, 8];
  for (let idx = 0; idx < accSlots.length; idx++) {
    const slot = accSlots[idx];
    const t = (slot + 0.5) / (L.naturalCount - 1);
    const ax = xStart + (slot + 1.0) * barStep;
    const accLen = (0.24 - t * 0.10) * S;
    const zRearAtT = L.zBassBack + t * (L.zTrebleBack - L.zBassBack);
    const azCenter = zRearAtT + 0.035 * S + accLen * 0.5;

    const accGeo = makeRoundedBox(barW * 0.86, L.barThick, accLen, 0.005 * S, 2, smoothVal);
    const accMesh = makeMesh(`xylo_bar_acc_${idx + 1}`, accGeo, matBarAcc);
    accMesh.position.set(ax, L.deckY + L.accLiftY, azCenter);
    animGroup.add(accMesh);
    accGeo.dispose();
  }
  pinGeo.dispose();

  // 4. Swept Resonator Tube Bank (Structure Knob: hasResonatorTubes)
  if (L.hasResonatorTubes) {
    const rTube = 0.021 * S;
    const stayPts = [];
    for (let i = 0; i < L.naturalCount; i++) {
      const t = i / (L.naturalCount - 1);
      const tx = xStart + (i + 0.5) * barStep;
      const tz = (-0.11 + t * 0.12) * S;
      const tubeLen = (0.43 - t * 0.30) * S;
      const topY = L.deckY - 0.042 * S;
      const botY = topY - tubeLen;

      const tubeGeo = makeLatheProfile([
        [0, 0], [rTube * 0.88, 0], [rTube, 0.012 * S],
        [rTube, tubeLen - 0.012 * S], [rTube * 1.12, tubeLen], [0, tubeLen]
      ], 10);
      const tubeMesh = makeMesh(`xylo_resonator_${i + 1}`, tubeGeo, matBrass);
      tubeMesh.position.set(tx, botY, tz);
      animGroup.add(tubeMesh);
      tubeGeo.dispose();

      stayPts.push([tx, botY + 0.035 * S, tz]);
    }
    const stayGeo = makeTaperedTube(stayPts, 0.010 * S, 16, 8, { profile: 'round' });
    const stayMesh = markNamedPart(makeMesh('xylo_resonator_stay_bar', stayGeo, matFrame));
    animGroup.add(stayMesh);
    stayGeo.dispose();

    makeStrutBetween('xylo_resonator_mount_l', [L.xStandL, L.deckY - 0.38 * S, -0.11 * S], stayPts[0], 0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('xylo_resonator_mount_r', [L.xStandR, L.deckY - 0.15 * S, 0.01 * S], stayPts[stayPts.length - 1], 0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  }

  // 5. Under-Frame Sliding Mallet Storage Drawer (Prismatic Slide Joint)
  const drawerHousing = markNamedPart(makeMesh(
    'xylo_drawer_housing',
    makeRecessedPanel(L.drawerW + 0.032 * S, L.drawerH + 0.024 * S, L.drawerD + 0.014 * S, 0.014 * S, L.drawerD, 0.005 * S, { upAxis: '+z' }),
    matFrame
  ));
  drawerHousing.position.set(0, L.drawerY - 0.062 * S, L.zFront - L.drawerD * 0.5 - 0.008 * S);
  animGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mallet_pivot', animGroup, [0, L.drawerY - 0.062 * S, L.zFront - 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'xylo_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' }),
    matWoodFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'xylo_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
    matWoodFrame
  );
  drawerFront.position.set(0, 0, 0.006 * S);

  const drawerPull = makeMesh(
    'xylo_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.020 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Spare mallets inside the drawer
  for (const [si, szOff] of [[1, -0.026 * S], [2, 0.022 * S]]) {
    const spareShaft = makeMesh(`xylo_spare_shaft_${si}`, makeRoundedBox(L.drawerW * 0.76, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.6), matMalletShaft);
    spareShaft.position.set(-0.015 * S, -0.006 * S, -L.drawerD * 0.5 + szOff);
    const spareHead = makeMesh(`xylo_spare_head_${si}`, makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: si }), matMalletHead);
    spareHead.position.set(L.drawerW * 0.34, -0.004 * S, -L.drawerD * 0.5 + szOff);
    drawerOff.add(spareShaft, spareHead);
  }

  // 6. Rear Hinged Sheet-Music Stand & Stage LED Bar (Back-3/4 Detail + Night Mode)
  const clampBlock = markNamedPart(makeMesh(
    'xylo_stand_rear_clamp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.062 * S, 0.008 * S, 2, 2.5)),
    matFrame
  ));
  clampBlock.position.set(0, L.apronY + 0.01 * S, L.standPostZ + 0.025 * S);
  animGroup.add(clampBlock);

  const standPostH = L.standTopY - (L.apronY - 0.02 * S);
  const standPostGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, standPostH], [0, standPostH]
  ], 10);
  const standPost = markNamedPart(makeMesh('xylo_music_stand_post', standPostGeo, matFrame));
  standPost.position.set(0, L.apronY - 0.02 * S, L.standPostZ);
  animGroup.add(standPost);
  standPostGeo.dispose();

  const standPivot = markNamedPart(mountPivotAtLocal('music_stand_pivot', animGroup, [0, L.standTopY, L.standPostZ], {
    role: 'stand_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] },
    defaultOpenRatio: openAmount
  }));
  const standOff = makeOffsetGroup(standPivot, 'music_stand_offset', { rot: [-0.30 + openAmount * 0.16, 0, 0] });

  const standBoard = markNamedPart(makeMesh(
    'xylo_music_stand_board',
    bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.016 * S, 0.006 * S, 2, 2.5)),
    matFrame
  ));
  standBoard.position.set(0, 0.08 * S, 0.012 * S);

  const standLedge = makeMesh(
    'xylo_music_stand_ledge',
    bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  standLedge.position.set(0, -0.056 * S, 0.032 * S);

  const lampHood = markNamedPart(makeMesh(
    'xylo_stage_lamp_hood',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.038 * S, 0.006 * S, 1, 2.6)),
    matFrame
  ));
  lampHood.position.set(0, 0.228 * S, 0.034 * S);

  const lampLed = markNamedPart(makeMesh(
    'xylo_stage_lamp_led',
    makeRoundedBox(0.21 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6),
    matGlow,
    false
  ));
  lampLed.position.set(0, 0.214 * S, 0.038 * S);

  standOff.add(standBoard, standLedge, lampHood, lampLed);

  const matSheetDecal = makeCanvasDecal('mat_xylo_sheet_music', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8B89A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALLEGRO CON BRIO', w * 0.5, 28, w - 36);
    ctx2d.strokeStyle = '#3A322C';
    ctx2d.lineWidth = 2;
    for (let stave = 0; stave < 3; stave++) {
      const sy = 56 + stave * 54;
      for (let ln = 0; ln < 5; ln++) {
        ctx2d.beginPath();
        ctx2d.moveTo(22, sy + ln * 7);
        ctx2d.lineTo(w - 22, sy + ln * 7);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E1A17';
      for (let n = 0; n < 7; n++) {
        const nx = 44 + n * 30;
        const ny = sy + ((n * 2 + stave) % 4) * 7;
        ctx2d.beginPath();
        ctx2d.ellipse(nx, ny, 5, 3.8, -0.3, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(nx + 4, ny - 22, 2, 22);
      }
    }
  }, { width: 256, height: 224, roughness: 0.80, metalness: 0.0 });
  mountSurfaceDecal('xylo_sheet_music_decal', standBoard, matSheetDecal, [0.35 * S, 0.23 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: standOff
  });

  // 7. Hero Asymmetric Resting Percussion Mallets on Tone Bar Deck
  const malletSpecs = [
    { tag: 'l', pA: [-0.26 * S, L.deckY + 0.017 * S, 0.16 * S], pB: [-0.08 * S, L.deckY + 0.023 * S, -0.05 * S] },
    { tag: 'r', pA: [0.22 * S, L.deckY + 0.017 * S, 0.17 * S], pB: [0.06 * S, L.deckY + 0.023 * S, -0.02 * S] }
  ];
  for (const ms of malletSpecs) {
    const shaft = markNamedPart(makeStrutBetween(`xylo_hero_mallet_shaft_${ms.tag}`, ms.pA, ms.pB, [0.005 * S, 0.0045 * S], matMalletShaft, { parent: animGroup, embed: 0.0 }));
    const head = markNamedPart(makeMesh(`xylo_hero_mallet_head_${ms.tag}`, makeSmoothBlob(0.020 * S, { wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0, seed: ms.tag === 'l' ? 11 : 17 }), matMalletHead));
    head.position.set(ms.pB[0], ms.pB[1], ms.pB[2]);
    animGroup.add(head);
    void shaft;
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.deckY + L.barThick * 0.5, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mallet_slot_l', animGroup, [L.xStandL - 0.032 * S, L.deckY - 0.018 * S, bassMidZ + 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('mallet_slot_r', animGroup, [L.xStandR + 0.032 * S, L.deckY - 0.018 * S, trebleMidZ + 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('interior_socket', drawerOff, [0, -0.004 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_xylophone_main',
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