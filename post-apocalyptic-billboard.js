// Asset: post_apocalyptic_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'post_apocalyptic_billboard',
  name: 'Post-Apocalyptic Roadside Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'world_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['billboard', 'signage', 'post_apocalyptic', 'wasteland', 'roadside', 'luminaire', 'rust'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top billboard frame crest for salvage beacons, antennas, or perched props',
    slot_1: 'Front maintenance catwalk deck for lanterns, toolkits, or wasteland gear',
    slot_2: 'Roadside concrete slab footing for debris, fuel cans, or warning cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_oasis',
      options: ['rusted_oasis', 'hazard_amber', 'toxic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasCatwalkAndLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSalvageExtras: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Oasis Billboard',
      values: { colorway: 'rusted_oasis', accentColor: '', boardWidth: 3.2, hasCatwalkAndLamps: true, hasSalvageExtras: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Salvaged Sign',
      values: { colorway: 'hazard_amber', accentColor: '', boardWidth: 2.6, hasCatwalkAndLamps: false, hasSalvageExtras: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Highway Megaboard',
      values: { colorway: 'rusted_oasis', accentColor: '', boardWidth: 3.8, hasCatwalkAndLamps: true, hasSalvageExtras: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Wasteland Night Beacon',
      values: { colorway: 'toxic_cobalt', accentColor: '#00E5FF', boardWidth: 3.2, hasCatwalkAndLamps: true, hasSalvageExtras: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Scrap Board',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', boardWidth: 3.4, hasCatwalkAndLamps: false, hasSalvageExtras: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wasteland_road_barricade',
    'rusted_fuel_drum_cluster',
    'scrap_street_lantern',
    'broken_highway_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_oasis', 'hazard_amber', 'toxic_cobalt'], 'rusted_oasis');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.6, 3.8, 3.2);
  const hasCatwalkAndLamps = options.hasCatwalkAndLamps !== undefined ? Boolean(options.hasCatwalkAndLamps) : true;
  const hasSalvageExtras = options.hasSalvageExtras !== undefined ? Boolean(options.hasSalvageExtras) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasCatwalkAndLamps, hasSalvageExtras, nightMode, scale: scaleVal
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
    rusted_oasis: {
      concrete: '#7B776F',
      rust: '#8A4E32',
      iron: '#3A414A',
      scrap: '#D49A3A',
      wood: '#7A5B3E',
      posterBg: '#E6D6B8',
      posterBanner: '#2F6F73',
      posterStripe: '#C94B38',
      glow: '#FF9E2C'
    },
    hazard_amber: {
      concrete: '#6F6D68',
      rust: '#7A4A2E',
      iron: '#343A42',
      scrap: '#E0A82E',
      wood: '#6B4C32',
      posterBg: '#DFCFAF',
      posterBanner: '#3A414A',
      posterStripe: '#D97B29',
      glow: '#FFBE42'
    },
    toxic_cobalt: {
      concrete: '#6A7178',
      rust: '#5C4D4B',
      iron: '#2E3540',
      scrap: '#4E8296',
      wood: '#5E5146',
      posterBg: '#D4DCD8',
      posterBanner: '#284B63',
      posterStripe: '#3B9E8C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_oasis;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45),
    plinthW: (boardWidth + 0.56) * S,
    plinthH: 0.16 * S,
    plinthD: 1.48 * S,
    footW: 0.68 * S,
    footH: 0.34 * S,
    footD: 0.68 * S,
    postX: boardWidth * 0.33 * S,
    postW: 0.18 * S,
    postD: 0.22 * S,
    boardW: boardWidth * S,
    boardH: 1.54 * S,
    boardD: 0.24 * S,
    boardCenterY: 2.54 * S,
    boardBotY: (2.54 - 0.77) * S,
    boardTopY: (2.54 + 0.77) * S,
    postBaseY: (0.16 + 0.34 - 0.02) * S,
    postTopY: (2.54 - 0.77 + 0.14) * S,
    catwalkY: 1.66 * S,
    catwalkW: (boardWidth + 0.18) * S,
    catwalkD: 0.52 * S,
    catwalkZ: (0.12 + 0.26) * S
  });

  const matConcrete = makeMat('mat_bb_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matRust = makeMat('mat_bb_rust', 'primary_surface', {
    color: pal.rust,
    roughness: 0.68,
    metalness: 0.28,
    hdrMetalness: 0.52,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_bb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matScrap = makeMat('mat_bb_scrap', 'secondary_trim', {
    color: pal.scrap,
    roughness: 0.46,
    metalness: 0.18,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_bb_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_bb_glass', 'glass_clear', {
    color: '#A8D8EA',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_bb_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_oasis;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bb_concrete) matByName.mat_bb_concrete.color.set(p.concrete);
    if (matByName.mat_bb_rust) matByName.mat_bb_rust.color.set(p.rust);
    if (matByName.mat_bb_iron) matByName.mat_bb_iron.color.set(p.iron);
    if (matByName.mat_bb_scrap) matByName.mat_bb_scrap.color.set(p.scrap);
    if (matByName.mat_bb_wood) matByName.mat_bb_wood.color.set(p.wood);
    if (matByName.mat_bb_lamp_glow) {
      matByName.mat_bb_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_bb_lamp_glow, g, 0.22);
      setNightEmissive(matByName.mat_bb_lamp_glow, g, 1.65);
    }
    if (matByName.mat_bb_poster_front) {
      setDayEmissive(matByName.mat_bb_poster_front, g, 0.04);
      setNightEmissive(matByName.mat_bb_poster_front, g, 0.26);
    }
  });

  // --- Base Roadside Slab & Concrete Pier Footings ---
  const slabGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, L.smoothness);
  const slabMesh = markNamedPart(makeMesh('billboard_road_slab', slabGeo, matConcrete));
  slabMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.05 * S, 2, L.smoothness, 0.84));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.64, 0.05 * S, L.footD * 0.64, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.032 * S, 6);
  const postH = L.postTopY - L.postBaseY;
  const postWebGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.48, postH, L.postD, 0.016 * S, 2, 2.5));
  const postFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, 0.048 * S, 0.012 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`billboard_footing_${tag}`, footGeo, matConcrete));
    foot.position.set(px, L.plinthH + L.footH * 0.5 - 0.02 * S, 0);
    animGroup.add(foot);

    const plate = makeMesh(`billboard_base_plate_${tag}`, basePlateGeo, matIron);
    plate.position.set(px, L.postBaseY + 0.025 * S, 0);
    animGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`billboard_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matIron);
        bolt.position.set(px + bx * 0.14 * S, L.postBaseY + 0.058 * S, bz * 0.14 * S);
        animGroup.add(bolt);
      }
    }

    const pillarWeb = markNamedPart(makeMesh(`billboard_pillar_${tag}`, postWebGeo, matRust));
    pillarWeb.position.set(px, L.postBaseY + postH * 0.5, 0);
    animGroup.add(pillarWeb);

    for (const fz of [-1, 1]) {
      const flange = makeMesh(`billboard_pillar_flange_${tag}_${fz > 0 ? 'f' : 'b'}`, postFlangeGeo, matRust);
      flange.position.set(px, L.postBaseY + postH * 0.5, fz * (L.postD * 0.5 + 0.014 * S));
      animGroup.add(flange);
    }
  }
  footGeo.dispose(); basePlateGeo.dispose(); boltGeo.dispose(); postWebGeo.dispose(); postFlangeGeo.dispose();

  // --- Cross-Bracing, Tie Girder & Electrical Breaker Box ---
  const tieY = L.postBaseY + postH * 0.48;
  const tieGirder = markNamedPart(makeMesh('billboard_tie_girder', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.06 * S, 0.11 * S, 0.12 * S, 0.02 * S, 1, 2.5)), matIron));
  tieGirder.position.set(0, tieY, 0);
  animGroup.add(tieGirder);

  makeStrutBetween('billboard_xbrace_a', [-L.postX, L.postBaseY + 0.16 * S, 0.028 * S], [L.postX, L.boardBotY - 0.04 * S, 0.028 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });
  makeStrutBetween('billboard_xbrace_b', [L.postX, L.postBaseY + 0.16 * S, -0.028 * S], [-L.postX, L.boardBotY - 0.04 * S, -0.028 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });

  const breakerBox = markNamedPart(makeMesh('billboard_breaker_box', makeRecessedPanel(0.28 * S, 0.36 * S, 0.16 * S, 0.03 * S, 0.04 * S, 0.012 * S), matScrap));
  breakerBox.position.set(-L.postX, L.postBaseY + 0.72 * S, L.postD * 0.5 + 0.09 * S);
  animGroup.add(breakerBox);

  const breakerLed = makeMesh('billboard_breaker_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
  breakerLed.position.set(-L.postX + 0.06 * S, L.postBaseY + 0.80 * S, L.postD * 0.5 + 0.16 * S);
  animGroup.add(breakerLed);

  const conduitGeo = makeTaperedTube(
    [
      [-L.postX, L.postBaseY + 0.88 * S, L.postD * 0.5 + 0.06 * S],
      [-L.postX - 0.06 * S, L.postBaseY + 1.18 * S, L.postD * 0.5 + 0.04 * S],
      [-L.postX - 0.04 * S, L.boardBotY + 0.06 * S, L.postD * 0.5 - 0.02 * S]
    ],
    0.018 * S, 10, 6
  );
  animGroup.add(makeMesh('billboard_power_conduit', conduitGeo, matIron));
  conduitGeo.dispose();

  // --- Main Billboard Frame Housing, Backing & 512px Weathered Poster ---
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.12 * S, 0.085 * S, 0.024 * S);
  const frameMesh = markNamedPart(makeMesh('billboard_frame_housing', frameGeo, matRust));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backingGeo = makeRoundedBox(L.boardW - 0.22 * S, L.boardH - 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5);
  const backingMesh = markNamedPart(makeMesh('billboard_backing_board', backingGeo, matWood));
  backingMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.095 * S);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, L.boardD + 0.04 * S, 0.02 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const gx = sx * (L.boardW * 0.5 - 0.08 * S);
      const gy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.08 * S);
      const gus = makeMesh(`billboard_corner_gusset_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, gussetGeo, matIron);
      gus.position.set(gx, gy, 0);
      animGroup.add(gus);

      const riv = makeMesh(`billboard_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matScrap);
      riv.position.set(gx - sx * 0.04 * S, gy - sy * 0.04 * S, L.boardD * 0.5 + 0.026 * S);
      animGroup.add(riv);
    }
  }
  gussetGeo.dispose(); rivetGeo.dispose();

  const matPosterFront = makeCanvasDecal('mat_bb_poster_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    // Sun-bleached retro stripes
    ctx2d.fillStyle = pal.posterBanner;
    ctx2d.fillRect(0, 0, w, h * 0.36);
    ctx2d.fillStyle = pal.posterStripe;
    ctx2d.fillRect(0, h * 0.36, w, h * 0.11);

    // Vintage border
    ctx2d.strokeStyle = '#3A322A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Retro sun emblem on left
    ctx2d.fillStyle = pal.scrap;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.17, h * 0.68, h * 0.17, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A322A';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    // Main faded retro headline
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OASIS 77', w * 0.52, h * 0.20, w - 72);

    ctx2d.fillStyle = '#2B2622';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SAFE WATER · 12 MI', w * 0.60, h * 0.62, w * 0.62);

    ctx2d.fillStyle = '#5C4430';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SECTOR 4 OUTPOST', w * 0.60, h * 0.80, w * 0.62);

    // Rust & weather streaks
    ctx2d.fillStyle = 'rgba(110, 56, 28, 0.34)';
    for (let i = 0; i < 9; i++) {
      const rx = 24 + i * 54;
      ctx2d.fillRect(rx, 0, 10 + (i % 3) * 6, 38 + (i % 4) * 26);
    }

    // Torn corner shadow (top-right)
    ctx2d.fillStyle = '#5A4330';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 78, 0);
    ctx2d.lineTo(w, 0);
    ctx2d.lineTo(w, 72);
    ctx2d.closePath();
    ctx2d.fill();

    // Hand-painted survivor graffiti slash
    ctx2d.save();
    ctx2d.translate(w * 0.72, h * 0.42);
    ctx2d.rotate(-0.16);
    ctx2d.fillStyle = '#B82828';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('OUT OF WATER!', 0, 0, 220);
    ctx2d.restore();
  }, {
    width: 512,
    height: 256,
    roughness: 0.74,
    metalness: 0.04,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.26,
    nightUseAccent: true
  });

  mountSurfaceDecal('billboard_poster_front', backingMesh, matPosterFront, [L.boardW - 0.26 * S, L.boardH - 0.26 * S], {
    face: '+z',
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  // --- Back-3/4 Architectural Truss, Horizontal Girders & Rear Knee Braces ---
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.boardH - 0.14 * S, 0.09 * S, 0.014 * S, 1, 2.5));
  for (let ri = 0; ri < 4; ri++) {
    const rx = -L.boardW * 0.36 + (ri / 3) * (L.boardW * 0.72);
    const rib = makeMesh(`billboard_rear_rib_${ri + 1}`, rearRibGeo, matIron);
    rib.position.set(rx, L.boardCenterY, -L.boardD * 0.5 - 0.035 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.16 * S, 0.095 * S, 0.09 * S, 0.016 * S, 1, 2.5));
  for (const [bi, by] of [[1, L.boardCenterY + L.boardH * 0.26], [2, L.boardCenterY - L.boardH * 0.26]]) {
    const beam = makeMesh(`billboard_rear_girder_${bi}`, rearBeamGeo, matRust);
    beam.position.set(0, by, -L.boardD * 0.5 - 0.105 * S);
    animGroup.add(beam);
  }
  rearBeamGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `billboard_rear_brace_${tag}`,
      [sx * L.postX, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 - 0.10 * S],
      [sx * L.postX, L.postBaseY + 0.18 * S, -L.footD * 0.32],
      0.036 * S,
      matIron,
      { parent: animGroup, embed: 0.03 * S }
    );
  }

  // --- Structure Knob 1: Maintenance Catwalk, Access Ladder & Floodlight Bar ---
  if (hasCatwalkAndLamps) {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, 0.08 * S, L.catwalkD, 0.018 * S, 2, 2.5));
    const catwalkDeck = markNamedPart(makeMesh('billboard_catwalk_deck', deckGeo, matIron));
    catwalkDeck.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(catwalkDeck);
    deckGeo.dispose();

    const plankGeo = makeRoundedBox(L.catwalkW - 0.14 * S, 0.026 * S, 0.10 * S, 0.006 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
      const slat = makeMesh(`billboard_catwalk_slat_${pi + 1}`, plankGeo, matRust);
      slat.position.set(0, L.catwalkY + 0.048 * S, L.catwalkZ - 0.14 * S + pi * 0.14 * S);
      animGroup.add(slat);
    }
    plankGeo.dispose();

    for (const [ci, cx] of [[1, -L.postX], [2, 0], [3, L.postX]]) {
      makeStrutBetween(
        `catwalk_bracket_${ci}`,
        [cx, L.catwalkY - 0.42 * S, L.postD * 0.35],
        [cx, L.catwalkY - 0.02 * S, L.catwalkZ + L.catwalkD * 0.36],
        0.028 * S,
        matIron,
        { parent: animGroup, embed: 0.025 * S }
      );
    }

    const railH = 0.56 * S;
    const railZ = L.catwalkZ + L.catwalkD * 0.5 - 0.035 * S;
    const stanchionGeo = makeRoundedBox(0.038 * S, railH, 0.038 * S, 0.008 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
      const sxPos = -L.catwalkW * 0.46 + (si / 3) * (L.catwalkW * 0.92);
      const st = makeMesh(`catwalk_stanchion_${si + 1}`, stanchionGeo, matIron);
      st.position.set(sxPos, L.catwalkY + railH * 0.5, railZ);
      animGroup.add(st);
    }
    stanchionGeo.dispose();

    const topRail = makeMesh('catwalk_handrail_top', makeRoundedBox(L.catwalkW - 0.06 * S, 0.042 * S, 0.046 * S, 0.012 * S, 1, 2.5), matRust);
    topRail.position.set(0, L.catwalkY + railH, railZ);
    const midRail = makeMesh('catwalk_handrail_mid', makeRoundedBox(L.catwalkW - 0.10 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matIron);
    midRail.position.set(0, L.catwalkY + railH * 0.52, railZ);
    animGroup.add(topRail, midRail);

    // Side maintenance ladder (asymmetric left side)
    const ladX = L.postX + 0.32 * S;
    const ladBotY = L.plinthH;
    const ladTopY = L.catwalkY + 0.04 * S;
    const ladH = ladTopY - ladBotY;
    const ladZ = L.catwalkZ - 0.04 * S;
    const ladRailGeo = makeRoundedBox(0.036 * S, ladH, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const lr = makeMesh(`ladder_rail_${sgn > 0 ? 'l' : 'r'}`, ladRailGeo, matIron);
      lr.position.set(ladX + sgn * 0.16 * S, ladBotY + ladH * 0.5, ladZ);
      animGroup.add(lr);
    }
    ladRailGeo.dispose();

    const rungGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let ri = 0; ri < 5; ri++) {
      const rung = makeMesh(`ladder_rung_${ri + 1}`, rungGeo, matRust);
      rung.position.set(ladX, ladBotY + 0.24 * S + ri * 0.28 * S, ladZ);
      if (ri === 2) rung.rotation.z = 0.065;
      animGroup.add(rung);
    }
    rungGeo.dispose();

    // 3 Overhead Floodlight Arms, Hoods & Emissive Bulbs
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.22 * S, 0.032 * S, 2, 2.4, 0.72));
    const bulbGeo = new THREE.SphereGeometry(0.058 * S, 10, 8);
    const lensGeo = makeRoundedBox(0.22 * S, 0.024 * S, 0.16 * S, 0.008 * S, 1, 2.4);

    for (const [li, lx, crookedRoll] of [
      [1, -L.boardW * 0.32, 0.0],
      [2, 0, -0.04],
      [3, L.boardW * 0.32, 0.24]
    ]) {
      const armPts = [
        [lx, L.boardTopY - 0.04 * S, 0.02 * S],
        [lx, L.boardTopY + 0.24 * S, 0.18 * S],
        [lx, L.boardTopY + 0.26 * S, 0.52 * S],
        [lx, L.boardTopY + 0.14 * S, 0.62 * S]
      ];
      const armGeo = makeTaperedTube(armPts, 0.022 * S, 12, 6);
      animGroup.add(makeMesh(`floodlight_arm_${li}`, armGeo, matIron));
      armGeo.dispose();

      const hood = markNamedPart(makeMesh(`floodlight_hood_${li}`, hoodGeo, matIron));
      hood.position.set(lx, L.boardTopY + 0.10 * S, 0.62 * S);
      hood.rotation.set(0.42, 0, crookedRoll);
      animGroup.add(hood);

      const bulb = makeMesh(`floodlight_bulb_${li}`, bulbGeo, matGlow, false);
      bulb.position.set(lx, L.boardTopY + 0.05 * S, 0.59 * S);
      animGroup.add(bulb);

      const lens = makeMesh(`floodlight_lens_${li}`, lensGeo, matGlass, false);
      lens.position.set(lx, L.boardTopY + 0.03 * S, 0.58 * S);
      lens.rotation.set(0.42, 0, crookedRoll);
      animGroup.add(lens);
    }
    hoodGeo.dispose(); bulbGeo.dispose(); lensGeo.dispose();
  }

  // --- Structure Knob 2: Asymmetric Salvage Extras & Wasteland Rubble ---
  if (hasSalvageExtras) {
    // Corrugated scrap patch riveted over bottom-right corner
    const patchMesh = markNamedPart(makeMesh('billboard_salvage_patch', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matScrap));
    patchMesh.position.set(-L.boardW * 0.36, L.boardBotY + 0.24 * S, L.boardD * 0.5 + 0.024 * S);
    patchMesh.rotation.z = -0.06;
    animGroup.add(patchMesh);

    // Dangling broken hazard sign hung by twin iron chains (zero floating)
    const hangX = L.boardW * 0.34;
    const hangY = L.boardBotY - 0.34 * S;
    const hangZ = -0.04 * S;
    const hangPlate = markNamedPart(makeMesh('billboard_hanging_hazard', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.28 * S, 0.038 * S, 0.008 * S, 1, 2.5)), matScrap));
    hangPlate.position.set(hangX, hangY, hangZ);
    hangPlate.rotation.z = -0.14;
    animGroup.add(hangPlate);

    makeStrutBetween('hazard_chain_l', [hangX + 0.22 * S, L.boardBotY + 0.02 * S, hangZ], [hangX + 0.22 * S, hangY + 0.10 * S, hangZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('hazard_chain_r', [hangX - 0.22 * S, L.boardBotY + 0.02 * S, hangZ], [hangX - 0.22 * S, hangY + 0.16 * S, hangZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const matHazardDecal = makeCanvasDecal('mat_bb_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E0A82E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#24272B';
      for (let i = -2; i < 8; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * 42, 0);
        ctx2d.lineTo(i * 42 + 20, 0);
        ctx2d.lineTo(i * 42 - 14, h);
        ctx2d.lineTo(i * 42 - 34, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#E0A82E';
      ctx2d.fillRect(26, 26, w - 52, h - 52);
      ctx2d.fillStyle = '#24272B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w - 72);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('billboard_hazard_stencil', hangPlate, matHazardDecal, [0.54 * S, 0.22 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Asymmetric salvage communications antenna on top-right frame
    const antX = -L.boardW * 0.42;
    const antBaseY = L.boardTopY - 0.02 * S;
    const antTopY = L.boardTopY + 0.68 * S;
    makeStrutBetween('salvage_antenna_mast', [antX, antBaseY, 0], [antX - 0.04 * S, antTopY, -0.02 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('salvage_antenna_cross_1', [antX - 0.22 * S, antTopY - 0.14 * S, -0.02 * S], [antX + 0.16 * S, antTopY - 0.16 * S, -0.02 * S], 0.011 * S, matRust, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('salvage_antenna_cross_2', [antX - 0.16 * S, antTopY - 0.28 * S, -0.02 * S], [antX + 0.12 * S, antTopY - 0.26 * S, -0.02 * S], 0.011 * S, matRust, { parent: animGroup, embed: 0.01 * S });
    const antBeacon = makeMesh('salvage_antenna_beacon', new THREE.SphereGeometry(0.036 * S, 8, 6), matGlow, false);
    antBeacon.position.set(antX - 0.04 * S, antTopY + 0.025 * S, -0.02 * S);
    animGroup.add(antBeacon);

    // Base concrete rubble chunks clamped strictly inside slab footprint
    const rubbleSpecs = [
      [1, -L.postX * 0.48, 0.36 * S, 0.19 * S, 0.55],
      [2, L.postX * 0.36, -0.34 * S, 0.16 * S, -0.72],
      [3, -0.14 * S, 0.42 * S, 0.13 * S, 0.28]
    ];
    for (const [ri, rx, rz, rRad, rotY] of rubbleSpecs) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: 1.32, scaleY: 0.66, scaleZ: 1.05, seed: 19 + ri * 7
      })));
      const rubble = makeMesh(`billboard_rubble_${ri}`, rGeo, matConcrete);
      rubble.position.set(rx, L.plinthH + rRad * 0.48, rz);
      rubble.rotation.set((rand() - 0.5) * 0.12, rotY, (rand() - 0.5) * 0.12);
      animGroup.add(rubble);
      rGeo.dispose();
    }
  }

  // --- Standard Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasCatwalkAndLamps ? L.catwalkY + 0.06 * S : L.plinthH, hasCatwalkAndLamps ? L.catwalkZ : 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.postX * 0.5, L.plinthH, 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([frameMesh, backingMesh], {
    name: 'col_billboard_panel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([slabMesh, tieGirder], {
    name: 'col_billboard_base',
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