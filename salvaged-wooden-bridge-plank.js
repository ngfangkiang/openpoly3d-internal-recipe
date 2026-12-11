// Asset: salvaged_wooden_bridge_plank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'salvaged_wooden_bridge_plank',
  name: 'Salvaged Wooden Bridge Plank',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walkable_plank', 'salvage_debris', 'customizable_colorway'],
  sceneTags: ['salvaged', 'wooden', 'bridge', 'plank', 'debris', 'makeshift', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the salvaged bridge plank for stacking lanterns, crates, or supplies',
    slot_1: 'Left deck surface anchor for small props or hazard pickups',
    slot_2: 'Right deck surface anchor for small props or hazard pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_oak',
      options: ['driftwood_oak', 'tarred_timber', 'mossy_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    plankCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRopeAndMarker: {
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
      label: 'Lashed Salvaged Plank',
      values: { colorway: 'driftwood_oak', accentColor: '', plankLength: 2.20, plankCount: 2, hasRopeAndMarker: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Driftwood Plank',
      values: { colorway: 'tarred_timber', accentColor: '', plankLength: 1.60, plankCount: 1, hasRopeAndMarker: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Triple Bridge Deck',
      values: { colorway: 'mossy_cedar', accentColor: '', plankLength: 2.80, plankCount: 3, hasRopeAndMarker: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Beacon-Marked Night Plank',
      values: { colorway: 'tarred_timber', accentColor: '#FF9E2C', plankLength: 2.30, plankCount: 2, hasRopeAndMarker: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Triple Timber Span',
      values: { colorway: 'driftwood_oak', accentColor: '#00E5FF', plankLength: 2.00, plankCount: 3, hasRopeAndMarker: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'broken_bridge_rope_post',
    'rusted_iron_cleat_pile',
    'splintered_timber_beam',
    'salvaged_dock_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_oak', 'tarred_timber', 'mossy_cedar'], 'driftwood_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 1.60, 2.80, 2.20);
  const plankCount = clampInt(options.plankCount, 1, 3, 2);
  const hasRopeAndMarker = options.hasRopeAndMarker !== undefined ? Boolean(options.hasRopeAndMarker) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plankLength, plankCount, hasRopeAndMarker, nightMode, scale: scaleVal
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
    driftwood_oak: { wood: '#9C734B', darkWood: '#6B4A2D', iron: '#434A54', brass: '#D4A24C', rope: '#C8A878', moss: '#4E7A42', glow: '#FF9E2C' },
    tarred_timber: { wood: '#5C4636', darkWood: '#3B2C22', iron: '#363D47', brass: '#C49446', rope: '#A68D68', moss: '#5A6B4A', glow: '#00E5FF' },
    mossy_cedar:   { wood: '#8A5C3C', darkWood: '#5A3A24', iron: '#4B4440', brass: '#D9A74A', rope: '#BCA074', moss: '#3F8248', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankL = plankLength * S;
  const singlePlankW = (plankCount === 1 ? 0.42 : 0.31) * S;
  const plankGap = 0.024 * S;
  const totalDeckW = plankCount * singlePlankW + (plankCount - 1) * plankGap;
  const plankH = 0.072 * S;
  const cleatH = 0.068 * S;
  const cleatW = 0.115 * S;
  const cleatD = totalDeckW + 0.036 * S;
  const plankCenterY = cleatH + plankH * 0.5 - 0.008 * S;
  const plankTopY = cleatH + plankH - 0.008 * S;
  const plateH = 0.014 * S;
  const rBolt = 0.015 * S;
  const rSpike = 0.009 * S;
  const rRope = 0.015 * S;
  const rLens = 0.034 * S;

  const L = strictLayout({
    S, plankL, singlePlankW, plankGap, totalDeckW, plankH,
    cleatH, cleatW, cleatD, plankCenterY, plankTopY, plateH,
    rBolt, rSpike, rRope, rLens, plankCount, hasRopeAndMarker
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_plank_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_plank_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_strap', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_bolt', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matMoss = makeMat('mat_moss_patch', 'primary_surface', {
    color: pal.moss, roughness: 0.88, metalness: 0.0
  });
  const matMarkerGlow = makeMat('mat_marker_glass', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.wood);
    if (matByName.mat_plank_dark) matByName.mat_plank_dark.color.set(p.darkWood);
    if (matByName.mat_iron_strap) matByName.mat_iron_strap.color.set(p.iron);
    if (matByName.mat_brass_bolt) matByName.mat_brass_bolt.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_moss_patch) matByName.mat_moss_patch.color.set(p.moss);
    if (matByName.mat_marker_glass) {
      matByName.mat_marker_glass.color.set(gHex);
      setDayEmissive(matByName.mat_marker_glass, gHex, 0.15);
      setNightEmissive(matByName.mat_marker_glass, gHex, 1.40);
    }
  });

  // 1. Transverse under-cleats resting flat on y = 0
  const cleatXList = L.plankL >= 2.4 * S
    ? [-L.plankL * 0.36, 0, L.plankL * 0.36]
    : [-L.plankL * 0.34, L.plankL * 0.34];
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.cleatH, L.cleatD, 0.012 * S, 2, smoothVal));
  for (const [ci, cx] of cleatXList.entries()) {
    const cleat = markNamedPart(makeMesh(`under_cleat_${ci + 1}`, cleatGeo, matDarkWood));
    cleat.position.set(cx, L.cleatH * 0.5, 0);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 2. Sculpted salvaged planks with notched/broken ends + splinter wedges
  let heroPlankMesh = null;
  for (let pi = 0; pi < L.plankCount; pi++) {
    const zPos = -L.totalDeckW * 0.5 + L.singlePlankW * 0.5 + pi * (L.singlePlankW + L.plankGap);
    const lenJitter = (pi % 2 === 0 ? 1.0 : 0.94) * L.plankL;
    const halfLen = lenJitter * 0.5;
    const halfW = L.singlePlankW * 0.5;
    const notchA = (0.045 + rand() * 0.03) * S;
    const notchB = (0.040 + rand() * 0.03) * S;

    const plankPts = [
      [-halfLen + notchA, -halfW],
      [-halfLen * 0.25, -halfW * 0.97],
      [halfLen * 0.32, -halfW * 1.01],
      [halfLen - notchB, -halfW],
      [halfLen, -halfW * 0.32],
      [halfLen - notchB * 0.65, halfW * 0.14],
      [halfLen - notchB * 0.15, halfW * 0.68],
      [halfLen - notchB * 0.9, halfW],
      [halfLen * 0.18, halfW * 0.98],
      [-halfLen * 0.42, halfW * 1.02],
      [-halfLen + notchA * 0.5, halfW],
      [-halfLen, halfW * 0.28],
      [-halfLen + notchA * 0.85, -halfW * 0.22]
    ];

    const plankGeo = makeBeveledExtrude(plankPts, L.plankH, 0.010 * S, {
      axis: 'y',
      cornerRadius: 0.008 * S,
      bevelSegments: 2,
      smoothBevel: true
    });
    const plankMesh = markNamedPart(makeMesh(`bridge_plank_${pi + 1}`, plankGeo, pi === 1 ? matDarkWood : matWood));
    const microRoll = (rand() - 0.5) * 0.018;
    plankMesh.position.set(0, L.plankCenterY, zPos);
    plankMesh.rotation.set(0, (rand() - 0.5) * 0.014, microRoll);
    animGroup.add(plankMesh);
    plankGeo.dispose();

    if (pi === 0) heroPlankMesh = plankMesh;

    // Broken end-grain splinter wedges embedded at both jagged tips
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const splLen = (0.09 + rand() * 0.04) * S;
      const splGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(splLen, L.plankH * 0.52, halfW * 0.55, 0.006 * S, 1, 2.2, 0.72)));
      const splMesh = makeMesh(`plank_splinter_${pi + 1}_${sideTag}`, splGeo, matDarkWood);
      splMesh.position.set(sx * (halfLen - splLen * 0.22), L.plankCenterY - 0.004 * S, zPos + sx * halfW * 0.18);
      splMesh.rotation.set(0, sx * 0.12, -sx * 0.08);
      animGroup.add(splMesh);
      splGeo.dispose();
    }
  }

  // 3. Underside iron gusset struts bridging cleats to deck underside
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const cX = cleatXList[sx < 0 ? 0 : cleatXList.length - 1];
    makeStrutBetween(
      `under_gusset_${sideTag}`,
      [cX - sx * L.cleatW * 0.35, L.cleatH * 0.45, 0],
      [cX - sx * (L.cleatW * 0.35 + 0.18 * S), L.plankCenterY - L.plankH * 0.22, 0],
      [0.013 * S, 0.011 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 7, parent: animGroup }
    );
  }

  // 4. Forged iron mending plates + wrap-around edge tabs + domed carriage bolts
  const plateW = 0.095 * S;
  const plateD = L.totalDeckW + 0.018 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, L.plateH, plateD, 0.004 * S, 1, 2.6));
  const wrapTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW * 0.82, L.plankH * 0.85, 0.016 * S, 0.004 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolt * 1.15, 0],
    [L.rBolt * 1.15, 0.004 * S],
    [L.rBolt * 0.92, 0.012 * S],
    [L.rBolt * 0.48, 0.017 * S],
    [0, 0.019 * S]
  ], 10));

  const plateXPositions = [-L.plankL * 0.34, L.plankL * 0.34];
  let boltIndex = 0;
  for (const [pIdx, px] of plateXPositions.entries()) {
    const tag = pIdx === 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`iron_mending_plate_${tag}`, plateGeo, matIron));
    plate.position.set(px, L.plankTopY + L.plateH * 0.5 - 0.003 * S, 0);
    animGroup.add(plate);

    // Front and rear wrap-around iron tabs
    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
      const tab = makeMesh(`iron_wrap_tab_${tag}_${fTag}`, wrapTabGeo, matIron);
      tab.position.set(px, L.plankCenterY + 0.002 * S, sz * (L.totalDeckW * 0.5 + 0.006 * S));
      animGroup.add(tab);
    }

    // Bolts anchored on each plank under the mending plate
    for (let bi = 0; bi < L.plankCount; bi++) {
      const bz = -L.totalDeckW * 0.5 + L.singlePlankW * 0.5 + bi * (L.singlePlankW + L.plankGap);
      for (const bOff of (L.plankCount === 1 ? [-0.11 * S, 0.11 * S] : [0])) {
        boltIndex++;
        const bolt = makeMesh(`carriage_bolt_${boltIndex}`, boltGeo, matBrass);
        bolt.position.set(px, L.plankTopY + L.plateH - 0.005 * S, bz + bOff);
        animGroup.add(bolt);
      }
    }
  }
  plateGeo.dispose();
  wrapTabGeo.dispose();
  boltGeo.dispose();

  // 5. Recessed iron tie-pocket on deck center-left
  const pocketGeo = makeRecessedPanel(0.16 * S, 0.022 * S, 0.13 * S, 0.024 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const pocketMesh = markNamedPart(makeMesh('plank_tie_pocket', pocketGeo, matIron));
  pocketMesh.position.set(-L.plankL * 0.12, L.plankTopY + 0.005 * S, 0);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  // 6. Half-pulled bent salvaged bridge spikes
  const spikeDefs = [
    { name: 'bent_spike_1', pos: [-L.plankL * 0.43, L.plankTopY - 0.010 * S, L.totalDeckW * 0.24], leanX: -0.026 * S, leanZ: 0.018 * S },
    { name: 'bent_spike_2', pos: [L.plankL * 0.42, L.plankTopY - 0.010 * S, -L.totalDeckW * 0.22], leanX: 0.022 * S, leanZ: -0.016 * S }
  ];
  for (const sp of spikeDefs) {
    const spikeGeo = makeTaperedTube([
      [0, 0, 0],
      [sp.leanX * 0.35, 0.036 * S, sp.leanZ * 0.35],
      [sp.leanX, 0.068 * S, sp.leanZ]
    ], [L.rSpike, L.rSpike * 0.9, L.rSpike * 1.45], 6, 7, { capEnds: true });
    const spikeMesh = markNamedPart(makeMesh(sp.name, spikeGeo, matIron));
    spikeMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();
  }

  // 7. Rear-edge iron tie-ring & bracket (back_34 silhouette detail)
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.046 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const rearBracket = markNamedPart(makeMesh('rear_ring_bracket', rearBracketGeo, matIron));
  rearBracket.position.set(0.08 * S, L.plankCenterY, -L.totalDeckW * 0.5 - 0.010 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
  const rearRing = markNamedPart(makeMesh('rear_tie_ring', rearRingGeo, matBrass));
  rearRing.position.set(0.08 * S, L.plankCenterY - 0.008 * S, -L.totalDeckW * 0.5 - 0.026 * S);
  rearRing.rotation.x = 0.42;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 8. Organic weathered moss/lichen patch on rear-left corner
  const mossGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.5, scaleY: 0.24, scaleZ: 0.95, seed: 19
  });
  const mossPatch = makeMesh('weathered_moss_patch', mossGeo, matMoss);
  mossPatch.position.set(-L.plankL * 0.24, L.plankTopY + 0.004 * S, -L.totalDeckW * 0.34);
  animGroup.add(mossPatch);
  mossGeo.dispose();

  // 9. Faded painted bridge stencil decal on top face
  const matStencil = makeCanvasDecal('mat_plank_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 30, 18, 0.58)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    for (let sx = 18; sx < w - 24; sx += 28) {
      ctx2d.fillRect(sx, 14, 14, 10);
      ctx2d.fillRect(sx, h - 24, 14, 10);
    }
    ctx2d.fillStyle = '#F2E4C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPAN-04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  if (heroPlankMesh) {
    mountSurfaceDecal('plank_stencil_decal', heroPlankMesh, matStencil, [0.34 * S, 0.15 * S], {
      face: '+y',
      offsetUV: [0.22 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Conditional Structure: Heavy hemp rope lashings + asymmetric salvaged bridge marker beacon
  if (L.hasRopeAndMarker) {
    const wrapHalfZ = L.totalDeckW * 0.5 + 0.012 * S;
    const wrapTopY = L.plankTopY + 0.010 * S;
    const wrapBotY = 0.016 * S;
    const ropeLoopPts = [
      [0, wrapTopY, -wrapHalfZ],
      [0, wrapTopY + 0.004 * S, 0],
      [0, wrapTopY, wrapHalfZ],
      [0, (wrapTopY + wrapBotY) * 0.5, wrapHalfZ + 0.012 * S],
      [0, wrapBotY, wrapHalfZ],
      [0, wrapBotY, 0],
      [0, wrapBotY, -wrapHalfZ],
      [0, (wrapTopY + wrapBotY) * 0.5, -wrapHalfZ - 0.012 * S]
    ];
    const ropeCoilGeo = makeTaperedTube(ropeLoopPts, L.rRope, 18, 7, { closed: true, profile: 'round' });

    const ropeXCenters = [-L.plankL * 0.27, L.plankL * 0.27];
    for (const [rIdx, rx] of ropeXCenters.entries()) {
      const rTag = rIdx === 0 ? 'l' : 'r';
      for (const [cIdx, xShift] of [[-0.022 * S], [0.022 * S]].entries()) {
        const coil = markNamedPart(makeMesh(`rope_lashing_${rTag}_${cIdx + 1}`, ropeCoilGeo, matRope));
        coil.position.set(rx + xShift[0], 0, 0);
        animGroup.add(coil);
      }
    }
    ropeCoilGeo.dispose();

    // Knotted frayed rope tail resting on top of left lashing
    const ropeTailGeo = makeTaperedTube([
      [0, 0, 0],
      [0.055 * S, 0.014 * S, 0.045 * S],
      [0.125 * S, 0.004 * S, 0.075 * S],
      [0.185 * S, 0.002 * S, 0.038 * S]
    ], [L.rRope * 1.15, L.rRope * 0.95, L.rRope * 0.82, L.rRope * 0.52], 10, 7, { capEnds: true });
    const ropeTail = markNamedPart(makeMesh('rope_knot_tail', ropeTailGeo, matRope));
    ropeTail.position.set(-L.plankL * 0.27, L.plankTopY + 0.008 * S, L.totalDeckW * 0.16);
    animGroup.add(ropeTail);
    ropeTailGeo.dispose();

    // Asymmetric salvaged bridge warning marker / reflector lantern on +X, +Z corner
    const markerX = L.plankL * 0.36;
    const markerZ = L.totalDeckW * 0.5 - 0.068 * S;
    const markerBaseY = L.plankTopY + L.plateH - 0.004 * S;

    const mBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.028 * S, 0.098 * S, 0.008 * S, 1, 2.4));
    const mBase = markNamedPart(makeMesh('marker_beacon_base', mBaseGeo, matIron));
    mBase.position.set(markerX, markerBaseY + 0.012 * S, markerZ);
    animGroup.add(mBase);
    mBaseGeo.dispose();

    const mLensGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rLens, 0],
      [L.rLens * 1.06, 0.036 * S],
      [L.rLens * 0.96, 0.078 * S],
      [0, 0.084 * S]
    ], 8)));
    const mLens = markNamedPart(makeMesh('marker_beacon_lens', mLensGeo, matMarkerGlow, false));
    mLens.position.set(markerX, markerBaseY + 0.024 * S, markerZ);
    animGroup.add(mLens);
    mLensGeo.dispose();

    const mCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLens * 1.32, 0],
      [L.rLens * 1.18, 0.018 * S],
      [L.rLens * 0.65, 0.034 * S],
      [0, 0.038 * S]
    ], 10));
    const mCap = markNamedPart(makeMesh('marker_beacon_cap', mCapGeo, matBrass));
    mCap.position.set(markerX, markerBaseY + 0.104 * S, markerZ);
    animGroup.add(mCap);
    mCapGeo.dispose();

    // Protective lantern cage struts bridging base to brass cap
    for (const [kIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const rx = Math.cos(ang) * (L.rLens * 1.18);
      const rz = Math.sin(ang) * (L.rLens * 1.18);
      makeStrutBetween(
        `marker_cage_strut_${kIdx + 1}`,
        [markerX + rx, markerBaseY + 0.018 * S, markerZ + rz],
        [markerX + rx * 0.94, markerBaseY + 0.108 * S, markerZ + rz * 0.94],
        0.0045 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.plankTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plankL * 0.30, L.plankTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plankL * 0.30, L.plankTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bridge_plank',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}