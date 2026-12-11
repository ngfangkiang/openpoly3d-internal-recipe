// Asset: coral_encrusted_amphora | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sunken Mediterranean amphora encrusted with staghorn coral, barnacles, kelp & bioluminescent polyps.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'coral_encrusted_amphora',
  name: 'Coral Encrusted Amphora',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'underwater_scatter', 'loot_source', 'customizable_colorway'],
  sceneTags: ['underwater', 'amphora', 'coral', 'reef', 'sunken', 'ancient', 'pottery', 'bioluminescent'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front seabed approach anchor for underwater diorama placement or diver interaction',
    top_stack: 'Amphora mouth opening for rising bubble emitters, pearl pickups, or treasure glow',
    interior_socket: 'Inside recessed amphora throat cavity for hidden loot or relic drops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aegean_reef',
      options: ['aegean_reef', 'abyssal_biolum', 'sunken_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    amphoraHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    coralDensity: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasWaxStopper: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Aegean Reef Amphora',
      values: { colorway: 'aegean_reef', accentColor: '', amphoraHeight: 0.96, coralDensity: 2, hasWaxStopper: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Sunken Relic',
      values: { colorway: 'sunken_gilded', accentColor: '', amphoraHeight: 0.72, coralDensity: 0, hasWaxStopper: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Overgrown Reef Monolith',
      values: { colorway: 'aegean_reef', accentColor: '#FF6B8B', amphoraHeight: 1.24, coralDensity: 3, hasWaxStopper: false, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Bioluminescent',
      values: { colorway: 'abyssal_biolum', accentColor: '#00E5FF', amphoraHeight: 1.00, coralDensity: 2, hasWaxStopper: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gilded Corked Vessel',
      values: { colorway: 'sunken_gilded', accentColor: '#FF9E2C', amphoraHeight: 0.88, coralDensity: 1, hasWaxStopper: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'sunken_marble_column',
    'giant_pearl_clam',
    'brain_coral_cluster',
    'barnacle_anchor_relic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aegean_reef', 'abyssal_biolum', 'sunken_gilded'], 'aegean_reef');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const amphoraHeight = clamp(options.amphoraHeight, 0.72, 1.24, 0.96);
  const coralDensity = clampInt(options.coralDensity, 0, 3, 2);
  const hasWaxStopper = Boolean(options.hasWaxStopper);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, amphoraHeight, coralDensity, hasWaxStopper, nightMode, scale: scaleVal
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
    aegean_reef: {
      clay: '#B86B4B',
      sand: '#D8BE8A',
      coralPrimary: '#F06A5B',
      coralSecondary: '#3DA69A',
      barnacle: '#E6DEC8',
      kelp: '#2E6F56',
      brass: '#D9A84E',
      wax: '#8C3A32',
      glow: '#4AF2E2',
      motifBg: '#7A432D'
    },
    abyssal_biolum: {
      clay: '#5D6B78',
      sand: '#475361',
      coralPrimary: '#B84CE0',
      coralSecondary: '#2A7F9E',
      barnacle: '#BFC8D1',
      kelp: '#1E5459',
      brass: '#B8A06A',
      wax: '#4E314A',
      glow: '#00E5FF',
      motifBg: '#3A4652'
    },
    sunken_gilded: {
      clay: '#9E6240',
      sand: '#C9AE78',
      coralPrimary: '#E88454',
      coralSecondary: '#4E8C75',
      barnacle: '#EDE4CF',
      kelp: '#3A6B4C',
      brass: '#EBB844',
      wax: '#9E3438',
      glow: '#FF9E2C',
      motifBg: '#6B3D24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aegean_reef;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const amphoraH = amphoraHeight * S;
  const amphoraW = amphoraH * 0.54;
  const plinthH = 0.095 * S;
  const rPlinth = Math.max(0.38 * S, amphoraW * 0.86);
  const amphoraSeatY = plinthH * 0.68;
  const tiltX = 0.075;
  const tiltZ = -0.185;
  const mouthY = amphoraH;
  const L = strictLayout({
    S, amphoraH, amphoraW, plinthH, rPlinth, amphoraSeatY, tiltX, tiltZ, mouthY,
    coralDensity, hasWaxStopper: hasWaxStopper ? 1 : 0
  });

  const matClay = makeMat('mat_amphora_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm',
    aoBottom: 0.56
  });
  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'stone',
    aoMode: 'warm',
    aoBottom: 0.50
  });
  const matCoralPrimary = makeMat('mat_coral_primary', 'primary_surface', {
    color: pal.coralPrimary,
    roughness: 0.48,
    metalness: 0.04,
    aoMode: 'warm',
    aoBottom: 0.62
  });
  const matCoralSecondary = makeMat('mat_coral_secondary', 'secondary_trim', {
    color: pal.coralSecondary,
    roughness: 0.56,
    metalness: 0.03,
    aoMode: 'warm',
    aoBottom: 0.60
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'organic_skin', {
    color: pal.barnacle,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'horn_bone'
  });
  const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
    color: pal.kelp,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_relic', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_wax_cork', 'wood_natural', {
    color: pal.wax,
    roughness: 0.66,
    metalness: 0.03,
    microKind: 'cork'
  });
  const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matBioGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aegean_reef;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralPrimary);
    if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralSecondary);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
    if (matByName.mat_brass_relic) matByName.mat_brass_relic.color.set(p.brass);
    if (matByName.mat_wax_cork) matByName.mat_wax_cork.color.set(p.wax);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.45);
    }
  });

  // 1. Seabed Diorama Plinth & Sand Mound
  const plinthPts = [
    [0, 0],
    [L.rPlinth * 0.94, 0],
    [L.rPlinth * 1.0, L.plinthH * 0.34],
    [L.rPlinth * 0.96, L.plinthH * 0.78],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthPts, lodSeg(24, 14));
  const plinthMesh = markNamedPart(makeMesh('seabed_plinth', plinthGeo, matSand));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rPlinth * 0.68, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.6,
    scaleX: 1.04, scaleY: 0.32, scaleZ: 0.96, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('seabed_sand_mound', moundGeo, matSand));
  moundMesh.position.set(0.015 * S, L.plinthH * 0.92, -0.01 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Seabed chiseled pebbles clamped inside plinth footprint
  const pebbleSpecs = [
    { name: 'seabed_rock_1', r: 0.095 * S, x: -0.24 * S, z: 0.16 * S, sy: 0.62, seed: 31 },
    { name: 'seabed_rock_2', r: 0.078 * S, x: 0.25 * S, z: 0.12 * S, sy: 0.56, seed: 47 },
    { name: 'seabed_rock_3', r: 0.088 * S, x: -0.18 * S, z: -0.22 * S, sy: 0.68, seed: 63 },
    { name: 'seabed_rock_4', r: 0.068 * S, x: 0.20 * S, z: -0.20 * S, sy: 0.58, seed: 79 }
  ];
  for (const ps of pebbleSpecs) {
    const rawRock = makeSmoothBlob(ps.r, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.1, scaleX: 1.15, scaleY: ps.sy, scaleZ: 0.95, seed: ps.seed });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
    const rockMesh = makeMesh(ps.name, rockGeo, matSand);
    const maxR = Math.max(0.05 * S, L.rPlinth * 0.82 - ps.r);
    const dist = Math.hypot(ps.x, ps.z);
    const clampScale = dist > maxR ? maxR / dist : 1.0;
    rockMesh.position.set(ps.x * clampScale, L.plinthH + ps.r * ps.sy * 0.45, ps.z * clampScale);
    rockMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(rockMesh);
    rockGeo.dispose();
  }

  // 2. Hero Amphora Body & Analytical Radius Evaluator
  const amphoraGroup = markNamedPart(makeGroup('amphora_vessel_group'));
  amphoraGroup.position.set(0.015 * S, L.amphoraSeatY, -0.01 * S);
  amphoraGroup.rotation.set(L.tiltX, 0, L.tiltZ);
  animGroup.add(amphoraGroup);

  const profileSamples = [
    [0.00, 0.000],
    [0.05, 0.062],
    [0.12, 0.095],
    [0.24, 0.215],
    [0.38, 0.375],
    [0.52, 0.478],
    [0.64, 0.455],
    [0.73, 0.345],
    [0.80, 0.205],
    [0.88, 0.178],
    [0.94, 0.210],
    [0.97, 0.262],
    [1.00, 0.258]
  ];

  const evalAmphoraR = (uRaw) => {
    const u = Math.max(0, Math.min(1, uRaw));
    for (let i = 0; i < profileSamples.length - 1; i++) {
      const [u0, r0] = profileSamples[i];
      const [u1, r1] = profileSamples[i + 1];
      if (u >= u0 && u <= u1) {
        const t = (u - u0) / Math.max(1e-5, u1 - u0);
        return (r0 + (r1 - r0) * t) * L.amphoraW;
      }
    }
    return profileSamples[profileSamples.length - 1][1] * L.amphoraW;
  };

  const vesselLathePts = profileSamples.map(([u, rFrac]) => [rFrac * L.amphoraW, u * L.amphoraH]);
  // Curl over lip into watertight hollow throat cavity
  vesselLathePts.push(
    [0.205 * L.amphoraW, 1.005 * L.amphoraH],
    [0.158 * L.amphoraW, 0.965 * L.amphoraH],
    [0.138 * L.amphoraW, 0.815 * L.amphoraH],
    [0.0, 0.815 * L.amphoraH]
  );

  const vesselGeo = makeLatheProfile(vesselLathePts, lodSeg(26, 16), null, 38);
  const vesselMesh = markNamedPart(makeMesh('amphora_body', vesselGeo, matClay));
  amphoraGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Sculpted relief collars around neck base and shoulder
  const collarSpecs = [
    { name: 'amphora_neck_collar', u: 0.805, rTube: 0.017 * S },
    { name: 'amphora_shoulder_band', u: 0.685, rTube: 0.014 * S },
    { name: 'amphora_lip_trim', u: 0.975, rTube: 0.015 * S }
  ];
  for (const cs of collarSpecs) {
    const rRing = evalAmphoraR(cs.u) + cs.rTube * 0.42;
    const ringGeo = new THREE.TorusGeometry(rRing, cs.rTube, 8, lodSeg(24, 14));
    const ringMesh = makeMesh(cs.name, ringGeo, cs.u > 0.9 ? matClay : matBrass);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, cs.u * L.amphoraH, 0);
    amphoraGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Twin sweeping Mediterranean strap handles
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const rNeck = evalAmphoraR(0.90);
    const rShldr = evalAmphoraR(0.67);
    const handlePts = [
      [sgn * (rNeck - 0.018 * S), 0.905 * L.amphoraH, 0],
      [sgn * (rNeck + 0.088 * S), 0.915 * L.amphoraH, 0],
      [sgn * (rShldr + 0.072 * S), 0.815 * L.amphoraH, 0],
      [sgn * (rShldr + 0.032 * S), 0.705 * L.amphoraH, 0],
      [sgn * (rShldr - 0.022 * S), 0.645 * L.amphoraH, 0]
    ];
    const handleRadii = [0.024 * S, 0.026 * S, 0.023 * S, 0.026 * S, 0.028 * S];
    const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(16, 10), lodSeg(10, 6), {
      profile: 'd_trim',
      aspect: 1.38,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`amphora_handle_${sideTag}`, handleGeo, matClay));
    amphoraGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 512px Painted Grecian Maritime Motif Decals (front + back)
  const matMotifDecal = makeCanvasDecal('mat_amphora_motif_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.motifBg,
      primaryColor: pal.brass,
      accentColor: pal.barnacle,
      transparentBg: true
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.14, clipCircle: true });

  const decalSize = L.amphoraW * 0.44;
  mountSurfaceDecal('amphora_front_medallion', vesselMesh, matMotifDecal, [decalSize, decalSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.04 * L.amphoraH],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: amphoraGroup
  });
  mountSurfaceDecal('amphora_back_medallion', vesselMesh, matMotifDecal, [decalSize * 0.88, decalSize * 0.88], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.03 * L.amphoraH],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: amphoraGroup
  });

  // 3. Mouth Contents: Sealed Wax Stopper OR Sunken Treasure Coins & Pearl
  if (hasWaxStopper) {
    const rPlugTop = 0.195 * L.amphoraW;
    const rPlugBot = 0.142 * L.amphoraW;
    const stopperPts = [
      [0, 0.88 * L.amphoraH],
      [rPlugBot, 0.88 * L.amphoraH],
      [rPlugTop * 0.94, 1.00 * L.amphoraH],
      [rPlugTop * 1.12, 1.045 * L.amphoraH],
      [rPlugTop * 0.96, 1.085 * L.amphoraH],
      [0, 1.095 * L.amphoraH]
    ];
    const stopperGeo = makeLatheProfile(stopperPts, lodSeg(18, 12));
    const stopperMesh = markNamedPart(makeMesh('amphora_wax_stopper', stopperGeo, matWax));
    amphoraGroup.add(stopperMesh);
    stopperGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.052 * S, 0.012 * S], [0.044 * S, 0.022 * S], [0, 0.024 * S]
    ], 14));
    const sealMesh = makeMesh('amphora_brass_seal', sealGeo, matBrass);
    sealMesh.position.set(0, 1.09 * L.amphoraH, 0.006 * S);
    amphoraGroup.add(sealMesh);
    sealGeo.dispose();

    const twineGeo = new THREE.TorusGeometry(0.185 * L.amphoraW, 0.013 * S, 8, 18);
    const twineMesh = makeMesh('amphora_stopper_twine', twineGeo, matBarnacle);
    twineMesh.rotation.x = Math.PI / 2;
    twineMesh.position.set(0, 0.955 * L.amphoraH, 0);
    amphoraGroup.add(twineMesh);
    twineGeo.dispose();
  } else {
    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S], [0.035 * S, 0.014 * S], [0, 0.014 * S]
    ], 12));
    const coinSpots = [
      [-0.032 * S, 0.935 * L.amphoraH, 0.025 * S, 0.35, 0.2],
      [0.038 * S, 0.945 * L.amphoraH, -0.015 * S, -0.28, 0.4],
      [-0.012 * S, 0.960 * L.amphoraH, -0.028 * S, 0.42, -0.3],
      [0.022 * S, 0.975 * L.amphoraH, 0.028 * S, -0.35, 0.15]
    ];
    for (const [ci, [cx, cy, cz, rx, rz]] of coinSpots.entries()) {
      const coin = makeMesh(`amphora_gold_coin_${ci + 1}`, coinGeo, matBrass);
      coin.position.set(cx, cy, cz);
      coin.rotation.set(rx, ci * 1.1, rz);
      amphoraGroup.add(coin);
    }
    coinGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.044 * S, 14, 10);
    const pearlMesh = markNamedPart(makeMesh('amphora_mouth_pearl', pearlGeo, matBioGlow, false));
    pearlMesh.position.set(-0.008 * S, 0.975 * L.amphoraH, 0.005 * S);
    amphoraGroup.add(pearlMesh);
    pearlGeo.dispose();
  }

  // 4. Barnacle Clusters (Embedded onto Amphora Surface via evalAmphoraR)
  const barnacleGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.029 * S, 0.022 * S],
    [0.021 * S, 0.034 * S],
    [0.013 * S, 0.032 * S],
    [0.010 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);

  const barnacleAnchors = [
    { u: 0.46, az: 0.55, sc: 1.05 },
    { u: 0.42, az: 0.72, sc: 0.82 },
    { u: 0.50, az: 0.85, sc: 0.70 },
    { u: 0.58, az: -1.15, sc: 1.15 },
    { u: 0.62, az: -1.38, sc: 0.88 },
    { u: 0.36, az: -2.35, sc: 1.00 },
    { u: 0.54, az: 2.65, sc: 0.92 },
    { u: 0.72, az: -0.62, sc: 0.78 },
    { u: 0.44, az: 1.95, sc: 0.86 },
    { u: 0.65, az: 2.15, sc: 0.74 }
  ];
  const barnacleLimit = coralDensity === 0 ? 6 : barnacleAnchors.length;
  for (let i = 0; i < barnacleLimit; i++) {
    const ba = barnacleAnchors[i];
    const rSurf = evalAmphoraR(ba.u) - 0.010 * S;
    const bx = Math.sin(ba.az) * rSurf;
    const bz = Math.cos(ba.az) * rSurf;
    const by = ba.u * L.amphoraH;
    const barn = makeMesh(`amphora_barnacle_${i + 1}`, barnacleGeo, matBarnacle);
    barn.position.set(bx, by, bz);
    barn.scale.setScalar(ba.sc);
    barn.lookAt(bx * 2.2, by + 0.06 * S, bz * 2.2);
    barn.rotateX(Math.PI / 2);
    amphoraGroup.add(barn);
  }
  barnacleGeo.dispose();

  // 5. Coral Encrustations & Reef Flora (Driven by coralDensity 1..3)
  if (coralDensity >= 1) {
    // Hero branching staghorn coral on upper-left shoulder (makeImplicitBlob)
    const rSh = evalAmphoraR(0.64);
    const stagAnchor = [rSh * 0.74, 0.63 * L.amphoraH, rSh * 0.54];
    const stagGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [0.11 * S, 0.14 * S, 0.05 * S], r: [0.052 * S, 0.036 * S] },
      { op: 'add', a: [0.09 * S, 0.12 * S, 0.04 * S], b: [0.19 * S, 0.26 * S, 0.08 * S], r: [0.036 * S, 0.025 * S] },
      { op: 'add', a: [0.06 * S, 0.09 * S, 0.03 * S], b: [0.03 * S, 0.25 * S, 0.11 * S], r: [0.034 * S, 0.024 * S] },
      { op: 'add', a: [0.12 * S, 0.16 * S, 0.05 * S], b: [0.23 * S, 0.19 * S, -0.03 * S], r: [0.032 * S, 0.022 * S] },
      { op: 'add', a: [0.02 * S, 0.03 * S, 0.01 * S], b: [0.15 * S, 0.05 * S, 0.11 * S], r: [0.038 * S, 0.024 * S] }
    ], { resolution: lodSeg(22, 14), blend: 0.032 * S, noiseAmp: 0.005 * S, noiseFreq: 6.0, seed: 101 });
    const stagMesh = markNamedPart(makeMesh('coral_staghorn_hero', stagGeo, matCoralPrimary));
    stagMesh.position.set(stagAnchor[0], stagAnchor[1], stagAnchor[2]);
    amphoraGroup.add(stagMesh);
    stagGeo.dispose();

    // Cluster of 3 chunky organ-pipe tube sponges on front-right seabed
    const spongeSpecs = [
      { name: 'reef_tube_sponge_1', h: 0.22 * S, r: 0.048 * S, x: 0.23 * S, z: 0.14 * S, tx: 0.12, tz: -0.18 },
      { name: 'reef_tube_sponge_2', h: 0.17 * S, r: 0.040 * S, x: 0.28 * S, z: 0.07 * S, tx: -0.08, tz: -0.26 },
      { name: 'reef_tube_sponge_3', h: 0.13 * S, r: 0.034 * S, x: 0.18 * S, z: 0.19 * S, tx: 0.22, tz: -0.10 }
    ];
    for (const sp of spongeSpecs) {
      const spGeo = makeLatheProfile([
        [0, 0],
        [sp.r * 0.92, 0],
        [sp.r * 1.08, sp.h * 0.45],
        [sp.r * 0.96, sp.h * 0.88],
        [sp.r * 0.88, sp.h],
        [sp.r * 0.56, sp.h],
        [sp.r * 0.48, sp.h * 0.72],
        [0, sp.h * 0.72]
      ], 14);
      const spMesh = makeMesh(sp.name, spGeo, matCoralSecondary);
      spMesh.position.set(sp.x, L.plinthH * 0.86, sp.z);
      spMesh.rotation.set(sp.tx, 0, sp.tz);
      animGroup.add(spMesh);
      spGeo.dispose();
    }
  }

  if (coralDensity >= 2) {
    // Plump brain coral dome on front-left plinth
    const brainGeo = makeSmoothBlob(0.125 * S, {
      wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 5.8,
      scaleX: 1.15, scaleY: 0.76, scaleZ: 1.05, seed: 211
    });
    const brainMesh = markNamedPart(makeMesh('coral_brain_dome', brainGeo, matCoralSecondary));
    brainMesh.position.set(-0.21 * S, L.plinthH + 0.048 * S, 0.14 * S);
    animGroup.add(brainMesh);
    brainGeo.dispose();

    // Swaying ocean kelp ribbons rising behind the amphora for back-3/4 richness
    const kelpSpecs = [
      { name: 'seabed_kelp_1', x: -0.15 * S, z: -0.19 * S, h: 0.68 * S, swayX: -0.09 * S, swayZ: -0.06 * S },
      { name: 'seabed_kelp_2', x: 0.06 * S, z: -0.23 * S, h: 0.78 * S, swayX: 0.08 * S, swayZ: -0.08 * S },
      { name: 'seabed_kelp_3', x: 0.19 * S, z: -0.15 * S, h: 0.54 * S, swayX: 0.11 * S, swayZ: 0.04 * S }
    ];
    for (const ks of kelpSpecs) {
      const kPts = [
        [ks.x, L.plinthH * 0.72, ks.z],
        [ks.x + ks.swayX * 0.4, L.plinthH + ks.h * 0.33, ks.z + ks.swayZ * 0.4],
        [ks.x - ks.swayX * 0.3, L.plinthH + ks.h * 0.68, ks.z + ks.swayZ * 0.7],
        [ks.x + ks.swayX, L.plinthH + ks.h, ks.z + ks.swayZ]
      ];
      const kGeo = makeTaperedTube(kPts, [0.028 * S, 0.036 * S, 0.026 * S, 0.008 * S], lodSeg(14, 8), 8, {
        profile: 'ribbon',
        aspect: 2.4,
        normalHint: [0, 0, 1],
        capEnds: true
      });
      const kMesh = makeMesh(ks.name, kGeo, matKelp);
      animGroup.add(kMesh);
      kGeo.dispose();
    }

    // Localized bioluminescent coral polyps (<= 10% accent rule)
    const polypGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const polypAnchors = [
      { u: 0.66, az: 0.68, sc: 1.15 },
      { u: 0.70, az: 0.95, sc: 0.90 },
      { u: 0.56, az: 0.42, sc: 0.85 },
      { u: 0.60, az: -0.88, sc: 1.05 },
      { u: 0.48, az: -2.10, sc: 0.95 }
    ];
    for (const [pi, pa] of polypAnchors.entries()) {
      const rP = evalAmphoraR(pa.u) + 0.004 * S;
      const polyp = makeMesh(`biolum_polyp_${pi + 1}`, polypGeo, matBioGlow, false);
      polyp.position.set(Math.sin(pa.az) * rP, pa.u * L.amphoraH, Math.cos(pa.az) * rP);
      polyp.scale.setScalar(pa.sc);
      amphoraGroup.add(polyp);
    }
    polypGeo.dispose();
  }

  if (coralDensity >= 3) {
    // Grand back-right staghorn crown (makeImplicitBlob)
    const rBack = evalAmphoraR(0.58);
    const crownGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [-0.14 * S, 0.16 * S, -0.06 * S], r: [0.055 * S, 0.038 * S] },
      { op: 'add', a: [-0.11 * S, 0.13 * S, -0.05 * S], b: [-0.24 * S, 0.30 * S, -0.09 * S], r: [0.038 * S, 0.024 * S] },
      { op: 'add', a: [-0.08 * S, 0.11 * S, -0.04 * S], b: [-0.05 * S, 0.31 * S, -0.15 * S], r: [0.036 * S, 0.023 * S] },
      { op: 'add', a: [-0.15 * S, 0.20 * S, -0.06 * S], b: [-0.27 * S, 0.21 * S, 0.04 * S], r: [0.032 * S, 0.021 * S] }
    ], { resolution: lodSeg(20, 14), blend: 0.030 * S, noiseAmp: 0.005 * S, noiseFreq: 6.2, seed: 307 });
    const crownMesh = markNamedPart(makeMesh('coral_staghorn_crown', crownGeo, matCoralPrimary));
    crownMesh.position.set(-rBack * 0.72, 0.58 * L.amphoraH, -rBack * 0.52);
    amphoraGroup.add(crownMesh);
    crownGeo.dispose();

    // Stylized gorgonian sea fan on back-left plinth
    const fanPts = [
      [-0.02 * S, 0], [0.02 * S, 0], [0.08 * S, 0.10 * S], [0.16 * S, 0.24 * S],
      [0.10 * S, 0.34 * S], [0.03 * S, 0.26 * S], [0, 0.38 * S], [-0.04 * S, 0.26 * S],
      [-0.11 * S, 0.33 * S], [-0.16 * S, 0.22 * S], [-0.08 * S, 0.10 * S]
    ];
    const fanGeo = makeBeveledExtrude(fanPts, 0.018 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    });
    const fanMesh = markNamedPart(makeMesh('reef_sea_fan', fanGeo, matCoralPrimary));
    fanMesh.position.set(-0.24 * S, L.plinthH * 0.85, -0.14 * S);
    fanMesh.rotation.set(-0.12, 0.65, 0.15);
    animGroup.add(fanMesh);
    fanGeo.dispose();

    // Miniature pearl clam nestled on front-right seabed
    const shellGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.072 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 6.0, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.10, seed: 409
    }));
    const shellBot = makeMesh('clam_valve_bot', shellGeo, matBarnacle);
    shellBot.position.set(0.11 * S, L.plinthH + 0.024 * S, 0.23 * S);
    shellBot.rotation.set(0.08, -0.35, 0);
    animGroup.add(shellBot);

    const shellTop = makeMesh('clam_valve_top', shellGeo, matBarnacle);
    shellTop.position.set(0.10 * S, L.plinthH + 0.068 * S, 0.20 * S);
    shellTop.rotation.set(-0.62, -0.35, 0);
    animGroup.add(shellTop);
    shellGeo.dispose();

    const clamPearlGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const clamPearl = makeMesh('clam_glow_pearl', clamPearlGeo, matBioGlow, false);
    clamPearl.position.set(0.11 * S, L.plinthH + 0.044 * S, 0.225 * S);
    animGroup.add(clamPearl);
    clamPearlGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0.02 * S, L.rPlinth + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', amphoraGroup, [0, L.mouthY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', amphoraGroup, [0, L.mouthY - 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(vesselMesh, {
    name: 'col_amphora_body',
    type: 'capsule',
    parentNode: amphoraGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_reef_plinth',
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