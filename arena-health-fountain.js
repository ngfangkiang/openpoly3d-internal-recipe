// Asset: arena_health_fountain | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stepped sanctuary plinth + lathe healing basin + cascading tier + floating core crystal + guardian pillars.

export const meta = {
  id: 'arena_health_fountain',
  name: 'Arena Health Fountain',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'healing_zone', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'fountain', 'health', 'healing', 'trigger', 'shrine', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above floating healing crystal for status aura or beam VFX',
    interior_socket: 'Center of lower healing pool for bubble or ripple VFX',
    front_entry: 'Front plinth step for offering props or pickup spawns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_sanctuary',
      options: ['emerald_sanctuary', 'ruby_vitality', 'aether_spring']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasGuardianPillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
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
      label: 'Emerald Sanctuary Fountain',
      values: { colorway: 'emerald_sanctuary', accentColor: '', basinRadius: 0.92, hasGuardianPillars: true, tierCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ruby Spring',
      values: { colorway: 'ruby_vitality', accentColor: '', basinRadius: 0.72, hasGuardianPillars: false, tierCount: 1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Aether Wellspring',
      values: { colorway: 'aether_spring', accentColor: '', basinRadius: 1.18, hasGuardianPillars: true, tierCount: 2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Sanctuary Fountain',
      values: { colorway: 'emerald_sanctuary', accentColor: '#00E5FF', basinRadius: 0.96, hasGuardianPillars: true, tierCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Crimson Chalice',
      values: { colorway: 'ruby_vitality', accentColor: '#FF3B6B', basinRadius: 1.08, hasGuardianPillars: false, tierCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_mana_obelisk',
    'arena_speed_pad',
    'arena_shield_shrine',
    'arena_respawn_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_sanctuary', 'ruby_vitality', 'aether_spring'], 'emerald_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.72, 1.18, 0.92);
  const hasGuardianPillars = options.hasGuardianPillars !== undefined ? Boolean(options.hasGuardianPillars) : true;
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasGuardianPillars, tierCount, nightMode, scale: scaleVal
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
    emerald_sanctuary: {
      stone: '#7E8794', stoneDark: '#525A66', trim: '#D4A24C', iron: '#3A414A',
      moss: '#4F9E4A', water: '#3FD9A8', emissive: '#2EE88A'
    },
    ruby_vitality: {
      stone: '#8C817A', stoneDark: '#5A504B', trim: '#E0AA4A', iron: '#3E383A',
      moss: '#6A8E42', water: '#FF5C7A', emissive: '#FF3B6B'
    },
    aether_spring: {
      stone: '#8896A8', stoneDark: '#4D5868', trim: '#C8D6E6', iron: '#333B48',
      moss: '#3E8C7E', water: '#44D4FF', emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_sanctuary;
  const coreHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rStep1 = rBasin * 1.24;
  const rStep2 = rBasin * 1.08;
  const hStep1 = 0.11 * S;
  const hStep2 = 0.10 * S;
  const plinthTopY = hStep1 + hStep2;
  const basinH = 0.44 * S;
  const basinRimY = plinthTopY + basinH;
  const basinWaterY = plinthTopY + basinH * 0.76;
  const rBasinInner = rBasin * 0.78;
  const pedH = (tierCount >= 2 ? 0.78 : 0.56) * S;
  const pedTopY = plinthTopY + 0.14 * S + pedH;
  const rUpperBowl = rBasin * 0.44;
  const upperBowlH = 0.24 * S;
  const upperWaterY = pedTopY + upperBowlH * 0.72;
  const coreY = (tierCount >= 2 ? pedTopY + upperBowlH + 0.44 * S : pedTopY + 0.44 * S);
  const rCore = 0.16 * S;
  const rHalo = 0.34 * S;
  const rPillar = 0.115 * S;
  const pillarH = 0.84 * S;

  const L = strictLayout({
    S, rBasin, rStep1, rStep2, hStep1, hStep2, plinthTopY,
    basinH, basinRimY, basinWaterY, rBasinInner,
    pedH, pedTopY, rUpperBowl, upperBowlH, upperWaterY,
    coreY, rCore, rHalo, rPillar, pillarH,
    tierCount, hasGuardianPillars: hasGuardianPillars ? 1 : 0
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_fountain_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matTrim = makeMat('mat_fountain_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_fountain_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_fountain_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.18,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.68 : 0.22,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.68,
    nightUseAccent: true
  });
  const matWaterArc = makeMat('mat_fountain_water_arc', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.55 : 0.16,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_fountain_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_fountain_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#333B46';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C574';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    const armL = w * 0.22;
    const armT = w * 0.085;
    ctx2d.fillRect(cx - armT, cy - armL, armT * 2, armL * 2);
    ctx2d.fillRect(cx - armL, cy - armT, armL * 2, armT * 2);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_sanctuary;
    const cHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_stone_dark) matByName.mat_fountain_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_iron) matByName.mat_fountain_iron.color.set(p.iron);
    if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
    if (matByName.mat_fountain_water) {
      matByName.mat_fountain_water.color.set(p.water);
      setDayEmissive(matByName.mat_fountain_water, p.water, 0.22);
      setNightEmissive(matByName.mat_fountain_water, cHex, 0.68);
    }
    if (matByName.mat_fountain_water_arc) {
      matByName.mat_fountain_water_arc.color.set(p.water);
      setDayEmissive(matByName.mat_fountain_water_arc, p.water, 0.16);
      setNightEmissive(matByName.mat_fountain_water_arc, cHex, 0.55);
    }
    if (matByName.mat_fountain_core) {
      matByName.mat_fountain_core.color.set(cHex);
      setDayEmissive(matByName.mat_fountain_core, cHex, 0.38);
      setNightEmissive(matByName.mat_fountain_core, cHex, 1.55);
    }
    if (matByName.mat_fountain_crest_decal) {
      setDayEmissive(matByName.mat_fountain_crest_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_fountain_crest_decal, cHex, 0.95);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Primary: Two-Tier Octagonal Sanctuary Plinth
  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rStep1), L.hStep1, 0.018 * S, { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2 }
  ));
  const plinth1Mesh = markNamedPart(makeMesh('plinth_lower', plinth1Geo, matStoneDark));
  plinth1Mesh.position.set(0, L.hStep1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rStep2), L.hStep2 + 0.012 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 }
  ));
  const plinth2Mesh = markNamedPart(makeMesh('plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.hStep1 + L.hStep2 * 0.5 - 0.006 * S, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  // 2. Primary: Sculpted Stone Basin with True Recessed Cavity
  const basinProfile = [
    [0, 0],
    [L.rBasin * 0.88, 0],
    [L.rBasin * 0.92, L.basinH * 0.14],
    [L.rBasin * 0.84, L.basinH * 0.34],
    [L.rBasin * 0.96, L.basinH * 0.72],
    [L.rBasin * 1.02, L.basinH * 0.88],
    [L.rBasin * 1.00, L.basinH],
    [L.rBasinInner + 0.03 * S, L.basinH],
    [L.rBasinInner, L.basinH * 0.88],
    [L.rBasinInner * 0.92, L.basinH * 0.30],
    [0, L.basinH * 0.26]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, lodSeg(24, 14), null, 38));
  const basinMesh = markNamedPart(makeMesh('fountain_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Brass rim trim band stepped proud of outer basin rim
  const rimBandGeo = makeTaperedTube(
    Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return [Math.cos(a) * (L.rBasin * 1.015), 0, Math.sin(a) * (L.rBasin * 1.015)];
    }),
    0.024 * S,
    { tubularSeg: lodSeg(32, 18), radialSeg: 8, closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  const rimBandMesh = markNamedPart(makeMesh('basin_rim_band', rimBandGeo, matTrim));
  rimBandMesh.position.set(0, L.basinRimY - 0.042 * S, 0);
  animGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  // Healing Water Surface with Concentric Ripples
  const waterProfile = [
    [0, 0],
    [L.rBasinInner * 0.97, 0],
    [L.rBasinInner * 0.97, 0.026 * S],
    [L.rBasinInner * 0.72, 0.034 * S],
    [L.rBasinInner * 0.52, 0.026 * S],
    [L.rBasinInner * 0.34, 0.036 * S],
    [0, 0.028 * S]
  ];
  const waterGeo = makeLatheProfile(waterProfile, lodSeg(24, 14), null, 55);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.basinWaterY - 0.022 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Top-down inlaid brass cross rings on basin floor (visible through rim framing)
  const mosaicGeo = makeRoundedBox(L.rBasinInner * 1.12, 0.014 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 2; i++) {
    const bar = makeMesh(`basin_floor_mosaic_${i + 1}`, mosaicGeo, matTrim, false);
    bar.position.set(0, L.basinWaterY + 0.008 * S, 0);
    bar.rotation.y = i * (Math.PI * 0.5);
    animGroup.add(bar);
  }
  mosaicGeo.dispose();

  // 3. Primary: Central Pedestal Column
  const pedProfile = [
    [0, 0],
    [0.24 * S, 0],
    [0.23 * S, L.pedH * 0.14],
    [0.16 * S, L.pedH * 0.28],
    [0.135 * S, L.pedH * 0.62],
    [0.175 * S, L.pedH * 0.84],
    [0.21 * S, L.pedH * 0.95],
    [0.18 * S, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, lodSeg(20, 12), null, 40));
  const pedMesh = markNamedPart(makeMesh('central_pedestal', pedGeo, matStoneDark));
  pedMesh.position.set(0, L.plinthTopY + 0.12 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.18 * S, 0], [0.195 * S, 0.022 * S], [0.18 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(18, 10), null, 35);
  const collarBot = makeMesh('pedestal_collar_bot', collarGeo, matTrim);
  collarBot.position.set(0, L.basinWaterY + 0.02 * S, 0);
  animGroup.add(collarBot);
  const collarTop = makeMesh('pedestal_collar_top', collarGeo, matTrim);
  collarTop.position.set(0, L.pedTopY - 0.09 * S, 0);
  animGroup.add(collarTop);
  collarGeo.dispose();

  // 4. Secondary Structure Knob: Upper Tier Overflow Bowl + 4 Gilded Spouts + Pouring Water Arcs
  const spireColNodes = [pedMesh];
  if (tierCount >= 2) {
    const upperProfile = [
      [0, 0],
      [L.rUpperBowl * 0.42, 0],
      [L.rUpperBowl * 0.72, L.upperBowlH * 0.34],
      [L.rUpperBowl * 1.02, L.upperBowlH * 0.82],
      [L.rUpperBowl * 0.98, L.upperBowlH],
      [L.rUpperBowl * 0.80, L.upperBowlH],
      [L.rUpperBowl * 0.72, L.upperBowlH * 0.56],
      [0, L.upperBowlH * 0.48]
    ];
    const upperGeo = bakeConvexEdgeHighlight(makeLatheProfile(upperProfile, lodSeg(20, 12), null, 42));
    const upperMesh = markNamedPart(makeMesh('upper_bowl', upperGeo, matStone));
    upperMesh.position.set(0, L.pedTopY - 0.025 * S, 0);
    animGroup.add(upperMesh);
    spireColNodes.push(upperMesh);
    upperGeo.dispose();

    const upperWaterGeo = makeLatheProfile([
      [0, 0], [L.rUpperBowl * 0.78, 0], [L.rUpperBowl * 0.78, 0.022 * S], [0, 0.028 * S]
    ], lodSeg(18, 10), null, 50);
    const upperWaterMesh = makeMesh('upper_water', upperWaterGeo, matWater, false);
    upperWaterMesh.position.set(0, L.upperWaterY - 0.015 * S, 0);
    animGroup.add(upperWaterMesh);
    upperWaterGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.13 * S, 0.014 * S, 2, 2.5, 0.86));
    const rPourLanding = L.rBasinInner * 0.64;
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI * 0.5);
      const dx = Math.sin(ang);
      const dz = Math.cos(ang);
      const rSpout = L.rUpperBowl * 0.94;
      const spout = makeMesh(`upper_spout_${i + 1}`, spoutGeo, matTrim);
      spout.position.set(dx * rSpout, L.upperWaterY + 0.015 * S, dz * rSpout);
      spout.rotation.y = ang;
      animGroup.add(spout);

      const pStart = [dx * (rSpout + 0.045 * S), L.upperWaterY + 0.008 * S, dz * (rSpout + 0.045 * S)];
      const pEnd = [dx * rPourLanding, L.basinWaterY - 0.015 * S, dz * rPourLanding];
      const arcPts = [];
      for (let k = 0; k <= 5; k++) {
        const t = k / 5;
        const px = pStart[0] + (pEnd[0] - pStart[0]) * t;
        const pz = pStart[2] + (pEnd[2] - pStart[2]) * t;
        const py = pStart[1] * (1 - t * t) + pEnd[1] * (t * t) + Math.sin(t * Math.PI) * 0.045 * S;
        arcPts.push([px, py, pz]);
      }
      const arcGeo = makeTaperedTube(arcPts, [0.018 * S, 0.022 * S, 0.026 * S, 0.028 * S, 0.032 * S, 0.038 * S], {
        tubularSeg: 14, radialSeg: 7, capEnds: true
      });
      const arcMesh = makeMesh(`water_arc_${i + 1}`, arcGeo, matWaterArc, false);
      animGroup.add(arcMesh);
      arcGeo.dispose();
    }
    spoutGeo.dispose();
  }

  // 5. Hero Articulated Floating Healing Crystal (core_pivot) & Orbiting Astrolabe Ring (ring_outer_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.048 * S, bobHz: 0.85 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.rCore * 1.65],
    [L.rCore * 0.88, -L.rCore * 0.35],
    [L.rCore * 1.0, 0.0],
    [L.rCore * 0.82, L.rCore * 0.55],
    [0, L.rCore * 1.75]
  ], 6, null, 20)));
  const crystalMesh = markNamedPart(makeMesh('healing_crystal_core', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // Chunky Health-Cross Emblem Reliefs on Front & Back of Crystal
  const crossPts = [
    [-0.028 * S, 0.085 * S], [0.028 * S, 0.085 * S], [0.028 * S, 0.028 * S],
    [0.085 * S, 0.028 * S], [0.085 * S, -0.028 * S], [0.028 * S, -0.028 * S],
    [0.028 * S, -0.085 * S], [-0.028 * S, -0.085 * S], [-0.028 * S, -0.028 * S],
    [-0.085 * S, -0.028 * S], [-0.085 * S, 0.028 * S], [-0.028 * S, 0.028 * S]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const crossMesh = makeMesh(`core_health_cross_${sideTag}`, crossGeo, matTrim, false);
    crossMesh.position.set(0, 0, sz * (L.rCore * 0.84));
    crossMesh.userData.allowFloat = true;
    corePivot.add(crossMesh);
  }
  crossGeo.dispose();

  // 4 Equatorial Brass Prongs Cradling the Crystal
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const prong = makeMesh(`core_prong_${i + 1}`, prongGeo, matTrim, false);
    prong.position.set(Math.cos(ang) * L.rCore * 0.92, -L.rCore * 0.18, Math.sin(ang) * L.rCore * 0.92);
    prong.rotation.y = -ang;
    prong.rotation.z = 0.22;
    prong.userData.allowFloat = true;
    corePivot.add(prong);
  }
  prongGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.6 }
  }));
  const haloPts = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return [Math.cos(a) * L.rHalo, Math.sin(a * 2) * 0.035 * S, Math.sin(a) * L.rHalo];
  });
  const haloGeo = makeTaperedTube(haloPts, 0.016 * S, {
    tubularSeg: lodSeg(28, 16), radialSeg: 7, closed: true, profile: 'd_trim', normalHint: [0, 1, 0]
  });
  const haloMesh = markNamedPart(makeMesh('core_halo_ring', haloGeo, matTrim, false));
  haloMesh.userData.allowFloat = true;
  ringOuterPivot.add(haloMesh);
  haloGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const shard = makeMesh(`halo_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(Math.cos(a) * L.rHalo, Math.sin(a * 2) * 0.035 * S, Math.sin(a) * L.rHalo);
    shard.scale.set(0.85, 1.45, 0.85);
    shard.userData.allowFloat = true;
    ringOuterPivot.add(shard);
  }
  shardGeo.dispose();

  // 6. Secondary: Cardinal Iron Rim Clamps + Rivets + Front/Back Crest Plaques & Decals
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.065 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5);
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const rClamp = L.rBasin * 0.99;
    const clampMesh = makeMesh(`basin_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(sx * rClamp, L.basinRimY - 0.055 * S, sz * rClamp);
    clampMesh.rotation.y = a;
    animGroup.add(clampMesh);

    const rivetMesh = makeMesh(`basin_rivet_${i + 1}`, rivetGeo, matTrim);
    rivetMesh.position.set(sx * (rClamp + 0.032 * S), L.basinRimY - 0.055 * S, sz * (rClamp + 0.032 * S));
    animGroup.add(rivetMesh);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.055 * S, 0.022 * S, 2, 2.5));
  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`fountain_plaque_${sideTag}`, plaqueGeo, matStoneDark));
    plaque.position.set(0, L.plinthTopY + L.basinH * 0.44, sz * (L.rBasin * 0.96));
    animGroup.add(plaque);
    mountSurfaceDecal(`fountain_crest_${sideTag}`, plaque, matCrestDecal, [0.19 * S, 0.19 * S], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 7. Structure Knob: 4 Corner Guardian Pillars with Brass Capitals & Glowing Braziers
  if (hasGuardianPillars) {
    const pFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.15, 0.10 * S, L.rPillar * 2.15, 0.016 * S, 1, 2.8));
    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 1.55, L.pillarH, L.rPillar * 1.55, 0.020 * S, 2, 2.5, 0.86));
    const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.05, 0.085 * S, L.rPillar * 2.05, 0.014 * S, 1, 2.8));
    const brazierGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));

    for (let i = 0; i < 4; i++) {
      const a = (i + 0.5) * (Math.PI * 0.5);
      const px = Math.cos(a) * (L.rBasin * 0.98);
      const pz = Math.sin(a) * (L.rBasin * 0.98);

      const pFoot = makeMesh(`pillar_foot_${i + 1}`, pFootGeo, matStoneDark);
      pFoot.position.set(px, L.plinthTopY + 0.042 * S, pz);
      pFoot.rotation.y = a;
      animGroup.add(pFoot);

      const pShaft = markNamedPart(makeMesh(`guardian_pillar_${i + 1}`, pShaftGeo, matStone));
      pShaft.position.set(px, L.plinthTopY + 0.08 * S + L.pillarH * 0.5, pz);
      pShaft.rotation.y = a;
      animGroup.add(pShaft);

      const capY = L.plinthTopY + 0.08 * S + L.pillarH;
      const pCap = makeMesh(`pillar_capital_${i + 1}`, pCapGeo, matTrim);
      pCap.position.set(px, capY + 0.025 * S, pz);
      pCap.rotation.y = a;
      animGroup.add(pCap);

      const brazier = makeMesh(`pillar_brazier_${i + 1}`, brazierGeo, matCore, false);
      brazier.position.set(px, capY + 0.115 * S, pz);
      brazier.scale.set(0.95, 1.35, 0.95);
      animGroup.add(brazier);

      // Forged iron tie-brace connecting pillar back to basin rim
      const brace = makeStrutBetween(
        `pillar_brace_${i + 1}`,
        [px, L.basinRimY - 0.04 * S, pz],
        [Math.cos(a) * (L.rBasin * 0.86), L.basinRimY - 0.04 * S, Math.sin(a) * (L.rBasin * 0.86)],
        0.022 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      if (brace) brace.castShadow = true;
    }
    pFootGeo.dispose();
    pShaftGeo.dispose();
    pCapGeo.dispose();
    brazierGeo.dispose();
  }

  // 8. Tertiary Asymmetry: Organic Vinyl Moss Clusters & Offering Vial on Step
  const mossSpecs = [
    [1, L.rStep2 * 0.88, L.hStep1 + 0.015 * S, -L.rStep2 * 0.36, 0.13 * S],
    [2, -L.rStep2 * 0.72, L.plinthTopY + 0.01 * S, L.rStep2 * 0.62, 0.10 * S],
    [3, L.rStep1 * 0.78, 0.032 * S, -L.rStep1 * 0.52, 0.095 * S]
  ];
  for (const [mIdx, mx, my, mz, mr] of mossSpecs) {
    const mGeo = makeSmoothBlob(mr, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.05, seed: 11 + mIdx * 7
    });
    const mMesh = makeMesh(`fountain_moss_${mIdx}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    mMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // Asymmetric Health Potion Offering Vial seated on front-right step
  const vialProfile = [
    [0, 0], [0.042 * S, 0], [0.056 * S, 0.035 * S], [0.048 * S, 0.082 * S],
    [0.022 * S, 0.108 * S], [0.028 * S, 0.132 * S], [0, 0.132 * S]
  ];
  const vialGeo = makeLatheProfile(vialProfile, lodSeg(14, 10), null, 45);
  const vialMesh = makeMesh('offering_vial', vialGeo, matCore, false);
  vialMesh.position.set(-L.rStep1 * 0.42, L.hStep1 - 0.008 * S, L.rStep1 * 0.76);
  animGroup.add(vialMesh);
  vialGeo.dispose();

  const stopperGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.030 * S], [0, 0.030 * S]
  ], 10, null, 35);
  const stopperMesh = makeMesh('offering_vial_stopper', stopperGeo, matTrim);
  stopperMesh.position.set(-L.rStep1 * 0.42, L.hStep1 + 0.118 * S, L.rStep1 * 0.76);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', corePivot, [0, L.rCore * 1.85, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.basinWaterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.hStep1, L.rStep1 * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, basinMesh], {
    name: 'col_fountain_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spireColNodes, {
    name: 'col_fountain_spire',
    type: 'capsule',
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