// Asset: primed_cotton_canvas | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Gallery-Wrapped Stretched Cotton Canvas

export const meta = {
  id: 'primed_cotton_canvas',
  name: 'Primed Cotton Canvas',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_hangable', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['art', 'canvas', 'cotton', 'gesso', 'studio', 'painting', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rail of the canvas frame for clipping lamps or stacking small studio tools',
    wall_mount: 'Rear center mounting anchor for hanging the stretched canvas flush on a gallery wall',
    slot_1: 'Front primed painting surface center for attaching wet-paint VFX or studio reference clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_gesso',
      options: ['titanium_gesso', 'warm_unbleached', 'charcoal_primed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canvasAspect: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.60,
      max: 1.35,
      step: 0.05
    },
    hasCrossBrace: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClipLamp: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Portrait Canvas',
      values: { colorway: 'titanium_gesso', accentColor: '', canvasAspect: 0.80, hasCrossBrace: true, hasClipLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sketch Canvas',
      values: { colorway: 'warm_unbleached', accentColor: '', canvasAspect: 0.70, hasCrossBrace: false, hasClipLamp: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gallery Landscape',
      values: { colorway: 'titanium_gesso', accentColor: '', canvasAspect: 1.30, hasCrossBrace: true, hasClipLamp: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Gallery Spotlight',
      values: { colorway: 'charcoal_primed', accentColor: '#FF9E2C', canvasAspect: 0.85, hasCrossBrace: true, hasClipLamp: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Square Unbleached Bare Canvas',
      values: { colorway: 'warm_unbleached', accentColor: '#D4A24C', canvasAspect: 1.00, hasCrossBrace: true, hasClipLamp: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_studio_easel',
    'artist_paint_palette',
    'gesso_primer_bucket',
    'bristle_brush_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_gesso', 'warm_unbleached', 'charcoal_primed'], 'titanium_gesso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canvasAspect = clamp(options.canvasAspect, 0.60, 1.35, 0.80);
  const hasCrossBrace = options.hasCrossBrace !== undefined ? Boolean(options.hasCrossBrace) : true;
  const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canvasAspect, hasCrossBrace, hasClipLamp, nightMode, scale: scaleVal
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
    titanium_gesso:  { canvas: '#F4EFE6', rawBack: '#D8C7AB', wood: '#C59A68', wedge: '#B2824E', brass: '#D4A24C', steel: '#B6C2CE', rubber: '#3A404A', glow: '#FF9E2C', grid: 'rgba(130, 138, 150, 0.24)' },
    warm_unbleached: { canvas: '#ECE0C9', rawBack: '#C8B08B', wood: '#A87644', wedge: '#8D5E32', brass: '#C49144', steel: '#A8B3BE', rubber: '#463C34', glow: '#FFB347', grid: 'rgba(122, 98, 72, 0.24)' },
    charcoal_primed: { canvas: '#363C46', rawBack: '#B8AB95', wood: '#704E34', wedge: '#583B26', brass: '#B8C4D0', steel: '#8E99A6', rubber: '#262B33', glow: '#8FD3F4', grid: 'rgba(218, 226, 238, 0.20)' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_gesso;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const canvasH = 0.78 * S;
  const canvasW = canvasH * canvasAspect;
  const frameD = 0.044 * S;
  const wrapBorder = 0.022 * S;
  const recessDepth = 0.030 * S;
  const barW = 0.052 * S;
  const barD = 0.024 * S;
  const innerW = canvasW - wrapBorder * 2 - 0.004 * S;
  const innerH = canvasH - wrapBorder * 2 - 0.004 * S;
  const baseY = hasClipLamp ? 0.018 * S : 0.008 * S;
  const centerY = baseY + canvasH * 0.5;
  const barCenterZ = -frameD * 0.5 + 0.006 * S + barD * 0.5;
  const backRimZ = -frameD * 0.5;
  const frontFaceZ = frameD * 0.5;
  const L = strictLayout({
    S, canvasW, canvasH, frameD, wrapBorder, recessDepth,
    barW, barD, innerW, innerH, baseY, centerY, barCenterZ, backRimZ, frontFaceZ
  });

  const matCanvas = makeMat('mat_primed_cotton', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matRawBack = makeMat('mat_raw_cotton_back', 'cloth_accent', {
    color: pal.rawBack, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.45
  });
  const matWood = makeMat('mat_stretcher_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWedge = makeMat('mat_corner_wedge', 'wood_natural', {
    color: pal.wedge, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_studio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_staple_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLampLens = makeMat('mat_lamp_lens', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_gesso;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_primed_cotton) matByName.mat_primed_cotton.color.set(p.canvas);
    if (matByName.mat_raw_cotton_back) matByName.mat_raw_cotton_back.color.set(p.rawBack);
    if (matByName.mat_stretcher_wood) matByName.mat_stretcher_wood.color.set(p.wood);
    if (matByName.mat_corner_wedge) matByName.mat_corner_wedge.color.set(p.wedge);
    if (matByName.mat_studio_brass) matByName.mat_studio_brass.color.set(p.brass);
    if (matByName.mat_staple_steel) matByName.mat_staple_steel.color.set(p.steel);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_lens) {
      matByName.mat_lamp_lens.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_lens, gHex, 0.14);
      setNightEmissive(matByName.mat_lamp_lens, gHex, 1.55);
    }
  });

  // 1. Primary Gallery-Wrapped Primed Cotton Shell (recessed back cavity)
  const canvasShellGeo = makeRecessedPanel(
    L.canvasW, L.canvasH, L.frameD, L.wrapBorder, L.recessDepth, 0.008 * S, { face: '-z' }
  );
  const canvasShell = markNamedPart(makeMesh('canvas_wrapped_shell', canvasShellGeo, matCanvas));
  canvasShell.position.set(0, L.centerY, 0);
  animGroup.add(canvasShell);
  canvasShellGeo.dispose();

  // Front fine woven cotton & subtle artist pencil guide decal
  const matFrontDecal = makeCanvasDecal('mat_canvas_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.grid;
    ctx2d.lineWidth = 2;
    for (let i = 16; i < w - 16; i += 14) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 16);
      ctx2d.lineTo(i, h - 16);
      ctx2d.stroke();
    }
    for (let j = 16; j < h - 16; j += 14) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, j);
      ctx2d.lineTo(w - 16, j);
      ctx2d.stroke();
    }
    // Subtle rule-of-thirds graphite guide lines
    ctx2d.strokeStyle = colorway === 'charcoal_primed' ? 'rgba(220,230,245,0.28)' : 'rgba(110,104,96,0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.setLineDash([8, 8]);
    for (const frac of [1 / 3, 2 / 3]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * frac, 24);
      ctx2d.lineTo(w * frac, h - 24);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(24, h * frac);
      ctx2d.lineTo(w - 24, h * frac);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([]);
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: true });
  mountSurfaceDecal('canvas_front_weave', canvasShell, matFrontDecal, [L.canvasW * 0.90, L.canvasH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Recessed Raw Unprimed Cotton Back Panel
  const rawW = Math.max(0.08 * S, L.innerW - L.barW * 1.92);
  const rawH = Math.max(0.08 * S, L.innerH - L.barW * 1.92);
  const rawBackGeo = makeRoundedBox(rawW, rawH, 0.004 * S, 0.001 * S, 1, 2.5);
  const rawBackMesh = markNamedPart(makeMesh('canvas_raw_back', rawBackGeo, matRawBack));
  rawBackMesh.position.set(0, L.centerY, L.frontFaceZ - 0.015 * S);
  animGroup.add(rawBackMesh);
  rawBackGeo.dispose();

  // Manufacturer spec label on back raw canvas
  const matBackLabel = makeCanvasDecal('mat_canvas_spec_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E5A44';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2F24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRIMED COTTON', w * 0.5, 42, w - 32);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillStyle = '#5E4B38';
    ctx2d.fillText('380 GSM · 100% DUCK', w * 0.5, 72, w - 32);
    ctx2d.fillText('TRIPLE ACRYLIC GESSO', w * 0.5, 100, w - 32);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('canvas_back_spec_label', rawBackMesh, matBackLabel, [
    Math.min(0.18 * S, rawW * 0.65),
    Math.min(0.09 * S, rawH * 0.36)
  ], {
    face: '-z',
    offsetUV: [0, -rawH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Wooden Stretcher Bar Frame (4 non-overlapping bars seated inside back recess)
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.barW, L.barD, 0.004 * S, 1, 2.5));
  const topBar = markNamedPart(makeMesh('stretcher_bar_top', hBarGeo, matWood));
  topBar.position.set(0, L.centerY + L.innerH * 0.5 - L.barW * 0.5, L.barCenterZ);
  animGroup.add(topBar);

  const botBar = markNamedPart(makeMesh('stretcher_bar_bot', hBarGeo, matWood));
  botBar.position.set(0, L.centerY - L.innerH * 0.5 + L.barW * 0.5, L.barCenterZ);
  animGroup.add(botBar);
  hBarGeo.dispose();

  const vBarLen = Math.max(0.06 * S, L.innerH - L.barW * 2);
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, vBarLen, L.barD, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sideBar = markNamedPart(makeMesh(`stretcher_bar_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matWood));
    sideBar.position.set(sx * (L.innerW * 0.5 - L.barW * 0.5), L.centerY, L.barCenterZ);
    animGroup.add(sideBar);
  }
  vBarGeo.dispose();

  // 4. 8 Triangular Beechwood Corner Tension Keys (Wedges)
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.007 * S], [0.020 * S, -0.007 * S], [0.020 * S, 0.010 * S]],
    0.008 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  let wedgeIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const innerCornerX = sx * (L.innerW * 0.5 - L.barW);
      const innerCornerY = L.centerY + sy * (L.innerH * 0.5 - L.barW);

      wedgeIdx += 1;
      const wH = makeMesh(`corner_key_${wedgeIdx}`, wedgeGeo, matWedge);
      wH.position.set(innerCornerX - sx * 0.016 * S, innerCornerY + sy * 0.006 * S, L.barCenterZ - 0.002 * S);
      wH.rotation.set(0, 0, (sx > 0 ? 0 : Math.PI) + (rand() - 0.5) * 0.06);
      if (sy < 0) wH.rotation.x = Math.PI;
      animGroup.add(wH);

      wedgeIdx += 1;
      const wV = makeMesh(`corner_key_${wedgeIdx}`, wedgeGeo, matWedge);
      wV.position.set(innerCornerX + sx * 0.006 * S, innerCornerY - sy * 0.016 * S, L.barCenterZ - 0.002 * S);
      wV.rotation.set(0, 0, (sy > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + (rand() - 0.5) * 0.06);
      animGroup.add(wV);
    }
  }
  wedgeGeo.dispose();

  // 5. Folded Gallery-Wrap Corner Pleats & Metallic Back Staples
  const foldGeo = makeBeveledExtrude(
    [[0, 0], [0.032 * S, 0], [0, 0.032 * S]],
    0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const fold = makeMesh(`canvas_corner_fold_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, foldGeo, matCanvas);
      fold.position.set(
        sx * (L.canvasW * 0.5 - 0.004 * S),
        L.centerY + sy * (L.canvasH * 0.5 - 0.004 * S),
        L.backRimZ - 0.0025 * S
      );
      fold.rotation.z = sx > 0 ? (sy > 0 ? Math.PI : Math.PI * 0.5) : (sy > 0 ? -Math.PI * 0.5 : 0);
      animGroup.add(fold);
    }
  }
  foldGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.0045 * S, 0.004 * S, 0.0012 * S, 1, 2.5));
  let stapleIdx = 0;
  for (const sy of [-1, 1]) {
    for (const frac of [-0.30, 0.0, 0.30]) {
      stapleIdx += 1;
      const st = makeMesh(`canvas_staple_${stapleIdx}`, stapleGeo, matSteel);
      st.position.set(frac * L.canvasW, L.centerY + sy * (L.canvasH * 0.5 - L.wrapBorder * 0.5), L.backRimZ - 0.0022 * S);
      animGroup.add(st);
    }
  }
  for (const sx of [-1, 1]) {
    for (const frac of [-0.30, 0.0, 0.30]) {
      stapleIdx += 1;
      const st = makeMesh(`canvas_staple_${stapleIdx}`, stapleGeo, matSteel);
      st.position.set(sx * (L.canvasW * 0.5 - L.wrapBorder * 0.5), L.centerY + frac * L.canvasH, L.backRimZ - 0.0022 * S);
      st.rotation.z = Math.PI * 0.5;
      animGroup.add(st);
    }
  }
  stapleGeo.dispose();

  // 6. Optional Center Stretcher Cross-Brace + Brass D-Rings & Braided Hanging Wire
  if (hasCrossBrace) {
    const isLandscape = canvasAspect > 1.05;
    const braceD = L.barD - 0.006 * S;
    const braceW = L.barW * 0.72;
    const braceSpan = isLandscape ? Math.max(0.06 * S, L.innerH - L.barW * 2 + 0.006 * S) : Math.max(0.06 * S, L.innerW - L.barW * 2 + 0.006 * S);
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      isLandscape ? braceW : braceSpan,
      isLandscape ? braceSpan : braceW,
      braceD, 0.003 * S, 1, 2.5
    ));
    const brace = markNamedPart(makeMesh('stretcher_cross_brace', braceGeo, matWood));
    brace.position.set(0, L.centerY, L.barCenterZ + 0.003 * S);
    animGroup.add(brace);
    braceGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.005 * S, 0.002 * S, 1, 2.5));
    const rRing = 0.012 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.003 * S, 8, 12);
    const ringY = L.centerY + L.innerH * 0.22;
    const ringX = L.innerW * 0.5 - L.barW * 0.5;
    const ringZ = L.barCenterZ - L.barD * 0.5 - 0.003 * S;

    for (const sx of [-1, 1]) {
      const plate = makeMesh(`d_ring_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBrass);
      plate.position.set(sx * ringX, ringY, ringZ);
      animGroup.add(plate);

      const loop = makeMesh(`d_ring_loop_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
      loop.position.set(sx * (ringX - 0.010 * S), ringY, ringZ - 0.003 * S);
      animGroup.add(loop);
    }
    plateGeo.dispose();
    ringGeo.dispose();

    const wirePts = [
      [-(ringX - 0.014 * S), ringY, ringZ - 0.004 * S],
      [-(ringX * 0.45), ringY - 0.024 * S, ringZ - 0.005 * S],
      [0, ringY - 0.036 * S, ringZ - 0.005 * S],
      [ringX * 0.45, ringY - 0.024 * S, ringZ - 0.005 * S],
      [ringX - 0.014 * S, ringY, ringZ - 0.004 * S]
    ];
    const rWire = 0.0028 * S;
    const wireGeo = makeTaperedTube(wirePts, rWire, 14, 6);
    const wire = markNamedPart(makeMesh('hanging_wire', wireGeo, matSteel));
    animGroup.add(wire);
    wireGeo.dispose();
  }

  // 7. Base Support & Optional Brass Studio Clip-On Gallery Light
  if (hasClipLamp) {
    // Two sculpted wooden studio tabletop cradle blocks supporting the canvas cleanly at y = 0
    const cradlePts = [
      [-0.072 * S, 0],
      [0.072 * S, 0],
      [0.062 * S, 0.044 * S],
      [L.frameD * 0.5 + 0.002 * S, 0.044 * S],
      [L.frameD * 0.5 + 0.002 * S, L.baseY],
      [-(L.frameD * 0.5 + 0.002 * S), L.baseY],
      [-(L.frameD * 0.5 + 0.002 * S), 0.044 * S],
      [-0.062 * S, 0.044 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      cradlePts, 0.062 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const cradle = markNamedPart(makeMesh(`studio_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matWood));
      cradle.position.set(sx * Math.min(L.canvasW * 0.30, 0.24 * S), 0, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // Brass clip-on gallery light clamped to top center rail
    const topY = L.baseY + L.canvasH;
    const clampPts = [
      [-L.frameD * 0.5 - 0.014 * S, -0.028 * S],
      [-L.frameD * 0.5 - 0.002 * S, -0.028 * S],
      [-L.frameD * 0.5 - 0.002 * S, 0.002 * S],
      [L.frameD * 0.5 + 0.002 * S, 0.002 * S],
      [L.frameD * 0.5 + 0.002 * S, -0.024 * S],
      [L.frameD * 0.5 + 0.014 * S, -0.024 * S],
      [L.frameD * 0.5 + 0.014 * S, 0.018 * S],
      [-L.frameD * 0.5 - 0.014 * S, 0.018 * S]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      clampPts, 0.058 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const lampClamp = markNamedPart(makeMesh('gallery_lamp_clamp', clampGeo, matBrass));
    lampClamp.position.set(0, topY, 0);
    animGroup.add(lampClamp);
    clampGeo.dispose();

    const rKnob = 0.012 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.45, 0], [rKnob * 0.45, 0.012 * S],
      [rKnob, 0.014 * S], [rKnob, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const thumbScrew = makeMesh('gallery_lamp_knob', knobGeo, matBrass);
    thumbScrew.rotation.x = -Math.PI * 0.5;
    thumbScrew.position.set(0, topY - 0.014 * S, -L.frameD * 0.5 - 0.012 * S);
    animGroup.add(thumbScrew);
    knobGeo.dispose();

    const armPts = [
      [0, topY + 0.014 * S, 0],
      [0, topY + 0.085 * S, 0.020 * S],
      [0, topY + 0.118 * S, 0.105 * S],
      [0, topY + 0.095 * S, 0.175 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.0075 * S, 0.007 * S], 16, 10);
    const lampArm = markNamedPart(makeMesh('gallery_lamp_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeW = Math.min(0.24 * S, L.canvasW * 0.48);
    const shadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(shadeW, 0.036 * S, 0.056 * S, 0.012 * S, 2, 2.3));
    const lampShade = markNamedPart(makeMesh('gallery_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(0, topY + 0.088 * S, 0.188 * S);
    lampShade.rotation.x = 0.48;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const lensGeo = makeRoundedBox(shadeW * 0.84, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    const lampLens = markNamedPart(makeMesh('gallery_lamp_lens', lensGeo, matLampLens, false));
    lampLens.position.set(0, topY + 0.073 * S, 0.180 * S);
    lampLens.rotation.x = 0.48;
    animGroup.add(lampLens);
    lensGeo.dispose();
  } else {
    // Minimal protective rubber corner bumpers when standing bare
    const padGeo = makeRoundedBox(0.052 * S, L.baseY + 0.006 * S, L.frameD + 0.008 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const pad = makeMesh(`rubber_bumper_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
      pad.position.set(sx * (L.canvasW * 0.5 - 0.058 * S), (L.baseY + 0.006 * S) * 0.5, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.baseY + L.canvasH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.centerY, L.backRimZ], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.centerY, L.frontFaceZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_primed_cotton_canvas',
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