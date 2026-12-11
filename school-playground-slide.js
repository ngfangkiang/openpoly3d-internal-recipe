// Asset: school_playground_slide | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Vinyl Chibi School Playground Slide with sculpted U-trough chute, gable canopy, safety ladder, and under-deck play zone.

export const meta = {
  id: 'school_playground_slide',
  name: 'School Playground Slide',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'campus_playground', 'kids_activity', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'playground', 'slide', 'outdoor', 'kids', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top slide entry deck where a child character sits before sliding',
    tabletop_center: 'Center of the elevated tower platform deck',
    front_entry: 'Ground-level landing zone at the front runout of the slide'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'primary_campus',
      options: ['primary_campus', 'pastel_kinder', 'forest_park']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.90,
      step: 0.10
    },
    hasCanopyRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlayBench: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Primary Campus Slide',
      values: { colorway: 'primary_campus', accentColor: '', platformHeight: 1.55, hasCanopyRoof: true, hasPlayBench: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Kinder Slide',
      values: { colorway: 'pastel_kinder', accentColor: '', platformHeight: 1.20, hasCanopyRoof: false, hasPlayBench: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Forest Tower Slide',
      values: { colorway: 'forest_park', accentColor: '', platformHeight: 1.90, hasCanopyRoof: true, hasPlayBench: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Courtyard Slide',
      values: { colorway: 'primary_campus', accentColor: '#FF9E2C', platformHeight: 1.65, hasCanopyRoof: true, hasPlayBench: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Pastel Slide',
      values: { colorway: 'pastel_kinder', accentColor: '#00E5FF', platformHeight: 1.55, hasCanopyRoof: false, hasPlayBench: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'school_playground_swing_set',
    'campus_courtyard_bench',
    'school_basketball_hoop',
    'playground_seesaw_spring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, smooth01, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['primary_campus', 'pastel_kinder', 'forest_park'], 'primary_campus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformHeight = clamp(options.platformHeight, 1.20, 1.90, 1.55);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const hasPlayBench = options.hasPlayBench !== undefined ? Boolean(options.hasPlayBench) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformHeight, hasCanopyRoof, hasPlayBench, nightMode, scale: S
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
    primary_campus: {
      chute: '#F2B830',
      frame: '#2F6FD6',
      canopy: '#C93B4B',
      deck: '#9C6B3F',
      panel: '#3B8C5A',
      rubber: '#3D444E',
      steel: '#B8C4D0',
      accent: '#FF9E2C'
    },
    pastel_kinder: {
      chute: '#FF7B89',
      frame: '#5B9BD5',
      canopy: '#FFD166',
      deck: '#D6B084',
      panel: '#62C3A5',
      rubber: '#525A66',
      steel: '#C4CED8',
      accent: '#00E5FF'
    },
    forest_park: {
      chute: '#E07A2F',
      frame: '#2E6F40',
      canopy: '#8B4A2B',
      deck: '#8C6239',
      panel: '#D4A24C',
      rubber: '#3A3E42',
      steel: '#AEB8C2',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.primary_campus;
  const glowHex = resolveHex(accentColor, pal.accent);

  const platY = platformHeight * S;
  const platW = 1.06 * S;
  const platD = 1.06 * S;
  const platZ = -0.58 * S;
  const platFrontZ = platZ + platD * 0.5;
  const platBackZ = platZ - platD * 0.5;
  const deckThick = 0.085 * S;
  const postInset = 0.068 * S;
  const postHalfX = platW * 0.5 - postInset;
  const postFrontZ = platFrontZ - postInset;
  const postBackZ = platBackZ + postInset;
  const rPost = 0.044 * S;
  const guardH = 0.72 * S;
  const canopyEaveY = platY + 1.18 * S;
  const postTopY = hasCanopyRoof ? canopyEaveY + 0.04 * S : platY + guardH + 0.08 * S;
  const canopyW = platW + 0.34 * S;
  const canopyD = platD + 0.30 * S;
  const canopyPitchH = 0.42 * S;

  const chuteStartZ = platFrontZ - 0.07 * S;
  const chuteRun = (1.68 + (platformHeight - 1.20) * 0.65) * S;
  const chuteEndZ = chuteStartZ + chuteRun;
  const exitY = 0.25 * S;
  const chuteHalfW = 0.28 * S;
  const chuteWallH = 0.19 * S;
  const chuteBedThick = 0.044 * S;

  const ladderHalfW = 0.25 * S;
  const ladderFootZ = platBackZ - (0.52 + (platformHeight - 1.20) * 0.22) * S;
  const stepCount = Math.max(4, Math.min(6, Math.round(platformHeight / 0.31)));

  const L = strictLayout({
    S, platY, platW, platD, platZ, platFrontZ, platBackZ, deckThick,
    postInset, postHalfX, postFrontZ, postBackZ, rPost, guardH,
    canopyEaveY, postTopY, canopyW, canopyD, canopyPitchH,
    chuteStartZ, chuteRun, chuteEndZ, exitY, chuteHalfW, chuteWallH, chuteBedThick,
    ladderHalfW, ladderFootZ, stepCount, hasCanopyRoof, hasPlayBench
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.4) : 2.4;

  const matChute = makeMat('mat_slide_chute', 'primary_surface', {
    color: pal.chute, roughness: 0.22, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.18
  });
  const matFrame = makeMat('mat_slide_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.54
  });
  const matCanopy = makeMat('mat_slide_canopy', 'cloth_accent', {
    color: pal.canopy, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matDeck = makeMat('mat_slide_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.74, metalness: 0.02
  });
  const matPanel = makeMat('mat_slide_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.48, metalness: 0.04
  });
  const matRubber = makeMat('mat_slide_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_slide_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_slide_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.primary_campus;
    const g = rHex(applied.accentColor, p.accent);
    if (matByName.mat_slide_chute) matByName.mat_slide_chute.color.set(p.chute);
    if (matByName.mat_slide_frame) matByName.mat_slide_frame.color.set(p.frame);
    if (matByName.mat_slide_canopy) matByName.mat_slide_canopy.color.set(p.canopy);
    if (matByName.mat_slide_deck) matByName.mat_slide_deck.color.set(p.deck);
    if (matByName.mat_slide_panel) matByName.mat_slide_panel.color.set(p.panel);
    if (matByName.mat_slide_rubber) matByName.mat_slide_rubber.color.set(p.rubber);
    if (matByName.mat_slide_steel) matByName.mat_slide_steel.color.set(p.steel);
    if (matByName.mat_slide_glow) {
      matByName.mat_slide_glow.color.set(g);
      setDayEmissive(matByName.mat_slide_glow, g, 0.16);
      setNightEmissive(matByName.mat_slide_glow, g, 1.45);
    }
  });

  // 1. Tower Posts, Base Flanges & Finial Caps
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.95, 0], [L.rPost * 1.95, 0.024 * S],
    [L.rPost * 1.32, 0.042 * S], [L.rPost, 0.068 * S],
    [L.rPost, L.postTopY - 0.03 * S], [L.rPost * 1.18, L.postTopY - 0.01 * S],
    [L.rPost * 1.15, L.postTopY + 0.025 * S], [L.rPost * 0.62, L.postTopY + 0.062 * S],
    [0, L.postTopY + 0.072 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.38, 0], [L.rPost * 1.38, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.postHalfX;
      const pz = sz > 0 ? L.postFrontZ : L.postBackZ;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = markNamedPart(makeMesh(`tower_post_${tag}`, postGeo, matFrame));
      post.position.set(px, 0, pz);
      animGroup.add(post);

      const collar = makeMesh(`tower_collar_${tag}`, collarGeo, matSteel);
      collar.position.set(px, L.platY - L.deckThick - 0.02 * S, pz);
      animGroup.add(collar);

      for (const bAng of [0.78, 2.35, 3.92, 5.50]) {
        const bolt = makeMesh(`tower_base_bolt_${tag}`, boltGeo, matSteel, false);
        bolt.position.set(px + Math.cos(bAng) * L.rPost * 1.48, 0.026 * S, pz + Math.sin(bAng) * L.rPost * 1.48);
        animGroup.add(bolt);
      }
    }
  }
  postGeo.dispose();
  collarGeo.dispose();

  // 2. Elevated Platform Deck, Anti-Slip Tread & Under-Deck Cross Bracing
  const deckMesh = markNamedPart(makeMesh(
    'tower_platform_deck',
    makeRoundedBox(L.platW, L.deckThick, L.platD, 0.020 * S, 2, smoothVal),
    matDeck
  ));
  deckMesh.position.set(0, L.platY - L.deckThick * 0.5, L.platZ);
  animGroup.add(deckMesh);

  const deckTread = makeMesh(
    'tower_deck_tread',
    makeRoundedBox(L.platW - 0.14 * S, 0.016 * S, L.platD - 0.14 * S, 0.008 * S, 1, 2.5),
    matRubber
  );
  deckTread.position.set(0, L.platY + 0.006 * S, L.platZ);
  animGroup.add(deckTread);

  const apronY = L.platY - L.deckThick - 0.036 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tower_side_beam_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.postHalfX, apronY, L.postBackZ],
      [sx * L.postHalfX, apronY, L.postFrontZ],
      0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );
  }
  for (const sz of [-1, 1]) {
    const bz = sz > 0 ? L.postFrontZ : L.postBackZ;
    makeStrutBetween(
      `tower_cross_beam_${sz > 0 ? 'f' : 'b'}`,
      [-L.postHalfX, apronY, bz],
      [L.postHalfX, apronY, bz],
      0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );
  }
  makeStrutBetween(
    'tower_rear_brace_a',
    [-L.postHalfX, 0.36 * S, L.postBackZ],
    [L.postHalfX, L.platY - 0.16 * S, L.postBackZ],
    0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
  );

  // 3. Sculpted Curved U-Trough Slide Chute & Runout Support
  const wOut = L.chuteHalfW;
  const wIn = L.chuteHalfW - 0.042 * S;
  const hWall = L.chuteWallH;
  const hBed = L.chuteBedThick;
  const chuteProfile = [
    [-wOut + 0.035 * S, 0],
    [wOut - 0.035 * S, 0],
    [wOut, 0.032 * S],
    [wOut, hWall - 0.024 * S],
    [wOut + 0.016 * S, hWall],
    [wOut - 0.018 * S, hWall + 0.016 * S],
    [wIn, hWall - 0.008 * S],
    [wIn, hBed + 0.032 * S],
    [wIn - 0.034 * S, hBed],
    [0, hBed - 0.007 * S],
    [-wIn + 0.034 * S, hBed],
    [-wIn, hBed + 0.032 * S],
    [-wIn, hWall - 0.008 * S],
    [-wOut + 0.018 * S, hWall + 0.016 * S],
    [-wOut - 0.016 * S, hWall],
    [-wOut, hWall - 0.024 * S],
    [-wOut, 0.032 * S]
  ];

  const chutePath = [];
  const chuteStations = [];
  const pathSamples = 14;
  for (let i = 0; i <= pathSamples; i++) {
    const t = i / pathSamples;
    const zPos = L.chuteStartZ + t * L.chuteRun;
    const dropT = smooth01((t - 0.06) / 0.82);
    const wave = Math.sin(dropT * Math.PI * 2) * 0.028 * S * Math.sin(dropT * Math.PI);
    const yPos = (L.platY - hBed * 0.72) * (1 - dropT) + L.exitY * dropT + wave;
    chutePath.push([0, yPos, zPos]);
    const flareX = t > 0.85 ? 1.0 + (t - 0.85) * 0.35 : 1.0;
    chuteStations.push({ t, profile: chuteProfile, scaleX: flareX, scaleY: 1.0 });
  }

  const chuteGeo = makeLoftSurface(chutePath, chuteStations, {
    tubularSeg: 26,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const chuteMesh = markNamedPart(makeMesh('slide_chute_body', chuteGeo, matChute));
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const runoutZ = L.chuteEndZ - 0.14 * S;
  const runoutFootGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.020 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const rx = sx * (L.chuteHalfW - 0.06 * S);
    makeStrutBetween(
      `slide_runout_leg_${sx > 0 ? 'l' : 'r'}`,
      [rx, 0.016 * S, runoutZ],
      [rx, L.exitY + 0.025 * S, runoutZ],
      0.024 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
    const rFoot = makeMesh(`slide_runout_foot_${sx > 0 ? 'l' : 'r'}`, runoutFootGeo, matSteel);
    rFoot.position.set(rx, 0, runoutZ);
    animGroup.add(rFoot);
  }
  makeStrutBetween(
    'slide_runout_crossbar',
    [-(L.chuteHalfW - 0.06 * S), L.exitY - 0.015 * S, runoutZ],
    [L.chuteHalfW - 0.06 * S, L.exitY - 0.015 * S, runoutZ],
    0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
  );
  runoutFootGeo.dispose();

  // Entry Safety Arch Bar above slide mouth
  const archPts = [
    [-L.postHalfX, L.platY + L.guardH * 0.86, L.postFrontZ],
    [-L.postHalfX * 0.55, L.platY + L.guardH + 0.09 * S, L.postFrontZ + 0.04 * S],
    [0, L.platY + L.guardH + 0.12 * S, L.postFrontZ + 0.05 * S],
    [L.postHalfX * 0.55, L.platY + L.guardH + 0.09 * S, L.postFrontZ + 0.04 * S],
    [L.postHalfX, L.platY + L.guardH * 0.86, L.postFrontZ]
  ];
  const entryArchGeo = makeTaperedTube(archPts, 0.022 * S, 16, 10, { capEnds: true });
  const entryArch = markNamedPart(makeMesh('slide_entry_grab_bar', entryArchGeo, matSteel));
  animGroup.add(entryArch);
  entryArchGeo.dispose();

  // 4. Side Guardrail Panels & Front Solar Safety Lamps
  const panelLen = L.postFrontZ - L.postBackZ - L.rPost * 2.1;
  const panelH = L.guardH - 0.08 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;
    const panelGeo = makeRecessedPanel(0.052 * S, panelH, panelLen, 0.058 * S, 0.022 * S, 0.010 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sidePanel = markNamedPart(makeMesh(`tower_guard_panel_${tag}`, panelGeo, matPanel));
    sidePanel.position.set(px, L.platY + 0.06 * S + panelH * 0.5, L.platZ);
    animGroup.add(sidePanel);
    panelGeo.dispose();

    makeStrutBetween(
      `tower_top_rail_${tag}`,
      [px, L.platY + L.guardH, L.postBackZ],
      [px, L.platY + L.guardH, L.postFrontZ],
      0.022 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
    );

    // Compact Solar Safety Beacon mounted on front posts (localized nightMode emissive)
    const lampCap = makeMesh(
      `tower_solar_lamp_${tag}`,
      makeRoundedBox(0.072 * S, 0.064 * S, 0.052 * S, 0.014 * S, 2, 2.4),
      matSteel
    );
    lampCap.position.set(px, L.platY + L.guardH * 0.58, L.postFrontZ + L.rPost + 0.022 * S);
    const lampLens = makeMesh(
      `tower_solar_lens_${tag}`,
      makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.007 * S, 1, 2.4),
      matGlow,
      false
    );
    lampLens.position.set(px, L.platY + L.guardH * 0.58, L.postFrontZ + L.rPost + 0.046 * S);
    animGroup.add(lampCap, lampLens);
  }

  // Asymmetric Play Steering Wheel on right (-X) guardrail
  const wheelY = L.platY + L.guardH * 0.56;
  const wheelX = -L.postHalfX - 0.058 * S;
  const wheelStem = makeStrutBetween(
    'play_wheel_stem',
    [-L.postHalfX, wheelY, L.platZ + 0.08 * S],
    [wheelX, wheelY, L.platZ + 0.08 * S],
    0.018 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
  );
  const wheelRim = markNamedPart(makeMesh('play_steering_wheel', new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 16), matChute));
  wheelRim.rotation.y = Math.PI / 2;
  wheelRim.position.set(wheelX - 0.010 * S, wheelY, L.platZ + 0.08 * S);
  const wheelHub = makeMesh('play_wheel_hub', new THREE.SphereGeometry(0.032 * S, 8, 6), matCanopy);
  wheelHub.position.set(wheelX - 0.010 * S, wheelY, L.platZ + 0.08 * S);
  animGroup.add(wheelRim, wheelHub);
  for (let sp = 0; sp < 3; sp++) {
    const a = (sp * Math.PI * 2) / 3;
    makeStrutBetween(
      `play_wheel_spoke_${sp + 1}`,
      [wheelX - 0.010 * S, wheelY, L.platZ + 0.08 * S],
      [wheelX - 0.010 * S, wheelY + Math.cos(a) * 0.105 * S, L.platZ + 0.08 * S + Math.sin(a) * 0.105 * S],
      0.011 * S, matChute, { parent: animGroup, embed: 0.010 * S }
    );
  }
  void wheelStem;

  // 5. Rear Sloped Safety Ladder & Handrails (-Z)
  const ladderTopY = L.platY - 0.02 * S;
  const ladderTopZ = L.platBackZ + 0.02 * S;
  const ladderFootGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.020 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const lx = sx * L.ladderHalfW;
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `ladder_stringer_${tag}`,
      [lx, 0.018 * S, L.ladderFootZ],
      [lx, ladderTopY, ladderTopZ],
      0.025 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    const lFoot = makeMesh(`ladder_foot_${tag}`, ladderFootGeo, matSteel);
    lFoot.position.set(lx, 0, L.ladderFootZ);
    animGroup.add(lFoot);

    const railPts = [
      [lx, 0.42 * S, L.ladderFootZ - 0.04 * S],
      [lx, L.platY * 0.62, (L.ladderFootZ + ladderTopZ) * 0.5 - 0.14 * S],
      [lx, L.platY + 0.34 * S, ladderTopZ - 0.12 * S],
      [lx, L.platY + 0.48 * S, ladderTopZ + 0.04 * S],
      [lx, L.platY + 0.24 * S, L.postBackZ + 0.02 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.018 * S, 16, 8, { capEnds: true });
    const railMesh = markNamedPart(makeMesh(`ladder_handrail_${tag}`, railGeo, matSteel));
    animGroup.add(railMesh);
    railGeo.dispose();

    // Rear guardrail stub connecting corner post to ladder opening
    makeStrutBetween(
      `tower_rear_stub_${tag}`,
      [sx * L.postHalfX, L.platY + L.guardH, L.postBackZ],
      [lx, L.platY + L.guardH * 0.72, L.postBackZ],
      0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );
  }
  ladderFootGeo.dispose();

  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ladderHalfW * 2 - 0.01 * S, 0.036 * S, 0.115 * S, 0.012 * S, 2, 2.4));
  const rungPadGeo = makeRoundedBox(L.ladderHalfW * 1.55, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.5);
  for (let i = 1; i <= L.stepCount; i++) {
    const u = i / (L.stepCount + 1);
    const sy = u * ladderTopY;
    const sz = L.ladderFootZ + u * (ladderTopZ - L.ladderFootZ);
    const rung = markNamedPart(makeMesh(`ladder_step_${i}`, rungGeo, matChute));
    rung.position.set(0, sy, sz);
    const pad = makeMesh(`ladder_step_pad_${i}`, rungPadGeo, matRubber);
    pad.position.set(0, sy + 0.018 * S, sz);
    animGroup.add(rung, pad);
  }
  rungGeo.dispose();
  rungPadGeo.dispose();

  // 6. Optional Gable Canopy Roof, Fascia Signboard & Pennant Flag (hasCanopyRoof)
  const signDecalMat = makeCanvasDecal('mat_slide_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLAY ZONE', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.06 });

  if (L.hasCanopyRoof) {
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.056 * S, 0.035 * S, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('tower_canopy_roof', roofGeo, matCanopy));
    roofMesh.position.set(0, L.canopyEaveY, L.platZ);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgePeakY = L.canopyEaveY + evalFlaredRoofY(0, 0, L.canopyW, L.canopyPitchH, L.canopyD, 0.035 * S, { ridgeAxis: 'z' });
    const ridgeCap = makeMesh(
      'tower_canopy_ridge',
      bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, L.canopyD + 0.03 * S, 0.018 * S, 2, 2.4)),
      matChute
    );
    ridgeCap.position.set(0, ridgePeakY + 0.022 * S, L.platZ);
    animGroup.add(ridgeCap);

    // Front & rear gable triangular fascia panels
    const gablePts = [
      [-L.postHalfX - 0.06 * S, 0],
      [L.postHalfX + 0.06 * S, 0],
      [0, L.canopyPitchH - 0.04 * S]
    ];
    const gableGeo = makeBeveledExtrude(gablePts, 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 });
    for (const sz of [-1, 1]) {
      const gz = sz > 0 ? L.postFrontZ : L.postBackZ;
      const gable = makeMesh(`tower_gable_${sz > 0 ? 'f' : 'b'}`, gableGeo, matDeck);
      gable.position.set(0, L.canopyEaveY - 0.02 * S, gz);
      animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front campus signboard with decal
    const signBoard = markNamedPart(makeMesh(
      'tower_front_signboard',
      bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.5)),
      matFrame
    ));
    signBoard.position.set(0, L.canopyEaveY + 0.05 * S, L.postFrontZ + 0.045 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('tower_sign_decal', signBoard, signDecalMat, [0.48 * S, 0.17 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric rooftop school pennant flag on front-left (+X) roof ridge end
    const mastZ = L.platZ + L.canopyD * 0.34;
    const mastBaseY = ridgePeakY + 0.02 * S;
    makeStrutBetween(
      'roof_flag_mast',
      [0, mastBaseY - 0.03 * S, mastZ],
      [0, mastBaseY + 0.38 * S, mastZ],
      0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
    const flagGeo = makeBeveledExtrude(
      [[0, -0.075 * S], [0.28 * S, -0.015 * S], [0, 0.075 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    );
    const flagMesh = markNamedPart(makeMesh('roof_pennant_flag', flagGeo, matChute));
    flagMesh.position.set(0.012 * S, mastBaseY + 0.29 * S, mastZ);
    flagMesh.rotation.y = -0.18;
    animGroup.add(flagMesh);
    flagGeo.dispose();
  } else {
    // Open-air header signboard above slide entrance when canopy is omitted
    const headerSign = markNamedPart(makeMesh(
      'open_header_signboard',
      bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.19 * S, 0.034 * S, 0.010 * S, 2, 2.5)),
      matFrame
    ));
    headerSign.position.set(0, L.platY + L.guardH + 0.18 * S, L.postFrontZ + 0.05 * S);
    animGroup.add(headerSign);
    mountSurfaceDecal('open_header_sign_decal', headerSign, signDecalMat, [0.44 * S, 0.15 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Optional Under-Deck Hangout Bench, Spinner Rollers & Landing Safety Mat (hasPlayBench)
  if (L.hasPlayBench) {
    const benchY = 0.36 * S;
    const benchW = L.platW - 0.24 * S;
    const benchD = 0.30 * S;
    const benchZ = L.platZ + 0.18 * S;
    const benchSeat = markNamedPart(makeMesh(
      'underdeck_bench_seat',
      makeRoundedBox(benchW, 0.048 * S, benchD, 0.014 * S, 2, smoothVal),
      matDeck
    ));
    benchSeat.position.set(0, benchY, benchZ);
    animGroup.add(benchSeat);

    for (const sx of [-1, 1]) {
      const bx = sx * (benchW * 0.5 - 0.08 * S);
      makeStrutBetween(
        `bench_leg_f_${sx > 0 ? 'l' : 'r'}`,
        [bx, 0, benchZ + benchD * 0.32],
        [bx, benchY, benchZ + benchD * 0.32],
        0.020 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
      );
      makeStrutBetween(
        `bench_leg_b_${sx > 0 ? 'l' : 'r'}`,
        [bx, 0, benchZ - benchD * 0.32],
        [bx, benchY, benchZ - benchD * 0.32],
        0.020 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
      );
      makeStrutBetween(
        `bench_rail_${sx > 0 ? 'l' : 'r'}`,
        [bx, 0.12 * S, benchZ - benchD * 0.32],
        [bx, 0.12 * S, benchZ + benchD * 0.32],
        0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
      );
    }

    // Side Tic-Tac-Toe Spinner Bar mounted between left (+X) tower posts under the deck
    const spinY = 0.72 * S;
    const spinX = L.postHalfX;
    makeStrutBetween(
      'spinner_bar_rod',
      [spinX, spinY, L.postBackZ],
      [spinX, spinY, L.postFrontZ],
      0.015 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );
    const rollerGeo = makeLatheProfile([
      [0, -0.075 * S], [0.056 * S, -0.075 * S], [0.064 * S, -0.052 * S],
      [0.064 * S, 0.052 * S], [0.056 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const rollerMats = [matChute, matCanopy, matPanel];
    for (let ri = 0; ri < 3; ri++) {
      const rz = L.platZ + (ri - 1) * 0.22 * S;
      const roller = makeMesh(`spinner_roller_${ri + 1}`, rollerGeo, rollerMats[ri % 3]);
      roller.rotation.x = Math.PI / 2;
      roller.position.set(spinX, spinY, rz);
      animGroup.add(roller);
    }
    rollerGeo.dispose();

    // Rubberized Landing Safety Mat at front slide exit
    const matPad = markNamedPart(makeMesh(
      'slide_landing_safety_mat',
      makeRoundedBox(0.92 * S, 0.024 * S, 0.68 * S, 0.010 * S, 2, 2.5),
      matRubber
    ));
    matPad.position.set(0, 0.012 * S, L.chuteEndZ + 0.28 * S);
    animGroup.add(matPad);
  }

  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.platY, L.platFrontZ - 0.10 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0, L.platY, L.platZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.chuteEndZ + 0.42 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  const towerMaxY = L.hasCanopyRoof ? L.canopyEaveY + L.canopyPitchH : L.postTopY;
  addCollider({
    name: 'col_slide_tower',
    type: 'box',
    parentNode: animGroup,
    center: [0, towerMaxY * 0.5, L.platZ],
    halfExtents: [L.platW * 0.55, towerMaxY * 0.5, L.platD * 0.55],
    layer: 'prop'
  });

  const chuteSlopeRad = Math.atan2(L.platY - L.exitY, L.chuteRun);
  const chuteDiag = Math.hypot(L.platY - L.exitY, L.chuteRun);
  addCollider({
    name: 'col_slide_chute',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.platY + L.exitY) * 0.5 + 0.06 * S, (L.chuteStartZ + L.chuteEndZ) * 0.5],
    rot: [chuteSlopeRad, 0, 0],
    halfExtents: [L.chuteHalfW + 0.04 * S, 0.16 * S, chuteDiag * 0.5],
    layer: 'prop'
  });

  const ladderSlopeRad = -Math.atan2(L.platY, Math.abs(L.platBackZ - L.ladderFootZ));
  const ladderDiag = Math.hypot(L.platY, Math.abs(L.platBackZ - L.ladderFootZ));
  addCollider({
    name: 'col_slide_ladder',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.platY * 0.5, (L.platBackZ + L.ladderFootZ) * 0.5],
    rot: [ladderSlopeRad, 0, 0],
    halfExtents: [L.ladderHalfW + 0.05 * S, 0.10 * S, ladderDiag * 0.5],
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