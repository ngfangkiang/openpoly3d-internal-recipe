// Asset: explosive_crystal_cluster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (with energy_core pivot) | Pivot: bottom-center

export const meta = {
  id: 'explosive_crystal_cluster',
  name: 'Explosive Crystal Cluster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'explosive_trigger', 'customizable_colorway'],
  sceneTags: ['crystal', 'explosive', 'hazard', 'destructible', 'mining', 'cluster', 'volatile'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of volatile crystal spire for sparks, heat haze, or detonation FX',
    top_stack: 'Apex of the primary crystal spire for warning markers or energy arcs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'magma_ruby',
      options: ['magma_ruby', 'plasma_cyan', 'unstable_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clusterHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    shardCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasContainmentCage: {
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
      label: 'Volatile Ruby Cluster',
      values: { colorway: 'magma_ruby', accentColor: '', clusterHeight: 1.12, shardCount: 5, hasContainmentCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Raw Crystal Node',
      values: { colorway: 'unstable_amber', accentColor: '', clusterHeight: 0.85, shardCount: 3, hasContainmentCage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overcharged Mega Cluster',
      values: { colorway: 'magma_ruby', accentColor: '#FF9E2C', clusterHeight: 1.45, shardCount: 7, hasContainmentCage: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Critical Plasma Charge',
      values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', clusterHeight: 1.18, shardCount: 6, hasContainmentCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wild Uncapped Spire',
      values: { colorway: 'plasma_cyan', accentColor: '#FF3B6B', clusterHeight: 1.32, shardCount: 4, hasContainmentCage: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'volatile_powder_keg',
    'mine_detonator_plunger',
    'shattered_crystal_rubble',
    'hazard_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['magma_ruby', 'plasma_cyan', 'unstable_amber'], 'magma_ruby');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clusterHeight = clamp(options.clusterHeight, 0.85, 1.45, 1.12);
  const shardCount = clampInt(options.shardCount, 3, 7, 5);
  const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clusterHeight, shardCount, hasContainmentCage, nightMode, scale: scaleVal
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
    magma_ruby:     { rock: '#434955', rockTrim: '#636B7A', crystal: '#C92A49', core: '#FF3B6B', iron: '#383F48', hazard: '#E5A92A' },
    plasma_cyan:    { rock: '#3B4454', rockTrim: '#59677D', crystal: '#1E88C7', core: '#00E5FF', iron: '#333C4A', hazard: '#D8B442' },
    unstable_amber: { rock: '#4A433D', rockTrim: '#6E6359', crystal: '#D46B1E', core: '#FF9E2C', iron: '#3E3A36', hazard: '#E8B838' }
  };
  const pal = PALETTES[colorway] || PALETTES.magma_ruby;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseH = 0.24 * S;
  const rBase = 0.50 * S;
  const heroH = clusterHeight * S;
  const rHero = 0.175 * S;
  const rCollar = 0.38 * S;
  const collarY = baseH + 0.085 * S;
  const corePivotY = baseH * 0.72;
  const L = strictLayout({
    S, baseH, rBase, heroH, rHero, rCollar, collarY, corePivotY,
    shardCount, hasContainmentCage
  });

  const matRock = makeMat('mat_rock_base', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matRockTrim = makeMat('mat_rock_trim', 'stone_mineral', {
    color: pal.rockTrim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matCrystal = makeMat('mat_crystal_body', 'primary_surface', {
    color: pal.crystal,
    roughness: 0.16,
    metalness: 0.14,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    emissive: pal.crystal,
    emissiveIntensity: nightMode ? 0.20 : 0.06,
    dayEmissive: pal.crystal,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.crystal,
    nightEmissiveIntensity: 0.20
  });
  const matCore = makeMat('mat_crystal_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

  const matIron = makeMat('mat_iron_cage', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHazard = makeMat('mat_hazard_brass', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.28,
    metalness: 0.52,
    hdrMetalness: 0.85
  });

  const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A92A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#23272E';
    for (let sx = -h; sx < w + h; sx += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 16, 0);
      ctx2d.lineTo(sx - 10, h);
      ctx2d.lineTo(sx - 26, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(22, 24, w - 44, h - 48);
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 26, w - 48, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOLATILE', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.magma_ruby;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_rock_base) matByName.mat_rock_base.color.set(p.rock);
    if (matByName.mat_rock_trim) matByName.mat_rock_trim.color.set(p.rockTrim);
    if (matByName.mat_iron_cage) matByName.mat_iron_cage.color.set(p.iron);
    if (matByName.mat_hazard_brass) matByName.mat_hazard_brass.color.set(p.hazard);
    if (matByName.mat_crystal_body) {
      matByName.mat_crystal_body.color.set(p.crystal);
      setDayEmissive(matByName.mat_crystal_body, p.crystal, 0.06);
      setNightEmissive(matByName.mat_crystal_body, p.crystal, 0.20);
    }
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_core, cHex, 0.35);
      setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
    }
  });

  // ---- Primary: Grounded Chiseled Basalt Bedrock Plinth & Flanking Boulders ----
  const polyPts = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.18;
    const rad = L.rBase * (0.90 + 0.14 * Math.sin(i * 2.3 + 0.7));
    polyPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const bedrockGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(polyPts, L.baseH, 0.028 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 1 })
  ), 0.16);
  const bedrockMesh = markNamedPart(makeMesh('cluster_bedrock_base', bedrockGeo, matRock));
  bedrockMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(bedrockMesh);
  bedrockGeo.dispose();

  const rockConfigs = [
    [0.34, 0.11, 0.26, 0.18, 0.65, 1.15, 11],
    [-0.36, 0.12, 0.20, 0.20, 0.72, 1.05, 23],
    [-0.24, 0.13, -0.34, 0.21, 0.78, 1.10, 37],
    [0.29, 0.12, -0.30, 0.19, 0.70, 0.96, 51],
    [0.02, 0.10, -0.40, 0.17, 0.62, 1.20, 67]
  ];
  for (const [idx, [rx, ry, rz, rad, sy, sx, rSeed]] of rockConfigs.entries()) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(rad * S, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: 0.95, seed: rSeed })
    ), 0.18);
    const rMesh = makeMesh(`cluster_rock_${idx + 1}`, rGeo, idx % 2 === 0 ? matRock : matRockTrim);
    rMesh.position.set(rx * S, Math.max(ry * S, rad * sy * S * 0.85), rz * S);
    rMesh.rotation.set((rand() - 0.5) * 0.12, idx * 1.15, (rand() - 0.5) * 0.12);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  const gravelConfigs = [
    [0.44, 0.045, 0.10, 0.068, 71],
    [-0.43, 0.042, -0.14, 0.062, 83],
    [0.14, 0.046, 0.43, 0.065, 97]
  ];
  for (const [idx, [gx, gy, gz, gRad, gSeed]] of gravelConfigs.entries()) {
    const gGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(gRad * S, { wSeg: 6, hSeg: 4, amp: 0.22, freq: 2.4, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: gSeed })
    ), 0.16);
    const gMesh = makeMesh(`cluster_gravel_${idx + 1}`, gGeo, matRockTrim);
    gMesh.position.set(gx * S, gy * S, gz * S);
    gMesh.rotation.y = idx * 1.8;
    animGroup.add(gMesh);
    gGeo.dispose();
  }

  // ---- Primary: Hero Volatile Crystal Spire + Energy Core Pivot ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const heroGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeLatheProfile([
      [0, 0],
      [L.rHero * 0.88, 0],
      [L.rHero * 1.04, L.heroH * 0.34],
      [L.rHero * 0.96, L.heroH * 0.72],
      [L.rHero * 0.62, L.heroH * 0.84],
      [0, L.heroH]
    ], 6)
  ), 0.24);
  const heroMesh = markNamedPart(makeMesh('crystal_hero_spire', heroGeo, matCrystal));
  heroMesh.rotation.set(0.05, 0.26, -0.06);
  corePivot.add(heroMesh);
  heroGeo.dispose();

  for (const [vIdx, fracY, rScale, tiltZ] of [[1, 0.32, 1.07, 0.08], [2, 0.58, 1.04, -0.09]]) {
    const vRad = L.rHero * rScale;
    const vH = 0.038 * S;
    const veinGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeLatheProfile([
        [0, -vH * 0.5],
        [vRad, -vH * 0.5],
        [vRad * 1.05, 0],
        [vRad, vH * 0.5],
        [0, vH * 0.5]
      ], 6)
    ), 0.20);
    const veinMesh = makeMesh(`crystal_hero_vein_${vIdx}`, veinGeo, matCore, false);
    veinMesh.position.set(0, L.heroH * fracY, 0);
    veinMesh.rotation.set(0.05, 0.26, -0.06 + tiltZ);
    corePivot.add(veinMesh);
    veinGeo.dispose();
  }

  const apexH = L.heroH * 0.16;
  const apexGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeLatheProfile([
      [0, 0],
      [L.rHero * 0.65, 0],
      [0, apexH]
    ], 6)
  ), 0.22);
  const apexMesh = makeMesh('crystal_hero_apex', apexGeo, matCore, false);
  apexMesh.position.set(Math.sin(-0.06) * (-L.heroH * 0.83), L.heroH * 0.835, Math.sin(0.05) * (L.heroH * 0.83));
  apexMesh.rotation.set(0.05, 0.26, -0.06);
  corePivot.add(apexMesh);
  apexGeo.dispose();

  // ---- Secondary: Radial Array of Angled Explosive Shards (Structure Knob) ----
  const shardAngles = [0.42, 1.38, 2.48, 3.55, 4.62, 5.45, 0.92];
  const shardHeightFracs = [0.68, 0.58, 0.64, 0.52, 0.60, 0.48, 0.44];
  const shardTilts = [0.34, 0.42, 0.30, 0.46, 0.36, 0.50, 0.44];

  for (let i = 0; i < L.shardCount; i++) {
    const ang = shardAngles[i % shardAngles.length];
    const sH = L.heroH * shardHeightFracs[i % shardHeightFracs.length];
    const rShard = L.rHero * (0.54 + (i % 3) * 0.08);
    const radialDist = (0.16 + (i % 2) * 0.05) * S;
    const tilt = shardTilts[i % shardTilts.length];

    const sGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeLatheProfile([
        [0, 0],
        [rShard * 0.84, 0],
        [rShard * 1.02, sH * 0.68],
        [rShard * 0.60, sH * 0.82],
        [0, sH]
      ], 6)
    ), 0.22);
    const shardMesh = makeMesh(`crystal_shard_${i + 1}`, sGeo, matCrystal);
    const sx = Math.cos(ang) * radialDist;
    const sz = Math.sin(ang) * radialDist;
    shardMesh.position.set(sx, L.baseH * 0.58, sz);
    shardMesh.rotation.order = 'YXZ';
    shardMesh.rotation.set(tilt, Math.atan2(sx, sz), 0);
    animGroup.add(shardMesh);
    sGeo.dispose();

    if (i < 3) {
      const svGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeLatheProfile([
          [0, -0.015 * S],
          [rShard * 1.06, -0.015 * S],
          [rShard * 1.06, 0.015 * S],
          [0, 0.015 * S]
        ], 6)
      ), 0.18);
      const svMesh = makeMesh(`crystal_shard_vein_${i + 1}`, svGeo, matCore, false);
      const midDist = sH * 0.48;
      const dirX = Math.sin(tilt) * Math.sin(Math.atan2(sx, sz));
      const dirY = Math.cos(tilt);
      const dirZ = Math.sin(tilt) * Math.cos(Math.atan2(sx, sz));
      svMesh.position.set(sx + dirX * midDist, L.baseH * 0.58 + dirY * midDist, sz + dirZ * midDist);
      svMesh.rotation.order = 'YXZ';
      svMesh.rotation.set(tilt, Math.atan2(sx, sz), 0);
      animGroup.add(svMesh);
      svGeo.dispose();
    }
  }

  // ---- Tertiary: Grounded Crystal Nubs for Floor-Level Detail ----
  const nubConfigs = [
    [-0.18, 0.28, 0.24, 0.055, 0.40],
    [0.24, 0.24, 0.20, 0.048, 0.45],
    [-0.08, -0.32, 0.22, 0.052, 0.38]
  ];
  for (const [idx, [nx, nz, nH, rNub, nTilt]] of nubConfigs.entries()) {
    const nubGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeLatheProfile([
        [0, 0],
        [rNub * S, 0],
        [rNub * 0.85 * S, nH * 0.65 * S],
        [0, nH * S]
      ], 6)
    ), 0.20);
    const nubMesh = makeMesh(`crystal_nub_${idx + 1}`, nubGeo, matCrystal);
    nubMesh.position.set(nx * S, L.baseH * 0.55, nz * S);
    nubMesh.rotation.order = 'YXZ';
    nubMesh.rotation.set(nTilt, Math.atan2(nx, nz), 0);
    animGroup.add(nubMesh);
    nubGeo.dispose();
  }

  // ---- Optional Structure: Industrial Containment Collar, Hazard Placard, Side Detonator & Rear Canister ----
  if (L.hasContainmentCage) {
    const strapPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      strapPts.push([Math.cos(a) * L.rCollar, L.collarY, Math.sin(a) * L.rCollar]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 24, 8, {
      profile: 'strap', aspect: 2.0, closed: true, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('cage_tension_strap', strapGeo, matIron));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.075 * S, 0.012 * S, 1, 2.8));
    const boltGeo = new THREE.SphereGeometry(0.013 * S, 6, 6);
    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ca) * L.rCollar;
      const cz = Math.sin(ca) * L.rCollar;
      const clampMesh = makeMesh(`cage_clamp_${c + 1}`, clampGeo, matIron);
      clampMesh.position.set(cx, L.collarY - 0.02 * S, cz);
      clampMesh.rotation.y = Math.atan2(cx, cz);
      animGroup.add(clampMesh);

      const bolt = makeMesh(`cage_clamp_bolt_${c + 1}`, boltGeo, matHazard);
      bolt.position.set(Math.cos(ca) * (L.rCollar + 0.036 * S), L.collarY + 0.015 * S, Math.sin(ca) * (L.rCollar + 0.036 * S));
      animGroup.add(bolt);

      makeStrutBetween(
        `cage_anchor_leg_${c + 1}`,
        [cx, L.collarY - 0.05 * S, cz],
        [Math.cos(ca) * (L.rCollar + 0.06 * S), L.baseH * 0.35, Math.sin(ca) * (L.rCollar + 0.06 * S)],
        [0.018 * S, 0.022 * S],
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // Front (+Z) Hazard Warning Placard + Stencil Decal
    const placardZ = L.rCollar + 0.062 * S;
    const placardY = L.collarY + 0.015 * S;
    const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.024 * S, 0.008 * S, 1, 2.8));
    const placardMesh = markNamedPart(makeMesh('hazard_placard', placardGeo, matHazard));
    placardMesh.position.set(0, placardY, placardZ);
    animGroup.add(placardMesh);
    placardGeo.dispose();

    for (const [bIdx, bx] of [[1, -0.09 * S], [2, 0.09 * S]]) {
      makeStrutBetween(
        `placard_bracket_${bIdx}`,
        [bx, placardY, placardZ - 0.008 * S],
        [bx, L.collarY, L.rCollar - 0.01 * S],
        0.012 * S,
        matIron,
        { embed: 0.015 * S, parent: animGroup }
      );
    }

    mountSurfaceDecal('hazard_placard_decal', placardMesh, matCautionDecal, [0.24 * S, 0.105 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Hero Accent: Side Remote Detonator Box (+X/+Z) + Conduit Wire
    const detX = L.rCollar + 0.06 * S;
    const detY = L.baseH + 0.11 * S;
    const detZ = 0.14 * S;
    const detGeo = makeRecessedPanel(0.14 * S, 0.18 * S, 0.09 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
    const detMesh = markNamedPart(makeMesh('detonator_box', detGeo, matIron));
    detMesh.position.set(detX, detY, detZ);
    detMesh.rotation.y = 0.42;
    animGroup.add(detMesh);
    detGeo.dispose();

    makeStrutBetween(
      'detonator_mount_post',
      [detX - 0.02 * S, detY - 0.06 * S, detZ],
      [detX - 0.06 * S, L.baseH * 0.45, detZ - 0.02 * S],
      0.020 * S,
      matIron,
      { embed: 0.02 * S, parent: animGroup }
    );

    const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const ledMesh = makeMesh('detonator_armed_led', ledGeo, matCore, false);
    ledMesh.position.set(detX + 0.016 * S, detY + 0.025 * S, detZ + 0.036 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    makeStrutBetween(
      'detonator_antenna',
      [detX + 0.03 * S, detY + 0.08 * S, detZ - 0.01 * S],
      [detX + 0.05 * S, detY + 0.25 * S, detZ - 0.02 * S],
      [0.008 * S, 0.004 * S],
      matHazard,
      { embed: 0.015 * S, parent: animGroup }
    );

    const wireGeo = makeTaperedTube([
      [detX - 0.03 * S, detY + 0.04 * S, detZ - 0.01 * S],
      [L.rCollar * 0.72, L.collarY + 0.14 * S, 0.08 * S],
      [L.rHero * 0.75, L.corePivotY + L.heroH * 0.32, 0.02 * S]
    ], 0.010 * S, 12, 6);
    const wireMesh = makeMesh('detonator_conduit_wire', wireGeo, matHazard);
    animGroup.add(wireMesh);
    wireGeo.dispose();

    // Back-3/4 Detail (-Z): Rear Stabilizer Pressure Canister & Valve Wheel
    const canZ = -(L.rCollar + 0.055 * S);
    const canH = 0.22 * S;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.056 * S, canH * 0.15],
      [0.056 * S, canH * 0.85],
      [0.042 * S, canH],
      [0, canH]
    ], 10));
    const canMesh = markNamedPart(makeMesh('rear_pressure_canister', canGeo, matHazard));
    canMesh.position.set(-0.08 * S, L.baseH * 0.75, canZ);
    animGroup.add(canMesh);
    canGeo.dispose();

    const valveGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 6, 12);
    const valveMesh = makeMesh('rear_canister_valve', valveGeo, matIron);
    valveMesh.position.set(-0.08 * S, L.baseH * 0.75 + canH + 0.022 * S, canZ);
    valveMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(valveMesh);
    valveGeo.dispose();

    makeStrutBetween(
      'rear_canister_stem',
      [-0.08 * S, L.baseH * 0.75 + canH - 0.01 * S, canZ],
      [-0.08 * S, L.baseH * 0.75 + canH + 0.024 * S, canZ],
      0.010 * S,
      matIron,
      { embed: 0.008 * S, parent: animGroup }
    );
    makeStrutBetween(
      'rear_canister_brace',
      [-0.08 * S, L.collarY, canZ + 0.03 * S],
      [-0.08 * S, L.collarY, -(L.rCollar - 0.02 * S)],
      0.015 * S,
      matIron,
      { embed: 0.015 * S, parent: animGroup }
    );
  }

  addSocket('vfx_emitter', corePivot, [0, L.heroH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', corePivot, [0, L.heroH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_crystal_cluster',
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