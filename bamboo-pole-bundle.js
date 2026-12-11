// Asset: bamboo_pole_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted hollow-end bamboo culm pyramid with woven hemp lashings, notched timber skids, leaf sprig, and tally charm.
// Archetype: interactive_prop | Rig: static_diorama | Shading: hybrid

export const meta = {
  id: 'bamboo_pole_bundle',
  name: 'Bamboo Pole Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'bamboo', 'bundle', 'resource', 'wood', 'asian', 'construction'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the bamboo bundle for stacking tools, crates, or small crafting props',
    slot_1: 'Front cradle ledge for resting a hand saw, hatchet, or twine spool',
    slot_2: 'Front lashing anchor for hanging a lantern, tally tag, or charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_jade',
      options: ['fresh_jade', 'seasoned_gold', 'smoked_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCradleAndTag: {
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
      label: 'Fresh Jade Bundle',
      values: { colorway: 'fresh_jade', accentColor: '', poleLength: 1.28, tierCount: 3, hasCradleAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Bundle',
      values: { colorway: 'seasoned_gold', accentColor: '', poleLength: 0.92, tierCount: 2, hasCradleAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Builder Stack',
      values: { colorway: 'seasoned_gold', accentColor: '', poleLength: 1.62, tierCount: 4, hasCradleAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Marked Stack',
      values: { colorway: 'smoked_amber', accentColor: '#FF9E2C', poleLength: 1.32, tierCount: 3, hasCradleAndTag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Smoked Pyramid',
      values: { colorway: 'smoked_amber', accentColor: '#00E5FF', poleLength: 1.12, tierCount: 4, hasCradleAndTag: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_log_stack',
    'hemp_rope_coil',
    'artisan_hand_saw',
    'rattan_harvest_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_jade', 'seasoned_gold', 'smoked_amber'], 'fresh_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleLength = clamp(options.poleLength, 0.90, 1.65, 1.28);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasCradleAndTag = options.hasCradleAndTag !== undefined ? Boolean(options.hasCradleAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleLength, tierCount, hasCradleAndTag, nightMode, scale: scaleVal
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
    fresh_jade:    { culm: '#6B9E4A', node: '#4B7232', cut: '#E8D9AD', rope: '#C9A978', timber: '#8A5B36', iron: '#3A414A', brass: '#D4A24C', leaf: '#4E9A42', charm: '#38E09B' },
    seasoned_gold: { culm: '#C8A355', node: '#9B7532', cut: '#F0E4C2', rope: '#B89262', timber: '#7A4E2B', iron: '#3E454E', brass: '#E0AE4E', leaf: '#6E9B3E', charm: '#FF9E2C' },
    smoked_amber:  { culm: '#946239', node: '#633D20', cut: '#DFC99B', rope: '#A88964', timber: '#5E3B22', iron: '#323842', brass: '#CC9642', leaf: '#5C8238', charm: '#FF7A2F' }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_jade;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rowCounts = tierCount === 2 ? [3, 2] : (tierCount === 3 ? [4, 3, 2] : [4, 3, 2, 1]);
  const rPole = 0.048 * S;
  const rNode = rPole * 1.13;
  const rInner = rPole * 0.60;
  const polePitch = rNode * 2.04;
  const rowStepY = polePitch * Math.sqrt(3) * 0.5;
  const skidH = hasCradleAndTag ? 0.068 * S : 0;
  const baseFloorY = hasCradleAndTag ? skidH - 0.008 * S : 0;
  const totalLen = poleLength * S;
  const botCols = rowCounts[0];
  const topCols = rowCounts[rowCounts.length - 1];
  const botHalfZ = (botCols - 1) * 0.5 * polePitch;
  const topHalfZ = (topCols - 1) * 0.5 * polePitch;
  const botCenterY = baseFloorY + rNode;
  const topCenterY = baseFloorY + rNode + (rowCounts.length - 1) * rowStepY;
  const bundleTopY = topCenterY + rNode;
  const bundleMidY = (botCenterY + topCenterY) * 0.5;
  const bundleFrontZ = botHalfZ + rNode;
  const strapX = totalLen * 0.28;
  const skidX = totalLen * 0.30;
  const skidW = 0.092 * S;
  const skidD = (botHalfZ + rNode) * 2 + 0.14 * S;
  const tagW = 0.13 * S;
  const tagH = 0.088 * S;
  const tagD = 0.016 * S;
  const rCharm = 0.024 * S;

  const L = strictLayout({
    S, rPole, rNode, rInner, polePitch, rowStepY, skidH, baseFloorY, totalLen,
    botCols, topCols, botHalfZ, topHalfZ, botCenterY, topCenterY, bundleTopY, bundleMidY,
    bundleFrontZ, strapX, skidX, skidW, skidD, tagW, tagH, tagD, rCharm
  });

  const matBamboo = makeMat('mat_bamboo_culm', 'wood_natural', {
    color: pal.culm, roughness: 0.44, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matNode = makeMat('mat_bamboo_node', 'secondary_trim', {
    color: pal.node, roughness: 0.62, metalness: 0.02, microKind: 'bark'
  });
  const matCut = makeMat('mat_bamboo_cut', 'wood_natural', {
    color: pal.cut, roughness: 0.80, metalness: 0.0, microKind: 'cork'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matTimber = makeMat('mat_cradle_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cradle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cradle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeaf = makeMat('mat_bamboo_leaf', 'primary_surface', {
    color: pal.leaf, roughness: 0.46, metalness: 0.02
  });
  const matCharm = makeMat('mat_tally_charm', 'emissive_core', {
    color: charmHex, roughness: 0.14, metalness: 0.12,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.culm);
    if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
    if (matByName.mat_bamboo_cut) matByName.mat_bamboo_cut.color.set(p.cut);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_cradle_timber) matByName.mat_cradle_timber.color.set(p.timber);
    if (matByName.mat_cradle_iron) matByName.mat_cradle_iron.color.set(p.iron);
    if (matByName.mat_cradle_brass) matByName.mat_cradle_brass.color.set(p.brass);
    if (matByName.mat_bamboo_leaf) matByName.mat_bamboo_leaf.color.set(p.leaf);
    if (matByName.mat_tally_charm) {
      matByName.mat_tally_charm.color.set(cHex);
      setDayEmissive(matByName.mat_tally_charm, cHex, 0.16);
      setNightEmissive(matByName.mat_tally_charm, cHex, 1.35);
    }
  });

  // Sculpted watertight bamboo culm profile with hollow recessed cut ends and raised internode rings
  const buildCulmGeo = (lenVal) => {
    const hL = lenVal * 0.5;
    const boreDepth = 0.022 * S;
    const pts = [
      [0, -hL + boreDepth],
      [L.rInner, -hL + boreDepth],
      [L.rInner, -hL],
      [L.rPole * 0.94, -hL],
      [L.rPole, -hL + 0.008 * S]
    ];
    const nodeFracs = [-0.62, -0.20, 0.22, 0.64];
    for (let i = 0; i < nodeFracs.length; i++) {
      const ny = nodeFracs[i] * hL;
      if (i > 0) {
        const midY = (nodeFracs[i - 1] + nodeFracs[i]) * 0.5 * hL;
        pts.push([L.rPole * 0.955, midY]);
      }
      pts.push([L.rPole * 0.99, ny - 0.016 * S]);
      pts.push([L.rNode, ny - 0.004 * S]);
      pts.push([L.rPole * 1.03, ny + 0.002 * S]);
      pts.push([L.rNode * 0.97, ny + 0.009 * S]);
      pts.push([L.rPole * 0.99, ny + 0.018 * S]);
    }
    pts.push([L.rPole, hL - 0.008 * S]);
    pts.push([L.rPole * 0.94, hL]);
    pts.push([L.rInner, hL]);
    pts.push([L.rInner, hL - boreDepth]);
    pts.push([0, hL - boreDepth]);
    return makeLatheProfile(pts, 12, null, 42);
  };

  const pithCapGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rInner * 0.96, -0.004 * S],
    [L.rInner * 0.96, 0.004 * S],
    [0, 0.004 * S]
  ], 10);

  const nodeRingGeo = makeLatheProfile([
    [L.rPole * 0.96, -0.008 * S],
    [L.rNode * 1.02, -0.003 * S],
    [L.rNode * 1.02, 0.003 * S],
    [L.rPole * 0.96, 0.008 * S],
    [L.rPole * 0.96, -0.008 * S]
  ], 12);

  let poleIdx = 0;
  for (let rIdx = 0; rIdx < rowCounts.length; rIdx++) {
    const count = rowCounts[rIdx];
    const cy = L.baseFloorY + L.rNode + rIdx * L.rowStepY;
    for (let cIdx = 0; cIdx < count; cIdx++) {
      poleIdx += 1;
      const cz = (cIdx - (count - 1) * 0.5) * L.polePitch;
      const lenJitter = (rand() - 0.5) * 0.08 * S;
      const thisLen = L.totalLen + lenJitter;
      const xShift = (rand() - 0.5) * 0.045 * S;
      const culmGeo = buildCulmGeo(thisLen);
      const poleMesh = markNamedPart(makeMesh(`bamboo_pole_${poleIdx}`, culmGeo, matBamboo));
      poleMesh.position.set(xShift, cy, cz);
      poleMesh.rotation.set(rand() * Math.PI * 2, 0, -Math.PI * 0.5);
      animGroup.add(poleMesh);
      culmGeo.dispose();

      // Contrasting pale cut-end diaphragms seated inside hollow bores
      for (const sEnd of [-1, 1]) {
        const cap = makeMesh(`bamboo_pith_${poleIdx}_${sEnd > 0 ? 'r' : 'l'}`, pithCapGeo, matCut, false);
        cap.position.set(xShift + sEnd * (thisLen * 0.5 - 0.017 * S), cy, cz);
        cap.rotation.z = -Math.PI * 0.5;
        animGroup.add(cap);
      }

      // Contrasting dark-node collar accents on outer silhouette poles
      const isOuter = rIdx === rowCounts.length - 1 || cIdx === 0 || cIdx === count - 1;
      if (isOuter) {
        for (const [nIdx, nFrac] of [[1, -0.20], [2, 0.22]]) {
          const ring = makeMesh(`bamboo_node_accent_${poleIdx}_${nIdx}`, nodeRingGeo, matNode, false);
          ring.position.set(xShift + nFrac * thisLen * 0.5, cy, cz);
          ring.rotation.z = -Math.PI * 0.5;
          animGroup.add(ring);
        }
      }
    }
  }
  pithCapGeo.dispose();
  nodeRingGeo.dispose();

  // Analytical perimeter convex-hull lashing straps wrapping outside the pole stack
  const buildStrapPointsAtX = (xPos) => {
    const pad = L.rNode + 0.005 * S;
    const pts = [
      [xPos, L.botCenterY - pad, -L.botHalfZ - L.rNode * 0.55],
      [xPos, L.botCenterY - pad, 0],
      [xPos, L.botCenterY - pad, L.botHalfZ + L.rNode * 0.55],
      [xPos, L.botCenterY, L.botHalfZ + pad],
      [xPos, L.bundleMidY + L.rNode * 0.35, (L.botHalfZ + L.topHalfZ) * 0.5 + pad],
      [xPos, L.topCenterY + L.rNode * 0.35, L.topHalfZ + pad * 0.92],
      [xPos, L.topCenterY + pad, L.topHalfZ + L.rNode * 0.35],
      [xPos, L.topCenterY + pad, 0],
      [xPos, L.topCenterY + pad, -L.topHalfZ - L.rNode * 0.35],
      [xPos, L.topCenterY + L.rNode * 0.35, -L.topHalfZ - pad * 0.92],
      [xPos, L.bundleMidY + L.rNode * 0.35, -(L.botHalfZ + L.topHalfZ) * 0.5 - pad],
      [xPos, L.botCenterY, -L.botHalfZ - pad]
    ];
    return pts;
  };

  const strapStations = poleLength >= 1.45 ? [-L.strapX, 0, L.strapX] : [-L.strapX, L.strapX];
  const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.92, seed: 11 });

  for (let sIdx = 0; sIdx < strapStations.length; sIdx++) {
    const sx = strapStations[sIdx];
    for (const [wIdx, wOff] of [[1, -0.013 * S], [2, 0.013 * S]]) {
      const strapGeo = makeTaperedTube(buildStrapPointsAtX(sx + wOff), 0.014 * S, 28, 8, {
        profile: 'strap', aspect: 0.48, closed: true
      });
      const strapMesh = markNamedPart(makeMesh(`hemp_strap_${sIdx + 1}_${wIdx}`, strapGeo, matRope));
      animGroup.add(strapMesh);
      strapGeo.dispose();
    }

    // Front and back lashing knots + dangling rope tails for 360-degree polish
    for (const sz of [1, -1]) {
      const knotZ = sz * ((L.botHalfZ + L.topHalfZ) * 0.5 + L.rNode + 0.014 * S);
      const knotY = L.bundleMidY + L.rNode * 0.38;
      const knot = makeMesh(`hemp_knot_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, knotGeo, matRope);
      knot.position.set(sx, knotY, knotZ);
      knot.rotation.set(sz * 0.25, 0.2 * sIdx, 0.15);
      animGroup.add(knot);

      const tailGeo = makeTaperedTube([
        [sx, knotY - 0.005 * S, knotZ],
        [sx + 0.018 * S * sz, knotY - 0.045 * S, knotZ + sz * 0.014 * S],
        [sx + 0.032 * S * sz, knotY - 0.088 * S, knotZ + sz * 0.008 * S]
      ], [0.008 * S, 0.0065 * S, 0.004 * S], 8, 6, { profile: 'round' });
      const tail = makeMesh(`hemp_tail_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, tailGeo, matRope, false);
      animGroup.add(tail);
      tailGeo.dispose();
    }
  }
  knotGeo.dispose();

  // Asymmetric fresh bamboo leaf sprig tucked into the top-left lashing strap
  const sprigBaseX = -L.strapX - 0.012 * S;
  const sprigBaseY = L.topCenterY + L.rNode - 0.004 * S;
  const sprigBaseZ = L.topHalfZ * 0.35;
  const twigGeo = makeTaperedTube([
    [sprigBaseX, sprigBaseY - 0.012 * S, sprigBaseZ],
    [sprigBaseX - 0.045 * S, sprigBaseY + 0.048 * S, sprigBaseZ + 0.025 * S],
    [sprigBaseX - 0.115 * S, sprigBaseY + 0.095 * S, sprigBaseZ + 0.042 * S]
  ], [0.0065 * S, 0.0048 * S, 0.003 * S], 8, 6);
  const twigMesh = markNamedPart(makeMesh('bamboo_leaf_twig', twigGeo, matNode));
  animGroup.add(twigMesh);
  twigGeo.dispose();

  const leafPts = [
    [0, 0],
    [0.018 * S, 0.032 * S],
    [0.020 * S, 0.088 * S],
    [0.009 * S, 0.145 * S],
    [0, 0.175 * S],
    [-0.009 * S, 0.145 * S],
    [-0.020 * S, 0.088 * S],
    [-0.018 * S, 0.032 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
  const leafSpecs = [
    { pos: [sprigBaseX - 0.042 * S, sprigBaseY + 0.046 * S, sprigBaseZ + 0.024 * S], rot: [0.45, 0.35, 0.65], scl: 0.95 },
    { pos: [sprigBaseX - 0.068 * S, sprigBaseY + 0.068 * S, sprigBaseZ + 0.032 * S], rot: [-0.35, -0.40, 1.05], scl: 1.08 },
    { pos: [sprigBaseX - 0.098 * S, sprigBaseY + 0.086 * S, sprigBaseZ + 0.038 * S], rot: [0.22, 0.55, 0.85], scl: 1.0 },
    { pos: [sprigBaseX - 0.112 * S, sprigBaseY + 0.093 * S, sprigBaseZ + 0.041 * S], rot: [0.58, -0.22, 1.32], scl: 0.86 }
  ];
  for (let li = 0; li < leafSpecs.length; li++) {
    const lf = leafSpecs[li];
    const leafMesh = makeMesh(`bamboo_leaf_${li + 1}`, leafGeo, matLeaf, false);
    leafMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
    leafMesh.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);
    leafMesh.scale.setScalar(lf.scl);
    animGroup.add(leafMesh);
  }
  leafGeo.dispose();

  // Optional notched timber chock skids, iron brackets, hanging tally tag & glowing jade charm
  if (hasCradleAndTag) {
    const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.010 * S, 1, 2.8);
    const chockPts = [
      [-0.042 * S, 0],
      [0.042 * S, 0],
      [0.042 * S, 0.056 * S],
      [-0.012 * S, 0.042 * S]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, L.skidW * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH * 0.68, 0.026 * S, 0.004 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const xPos = sx * L.skidX;
      const skid = markNamedPart(makeMesh(`timber_skid_${sx > 0 ? 'r' : 'l'}`, skidGeo, matTimber));
      skid.position.set(xPos, L.skidH * 0.5, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const chock = makeMesh(`timber_chock_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matTimber);
        chock.position.set(xPos, L.skidH - 0.006 * S, sz * (L.skidD * 0.5 - 0.048 * S));
        chock.rotation.y = sz > 0 ? 0 : Math.PI;
        animGroup.add(chock);

        const bracket = makeMesh(`skid_bracket_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
        bracket.position.set(xPos, L.skidH * 0.5, sz * (L.skidD * 0.5 - 0.012 * S));
        animGroup.add(bracket);

        const rivet = makeMesh(`skid_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
        rivet.position.set(xPos, L.skidH * 0.52, sz * (L.skidD * 0.5 + 0.003 * S));
        animGroup.add(rivet);
      }
    }
    skidGeo.dispose();
    chockGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Hanging wooden tally tag suspended from the front-right lashing knot
    const tagAnchorX = L.strapX;
    const tagAnchorY = L.bundleMidY + L.rNode * 0.35;
    const tagAnchorZ = (L.botHalfZ + L.topHalfZ) * 0.5 + L.rNode + 0.018 * S;
    const tagCenterY = Math.max(L.skidH + L.tagH * 0.5 + 0.014 * S, tagAnchorY - 0.095 * S);
    const tagCenterZ = L.bundleFrontZ + 0.022 * S;

    const cord = makeStrutBetween('tally_tag_cord', [tagAnchorX, tagAnchorY, tagAnchorZ], [tagAnchorX, tagCenterY + L.tagH * 0.42, tagCenterZ], 0.0045 * S, matRope, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
    markNamedPart(cord);

    const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.005 * S, 1, 2.8);
    const tagMesh = markNamedPart(makeMesh('bundle_tally_tag', tagGeo, matTimber));
    tagMesh.position.set(tagAnchorX, tagCenterY, tagCenterZ);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const tagRing = makeMesh('tally_tag_ring', new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 8, 12), matBrass, false);
    tagRing.position.set(tagAnchorX, tagCenterY + L.tagH * 0.44, tagCenterZ);
    animGroup.add(tagRing);

    const matTagDecal = makeCanvasDecal('mat_tally_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6D2A8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6B4423';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3B2412';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAMBOO', w * 0.5, h * 0.38, w - 36);
      ctx2d.fillStyle = '#A83226';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText(`GRADE A-${tierCount}`, w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('bundle_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // Faceted glowing jade/amber tally charm bead for night readability
    const charmCap = makeMesh('tally_charm_cap', new THREE.CylinderGeometry(0.011 * S, 0.015 * S, 0.014 * S, 8), matBrass, false);
    charmCap.position.set(tagAnchorX + L.tagW * 0.58, tagCenterY + 0.016 * S, tagCenterZ);
    animGroup.add(charmCap);

    makeStrutBetween('tally_charm_cord', [tagAnchorX, tagAnchorY, tagAnchorZ], [tagAnchorX + L.tagW * 0.58, tagCenterY + 0.020 * S, tagCenterZ], 0.0035 * S, matRope, { embed: 0.005 * S, radialSeg: 6, parent: animGroup });

    const charmMesh = markNamedPart(makeMesh('tally_jade_charm', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCharm, 0))), matCharm, false));
    charmMesh.position.set(tagAnchorX + L.tagW * 0.58, tagCenterY - 0.008 * S, tagCenterZ);
    charmMesh.rotation.y = Math.PI * 0.25;
    animGroup.add(charmMesh);
  }

  addSocket('top_stack', animGroup, [0, L.bundleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.skidX * 0.45, Math.max(L.skidH, 0.02 * S), L.bundleFrontZ + 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.strapX, L.bundleMidY, L.bundleFrontZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bamboo_bundle',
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