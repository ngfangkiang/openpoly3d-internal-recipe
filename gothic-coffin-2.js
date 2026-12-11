// Asset: gothic_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hexagonal gothic crypt coffin with hollow cavity, quilted interior, zeroed lid_pivot hinge, and side candle sconces.
export const meta = {
  id: 'gothic_coffin',
  name: 'Gothic Crypt Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'coffin', 'gothic', 'vampire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow velvet-lined coffin cavity for relics, pickups, or status VFX',
    top_stack: 'Top center of hinged lid for stacking candles, scrolls, or small crypt props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dark_oak',
      options: ['dark_oak', 'obsidian_crypt', 'gilded_sarcophagus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.84,
      min: 1.50,
      max: 2.20,
      step: 0.05
    },
    hasInteriorRelics: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Dark Oak Crypt Coffin',
      values: { colorway: 'dark_oak', accentColor: '', coffinLength: 1.84, hasInteriorRelics: true, hasSideCandles: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Empty Obsidian Casket',
      values: { colorway: 'obsidian_crypt', accentColor: '', coffinLength: 1.50, hasInteriorRelics: false, hasSideCandles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Sarcophagus',
      values: { colorway: 'gilded_sarcophagus', accentColor: '', coffinLength: 2.20, hasInteriorRelics: true, hasSideCandles: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Spectral Midnight Crypt',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', coffinLength: 1.90, hasInteriorRelics: true, hasSideCandles: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Candlelit Empty Reliquary',
      values: { colorway: 'gilded_sarcophagus', accentColor: '#FF9E2C', coffinLength: 1.70, hasInteriorRelics: false, hasSideCandles: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'iron_crypt_candelabra',
    'gothic_stone_tombstone',
    'cursed_relic_chalice',
    'dungeon_iron_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dark_oak', 'obsidian_crypt', 'gilded_sarcophagus'], 'dark_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.50, 2.20, 1.84);
  const hasInteriorRelics = options.hasInteriorRelics !== undefined ? Boolean(options.hasInteriorRelics) : true;
  const hasSideCandles = options.hasSideCandles !== undefined ? Boolean(options.hasSideCandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasInteriorRelics, hasSideCandles, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    dark_oak:           { wood: '#5C3828', trim: '#383F4B', brass: '#CFA04A', velvet: '#8B2332', wax: '#EFE4CE', gem: '#FF3B6B', flame: '#FF9E2C' },
    obsidian_crypt:     { wood: '#343842', trim: '#2A2F38', brass: '#9EAAB8', velvet: '#5E2B6B', wax: '#DCE6F2', gem: '#00E5FF', flame: '#7BE8FF' },
    gilded_sarcophagus: { wood: '#8A623E', trim: '#59412C', brass: '#E0B248', velvet: '#235C44', wax: '#F6E8CC', gem: '#FF9E2C', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.dark_oak;
  const gemHex = resolveHex(accentColor, pal.gem);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = coffinLength / 1.84;
  const halfL = coffinLength * 0.5;
  const coffinW = 0.80 * S;
  const headHalfW = coffinW * 0.30;
  const shoulderHalfW = coffinW * 0.50;
  const footHalfW = coffinW * 0.24;
  const shoulderZ = -halfL * 0.38;
  const wallInset = 0.072 * S;
  const footH = 0.048 * S;
  const plinthH = 0.056 * S;
  const wallH = 0.34 * S;
  const rimH = 0.042 * S;
  const floorTopY = footH + plinthH;
  const lidHingeY = floorTopY + wallH;
  const lidSkirtH = 0.056 * S;
  const lidCrownH = 0.062 * S;

  const L = strictLayout({
    S, coffinLength, halfL, coffinW, headHalfW, shoulderHalfW, footHalfW,
    shoulderZ, wallInset, footH, plinthH, wallH, rimH, floorTopY,
    lidHingeY, lidSkirtH, lidCrownH, hasInteriorRelics, hasSideCandles
  });

  const makeHexCCW = (expand = 0) => [
    [-(L.headHalfW + expand), -(L.halfL + expand)],
    [+(L.headHalfW + expand), -(L.halfL + expand)],
    [+(L.shoulderHalfW + expand), L.shoulderZ],
    [+(L.footHalfW + expand), +(L.halfL + expand)],
    [-(L.footHalfW + expand), +(L.halfL + expand)],
    [-(L.shoulderHalfW + expand), L.shoulderZ]
  ];
  const makeHexCW = (inset = 0) => [
    [-(L.headHalfW - inset), -(L.halfL - inset)],
    [-(L.shoulderHalfW - inset), L.shoulderZ],
    [-(L.footHalfW - inset), +(L.halfL - inset)],
    [+(L.footHalfW - inset), +(L.halfL - inset)],
    [+(L.shoulderHalfW - inset), L.shoulderZ],
    [+(L.headHalfW - inset), -(L.halfL - inset)]
  ];
  const makeFlatHexGeo = (ptsCCW, height, bevel, holeCW = null) => {
    const geo = makeBeveledExtrude(ptsCCW, height, bevel, {
      axis: 'z',
      cornerRadius: 0.014 * L.S,
      bevelSegments: Math.max(2, roleProfile.bevelSegments || 2),
      ...(holeCW ? { holes: [holeCW] } : {})
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', { color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matWax = makeMat('mat_coffin_wax', 'primary_surface', { color: pal.wax, roughness: 0.52, metalness: 0.0 });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_coffin_flame', 'emissive_core', {
    color: flameHex, roughness: 0.15, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dark_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.trim);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_wax) matByName.mat_coffin_wax.color.set(p.wax);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.45);
    }
    if (matByName.mat_coffin_flame) {
      matByName.mat_coffin_flame.color.set(fHex);
      setDayEmissive(matByName.mat_coffin_flame, fHex, 0.38);
      setNightEmissive(matByName.mat_coffin_flame, fHex, 1.65);
    }
  });

  const outerHex = makeHexCCW(0);
  const innerHex = makeHexCW(L.wallInset);

  const plinthGeo = makeFlatHexGeo(makeHexCCW(0.024 * L.S), L.plinthH, 0.010 * L.S);
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wallGeo = makeFlatHexGeo(outerHex, L.wallH + 0.010 * L.S, 0.010 * L.S, innerHex);
  const wallMesh = markNamedPart(makeMesh('coffin_base_walls', wallGeo, matWood));
  wallMesh.position.set(0, L.floorTopY + L.wallH * 0.5 - 0.005 * L.S, 0);
  wallMesh.userData.aoOccluder = false;
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeFlatHexGeo(makeHexCCW(0.018 * L.S), L.rimH, 0.008 * L.S, makeHexCW(L.wallInset * 0.86)));
  const rimMesh = markNamedPart(makeMesh('coffin_upper_rim', rimGeo, matIron));
  rimMesh.position.set(0, L.lidHingeY - L.rimH * 0.5 - 0.004 * L.S, 0);
  rimMesh.userData.aoOccluder = false;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * L.S, L.footH + 0.010 * L.S, 0.095 * L.S, 0.014 * L.S, 1, 2.4, 0.85));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * L.S, L.wallH - 0.02 * L.S, 0.044 * L.S, 0.008 * L.S, 1, 2.6));
  const rRivet = 0.011 * L.S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [idx, [cx, cz]] of outerHex.entries()) {
    const dirLen = Math.hypot(cx, cz) || 1;
    const nx = cx / dirLen;
    const nz = cz / dirLen;

    const foot = makeMesh(`coffin_foot_${idx + 1}`, footGeo, matIron);
    foot.position.set(cx - nx * 0.025 * L.S, (L.footH + 0.010 * L.S) * 0.5, cz - nz * 0.025 * L.S);
    animGroup.add(foot);

    const corner = makeMesh(`coffin_corner_${idx + 1}`, cornerGeo, matIron);
    corner.position.set(cx + nx * 0.004 * L.S, L.floorTopY + L.wallH * 0.5, cz + nz * 0.004 * L.S);
    animGroup.add(corner);

    for (const [ryIdx, ry] of [L.floorTopY + L.wallH * 0.22, L.floorTopY + L.wallH * 0.78].entries()) {
      const riv = makeMesh(`coffin_rivet_${idx + 1}_${ryIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(cx + nx * 0.024 * L.S, ry, cz + nz * 0.024 * L.S);
      animGroup.add(riv);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * L.S, 0.078 * L.S, 0.14 * L.S, 0.006 * L.S, 1, 2.6));
  const rHandle = 0.046 * L.S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.011 * L.S, 8, 14);
  const sidePanels = [
    ['l_f', +L.shoulderHalfW, L.shoulderZ, +L.footHalfW, +L.halfL, 0.34],
    ['l_b', +L.shoulderHalfW, L.shoulderZ, +L.footHalfW, +L.halfL, 0.74],
    ['r_f', -L.shoulderHalfW, L.shoulderZ, -L.footHalfW, +L.halfL, 0.34],
    ['r_b', -L.shoulderHalfW, L.shoulderZ, -L.footHalfW, +L.halfL, 0.74]
  ];
  for (const [tag, x0, z0, x1, z1, t] of sidePanels) {
    const px = x0 + (x1 - x0) * t;
    const pz = z0 + (z1 - z0) * t;
    const dx = x1 - x0;
    const dz = z1 - z0;
    const yaw = Math.atan2(dx, dz);
    const sgn = px > 0 ? 1 : -1;
    const outX = sgn * Math.cos(yaw);
    const outZ = -sgn * Math.sin(yaw);

    const plate = makeMesh(`coffin_handle_plate_${tag}`, handlePlateGeo, matIron);
    plate.position.set(px + outX * 0.006 * L.S, L.floorTopY + L.wallH * 0.50, pz + outZ * 0.006 * L.S);
    plate.rotation.y = yaw;
    animGroup.add(plate);

    const ring = makeMesh(`coffin_handle_ring_${tag}`, handleRingGeo, matBrass);
    ring.position.set(px + outX * 0.024 * L.S, L.floorTopY + L.wallH * 0.44, pz + outZ * 0.024 * L.S);
    ring.rotation.y = yaw + Math.PI / 2;
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * L.S, 0.056 * L.S], [0.072 * L.S, 0.056 * L.S], [0.054 * L.S, -0.064 * L.S], [0, -0.092 * L.S], [-0.054 * L.S, -0.064 * L.S]],
    0.024 * L.S, 0.006 * L.S, { axis: 'z', cornerRadius: 0.008 * L.S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.075 * L.S, L.halfL + 0.012 * L.S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * L.S, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.072 * L.S, L.halfL + 0.028 * L.S);
  animGroup.add(lockGem);

  const liningGeo = makeFlatHexGeo(makeHexCCW(-L.wallInset - 0.006 * L.S), 0.028 * L.S, 0.008 * L.S);
  const liningMesh = markNamedPart(makeMesh('coffin_velvet_lining', liningGeo, matVelvet));
  liningMesh.position.set(0, L.floorTopY + 0.014 * L.S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const pillowGeo = makeRoundedBox(L.headHalfW * 1.38, 0.076 * L.S, 0.24 * L.S, 0.028 * L.S, 2, 1.9);
  const pillowMesh = markNamedPart(makeMesh('coffin_head_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(0, L.floorTopY + 0.058 * L.S, -L.halfL + L.wallInset + 0.16 * L.S);
  pillowMesh.rotation.x = 0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const tasselGeo = new THREE.SphereGeometry(0.016 * L.S, 8, 6);
  for (const sx of [-1, 1]) {
    const tassel = makeMesh(`coffin_pillow_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matBrass);
    tassel.position.set(sx * L.headHalfW * 0.68, L.floorTopY + 0.056 * L.S, -L.halfL + L.wallInset + 0.27 * L.S);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  if (L.hasInteriorRelics) {
    const cushionGeo = makeRoundedBox(0.24 * L.S, 0.042 * L.S, 0.24 * L.S, 0.014 * L.S, 1, 2.2);
    const cushion = makeMesh('coffin_relic_cushion', cushionGeo, matVelvet);
    cushion.position.set(0, L.floorTopY + 0.044 * L.S, L.shoulderZ + 0.28 * L.S);
    animGroup.add(cushion);
    cushionGeo.dispose();

    const relicGem = markNamedPart(makeMesh('coffin_soul_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * L.S, 0))), matGem, false));
    relicGem.scale.set(0.85, 1.35, 0.85);
    relicGem.position.set(0, L.floorTopY + 0.115 * L.S, L.shoulderZ + 0.28 * L.S);
    relicGem.rotation.set(0.18, 0.45, -0.12);
    animGroup.add(relicGem);

    const chaliceProfile = [
      [0, 0], [0.052 * L.S, 0], [0.048 * L.S, 0.014 * L.S], [0.016 * L.S, 0.028 * L.S],
      [0.014 * L.S, 0.088 * L.S], [0.026 * L.S, 0.098 * L.S], [0.058 * L.S, 0.132 * L.S],
      [0.064 * L.S, 0.185 * L.S], [0.052 * L.S, 0.185 * L.S], [0.042 * L.S, 0.128 * L.S], [0, 0.118 * L.S]
    ];
    const chaliceGeo = makeLatheProfile(chaliceProfile, 14);
    const chalice = markNamedPart(makeMesh('coffin_relic_chalice', chaliceGeo, matBrass));
    chalice.position.set(-0.13 * L.S, L.floorTopY + 0.072 * L.S, 0.18 * L.S);
    chalice.rotation.set(Math.PI / 2 - 0.12, 0.35, 0.22);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const scrollGeo = makeTaperedTube(
      [[-0.08 * L.S, 0, -0.14 * L.S], [0.08 * L.S, 0, 0.14 * L.S]],
      [0.026 * L.S, 0.026 * L.S], 8, 10, { capEnds: true }
    );
    const scroll = markNamedPart(makeMesh('coffin_ancient_scroll', scrollGeo, matWax));
    scroll.position.set(0.11 * L.S, L.floorTopY + 0.052 * L.S, 0.28 * L.S);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.022 * L.S, 0.024 * L.S, 0.010 * L.S, 10);
    const seal = makeMesh('coffin_scroll_seal', sealGeo, matGem, false);
    seal.position.set(0.11 * L.S, L.floorTopY + 0.076 * L.S, 0.28 * L.S);
    animGroup.add(seal);
    sealGeo.dispose();
  }

  if (L.hasSideCandles) {
    const sconceArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * L.S, 0.024 * L.S, 0.036 * L.S, 0.006 * L.S, 1, 2.5));
    const saucerGeo = makeLatheProfile([[0, 0], [0.056 * L.S, 0.006 * L.S], [0.062 * L.S, 0.020 * L.S], [0.048 * L.S, 0.022 * L.S], [0, 0.012 * L.S]], 12);
    const candleGeo = makeLatheProfile([[0, 0], [0.032 * L.S, 0], [0.030 * L.S, 0.12 * L.S], [0.035 * L.S, 0.145 * L.S], [0.026 * L.S, 0.16 * L.S], [0, 0.152 * L.S]], 12);
    const flameGeo = makeLatheProfile([[0, 0], [0.018 * L.S, 0.016 * L.S], [0.014 * L.S, 0.044 * L.S], [0, 0.072 * L.S]], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const baseX = sx * (L.shoulderHalfW + 0.036 * L.S);
      const cupX = sx * (L.shoulderHalfW + 0.088 * L.S);
      const cupY = L.floorTopY + L.wallH * 0.56;

      const arm = makeMesh(`coffin_sconce_arm_${sideTag}`, sconceArmGeo, matIron);
      arm.position.set(baseX, cupY, L.shoulderZ);
      animGroup.add(arm);

      const saucer = makeMesh(`coffin_sconce_saucer_${sideTag}`, saucerGeo, matBrass);
      saucer.position.set(cupX, cupY + 0.008 * L.S, L.shoulderZ);
      animGroup.add(saucer);

      const candle = markNamedPart(makeMesh(`coffin_candle_${sideTag}`, candleGeo, matWax));
      candle.position.set(cupX, cupY + 0.024 * L.S, L.shoulderZ);
      candle.rotation.z = -sx * 0.03;
      animGroup.add(candle);

      const flame = makeMesh(`coffin_candle_flame_${sideTag}`, flameGeo, matFlame, false);
      flame.position.set(cupX - sx * 0.004 * L.S, cupY + 0.178 * L.S, L.shoulderZ);
      animGroup.add(flame);
    }
    sconceArmGeo.dispose();
    saucerGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();
  }

  const rHinge = 0.018 * L.S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.085 * L.S, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.11 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.headHalfW * 0.56;
    const barrel = makeMesh(`coffin_hinge_barrel_${tag}`, hingeBarrelGeo, matIron);
    barrel.position.set(hx, L.lidHingeY, -L.halfL - 0.012 * L.S);
    animGroup.add(barrel);

    const strap = makeMesh(`coffin_hinge_strap_${tag}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.055 * L.S, -L.halfL - 0.008 * L.S);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.halfL], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidSkirtGeo = makeFlatHexGeo(makeHexCCW(0.014 * L.S), L.lidSkirtH, 0.008 * L.S, makeHexCW(L.wallInset * 0.78));
  const lidSkirt = markNamedPart(makeMesh('coffin_lid_skirt', lidSkirtGeo, matWood));
  lidSkirt.position.set(0, L.lidSkirtH * 0.5, L.halfL);
  lidSkirt.userData.aoOccluder = false;
  lidOffset.add(lidSkirt);
  lidSkirtGeo.dispose();

  const lidCrownGeo = makeFlatHexGeo(makeHexCCW(-0.036 * L.S), L.lidCrownH, 0.016 * L.S);
  const lidCrown = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matWood));
  lidCrown.position.set(0, L.lidSkirtH + L.lidCrownH * 0.5 - 0.006 * L.S, L.halfL);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const lidTopY = L.lidSkirtH + L.lidCrownH - 0.006 * L.S;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * L.S, 0.026 * L.S, 0.56 * L.S, 0.008 * L.S, 1, 2.6));
  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * L.S, 0.026 * L.S, 0.064 * L.S, 0.008 * L.S, 1, 2.6));
  const crossCenterZ = L.halfL + L.shoulderZ + 0.06 * L.S;

  const crossV = markNamedPart(makeMesh('coffin_lid_cross_v', crossVGeo, matBrass));
  crossV.position.set(0, lidTopY + 0.010 * L.S, crossCenterZ + 0.07 * L.S);
  lidOffset.add(crossV);

  const crossH = markNamedPart(makeMesh('coffin_lid_cross_h', crossHGeo, matBrass));
  crossH.position.set(0, lidTopY + 0.012 * L.S, crossCenterZ);
  lidOffset.add(crossH);
  crossVGeo.dispose();
  crossHGeo.dispose();

  const lidGem = markNamedPart(makeMesh('coffin_lid_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * L.S, 0))), matGem, false));
  lidGem.scale.set(1.0, 0.55, 1.0);
  lidGem.position.set(0, lidTopY + 0.028 * L.S, crossCenterZ);
  lidOffset.add(lidGem);

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.092 * L.S, 0.024 * L.S, 0.008 * L.S, 1, 2.6));
  const lidHasp = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, 0.004 * L.S, L.coffinLength + 0.016 * L.S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = '#E6C26E';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.5, w * 0.72);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35 });

  mountSurfaceDecal('coffin_lid_inscription', lidCrown, matCrestDecal, [0.24 * L.S, 0.12 * L.S], {
    face: '+y',
    offsetUV: [0, -0.44 * L.S],
    surfaceOffset: 0.0045 * L.S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.08 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.032 * L.S, L.halfL], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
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