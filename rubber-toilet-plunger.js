// Asset: rubber_toilet_plunger | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'rubber_toilet_plunger',
  name: 'Rubber Toilet Plunger',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'web3d_showcase', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['bathroom', 'plunger', 'rubber', 'cleaning', 'household', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top hanging loop for floating product callouts or status tags',
    grip: 'Mid-upper handle grip center for handheld tool mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_terracotta',
      options: ['classic_terracotta', 'modern_matte', 'mint_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasCaddy: {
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
      label: 'Classic Terracotta Plunger',
      values: { colorway: 'classic_terracotta', accentColor: '', handleLength: 0.62, hasCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matte Plunger',
      values: { colorway: 'modern_matte', accentColor: '', handleLength: 0.48, hasCaddy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Spa Edition Set',
      values: { colorway: 'mint_spa', accentColor: '', handleLength: 0.80, hasCaddy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV-Caddy Night Showcase',
      values: { colorway: 'modern_matte', accentColor: '#00E5FF', handleLength: 0.66, hasCaddy: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Workshop Plunger',
      values: { colorway: 'classic_terracotta', accentColor: '#FF9E2C', handleLength: 0.56, hasCaddy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_toilet_brush_caddy',
    'bathroom_pedal_trash_bin',
    'wall_mounted_towel_rack',
    'frosted_glass_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_terracotta', 'modern_matte', 'mint_spa'], 'classic_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.48, 0.80, 0.62);
  const hasCaddy = options.hasCaddy !== undefined ? Boolean(options.hasCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasCaddy, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_terracotta: { rubber: '#C44D3B', wood: '#B68352', caddy: '#EFE7DC', metal: '#D4A24C', grip: '#3C3532', glow: '#FF9E2C' },
    modern_matte:       { rubber: '#2F353E', wood: '#6E4F38', caddy: '#D8DEE6', metal: '#B8C4D0', grip: '#22262C', glow: '#00E5FF' },
    mint_spa:           { rubber: '#3E8F7B', wood: '#C9A276', caddy: '#F4F8F6', metal: '#C6B07B', grip: '#2A4E47', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const caddyFootH = 0.014 * S;
  const caddyH = 0.112 * S;
  const caddyFloorY = caddyFootH + 0.018 * S;
  const rCaddy = 0.132 * S;
  const cupBaseY = hasCaddy ? caddyFloorY - 0.004 * S : 0;
  const rCupBase = 0.104 * S;
  const cupH = 0.156 * S;
  const rNeck = 0.030 * S;
  const ferruleBotY = cupBaseY + cupH - 0.008 * S;
  const ferruleH = 0.068 * S;
  const ferruleTopY = ferruleBotY + ferruleH;
  const handleBotY = ferruleTopY - 0.016 * S;
  const handleLen = handleLength * S;
  const handleTopY = handleBotY + handleLen;
  const gripBotY = handleTopY - handleLen * 0.28;
  const gripTopY = handleTopY - 0.022 * S;
  const gripCenterY = (gripBotY + gripTopY) * 0.5;
  const pommelTopY = handleTopY + 0.022 * S;
  const eyeletY = pommelTopY + 0.010 * S;
  const topY = eyeletY + 0.072 * S;

  const L = strictLayout({
    S, caddyFootH, caddyH, caddyFloorY, rCaddy,
    cupBaseY, rCupBase, cupH, rNeck,
    ferruleBotY, ferruleH, ferruleTopY,
    handleBotY, handleLen, handleTopY,
    gripBotY, gripTopY, gripCenterY,
    pommelTopY, eyeletY, topY
  });

  const matRubber = makeMat('mat_plunger_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_plunger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matCaddy = makeMat('mat_plunger_caddy', 'secondary_trim', {
    color: pal.caddy, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_plunger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_plunger_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_plunger_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plunger_rubber) matByName.mat_plunger_rubber.color.set(p.rubber);
    if (matByName.mat_plunger_wood) matByName.mat_plunger_wood.color.set(p.wood);
    if (matByName.mat_plunger_caddy) matByName.mat_plunger_caddy.color.set(p.caddy);
    if (matByName.mat_plunger_metal) matByName.mat_plunger_metal.color.set(p.metal);
    if (matByName.mat_plunger_grip) matByName.mat_plunger_grip.color.set(p.grip);
    if (matByName.mat_plunger_led) {
      matByName.mat_plunger_led.color.set(gHex);
      setDayEmissive(matByName.mat_plunger_led, gHex, 0.22);
      setNightEmissive(matByName.mat_plunger_led, gHex, 1.45);
    }
  });

  const cupProfile = [
    [0, L.cupBaseY + 0.008 * S],
    [L.rCupBase * 0.82, L.cupBaseY + 0.008 * S],
    [L.rCupBase * 0.90, L.cupBaseY],
    [L.rCupBase * 0.99, L.cupBaseY + 0.006 * S],
    [L.rCupBase * 1.00, L.cupBaseY + 0.022 * S],
    [L.rCupBase * 0.94, L.cupBaseY + 0.044 * S],
    [L.rCupBase * 0.88, L.cupBaseY + 0.072 * S],
    [L.rCupBase * 0.78, L.cupBaseY + 0.102 * S],
    [L.rCupBase * 0.58, L.cupBaseY + 0.128 * S],
    [L.rNeck * 1.18, L.cupBaseY + 0.144 * S],
    [L.rNeck, L.cupBaseY + L.cupH],
    [0, L.cupBaseY + L.cupH]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 28, null, 38);
  const cupMesh = markNamedPart(makeMesh('plunger_rubber_cup', cupGeo, matRubber));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const lipGeo = new THREE.TorusGeometry(L.rCupBase * 0.96, 0.010 * S, 10, 28);
  const lipRing = markNamedPart(makeMesh('plunger_cup_lip_ring', lipGeo, matRubber));
  lipRing.rotation.x = Math.PI * 0.5;
  lipRing.position.set(0, L.cupBaseY + 0.012 * S, 0);
  animGroup.add(lipRing);
  lipGeo.dispose();

  const ribSpecs = [
    [1, 0.046 * S, L.rCupBase * 0.935, 0.0075 * S],
    [2, 0.078 * S, L.rCupBase * 0.855, 0.0070 * S],
    [3, 0.108 * S, L.rCupBase * 0.725, 0.0065 * S]
  ];
  for (const [ri, ry, rRib, rTube] of ribSpecs) {
    const rGeo = new THREE.TorusGeometry(rRib, rTube, 8, 24);
    const rib = makeMesh(`plunger_cup_rib_${ri}`, rGeo, matRubber);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, L.cupBaseY + ry, 0);
    animGroup.add(rib);
    rGeo.dispose();
  }

  const gasketProfile = [
    [0, L.ferruleBotY - 0.008 * S],
    [L.rNeck * 1.24, L.ferruleBotY - 0.008 * S],
    [L.rNeck * 1.28, L.ferruleBotY + 0.004 * S],
    [L.rNeck * 1.18, L.ferruleBotY + 0.016 * S],
    [0, L.ferruleBotY + 0.016 * S]
  ];
  const gasketGeo = makeLatheProfile(gasketProfile, 20, null, 32);
  const gasketMesh = markNamedPart(makeMesh('plunger_neck_gasket', gasketGeo, matGrip));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const ferruleProfile = [
    [0, L.ferruleBotY],
    [0.033 * S, L.ferruleBotY],
    [0.034 * S, L.ferruleBotY + 0.012 * S],
    [0.031 * S, L.ferruleBotY + 0.036 * S],
    [0.026 * S, L.ferruleTopY - 0.010 * S],
    [0.024 * S, L.ferruleTopY],
    [0, L.ferruleTopY]
  ];
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ferruleProfile, 24, null, 30));
  const ferruleMesh = markNamedPart(makeMesh('plunger_ferrule_collar', ferruleGeo, matMetal));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const hexPts = [];
  const rHex = 0.037 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
  }
  const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.020 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const hexNut = markNamedPart(makeMesh('plunger_ferrule_hex_nut', hexGeo, matMetal));
  hexNut.position.set(0, L.ferruleBotY + 0.020 * S, 0);
  animGroup.add(hexNut);
  hexGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rivet = makeMesh(`plunger_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.sin(ang) * 0.0275 * S, L.ferruleBotY + 0.048 * S, Math.cos(ang) * 0.0275 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, roleProfile.smoothness);
  const ledBezel = makeMesh('plunger_led_bezel', ledBezelGeo, matGrip);
  ledBezel.position.set(0, L.ferruleBotY + 0.048 * S, 0.027 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGemGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const ledGem = markNamedPart(makeMesh('plunger_status_led', ledGemGeo, matGlow, false));
  ledGem.scale.set(1.2, 0.75, 0.65);
  ledGem.position.set(0, L.ferruleBotY + 0.048 * S, 0.032 * S);
  animGroup.add(ledGem);
  ledGemGeo.dispose();

  const shaftProfile = [
    [0, L.handleBotY],
    [0.018 * S, L.handleBotY],
    [0.0185 * S, L.handleBotY + L.handleLen * 0.35],
    [0.0205 * S, L.handleBotY + L.handleLen * 0.68],
    [0.0220 * S, L.handleTopY - 0.020 * S],
    [0.0200 * S, L.handleTopY],
    [0, L.handleTopY]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 20, null, 35);
  const shaftMesh = markNamedPart(makeMesh('plunger_handle_shaft', shaftGeo, matWood));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.010 * S, 0.004 * S, 2, roleProfile.smoothness));
  const badgeMesh = markNamedPart(makeMesh('plunger_brand_badge', badgeGeo, matMetal));
  badgeMesh.position.set(0, L.gripBotY - 0.052 * S, 0.0185 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_plunger_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7F3EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SEAL', w * 0.5, h * 0.68, w - 36);
  }, { width: 128, height: 256, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('plunger_brand_decal', badgeMesh, matBadgeDecal, [0.018 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gripLen = L.gripTopY - L.gripBotY;
  const gripProfile = [
    [0, L.gripBotY],
    [0.0230 * S, L.gripBotY],
    [0.0255 * S, L.gripBotY + gripLen * 0.15],
    [0.0268 * S, L.gripBotY + gripLen * 0.55],
    [0.0252 * S, L.gripBotY + gripLen * 0.88],
    [0.0235 * S, L.gripTopY],
    [0, L.gripTopY]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 22, null, 34);
  const gripMesh = markNamedPart(makeMesh('plunger_grip_sleeve', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const t = 0.24 + i * 0.26;
    const grGeo = new THREE.TorusGeometry(0.0258 * S, 0.0038 * S, 8, 20);
    const grMesh = makeMesh(`plunger_grip_ring_${i + 1}`, grGeo, matMetal);
    grMesh.rotation.x = Math.PI * 0.5;
    grMesh.position.set(0, L.gripBotY + gripLen * t, 0);
    animGroup.add(grMesh);
    grGeo.dispose();
  }

  const pommelProfile = [
    [0, L.gripTopY - 0.004 * S],
    [0.0245 * S, L.gripTopY - 0.004 * S],
    [0.0255 * S, L.handleTopY],
    [0.0215 * S, L.handleTopY + 0.014 * S],
    [0.0110 * S, L.pommelTopY],
    [0, L.pommelTopY]
  ];
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile(pommelProfile, 22, null, 32));
  const pommelMesh = markNamedPart(makeMesh('plunger_pommel_cap', pommelGeo, matMetal));
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 8, 18);
  const eyeletMesh = markNamedPart(makeMesh('plunger_hang_eyelet', eyeletGeo, matMetal));
  eyeletMesh.position.set(0, L.eyeletY, 0);
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  const loopPts = [
    [0, L.eyeletY + 0.008 * S, 0.004 * S],
    [0, L.eyeletY + 0.032 * S, 0.014 * S],
    [0, L.eyeletY + 0.062 * S, 0.004 * S],
    [0, L.eyeletY + 0.072 * S, -0.016 * S],
    [0, L.eyeletY + 0.056 * S, -0.034 * S],
    [0, L.eyeletY + 0.026 * S, -0.026 * S],
    [0, L.eyeletY + 0.008 * S, -0.008 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0052 * S, 20, 8, {
    closed: true, profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0]
  });
  const loopMesh = markNamedPart(makeMesh('plunger_hang_loop', loopGeo, matGrip));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  if (hasCaddy) {
    const caddyProfile = [
      [0, L.caddyFootH * 0.5],
      [L.rCaddy * 0.84, L.caddyFootH * 0.5],
      [L.rCaddy * 0.94, L.caddyFootH + 0.014 * S],
      [L.rCaddy * 1.00, L.caddyH - 0.014 * S],
      [L.rCaddy * 0.98, L.caddyH],
      [L.rCaddy * 0.88, L.caddyH],
      [L.rCaddy * 0.84, L.caddyFloorY + 0.012 * S],
      [L.rCaddy * 0.76, L.caddyFloorY],
      [0, L.caddyFloorY]
    ];
    const caddyGeo = makeLatheProfile(caddyProfile, 30, null, 34);
    const caddyMesh = markNamedPart(makeMesh('caddy_base_tray', caddyGeo, matCaddy));
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rCaddy * 0.935, 0.008 * S, 10, 30);
    const rimMesh = markNamedPart(makeMesh('caddy_rim_collar', rimGeo, matMetal));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.caddyH, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.caddyFootH, 0.036 * S, 0.005 * S, 2, roleProfile.smoothness);
    const finGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const foot = makeMesh(`caddy_foot_${i + 1}`, footGeo, matGrip);
      foot.position.set(Math.sin(a) * L.rCaddy * 0.68, L.caddyFootH * 0.5, Math.cos(a) * L.rCaddy * 0.68);
      foot.rotation.y = a;
      animGroup.add(foot);

      const fin = makeMesh(`caddy_drain_fin_${i + 1}`, finGeo, matCaddy);
      fin.position.set(Math.sin(a) * L.rCaddy * 0.52, L.caddyFloorY + 0.003 * S, Math.cos(a) * L.rCaddy * 0.52);
      fin.rotation.y = a;
      animGroup.add(fin);
    }
    footGeo.dispose();
    finGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.040 * S, 0.018 * S, 0.005 * S, 2, roleProfile.smoothness));
    const plaqueMesh = markNamedPart(makeMesh('caddy_front_plaque', plaqueGeo, matMetal));
    mountOnBounds(plaqueMesh, caddyMesh, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);
    plaqueGeo.dispose();

    const matCaddyDecal = makeCanvasDecal('mat_caddy_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#191E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HYDRO-SEAL', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 384, height: 160,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('caddy_front_decal', plaqueMesh, matCaddyDecal, [0.072 * S, 0.028 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.topY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.gripCenterY, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_plunger_main',
    type: 'capsule',
    axis: 'y',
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