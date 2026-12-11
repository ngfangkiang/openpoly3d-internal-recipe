// Asset: vintage_travel_suitcase | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_travel_suitcase',
  name: 'Vintage Travel Suitcase',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'travel', 'suitcase', 'luggage', 'vintage', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside suitcase cavity for packed travel gear, souvenirs, or pickup items',
    top_stack: 'Top center of closed suitcase lid for stacking hats, carry-ons, or small props',
    tag_mount: 'Front handle luggage tag anchor for custom ID tags or travel charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cognac_leather',
      options: ['cognac_leather', 'mint_retro', 'midnight_hardcase']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.02
    },
    hasPackedGear: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cognac Explorer Suitcase',
      values: { colorway: 'cognac_leather', accentColor: '', caseWidth: 0.78, hasPackedGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Weekender',
      values: { colorway: 'mint_retro', accentColor: '', caseWidth: 0.62, hasPackedGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Packed Steamer Case',
      values: { colorway: 'cognac_leather', accentColor: '#FF9E2C', caseWidth: 0.96, hasPackedGear: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Smart-Lock Case',
      values: { colorway: 'midnight_hardcase', accentColor: '#00E5FF', caseWidth: 0.82, hasPackedGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Holiday Trunk',
      values: { colorway: 'mint_retro', accentColor: '#FF3B6B', caseWidth: 0.88, hasPackedGear: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_camera_prop',
    'leather_duffel_bag',
    'hotel_brass_luggage_cart',
    'travel_passport_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cognac_leather', 'mint_retro', 'midnight_hardcase'], 'cognac_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.62, 0.96, 0.78);
  const hasPackedGear = options.hasPackedGear !== undefined ? Boolean(options.hasPackedGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasPackedGear, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cognac_leather: {
      shell: '#9C5E35',
      trim: '#5A341C',
      brass: '#D4A24C',
      rubber: '#2E323A',
      lining: '#F4E8D1',
      sweater: '#C94A4A',
      scarf: '#3B7A8C',
      journal: '#3B5E47',
      led: '#FF9E2C'
    },
    mint_retro: {
      shell: '#6CB8A8',
      trim: '#A66D42',
      brass: '#DFB15B',
      rubber: '#373C44',
      lining: '#FFF6E5',
      sweater: '#E59B3E',
      scarf: '#D4576B',
      journal: '#4B5D7E',
      led: '#FF3B6B'
    },
    midnight_hardcase: {
      shell: '#2F3D52',
      trim: '#1E2430',
      brass: '#B8C4D0',
      rubber: '#23272E',
      lining: '#DCE4EE',
      sweater: '#4C7FB8',
      scarf: '#E07A48',
      journal: '#6E3E4B',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cognac_leather;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.52 * S;
  const footH = 0.028 * S;
  const baseH = 0.19 * S;
  const lidH = 0.095 * S;
  const wallT = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const strapX = baseW * 0.27;
  const strapW = 0.044 * S;
  const handleHalfW = Math.min(0.105 * S, strapX - strapW * 0.75 - 0.025 * S);
  const innerZoneHalfW = strapX - strapW * 0.5 - 0.012 * S;
  const cavityFloorY = footH + baseH * 0.24;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, lidH, wallT,
    lidHingeY, lidHingeZ, strapX, strapW, handleHalfW,
    innerZoneHalfW, cavityFloorY, smoothK
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLining = makeMat('mat_case_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSweater = makeMat('mat_gear_sweater', 'cloth_accent', {
    color: pal.sweater, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matScarf = makeMat('mat_gear_scarf', 'cloth_accent', {
    color: pal.scarf, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matJournal = makeMat('mat_gear_journal', 'wood_natural', {
    color: pal.journal, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_camera_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.35
  });
  const matLed = makeMat('mat_lock_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cognac_leather;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_lining) matByName.mat_case_lining.color.set(p.lining);
    if (matByName.mat_gear_sweater) matByName.mat_gear_sweater.color.set(p.sweater);
    if (matByName.mat_gear_scarf) matByName.mat_gear_scarf.color.set(p.scarf);
    if (matByName.mat_gear_journal) matByName.mat_gear_journal.color.set(p.journal);
    if (matByName.mat_lock_led) {
      matByName.mat_lock_led.color.set(lHex);
      setDayEmissive(matByName.mat_lock_led, lHex, 0.18);
      setNightEmissive(matByName.mat_lock_led, lHex, 1.35);
    }
  });

  // 1. Hollow Base Shell & Feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('suitcase_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.010 * S, 0.068 * S, 0.012 * S, 2, L.smoothK);
  const cornerBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.064 * S, 0.060 * S, 0.012 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`suitcase_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.072 * S), L.footH * 0.5 + 0.005 * S, sz * (L.baseD * 0.5 - 0.072 * S));
      animGroup.add(foot);

      const cBot = makeMesh(`suitcase_corner_bot_${tag}`, cornerBotGeo, matTrim);
      cBot.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + 0.026 * S, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(cBot);

      const rv1 = makeMesh(`suitcase_rivet_bot_z_${tag}`, rivetGeo, matBrass);
      rv1.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + 0.044 * S, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rv1);

      const rv2 = makeMesh(`suitcase_rivet_bot_x_${tag}`, rivetGeo, matBrass);
      rv2.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.footH + 0.044 * S, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(rv2);
    }
  }
  footGeo.dispose();
  cornerBotGeo.dispose();

  // Base Valance Seam Trim (4 non-overlapping perimeter bars keeping interior cavity open)
  const rimH = 0.016 * S;
  const rimY = L.lidHingeY - rimH * 0.5;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, rimH, 0.016 * S, 0.004 * S, 1, 2.8));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, rimH, L.baseD - 0.014 * S, 0.004 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`suitcase_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matBrass);
    bar.position.set(0, rimY, sz * (L.baseD * 0.5 + 0.002 * S));
    animGroup.add(bar);
  }
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`suitcase_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matBrass);
    bar.position.set(sx * (L.baseW * 0.5 + 0.002 * S), rimY, 0);
    animGroup.add(bar);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Side Resting Studs (-X) & Side Utility Grip (+X)
  const sideStudGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const stud = makeMesh(`suitcase_side_stud_${sz > 0 ? 'f' : 'b'}`, sideStudGeo, matRubber);
    stud.position.set(-L.baseW * 0.5 - 0.005 * S, L.footH + L.baseH * 0.52, sz * (L.baseD * 0.26));
    animGroup.add(stud);
  }
  sideStudGeo.dispose();

  const sideGripMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  const sideGripMount = makeMesh('suitcase_side_handle_base', sideGripMountGeo, matBrass);
  sideGripMount.position.set(L.baseW * 0.5 + 0.005 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(sideGripMount);
  sideGripMountGeo.dispose();

  // Base Straps, Front Latches, Rear Barrel Hinges & Smart TSA Lock
  const baseStrapVGeo = makeRoundedBox(L.strapW, L.baseH - 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const baseStrapBGeo = makeRoundedBox(L.strapW, 0.014 * S, L.baseD + 0.014 * S, 0.004 * S, 1, 2.6);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.024 * S, 0.006 * S, 1, 3.0));
  const hingeCylGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.068 * S, 10);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.8));

  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const side = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;

    const strapF = makeMesh(`suitcase_base_strap_f_${side}`, baseStrapVGeo, matTrim);
    strapF.position.set(xPos, L.footH + L.baseH * 0.5 - 0.004 * S, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(strapF);

    const strapB = makeMesh(`suitcase_base_strap_b_${side}`, baseStrapVGeo, matTrim);
    strapB.position.set(xPos, L.footH + L.baseH * 0.5 - 0.004 * S, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(strapB);

    const strapBot = makeMesh(`suitcase_base_strap_bot_${side}`, baseStrapBGeo, matTrim);
    strapBot.position.set(xPos, L.footH - 0.002 * S, 0);
    animGroup.add(strapBot);

    const latch = markNamedPart(makeMesh(`suitcase_latch_${side}`, latchGeo, matBrass));
    latch.position.set(xPos, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);

    const hingeCyl = makeMesh(`suitcase_hinge_knuckle_${side}`, hingeCylGeo, matBrass);
    hingeCyl.rotation.z = Math.PI * 0.5;
    hingeCyl.position.set(xPos, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hingeCyl);

    const hingePlate = makeMesh(`suitcase_hinge_plate_${side}`, hingePlateGeo, matBrass);
    hingePlate.position.set(xPos, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(hingePlate);

    void idx;
  }
  baseStrapVGeo.dispose();
  baseStrapBGeo.dispose();
  latchGeo.dispose();
  hingeCylGeo.dispose();
  hingePlateGeo.dispose();

  // Center Smart TSA Combination Lock + Localized Emissive LED
  const tsaBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const tsaBody = markNamedPart(makeMesh('suitcase_tsa_lock', tsaBodyGeo, matRubber));
  tsaBody.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(tsaBody);
  tsaBodyGeo.dispose();

  const dialGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
  for (let d = -1; d <= 1; d++) {
    const dial = makeMesh(`suitcase_tsa_dial_${d + 2}`, dialGeo, matBrass);
    dial.rotation.z = Math.PI * 0.5;
    dial.position.set(d * 0.018 * S, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.019 * S);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const lockLed = markNamedPart(makeMesh('suitcase_lock_led', ledGeo, matLed, false));
  lockLed.position.set(0.032 * S, L.lidHingeY - 0.016 * S, L.baseD * 0.5 + 0.019 * S);
  animGroup.add(lockLed);
  ledGeo.dispose();

  // Front Carry Handle & Asymmetric Hanging Luggage Tag
  const handleY = L.footH + L.baseH * 0.44;
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`suitcase_handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matBrass);
    br.position.set(sx * L.handleHalfW, handleY, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(br);
  }
  handleBracketGeo.dispose();

  const handlePts = [
    [-L.handleHalfW, handleY, L.baseD * 0.5 + 0.006 * S],
    [-L.handleHalfW * 0.92, handleY, L.baseD * 0.5 + 0.056 * S],
    [-L.handleHalfW * 0.42, handleY, L.baseD * 0.5 + 0.074 * S],
    [0, handleY, L.baseD * 0.5 + 0.078 * S],
    [L.handleHalfW * 0.42, handleY, L.baseD * 0.5 + 0.074 * S],
    [L.handleHalfW * 0.92, handleY, L.baseD * 0.5 + 0.056 * S],
    [L.handleHalfW, handleY, L.baseD * 0.5 + 0.006 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 8, {
    profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
  });
  const handleMesh = markNamedPart(makeMesh('suitcase_carry_handle', handleGeo, matTrim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Asymmetric Luggage Tag looped on right (-X) side of handle
  const tagRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
  const tagRing = makeMesh('suitcase_tag_loop', tagRingGeo, matBrass);
  tagRing.position.set(-L.handleHalfW * 0.72, handleY - 0.012 * S, L.baseD * 0.5 + 0.068 * S);
  tagRing.rotation.y = 0.35;
  animGroup.add(tagRing);
  tagRingGeo.dispose();

  const tagPts = [
    [-0.022 * S, 0.032 * S],
    [0.022 * S, 0.032 * S],
    [0.028 * S, 0.016 * S],
    [0.028 * S, -0.036 * S],
    [-0.028 * S, -0.036 * S],
    [-0.028 * S, 0.016 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.009 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const tagMesh = markNamedPart(makeMesh('suitcase_luggage_tag', tagGeo, matTrim));
  tagMesh.position.set(-L.handleHalfW * 0.76, handleY - 0.054 * S, L.baseD * 0.5 + 0.072 * S);
  tagMesh.rotation.set(-0.18, 0.22, -0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // 2. Interior Quilted Lining & Optional Packed Travel Gear
  const innerW = L.baseW - L.wallT * 2 - 0.008 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.008 * S;
  const linerGeo = makeRoundedBox(innerW, 0.016 * S, innerD, 0.006 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('suitcase_interior_liner', linerGeo, matLining));
  linerMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const innerBeltGeo = makeRoundedBox(innerW - 0.012 * S, 0.008 * S, 0.026 * S, 0.002 * S, 1, 2.4);
  const innerBelt = makeMesh('suitcase_packing_strap', innerBeltGeo, matTrim);
  innerBelt.position.set(0, L.cavityFloorY + (hasPackedGear ? 0.118 * S : 0.022 * S), 0);
  animGroup.add(innerBelt);
  innerBeltGeo.dispose();

  const innerBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.8));
  const innerBuckle = makeMesh('suitcase_packing_buckle', innerBuckleGeo, matBrass);
  innerBuckle.position.set(0, L.cavityFloorY + (hasPackedGear ? 0.120 * S : 0.024 * S), 0);
  animGroup.add(innerBuckle);
  innerBuckleGeo.dispose();

  if (hasPackedGear) {
    const sweaterW = innerW * 0.44;
    const sweaterD = innerD * 0.74;
    const sweaterGeo = makeRoundedBox(sweaterW, 0.095 * S, sweaterD, 0.022 * S, 2, 2.2);
    const sweaterMesh = markNamedPart(makeMesh('suitcase_folded_sweater', sweaterGeo, matSweater));
    sweaterMesh.position.set(-innerW * 0.24, L.cavityFloorY + 0.064 * S, -0.01 * S);
    sweaterMesh.rotation.y = 0.05;
    animGroup.add(sweaterMesh);
    sweaterGeo.dispose();

    const rScarf = 0.036 * S;
    const scarfLen = innerD * 0.68;
    const scarfProfile = [
      [0, -scarfLen * 0.5],
      [rScarf * 0.78, -scarfLen * 0.5],
      [rScarf, -scarfLen * 0.42],
      [rScarf * 1.04, 0],
      [rScarf, scarfLen * 0.42],
      [rScarf * 0.78, scarfLen * 0.5],
      [0, scarfLen * 0.5]
    ];
    const scarfGeo = makeLatheProfile(scarfProfile, 12);
    const scarfMesh = markNamedPart(makeMesh('suitcase_rolled_scarf', scarfGeo, matScarf));
    scarfMesh.rotation.x = Math.PI * 0.5;
    scarfMesh.position.set(innerW * 0.06, L.cavityFloorY + 0.052 * S, 0.01 * S);
    animGroup.add(scarfMesh);
    scarfGeo.dispose();

    const journalW = innerW * 0.30;
    const journalD = innerD * 0.46;
    const journalGeo = makeRoundedBox(journalW, 0.036 * S, journalD, 0.006 * S, 1, 2.6);
    const journalMesh = markNamedPart(makeMesh('suitcase_travel_journal', journalGeo, matJournal));
    journalMesh.position.set(innerW * 0.29, L.cavityFloorY + 0.034 * S, -innerD * 0.18);
    journalMesh.rotation.y = -0.08;
    animGroup.add(journalMesh);
    journalGeo.dispose();

    // Compact Vintage Camera nestled in front-right quadrant
    const camX = innerW * 0.28;
    const camZ = innerD * 0.22;
    const camY = L.cavityFloorY + 0.048 * S;
    const camBodyGeo = makeRoundedBox(0.115 * S, 0.064 * S, 0.058 * S, 0.010 * S, 2, 2.4);
    const camBody = markNamedPart(makeMesh('suitcase_compact_camera', camBodyGeo, matRubber));
    camBody.position.set(camX, camY, camZ);
    camBody.rotation.y = 0.24;
    animGroup.add(camBody);
    camBodyGeo.dispose();

    const camTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.016 * S, 0.054 * S, 0.005 * S, 1, 2.8));
    const camTop = makeMesh('suitcase_camera_top', camTopGeo, matBrass);
    camTop.position.set(0, 0.034 * S, 0);
    camBody.add(camTop);
    camTopGeo.dispose();

    const rLens = 0.022 * S;
    const lensProfile = [
      [0, 0],
      [rLens * 1.12, 0],
      [rLens * 1.12, 0.016 * S],
      [rLens, 0.028 * S],
      [0, 0.028 * S]
    ];
    const lensGeo = makeLatheProfile(lensProfile, 12);
    const lensMesh = makeMesh('suitcase_camera_lens', lensGeo, matBrass);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0.010 * S, -0.002 * S, 0.026 * S);
    camBody.add(lensMesh);
    lensGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLens * 0.78, rLens * 0.78, 0.006 * S, 12);
    const glassMesh = makeMesh('suitcase_camera_glass', glassGeo, matGlass);
    glassMesh.rotation.x = Math.PI * 0.5;
    glassMesh.position.set(0.010 * S, -0.002 * S, 0.053 * S);
    camBody.add(glassMesh);
    glassGeo.dispose();
  }

  // 3. Hinged Hollow Lid (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('suitcase_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const crownGeo = makeRoundedBox(L.baseW - 0.075 * S, 0.024 * S, L.baseD - 0.075 * S, 0.010 * S, 2, L.smoothK);
  const crownMesh = markNamedPart(makeMesh('suitcase_lid_crown', crownGeo, matShell));
  crownMesh.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const cornerTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.052 * S, 0.060 * S, 0.012 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cTop = makeMesh(`suitcase_corner_top_${tag}`, cornerTopGeo, matTrim);
      cTop.position.set(
        sx * (L.baseW * 0.5 - 0.020 * S),
        L.lidH - 0.018 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.020 * S)
      );
      lidOffset.add(cTop);

      const rvTop = makeMesh(`suitcase_rivet_top_${tag}`, rivetGeo, matBrass);
      rvTop.position.set(
        sx * (L.baseW * 0.5 - 0.018 * S),
        L.lidH + 0.009 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.018 * S)
      );
      lidOffset.add(rvTop);
    }
  }
  cornerTopGeo.dispose();
  rivetGeo.dispose();

  // Lid Leather Straps, Buckles & Clasp Tongues
  const lidStrapTopGeo = makeRoundedBox(L.strapW, 0.016 * S, L.baseD + 0.014 * S, 0.004 * S, 1, 2.6);
  const lidStrapVGeo = makeRoundedBox(L.strapW, L.lidH + 0.006 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW + 0.014 * S, 0.018 * S, 0.044 * S, 0.004 * S, 1, 3.0));
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.018 * S, 0.005 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;

    const lTop = makeMesh(`suitcase_lid_strap_top_${side}`, lidStrapTopGeo, matTrim);
    lTop.position.set(xPos, L.lidH + 0.010 * S, L.baseD * 0.5);
    lidOffset.add(lTop);

    const lFront = makeMesh(`suitcase_lid_strap_f_${side}`, lidStrapVGeo, matTrim);
    lFront.position.set(xPos, L.lidH * 0.5 + 0.005 * S, L.baseD + 0.004 * S);
    lidOffset.add(lFront);

    const lBack = makeMesh(`suitcase_lid_strap_b_${side}`, lidStrapVGeo, matTrim);
    lBack.position.set(xPos, L.lidH * 0.5 + 0.005 * S, -0.004 * S);
    lidOffset.add(lBack);

    const buckle = makeMesh(`suitcase_lid_buckle_${side}`, buckleGeo, matBrass);
    buckle.position.set(xPos, L.lidH + 0.016 * S, L.baseD * 0.78);
    lidOffset.add(buckle);

    const hasp = makeMesh(`suitcase_lid_hasp_${side}`, haspGeo, matBrass);
    hasp.position.set(xPos, 0.012 * S, L.baseD + 0.012 * S);
    lidOffset.add(hasp);
  }
  lidStrapTopGeo.dispose();
  lidStrapVGeo.dispose();
  buckleGeo.dispose();
  haspGeo.dispose();

  // 4. Vintage Travel Destination Stickers (Mounted via mountSurfaceDecal on Lid Crown)
  const matStickerRound = makeCanvasDecal('mat_suitcase_sticker_round', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5C451';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 8, rad * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BON VOYAGE', cx, cy + 34, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.02 });

  const matStickerHotel = makeCanvasDecal('mat_suitcase_sticker_hotel', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F4B6E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E65C4F';
    ctx2d.fillRect(22, 22, w - 44, h * 0.36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND HOTEL', w * 0.5, h * 0.30, w - 56);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EXPRESS 1968', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 160, roughness: 0.46, metalness: 0.02 });

  const roundDiam = Math.min(0.118 * S, L.innerZoneHalfW * 0.80);
  mountSurfaceDecal('suitcase_sticker_round', crownMesh, matStickerRound, [roundDiam, roundDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-L.innerZoneHalfW * 0.46, -0.055 * S],
    rollDeg: -14,
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const hotelW = Math.min(0.138 * S, L.innerZoneHalfW * 0.86);
  const hotelH = hotelW * 0.62;
  mountSurfaceDecal('suitcase_sticker_hotel', crownMesh, matStickerHotel, [hotelW, hotelH], {
    face: '+y',
    shape: 'rect',
    offsetUV: [L.innerZoneHalfW * 0.44, 0.052 * S],
    rollDeg: 11,
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tag_mount', animGroup, [-L.handleHalfW * 0.76, handleY - 0.054 * S, L.baseD * 0.5 + 0.078 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_suitcase_body',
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