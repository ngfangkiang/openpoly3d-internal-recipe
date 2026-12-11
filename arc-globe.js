// Asset: arc_globe | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// Global Network Arc Globe — Web3D telemetry showcase with raised continents, great-circle data arcs, meridian C-arc cradle, and orbital relay ring.

export const meta = {
  id: 'arc_globe',
  name: 'Global Network Arc Globe',
  pack: 'dataviz_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'orbital_icon', 'dataviz_telemetry', 'customizable_colorway'],
  sceneTags: ['dataviz', 'globe', 'arc', 'network', 'telemetry', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top focal anchor above the meridian crown for floating HUD callout or title badge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_ocean',
      options: ['cyber_ocean', 'obsidian_amber', 'emerald_atlas']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    arcCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    hasPedestal: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Ocean Arc Globe',
      values: { colorway: 'cyber_ocean', accentColor: '', globeRadius: 0.36, arcCount: 6, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Emerald Atlas',
      values: { colorway: 'emerald_atlas', accentColor: '', globeRadius: 0.28, arcCount: 3, hasPedestal: true, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Telemetry',
      values: { colorway: 'obsidian_amber', accentColor: '', globeRadius: 0.44, arcCount: 9, hasPedestal: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Live Network',
      values: { colorway: 'cyber_ocean', accentColor: '#00E5FF', globeRadius: 0.36, arcCount: 8, hasPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floating Orbital Globe',
      values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', globeRadius: 0.40, arcCount: 5, hasPedestal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holographic_bar_chart',
    'orbital_kpi_ring',
    'network_node_cluster',
    'telemetry_radar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_ocean', 'obsidian_amber', 'emerald_atlas'], 'cyber_ocean');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.28, 0.44, 0.36);
  const arcCount = clampInt(options.arcCount, 3, 9, 6);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, globeRadius, arcCount, hasPedestal, nightMode, scale: S });

  const PALETTES = {
    cyber_ocean:    { ocean: '#1D4E89', land: '#4FA895', plinth: '#232832', metal: '#BFCBD8', brass: '#D4A24C', glow: '#00E5FF', pulse: '#FF9E2C' },
    obsidian_amber: { ocean: '#1E2430', land: '#C99B52', plinth: '#26211D', metal: '#6E7988', brass: '#E2B04A', glow: '#FF9E2C', pulse: '#00E5FF' },
    emerald_atlas:  { ocean: '#19545C', land: '#86C996', plinth: '#212B2D', metal: '#C6D4D8', brass: '#CF8B4A', glow: '#3FB950', pulse: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_ocean;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.088 * S;
  const rOrbit = rGlobe + 0.145 * S;
  const rPlinth = Math.max(0.32 * S, rGlobe * 0.92);
  const plinthH = 0.145 * S;
  const stemH = 0.14 * S;
  const globeY = hasPedestal ? plinthH + stemH + rMeridian : 0;

  const L = strictLayout({
    S,
    rGlobe,
    rMeridian,
    rOrbit,
    rPlinth,
    plinthH,
    stemH,
    globeY,
    arcCount,
    hasPedestal
  });

  const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
    color: pal.ocean,
    roughness: 0.34,
    metalness: 0.14,
    hdrClearcoat: 0.58,
    hdrClearcoatRoughness: 0.18
  });
  const matLand = makeMat('mat_globe_land', 'secondary_trim', {
    color: pal.land,
    roughness: 0.64,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_arc_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matDataArc = makeMat('mat_data_arc', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matDataPulse = makeMat('mat_data_pulse', 'emissive_core', {
    color: pal.pulse,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.pulse,
    emissiveIntensity: nightMode ? 1.45 : 0.34,
    dayEmissive: pal.pulse,
    dayEmissiveIntensity: 0.34,
    nightEmissive: pal.pulse,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_ocean;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
    if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_arc_metal) matByName.mat_arc_metal.color.set(p.metal);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_data_arc) {
      matByName.mat_data_arc.color.set(g);
      setDayEmissive(matByName.mat_data_arc, g, 0.42);
      setNightEmissive(matByName.mat_data_arc, g, 1.55);
    }
    if (matByName.mat_data_pulse) {
      matByName.mat_data_pulse.color.set(p.pulse);
      setDayEmissive(matByName.mat_data_pulse, p.pulse, 0.34);
      setNightEmissive(matByName.mat_data_pulse, p.pulse, 1.45);
    }
    if (matByName.mat_console_decal) {
      setDayEmissive(matByName.mat_console_decal, g, 0.30);
      setNightEmissive(matByName.mat_console_decal, g, 1.30);
    }
  });

  // Helper: convert (latDeg, lonDeg, radius) to local 3D point on globe
  const sphToVec3 = (latDeg, lonDeg, r) => {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    const cl = Math.cos(lat);
    return [r * cl * Math.sin(lon), r * Math.sin(lat), r * cl * Math.cos(lon)];
  };

  if (L.hasPedestal) {
    const plinthGeo = makeLatheProfile([
      [0, 0.0],
      [L.rPlinth * 0.94, 0.0],
      [L.rPlinth, 0.022 * S],
      [L.rPlinth * 0.98, L.plinthH * 0.62],
      [L.rPlinth * 0.86, L.plinthH * 0.84],
      [L.rPlinth * 0.78, L.plinthH],
      [0, L.plinthH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('globe_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, L.plinthH - 0.008 * S],
      [L.rPlinth * 0.64, L.plinthH - 0.008 * S],
      [L.rPlinth * 0.66, L.plinthH + 0.016 * S],
      [L.rPlinth * 0.56, L.plinthH + 0.032 * S],
      [0, L.plinthH + 0.032 * S]
    ], 24);
    const collarMesh = markNamedPart(makeMesh('globe_turntable_collar', collarGeo, matMetal));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = makeMesh(`globe_plinth_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * L.rPlinth * 0.80, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.80);
      foot.rotation.y = -ang;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh(
      'globe_telemetry_console',
      makeRoundedBox(0.28 * S, 0.095 * S, 0.048 * S, 0.012 * S, 2, roleProfile.smoothness),
      matMetal
    ));
    mountOnBounds(consoleHousing, plinthMesh, '+z', 0.012 * S, [0, -0.008 * S, 0], animGroup);

    const matConsoleDecal = makeCanvasDecal('mat_console_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E141E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8F4FF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('ARC NET', 28, 62, w * 0.48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText(`${L.arcCount} LINKS`, 28, 114, w * 0.45);
      const barH = [32, 54, 72, 46, 84, 62];
      for (let b = 0; b < barH.length; b++) {
        ctx2d.fillStyle = b % 2 === 0 ? glowHex : pal.pulse;
        ctx2d.fillRect(w * 0.56 + b * 32, h - 26 - barH[b], 20, barH[b]);
      }
    }, {
      width: 512,
      height: 160,
      roughness: 0.24,
      metalness: 0.12,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.30,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.30,
      nightUseAccent: true
    });
    mountSurfaceDecal('globe_console_screen', consoleHousing, matConsoleDecal, [0.236 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearVent = markNamedPart(makeMesh(
      'globe_plinth_rear_vent',
      makeRecessedPanel(0.24 * S, 0.076 * S, 0.040 * S, 0.022 * S, 0.022 * S, 0.006 * S),
      matMetal
    ));
    rearVent.rotation.y = Math.PI;
    mountOnBounds(rearVent, plinthMesh, '-z', 0.012 * S, [0, -0.008 * S, 0], animGroup);

    const stemGeo = makeLatheProfile([
      [0, L.plinthH + 0.018 * S],
      [0.082 * S, L.plinthH + 0.018 * S],
      [0.064 * S, L.plinthH + L.stemH * 0.48],
      [0.056 * S, L.plinthH + L.stemH * 0.85],
      [0.072 * S, L.plinthH + L.stemH + 0.018 * S],
      [0, L.plinthH + L.stemH + 0.018 * S]
    ], 20);
    const stemMesh = markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matMetal));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const stemBand = makeMesh(
      'globe_stem_brass_collar',
      new THREE.TorusGeometry(0.066 * S, 0.012 * S, 8, 20),
      matBrass
    );
    stemBand.rotation.x = Math.PI / 2;
    stemBand.position.set(0, L.plinthH + L.stemH * 0.55, 0);
    animGroup.add(stemBand);

    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const bolt = makeMesh(`globe_collar_bolt_${i + 1}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(a) * L.rPlinth * 0.58, L.plinthH + 0.024 * S, Math.sin(a) * L.rPlinth * 0.58);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const meridianPts = [];
    const meridianSegs = 28;
    for (let i = 0; i <= meridianSegs; i++) {
      const t = i / meridianSegs;
      const ang = -Math.PI * 0.5 - t * Math.PI;
      meridianPts.push([
        Math.cos(ang) * L.rMeridian,
        L.globeY + Math.sin(ang) * L.rMeridian,
        0
      ]);
    }
    const meridianGeo = makeTaperedTube(meridianPts, 0.024 * S, 28, 10, {
      profile: 'strap',
      aspect: 0.46,
      widthHint: [0, 0, 1]
    });
    const meridianMesh = markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matBrass));
    animGroup.add(meridianMesh);
    meridianGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 1; i <= 5; i++) {
      const ang = -Math.PI * 0.5 - (i / 6) * Math.PI;
      const stud = makeMesh(`globe_meridian_stud_${i}`, studGeo, matMetal);
      stud.position.set(
        Math.cos(ang) * (L.rMeridian + 0.014 * S),
        L.globeY + Math.sin(ang) * (L.rMeridian + 0.014 * S),
        0
      );
      animGroup.add(stud);
    }
    studGeo.dispose();

    const crownFinial = markNamedPart(makeMesh(
      'globe_meridian_crown',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
      matBrass
    ));
    crownFinial.position.set(0, L.globeY + L.rMeridian + 0.024 * S, 0);
    animGroup.add(crownFinial);

    makeStrutBetween(
      'globe_spindle_north',
      [0, L.globeY + L.rMeridian, 0],
      [0, L.globeY + L.rGlobe - 0.012 * S, 0],
      0.014 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'globe_spindle_south',
      [0, L.globeY - L.rMeridian, 0],
      [0, L.globeY - L.rGlobe + 0.012 * S, 0],
      0.016 * S,
      matMetal,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // ---- Spinning Globe Core Pivot (Zeroed Rest Pose) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: {
      spinRpm: 10,
      spinAxis: 'y',
      bobAmpMeters: L.hasPedestal ? 0 : 0.022 * S,
      bobHz: L.hasPedestal ? 0 : 0.65
    }
  }));

  const oceanPairs = [];
  const latSteps = 22;
  for (let i = 0; i <= latSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const x = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rGlobe;
    const y = Math.sin(phi) * L.rGlobe;
    oceanPairs.push([x, y]);
  }
  const oceanGeo = makeLatheProfile(oceanPairs, 32);
  const oceanMesh = markNamedPart(makeMesh('globe_ocean_sphere', oceanGeo, matOcean));
  corePivot.add(oceanMesh);
  oceanGeo.dispose();

  // Tactile 3D raised continental landmass clusters around the globe
  const CONTINENTS = [
    { name: 'land_na', lat: 36, lon: -96, rx: 0.13, ry: 0.10, rz: 0.045, seed: 11 },
    { name: 'land_sa', lat: -18, lon: -60, rx: 0.085, ry: 0.12, rz: 0.042, seed: 17 },
    { name: 'land_eu', lat: 46, lon: 18, rx: 0.11, ry: 0.085, rz: 0.042, seed: 23 },
    { name: 'land_af', lat: 4, lon: 22, rx: 0.105, ry: 0.125, rz: 0.044, seed: 29 },
    { name: 'land_as', lat: 34, lon: 94, rx: 0.145, ry: 0.11, rz: 0.046, seed: 37 },
    { name: 'land_oc', lat: -24, lon: 136, rx: 0.082, ry: 0.068, rz: 0.040, seed: 43 },
    { name: 'land_polar_n', lat: 76, lon: -42, rx: 0.085, ry: 0.068, rz: 0.036, seed: 53 }
  ];
  const rScale = L.rGlobe / 0.36;
  for (const c of CONTINENTS) {
    const landGeo = makeSmoothBlob(1.0, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.12,
      freq: 2.6,
      scaleX: c.rx * rScale,
      scaleY: c.ry * rScale,
      scaleZ: c.rz * rScale,
      seed: c.seed
    });
    const landMesh = makeMesh(`globe_${c.name}`, landGeo, matLand);
    const pos = sphToVec3(c.lat, c.lon, L.rGlobe - 0.016 * rScale);
    landMesh.position.set(pos[0], pos[1], pos[2]);
    landMesh.lookAt(pos[0] * 2, pos[1] * 2, pos[2] * 2);
    corePivot.add(landMesh);
    landGeo.dispose();
  }

  // Equator brass ring & polar caps on the spinning globe
  const eqRing = makeMesh(
    'globe_equator_band',
    new THREE.TorusGeometry(L.rGlobe + 0.005 * S, 0.0055 * S, 8, 36),
    matBrass
  );
  eqRing.rotation.x = Math.PI / 2;
  corePivot.add(eqRing);

  const polarCapGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.046 * S, 0.016 * S],
    [0.026 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  const capN = makeMesh('globe_polar_cap_n', polarCapGeo, matBrass);
  capN.position.set(0, L.rGlobe - 0.008 * S, 0);
  const capS = makeMesh('globe_polar_cap_s', polarCapGeo, matBrass);
  capS.rotation.x = Math.PI;
  capS.position.set(0, -L.rGlobe + 0.008 * S, 0);
  corePivot.add(capN, capS);
  polarCapGeo.dispose();

  // ---- Great-Circle Glowing Data Arcs & City Node Beacons ----
  const HUBS = [
    { id: 'nyc', lat: 40, lon: -74 },
    { id: 'lon', lat: 51, lon: 0 },
    { id: 'sgp', lat: 2, lon: 104 },
    { id: 'tyo', lat: 36, lon: 140 },
    { id: 'sfo', lat: 37, lon: -122 },
    { id: 'sao', lat: -23, lon: -46 },
    { id: 'dxb', lat: 25, lon: 55 },
    { id: 'syd', lat: -33, lon: 151 },
    { id: 'fra', lat: 50, lon: 9 }
  ];
  const ARC_PAIRS = [
    [0, 1], [1, 6], [6, 2], [2, 3], [3, 4], [0, 5], [2, 7], [1, 8], [4, 0]
  ];

  const activeHubSet = new Set();
  const pulseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  for (let i = 0; i < L.arcCount; i++) {
    const [aIdx, bIdx] = ARC_PAIRS[i % ARC_PAIRS.length];
    activeHubSet.add(aIdx);
    activeHubSet.add(bIdx);

    const pA = new THREE.Vector3(...sphToVec3(HUBS[aIdx].lat, HUBS[aIdx].lon, 1.0)).normalize();
    const pB = new THREE.Vector3(...sphToVec3(HUBS[bIdx].lat, HUBS[bIdx].lon, 1.0)).normalize();
    const dot = clamp(pA.dot(pB), -0.999, 0.999, 0);
    const omega = Math.acos(dot);
    const sinOmega = Math.max(0.001, Math.sin(omega));

    const peakLift = (0.075 + (i % 3) * 0.028) * S;
    const arcPts = [];
    const arcSamples = 16;
    for (let k = 0; k <= arcSamples; k++) {
      const t = k / arcSamples;
      const wA = Math.sin((1 - t) * omega) / sinOmega;
      const wB = Math.sin(t * omega) / sinOmega;
      const dir = new THREE.Vector3(
        pA.x * wA + pB.x * wB,
        pA.y * wA + pB.y * wB,
        pA.z * wA + pB.z * wB
      ).normalize();
      const lift = Math.sin(Math.PI * t) * peakLift;
      const rad = L.rGlobe - 0.010 * S + lift + (t > 0 && t < 1 ? 0.012 * S : 0);
      arcPts.push([dir.x * rad, dir.y * rad, dir.z * rad]);
    }

    const arcGeo = makeTaperedTube(arcPts, [0.0045 * S, 0.0085 * S, 0.0045 * S], 16, 8, { profile: 'round' });
    const arcMesh = makeMesh(`globe_data_arc_${i + 1}`, arcGeo, matDataArc, false);
    corePivot.add(arcMesh);
    arcGeo.dispose();

    const midPt = arcPts[Math.floor(arcSamples * 0.5)];
    const pulseMesh = makeMesh(`globe_arc_pulse_${i + 1}`, pulseGeo, matDataPulse, false);
    pulseMesh.position.set(midPt[0], midPt[1], midPt[2]);
    corePivot.add(pulseMesh);
  }
  pulseGeo.dispose();

  const beaconBaseGeo = new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.018 * S, 10);
  const beaconTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  for (const hIdx of activeHubSet) {
    const hub = HUBS[hIdx];
    const pBase = sphToVec3(hub.lat, hub.lon, L.rGlobe - 0.002 * S);
    const pTip = sphToVec3(hub.lat, hub.lon, L.rGlobe + 0.016 * S);
    const normal = new THREE.Vector3(...pBase).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

    const bBase = makeMesh(`globe_hub_base_${hub.id}`, beaconBaseGeo, matBrass);
    bBase.position.set(pBase[0], pBase[1], pBase[2]);
    bBase.quaternion.copy(quat);
    corePivot.add(bBase);

    const bTip = makeMesh(`globe_hub_pin_${hub.id}`, beaconTipGeo, matDataArc, false);
    bTip.position.set(pTip[0], pTip[1], pTip[2]);
    bTip.quaternion.copy(quat);
    corePivot.add(bTip);
  }
  beaconBaseGeo.dispose();
  beaconTipGeo.dispose();

  // ---- Orbital Telemetry Ring Pivot (Zeroed Rest Pose) ----
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const orbitRing = makeMesh(
    'globe_orbit_track',
    new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, 40),
    matMetal
  );
  orbitRing.rotation.set(Math.PI * 0.42, 0, 0.24);
  ringPivot.add(orbitRing);

  const satGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const satGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const orbitEuler = new THREE.Euler(Math.PI * 0.42, 0, 0.24, 'XYZ');
  for (let s = 0; s < 3; s++) {
    const a = (s * Math.PI * 2) / 3 + 0.4;
    const pt = new THREE.Vector3(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0).applyEuler(orbitEuler);
    const sat = makeMesh(`globe_orbit_sat_${s + 1}`, satGeo, matBrass);
    sat.position.copy(pt);
    sat.lookAt(0, 0, 0);
    ringPivot.add(sat);

    const satCore = makeMesh(`globe_orbit_sat_glow_${s + 1}`, satGlowGeo, matDataArc, false);
    satCore.position.copy(pt).multiplyScalar(1.03);
    ringPivot.add(satCore);
  }
  satGeo.dispose();
  satGlowGeo.dispose();

  if (!L.hasPedestal) {
    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.globeY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRing = makeMesh(
      'globe_floating_gyro_ring',
      new THREE.TorusGeometry(L.rMeridian + 0.015 * S, 0.012 * S, 8, 36),
      matBrass
    );
    gyroRing.rotation.set(-Math.PI * 0.36, 0, -0.32);
    ring2Pivot.add(gyroRing);
  }

  const labelY = L.hasPedestal ? L.globeY + L.rMeridian + 0.14 * S : L.rOrbit + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_arc_globe_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: L.hasPedestal ? 'bottom-center' : 'center',
    shading: meta.shading,
    alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
    rigMetrics: {}
  });
}