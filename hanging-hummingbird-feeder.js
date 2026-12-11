// Asset: hanging_hummingbird_feeder | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Solar-lit fluted glass hanging hummingbird feeder with ant-moat, radial flower ports, optional perch ring & brass cage ribs
export const meta = {
  id: 'hanging_hummingbird_feeder',
  name: 'Hanging Hummingbird Feeder',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'hanging',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_outdoor', 'hanging_prop', 'luminaire_solar', 'customizable_colorway'],
  sceneTags: ['garden', 'birdfeeder', 'hummingbird', 'cozy', 'outdoor', 'hanging', 'solar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hang_mount: 'Top S-hook attachment point for shepherd hooks, tree branches, or porch eaves',
    perch_slot_1: 'Right-side perch anchor for visiting hummingbirds or small garden accents',
    perch_slot_2: 'Left-side perch anchor for visiting hummingbirds or small garden accents',
    top_stack: 'Crown of solar dome cap for optional status or weather VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ruby_copper',
      options: ['ruby_copper', 'botanical_brass', 'cobalt_garden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nectarLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.20,
      max: 0.90,
      step: 0.05
    },
    portCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasPerchRing: {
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
      label: 'Ruby Copper Garden Feeder',
      values: { colorway: 'ruby_copper', accentColor: '', nectarLevel: 0.70, portCount: 5, hasPerchRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Port Mini Feeder',
      values: { colorway: 'botanical_brass', accentColor: '', nectarLevel: 0.35, portCount: 4, hasPerchRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Port Conservatory Feeder',
      values: { colorway: 'cobalt_garden', accentColor: '', nectarLevel: 0.85, portCount: 6, hasPerchRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Solar Dusk Lantern Feeder',
      values: { colorway: 'ruby_copper', accentColor: '#FF9E2C', nectarLevel: 0.75, portCount: 5, hasPerchRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Perchless Botanical Terracotta',
      values: { colorway: 'botanical_brass', accentColor: '#FFD166', nectarLevel: 0.55, portCount: 6, hasPerchRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'garden_shepherd_hook',
    'wooden_birdhouse_prop',
    'hanging_glass_lantern',
    'ceramic_garden_birdbath'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ruby_copper', 'botanical_brass', 'cobalt_garden'], 'ruby_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nectarLevel = clamp(options.nectarLevel, 0.20, 0.90, 0.70);
  const portCount = clampInt(options.portCount, 4, 6, 5);
  const hasPerchRing = options.hasPerchRing !== undefined ? Boolean(options.hasPerchRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, nectarLevel, portCount, hasPerchRing, nightMode, scale: scaleVal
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
    ruby_copper: {
      enamel: '#C83242',
      ceramic: '#F3E8D5',
      metal: '#C97B4B',
      darkMetal: '#463832',
      petal: '#F6C23E',
      nectar: '#D92E46',
      glass: '#E6F5FC',
      led: '#FFAE42'
    },
    botanical_brass: {
      enamel: '#3A7D56',
      ceramic: '#EFE4CE',
      metal: '#D4A24C',
      darkMetal: '#3E433B',
      petal: '#FF8A5B',
      nectar: '#E07A2F',
      glass: '#E9F7F0',
      led: '#FFD166'
    },
    cobalt_garden: {
      enamel: '#2C5FA8',
      ceramic: '#F4F1EA',
      metal: '#BFC9D6',
      darkMetal: '#343D4B',
      petal: '#FF5E7E',
      nectar: '#E33B6B',
      glass: '#DCEEFF',
      led: '#64DFDF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ruby_copper;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const finialH = 0.068 * S;
  const basinBotY = 0.056 * S;
  const basinH = 0.088 * S;
  const basinMidY = basinBotY + 0.046 * S;
  const basinTopY = basinBotY + basinH;
  const rBasin = 0.145 * S;
  const rCollar = 0.064 * S;
  const collarBotY = basinTopY - 0.014 * S;
  const collarH = 0.052 * S;
  const collarTopY = collarBotY + collarH;
  const bottleBotY = collarTopY - 0.014 * S;
  const bottleH = 0.235 * S;
  const bottleTopY = bottleBotY + bottleH;
  const rBottle = 0.096 * S;
  const rBottleNeck = 0.054 * S;
  const capBotY = bottleTopY - 0.018 * S;
  const capH = 0.086 * S;
  const capTopY = capBotY + capH;
  const rCap = 0.118 * S;
  const rSolarFlat = 0.056 * S;
  const bailY = capTopY + 0.014 * S;
  const moatBotY = 0.568 * S;
  const moatH = 0.046 * S;
  const moatTopY = moatBotY + moatH;
  const rMoat = 0.036 * S;
  const hookEyeY = 0.642 * S;
  const hookTopY = 0.745 * S;
  const rPerch = 0.192 * S;
  const perchY = basinBotY + 0.034 * S;
  const rPortRing = 0.114 * S;
  const portY = basinMidY + 0.025 * S;

  const L = strictLayout({
    S, finialH, basinBotY, basinH, basinMidY, basinTopY, rBasin, rCollar,
    collarBotY, collarH, collarTopY, bottleBotY, bottleH, bottleTopY,
    rBottle, rBottleNeck, capBotY, capH, capTopY, rCap, rSolarFlat,
    bailY, moatBotY, moatH, moatTopY, rMoat, hookEyeY, hookTopY,
    rPerch, perchY, rPortRing, portY, nectarLevel, portCount, hasPerchRing
  });

  const matEnamel = makeMat('mat_feeder_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.40,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matCeramic = makeMat('mat_feeder_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matMetal = makeMat('mat_feeder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_feeder_dark_metal', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.58,
    metalness: 0.34,
    hdrMetalness: 0.62
  });
  const matPetal = makeMat('mat_feeder_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.46,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_feeder_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matNectar = makeMat('mat_feeder_nectar', 'primary_surface', {
    color: pal.nectar,
    roughness: 0.12,
    metalness: 0.06,
    emissive: pal.nectar,
    emissiveIntensity: nightMode ? 0.38 : 0.0,
    dayEmissive: pal.nectar,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.nectar,
    nightEmissiveIntensity: 0.38
  });
  const matLed = makeMat('mat_feeder_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_feeder_water', 'glass_clear', {
    color: '#6AC6E8',
    roughness: 0.08,
    metalness: 0.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ruby_copper;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_feeder_enamel) matByName.mat_feeder_enamel.color.set(p.enamel);
    if (matByName.mat_feeder_ceramic) matByName.mat_feeder_ceramic.color.set(p.ceramic);
    if (matByName.mat_feeder_metal) matByName.mat_feeder_metal.color.set(p.metal);
    if (matByName.mat_feeder_dark_metal) matByName.mat_feeder_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_feeder_petal) matByName.mat_feeder_petal.color.set(p.petal);
    if (matByName.mat_feeder_glass) matByName.mat_feeder_glass.color.set(p.glass);
    if (matByName.mat_feeder_nectar) {
      matByName.mat_feeder_nectar.color.set(p.nectar);
      setDayEmissive(matByName.mat_feeder_nectar, p.nectar, 0.0);
      setNightEmissive(matByName.mat_feeder_nectar, p.nectar, 0.38);
    }
    if (matByName.mat_feeder_led) {
      matByName.mat_feeder_led.color.set(lHex);
      setDayEmissive(matByName.mat_feeder_led, lHex, 0.12);
      setNightEmissive(matByName.mat_feeder_led, lHex, 1.45);
    }
  });

  const toSwayY = (wy) => wy - L.hookEyeY;
  const radialSegHi = lodSeg(20, 12);
  const radialSegMid = lodSeg(14, 10);

  // Stationary top S-hook anchored on animGroup
  const hookPts = [
    [0, L.hookEyeY - 0.012 * S, 0.014 * S],
    [0, L.hookEyeY - 0.006 * S, 0.002 * S],
    [0, L.hookEyeY + 0.014 * S, -0.012 * S],
    [0, L.hookEyeY + 0.044 * S, 0],
    [0, L.hookEyeY + 0.074 * S, 0.018 * S],
    [0, L.hookTopY, 0.002 * S],
    [0, L.hookTopY - 0.014 * S, -0.022 * S],
    [0, L.hookTopY - 0.036 * S, -0.024 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0055 * S, lodSeg(18, 12), lodSeg(8, 6), { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('feeder_top_s_hook', hookGeo, matMetal));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Swinging feeder root pivot at top hook eyelet (Zeroed Rest Pose)
  const feederSwayPivot = markNamedPart(mountPivotAtLocal('feeder_sway_pivot', animGroup, [0, L.hookEyeY, 0], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));

  // Ant-moat top stem & eyelet
  const moatStemGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0],
    [0.0055 * S, 0.056 * S],
    [0.009 * S, 0.062 * S],
    [0, 0.066 * S]
  ], lodSeg(10, 8));
  const moatStem = makeMesh('feeder_moat_stem', moatStemGeo, matMetal);
  moatStem.position.set(0, toSwayY(L.moatBotY + 0.010 * S), 0);
  feederSwayPivot.add(moatStem);
  moatStemGeo.dispose();

  const topEyeGeo = new THREE.TorusGeometry(0.011 * S, 0.0036 * S, 8, 14);
  const topEye = makeMesh('feeder_moat_eyelet', topEyeGeo, matMetal);
  topEye.position.set(0, toSwayY(L.hookEyeY), 0);
  feederSwayPivot.add(topEye);
  topEyeGeo.dispose();

  // Ant-moat cup & water pool
  const moatGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.012 * S, -0.004 * S],
    [0.018 * S, 0.004 * S],
    [L.rMoat * 0.92, 0.018 * S],
    [L.rMoat, L.moatH - 0.004 * S],
    [L.rMoat * 1.05, L.moatH],
    [L.rMoat * 0.86, L.moatH],
    [L.rMoat * 0.80, 0.014 * S],
    [0, 0.014 * S]
  ], radialSegMid);
  const moatMesh = markNamedPart(makeMesh('feeder_ant_moat', moatGeo, matMetal));
  moatMesh.position.set(0, toSwayY(L.moatBotY), 0);
  feederSwayPivot.add(moatMesh);
  moatGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rMoat * 0.80, 0],
    [L.rMoat * 0.80, 0.006 * S],
    [0, 0.006 * S]
  ], radialSegMid);
  const waterMesh = makeMesh('feeder_moat_water', waterGeo, matWater, false);
  waterMesh.position.set(0, toSwayY(L.moatBotY + 0.032 * S), 0);
  feederSwayPivot.add(waterMesh);
  waterGeo.dispose();

  // 3 interlocking brass chain links bridging ant-moat to solar cap bail
  const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
  for (let i = 0; i < 3; i++) {
    const link = makeMesh(`feeder_chain_link_${i + 1}`, linkGeo, matMetal);
    link.scale.set(0.78, 1.18, 1.0);
    link.position.set(0, toSwayY(L.bailY + (0.024 + i * 0.020) * S), 0);
    if (i % 2 === 1) link.rotation.y = Math.PI * 0.5;
    feederSwayPivot.add(link);
  }
  linkGeo.dispose();

  // Solar cap bail ring
  const bailGeo = new THREE.TorusGeometry(0.020 * S, 0.0048 * S, 8, 16);
  const bailMesh = makeMesh('feeder_cap_bail', bailGeo, matMetal);
  bailMesh.position.set(0, toSwayY(L.bailY), 0);
  feederSwayPivot.add(bailMesh);
  bailGeo.dispose();

  // Sculpted solar weather-shield dome cap
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.88, 0],
    [L.rCap, 0.008 * S],
    [L.rCap * 0.96, 0.024 * S],
    [L.rCap * 0.84, 0.052 * S],
    [L.rSolarFlat * 1.14, L.capH - 0.008 * S],
    [L.rSolarFlat, L.capH],
    [0, L.capH]
  ], radialSegHi);
  const capMesh = markNamedPart(makeMesh('feeder_solar_cap', capGeo, matMetal));
  capMesh.position.set(0, toSwayY(L.capBotY), 0);
  feederSwayPivot.add(capMesh);
  capGeo.dispose();

  // Recessed solar cell bezel ring on top of dome cap
  const solarBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rSolarFlat * 0.98, 0],
    [L.rSolarFlat * 0.98, 0.009 * S],
    [L.rSolarFlat * 0.84, 0.009 * S],
    [L.rSolarFlat * 0.84, 0.005 * S],
    [0, 0.005 * S]
  ], radialSegMid);
  const solarBezel = markNamedPart(makeMesh('feeder_solar_bezel', solarBezelGeo, matDarkMetal));
  solarBezel.position.set(0, toSwayY(L.capTopY - 0.003 * S), 0);
  feederSwayPivot.add(solarBezel);
  solarBezelGeo.dispose();

  // Circular photovoltaic solar panel decal on +Y face (top-down polish)
  const matSolarDecal = makeCanvasDecal('mat_feeder_solar_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#182842';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B6496';
    ctx2d.lineWidth = 4;
    for (let g = 1; g < 6; g++) {
      const p = (w / 6) * g;
      ctx2d.beginPath();
      ctx2d.moveTo(p, 0);
      ctx2d.lineTo(p, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, p);
      ctx2d.lineTo(w, p);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#8FB8E8';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.35 });
  mountSurfaceDecal('feeder_solar_panel_decal', solarBezel, matSolarDecal, [L.rSolarFlat * 1.56, L.rSolarFlat * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: feederSwayPivot
  });

  // 6 chunky domed brass rivets around cap skirt
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rivet = makeMesh(`feeder_cap_rivet_${i + 1}`, rivetGeo, matDarkMetal);
    rivet.position.set(Math.cos(a) * L.rCap * 0.96, toSwayY(L.capBotY + 0.016 * S), Math.sin(a) * L.rCap * 0.96);
    feederSwayPivot.add(rivet);
  }
  rivetGeo.dispose();

  // Underside solar LED diffuser lens illuminating the glass reservoir
  const ledGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.022 * S, -0.016 * S],
    [0.032 * S, -0.004 * S],
    [0.034 * S, 0.012 * S],
    [0, 0.012 * S]
  ], radialSegMid);
  const ledMesh = markNamedPart(makeMesh('feeder_solar_led_lens', ledGeo, matLed, false));
  ledMesh.position.set(0, toSwayY(L.capBotY + 0.004 * S), 0);
  feederSwayPivot.add(ledMesh);
  ledGeo.dispose();

  // Helper profile radius for blown-glass nectar bottle
  const evalBottleR = (u) => {
    if (u <= 0.12) return L.rBottleNeck + (L.rBottle * 0.88 - L.rBottleNeck) * (u / 0.12);
    if (u <= 0.50) return L.rBottle * (0.88 + 0.12 * Math.sin(((u - 0.12) / 0.38) * Math.PI * 0.5));
    if (u <= 0.88) return L.rBottle * (1.0 - 0.34 * ((u - 0.50) / 0.38));
    return L.rBottle * 0.66 - (L.rBottle * 0.66 - L.rBottleNeck * 0.96) * ((u - 0.88) / 0.12);
  };

  // Clear blown-glass nectar reservoir bottle
  const bottleProfile = [[0, 0]];
  const bottleSteps = 10;
  for (let i = 0; i <= bottleSteps; i++) {
    const u = i / bottleSteps;
    bottleProfile.push([evalBottleR(u), u * L.bottleH]);
  }
  bottleProfile.push([0, L.bottleH]);
  const bottleGeo = makeLatheProfile(bottleProfile, radialSegHi);
  const bottleMesh = markNamedPart(makeMesh('feeder_glass_bottle', bottleGeo, matGlass, false));
  bottleMesh.position.set(0, toSwayY(L.bottleBotY), 0);
  feederSwayPivot.add(bottleMesh);
  bottleGeo.dispose();

  // Inner opaque glossy nectar liquid scaled to nectarLevel
  const nectarBotOffset = 0.016 * S;
  const maxNectarH = L.bottleH - 0.044 * S;
  const nectarH = clamp(maxNectarH * L.nectarLevel, 0.036 * S, maxNectarH);
  const nectarProfile = [[0, 0]];
  const nectarSteps = 6;
  for (let i = 0; i <= nectarSteps; i++) {
    const localY = (i / nectarSteps) * nectarH;
    const u = (nectarBotOffset + localY) / L.bottleH;
    nectarProfile.push([evalBottleR(u) * 0.84, localY]);
  }
  nectarProfile.push([0, nectarH]);
  const nectarGeo = makeLatheProfile(nectarProfile, radialSegMid);
  const nectarMesh = markNamedPart(makeMesh('feeder_nectar_liquid', nectarGeo, matNectar, false));
  nectarMesh.position.set(0, toSwayY(L.bottleBotY + nectarBotOffset), 0);
  feederSwayPivot.add(nectarMesh);
  nectarGeo.dispose();

  // 6 vintage conservatory vertical brass cage ribs hugging the glass bottle
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const ribPts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const rad = evalBottleR(u) + 0.0045 * S;
      const wy = L.bottleBotY - 0.006 * S + u * (L.bottleH + 0.012 * S);
      ribPts.push([Math.cos(a) * rad, toSwayY(wy), Math.sin(a) * rad]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0042 * S, lodSeg(12, 8), lodSeg(6, 6), { capEnds: true });
    const ribMesh = makeMesh(`feeder_cage_rib_${i + 1}`, ribGeo, matMetal);
    feederSwayPivot.add(ribMesh);
    ribGeo.dispose();
  }

  // Brass waist collar between glass bottle and feeding basin
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.12, 0],
    [L.rCollar * 1.16, 0.012 * S],
    [L.rCollar, 0.028 * S],
    [L.rCollar * 1.06, L.collarH - 0.006 * S],
    [L.rCollar * 0.96, L.collarH],
    [0, L.collarH]
  ], radialSegHi);
  const collarMesh = markNamedPart(makeMesh('feeder_waist_collar', collarGeo, matMetal));
  collarMesh.position.set(0, toSwayY(L.collarBotY), 0);
  feederSwayPivot.add(collarMesh);
  collarGeo.dispose();

  // Front beveled brass crest plaque + botanical decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('feeder_front_plaque', plaqueGeo, matDarkMetal));
  plaqueMesh.position.set(0, toSwayY(L.collarBotY + L.collarH * 0.50), L.rCollar * 1.04);
  feederSwayPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_feeder_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NECTAR', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('feeder_crest_label', plaqueMesh, matCrestDecal, [0.054 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: feederSwayPivot
  });

  // Macro asymmetry: small brass botanical leaf charm hanging on +X side of waist collar
  const charmLoopPts = [
    [L.rCollar * 0.92, toSwayY(L.collarBotY + L.collarH * 0.62), 0],
    [L.rCollar * 1.24, toSwayY(L.collarBotY + L.collarH * 0.56), 0.008 * S],
    [L.rCollar * 1.32, toSwayY(L.collarBotY + L.collarH * 0.30), 0.006 * S]
  ];
  const charmLoopGeo = makeTaperedTube(charmLoopPts, 0.0028 * S, 8, 6, { capEnds: true });
  const charmLoop = makeMesh('feeder_charm_loop', charmLoopGeo, matMetal);
  feederSwayPivot.add(charmLoop);
  charmLoopGeo.dispose();

  const leafPts = [
    [0, 0.020 * S],
    [0.011 * S, 0.006 * S],
    [0.009 * S, -0.012 * S],
    [0, -0.024 * S],
    [-0.009 * S, -0.012 * S],
    [-0.011 * S, 0.006 * S]
  ];
  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const leafCharm = markNamedPart(makeMesh('feeder_asymmetric_leaf_charm', leafGeo, matMetal));
  leafCharm.position.set(L.rCollar * 1.32, toSwayY(L.collarBotY + L.collarH * 0.08), 0.006 * S);
  leafCharm.rotation.set(0.08, 0.45, -0.14);
  feederSwayPivot.add(leafCharm);
  leafGeo.dispose();

  // Sculpted two-tier feeding basin (enamel upper dome + matte ceramic lower saucer)
  const basinUpperGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin, 0],
    [L.rBasin * 0.98, 0.012 * S],
    [L.rBasin * 0.80, 0.032 * S],
    [L.rCollar * 1.15, L.basinTopY - L.basinMidY],
    [0, L.basinTopY - L.basinMidY]
  ], radialSegHi);
  const basinUpper = markNamedPart(makeMesh('feeder_basin_upper', basinUpperGeo, matEnamel));
  basinUpper.position.set(0, toSwayY(L.basinMidY), 0);
  feederSwayPivot.add(basinUpper);
  basinUpperGeo.dispose();

  const basinLowerGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0.004 * S],
    [L.rBasin * 0.82, 0.018 * S],
    [L.rBasin * 0.99, 0.038 * S],
    [L.rBasin * 0.96, L.basinMidY - L.basinBotY + 0.006 * S],
    [0, L.basinMidY - L.basinBotY + 0.006 * S]
  ], radialSegHi);
  const basinLower = markNamedPart(makeMesh('feeder_basin_lower', basinLowerGeo, matCeramic));
  basinLower.position.set(0, toSwayY(L.basinBotY), 0);
  feederSwayPivot.add(basinLower);
  basinLowerGeo.dispose();

  const basinRimGeo = new THREE.TorusGeometry(L.rBasin * 1.005, 0.0085 * S, 8, radialSegHi);
  const basinRim = makeMesh('feeder_basin_rim_trim', basinRimGeo, matMetal);
  basinRim.rotation.x = Math.PI * 0.5;
  basinRim.position.set(0, toSwayY(L.basinMidY + 0.002 * S), 0);
  feederSwayPivot.add(basinRim);
  basinRimGeo.dispose();

  // Radial 5-petal floral feeding ports around upper basin shoulder
  const flowerPts = [];
  const petalN = 5;
  const flowerSteps = petalN * 4;
  for (let k = 0; k < flowerSteps; k++) {
    const ang = (k / flowerSteps) * Math.PI * 2;
    const rad = (0.015 + 0.009 * Math.max(0, Math.cos(ang * petalN))) * S;
    flowerPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const flowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flowerPts, 0.007 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const stemGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.022 * S, 8);
  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.0095 * S, 0],
    [0.0075 * S, 0.010 * S],
    [0.0055 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const portCoreGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (let i = 0; i < L.portCount; i++) {
    const a = (i / L.portCount) * Math.PI * 2 + Math.PI / L.portCount;
    const pGroup = new THREE.Group();
    pGroup.name = `feeder_flower_port_grp_${i + 1}`;
    pGroup.position.set(Math.cos(a) * L.rPortRing, toSwayY(L.portY), Math.sin(a) * L.rPortRing);
    pGroup.rotation.order = 'YXZ';
    pGroup.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    pGroup.rotation.x = -0.52;

    const stem = makeMesh(`feeder_port_stem_${i + 1}`, stemGeo, matMetal);
    stem.rotation.x = Math.PI * 0.5;
    stem.position.set(0, 0, -0.006 * S);
    pGroup.add(stem);

    const blossom = makeMesh(`feeder_port_flower_${i + 1}`, flowerGeo, matPetal);
    blossom.position.set(0, 0, 0.004 * S);
    pGroup.add(blossom);

    const nozzle = makeMesh(`feeder_port_nozzle_${i + 1}`, nozzleGeo, matEnamel);
    nozzle.rotation.x = Math.PI * 0.5;
    nozzle.position.set(0, 0, 0.005 * S);
    pGroup.add(nozzle);

    const core = makeMesh(`feeder_port_core_${i + 1}`, portCoreGeo, matDarkMetal, false);
    core.position.set(0, 0, 0.018 * S);
    pGroup.add(core);

    feederSwayPivot.add(pGroup);
  }
  flowerGeo.dispose();
  stemGeo.dispose();
  nozzleGeo.dispose();
  portCoreGeo.dispose();

  // Optional wrap-around circular perch ring & scroll support brackets
  if (L.hasPerchRing) {
    const perchGeo = new THREE.TorusGeometry(L.rPerch, 0.0068 * S, 8, lodSeg(28, 18));
    const perchMesh = markNamedPart(makeMesh('feeder_perch_ring', perchGeo, matMetal));
    perchMesh.rotation.x = Math.PI * 0.5;
    perchMesh.position.set(0, toSwayY(L.perchY), 0);
    feederSwayPivot.add(perchMesh);
    perchGeo.dispose();

    for (let i = 0; i < L.portCount; i++) {
      const a = (i / L.portCount) * Math.PI * 2 + Math.PI / L.portCount;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const armPts = [
        [ca * 0.095 * S, toSwayY(L.basinBotY + 0.018 * S), sa * 0.095 * S],
        [ca * 0.132 * S, toSwayY(L.basinBotY + 0.005 * S), sa * 0.132 * S],
        [ca * 0.168 * S, toSwayY(L.basinBotY + 0.014 * S), sa * 0.168 * S],
        [ca * L.rPerch, toSwayY(L.perchY), sa * L.rPerch]
      ];
      const armGeo = makeTaperedTube(armPts, [0.0055 * S, 0.0046 * S, 0.0046 * S, 0.0052 * S], lodSeg(10, 8), lodSeg(6, 6), { capEnds: true });
      const armMesh = makeMesh(`feeder_perch_bracket_${i + 1}`, armGeo, matMetal);
      feederSwayPivot.add(armMesh);
      armGeo.dispose();
    }
  }

  // Turned brass bottom teardrop finial grounding the asset cleanly at y = 0
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.008 * S],
    [0.020 * S, 0.024 * S],
    [0.012 * S, 0.044 * S],
    [0.028 * S, 0.056 * S],
    [0.036 * S, L.finialH],
    [0, L.finialH]
  ], radialSegMid);
  const finialMesh = markNamedPart(makeMesh('feeder_bottom_finial', finialGeo, matMetal));
  finialMesh.position.set(0, toSwayY(0), 0);
  feederSwayPivot.add(finialMesh);
  finialGeo.dispose();

  // Sockets & Analytical Collider
  const rPerchSocket = L.hasPerchRing ? L.rPerch : L.rBasin;
  const perchSocketY = L.hasPerchRing ? L.perchY : L.basinMidY;
  addSocket('hang_mount', animGroup, [0, L.hookTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('perch_slot_1', feederSwayPivot, [rPerchSocket, toSwayY(perchSocketY), 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('perch_slot_2', feederSwayPivot, [-rPerchSocket, toSwayY(perchSocketY), 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', feederSwayPivot, [0, toSwayY(L.capTopY), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_feeder_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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