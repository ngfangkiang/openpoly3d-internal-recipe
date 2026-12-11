// Asset: plunger_rubber | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Tactile vinyl-chibi rubber plunger with turned wood handle, clamp ferrule, optional caddy & bellows

export const meta = {
  id: 'plunger_rubber',
  name: 'Rubber Plunger',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'utility_tool', 'customizable_colorway'],
  sceneTags: ['plunger', 'rubber', 'bathroom', 'utility', 'tool', 'cleaning', 'household'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Upper handle grip center for character hand attachment or wall-hook mounting',
    top_stack: 'Top handle cap anchor for status icons or small decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'industrial_black', 'mint_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasCaddyTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccordionBellows: {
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
      label: 'Classic Red Plunger & Caddy',
      values: { colorway: 'classic_red', accentColor: '', handleHeight: 0.62, hasCaddyTray: true, hasAccordionBellows: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sink Plunger',
      values: { colorway: 'classic_red', accentColor: '', handleHeight: 0.48, hasCaddyTray: false, hasAccordionBellows: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Bellows Plunger',
      values: { colorway: 'industrial_black', accentColor: '', handleHeight: 0.78, hasCaddyTray: true, hasAccordionBellows: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV-Clean Mint Plunger',
      values: { colorway: 'mint_modern', accentColor: '#00E5FF', handleHeight: 0.64, hasCaddyTray: true, hasAccordionBellows: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pro Industrial Bellows',
      values: { colorway: 'industrial_black', accentColor: '#FF9E2C', handleHeight: 0.70, hasCaddyTray: false, hasAccordionBellows: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'toilet_brush_caddy',
    'utility_mop_bucket',
    'rubber_cleaning_gloves',
    'drain_wrench_tool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'industrial_black', 'mint_modern'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.48, 0.78, 0.62);
  const hasCaddyTray = options.hasCaddyTray !== undefined ? Boolean(options.hasCaddyTray) : true;
  const hasAccordionBellows = options.hasAccordionBellows !== undefined ? Boolean(options.hasAccordionBellows) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasCaddyTray, hasAccordionBellows, nightMode, scale: scaleVal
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
    classic_red: {
      rubber: '#C93B4B',
      rubberDark: '#9A2836',
      wood: '#B47D48',
      metal: '#C2CCD6',
      grip: '#3A414A',
      caddy: '#F2EFE9',
      glow: '#FF9E2C'
    },
    industrial_black: {
      rubber: '#2E333B',
      rubberDark: '#1F2329',
      wood: '#7A5230',
      metal: '#D4A24C',
      grip: '#C93B4B',
      caddy: '#4A525E',
      glow: '#FF9E2C'
    },
    mint_modern: {
      rubber: '#2F9E8F',
      rubberDark: '#21756A',
      wood: '#D9C2A3',
      metal: '#B8C4D0',
      grip: '#2F6FD6',
      caddy: '#EEF5FB',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayFootH = 0.012 * S;
  const trayFloorY = hasCaddyTray ? 0.024 * S : 0.0;
  const trayRimH = 0.056 * S;
  const rCup = 0.092 * S;
  const rTray = rCup + 0.028 * S;
  const cupBaseY = hasCaddyTray ? trayFloorY - 0.003 * S : 0.0;
  const cupH = (hasAccordionBellows ? 0.168 : 0.142) * S;
  const rNeck = 0.028 * S;
  const rHandle = 0.0175 * S;
  const rGrip = 0.0215 * S;
  const collarY = cupBaseY + cupH - 0.012 * S;
  const collarH = 0.036 * S;
  const handleStartY = cupBaseY + cupH - 0.032 * S;
  const handleLen = handleHeight * S;
  const topCapY = handleStartY + handleLen;
  const gripCenterY = topCapY - 0.115 * S;
  const gripLen = 0.145 * S;
  const badgeY = gripCenterY - 0.008 * S;

  const L = strictLayout({
    S,
    trayFootH,
    trayFloorY,
    trayRimH,
    rCup,
    rTray,
    cupBaseY,
    cupH,
    rNeck,
    rHandle,
    rGrip,
    collarY,
    collarH,
    handleStartY,
    handleLen,
    topCapY,
    gripCenterY,
    gripLen,
    badgeY,
    hasCaddyTray,
    hasAccordionBellows
  });

  const matRubber = makeMat('mat_plunger_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.50,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubberDark = makeMat('mat_plunger_rubber_trim', 'secondary_trim', {
    color: pal.rubberDark,
    roughness: 0.58,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_plunger_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_plunger_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matGrip = makeMat('mat_plunger_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matCaddy = makeMat('mat_plunger_caddy', 'secondary_trim', {
    color: pal.caddy,
    roughness: 0.42,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matGlow = makeMat('mat_plunger_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plunger_rubber) matByName.mat_plunger_rubber.color.set(p.rubber);
    if (matByName.mat_plunger_rubber_trim) matByName.mat_plunger_rubber_trim.color.set(p.rubberDark);
    if (matByName.mat_plunger_wood) matByName.mat_plunger_wood.color.set(p.wood);
    if (matByName.mat_plunger_metal) matByName.mat_plunger_metal.color.set(p.metal);
    if (matByName.mat_plunger_grip) matByName.mat_plunger_grip.color.set(p.grip);
    if (matByName.mat_plunger_caddy) matByName.mat_plunger_caddy.color.set(p.caddy);
    if (matByName.mat_plunger_glow) {
      matByName.mat_plunger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plunger_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_plunger_glow, gHex, 1.35);
    }
  });

  const latheSeg = lodSeg(22, 12);

  // 1. Optional Drip Caddy Tray
  const baseColliderTargets = [];
  if (L.hasCaddyTray) {
    const trayProfile = [
      [0, L.trayFootH * 0.5],
      [L.rTray * 0.88, L.trayFootH * 0.5],
      [L.rTray * 0.96, L.trayFootH * 0.85],
      [L.rTray * 1.03, L.trayRimH * 0.45],
      [L.rTray * 1.05, L.trayRimH * 0.92],
      [L.rTray * 1.01, L.trayRimH],
      [L.rTray * 0.94, L.trayRimH],
      [L.rTray * 0.91, L.trayRimH * 0.88],
      [L.rTray * 0.86, L.trayFloorY + 0.004 * S],
      [L.rTray * 0.78, L.trayFloorY],
      [0, L.trayFloorY]
    ];
    const trayGeo = makeLatheProfile(trayProfile, latheSeg);
    const trayMesh = markNamedPart(makeMesh('plunger_caddy_tray', trayGeo, matCaddy));
    animGroup.add(trayMesh);
    baseColliderTargets.push(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.026 * S, L.trayFootH, 0.026 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`plunger_caddy_foot_${i + 1}`, footGeo, matRubberDark);
      foot.position.set(
        Math.cos(ang) * L.rTray * 0.72,
        L.trayFootH * 0.5,
        Math.sin(ang) * L.rTray * 0.72
      );
      foot.rotation.y = -ang;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.3));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const ear = makeMesh(`plunger_caddy_ear_${side}`, earGeo, matCaddy);
      ear.position.set(sx * (L.rTray * 1.02), L.trayRimH * 0.68, 0);
      animGroup.add(ear);
    }
    earGeo.dispose();

    const trayLedGeo = new THREE.TorusGeometry(L.rTray * 1.035, 0.0045 * S, 8, latheSeg);
    const trayLed = markNamedPart(makeMesh('plunger_caddy_status_ring', trayLedGeo, matGlow, false));
    trayLed.rotation.x = Math.PI * 0.5;
    trayLed.position.set(0, L.trayRimH * 0.84, 0);
    animGroup.add(trayLed);
    trayLedGeo.dispose();
  }

  // 2. Primary Molded Rubber Suction Cup
  const cupProfile = L.hasAccordionBellows
    ? [
        [0, 0.006 * S],
        [L.rCup * 0.72, 0.006 * S],
        [L.rCup * 0.92, 0.0],
        [L.rCup * 1.02, 0.006 * S],
        [L.rCup * 1.04, 0.016 * S],
        [L.rCup * 0.94, 0.028 * S],
        [L.rCup * 0.88, 0.048 * S],
        [L.rCup * 0.95, 0.068 * S],
        [L.rCup * 0.80, 0.088 * S],
        [L.rCup * 0.87, 0.108 * S],
        [L.rCup * 0.62, 0.126 * S],
        [L.rCup * 0.36, 0.140 * S],
        [L.rNeck * 1.08, 0.148 * S],
        [L.rNeck * 0.96, L.cupH],
        [0, L.cupH]
      ]
    : [
        [0, 0.006 * S],
        [L.rCup * 0.76, 0.006 * S],
        [L.rCup * 0.94, 0.0],
        [L.rCup * 1.03, 0.006 * S],
        [L.rCup * 1.04, 0.016 * S],
        [L.rCup * 0.96, 0.032 * S],
        [L.rCup * 0.90, 0.056 * S],
        [L.rCup * 0.78, 0.082 * S],
        [L.rCup * 0.56, 0.104 * S],
        [L.rNeck * 1.18, 0.116 * S],
        [L.rNeck * 1.04, 0.128 * S],
        [L.rNeck * 0.96, L.cupH],
        [0, L.cupH]
      ];
  const cupGeo = makeLatheProfile(cupProfile, latheSeg);
  const cupMesh = markNamedPart(makeMesh('plunger_rubber_cup', cupGeo, matRubber));
  cupMesh.position.set(0, L.cupBaseY, 0);
  animGroup.add(cupMesh);
  baseColliderTargets.push(cupMesh);
  cupGeo.dispose();

  // Concentric molded rubber grip ribs on the dome shoulder
  const ribSpecs = L.hasAccordionBellows
    ? [
        [0.016 * S, L.rCup * 1.035, 0.0055 * S],
        [0.068 * S, L.rCup * 0.955, 0.0055 * S],
        [0.108 * S, L.rCup * 0.875, 0.0055 * S]
      ]
    : [
        [0.015 * S, L.rCup * 1.035, 0.0055 * S],
        [0.056 * S, L.rCup * 0.905, 0.0048 * S],
        [0.094 * S, L.rCup * 0.675, 0.0045 * S]
      ];
  ribSpecs.forEach(([ry, rRing, rTube], idx) => {
    const ribGeo = new THREE.TorusGeometry(rRing, rTube, 8, latheSeg);
    const rib = makeMesh(`plunger_cup_rib_${idx + 1}`, ribGeo, matRubberDark);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, L.cupBaseY + ry, 0);
    animGroup.add(rib);
    ribGeo.dispose();
  });

  // 4 Radial neck reinforcement gussets
  const gussetGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const gusset = makeMesh(`plunger_neck_gusset_${i + 1}`, gussetGeo, matRubberDark);
    const rGusset = L.rNeck * 1.08;
    gusset.position.set(
      Math.sin(ang) * rGusset,
      L.cupBaseY + L.cupH - 0.024 * S,
      Math.cos(ang) * rGusset
    );
    gusset.rotation.y = ang;
    gusset.rotation.x = 0.32;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Optional Heavy-Duty Accordion Bellows Hardware
  if (L.hasAccordionBellows) {
    const splashGeo = makeLatheProfile([
      [0, 0],
      [L.rNeck * 1.65, 0],
      [L.rNeck * 1.72, 0.006 * S],
      [L.rNeck * 1.48, 0.014 * S],
      [L.rNeck * 1.02, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(18, 10));
    const splashGuard = markNamedPart(makeMesh('plunger_splash_guard', splashGeo, matRubberDark));
    splashGuard.position.set(0, L.collarY - 0.016 * S, 0);
    animGroup.add(splashGuard);
    splashGeo.dispose();

    const bellowsBandGeo = new THREE.TorusGeometry(L.rCup * 0.805, 0.006 * S, 8, latheSeg);
    for (const [bIdx, by] of [[1, 0.048 * S], [2, 0.088 * S]]) {
      const band = makeMesh(`plunger_bellows_ring_${bIdx}`, bellowsBandGeo, matMetal);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(0, L.cupBaseY + by, 0);
      animGroup.add(band);
    }
    bellowsBandGeo.dispose();

    const auxLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.8));
    const auxLug = makeMesh('plunger_clamp_lug_rear', auxLugGeo, matMetal);
    auxLug.position.set(-L.rNeck * 1.06, L.collarY + L.collarH * 0.45, 0);
    animGroup.add(auxLug);
    auxLugGeo.dispose();
  }

  // 3. Brushed Metal Clamp Ferrule & Asymmetric Tension Bolt
  const collarProfile = [
    [0, 0],
    [L.rNeck * 1.06, 0],
    [L.rNeck * 1.12, 0.005 * S],
    [L.rNeck * 1.05, 0.010 * S],
    [L.rNeck * 1.03, L.collarH - 0.008 * S],
    [L.rHandle * 1.24, L.collarH - 0.003 * S],
    [L.rHandle * 1.16, L.collarH],
    [0, L.collarH]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(18, 10));
  const collarMesh = markNamedPart(makeMesh('plunger_ferrule_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const clampLug = markNamedPart(makeMesh('plunger_clamp_lug', clampLugGeo, matMetal));
  clampLug.position.set(L.rNeck * 1.05, L.collarY + L.collarH * 0.45, 0.004 * S);
  animGroup.add(clampLug);
  clampLugGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.018 * S],
    [0.0095 * S, 0.020 * S],
    [0.0095 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 8);
  const clampBolt = makeMesh('plunger_clamp_bolt', boltGeo, matGrip);
  clampBolt.rotation.x = Math.PI * 0.5;
  clampBolt.position.set(L.rNeck * 1.18, L.collarY + L.collarH * 0.45, -0.006 * S);
  animGroup.add(clampBolt);
  boltGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [rIdx, sz] of [[1, 1], [2, -1]]) {
    const rivet = makeMesh(`plunger_collar_rivet_${rIdx}`, rivetGeo, matMetal);
    rivet.position.set(0, L.collarY + L.collarH * 0.52, sz * (L.rNeck * 1.02));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Turned Wooden Handle Shaft
  const handleProfile = [
    [0, 0],
    [L.rHandle * 0.92, 0],
    [L.rHandle * 0.96, L.handleLen * 0.14],
    [L.rHandle * 1.0, L.handleLen * 0.46],
    [L.rHandle * 1.06, L.handleLen * 0.72],
    [L.rHandle * 1.08, L.handleLen * 0.88],
    [L.rHandle * 0.96, L.handleLen * 0.96],
    [L.rHandle * 0.62, L.handleLen * 0.992],
    [0, L.handleLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, lodSeg(16, 10));
  const handleMesh = markNamedPart(makeMesh('plunger_wood_handle', handleGeo, matWood));
  handleMesh.position.set(0, L.handleStartY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 5. Ergonomic Upper Grip Sleeve, Trim Rings & Brand Badge
  const gripProfile = [
    [0, -L.gripLen * 0.5],
    [L.rGrip * 0.92, -L.gripLen * 0.5],
    [L.rGrip * 1.02, -L.gripLen * 0.36],
    [L.rGrip * 1.06, 0],
    [L.rGrip * 1.02, L.gripLen * 0.38],
    [L.rGrip * 0.94, L.gripLen * 0.5],
    [0, L.gripLen * 0.5]
  ];
  const gripGeo = makeLatheProfile(gripProfile, lodSeg(18, 10));
  const gripMesh = markNamedPart(makeMesh('plunger_grip_sleeve', gripGeo, matGrip));
  gripMesh.position.set(0, L.gripCenterY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripRingGeo = new THREE.TorusGeometry(L.rGrip * 0.99, 0.004 * S, 8, lodSeg(16, 10));
  for (const [idx, dy] of [[1, -L.gripLen * 0.48], [2, L.gripLen * 0.48]]) {
    const ring = makeMesh(`plunger_grip_ring_${idx}`, gripRingGeo, matMetal);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.gripCenterY + dy, 0);
    animGroup.add(ring);
  }
  gripRingGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('plunger_badge_plate', badgePlateGeo, matMetal));
  badgePlate.position.set(0, L.badgeY, L.rGrip * 0.92);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_plunger_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SEAL', w * 0.5, h * 0.64, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, h * 0.79, w - 56, 8);
  }, { width: 128, height: 192, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('plunger_brand_decal', badgePlate, matBadgeDecal, [0.025 * S, 0.038 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 6. Top Cap Ferrule, Status Jewel & Asymmetric Hanging Loop + Strap
  const topCapGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rHandle * 1.12, -0.018 * S],
    [L.rHandle * 1.15, -0.006 * S],
    [L.rHandle * 1.04, 0.006 * S],
    [L.rHandle * 0.65, 0.012 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10));
  const topCap = markNamedPart(makeMesh('plunger_top_cap', topCapGeo, matMetal));
  topCap.position.set(0, L.topCapY - 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const statusJewel = markNamedPart(makeMesh('plunger_status_jewel', jewelGeo, matGlow, false));
  statusJewel.position.set(0, L.topCapY + 0.010 * S, 0);
  animGroup.add(statusJewel);
  jewelGeo.dispose();

  const loopPts = [
    [-0.007 * S, L.topCapY + 0.006 * S, 0],
    [-0.015 * S, L.topCapY + 0.024 * S, 0],
    [0, L.topCapY + 0.036 * S, 0],
    [0.015 * S, L.topCapY + 0.024 * S, 0],
    [0.007 * S, L.topCapY + 0.006 * S, 0]
  ];
  const hangLoopGeo = makeTaperedTube(loopPts, 0.0036 * S, 12, 8, { profile: 'round' });
  const hangLoop = markNamedPart(makeMesh('plunger_hang_loop', hangLoopGeo, matMetal));
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  const strapPts = [
    [0.012 * S, L.topCapY + 0.022 * S, 0],
    [0.034 * S, L.topCapY + 0.004 * S, -0.008 * S],
    [0.044 * S, L.topCapY - 0.026 * S, -0.016 * S],
    [0.030 * S, L.topCapY - 0.046 * S, -0.010 * S],
    [0.014 * S, L.topCapY - 0.020 * S, -0.004 * S],
    [0.010 * S, L.topCapY + 0.018 * S, 0]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0032 * S, 14, 6, { profile: 'strap', aspect: 2.2 });
  const hangStrap = markNamedPart(makeMesh('plunger_hang_strap', strapGeo, matRubber));
  animGroup.add(hangStrap);
  strapGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('grip', animGroup, [0, L.gripCenterY, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topCapY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseColliderTargets, {
    name: 'col_plunger_base',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([handleMesh, gripMesh, topCap], {
    name: 'col_plunger_handle',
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