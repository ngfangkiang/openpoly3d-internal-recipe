// Asset: foam_corner_bass_trap | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Sculpted 90-degree modular studio corner bass trap with ribbed acoustic wedges,
// isolation plinth, rear French-cleat wall hardware, and localized night LED accent.

export const meta = {
  id: 'foam_corner_bass_trap',
  name: 'Foam Corner Bass Trap',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'corner_acoustic_treatment', 'modular_stackable', 'customizable_colorway'],
  sceneTags: ['studio', 'acoustic', 'bass_trap', 'foam', 'creator_studio', 'audio', 'corner', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bass trap crown cap for stacking modular traps or compact studio lights',
    wall_mount: 'Rear 90-degree corner apex anchor for aligning flush into room corners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_studio',
      options: ['charcoal_studio', 'burgundy_booth', 'cobalt_broadcast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.80,
      step: 0.10
    },
    stackTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasCornerPlinthAndLed: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Charcoal Studio Trap',
      values: { colorway: 'charcoal_studio', accentColor: '', trapHeight: 1.20, stackTiers: 3, hasCornerPlinthAndLed: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk-Corner Trap',
      values: { colorway: 'cobalt_broadcast', accentColor: '', trapHeight: 0.80, stackTiers: 2, hasCornerPlinthAndLed: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Height Burgundy Stack',
      values: { colorway: 'burgundy_booth', accentColor: '', trapHeight: 1.80, stackTiers: 5, hasCornerPlinthAndLed: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Broadcast Corner',
      values: { colorway: 'charcoal_studio', accentColor: '#00E5FF', trapHeight: 1.30, stackTiers: 4, hasCornerPlinthAndLed: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frameless Foam Column',
      values: { colorway: 'cobalt_broadcast', accentColor: '#FF9E2C', trapHeight: 1.50, stackTiers: 4, hasCornerPlinthAndLed: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'acoustic_wedge_wall_panel',
    'studio_monitor_stand',
    'broadcast_boom_mic_arm',
    'portable_vocal_isolation_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_studio', 'burgundy_booth', 'cobalt_broadcast'], 'charcoal_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapHeight = clamp(options.trapHeight, 0.80, 1.80, 1.20);
  const stackTiers = clampInt(options.stackTiers, 2, 5, 3);
  const hasCornerPlinthAndLed = options.hasCornerPlinthAndLed !== undefined ? Boolean(options.hasCornerPlinthAndLed) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapHeight, stackTiers, hasCornerPlinthAndLed, nightMode, scale: S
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
    charcoal_studio:  { foam: '#383D46', rib: '#4B525E', rubber: '#262A31', metal: '#98A4B2', brass: '#D4A24C', glow: '#00E5FF' },
    burgundy_booth:   { foam: '#6E2B37', rib: '#8C3B49', rubber: '#2B2327', metal: '#B4BCC6', brass: '#DFAD52', glow: '#FF9E2C' },
    cobalt_broadcast: { foam: '#2A436B', rib: '#395A8C', rubber: '#222833', metal: '#A8B6C6', brass: '#D4A24C', glow: '#40E0FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = 0.28 * S;
  const frontHalfW = 0.205 * S;
  const rearApexZ = -0.22 * S;
  const sideZ = 0.06 * S;
  const frontZ = 0.14 * S;
  const footH = hasCornerPlinthAndLed ? 0.036 * S : 0.016 * S;
  const plinthH = hasCornerPlinthAndLed ? 0.064 * S : 0.022 * S;
  const topCapH = 0.034 * S;
  const totalH = trapHeight * S;
  const gasketH = 0.014 * S;
  const stackSpanH = Math.max(0.45 * S, totalH - footH - plinthH - topCapH);
  const tierH = (stackSpanH - gasketH * (stackTiers - 1)) / stackTiers;
  const stackBaseY = footH + plinthH;
  const topCapY = stackBaseY + stackSpanH;
  const topCapTopY = topCapY + topCapH;
  const plinthExpand = hasCornerPlinthAndLed ? 0.018 * S : 0.008 * S;

  const L = strictLayout({
    S, halfW, frontHalfW, rearApexZ, sideZ, frontZ,
    footH, plinthH, topCapH, totalH, gasketH,
    stackSpanH, tierH, stackBaseY, topCapY, topCapTopY,
    plinthExpand, stackTiers, hasCornerPlinthAndLed
  });

  const makeCornerPoly = (exp = 0) => [
    [0, -(L.rearApexZ - exp * 1.35)],
    [L.halfW + exp, -(L.sideZ + exp * 0.25)],
    [L.frontHalfW + exp * 0.85, -(L.frontZ + exp)],
    [-(L.frontHalfW + exp * 0.85), -(L.frontZ + exp)],
    [-(L.halfW + exp), -(L.sideZ + exp * 0.25)]
  ];

  const matFoam = makeMat('mat_trap_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matFoamRib = makeMat('mat_trap_rib', 'cloth_accent', {
    color: pal.rib, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matRubber = makeMat('mat_trap_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_trap_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_trap_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trap_foam) matByName.mat_trap_foam.color.set(p.foam);
    if (matByName.mat_trap_rib) matByName.mat_trap_rib.color.set(p.rib);
    if (matByName.mat_trap_rubber) matByName.mat_trap_rubber.color.set(p.rubber);
    if (matByName.mat_trap_metal) matByName.mat_trap_metal.color.set(p.metal);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_led) {
      matByName.mat_trap_led.color.set(gHex);
      setDayEmissive(matByName.mat_trap_led, gHex, 0.16);
      setNightEmissive(matByName.mat_trap_led, gHex, 1.45);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  // 1. Isolation Feet & Corner Base Plinth
  const footCoords = [
    ['rear', 0, L.rearApexZ + 0.068 * S],
    ['fl', -L.frontHalfW + 0.045 * S, L.frontZ - 0.045 * S],
    ['fr',  L.frontHalfW - 0.045 * S, L.frontZ - 0.045 * S]
  ];
  const rFootPad = 0.028 * S;
  const footGeo = L.hasCornerPlinthAndLed
    ? makeLatheProfile([
        [0, 0], [rFootPad, 0], [rFootPad, 0.009 * S],
        [0.011 * S, 0.012 * S], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
      ], 12)
    : makeLatheProfile([
        [0, 0], [rFootPad * 0.9, 0], [rFootPad * 0.82, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
      ], 10);

  for (const [fTag, fx, fz] of footCoords) {
    const footMesh = markNamedPart(makeMesh(`trap_foot_${fTag}`, footGeo, L.hasCornerPlinthAndLed ? matBrass : matRubber));
    footMesh.position.set(fx, 0, fz);
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCornerPoly(L.plinthExpand),
    L.plinthH,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, bevelHighlight: 0.08 }
  ));
  const plinthMesh = markNamedPart(makeMesh('trap_base_plinth', plinthGeo, L.hasCornerPlinthAndLed ? matMetal : matRubber));
  plinthMesh.rotation.x = -Math.PI * 0.5;
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Stacked Modular Acoustic Foam Tiers, Decoupling Gaskets & Ribbed Wedges
  const tierGeo = makeBeveledExtrude(
    makeCornerPoly(0),
    L.tierH - 0.004 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  );
  const gasketGeo = makeBeveledExtrude(
    makeCornerPoly(-0.008 * S),
    L.gasketH + 0.006 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );

  const ribsPerTier = 3;
  const ribPitchY = (L.tierH - 0.032 * S) / ribsPerTier;
  const ribHalfH = ribPitchY * 0.38;
  const ribDepth = 0.034 * S;
  const ribSpanW = (L.frontHalfW * 2) - (L.hasCornerPlinthAndLed ? 0.044 * S : 0.022 * S);
  const ribGeo = makeBeveledExtrude(
    [
      [-0.012 * S, -ribHalfH],
      [ribDepth, -ribHalfH * 0.22],
      [ribDepth,  ribHalfH * 0.22],
      [-0.012 * S,  ribHalfH]
    ],
    ribSpanW,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  );

  for (let i = 0; i < L.stackTiers; i++) {
    const tierCenterY = L.stackBaseY + i * (L.tierH + L.gasketH) + L.tierH * 0.5;
    const tierMesh = markNamedPart(makeMesh(`trap_foam_tier_${i + 1}`, tierGeo, matFoam));
    tierMesh.rotation.x = -Math.PI * 0.5;
    tierMesh.position.set(0, tierCenterY, 0);
    animGroup.add(tierMesh);

    for (let r = 0; r < ribsPerTier; r++) {
      const ry = tierCenterY + (r - (ribsPerTier - 1) * 0.5) * ribPitchY;
      const ribMat = (i + r) % 2 === 0 ? matFoamRib : matFoam;
      const ribMesh = makeMesh(`trap_wedge_rib_${i + 1}_${r + 1}`, ribGeo, ribMat);
      ribMesh.position.set(0, ry, L.frontZ);
      animGroup.add(ribMesh);
    }

    if (i < L.stackTiers - 1) {
      const gasketY = L.stackBaseY + (i + 1) * L.tierH + i * L.gasketH + L.gasketH * 0.5;
      const gasketMesh = makeMesh(`trap_gasket_${i + 1}`, gasketGeo, matRubber);
      gasketMesh.rotation.x = -Math.PI * 0.5;
      gasketMesh.position.set(0, gasketY, 0);
      animGroup.add(gasketMesh);
    }
  }
  tierGeo.dispose();
  gasketGeo.dispose();
  ribGeo.dispose();

  // 3. Side Acoustic Cheek Trim Rails & Optional Vertical LED Diffuser Channels
  const cheekCenterX = (L.halfW + L.frontHalfW) * 0.5;
  const cheekCenterZ = (L.sideZ + L.frontZ) * 0.5;
  const cheekAngleY = Math.atan2(L.halfW - L.frontHalfW, L.frontZ - L.sideZ);
  const railH = L.stackSpanH - 0.012 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, railH, 0.018 * S, 0.005 * S, 2, smoothVal));
  const ledGeo = makeRoundedBox(0.010 * S, railH - 0.04 * S, 0.010 * S, 0.003 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const cheekRail = markNamedPart(makeMesh(`trap_cheek_rail_${tag}`, railGeo, L.hasCornerPlinthAndLed ? matMetal : matRubber));
    cheekRail.position.set(sgn * (cheekCenterX + 0.004 * S), L.stackBaseY + L.stackSpanH * 0.5, cheekCenterZ + 0.004 * S);
    cheekRail.rotation.y = sgn * cheekAngleY;
    animGroup.add(cheekRail);

    if (L.hasCornerPlinthAndLed) {
      const ledStrip = markNamedPart(makeMesh(`trap_led_strip_${tag}`, ledGeo, matGlow, false));
      ledStrip.position.set(sgn * (L.frontHalfW + 0.002 * S), L.stackBaseY + L.stackSpanH * 0.5, L.frontZ + 0.003 * S);
      ledStrip.rotation.y = sgn * 0.42;
      animGroup.add(ledStrip);
    }
  }
  railGeo.dispose();
  ledGeo.dispose();

  // 4. Top Acoustic Crown Cap & Resonator Port (Top-Down Detail)
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCornerPoly(0.010 * S),
    L.topCapH,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, bevelHighlight: 0.08 }
  ));
  const topCap = markNamedPart(makeMesh('trap_top_cap', capGeo, L.hasCornerPlinthAndLed ? matMetal : matRubber));
  topCap.rotation.x = -Math.PI * 0.5;
  topCap.position.set(0, L.topCapY + L.topCapH * 0.5, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  const rPortOuter = 0.072 * S;
  const portRingGeo = makeLatheProfile([
    [0.036 * S, 0], [rPortOuter, 0], [rPortOuter, 0.010 * S],
    [0.044 * S, 0.014 * S], [0.036 * S, 0.008 * S], [0.036 * S, 0]
  ], 18);
  const portRing = markNamedPart(makeMesh('trap_top_resonator_ring', portRingGeo, matRubber));
  portRing.position.set(0, L.topCapTopY - 0.002 * S, 0.005 * S);
  const portStudGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.012 * S], [0, 0.014 * S]
  ], 12);
  const portStud = makeMesh('trap_top_resonator_stud', portStudGeo, matBrass);
  portStud.position.set(0, L.topCapTopY - 0.002 * S, 0.005 * S);
  animGroup.add(portRing, portStud);
  portRingGeo.dispose();
  portStudGeo.dispose();

  // 5. Rear 90-Degree Wall-Mount French Cleats & Studio Cable Clips (Back 3/4 Polish)
  const rearWallMidX = L.halfW * 0.5;
  const rearWallMidZ = (L.rearApexZ + L.sideZ) * 0.5;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const clipGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const cleatHeights = [L.stackBaseY + L.stackSpanH * 0.24, L.stackBaseY + L.stackSpanH * 0.76];

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'r' : 'l';
    const wallRotY = sgn * (Math.PI * 0.25);
    const nOutX = sgn * Math.SQRT1_2;
    const nOutZ = -Math.SQRT1_2;

    for (const [cIdx, cy] of cleatHeights.entries()) {
      const cleat = markNamedPart(makeMesh(`trap_rear_cleat_${sideTag}_${cIdx + 1}`, cleatGeo, matMetal));
      cleat.position.set(sgn * rearWallMidX + nOutX * 0.004 * S, cy, rearWallMidZ + nOutZ * 0.004 * S);
      cleat.rotation.y = wallRotY;
      animGroup.add(cleat);
    }

    const cableClip = makeMesh(`trap_rear_cable_clip_${sideTag}`, clipGeo, matRubber);
    cableClip.position.set(sgn * (rearWallMidX * 0.45) + nOutX * 0.006 * S, L.stackBaseY + L.stackSpanH * 0.5, L.rearApexZ + 0.062 * S + nOutZ * 0.006 * S);
    cableClip.rotation.y = wallRotY;
    animGroup.add(cableClip);

    if (L.hasCornerPlinthAndLed) {
      makeStrutBetween(
        `trap_rear_brace_${sideTag}`,
        [sgn * rearWallMidX + nOutX * 0.006 * S, cleatHeights[0], rearWallMidZ + nOutZ * 0.006 * S],
        [sgn * rearWallMidX + nOutX * 0.006 * S, cleatHeights[1], rearWallMidZ + nOutZ * 0.006 * S],
        0.007 * S,
        matBrass,
        { parent: animGroup, embed: 0.008 * S }
      );
    }
  }
  cleatGeo.dispose();
  clipGeo.dispose();

  // 6. Front Acoustic Rating Plaque & Spec Decal
  const badgeW = 0.16 * S;
  const badgeH = L.hasCornerPlinthAndLed ? 0.036 * S : 0.028 * S;
  const badgeY = L.hasCornerPlinthAndLed ? L.footH + L.plinthH * 0.5 : L.stackBaseY + 0.028 * S;
  const badgeZ = L.hasCornerPlinthAndLed ? L.frontZ + L.plinthExpand + 0.006 * S : L.frontZ + 0.008 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.010 * S, 0.003 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('trap_spec_badge', badgeGeo, matMetal));
  badgePlate.position.set(0, badgeY, badgeZ);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const rv = makeMesh(`trap_badge_rivet_${sgn > 0 ? 'r' : 'l'}`, rivetGeo, matBrass);
    rv.position.set(sgn * (badgeW * 0.42), badgeY, badgeZ + 0.005 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_trap_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASS TRAP · 60-250Hz', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NRC 1.15 · STUDIO GRADE', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25, transparent: false });

  mountSurfaceDecal('trap_badge_label', badgePlate, matBadgeDecal, [badgeW * 0.80, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topCapTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.stackBaseY + L.stackSpanH * 0.5, L.rearApexZ], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_bass_trap_body',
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