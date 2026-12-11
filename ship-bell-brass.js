// Asset: ship_bell_brass | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime brass ship bell suspended in a chamfered oak A-frame deck belfry with articulated clapper & storm lantern.
// Rig: hinge_mechanism (lever_pivot -> bell_swing_offset -> clapper_pivot) | Zeroed Rest Pose.

export const meta = {
  id: 'ship_bell_brass',
  name: 'Brass Ship Bell',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'sound_source', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'bell', 'brass', 'maritime', 'harbor', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the oak belfry crossbeam for perched seabirds, pennants, or small props',
    interior_socket: 'Recessed deck plinth tray beneath the bell for coiled rope or harbor pickups',
    slot_1: 'Side timber post arm anchor for signal lanterns or maritime status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'verdigris_antique', 'captain_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasLanternAndPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Polished Harbor Bell',
      values: { colorway: 'polished_brass', accentColor: '', bellSize: 1.0, hasLanternAndPlaque: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Bell',
      values: { colorway: 'verdigris_antique', accentColor: '', bellSize: 0.80, hasLanternAndPlaque: false, swingAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Admiral Belfry',
      values: { colorway: 'captain_gilded', accentColor: '', bellSize: 1.25, hasLanternAndPlaque: true, swingAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Bell',
      values: { colorway: 'polished_brass', accentColor: '#FF9E2C', bellSize: 1.05, hasLanternAndPlaque: true, swingAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Open Belfry',
      values: { colorway: 'verdigris_antique', accentColor: '#00E5FF', bellSize: 1.15, hasLanternAndPlaque: false, swingAmount: -0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'brass_ship_lantern',
    'wooden_helm_wheel',
    'coiled_anchor_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'verdigris_antique', 'captain_gilded'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellSize = clamp(options.bellSize, 0.80, 1.25, 1.0);
  const hasLanternAndPlaque = options.hasLanternAndPlaque !== undefined ? Boolean(options.hasLanternAndPlaque) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellSize, hasLanternAndPlaque, swingAmount, nightMode, scale: scaleVal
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
    polished_brass:    { wood: '#8B5A32', woodDark: '#5D3B20', brass: '#D8A84E', iron: '#3A424C', rope: '#DFC99B', glow: '#FF9E2C', glass: '#B8E2F4' },
    verdigris_antique: { wood: '#695240', woodDark: '#47362A', brass: '#98A88C', iron: '#343D46', rope: '#C8B998', glow: '#38E8C6', glass: '#A2D8CE' },
    captain_gilded:    { wood: '#6A3A22', woodDark: '#442314', brass: '#E8BC52', iron: '#2F333B', rope: '#EDE0C2', glow: '#FFAD3B', glass: '#C6E7F8' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const postSpanHalf = (0.31 + (bellSize - 1.0) * 0.10) * S;
  const postW = 0.082 * S;
  const postD = 0.092 * S;
  const postH = (0.98 + (bellSize - 1.0) * 0.22) * S;
  const plinthW = (postSpanHalf * 2 + postW + 0.24 * S);
  const plinthD = 0.46 * S;
  const crossbeamH = 0.095 * S;
  const crossbeamW = postSpanHalf * 2 + postW + 0.26 * S;
  const crossbeamY = plinthH + postH;
  const crossbeamTopY = crossbeamY + crossbeamH * 0.5 + 0.055 * S;
  const trunnionY = crossbeamY - 0.115 * S;
  const bellH = 0.33 * bellSize * S;
  const rBellMouth = 0.185 * bellSize * S;
  const rBellCrown = 0.088 * bellSize * S;
  const bellTopOffsetY = -0.065 * S;
  const clapperDropY = bellTopOffsetY - 0.045 * S;
  const clapperLen = bellH * 0.88;
  const rClapper = 0.036 * bellSize * S;
  const lanyardLen = 0.21 * S;
  const lanternX = postSpanHalf + 0.175 * S;
  const lanternY = trunnionY - 0.10 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, postSpanHalf, postW, postD, postH,
    crossbeamH, crossbeamW, crossbeamY, crossbeamTopY, trunnionY,
    bellH, rBellMouth, rBellCrown, bellTopOffsetY, clapperDropY,
    clapperLen, rClapper, lanyardLen, lanternX, lanternY,
    hasLanternAndPlaque
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weath = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_belfry_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: weath
  });
  const matWoodDark = makeMat('mat_belfry_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weath
  });
  const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: weath, aoAxis: 'y'
  });
  const matIron = makeMat('mat_wrought_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: weath
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'none'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_belfry_wood) matByName.mat_belfry_wood.color.set(p.wood);
    if (matByName.mat_belfry_wood_dark) matByName.mat_belfry_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Oak Deck Plinth + Recessed Center Tray + Iron Deck Brackets
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('bell_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trayGeo = makeRecessedPanel(L.postSpanHalf * 1.48, 0.028 * S, L.plinthD * 0.62, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('plinth_deck_tray', trayGeo, matIron));
  trayMesh.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.062 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`plinth_bracket_${tag}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), 0.026 * S, sz * (L.plinthD * 0.5 - 0.024 * S));
      animGroup.add(brk);

      const bolt = makeMesh(`plinth_bolt_${tag}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), 0.056 * S, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(bolt);
    }
  }
  cornerBracketGeo.dispose();

  // 2. Twin Oak A-Frame Belfry Posts, Knee Braces, Rear Crossbar & Arched Top Crossbeam
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postD, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.93
  }));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.048 * S, L.postD + 0.024 * S, 0.008 * S, 1, 2.6));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.135 * S, 0.064 * S, 0.008 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanHalf;

    const post = markNamedPart(makeMesh(`belfry_post_${side}`, postGeo, matWood));
    post.position.set(px, L.plinthH + L.postH * 0.5 - 0.01 * S, 0);
    post.rotation.z = sx * (rand() - 0.5) * 0.02;
    animGroup.add(post);

    const collar = makeMesh(`post_iron_collar_${side}`, postCollarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.055 * S, 0);
    animGroup.add(collar);

    const braceIn = makeStrutBetween(
      `knee_brace_in_${side}`,
      [px - sx * 0.02 * S, L.plinthH + 0.24 * S, 0],
      [px - sx * 0.12 * S, L.plinthH + 0.01 * S, 0],
      [0.024 * S, 0.028 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    braceIn.castShadow = true;

    const braceF = makeStrutBetween(
      `knee_brace_f_${side}`,
      [px, L.plinthH + 0.22 * S, 0.02 * S],
      [px, L.plinthH + 0.01 * S, L.plinthD * 0.38],
      [0.022 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    braceF.castShadow = true;

    const braceB = makeStrutBetween(
      `knee_brace_b_${side}`,
      [px, L.plinthH + 0.22 * S, -0.02 * S],
      [px, L.plinthH + 0.01 * S, -L.plinthD * 0.38],
      [0.022 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    braceB.castShadow = true;

    const bearing = markNamedPart(makeMesh(`trunnion_bearing_${side}`, bearingGeo, matIron));
    bearing.position.set(px - sx * (L.postW * 0.5 + 0.012 * S), L.trunnionY + 0.045 * S, 0);
    animGroup.add(bearing);
  }
  postGeo.dispose();
  postCollarGeo.dispose();
  bearingGeo.dispose();

  // Rear Structural Timber Crossbar (back_34 detail)
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanHalf * 2 + 0.04 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const rearBar = markNamedPart(makeMesh('belfry_rear_tie', rearBarGeo, matWoodDark));
  rearBar.position.set(0, L.plinthH + L.postH * 0.28, -L.postD * 0.45);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  // Arched Top Oak Crossbeam + Brass Finial Crown
  const halfBW = L.crossbeamW * 0.5;
  const beamPts = [
    [-halfBW, -0.035 * S],
    [-halfBW + 0.055 * S, 0.035 * S],
    [-halfBW * 0.35, 0.058 * S],
    [0, 0.072 * S],
    [halfBW * 0.35, 0.058 * S],
    [halfBW - 0.055 * S, 0.035 * S],
    [halfBW, -0.035 * S],
    [halfBW - 0.045 * S, -0.052 * S],
    [0, -0.038 * S],
    [-halfBW + 0.045 * S, -0.052 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, L.postD + 0.028 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const beamMesh = markNamedPart(makeMesh('belfry_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.crossbeamY + 0.015 * S, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // Top Brass Finial Acorn (watertight lathe)
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.052 * S, 0.014 * S],
    [0.032 * S, 0.026 * S],
    [0.042 * S, 0.054 * S],
    [0.028 * S, 0.088 * S],
    [0.012 * S, 0.112 * S],
    [0, 0.124 * S]
  ], lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('crossbeam_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.crossbeamY + 0.078 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Iron Crossbeam Straps + Brass Rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.118 * S, L.postD + 0.044 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`beam_strap_${side}`, strapGeo, matIron);
    strap.position.set(sx * L.postSpanHalf, L.crossbeamY + 0.012 * S, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`beam_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.postSpanHalf, L.crossbeamY + 0.018 * S, sz * (L.postD * 0.5 + 0.026 * S));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  // 3. Articulated Swinging Brass Ship Bell (Zeroed Rest Pose: lever_pivot -> bell_swing_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'bell_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: swingAmount
  }));
  const bellOffset = makeOffsetGroup(leverPivot, 'bell_swing_offset', { rot: [swingAmount * 0.58, 0, 0] });

  // Trunnion Axle Shaft spanning cleanly into both iron bearings
  const axleGeo = makeLatheProfile([
    [0, -(L.postSpanHalf + 0.01 * S)],
    [0.018 * S, -(L.postSpanHalf + 0.01 * S)],
    [0.018 * S, L.postSpanHalf + 0.01 * S],
    [0, L.postSpanHalf + 0.01 * S]
  ], lodSeg(12, 8));
  const axleMesh = markNamedPart(makeMesh('bell_trunnion_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  bellOffset.add(axleMesh);
  axleGeo.dispose();

  // Sculpted Iron Yoke Collar & Crown Ears
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * bellSize * S, 0.054 * S, 0.072 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.88
  }));
  const yokeMesh = markNamedPart(makeMesh('bell_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, -0.018 * S, 0);
  bellOffset.add(yokeMesh);
  yokeGeo.dispose();

  const crownLoopGeo = new THREE.TorusGeometry(0.036 * bellSize * S, 0.011 * S, 8, 14);
  const crownLoop = makeMesh('bell_crown_loop', crownLoopGeo, matBrass);
  crownLoop.position.set(0, L.bellTopOffsetY + 0.018 * S, 0);
  bellOffset.add(crownLoop);
  crownLoopGeo.dispose();

  // Hollow Double-Walled Maritime Brass Bell Shell (watertight closed lathe contour)
  const bH = L.bellH;
  const rC = L.rBellCrown;
  const rM = L.rBellMouth;
  const wallT = 0.016 * bellSize * S;
  const bellProfile = [
    [0, 0.016 * S],
    [rC * 0.48, 0.014 * S],
    [rC * 0.86, 0.0],
    [rC * 1.04, -bH * 0.08],
    [rC * 1.10, -bH * 0.14],
    [rC * 1.06, -bH * 0.24],
    [rC * 1.18, -bH * 0.48],
    [rM * 0.74, -bH * 0.72],
    [rM * 0.94, -bH * 0.88],
    [rM * 1.03, -bH * 0.94],
    [rM * 1.00, -bH],
    [rM * 0.91, -bH],
    [rM * 0.85, -bH * 0.90],
    [rM * 0.64, -bH * 0.70],
    [rC * 0.98, -bH * 0.44],
    [rC * 0.86, -bH * 0.18],
    [rC * 0.62, -bH * 0.06],
    [0, -bH * 0.05 - wallT]
  ];
  const bellGeo = makeLatheProfile(bellProfile, lodSeg(28, 16), null, 42);
  const bellMesh = markNamedPart(makeMesh('ship_bell_body', bellGeo, matBrass));
  bellMesh.position.set(0, L.bellTopOffsetY, 0);
  bellOffset.add(bellMesh);
  bellGeo.dispose();

  // Decorative Lathe Relief Rings on Bell Waist & Sound Bow
  const waistRingGeo = new THREE.TorusGeometry(rC * 1.11, 0.007 * bellSize * S, 8, lodSeg(24, 14));
  const waistRing = makeMesh('bell_waist_rib', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.bellTopOffsetY - bH * 0.20, 0);
  bellOffset.add(waistRing);
  waistRingGeo.dispose();

  const lipRingGeo = new THREE.TorusGeometry(rM * 0.97, 0.008 * bellSize * S, 8, lodSeg(24, 14));
  const lipRing = makeMesh('bell_soundbow_rib', lipRingGeo, matBrass);
  lipRing.rotation.x = Math.PI * 0.5;
  lipRing.position.set(0, L.bellTopOffsetY - bH * 0.89, 0);
  bellOffset.add(lipRing);
  lipRingGeo.dispose();

  // Engraved Maritime Crest Decal on Bell Front Waist
  const matBellDecal = makeCanvasDecal('mat_bell_engraving', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3314';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.22);
    ctx2d.lineTo(w * 0.88, h * 0.22);
    ctx2d.moveTo(w * 0.16, h * 0.82);
    ctx2d.lineTo(w * 0.84, h * 0.82);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B270E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARINER', w * 0.5, h * 0.52, w * 0.76);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, alphaTest: 0.25 });
  mountSurfaceDecal('bell_engraving_decal', bellMesh, matBellDecal, [rC * 1.45, bH * 0.26], {
    face: '+z',
    offsetUV: [0, 0.02 * bellSize * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bellOffset
  });

  // 4. Secondary Articulated Clapper & Braided Pull-Lanyard (clapper_pivot -> clapper_swing_offset)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, L.clapperDropY, 0], {
    role: 'bell_clapper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [-swingAmount * 0.28, 0, 0] });

  const clapperGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.009 * S, -L.clapperLen * 0.65],
    [L.rClapper * 0.62, -L.clapperLen * 0.78],
    [L.rClapper, -L.clapperLen * 0.90],
    [L.rClapper * 0.84, -L.clapperLen * 1.00],
    [0.014 * S, -L.clapperLen * 1.06],
    [0, -L.clapperLen * 1.08]
  ], lodSeg(14, 10));
  const clapperMesh = markNamedPart(makeMesh('bell_clapper', clapperGeo, matBrass));
  clapperOffset.add(clapperMesh);
  clapperGeo.dispose();

  const clapperEyeY = -L.clapperLen * 1.08;
  const eyeRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  const eyeRing = makeMesh('clapper_eye_ring', eyeRingGeo, matBrass);
  eyeRing.position.set(0, clapperEyeY - 0.012 * S, 0);
  clapperOffset.add(eyeRing);
  eyeRingGeo.dispose();

  // Braided Hemp Pull-Lanyard & Monkey-Fist Knot Tassel
  const lanyardStart = clapperEyeY - 0.022 * S;
  const lanyardPts = [
    [0, lanyardStart, 0],
    [0.004 * S, lanyardStart - L.lanyardLen * 0.35, 0.008 * S],
    [-0.003 * S, lanyardStart - L.lanyardLen * 0.72, -0.005 * S],
    [0, lanyardStart - L.lanyardLen, 0.004 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, [0.011 * S, 0.012 * S, 0.011 * S, 0.013 * S], lodSeg(12, 8), 8, {
    profile: 'round', capEnds: true
  });
  const lanyardMesh = markNamedPart(makeMesh('bell_pull_lanyard', lanyardGeo, matRope));
  clapperOffset.add(lanyardMesh);
  lanyardGeo.dispose();

  const knotGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.022 * S, -0.020 * S],
    [0.028 * S, 0],
    [0.022 * S, 0.020 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  const knotMesh = markNamedPart(makeMesh('lanyard_monkey_fist', knotGeo, matRope));
  knotMesh.position.set(0, lanyardStart - L.lanyardLen - 0.018 * S, 0.004 * S);
  clapperOffset.add(knotMesh);
  knotGeo.dispose();

  // 5. Toggleable Structure: Asymmetric Side Brass Storm Lantern, Nameplate Plaque & Coiled Deck Rope
  if (hasLanternAndPlaque) {
    // Scroll Iron Bracket Arm on +X Post
    const armPts = [
      [L.postSpanHalf, L.trunnionY + 0.03 * S, 0],
      [L.postSpanHalf + 0.09 * S, L.trunnionY + 0.065 * S, 0],
      [L.lanternX, L.trunnionY + 0.045 * S, 0],
      [L.lanternX, L.trunnionY + 0.01 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], lodSeg(12, 8), 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lY = L.lanternY;
    const lX = L.lanternX;
    const capGeo = makeLatheProfile([
      [0, 0.095 * S],
      [0.018 * S, 0.088 * S],
      [0.026 * S, 0.066 * S],
      [0.062 * S, 0.048 * S],
      [0.068 * S, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(14, 10));
    const capMesh = markNamedPart(makeMesh('storm_lantern_cap', capGeo, matBrass));
    capMesh.position.set(lX, lY + 0.02 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const baseLanternGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.056 * S, -0.095 * S],
      [0.064 * S, -0.072 * S],
      [0.054 * S, -0.055 * S],
      [0, -0.055 * S]
    ], lodSeg(14, 10));
    const baseLanternMesh = makeMesh('storm_lantern_base', baseLanternGeo, matBrass);
    baseLanternMesh.position.set(lX, lY + 0.01 * S, 0);
    animGroup.add(baseLanternMesh);
    baseLanternGeo.dispose();

    // Closed Lantern Glass + Glowing Inner Flame Core
    const glassGeo = makeLatheProfile([
      [0, -0.048 * S],
      [0.044 * S, -0.048 * S],
      [0.050 * S, 0.005 * S],
      [0.044 * S, 0.058 * S],
      [0, 0.058 * S]
    ], lodSeg(14, 10));
    const glassMesh = markNamedPart(makeMesh('storm_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(lX, lY + 0.005 * S, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.016 * S, -0.014 * S],
      [0.018 * S, 0.008 * S],
      [0.008 * S, 0.032 * S],
      [0, 0.044 * S]
    ], lodSeg(10, 8));
    const flameMesh = markNamedPart(makeMesh('storm_lantern_core', flameGeo, matGlow, false));
    flameMesh.position.set(lX, lY + 0.002 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // 4 Lantern Guard Struts
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = lX + Math.cos(ang) * 0.056 * S;
      const gz = Math.sin(ang) * 0.056 * S;
      makeStrutBetween(
        `lantern_guard_${i + 1}`,
        [gx, lY - 0.062 * S, gz],
        [gx, lY + 0.062 * S, gz],
        0.005 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Front Brass Nameplate Plaque on Plinth + Canvas Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.088 * S, 0.022 * S, 0.007 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2810';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4B854';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7DA8C';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WATCH BELL 1894', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35, transparent: false });
    mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [0.245 * S, 0.066 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Coiled Deck Rope Resting in Plinth Tray (-X Balance)
    const coilPts = [];
    const coilTurns = 2.4;
    const coilSteps = 26;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const a = t * Math.PI * 2 * coilTurns;
      const rC2 = (0.042 + t * 0.048) * S;
      coilPts.push([-L.postSpanHalf * 0.42 + Math.cos(a) * rC2, L.plinthH + 0.015 * S, Math.sin(a) * rC2]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.012 * S, lodSeg(24, 14), 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('deck_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crossbeamTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellOffset, {
    name: 'col_ship_bell',
    type: 'sphere',
    parentNode: bellOffset,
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