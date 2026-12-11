// Asset: side_bumper | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Spring-loaded arcade side bumper with recessed rear service bay, helical recoil coils, chevron bounce pad, and optional beacon guard rail.
// Rig: hinge_mechanism (prismatic_slide bumper_pad_pivot along +Z with zeroed rest pose).

export const meta = {
  id: 'side_bumper',
  name: 'Side Bumper',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_obstacle', 'bounce_bumper', 'customizable_colorway'],
  sceneTags: ['minigame', 'arcade', 'bumper', 'obstacle', 'party', 'bounce', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mounting deck on the bumper housing for bonus beacons, flags, or small props',
    slot_1: 'Front impact cushion center for bounce spark or shockwave VFX',
    slot_2: 'Rear power conduit port for arena cable or energy status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'cyber_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bumperWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasTopGuardRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Bumper',
      values: { colorway: 'arcade_coral', accentColor: '', bumperWidth: 1.20, hasTopGuardRail: true, recoilAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arena Bumper',
      values: { colorway: 'hazard_amber', accentColor: '', bumperWidth: 0.85, hasTopGuardRail: false, recoilAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Mega Bumper',
      values: { colorway: 'cyber_cobalt', accentColor: '', bumperWidth: 1.65, hasTopGuardRail: true, recoilAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Bumper',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', bumperWidth: 1.30, hasTopGuardRail: true, recoilAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Hazard Bumper',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bumperWidth: 1.45, hasTopGuardRail: false, recoilAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'spring_bounce_pad',
    'checkered_finish_arch',
    'inflatable_pendulum_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'cyber_cobalt', 'hazard_amber'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bumperWidth = clamp(options.bumperWidth, 0.85, 1.65, 1.20);
  const hasTopGuardRail = options.hasTopGuardRail !== undefined ? Boolean(options.hasTopGuardRail) : true;
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bumperWidth, hasTopGuardRail, recoilAmount, nightMode, scale: scaleVal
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
    arcade_coral: { pad: '#E84A5F', housing: '#364152', base: '#252B34', trim: '#D8A64A', chrome: '#C2CDD8', glow: '#FF9E2C' },
    cyber_cobalt: { pad: '#2F7CF6', housing: '#283448', base: '#1F2633', trim: '#B8C4D0', chrome: '#CAD6E2', glow: '#00E5FF' },
    hazard_amber: { pad: '#F2A51A', housing: '#3C3A36', base: '#282725', trim: '#D4A24C', chrome: '#BCC6D0', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = bumperWidth * S;
  const baseH = 0.11 * S;
  const baseD = 0.48 * S;
  const housingW = bumperWidth * 0.88 * S;
  const housingH = 0.44 * S;
  const housingD = 0.28 * S;
  const housingY = baseH + housingH * 0.5 - 0.012 * S;
  const housingZ = -0.07 * S;
  const topDeckY = housingY + housingH * 0.5;
  const padW = bumperWidth * 0.96 * S;
  const padH = 0.34 * S;
  const padD = 0.16 * S;
  const padY = baseH + housingH * 0.48;
  const padRestZ = housingZ + housingD * 0.5 + 0.105 * S + padD * 0.5;
  const strokeMax = 0.12 * S;
  const recoilShiftZ = recoilAmount * strokeMax;
  const pistonX = housingW * 0.30;
  const rPiston = 0.028 * S;
  const rCoil = 0.044 * S;
  const rRivet = 0.013 * S;
  const rBeacon = 0.044 * S;
  const railH = 0.135 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, housingW, housingH, housingD, housingY, housingZ,
    topDeckY, padW, padH, padD, padY, padRestZ, strokeMax, recoilShiftZ,
    pistonX, rPiston, rCoil, rRivet, rBeacon, railH, smoothness
  });

  const matPad = makeMat('mat_bumper_pad', 'primary_surface', {
    color: pal.pad, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_bumper_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.62, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matBase = makeMat('mat_bumper_base', 'stone_mineral', {
    color: pal.base, roughness: 0.84, metalness: 0.08, microTexture: true, microKind: 'knurled_grip'
  });
  const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_bumper_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_bumper_glass', 'glass_clear', {
    color: '#B8EAFF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50, depthWrite: false
  });
  const matGlow = makeMat('mat_bumper_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bumper_pad) matByName.mat_bumper_pad.color.set(p.pad);
    if (matByName.mat_bumper_housing) matByName.mat_bumper_housing.color.set(p.housing);
    if (matByName.mat_bumper_base) matByName.mat_bumper_base.color.set(p.base);
    if (matByName.mat_bumper_trim) matByName.mat_bumper_trim.color.set(p.trim);
    if (matByName.mat_bumper_chrome) matByName.mat_bumper_chrome.color.set(p.chrome);
    if (matByName.mat_bumper_glow) {
      matByName.mat_bumper_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bumper_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bumper_glow, gHex, 1.45);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smoothness, 0.94));
  const baseMesh = markNamedPart(makeMesh('bumper_base_plinth', baseGeo, matBase));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.095 * S, 0.010 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lug = makeMesh(`bumper_anchor_lug_${tag}`, lugGeo, matHousing);
      lug.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0.021 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(lug);

      const bolt = makeMesh(`bumper_anchor_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.012 * S), 0.048 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.034 * S, 2, L.smoothness, 0.95));
  const housingMesh = markNamedPart(makeMesh('bumper_housing_body', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.housingW * 0.66, L.housingH * 0.58, 0.052 * S, 0.032 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('bumper_rear_panel', rearPanelGeo, matBase));
  rearPanel.position.set(0, L.housingY - 0.01 * S, L.housingZ - L.housingD * 0.5 - 0.012 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const cheekPts = [
    [-L.housingD * 0.44, -L.housingH * 0.42],
    [L.housingD * 0.44, -L.housingH * 0.42],
    [L.housingD * 0.36, L.housingH * 0.38],
    [-L.housingD * 0.36, L.housingH * 0.38]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`bumper_side_cheek_${side}`, cheekGeo, matTrim);
    cheek.position.set(sx * (L.housingW * 0.5 + 0.006 * S), L.housingY, L.housingZ);
    animGroup.add(cheek);

    for (const [ri, rz] of [[1, -0.055 * S], [2, 0.055 * S]]) {
      const rv = makeMesh(`bumper_cheek_rivet_${side}_${ri}`, rivetGeo, matChrome);
      rv.position.set(sx * (L.housingW * 0.5 + 0.024 * S), L.housingY + 0.075 * S, L.housingZ + rz);
      animGroup.add(rv);
    }

    makeStrutBetween(
      `bumper_rear_brace_${side}`,
      [sx * (L.housingW * 0.40), L.housingY + L.housingH * 0.30, L.housingZ - L.housingD * 0.44],
      [sx * (L.baseW * 0.42), L.baseH * 0.78, -L.baseD * 0.42],
      [0.022 * S, 0.028 * S],
      matChrome,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }
  cheekGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.068 * S, 0.014 * S, 1, 2.4));
  const conduitBox = markNamedPart(makeMesh('bumper_rear_conduit', conduitGeo, matTrim));
  conduitBox.position.set(L.housingW * 0.34, L.baseH + 0.095 * S, L.housingZ - L.housingD * 0.5 - 0.022 * S);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  const sleeveProfile = [
    [0, -0.05 * S],
    [L.rPiston * 1.48, -0.05 * S],
    [L.rPiston * 1.56, 0.02 * S],
    [L.rPiston * 1.38, 0.075 * S],
    [L.rPiston * 1.24, 0.088 * S],
    [0, 0.088 * S]
  ];
  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile(sleeveProfile, 16));
  for (const sx of [-1, 1]) {
    const sleeve = makeMesh(`bumper_piston_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matChrome);
    sleeve.rotation.x = Math.PI / 2;
    sleeve.position.set(sx * L.pistonX, L.padY, L.housingZ + L.housingD * 0.5);
    animGroup.add(sleeve);
  }
  sleeveGeo.dispose();

  const bumperPadPivot = markNamedPart(mountPivotAtLocal('bumper_pad_pivot', animGroup, [0, L.padY, L.padRestZ], {
    role: 'bumper_recoil',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-0.05 * S, L.strokeMax] },
    defaultOpenRatio: recoilAmount
  }));
  const bumperPadOffset = makeOffsetGroup(bumperPadPivot, 'bumper_pad_offset', { rot: [0, 0, 0], pos: [0, 0, L.recoilShiftZ] });

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.050 * S, 2, 2.25));
  const padMesh = markNamedPart(makeMesh('bumper_pad_core', padGeo, matPad));
  bumperPadOffset.add(padMesh);
  padGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.86, 0.036 * S, 0.026 * S, 0.010 * S, 1, 2.4));
  for (const [rTag, ry] of [['top', L.padH * 0.34], ['bot', -L.padH * 0.34]]) {
    const rib = makeMesh(`bumper_pad_rib_${rTag}`, ribGeo, matHousing);
    rib.position.set(0, ry, L.padD * 0.5 - 0.002 * S);
    bumperPadOffset.add(rib);
  }
  ribGeo.dispose();

  const glowBarGeo = makeRoundedBox(L.padW * 0.70, 0.044 * S, 0.022 * S, 0.010 * S, 1, 2.4);
  const glowBar = markNamedPart(makeMesh('bumper_pad_glow_strip', glowBarGeo, matGlow, false));
  glowBar.position.set(0, 0, L.padD * 0.5 + 0.006 * S);
  bumperPadOffset.add(glowBar);
  glowBarGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.padH * 0.92, L.padD * 1.08, 0.022 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`bumper_pad_endcap_${side}`, endcapGeo, matHousing);
    cap.position.set(sx * (L.padW * 0.5 - 0.020 * S), 0, -0.004 * S);
    bumperPadOffset.add(cap);

    for (const [ri, ry] of [[1, L.padH * 0.24], [2, -L.padH * 0.24]]) {
      const rv = makeMesh(`bumper_endcap_rivet_${side}_${ri}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.padW * 0.5 + 0.016 * S), ry, 0.018 * S);
      bumperPadOffset.add(rv);
    }
  }
  endcapGeo.dispose();
  rivetGeo.dispose();

  const rodLen = 0.25 * S;
  const rodProfile = [
    [0, -rodLen],
    [L.rPiston, -rodLen],
    [L.rPiston, 0.02 * S],
    [L.rPiston * 1.35, 0.02 * S],
    [L.rPiston * 1.35, 0.04 * S],
    [0, 0.04 * S]
  ];
  const rodGeo = makeLatheProfile(rodProfile, 14);
  const coilPts = [];
  const coilSamples = 28;
  const coilTurns = 4.25;
  const coilSpanZ = 0.115 * S;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * Math.PI * 2 * coilTurns;
    coilPts.push([Math.cos(ang) * L.rCoil, Math.sin(ang) * L.rCoil, -L.padD * 0.45 - t * coilSpanZ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0095 * S, 36, 7, { profile: 'round' });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rod = makeMesh(`bumper_piston_rod_${side}`, rodGeo, matChrome);
    rod.rotation.x = Math.PI / 2;
    rod.position.set(sx * L.pistonX, 0, -L.padD * 0.44);
    bumperPadOffset.add(rod);

    const coil = makeMesh(`bumper_spring_coil_${side}`, coilGeo, matTrim);
    coil.position.set(sx * L.pistonX, 0, 0);
    bumperPadOffset.add(coil);
  }
  rodGeo.dispose();
  coilGeo.dispose();

  const matChevronDecal = makeCanvasDecal('mat_bumper_chevron_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.92)';
    const step = 48;
    for (let x = -step; x < w + step; x += step * 1.6) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 48, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('bumper_front_chevron_decal', padMesh, matChevronDecal, [L.padW * 0.78, L.padH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bumperPadOffset
  });

  const matTopDecal = makeCanvasDecal('mat_bumper_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE ZONE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('bumper_top_deck_decal', housingMesh, matTopDecal, [L.housingW * 0.44, L.housingD * 0.54], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasTopGuardRail) {
    const railHalfW = L.housingW * 0.34;
    const railPts = [
      [-railHalfW, L.topDeckY - 0.018 * S, L.housingZ],
      [-railHalfW, L.topDeckY + L.railH * 0.85, L.housingZ],
      [-railHalfW * 0.72, L.topDeckY + L.railH, L.housingZ],
      [railHalfW * 0.72, L.topDeckY + L.railH, L.housingZ],
      [railHalfW, L.topDeckY + L.railH * 0.85, L.housingZ],
      [railHalfW, L.topDeckY - 0.018 * S, L.housingZ]
    ];
    const railGeo = makeTaperedTube(railPts, 0.018 * S, 24, 10, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh('bumper_top_guard_rail', railGeo, matChrome));
    animGroup.add(railMesh);
    railGeo.dispose();

    const collarProfile = [
      [0, -0.01 * S],
      [L.rBeacon * 1.15, -0.01 * S],
      [L.rBeacon * 1.15, 0.022 * S],
      [L.rBeacon * 0.92, 0.032 * S],
      [0, 0.032 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 14);
    const coreGeo = new THREE.SphereGeometry(L.rBeacon * 0.56, 12, 8);
    const domeGeo = new THREE.SphereGeometry(L.rBeacon * 0.90, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.housingW * 0.41);
      const collar = makeMesh(`bumper_beacon_collar_${side}`, collarGeo, matTrim);
      collar.position.set(bx, L.topDeckY, L.housingZ);
      animGroup.add(collar);

      const core = makeMesh(`bumper_beacon_core_${side}`, coreGeo, matGlow, false);
      core.position.set(bx, L.topDeckY + 0.046 * S, L.housingZ);
      animGroup.add(core);

      const dome = makeMesh(`bumper_beacon_dome_${side}`, domeGeo, matGlass, false);
      dome.position.set(bx, L.topDeckY + 0.028 * S, L.housingZ);
      animGroup.add(dome);
    }
    collarGeo.dispose();
    coreGeo.dispose();
    domeGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`bumper_deck_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
      cap.position.set(sx * (L.housingW * 0.36), L.topDeckY + 0.006 * S, L.housingZ);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topDeckY + (hasTopGuardRail ? L.railH + 0.018 * S : 0.014 * S), L.housingZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', bumperPadOffset, [0, 0, L.padD * 0.5 + 0.020 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.housingW * 0.34, L.baseH + 0.095 * S, L.housingZ - L.housingD * 0.5 - 0.058 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([baseMesh, housingMesh], {
    name: 'col_bumper_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(padMesh, {
    name: 'col_bumper_pad',
    type: 'box',
    parentNode: bumperPadOffset,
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