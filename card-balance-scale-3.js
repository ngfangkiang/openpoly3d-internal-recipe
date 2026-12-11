// Asset: card_balance_scale | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tabletop brass balance scale with articulated fulcrum beam, self-leveling pans, graduated dial, and wager card easel.

export const meta = {
  id: 'card_balance_scale',
  name: 'Card Balance Scale',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'score_tracker', 'customizable_colorway'],
  sceneTags: ['card', 'balance', 'scale', 'tabletop', 'brass', 'prop', 'trigger', 'scoring'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left weighing pan center for score tokens, coins, or card weights',
    slot_2: 'Right weighing pan center for opposing score tokens or weights',
    slot_3: 'Front pedestal card easel tray for active duel or wager card',
    interior_socket: 'Top finial anchor above central fulcrum for status rune or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'obsidian_arcane', 'ivory_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasCardAndWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.18,
      min: -1.0,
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
      label: 'Antique Brass Scale',
      values: { colorway: 'antique_brass', accentColor: '', beamSpan: 0.56, hasCardAndWeights: true, tiltBalance: 0.18, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Scale',
      values: { colorway: 'ivory_royal', accentColor: '', beamSpan: 0.42, hasCardAndWeights: false, tiltBalance: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Duel Scale',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', beamSpan: 0.72, hasCardAndWeights: true, tiltBalance: -0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Scale',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', beamSpan: 0.58, hasCardAndWeights: true, tiltBalance: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Obsidian',
      values: { colorway: 'obsidian_arcane', accentColor: '#FF3B6B', beamSpan: 0.66, hasCardAndWeights: false, tiltBalance: -0.35, nightMode: false, scale: 0.92 }
    }
  },
  relatedAssets: [
    'engraved_brass_weight_set',
    'tarot_duel_card_deck',
    'tabletop_hourglass_timer',
    'velvet_dice_rolling_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'obsidian_arcane', 'ivory_royal'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.42, 0.72, 0.56);
  const hasCardAndWeights = options.hasCardAndWeights !== undefined ? Boolean(options.hasCardAndWeights) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.18);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasCardAndWeights, tiltBalance, nightMode, scale: scaleVal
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
    antique_brass:   { wood: '#6E4726', felt: '#7A232E', brass: '#D4A24C', iron: '#3A414A', card: '#FFF6E5', gem: '#FF9E2C' },
    obsidian_arcane: { wood: '#2B2E38', felt: '#2D2248', brass: '#A9B6C6', iron: '#1E222B', card: '#EDE8F5', gem: '#00E5FF' },
    ivory_royal:     { wood: '#C8B89E', felt: '#234C7A', brass: '#DFB35B', iron: '#5B4C3E', card: '#FFF9EE', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthW = 0.34 * S;
  const plinthD = 0.24 * S;
  const plinthH = 0.044 * S;
  const tierW = plinthW - 0.036 * S;
  const tierD = plinthD - 0.036 * S;
  const tierH = 0.034 * S;
  const plinthTopY = footH - 0.004 * S + plinthH - 0.006 * S + tierH;
  const colH = 0.436 * S;
  const fulcrumY = plinthTopY - 0.006 * S + colH + 0.032 * S;
  const finialBaseY = fulcrumY + 0.026 * S;
  const finialTopY = finialBaseY + 0.095 * S;
  const halfSpan = beamSpan * 0.5 * S;
  const chainLen = 0.235 * S;
  const rPan = Math.min(0.102 * S, halfSpan * 0.43);
  const panDepth = 0.030 * S;
  const panFloorLocalY = -chainLen - panDepth + 0.012 * S;
  const dialY = plinthTopY + colH * 0.67;
  const dialZ = 0.032 * S;
  const rDial = 0.046 * S;
  const tiltRad = tiltBalance * (18 * Math.PI / 180);

  const L = strictLayout({
    S, footH, plinthW, plinthD, plinthH, tierW, tierD, tierH, plinthTopY,
    colH, fulcrumY, finialBaseY, finialTopY, halfSpan, chainLen, rPan,
    panDepth, panFloorLocalY, dialY, dialZ, rDial, tiltRad,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_scale_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_scale_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCard = makeMat('mat_scale_card', 'primary_surface', {
    color: pal.card, roughness: 0.78, metalness: 0.02
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.2,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_felt) matByName.mat_scale_felt.color.set(p.felt);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_card) matByName.mat_scale_card.color.set(p.card);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.2);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.4);
    }
  });

  // 1. Stepped Pedestal Base, Feet, Velvet Inlay & Corner Hardware
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.010 * S, 2, L.smooth, 0.86));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scale_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.034 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const brk = makeMesh(`scale_corner_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.footH - 0.004 * S + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.014 * S));
      animGroup.add(brk);

      const rv = makeMesh(`scale_corner_rivet_${tag}`, rivetGeo, matIron);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.010 * S), L.footH - 0.004 * S + L.plinthH * 0.52, sz * (L.plinthD * 0.5 + 0.005 * S));
      animGroup.add(rv);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const lowerPlinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, L.smooth, 0.96);
  const lowerPlinth = markNamedPart(makeMesh('scale_plinth_lower', lowerPlinthGeo, matWood));
  lowerPlinth.position.set(0, L.footH - 0.004 * S + L.plinthH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperTierGeo = makeRecessedPanel(L.tierW, L.tierH, L.tierD, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
  const upperTier = markNamedPart(makeMesh('scale_plinth_upper', upperTierGeo, matWood));
  upperTier.position.set(0, L.plinthTopY - L.tierH * 0.5, 0);
  animGroup.add(upperTier);
  upperTierGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.tierW - 0.048 * S, 0.012 * S, L.tierD - 0.048 * S, 0.004 * S, 1, 2.2);
  const velvetPad = markNamedPart(makeMesh('scale_plinth_velvet', velvetPadGeo, matFelt));
  velvetPad.position.set(0, L.plinthTopY - 0.010 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const frontPlaque = makeMesh('scale_front_plaque', plaqueGeo, matBrass);
  frontPlaque.position.set(0, L.footH - 0.004 * S + L.plinthH * 0.52, L.plinthD * 0.5 + 0.003 * S);
  animGroup.add(frontPlaque);
  const rearPlaque = makeMesh('scale_rear_plaque', plaqueGeo, matBrass);
  rearPlaque.position.set(0, L.footH - 0.004 * S + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.003 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  // 2. Central Turned Column, Fulcrum Yoke, Graduated Dial & Crown Finial
  const colProfile = [
    [0, -0.012 * S],
    [0.058 * S, -0.012 * S],
    [0.062 * S, 0.014 * S],
    [0.046 * S, 0.032 * S],
    [0.036 * S, 0.056 * S],
    [0.048 * S, 0.102 * S],
    [0.044 * S, 0.138 * S],
    [0.025 * S, 0.172 * S],
    [0.021 * S, 0.285 * S],
    [0.031 * S, 0.312 * S],
    [0.020 * S, 0.340 * S],
    [0.018 * S, 0.404 * S],
    [0.030 * S, 0.422 * S],
    [0.026 * S, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 18);
  const colMesh = markNamedPart(makeMesh('scale_central_column', colGeo, matBrass));
  colMesh.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const colRingGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.058 * S, 0.010 * S], [0.050 * S, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const colRing = makeMesh('scale_column_collar', colRingGeo, matIron);
  colRing.position.set(0, L.plinthTopY + 0.010 * S, 0);
  animGroup.add(colRing);
  colRingGeo.dispose();

  const yokeCheekPts = [
    [-0.024 * S, -0.034 * S],
    [0.024 * S, -0.034 * S],
    [0.030 * S, 0.004 * S],
    [0.018 * S, 0.036 * S],
    [-0.018 * S, 0.036 * S],
    [-0.030 * S, 0.004 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeCheekPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sideTag, sz] of [['front', 0.020 * S], ['rear', -0.020 * S]]) {
    const cheek = makeMesh(`scale_yoke_${sideTag}`, yokeGeo, matBrass);
    cheek.position.set(0, L.fulcrumY - 0.006 * S, sz);
    animGroup.add(cheek);
  }
  yokeGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.060 * S, 8);
  const pinMesh = makeMesh('scale_fulcrum_pin', pinGeo, matIron);
  pinMesh.rotation.x = Math.PI * 0.5;
  pinMesh.position.set(0, L.fulcrumY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.022 * S, -0.008 * S],
    [0.014 * S, 0.016 * S],
    [0.024 * S, 0.036 * S],
    [0.010 * S, 0.056 * S],
    [0.015 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('scale_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const crownGem = markNamedPart(makeMesh('scale_crown_gem', crownGemGeo, matGem, false));
  crownGem.position.set(0, L.finialBaseY + 0.078 * S, 0);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // Graduated Front Balance Dial
  const dialCirclePts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    dialCirclePts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
  }
  const dialDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dialCirclePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const dialDisc = markNamedPart(makeMesh('scale_dial_housing', dialDiscGeo, matBrass));
  dialDisc.position.set(0, L.dialY, L.dialZ);
  animGroup.add(dialDisc);
  dialDiscGeo.dispose();

  const dialBracket = makeStrutBetween('scale_dial_mount', [0, L.dialY, 0], [0, L.dialY, L.dialZ], 0.012 * S, matIron, { embed: 0.008 * S, parent: animGroup });
  dialBracket.castShadow = true;

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3A414A';
    for (let i = -4; i <= 4; i++) {
      const ang = -Math.PI * 0.5 + i * 0.14;
      const innerR = i === 0 ? r * 0.56 : r * 0.68;
      ctx2d.lineWidth = i === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.88), cy + Math.sin(ang) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#8B2635';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - r * 0.42, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALANCE', cx, cy + r * 0.36, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.06, clipCircle: true });

  mountSurfaceDecal('scale_dial_face', dialDisc, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Articulated Balance Beam (Zeroed lever_pivot + tilt offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    defaultOpenRatio: tiltBalance
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const hs = L.halfSpan;
  const beamPts = [
    [-hs - 0.014 * S, 0.012 * S],
    [-hs * 0.82, -0.004 * S],
    [-hs * 0.38, 0.016 * S],
    [-0.036 * S, 0.022 * S],
    [0, 0.030 * S],
    [0.036 * S, 0.022 * S],
    [hs * 0.38, 0.016 * S],
    [hs * 0.82, -0.004 * S],
    [hs + 0.014 * S, 0.012 * S],
    [hs + 0.006 * S, -0.014 * S],
    [hs * 0.78, -0.022 * S],
    [hs * 0.34, -0.006 * S],
    [0.032 * S, -0.022 * S],
    [0, -0.028 * S],
    [-0.032 * S, -0.022 * S],
    [-hs * 0.34, -0.006 * S],
    [-hs * 0.78, -0.022 * S],
    [-hs - 0.006 * S, -0.014 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  const needleLen = L.fulcrumY - L.dialY + 0.014 * S;
  const needlePts = [
    [-0.012 * S, 0.010 * S],
    [0.012 * S, 0.010 * S],
    [0.005 * S, -needleLen * 0.72],
    [0, -needleLen],
    [-0.005 * S, -needleLen * 0.72]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scale_pointer_needle', needleGeo, matIron));
  needleMesh.position.set(0, 0, L.dialZ + 0.016 * S);
  beamOffset.add(needleMesh);
  needleGeo.dispose();

  makeStrutBetween('scale_needle_bridge', [0, 0, 0.006 * S], [0, 0, L.dialZ + 0.016 * S], 0.007 * S, matBrass, { embed: 0.005 * S, parent: beamOffset });

  const hookGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 8, 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hook = makeMesh(`scale_beam_hook_${sideTag}`, hookGeo, matIron);
    hook.position.set(sx * hs, -0.012 * S, 0);
    beamOffset.add(hook);
  }
  hookGeo.dispose();

  // 4. Twin Self-Leveling Hanging Pans
  const panProfile = [
    [0, -L.panDepth - 0.008 * S],
    [0.022 * S, -L.panDepth - 0.005 * S],
    [L.rPan * 0.72, -L.panDepth],
    [L.rPan, -0.006 * S],
    [L.rPan + 0.008 * S, 0.004 * S],
    [L.rPan, 0.006 * S],
    [L.rPan * 0.90, -0.004 * S],
    [L.rPan * 0.68, -L.panDepth + 0.009 * S],
    [0, -L.panDepth + 0.009 * S]
  ];
  const panGeo = makeLatheProfile(panProfile, 22);
  const linerGeo = makeLatheProfile([
    [0, 0], [L.rPan * 0.70, 0], [L.rPan * 0.72, 0.005 * S], [0, 0.005 * S]
  ], 20);
  const shackleGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 8, 12);
  const lugGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const weightGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.026 * S],
    [0.007 * S, 0.030 * S], [0.010 * S, 0.038 * S], [0, 0.041 * S]
  ], 14);
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  let panLOffset = null;
  let panROffset = null;

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${sideTag}_pivot`, beamOffset, [sx * hs, -0.012 * S, 0], {
      role: 'pan_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-25, 25] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${sideTag}_level_offset`, { rot: [0, 0, -L.tiltRad] });
    if (sideTag === 'l') panLOffset = panOffset;
    else panROffset = panOffset;

    const shackle = makeMesh(`scale_pan_shackle_${sideTag}`, shackleGeo, matBrass);
    shackle.rotation.y = Math.PI * 0.5;
    shackle.position.set(0, -0.010 * S, 0);
    panOffset.add(shackle);

    const panMesh = markNamedPart(makeMesh(`scale_pan_dish_${sideTag}`, panGeo, matBrass));
    panMesh.position.set(0, -L.chainLen, 0);
    panOffset.add(panMesh);

    const linerMesh = makeMesh(`scale_pan_liner_${sideTag}`, linerGeo, matFelt);
    linerMesh.position.set(0, -L.chainLen - L.panDepth + 0.008 * S, 0);
    panOffset.add(linerMesh);

    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2 + Math.PI / 6;
      const rx = Math.cos(ang) * (L.rPan - 0.004 * S);
      const rz = Math.sin(ang) * (L.rPan - 0.004 * S);
      makeStrutBetween(
        `scale_chain_${sideTag}_${c + 1}`,
        [0, -0.016 * S, 0],
        [rx, -L.chainLen + 0.002 * S, rz],
        0.0036 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: panOffset }
      );
      const lug = makeMesh(`scale_pan_lug_${sideTag}_${c + 1}`, lugGeo, matIron);
      lug.position.set(rx, -L.chainLen + 0.003 * S, rz);
      panOffset.add(lug);
    }

    if (hasCardAndWeights) {
      const isHeavySide = (tiltBalance >= 0 && sideTag === 'r') || (tiltBalance < 0 && sideTag === 'l');
      const tokenPositions = isHeavySide
        ? [[-0.026 * S, -0.012 * S], [0.024 * S, -0.014 * S], [0.002 * S, 0.024 * S]]
        : [[0, 0]];
      tokenPositions.forEach(([tx, tz], idx) => {
        const wt = makeMesh(`scale_weight_${sideTag}_${idx + 1}`, weightGeo, idx === 0 ? matBrass : matIron);
        wt.position.set(tx, L.panFloorLocalY - 0.002 * S, tz);
        panOffset.add(wt);
      });
      if (isHeavySide) {
        const shard = makeMesh(`scale_weight_gem_${sideTag}`, shardGeo, matGem, false);
        shard.position.set(0, L.panFloorLocalY + 0.016 * S, -0.002 * S);
        shard.rotation.set(0.25, 0.6, 0.15);
        panOffset.add(shard);
      }
    }
  }
  panGeo.dispose();
  linerGeo.dispose();
  shackleGeo.dispose();
  lugGeo.dispose();
  weightGeo.dispose();
  shardGeo.dispose();

  // 5. Optional Front Wager Card Easel & Duel Card (Structure Knob)
  if (hasCardAndWeights) {
    const easelZ = L.tierD * 0.34;
    const easelRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.6));
    const easelRail = markNamedPart(makeMesh('scale_card_easel_rail', easelRailGeo, matBrass));
    easelRail.position.set(0, L.plinthTopY - 0.002 * S, easelZ);
    animGroup.add(easelRail);
    easelRailGeo.dispose();

    const cardW = 0.098 * S;
    const cardH = 0.142 * S;
    const cardTiltX = -0.22;
    const cardPivot = makeOffsetGroup(animGroup, 'scale_card_tilt_group', {
      pos: [0, L.plinthTopY + 0.004 * S, easelZ - 0.004 * S],
      rot: [cardTiltX, 0, 0]
    });

    const cardGeo = makeRoundedBox(cardW, cardH, 0.006 * S, 0.002 * S, 1, 2.4);
    const cardMesh = markNamedPart(makeMesh('scale_wager_card', cardGeo, matCard));
    cardMesh.position.set(0, cardH * 0.5, 0);
    cardPivot.add(cardMesh);
    cardGeo.dispose();

    for (const [sTag, sx] of [['l', -0.032 * S], ['r', 0.032 * S]]) {
      makeStrutBetween(
        `scale_easel_prop_${sTag}`,
        [sx, L.plinthTopY - 0.004 * S, easelZ - 0.038 * S],
        [sx, L.plinthTopY + 0.064 * S, easelZ - 0.018 * S],
        0.0045 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matCardFront = makeCanvasDecal('mat_wager_card_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FBF3E2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B8893A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      ctx2d.fillStyle = '#8B2635';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('V', w * 0.5, h * 0.45, w * 0.34);

      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.fillText('WAGER', w * 0.5, h * 0.16, w * 0.68);
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.fillText('SCALE DUEL', w * 0.5, h * 0.80, w * 0.72);
    }, { width: 256, height: 384, roughness: 0.55, metalness: 0.04 });

    mountSurfaceDecal('scale_wager_card_face', cardMesh, matCardFront, [cardW * 0.92, cardH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: cardPivot
    });
  }

  // 6. Standard Sockets & Colliders
  addSocket('slot_1', panLOffset, [0, L.panFloorLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', panROffset, [0, L.panFloorLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, L.plinthTopY + 0.006 * S, L.tierD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.finialTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([lowerPlinth, upperTier, colMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([beamMesh], {
    name: 'col_scale_beam',
    type: 'box',
    parentNode: beamOffset,
    layer: 'mechanism'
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