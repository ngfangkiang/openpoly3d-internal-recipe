// Asset: wooden_seed_harrow | Pack: farm | OpenPoly3D V1.0 Recipe
// Chunky stylized timber seed harrow with forged iron tines, whiffletree hitch, curved rear handles, ballast stone, burlap seed sack, and optional brass farm lantern.
// Zero-floating, zero coplanar Z-fighting, full day/night emissive roundtrip, and strict static_diorama compliance.

export const meta = {
  id: 'wooden_seed_harrow',
  name: 'Wooden Seed Harrow',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'agricultural_implement', 'customizable_colorway'],
  sceneTags: ['farm', 'harrow', 'agriculture', 'wood', 'tool', 'seed', 'medieval', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front draft approach point ahead of the whiffletree hitch',
    hitch_point: 'Front forged iron draw ring for attaching harness traces or reins',
    top_stack: 'Center of the slatted ballast deck for stacking seed sacks or farm tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'barn_red_timber', 'harvest_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.08
    },
    tineRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSeedSackAndLantern: {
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
      label: 'Weathered Oak Harrow',
      values: { colorway: 'weathered_oak', accentColor: '', frameWidth: 1.36, tineRows: 3, hasSeedSackAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Hand Harrow',
      values: { colorway: 'harvest_cedar', accentColor: '', frameWidth: 1.04, tineRows: 2, hasSeedSackAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 4-Row Field Harrow',
      values: { colorway: 'barn_red_timber', accentColor: '', frameWidth: 1.68, tineRows: 4, hasSeedSackAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Dusk Lantern Harrow',
      values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', frameWidth: 1.44, tineRows: 3, hasSeedSackAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Wide Timber Harrow',
      values: { colorway: 'barn_red_timber', accentColor: '#FFBE42', frameWidth: 1.52, tineRows: 4, hasSeedSackAndLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_farm_plow',
    'burlap_seed_sack',
    'timber_hay_cart',
    'iron_watering_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'barn_red_timber', 'harvest_cedar'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 1.04, 1.68, 1.36);
  const tineRows = clampInt(options.tineRows, 2, 4, 3);
  const hasSeedSackAndLantern = options.hasSeedSackAndLantern !== undefined ? Boolean(options.hasSeedSackAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, tineRows, hasSeedSackAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_oak:   { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', burlap: '#CBB188', leather: '#5A3A22', stone: '#7A828E', glow: '#FF9E2C' },
    barn_red_timber: { wood: '#9B4138', woodDark: '#682A25', iron: '#343A42', brass: '#DEB154', burlap: '#D4BE98', leather: '#4D3220', stone: '#737A84', glow: '#FFAE38' },
    harvest_cedar:   { wood: '#B37C46', woodDark: '#7C512B', iron: '#3F4750', brass: '#DFB458', burlap: '#D6C098', leather: '#633F24', stone: '#838990', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.25, 2.55, 2.40);
  const frameW = frameWidth * S;
  const frameD = (0.72 + (tineRows - 2) * 0.24) * S;
  const tineLen = 0.19 * S;
  const runnerW = 0.088 * S;
  const runnerH = 0.096 * S;
  const runnerY = tineLen + runnerH * 0.5 - 0.014 * S;
  const crossH = 0.086 * S;
  const crossD = 0.092 * S;
  const crossY = runnerY + 0.028 * S;
  const deckY = crossY + crossH * 0.5 + 0.016 * S;
  const hitchZ = frameD * 0.5 + 0.44 * S;
  const L = strictLayout({
    S, frameW, frameD, tineLen, runnerW, runnerH, runnerY,
    crossH, crossD, crossY, deckY, hitchZ, tineRows, hasSeedSackAndLantern
  });

  const matWood = makeMat('mat_harrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_harrow_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_harrow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_harrow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBurlap = makeMat('mat_harrow_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_harrow_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matStone = makeMat('mat_harrow_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matSeed = makeMat('mat_harrow_seeds', 'primary_surface', {
    color: '#D9A74A', roughness: 0.72, metalness: 0.04
  });
  const matLanternGlow = makeMat('mat_harrow_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_harrow_wood) matByName.mat_harrow_wood.color.set(p.wood);
    if (matByName.mat_harrow_wood_dark) matByName.mat_harrow_wood_dark.color.set(p.woodDark);
    if (matByName.mat_harrow_iron) matByName.mat_harrow_iron.color.set(p.iron);
    if (matByName.mat_harrow_brass) matByName.mat_harrow_brass.color.set(p.brass);
    if (matByName.mat_harrow_burlap) matByName.mat_harrow_burlap.color.set(p.burlap);
    if (matByName.mat_harrow_leather) matByName.mat_harrow_leather.color.set(p.leather);
    if (matByName.mat_harrow_stone) matByName.mat_harrow_stone.color.set(p.stone);
    if (matByName.mat_harrow_lantern_glow) {
      matByName.mat_harrow_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_harrow_lantern_glow, g, 0.20);
      setNightEmissive(matByName.mat_harrow_lantern_glow, g, 1.55);
    }
  });

  // 1. Primary Structure: Sculpted Upturned Side Runners & Center Spine
  const halfD = L.frameD * 0.5;
  const halfH = L.runnerH * 0.5;
  const runnerProfile = [
    [-halfD - 0.05 * S, -halfH],
    [halfD - 0.06 * S, -halfH],
    [halfD + 0.11 * S, -halfH + 0.042 * S],
    [halfD + 0.13 * S, halfH + 0.022 * S],
    [halfD - 0.04 * S, halfH],
    [-halfD - 0.05 * S, halfH]
  ];
  const runnerGeo = makeBeveledExtrude(runnerProfile, L.runnerW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const sideRunnerX = L.frameW * 0.5 - L.runnerW * 0.65;
  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const runner = markNamedPart(makeMesh(`harrow_runner_${tag}`, runnerGeo, matWood));
    runner.position.set(sgn * sideRunnerX, L.runnerY, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const spineGeo = makeRoundedBox(L.runnerW * 0.92, L.runnerH * 0.90, L.frameD + 0.04 * S, 0.016 * S, 2, smooth);
  const spineMesh = markNamedPart(makeMesh('harrow_center_spine', spineGeo, matWoodDark));
  spineMesh.position.set(0, L.runnerY - 0.004 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 2. Transverse Crossbeams, Forged Iron Tines, Collars & Top Bolts
  const crossGeo = makeRoundedBox(L.frameW + 0.04 * S, L.crossH, L.crossD, 0.016 * S, 2, smooth);
  const tineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.006 * S, 0.012 * S],
    [0.016 * S, L.tineLen * 0.62],
    [0.022 * S, L.tineLen - 0.010 * S],
    [0.032 * S, L.tineLen - 0.006 * S],
    [0.032 * S, L.tineLen + 0.016 * S],
    [0.015 * S, L.tineLen + 0.020 * S],
    [0, L.tineLen + 0.020 * S]
  ], 6));
  const boltCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.036 * S, L.crossH + 0.024 * S, L.crossD + 0.022 * S, 0.010 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const rowZList = [];
  const zSpan = L.frameD - L.crossD * 1.15;
  for (let r = 0; r < L.tineRows; r++) {
    const frac = L.tineRows === 1 ? 0.5 : r / (L.tineRows - 1);
    const rz = -zSpan * 0.5 + frac * zSpan;
    rowZList.push(rz);

    const beam = markNamedPart(makeMesh(`harrow_crossbeam_${r + 1}`, crossGeo, r % 2 === 0 ? matWood : matWoodDark));
    beam.position.set(0, L.crossY, rz);
    beam.rotation.z = (rand() - 0.5) * 0.016;
    animGroup.add(beam);

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
      const strap = makeMesh(`harrow_joint_strap_${r + 1}_${tag}`, strapGeo, matIron);
      strap.position.set(sgn * sideRunnerX, L.crossY + 0.004 * S, rz);
      animGroup.add(strap);

      const rivet = makeMesh(`harrow_joint_rivet_${r + 1}_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sgn * sideRunnerX, L.crossY + L.crossH * 0.5 + 0.016 * S, rz);
      animGroup.add(rivet);
    }

    const tinesPerRow = frameWidth >= 1.44 ? 5 : 4;
    const stagger = (r % 2 === 0 ? 0.032 : -0.032) * S;
    const xSpan = L.frameW - 0.24 * S;
    for (let c = 0; c < tinesPerRow; c++) {
      const cf = tinesPerRow === 1 ? 0.5 : c / (tinesPerRow - 1);
      const tx = -xSpan * 0.5 + cf * xSpan + stagger;

      const tine = makeMesh(`harrow_tine_${r + 1}_${c + 1}`, tineGeo, matIron);
      tine.position.set(tx, 0, rz);
      tine.rotation.y = Math.PI * 0.25 + (rand() - 0.5) * 0.14;
      animGroup.add(tine);

      const cap = makeMesh(`harrow_tine_bolt_${r + 1}_${c + 1}`, boltCapGeo, matIron);
      cap.position.set(tx, L.crossY + L.crossH * 0.5 + 0.008 * S, rz);
      animGroup.add(cap);
    }
  }
  crossGeo.dispose(); tineGeo.dispose(); boltCapGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose();

  const frontRowZ = rowZList[rowZList.length - 1];
  const rearRowZ = rowZList[0];

  // Diagonal Timber Cross-Braces (stepped cleanly inside the frame)
  const braceY = L.runnerY + 0.002 * S;
  makeStrutBetween('harrow_diag_brace_l', [sideRunnerX - 0.04 * S, braceY, rearRowZ + 0.03 * S], [0.02 * S, braceY, frontRowZ - 0.03 * S], 0.034 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
  makeStrutBetween('harrow_diag_brace_r', [-sideRunnerX + 0.04 * S, braceY, rearRowZ + 0.03 * S], [-0.02 * S, braceY, frontRowZ - 0.03 * S], 0.034 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });

  // 3. Top Slatted Ballast Deck & Branded Timber Maker's Plaque
  const deckW = L.frameW * 0.56;
  const slatCount = 3;
  const slatW = (deckW - 0.04 * S) / slatCount - 0.016 * S;
  const slatD = Math.max(0.38 * S, (frontRowZ - rearRowZ) * 0.72);
  const slatGeo = makeRoundedBox(slatW, 0.028 * S, slatD, 0.008 * S, 1, 2.5);
  let centerSlat = null;
  for (let i = 0; i < slatCount; i++) {
    const sx = -deckW * 0.5 + (i + 0.5) * (deckW / slatCount);
    const slat = makeMesh(`harrow_deck_slat_${i + 1}`, slatGeo, i === 1 ? matWood : matWoodDark);
    slat.position.set(sx, L.deckY, (frontRowZ + rearRowZ) * 0.5);
    animGroup.add(slat);
    if (i === 1) centerSlat = slat;
  }
  slatGeo.dispose();

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const plaquePlate = markNamedPart(makeMesh('harrow_maker_plaque', plaquePlateGeo, matWoodDark));
  plaquePlate.position.set(0, L.crossY + 0.004 * S, frontRowZ + L.crossD * 0.5 + 0.010 * S);
  animGroup.add(plaquePlate);
  plaquePlateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_harrow_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2DCA6';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALE FARM · 04', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('harrow_front_brand_decal', plaquePlate, matPlaqueDecal, [0.27 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Front Draft Hitch, Iron Draw Chains & Wooden Whiffletree (+Z)
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const clevisX = Math.min(sideRunnerX * 0.72, 0.46 * S);
  const clevisZ = frontRowZ + L.crossD * 0.5 + 0.018 * S;
  const whiffleZ = frontRowZ + 0.30 * S;
  const whiffleY = L.crossY + 0.012 * S;

  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const clevis = makeMesh(`harrow_clevis_${tag}`, clevisGeo, matIron);
    clevis.position.set(sgn * clevisX, L.crossY, clevisZ);
    animGroup.add(clevis);

    makeStrutBetween(
      `harrow_draft_rod_${tag}`,
      [sgn * clevisX, L.crossY, clevisZ + 0.02 * S],
      [sgn * 0.24 * S, whiffleY, whiffleZ],
      0.016 * S, matIron, { parent: animGroup, embed: 0.018 * S }
    );
  }
  clevisGeo.dispose();

  const whiffleGeo = makeLatheProfile([
    [0, -0.32 * S],
    [0.026 * S, -0.31 * S],
    [0.036 * S, -0.14 * S],
    [0.042 * S, 0],
    [0.036 * S, 0.14 * S],
    [0.026 * S, 0.31 * S],
    [0, 0.32 * S]
  ], 10);
  const whiffleMesh = markNamedPart(makeMesh('harrow_whiffletree', whiffleGeo, matWood));
  whiffleMesh.rotation.z = Math.PI * 0.5;
  whiffleMesh.position.set(0, whiffleY, whiffleZ);
  animGroup.add(whiffleMesh);
  whiffleGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.045 * S, 10);
  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const ferrule = makeMesh(`harrow_whiffle_ferrule_${tag}`, ferruleGeo, matIron);
    ferrule.rotation.z = Math.PI * 0.5;
    ferrule.position.set(sgn * 0.28 * S, whiffleY, whiffleZ);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  makeStrutBetween('harrow_hitch_shackle', [0, whiffleY, whiffleZ], [0, whiffleY + 0.008 * S, L.hitchZ - 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  const rRing = 0.056 * S;
  const hitchRing = markNamedPart(makeMesh('harrow_hitch_ring', new THREE.TorusGeometry(rRing, 0.014 * S, 8, 16), matBrass));
  hitchRing.rotation.x = Math.PI * 0.5;
  hitchRing.position.set(0, whiffleY + 0.008 * S, L.hitchZ);
  animGroup.add(hitchRing);

  // 5. Rear Swept Lift Handles & Leather Grips (-Z Back-3/4 Polish)
  const handleBaseX = sideRunnerX * 0.78;
  const handleBaseZ = rearRowZ - 0.02 * S;
  const gripGeo = makeLatheProfile([
    [0, -0.095 * S], [0.024 * S, -0.090 * S], [0.029 * S, 0], [0.024 * S, 0.090 * S], [0, 0.095 * S]
  ], 10);
  for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
    const pts = [
      [sgn * handleBaseX, L.runnerY + 0.01 * S, handleBaseZ],
      [sgn * (handleBaseX + 0.03 * S), L.crossY + 0.24 * S, handleBaseZ - 0.16 * S],
      [sgn * (handleBaseX + 0.06 * S), L.crossY + 0.44 * S, handleBaseZ - 0.36 * S],
      [sgn * (handleBaseX + 0.07 * S), L.crossY + 0.50 * S, handleBaseZ - 0.52 * S]
    ];
    const handleGeo = makeTaperedTube(pts, [0.028 * S, 0.026 * S, 0.023 * S, 0.020 * S], 14, 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`harrow_handle_${tag}`, handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const grip = makeMesh(`harrow_handle_grip_${tag}`, gripGeo, matLeather);
    grip.position.set(sgn * (handleBaseX + 0.068 * S), L.crossY + 0.485 * S, handleBaseZ - 0.48 * S);
    grip.rotation.x = Math.PI * 0.42;
    animGroup.add(grip);

    makeStrutBetween(
      `harrow_handle_brace_${tag}`,
      [sgn * sideRunnerX, L.runnerY + 0.02 * S, rearRowZ + 0.14 * S],
      [sgn * (handleBaseX + 0.035 * S), L.crossY + 0.26 * S, handleBaseZ - 0.18 * S],
      0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );
  }
  gripGeo.dispose();

  makeStrutBetween(
    'harrow_handle_crossbar',
    [handleBaseX + 0.045 * S, L.crossY + 0.33 * S, handleBaseZ - 0.25 * S],
    [-(handleBaseX + 0.045 * S), L.crossY + 0.33 * S, handleBaseZ - 0.25 * S],
    0.020 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
  );

  // 6. Hero Asymmetric Storytelling Props (Seed Sack + Ballast Stone + Brass Lantern)
  if (L.hasSeedSackAndLantern) {
    const sackX = -0.18 * S;
    const sackZ = (frontRowZ + rearRowZ) * 0.5 - 0.02 * S;
    const rSack = 0.175 * S;
    const sackGeo = makeSmoothBlob(rSack, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.05, seed: 19
    });
    const sackMesh = markNamedPart(makeMesh('harrow_seed_sack', sackGeo, matBurlap));
    sackMesh.position.set(sackX, L.deckY + rSack * 0.72, sackZ);
    sackMesh.rotation.set(0.06, 0.35, -0.08);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const neckGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0.01 * S], [0.040 * S, 0.055 * S], [0.072 * S, 0.105 * S], [0.058 * S, 0.115 * S], [0, 0.095 * S]
    ], 10);
    const sackNeck = makeMesh('harrow_sack_neck', neckGeo, matBurlap);
    sackNeck.position.set(sackX - 0.02 * S, L.deckY + rSack * 1.38, sackZ + 0.01 * S);
    sackNeck.rotation.z = 0.12;
    animGroup.add(sackNeck);
    neckGeo.dispose();

    const ropeTie = makeMesh('harrow_sack_tie', new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14), matLeather);
    ropeTie.rotation.x = Math.PI * 0.5;
    ropeTie.position.set(sackX - 0.02 * S, L.deckY + rSack * 1.56, sackZ + 0.01 * S);
    animGroup.add(ropeTie);

    const seedMoundGeo = makeSmoothBlob(0.062 * S, {
      wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.0, seed: 5
    });
    const seedMound = makeMesh('harrow_seed_mound', seedMoundGeo, matSeed);
    seedMound.position.set(sackX - 0.02 * S, L.deckY + rSack * 1.88, sackZ + 0.01 * S);
    animGroup.add(seedMound);
    seedMoundGeo.dispose();

    // Lashed River Ballast Stone (weighs down harrow tines in soil)
    const stoneX = 0.21 * S;
    const stoneZ = (frontRowZ + rearRowZ) * 0.5 + 0.03 * S;
    const rStone = 0.125 * S;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
    })));
    const stoneMesh = markNamedPart(makeMesh('harrow_ballast_stone', stoneGeo, matStone));
    stoneMesh.position.set(stoneX, L.deckY + rStone * 0.58, stoneZ);
    stoneMesh.rotation.set(0.05, -0.45, 0.08);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();

    const lashStrapGeo = makeTaperedTube([
      [stoneX - 0.14 * S, L.deckY + 0.005 * S, stoneZ],
      [stoneX - 0.09 * S, L.deckY + rStone * 1.16, stoneZ],
      [stoneX + 0.09 * S, L.deckY + rStone * 1.16, stoneZ],
      [stoneX + 0.14 * S, L.deckY + 0.005 * S, stoneZ]
    ], 0.014 * S, 12, 6, { profile: 'strap', aspect: 2.0, capEnds: true });
    animGroup.add(makeMesh('harrow_stone_strap', lashStrapGeo, matLeather));
    lashStrapGeo.dispose();

    // Hanging Brass Farm Lantern on Left Rear Handle Post (Localized Night Accent)
    const hookBaseX = handleBaseX + 0.045 * S;
    const hookBaseY = L.crossY + 0.36 * S;
    const hookBaseZ = handleBaseZ - 0.26 * S;
    const lanternX = hookBaseX + 0.14 * S;
    const lanternTopY = hookBaseY + 0.11 * S;
    const hookGeo = makeTaperedTube([
      [hookBaseX - 0.015 * S, hookBaseY, hookBaseZ],
      [hookBaseX + 0.05 * S, hookBaseY + 0.15 * S, hookBaseZ],
      [lanternX, hookBaseY + 0.16 * S, hookBaseZ],
      [lanternX, lanternTopY, hookBaseZ]
    ], 0.011 * S, 12, 6, { capEnds: true });
    animGroup.add(makeMesh('harrow_lantern_hook', hookGeo, matIron));
    hookGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0.010 * S], [0.048 * S, 0.036 * S], [0.020 * S, 0.064 * S], [0, 0.068 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('harrow_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.055 * S, hookBaseZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0.006 * S], [0.048 * S, 0.062 * S], [0.040 * S, 0.115 * S], [0, 0.120 * S]
    ], 10);
    const lanternGlass = makeMesh('harrow_lantern_glass', lanternGlassGeo, matLanternGlow, false);
    lanternGlass.position.set(lanternX, lanternTopY - 0.172 * S, hookBaseZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0.008 * S], [0.056 * S, 0.026 * S], [0.044 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    const lanternBase = makeMesh('harrow_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternTopY - 0.200 * S, hookBaseZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      const cx = lanternX + Math.cos(ang) * 0.052 * S;
      const cz = hookBaseZ + Math.sin(ang) * 0.052 * S;
      makeStrutBetween(
        `harrow_lantern_bar_${Math.round(ang * 10)}`,
        [cx, lanternTopY - 0.172 * S, cz],
        [cx, lanternTopY - 0.048 * S, cz],
        0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S }
      );
    }
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.hitchZ + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('hitch_point', animGroup, [0, whiffleY + 0.008 * S, L.hitchZ + rRing], [0, 0, 0], {
    accepts: ['reins_anchor', 'tool'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.deckY + 0.016 * S, (frontRowZ + rearRowZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harrow_frame',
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