// Asset: beach_starfish_prop | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi coastal starfish resting on a sand plinth with tidepool shell, pebbles, driftwood, and bioluminescent night nodes.
// All dimensions, arm counts, and diorama cluster parts are analytically seated on the sand dome with zero floating or overhang.

export const meta = {
  id: 'beach_starfish_prop',
  name: 'Beach Starfish Prop',
  pack: 'tropical_island',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'night_bioluminescence', 'customizable_colorway'],
  sceneTags: ['beach', 'starfish', 'tropical', 'coastal', 'sand', 'tidepool', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Center surface of the coastal sand mound for scatter or ambient sea-spray VFX',
    top_stack: 'Top crown of the starfish disc for placing small pickups or glowing status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_sunset',
      options: ['coral_sunset', 'royal_cobalt', 'golden_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    armCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 5,
      max: 7,
      step: 1
    },
    hasTidepoolCluster: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Sunset Starfish',
      values: { colorway: 'coral_sunset', accentColor: '', armSpan: 0.78, armCount: 5, hasTidepoolCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Sand Starfish',
      values: { colorway: 'golden_ochre', accentColor: '', armSpan: 0.58, armCount: 5, hasTidepoolCluster: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Seven-Arm Reef Star',
      values: { colorway: 'royal_cobalt', accentColor: '', armSpan: 1.02, armCount: 7, hasTidepoolCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Tidepool Star',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', armSpan: 0.82, armCount: 5, hasTidepoolCluster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Six-Arm Sunlit Star',
      values: { colorway: 'coral_sunset', accentColor: '#FF9E2C', armSpan: 0.90, armCount: 6, hasTidepoolCluster: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tropical_conch_shell',
    'coastal_driftwood_log',
    'beach_sand_castle',
    'tropical_coconut_palm'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_sunset', 'royal_cobalt', 'golden_ochre'], 'coral_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.58, 1.02, 0.78);
  const armCount = clampInt(options.armCount, 5, 7, 5);
  const hasTidepoolCluster = options.hasTidepoolCluster !== undefined ? Boolean(options.hasTidepoolCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, armCount, hasTidepoolCluster, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    coral_sunset: { body: '#E85D4A', trim: '#FFF0D6', sand: '#E2C285', shell: '#F5E4D0', glow: '#FF9E2C', baby: '#F28C5E' },
    royal_cobalt: { body: '#2F6FD6', trim: '#DCEEFF', sand: '#DFC690', shell: '#E8ECF4', glow: '#00E5FF', baby: '#5CA4F2' },
    golden_ochre: { body: '#E09838', trim: '#FFF6DC', sand: '#E6CA8E', shell: '#F4E2C8', glow: '#FF70A6', baby: '#EB6E58' }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_sunset;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rArmReach = armSpan * 0.5 * S;
  const rMound = rArmReach * (hasTidepoolCluster ? 1.36 : 1.18);
  const moundH = 0.088 * S;
  const rDisc = rArmReach * 0.34;
  const discH = 0.095 * S;
  const rArmBase = rArmReach * 0.21;
  const rArmTip = rArmReach * 0.062;
  const rSandDollar = 0.092 * S;
  const sandDollarH = 0.022 * S;
  const starOffsetX = hasTidepoolCluster ? -0.055 * S : 0;
  const starOffsetZ = hasTidepoolCluster ? 0.025 * S : 0;

  const L = strictLayout({
    S,
    rArmReach,
    rMound,
    moundH,
    rDisc,
    discH,
    rArmBase,
    rArmTip,
    rSandDollar,
    sandDollarH,
    starOffsetX,
    starOffsetZ,
    armCount,
    hasTidepoolCluster
  });

  const evalMoundY = (wx, wz) => {
    const rNorm = Math.min(1.0, Math.hypot(wx, wz) / L.rMound);
    return L.moundH * (1 - 0.34 * rNorm * rNorm);
  };

  const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'stone',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matStarBody = makeMat('mat_starfish_body', 'organic_skin', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matStarTrim = makeMat('mat_starfish_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matBabyStar = makeMat('mat_baby_starfish', 'organic_skin', {
    color: pal.baby,
    roughness: 0.42,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matShell = makeMat('mat_beach_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.24,
    metalness: 0.12,
    clearcoat: 0.38,
    clearcoatRoughness: 0.22
  });
  const matPebble = makeMat('mat_wet_pebble', 'stone_mineral', {
    color: '#5B6572',
    roughness: 0.26,
    metalness: 0.08,
    microKind: 'stone'
  });
  const matDriftwood = makeMat('mat_beach_driftwood', 'wood_natural', {
    color: '#9A7856',
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark',
    aoMode: 'warm'
  });
  const matWater = makeMat('mat_tidepool_water', 'glass_clear', {
    color: '#6FD4E8',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_biolum_node', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_sunset;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
    if (matByName.mat_starfish_body) matByName.mat_starfish_body.color.set(p.body);
    if (matByName.mat_starfish_trim) matByName.mat_starfish_trim.color.set(p.trim);
    if (matByName.mat_baby_starfish) matByName.mat_baby_starfish.color.set(p.baby);
    if (matByName.mat_beach_shell) matByName.mat_beach_shell.color.set(p.shell);
    if (matByName.mat_biolum_node) {
      matByName.mat_biolum_node.color.set(gHex);
      setDayEmissive(matByName.mat_biolum_node, gHex, 0.16);
      setNightEmissive(matByName.mat_biolum_node, gHex, 1.45);
    }
  });

  // 1. Primary Sand Plinth Mound (flat y = 0 bottom, domed top)
  const moundPts = [
    [0, 0],
    [L.rMound * 0.94, 0],
    [L.rMound, L.moundH * 0.22],
    [L.rMound * 0.96, L.moundH * 0.56],
    [L.rMound * 0.72, L.moundH * 0.82],
    [L.rMound * 0.36, L.moundH * 0.96],
    [0, L.moundH]
  ];
  const moundGeo = makeLatheProfile(moundPts, 28);
  const moundMesh = markNamedPart(makeMesh('sand_mound_base', moundGeo, matSand));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Secondary sand ripples along outer rim for top-down & back-3/4 visual richness
  for (let ri = 0; ri < 2; ri++) {
    const rAng = ri === 0 ? -2.25 : 0.72;
    const rDist = L.rMound * 0.68;
    const ripplePts = [];
    for (let s = 0; s <= 4; s++) {
      const a = rAng + (s - 2) * 0.24;
      const rx = Math.cos(a) * rDist;
      const rz = Math.sin(a) * rDist;
      ripplePts.push([rx, evalMoundY(rx, rz) + 0.002 * S, rz]);
    }
    const rippleGeo = makeTaperedTube(ripplePts, [0.008 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.008 * S], 10, 8, {
      profile: 'round',
      aspect: 0.45,
      normalHint: [0, 1, 0]
    });
    const rippleMesh = makeMesh(`sand_ripple_${ri + 1}`, rippleGeo, matSand);
    animGroup.add(rippleMesh);
    rippleGeo.dispose();
  }

  // 2. Hero Starfish Central Disc & Asymmetric Madreporite
  const starCenterY = evalMoundY(L.starOffsetX, L.starOffsetZ) - 0.012 * S;
  const discPts = [
    [0, 0],
    [L.rDisc * 0.92, 0],
    [L.rDisc, L.discH * 0.35],
    [L.rDisc * 0.78, L.discH * 0.80],
    [L.rDisc * 0.40, L.discH * 0.98],
    [0, L.discH]
  ];
  const discGeo = makeLatheProfile(discPts, 22);
  const discMesh = markNamedPart(makeMesh('starfish_central_disc', discGeo, matStarBody));
  discMesh.position.set(L.starOffsetX, starCenterY, L.starOffsetZ);
  animGroup.add(discMesh);
  discGeo.dispose();

  const crownBeadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const centerCrown = makeMesh('starfish_center_crown', crownBeadGeo, matStarTrim);
  centerCrown.scale.set(1.15, 0.72, 1.15);
  centerCrown.position.set(L.starOffsetX, starCenterY + L.discH - 0.004 * S, L.starOffsetZ);
  animGroup.add(centerCrown);

  // Off-center madreporite sieve button (biological hero asymmetry)
  const madreporite = markNamedPart(makeMesh('starfish_madreporite', crownBeadGeo, matGlow, false));
  madreporite.scale.set(0.88, 0.55, 0.88);
  madreporite.position.set(L.starOffsetX + L.rDisc * 0.34, starCenterY + L.discH * 0.86, L.starOffsetZ + L.rDisc * 0.24);
  animGroup.add(madreporite);

  // 3. Sculpted Starfish Arms, Dorsal Ridge Bands, Chunky Tubercles & Tip Nodes
  const tipNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const tubercleGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const baseStartAngle = Math.PI * 0.5;

  for (let i = 0; i < L.armCount; i++) {
    const theta = baseStartAngle + (i * Math.PI * 2) / L.armCount + (rand() - 0.5) * 0.07;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const perpX = -sinT;
    const perpZ = cosT;
    const waveSign = i % 2 === 0 ? 1 : -1;
    const tipLift = (0.024 + (i % 3) * 0.006) * S;

    const armPts = [];
    const armRadii = [];
    const ridgePts = [];
    const ridgeRadii = [];
    const segs = 5;

    for (let k = 0; k <= segs; k++) {
      const u = k / segs;
      const dist = L.rDisc * 0.30 + u * (L.rArmReach - L.rDisc * 0.30);
      const sway = Math.sin(u * Math.PI) * 0.026 * S * waveSign;
      const wx = L.starOffsetX + cosT * dist + perpX * sway;
      const wz = L.starOffsetZ + sinT * dist + perpZ * sway;
      const rSec = L.rArmBase * Math.pow(1 - u, 0.72) + L.rArmTip * u;
      const groundY = evalMoundY(wx, wz);
      const archLift = Math.pow(u, 2.2) * tipLift;
      const wy = groundY + rSec * 0.50 - 0.010 * S + archLift;

      armPts.push([wx, wy, wz]);
      armRadii.push(rSec);

      if (k >= 1 && k <= segs) {
        const ridgeLift = rSec * 0.68;
        ridgePts.push([wx, wy + ridgeLift, wz]);
        ridgeRadii.push(Math.max(0.008 * S, rSec * 0.24));
      }
    }

    const armGeo = makeTaperedTube(armPts, armRadii, 14, 10, {
      profile: 'round',
      aspect: 0.68,
      normalHint: [0, 1, 0]
    });
    const armMesh = markNamedPart(makeMesh(`starfish_arm_${i + 1}`, armGeo, matStarBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    const ridgeGeo = makeTaperedTube(ridgePts, ridgeRadii, 10, 6, {
      profile: 'round',
      aspect: 0.55,
      normalHint: [0, 1, 0]
    });
    const ridgeMesh = makeMesh(`starfish_arm_ridge_${i + 1}`, ridgeGeo, matStarTrim);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    // Two chunky vinyl tubercles per arm along the dorsal ridge
    for (const [ti, idx] of [[1, 1], [2, 3]]) {
      const pt = armPts[idx];
      const rLocal = armRadii[idx];
      const tub = makeMesh(`starfish_tubercle_${i + 1}_${ti}`, tubercleGeo, matStarTrim);
      const tScale = ti === 1 ? 1.15 : 0.85;
      tub.scale.set(tScale, tScale * 0.72, tScale);
      tub.position.set(pt[0], pt[1] + rLocal * 0.72, pt[2]);
      animGroup.add(tub);
    }

    // Localized bioluminescent tip accent node (<= 10% emissive area)
    const tipPt = armPts[segs - 1];
    const tipR = armRadii[segs - 1];
    const tipNode = makeMesh(`starfish_glow_node_${i + 1}`, tipNodeGeo, matGlow, false);
    tipNode.position.set(tipPt[0], tipPt[1] + tipR * 0.78, tipPt[2]);
    tipNode.rotation.set(0.3 * i, theta, 0.2);
    animGroup.add(tipNode);
  }
  crownBeadGeo.dispose();
  tubercleGeo.dispose();
  tipNodeGeo.dispose();

  // 4. Coastal Sand-Dollar Medallion with Crisp Circular Canvas Decal (unobstructed flat top)
  const sdX = L.rMound * 0.56;
  const sdZ = L.rMound * 0.36;
  const sdY = evalMoundY(sdX, sdZ) - 0.008 * S;
  const sdGeo = makeLatheProfile([
    [0, 0],
    [L.rSandDollar * 0.94, 0],
    [L.rSandDollar, L.sandDollarH * 0.45],
    [L.rSandDollar * 0.88, L.sandDollarH],
    [0, L.sandDollarH]
  ], 20);
  const sandDollar = markNamedPart(makeMesh('beach_sand_dollar', sdGeo, matShell));
  sandDollar.position.set(sdX, sdY, sdZ);
  animGroup.add(sandDollar);
  sdGeo.dispose();

  const matSandDollarDecal = makeCanvasDecal('mat_sand_dollar_motif', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7EAD7';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8A882';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D6B692';
    for (let p = 0; p < 5; p++) {
      const ang = -Math.PI * 0.5 + (p * Math.PI * 2) / 5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rad * 0.38, cy + Math.sin(ang) * rad * 0.38);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, rad * 0.28, rad * 0.11, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#B89570';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });

  mountSurfaceDecal('sand_dollar_petal_decal', sandDollar, matSandDollarDecal, [L.rSandDollar * 1.62, L.rSandDollar * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Tidepool Diorama Cluster (Scallop Shell + Pearl, Tidepool Water, Pebbles, Driftwood & Baby Starfish)
  if (L.hasTidepoolCluster) {
    // Shallow glossy tidepool water lens on the right-rear quadrant
    const poolX = L.rMound * 0.42;
    const poolZ = -L.rMound * 0.30;
    const rPool = L.rMound * 0.34;
    const poolY = evalMoundY(poolX, poolZ) - 0.004 * S;
    const poolGeo = makeLatheProfile([
      [0, 0],
      [rPool, 0],
      [rPool * 0.92, 0.009 * S],
      [0, 0.013 * S]
    ], 22);
    const poolMesh = markNamedPart(makeMesh('tidepool_water_lens', poolGeo, matWater, false));
    poolMesh.position.set(poolX, poolY, poolZ);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    // Sculpted fan scallop shell resting near the tidepool rim
    const shellPts = [
      [-0.032 * S, -0.055 * S],
      [0.032 * S, -0.055 * S],
      [0.082 * S, 0.018 * S],
      [0.056 * S, 0.068 * S],
      [0, 0.084 * S],
      [-0.056 * S, 0.068 * S],
      [-0.082 * S, 0.018 * S]
    ];
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, 0.024 * S, 0.008 * S, {
      axis: 'y',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    }));
    const shX = L.rMound * 0.56;
    const shZ = -L.rMound * 0.14;
    const shY = evalMoundY(shX, shZ) + 0.004 * S;
    const scallopMesh = markNamedPart(makeMesh('beach_scallop_shell', shellGeo, matShell));
    scallopMesh.position.set(shX, shY, shZ);
    scallopMesh.rotation.set(0.18, -0.65, -0.14);
    animGroup.add(scallopMesh);
    shellGeo.dispose();

    // Glowing sea-glass pearl nestled on the scallop shell
    const pearlGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
    const pearlMesh = markNamedPart(makeMesh('tidepool_pearl', pearlGeo, matGlow, false));
    pearlMesh.position.set(shX - 0.008 * S, shY + 0.024 * S, shZ + 0.006 * S);
    animGroup.add(pearlMesh);
    pearlGeo.dispose();

    // Three smooth wet coastal pebbles embedded along the pool & back rim
    const pebbleSpecs = [
      [1, L.rMound * 0.24, -L.rMound * 0.56, 0.058 * S, 1.32, 0.58, 1.05, 0.42],
      [2, L.rMound * 0.62, -L.rMound * 0.42, 0.044 * S, 1.18, 0.64, 0.92, -0.75],
      [3, -L.rMound * 0.54, L.rMound * 0.44, 0.052 * S, 1.25, 0.55, 1.08, 1.12]
    ];
    for (const [pi, px, pz, rPebble, sx, sy, sz, rotY] of pebbleSpecs) {
      const pebGeo = makeSmoothBlob(rPebble, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + pi * 5
      });
      const peb = makeMesh(`beach_pebble_${pi}`, pebGeo, matPebble);
      peb.position.set(px, evalMoundY(px, pz) + rPebble * sy * 0.48 - 0.010 * S, pz);
      peb.rotation.y = rotY;
      animGroup.add(peb);
      pebGeo.dispose();
    }

    // Weathered curved driftwood stick on the back-left quadrant (Hero Asymmetry for back_34)
    const dwPts = [
      [-L.rMound * 0.68, evalMoundY(-L.rMound * 0.68, -L.rMound * 0.16) + 0.016 * S, -L.rMound * 0.16],
      [-L.rMound * 0.52, evalMoundY(-L.rMound * 0.52, -L.rMound * 0.42) + 0.024 * S, -L.rMound * 0.42],
      [-L.rMound * 0.24, evalMoundY(-L.rMound * 0.24, -L.rMound * 0.58) + 0.020 * S, -L.rMound * 0.58],
      [-L.rMound * 0.06, evalMoundY(-L.rMound * 0.06, -L.rMound * 0.64) + 0.014 * S, -L.rMound * 0.64]
    ];
    const dwGeo = makeTaperedTube(dwPts, [0.032 * S, 0.028 * S, 0.022 * S, 0.014 * S], 12, 8, {
      profile: 'round',
      aspect: 0.85,
      normalHint: [0, 1, 0]
    });
    const driftwoodMesh = markNamedPart(makeMesh('beach_driftwood_stick', dwGeo, matDriftwood));
    animGroup.add(driftwoodMesh);
    dwGeo.dispose();

    // Baby companion 5-arm starfish perched near front-left pebble
    const bx = -L.rMound * 0.48;
    const bz = L.rMound * 0.26;
    const by = evalMoundY(bx, bz) - 0.004 * S;
    const babyDiscGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.032 * S, 0.024 * S],
      [0, 0.030 * S]
    ], 14);
    const babyDisc = markNamedPart(makeMesh('baby_starfish_disc', babyDiscGeo, matBabyStar));
    babyDisc.position.set(bx, by, bz);
    animGroup.add(babyDisc);
    babyDiscGeo.dispose();

    for (let bi = 0; bi < 5; bi++) {
      const ba = 0.35 + (bi * Math.PI * 2) / 5;
      const bReach = 0.095 * S;
      const bPts = [
        [bx + Math.cos(ba) * 0.015 * S, by + 0.014 * S, bz + Math.sin(ba) * 0.015 * S],
        [bx + Math.cos(ba) * bReach * 0.55, evalMoundY(bx + Math.cos(ba) * bReach * 0.55, bz + Math.sin(ba) * bReach * 0.55) + 0.010 * S, bz + Math.sin(ba) * bReach * 0.55],
        [bx + Math.cos(ba) * bReach, evalMoundY(bx + Math.cos(ba) * bReach, bz + Math.sin(ba) * bReach) + 0.014 * S, bz + Math.sin(ba) * bReach]
      ];
      const bArmGeo = makeTaperedTube(bPts, [0.022 * S, 0.015 * S, 0.007 * S], 8, 6, {
        profile: 'round',
        aspect: 0.70,
        normalHint: [0, 1, 0]
      });
      const bArm = makeMesh(`baby_starfish_arm_${bi + 1}`, bArmGeo, matBabyStar);
      animGroup.add(bArm);
      bArmGeo.dispose();
    }
  }

  addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.starOffsetX, starCenterY + L.discH + 0.008 * S, L.starOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_starfish_prop',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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