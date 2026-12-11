// Asset: painter_thumb_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Plein-air wooden painter's thumb box with hollow tray, mixing palette, paint kit, and hinged easel lid
// Rig: hinge_mechanism (zeroed lid_pivot + lid_open_offset preview sink)

export const meta = {
  id: 'painter_thumb_box',
  name: "Painter's Thumb Box",
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['thumb_box', 'pochade', 'painting', 'plein_air', 'art', 'wood', 'cozy', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mixing tray cavity for extra pigments, sketchbooks, or small pickups',
    top_stack: 'Outer top surface of closed lid for stacking brushes, rags, or small props',
    slot_1: 'Right-hand brush and paint tube trough inside the thumb box'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_atelier',
      options: ['walnut_atelier', 'cherry_plein_air', 'coastal_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    hasPaintKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Walnut Atelier Thumb Box',
      values: { colorway: 'walnut_atelier', accentColor: '', boxWidth: 0.60, hasPaintKit: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Birch Box',
      values: { colorway: 'coastal_birch', accentColor: '', boxWidth: 0.48, hasPaintKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cherry Plein-Air Kit',
      values: { colorway: 'cherry_plein_air', accentColor: '', boxWidth: 0.76, hasPaintKit: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Easel Studio Box',
      values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', boxWidth: 0.64, hasPaintKit: true, openAmount: 0.78, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Sketch Box',
      values: { colorway: 'coastal_birch', accentColor: '#00E5FF', boxWidth: 0.72, hasPaintKit: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_plein_air_easel',
    'canvas_brush_roll',
    'brass_turpentine_flask',
    'wooden_artist_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_atelier', 'cherry_plein_air', 'coastal_birch'], 'walnut_atelier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.76, 0.60);
  const hasPaintKit = options.hasPaintKit !== undefined ? Boolean(options.hasPaintKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPaintKit, openAmount, nightMode, scale: scaleVal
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
    walnut_atelier:   { wood: '#8B5A32', woodDark: '#5E3B20', brass: '#D4A24C', leather: '#5A3A22', steel: '#B8C4D0', canvas: '#FFF6E5', glow: '#FF9E2C' },
    cherry_plein_air: { wood: '#9E4B32', woodDark: '#6B2F1E', brass: '#E2B354', leather: '#4C2E1E', steel: '#BCC8D4', canvas: '#FFF4DE', glow: '#FF8A4C' },
    coastal_birch:    { wood: '#C8A374', woodDark: '#8F6D45', brass: '#C99B48', leather: '#6B482B', steel: '#AEB9C6', canvas: '#F7F9FC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_atelier;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = boxWidth * 0.76 * S;
  const baseH = 0.14 * S;
  const footH = 0.022 * S;
  const wallT = 0.032 * S;
  const baseRecessD = 0.098 * S;
  const lidH = 0.056 * S;
  const lidRecessD = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - baseRecessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const dividerX = innerW * 0.16;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, baseRecessD,
    lidH, lidRecessD, lidHingeY, lidHingeZ, cavityFloorY,
    innerW, innerD, dividerX
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_thumbbox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_thumbbox_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_thumbbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_thumbbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLeather = makeMat('mat_thumbbox_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matCanvas = makeMat('mat_thumbbox_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_thumbbox_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLampGlow = makeMat('mat_thumbbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRedPaint = makeMat('mat_paint_vermilion', 'secondary_trim', { color: '#D94336', roughness: 0.16, metalness: 0.05 });
  const matYellowPaint = makeMat('mat_paint_ochre', 'secondary_trim', { color: '#F2B83B', roughness: 0.16, metalness: 0.05 });
  const matBluePaint = makeMat('mat_paint_cobalt', 'secondary_trim', { color: '#2F6FD6', roughness: 0.16, metalness: 0.05 });
  const matGreenPaint = makeMat('mat_paint_viridian', 'secondary_trim', { color: '#3B8C5A', roughness: 0.16, metalness: 0.05 });
  const matCreamPaint = makeMat('mat_paint_titanium', 'secondary_trim', { color: '#FFF6E5', roughness: 0.18, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_atelier;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_thumbbox_wood) matByName.mat_thumbbox_wood.color.set(p.wood);
    if (matByName.mat_thumbbox_wood_dark) matByName.mat_thumbbox_wood_dark.color.set(p.woodDark);
    if (matByName.mat_thumbbox_brass) matByName.mat_thumbbox_brass.color.set(p.brass);
    if (matByName.mat_thumbbox_leather) matByName.mat_thumbbox_leather.color.set(p.leather);
    if (matByName.mat_thumbbox_steel) matByName.mat_thumbbox_steel.color.set(p.steel);
    if (matByName.mat_thumbbox_canvas) matByName.mat_thumbbox_canvas.color.set(p.canvas);
    if (matByName.mat_thumbbox_glow) {
      matByName.mat_thumbbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_thumbbox_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_thumbbox_glow, gHex, 1.45);
    }
  });

  // 1. Base hollow tray + corner hardware + rubberized feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseRecessD, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('thumb_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.024 * S, 0], [0.028 * S, L.footH * 0.65], [0.024 * S, L.footH], [0, L.footH]],
    12
  );
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`box_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear twin brass hinges (back_34 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile(
    [[0, -0.032 * S], [0.009 * S, -0.032 * S], [0.009 * S, 0.032 * S], [0, 0.032 * S]],
    10
  );
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const leaf = makeMesh(`rear_hinge_leaf_${hTag}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`rear_hinge_pin_${hTag}`, hingePinGeo, matSteel);
    pin.rotation.z = -Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // Front brass toggle clasp + glowing indicator stud + leather carry handle (+Z)
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.028 * S], [0.042 * S, 0.028 * S], [0.034 * S, -0.036 * S], [0, -0.048 * S], [-0.034 * S, -0.036 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('front_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspStudGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const claspStud = makeMesh('front_clasp_stud', claspStudGeo, matLampGlow, false);
  claspStud.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.017 * S);
  animGroup.add(claspStud);
  claspStudGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`carry_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matBrass);
    hm.position.set(sx * 0.115 * S, L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.007 * S);
    animGroup.add(hm);
  }
  handleMountGeo.dispose();

  const handlePts = [
    [-0.115 * S, L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.006 * S],
    [-0.095 * S, L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.048 * S],
    [0,          L.footH + L.baseH * 0.34, L.baseD * 0.5 + 0.062 * S],
    [0.095 * S,  L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.048 * S],
    [0.115 * S,  L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.006 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.009 * S], 18, 8, {
    profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('front_carry_handle', handleGeo, matLeather));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Signature Ergonomic Thumb Strap & Bolster (+X left side)
  const bolsterGeo = makeRoundedBox(0.022 * S, L.baseH * 0.54, 0.13 * S, 0.008 * S, 2, smooth);
  const bolsterMesh = markNamedPart(makeMesh('thumb_grip_bolster', bolsterGeo, matWoodDark));
  bolsterMesh.position.set(L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.48, 0.02 * S);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const thumbLoopPts = [
    [L.baseW * 0.5 + 0.008 * S, L.footH + L.baseH * 0.48, -0.042 * S],
    [L.baseW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.50, -0.025 * S],
    [L.baseW * 0.5 + 0.056 * S, L.footH + L.baseH * 0.48,  0.020 * S],
    [L.baseW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.46,  0.065 * S],
    [L.baseW * 0.5 + 0.008 * S, L.footH + L.baseH * 0.48,  0.082 * S]
  ];
  const thumbLoopGeo = makeTaperedTube(thumbLoopPts, [0.010 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 16, 8, {
    profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0], capEnds: true
  });
  const thumbLoopMesh = markNamedPart(makeMesh('thumb_strap_loop', thumbLoopGeo, matLeather));
  animGroup.add(thumbLoopMesh);
  thumbLoopGeo.dispose();

  // 2. Interior Divider, Wooden Mixing Palette & Thumbhole Ring
  const dividerGeo = makeRoundedBox(0.016 * S, L.baseRecessD * 0.76, L.innerD - 0.008 * S, 0.004 * S, 1, 2.6);
  const dividerMesh = makeMesh('interior_divider', dividerGeo, matWoodDark);
  dividerMesh.position.set(L.dividerX, L.cavityFloorY + L.baseRecessD * 0.36, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const paletteW = (L.innerW * 0.5 + L.dividerX) - 0.024 * S;
  const paletteD = L.innerD - 0.022 * S;
  const paletteCenterX = -L.innerW * 0.5 + paletteW * 0.5 + 0.008 * S;
  const paletteGeo = makeRoundedBox(paletteW, 0.012 * S, paletteD, 0.005 * S, 2, 2.5);
  const paletteMesh = markNamedPart(makeMesh('mixing_palette_board', paletteGeo, matWoodDark));
  paletteMesh.position.set(paletteCenterX, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(paletteMesh);
  paletteGeo.dispose();

  const thumbRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 16);
  const thumbRingMesh = makeMesh('palette_thumbhole_ring', thumbRingGeo, matBrass);
  thumbRingMesh.rotation.x = Math.PI * 0.5;
  thumbRingMesh.position.set(paletteCenterX - paletteW * 0.30, L.cavityFloorY + 0.015 * S, paletteD * 0.28);
  animGroup.add(thumbRingMesh);
  thumbRingGeo.dispose();

  const matPaletteDecal = makeCanvasDecal('mat_palette_mix_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const swirls = [
      { x: w * 0.52, y: h * 0.45, r: w * 0.20, c: 'rgba(242,184,59,0.72)' },
      { x: w * 0.62, y: h * 0.55, r: w * 0.16, c: 'rgba(217,67,54,0.62)' },
      { x: w * 0.44, y: h * 0.60, r: w * 0.15, c: 'rgba(47,111,214,0.60)' },
      { x: w * 0.56, y: h * 0.36, r: w * 0.13, c: 'rgba(255,246,229,0.75)' }
    ];
    for (const sw of swirls) {
      const grad = ctx2d.createRadialGradient(sw.x, sw.y, 4, sw.x, sw.y, sw.r);
      grad.addColorStop(0, sw.c);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.04 });

  mountSurfaceDecal('palette_mix_swirl', paletteMesh, matPaletteDecal, [paletteW * 0.86, paletteD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Optional Paint Kit (Structure Knob: Daubs, Paint Tubes, Brushes & Dipper Cup)
  if (hasPaintKit) {
    const daubMats = [matRedPaint, matYellowPaint, matBluePaint, matGreenPaint, matCreamPaint];
    const daubGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.95, seed: 11
    });
    for (let i = 0; i < daubMats.length; i++) {
      const u = (i / (daubMats.length - 1)) - 0.5;
      const daub = makeMesh(`paint_daub_${i + 1}`, daubGeo, daubMats[i]);
      daub.position.set(paletteCenterX + u * (paletteW * 0.72), L.cavityFloorY + 0.018 * S, -paletteD * 0.34);
      daub.rotation.y = (rand() - 0.5) * 0.8;
      animGroup.add(daub);
    }
    daubGeo.dispose();

    // Right tray: 2 crimped oil paint tubes + 2 artist brushes
    const trayCenterX = (L.dividerX + L.innerW * 0.5) * 0.5 + 0.004 * S;
    const tubeLen = Math.min(0.11 * S, L.innerD * 0.30);
    const tubeGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.015 * S, tubeLen * 0.76],
      [0.007 * S, tubeLen * 0.86],
      [0.007 * S, tubeLen],
      [0, tubeLen]
    ], 12);
    const tubeSpecs = [
      { id: 1, z: -L.innerD * 0.24, mat: matRedPaint, rotY: 0.12 },
      { id: 2, z: -L.innerD * 0.06, mat: matBluePaint, rotY: -0.18 }
    ];
    for (const ts of tubeSpecs) {
      const tube = makeMesh(`oil_paint_tube_${ts.id}`, tubeGeo, ts.mat);
      tube.rotation.set(Math.PI * 0.5, 0, ts.rotY);
      tube.position.set(trayCenterX - 0.012 * S, L.cavityFloorY + 0.015 * S, ts.z);
      animGroup.add(tube);
    }
    tubeGeo.dispose();

    // 2 Artist Paintbrushes resting diagonally in tray
    const brushLen = L.innerD * 0.72;
    const brushHandleGeo = makeLatheProfile([
      [0, 0],
      [0.0032 * S, 0.015 * S],
      [0.0072 * S, brushLen * 0.62],
      [0.0062 * S, brushLen * 0.78],
      [0, brushLen * 0.78]
    ], 10);
    const ferruleGeo = makeLatheProfile([
      [0, brushLen * 0.76],
      [0.0068 * S, brushLen * 0.76],
      [0.0062 * S, brushLen * 0.88],
      [0, brushLen * 0.88]
    ], 10);
    const bristleGeo = makeLatheProfile([
      [0, brushLen * 0.87],
      [0.0065 * S, brushLen * 0.90],
      [0.0045 * S, brushLen * 0.96],
      [0, brushLen]
    ], 10);

    for (const [bIdx, bxOff, bTilt] of [[1, 0.022 * S, 0.06], [2, 0.044 * S, -0.05]]) {
      const bGrp = markNamedPart(makeOffsetGroup(animGroup, `artist_brush_${bIdx}`, {
        rot: [Math.PI * 0.5, 0, bTilt],
        pos: [trayCenterX + bxOff, L.cavityFloorY + 0.011 * S, -brushLen * 0.48]
      }));
      bGrp.add(makeMesh(`brush_handle_${bIdx}`, brushHandleGeo, bIdx === 1 ? matWood : matWoodDark));
      bGrp.add(makeMesh(`brush_ferrule_${bIdx}`, ferruleGeo, matSteel));
      bGrp.add(makeMesh(`brush_bristle_${bIdx}`, bristleGeo, matRubber));
    }
    brushHandleGeo.dispose();
    ferruleGeo.dispose();
    bristleGeo.dispose();

    // Brass Turpentine Dipper Cup clipped onto -X right rim
    const rDipper = 0.028 * S;
    const dipperH = 0.044 * S;
    const dipperGeo = makeLatheProfile([
      [0, 0],
      [rDipper * 0.88, 0],
      [rDipper, dipperH * 0.90],
      [rDipper * 1.08, dipperH],
      [rDipper * 0.86, dipperH],
      [rDipper * 0.80, dipperH * 0.16],
      [0, dipperH * 0.16]
    ], 14);
    const dipperMesh = markNamedPart(makeMesh('brass_dipper_cup', dipperGeo, matBrass));
    dipperMesh.position.set(-L.baseW * 0.5 - rDipper * 0.92, L.lidHingeY - dipperH * 0.62, 0.02 * S);
    animGroup.add(dipperMesh);
    dipperGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.6));
    const dipperClip = makeMesh('dipper_rim_clip', clipGeo, matSteel);
    dipperClip.position.set(-L.baseW * 0.5 - 0.004 * S, L.lidHingeY - 0.006 * S, 0.02 * S);
    animGroup.add(dipperClip);
    clipGeo.dispose();
  }

  // 4. Hinged Lid Assembly (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.56, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT * 0.90, L.lidRecessD, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('thumb_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid brass corner caps + front latch hasp
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.lidH + 0.006 * S, 0.042 * S, 0.007 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(sx * (L.baseW * 0.5 - 0.013 * S), L.lidH * 0.5, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.013 * S));
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, 0.014 * S, L.baseD + 0.008 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Outer Lid Top Brass Plaque (top_down & closed detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.008 * S, L.baseD * 0.24, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('lid_top_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.5);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lid_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8893A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3114';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B250E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLEIN AIR', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('THUMB BOX · NO. 04', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.40, transparent: false });

  mountSurfaceDecal('lid_plaque_text', plaqueMesh, matPlaqueDecal, [L.baseW * 0.38, L.baseD * 0.20], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Recessed Plein-Air Canvas Painting Panel inside lid (visible when open!)
  const panelW = L.baseW - L.wallT * 2.3;
  const panelD = L.baseD - L.wallT * 2.3;
  const canvasBoardGeo = makeRoundedBox(panelW, 0.008 * S, panelD, 0.002 * S, 1, 2.4);
  const canvasBoard = markNamedPart(makeMesh('lid_canvas_panel', canvasBoardGeo, matCanvas));
  canvasBoard.position.set(0, L.lidRecessD - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(canvasBoard);
  canvasBoardGeo.dispose();

  const matPaintingDecal = makeCanvasDecal('mat_plein_air_painting', (ctx2d, w, h) => {
    const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#3D78B8');
    sky.addColorStop(0.55, '#F5B971');
    sky.addColorStop(1, '#FFE4A3');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.32, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#536A8A';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.34);
    ctx2d.lineTo(w * 0.56, h * 0.56);
    ctx2d.lineTo(w * 0.80, h * 0.38);
    ctx2d.lineTo(w, h * 0.58);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#3B7A4A';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.58, w * 0.70, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.88, h * 0.76, w, h * 0.66);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#265336';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.18, h * 0.68, w * 0.10, 0, Math.PI * 2);
    ctx2d.arc(w * 0.86, h * 0.74, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 384, roughness: 0.72, metalness: 0.0, transparent: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE0B0', nightEmissiveIntensity: 0.22
  });

  mountSurfaceDecal('canvas_landscape_art', canvasBoard, matPaintingDecal, [panelW * 0.94, panelD * 0.92], {
    face: '-y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Twin brass canvas retainer clips inside lid
  const retainerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`canvas_retainer_${sx > 0 ? 'l' : 'r'}`, retainerGeo, matBrass);
    clip.position.set(sx * panelW * 0.34, L.lidRecessD - 0.010 * S, L.baseD - L.wallT * 1.15);
    lidOffset.add(clip);
  }
  retainerGeo.dispose();

  // Clip-on brass mini easel light on lid top rim (provides warm nightMode affordance)
  const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const lampClamp = makeMesh('easel_lamp_clamp', lampClampGeo, matBrass);
  lampClamp.position.set(0, L.lidH * 0.5, L.baseD + 0.004 * S);
  lidOffset.add(lampClamp);
  lampClampGeo.dispose();

  const lampNeckPts = [
    [0, L.lidH * 0.5, L.baseD + 0.010 * S],
    [0, -0.018 * S,   L.baseD + 0.048 * S],
    [0, -0.056 * S,   L.baseD + 0.030 * S]
  ];
  const lampNeckGeo = makeTaperedTube(lampNeckPts, [0.006 * S, 0.005 * S, 0.005 * S], 12, 8, { capEnds: true });
  const lampNeck = makeMesh('easel_lamp_neck', lampNeckGeo, matSteel);
  lidOffset.add(lampNeck);
  lampNeckGeo.dispose();

  const shadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.5));
  const shadeMesh = markNamedPart(makeMesh('easel_lamp_shade', shadeGeo, matBrass));
  shadeMesh.position.set(0, -0.060 * S, L.baseD + 0.024 * S);
  lidOffset.add(shadeMesh);
  shadeGeo.dispose();

  const bulbGeo = makeRoundedBox(0.072 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const bulbMesh = makeMesh('easel_lamp_bulb', bulbGeo, matLampGlow, false);
  bulbMesh.position.set(0, -0.052 * S, L.baseD + 0.016 * S);
  lidOffset.add(bulbMesh);
  bulbGeo.dispose();

  // 5. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [paletteCenterX, L.cavityFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [(L.dividerX + L.innerW * 0.5) * 0.5, L.cavityFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_thumb_box_body',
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