// Asset: harbor_rope_coil | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan harbor hawser rope coil on weathered timber dock plinth with optional iron mooring bollard & brass dock lantern
// Rig: static_diorama | Sockets: top_stack, slot_1 | 100% Procedural WebGL2/WebGPU-safe

export const meta = {
  id: 'harbor_rope_coil',
  name: 'Harbor Rope Coil',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'mooring_anchor', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'rope', 'coil', 'nautical', 'fishing', 'mooring', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rope coil or mooring bollard cap for stacking small props or lanterns',
    slot_1: 'Brass mooring shackle eye at the front-right rope tail for dock lines or hanging gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hemp_dock',
      options: ['hemp_dock', 'tarred_mariner', 'coastal_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    coilLayers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasBollardAndLantern: {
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
      label: 'Hemp Dock Mooring Coil',
      values: { colorway: 'hemp_dock', accentColor: '', coilRadius: 0.34, coilLayers: 4, hasBollardAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tarred Skiff Coil',
      values: { colorway: 'tarred_mariner', accentColor: '', coilRadius: 0.24, coilLayers: 2, hasBollardAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Pier Hawser Stack',
      values: { colorway: 'coastal_blue', accentColor: '', coilRadius: 0.44, coilLayers: 6, hasBollardAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Dock Lantern Coil',
      values: { colorway: 'tarred_mariner', accentColor: '#FF9E2C', coilRadius: 0.36, coilLayers: 4, hasBollardAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Coastal Rope Stack',
      values: { colorway: 'coastal_blue', accentColor: '#00E5FF', coilRadius: 0.38, coilLayers: 5, hasBollardAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_crate',
    'harbor_mooring_bollard',
    'brass_ship_lantern',
    'fishing_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hemp_dock', 'tarred_mariner', 'coastal_blue'], 'hemp_dock');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.24, 0.44, 0.34);
  const coilLayers = clampInt(options.coilLayers, 2, 6, 4);
  const hasBollardAndLantern = options.hasBollardAndLantern !== undefined ? Boolean(options.hasBollardAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilLayers, hasBollardAndLantern, nightMode, scale: scaleVal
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
    hemp_dock:      { rope: '#C9A46B', wood: '#9A6B42', darkWood: '#634124', leather: '#8C3B2B', iron: '#3A424D', brass: '#D4A24C', glow: '#FF9E2C' },
    tarred_mariner: { rope: '#7E6A52', wood: '#6F543D', darkWood: '#453325', leather: '#4D3628', iron: '#2C323B', brass: '#C49240', glow: '#FFB347' },
    coastal_blue:   { rope: '#D6C29F', wood: '#8B735B', darkWood: '#524438', leather: '#2F6FD6', iron: '#434F5E', brass: '#DFB256', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hemp_dock;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCoil = coilRadius * S;
  const rRope = 0.036 * S;
  const outerCoilR = rCoil + rRope;
  const battenH = 0.032 * S;
  const plankH = 0.036 * S;
  const plankTopY = battenH + plankH - 0.004 * S;
  const plinthW = Math.max(outerCoilR * 2.42, 0.88 * S);
  const plinthD = Math.max(outerCoilR * 2.32, 0.82 * S);
  const coilCx = hasBollardAndLantern ? 0.048 * S : 0.0;
  const coilCz = hasBollardAndLantern ? -0.036 * S : 0.0;
  const layerStep = rRope * 1.56;
  const stackTopY = plankTopY + rRope * 0.84 + (coilLayers - 1) * layerStep + rRope;
  const rBollard = Math.min(rCoil * 0.36, 0.115 * S);
  const bollardH = Math.max(stackTopY - plankTopY + 0.15 * S, 0.34 * S);
  const rLantern = 0.064 * S;
  const lanternX = -plinthW * 0.36;
  const lanternZ = plinthD * 0.33;

  const L = strictLayout({
    S, rCoil, rRope, outerCoilR, battenH, plankH, plankTopY,
    plinthW, plinthD, coilCx, coilCz, layerStep, stackTopY,
    rBollard, bollardH, rLantern, lanternX, lanternZ,
    coilLayers, hasBollardAndLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matRope = makeMat('mat_harbor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.65
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matDarkWood = makeMat('mat_dock_batten', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02
  });
  const matLeather = makeMat('mat_rope_whipping', 'secondary_trim', {
    color: pal.leather, roughness: 0.60, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.42
  });
  const matIron = makeMat('mat_bollard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_marine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hemp_dock;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_harbor_rope) matByName.mat_harbor_rope.color.set(p.rope);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_dock_batten) matByName.mat_dock_batten.color.set(p.darkWood);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.leather);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_marine_brass) matByName.mat_marine_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Timber Dock Plinth (battens + 4 weathered planks + iron deck bolts + front berth plaque)
  const battenGeo = makeRoundedBox(0.088 * S, L.battenH, L.plinthD * 0.88, 0.008 * S, 2, smoothVal);
  const battenSpanX = L.plinthW * 0.34;
  for (const [bIdx, bx] of [-battenSpanX, battenSpanX].entries()) {
    const batten = markNamedPart(makeMesh(`dock_batten_${bIdx + 1}`, battenGeo, matDarkWood));
    batten.position.set(bx, L.battenH * 0.5, 0);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const plankCount = 4;
  const plankGap = 0.014 * S;
  const plankDepth = (L.plinthD - plankGap * (plankCount - 1)) / plankCount;
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.010 * S, 6);
  let frontPlankMesh = null;

  for (let i = 0; i < plankCount; i++) {
    const pz = -L.plinthD * 0.5 + plankDepth * 0.5 + i * (plankDepth + plankGap);
    const plankWVar = L.plinthW - (i % 2 === 0 ? 0.0 : 0.016 * S);
    const plankGeo = makeRoundedBox(plankWVar, L.plankH, plankDepth, 0.009 * S, 2, smoothVal);
    const plank = markNamedPart(makeMesh(`dock_plank_${i + 1}`, plankGeo, matWood));
    plank.position.set(0, L.battenH + L.plankH * 0.5 - 0.004 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.018;
    animGroup.add(plank);
    plankGeo.dispose();
    if (i === plankCount - 1) frontPlankMesh = plank;

    for (const [sIdx, sx] of [-battenSpanX, battenSpanX].entries()) {
      const bolt = makeMesh(`plank_bolt_${i + 1}_${sIdx + 1}`, boltGeo, matIron);
      bolt.position.set(sx, L.plankTopY + 0.002 * S, pz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  if (frontPlankMesh) {
    const matBerthDecal = makeCanvasDecal('mat_berth_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER 04', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('dock_berth_plaque', frontPlankMesh, matBerthDecal, [0.16 * S, 0.026 * S], {
      face: '+z',
      offsetUV: [L.plinthW * 0.24, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Multi-Layer Helical Harbor Rope Coil (outer stack + dense nested inner rings)
  const ringSegs = 26;
  const makeCoilRingPts = (radiusVal, yCenter, seedOffset) => {
    const pts = [];
    for (let k = 0; k < ringSegs; k++) {
      const a = (k / ringSegs) * Math.PI * 2;
      const wobble = Math.sin(a * 3 + seedOffset) * 0.005 * S + Math.cos(a * 2 - seedOffset) * 0.004 * S;
      const rNow = radiusVal + wobble;
      pts.push([L.coilCx + Math.cos(a) * rNow, yCenter + Math.sin(a * 2 + seedOffset) * 0.003 * S, L.coilCz + Math.sin(a) * rNow]);
    }
    return pts;
  };

  for (let layer = 0; layer < L.coilLayers; layer++) {
    const yLayer = L.plankTopY + L.rRope * 0.84 + layer * L.layerStep;
    const taperInset = layer * 0.007 * S;
    const rLayer = Math.max(L.rCoil - taperInset, L.rBollard + L.rRope * 1.45);
    const outerPts = makeCoilRingPts(rLayer, yLayer, layer * 1.7 + 0.4);
    const outerGeo = makeTaperedTube(outerPts, L.rRope, 28, 10, { closed: true, profile: 'round' });
    const outerMesh = markNamedPart(makeMesh(`rope_coil_outer_${layer + 1}`, outerGeo, matRope));
    animGroup.add(outerMesh);
    outerGeo.dispose();

    const rInner = rLayer - L.rRope * 1.78;
    const minInnerR = L.hasBollardAndLantern ? (L.rBollard + L.rRope * 1.12) : (L.rRope * 1.55);
    if (rInner >= minInnerR && layer < Math.min(L.coilLayers, 4)) {
      const innerPts = makeCoilRingPts(rInner, yLayer + 0.004 * S, layer * 2.3 + 1.1);
      const innerGeo = makeTaperedTube(innerPts, L.rRope * 0.94, 24, 9, { closed: true, profile: 'round' });
      const innerMesh = makeMesh(`rope_coil_inner_${layer + 1}`, innerGeo, matRope);
      animGroup.add(innerMesh);
      innerGeo.dispose();
    }
  }

  // 3. Cross-Lashing Leather Straps & Brass Buckles (3 straps wrapping the coil wall)
  const strapAngles = [Math.PI * 0.72, Math.PI * 1.32, Math.PI * 1.88];
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  const stackBotY = L.plankTopY + L.rRope * 0.25;
  const strapTopY = L.stackTopY + 0.006 * S;
  const strapInnerR = Math.max(L.rCoil - L.rRope * 2.65, L.hasBollardAndLantern ? L.rBollard + 0.012 * S : L.rRope * 1.1);
  const strapOuterR = L.rCoil + L.rRope + 0.008 * S;

  for (const [stIdx, ang] of strapAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const midY = (stackBotY + strapTopY) * 0.5;
    const strapPts = [
      [L.coilCx + ca * strapOuterR, stackBotY + 0.012 * S, L.coilCz + sa * strapOuterR],
      [L.coilCx + ca * (strapOuterR + 0.006 * S), midY, L.coilCz + sa * (strapOuterR + 0.006 * S)],
      [L.coilCx + ca * (L.rCoil + 0.004 * S), strapTopY, L.coilCz + sa * (L.rCoil + 0.004 * S)],
      [L.coilCx + ca * strapInnerR, strapTopY - 0.006 * S, L.coilCz + sa * strapInnerR],
      [L.coilCx + ca * strapInnerR, midY, L.coilCz + sa * strapInnerR],
      [L.coilCx + ca * (strapInnerR + 0.01 * S), stackBotY + 0.012 * S, L.coilCz + sa * (strapInnerR + 0.01 * S)]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.42 });
    const strapMesh = markNamedPart(makeMesh(`lashing_strap_${stIdx + 1}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`lashing_buckle_${stIdx + 1}`, buckleGeo, matBrass);
    buckle.position.set(L.coilCx + ca * (L.rCoil * 0.96), strapTopY + 0.006 * S, L.coilCz + sa * (L.rCoil * 0.96));
    buckle.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  // 4. Trailing Hawser Tail, Whipping Collar, Eye-Splice & Brass Mooring Shackle (front-right +X/+Z)
  const tailStartY = L.plankTopY + L.rRope * 0.84 + Math.min(1, L.coilLayers - 1) * L.layerStep;
  const tailEndX = Math.min(L.coilCx + L.rCoil * 0.82, L.plinthW * 0.36);
  const tailEndZ = Math.min(L.coilCz + L.rCoil * 0.96, L.plinthD * 0.36);
  const tailFloorY = L.plankTopY + L.rRope * 0.86;
  const tailPts = [
    [L.coilCx + L.rCoil * 0.86, tailStartY, L.coilCz + L.rCoil * 0.22],
    [L.coilCx + L.rCoil * 1.02, (tailStartY + tailFloorY) * 0.55, L.coilCz + L.rCoil * 0.52],
    [L.coilCx + L.rCoil * 0.98, tailFloorY + 0.012 * S, L.coilCz + L.rCoil * 0.78],
    [tailEndX, tailFloorY, tailEndZ]
  ];
  const tailGeo = makeTaperedTube(tailPts, [L.rRope * 0.95, L.rRope * 0.94, L.rRope * 0.92, L.rRope * 0.88], 18, 9, { profile: 'round' });
  const tailMesh = markNamedPart(makeMesh('rope_tail', tailGeo, matRope));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const whipGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rRope * 0.98, -0.026 * S], [L.rRope * 1.14, -0.018 * S],
    [L.rRope * 1.14, 0.018 * S], [L.rRope * 0.98, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const whipMesh = markNamedPart(makeMesh('rope_whipping_collar', whipGeo, matLeather));
  whipMesh.position.set(tailEndX, tailFloorY, tailEndZ);
  whipMesh.rotation.set(Math.PI * 0.5, -0.45, 0);
  animGroup.add(whipMesh);
  whipGeo.dispose();

  const shackleX = tailEndX + 0.036 * S;
  const shackleZ = tailEndZ + 0.034 * S;
  const shackleBowGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, 16, Math.PI * 1.45);
  const shackleBow = markNamedPart(makeMesh('mooring_shackle_bow', shackleBowGeo, matBrass));
  shackleBow.position.set(shackleX, L.plankTopY + 0.014 * S, shackleZ);
  shackleBow.rotation.set(Math.PI * 0.5, 0, -0.65);
  animGroup.add(shackleBow);
  shackleBowGeo.dispose();

  const shacklePinGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  const shacklePin = makeMesh('mooring_shackle_pin', shacklePinGeo, matIron);
  shacklePin.position.set(tailEndX + 0.014 * S, L.plankTopY + 0.014 * S, tailEndZ + 0.014 * S);
  shacklePin.rotation.y = 0.72;
  animGroup.add(shacklePin);
  shacklePinGeo.dispose();

  // 5. Structure Variant: Cast-Iron Mooring Bollard + Cozy Brass Dock Lantern vs. Dock Cleat + Marlinspike
  let topSocketY = L.stackTopY;
  if (L.hasBollardAndLantern) {
    // Center Cast-Iron Marine Bollard
    const bollardProfile = [
      [0, 0],
      [L.rBollard * 1.52, 0],
      [L.rBollard * 1.52, 0.028 * S],
      [L.rBollard * 1.18, 0.044 * S],
      [L.rBollard * 0.88, L.bollardH * 0.55],
      [L.rBollard * 0.96, L.bollardH * 0.78],
      [L.rBollard * 1.32, L.bollardH * 0.86],
      [L.rBollard * 1.32, L.bollardH * 0.95],
      [L.rBollard * 1.05, L.bollardH],
      [0, L.bollardH]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 18);
    const bollardMesh = markNamedPart(makeMesh('mooring_bollard', bollardGeo, matIron));
    bollardMesh.position.set(L.coilCx, L.plankTopY - 0.006 * S, L.coilCz);
    animGroup.add(bollardMesh);
    bollardGeo.dispose();
    topSocketY = L.plankTopY - 0.006 * S + L.bollardH;

    // Cross-horn bar passing through bollard neck
    const hornGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBollard * 3.1, 0.046 * S, 0.046 * S, 0.014 * S, 2, 2.6));
    const hornMesh = markNamedPart(makeMesh('bollard_cross_horn', hornGeo, matIron));
    hornMesh.position.set(L.coilCx, L.plankTopY + L.bollardH * 0.74, L.coilCz);
    hornMesh.rotation.y = 0.25;
    animGroup.add(hornMesh);
    hornGeo.dispose();

    // Top circular maritime compass medallion decal on bollard cap
    const matCompassDecal = makeCanvasDecal('mat_bollard_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#2B313A',
        primaryColor: '#D4A24C',
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    const capDiam = L.rBollard * 1.75;
    mountSurfaceDecal('bollard_cap_medallion', bollardMesh, matCompassDecal, [capDiam, capDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Cozy Brass Dock Lantern (front-left plinth corner, sum-of-radii spaced from rope coil)
    const lanBaseH = 0.048 * S;
    const lanGlassH = 0.135 * S;
    const lanCapH = 0.072 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.15, 0.018 * S],
      [L.rLantern * 0.92, lanBaseH], [0, lanBaseH]
    ], 14);
    const lanBase = markNamedPart(makeMesh('dock_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(L.lanternX, L.plankTopY - 0.004 * S, L.lanternZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.36, 0.015 * S], [L.rLantern * 0.42, lanGlassH * 0.48],
      [L.rLantern * 0.22, lanGlassH * 0.82], [0, lanGlassH * 0.92]
    ], 12);
    const coreMesh = markNamedPart(makeMesh('dock_lantern_core', coreGeo, matGlow, false));
    coreMesh.position.set(L.lanternX, L.plankTopY + lanBaseH - 0.008 * S, L.lanternZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.84, lanGlassH * 0.5],
      [L.rLantern * 0.76, lanGlassH], [0, lanGlassH]
    ], 14);
    const glassMesh = markNamedPart(makeMesh('dock_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(L.lanternX, L.plankTopY + lanBaseH - 0.008 * S, L.lanternZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const capY = L.plankTopY + lanBaseH + lanGlassH - 0.012 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.12, 0.016 * S],
      [L.rLantern * 0.52, lanCapH * 0.65], [L.rLantern * 0.28, lanCapH], [0, lanCapH]
    ], 14);
    const lanCap = markNamedPart(makeMesh('dock_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, capY, L.lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ga = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ga) * L.rLantern * 0.96;
      const gz = L.lanternZ + Math.sin(ga) * L.rLantern * 0.96;
      makeStrutBetween(
        `dock_lantern_guard_${g + 1}`,
        [gx, L.plankTopY + lanBaseH * 0.6, gz],
        [gx, capY + 0.010 * S, gz],
        0.006 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.62, 0.0065 * S, 6, 14, Math.PI);
    const bailMesh = makeMesh('dock_lantern_bail', bailGeo, matBrass);
    bailMesh.position.set(L.lanternX, capY + lanCapH * 0.72, L.lanternZ);
    bailMesh.rotation.y = 0.55;
    animGroup.add(bailMesh);
    bailGeo.dispose();
  } else {
    // Low-profile Dock Cleat + Wooden Marlinspike tucked into coil + Subtle Brass Night Reflector Stud
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.056 * S, 0.007 * S, 1, 2.6));
    const cleatBase = markNamedPart(makeMesh('dock_cleat_base', cleatBaseGeo, matIron));
    cleatBase.position.set(L.lanternX, L.plankTopY + 0.008 * S, L.lanternZ);
    cleatBase.rotation.y = 0.42;
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.036 * S, 0.009 * S, 2, 2.5));
    const cleatHorn = markNamedPart(makeMesh('dock_cleat_horn', cleatHornGeo, matIron));
    cleatHorn.position.set(L.lanternX, L.plankTopY + 0.044 * S, L.lanternZ);
    cleatHorn.rotation.y = 0.42;
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    makeStrutBetween(
      'dock_cleat_post_l',
      [L.lanternX - 0.024 * S, L.plankTopY + 0.012 * S, L.lanternZ + 0.010 * S],
      [L.lanternX - 0.024 * S, L.plankTopY + 0.044 * S, L.lanternZ + 0.010 * S],
      0.011 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'dock_cleat_post_r',
      [L.lanternX + 0.024 * S, L.plankTopY + 0.012 * S, L.lanternZ - 0.010 * S],
      [L.lanternX + 0.024 * S, L.plankTopY + 0.044 * S, L.lanternZ - 0.010 * S],
      0.011 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    // Marlinspike (nautical rope fid) tucked diagonally into the center of the rope coil
    const fidGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0.02 * S], [0.024 * S, 0.20 * S],
      [0.028 * S, 0.25 * S], [0.020 * S, 0.27 * S], [0, 0.275 * S]
    ], 12);
    const fidMesh = markNamedPart(makeMesh('nautical_marlinspike', fidGeo, matDarkWood));
    fidMesh.position.set(L.coilCx - 0.03 * S, L.plankTopY + 0.01 * S, L.coilCz - 0.02 * S);
    fidMesh.rotation.set(0.32, 0.45, -0.38);
    animGroup.add(fidMesh);
    fidGeo.dispose();

    // Brass dock edge night marker stud so nightMode remains responsive
    const studBezelGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const studBezel = markNamedPart(makeMesh('dock_marker_bezel', studBezelGeo, matBrass));
    studBezel.position.set(L.plinthW * 0.36, L.plankTopY - 0.002 * S, -L.plinthD * 0.34);
    animGroup.add(studBezel);
    studBezelGeo.dispose();

    const studLensGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const studLens = markNamedPart(makeMesh('dock_marker_lens', studLensGeo, matGlow, false));
    studLens.scale.set(1, 0.55, 1);
    studLens.position.set(L.plinthW * 0.36, L.plankTopY + 0.016 * S, -L.plinthD * 0.34);
    animGroup.add(studLens);
    studLensGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.coilCx, topSocketY, L.coilCz], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [shackleX, L.plankTopY + 0.024 * S, shackleZ], [0, 0.72, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_rope_coil',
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