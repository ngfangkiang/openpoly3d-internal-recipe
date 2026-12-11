// Asset: spinning_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional artisan Saxony spinning wheel with spoked rotary drive wheel, flyer/bobbin spindle, rocking treadle, distaff wool roving, and workshop lantern.

export const meta = {
  id: 'spinning_wheel',
  name: 'Artisan Spinning Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'workshop', 'spinning_wheel', 'wool', 'yarn', 'medieval', 'cozy', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    spindle_mount: 'Front brass orifice of the flyer spindle for yarn feed or arcane thread VFX',
    wool_basket_slot: 'Floor space beside the left bench leg for a wool basket or dye pot',
    top_stack: 'Bench top center for placing shears, spare bobbins, or small crafting tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'nordic_birch', 'arcane_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    spokeCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasDistaffAndBasket: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Atelier',
      values: { colorway: 'warm_walnut', accentColor: '', wheelRadius: 0.36, spokeCount: 8, hasDistaffAndBasket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Wheel',
      values: { colorway: 'nordic_birch', accentColor: '', wheelRadius: 0.28, spokeCount: 6, hasDistaffAndBasket: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Guild Loom',
      values: { colorway: 'warm_walnut', accentColor: '#C93B4B', wheelRadius: 0.44, spokeCount: 12, hasDistaffAndBasket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Weaver Night',
      values: { colorway: 'arcane_ebony', accentColor: '#00E5FF', wheelRadius: 0.38, spokeCount: 10, hasDistaffAndBasket: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Spinner',
      values: { colorway: 'nordic_birch', accentColor: '#3B8C5A', wheelRadius: 0.40, spokeCount: 10, hasDistaffAndBasket: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_weaving_loom',
    'tailor_dye_vat',
    'woven_wool_basket',
    'artisan_workbench_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'nordic_birch', 'arcane_ebony'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.28, 0.44, 0.36);
  const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
  const hasDistaffAndBasket = options.hasDistaffAndBasket !== undefined ? Boolean(options.hasDistaffAndBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasDistaffAndBasket, nightMode, scale: scaleVal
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
    warm_walnut:  { wood: '#8E5B34', woodDark: '#5E3A1E', brass: '#D4A24C', iron: '#3A414A', leather: '#5A3820', yarn: '#C93B4B', yarnAlt: '#2F6FD6', wool: '#FFF6E5', wicker: '#B68952', glow: '#FF9E2C' },
    nordic_birch: { wood: '#C8A274', woodDark: '#8C673E', brass: '#CFA052', iron: '#4A525E', leather: '#6B462B', yarn: '#3B8C5A', yarnAlt: '#D97B38', wool: '#FAF3E6', wicker: '#C49A62', glow: '#FFAA3B' },
    arcane_ebony: { wood: '#433B4A', woodDark: '#2A2430', brass: '#D6B05C', iron: '#2C323B', leather: '#3B2D3E', yarn: '#6B4BD6', yarnAlt: '#00B8D4', wool: '#EDE8F5', wicker: '#6D5B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const yarnHex = resolveHex(accentColor, pal.yarn);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const benchLen = (0.74 + (wheelRadius - 0.36) * 0.9) * S;
  const benchW = 0.24 * S;
  const benchThick = 0.054 * S;
  const benchY = 0.42 * S;
  const benchTopY = benchY + benchThick * 0.5;
  const benchBotY = benchY - benchThick * 0.5;
  const legTopX = benchLen * 0.36;
  const legTopZ = benchW * 0.34;
  const legFootX = benchLen * 0.43;
  const legFootZ = benchW * 0.62;
  const wheelX = benchLen * 0.28;
  const wheelY = benchTopY + rWheel + 0.068 * S;
  const postSpreadZ = 0.068 * S;
  const flyerX = -benchLen * 0.28;
  const flyerY = benchTopY + 0.24 * S;
  const rWhorl = 0.048 * S;
  const whorlZ = -0.056 * S;
  const treadleY = 0.095 * S;
  const treadleZ = legFootZ * 0.82;
  const basketX = -legFootX - 0.16 * S;
  const basketZ = legFootZ + 0.06 * S;
  const rBasket = 0.125 * S;

  const L = strictLayout({
    S, rWheel, benchLen, benchW, benchThick, benchY, benchTopY, benchBotY,
    legTopX, legTopZ, legFootX, legFootZ,
    wheelX, wheelY, postSpreadZ,
    flyerX, flyerY, rWhorl, whorlZ,
    treadleY, treadleZ,
    basketX, basketZ, rBasket,
    spokeCount, hasDistaffAndBasket
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matLeather = makeMat('mat_wheel_leather', 'cloth_accent', { color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
  const matYarn = makeMat('mat_wheel_yarn', 'cloth_accent', { color: yarnHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matYarnAlt = makeMat('mat_wheel_yarn_alt', 'cloth_accent', { color: pal.yarnAlt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matWool = makeMat('mat_wheel_wool', 'cloth_accent', { color: pal.wool, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
  const matWicker = makeMat('mat_wheel_wicker', 'wood_natural', { color: pal.wicker, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const yHex = rHex(applied.accentColor, p.yarn);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_leather) matByName.mat_wheel_leather.color.set(p.leather);
    if (matByName.mat_wheel_yarn) matByName.mat_wheel_yarn.color.set(yHex);
    if (matByName.mat_wheel_yarn_alt) matByName.mat_wheel_yarn_alt.color.set(p.yarnAlt);
    if (matByName.mat_wheel_wool) matByName.mat_wheel_wool.color.set(p.wool);
    if (matByName.mat_wheel_wicker) matByName.mat_wheel_wicker.color.set(p.wicker);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
  });

  const segLathe = lodSeg(18, 12);
  const segSmall = lodSeg(12, 8);

  // 1. Primary Bench & Splayed Turned Legs
  const benchGeo = makeRoundedBox(L.benchLen, L.benchThick, L.benchW, 0.014 * S, 2, smooth);
  const benchMesh = markNamedPart(makeMesh('wheel_bench', benchGeo, matWood));
  benchMesh.position.set(0, L.benchY, 0);
  animGroup.add(benchMesh);
  benchGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchLen * 0.88, 0.022 * S, L.benchW + 0.014 * S, 0.006 * S, 1, 2.8));
  const apronMesh = makeMesh('bench_edge_trim', apronGeo, matWoodDark);
  apronMesh.position.set(0, L.benchBotY + 0.008 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C26E';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD LOOM', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('bench_front_plaque', benchMesh, matPlaque, [0.18 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const footPadGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.027 * S, 0.012 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], segSmall);
  const legRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * L.legFootX;
      const fz = sz * L.legFootZ;
      const tx = sx * L.legTopX;
      const tz = sz * L.legTopZ;

      const footPad = makeMesh(`leg_ferrule_${tag}`, footPadGeo, matBrass);
      footPad.position.set(fx, 0, fz);
      animGroup.add(footPad);

      makeStrutBetween(`bench_leg_${tag}`, [fx, 0.020 * S, fz], [tx, L.benchY - 0.005 * S, tz], [0.018 * S, 0.025 * S], matWoodDark, {
        embed: 0.012 * S, radialSeg: 10, parent: animGroup
      });

      const midX = (fx + tx) * 0.5;
      const midY = (0.020 * S + L.benchY) * 0.52;
      const midZ = (fz + tz) * 0.5;
      const ring = makeMesh(`leg_collar_${tag}`, legRingGeo, matBrass);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(midX, midY, midZ);
      animGroup.add(ring);
    }
  }
  footPadGeo.dispose();
  legRingGeo.dispose();

  // Cross stretchers between left and right leg pairs
  for (const sx of [-1, 1]) {
    const tFrac = L.treadleY / L.benchY;
    const sxPos = sx * (L.legFootX + (L.legTopX - L.legFootX) * tFrac);
    const szSpan = L.legFootZ + (L.legTopZ - L.legFootZ) * tFrac;
    makeStrutBetween(`side_stretcher_${sx > 0 ? 'r' : 'l'}`, [sxPos, L.treadleY + 0.04 * S, -szSpan], [sxPos, L.treadleY + 0.04 * S, szSpan], 0.013 * S, matWoodDark, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // Treadle axle bar between front legs
  const tFracFront = L.treadleY / L.benchY;
  const frontLegXAtTreadle = L.legFootX + (L.legTopX - L.legFootX) * tFracFront;
  const frontLegZAtTreadle = L.legFootZ + (L.legTopZ - L.legFootZ) * tFracFront;
  makeStrutBetween('treadle_axle_bar', [-frontLegXAtTreadle, L.treadleY, frontLegZAtTreadle], [frontLegXAtTreadle, L.treadleY, frontLegZAtTreadle], 0.012 * S, matIron, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });

  // 2. Rocking Foot Treadle Pivot
  const treadlePivot = markNamedPart(mountPivotAtLocal('treadle_pivot', animGroup, [0.05 * S, L.treadleY, frontLegZAtTreadle], {
    role: 'treadle_rocker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 12] }
  }));

  const treadleGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.24 * S, 0.008 * S, 1, 2.4);
  const treadleBoard = markNamedPart(makeMesh('treadle_board', treadleGeo, matWood));
  treadleBoard.position.set(0, 0.014 * S, 0.04 * S);
  treadlePivot.add(treadleBoard);
  treadleGeo.dispose();

  const treadleRibGeo = makeRoundedBox(0.11 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`treadle_grip_${i + 1}`, treadleRibGeo, matWoodDark);
    rib.position.set(0, 0.028 * S, (0.01 + i * 0.055) * S);
    treadlePivot.add(rib);
  }
  treadleRibGeo.dispose();

  const strapGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`treadle_strap_${sx > 0 ? 'r' : 'l'}`, strapGeo, matLeather);
    strap.position.set(sx * 0.052 * S, 0.004 * S, 0);
    treadlePivot.add(strap);
  }
  strapGeo.dispose();

  // Footman connecting rod bridging treadle front-right to wheel crank bearing
  makeStrutBetween('footman_rod',
    [0.05 * S + 0.058 * S, L.treadleY + 0.018 * S, frontLegZAtTreadle + 0.095 * S],
    [L.wheelX, L.wheelY - 0.042 * S, L.postSpreadZ + 0.022 * S],
    [0.008 * S, 0.009 * S], matWoodDark,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Wheel Support Posts & Axle Bearings
  const postH = (L.wheelY - L.benchTopY) + 0.06 * S;
  const postGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S],
    [0.019 * S, 0.055 * S], [0.024 * S, postH * 0.45],
    [0.017 * S, postH * 0.78], [0.025 * S, postH * 0.88],
    [0.022 * S, postH], [0.010 * S, postH + 0.026 * S],
    [0.016 * S, postH + 0.042 * S], [0, postH + 0.056 * S]
  ], segSmall);

  const bearingGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.024 * S, 12);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const post = markNamedPart(makeMesh(`wheel_post_${tag}`, postGeo, matWood));
    post.position.set(L.wheelX, L.benchTopY - 0.012 * S, sz * L.postSpreadZ);
    animGroup.add(post);

    const bearing = makeMesh(`wheel_bearing_${tag}`, bearingGeo, matBrass);
    bearing.rotation.x = Math.PI / 2;
    bearing.position.set(L.wheelX, L.wheelY, sz * L.postSpreadZ);
    animGroup.add(bearing);

    makeStrutBetween(`wheel_post_brace_${tag}`,
      [L.wheelX - 0.12 * S, L.benchTopY - 0.008 * S, sz * L.postSpreadZ],
      [L.wheelX, L.benchTopY + postH * 0.42, sz * L.postSpreadZ],
      0.010 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  bearingGeo.dispose();

  makeStrutBetween('wheel_main_axle',
    [L.wheelX, L.wheelY, -L.postSpreadZ - 0.026 * S],
    [L.wheelX, L.wheelY, L.postSpreadZ + 0.032 * S],
    0.011 * S, matIron, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
  );

  // 4. Main Spoked Drive Wheel (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, 0], {
    role: 'main_drive_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.042 * S], [0.030 * S, -0.042 * S], [0.044 * S, -0.026 * S],
    [0.050 * S, 0], [0.044 * S, 0.026 * S], [0.030 * S, 0.042 * S], [0, 0.042 * S]
  ], segLathe);
  const hubMesh = markNamedPart(makeMesh('wheel_hub', hubGeo, matWoodDark));
  hubMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = new THREE.TorusGeometry(0.034 * S, 0.006 * S, 8, 16);
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`wheel_hub_ring_${sz > 0 ? 'f' : 'b'}`, hubCapGeo, matBrass);
    cap.position.set(0, 0, sz * 0.034 * S);
    rotorPivot.add(cap);
  }
  hubCapGeo.dispose();

  // Grooved outer rim built via closed lathe profile rotated onto XY plane
  const rimInner = L.rWheel - 0.044 * S;
  const rimGroove = L.rWheel - 0.011 * S;
  const rimHalfT = 0.023 * S;
  const rimGeo = makeLatheProfile([
    [rimInner, -rimHalfT * 0.72],
    [rimInner + 0.008 * S, -rimHalfT],
    [L.rWheel - 0.005 * S, -rimHalfT],
    [L.rWheel, -rimHalfT * 0.72],
    [rimGroove, 0],
    [L.rWheel, rimHalfT * 0.72],
    [L.rWheel - 0.005 * S, rimHalfT],
    [rimInner + 0.008 * S, rimHalfT],
    [rimInner, rimHalfT * 0.72],
    [rimInner, -rimHalfT * 0.72]
  ], lodSeg(32, 20));
  const rimMesh = markNamedPart(makeMesh('wheel_rim', rimGeo, matWood));
  rimMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  const inlayGeo = new THREE.TorusGeometry(L.rWheel - 0.022 * S, 0.0045 * S, 6, lodSeg(28, 18));
  for (const sz of [-1, 1]) {
    const inlay = makeMesh(`wheel_rim_inlay_${sz > 0 ? 'f' : 'b'}`, inlayGeo, matBrass);
    inlay.position.set(0, 0, sz * (rimHalfT + 0.002 * S));
    rotorPivot.add(inlay);
  }
  inlayGeo.dispose();

  const spokeLen = rimInner - 0.030 * S;
  const spokeGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.014 * S, spokeLen * 0.16],
    [0.009 * S, spokeLen * 0.36], [0.015 * S, spokeLen * 0.56],
    [0.009 * S, spokeLen * 0.80], [0.012 * S, spokeLen], [0, spokeLen]
  ], segSmall);
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matWoodDark);
    spoke.rotation.z = ang - Math.PI / 2;
    spoke.position.set(Math.cos(ang) * 0.032 * S, Math.sin(ang) * 0.032 * S, 0);
    rotorPivot.add(spoke);

    const studR = L.rWheel - 0.022 * S;
    const stud = makeMesh(`wheel_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * studR, Math.sin(ang) * studR, rimHalfT + 0.004 * S);
    rotorPivot.add(stud);
  }
  spokeGeo.dispose();
  studGeo.dispose();

  // 5. Mother-of-All, Tension Screw, Maidens & Flyer/Bobbin (gear_pivot)
  const motherY = L.benchTopY + 0.078 * S;
  makeStrutBetween('mother_riser', [L.flyerX, L.benchTopY - 0.01 * S, 0], [L.flyerX, motherY, 0], 0.024 * S, matWoodDark, {
    embed: 0.01 * S, radialSeg: 10, parent: animGroup
  });

  const motherGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.25 * S, 0.010 * S, 1, 2.5);
  const motherMesh = markNamedPart(makeMesh('mother_of_all', motherGeo, matWood));
  motherMesh.position.set(L.flyerX, motherY, 0);
  animGroup.add(motherMesh);
  motherGeo.dispose();

  // Tension screw knob on left end of bench
  const screwGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.045 * S],
    [0.032 * S, 0.056 * S], [0.034 * S, 0.082 * S],
    [0.020 * S, 0.098 * S], [0, 0.104 * S]
  ], segSmall);
  const tensionScrew = markNamedPart(makeMesh('tension_screw_knob', screwGeo, matWoodDark));
  tensionScrew.rotation.z = Math.PI / 2;
  tensionScrew.position.set(-L.benchLen * 0.5 + 0.01 * S, L.benchY, 0);
  animGroup.add(tensionScrew);
  screwGeo.dispose();

  const maidenSpreadZ = 0.096 * S;
  const maidenH = (L.flyerY - motherY) + 0.025 * S;
  const maidenGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.014 * S, maidenH * 0.4],
    [0.018 * S, maidenH * 0.72], [0.015 * S, maidenH],
    [0.008 * S, maidenH + 0.018 * S], [0, maidenH + 0.026 * S]
  ], segSmall);
  const leatherBearingGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.018 * S, 0.005 * S, 1, 2.5);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const maiden = markNamedPart(makeMesh(`maiden_post_${tag}`, maidenGeo, matWood));
    maiden.position.set(L.flyerX, motherY + 0.01 * S, sz * maidenSpreadZ);
    animGroup.add(maiden);

    const lBear = makeMesh(`maiden_bearing_${tag}`, leatherBearingGeo, matLeather);
    lBear.position.set(L.flyerX, L.flyerY, sz * maidenSpreadZ);
    animGroup.add(lBear);
  }
  maidenGeo.dispose();
  leatherBearingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.flyerX, L.flyerY, 0], {
    role: 'flyer_bobbin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 96, spinAxis: 'z' }
  }));

  makeStrutBetween('spindle_shaft', [0, 0, -maidenSpreadZ - 0.018 * S], [0, 0, maidenSpreadZ + 0.028 * S], 0.007 * S, matIron, {
    embed: 0.004 * S, radialSeg: 8, parent: gearPivot
  });

  const orificeGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 12);
  const orificeMesh = makeMesh('spindle_orifice', orificeGeo, matBrass);
  orificeMesh.position.set(0, 0, maidenSpreadZ + 0.028 * S);
  gearPivot.add(orificeMesh);
  orificeGeo.dispose();

  // Grooved wooden whorl pulley
  const whorlGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWhorl, -0.014 * S], [L.rWhorl - 0.010 * S, 0],
    [L.rWhorl, 0.014 * S], [0, 0.014 * S]
  ], segLathe);
  const whorlMesh = markNamedPart(makeMesh('flyer_whorl', whorlGeo, matWoodDark));
  whorlMesh.rotation.x = Math.PI / 2;
  whorlMesh.position.set(0, 0, L.whorlZ);
  gearPivot.add(whorlMesh);
  whorlGeo.dispose();

  // Bobbin flanges + wound yarn core
  const bobbinFlangeGeo = makeLatheProfile([
    [0, -0.006 * S], [0.036 * S, -0.006 * S], [0.038 * S, 0], [0.036 * S, 0.006 * S], [0, 0.006 * S]
  ], segLathe);
  for (const [tag, bz] of [['b', -0.034 * S], ['f', 0.056 * S]]) {
    const fl = makeMesh(`bobbin_flange_${tag}`, bobbinFlangeGeo, matWood);
    fl.rotation.x = Math.PI / 2;
    fl.position.set(0, 0, bz);
    gearPivot.add(fl);
  }
  bobbinFlangeGeo.dispose();

  const yarnCoreGeo = makeLatheProfile([
    [0, -0.032 * S], [0.024 * S, -0.032 * S], [0.032 * S, -0.010 * S],
    [0.035 * S, 0.012 * S], [0.031 * S, 0.035 * S], [0.024 * S, 0.054 * S], [0, 0.054 * S]
  ], segLathe);
  const yarnCore = markNamedPart(makeMesh('bobbin_yarn_core', yarnCoreGeo, matYarn));
  yarnCore.rotation.x = Math.PI / 2;
  gearPivot.add(yarnCore);
  yarnCoreGeo.dispose();

  // U-shaped flyer arms + brass hooks
  const hookGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  for (const sy of [-1, 1]) {
    const armPts = [
      [0, sy * 0.012 * S, 0.072 * S],
      [0, sy * 0.048 * S, 0.068 * S],
      [0, sy * 0.062 * S, 0.042 * S],
      [0, sy * 0.062 * S, -0.036 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.008 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8);
    const arm = makeMesh(`flyer_arm_${sy > 0 ? 'top' : 'bot'}`, armGeo, matWoodDark);
    gearPivot.add(arm);
    armGeo.dispose();

    for (let h = 0; h < 3; h++) {
      const hook = makeMesh(`flyer_hook_${sy > 0 ? 't' : 'b'}_${h + 1}`, hookGeo, matBrass);
      hook.position.set(0, sy * 0.054 * S, (-0.020 + h * 0.028) * S);
      gearPivot.add(hook);
    }
  }
  hookGeo.dispose();

  // 6. Analytical Tangent Drive Band connecting Main Wheel Rim to Whorl Pulley
  const dx = L.flyerX - L.wheelX;
  const dy = L.flyerY - L.wheelY;
  const dist = Math.hypot(dx, dy);
  const baseAng = Math.atan2(dy, dx);
  const rBeltWheel = L.rWheel - 0.010 * S;
  const rBeltWhorl = L.rWhorl - 0.006 * S;
  const cosAlpha = clamp((rBeltWheel - rBeltWhorl) / Math.max(dist, 0.01), -0.95, 0.95, 0.5);
  const alpha = Math.acos(cosAlpha);

  for (const [idx, sgn] of [[1, 1], [2, -1]]) {
    const ang = baseAng + sgn * alpha;
    const wx = L.wheelX + Math.cos(ang) * rBeltWheel;
    const wy = L.wheelY + Math.sin(ang) * rBeltWheel;
    const fx = L.flyerX + Math.cos(ang) * rBeltWhorl;
    const fy = L.flyerY + Math.sin(ang) * rBeltWhorl;
    const beltGeo = makeTaperedTube(
      [[wx, wy, 0], [(wx + fx) * 0.5, (wy + fy) * 0.5, L.whorlZ * 0.5], [fx, fy, L.whorlZ]],
      0.0045 * S, 8, 6
    );
    const belt = makeMesh(`drive_band_${idx}`, beltGeo, matLeather);
    animGroup.add(belt);
    beltGeo.dispose();
  }

  // 7. Workshop Brass Lantern (Localized Day/Night Emissive Focal Affordance)
  const lanternX = L.wheelX + L.rWheel * 0.42 + 0.10 * S;
  const lanternTopY = L.wheelY + L.rWheel * 0.62;
  const lanternZ = -L.postSpreadZ - 0.05 * S;
  const hookPts = [
    [L.wheelX, L.wheelY + 0.02 * S, -L.postSpreadZ],
    [L.wheelX + 0.06 * S, lanternTopY + 0.04 * S, lanternZ * 0.6],
    [lanternX - 0.03 * S, lanternTopY + 0.06 * S, lanternZ],
    [lanternX, lanternTopY + 0.015 * S, lanternZ]
  ];
  const hookGeo2 = makeTaperedTube(hookPts, [0.009 * S, 0.007 * S, 0.006 * S, 0.005 * S], 14, 8);
  const lanternArm = markNamedPart(makeMesh('lantern_bracket', hookGeo2, matIron));
  animGroup.add(lanternArm);
  hookGeo2.dispose();

  const lanternY = lanternTopY - 0.075 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.045 * S], [0.054 * S, 0.045 * S], [0.042 * S, 0.068 * S],
    [0.016 * S, 0.088 * S], [0, 0.095 * S]
  ], 8);
  const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.058 * S], [0.034 * S, -0.058 * S], [0.048 * S, -0.042 * S], [0, -0.042 * S]
  ], 8);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.038 * S, 0.034 * S, 0.088 * S, 8);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY + 0.002 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
  const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(lanternX, lanternY - 0.002 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rx = lanternX + Math.cos(a) * 0.044 * S;
    const rz = lanternZ + Math.sin(a) * 0.044 * S;
    makeStrutBetween(`lantern_rib_${r + 1}`, [rx, lanternY - 0.046 * S, rz], [rx, lanternY + 0.048 * S, rz], 0.0038 * S, matIron, {
      embed: 0.004 * S, radialSeg: 6, parent: animGroup
    });
  }

  // 8. Optional Distaff with Wool Roving & Woven Yarn Basket
  let basketMesh = null;
  if (L.hasDistaffAndBasket) {
    const distaffX = -L.benchLen * 0.37;
    const distaffZ = -L.benchW * 0.30;
    const distaffTopY = L.wheelY + L.rWheel * 0.56;
    const distaffPts = [
      [distaffX, L.benchTopY - 0.015 * S, distaffZ],
      [distaffX - 0.04 * S, L.benchTopY + 0.28 * S, distaffZ - 0.02 * S],
      [distaffX - 0.02 * S, distaffTopY - 0.16 * S, distaffZ + 0.02 * S],
      [distaffX + 0.03 * S, distaffTopY, distaffZ + 0.05 * S]
    ];
    const distaffGeo = makeTaperedTube(distaffPts, [0.017 * S, 0.013 * S, 0.012 * S, 0.009 * S], 14, 10);
    const distaffMesh = markNamedPart(makeMesh('distaff_post', distaffGeo, matWood));
    animGroup.add(distaffMesh);
    distaffGeo.dispose();

    const woolCenter = [distaffX + 0.015 * S, distaffTopY - 0.075 * S, distaffZ + 0.038 * S];
    const woolGeo = makeSmoothBlob(0.072 * S, {
      wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 0.86, scaleY: 1.48, scaleZ: 0.86, seed: 19
    });
    const woolPuff = markNamedPart(makeMesh('distaff_wool_roving', woolGeo, matWool));
    woolPuff.position.set(woolCenter[0], woolCenter[1], woolCenter[2]);
    woolPuff.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(woolPuff);
    woolGeo.dispose();

    const ribbonGeo = new THREE.TorusGeometry(0.058 * S, 0.008 * S, 8, 16);
    const ribbon = makeMesh('distaff_ribbon', ribbonGeo, matYarn);
    ribbon.rotation.x = Math.PI / 2 + 0.12;
    ribbon.position.set(woolCenter[0], woolCenter[1] - 0.01 * S, woolCenter[2]);
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    // Thread strand feeding from wool roving down to front brass orifice
    const threadGeo = makeTaperedTube([
      [woolCenter[0] + 0.02 * S, woolCenter[1] - 0.06 * S, woolCenter[2] + 0.02 * S],
      [(woolCenter[0] + L.flyerX) * 0.5, (woolCenter[1] + L.flyerY) * 0.5, (woolCenter[2] + maidenSpreadZ + 0.03 * S) * 0.55],
      [L.flyerX, L.flyerY, maidenSpreadZ + 0.028 * S]
    ], 0.0032 * S, 10, 6);
    const threadMesh = makeMesh('spinning_thread', threadGeo, matWool, false);
    animGroup.add(threadMesh);
    threadGeo.dispose();

    // Floor Woven Yarn Basket (strictly clear of splayed front-left leg)
    const basketH = 0.175 * S;
    const basketGeo = makeLatheProfile([
      [0, 0], [L.rBasket * 0.78, 0], [L.rBasket * 0.96, basketH * 0.45],
      [L.rBasket, basketH * 0.92], [L.rBasket * 0.92, basketH],
      [L.rBasket * 0.84, basketH * 0.92], [L.rBasket * 0.72, 0.022 * S], [0, 0.022 * S]
    ], segLathe);
    basketMesh = markNamedPart(makeMesh('wool_basket', basketGeo, matWicker));
    basketMesh.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const basketRimGeo = new THREE.TorusGeometry(L.rBasket * 0.95, 0.012 * S, 8, segLathe);
    const basketRim = makeMesh('wool_basket_rim', basketRimGeo, matWoodDark);
    basketRim.rotation.x = Math.PI / 2;
    basketRim.position.set(L.basketX, basketH, L.basketZ);
    animGroup.add(basketRim);
    basketRimGeo.dispose();

    const rYarnBall = 0.048 * S;
    const yarnBallGeo = makeSmoothBlob(rYarnBall, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.4, seed: 29 });
    const ballSpecs = [
      [1, -0.038 * S, basketH * 0.78, -0.020 * S, matYarn],
      [2, 0.042 * S, basketH * 0.76, -0.012 * S, matYarnAlt],
      [3, 0.002 * S, basketH * 0.92, 0.034 * S, matWool]
    ];
    for (const [bi, bx, by, bz, bMat] of ballSpecs) {
      const ball = makeMesh(`basket_yarn_ball_${bi}`, yarnBallGeo, bMat);
      ball.position.set(L.basketX + bx, by, L.basketZ + bz);
      ball.rotation.set(bi * 0.6, bi * 0.9, bi * 0.3);
      animGroup.add(ball);
    }
    yarnBallGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('spindle_mount', gearPivot, [0, 0, maidenSpreadZ + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('wool_basket_slot', animGroup, [L.basketX, 0, L.basketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.benchTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([benchMesh, motherMesh, treadleBoard], {
    name: 'col_bench_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_drive_wheel',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (basketMesh) {
    addAutoCollider(basketMesh, {
      name: 'col_wool_basket',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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