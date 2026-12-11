// Asset: wooden_window_shutter | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Wall-mounted cottage wooden window shutter with twin zeroed-rest hinged louvered leaves,
// forged iron strap hinges, cozy emissive leaded pane, and optional under-sill flower box.

export const meta = {
  id: 'wooden_window_shutter',
  name: 'Wooden Window Shutter',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutter', 'interactive_hinge', 'customizable_colorway'],
  sceneTags: ['window', 'shutter', 'wood', 'cottage', 'architectural', 'prop', 'hinge'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Center of the wooden window sill for placing potted herbs, lanterns, or small props',
    top_stack: 'Top center of the upper lintel cornice for garlands, signs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'coastal_pine', 'aged_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shutterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.86,
      max: 1.44,
      step: 0.06
    },
    hasFlowerBox: {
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
      label: 'Warm Oak Cottage Shutter',
      values: { colorway: 'warm_oak', accentColor: '', shutterWidth: 1.12, hasFlowerBox: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Coastal Shutter',
      values: { colorway: 'coastal_pine', accentColor: '', shutterWidth: 0.86, hasFlowerBox: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Walnut Manor Shutter',
      values: { colorway: 'aged_walnut', accentColor: '', shutterWidth: 1.44, hasFlowerBox: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Lantern-Lit Night Window',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', shutterWidth: 1.18, hasFlowerBox: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Coastal Half-Open Shutter',
      values: { colorway: 'coastal_pine', accentColor: '#7BD3EA', shutterWidth: 1.32, hasFlowerBox: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cottage_wall_lantern',
    'wooden_window_flower_box',
    'rustic_timber_door',
    'hanging_wooden_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'coastal_pine', 'aged_walnut'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shutterWidth = clamp(options.shutterWidth, 0.86, 1.44, 1.12);
  const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shutterWidth, hasFlowerBox, openAmount, nightMode, scale: scaleVal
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
    warm_oak: {
      shutter: '#9C6B3F',
      frame: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      glass: '#8FD3F4',
      glow: '#FF9E2C',
      soil: '#4B3624',
      leaf: '#4E8C46',
      blossom: '#E86A58'
    },
    coastal_pine: {
      shutter: '#5D8C96',
      frame: '#D9CEB8',
      iron: '#3E4652',
      brass: '#C9A258',
      glass: '#9EE0F8',
      glow: '#FFB347',
      soil: '#524030',
      leaf: '#56A052',
      blossom: '#F4D35E'
    },
    aged_walnut: {
      shutter: '#5E3D28',
      frame: '#3F281A',
      iron: '#2E343D',
      brass: '#D9A94E',
      glass: '#7EBBD8',
      glow: '#FF8C32',
      soil: '#3D2B1F',
      leaf: '#3B7542',
      blossom: '#D9536F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = shutterWidth * S;
  const frameH = 1.28 * S;
  const frameD = 0.14 * S;
  const borderW = 0.095 * S;
  const innerW = frameW - borderW * 2;
  const innerH = frameH - borderW * 2;
  const lintelW = frameW + 0.16 * S;
  const lintelH = 0.082 * S;
  const lintelD = frameD + 0.064 * S;
  const sillW = frameW + 0.14 * S;
  const sillH = 0.066 * S;
  const sillD = frameD + 0.092 * S;
  const leafW = innerW * 0.5 - 0.006 * S;
  const leafH = innerH - 0.012 * S;
  const leafD = 0.038 * S;
  const hingeX = innerW * 0.5 + 0.010 * S;
  const hingeZ = frameD + 0.018 * S;
  const maxOpenRad = (155 * Math.PI) / 180;
  const boxW = frameW * 0.86;
  const boxH = 0.21 * S;
  const boxD = 0.20 * S;
  const L = strictLayout({
    S, frameW, frameH, frameD, borderW, innerW, innerH,
    lintelW, lintelH, lintelD, sillW, sillH, sillD,
    leafW, leafH, leafD, hingeX, hingeZ, maxOpenRad,
    boxW, boxH, boxD,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matShutter = makeMat('mat_shutter_wood', 'wood_natural', {
    color: pal.shutter, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_frame_wood', 'secondary_trim', {
    color: pal.frame, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_window_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_foliage_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.64, metalness: 0.02
  });
  const matBlossom = makeMat('mat_blossom_petal', 'cloth_accent', {
    color: pal.blossom, roughness: 0.48, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frame);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_foliage_leaf) matByName.mat_foliage_leaf.color.set(p.leaf);
    if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.blossom);
    if (matByName.mat_window_glass) {
      matByName.mat_window_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_window_glass, gHex, 0.06);
      setNightEmissive(matByName.mat_window_glass, gHex, 1.25);
    }
  });

  // --- Primary Static Window Frame & Recessed Opening ---
  const casingGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.borderW, L.frameD * 0.68, 0.014 * S, { upAxis: '+z' });
  const casingMesh = markNamedPart(makeMesh('window_casing', casingGeo, matFrame));
  casingMesh.position.set(0, 0, L.frameD * 0.5);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW - 0.014 * S, L.innerH - 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('window_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.frameD * 0.44);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const vMullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.innerH - 0.010 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const vMullion = makeMesh('window_mullion_v', vMullionGeo, matFrame);
  vMullion.position.set(0, 0, L.frameD * 0.58);
  animGroup.add(vMullion);
  vMullionGeo.dispose();

  const hMullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010 * S, 0.030 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const hMullion = makeMesh('window_mullion_h', hMullionGeo, matFrame);
  hMullion.position.set(0, 0.08 * S, L.frameD * 0.64);
  animGroup.add(hMullion);
  hMullionGeo.dispose();

  // --- Upper Lintel Cornice, Cap, Corbels & Crest Decal ---
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.014 * S, 2, L.smoothness));
  const lintelMesh = markNamedPart(makeMesh('window_lintel', lintelGeo, matFrame));
  lintelMesh.position.set(0, L.frameH * 0.5 + L.lintelH * 0.36, L.lintelD * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const lintelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW + 0.048 * S, 0.032 * S, L.lintelD + 0.026 * S, 0.008 * S, 2, L.smoothness));
  const lintelCap = makeMesh('window_lintel_cap', lintelCapGeo, matShutter);
  lintelCap.position.set(0, L.frameH * 0.5 + L.lintelH * 0.86 + 0.016 * S, (L.lintelD + 0.026 * S) * 0.5);
  animGroup.add(lintelCap);
  lintelCapGeo.dispose();

  const corbelPts = [
    [0, 0], [0.055 * S, 0], [0.055 * S, -0.028 * S],
    [0.036 * S, -0.068 * S], [0.016 * S, -0.105 * S], [0, -0.105 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.042 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`lintel_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matFrame);
    corbel.position.set(sx * (L.frameW * 0.5 - 0.035 * S), L.frameH * 0.5 - 0.006 * S, L.frameD - 0.006 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const matLintelCrest = makeCanvasDecal('mat_lintel_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#E8C476';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.5 + 22, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.lineTo(w * 0.5 - 22, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.arc(w * 0.78, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('lintel_brass_crest', lintelMesh, matLintelCrest, [0.24 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Window Sill, Apron & Rear Mounting Cleats (Back-3/4 Polish) ---
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014 * S, 2, L.smoothness));
  const sillMesh = markNamedPart(makeMesh('window_sill', sillGeo, matFrame));
  sillMesh.position.set(0, -L.frameH * 0.5 - L.sillH * 0.36, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.04 * S, 0.056 * S, L.frameD * 0.78, 0.010 * S, 1, 2.6));
  const apronMesh = makeMesh('window_sill_apron', apronGeo, matShutter);
  apronMesh.position.set(0, -L.frameH * 0.5 - L.sillH * 0.88 - 0.022 * S, L.frameD * 0.39);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.84, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const [tag, cy] of [['top', L.frameH * 0.32], ['bot', -L.frameH * 0.32]]) {
    const cleat = makeMesh(`back_cleat_${tag}`, cleatGeo, matFrame);
    cleat.position.set(0, cy, 0.012 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // --- Wall-Side Hinge Pintle Plates ---
  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const hingeYTop = L.leafH * 0.32;
  const hingeYBot = -L.leafH * 0.32;
  for (const sx of [-1, 1]) {
    for (const [hyTag, hy] of [['top', hingeYTop], ['bot', hingeYBot]]) {
      const pintle = makeMesh(`hinge_pintle_${sx > 0 ? 'l' : 'r'}_${hyTag}`, pintleGeo, matIron);
      pintle.position.set(sx * (L.hingeX + 0.022 * S), hy, L.frameD + 0.006 * S);
      animGroup.add(pintle);
    }
  }
  pintleGeo.dispose();

  // --- Shared Shutter Leaf Geometries ---
  const stileW = 0.068 * S;
  const railH = 0.066 * S;
  const innerLeafW = L.leafW - stileW * 2;
  const louverZoneH = L.leafH * 0.50;
  const lowerPanelH = L.leafH * 0.30;
  const louverCount = 5;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, L.leafD, 0.008 * S, 2, L.smoothness));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerLeafW + 0.016 * S, railH, L.leafD - 0.006 * S, 0.007 * S, 1, 2.5));
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerLeafW + 0.010 * S, 0.064 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const lowerPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerLeafW + 0.010 * S, lowerPanelH, 0.018 * S, 0.005 * S, 1, 2.4));

  const motifPts = [
    [0, 0.044 * S], [0.034 * S, 0], [0, -0.044 * S], [-0.034 * S, 0]
  ];
  const motifGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(motifPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));

  const strapLen = L.leafW * 0.62;
  const strapPts = [
    [0, 0.020 * S], [strapLen * 0.78, 0.015 * S], [strapLen, 0],
    [strapLen * 0.78, -0.015 * S], [0, -0.020 * S]
  ];
  const strapGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
    strapPts.map(([px, py]) => [-px, py]), 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const strapGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(
    strapPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));

  const rKnuckle = 0.013 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.062 * S, 10);
  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rRing = 0.024 * S;
  const latchRingGeo = new THREE.TorusGeometry(rRing, 0.006 * S, 8, 14);
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, 0.012 * S, 0.004 * S, 1, 2.8));

  function buildShutterLeaf(side) {
    const isLeft = side === 'l';
    const sx = isLeft ? 1 : -1;
    const inward = -sx;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const limitsY = isLeft ? [0, 155] : [-155, 0];

    const leafPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hingeX, 0, L.hingeZ], {
      role: `shutter_hinge_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));

    const previewYaw = sx * openAmount * L.maxOpenRad;
    const leafOffset = makeOffsetGroup(leafPivot, `door_${side}_open_offset`, { rot: [0, previewYaw, 0] });

    const leafMidX = inward * (L.leafW * 0.5);
    const leafCenterZ = L.leafD * 0.5;

    const outerStile = markNamedPart(makeMesh(`shutter_${side}_stile_outer`, stileGeo, matShutter));
    outerStile.position.set(inward * (stileW * 0.5), 0, leafCenterZ);
    leafOffset.add(outerStile);

    const innerStile = makeMesh(`shutter_${side}_stile_inner`, stileGeo, matShutter);
    innerStile.position.set(inward * (L.leafW - stileW * 0.5), 0, leafCenterZ);
    leafOffset.add(innerStile);

    const railPositions = [
      ['top', L.leafH * 0.5 - railH * 0.5],
      ['mid', -L.leafH * 0.14],
      ['bot', -L.leafH * 0.5 + railH * 0.5]
    ];
    for (const [rTag, ry] of railPositions) {
      const rail = makeMesh(`shutter_${side}_rail_${rTag}`, railGeo, matShutter);
      rail.position.set(leafMidX, ry, leafCenterZ);
      leafOffset.add(rail);
    }

    const louverTopY = L.leafH * 0.5 - railH - 0.048 * S;
    const louverStep = (louverZoneH - 0.04 * S) / Math.max(1, louverCount - 1);
    for (let i = 0; i < louverCount; i++) {
      const ly = louverTopY - i * louverStep;
      const slat = makeMesh(`shutter_${side}_louver_${i + 1}`, louverGeo, matShutter);
      slat.position.set(leafMidX, ly, leafCenterZ);
      slat.rotation.set(0.42 + (rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.015);
      leafOffset.add(slat);
    }

    const lowerCenterY = -L.leafH * 0.32;
    const lowPanel = makeMesh(`shutter_${side}_lower_panel`, lowerPanelGeo, matFrame);
    lowPanel.position.set(leafMidX, lowerCenterY, leafCenterZ);
    leafOffset.add(lowPanel);

    const motifFront = makeMesh(`shutter_${side}_motif_front`, motifGeo, matShutter);
    motifFront.position.set(leafMidX, lowerCenterY, L.leafD * 0.5 + 0.010 * S);
    leafOffset.add(motifFront);

    const motifBack = makeMesh(`shutter_${side}_motif_back`, motifGeo, matShutter);
    motifBack.position.set(leafMidX, lowerCenterY, L.leafD * 0.5 - 0.010 * S);
    leafOffset.add(motifBack);

    const activeStrapGeo = isLeft ? strapGeoL : strapGeoR;
    for (const [hyTag, hy] of [['top', hingeYTop], ['bot', hingeYBot]]) {
      const knuckle = makeMesh(`shutter_${side}_knuckle_${hyTag}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0);
      leafOffset.add(knuckle);

      const strap = makeMesh(`shutter_${side}_strap_${hyTag}`, activeStrapGeo, matIron);
      strap.position.set(0, hy, L.leafD + 0.005 * S);
      leafOffset.add(strap);

      for (const [ri, frac] of [[1, 0.28], [2, 0.66]]) {
        const rivet = makeMesh(`shutter_${side}_rivet_${hyTag}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(inward * strapLen * frac, hy, L.leafD + 0.012 * S);
        leafOffset.add(rivet);
      }
    }

    const latchX = inward * (L.leafW - stileW * 0.52);
    const latchPlate = makeMesh(`shutter_${side}_latch_plate`, latchPlateGeo, matIron);
    latchPlate.position.set(latchX, -L.leafH * 0.14, L.leafD + 0.006 * S);
    leafOffset.add(latchPlate);

    if (isLeft) {
      const ring = markNamedPart(makeMesh('shutter_latch_ring', latchRingGeo, matBrass));
      ring.position.set(latchX, -L.leafH * 0.14 - 0.014 * S, L.leafD + 0.022 * S);
      ring.rotation.x = 0.25;
      leafOffset.add(ring);
    }
  }

  buildShutterLeaf('l');
  buildShutterLeaf('r');

  stileGeo.dispose();
  railGeo.dispose();
  louverGeo.dispose();
  lowerPanelGeo.dispose();
  motifGeo.dispose();
  strapGeoL.dispose();
  strapGeoR.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();
  latchRingGeo.dispose();
  latchPlateGeo.dispose();

  // --- Optional Under-Sill Wooden Flower Box & Foliage (Structure Knob) ---
  if (hasFlowerBox) {
    const boxY = -L.frameH * 0.5 - L.sillH - L.boxH * 0.56;
    const boxZ = L.boxD * 0.5 + 0.012 * S;
    const troughGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.026 * S, L.boxH * 0.68, 0.010 * S, { upAxis: '+y' });
    const troughMesh = markNamedPart(makeMesh('flower_box_trough', troughGeo, matShutter));
    troughMesh.position.set(0, boxY, boxZ);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const bracketPts = [
      [0, 0], [L.boxD * 0.88, 0], [L.boxD * 0.88, -0.026 * S],
      [L.boxD * 0.22, -0.14 * S], [0, -0.14 * S]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.026 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const br = makeMesh(`flower_box_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      br.position.set(sx * (L.boxW * 0.34), boxY - L.boxH * 0.48, 0.010 * S);
      animGroup.add(br);
    }
    bracketGeo.dispose();

    const soilGeo = makeSmoothBlob(L.boxW * 0.42, {
      wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 0.14, scaleZ: (L.boxD * 0.42) / (L.boxW * 0.42), seed: 11
    });
    const soilMesh = makeMesh('flower_box_soil', soilGeo, matSoil);
    soilMesh.position.set(0, boxY + L.boxH * 0.26, boxZ);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 23
    });
    const blossomGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.8, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 37
    });

    const tuftCount = 5;
    for (let i = 0; i < tuftCount; i++) {
      const frac = tuftCount > 1 ? i / (tuftCount - 1) - 0.5 : 0;
      const tx = frac * (L.boxW - 0.16 * S);
      const tz = boxZ + (i % 2 === 0 ? 0.012 : -0.012) * S;
      const tuft = makeMesh(`flower_box_foliage_${i + 1}`, tuftGeo, matLeaf);
      tuft.position.set(tx, boxY + L.boxH * 0.54 + (rand() - 0.5) * 0.015 * S, tz);
      tuft.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(tuft);

      if (i < 4) {
        const bx = tx + (L.boxW * 0.08) * (i % 2 === 0 ? 1 : -1) * 0.45;
        const blossom = makeMesh(`flower_box_blossom_${i + 1}`, blossomGeo, matBlossom);
        blossom.position.set(bx, boxY + L.boxH * 0.72 + (rand() - 0.5) * 0.012 * S, tz + 0.022 * S);
        animGroup.add(blossom);
      }
    }
    tuftGeo.dispose();
    blossomGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('window_sill', animGroup, [0, -L.frameH * 0.5 - L.sillH * 0.02, L.sillD * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameH * 0.5 + L.lintelH + 0.032 * S, L.lintelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_window_shutter',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}