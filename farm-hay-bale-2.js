// Asset: farm_hay_bale | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: Rounded Hay Bale Stack + Pallet | Secondary: Twine Straps & Tufts | Accent: Pitchfork & Barn Lantern
export const meta = {
  id: 'farm_hay_bale',
  name: 'Farm Hay Bale',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'night_accent', 'customizable_colorway'],
  sceneTags: ['farm', 'hay', 'bale', 'harvest', 'barn', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the highest hay bale for stacking pumpkins, crates, or farm tools',
    tile_center: 'Ground center anchor for snapping onto farm plots or barn floors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'sunbleached_straw', 'autumn_harvest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPitchforkAndLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Harvest Stack',
      values: { colorway: 'golden_wheat', accentColor: '', baleWidth: 1.05, stackTiers: 2, hasPitchforkAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Field Bale',
      values: { colorway: 'sunbleached_straw', accentColor: '', baleWidth: 0.78, stackTiers: 1, hasPitchforkAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barn Haystack',
      values: { colorway: 'autumn_harvest', accentColor: '', baleWidth: 1.32, stackTiers: 3, hasPitchforkAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Haystack',
      values: { colorway: 'golden_wheat', accentColor: '#FF9E2C', baleWidth: 1.08, stackTiers: 2, hasPitchforkAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Hay Tower',
      values: { colorway: 'autumn_harvest', accentColor: '#C93B4B', baleWidth: 1.14, stackTiers: 3, hasPitchforkAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'farm_wooden_barn',
    'farm_harvest_wagon',
    'farm_scarecrow_post',
    'farm_pumpkin_patch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'sunbleached_straw', 'autumn_harvest'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleWidth = clamp(options.baleWidth, 0.78, 1.32, 1.05);
  const stackTiers = clampInt(options.stackTiers, 1, 3, 2);
  const hasPitchforkAndLantern = options.hasPitchforkAndLantern !== undefined ? Boolean(options.hasPitchforkAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleWidth, stackTiers, hasPitchforkAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    golden_wheat:      { hay: '#E3B84F', tuft: '#F1CE72', twine: '#9E6234', wood: '#8C5B32', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    sunbleached_straw: { hay: '#DEC78A', tuft: '#EFE0B2', twine: '#8A7356', wood: '#7D6044', iron: '#454C56', brass: '#C9A45A', glow: '#FFB84D' },
    autumn_harvest:    { hay: '#D69A3B', tuft: '#E8B75C', twine: '#B53D3B', wood: '#6E4426', iron: '#343942', brass: '#DC9F3E', glow: '#FF8A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baleW = baleWidth * S;
  const baleH = 0.44 * S;
  const baleD = 0.58 * S;
  const skidH = 0.055 * S;
  const plankH = 0.032 * S;
  const deckTopY = skidH + plankH - 0.004 * S;
  const palletW = baleW + 0.18 * S;
  const palletD = baleD + 0.24 * S;
  const baleZ = -0.06 * S;
  const rTwine = 0.014 * S;
  const rLantern = 0.068 * S;

  const L = strictLayout({
    S, baleW, baleH, baleD, skidH, plankH, deckTopY,
    palletW, palletD, baleZ, rTwine, rLantern,
    smoothness: Math.min(2.45, Math.max(2.2, roleProfile.smoothness || 2.3))
  });

  const matHay = makeMat('mat_hay_straw', 'primary_surface', {
    color: pal.hay, roughness: 0.88, metalness: 0.02,
    microKind: 'woven_basket', weathering: 'subtle', aoBottom: 0.62, aoTop: 1.04
  });
  const matTuft = makeMat('mat_hay_tuft', 'secondary_trim', {
    color: pal.tuft, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matTwine = makeMat('mat_twine_rope', 'cloth_accent', {
    color: pal.twine, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_fork_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hay_straw) matByName.mat_hay_straw.color.set(p.hay);
    if (matByName.mat_hay_tuft) matByName.mat_hay_tuft.color.set(p.tuft);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_fork_iron) matByName.mat_fork_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // Wooden farm pallet base (skids + deck planks + forged iron corner brackets)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.palletD - 0.04 * S, 0.012 * S, 2, 2.5));
  for (const [si, sx] of [[-1, -L.palletW * 0.36], [1, L.palletW * 0.36]]) {
    const skid = makeMesh(`pallet_skid_${si < 0 ? 'r' : 'l'}`, skidGeo, matWood);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const plankCount = 4;
  const plankDepth = (L.palletD - 0.09 * S) / plankCount;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.plankH, plankDepth, 0.008 * S, 2, 2.5));
  for (let i = 0; i < plankCount; i++) {
    const pz = -L.palletD * 0.5 + plankDepth * 0.5 + 0.015 * S + i * (plankDepth + 0.02 * S);
    const plank = markNamedPart(makeMesh(`pallet_plank_${i + 1}`, plankGeo, matWood));
    plank.position.set(0, L.skidH + L.plankH * 0.5 - 0.004 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.02;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plankH + 0.012 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`pallet_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.palletW * 0.5 - 0.022 * S), L.skidH + L.plankH * 0.5 - 0.002 * S, sz * (L.palletD * 0.5 - 0.026 * S));
      animGroup.add(brk);
    }
  }
  bracketGeo.dispose();

  // Helper to build a single sculpted hay bale with twin twine loops, knots, brass clasps & organic straw tufts
  const buildBaleTier = (tierIdx, bw, bh, bd, posXYZ, yawRad, tuftCount) => {
    const baleGroup = new THREE.Group();
    baleGroup.name = `hay_bale_tier_${tierIdx}`;
    baleGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    baleGroup.rotation.y = yawRad;
    animGroup.add(baleGroup);

    const bodyGeo = makeRoundedBox(bw, bh, bd, 0.085 * S, 2, L.smoothness, 0.96);
    const bodyMesh = markNamedPart(makeMesh(`hay_bale_${tierIdx}_body`, bodyGeo, matHay));
    bodyMesh.position.set(0, bh * 0.5, 0);
    baleGroup.add(bodyMesh);
    bodyGeo.dispose();

    const halfH = bh * 0.5 + L.rTwine * 0.15;
    const halfD = bd * 0.5 + L.rTwine * 0.15;
    const cOff = 0.055 * S;
    const twineLoop = [
      [0, bh * 0.5 + halfH, -halfD + cOff],
      [0, bh * 0.5 + halfH, 0],
      [0, bh * 0.5 + halfH, halfD - cOff],
      [0, bh * 0.5 + halfH - cOff, halfD],
      [0, bh * 0.5, halfD],
      [0, bh * 0.5 - halfH + cOff, halfD],
      [0, bh * 0.5 - halfH, halfD - cOff],
      [0, bh * 0.5 - halfH, 0],
      [0, bh * 0.5 - halfH, -halfD + cOff],
      [0, bh * 0.5 - halfH + cOff, -halfD],
      [0, bh * 0.5, -halfD],
      [0, bh * 0.5 + halfH - cOff, -halfD]
    ];
    const twineGeo = makeTaperedTube(twineLoop, L.rTwine, 24, 8, { closed: true, profile: 'round' });
    const knotGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.75, scaleZ: 1.1, seed: tierIdx * 11 });
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));

    for (const [ti, tx] of [[1, -bw * 0.27], [2, bw * 0.27]]) {
      const strap = makeMesh(`hay_bale_${tierIdx}_twine_${ti}`, twineGeo, matTwine);
      strap.position.set(tx, 0, 0);
      baleGroup.add(strap);

      const knot = makeMesh(`hay_bale_${tierIdx}_knot_${ti}`, knotGeo, matTwine);
      knot.position.set(tx, bh + 0.006 * S, (ti === 1 ? 0.08 : -0.08) * S);
      baleGroup.add(knot);

      const clasp = makeMesh(`hay_bale_${tierIdx}_clasp_${ti}`, claspGeo, matBrass);
      clasp.position.set(tx, bh * 0.52, halfD + 0.004 * S);
      baleGroup.add(clasp);
    }
    twineGeo.dispose(); knotGeo.dispose(); claspGeo.dispose();

    const tuftSlots = [
      [-bw * 0.48, bh * 0.72, bd * 0.26, -1, 0.22, 0.35],
      [bw * 0.48, bh * 0.68, -bd * 0.22, 1, 0.25, -0.30],
      [-bw * 0.48, bh * 0.34, -bd * 0.24, -1, -0.10, -0.25],
      [bw * 0.48, bh * 0.36, bd * 0.24, 1, -0.08, 0.28],
      [-bw * 0.18, bh * 0.92, -bd * 0.36, -0.2, 0.65, -0.65],
      [bw * 0.20, bh * 0.92, bd * 0.36, 0.25, 0.60, 0.65]
    ];
    for (let k = 0; k < Math.min(tuftCount, tuftSlots.length); k++) {
      const [ox, oy, oz, dx, dy, dz] = tuftSlots[k];
      const len = (0.11 + rand() * 0.05) * S;
      const pts = [
        [ox - dx * 0.04 * S, oy - dy * 0.02 * S, oz - dz * 0.04 * S],
        [ox + dx * len * 0.52, oy + dy * len * 0.62 + 0.015 * S, oz + dz * len * 0.52],
        [ox + dx * len, oy + dy * len - 0.018 * S, oz + dz * len]
      ];
      const tGeo = makeTaperedTube(pts, [0.026 * S, 0.018 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.55 });
      const tuft = makeMesh(`hay_bale_${tierIdx}_tuft_${k + 1}`, tGeo, matTuft);
      tuft.rotation.z = (rand() - 0.5) * 0.14;
      baleGroup.add(tuft);
      tGeo.dispose();
    }

    return bodyMesh;
  };

  // Tier 1 (Primary base bale)
  const bale1Y = L.deckTopY - 0.010 * S;
  const bale1Mesh = buildBaleTier(1, L.baleW, L.baleH, L.baleD, [0, bale1Y, L.baleZ], 0, 6);

  // Farm grade shipping tag decal on front face of Tier 1
  const matTagDecal = makeCanvasDecal('mat_bale_grade_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E3C2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4A2E16';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 160, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('bale_grade_tag', bale1Mesh, matTagDecal, [0.22 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  let topBaleX = 0;
  let topBaleZ = L.baleZ;
  let topBaleW = L.baleW;
  let topBaleTopY = bale1Y + L.baleH;

  if (stackTiers >= 2) {
    const b2W = L.baleW * 0.90;
    const b2H = L.baleH * 0.94;
    const b2D = L.baleD * 0.92;
    const b2X = -0.05 * S;
    const b2Y = bale1Y + L.baleH - 0.018 * S;
    buildBaleTier(2, b2W, b2H, b2D, [b2X, b2Y, L.baleZ + 0.01 * S], 0.09, 4);
    topBaleX = b2X;
    topBaleZ = L.baleZ + 0.01 * S;
    topBaleW = b2W;
    topBaleTopY = b2Y + b2H;
  }

  if (stackTiers >= 3) {
    const b3W = L.baleW * 0.76;
    const b3H = L.baleH * 0.88;
    const b3D = L.baleD * 0.84;
    const b3X = 0.04 * S;
    const b3Y = topBaleTopY - 0.018 * S;
    buildBaleTier(3, b3W, b3H, b3D, [b3X, b3Y, L.baleZ - 0.01 * S], -0.14, 4);
    topBaleX = b3X;
    topBaleZ = L.baleZ - 0.01 * S;
    topBaleW = b3W;
    topBaleTopY = b3Y + b3H;
  }

  // Hero Asymmetric Accents: Propped Farm Pitchfork + Brass Barn Lantern
  if (hasPitchforkAndLantern) {
    // 1. Pitchfork stabbed into the right shoulder of the top hay bale
    const forkGroup = new THREE.Group();
    forkGroup.name = 'farm_pitchfork';
    forkGroup.position.set(topBaleX + topBaleW * 0.30, topBaleTopY - 0.02 * S, topBaleZ + 0.02 * S);
    forkGroup.rotation.set(0.14, -0.22, -0.28);
    animGroup.add(forkGroup);

    const handleLen = 0.92 * S;
    const rHandle = 0.020 * S;
    const handleGeo = makeLatheProfile([
      [0, 0.06 * S], [rHandle * 0.92, 0.07 * S], [rHandle, 0.35 * S],
      [rHandle * 1.08, handleLen - 0.06 * S], [rHandle * 1.25, handleLen - 0.015 * S], [0, handleLen]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('pitchfork_handle', handleGeo, matWood));
    forkGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.02 * S], [rHandle * 1.32, -0.01 * S], [rHandle * 1.24, 0.09 * S], [0, 0.095 * S]
    ], 12);
    const ferruleMesh = makeMesh('pitchfork_ferrule', ferruleGeo, matIron);
    forkGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const yokePts = [
      [-0.105 * S, -0.055 * S, 0],
      [-0.055 * S, -0.018 * S, 0],
      [0, -0.008 * S, 0],
      [0.055 * S, -0.018 * S, 0],
      [0.105 * S, -0.055 * S, 0]
    ];
    const yokeGeo = makeTaperedTube(yokePts, 0.011 * S, 12, 8);
    const yokeMesh = makeMesh('pitchfork_yoke', yokeGeo, matIron);
    forkGroup.add(yokeMesh);
    yokeGeo.dispose();

    const rTine = 0.0085 * S;
    for (const [ti, tx, yStart] of [[1, -0.105 * S, -0.052 * S], [2, 0, -0.012 * S], [3, 0.105 * S, -0.052 * S]]) {
      const tineGeo = makeTaperedTube([
        [tx, yStart, 0],
        [tx, yStart - 0.09 * S, 0.014 * S],
        [tx, yStart - 0.21 * S, 0.005 * S]
      ], [rTine, rTine * 0.85, 0.002 * S], 10, 6);
      const tineMesh = makeMesh(`pitchfork_tine_${ti}`, tineGeo, matIron);
      forkGroup.add(tineMesh);
      tineGeo.dispose();
    }

    // 2. Miniature Brass Barn Lantern seated cleanly on the front-left pallet porch
    const lanternGroup = new THREE.Group();
    lanternGroup.name = 'farm_barn_lantern';
    const lanX = -L.palletW * 0.34;
    const lanZ = L.baleZ + L.baleD * 0.5 + 0.095 * S;
    lanternGroup.position.set(lanX, L.deckTopY - 0.005 * S, lanZ);
    animGroup.add(lanternGroup);

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 0.96, 0.028 * S],
      [L.rLantern * 0.72, 0.055 * S], [0, 0.058 * S]
    ], 14);
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0.055 * S], [L.rLantern * 0.34, 0.062 * S], [L.rLantern * 0.42, 0.105 * S],
      [L.rLantern * 0.22, 0.145 * S], [0, 0.155 * S]
    ], 12);
    const lanCore = makeMesh('lantern_core', lanCoreGeo, matGlow, false);
    lanternGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0.052 * S], [L.rLantern * 0.64, 0.058 * S], [L.rLantern * 0.74, 0.115 * S],
      [L.rLantern * 0.58, 0.172 * S], [0, 0.176 * S]
    ], 14);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0.168 * S], [L.rLantern * 0.92, 0.172 * S], [L.rLantern * 0.68, 0.205 * S],
      [L.rLantern * 0.36, 0.228 * S], [0, 0.236 * S]
    ], 14);
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
    lanternGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let gi = 0; gi < 3; gi++) {
      const ang = (gi / 3) * Math.PI * 2 + 0.4;
      const gx = Math.cos(ang) * L.rLantern * 0.78;
      const gz = Math.sin(ang) * L.rLantern * 0.78;
      makeStrutBetween(`lantern_guard_${gi + 1}`, [gx, 0.048 * S, gz], [gx * 0.94, 0.178 * S, gz * 0.94], 0.0055 * S, matIron, {
        parent: lanternGroup, embed: 0.006 * S, radialSeg: 6
      });
    }

    const bailGeo = makeTaperedTube([
      [-L.rLantern * 0.52, 0.195 * S, 0],
      [-L.rLantern * 0.44, 0.275 * S, 0],
      [0, 0.295 * S, 0],
      [L.rLantern * 0.44, 0.275 * S, 0],
      [L.rLantern * 0.52, 0.195 * S, 0]
    ], 0.0065 * S, 12, 6);
    const bailMesh = makeMesh('lantern_bail', bailGeo, matIron);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();
  }

  addSocket('top_stack', animGroup, [topBaleX, topBaleTopY, topBaleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_hay_bale_stack',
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