// Asset: wooden_palette | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Contoured hardwood artist palette with beveled thumbhole, glossy chromatic paint dabs,
// brass clip-on dipper cup, painterly mixing decal, and optional studio brush & palette knife set.

export const meta = {
  id: 'wooden_palette',
  name: 'Wooden Artist Palette',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'palette', 'wood', 'painting', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center mixing surface of the palette for resting small pigment jars or props',
    slot_1: 'Carved wooden rest notch along the front edge for docking a paintbrush or palette knife'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'honey_maple', 'ebony_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paletteWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    paintDabCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasBrushSet: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Atelier',
      values: { colorway: 'warm_walnut', accentColor: '', paletteWidth: 0.48, paintDabCount: 6, hasBrushSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sketch Palette',
      values: { colorway: 'honey_maple', accentColor: '', paletteWidth: 0.36, paintDabCount: 4, hasBrushSet: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Painter Board',
      values: { colorway: 'warm_walnut', accentColor: '', paletteWidth: 0.64, paintDabCount: 8, hasBrushSet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Ink Studio',
      values: { colorway: 'ebony_atelier', accentColor: '#00E5FF', paletteWidth: 0.52, paintDabCount: 6, hasBrushSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Ebony Mixing Board',
      values: { colorway: 'ebony_atelier', accentColor: '#FF9E2C', paletteWidth: 0.56, paintDabCount: 7, hasBrushSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_studio_easel',
    'glass_brush_rinse_jar',
    'oil_paint_tube_rack',
    'stretched_canvas_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'honey_maple', 'ebony_atelier'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paletteWidth = clamp(options.paletteWidth, 0.36, 0.64, 0.48);
  const paintDabCount = clampInt(options.paintDabCount, 4, 8, 6);
  const hasBrushSet = options.hasBrushSet !== undefined ? Boolean(options.hasBrushSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, paletteWidth, paintDabCount, hasBrushSet, nightMode, scale: scaleVal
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
    warm_walnut:   { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0', handle: '#5A3A22', accent: '#FF5C35' },
    honey_maple:   { wood: '#C9975B', woodDark: '#8E6234', brass: '#DEB159', steel: '#C2CDD8', handle: '#7A4E2A', accent: '#2F6FD6' },
    ebony_atelier: { wood: '#4D3C32', woodDark: '#2F241E', brass: '#E0B45A', steel: '#B4C0CC', handle: '#382B24', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boardW = paletteWidth * S;
  const boardD = paletteWidth * 0.76 * S;
  const boardThick = 0.022 * S;
  const footH = 0.014 * S;
  const boardCenterY = footH + boardThick * 0.5;
  const boardTopY = footH + boardThick;
  const rx = boardW * 0.5;
  const rz = boardD * 0.5;
  const thumbX = -boardW * 0.285;
  const thumbZ = 0;
  const rThumb = Math.max(0.028 * S, boardW * 0.072);
  const rDab = 0.024 * S;
  const cupX = -boardW * 0.13;
  const cupZ = -boardD * 0.44;
  const rCup = 0.028 * S;
  const cupH = 0.042 * S;
  const L = strictLayout({
    S, boardW, boardD, boardThick, footH, boardCenterY, boardTopY,
    rx, rz, thumbX, thumbZ, rThumb, rDab, cupX, cupZ, rCup, cupH
  });

  const matWood = makeMat('mat_palette_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_palette_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_palette_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_palette_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_palette_rubber', 'secondary_trim', {
    color: '#2F343B',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrushHandle = makeMat('mat_brush_handle', 'primary_surface', {
    color: pal.handle,
    roughness: 0.44,
    metalness: 0.05
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#D8BE94',
    roughness: 0.78,
    metalness: 0.01
  });
  const matDipperMedium = makeMat('mat_dipper_medium', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matAccentPaint = makeMat('mat_paint_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 0.95 : 0.05,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const DAB_COLORS = [
    '#C93B4B', '#F2B83B', '#3B8C5A', '#2F6FD6',
    '#FFF6E5', '#8C4A9E', '#E87A3A', '#5E3820'
  ];
  const dabMats = DAB_COLORS.map((hex, i) => makeMat(`mat_paint_dab_${i + 1}`, 'primary_surface', {
    color: hex,
    roughness: 0.15,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_palette_wood) matByName.mat_palette_wood.color.set(p.wood);
    if (matByName.mat_palette_wood_dark) matByName.mat_palette_wood_dark.color.set(p.woodDark);
    if (matByName.mat_palette_brass) matByName.mat_palette_brass.color.set(p.brass);
    if (matByName.mat_palette_steel) matByName.mat_palette_steel.color.set(p.steel);
    if (matByName.mat_brush_handle) matByName.mat_brush_handle.color.set(p.handle);
    if (matByName.mat_dipper_medium) {
      matByName.mat_dipper_medium.color.set(aHex);
      setDayEmissive(matByName.mat_dipper_medium, aHex, 0.08);
      setNightEmissive(matByName.mat_dipper_medium, aHex, 1.25);
    }
    if (matByName.mat_paint_accent) {
      matByName.mat_paint_accent.color.set(aHex);
      setDayEmissive(matByName.mat_paint_accent, aHex, 0.05);
      setNightEmissive(matByName.mat_paint_accent, aHex, 0.95);
    }
  });

  // 1. Primary sculpted wooden palette board with beveled thumbhole
  const outerPts = [];
  const segCount = 36;
  for (let i = 0; i < segCount; i++) {
    const th = (i / segCount) * Math.PI * 2;
    const px = Math.cos(th) * L.rx;
    const pz = Math.sin(th) * L.rz * (1.0 + 0.14 * Math.cos(th));
    outerPts.push([px, pz]);
  }
  const thumbHolePts = [];
  const holeSeg = 20;
  for (let i = 0; i < holeSeg; i++) {
    const th = (i / holeSeg) * Math.PI * 2;
    thumbHolePts.push([
      L.thumbX + Math.cos(th) * L.rThumb,
      L.thumbZ + Math.sin(th) * L.rThumb * 1.12
    ]);
  }
  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.boardThick, 0.005 * S, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true,
    holes: [thumbHolePts]
  }));
  const boardMesh = markNamedPart(makeMesh('palette_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Brass thumbhole liner ring
  const thumbRingGeo = new THREE.TorusGeometry(L.rThumb * 1.03, 0.0042 * S, 8, 24);
  thumbRingGeo.rotateX(Math.PI / 2);
  thumbRingGeo.scale(1.0, 1.0, 1.12);
  const thumbRing = markNamedPart(makeMesh('thumbhole_brass_ring', thumbRingGeo, matBrass));
  thumbRing.position.set(L.thumbX, L.boardTopY - 0.001 * S, L.thumbZ);
  animGroup.add(thumbRing);
  thumbRingGeo.dispose();

  // 2. Underside studio bumper feet & maker's brass plaque (back/underside polish)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.017 * S, L.footH * 0.45],
    [0.015 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 12);
  const footCoords = [
    [-L.rx * 0.56, -L.rz * 0.42],
    [-L.rx * 0.56, L.rz * 0.42],
    [L.rx * 0.56, -L.rz * 0.50],
    [L.rx * 0.56, L.rz * 0.50]
  ];
  for (const [idx, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`palette_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 2.6));
  const plaque = markNamedPart(makeMesh('palette_maker_plaque', plaqueGeo, matBrass));
  plaque.position.set(L.rx * 0.08, L.footH - 0.001 * S, 0);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  // Brass hanging eyelet on rear-left rim + 4 decorative brass perimeter studs
  const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 16);
  loopGeo.rotateX(Math.PI / 2);
  const hangLoop = markNamedPart(makeMesh('palette_hang_loop', loopGeo, matBrass));
  hangLoop.position.set(-L.rx - 0.006 * S, L.boardCenterY, 0);
  animGroup.add(hangLoop);
  loopGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  const studAngles = [-2.55, -1.85, 1.85, 2.55];
  for (const [idx, ang] of studAngles.entries()) {
    const sx = Math.cos(ang) * L.rx * 0.88;
    const sz = Math.sin(ang) * L.rz * (1.0 + 0.14 * Math.cos(ang)) * 0.88;
    const stud = makeMesh(`palette_edge_stud_${idx + 1}`, studGeo, matBrass);
    stud.position.set(sx, L.boardTopY + 0.001 * S, sz);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Central painterly mixing decal on +Y top surface
  const matMixDecal = makeCanvasDecal('mat_palette_mix_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const strokes = [
      { x: w * 0.42, y: h * 0.44, r: w * 0.24, c: 'rgba(201,59,75,0.42)' },
      { x: w * 0.56, y: h * 0.52, r: w * 0.22, c: 'rgba(242,184,59,0.44)' },
      { x: w * 0.48, y: h * 0.58, r: w * 0.20, c: 'rgba(47,111,214,0.38)' },
      { x: w * 0.52, y: h * 0.38, r: w * 0.18, c: 'rgba(255,246,229,0.45)' }
    ];
    for (const st of strokes) {
      const grad = ctx2d.createRadialGradient(st.x, st.y, st.r * 0.12, st.x, st.y, st.r);
      grad.addColorStop(0, st.c);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(255,246,229,0.36)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.19, 0.3, Math.PI * 1.45);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.04 });

  mountSurfaceDecal('palette_mix_decal', boardMesh, matMixDecal, [L.boardW * 0.34, L.boardW * 0.34], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    offsetUV: [L.boardW * 0.04, 0],
    parent: animGroup
  });

  // 4. Glossy chromatic paint dabs arranged along the +X perimeter arc
  const arcSpan = 2.28;
  for (let i = 0; i < paintDabCount; i++) {
    const frac = paintDabCount > 1 ? i / (paintDabCount - 1) : 0.5;
    const ang = -arcSpan * 0.5 + frac * arcSpan;
    const dx = Math.cos(ang) * L.rx * 0.76;
    const dz = Math.sin(ang) * L.rz * (1.0 + 0.14 * Math.cos(ang)) * 0.76;
    const isAccentDab = i === Math.floor(paintDabCount * 0.5);
    const dabGeo = makeSmoothBlob(L.rDab * (0.94 + rand() * 0.14), {
      wSeg: 12,
      hSeg: 8,
      amp: 0.10,
      freq: 2.6,
      scaleX: 1.08,
      scaleY: 0.44,
      scaleZ: 0.96,
      seed: 17 + i * 11
    });
    const dabMat = isAccentDab ? matAccentPaint : dabMats[i % dabMats.length];
    const dab = markNamedPart(makeMesh(`paint_dab_${i + 1}`, dabGeo, dabMat));
    dab.position.set(dx, L.boardTopY + 0.003 * S, dz);
    dab.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(dab);
    dabGeo.dispose();
  }

  // 5. Clip-on brass solvent/oil dipper cup on the rear edge
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCup * 0.78, 0],
    [L.rCup * 0.88, L.cupH * 0.18],
    [L.rCup * 0.96, L.cupH * 0.82],
    [L.rCup * 1.06, L.cupH * 0.94],
    [L.rCup * 1.04, L.cupH],
    [L.rCup * 0.84, L.cupH],
    [L.rCup * 0.76, L.cupH * 0.78],
    [0, L.cupH * 0.76]
  ], 18));
  const cupMesh = markNamedPart(makeMesh('dipper_cup_body', cupGeo, matBrass));
  cupMesh.position.set(L.cupX, L.boardTopY - 0.002 * S, L.cupZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.79, 0],
    [L.rCup * 0.80, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  const medMesh = markNamedPart(makeMesh('dipper_cup_medium', medGeo, matDipperMedium, false));
  medMesh.position.set(L.cupX, L.boardTopY + L.cupH * 0.76, L.cupZ);
  animGroup.add(medMesh);
  medGeo.dispose();

  const clipGeo = makeTaperedTube([
    [0, L.boardTopY + 0.008 * S, 0],
    [0, L.boardTopY + 0.004 * S, -0.022 * S],
    [0, L.boardCenterY, -0.028 * S],
    [0, L.footH - 0.002 * S, -0.018 * S],
    [0, L.footH + 0.002 * S, 0.012 * S]
  ], 0.0045 * S, 12, 8, { profile: 'strap', aspect: 2.2 });
  const clipMesh = makeMesh('dipper_cup_clip', clipGeo, matBrass);
  clipMesh.position.set(L.cupX, 0, L.cupZ);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // 6. Optional studio paintbrush set & palette knife resting on a carved wooden saddle
  if (hasBrushSet) {
    const saddleX = -L.boardW * 0.06;
    const saddleZ = L.boardD * 0.28;
    const saddleH = 0.015 * S;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, saddleH, 0.115 * S, 0.004 * S, 2, 2.4));
    const saddle = markNamedPart(makeMesh('brush_rest_saddle', saddleGeo, matWoodDark));
    saddle.position.set(saddleX, L.boardTopY + saddleH * 0.5 - 0.002 * S, saddleZ);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
    for (const [pi, pz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const pin = makeMesh(`saddle_pin_${pi}`, pinGeo, matBrass);
      pin.position.set(saddleX, L.boardTopY + saddleH - 0.001 * S, saddleZ + pz);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    // Round Hero Paintbrush
    const roundGroup = makeGroup('round_brush_group');
    const rHandleLen = L.boardW * 0.44;
    const rHandleGeo = makeLatheProfile([
      [0, 0],
      [0.0032 * S, 0.012 * S],
      [0.0056 * S, rHandleLen * 0.42],
      [0.0076 * S, rHandleLen * 0.82],
      [0.0068 * S, rHandleLen],
      [0, rHandleLen]
    ], 12);
    rHandleGeo.rotateZ(-Math.PI / 2);
    const rHandle = markNamedPart(makeMesh('round_brush_handle', rHandleGeo, matBrushHandle));
    roundGroup.add(rHandle);
    rHandleGeo.dispose();

    const rFerruleLen = 0.036 * S;
    const rFerruleGeo = makeLatheProfile([
      [0, 0],
      [0.0070 * S, 0],
      [0.0074 * S, rFerruleLen * 0.35],
      [0.0064 * S, rFerruleLen],
      [0, rFerruleLen]
    ], 12);
    rFerruleGeo.rotateZ(-Math.PI / 2);
    const rFerrule = makeMesh('round_brush_ferrule', rFerruleGeo, matBrass);
    rFerrule.position.set(rHandleLen - 0.003 * S, 0, 0);
    roundGroup.add(rFerrule);
    rFerruleGeo.dispose();

    const rBristleLen = 0.032 * S;
    const rBristleGeo = makeLatheProfile([
      [0, 0],
      [0.0060 * S, 0],
      [0.0074 * S, rBristleLen * 0.38],
      [0.0046 * S, rBristleLen * 0.78],
      [0, rBristleLen]
    ], 12);
    rBristleGeo.rotateZ(-Math.PI / 2);
    const rBristle = makeMesh('round_brush_bristles', rBristleGeo, matBristle);
    rBristle.position.set(rHandleLen + rFerruleLen - 0.004 * S, 0, 0);
    roundGroup.add(rBristle);
    rBristleGeo.dispose();

    const rTipGeo = makeLatheProfile([
      [0, 0],
      [0.0044 * S, 0],
      [0.0022 * S, 0.008 * S],
      [0, 0.014 * S]
    ], 10);
    rTipGeo.rotateZ(-Math.PI / 2);
    const rTip = makeMesh('round_brush_tip', rTipGeo, matAccentPaint, false);
    rTip.position.set(rHandleLen + rFerruleLen + rBristleLen * 0.62, 0, 0);
    roundGroup.add(rTip);
    rTipGeo.dispose();

    roundGroup.position.set(saddleX - rHandleLen * 0.56, L.boardTopY + saddleH + 0.004 * S, saddleZ - 0.024 * S);
    roundGroup.rotation.set(0, 0.14, -0.025);
    animGroup.add(roundGroup);

    // Flat Shader Paintbrush
    const flatGroup = makeGroup('flat_brush_group');
    const fHandleLen = L.boardW * 0.40;
    const fHandleGeo = makeLatheProfile([
      [0, 0],
      [0.0030 * S, 0.010 * S],
      [0.0052 * S, fHandleLen * 0.45],
      [0.0072 * S, fHandleLen * 0.85],
      [0.0064 * S, fHandleLen],
      [0, fHandleLen]
    ], 12);
    fHandleGeo.rotateZ(-Math.PI / 2);
    const fHandle = markNamedPart(makeMesh('flat_brush_handle', fHandleGeo, matWoodDark));
    flatGroup.add(fHandle);
    fHandleGeo.dispose();

    const fFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.6));
    const fFerrule = makeMesh('flat_brush_ferrule', fFerruleGeo, matSteel);
    fFerrule.position.set(fHandleLen + 0.014 * S, 0, 0);
    flatGroup.add(fFerrule);
    fFerruleGeo.dispose();

    const fBristleGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.015 * S, 0.002 * S, 1, 2.4);
    const fBristle = makeMesh('flat_brush_bristles', fBristleGeo, matBristle);
    fBristle.position.set(fHandleLen + 0.039 * S, 0, 0);
    flatGroup.add(fBristle);
    fBristleGeo.dispose();

    const fTipGeo = makeRoundedBox(0.009 * S, 0.0064 * S, 0.0154 * S, 0.0018 * S, 1, 2.2);
    const fTip = makeMesh('flat_brush_tip', fTipGeo, dabMats[0]);
    fTip.position.set(fHandleLen + 0.048 * S, 0, 0);
    flatGroup.add(fTip);
    fTipGeo.dispose();

    flatGroup.position.set(saddleX - fHandleLen * 0.52, L.boardTopY + saddleH + 0.004 * S, saddleZ + 0.006 * S);
    flatGroup.rotation.set(0, -0.06, -0.022);
    animGroup.add(flatGroup);

    // Steel Palette Knife
    const knifeGroup = makeGroup('palette_knife_group');
    const kHandleLen = L.boardW * 0.24;
    const kHandleGeo = makeLatheProfile([
      [0, 0],
      [0.0048 * S, 0.006 * S],
      [0.0082 * S, kHandleLen * 0.45],
      [0.0076 * S, kHandleLen * 0.85],
      [0.0058 * S, kHandleLen],
      [0, kHandleLen]
    ], 12);
    kHandleGeo.rotateZ(-Math.PI / 2);
    const kHandle = markNamedPart(makeMesh('knife_handle', kHandleGeo, matBrushHandle));
    knifeGroup.add(kHandle);
    kHandleGeo.dispose();

    const kBolsterGeo = makeLatheProfile([
      [0, 0],
      [0.0062 * S, 0],
      [0.0060 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 10);
    kBolsterGeo.rotateZ(-Math.PI / 2);
    const kBolster = makeMesh('knife_bolster', kBolsterGeo, matBrass);
    kBolster.position.set(kHandleLen - 0.002 * S, 0, 0);
    knifeGroup.add(kBolster);
    kBolsterGeo.dispose();

    const kShankGeo = makeTaperedTube([
      [kHandleLen + 0.008 * S, 0, 0],
      [kHandleLen + 0.024 * S, 0, 0],
      [kHandleLen + 0.036 * S, -0.006 * S, 0],
      [kHandleLen + 0.048 * S, -0.006 * S, 0]
    ], 0.0022 * S, 8, 6);
    const kShank = makeMesh('knife_shank', kShankGeo, matSteel);
    knifeGroup.add(kShank);
    kShankGeo.dispose();

    const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.004 * S],
      [0.020 * S, -0.012 * S],
      [0.072 * S, 0],
      [0.020 * S, 0.012 * S],
      [0, 0.004 * S]
    ], 0.0024 * S, 0.0006 * S, { axis: 'y', bevelSegments: 1 }));
    const kBlade = markNamedPart(makeMesh('knife_blade', kBladeGeo, matSteel));
    kBlade.position.set(kHandleLen + 0.044 * S, -0.006 * S, 0);
    knifeGroup.add(kBlade);
    kBladeGeo.dispose();

    knifeGroup.position.set(saddleX - kHandleLen * 0.55, L.boardTopY + saddleH + 0.005 * S, saddleZ + 0.034 * S);
    knifeGroup.rotation.set(0, -0.22, -0.018);
    animGroup.add(knifeGroup);
  }

  addSocket('top_stack', animGroup, [L.boardW * 0.04, L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.boardW * 0.06, L.boardTopY + 0.016 * S, L.boardD * 0.28], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_palette_body',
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