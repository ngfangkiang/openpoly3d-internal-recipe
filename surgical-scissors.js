// Asset: surgical_scissors | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'surgical_scissors',
  name: 'Surgical Scissors',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'hinge_articulated', 'clinical_instrument', 'customizable_colorway'],
  sceneTags: ['medical', 'surgical', 'scissors', 'clinical', 'lab', 'science', 'instrument', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above surgical blade tips for floating UI callouts or spec tags',
    grip: 'Central ergonomic finger-ring grasp point for tool inspection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'surgical_steel',
      options: ['surgical_steel', 'titanium_cobalt', 'gold_tc_edition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasTrayAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Surgical Steel Mayo',
      values: { colorway: 'surgical_steel', accentColor: '', bladeLength: 0.46, hasTrayAccessories: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iris Scissors',
      values: { colorway: 'titanium_cobalt', accentColor: '', bladeLength: 0.36, hasTrayAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gold-TC Operating',
      values: { colorway: 'gold_tc_edition', accentColor: '', bladeLength: 0.58, hasTrayAccessories: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Sterile Autoclave Night',
      values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', bladeLength: 0.48, hasTrayAccessories: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Showcase',
      values: { colorway: 'gold_tc_edition', accentColor: '#FF9E2C', bladeLength: 0.52, hasTrayAccessories: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'surgical_scalpel_set',
    'clinical_stethoscope_stand',
    'sterile_forceps_tray',
    'autoclave_instrument_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['surgical_steel', 'titanium_cobalt', 'gold_tc_edition'], 'surgical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.36, 0.58, 0.46);
  const hasTrayAccessories = options.hasTrayAccessories !== undefined ? Boolean(options.hasTrayAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasTrayAccessories, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    surgical_steel: { enamel: '#EEF3F7', steel: '#C2CDD8', gold: '#D4A24C', rubber: '#333C48', gauze: '#F6F4EE', glow: '#00E5FF' },
    titanium_cobalt: { enamel: '#DFE8F2', steel: '#8FA4BC', gold: '#4B8CE8', rubber: '#27303C', gauze: '#EEF3F7', glow: '#00E5FF' },
    gold_tc_edition: { enamel: '#F4EFE8', steel: '#BCC6D1', gold: '#E2B44B', rubber: '#3A322C', gauze: '#FFF8EC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.surgical_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.026 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.13 * S;
  const plinthD = 0.50 * S;
  const trayW = plinthW - 0.064 * S;
  const trayH = 0.052 * S;
  const trayD = plinthD - 0.064 * S;
  const trayTopY = footH + plinthH + trayH - 0.008 * S;
  const bladeLen = bladeLength * S;
  const bladeW = 0.068 * S;
  const bladeThick = 0.024 * S;
  const bladeZSep = 0.017 * S;
  const shankLen = 0.34 * S;
  const ringRx = 0.068 * S;
  const ringRy = 0.092 * S;
  const rRingTube = 0.016 * S;
  const ringOffX = ringRx + rRingTube + 0.020 * S;
  const fulcrumY = trayTopY + shankLen + ringRy + rRingTube + 0.068 * S;
  const fulcrumZ = 0.036 * S;
  const maxOpenRad = 28 * Math.PI / 180;
  const openRad = openAmount * maxOpenRad;
  const rScrew = 0.032 * S;
  const rWasher = 0.044 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, trayW, trayH, trayD, trayTopY,
    bladeLen, bladeW, bladeThick, bladeZSep, shankLen, ringRx, ringRy,
    rRingTube, ringOffX, fulcrumY, fulcrumZ, maxOpenRad, openRad, rScrew, rWasher
  });

  const matEnamel = makeMat('mat_scissors_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matSteel = makeMat('mat_scissors_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_scissors_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_scissors_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGauze = makeMat('mat_scissors_gauze', 'cloth_accent', {
    color: pal.gauze, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_scissors_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFluid = makeMat('mat_scissors_fluid', 'primary_surface', {
    color: glowHex, roughness: 0.14, metalness: 0.08
  });
  const matGlow = makeMat('mat_scissors_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.surgical_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scissors_enamel) matByName.mat_scissors_enamel.color.set(p.enamel);
    if (matByName.mat_scissors_steel) matByName.mat_scissors_steel.color.set(p.steel);
    if (matByName.mat_scissors_gold) matByName.mat_scissors_gold.color.set(p.gold);
    if (matByName.mat_scissors_rubber) matByName.mat_scissors_rubber.color.set(p.rubber);
    if (matByName.mat_scissors_gauze) matByName.mat_scissors_gauze.color.set(p.gauze);
    if (matByName.mat_scissors_fluid) matByName.mat_scissors_fluid.color.set(gHex);
    if (matByName.mat_scissors_glow) {
      matByName.mat_scissors_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scissors_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_scissors_glow, gHex, 1.45);
    }
    if (matByName.mat_scissors_plaque_decal) {
      setDayEmissive(matByName.mat_scissors_plaque_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_scissors_plaque_decal, gHex, 1.25);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('scissors_plinth', plinthGeo, matEnamel));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.10 * S, L.footH, 0.10 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scissors_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
    const handlePts = [
      [sx * (L.plinthW * 0.5 - 0.008 * S), L.footH + L.plinthH * 0.52, -0.09 * S],
      [sx * (L.plinthW * 0.5 + 0.036 * S), L.footH + L.plinthH * 0.52, -0.075 * S],
      [sx * (L.plinthW * 0.5 + 0.036 * S), L.footH + L.plinthH * 0.52, 0.075 * S],
      [sx * (L.plinthW * 0.5 - 0.008 * S), L.footH + L.plinthH * 0.52, 0.09 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 14, 8, { profile: 'round' });
    animGroup.add(makeMesh(`scissors_tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel));
    handleGeo.dispose();
  }
  footGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.036 * S, L.trayH * 0.62, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('scissors_tray_well', trayGeo, matSteel));
  trayMesh.position.set(0, L.footH + L.plinthH + L.trayH * 0.5 - 0.008 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('scissors_plaque_bezel', plaqueBezelGeo, matRubber));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_scissors_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(26, 30, 14, h - 60);
    ctx2d.fillStyle = '#F2F7FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SURGICAL SCISSORS', 56, 72, w - 84);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText('145MM · TC GRADE · STERILE 134C', 56, 118, w - 84);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.12, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('scissors_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.56, 0.032 * S, 0.020 * S, 0.018 * S, 0.006 * S);
  const rearVent = makeMesh('scissors_rear_vent', rearVentGeo, matRubber);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const ledFrontGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const ledFront = makeMesh('scissors_status_led', ledFrontGeo, matGlow, false);
  ledFront.position.set(0, L.footH + L.plinthH * 0.16, L.plinthD * 0.5 + 0.006 * S);
  const ledRear = makeMesh('scissors_rear_led', ledFrontGeo, matGlow, false);
  ledRear.position.set(0, L.footH + L.plinthH * 0.82, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(ledFront, ledRear);
  ledFrontGeo.dispose();

  const cradleBaseZ = -L.trayD * 0.30;
  const cradleHubZ = L.fulcrumZ - L.bladeZSep - L.bladeThick * 0.5 - 0.032 * S;
  const collarGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.12 * S, 0.012 * S, 2, 2.6);
  const cradleCollar = makeMesh('scissors_cradle_collar_bot', collarGeo, matRubber);
  cradleCollar.position.set(0, L.trayTopY - 0.010 * S, cradleBaseZ);
  animGroup.add(cradleCollar);
  collarGeo.dispose();

  makeStrutBetween(
    'scissors_cradle_pillar',
    [0, L.trayTopY - 0.012 * S, cradleBaseZ],
    [0, L.fulcrumY - 0.012 * S, cradleHubZ],
    [0.026 * S, 0.020 * S],
    matSteel,
    { embed: 0.016 * S, radialSeg: 12, parent: animGroup }
  );

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.092 * S, 0.056 * S, 0.018 * S, 2, 2.6));
  const cradleHub = markNamedPart(makeMesh('scissors_cradle_hub', hubGeo, matRubber));
  cradleHub.position.set(0, L.fulcrumY, cradleHubZ);
  animGroup.add(cradleHub);
  hubGeo.dispose();

  const screwProfile = [
    [0, -0.052 * S],
    [L.rScrew * 0.85, -0.052 * S],
    [L.rScrew * 0.85, -0.038 * S],
    [L.rScrew * 0.62, -0.038 * S],
    [L.rScrew * 0.62, 0.034 * S],
    [L.rScrew * 1.05, 0.034 * S],
    [L.rScrew * 1.05, 0.044 * S],
    [L.rScrew * 0.82, 0.050 * S],
    [0, 0.050 * S]
  ];
  const screwGeo = makeLatheProfile(screwProfile, 18);
  const fulcrumScrew = markNamedPart(makeMesh('scissors_fulcrum_screw', screwGeo, matGold));
  fulcrumScrew.rotation.x = Math.PI * 0.5;
  fulcrumScrew.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(fulcrumScrew);
  screwGeo.dispose();

  const slotGeo = makeRoundedBox(L.rScrew * 1.35, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const screwSlot = makeMesh('scissors_fulcrum_slot', slotGeo, matRubber);
  screwSlot.position.set(0, L.fulcrumY, L.fulcrumZ + 0.050 * S);
  animGroup.add(screwSlot);
  slotGeo.dispose();

  const washerProfile = [
    [0, -0.006 * S], [L.rWasher, -0.006 * S], [L.rWasher, 0.006 * S], [0, 0.006 * S]
  ];
  const washerGeo = makeLatheProfile(washerProfile, 16);
  const washerF = makeMesh('scissors_fulcrum_washer_f', washerGeo, matSteel);
  washerF.rotation.x = Math.PI * 0.5;
  washerF.position.set(0, L.fulcrumY, L.fulcrumZ + L.bladeZSep + L.bladeThick * 0.5 + 0.005 * S);
  const washerB = makeMesh('scissors_fulcrum_washer_b', washerGeo, matGold);
  washerB.rotation.x = Math.PI * 0.5;
  washerB.position.set(0, L.fulcrumY, L.fulcrumZ - L.bladeZSep - L.bladeThick * 0.5 - 0.005 * S);
  animGroup.add(washerF, washerB);
  washerGeo.dispose();

  const buildBladeHalf = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivot = markNamedPart(mountPivotAtLocal(`blade_${side}_pivot`, animGroup, [0, L.fulcrumY, L.fulcrumZ], {
      role: 'scissor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: isLeft ? { z: [0, 32] } : { z: [-32, 0] },
      defaultOpenRatio: openAmount
    }));
    const host = makeOffsetGroup(pivot, `blade_${side}_offset`, { rot: [0, 0, sgn * L.openRad] });
    const zPos = sgn * L.bladeZSep;

    const bladePts = [
      [sgn * 0.002 * S, -0.042 * S],
      [sgn * (-0.046 * S), -0.042 * S],
      [sgn * (-L.bladeW), L.bladeLen * 0.14],
      [sgn * (-L.bladeW * 0.82), L.bladeLen * 0.56],
      [sgn * (-L.bladeW * 0.36), L.bladeLen * 0.88],
      [sgn * (-0.008 * S), L.bladeLen],
      [sgn * 0.004 * S, L.bladeLen * 0.96],
      [sgn * 0.004 * S, 0.0]
    ];
    if (!isLeft) bladePts.reverse();
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.005 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh(`scissors_blade_${side}`, bladeGeo, matSteel));
    bladeMesh.position.set(0, 0, zPos);
    host.add(bladeMesh);
    bladeGeo.dispose();

    const inlayGeo = makeRoundedBox(0.011 * S, L.bladeLen * 0.78, 0.008 * S, 0.003 * S, 1, 2.5);
    const inlay = makeMesh(`scissors_blade_${side}_inlay`, inlayGeo, matGold);
    inlay.position.set(sgn * (-0.012 * S), L.bladeLen * 0.44, zPos + sgn * (L.bladeThick * 0.5 + 0.002 * S));
    host.add(inlay);
    inlayGeo.dispose();

    const shankPts = [
      [sgn * (-0.012 * S), -0.020 * S, zPos],
      [sgn * 0.018 * S, -L.shankLen * 0.36, zPos],
      [sgn * (L.ringOffX * 0.68), -L.shankLen * 0.76, zPos],
      [sgn * L.ringOffX, -L.shankLen + 0.012 * S, zPos]
    ];
    const shankGeo = makeTaperedTube(shankPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.015 * S], 14, 10, {
      profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1]
    });
    const shankMesh = markNamedPart(makeMesh(`scissors_shank_${side}`, shankGeo, matSteel));
    host.add(shankMesh);
    shankGeo.dispose();

    const shankCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, L.bladeThick + 0.008 * S, 0.008 * S, 2, 2.6));
    const shankCollar = makeMesh(`scissors_shank_${side}_collar`, shankCollarGeo, matGold);
    shankCollar.position.set(sgn * (L.ringOffX * 0.34), -L.shankLen * 0.52, zPos);
    shankCollar.rotation.z = sgn * 0.24;
    host.add(shankCollar);
    shankCollarGeo.dispose();

    const ringCenterX = sgn * L.ringOffX;
    const ringCenterY = -L.shankLen - L.ringRy + 0.012 * S;
    const ringPts = [];
    const ringSegs = 22;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      ringPts.push([ringCenterX + Math.cos(a) * L.ringRx, ringCenterY + Math.sin(a) * L.ringRy, zPos]);
    }
    const ringGeo = makeTaperedTube(ringPts, L.rRingTube, 24, 10, { closed: true, profile: 'round' });
    const ringMesh = markNamedPart(makeMesh(`scissors_ring_${side}`, ringGeo, matGold));
    host.add(ringMesh);
    ringGeo.dispose();

    const cushionPts = [];
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      cushionPts.push([ringCenterX + Math.cos(a) * (L.ringRx - 0.013 * S), ringCenterY + Math.sin(a) * (L.ringRy - 0.013 * S), zPos]);
    }
    const cushionGeo = makeTaperedTube(cushionPts, 0.009 * S, 20, 8, { closed: true, profile: 'round' });
    host.add(makeMesh(`scissors_ring_${side}_insert`, cushionGeo, matRubber));
    cushionGeo.dispose();
  };

  buildBladeHalf('l');
  buildBladeHalf('r');

  if (hasTrayAccessories) {
    const trayFloorY = L.trayTopY - L.trayH * 0.62;
    const gauzeGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.16 * S, 0.008 * S, 2, 2.3);
    const gauzeBot = markNamedPart(makeMesh('tray_gauze_pad_bot', gauzeGeo, matGauze));
    gauzeBot.position.set(-L.trayW * 0.30, trayFloorY + 0.011 * S, 0.02 * S);
    gauzeBot.rotation.y = 0.06;
    const gauzeTop = makeMesh('tray_gauze_pad_top', gauzeGeo, matGauze);
    gauzeTop.position.set(-L.trayW * 0.29, trayFloorY + 0.032 * S, 0.015 * S);
    gauzeTop.rotation.y = -0.08;
    animGroup.add(gauzeBot, gauzeTop);
    gauzeGeo.dispose();

    const clipGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.14 * S, 0.005 * S, 1, 2.6);
    const gauzeClip = makeMesh('tray_gauze_clip', clipGeo, matGold);
    gauzeClip.position.set(-L.trayW * 0.29, trayFloorY + 0.044 * S, 0.015 * S);
    animGroup.add(gauzeClip);
    clipGeo.dispose();

    const vialX = L.trayW * 0.30;
    const vialZ = 0.04 * S;
    const rVial = 0.042 * S;
    const vialH = 0.125 * S;
    const vialProfile = [
      [0, 0], [rVial * 0.92, 0], [rVial, 0.012 * S], [rVial, vialH * 0.72],
      [rVial * 0.56, vialH * 0.84], [rVial * 0.56, vialH], [0, vialH]
    ];
    const vialGeo = makeLatheProfile(vialProfile, 16);
    const vialGlass = markNamedPart(makeMesh('tray_vial_glass', vialGeo, matGlass, false));
    vialGlass.position.set(vialX, trayFloorY, vialZ);
    animGroup.add(vialGlass);
    vialGeo.dispose();

    const fluidProfile = [
      [0, 0.008 * S], [rVial * 0.82, 0.008 * S], [rVial * 0.82, vialH * 0.56], [0, vialH * 0.56]
    ];
    const fluidGeo = makeLatheProfile(fluidProfile, 14);
    const vialFluid = makeMesh('tray_vial_liquid', fluidGeo, matFluid, false);
    vialFluid.position.set(vialX, trayFloorY, vialZ);
    animGroup.add(vialFluid);
    fluidGeo.dispose();

    const capProfile = [
      [0, vialH * 0.96], [rVial * 0.66, vialH * 0.96], [rVial * 0.66, vialH * 1.16], [0, vialH * 1.16]
    ];
    const capGeo = makeLatheProfile(capProfile, 14);
    const vialCap = makeMesh('tray_vial_cap', capGeo, matRubber);
    vialCap.position.set(vialX, trayFloorY, vialZ);
    animGroup.add(vialCap);
    capGeo.dispose();

    const spoolProfile = [
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S], [0.028 * S, 0.012 * S],
      [0.028 * S, 0.044 * S], [0.044 * S, 0.044 * S], [0.044 * S, 0.056 * S], [0, 0.056 * S]
    ];
    const spoolGeo = makeLatheProfile(spoolProfile, 16);
    const sutureSpool = makeMesh('tray_suture_spool', spoolGeo, matSteel);
    sutureSpool.position.set(L.trayW * 0.28, trayFloorY, -0.095 * S);
    animGroup.add(sutureSpool);
    spoolGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.fulcrumY + L.bladeLen + 0.14 * S, L.fulcrumZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.fulcrumY - L.shankLen - L.ringRy, L.fulcrumZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_surgical_scissors_main',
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