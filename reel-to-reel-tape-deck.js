// Asset: reel_to_reel_tape_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic 1970s Hi-Fi Reel-to-Reel Tape Deck with twin rotary reels, analog VU meters & hinged dust cover
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'reel_to_reel_tape_deck',
  name: 'Reel-to-Reel Tape Deck',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_audio', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['retro', 'audio', 'tape', 'studio', 'analog', 'hi-fi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the hinged dust cover for stacking tape boxes, vinyl sleeves, or small studio props',
    interior_socket: 'Central headblock bay for magnetic tape cartridges or diagnostic probes',
    slot_1: 'Front-left 1/4-inch headphone jack port for studio headphone plugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_silver',
      options: ['walnut_silver', 'studio_black', 'cream_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    reelStyle: {
      type: 'select',
      group: 'structure',
      default: 'nab_metal',
      options: ['nab_metal', 'studio_spool', 'bare_hubs']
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brushed Silver',
      values: { colorway: 'walnut_silver', accentColor: '', deckWidth: 0.56, reelStyle: 'nab_metal', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Transport',
      values: { colorway: 'cream_vintage', accentColor: '', deckWidth: 0.48, reelStyle: 'bare_hubs', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Studio Master Deck',
      values: { colorway: 'studio_black', accentColor: '', deckWidth: 0.68, reelStyle: 'nab_metal', openAmount: 0.55, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Mastering Session',
      values: { colorway: 'studio_black', accentColor: '#FF9E2C', deckWidth: 0.60, reelStyle: 'nab_metal', openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cream Vintage Spool Deck',
      values: { colorway: 'cream_vintage', accentColor: '#00E5FF', deckWidth: 0.56, reelStyle: 'studio_spool', openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_boombox_stereo',
    'crt_studio_monitor',
    'analog_synthesizer_deck',
    'cassette_tape_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_silver', 'studio_black', 'cream_vintage'], 'walnut_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.48, 0.68, 0.56);
  const reelStyle = pick(options.reelStyle, ['nab_metal', 'studio_spool', 'bare_hubs'], 'nab_metal');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, reelStyle, openAmount, nightMode, scale: scaleVal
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
    walnut_silver: { wood: '#7C4D2B', face: '#C6CDD4', console: '#343B44', reel: '#BCC5CE', brass: '#D4A24C', rubber: '#262A30', tape: '#3B281E', glow: '#FF9E2C', rec: '#C93B4B', glass: '#B8D4E8' },
    studio_black:  { wood: '#3A3E45', face: '#464E59', console: '#252A32', reel: '#B8C4D0', brass: '#D4A24C', rubber: '#1F2329', tape: '#3A261C', glow: '#00E5FF', rec: '#D93B4B', glass: '#9CB8CC' },
    cream_vintage: { wood: '#B98A58', face: '#E6DEC8', console: '#4B525A', reel: '#D8C7A0', brass: '#D6A448', rubber: '#2D3036', tape: '#4A3123', glow: '#FFAE38', rec: '#C93B4B', glass: '#C2D9E6' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = deckWidth * S;
  const cabH = 0.52 * S;
  const cabD = 0.27 * S;
  const footH = 0.028 * S;
  const cheekW = 0.030 * S;
  const innerW = cabW - cheekW * 2 - 0.012 * S;
  const upperH = cabH * 0.58;
  const lowerH = cabH * 0.34;
  const faceThick = 0.024 * S;
  const frontZ = cabD * 0.5;
  const faceFrontZ = frontZ + faceThick * 0.5;
  const upperCenterY = footH + cabH - upperH * 0.5 - 0.020 * S;
  const lowerCenterY = footH + lowerH * 0.5 + 0.018 * S;
  const rReel = Math.min(innerW * 0.245, upperH * 0.44);
  const reelOffsetX = innerW * 0.265;
  const reelY = upperCenterY + upperH * 0.08;
  const reelZ = faceFrontZ + 0.028 * S;
  const rTapeL = rReel * 0.78;
  const rTapeR = rReel * 0.56;
  const rHub = rReel * 0.26;
  const rRoller = 0.015 * S;
  const rKnob = 0.021 * S;
  const headBlockY = upperCenterY - upperH * 0.30;
  const lidHingeY = footH + cabH + 0.008 * S;
  const lidHingeZ = -cabD * 0.5 + 0.014 * S;
  const coverD = cabD + 0.072 * S;
  const coverH = 0.068 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cheekW, innerW, upperH, lowerH,
    faceThick, frontZ, faceFrontZ, upperCenterY, lowerCenterY,
    rReel, reelOffsetX, reelY, reelZ, rTapeL, rTapeR, rHub, rRoller, rKnob,
    headBlockY, lidHingeY, lidHingeZ, coverD, coverH,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.38)
  });

  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matFace = makeMat('mat_deck_face', 'primary_surface', {
    color: pal.face, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matConsole = makeMat('mat_deck_console', 'secondary_trim', {
    color: pal.console, roughness: 0.48, metalness: 0.24, microTexture: true, microKind: 'panel_lines'
  });
  const matReel = makeMat('mat_deck_reel', 'metal_hardware', {
    color: pal.reel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_deck_knob', 'metal_hardware', {
    color: '#B8C2CC', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'knurled_grip'
  });
  const matTape = makeMat('mat_deck_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.42, metalness: 0.14
  });
  const matRecBtn = makeMat('mat_deck_rec', 'cloth_accent', {
    color: pal.rec, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_deck_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const makeVuDecalMat = (matName, needleDeg, labelText) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF0D4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    const cx = w * 0.5;
    const cy = h * 0.92;
    const arcR = h * 0.68;

    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.66, Math.PI * 1.82);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('-20   -10   -3   0', w * 0.44, h * 0.26, w * 0.65);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('+3', w * 0.80, h * 0.26, w * 0.18);
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(labelText, cx, h * 0.62, w * 0.50);

    const rad = (-90 + needleDeg) * Math.PI / 180;
    ctx2d.strokeStyle = '#1E1A16';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(rad) * arcR * 1.04, cy + Math.sin(rad) * arcR * 1.04);
    ctx2d.stroke();

    ctx2d.fillStyle = '#343B44';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 160, transparent: false, roughness: 0.28, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matVuL = makeVuDecalMat('mat_vu_meter_l', -18, 'VU L');
  const matVuR = makeVuDecalMat('mat_vu_meter_r', 12, 'VU R');

  const matCounterDecal = makeCanvasDecal('mat_tape_counter', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7682';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0 4 2 8', w * 0.5, h * 0.52, w * 0.84);
  }, { width: 256, height: 80, transparent: false, roughness: 0.26, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY HI-FI MODEL RT-70', w * 0.5, h * 0.38, w * 0.86);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('7.5 / 3.75 IPS  •  AC 230V 50Hz', w * 0.5, h * 0.72, w * 0.86);
  }, { width: 384, height: 112, transparent: false, roughness: 0.34, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_deck_face) matByName.mat_deck_face.color.set(p.face);
    if (matByName.mat_deck_console) matByName.mat_deck_console.color.set(p.console);
    if (matByName.mat_deck_reel) matByName.mat_deck_reel.color.set(p.reel);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_rubber) matByName.mat_deck_rubber.color.set(p.rubber);
    if (matByName.mat_deck_tape) matByName.mat_deck_tape.color.set(p.tape);
    if (matByName.mat_deck_rec) matByName.mat_deck_rec.color.set(p.rec);
    if (matByName.mat_deck_glass) matByName.mat_deck_glass.color.set(p.glass);
    if (matByName.mat_deck_glow) {
      matByName.mat_deck_glow.color.set(gHex);
      setDayEmissive(matByName.mat_deck_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_deck_glow, gHex, 1.45);
    }
    for (const vuName of ['mat_vu_meter_l', 'mat_vu_meter_r']) {
      if (matByName[vuName]) {
        setDayEmissive(matByName[vuName], '#FFE8B8', 0.18);
        setNightEmissive(matByName[vuName], gHex, 1.15);
      }
    }
  });

  // --- 1. Main Cabinet Core, Wooden Side Cheeks & Isolation Feet ---
  const cabCoreGeo = makeRoundedBox(L.cabW - L.cheekW * 1.4, L.cabH, L.cabD, 0.014 * S, 2, L.smoothness);
  const cabCore = markNamedPart(makeMesh('deck_cabinet_core', cabCoreGeo, matConsole));
  cabCore.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabCore);
  cabCoreGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cabH + 0.012 * S, L.cabD + 0.014 * S, 0.012 * S, 2, L.smoothness));
  const handleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cabinet_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.cabW * 0.5 - L.cheekW * 0.5), L.footH + L.cabH * 0.5, 0);
    animGroup.add(cheek);

    const hX = sx * (L.cabW * 0.5 + 0.004 * S);
    const hY = L.footH + L.cabH * 0.54;
    const hHalfZ = 0.055 * S;
    for (const sz of [-1, 1]) {
      const mount = makeMesh(`side_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, handleBaseGeo, matBrass);
      mount.position.set(hX, hY, sz * hHalfZ);
      animGroup.add(mount);
    }
    const handleBar = makeTaperedTube(
      [
        [hX - sx * 0.004 * S, hY, -hHalfZ],
        [hX + sx * 0.024 * S, hY, -hHalfZ * 0.82],
        [hX + sx * 0.024 * S, hY, hHalfZ * 0.82],
        [hX - sx * 0.004 * S, hY, hHalfZ]
      ],
      0.007 * S, lodSeg(14, 8), lodSeg(8, 6), { profile: 'round' }
    );
    const handleMesh = makeMesh(`side_handle_${tag}`, handleBar, matReel);
    animGroup.add(handleMesh);
    handleBar.dispose();
  }
  cheekGeo.dispose();
  handleBaseGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.028 * S, 0.005 * S], [0.022 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]],
    lodSeg(14, 10)
  );
  const footRingGeo = new THREE.TorusGeometry(0.025 * S, 0.003 * S, 6, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deck_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0, sz * (L.cabD * 0.5 - 0.050 * S));
      animGroup.add(foot);
      const ring = makeMesh(`deck_foot_ring_${fTag}`, footRingGeo, matBrass, false);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0.008 * S, sz * (L.cabD * 0.5 - 0.050 * S));
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // --- 2. Upper Transport Faceplate & Lower Control Console ---
  const upperPlateGeo = makeRecessedPanel(L.innerW, L.upperH, L.faceThick, 0.018 * S, 0.008 * S, 0.006 * S, { face: '+z' });
  const upperPlate = markNamedPart(makeMesh('transport_faceplate', upperPlateGeo, matFace));
  upperPlate.position.set(0, L.upperCenterY, L.frontZ);
  animGroup.add(upperPlate);
  upperPlateGeo.dispose();

  const lowerPlateGeo = makeRecessedPanel(L.innerW, L.lowerH, L.faceThick, 0.016 * S, 0.009 * S, 0.006 * S, { face: '+z' });
  const lowerPlate = markNamedPart(makeMesh('control_console_panel', lowerPlateGeo, matConsole));
  lowerPlate.position.set(0, L.lowerCenterY, L.frontZ);
  animGroup.add(lowerPlate);
  lowerPlateGeo.dispose();

  const dividerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.006 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const dividerStrip = makeMesh('console_divider_strip', dividerStripGeo, matBrass);
  dividerStrip.position.set(0, L.lowerCenterY + L.lowerH * 0.5 + 0.011 * S, L.frontZ + 0.008 * S);
  animGroup.add(dividerStrip);
  dividerStripGeo.dispose();

  // --- 3. Twin Rotary Tape Reels (reel_l_pivot, reel_r_pivot) ---
  const buildReelFlangeGeo = (style) => {
    const segs = lodSeg(24, 16);
    const outerPts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
    }
    const holes = [];
    const holeCount = style === 'studio_spool' ? 5 : 3;
    const spanRad = style === 'studio_spool' ? 0.72 : 1.18;
    const rIn = L.rReel * (style === 'studio_spool' ? 0.38 : 0.34);
    const rOut = L.rReel * 0.82;
    const arcSteps = 5;
    for (let h = 0; h < holeCount; h++) {
      const baseA = (h / holeCount) * Math.PI * 2 + 0.25;
      const hole = [];
      for (let k = arcSteps; k >= 0; k--) {
        const a = baseA - spanRad * 0.5 + (k / arcSteps) * spanRad;
        hole.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      }
      for (let k = 0; k <= arcSteps; k++) {
        const a = baseA - spanRad * 0.42 + (k / arcSteps) * spanRad * 0.84;
        hole.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
      }
      holes.push(hole);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.005 * S, 0.0018 * S, {
      axis: 'z', bevelSegments: 1, holes
    }));
  };

  const platenGeo = makeLatheProfile(
    [[0, 0], [L.rHub * 1.45, 0], [L.rHub * 1.45, 0.010 * S], [L.rHub * 1.32, 0.014 * S], [0, 0.014 * S]],
    lodSeg(18, 12)
  );
  const spindleGeo = makeLatheProfile(
    [[0, 0], [L.rHub * 0.65, 0], [L.rHub * 0.65, 0.022 * S], [L.rHub * 0.32, 0.026 * S], [L.rHub * 0.32, 0.044 * S], [0, 0.046 * S]],
    lodSeg(14, 10)
  );
  const nabCapGeo = makeLatheProfile(
    [[0, 0], [L.rHub * 0.96, 0], [L.rHub * 0.92, 0.016 * S], [L.rHub * 0.68, 0.020 * S], [0, 0.020 * S]],
    lodSeg(16, 12)
  );
  const flangeGeo = reelStyle !== 'bare_hubs' ? buildReelFlangeGeo(reelStyle) : null;
  const screwGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.006 * S, 6);

  for (const [sideTag, sx, rTapeSide, rpm] of [['l', -1, L.rTapeL, 18], ['r', 1, L.rTapeR, 24]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [sx * L.reelOffsetX, L.reelY, L.reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: rpm, spinAxis: 'z' }
    }));

    const platen = makeMesh(`reel_platen_${sideTag}`, platenGeo, matRubber);
    platen.rotation.x = Math.PI * 0.5;
    platen.position.set(0, 0, -0.024 * S);
    reelPivot.add(platen);

    const spindle = makeMesh(`reel_spindle_${sideTag}`, spindleGeo, matBrass);
    spindle.rotation.x = Math.PI * 0.5;
    spindle.position.set(0, 0, -0.012 * S);
    reelPivot.add(spindle);

    if (reelStyle !== 'bare_hubs' && flangeGeo) {
      const backFlange = makeMesh(`reel_back_flange_${sideTag}`, flangeGeo, matReel);
      backFlange.position.set(0, 0, -0.008 * S);
      reelPivot.add(backFlange);

      const tapePackGeo = makeLatheProfile(
        [[0, 0], [rTapeSide, 0], [rTapeSide, 0.015 * S], [0, 0.015 * S]],
        lodSeg(22, 14)
      );
      const tapePack = makeMesh(`reel_tape_pack_${sideTag}`, tapePackGeo, matTape);
      tapePack.rotation.x = Math.PI * 0.5;
      tapePack.position.set(0, 0, -0.006 * S);
      reelPivot.add(tapePack);
      tapePackGeo.dispose();

      const frontFlange = markNamedPart(makeMesh(`reel_front_flange_${sideTag}`, flangeGeo, matReel));
      frontFlange.position.set(0, 0, 0.011 * S);
      reelPivot.add(frontFlange);

      const nabCap = makeMesh(`reel_nab_cap_${sideTag}`, nabCapGeo, matConsole);
      nabCap.rotation.x = Math.PI * 0.5;
      nabCap.position.set(0, 0, 0.014 * S);
      reelPivot.add(nabCap);

      for (let si = 0; si < 3; si++) {
        const ang = (si / 3) * Math.PI * 2;
        const screw = makeMesh(`reel_screw_${sideTag}_${si}`, screwGeo, matBrass, false);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(Math.cos(ang) * L.rHub * 0.58, Math.sin(ang) * L.rHub * 0.58, 0.032 * S);
        reelPivot.add(screw);
      }
    }
  }
  platenGeo.dispose();
  spindleGeo.dispose();
  nabCapGeo.dispose();
  screwGeo.dispose();
  if (flangeGeo) flangeGeo.dispose();

  // --- 4. Central Headblock Cover, Guide Rollers, Pinch Roller & Magnetic Tape Path ---
  const headW = L.innerW * 0.30;
  const headH = 0.068 * S;
  const headD = 0.044 * S;
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(headW, headH, headD, 0.010 * S, 2, 2.5));
  const headCover = markNamedPart(makeMesh('headblock_cover', headGeo, matConsole));
  headCover.position.set(0, L.headBlockY, L.faceFrontZ + headD * 0.38);
  animGroup.add(headCover);
  headGeo.dispose();

  const headTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(headW * 0.86, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const headTrim = makeMesh('headblock_badge_bar', headTrimGeo, matBrass);
  headTrim.position.set(0, L.headBlockY + headH * 0.16, L.faceFrontZ + headD * 0.84);
  animGroup.add(headTrim);
  headTrimGeo.dispose();

  const rollerGeo = makeLatheProfile(
    [[0, 0], [L.rRoller * 1.18, 0], [L.rRoller * 1.18, 0.004 * S], [L.rRoller * 0.88, 0.005 * S], [L.rRoller * 0.88, 0.022 * S], [L.rRoller * 1.18, 0.023 * S], [L.rRoller * 1.18, 0.027 * S], [0, 0.027 * S]],
    lodSeg(14, 10)
  );
  const rollerX = L.innerW * 0.34;
  const rollerY = L.headBlockY - 0.006 * S;
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tension_roller_${sx > 0 ? 'r' : 'l'}`, rollerGeo, matReel);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(sx * rollerX, rollerY, L.faceFrontZ + 0.002 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const pinchGeo = makeLatheProfile(
    [[0, 0], [L.rRoller * 1.35, 0], [L.rRoller * 1.35, 0.024 * S], [0, 0.024 * S]],
    lodSeg(16, 10)
  );
  const pinchRoller = markNamedPart(makeMesh('capstan_pinch_roller', pinchGeo, matRubber));
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(L.innerW * 0.21, L.headBlockY - 0.016 * S, L.faceFrontZ + 0.004 * S);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  const capstanGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.032 * S, 10);
  const capstan = makeMesh('capstan_shaft', capstanGeo, matBrass);
  capstan.rotation.x = Math.PI * 0.5;
  capstan.position.set(L.innerW * 0.21, L.headBlockY + 0.009 * S, L.faceFrontZ + 0.016 * S);
  animGroup.add(capstan);
  capstanGeo.dispose();

  if (reelStyle !== 'bare_hubs') {
    const tapeZ = L.reelZ + 0.002 * S;
    const tapePts = [
      [-L.reelOffsetX - L.rTapeL * 0.72, L.reelY - L.rTapeL * 0.55, tapeZ],
      [-rollerX - L.rRoller * 0.65, rollerY + 0.002 * S, tapeZ],
      [-rollerX + 0.006 * S, rollerY - L.rRoller * 0.85, tapeZ],
      [-headW * 0.45, L.headBlockY - headH * 0.46, tapeZ],
      [headW * 0.45, L.headBlockY - headH * 0.46, tapeZ],
      [L.innerW * 0.21, L.headBlockY - 0.002 * S, tapeZ],
      [rollerX - 0.006 * S, rollerY - L.rRoller * 0.85, tapeZ],
      [rollerX + L.rRoller * 0.65, rollerY + 0.002 * S, tapeZ],
      [L.reelOffsetX + L.rTapeR * 0.72, L.reelY - L.rTapeR * 0.55, tapeZ]
    ];
    const tapeRibbonGeo = makeTaperedTube(tapePts, 0.006 * S, lodSeg(24, 16), 6, {
      profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
    });
    const tapeRibbon = markNamedPart(makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape));
    animGroup.add(tapeRibbon);
    tapeRibbonGeo.dispose();
  }

  // --- 5. Dual Backlit Analog VU Meters & Tape Counter ---
  const vuW = L.innerW * 0.23;
  const vuH = L.lowerH * 0.36;
  const vuY = L.lowerCenterY + L.lowerH * 0.22;
  const vuOffsetX = L.innerW * 0.25;
  const vuBezelGeo = makeRecessedPanel(vuW, vuH, 0.020 * S, 0.008 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const vuGlassGeo = makeRoundedBox(vuW - 0.014 * S, vuH - 0.014 * S, 0.004 * S, 0.002 * S, 1, 2.2);

  for (const [vTag, vx, vMat] of [['l', -vuOffsetX, matVuL], ['r', vuOffsetX, matVuR]]) {
    const bezel = markNamedPart(makeMesh(`vu_meter_bezel_${vTag}`, vuBezelGeo, matReel));
    bezel.position.set(vx, vuY, L.faceFrontZ + 0.005 * S);
    animGroup.add(bezel);

    mountSurfaceDecal(`vu_meter_scale_${vTag}`, bezel, vMat, [vuW - 0.018 * S, vuH - 0.018 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.002 * S, parent: animGroup
    });

    const glass = makeMesh(`vu_meter_glass_${vTag}`, vuGlassGeo, matGlass, false);
    glass.position.set(vx, vuY, L.faceFrontZ + 0.015 * S);
    animGroup.add(glass);
  }
  vuBezelGeo.dispose();
  vuGlassGeo.dispose();

  const counterW = L.innerW * 0.16;
  const counterH = 0.026 * S;
  const counterBezelGeo = makeRecessedPanel(counterW, counterH, 0.016 * S, 0.005 * S, 0.006 * S, 0.003 * S, { face: '+z' });
  const counterBezel = makeMesh('tape_counter_bezel', counterBezelGeo, matReel);
  counterBezel.position.set(0, vuY, L.faceFrontZ + 0.005 * S);
  animGroup.add(counterBezel);
  counterBezelGeo.dispose();

  mountSurfaceDecal('tape_counter_digits', counterBezel, matCounterDecal, [counterW - 0.010 * S, counterH - 0.010 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  // --- 6. Transport Piano Keys, Knurled Rotary Knobs, Toggle Switches & Power LED ---
  const btnRowY = L.lowerCenterY - L.lowerH * 0.22;
  const btnW = 0.028 * S;
  const btnH = 0.032 * S;
  const btnD = 0.024 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, btnH, btnD, 0.005 * S, 1, 2.6));
  const btnStartX = -L.innerW * 0.24;
  const btnStep = 0.035 * S;
  const btnNames = ['rew', 'play', 'ff', 'stop', 'rec'];
  for (let i = 0; i < btnNames.length; i++) {
    const isRec = btnNames[i] === 'rec';
    const btn = makeMesh(`transport_btn_${btnNames[i]}`, btnGeo, isRec ? matRecBtn : matReel);
    btn.position.set(btnStartX + i * btnStep, btnRowY, L.faceFrontZ + 0.010 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const knobGeo = makeLatheProfile(
    [[0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.86, 0.024 * S], [0, 0.024 * S]],
    lodSeg(16, 12)
  );
  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.52, L.rKnob * 0.52, 0.005 * S, 12);
  const knobStartX = L.innerW * 0.16;
  const knobStep = L.innerW * 0.12;
  for (let ki = 0; ki < 3; ki++) {
    const kx = knobStartX + ki * knobStep;
    const knob = makeMesh(`gain_knob_${ki + 1}`, knobGeo, matKnob);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, btnRowY, L.faceFrontZ + 0.004 * S);
    animGroup.add(knob);
    const cap = makeMesh(`gain_knob_cap_${ki + 1}`, knobCapGeo, matConsole, false);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(kx, btnRowY, L.faceFrontZ + 0.027 * S);
    animGroup.add(cap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  const toggleBaseGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.010 * S, 10);
  const toggleX = -L.innerW * 0.39;
  for (let ti = 0; ti < 2; ti++) {
    const ty = btnRowY + (ti === 0 ? 0.016 * S : -0.016 * S);
    const tBase = makeMesh(`toggle_collar_${ti + 1}`, toggleBaseGeo, matBrass);
    tBase.rotation.x = Math.PI * 0.5;
    tBase.position.set(toggleX, ty, L.faceFrontZ + 0.006 * S);
    animGroup.add(tBase);

    makeStrutBetween(
      `toggle_bat_${ti + 1}`,
      [toggleX, ty, L.faceFrontZ + 0.006 * S],
      [toggleX, ty + (ti === 0 ? 0.012 * S : -0.010 * S), L.faceFrontZ + 0.026 * S],
      [0.0032 * S, 0.0045 * S],
      matReel,
      { parent: animGroup }
    );
  }
  toggleBaseGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.008 * S, 10);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, btnRowY + 0.016 * S, L.faceFrontZ + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('power_led_core', ledGeo, matGlow, false));
  ledMesh.position.set(0, btnRowY + 0.016 * S, L.faceFrontZ + 0.012 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const jackCollarGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 12);
  const jackCollar = makeMesh('headphone_jack_collar', jackCollarGeo, matBrass);
  jackCollar.rotation.x = Math.PI * 0.5;
  jackCollar.position.set(-L.innerW * 0.39, vuY, L.faceFrontZ + 0.006 * S);
  animGroup.add(jackCollar);
  jackCollarGeo.dispose();

  // --- 7. Rear Service Panel, Louvers, RCA I/O Jacks & Power Cord (Back-3/4 Polish) ---
  const rearW = L.innerW * 0.88;
  const rearH = L.cabH * 0.78;
  const rearPanelGeo = makeRecessedPanel(rearW, rearH, 0.020 * S, 0.016 * S, 0.009 * S, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_io_panel', rearPanelGeo, matConsole));
  rearPanel.position.set(0, L.footH + L.cabH * 0.5, -L.cabD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(rearW * 0.74, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let li = 0; li < 6; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matRubber);
    louver.position.set(0, L.footH + L.cabH * 0.76 - li * 0.022 * S, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rcaGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.016 * S, 10);
  for (let ri = 0; ri < 4; ri++) {
    const rca = makeMesh(`rear_rca_jack_${ri + 1}`, rcaGeo, ri % 2 === 0 ? matRecBtn : matReel);
    rca.rotation.x = Math.PI * 0.5;
    rca.position.set(-rearW * 0.28 + ri * 0.032 * S, L.footH + L.cabH * 0.28, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearPanel, matRearPlateDecal, [rearW * 0.56, 0.056 * S], {
    face: '-z', offsetUV: [0, -0.025 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cordGeo = makeTaperedTube(
    [
      [rearW * 0.28, L.footH + L.cabH * 0.26, -L.cabD * 0.5 - 0.004 * S],
      [rearW * 0.28, L.footH + L.cabH * 0.22, -L.cabD * 0.5 - 0.034 * S],
      [rearW * 0.24, L.footH + L.cabH * 0.12, -L.cabD * 0.5 - 0.038 * S],
      [rearW * 0.18, L.footH + 0.018 * S, -L.cabD * 0.5 - 0.022 * S]
    ],
    0.0055 * S, lodSeg(14, 10), 6, { profile: 'round' }
  );
  const powerCord = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // --- 8. Hinged Smoked-Acrylic Dust Cover (lid_pivot at Upper-Rear Rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`dust_cover_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matReel);
    knuckle.position.set(sx * (L.cabW * 0.34), 0, 0.004 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const coverW = L.cabW - 0.008 * S;
  const wallT = 0.008 * S;
  const coverTopGeo = makeRoundedBox(coverW, wallT, L.coverD, 0.003 * S, 1, 2.2);
  const coverTop = markNamedPart(makeMesh('dust_cover_top', coverTopGeo, matGlass, false));
  coverTop.position.set(0, L.coverH, L.coverD * 0.5);
  lidOffset.add(coverTop);
  coverTopGeo.dispose();

  const coverFrontGeo = makeRoundedBox(coverW, L.coverH - wallT * 0.5, wallT, 0.003 * S, 1, 2.2);
  const coverFront = makeMesh('dust_cover_front', coverFrontGeo, matGlass, false);
  coverFront.position.set(0, L.coverH * 0.5, L.coverD - wallT * 0.5);
  lidOffset.add(coverFront);
  coverFrontGeo.dispose();

  const coverSideGeo = makeRoundedBox(wallT, L.coverH - wallT * 0.5, L.coverD - wallT * 2, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const side = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, coverSideGeo, matGlass, false);
    side.position.set(sx * (coverW * 0.5 - wallT * 0.5), L.coverH * 0.5, L.coverD * 0.5);
    lidOffset.add(side);
  }
  coverSideGeo.dispose();

  const coverTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW + 0.004 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const coverTrim = makeMesh('dust_cover_front_lip', coverTrimGeo, matReel);
  coverTrim.position.set(0, 0.006 * S, L.coverD + 0.002 * S);
  lidOffset.add(coverTrim);
  coverTrimGeo.dispose();

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('top_stack', lidOffset, [0, L.coverH + wallT * 0.5, L.coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.headBlockY, L.faceFrontZ + 0.040 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.39, vuY, L.faceFrontZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tape_deck_body',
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