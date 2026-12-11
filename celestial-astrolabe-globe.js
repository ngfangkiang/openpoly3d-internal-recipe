// Asset: celestial_astrolabe_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered walnut-and-slate pedestal, stationary brass meridian/horizon cradle,
// 2-4 concentric rotating gimbal rings, and glowing constellation celestial globe core.

export const meta = {
  id: 'celestial_astrolabe_globe',
  name: 'Celestial Astrolabe Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.64,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'astronomy_instrument', 'customizable_colorway'],
  sceneTags: ['astronomy', 'astrolabe', 'celestial', 'globe', 'orrery', 'science', 'observatory', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Apex above the celestial spire finial for floating astronomical telemetry labels or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_observatory',
      options: ['royal_observatory', 'midnight_sapphire', 'ivory_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.16,
      max: 0.24,
      step: 0.02
    },
    hasCompassPlaque: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Observatory Astrolabe',
      values: { colorway: 'royal_observatory', accentColor: '', ringCount: 3, globeRadius: 0.20, hasCompassPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scholarly Sphere',
      values: { colorway: 'ivory_marble', accentColor: '', ringCount: 2, globeRadius: 0.16, hasCompassPlaque: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Orrery',
      values: { colorway: 'royal_observatory', accentColor: '', ringCount: 4, globeRadius: 0.24, hasCompassPlaque: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Starlight Night Observatory',
      values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', ringCount: 3, globeRadius: 0.22, hasCompassPlaque: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Four-Ring Minimal Armillary',
      values: { colorway: 'midnight_sapphire', accentColor: '#FF9E2C', ringCount: 4, globeRadius: 0.18, hasCompassPlaque: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_refractor_telescope',
    'solar_system_orrery',
    'antique_sextant_case',
    'star_chart_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_observatory', 'midnight_sapphire', 'ivory_marble'], 'royal_observatory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const globeRadius = clamp(options.globeRadius, 0.16, 0.24, 0.20);
  const hasCompassPlaque = options.hasCompassPlaque !== undefined ? Boolean(options.hasCompassPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringCount, globeRadius, hasCompassPlaque, nightMode, scale: scaleVal
  });

  const PALETTES = {
    royal_observatory: {
      wood: '#5C3A21',
      stone: '#272C36',
      brass: '#D4A24C',
      bronze: '#735334',
      globe: '#1B3B6F',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    midnight_sapphire: {
      wood: '#252C3D',
      stone: '#161A24',
      brass: '#BCC8D6',
      bronze: '#435066',
      globe: '#132852',
      glass: '#7FE6FF',
      glow: '#00E5FF'
    },
    ivory_marble: {
      wood: '#DDD3C2',
      stone: '#8B857B',
      brass: '#CCA047',
      bronze: '#665038',
      globe: '#265663',
      glass: '#B8E8F5',
      glow: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_observatory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const rRing1 = rGlobe + 0.048 * S;
  const rRing2 = rRing1 + 0.044 * S;
  const rRing3 = rRing2 + 0.044 * S;
  const rRing4 = rRing3 + 0.042 * S;
  const rMaxSpin = ringCount >= 4 ? rRing4 : (ringCount >= 3 ? rRing3 : rRing2);
  const rOuterRing = rMaxSpin + 0.052 * S;
  const rHorizon = rOuterRing + 0.038 * S;

  const footH = 0.032 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = footH * 0.65 + plinthH;
  const turretTopY = plinthTopY + 0.072 * S;
  const stemTopY = turretTopY + 0.165 * S;
  const centerY = stemTopY + 0.055 * S + rOuterRing;
  const apexY = centerY + rOuterRing + 0.115 * S;

  const L = strictLayout({
    S, ringCount, hasCompassPlaque,
    rGlobe, rRing1, rRing2, rRing3, rRing4, rMaxSpin, rOuterRing, rHorizon,
    footH, plinthW, plinthH, plinthD, plinthTopY, turretTopY, stemTopY, centerY, apexY
  });

  const matWood = makeMat('mat_astro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03
  });
  const matStone = makeMat('mat_astro_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.04
  });
  const matBrass = makeMat('mat_astro_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrassSpin = makeMat('mat_astro_brass_spin', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBronze = makeMat('mat_astro_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlobe = makeMat('mat_astro_globe', 'primary_surface', {
    color: pal.globe, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_astro_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_astro_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_observatory;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_astro_wood) matByName.mat_astro_wood.color.set(p.wood);
    if (matByName.mat_astro_stone) matByName.mat_astro_stone.color.set(p.stone);
    if (matByName.mat_astro_brass) matByName.mat_astro_brass.color.set(p.brass);
    if (matByName.mat_astro_brass_spin) matByName.mat_astro_brass_spin.color.set(p.brass);
    if (matByName.mat_astro_bronze) matByName.mat_astro_bronze.color.set(p.bronze);
    if (matByName.mat_astro_globe) matByName.mat_astro_globe.color.set(p.globe);
    if (matByName.mat_astro_glass) matByName.mat_astro_glass.color.set(p.glass);
    if (matByName.mat_astro_glow) {
      matByName.mat_astro_glow.color.set(g);
      setDayEmissive(matByName.mat_astro_glow, g, 0.32);
      setNightEmissive(matByName.mat_astro_glow, g, 1.55);
    }
    if (matByName.mat_astro_plaque) {
      setDayEmissive(matByName.mat_astro_plaque, g, 0.22);
      setNightEmissive(matByName.mat_astro_plaque, g, 1.20);
    }
    if (matByName.mat_astro_rear_dial) {
      setDayEmissive(matByName.mat_astro_rear_dial, g, 0.18);
      setNightEmissive(matByName.mat_astro_rear_dial, g, 1.05);
    }
  });

  // ---- Primary Pedestal Base, Claw Feet & Turned Stem ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, roleProfile.smoothness);
  const plinthSlab = markNamedPart(makeMesh('astrolabe_plinth_base', plinthGeo, matStone));
  plinthSlab.position.set(0, L.footH * 0.65 + L.plinthH * 0.5, 0);
  animGroup.add(plinthSlab);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.014 * S], [0.040 * S, L.footH], [0, L.footH]
  ], 12));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthH * 0.86, 0.052 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`astrolabe_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.41), 0, sz * (L.plinthD * 0.41));
      animGroup.add(foot);

      const corner = makeMesh(`astrolabe_plinth_corner_${tag}`, cornerTrimGeo, matBronze);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH * 0.65 + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  const turretGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.010 * S],
    [0.245 * S, L.plinthTopY - 0.010 * S],
    [0.240 * S, L.plinthTopY + 0.022 * S],
    [0.205 * S, L.plinthTopY + 0.048 * S],
    [0.175 * S, L.turretTopY],
    [0, L.turretTopY]
  ], 20);
  const turretMesh = markNamedPart(makeMesh('astrolabe_wood_pedestal', turretGeo, matWood));
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.turretTopY - 0.012 * S],
    [0.115 * S, L.turretTopY - 0.012 * S],
    [0.092 * S, L.turretTopY + 0.024 * S],
    [0.052 * S, L.turretTopY + 0.055 * S],
    [0.074 * S, L.turretTopY + 0.088 * S],
    [0.048 * S, L.turretTopY + 0.125 * S],
    [0.082 * S, L.stemTopY],
    [0.058 * S, L.stemTopY + 0.036 * S],
    [0, L.stemTopY + 0.036 * S]
  ], 16));
  const stemMesh = markNamedPart(makeMesh('astrolabe_brass_stem', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Four scrolled buttresses bridging wood pedestal to stem knop
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const scrollPts = [
      [cx * 0.185 * S, L.turretTopY - 0.008 * S, cz * 0.185 * S],
      [cx * 0.165 * S, L.turretTopY + 0.048 * S, cz * 0.165 * S],
      [cx * 0.095 * S, L.turretTopY + 0.082 * S, cz * 0.095 * S],
      [cx * 0.046 * S, L.turretTopY + 0.095 * S, cz * 0.046 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 10, 6);
    animGroup.add(makeMesh(`astrolabe_stem_scroll_${i + 1}`, scrollGeo, matBronze));
    scrollGeo.dispose();
  }

  // ---- Stationary Outer Meridian Cradle & Horizon Table ----
  const cradleStem = makeStrutBetween(
    'astrolabe_cradle_neck',
    [0, L.stemTopY + 0.012 * S, 0],
    [0, L.centerY - L.rOuterRing + 0.016 * S, 0],
    [0.032 * S, 0.024 * S],
    matBronze,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(cradleStem);

  const outerMeridianGeo = new THREE.TorusGeometry(L.rOuterRing, 0.017 * S, 10, 40);
  const outerMeridian = markNamedPart(makeMesh('astrolabe_outer_meridian', outerMeridianGeo, matBrass));
  outerMeridian.position.set(0, L.centerY, 0);
  animGroup.add(outerMeridian);
  outerMeridianGeo.dispose();

  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  for (let t = 0; t < 8; t++) {
    const a = (t / 8) * Math.PI * 2;
    if (t === 2 || t === 6) continue;
    const tick = makeMesh(`astrolabe_meridian_tick_${t + 1}`, tickGeo, matBronze);
    tick.position.set(Math.cos(a) * (L.rOuterRing + 0.012 * S), L.centerY + Math.sin(a) * (L.rOuterRing + 0.012 * S), 0);
    tick.rotation.z = a;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const horizonGeo = new THREE.TorusGeometry(L.rHorizon, 0.016 * S, 10, 44);
  horizonGeo.rotateX(Math.PI * 0.5);
  const horizonMesh = markNamedPart(makeMesh('astrolabe_horizon_ring', horizonGeo, matBronze));
  horizonMesh.position.set(0, L.centerY, 0);
  animGroup.add(horizonMesh);
  horizonGeo.dispose();

  const cardinalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (let c = 0; c < 4; c++) {
    const a = c * Math.PI * 0.5;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    makeStrutBetween(
      `astrolabe_horizon_arm_${c + 1}`,
      [cx * 0.055 * S, L.stemTopY + 0.006 * S, cz * 0.055 * S],
      [cx * L.rHorizon, L.centerY - 0.012 * S, cz * L.rHorizon],
      [0.013 * S, 0.011 * S],
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    const stud = makeMesh(`astrolabe_cardinal_stud_${c + 1}`, cardinalGeo, matBrass);
    stud.position.set(cx * (L.rHorizon + 0.018 * S), L.centerY, cz * (L.rHorizon + 0.018 * S));
    animGroup.add(stud);
  }
  cardinalGeo.dispose();

  // Apex Crown Spire & Star Finial
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.036 * S, -0.012 * S],
    [0.028 * S, 0.022 * S],
    [0.040 * S, 0.044 * S],
    [0.018 * S, 0.072 * S],
    [0.006 * S, 0.112 * S],
    [0, 0.115 * S]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('astrolabe_apex_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.centerY + L.rOuterRing, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const apexGem = makeMesh('astrolabe_apex_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  apexGem.position.set(0, L.apexY + 0.006 * S, 0);
  animGroup.add(apexGem);

  // ---- Rotating Concentric Gimbal Rings (Zeroed Rest Pose) ----
  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Vertical trunnion pins linking ring_1_pivot cleanly to outer meridian top & bottom
  makeStrutBetween('astrolabe_trunnion_top', [0, L.rMaxSpin - 0.008 * S, 0], [0, L.rOuterRing + 0.004 * S, 0], 0.010 * S, matBronze, { embed: 0.010 * S, radialSeg: 8, parent: ring1Pivot });
  makeStrutBetween('astrolabe_trunnion_bot', [0, -L.rMaxSpin + 0.008 * S, 0], [0, -L.rOuterRing - 0.004 * S, 0], 0.010 * S, matBronze, { embed: 0.010 * S, radialSeg: 8, parent: ring1Pivot });

  const r1PrimaryGeo = new THREE.TorusGeometry(L.rRing2, 0.013 * S, 10, 36);
  const r1Primary = markNamedPart(makeMesh('astrolabe_gimbal_ring_1', r1PrimaryGeo, matBrassSpin));
  r1Primary.rotation.y = Math.PI * 0.5;
  ring1Pivot.add(r1Primary);
  r1PrimaryGeo.dispose();

  // Tilted Zodiac / Ecliptic Band inside a zeroed child offset group
  const eclipticOffset = makeOffsetGroup(ring1Pivot, 'ring_1_ecliptic_offset', { rot: [0.41, 0, 0.16] });
  const eclipticGeo = new THREE.TorusGeometry(L.rRing2, 0.011 * S, 8, 36);
  eclipticGeo.rotateX(Math.PI * 0.5);
  eclipticOffset.add(markNamedPart(makeMesh('astrolabe_ecliptic_band', eclipticGeo, matBronze)));
  eclipticGeo.dispose();

  const orbMarkerGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const sgn of [-1, 1]) {
    const marker = makeMesh(`astrolabe_ecliptic_node_${sgn > 0 ? 'l' : 'r'}`, orbMarkerGeo, matGlow, false);
    marker.position.set(sgn * L.rRing2, 0, 0);
    eclipticOffset.add(marker);
  }
  orbMarkerGeo.dispose();

  if (L.ringCount >= 3) {
    const r3Geo = new THREE.TorusGeometry(L.rRing3, 0.013 * S, 10, 38);
    const r3Mesh = markNamedPart(makeMesh('astrolabe_gimbal_ring_3', r3Geo, matBrassSpin));
    ring1Pivot.add(r3Mesh);
    r3Geo.dispose();

    makeStrutBetween('astrolabe_ring3_bridge_l', [L.rRing2 - 0.006 * S, 0, 0], [L.rRing3 + 0.006 * S, 0, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring1Pivot });
    makeStrutBetween('astrolabe_ring3_bridge_r', [-L.rRing2 + 0.006 * S, 0, 0], [-L.rRing3 - 0.006 * S, 0, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring1Pivot });

    const moonSphere = makeMesh('astrolabe_orbital_moon', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrassSpin);
    moonSphere.position.set(Math.cos(0.72) * L.rRing3, Math.sin(0.72) * L.rRing3, 0);
    ring1Pivot.add(moonSphere);
  }

  if (L.ringCount >= 4) {
    const r4Offset = makeOffsetGroup(ring1Pivot, 'ring_4_inclined_offset', { rot: [0.34, 0.55, 0] });
    const r4Geo = new THREE.TorusGeometry(L.rRing4, 0.012 * S, 10, 40);
    r4Offset.add(markNamedPart(makeMesh('astrolabe_gimbal_ring_4', r4Geo, matBrassSpin)));
    r4Geo.dispose();

    makeStrutBetween('astrolabe_ring4_bridge_t', [0, L.rRing3 - 0.006 * S, 0], [0, L.rRing4 + 0.006 * S, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring1Pivot });
    makeStrutBetween('astrolabe_ring4_bridge_b', [0, -L.rRing3 + 0.006 * S, 0], [0, -L.rRing4 - 0.006 * S, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring1Pivot });

    const cometGem = makeMesh('astrolabe_comet_node', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
    cometGem.position.set(-Math.cos(0.55) * L.rRing4, Math.sin(0.55) * L.rRing4, 0);
    r4Offset.add(cometGem);
  }

  // Inner Gimbal Ring (`ring_2_pivot`)
  const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', ring1Pivot, [0, 0, 0], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  makeStrutBetween('astrolabe_inner_axle_l', [L.rRing1 - 0.006 * S, 0, 0], [L.rRing2 + 0.006 * S, 0, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring2Pivot });
  makeStrutBetween('astrolabe_inner_axle_r', [-L.rRing1 + 0.006 * S, 0, 0], [-L.rRing2 - 0.006 * S, 0, 0], 0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: ring2Pivot });

  const r2Geo = new THREE.TorusGeometry(L.rRing1, 0.012 * S, 10, 34);
  ring2Pivot.add(markNamedPart(makeMesh('astrolabe_inner_ring', r2Geo, matBrassSpin)));
  r2Geo.dispose();

  // Polar axis spindle through celestial globe
  makeStrutBetween('astrolabe_polar_spindle', [0, -L.rRing1, 0], [0, L.rRing1, 0], 0.008 * S, matBrassSpin, { embed: 0.006 * S, radialSeg: 8, parent: ring2Pivot });

  // ---- Celestial Globe Core (`core_pivot`) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ring2Pivot, [0, 0, 0], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const globeGeo = new THREE.SphereGeometry(L.rGlobe, 24, 18);
  corePivot.add(markNamedPart(makeMesh('astrolabe_celestial_globe', globeGeo, matGlobe)));
  globeGeo.dispose();

  const auraGeo = new THREE.SphereGeometry(L.rGlobe + 0.011 * S, 20, 14);
  const auraMesh = makeMesh('astrolabe_crystal_shell', auraGeo, matGlass, false);
  corePivot.add(auraMesh);
  auraGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.005 * S, 0.008 * S, 8, 28);
  eqBandGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('astrolabe_globe_equator', eqBandGeo, matBrassSpin));
  eqBandGeo.dispose();

  const poleCapGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.036 * S, 0.016 * S], [0, 0.022 * S]
  ], 12);
  for (const sy of [-1, 1]) {
    const cap = makeMesh(`astrolabe_pole_cap_${sy > 0 ? 'n' : 's'}`, poleCapGeo, matBrassSpin);
    cap.position.set(0, sy * (L.rGlobe - 0.008 * S), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    corePivot.add(cap);
  }
  poleCapGeo.dispose();

  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const starCoords = [
    [0.25, 0.42], [1.45, -0.35], [2.55, 0.52],
    [3.65, -0.45], [4.75, 0.30], [5.65, -0.25]
  ];
  for (let si = 0; si < starCoords.length; si++) {
    const [az, el] = starCoords[si];
    const rStar = L.rGlobe + 0.004 * S;
    const star = makeMesh(`astrolabe_star_node_${si + 1}`, starGeo, matGlow, false);
    star.position.set(
      Math.cos(el) * Math.sin(az) * rStar,
      Math.sin(el) * rStar,
      Math.cos(el) * Math.cos(az) * rStar
    );
    corePivot.add(star);
  }
  starGeo.dispose();

  // ---- Front Observatory Spec Plaque & Rear Vernier Calibration Dial ----
  if (L.hasCompassPlaque) {
    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.5));
    const plaqueHousing = markNamedPart(makeMesh('astrolabe_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueHousing, plinthSlab, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_astro_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141923';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.arc(64, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F5E6C8';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ASTROLABIUM', 106, h * 0.38, w - 132);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '24px monospace';
      ctx2d.fillText('LAT 51.48 N · CELESTIS', 106, h * 0.70, w - 132);
    }, {
      width: 512, height: 160, roughness: 0.32, metalness: 0.20,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('astrolabe_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.068 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBezelGeo = makeLatheProfile([
      [0, -0.016 * S], [0.052 * S, -0.016 * S], [0.052 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    rearBezelGeo.rotateX(Math.PI * 0.5);
    const rearDialHousing = markNamedPart(makeMesh('astrolabe_rear_dial_bezel', rearBezelGeo, matBrass));
    mountOnBounds(rearDialHousing, plinthSlab, '-z', 0.010 * S, [0, 0, 0], animGroup);
    rearBezelGeo.dispose();

    const matRearDial = makeCanvasDecal('mat_astro_rear_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E2A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.41, h * 0.5 + Math.sin(a) * h * 0.41);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.72, h * 0.30);
      ctx2d.stroke();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('astrolabe_rear_dial_face', rearDialHousing, matRearDial, [0.088 * S, 0.088 * S], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.apexY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(plinthSlab, {
    name: 'col_astrolabe_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([outerMeridian, horizonMesh], {
    name: 'col_astrolabe_sphere',
    type: 'sphere',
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