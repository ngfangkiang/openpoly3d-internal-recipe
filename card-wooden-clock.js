// Asset: card_wooden_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Cozy artisan walnut & brass mechanical split-flap desk clock with hinged service lid,
// mid-flip minute card, knurled side time-set dial, and warm night backlight.

export const meta = {
  id: 'card_wooden_clock',
  name: 'Card Wooden Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'placeable_tabletop',
    'openable_container',
    'customizable_colorway',
    'night_backlight'
  ],
  sceneTags: ['clock', 'flip_clock', 'wooden', 'card', 'retro', 'desk', 'cozy', 'timepiece'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top wooden lid surface for placing small desk trinkets, notes, or miniature props',
    interior_socket: 'Upper mechanical gear and chime bay revealed when the hinged wooden lid opens',
    slot_1: 'Right-side knurled brass time-set dial hub'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'honey_oak', 'ebony_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasCalendarCards: {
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
      step: 0.05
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
      label: 'Walnut & Brass Flip Clock',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        clockWidth: 0.36,
        hasCalendarCards: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Honey Oak Desk Clock',
      values: {
        colorway: 'honey_oak',
        accentColor: '',
        clockWidth: 0.28,
        hasCalendarCards: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Ebony Service-Open Clock',
      values: {
        colorway: 'ebony_copper',
        accentColor: '',
        clockWidth: 0.48,
        hasCalendarCards: true,
        openAmount: 0.55,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Warm Amber Nightstand Clock',
      values: {
        colorway: 'walnut_brass',
        accentColor: '#FF9E2C',
        clockWidth: 0.38,
        hasCalendarCards: true,
        openAmount: 0.35,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Oak Flip Clock',
      values: {
        colorway: 'honey_oak',
        accentColor: '#00E5FF',
        clockWidth: 0.42,
        hasCalendarCards: false,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'vintage_rotary_desk_phone',
    'wooden_cassette_radio',
    'brass_desk_banker_lamp',
    'retro_mechanical_typewriter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'honey_oak', 'ebony_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockWidth = clamp(options.clockWidth, 0.28, 0.48, 0.36);
  const hasCalendarCards = options.hasCalendarCards !== undefined ? Boolean(options.hasCalendarCards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockWidth, hasCalendarCards, openAmount, nightMode, scale: scaleVal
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
    walnut_brass: {
      wood: '#7E5030',
      woodDark: '#56341E',
      cardBg: '#FFF6E5',
      cardInk: '#25211E',
      interior: '#2B2826',
      metal: '#D4A24C',
      steel: '#8E99A8',
      glow: '#FF9E2C'
    },
    honey_oak: {
      wood: '#B07B47',
      woodDark: '#82552C',
      cardBg: '#F9F3E6',
      cardInk: '#2A2520',
      interior: '#322E2A',
      metal: '#CFA052',
      steel: '#A6B2BF',
      glow: '#FFAE42'
    },
    ebony_copper: {
      wood: '#3E332D',
      woodDark: '#29211D',
      cardBg: '#27292E',
      cardInk: '#F6F1E7',
      interior: '#1D1F24',
      metal: '#C97B53',
      steel: '#7B8592',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const footH = 0.024 * S;
  const plinthH = 0.022 * S;
  const bodyW = clockWidth * S;
  const bodyH = 0.168 * S;
  const bodyD = 0.164 * S;
  const plinthW = bodyW + 0.024 * S;
  const plinthD = bodyD + 0.018 * S;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const topDeckY = footH + plinthH + bodyH;
  const lidThick = 0.018 * S;
  const lidW = bodyW - 0.016 * S;
  const lidD = bodyD - 0.016 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.008 * S;
  const recessBorder = 0.022 * S;
  const recessDepth = 0.068 * S;
  const innerW = bodyW - recessBorder * 2;
  const innerH = bodyH - recessBorder * 2;
  const bayBackZ = bodyD * 0.5 - recessDepth;
  const cardW = Math.min(innerW * 0.42, 0.132 * S);
  const cardHalfH = innerH * 0.39;
  const cardGapY = 0.0045 * S;
  const cardThick = 0.011 * S;
  const cardStackX = innerW * 0.245;
  const spindleY = bodyCenterY - 0.002 * S;
  const cardFrontZ = bayBackZ + 0.018 * S;
  const glassZ = bodyD * 0.5 - 0.008 * S;
  const rFoot = 0.016 * S;
  const rKnob = 0.024 * S;
  const rSpindle = 0.0045 * S;
  const rGear = 0.024 * S;
  const rRivet = 0.0055 * S;

  const L = strictLayout({
    S, smooth, footH, plinthH, bodyW, bodyH, bodyD, plinthW, plinthD,
    bodyCenterY, topDeckY, lidThick, lidW, lidD, lidHingeZ,
    recessBorder, recessDepth, innerW, innerH, bayBackZ,
    cardW, cardHalfH, cardGapY, cardThick, cardStackX, spindleY, cardFrontZ, glassZ,
    rFoot, rKnob, rSpindle, rGear, rRivet, hasCalendarCards
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matCard = makeMat('mat_clock_card', 'primary_surface', {
    color: pal.cardBg,
    roughness: 0.84,
    metalness: 0.0
  });
  const matInterior = makeMat('mat_clock_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.86,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matKnob = makeMat('mat_clock_knob', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_clock_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_card) matByName.mat_clock_card.color.set(p.cardBg);
    if (matByName.mat_clock_interior) matByName.mat_clock_interior.color.set(p.interior);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.metal);
    if (matByName.mat_clock_knob) matByName.mat_clock_knob.color.set(p.metal);
    if (matByName.mat_clock_steel) matByName.mat_clock_steel.color.set(p.steel);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.40);
    }
  });

  // --- Primary Base: 4 Turned Brass/Wood Bun Feet + Stepped Plinth ---
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot * 0.96, L.footH * 0.38],
    [L.rFoot * 0.86, L.footH * 0.76],
    [L.rFoot * 0.68, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14));
  const footXOff = L.plinthW * 0.5 - 0.036 * S;
  const footZOff = L.plinthD * 0.5 - 0.030 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * footXOff, 0, sz * footZOff);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH + 0.008 * S, L.plinthD, 0.008 * S, 2, L.smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('clock_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // --- Primary Carved Wooden Cabinet with True Recessed +Z Flip-Card Bay ---
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('clock_cabinet', cabinetGeo, matWood));
  cabinetMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Front inset brass bezel lip around the display bay
  const bezelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.innerW + 0.014 * S, L.innerH + 0.014 * S, 0.012 * S, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '+z', omitBack: true }
  ));
  const bezelFrame = markNamedPart(makeMesh('clock_front_bezel', bezelFrameGeo, matBrass));
  bezelFrame.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(bezelFrame);
  bezelFrameGeo.dispose();

  // Dark matte interior backplate inside the recessed bay
  const bayBackGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const bayBackMesh = makeMesh('clock_bay_backplate', bayBackGeo, matInterior);
  bayBackMesh.position.set(0, L.bodyCenterY, L.bayBackZ + 0.004 * S);
  animGroup.add(bayBackMesh);
  bayBackGeo.dispose();

  // Central horizontal brass spindle rod bridging left and right inner bay walls
  const spindleMesh = markNamedPart(makeStrutBetween(
    'clock_card_spindle',
    [-L.innerW * 0.5 - 0.008 * S, L.spindleY, L.cardFrontZ],
    [L.innerW * 0.5 + 0.008 * S, L.spindleY, L.cardFrontZ],
    L.rSpindle, matBrass, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
  ));
  void spindleMesh;

  // --- Flip-Card Stacks (Hours Left "10" + Minutes Right "45") ---
  const makeCardDecalMat = (matName, textStr, halfMode, badgeStr) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 105, 80, 0.28)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = pal.cardInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 290px sans-serif';
    const textY = halfMode === 'top' ? h * 0.96 : h * 0.04;
    ctx2d.fillText(textStr, w * 0.5, textY, w * 0.84);

    if (badgeStr && halfMode === 'top') {
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(badgeStr, 26, 38, w * 0.35);
    }

    // Center split-flap shadow line
    ctx2d.fillStyle = 'rgba(20, 16, 14, 0.35)';
    if (halfMode === 'top') {
      ctx2d.fillRect(0, h - 8, w, 8);
    } else {
      ctx2d.fillRect(0, 0, w, 8);
    }
  }, { width: 256, height: 192, roughness: 0.82, metalness: 0.0, transparent: false });

  const matHourTop = makeCardDecalMat('mat_card_hour_top', '10', 'top', 'AM');
  const matHourBot = makeCardDecalMat('mat_card_hour_bot', '10', 'bottom', '');
  const matMinTop = makeCardDecalMat('mat_card_min_top', '45', 'top', '');
  const matMinBot = makeCardDecalMat('mat_card_min_bot', '45', 'bottom', '');
  const matMinFlip = makeCardDecalMat('mat_card_min_flip', '44', 'top', '');

  const stackCardGeo = makeRoundedBox(L.cardW, L.cardHalfH, L.cardThick, 0.003 * S, 1, 2.4);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, L.cardThick + 0.006 * S, 0.002 * S, 1, 2.6));

  // Hour stack (-X viewer-left) & Minute resting stack (+X viewer-right)
  const cardPairs = [
    { key: 'hour', x: -L.cardStackX, topMat: matHourTop, botMat: matHourBot },
    { key: 'min', x: L.cardStackX, topMat: matMinTop, botMat: matMinBot }
  ];
  for (const pair of cardPairs) {
    const topCard = markNamedPart(makeMesh(`card_${pair.key}_upper`, stackCardGeo, matCard));
    topCard.position.set(pair.x, L.spindleY + L.cardGapY + L.cardHalfH * 0.5, L.cardFrontZ);
    animGroup.add(topCard);
    mountSurfaceDecal(`decal_${pair.key}_upper`, topCard, pair.topMat, [L.cardW * 0.94, L.cardHalfH * 0.92], {
      face: '+z', surfaceOffset: 0.0018 * S, parent: animGroup
    });

    const botCard = markNamedPart(makeMesh(`card_${pair.key}_lower`, stackCardGeo, matCard));
    botCard.position.set(pair.x, L.spindleY - L.cardGapY - L.cardHalfH * 0.5, L.cardFrontZ);
    animGroup.add(botCard);
    mountSurfaceDecal(`decal_${pair.key}_lower`, botCard, pair.botMat, [L.cardW * 0.94, L.cardHalfH * 0.92], {
      face: '+z', surfaceOffset: 0.0018 * S, parent: animGroup
    });

    for (const cx of [-L.cardW * 0.34, L.cardW * 0.34]) {
      const clip = makeMesh(`card_${pair.key}_clip_${cx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
      clip.position.set(pair.x + cx, L.spindleY, L.cardFrontZ + 0.002 * S);
      animGroup.add(clip);
    }
  }
  stackCardGeo.dispose();
  clipGeo.dispose();

  // Articulated Mid-Flip Minute Card Pivot (Zeroed Rest Pose -> preview angle sunk into offset group)
  const flapPivot = markNamedPart(mountPivotAtLocal('card_flap_pivot', animGroup, [L.cardStackX, L.spindleY, L.cardFrontZ + L.cardThick * 0.5 + 0.002 * S], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 175] },
    defaultOpenRatio: openAmount
  }));
  const flapAngle = 0.24 + openAmount * 1.15;
  const flapOffset = makeOffsetGroup(flapPivot, 'card_flap_offset', { rot: [flapAngle, 0, 0] });
  const flipCardGeo = makeRoundedBox(L.cardW * 0.98, L.cardHalfH * 0.96, 0.0032 * S, 0.0012 * S, 1, 2.4);
  const flipCardMesh = markNamedPart(makeMesh('card_min_flipping', flipCardGeo, matCard));
  flipCardMesh.position.set(0, L.cardGapY + L.cardHalfH * 0.48, 0);
  flapOffset.add(flipCardMesh);
  flipCardGeo.dispose();
  mountSurfaceDecal('decal_min_flipping', flipCardMesh, matMinFlip, [L.cardW * 0.92, L.cardHalfH * 0.88], {
    face: '+z', surfaceOffset: 0.0016 * S, parent: flapOffset
  });

  // Subtle top interior warm backlight bar & front-right alarm jewel (localized <= 10% emissive accent)
  const glowBarGeo = makeRoundedBox(L.innerW * 0.78, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const glowBar = markNamedPart(makeMesh('clock_backlight_bar', glowBarGeo, matGlow, false));
  glowBar.position.set(0, L.bodyCenterY + L.innerH * 0.5 - 0.006 * S, L.cardFrontZ + 0.016 * S);
  animGroup.add(glowBar);
  glowBarGeo.dispose();

  const alarmJewel = makeMesh('clock_alarm_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0))), matGlow, false);
  alarmJewel.position.set(L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY - L.bodyH * 0.34, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(alarmJewel);

  // Protective clear glass pane seated cleanly in front of full flip-card arc
  const glassGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('clock_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.bodyCenterY, L.glassZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Side Hardware: Right Knurled Time-Set Dial + Left Alarm Toggle & Louvers ---
  const knobPivot = markNamedPart(mountPivotAtLocal('knob_pivot', animGroup, [L.bodyW * 0.5, L.bodyCenterY, 0.008 * S], {
    role: 'time_set_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rKnob * 0.52, -0.010 * S],
    [L.rKnob * 0.52, 0.008 * S],
    [L.rKnob, 0.011 * S],
    [L.rKnob, 0.028 * S],
    [L.rKnob * 0.84, 0.032 * S],
    [0, 0.032 * S]
  ], 18));
  const knobMesh = markNamedPart(makeMesh('clock_time_knob', knobGeo, matKnob));
  knobMesh.rotation.z = -Math.PI * 0.5;
  knobPivot.add(knobMesh);
  knobGeo.dispose();

  const toggleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const toggleBase = makeMesh('clock_alarm_switch_plate', toggleBaseGeo, matBrass);
  toggleBase.position.set(-L.bodyW * 0.5 - 0.003 * S, L.bodyCenterY + 0.016 * S, 0.012 * S);
  animGroup.add(toggleBase);
  toggleBaseGeo.dispose();

  const toggleStem = makeStrutBetween(
    'clock_alarm_switch_stem',
    [-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + 0.016 * S, 0.012 * S],
    [-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY + 0.026 * S, 0.012 * S],
    0.004 * S, matSteel, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  void toggleStem;

  const ventGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`clock_side_louver_${vi + 1}`, ventGeo, matWoodDark);
    vent.position.set(-L.bodyW * 0.5 - 0.002 * S, L.bodyCenterY - 0.038 * S + vi * 0.013 * S, -0.012 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // --- Back-3/4 Polish: Brass Maker's Plate, Chime Vent Ring & Corner Screws ---
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const backPlate = markNamedPart(makeMesh('clock_back_nameplate', backPlateGeo, matBrass));
  backPlate.position.set(-L.bodyW * 0.14, L.bodyCenterY + 0.016 * S, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_clock_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FLIP-CHRONO', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '24px monospace';
    ctx2d.fillText('SERIES NO. 04', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.35, transparent: false });
  mountSurfaceDecal('decal_back_nameplate', backPlate, matMakerDecal, [L.bodyW * 0.40, 0.046 * S], {
    face: '-z', surfaceOffset: 0.002 * S, parent: animGroup
  });

  const chimeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, 0.006 * S],
    [0.028 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16));
  const chimeRing = makeMesh('clock_back_chime_vent', chimeRingGeo, matSteel);
  chimeRing.rotation.x = -Math.PI * 0.5;
  chimeRing.position.set(L.bodyW * 0.24, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(chimeRing);
  chimeRingGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`clock_back_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      screw.position.set(sx * (L.bodyW * 0.5 - 0.020 * S), L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.020 * S), -L.bodyD * 0.5 - 0.002 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // --- Interior Brass Gear Train (Visible inside Top Deck when Hinged Lid Opens) ---
  const gearA = makeMesh('clock_gear_primary', bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGear, L.rGear * 0.76, 0.45), 0.009 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }
  )), matBrass);
  gearA.position.set(-0.038 * S, L.topDeckY - 0.002 * S, -0.018 * S);
  animGroup.add(gearA);

  const gearB = makeMesh('clock_gear_secondary', bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(9, L.rGear * 0.72, L.rGear * 0.52, 0.45), 0.009 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }
  )), matSteel);
  gearB.position.set(0.002 * S, L.topDeckY - 0.002 * S, -0.018 * S);
  gearB.rotation.y = 0.28;
  animGroup.add(gearB);

  const chimeBar = makeStrutBetween(
    'clock_interior_chime_bar',
    [-L.bodyW * 0.28, L.topDeckY + 0.002 * S, -0.048 * S],
    [L.bodyW * 0.28, L.topDeckY + 0.002 * S, -0.048 * S],
    0.0045 * S, matBrass, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  void chimeBar;

  // --- Top-Rear Hinged Wooden Service Lid (`lid_pivot` at Z <= baseCenter.z, opens around -X) ---
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.007 * S, -0.016 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10));
  for (const hx of [-L.lidW * 0.30, L.lidW * 0.30]) {
    const barrel = makeMesh(`clock_lid_hinge_${hx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.topDeckY + 0.004 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topDeckY + 0.004 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.006 * S, 2, L.smooth, 0.96));
  const lidMesh = markNamedPart(makeMesh('clock_top_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Brass inlay trim strip across top lid
  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.84, 0.005 * S, 0.014 * S, 0.002 * S, 1, 2.4));
  const lidTrim = makeMesh('clock_lid_brass_inlay', lidTrimGeo, matBrass);
  lidTrim.position.set(0, L.lidThick + 0.0015 * S, L.lidD * 0.80);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  // --- Structure Knob: Optional Top Calendar Flip-Card Crown & Brass Snooze Bar ---
  let topStackY = L.lidThick;
  if (L.hasCalendarCards) {
    const calW = L.lidW * 0.56;
    const calH = 0.044 * S;
    const calD = 0.052 * S;
    const calGeo = bakeConvexEdgeHighlight(makeRoundedBox(calW, calH, calD, 0.007 * S, 2, L.smooth, 0.95));
    const calBox = markNamedPart(makeMesh('clock_calendar_crown', calGeo, matWood));
    calBox.position.set(-L.lidW * 0.10, L.lidThick + calH * 0.5 - 0.004 * S, L.lidD * 0.44);
    lidOffset.add(calBox);
    calGeo.dispose();

    const matCalDecal = makeCanvasDecal('mat_clock_calendar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(6, 6, w - 12, 34);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('DECEMBER', w * 0.5, 24, w - 24);
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.fillText('WED · 09', w * 0.5, h * 0.68, w - 24);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0, transparent: false });
    mountSurfaceDecal('decal_calendar_card', calBox, matCalDecal, [calW * 0.84, calH * 0.76], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: lidOffset
    });

    // Asymmetric right-side brass snooze button bar (hero silhouette accent)
    const snoozeX = L.lidW * 0.28;
    const snoozeStem = makeStrutBetween(
      'clock_snooze_stem',
      [snoozeX, L.lidThick - 0.004 * S, L.lidD * 0.46],
      [snoozeX, L.lidThick + 0.022 * S, L.lidD * 0.46],
      0.006 * S, matSteel, { embed: 0.004 * S, radialSeg: 8, parent: lidOffset }
    );
    void snoozeStem;

    const snoozeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.028 * S, 0.005 * S, 2, 2.5));
    const snoozeCap = markNamedPart(makeMesh('clock_snooze_button', snoozeCapGeo, matBrass));
    snoozeCap.position.set(snoozeX, L.lidThick + 0.024 * S, L.lidD * 0.46);
    lidOffset.add(snoozeCap);
    snoozeCapGeo.dispose();

    topStackY = L.lidThick + calH - 0.004 * S;
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', lidOffset, [0, topStackY, L.lidD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY + 0.006 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', knobPivot, [0.032 * S, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_clock_body',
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