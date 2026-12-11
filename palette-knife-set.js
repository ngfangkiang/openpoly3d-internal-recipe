// Asset: palette_knife_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged artisan studio case holding 3-5 sculpted offset steel palette knives with turned handles, brass ferrules, optional impasto paint dabs, and studio LED bar.

export const meta = {
  id: 'palette_knife_set',
  name: 'Artisan Palette Knife Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_tool_kit', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'painting', 'palette_knife', 'crafting', 'tool_kit', 'wood_case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the velvet-lined knife tray for loose brushes or pigment jars',
    top_stack: 'Top surface of the closed wooden lid for stacking sketchbooks or small props',
    slot_1: 'Primary left knife cradle slot inside the case',
    slot_2: 'Center knife cradle slot inside the case',
    slot_3: 'Right knife cradle slot inside the case'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_atelier',
      options: ['walnut_atelier', 'birch_studio', 'ebony_master']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    knifeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasPaintDabs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Atelier 5-Piece Set',
      values: { colorway: 'walnut_atelier', accentColor: '', knifeCount: 5, hasPaintDabs: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Piece Travel Case',
      values: { colorway: 'birch_studio', accentColor: '', knifeCount: 3, hasPaintDabs: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Ebony 5-Piece Studio Set',
      values: { colorway: 'ebony_master', accentColor: '#FF9E2C', knifeCount: 5, hasPaintDabs: true, openAmount: 0.95, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Case',
      values: { colorway: 'ebony_master', accentColor: '#00E5FF', knifeCount: 4, hasPaintDabs: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Birch 4-Piece Display',
      values: { colorway: 'birch_studio', accentColor: '#C93B4B', knifeCount: 4, hasPaintDabs: false, openAmount: 0.65, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'artist_brush_jar',
    'studio_tabletop_easel',
    'oil_paint_tube_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_atelier', 'birch_studio', 'ebony_master'], 'walnut_atelier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const knifeCount = clampInt(options.knifeCount, 3, 5, 5);
  const hasPaintDabs = options.hasPaintDabs !== undefined ? Boolean(options.hasPaintDabs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, knifeCount, hasPaintDabs, openAmount, nightMode, scale: scaleVal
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
    walnut_atelier: {
      caseWood: '#6E4726',
      handleWood: '#B57948',
      velvet: '#2C5145',
      brass: '#D4A24C',
      steel: '#C4D0DC',
      iron: '#3A414A',
      led: '#FFCC70',
      paintAccent: '#E8A832'
    },
    birch_studio: {
      caseWood: '#C6A06E',
      handleWood: '#DFBD8C',
      velvet: '#2E5682',
      brass: '#DAB464',
      steel: '#CFD9E4',
      iron: '#4A5360',
      led: '#FFE6A8',
      paintAccent: '#D9544D'
    },
    ebony_master: {
      caseWood: '#3A322E',
      handleWood: '#82392E',
      velvet: '#732431',
      brass: '#E0B04E',
      steel: '#C9D5E2',
      iron: '#2A2F38',
      led: '#FFB85C',
      paintAccent: '#38A89D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_atelier;
  const ledHex = resolveHex(accentColor, pal.led);
  const paintAccentHex = resolveHex(accentColor, pal.paintAccent);

  const S = scaleVal;
  const caseW = (0.30 + knifeCount * 0.052) * S;
  const caseD = 0.36 * S;
  const footH = 0.014 * S;
  const baseH = 0.058 * S;
  const lidH = 0.042 * S;
  const wallThick = 0.022 * S;
  const baseRecess = 0.040 * S;
  const lidRecess = 0.026 * S;
  const innerW = caseW - wallThick * 2;
  const innerD = caseD - wallThick * 2;
  const trayFloorY = footH + baseH - baseRecess;
  const velvetH = 0.008 * S;
  const trayTopY = trayFloorY + velvetH;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const rHandle = 0.0112 * S;
  const rFerrule = 0.0076 * S;
  const rNeck = 0.0022 * S;
  const rRivet = 0.0046 * S;
  const handleLen = 0.118 * S;
  const ferruleLen = 0.022 * S;
  const knifeBaseY = trayTopY + rHandle + 0.004 * S;
  const slotPitch = (innerW - 0.044 * S) / knifeCount;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, wallThick, baseRecess, lidRecess,
    innerW, innerD, trayFloorY, velvetH, trayTopY, lidHingeY, lidHingeZ,
    rHandle, rFerrule, rNeck, rRivet, handleLen, ferruleLen, knifeBaseY, slotPitch,
    knifeCount
  });

  const matCaseWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.caseWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.50, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_velvet_tray', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_studio_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPaintRed = makeMat('mat_paint_red', 'primary_surface', { color: '#D93B3B', roughness: 0.14, metalness: 0.04 });
  const matPaintOchre = makeMat('mat_paint_ochre', 'primary_surface', { color: '#E8A832', roughness: 0.15, metalness: 0.04 });
  const matPaintCobalt = makeMat('mat_paint_cobalt', 'primary_surface', { color: '#2E6CD6', roughness: 0.14, metalness: 0.04 });
  const matPaintViridian = makeMat('mat_paint_viridian', 'primary_surface', { color: '#2F9E68', roughness: 0.15, metalness: 0.04 });
  const matPaintAccent = makeMat('mat_paint_accent', 'primary_surface', { color: paintAccentHex, roughness: 0.14, metalness: 0.04 });
  const paintMats = [matPaintRed, matPaintOchre, matPaintCobalt, matPaintViridian, matPaintAccent];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_atelier;
    const lHex = rHex(applied.accentColor, p.led);
    const paHex = rHex(applied.accentColor, p.paintAccent);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.caseWood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_velvet_tray) matByName.mat_velvet_tray.color.set(p.velvet);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_paint_accent) matByName.mat_paint_accent.color.set(paHex);
    if (matByName.mat_studio_led) {
      matByName.mat_studio_led.color.set(lHex);
      setDayEmissive(matByName.mat_studio_led, lHex, 0.12);
      setNightEmissive(matByName.mat_studio_led, lHex, 1.45);
    }
  });

  // ---- Case Base (Hollow Recessed Wooden Tray) ----
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallThick, L.baseRecess, 0.007 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matCaseWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.006 * S, 0.032 * S, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.caseW * 0.5 - 0.030 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.caseD * 0.5 - 0.030 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.caseW * 0.5 - 0.011 * S), L.footH + L.baseH * 0.5, sz * (L.caseD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.011 * S), L.footH + L.baseH * 0.5, sz * (L.caseD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Front brass latch catch + indicator gem
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.030 * S, 0.016 * S], [0.030 * S, 0.016 * S], [0.024 * S, -0.018 * S], [0, -0.024 * S], [-0.024 * S, -0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const catchMesh = markNamedPart(makeMesh('case_front_catch', catchGeo, matBrass));
  catchMesh.position.set(0, L.lidHingeY - 0.018 * S, L.caseD * 0.5 + 0.005 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const catchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const catchGem = makeMesh('case_latch_gem', catchGemGeo, matLed, false);
  catchGem.position.set(0, L.lidHingeY - 0.019 * S, L.caseD * 0.5 + 0.012 * S);
  animGroup.add(catchGem);
  catchGemGeo.dispose();

  // Rear brass hinges (back_34 hardware polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.052 * S, 8);
  for (const [hi, hx] of [[1, -L.caseW * 0.30], [2, L.caseW * 0.30]]) {
    const leafBot = makeMesh(`case_hinge_base_${hi}`, hingeLeafGeo, matBrass);
    leafBot.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leafBot);

    const pin = makeMesh(`case_hinge_pin_${hi}`, hingePinGeo, matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // Interior velvet liner & wooden cradle bars
  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, L.velvetH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('tray_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.trayFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const cradleBarGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (const [ci, cz] of [['front', 0.072 * S], ['mid', -0.008 * S]]) {
    const bar = makeMesh(`tray_cradle_${ci}`, cradleBarGeo, matCaseWood);
    bar.position.set(0, L.trayTopY + 0.0035 * S, cz);
    animGroup.add(bar);
  }
  cradleBarGeo.dispose();

  // Divider ribs between knife slots
  const dividerGeo = makeRoundedBox(0.006 * S, 0.014 * S, L.innerD - 0.044 * S, 0.002 * S, 1, 2.4);
  for (let i = 1; i < knifeCount; i++) {
    const dx = -((knifeCount - 1) * 0.5) * L.slotPitch + (i - 0.5) * L.slotPitch;
    const div = makeMesh(`tray_divider_${i}`, dividerGeo, matCaseWood);
    div.position.set(dx, L.trayTopY + 0.006 * S, -0.004 * S);
    animGroup.add(div);
  }
  dividerGeo.dispose();

  // ---- Sculpted Palette Knives (3 to 5 distinct blade silhouettes) ----
  const handleProfile = [
    [0, 0],
    [L.rFerrule * 0.92, 0.001 * S],
    [L.rFerrule * 0.98, 0.014 * S],
    [L.rHandle * 0.78, 0.032 * S],
    [L.rHandle * 0.96, 0.056 * S],
    [L.rHandle * 1.00, 0.082 * S],
    [L.rHandle * 0.88, 0.104 * S],
    [L.rHandle * 0.52, 0.114 * S],
    [0, L.handleLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, 14, null, 40);

  const ferruleProfile = [
    [0, 0],
    [L.rFerrule * 0.72, 0.001 * S],
    [L.rFerrule * 0.78, 0.005 * S],
    [L.rFerrule * 0.88, 0.013 * S],
    [L.rFerrule * 1.02, 0.018 * S],
    [L.rFerrule * 1.06, L.ferruleLen - 0.001 * S],
    [0, L.ferruleLen]
  ];
  const ferruleGeo = makeLatheProfile(ferruleProfile, 12, null, 35);

  const bladeShapes = [
    // 1. Classic Diamond Trowel
    [
      [-0.0045 * S, 0], [0.0045 * S, 0],
      [0.0135 * S, 0.022 * S], [0.0110 * S, 0.048 * S],
      [0, 0.082 * S],
      [-0.0110 * S, 0.048 * S], [-0.0135 * S, 0.022 * S]
    ],
    // 2. Rounded Teardrop / Pear
    [
      [-0.0042 * S, 0], [0.0042 * S, 0],
      [0.0145 * S, 0.020 * S], [0.0150 * S, 0.046 * S],
      [0.0085 * S, 0.068 * S], [0, 0.075 * S],
      [-0.0085 * S, 0.068 * S], [-0.0150 * S, 0.046 * S], [-0.0145 * S, 0.020 * S]
    ],
    // 3. Long Narrow Mixing Spatula
    [
      [-0.0045 * S, 0], [0.0045 * S, 0],
      [0.0072 * S, 0.016 * S], [0.0068 * S, 0.076 * S],
      [0.0038 * S, 0.088 * S], [0, 0.091 * S],
      [-0.0038 * S, 0.088 * S], [-0.0068 * S, 0.076 * S], [-0.0072 * S, 0.016 * S]
    ],
    // 4. Wide Fan / Chisel Impasto Blade
    [
      [-0.0050 * S, 0], [0.0050 * S, 0],
      [0.0115 * S, 0.022 * S], [0.0175 * S, 0.058 * S],
      [0.0155 * S, 0.068 * S], [-0.0155 * S, 0.068 * S],
      [-0.0175 * S, 0.058 * S], [-0.0115 * S, 0.022 * S]
    ],
    // 5. Fine Detail Lancet
    [
      [-0.0036 * S, 0], [0.0036 * S, 0],
      [0.0088 * S, 0.018 * S], [0.0062 * S, 0.046 * S],
      [0, 0.076 * S],
      [-0.0062 * S, 0.046 * S], [-0.0088 * S, 0.018 * S]
    ]
  ];

  // Cranked offset trowel neck connecting ferrule (+Z) to blade heel (-Z)
  const neckPts = [
    [0, 0, 0.006 * S],
    [0, 0.001 * S, -0.006 * S],
    [0, -0.0075 * S, -0.018 * S],
    [0, -0.0085 * S, -0.032 * S],
    [0, -0.0085 * S, -0.042 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [L.rNeck * 1.15, L.rNeck, L.rNeck * 0.95, L.rNeck * 0.9, L.rNeck * 0.85], 12, 6, {
    profile: 'strap',
    aspect: 0.45,
    normalHint: [0, 1, 0],
    capEnds: true
  });

  const handleFrontZ = 0.014 * S;
  const ferruleFrontZ = handleFrontZ - L.ferruleLen + 0.004 * S;
  const slotPositions = [];

  for (let i = 0; i < knifeCount; i++) {
    const kx = (i - (knifeCount - 1) * 0.5) * L.slotPitch;
    slotPositions.push(kx);
    const kGroup = markNamedPart(makeGroup(`palette_knife_${i + 1}`));
    kGroup.position.set(kx, L.knifeBaseY, 0);
    kGroup.rotation.y = (rand() - 0.5) * 0.035;
    animGroup.add(kGroup);

    const handleMesh = makeMesh(`knife_${i + 1}_handle`, handleGeo, matHandleWood);
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(0, 0, handleFrontZ);
    kGroup.add(handleMesh);

    const ferruleMesh = makeMesh(`knife_${i + 1}_ferrule`, ferruleGeo, matBrass);
    ferruleMesh.rotation.x = Math.PI * 0.5;
    ferruleMesh.position.set(0, 0, ferruleFrontZ);
    kGroup.add(ferruleMesh);

    const neckMesh = makeMesh(`knife_${i + 1}_neck`, neckGeo, matSteel);
    neckMesh.position.set(0, 0, ferruleFrontZ + 0.002 * S);
    kGroup.add(neckMesh);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      bladeShapes[i % bladeShapes.length],
      0.0028 * S,
      0.0007 * S,
      { axis: 'y', cornerRadius: 0.0012 * S, bevelSegments: 1 }
    ));
    const bladeMesh = makeMesh(`knife_${i + 1}_blade`, bladeGeo, matSteel);
    bladeMesh.rotation.y = Math.PI;
    bladeMesh.position.set(0, -0.0085 * S, ferruleFrontZ - 0.035 * S);
    kGroup.add(bladeMesh);
    bladeGeo.dispose();

    if (hasPaintDabs) {
      const dabGeo = makeSmoothBlob(0.0068 * S, {
        wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.55, seed: 11 + i * 7
      });
      const dabMesh = makeMesh(`knife_${i + 1}_paint_dab`, dabGeo, paintMats[i % paintMats.length]);
      dabMesh.position.set((i % 2 === 0 ? 0.0025 : -0.0025) * S, -0.0062 * S, ferruleFrontZ - 0.088 * S);
      dabMesh.rotation.y = (i % 2 === 0 ? 0.25 : -0.25);
      kGroup.add(dabMesh);
      dabGeo.dispose();
    }
  }
  handleGeo.dispose();
  ferruleGeo.dispose();
  neckGeo.dispose();

  // Optional brass wipe bar & mixing pigment strip inside front lip when hasPaintDabs is active
  if (hasPaintDabs) {
    const stripGeo = makeRoundedBox(L.innerW - 0.036 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4);
    const stripMesh = markNamedPart(makeMesh('tray_pigment_strip', stripGeo, matBrass));
    stripMesh.position.set(0, L.trayTopY + 0.003 * S, L.innerD * 0.5 - 0.015 * S);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const dotGeo = makeSmoothBlob(0.0046 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.2, scaleY: 0.48, scaleZ: 1.0, seed: 31
    });
    for (let p = 0; p < 5; p++) {
      const px = (p - 2) * (L.innerW * 0.15);
      const dot = makeMesh(`pigment_swatch_${p + 1}`, dotGeo, paintMats[p % paintMats.length]);
      dot.position.set(px, L.trayTopY + 0.0068 * S, L.innerD * 0.5 - 0.015 * S);
      animGroup.add(dot);
    }
    dotGeo.dispose();
  }

  // ---- Hinged Wooden Lid (Zeroed Rest Pose + Hollow Interior) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.78, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallThick, L.lidRecess, 0.007 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matCaseWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Raised top bezel inlay panel (top_down polish)
  const lidInlayGeo = makeRoundedBox(L.caseW - 0.056 * S, 0.007 * S, L.caseD - 0.056 * S, 0.004 * S, 2, 2.4);
  const lidInlay = makeMesh('lid_top_inlay', lidInlayGeo, matHandleWood);
  lidInlay.position.set(0, L.lidH + 0.0025 * S, L.caseD * 0.5);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  // Lid brass corners & rear hinge upper leaves
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.lidH + 0.004 * S, 0.030 * S, 0.005 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(
        sx * (L.caseW * 0.5 - 0.011 * S),
        L.lidH * 0.5 + 0.001 * S,
        sz === 0 ? 0.011 * S : L.caseD - 0.011 * S
      );
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const lidLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (const [hi, hx] of [[1, -L.caseW * 0.30], [2, L.caseW * 0.30]]) {
    const leafTop = makeMesh(`lid_hinge_leaf_${hi}`, lidLeafGeo, matBrass);
    leafTop.position.set(hx, 0.012 * S, -0.004 * S);
    lidOffset.add(leafTop);
  }
  lidLeafGeo.dispose();

  // Front brass hasp on lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, 0.004 * S, L.caseD + 0.005 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Inner lid velvet liner, retaining brass bar & studio inspection LED strip
  const lidVelvetGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.006 * S, L.innerD - 0.010 * S, 0.002 * S, 1, 2.4);
  const lidVelvet = makeMesh('lid_inner_velvet', lidVelvetGeo, matVelvet);
  lidVelvet.position.set(0, L.lidH - L.lidRecess + 0.003 * S, L.caseD * 0.5);
  lidOffset.add(lidVelvet);
  lidVelvetGeo.dispose();

  const retainBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.028 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5));
  const retainBar = makeMesh('lid_retaining_bar', retainBarGeo, matBrass);
  retainBar.position.set(0, L.lidH - L.lidRecess - 0.003 * S, L.caseD * 0.5 + 0.068 * S);
  lidOffset.add(retainBar);
  retainBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const rPin = makeMesh(`lid_bar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rPin.position.set(sx * (L.innerW * 0.5 - 0.022 * S), L.lidH - L.lidRecess - 0.005 * S, L.caseD * 0.5 + 0.068 * S);
    lidOffset.add(rPin);
  }
  rivetGeo.dispose();

  const ledHousingGeo = makeRoundedBox(L.innerW * 0.68, 0.009 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const ledHousing = makeMesh('lid_led_housing', ledHousingGeo, matIron);
  ledHousing.position.set(0, L.lidH - L.lidRecess - 0.002 * S, L.caseD - L.wallThick - 0.014 * S);
  lidOffset.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.innerW * 0.62, 0.005 * S, 0.007 * S, 0.0015 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('lid_studio_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.lidH - L.lidRecess - 0.0055 * S, L.caseD - L.wallThick - 0.014 * S);
  lidOffset.add(ledStrip);
  ledStripGeo.dispose();

  // ---- Branded Atelier Decals (Lid Top + Inner Lid Chart) ----
  const matBrandDecal = makeCanvasDecal('mat_atelier_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#9E7432';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F5DEB3';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER FINE ARTS', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('TEMPERED STEEL PALETTE KNIVES', w * 0.5, h * 0.66, w - 76);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('lid_top_plaque', lidInlay, matBrandDecal, [L.caseW * 0.48, L.caseD * 0.34], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  const matInnerChart = makeCanvasDecal('mat_inner_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE5CE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B6534';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLADE PROFILE INDEX', w * 0.5, 44, w - 56);
    const labels = ['NO.1 TROWEL', 'NO.2 PEAR', 'NO.3 SPATULA', 'NO.4 CHISEL', 'NO.5 LANCET'];
    ctx2d.font = '600 18px sans-serif';
    for (let idx = 0; idx < 5; idx++) {
      const cx = 56 + idx * ((w - 112) / 4);
      ctx2d.strokeStyle = '#6E502B';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 82);
      ctx2d.lineTo(cx + 12, 122);
      ctx2d.lineTo(cx, 166);
      ctx2d.lineTo(cx - 12, 122);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#4A3623';
      ctx2d.fillText(labels[idx], cx, 198, 86);
    }
  }, { width: 512, height: 256, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('lid_inner_index_card', lidVelvet, matInnerChart, [L.innerW * 0.72, L.innerD * 0.44], {
    face: '-y',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const s1x = slotPositions[0] ?? -L.slotPitch;
  const s2x = slotPositions[Math.floor(slotPositions.length * 0.5)] ?? 0;
  const s3x = slotPositions[slotPositions.length - 1] ?? L.slotPitch;
  addSocket('slot_1', animGroup, [s1x, L.knifeBaseY, 0], [0, 0, 0], { accepts: ['tool', 'pickup', 'prop_small'] });
  addSocket('slot_2', animGroup, [s2x, L.knifeBaseY, 0], [0, 0, 0], { accepts: ['tool', 'pickup', 'prop_small'] });
  addSocket('slot_3', animGroup, [s3x, L.knifeBaseY, 0], [0, 0, 0], { accepts: ['tool', 'pickup', 'prop_small'] });

  addAutoCollider(baseMesh, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_case_lid',
    type: 'box',
    parentNode: lidOffset,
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