// Asset: wooden_jump_box | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// 3-in-1 Baltic Birch Plyometric Jump Box with recessed carry handles, rubber deck, and optional chalk caddy.

export const meta = {
  id: 'wooden_jump_box',
  name: 'Wooden Jump Box',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'plyometric_platform', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'plyo', 'jump_box', 'wood', 'training', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top landing deck center for kettlebells, gym gear, or athlete foot IK placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_ply',
      options: ['birch_ply', 'charred_crossfit', 'pro_studio_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.45,
      max: 0.75,
      step: 0.05
    },
    hasRubberTopAndGuards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkCaddy: {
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
      label: 'Pro 24" Birch Plyo Box',
      values: { colorway: 'birch_ply', accentColor: '', boxHeight: 0.60, hasRubberTopAndGuards: true, hasChalkCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 18" Bare Oak Box',
      values: { colorway: 'pro_studio_oak', accentColor: '', boxHeight: 0.45, hasRubberTopAndGuards: false, hasChalkCaddy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 30" CrossFit Rig',
      values: { colorway: 'charred_crossfit', accentColor: '', boxHeight: 0.75, hasRubberTopAndGuards: true, hasChalkCaddy: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Gym Timer Edition',
      values: { colorway: 'charred_crossfit', accentColor: '#FF9E2C', boxHeight: 0.60, hasRubberTopAndGuards: true, hasChalkCaddy: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio 20" Chalk Edition',
      values: { colorway: 'birch_ply', accentColor: '#00E5FF', boxHeight: 0.50, hasRubberTopAndGuards: false, hasChalkCaddy: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_kettlebell',
    'adjustable_gym_bench',
    'olympic_barbell_rack',
    'rubber_medicine_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_ply', 'charred_crossfit', 'pro_studio_oak'], 'birch_ply');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.45, 0.75, 0.60);
  const hasRubberTopAndGuards = options.hasRubberTopAndGuards !== undefined ? Boolean(options.hasRubberTopAndGuards) : true;
  const hasChalkCaddy = options.hasChalkCaddy !== undefined ? Boolean(options.hasChalkCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasRubberTopAndGuards, hasChalkCaddy, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    birch_ply:        { wood: '#CFA778', woodDark: '#9A6F42', rubber: '#2B3038', steel: '#4A5260', bolt: '#D4A24C', chalk: '#F2F5F8', glow: '#FF9E2C' },
    charred_crossfit: { wood: '#5A4638', woodDark: '#382B22', rubber: '#22262C', steel: '#363C46', bolt: '#C4CDD6', chalk: '#EEF2F6', glow: '#FF3B6B' },
    pro_studio_oak:   { wood: '#9C6B3F', woodDark: '#6E4726', rubber: '#323842', steel: '#B8C4D0', bolt: '#D4A24C', chalk: '#F6F3EC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_ply;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const deckH = 0.042 * S;
  const plinthH = 0.048 * S;
  const totalBoxH = boxHeight * S;
  const bodyH = totalBoxH - footH - deckH + 0.008 * S;
  const boxW = Math.max(0.54, boxHeight * 0.96) * S;
  const boxD = Math.max(0.46, boxHeight * 0.82) * S;
  const matThick = hasRubberTopAndGuards ? 0.016 * S : 0;
  const topDeckY = footH + bodyH - 0.008 * S + deckH * 0.5;
  const topSurfaceY = footH + bodyH - 0.008 * S + deckH + matThick;
  const handleY = footH + bodyH * 0.68;

  const L = strictLayout({
    S, footH, deckH, plinthH, totalBoxH, bodyH, boxW, boxD,
    matThick, topDeckY, topSurfaceY, handleY,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.50),
    heightInches: Math.round(boxHeight / 0.0254)
  });

  const matWood = makeMat('mat_plyo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_plyo_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_plyo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_plyo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBolt = makeMat('mat_plyo_bolt', 'metal_hardware', {
    color: pal.bolt, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChalk = makeMat('mat_plyo_chalk', 'stone_mineral', {
    color: pal.chalk, roughness: 0.90, metalness: 0.0
  });
  const matGlow = makeMat('mat_plyo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_ply;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plyo_wood) matByName.mat_plyo_wood.color.set(p.wood);
    if (matByName.mat_plyo_wood_dark) matByName.mat_plyo_wood_dark.color.set(p.woodDark);
    if (matByName.mat_plyo_rubber) matByName.mat_plyo_rubber.color.set(p.rubber);
    if (matByName.mat_plyo_steel) matByName.mat_plyo_steel.color.set(p.steel);
    if (matByName.mat_plyo_bolt) matByName.mat_plyo_bolt.color.set(p.bolt);
    if (matByName.mat_plyo_chalk) matByName.mat_plyo_chalk.color.set(p.chalk);
    if (matByName.mat_plyo_glow) {
      matByName.mat_plyo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plyo_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_plyo_glow, gHex, 1.40);
    }
  });

  // Primary Massing: Core plywood body, stepped top landing deck, and reinforced base plinth
  const coreGeo = makeRoundedBox(L.boxW, L.bodyH, L.boxD, 0.018 * S, 2, L.smoothness);
  const coreMesh = markNamedPart(makeMesh('plyo_core_body', coreGeo, matWood));
  coreMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, L.deckH, L.boxD + 0.016 * S, 0.014 * S, 2, 2.35));
  const deckMesh = markNamedPart(makeMesh('plyo_top_deck', deckGeo, matWoodDark));
  deckMesh.position.set(0, L.topDeckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.018 * S, L.plinthH, L.boxD + 0.018 * S, 0.012 * S, 2, 2.45));
  const plinthMesh = markNamedPart(makeMesh('plyo_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Four Anti-Slip Floor Feet
  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`plyo_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber));
      foot.position.set(sx * (L.boxW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Recessed Carry-Handle Cutouts (+X and -X sides) with internal steel grip bars
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handleGeo = makeRecessedPanel(0.036 * S, 0.092 * S, 0.21 * S, 0.018 * S, 0.020 * S, 0.006 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const handleRecess = markNamedPart(makeMesh(`plyo_handle_recess_${tag}`, handleGeo, matWoodDark));
    handleRecess.position.set(sgn * (L.boxW * 0.5 + 0.010 * S), L.handleY, 0);
    animGroup.add(handleRecess);
    handleGeo.dispose();

    const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.165 * S, 0.006 * S, 1, 2.4));
    const gripBar = makeMesh(`plyo_handle_bar_${tag}`, gripBarGeo, matSteel);
    gripBar.position.set(sgn * (L.boxW * 0.5 + 0.017 * S), L.handleY + 0.018 * S, 0);
    animGroup.add(gripBar);
    gripBarGeo.dispose();
  }

  // Countersunk Joinery Bolts on Front (+Z) and Back (-Z) Edges
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const boltRows = [L.footH + L.bodyH * 0.26, L.footH + L.bodyH * 0.78];
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      for (const [rIdx, by] of boltRows.entries()) {
        const bolt = makeMesh(`plyo_bolt_${fTag}_${sTag}_${rIdx + 1}`, boltGeo, matBolt);
        bolt.position.set(sx * (L.boxW * 0.5 - 0.042 * S), by, sz * (L.boxD * 0.5 + 0.002 * S));
        animGroup.add(bolt);
      }
    }
  }
  boltGeo.dispose();

  // Rear Structural Batten Cleats (Back 3/4 Detail)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.74, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const [cIdx, cy] of [[1, L.footH + L.bodyH * 0.24], [2, L.footH + L.bodyH * 0.76]]) {
    const cleat = markNamedPart(makeMesh(`plyo_rear_cleat_${cIdx}`, cleatGeo, matWoodDark));
    cleat.position.set(0, cy, -L.boxD * 0.5 - 0.004 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // Front LED Height/Rep Status Strip Bezel (Localized Night Accent)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const ledBezel = markNamedPart(makeMesh('plyo_led_bezel', ledBezelGeo, matSteel));
  ledBezel.position.set(0, L.footH + L.bodyH - 0.052 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.125 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('plyo_led_lens', ledLensGeo, matGlow, false));
  ledLens.position.set(0, L.footH + L.bodyH - 0.052 * S, L.boxD * 0.5 + 0.015 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Optional Structure 1: Anti-Slip Ribbed Rubber Top Deck + Steel Corner Bumper Guards
  let topDecalHost = deckMesh;
  if (hasRubberTopAndGuards) {
    const rubberMatGeo = makeRoundedBox(L.boxW - 0.036 * S, L.matThick + 0.004 * S, L.boxD - 0.036 * S, 0.008 * S, 2, 2.5);
    const rubberMatMesh = markNamedPart(makeMesh('plyo_rubber_top_mat', rubberMatGeo, matRubber));
    rubberMatMesh.position.set(0, L.topSurfaceY - L.matThick * 0.5 - 0.002 * S, 0);
    animGroup.add(rubberMatMesh);
    rubberMatGeo.dispose();
    topDecalHost = rubberMatMesh;

    const ribGeo = makeRoundedBox(L.boxW * 0.64, 0.007 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    for (const [rIdx, rz] of [[-0.34, -1], [-0.24, -1], [0.24, 1], [0.34, 1]].entries()) {
      const rib = makeMesh(`plyo_grip_rib_${rIdx + 1}`, ribGeo, matSteel);
      rib.position.set(0, L.topSurfaceY + 0.0025 * S, rz[0] * L.boxD);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.018 * S, 0.018 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]],
      0.062 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const bBoltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bracket = markNamedPart(makeMesh(`plyo_corner_bracket_${cTag}`, bracketGeo, matSteel));
        bracket.position.set(sx * (L.boxW * 0.5 + 0.014 * S), L.topDeckY - 0.006 * S, sz * (L.boxD * 0.5 + 0.014 * S));
        if (sx > 0 && sz > 0) bracket.rotation.y = Math.PI;
        else if (sx < 0 && sz > 0) bracket.rotation.y = -Math.PI * 0.5;
        else if (sx > 0 && sz < 0) bracket.rotation.y = Math.PI * 0.5;
        animGroup.add(bracket);

        const bBolt = makeMesh(`plyo_bracket_bolt_${cTag}`, bBoltGeo, matBolt);
        bBolt.position.set(sx * (L.boxW * 0.5 + 0.015 * S), L.topDeckY - 0.006 * S, sz * (L.boxD * 0.5 - 0.018 * S));
        animGroup.add(bBolt);
      }
    }
    bracketGeo.dispose();
    bBoltGeo.dispose();
  }

  // Optional Structure 2: Asymmetric Side Chalk Caddy (+X) & Resistance Band Anchor Ring (-X)
  if (hasChalkCaddy) {
    const trayW = 0.125 * S;
    const trayH = 0.085 * S;
    const trayD = 0.165 * S;
    const trayX = L.boxW * 0.5 + trayW * 0.5 + 0.024 * S;
    const trayY = L.footH + L.bodyH * 0.36;
    const trayZ = -0.05 * S;

    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.016 * S, trayH * 0.72, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('plyo_chalk_tray', trayGeo, matSteel));
    trayMesh.position.set(trayX, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const [sIdx, szOff] of [[1, -0.045 * S], [2, 0.045 * S]]) {
      makeStrutBetween(
        `plyo_chalk_bracket_${sIdx}`,
        [L.boxW * 0.5 - 0.012 * S, trayY - 0.010 * S, trayZ + szOff],
        [trayX - trayW * 0.5 + 0.012 * S, trayY - 0.010 * S, trayZ + szOff],
        0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const chalkGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.072 * S, 0.008 * S, 1, 2.2);
    const chalkMesh = markNamedPart(makeMesh('plyo_chalk_block', chalkGeo, matChalk));
    chalkMesh.position.set(trayX, trayY + 0.014 * S, trayZ + 0.010 * S);
    chalkMesh.rotation.set((rand() - 0.5) * 0.06, 0.22 + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
    animGroup.add(chalkMesh);
    chalkGeo.dispose();

    const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.068 * S, 0.005 * S, 1, 2.6));
    const anchorPlate = makeMesh('plyo_band_anchor_plate', anchorPlateGeo, matSteel);
    anchorPlate.position.set(-L.boxW * 0.5 - 0.004 * S, L.footH + L.bodyH * 0.26, 0.06 * S);
    animGroup.add(anchorPlate);
    anchorPlateGeo.dispose();

    const rRing = 0.032 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008 * S, 8, 16);
    const bandRing = markNamedPart(makeMesh('plyo_band_anchor_ring', ringGeo, matBolt));
    bandRing.rotation.y = Math.PI * 0.5;
    bandRing.position.set(-L.boxW * 0.5 - 0.022 * S, L.footH + L.bodyH * 0.23, 0.06 * S);
    animGroup.add(bandRing);
    ringGeo.dispose();
  }

  // Decals: Front Stencil Height Graphic, Back Spec Badge, Top Landing Target
  const matFrontStencil = makeCanvasDecal('mat_plyo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 112px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.heightInches}"`, w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(48, h * 0.68, w - 96, 8);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PLYO BOX PRO', w * 0.5, h * 0.82, w - 64);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('plyo_height_stencil_front', coreMesh, matFrontStencil, [L.boxW * 0.56, L.bodyH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackSpec = makeCanvasDecal('mat_plyo_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 200 KG', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(`3-IN-1 · ${L.heightInches} INCH`, w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('plyo_spec_plate_back', coreMesh, matBackSpec, [L.boxW * 0.52, L.bodyH * 0.28], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopTarget = makeCanvasDecal('mat_plyo_top_target', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.5, h * 0.32);
    ctx2d.moveTo(w * 0.5, h * 0.68);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.moveTo(w * 0.14, h * 0.5);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.moveTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.86, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.08 });

  mountSurfaceDecal('plyo_top_target_decal', topDecalHost, matTopTarget, [L.boxW * 0.44, L.boxD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addAutoCollider(animGroup, {
    name: 'col_plyo_box_body',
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