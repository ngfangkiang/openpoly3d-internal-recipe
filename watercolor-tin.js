// Asset: watercolor_tin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged Enamel Watercolor Tin

export const meta = {
  id: 'watercolor_tin',
  name: 'Artist Watercolor Tin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['art', 'watercolor', 'paint', 'palette', 'atelier', 'crafting', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside palette tray for brushes, water droppers, or pigment refills',
    top_stack: 'Top center of closed enamel lid for stacking sketchbooks or small art tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_enamel',
      options: ['cobalt_enamel', 'sage_atelier', 'crimson_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    panRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasTravelBrush: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt 12-Pan Studio Tin',
      values: { colorway: 'cobalt_enamel', accentColor: '', tinWidth: 0.48, panRows: 2, hasTravelBrush: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Closed Pocket 6-Pan Tin',
      values: { colorway: 'sage_atelier', accentColor: '', tinWidth: 0.36, panRows: 1, hasTravelBrush: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crimson Master Set',
      values: { colorway: 'crimson_vintage', accentColor: '#FF9E2C', tinWidth: 0.64, panRows: 2, hasTravelBrush: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Atelier Nightlight Tin',
      values: { colorway: 'cobalt_enamel', accentColor: '#00E5FF', tinWidth: 0.52, panRows: 2, hasTravelBrush: false, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sage Field Sketch Kit',
      values: { colorway: 'sage_atelier', accentColor: '#FF3B6B', tinWidth: 0.44, panRows: 1, hasTravelBrush: true, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'artist_brush_jar',
    'wooden_tabletop_easel',
    'linen_sketchbook_stack',
    'ceramic_water_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_enamel', 'sage_atelier', 'crimson_vintage'], 'cobalt_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.36, 0.64, 0.48);
  const panRows = clampInt(options.panRows, 1, 2, 2);
  const hasTravelBrush = options.hasTravelBrush !== undefined ? Boolean(options.hasTravelBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tinWidth, panRows, hasTravelBrush, openAmount, nightMode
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
    cobalt_enamel:   { enamel: '#254E8A', inner: '#F6F2E8', brass: '#D4A24C', steel: '#B8C4D0', wood: '#8B5A32', gem: '#FF9E2C' },
    sage_atelier:    { enamel: '#46735B', inner: '#F7F4EC', brass: '#CFA052', steel: '#BCC6CE', wood: '#9C6B3F', gem: '#FF3B6B' },
    crimson_vintage: { enamel: '#8E2B38', inner: '#F8F3E6', brass: '#E0B254', steel: '#B4BEC8', wood: '#6E4726', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_enamel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = tinWidth / 0.48;
  const baseW = tinWidth;
  const baseD = 0.28 * S;
  const baseH = 0.056 * S;
  const footH = 0.010 * S;
  const lidH = 0.028 * S;
  const wallT = 0.016 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.25;
  const innerD = baseD - wallT * 2.25;
  const cavityFloorY = footH + baseH * 0.28;
  const panCols = 6;
  const panW = (innerW - 0.036 * S) / panCols;
  const panD = (panRows === 2 ? 0.068 : 0.082) * S;
  const panH = 0.026 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidH, wallT,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    panCols, panW, panD, panH, panRows, hasTravelBrush
  });

  const matEnamel = makeMat('mat_tin_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.22,
    hdrMetalness: 0.40,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_tin_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.26,
    metalness: 0.05,
    clearcoat: 0.50,
    clearcoatRoughness: 0.18
  });
  const matBrass = makeMat('mat_tin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tin_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matPanCup = makeMat('mat_pan_cup', 'secondary_trim', {
    color: '#EDE7DA',
    roughness: 0.50,
    metalness: 0.02
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#3A261B',
    roughness: 0.66,
    metalness: 0.02
  });
  const matSponge = makeMat('mat_natural_sponge', 'stone_mineral', {
    color: '#D8B56A',
    roughness: 0.90,
    metalness: 0.0
  });
  const matClaspGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const PIGMENT_HEXES = [
    '#E8B82E', '#D95338', '#C42B4D', '#2D5DA8', '#2E8A74', '#8B4F2E',
    '#E0822D', '#943B7B', '#2784B8', '#528E3E', '#5A3D2B', '#39465A'
  ];
  const pigmentMats = PIGMENT_HEXES.map((hex, idx) =>
    makeMat(`mat_pigment_${idx + 1}`, 'stone_mineral', {
      color: hex,
      roughness: 0.86,
      metalness: 0.02
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_enamel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.enamel);
    if (matByName.mat_tin_inner) matByName.mat_tin_inner.color.set(p.inner);
    if (matByName.mat_tin_brass) matByName.mat_tin_brass.color.set(p.brass);
    if (matByName.mat_tin_steel) matByName.mat_tin_steel.color.set(p.steel);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // Primary Lower Tin Base (true hollow cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.72, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Inner Porcelain-Enamel Floor Liner (inset to avoid Z-fighting)
  const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('tin_inner_liner', linerGeo, matInner));
  linerMesh.position.set(0, L.cavityFloorY, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Four Embossed Bottom Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(
        sx * (L.baseW * 0.5 - 0.042 * S),
        (L.footH + 0.004 * S) * 0.5,
        sz * (L.baseD * 0.5 - 0.042 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear Fold-Out Thumb Ring on Underside-Rear (back_34 detail)
  const ringBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const ringBracket = makeMesh('tin_thumb_ring_bracket', ringBracketGeo, matBrass);
  ringBracket.position.set(0, L.footH + 0.012 * S, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(ringBracket);
  ringBracketGeo.dispose();

  const thumbRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16);
  const thumbRing = markNamedPart(makeMesh('tin_thumb_ring', thumbRingGeo, matBrass));
  thumbRing.rotation.x = Math.PI * 0.35;
  thumbRing.position.set(0, L.footH + 0.014 * S, -L.baseD * 0.5 - 0.022 * S);
  animGroup.add(thumbRing);
  thumbRingGeo.dispose();

  // Rear Piano-Hinge Knuckles + Continuous Steel Pin
  const rPin = 0.005 * S;
  const knuckleGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.046 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [kIdx, kx] of [[1, -L.baseW * 0.30], [2, 0], [3, L.baseW * 0.30]]) {
    const kn = makeMesh(`tin_hinge_knuckle_${kIdx}`, knuckleGeo, matBrass);
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, L.baseW * 0.72, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('tin_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Front Clasp Catch Plate + Faceted Focal Gem Affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.018 * S], [0.036 * S, 0.018 * S], [0.028 * S, -0.020 * S], [0, -0.028 * S], [-0.028 * S, -0.020 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspCatch = markNamedPart(makeMesh('tin_clasp_catch', claspGeo, matBrass));
  claspCatch.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspCatch);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const claspGem = markNamedPart(makeMesh('tin_clasp_gem', claspGemGeo, matClaspGem, false));
  claspGem.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Steel Pan Retention Rails + Watercolor Half-Pans
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.018 * S, 0.016 * S, 0.007 * S, 0.002 * S, 1, 2.4));
  const rowZPositions = L.panRows === 2
    ? [-L.innerD * 0.29, L.innerD * 0.29]
    : [-L.innerD * 0.20];

  const panCupGeo = makeRoundedBox(L.panW - 0.006 * S, L.panH, L.panD, 0.004 * S, 1, 2.3);
  const pigmentCakeGeo = makeRoundedBox(L.panW - 0.015 * S, 0.012 * S, L.panD - 0.011 * S, 0.004 * S, 2, 2.2);

  for (let r = 0; r < rowZPositions.length; r++) {
    const rz = rowZPositions[r];
    for (const sideSgn of [-1, 1]) {
      const rail = makeMesh(`pan_rail_${r + 1}_${sideSgn > 0 ? 'f' : 'b'}`, railGeo, matSteel);
      rail.position.set(0, L.cavityFloorY + 0.010 * S, rz + sideSgn * (L.panD * 0.5 + 0.005 * S));
      animGroup.add(rail);
    }

    for (let c = 0; c < L.panCols; c++) {
      const px = -((L.panCols - 1) * 0.5 - c) * (L.panW + 0.002 * S);
      const panIdx = r * L.panCols + c;
      const microYaw = (rand() - 0.5) * 0.035;

      const cup = makeMesh(`pan_cup_${panIdx + 1}`, panCupGeo, matPanCup);
      cup.position.set(px, L.cavityFloorY + L.panH * 0.5 + 0.003 * S, rz);
      cup.rotation.y = microYaw;
      animGroup.add(cup);

      const cake = makeMesh(`pan_cake_${panIdx + 1}`, pigmentCakeGeo, pigmentMats[panIdx % pigmentMats.length]);
      cake.position.set(px, L.cavityFloorY + L.panH + 0.002 * S, rz);
      cake.rotation.y = microYaw;
      animGroup.add(cake);
    }
  }
  railGeo.dispose();
  panCupGeo.dispose();
  pigmentCakeGeo.dispose();

  // Natural Dabbing Sponge (present in 1-row compact/field configuration)
  if (L.panRows === 1) {
    const spongeGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.92, seed: 19
    });
    const sponge = markNamedPart(makeMesh('tin_sponge', spongeGeo, matSponge));
    sponge.position.set(L.innerW * 0.34, L.cavityFloorY + 0.017 * S, L.innerD * 0.26);
    sponge.rotation.y = 0.25;
    animGroup.add(sponge);
    spongeGeo.dispose();
  }

  // Optional Travel Watercolor Brush resting in Center / Front Channel
  if (L.hasTravelBrush) {
    const brushZ = L.panRows === 2 ? 0 : L.innerD * 0.24;
    const brushY = L.cavityFloorY + 0.020 * S;
    const brushSpan = L.innerW * (L.panRows === 2 ? 0.82 : 0.62);
    const brushOffsetX = L.panRows === 2 ? 0 : -L.innerW * 0.12;
    const rHandle = 0.0085 * S;
    const rFerrule = 0.0088 * S;
    const rBristle = 0.0072 * S;

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4));
    for (const [ci, cx] of [[1, brushOffsetX - brushSpan * 0.24], [2, brushOffsetX + brushSpan * 0.18]]) {
      const cradle = makeMesh(`brush_cradle_${ci}`, cradleGeo, matBrass);
      cradle.position.set(cx, L.cavityFloorY + 0.009 * S, brushZ);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const handleLen = brushSpan * 0.64;
    const handleGeo = makeLatheProfile([
      [0, 0],
      [rHandle * 0.42, 0.006 * S],
      [rHandle * 0.72, handleLen * 0.35],
      [rHandle, handleLen * 0.76],
      [rHandle * 0.92, handleLen],
      [0, handleLen]
    ], 12);
    handleGeo.rotateZ(-Math.PI * 0.5);
    const brushHandle = markNamedPart(makeMesh('travel_brush_handle', handleGeo, matWood));
    brushHandle.position.set(brushOffsetX - brushSpan * 0.48, brushY, brushZ);
    animGroup.add(brushHandle);
    handleGeo.dispose();

    const ferruleLen = brushSpan * 0.18;
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rFerrule, 0],
      [rFerrule * 1.04, ferruleLen * 0.35],
      [rFerrule * 0.88, ferruleLen],
      [0, ferruleLen]
    ], 12);
    ferruleGeo.rotateZ(-Math.PI * 0.5);
    const brushFerrule = makeMesh('travel_brush_ferrule', ferruleGeo, matBrass);
    brushFerrule.position.set(brushOffsetX - brushSpan * 0.48 + handleLen - 0.004 * S, brushY, brushZ);
    animGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const bristleLen = brushSpan * 0.18;
    const bristleGeo = makeLatheProfile([
      [0, 0],
      [rBristle, 0],
      [rBristle * 1.05, bristleLen * 0.28],
      [rBristle * 0.52, bristleLen * 0.72],
      [0, bristleLen]
    ], 12);
    bristleGeo.rotateZ(-Math.PI * 0.5);
    const brushBristle = markNamedPart(makeMesh('travel_brush_tip', bristleGeo, matBristle));
    brushBristle.position.set(brushOffsetX - brushSpan * 0.48 + handleLen + ferruleLen - 0.008 * S, brushY, brushZ);
    animGroup.add(brushBristle);
    bristleGeo.dispose();
  }

  // Hinged Lid Pivot (Zeroed Rest Pose; preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.05, 0, 0] });

  // Hollow Enamel Lid Shell (recessed underside for mixing wells)
  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT * 0.9, L.lidH * 0.68, 0.007 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tin_lid_shell', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner Porcelain Mixing Palette Plate + 2 Raised Dividers (3 Mixing Wells)
  const mixPlateGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.006 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const mixPlate = markNamedPart(makeMesh('lid_mixing_plate', mixPlateGeo, matInner));
  mixPlate.position.set(0, L.lidH - 0.011 * S, L.baseD * 0.5);
  lidOffset.add(mixPlate);
  mixPlateGeo.dispose();

  const dividerGeo = makeRoundedBox(0.010 * S, 0.011 * S, L.innerD - 0.020 * S, 0.003 * S, 1, 2.3);
  for (const [dIdx, dx] of [[1, -L.innerW * 0.165], [2, L.innerW * 0.165]]) {
    const div = makeMesh(`lid_mix_divider_${dIdx}`, dividerGeo, matInner);
    div.position.set(dx, L.lidH - 0.014 * S, L.baseD * 0.5);
    lidOffset.add(div);
  }
  dividerGeo.dispose();

  // Painted Watercolor Mixing Wash Decal inside the 3 Mixing Wells
  const matWashDecal = makeCanvasDecal('mat_mixing_washes', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pools = [
      { x: w * 0.17, y: h * 0.52, rx: w * 0.11, ry: h * 0.28, c1: 'rgba(45, 93, 168, 0.72)', c2: 'rgba(39, 132, 184, 0.18)' },
      { x: w * 0.50, y: h * 0.48, rx: w * 0.12, ry: h * 0.30, c1: 'rgba(232, 184, 46, 0.74)', c2: 'rgba(217, 83, 56, 0.22)' },
      { x: w * 0.83, y: h * 0.54, rx: w * 0.11, ry: h * 0.27, c1: 'rgba(46, 138, 116, 0.68)', c2: 'rgba(82, 142, 62, 0.16)' }
    ];
    for (const p of pools) {
      const grad = ctx2d.createRadialGradient(p.x, p.y, 4, p.x, p.y, Math.max(p.rx, p.ry));
      grad.addColorStop(0, p.c1);
      grad.addColorStop(1, p.c2);
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.ellipse(p.x, p.y, p.rx, p.ry, 0.15, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.18, metalness: 0.04 });

  mountSurfaceDecal('lid_mixing_washes', mixPlate, matWashDecal, [L.innerW * 0.88, L.innerD * 0.78], {
    face: '-y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Top Outer Brass Bezel + Vintage Atelier Plaque Decal (top_down & closed hero detail)
  const badgeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.007 * S, L.baseD * 0.34, 0.004 * S, 1, 2.5));
  const badgeBezel = markNamedPart(makeMesh('tin_top_badge', badgeBezelGeo, matBrass));
  badgeBezel.position.set(0, L.lidH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(badgeBezel);
  badgeBezelGeo.dispose();

  const matTopLabel = makeCanvasDecal('mat_tin_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A3548';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUARELLE', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#8C5E28';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FINE WATERCOLORS', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('tin_top_label_decal', badgeBezel, matTopLabel, [L.baseW * 0.38, L.baseD * 0.27], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: lidOffset
  });

  // Lid Front Brass Clasp Tongue
  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const lidTongue = makeMesh('tin_lid_clasp_tongue', tongueGeo, matBrass);
  lidTongue.position.set(0, 0.002 * S, L.baseD + 0.004 * S);
  lidOffset.add(lidTongue);
  tongueGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_watercolor_tin',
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