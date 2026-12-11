// Asset: wooden_cutting_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan end-grain butcher's cutting block with recessed sliding utensil drawer, forged iron hardware,
// lower slatted storage shelf, optional cleaver & knife rack, and localized hearth candle sconce.

export const meta = {
  id: 'wooden_cutting_block',
  name: 'Wooden Cutting Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'kitchen', 'butcher', 'wood', 'cutting_block', 'prop', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the end-grain cutting surface for food ingredients, bowls, or tools',
    interior_socket: 'Inside the sliding front utensil drawer for knives, linens, or small pickups',
    slot_1: 'Center of the lower slatted storage shelf for pots, spice jars, or prep crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maple_butcher',
      options: ['maple_butcher', 'walnut_hearth', 'smoked_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.04
    },
    hasCleaverAndRack: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Maple Butcher Block',
      values: { colorway: 'maple_butcher', accentColor: '', blockWidth: 0.78, hasCleaverAndRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Prep Block',
      values: { colorway: 'smoked_oak', accentColor: '', blockWidth: 0.62, hasCleaverAndRack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hearth Butcher Station',
      values: { colorway: 'walnut_hearth', accentColor: '', blockWidth: 1.04, hasCleaverAndRack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Tavern Block',
      values: { colorway: 'walnut_hearth', accentColor: '#FF9E2C', blockWidth: 0.86, hasCleaverAndRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open-Drawer Prep Table',
      values: { colorway: 'maple_butcher', accentColor: '#C93B4B', blockWidth: 0.94, hasCleaverAndRack: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'forged_butcher_cleaver',
    'oak_spice_rack',
    'stone_mortar_pestle',
    'wooden_tavern_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maple_butcher', 'walnut_hearth', 'smoked_oak'], 'maple_butcher');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.62, 1.04, 0.78);
  const hasCleaverAndRack = options.hasCleaverAndRack !== undefined ? Boolean(options.hasCleaverAndRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasCleaverAndRack, openAmount, nightMode, scale: scaleVal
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
    maple_butcher: {
      woodTop: '#C4915A',
      woodFrame: '#8D5B32',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      cloth: '#C93B4B',
      stone: '#8B9096',
      wax: '#FFF4DC',
      flame: '#FF9E2C'
    },
    walnut_hearth: {
      woodTop: '#8C5834',
      woodFrame: '#5C381F',
      iron: '#2F353E',
      brass: '#E2B254',
      steel: '#BCC8D4',
      cloth: '#3B8C5A',
      stone: '#7A8088',
      wax: '#F8ECD0',
      flame: '#FFAE38'
    },
    smoked_oak: {
      woodTop: '#9A744C',
      woodFrame: '#63472E',
      iron: '#363C45',
      brass: '#C99848',
      steel: '#B0BCC8',
      cloth: '#2F6FD6',
      stone: '#7E858E',
      wax: '#F5EAD4',
      flame: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.maple_butcher;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockD = 0.62 * S;
  const blockThick = 0.16 * S;
  const totalH = 0.88 * S;
  const footH = 0.042 * S;
  const apronH = 0.165 * S;
  const apronW = blockW - 0.056 * S;
  const apronD = blockD - 0.056 * S;
  const legW = 0.078 * S;
  const legInsetX = apronW * 0.5 - legW * 0.42;
  const legInsetZ = apronD * 0.5 - legW * 0.42;
  const blockBotY = totalH - blockThick;
  const apronTopY = blockBotY + 0.012 * S;
  const apronBotY = apronTopY - apronH;
  const apronCenterY = apronBotY + apronH * 0.5;
  const legH = apronBotY - footH + 0.022 * S;
  const shelfY = 0.22 * S;
  const shelfRailH = 0.036 * S;
  const shelfSlatH = 0.020 * S;
  const shelfTopY = shelfY + shelfRailH * 0.5 + shelfSlatH;
  const drawerW = apronW - 0.095 * S;
  const drawerH = apronH - 0.054 * S;
  const drawerD = apronD * 0.72;
  const drawerSlideMax = drawerD * 0.66;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, blockW, blockD, blockThick, totalH, footH,
    apronH, apronW, apronD, legW, legInsetX, legInsetZ,
    blockBotY, apronTopY, apronBotY, apronCenterY, legH,
    shelfY, shelfRailH, shelfSlatH, shelfTopY,
    drawerW, drawerH, drawerD, drawerSlideMax, smooth
  });

  const matWoodTop = makeMat('mat_block_wood_top', 'wood_natural', {
    color: pal.woodTop, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodFrame = makeMat('mat_block_wood_frame', 'wood_natural', {
    color: pal.woodFrame, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_block_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWax = makeMat('mat_block_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matFlame = makeMat('mat_block_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maple_butcher;
    const cHex = rHex(applied.accentColor, p.cloth);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_block_wood_top) matByName.mat_block_wood_top.color.set(p.woodTop);
    if (matByName.mat_block_wood_frame) matByName.mat_block_wood_frame.color.set(p.woodFrame);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_steel) matByName.mat_block_steel.color.set(p.steel);
    if (matByName.mat_block_cloth) matByName.mat_block_cloth.color.set(cHex);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_wax) matByName.mat_block_wax.color.set(p.wax);
    if (matByName.mat_block_flame) {
      matByName.mat_block_flame.color.set(fHex);
      setDayEmissive(matByName.mat_block_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_block_flame, fHex, 1.45);
    }
  });

  // 1. Primary Massing: Heavy End-Grain Cutting Block Top
  const blockGeo = makeRoundedBox(L.blockW, L.blockThick, L.blockD, 0.022 * S, 2, L.smooth);
  const blockTop = markNamedPart(makeMesh('cutting_block_top', blockGeo, matWoodTop));
  blockTop.position.set(0, L.blockBotY + L.blockThick * 0.5, 0);
  animGroup.add(blockTop);
  blockGeo.dispose();

  // End-grain mosaic + juice groove + knife-score surface decal on top (+Y)
  const matGrainDecal = makeCanvasDecal('mat_block_endgrain_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 22;
    const cols = 10;
    const rows = 8;
    const cellW = (w - pad * 2) / cols;
    const cellH = (h - pad * 2) / rows;
    const tones = ['#C6925A', '#B57F47', '#D09F69', '#A8713C', '#BE8952'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = tones[(r * 3 + c * 7) % tones.length];
        ctx2d.fillRect(pad + c * cellW + 1, pad + r * cellH + 1, cellW - 2, cellH - 2);
      }
    }
    ctx2d.strokeStyle = 'rgba(62, 34, 14, 0.72)';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(pad - 4, pad - 4, w - pad * 2 + 8, h - pad * 2 + 8);
    ctx2d.strokeStyle = 'rgba(255, 232, 195, 0.32)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(pad + 3, pad + 3, w - pad * 2 - 6, h - pad * 2 - 6);
    ctx2d.strokeStyle = 'rgba(72, 42, 20, 0.36)';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 14; i++) {
      const x1 = w * 0.28 + (i * 19) % Math.floor(w * 0.44);
      const y1 = h * 0.30 + (i * 29) % Math.floor(h * 0.38);
      ctx2d.beginPath();
      ctx2d.moveTo(x1 - 24, y1 - 8);
      ctx2d.lineTo(x1 + 28, y1 + 10);
      ctx2d.stroke();
    }
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('block_top_grain_decal', blockTop, matGrainDecal, [L.blockW * 0.88, L.blockD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Recessed Apron Cabinet (true hollow front cavity for drawer)
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.036 * S, L.apronD * 0.78, 0.012 * S, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('block_apron_cabinet', apronGeo, matWoodFrame));
  apronMesh.position.set(0, L.apronCenterY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Rear maker's brass nameplate decal (-Z face for back-3/4 detail)
  const matRearPlateDecal = makeCanvasDecal('mat_block_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN BLOCK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('block_rear_nameplate', apronMesh, matRearPlateDecal, [0.24 * S, 0.082 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Four Tapered Legs + Grounded Forged Iron Ferrules + Corner Iron Brackets & Brass Rivets
  const legGeo = makeRoundedBox(L.legW, L.legH, L.legW, 0.012 * S, 2, 2.4, 0.90);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.014 * S, L.footH + 0.012 * S, L.legW + 0.014 * S, 0.010 * S, 1, 2.8));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.blockThick * 0.62, 0.056 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`block_leg_${sideTag}`, legGeo, matWoodFrame);
      leg.position.set(sx * L.legInsetX, L.footH + L.legH * 0.5 - 0.006 * S, sz * L.legInsetZ);
      animGroup.add(leg);

      const foot = makeMesh(`block_foot_${sideTag}`, footGeo, matIron);
      foot.position.set(sx * L.legInsetX, (L.footH + 0.012 * S) * 0.5, sz * L.legInsetZ);
      animGroup.add(foot);

      const strap = makeMesh(`block_corner_strap_${sideTag}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.blockW * 0.5 - 0.014 * S), L.blockBotY + L.blockThick * 0.48, sz * (L.blockD * 0.5 - 0.014 * S));
      animGroup.add(strap);

      for (const ry of [-0.026 * S, 0.026 * S]) {
        const rivZ = makeMesh(`block_rivet_z_${sideTag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivZ.position.set(sx * (L.blockW * 0.5 - 0.020 * S), L.blockBotY + L.blockThick * 0.48 + ry, sz * (L.blockD * 0.5 + 0.016 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`block_rivet_x_${sideTag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivX.position.set(sx * (L.blockW * 0.5 + 0.016 * S), L.blockBotY + L.blockThick * 0.48 + ry, sz * (L.blockD * 0.5 - 0.020 * S));
        animGroup.add(rivX);
      }
    }
  }
  legGeo.dispose();
  footGeo.dispose();
  cornerStrapGeo.dispose();

  // Rear forged iron brace straps (-Z)
  const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.apronH + 0.04 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`block_rear_brace_${sx > 0 ? 'l' : 'r'}`, rearBraceGeo, matIron);
    brace.position.set(sx * (L.apronW * 0.34), L.apronCenterY + 0.01 * S, -L.apronD * 0.5 - 0.006 * S);
    animGroup.add(brace);
  }
  rearBraceGeo.dispose();

  // 4. Lower Slatted Storage Shelf (Z-rails & X-rails stepped in Y to avoid coplanar overlap)
  const railXSpan = L.legInsetX * 2 - L.legW * 0.4;
  const railZSpan = L.legInsetZ * 2 - L.legW * 0.4;
  const railXGeo = makeRoundedBox(railXSpan, L.shelfRailH, 0.036 * S, 0.008 * S, 1, 2.4);
  const railZGeo = makeRoundedBox(0.036 * S, L.shelfRailH * 0.88, railZSpan, 0.008 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const rx = makeMesh(`shelf_rail_x_${sz > 0 ? 'f' : 'b'}`, railXGeo, matWoodFrame);
    rx.position.set(0, L.shelfY, sz * L.legInsetZ);
    animGroup.add(rx);
  }
  for (const sx of [-1, 1]) {
    const rz = makeMesh(`shelf_rail_z_${sx > 0 ? 'l' : 'r'}`, railZGeo, matWoodFrame);
    rz.position.set(sx * L.legInsetX, L.shelfY - 0.006 * S, 0);
    animGroup.add(rz);
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const slatCount = 5;
  const slatW = (railXSpan - 0.07 * S) / slatCount - 0.014 * S;
  const slatD = railZSpan + 0.012 * S;
  const slatGeo = makeRoundedBox(slatW, L.shelfSlatH, slatD, 0.006 * S, 1, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const frac = (i / (slatCount - 1)) - 0.5;
    const sx = frac * (railXSpan - 0.09 * S - slatW);
    const slat = makeMesh(`shelf_slat_${i + 1}`, slatGeo, matWoodTop);
    slat.position.set(sx, L.shelfY + L.shelfRailH * 0.5 + L.shelfSlatH * 0.5 - 0.002 * S, 0);
    slat.rotation.y = (rand() - 0.5) * 0.018;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Lower shelf storytelling props: ceramic spice crock + stacked mini prep boards
  const crockGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.068 * S, 0.045 * S],
    [0.064 * S, 0.115 * S],
    [0.052 * S, 0.140 * S],
    [0.058 * S, 0.152 * S],
    [0.046 * S, 0.156 * S],
    [0, 0.156 * S]
  ], 16);
  const crock = markNamedPart(makeMesh('shelf_ceramic_crock', crockGeo, matStone));
  crock.position.set(-L.apronW * 0.24, L.shelfTopY - 0.003 * S, 0.04 * S);
  animGroup.add(crock);
  crockGeo.dispose();

  const crockLidGeo = makeLatheProfile([
    [0, 0],
    [0.050 * S, 0],
    [0.048 * S, 0.014 * S],
    [0.016 * S, 0.020 * S],
    [0.022 * S, 0.034 * S],
    [0, 0.040 * S]
  ], 14);
  const crockLid = makeMesh('shelf_crock_lid', crockLidGeo, matWoodFrame);
  crockLid.position.set(-L.apronW * 0.24, L.shelfTopY + 0.148 * S, 0.04 * S);
  animGroup.add(crockLid);
  crockLidGeo.dispose();

  const miniBoardGeo = makeRoundedBox(0.20 * S, 0.022 * S, 0.14 * S, 0.008 * S, 1, 2.4);
  for (let b = 0; b < 2; b++) {
    const mb = makeMesh(`shelf_prep_board_${b + 1}`, miniBoardGeo, b === 0 ? matWoodTop : matWoodFrame);
    mb.position.set(L.apronW * 0.18, L.shelfTopY + 0.010 * S + b * 0.024 * S, -0.02 * S);
    mb.rotation.y = (b === 0 ? 0.06 : -0.08);
    animGroup.add(mb);
  }
  miniBoardGeo.dispose();

  // 5. Recessed Sliding Utensil Drawer (Zeroed Rest Pose + Prismatic Slide Offset)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.apronCenterY, L.apronD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerSlideMax]);

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.007 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('drawer_tray', drawerTrayGeo, matWoodTop));
  drawerTray.position.set(0, -0.004 * S, -L.drawerD * 0.5 - 0.008 * S);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFrontGeo = makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.009 * S, 1, 2.5);
  const drawerFront = markNamedPart(makeMesh('drawer_front_panel', drawerFrontGeo, matWoodFrame));
  drawerFront.position.set(0, -0.002 * S, 0.004 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const pullBack = makeMesh('drawer_pull_plate', pullBackGeo, matBrass);
  pullBack.position.set(0, -0.002 * S, 0.018 * S);
  drawerOffset.add(pullBack);
  pullBackGeo.dispose();

  const pullCupGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14, Math.PI);
  const pullCup = markNamedPart(makeMesh('drawer_cup_pull', pullCupGeo, matBrass));
  pullCup.rotation.set(Math.PI * 0.5, 0, 0);
  pullCup.position.set(0, 0.002 * S, 0.022 * S);
  drawerOffset.add(pullCup);
  pullCupGeo.dispose();

  for (const sx of [-1, 1]) {
    const pr = makeMesh(`drawer_pull_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    pr.position.set(sx * 0.044 * S, -0.002 * S, 0.026 * S);
    drawerOffset.add(pr);
  }

  // Rolling pin tucked inside the sliding drawer
  const rPin = 0.022 * S;
  const pinGeo = makeLatheProfile([
    [0, -0.145 * S],
    [0.012 * S, -0.142 * S],
    [0.012 * S, -0.095 * S],
    [rPin, -0.088 * S],
    [rPin, 0.088 * S],
    [0.012 * S, 0.095 * S],
    [0.012 * S, 0.142 * S],
    [0, 0.145 * S]
  ], 14);
  const rollingPin = makeMesh('drawer_rolling_pin', pinGeo, matWoodTop);
  rollingPin.rotation.set(0, 0.08, Math.PI * 0.5);
  rollingPin.position.set(0, -L.drawerH * 0.18, -L.drawerD * 0.42);
  drawerOffset.add(rollingPin);
  pinGeo.dispose();

  // 6. Left-Side Forged Iron Towel Rail (+X)
  const railXPos = L.blockW * 0.5 + 0.048 * S;
  const railYPos = L.blockBotY + L.blockThick * 0.50;
  const railHalfZ = L.blockD * 0.32;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `towel_rail_bracket_${sz > 0 ? 'f' : 'b'}`,
      [L.blockW * 0.5 - 0.015 * S, railYPos, sz * railHalfZ],
      [railXPos, railYPos, sz * railHalfZ],
      [0.010 * S, 0.009 * S],
      matIron,
      { embed: 0.008 * S, parent: animGroup }
    );
  }
  makeStrutBetween(
    'towel_rail_bar',
    [railXPos, railYPos, -railHalfZ - 0.02 * S],
    [railXPos, railYPos, railHalfZ + 0.02 * S],
    [0.011 * S, 0.011 * S],
    matIron,
    { embed: 0.004 * S, parent: animGroup }
  );

  // 7. Localized Hearth Brass Candle Sconce (Top Rear-Left Corner — Night Mode Focal Affordance)
  const sconceX = L.blockW * 0.34;
  const sconceZ = -L.blockD * 0.32;
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.064 * S, 0.014 * S],
    [0.052 * S, 0.016 * S],
    [0.042 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const saucer = markNamedPart(makeMesh('hearth_candle_saucer', saucerGeo, matBrass));
  saucer.position.set(sconceX, L.totalH - 0.002 * S, sconceZ);
  animGroup.add(saucer);
  saucerGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.027 * S, 0.062 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.064 * S]
  ], 14);
  const candle = makeMesh('hearth_candle_wax', candleGeo, matWax);
  candle.position.set(sconceX, L.totalH + 0.005 * S, sconceZ);
  animGroup.add(candle);
  candleGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.008 * S],
    [0.012 * S, 0.020 * S],
    [0.006 * S, 0.036 * S],
    [0, 0.048 * S]
  ], 12);
  const flame = markNamedPart(makeMesh('hearth_candle_flame', flameGeo, matFlame, false));
  flame.position.set(sconceX, L.totalH + 0.068 * S, sconceZ);
  animGroup.add(flame);
  flameGeo.dispose();

  // 8. Structure Toggle: Butcher Cleaver, Side Knife Rack, Whetstone & Draped Linen Towel
  if (hasCleaverAndRack) {
    // Draped folded kitchen linen towel hanging over the +X towel bar
    const towelGeo = makeSubdividedSheet(0.22 * S, 0.28 * S, 0.010 * S, {
      segX: 8, segY: 10, topWidthRatio: 0.94, bottomWidthRatio: 1.04,
      curveZ: 0.018 * S, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const towel = markNamedPart(makeMesh('hanging_linen_towel', towelGeo, matCloth));
    towel.rotation.y = Math.PI * 0.5;
    towel.position.set(railXPos + 0.012 * S, railYPos + 0.006 * S, 0);
    animGroup.add(towel);
    towelGeo.dispose();

    // Hero Butcher's Cleaver embedded into the rear-right end-grain surface
    const cleaverGroup = K.makeGroup('butcher_cleaver_group');
    cleaverGroup.position.set(-L.blockW * 0.20, L.totalH - 0.018 * S, -L.blockD * 0.06);
    cleaverGroup.rotation.set(0, 0.42, 0.24);
    animGroup.add(cleaverGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085 * S, 0],
      [0.085 * S, 0.012 * S],
      [0.090 * S, 0.115 * S],
      [-0.075 * S, 0.110 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const cleaverBlade = markNamedPart(makeMesh('cleaver_blade', bladeGeo, matSteel));
    cleaverGroup.add(cleaverBlade);
    bladeGeo.dispose();

    const handleGeo = makeRoundedBox(0.135 * S, 0.034 * S, 0.024 * S, 0.009 * S, 1, 2.4);
    const cleaverHandle = markNamedPart(makeMesh('cleaver_handle', handleGeo, matWoodFrame));
    cleaverHandle.position.set(-0.135 * S, 0.092 * S, 0);
    cleaverHandle.rotation.z = 0.08;
    cleaverGroup.add(cleaverHandle);
    handleGeo.dispose();

    for (const px of [-0.105 * S, -0.140 * S, -0.175 * S]) {
      const pin = makeMesh(`cleaver_pin_${Math.round(Math.abs(px) * 1000)}`, rivetGeo, matBrass);
      pin.position.set(px, 0.092 * S + (px + 0.135 * S) * 0.08, 0.012 * S);
      cleaverGroup.add(pin);
    }

    // Side forged knife rack (-X side of cutting block) + paring knife
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, L.blockD * 0.62, 0.007 * S, 1, 2.8));
    const rackBar = markNamedPart(makeMesh('side_knife_rack', rackBarGeo, matIron));
    rackBar.position.set(-L.blockW * 0.5 - 0.014 * S, L.blockBotY + L.blockThick * 0.50, 0);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    const paringBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.014 * S, -0.018 * S],
      [0.003 * S, -0.145 * S],
      [-0.010 * S, -0.018 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }));
    const paringBlade = makeMesh('rack_paring_blade', paringBladeGeo, matSteel);
    paringBlade.position.set(-L.blockW * 0.5 - 0.022 * S, L.blockBotY + L.blockThick * 0.44, 0.06 * S);
    animGroup.add(paringBlade);
    paringBladeGeo.dispose();

    const paringHandleGeo = makeRoundedBox(0.018 * S, 0.088 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    const paringHandle = makeMesh('rack_paring_handle', paringHandleGeo, matWoodFrame);
    paringHandle.position.set(-L.blockW * 0.5 - 0.022 * S, L.blockBotY + L.blockThick * 0.50 + 0.044 * S, 0.06 * S);
    animGroup.add(paringHandle);
    paringHandleGeo.dispose();

    // Honing whetstone resting on the front-right corner of the top slab
    const whetGeo = makeRoundedBox(0.145 * S, 0.030 * S, 0.056 * S, 0.007 * S, 1, 2.4);
    const whetstone = markNamedPart(makeMesh('honing_whetstone', whetGeo, matStone));
    whetstone.position.set(-L.blockW * 0.28, L.totalH + 0.013 * S, L.blockD * 0.30);
    whetstone.rotation.y = -0.18;
    animGroup.add(whetstone);
    whetGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.14, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [0, L.shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cutting_block_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_cutting_block_drawer',
    type: 'box',
    parentNode: drawerOffset,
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