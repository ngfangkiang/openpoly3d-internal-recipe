// Asset: pushable_rune_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide capstone + energy_core)
export const meta = {
  id: 'pushable_rune_block',
  name: 'Pushable Rune Block',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'pushable_puzzle', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'puzzle', 'rune', 'block', 'trigger', 'stone', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the rising rune capstone for stacking idols, torches, or small props',
    interior_socket: 'Inside the top arcane chamber for relic pickups or activation VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_basalt',
      options: ['ancient_basalt', 'mossy_temple', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasCornerBraces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    activated: {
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
      label: 'Ancient Basalt Block',
      values: { colorway: 'ancient_basalt', accentColor: '', blockWidth: 1.00, hasCornerBraces: true, activated: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Temple Cube',
      values: { colorway: 'mossy_temple', accentColor: '', blockWidth: 0.85, hasCornerBraces: false, activated: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Monolith',
      values: { colorway: 'obsidian_gilded', accentColor: '', blockWidth: 1.20, hasCornerBraces: true, activated: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Activated Arcane Seal',
      values: { colorway: 'ancient_basalt', accentColor: '#00E5FF', blockWidth: 1.05, hasCornerBraces: true, activated: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Carved Amber Monolith',
      values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', blockWidth: 1.10, hasCornerBraces: false, activated: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'arcane_floor_switch',
    'stone_brazier_pedestal',
    'iron_dungeon_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_basalt', 'mossy_temple', 'obsidian_gilded'], 'ancient_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.85, 1.20, 1.00);
  const hasCornerBraces = options.hasCornerBraces !== undefined ? Boolean(options.hasCornerBraces) : true;
  const activated = clamp(options.activated, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasCornerBraces, activated, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ancient_basalt: { stone: '#737B87', stoneDark: '#525A66', iron: '#3A414A', brass: '#D4A24C', rune: '#00E5FF' },
    mossy_temple: { stone: '#7E867B', stoneDark: '#5A6657', iron: '#434A45', brass: '#C8A458', rune: '#3FB950' },
    obsidian_gilded: { stone: '#424754', stoneDark: '#2E323D', iron: '#2A2F38', brass: '#E2B44F', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const bodyW = blockWidth * S;
  const bodyD = blockWidth * S;
  const skidH = 0.044 * S;
  const plinthH = 0.115 * S;
  const plinthW = bodyW + 0.068 * S;
  const bodyH = 0.78 * S;
  const bodyBotY = skidH + plinthH - 0.012 * S;
  const bodyTopY = bodyBotY + bodyH;
  const wallRim = 0.125 * S;
  const recessDepth = 0.22 * S;
  const frameW = bodyW * 0.56;
  const frameH = bodyH * 0.56;
  const frameD = 0.048 * S;
  const frameRecessD = 0.016 * S;
  const frameCenterY = bodyBotY + bodyH * 0.50;
  const sealW = bodyW - wallRim * 2 - 0.028 * S;
  const sealH = 0.072 * S;
  const sealRestY = bodyTopY - sealH * 0.42;
  const sealStroke = 0.145 * S;
  const rCrystal = sealW * 0.19;
  const rBezel = sealW * 0.34;
  const rBar = 0.019 * S;
  const rRivet = 0.014 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, bodyW, bodyD, skidH, plinthH, plinthW, bodyH, bodyBotY, bodyTopY,
    wallRim, recessDepth, frameW, frameH, frameD, frameRecessD, frameCenterY,
    sealW, sealH, sealRestY, sealStroke, rCrystal, rBezel, rBar, rRivet, smooth
  });

  const dayGlow = 0.22 + activated * 0.78;
  const nightGlow = 1.15 + activated * 0.45;

  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_block_trim_stone', 'primary_surface', {
    color: pal.stoneDark,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_block_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRuneCore = makeMat('mat_block_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  const matFaceRuneDecal = makeCanvasDecal('mat_rune_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7382';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.22, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.moveTo(w * 0.34, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.66, h * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow * 0.85 : dayGlow * 0.65,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow * 0.65,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow * 0.85,
    nightUseAccent: true
  });

  const matTopRuneDecal = makeCanvasDecal('mat_rune_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.14,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow * 0.90 : dayGlow * 0.70,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow * 0.70,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow * 0.90,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_basalt;
    const gHex = rHex(applied.accentColor, p.rune);
    const act = clamp(applied.activated, 0.0, 1.0, 0.0);
    const dGlow = 0.22 + act * 0.78;
    const nGlow = 1.15 + act * 0.45;
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_trim_stone) matByName.mat_block_trim_stone.color.set(p.stoneDark);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_rune_core) {
      matByName.mat_block_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_block_rune_core, gHex, dGlow);
      setNightEmissive(matByName.mat_block_rune_core, gHex, nGlow);
    }
    if (matByName.mat_rune_face_decal) {
      setDayEmissive(matByName.mat_rune_face_decal, gHex, dGlow * 0.65);
      setNightEmissive(matByName.mat_rune_face_decal, gHex, nGlow * 0.85);
    }
    if (matByName.mat_rune_top_decal) {
      setDayEmissive(matByName.mat_rune_top_decal, gHex, dGlow * 0.70);
      setNightEmissive(matByName.mat_rune_top_decal, gHex, nGlow * 0.90);
    }
  });

  const skidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.skidH, 0.18 * S, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`block_skid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidPadGeo, matIron);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.12 * S), L.skidH * 0.5, sz * (L.plinthW * 0.5 - 0.12 * S));
      animGroup.add(pad);
    }
  }
  skidPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.95 }));
  const plinthMesh = markNamedPart(makeMesh('block_skid_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.skidH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallRim, L.recessDepth, 0.024 * S, { upAxis: '+y' }));
  const bodyMesh = markNamedPart(makeMesh('block_core_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideSpecs = [
    { tag: 'front', face: '+z', pos: [0, L.frameCenterY, L.bodyD * 0.5 + 0.008 * S], dim: [L.frameW, L.frameH, L.frameD], barA: [-L.bodyW * 0.24, L.bodyBotY + 0.11 * S, L.bodyD * 0.5 + 0.048 * S], barB: [L.bodyW * 0.24, L.bodyBotY + 0.11 * S, L.bodyD * 0.5 + 0.048 * S], brkAxis: 'z', brkSign: 1 },
    { tag: 'back', face: '-z', pos: [0, L.frameCenterY, -(L.bodyD * 0.5 + 0.008 * S)], dim: [L.frameW, L.frameH, L.frameD], barA: [-L.bodyW * 0.24, L.bodyBotY + 0.11 * S, -(L.bodyD * 0.5 + 0.048 * S)], barB: [L.bodyW * 0.24, L.bodyBotY + 0.11 * S, -(L.bodyD * 0.5 + 0.048 * S)], brkAxis: 'z', brkSign: -1 },
    { tag: 'left', face: '+x', pos: [L.bodyW * 0.5 + 0.008 * S, L.frameCenterY, 0], dim: [L.frameD, L.frameH, L.frameW], barA: [L.bodyW * 0.5 + 0.048 * S, L.bodyBotY + 0.11 * S, -L.bodyD * 0.24], barB: [L.bodyW * 0.5 + 0.048 * S, L.bodyBotY + 0.11 * S, L.bodyD * 0.24], brkAxis: 'x', brkSign: 1 },
    { tag: 'right', face: '-x', pos: [-(L.bodyW * 0.5 + 0.008 * S), L.frameCenterY, 0], dim: [L.frameD, L.frameH, L.frameW], barA: [-(L.bodyW * 0.5 + 0.048 * S), L.bodyBotY + 0.11 * S, -L.bodyD * 0.24], barB: [-(L.bodyW * 0.5 + 0.048 * S), L.bodyBotY + 0.11 * S, L.bodyD * 0.24], brkAxis: 'x', brkSign: -1 }
  ];

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.068 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  for (const side of sideSpecs) {
    const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(side.dim[0], side.dim[1], side.dim[2], 0.052 * S, L.frameRecessD, 0.012 * S, { face: side.face }));
    const fMesh = markNamedPart(makeMesh(`block_face_frame_${side.tag}`, fGeo, matStoneDark));
    fMesh.position.set(side.pos[0], side.pos[1], side.pos[2]);
    animGroup.add(fMesh);
    fGeo.dispose();

    mountSurfaceDecal(`block_rune_decal_${side.tag}`, fMesh, matFaceRuneDecal, [L.frameW - 0.12 * S, L.frameH - 0.12 * S], {
      face: side.face,
      insideRecess: true,
      recessDepth: L.frameRecessD,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    makeStrutBetween(`block_push_bar_${side.tag}`, side.barA, side.barB, L.rBar, matIron, {
      embed: 0.014 * S,
      radialSeg: 10,
      parent: animGroup
    });

    for (const [bIdx, sEnd] of [[1, -1], [2, 1]]) {
      const brk = makeMesh(`block_bar_bracket_${side.tag}_${bIdx}`, bracketGeo, matBrass);
      if (side.brkAxis === 'z') {
        brk.position.set(sEnd * L.bodyW * 0.22, L.bodyBotY + 0.11 * S, side.brkSign * (L.bodyD * 0.5 + 0.022 * S));
      } else {
        brk.rotation.y = Math.PI * 0.5;
        brk.position.set(side.brkSign * (L.bodyW * 0.5 + 0.022 * S), L.bodyBotY + 0.11 * S, sEnd * L.bodyD * 0.22);
      }
      animGroup.add(brk);
    }
  }
  bracketGeo.dispose();

  if (hasCornerBraces) {
    const cornerBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bodyH * 0.84, 0.11 * S, 0.016 * S, { segments: 2, smoothness: L.smooth }));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.064 * S, 0.135 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.bodyW * 0.5 - 0.022 * S);
        const cz = sz * (L.bodyD * 0.5 - 0.022 * S);

        const brace = makeMesh(`block_corner_brace_${tag}`, cornerBraceGeo, matIron);
        brace.position.set(cx, L.bodyBotY + L.bodyH * 0.50, cz);
        animGroup.add(brace);

        const cap = makeMesh(`block_corner_cap_${tag}`, cornerCapGeo, matBrass);
        cap.position.set(cx, L.bodyTopY - 0.018 * S, cz);
        cap.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(cap);

        for (const [rIdx, ry] of [[1, L.bodyBotY + L.bodyH * 0.24], [2, L.bodyBotY + L.bodyH * 0.76]]) {
          const riv = makeMesh(`block_corner_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
          riv.position.set(sx * (L.bodyW * 0.5 + 0.028 * S), ry, sz * (L.bodyD * 0.5 + 0.028 * S));
          animGroup.add(riv);
        }
      }
    }
    cornerBraceGeo.dispose();
    cornerCapGeo.dispose();
    rivetGeo.dispose();
  }

  const sealPivot = markNamedPart(mountPivotAtLocal('drawer_seal_pivot', animGroup, [0, L.sealRestY, 0], {
    role: 'seal_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.sealStroke] },
    defaultOpenRatio: activated
  }));
  const sealOffset = makeOffsetGroup(sealPivot, 'seal_slide_offset', { pos: [0, activated * L.sealStroke, 0] });

  const octR = L.sealW * 0.48;
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
  }
  const capstoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.sealH, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const capstoneMesh = markNamedPart(makeMesh('block_seal_capstone', capstoneGeo, matStoneDark));
  capstoneMesh.position.set(0, 0, 0);
  sealOffset.add(capstoneMesh);
  capstoneGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.020 * S, 10, 24);
  const bezelMesh = markNamedPart(makeMesh('block_seal_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.sealH * 0.5 + 0.010 * S, 0);
  sealOffset.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('block_seal_top_decal', capstoneMesh, matTopRuneDecal, [L.rBezel * 1.72, L.rBezel * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: sealOffset
  });

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.recessDepth * 0.92, 0.054 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const pil = makeMesh(`block_seal_pillar_${i + 1}`, pillarGeo, matIron);
    pil.position.set(Math.cos(a) * L.sealW * 0.30, -L.recessDepth * 0.42, Math.sin(a) * L.sealW * 0.30);
    sealOffset.add(pil);
  }
  pillarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', sealOffset, [0, -L.recessDepth * 0.36, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const crystalMesh = markNamedPart(makeMesh('block_rune_crystal', crystalGeo, matRuneCore, false));
  crystalMesh.scale.set(0.88, 1.28, 0.88);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCrystal * 1.18, 0.012 * S, 8, 20);
  const coreRing = makeMesh('block_core_ring', coreRingGeo, matBrass, false);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  addSocket('top_stack', sealOffset, [0, L.sealH * 0.5 + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyTopY - L.recessDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rune_block',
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