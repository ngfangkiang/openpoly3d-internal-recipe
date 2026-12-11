// Asset: heavy_duty_hole_punch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Heavy-duty cast-iron desktop paper hole punch with hinged power lever,
// sliding punch die carriage, pull-out confetti tray, and optional paper guide.

export const meta = {
  id: 'heavy_duty_hole_punch',
  name: 'Heavy Duty Hole Punch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'hinged_lever', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'retro_tech', 'heavy_duty', 'hole_punch', 'desk_tool', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Paper-feed throat deck beneath punch dies for paper stacks or alignment VFX',
    top_stack: 'Top center of cushioned lever palm pad for stacking small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_navy',
      options: ['enamel_navy', 'industrial_olive', 'atelier_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    punchCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 1
    },
    hasPaperGuide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPress: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 2-Hole Navy',
      values: { colorway: 'enamel_navy', accentColor: '', punchCount: 2, hasPaperGuide: true, leverPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Hole Studio',
      values: { colorway: 'atelier_crimson', accentColor: '', punchCount: 2, hasPaperGuide: false, leverPress: 0.1, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 4-Hole Industrial',
      values: { colorway: 'industrial_olive', accentColor: '', punchCount: 4, hasPaperGuide: true, leverPress: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night-Shift Laser 3-Hole',
      values: { colorway: 'enamel_navy', accentColor: '#00E5FF', punchCount: 3, hasPaperGuide: true, leverPress: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '3-Hole Pressed Bench Unit',
      values: { colorway: 'atelier_crimson', accentColor: '#FF9E2C', punchCount: 3, hasPaperGuide: false, leverPress: 1.0, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'heavy_duty_desk_stapler',
    'vintage_rotary_pencil_sharpener',
    'brass_tape_dispenser',
    'desktop_paper_guillotine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_navy', 'industrial_olive', 'atelier_crimson'], 'enamel_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const punchCount = clampInt(options.punchCount, 2, 4, 2);
  const hasPaperGuide = options.hasPaperGuide !== undefined ? Boolean(options.hasPaperGuide) : true;
  const leverPress = clamp(options.leverPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, punchCount, hasPaperGuide, leverPress, nightMode, scale: scaleVal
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
    enamel_navy:      { body: '#2B4C7E', iron: '#363E4A', brass: '#D4A24C', rubber: '#262B33', led: '#00E5FF', stripe: '#E8A838' },
    industrial_olive: { body: '#4A5D46', iron: '#343A36', brass: '#C99B48', rubber: '#242725', led: '#FF9E2C', stripe: '#E07A2F' },
    atelier_crimson:  { body: '#9E313B', iron: '#3A353B', brass: '#D9AE54', rubber: '#282529', led: '#FF3B6B', stripe: '#F2C14E' }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_navy;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = (0.34 + (punchCount - 2) * 0.068) * S;
  const baseD = 0.29 * S;
  const footH = 0.018 * S;
  const baseH = 0.056 * S;
  const deckY = footH + baseH;
  const throatH = 0.020 * S;
  const anvilH = 0.012 * S;
  const bridgeBotY = deckY + anvilH + throatH;
  const bridgeH = 0.036 * S;
  const bridgeTopY = bridgeBotY + bridgeH;
  const cheekX = baseW * 0.39;
  const cheekThick = 0.026 * S;
  const hingeY = deckY + 0.098 * S;
  const hingeZ = -0.088 * S;
  const punchZ = -0.002 * S;
  const handleLocalY = 0.122 * S;
  const handleLocalZ = 0.246 * S;
  const rPin = 0.011 * S;
  const rAxle = 0.012 * S;
  const rFoot = 0.024 * S;
  const rSpring = 0.0155 * S;
  const rRivet = 0.0065 * S;
  const rCam = 0.014 * S;
  const traySlide = leverPress * 0.026 * S;
  const guideSlide = hasPaperGuide ? 0.022 * S : 0;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, deckY, throatH, anvilH,
    bridgeBotY, bridgeH, bridgeTopY, cheekX, cheekThick,
    hingeY, hingeZ, punchZ, handleLocalY, handleLocalZ,
    rPin, rAxle, rFoot, rSpring, rRivet, rCam, traySlide, guideSlide,
    punchCount, hasPaperGuide, leverPress
  });

  const smoothVal = Math.max(2.25, Math.min(2.65, roleProfile.smoothness || 2.45));

  const matBody = makeMat('mat_punch_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.64,
    clearcoat: 0.32, clearcoatRoughness: 0.28,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_punch_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.74,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_punch_chrome', 'metal_hardware', {
    color: '#D2DCE6', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_punch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_punch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTray = makeMat('mat_punch_tray', 'secondary_trim', {
    color: '#343B45', roughness: 0.68, metalness: 0.04
  });
  const matPaper = makeMat('mat_punch_confetti', 'cloth_accent', {
    color: '#F5EFE2', roughness: 0.84, metalness: 0.0
  });
  const matStripe = makeMat('mat_punch_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.42, metalness: 0.12
  });
  const matIndicator = makeMat('mat_punch_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_navy;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_punch_body) matByName.mat_punch_body.color.set(p.body);
    if (matByName.mat_punch_iron) matByName.mat_punch_iron.color.set(p.iron);
    if (matByName.mat_punch_brass) matByName.mat_punch_brass.color.set(p.brass);
    if (matByName.mat_punch_rubber) matByName.mat_punch_rubber.color.set(p.rubber);
    if (matByName.mat_punch_stripe) matByName.mat_punch_stripe.color.set(p.stripe);
    if (matByName.mat_punch_led) {
      matByName.mat_punch_led.color.set(lHex);
      setDayEmissive(matByName.mat_punch_led, lHex, 0.16);
      setNightEmissive(matByName.mat_punch_led, lHex, 1.45);
    }
  });

  // 1. Non-slip rubber feet (watertight lathe cones embedded into base)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`punch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Heavy cast-iron base plinth
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.013 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const baseMesh = markNamedPart(makeMesh('punch_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front recessed chip-tray bezel frame on +Z
  const trayBayW = L.baseW * 0.66;
  const trayBayH = L.baseH * 0.58;
  const trayBezelGeo = makeRecessedPanel(trayBayW, trayBayH, 0.020 * S, 0.008 * S, 0.013 * S, 0.0035 * S, { face: '+z' });
  const trayBezel = makeMesh('punch_tray_bezel', trayBezelGeo, matIron);
  trayBezel.position.set(0, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(trayBezel);
  trayBezelGeo.dispose();

  // Sliding confetti chip waste tray (prismatic_slide)
  const chipTrayPivot = markNamedPart(mountPivotAtLocal('chip_tray_pivot', animGroup, [0, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.006 * S], {
    role: 'chip_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.085 * S] },
    defaultOpenRatio: leverPress * 0.3
  }));
  const chipTrayOffset = makeOffsetGroup(chipTrayPivot, 'chip_tray_offset', [0, 0, 0], [0, 0, L.traySlide]);

  const trayBoxW = trayBayW - 0.022 * S;
  const trayBoxH = trayBayH - 0.018 * S;
  const trayBoxD = 0.082 * S;
  const trayBoxGeo = makeRecessedPanel(trayBoxW, trayBoxH, trayBoxD, 0.007 * S, trayBoxH * 0.72, 0.003 * S, { upAxis: '+y' });
  const trayBox = makeMesh('chip_tray_box', trayBoxGeo, matTray);
  trayBox.position.set(0, 0, -trayBoxD * 0.5 + 0.016 * S);
  chipTrayOffset.add(trayBox);
  trayBoxGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayBoxW * 0.46, trayBoxH * 0.48, 0.014 * S, 0.004 * S, 2, 2.4));
  const trayLip = makeMesh('chip_tray_pull', trayLipGeo, matRubber);
  trayLip.position.set(0, -0.002 * S, 0.020 * S);
  chipTrayOffset.add(trayLip);
  trayLipGeo.dispose();

  // Tiny punched paper confetti discs resting inside the chip tray
  const discGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.0025 * S, 8);
  const confettiSpots = [[-0.042, -0.018], [-0.016, -0.026], [0.014, -0.016], [0.040, -0.024], [0.002, -0.032]];
  for (const [ci, [cx, cz]] of confettiSpots.entries()) {
    const disc = makeMesh(`tray_confetti_${ci + 1}`, discGeo, matPaper, false);
    disc.position.set(cx * S, -trayBoxH * 0.14 + (ci % 2) * 0.002 * S, cz * S);
    disc.rotation.set(0.08 * (ci % 3 - 1), ci * 0.9, 0.06 * (ci % 2));
    chipTrayOffset.add(disc);
  }
  discGeo.dispose();

  // 3. Front paper-feed apron deck + steel die anvil plate
  const apronW = L.baseW * 0.88;
  const apronD = 0.092 * S;
  const apronGeo = makeRoundedBox(apronW, 0.012 * S, apronD, 0.004 * S, 2, 2.5);
  const apronMesh = markNamedPart(makeMesh('paper_feed_apron', apronGeo, matIron));
  apronMesh.position.set(0, L.deckY + 0.003 * S, 0.086 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_punch_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0EA';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    for (let i = 1; i < 24; i++) {
      const tx = (w * i) / 24;
      const th = i % 4 === 0 ? h * 0.34 : h * 0.18;
      ctx2d.fillRect(tx - 1, 8, 2, th);
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w * 0.5 - 10, 28);
    ctx2d.lineTo(w * 0.5 + 10, 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.fillText('A4   |   B5   |   LTR   |   A5', w * 0.5, h - 18, w - 32);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('deck_ruler_decal', apronMesh, matRulerDecal, [apronW * 0.88, apronD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const anvilW = L.baseW * 0.82;
  const anvilD = 0.066 * S;
  const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(anvilW, L.anvilH, anvilD, 0.0035 * S, 2, 2.5));
  const anvilMesh = markNamedPart(makeMesh('steel_die_anvil', anvilGeo, matChrome));
  anvilMesh.position.set(0, L.deckY + L.anvilH * 0.5 - 0.002 * S, L.punchZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  // 4. Twin cast-iron side cheeks + rear trunnion bulkhead + upper die-guide bridge
  const cheekPts = [
    [-0.132 * S, -0.010 * S],
    [0.032 * S, -0.010 * S],
    [0.032 * S, 0.068 * S],
    [-0.032 * S, 0.076 * S],
    [-0.060 * S, 0.126 * S],
    [-0.118 * S, 0.126 * S],
    [-0.136 * S, 0.070 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sx * L.cheekX, L.deckY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rearWallW = L.cheekX * 2 - L.cheekThick * 0.4;
  const rearWallH = 0.088 * S;
  const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearWallW, rearWallH, 0.038 * S, 0.008 * S, 2, smoothVal));
  const rearWall = markNamedPart(makeMesh('rear_trunnion_bulkhead', rearWallGeo, matIron));
  rearWall.position.set(0, L.deckY + rearWallH * 0.5 - 0.006 * S, -0.114 * S);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  // Rear riveted spec nameplate decal (-Z face for back_34 detail)
  const matSpecDecal = makeCanvasDecal('mat_punch_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HD-240 HEAVY DUTY', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D2DCE6';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CAP 150 SHEETS  •  FORGED STEEL', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('rear_spec_plate', rearWall, matSpecDecal, [rearWallW * 0.72, rearWallH * 0.62], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear right asymmetric handle-lock slide latch
  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.030 * S, 0.005 * S, 2, 2.4));
  const latchHousing = makeMesh('rear_lock_housing', latchHousingGeo, matIron);
  latchHousing.position.set(-L.cheekX - L.cheekThick * 0.52, L.deckY + 0.056 * S, -0.106 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const latchKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0.012 * S, 0.020 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const latchKnob = makeMesh('rear_lock_knob', latchKnobGeo, matBrass);
  latchKnob.rotation.z = Math.PI * 0.5;
  latchKnob.position.set(-L.cheekX - L.cheekThick * 0.56, L.deckY + 0.056 * S, -0.106 * S);
  animGroup.add(latchKnob);
  latchKnobGeo.dispose();

  // Upper die-guide bridge spanning cleanly between left & right cheeks above the paper throat
  const bridgeW = L.cheekX * 2 + L.cheekThick * 0.2;
  const bridgeD = 0.062 * S;
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeH, bridgeD, 0.008 * S, 2, smoothVal));
  const bridgeMesh = markNamedPart(makeMesh('upper_die_bridge', bridgeGeo, matBody));
  bridgeMesh.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, L.punchZ);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  // Front accent indicator bar & precision alignment LED on bridge (+Z face)
  const ledBezelGeo = makeRoundedBox(0.064 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.4);
  const ledBezel = makeMesh('alignment_led_bezel', ledBezelGeo, matIron);
  ledBezel.position.set(0, L.bridgeBotY + L.bridgeH * 0.54, L.punchZ + bridgeD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.048 * S, 0.008 * S, 0.008 * S, 0.0025 * S, 2, 2.2);
  const ledLens = markNamedPart(makeMesh('alignment_led_strip', ledLensGeo, matIndicator, false));
  ledLens.position.set(0, L.bridgeBotY + L.bridgeH * 0.54, L.punchZ + bridgeD * 0.5 + 0.006 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 5. Dynamic punch die towers, chrome hollow punch pins & helical return springs
  const punchHeadPivot = markNamedPart(mountPivotAtLocal('punch_head_pivot', animGroup, [0, L.bridgeTopY, L.punchZ], {
    role: 'punch_carriage_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.022 * S, 0] },
    defaultOpenRatio: leverPress
  }));
  const punchHeadOffset = makeOffsetGroup(punchHeadPivot, 'punch_head_offset', [0, 0, 0], [0, -leverPress * 0.018 * S, 0]);

  const spanX = punchCount === 2 ? L.baseW * 0.24 : L.baseW * 0.28;
  const punchXs = [];
  for (let i = 0; i < punchCount; i++) {
    const t = punchCount === 1 ? 0.5 : i / (punchCount - 1);
    punchXs.push(-spanX + t * spanX * 2);
  }

  const bushingGeo = makeLatheProfile([
    [0, 0], [L.rPin * 1.45, 0], [L.rPin * 1.45, 0.005 * S], [L.rPin * 1.15, 0.007 * S], [0, 0.007 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rPin * 1.75, -0.006 * S], [L.rPin * 1.65, 0.012 * S], [L.rPin * 1.40, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const pinLen = L.bridgeH + L.throatH + 0.026 * S;
  const pinGeo = makeLatheProfile([
    [0, -L.bridgeH - L.throatH * 0.55],
    [L.rPin * 0.92, -L.bridgeH - L.throatH * 0.55],
    [L.rPin, -L.bridgeH - L.throatH * 0.35],
    [L.rPin, 0.032 * S],
    [L.rPin * 1.55, 0.034 * S],
    [L.rPin * 1.55, 0.044 * S],
    [L.rPin * 1.15, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  const springGeo = wrapRibbonOnSurface(L.rSpring, 0.010 * S, 0.036 * S, {
    turns: 4.5, samples: 44, thickness: 0.0032 * S, width: 0.0032 * S, profile: 'round'
  });

  for (const [idx, px] of punchXs.entries()) {
    const bushing = makeMesh(`die_bushing_${idx + 1}`, bushingGeo, matIron);
    bushing.position.set(px, L.deckY + L.anvilH - 0.003 * S, L.punchZ);
    animGroup.add(bushing);

    const collar = makeMesh(`die_guide_collar_${idx + 1}`, collarGeo, matBrass);
    collar.position.set(px, L.bridgeTopY, L.punchZ);
    animGroup.add(collar);

    const spring = makeMesh(`punch_spring_${idx + 1}`, springGeo, matChrome);
    spring.position.set(px, L.bridgeTopY, L.punchZ);
    animGroup.add(spring);

    const pin = markNamedPart(makeMesh(`punch_die_pin_${idx + 1}`, pinGeo, matChrome));
    pin.position.set(px, 0, 0);
    punchHeadOffset.add(pin);
  }
  bushingGeo.dispose(); collarGeo.dispose(); pinGeo.dispose(); springGeo.dispose();

  // Horizontal steel striker bar linking all punch heads together
  const strikerW = spanX * 2 + 0.044 * S;
  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(strikerW, 0.014 * S, 0.028 * S, 0.004 * S, 2, 2.4));
  const strikerBar = markNamedPart(makeMesh('punch_striker_bar', strikerGeo, matIron));
  strikerBar.position.set(0, 0.046 * S, 0);
  punchHeadOffset.add(strikerBar);
  strikerGeo.dispose();

  // 6. Heavy horizontal hinge axle shaft + machined brass end-caps
  const axleLen = L.cheekX * 2 + L.cheekThick * 1.45;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5],
    [L.rAxle, -axleLen * 0.5],
    [L.rAxle, axleLen * 0.5],
    [0, axleLen * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_shaft', axleGeo, matChrome));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [L.rAxle * 1.55, 0], [L.rAxle * 1.55, 0.009 * S], [L.rAxle * 1.15, 0.013 * S], [0, 0.013 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`hinge_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.cheekX + L.cheekThick * 0.52), L.hingeY, L.hingeZ);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // 7. Articulated heavy power lever handle (Zeroed Rest Pose via lever_press_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-8, 28] },
    defaultOpenRatio: leverPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [leverPress * 0.42, 0, 0] });

  const armSpanX = L.cheekX - L.cheekThick * 0.82;
  const armCurvePts = [
    [0, 0, -0.012 * S],
    [0, 0.018 * S, 0.056 * S],
    [0, 0.068 * S, 0.132 * S],
    [0, 0.112 * S, 0.196 * S],
    [0, L.handleLocalY, L.handleLocalZ]
  ];
  const armTubeGeo = makeTaperedTube(armCurvePts, [0.022 * S, 0.021 * S, 0.019 * S, 0.017 * S, 0.016 * S], 18, 10, {
    profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0]
  });
  for (const sx of [-1, 1]) {
    const arm = markNamedPart(makeMesh(`lever_arm_${sx > 0 ? 'l' : 'r'}`, armTubeGeo, matBody));
    arm.position.set(sx * armSpanX, 0, 0);
    leverOffset.add(arm);
  }
  armTubeGeo.dispose();

  // Central cast-iron lever yoke bridge & embossed top emblem plate
  const yokeW = armSpanX * 2 + 0.018 * S;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, 0.024 * S, 0.105 * S, 0.007 * S, 2, smoothVal));
  const yokeMesh = markNamedPart(makeMesh('lever_yoke_plate', yokeGeo, matBody));
  yokeMesh.position.set(0, 0.044 * S, 0.095 * S);
  yokeMesh.rotation.x = -0.44;
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const stripeGeo = makeRoundedBox(yokeW * 0.72, 0.008 * S, 0.072 * S, 0.003 * S, 2, 2.4);
  const stripeMesh = makeMesh('lever_accent_plate', stripeGeo, matStripe);
  stripeMesh.position.set(0, 0.056 * S, 0.090 * S);
  stripeMesh.rotation.x = -0.44;
  leverOffset.add(stripeMesh);
  stripeGeo.dispose();

  // Under-yoke hardened steel cam roller pressing down on the striker bar
  const camLen = armSpanX * 2 - 0.008 * S;
  const camGeo = makeLatheProfile([
    [0, -camLen * 0.5], [L.rCam, -camLen * 0.5], [L.rCam, camLen * 0.5], [0, camLen * 0.5]
  ], 14);
  const camMesh = makeMesh('lever_cam_roller', camGeo, matChrome);
  camMesh.rotation.z = Math.PI * 0.5;
  camMesh.position.set(0, 0.002 * S, L.punchZ - L.hingeZ);
  leverOffset.add(camMesh);
  camGeo.dispose();

  // Wide ergonomic cushioned palm T-bar handle + brass finials
  const handleCoreW = armSpanX * 2 + 0.076 * S;
  const handleCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleCoreW, 0.032 * S, 0.056 * S, 0.012 * S, 2, 2.2));
  const handleCore = markNamedPart(makeMesh('lever_handle_bar', handleCoreGeo, matIron));
  handleCore.position.set(0, L.handleLocalY, L.handleLocalZ);
  leverOffset.add(handleCore);
  handleCoreGeo.dispose();

  const palmPadGeo = makeRoundedBox(handleCoreW * 0.84, 0.018 * S, 0.048 * S, 0.008 * S, 2, 2.15);
  const palmPad = markNamedPart(makeMesh('lever_palm_pad', palmPadGeo, matRubber));
  palmPad.position.set(0, L.handleLocalY + 0.014 * S, L.handleLocalZ);
  leverOffset.add(palmPad);
  palmPadGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`handle_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (handleCoreW * 0.5 - 0.004 * S), L.handleLocalY, L.handleLocalZ);
    leverOffset.add(finial);
  }
  finialGeo.dispose();

  // Chunky brass rivets on base corners & lever yoke
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rBase = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rBase.position.set(sx * (L.baseW * 0.44), L.deckY - 0.003 * S, L.baseD * 0.42);
    animGroup.add(rBase);

    const rYoke = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rYoke.position.set(sx * (armSpanX * 0.72), 0.062 * S, 0.088 * S);
    leverOffset.add(rYoke);
  }
  rivetGeo.dispose();

  // 8. Optional sliding paper-alignment guide bar on right side (-X)
  if (hasPaperGuide) {
    const guideCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    const guideCollar = makeMesh('guide_mount_collar', guideCollarGeo, matIron);
    guideCollar.position.set(-L.baseW * 0.5 + 0.002 * S, L.footH + L.baseH * 0.56, 0.048 * S);
    animGroup.add(guideCollar);
    guideCollarGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, 0], [0.005 * S, 0], [0.005 * S, 0.012 * S], [0.011 * S, 0.014 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const thumbScrew = makeMesh('guide_lock_thumbscrew', thumbGeo, matBrass);
    thumbScrew.position.set(-L.baseW * 0.5 - 0.002 * S, L.footH + L.baseH * 0.66, 0.048 * S);
    animGroup.add(thumbScrew);
    thumbGeo.dispose();

    const guidePivot = markNamedPart(mountPivotAtLocal('guide_bar_pivot', animGroup, [-L.baseW * 0.5, L.footH + L.baseH * 0.56, 0.048 * S], {
      role: 'paper_guide_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-0.085 * S, 0] },
      defaultOpenRatio: 0.25
    }));
    const guideOffset = makeOffsetGroup(guidePivot, 'guide_bar_offset', [0, 0, 0], [-L.guideSlide, 0, 0]);

    const barLen = 0.145 * S;
    const barGeo = makeRoundedBox(barLen, 0.007 * S, 0.020 * S, 0.002 * S, 1, 2.6);
    const barMesh = markNamedPart(makeMesh('paper_guide_bar', barGeo, matChrome));
    barMesh.position.set(-barLen * 0.5 + 0.024 * S, 0, 0);
    guideOffset.add(barMesh);
    barGeo.dispose();

    const stopFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.046 * S, 0.064 * S, 0.003 * S, 2, 2.4));
    const stopFlange = markNamedPart(makeMesh('paper_guide_stop', stopFlangeGeo, matBody));
    stopFlange.position.set(-barLen + 0.024 * S, 0.020 * S, -0.012 * S);
    guideOffset.add(stopFlange);
    stopFlangeGeo.dispose();
  }

  // 9. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.deckY + L.anvilH + 0.006 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.handleLocalY + 0.024 * S, L.handleLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_punch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_punch_lever',
    type: 'box',
    parentNode: leverOffset,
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