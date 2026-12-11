// Asset: iron_cemetery_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m gothic wrought-iron cemetery gate with hinged double leaves, stone piers, and optional lantern archway.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | alignMode: locked | gridSnap: 2.0

export const meta = {
  id: 'iron_cemetery_gate',
  name: 'Iron Cemetery Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'night_lantern'],
  sceneTags: ['cemetery', 'graveyard', 'iron', 'gate', 'gothic', 'fence', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular boundary fence mating socket at x = -1.0m',
    snap_right: 'Right 2m modular boundary fence mating socket at x = +1.0m',
    top_stack: 'Top center of left pillar finial or arch crest for crows, skulls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_crypt',
      options: ['weathered_crypt', 'mossy_granite', 'gilded_mausoleum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 2.8,
      step: 0.2
    },
    picketCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Crypt Gate',
      values: { colorway: 'weathered_crypt', accentColor: '', gateHeight: 2.4, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Pillar Gate',
      values: { colorway: 'weathered_crypt', accentColor: '', gateHeight: 2.0, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Mausoleum Entry',
      values: { colorway: 'gilded_mausoleum', accentColor: '', gateHeight: 2.8, picketCount: 5, hasOverheadArch: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Spectral Midnight Gate',
      values: { colorway: 'weathered_crypt', accentColor: '#00E5FF', gateHeight: 2.6, picketCount: 4, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mossy Open Graveyard Gate',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', gateHeight: 2.4, picketCount: 5, hasOverheadArch: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'iron_cemetery_fence_segment',
    'gothic_stone_gravestone',
    'wrought_iron_street_lantern',
    'mossy_crypt_mausoleum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_crypt', 'mossy_granite', 'gilded_mausoleum'], 'weathered_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 2.0, 2.8, 2.4);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode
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
    weathered_crypt:  { stone: '#6C737E', trim: '#4F5661', iron: '#2F353E', brass: '#B8914A', glow: '#FF9E2C', plaqueBg: '#363C45' },
    mossy_granite:    { stone: '#647268', trim: '#48544B', iron: '#2A3036', brass: '#9E8A52', glow: '#76FF7A', plaqueBg: '#2F3B33' },
    gilded_mausoleum: { stone: '#8B8780', trim: '#635F59', iron: '#252930', brass: '#D4A24C', glow: '#FFAE42', plaqueBg: '#2B2824' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalW = 2.0;
  const pierW = 0.34;
  const pierD = 0.34;
  const pierX = totalW * 0.5 - pierW * 0.5;
  const dadoH = 0.38;
  const capH = 0.14;
  const pierH = gateHeight + 0.14;
  const capTopY = pierH + capH;
  const openW = totalW - pierW * 2;
  const hingeX = openW * 0.5 - 0.02;
  const leafW = hingeX - 0.015;
  const leafBotY = 0.065;
  const leafSideH = gateHeight - 0.28;
  const leafCenterH = gateHeight - 0.04;
  const archCrownY = capTopY + 0.62;
  const lanternTopY = capTopY + 0.56;
  const finialTopY = capTopY + 0.28;

  const L = strictLayout({
    totalW, pierW, pierD, pierX, dadoH, capH, pierH, capTopY,
    openW, hingeX, leafW, leafBotY, leafSideH, leafCenterH,
    archCrownY, lanternTopY, finialTopY,
    picketCount, hasOverheadArch
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.89,
    metalness: 0.02,
    aoYRange: [0, L.capTopY],
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    aoYRange: [0, L.capTopY],
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#A9D6E5',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.55);
    }
  });

  const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, L.dadoH, L.pierD + 0.06, 0.014, 2, 2.5));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH, L.pierD + 0.08, 0.016, 2, 2.5));
  const collarBandGeo = makeRoundedBox(L.pierW - 0.012, 0.06, L.pierD + 0.04, 0.010, 1, 2.6);
  const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.022, 0.006, 1, 2.5);
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.044, 0.044, 0.006, 1, 2.8));

  const pierMeshes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.pierX;

    const pier = markNamedPart(makeMesh(`stone_pier_${tag}`, pierGeo, matStone));
    pier.position.set(px, L.pierH * 0.5, 0);
    animGroup.add(pier);
    pierMeshes.push(pier);

    const dado = makeMesh(`stone_dado_${tag}`, dadoGeo, matStoneTrim);
    dado.position.set(px, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const collar = makeMesh(`stone_collar_${tag}`, collarBandGeo, matStoneTrim);
    collar.position.set(px, L.pierH - 0.08, 0);
    animGroup.add(collar);

    const cap = markNamedPart(makeMesh(`stone_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(px, L.pierH + L.capH * 0.5, 0);
    animGroup.add(cap);

    const stoneReliefs = [
      [px - sgn * 0.04, L.dadoH + 0.36, L.pierD * 0.5 + 0.006],
      [px + sgn * 0.03, L.pierH * 0.58, L.pierD * 0.5 + 0.006],
      [px - sgn * 0.02, L.pierH * 0.44, -(L.pierD * 0.5 + 0.006)],
      [px + sgn * 0.04, L.pierH * 0.78, -(L.pierD * 0.5 + 0.006)]
    ];
    for (let i = 0; i < stoneReliefs.length; i++) {
      const ash = makeMesh(`pier_ashlar_${tag}_${i + 1}`, ashlarGeo, matStoneTrim);
      ash.position.set(stoneReliefs[i][0], stoneReliefs[i][1], stoneReliefs[i][2]);
      animGroup.add(ash);
    }

    for (const [hi, hy] of [[1, L.leafBotY + 0.34], [2, L.leafBotY + L.leafSideH - 0.16]]) {
      const hb = makeMesh(`pier_hinge_bracket_${tag}_${hi}`, hingeBracketGeo, matIron);
      hb.position.set(sgn * (L.openW * 0.5 - 0.012), hy, 0);
      animGroup.add(hb);
    }
  }
  pierGeo.dispose(); dadoGeo.dispose(); capGeo.dispose(); collarBandGeo.dispose(); ashlarGeo.dispose(); hingeBracketGeo.dispose();

  const matPierPlaque = makeCanvasDecal('mat_pier_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6DEC8';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ST. JUDE', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = '24px Georgia, serif';
    ctx2d.fillText('EST. 1884', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('pier_left_plaque', pierMeshes[0], matPierPlaque, [0.22, 0.11], {
    face: '+z',
    offsetUV: [0, 0.18],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openW, 0.044, L.pierD - 0.06, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
  const threshold = markNamedPart(makeMesh('stone_threshold', thresholdGeo, matStoneTrim));
  threshold.position.set(0, 0.022, 0);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  const spearPts = [
    [0, 0.145], [0.022, 0.075], [0.044, 0.055], [0.024, 0.022],
    [0.014, 0], [-0.014, 0], [-0.024, 0.022], [-0.044, 0.055], [-0.022, 0.075]
  ];
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));
  const collarRingGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.022, 8);
  const rivetGeo = new THREE.SphereGeometry(0.009, 6, 6);
  const ringHandleGeo = new THREE.TorusGeometry(0.046, 0.009, 6, 12);
  const hingePinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.075, 8);

  const leafHosts = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn < 0 ? [0, 105] : [-105, 0];
    const previewRotY = sgn < 0 ? openAmount * 1.48 : -openAmount * 1.48;

    const gatePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, 0], {
      role: 'gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, `door_${tag}_open_offset`, { rot: [0, previewRotY, 0] });
    leafHosts[tag] = gateOff;

    const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${tag}`, makeRoundedBox(0.036, L.leafSideH, 0.036, 0.006, 1, 2.6), matIron));
    outerStile.position.set(dir * 0.022, L.leafBotY + L.leafSideH * 0.5, 0);
    gateOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_inner_stile_${tag}`, makeRoundedBox(0.036, L.leafCenterH, 0.036, 0.006, 1, 2.6), matIron));
    innerStile.position.set(dir * (L.leafW - 0.022), L.leafBotY + L.leafCenterH * 0.5, 0);
    gateOff.add(innerStile);

    const railW = L.leafW - 0.028;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.038, 0.044, 0.006, 1, 2.6));
    for (const [ri, ry] of [[1, L.leafBotY + 0.022], [2, L.leafBotY + 0.34], [3, L.leafBotY + L.leafSideH - 0.16]]) {
      const rail = makeMesh(`gate_rail_${tag}_${ri}`, railGeo, matIron);
      rail.position.set(dir * (L.leafW * 0.5), ry, 0);
      gateOff.add(rail);
    }
    railGeo.dispose();

    const archPts = [];
    for (let s = 0; s <= 6; s++) {
      const u = s / 6;
      const ax = dir * (0.022 + u * (L.leafW - 0.044));
      const ay = L.leafBotY + L.leafSideH + (L.leafCenterH - L.leafSideH) * Math.pow(u, 0.78);
      archPts.push([ax, ay, 0]);
    }
    const topArchGeo = makeTaperedTube(archPts, 0.021, 12, 8, { profile: 'rect', capEnds: true });
    const topArch = makeMesh(`gate_top_arch_${tag}`, topArchGeo, matIron);
    gateOff.add(topArch);
    topArchGeo.dispose();

    const kickGeo = makeRecessedPanel(L.leafW - 0.072, 0.28, 0.030, 0.034, 0.009, 0.005);
    const kick = markNamedPart(makeMesh(`gate_kickplate_${tag}`, kickGeo, matIron));
    kick.position.set(dir * (L.leafW * 0.5), L.leafBotY + 0.182, 0);
    gateOff.add(kick);
    kickGeo.dispose();

    const backKickTrim = makeMesh(`gate_kick_back_${tag}`, makeRoundedBox(L.leafW - 0.12, 0.20, 0.012, 0.004, 1, 2.6), matIron);
    backKickTrim.position.set(dir * (L.leafW * 0.5), L.leafBotY + 0.182, -0.016);
    gateOff.add(backKickTrim);

    for (const rx of [0.09, L.leafW - 0.09]) {
      for (const rz of [-0.020, 0.020]) {
        const riv = makeMesh(`gate_rivet_${tag}_${rx > 0.2 ? 'in' : 'out'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(dir * rx, L.leafBotY + 0.34, rz);
        gateOff.add(riv);
      }
    }

    for (let i = 0; i < L.picketCount; i++) {
      const u = (i + 1) / (L.picketCount + 1);
      const px = dir * (0.044 + u * (L.leafW - 0.088));
      const picketTopY = L.leafBotY + L.leafSideH + (L.leafCenterH - L.leafSideH) * Math.pow(u, 0.78) + 0.085;
      const picketBotY = L.leafBotY + 0.34;
      const picketH = picketTopY - picketBotY;

      const picket = makeMesh(`gate_picket_${tag}_${i + 1}`, makeRoundedBox(0.020, picketH, 0.020, 0.004, 1, 2.6), matIron);
      picket.position.set(px, picketBotY + picketH * 0.5, 0);
      gateOff.add(picket);

      const collar = makeMesh(`gate_picket_collar_${tag}_${i + 1}`, collarRingGeo, matBrass);
      collar.position.set(px, picketTopY - 0.006, 0);
      gateOff.add(collar);

      const spear = makeMesh(`gate_spear_${tag}_${i + 1}`, spearGeo, matIron);
      spear.position.set(px, picketTopY, 0);
      gateOff.add(spear);
    }

    const scrollMidY = L.leafBotY + 0.34 + (L.leafSideH - 0.50) * 0.5;
    const scrollPts = [
      [dir * 0.06, scrollMidY - 0.16, 0],
      [dir * (L.leafW * 0.32), scrollMidY - 0.20, 0],
      [dir * (L.leafW * 0.50), scrollMidY, 0],
      [dir * (L.leafW * 0.68), scrollMidY + 0.20, 0],
      [dir * (L.leafW - 0.06), scrollMidY + 0.16, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.011, 14, 6, { capEnds: true });
    const scrollMesh = makeMesh(`gate_scroll_${tag}`, scrollGeo, matIron);
    gateOff.add(scrollMesh);
    scrollGeo.dispose();

    for (const [hi, hy] of [[1, L.leafBotY + 0.34], [2, L.leafBotY + L.leafSideH - 0.16]]) {
      const pin = makeMesh(`gate_hinge_pin_${tag}_${hi}`, hingePinGeo, matBrass);
      pin.position.set(0, hy, 0);
      gateOff.add(pin);
    }

    for (const rz of [-1, 1]) {
      const handle = makeMesh(`gate_ring_${tag}_${rz > 0 ? 'f' : 'b'}`, ringHandleGeo, matBrass);
      handle.position.set(dir * (L.leafW - 0.088), L.leafBotY + 0.92, rz * 0.028);
      gateOff.add(handle);
    }

    if (tag === 'r') {
      const lockBox = makeMesh('gate_lock_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.13, 0.052, 0.008, 1, 2.8)), matBrass);
      lockBox.position.set(dir * (L.leafW - 0.018), L.leafBotY + 0.92, 0);
      gateOff.add(lockBox);

      const keyhole = makeMesh('gate_lock_rune', makeFaceted(new THREE.OctahedronGeometry(0.018, 0)), matGlow, false);
      keyhole.position.set(dir * (L.leafW - 0.018), L.leafBotY + 0.92, 0.028);
      gateOff.add(keyhole);
    }
  }
  spearGeo.dispose(); collarRingGeo.dispose(); rivetGeo.dispose(); ringHandleGeo.dispose(); hingePinGeo.dispose();

  if (L.hasOverheadArch) {
    const outerArchPts = [];
    const innerArchPts = [];
    const archSpanX = L.pierX - 0.04;
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const theta = Math.PI * (1 - u);
      const ax = Math.cos(theta) * archSpanX;
      const lift = Math.pow(Math.sin(theta), 0.85);
      outerArchPts.push([ax, L.pierH - 0.02 + lift * (L.archCrownY - L.pierH + 0.02), 0]);
      innerArchPts.push([ax * 0.92, L.pierH - 0.12 + lift * (L.archCrownY - L.pierH - 0.04), 0]);
    }
    const outerArchGeo = makeTaperedTube(outerArchPts, 0.024, 24, 8, { profile: 'rect', capEnds: true });
    const innerArchGeo = makeTaperedTube(innerArchPts, 0.018, 24, 8, { profile: 'rect', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('overhead_arch_outer', outerArchGeo, matIron)));
    animGroup.add(makeMesh('overhead_arch_inner', innerArchGeo, matIron));
    outerArchGeo.dispose(); innerArchGeo.dispose();

    for (let i = 2; i <= 14; i += 2) {
      if (i === 8) continue;
      makeStrutBetween(`arch_spoke_${i}`, innerArchPts[i], outerArchPts[i], 0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    const crestPts = [
      [-0.24, 0.10], [0.24, 0.10], [0.21, -0.06], [0, -0.15], [-0.21, -0.06]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.032, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }));
    const crestMesh = markNamedPart(makeMesh('arch_crest_shield', crestGeo, matIron));
    crestMesh.position.set(0, L.archCrownY - 0.08, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('R.I.P.', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
    mountSurfaceDecal('arch_crest_decal', crestMesh, matCrestDecal, [0.34, 0.14], {
      face: '+z',
      offsetUV: [0, 0.01],
      surfaceOffset: 0.005,
      parent: animGroup
    });

    const crossVert = makeMesh('arch_cross_vert', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.24, 0.026, 0.005, 1, 2.6)), matBrass);
    crossVert.position.set(0, L.archCrownY + 0.12, 0);
    const crossHoriz = makeMesh('arch_cross_horiz', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.030, 0.026, 0.005, 1, 2.6)), matBrass);
    crossHoriz.position.set(0, L.archCrownY + 0.15, 0);
    animGroup.add(crossVert, crossHoriz);

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.06, 0.16, 0.008, 1, 2.6));
    const lanternGlassGeo = makeRoundedBox(0.13, 0.22, 0.13, 0.008, 1, 2.4);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.145, 0.16, 4)));
    const lanternTipGeo = new THREE.SphereGeometry(0.022, 8, 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const lx = sgn * L.pierX;
      const ly = L.capTopY;

      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
      lBase.position.set(lx, ly + 0.03, 0);
      animGroup.add(lBase);

      const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lx, ly + 0.17, 0);
      animGroup.add(lGlass);

      const lCore = markNamedPart(makeMesh(`lantern_flame_${tag}`, lanternCoreGeo, matGlow, false));
      lCore.position.set(lx, ly + 0.16, 0);
      animGroup.add(lCore);

      for (const sx of [-0.072, 0.072]) {
        for (const sz of [-0.072, 0.072]) {
          makeStrutBetween(
            `lantern_rib_${tag}_${sx > 0 ? 'p' : 'n'}_${sz > 0 ? 'f' : 'b'}`,
            [lx + sx, ly + 0.05, sz],
            [lx + sx * 1.08, ly + 0.29, sz * 1.08],
            0.009,
            matIron,
            { embed: 0.010, radialSeg: 6, parent: animGroup }
          );
        }
      }

      const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, lanternRoofGeo, matIron));
      lRoof.rotation.y = Math.PI * 0.25;
      lRoof.position.set(lx, ly + 0.36, 0);
      animGroup.add(lRoof);

      const lTip = makeMesh(`lantern_finial_${tag}`, lanternTipGeo, matBrass);
      lTip.position.set(lx, ly + 0.45, 0);
      animGroup.add(lTip);
    }
    lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose(); lanternRoofGeo.dispose(); lanternTipGeo.dispose();
  } else {
    const finialBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.07, 0.22, 0.010, 1, 2.5));
    const finialPyrGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.145, 0.21, 4)));
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const fx = sgn * L.pierX;
      const fBase = makeMesh(`pier_finial_base_${tag}`, finialBaseGeo, matStoneTrim);
      fBase.position.set(fx, L.capTopY + 0.035, 0);
      const fPyr = markNamedPart(makeMesh(`pier_finial_cap_${tag}`, finialPyrGeo, matStone));
      fPyr.rotation.y = Math.PI * 0.25;
      fPyr.position.set(fx, L.capTopY + 0.175, 0);
      animGroup.add(fBase, fPyr);
    }
    finialBaseGeo.dispose(); finialPyrGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [L.hasOverheadArch ? 0 : -L.pierX, L.hasOverheadArch ? L.archCrownY + 0.24 : L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pierMeshes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(leafHosts.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafHosts.l, layer: 'architecture' });
  addAutoCollider(leafHosts.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafHosts.r, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}