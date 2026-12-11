// Asset: disappearing_ghost_block | Pack: platformer | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama + core_pivot
// Vinyl Chibi Haunted Platformer Block with Phasing Ectoplasm Core & Corner Spirit Cages

export const meta = {
  id: 'disappearing_ghost_block',
  name: 'Disappearing Ghost Block',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'phasing_platform', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['platformer', 'ghost', 'disappearing', 'block', 'modular', 'arcane', 'spooky'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular grid mating anchor (-X)',
    snap_right: 'Right 2m modular grid mating anchor (+X)',
    top_stack: 'Walkable top deck center for coins, powerups, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ectoplasm_cyan',
      options: ['ectoplasm_cyan', 'phantom_violet', 'cursed_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.00,
      step: 0.04
    },
    tileColumns: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpiritLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    phaseAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.25
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ectoplasm Ghost Block',
      values: { colorway: 'ectoplasm_cyan', accentColor: '', blockHeight: 0.76, tileColumns: 3, hasSpiritLanterns: true, phaseAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Low Solid Slab',
      values: { colorway: 'ectoplasm_cyan', accentColor: '', blockHeight: 0.56, tileColumns: 2, hasSpiritLanterns: false, phaseAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Phantom Monolith',
      values: { colorway: 'phantom_violet', accentColor: '', blockHeight: 1.00, tileColumns: 4, hasSpiritLanterns: true, phaseAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Fading Midnight Block',
      values: { colorway: 'phantom_violet', accentColor: '#00E5FF', blockHeight: 0.80, tileColumns: 3, hasSpiritLanterns: true, phaseAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cursed Amber Phased',
      values: { colorway: 'cursed_amber', accentColor: '#FF9E2C', blockHeight: 0.68, tileColumns: 4, hasSpiritLanterns: false, phaseAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'spring_bounce_pad',
    'crumbling_stone_bridge',
    'floating_checkpoint_flag',
    'spiked_hazard_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ectoplasm_cyan', 'phantom_violet', 'cursed_amber'], 'ectoplasm_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.56, 1.00, 0.76);
  const tileColumns = clampInt(options.tileColumns, 2, 4, 3);
  const hasSpiritLanterns = options.hasSpiritLanterns !== undefined ? Boolean(options.hasSpiritLanterns) : true;
  const phaseAmount = clamp(options.phaseAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockHeight, tileColumns, hasSpiritLanterns, phaseAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ectoplasm_cyan: { stone: '#4E5668', trim: '#363C4A', tile: '#6C7A96', iron: '#2B303B', ghost: '#D9F7FF', glow: '#00E5FF', glass: '#7CEEFF' },
    phantom_violet: { stone: '#4C4761', trim: '#342F47', tile: '#766A99', iron: '#292536', ghost: '#F0E4FF', glow: '#C46BFF', glass: '#B589FF' },
    cursed_amber:   { stone: '#57504A', trim: '#3B3530', tile: '#827160', iron: '#2E2A26', ghost: '#FFF1D6', glow: '#FF9E2C', glass: '#FFC670' }
  };
  const pal = PALETTES[colorway] || PALETTES.ectoplasm_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const blockW = 2.0;
  const blockD = 1.44;
  const blockH = blockHeight;
  const baseH = 0.14;
  const rimH = 0.13;
  const rimThick = 0.16;
  const midH = blockH - baseH - rimH;
  const pilasterW = 0.22;
  const innerSpanW = blockW - pilasterW * 2 - 0.016;
  const innerD = blockD - rimThick * 2;
  const phaseDrop = phaseAmount * 0.065;
  const coreCenterY = baseH + midH * 0.5;
  const rRivet = 0.016;
  const rEye = 0.022;
  const rWisp = 0.048;

  const L = strictLayout({
    blockW, blockD, blockH, baseH, rimH, rimThick, midH,
    pilasterW, innerSpanW, innerD, phaseDrop, coreCenterY,
    rRivet, rEye, rWisp, tileColumns, hasSpiritLanterns
  });

  const smooth = roleProfile.smoothness || 2.45;
  const dayGlowInt = 0.28 + phaseAmount * 0.35;
  const nightGlowInt = 1.25 + phaseAmount * 0.45;
  const glassOpacity = 0.58 - phaseAmount * 0.26;

  const matStone = makeMat('mat_ghost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.blockH]
  });
  const matTrim = makeMat('mat_ghost_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.blockH]
  });
  const matTile = makeMat('mat_ghost_tile', 'primary_surface', {
    color: pal.tile, roughness: 0.46, metalness: 0.06, aoYRange: [0, L.blockH]
  });
  const matIron = makeMat('mat_ghost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGhostBody = makeMat('mat_ghost_vinyl', 'secondary_trim', {
    color: pal.ghost, roughness: 0.42, metalness: 0.04
  });
  const matEye = makeMat('mat_ghost_eye', 'secondary_trim', {
    color: '#191D26', roughness: 0.10, metalness: 0.16
  });
  const matGhostGlass = makeMat('mat_ghost_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: glassOpacity, depthWrite: false, side: THREE.FrontSide
  });
  const matEctoplasm = makeMat('mat_ghost_ectoplasm', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlowInt : dayGlowInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlowInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlowInt,
    nightUseAccent: true
  });
  registerMaterialEffect(matEctoplasm, { pulseHz: 1.4, pulseAmpRange: [0.55, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ectoplasm_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    const ph = clamp(applied.phaseAmount, 0.0, 1.0, 0.25);
    if (matByName.mat_ghost_stone) matByName.mat_ghost_stone.color.set(p.stone);
    if (matByName.mat_ghost_trim) matByName.mat_ghost_trim.color.set(p.trim);
    if (matByName.mat_ghost_tile) matByName.mat_ghost_tile.color.set(p.tile);
    if (matByName.mat_ghost_iron) matByName.mat_ghost_iron.color.set(p.iron);
    if (matByName.mat_ghost_vinyl) matByName.mat_ghost_vinyl.color.set(p.ghost);
    if (matByName.mat_ghost_glass) {
      matByName.mat_ghost_glass.color.set(p.glass);
      matByName.mat_ghost_glass.opacity = 0.58 - ph * 0.26;
    }
    if (matByName.mat_ghost_ectoplasm) {
      matByName.mat_ghost_ectoplasm.color.set(gHex);
      setDayEmissive(matByName.mat_ghost_ectoplasm, gHex, 0.28 + ph * 0.35);
      setNightEmissive(matByName.mat_ghost_ectoplasm, gHex, 1.25 + ph * 0.45);
    }
  });

  // 1. Primary 2.000m Grid-Locked Outer Frame (Flat X mating faces)
  const baseBeamGeo = makeRoundedBox(L.blockW, L.baseH, L.blockD, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const baseBeam = markNamedPart(makeMesh('block_base_beam', baseBeamGeo, matTrim));
  baseBeam.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseBeam);
  baseBeamGeo.dispose();

  const rimFBGeo = makeRoundedBox(L.blockW, L.rimH, L.rimThick, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const rimFB = markNamedPart(makeMesh(`block_top_rim_${tag}`, rimFBGeo, matStone));
    rimFB.position.set(0, L.blockH - L.rimH * 0.5, sz * (L.blockD * 0.5 - L.rimThick * 0.5));
    animGroup.add(rimFB);
  }
  rimFBGeo.dispose();

  const rimSideGeo = makeRoundedBox(L.rimThick, L.rimH - 0.008, L.innerD - 0.004, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rimSide = markNamedPart(makeMesh(`block_top_rim_${tag}`, rimSideGeo, matStone));
    rimSide.position.set(sx * (L.blockW * 0.5 - L.rimThick * 0.5), L.blockH - L.rimH * 0.5, 0);
    animGroup.add(rimSide);
  }
  rimSideGeo.dispose();

  // 2. Corner Stone Pilasters, Wrought-Iron Brackets & Chunky Rivets (Strictly inside |x| <= 0.996m)
  const pilasterGeo = makeRoundedBox(L.pilasterW, L.midH, L.pilasterW, 0.016, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.012, L.midH * 0.36, L.pilasterW + 0.022, 0.012, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.blockW * 0.5 - L.pilasterW * 0.5 - 0.008);
      const pz = sz * (L.blockD * 0.5 - L.pilasterW * 0.5 - 0.010);

      const pilaster = markNamedPart(makeMesh(`block_corner_pilaster_${cTag}`, pilasterGeo, matStone));
      pilaster.position.set(px, L.coreCenterY, pz);
      animGroup.add(pilaster);

      const bracket = makeMesh(`block_corner_bracket_${cTag}`, bracketGeo, matIron);
      bracket.position.set(px, L.coreCenterY, pz);
      animGroup.add(bracket);

      for (const [ryIdx, ryOff] of [[1, 0.045], [2, -0.045]]) {
        const rivet = makeMesh(`block_corner_rivet_${cTag}_${ryIdx}`, rivetGeo, matIron);
        rivet.position.set(px - sx * 0.035, L.coreCenterY + ryOff, pz + sz * (L.pilasterW * 0.5 + 0.014));
        animGroup.add(rivet);
      }
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Front & Back Recessed Face Panels + Cute Vinyl Ghost Relief Emblems
  const facePanelGeo = makeRecessedPanel(L.innerSpanW, L.midH - 0.008, 0.14, 0.075, 0.065, 0.012, { upAxis: '+z' });
  const ghostSilhouettePts = [
    [-0.11, -0.10], [-0.07, -0.06], [-0.03, -0.10], [0.0, -0.06], [0.03, -0.10], [0.07, -0.06], [0.11, -0.10],
    [0.12, 0.02], [0.09, 0.10], [0.0, 0.13], [-0.09, 0.10], [-0.12, 0.02]
  ];
  const ghostReliefGeo = makeBeveledExtrude(ghostSilhouettePts, 0.032, 0.010, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 });
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const faceMeshes = {};

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const facePanel = markNamedPart(makeMesh(`block_face_recess_${tag}`, facePanelGeo, matTrim));
    facePanel.position.set(0, L.coreCenterY, sz * (L.blockD * 0.5 - 0.084));
    if (sz < 0) facePanel.rotation.y = Math.PI;
    animGroup.add(facePanel);
    faceMeshes[tag] = facePanel;

    const ghostBody = markNamedPart(makeMesh(`block_ghost_emblem_${tag}`, ghostReliefGeo, matGhostBody));
    ghostBody.position.set(0, L.coreCenterY + 0.005, sz * (L.blockD * 0.5 - 0.068));
    if (sz < 0) ghostBody.rotation.y = Math.PI;
    animGroup.add(ghostBody);

    for (const ex of [-0.044, 0.044]) {
      const eTag = ex > 0 ? 'l' : 'r';
      const eye = makeMesh(`block_ghost_eye_${tag}_${eTag}`, eyeGeo, matEye);
      eye.scale.set(0.85, 1.25, 0.65);
      eye.position.set(ex * sz, L.coreCenterY + 0.032, sz * (L.blockD * 0.5 - 0.048));
      animGroup.add(eye);
    }
  }
  facePanelGeo.dispose();
  ghostReliefGeo.dispose();
  eyeGeo.dispose();

  // 4. Protruding Ashlar Relief Stones (Anti-tiling rhythm, inboard of |x| <= 0.84m)
  const ashlarGeo = makeRoundedBox(0.18, 0.072, 0.018, 0.008, 1, 2.5);
  const ashlarPos = [
    [-0.64, L.baseH + 0.045, L.blockD * 0.5 - 0.004],
    [0.62, L.blockH - L.rimH - 0.045, L.blockD * 0.5 - 0.004],
    [-0.60, L.blockH - L.rimH - 0.045, -(L.blockD * 0.5 - 0.004)],
    [0.64, L.baseH + 0.045, -(L.blockD * 0.5 - 0.004)]
  ];
  for (let i = 0; i < ashlarPos.length; i++) {
    const stone = makeMesh(`block_ashlar_${i + 1}`, ashlarGeo, matStone);
    stone.position.set(ashlarPos[i][0], ashlarPos[i][1], ashlarPos[i][2]);
    animGroup.add(stone);
  }
  ashlarGeo.dispose();

  // 5. Phasing Spectral Core (core_pivot + offset sink) & Top Stepping Tiles
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.025, bobHz: 0.9 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_phase_offset', { pos: [0, -L.phaseDrop, 0] });

  const glassCoreGeo = makeRoundedBox(L.innerSpanW - 0.08, L.midH - 0.04, L.innerD - 0.06, 0.032, 2, 2.2);
  const glassCore = markNamedPart(makeMesh('ghost_glass_core', glassCoreGeo, matGhostGlass, false));
  glassCore.position.set(0, 0, 0);
  coreOffset.add(glassCore);
  glassCoreGeo.dispose();

  const ectoCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(Math.min(L.midH * 0.34, 0.16), 0)));
  const ectoCrystal = markNamedPart(makeMesh('ghost_ectoplasm_core', ectoCrystalGeo, matEctoplasm, false));
  ectoCrystal.scale.set(1.85, 0.95, 1.35);
  ectoCrystal.position.set(0, 0, 0);
  coreOffset.add(ectoCrystal);
  ectoCrystalGeo.dispose();

  const tileGap = 0.028;
  const totalTileSpan = L.blockW - L.rimThick * 2 - 0.04;
  const tileW = (totalTileSpan - tileGap * (L.tileColumns - 1)) / L.tileColumns;
  const tileD = L.innerD - 0.032;
  const tileH = 0.062;
  const tileLocalY = (L.blockH - L.coreCenterY) - tileH * 0.5 - 0.012;
  const tileGeo = makeRoundedBox(tileW, tileH, tileD, 0.014, 2, smooth);
  let centerTileMesh = null;
  const centerIdx = Math.floor(L.tileColumns / 2);

  for (let i = 0; i < L.tileColumns; i++) {
    const tx = -totalTileSpan * 0.5 + tileW * 0.5 + i * (tileW + tileGap);
    const tile = markNamedPart(makeMesh(`ghost_top_tile_${i + 1}`, tileGeo, matTile));
    tile.position.set(tx, tileLocalY, 0);
    coreOffset.add(tile);
    if (i === centerIdx) centerTileMesh = tile;
  }
  tileGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.032, L.innerD + 0.02, 0.006, 1, 2.8));
  for (let i = 1; i < L.tileColumns; i++) {
    const rx = -totalTileSpan * 0.5 + i * (tileW + tileGap) - tileGap * 0.5;
    const rib = makeMesh(`block_divider_rib_${i}`, ribGeo, matIron);
    rib.position.set(rx, L.blockH - L.rimH * 0.62, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 6. Optional Corner Spirit Lantern Cages (Structure Knob)
  if (L.hasSpiritLanterns) {
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.032, 0.14, 0.008, 1, 2.8));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.072, -0.072], [0.072, -0.072], [0.072, 0.072], [-0.072, 0.072]],
      0.028, 0.008, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }
    ));
    const wispGeo = makeSmoothBlob(L.rWisp, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 11 });

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const lx = sx * 0.84;
        const lz = sz * (L.blockD * 0.5 - 0.10);
        const ly0 = L.blockH - 0.010;
        const cageH = 0.15;

        const lBase = makeMesh(`spirit_lantern_base_${lTag}`, lanternBaseGeo, matIron);
        lBase.position.set(lx, ly0 + 0.016, lz);
        animGroup.add(lBase);

        const lCap = makeMesh(`spirit_lantern_cap_${lTag}`, lanternCapGeo, matIron);
        lCap.position.set(lx, ly0 + cageH + 0.014, lz);
        animGroup.add(lCap);

        const barA = makeStrutBetween(`spirit_cage_bar_a_${lTag}`, [lx - 0.048, ly0 + 0.016, lz - 0.048], [lx - 0.048, ly0 + cageH + 0.014, lz - 0.048], 0.010, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });
        const barB = makeStrutBetween(`spirit_cage_bar_b_${lTag}`, [lx + 0.048, ly0 + 0.016, lz + 0.048], [lx + 0.048, ly0 + cageH + 0.014, lz + 0.048], 0.010, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });
        barA.castShadow = true;
        barB.castShadow = true;

        const wisp = makeMesh(`spirit_lantern_wisp_${lTag}`, wispGeo, matEctoplasm, false);
        wisp.position.set(lx, ly0 + cageH * 0.54, lz);
        animGroup.add(wisp);
      }
    }
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();
    wispGeo.dispose();
  }

  // 7. Crisp 256px Arcane Phase Glyph Decals (Top & Side Signifiers)
  const matGlyphDecal = makeCanvasDecal('mat_ghost_glyph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([18, 12]);
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.setLineDash([]);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.24, Math.PI, 0, false);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.lineTo(w * 0.62, h * 0.65);
    ctx2d.lineTo(w * 0.50, h * 0.74);
    ctx2d.lineTo(w * 0.38, h * 0.65);
    ctx2d.lineTo(w * 0.26, h * 0.74);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.42, h * 0.48, 12, 0, Math.PI * 2);
    ctx2d.arc(w * 0.58, h * 0.48, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  if (centerTileMesh) {
    const decalSize = Math.min(tileW * 0.78, tileD * 0.62);
    mountSurfaceDecal('ghost_decal_top', centerTileMesh, matGlyphDecal, [decalSize, decalSize], {
      face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: coreOffset
    });
  }

  const matSideWarningDecal = makeCanvasDecal('mat_ghost_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHASE', w * 0.5, h * 0.5, w - 48);
  }, {
    width: 256, height: 96, roughness: 0.26, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.2,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.1,
    nightUseAccent: true
  });

  mountSurfaceDecal('ghost_decal_front', baseBeam, matSideWarningDecal, [0.42, 0.10], {
    face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('ghost_decal_back', baseBeam, matSideWarningDecal, [0.42, 0.10], {
    face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
  });

  // 8. Modular 2m Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('top_stack', coreOffset, [0, (L.blockH - L.coreCenterY), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ghost_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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