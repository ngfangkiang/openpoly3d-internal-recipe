// Asset: sommelier_wine_opener | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase + articulated wings & rotary handle
// Features: Open-window bell, helical worm, articulated gear wings, optional cork prop & studio display plinth

export const meta = {
  id: 'sommelier_wine_opener',
  name: 'Sommelier Winged Wine Opener',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway', 'articulated_mechanism'],
  sceneTags: ['wine', 'opener', 'corkscrew', 'sommelier', 'kitchenware', 'product', 'ecommerce', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout anchor above the wine opener handle',
    grip: 'Primary hand-grip anchor at the top turning handle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'rose_copper', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCorkProp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingLift: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Sommelier Display',
      values: { colorway: 'brushed_chrome', accentColor: '', scale: 1.0, hasDisplayStand: true, hasCorkProp: true, wingLift: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Standalone Pocket Opener',
      values: { colorway: 'brushed_chrome', accentColor: '', scale: 0.85, hasDisplayStand: false, hasCorkProp: false, wingLift: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Rose Copper Reserve Edition',
      values: { colorway: 'rose_copper', accentColor: '', scale: 1.20, hasDisplayStand: true, hasCorkProp: true, wingLift: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Lounge Showcase',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', scale: 1.05, hasDisplayStand: true, hasCorkProp: false, wingLift: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Engaged Cork Pull Pose',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', scale: 0.95, hasDisplayStand: false, hasCorkProp: true, wingLift: 0.90, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_wine_bottle',
    'crystal_wine_decanter',
    'sommelier_foil_cutter',
    'oak_wine_barrel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'rose_copper', 'obsidian_gold'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasCorkProp = options.hasCorkProp !== undefined ? Boolean(options.hasCorkProp) : true;
  const wingLift = clamp(options.wingLift, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasDisplayStand, hasCorkProp, wingLift, nightMode
  });

  const PALETTES = {
    brushed_chrome: { metal: '#CBD4DE', hardware: '#D4A24C', grip: '#7A4E2D', plinth: '#252A34', foil: '#8E2438', glow: '#00E5FF' },
    rose_copper:    { metal: '#D48B6A', hardware: '#F0D4B4', grip: '#5C3822', plinth: '#2A2322', foil: '#6E2236', glow: '#FF9E2C' },
    obsidian_gold:  { metal: '#343B46', hardware: '#E2B44F', grip: '#4A2E1E', plinth: '#1E222A', foil: '#A8263C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.022 * S;
  const plinthW = 0.66 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.54 * S;
  const plinthTopY = footH + plinthH + 0.012 * S;
  const baseY = hasDisplayStand ? plinthTopY - 0.004 * S : 0;

  const rBellBot = 0.145 * S;
  const rBellInner = 0.106 * S;
  const bellCollarH = 0.072 * S;
  const bellTotalH = 0.42 * S;
  const rNeck = 0.098 * S;
  const gearCenterY = baseY + bellTotalH + 0.072 * S;
  const gearBoxW = 0.24 * S;
  const gearBoxH = 0.155 * S;
  const gearBoxD = 0.132 * S;
  const leverPivotX = 0.092 * S;
  const rackShiftY = wingLift * 0.15 * S;
  const handleBaseY = gearCenterY + gearBoxH * 0.5 + 0.11 * S;
  const rCork = 0.068 * S;
  const corkH = 0.21 * S;
  const rHelix = 0.038 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, baseY,
    rBellBot, rBellInner, bellCollarH, bellTotalH, rNeck,
    gearCenterY, gearBoxW, gearBoxH, gearBoxD, leverPivotX,
    rackShiftY, handleBaseY, rCork, corkH, rHelix
  });

  const matMetal = makeMat('mat_opener_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.40
  });
  const matHardware = makeMat('mat_opener_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.96
  });
  const matGrip = makeMat('mat_opener_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matRubber = makeMat('mat_opener_rubber', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matCork = makeMat('mat_opener_cork', 'wood_natural', {
    color: '#C79B68', roughness: 0.88, metalness: 0.01, microKind: 'cork'
  });
  const matFoil = makeMat('mat_opener_foil', 'cloth_accent', {
    color: pal.foil, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_opener_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_opener_metal) matByName.mat_opener_metal.color.set(p.metal);
    if (matByName.mat_opener_hardware) matByName.mat_opener_hardware.color.set(p.hardware);
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_rubber) matByName.mat_opener_rubber.color.set(p.plinth);
    if (matByName.mat_opener_foil) matByName.mat_opener_foil.color.set(p.foil);
    if (matByName.mat_opener_glow) {
      matByName.mat_opener_glow.color.set(g);
      setDayEmissive(matByName.mat_opener_glow, g, 0.24);
      setNightEmissive(matByName.mat_opener_glow, g, 1.45);
    }
  });

  // ---- Optional Studio Display Plinth ----
  if (hasDisplayStand) {
    const plinthMesh = markNamedPart(makeMesh(
      'opener_display_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
      matRubber
    ));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.009 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
        foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const trayGeo = makeRecessedPanel(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.80, 0.026 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = makeMesh('plinth_velvet_tray', trayGeo, matGrip);
    trayMesh.position.set(0, L.footH + L.plinthH + 0.003 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rBellBot + 0.032 * S, 0.007 * S, 8, 28);
    const ledRing = markNamedPart(makeMesh('plinth_led_ring', ledRingGeo, matGlow, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.plinthTopY - 0.002 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'plinth_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.068 * S, 0.030 * S, 0.008 * S, 2, 2.6)),
      matHardware
    ));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.009 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_opener_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOMMELIER NO. 09', w * 0.5, h * 0.52, w - 56);
    }, {
      width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.26 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
      'plinth_rear_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
      matMetal
    );
    mountOnBounds(rearPlate, plinthMesh, '-z', 0.007 * S, [0, 0, 0], animGroup);
  }

  // ---- Lower Bell Collar & Open-Window Frame ----
  const bellCollarGeo = makeLatheProfile([
    [L.rBellInner, 0],
    [L.rBellBot, 0],
    [L.rBellBot + 0.008 * S, 0.014 * S],
    [L.rBellBot + 0.006 * S, 0.036 * S],
    [L.rBellBot * 0.90, L.bellCollarH],
    [L.rBellInner * 0.98, L.bellCollarH],
    [L.rBellInner * 0.96, 0.014 * S],
    [L.rBellInner, 0]
  ], 28);
  const bellCollar = markNamedPart(makeMesh('opener_bell_collar', bellCollarGeo, matMetal));
  bellCollar.position.set(0, L.baseY, 0);
  animGroup.add(bellCollar);
  bellCollarGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rBellInner - 0.012 * S, 0.004 * S],
    [L.rBellInner + 0.002 * S, 0.004 * S],
    [L.rBellInner + 0.002 * S, 0.044 * S],
    [L.rBellInner - 0.010 * S, 0.044 * S],
    [L.rBellInner - 0.012 * S, 0.004 * S]
  ], 24);
  const bellGasket = makeMesh('opener_bell_gasket', gasketGeo, matRubber);
  bellGasket.position.set(0, L.baseY, 0);
  animGroup.add(bellGasket);
  gasketGeo.dispose();

  const bellTrimRingGeo = new THREE.TorusGeometry(L.rBellBot + 0.005 * S, 0.009 * S, 8, 28);
  const bellTrimRing = makeMesh('opener_bell_trim_ring', bellTrimRingGeo, matHardware);
  bellTrimRing.rotation.x = Math.PI * 0.5;
  bellTrimRing.position.set(0, L.baseY + 0.028 * S, 0);
  animGroup.add(bellTrimRing);
  bellTrimRingGeo.dispose();

  for (const sx of [-1, 1]) {
    const strutPts = [
      [sx * (L.rBellBot * 0.84), L.baseY + L.bellCollarH - 0.012 * S, 0],
      [sx * (L.rBellBot * 0.80), L.baseY + L.bellTotalH * 0.44, 0],
      [sx * (L.rNeck * 0.92), L.baseY + L.bellTotalH * 0.74, 0],
      [sx * (L.rNeck * 0.84), L.baseY + L.bellTotalH - 0.020 * S, 0]
    ];
    const strutGeo = makeTaperedTube(strutPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.020 * S], 14, 8, {
      profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
    });
    const strut = markNamedPart(makeMesh(`opener_bell_pillar_${sx > 0 ? 'l' : 'r'}`, strutGeo, matMetal));
    animGroup.add(strut);
    strutGeo.dispose();

    const pillarAccentGeo = makeTaperedTube(
      [
        [sx * (L.rBellBot * 0.88), L.baseY + L.bellTotalH * 0.26, 0],
        [sx * (L.rBellBot * 0.85), L.baseY + L.bellTotalH * 0.52, 0],
        [sx * (L.rNeck * 0.98), L.baseY + L.bellTotalH * 0.72, 0]
      ],
      0.011 * S, 10, 8, { profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1] }
    );
    const pillarAccent = makeMesh(`opener_pillar_inlay_${sx > 0 ? 'l' : 'r'}`, pillarAccentGeo, matHardware);
    animGroup.add(pillarAccent);
    pillarAccentGeo.dispose();
  }

  const upperCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.06, 0],
    [L.rNeck * 1.12, 0.022 * S],
    [L.rNeck * 0.96, 0.072 * S],
    [L.rNeck * 0.82, 0.098 * S],
    [0, 0.098 * S]
  ], 26);
  const upperCollar = markNamedPart(makeMesh('opener_upper_collar', upperCollarGeo, matMetal));
  upperCollar.position.set(0, L.baseY + L.bellTotalH - 0.068 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  // ---- Central Pinion Gear Housing ----
  const gearHousingGeo = makeRoundedBox(L.gearBoxW, L.gearBoxH, L.gearBoxD, 0.026 * S, 3, 2.55);
  const gearHousing = markNamedPart(makeMesh('opener_gear_housing', gearHousingGeo, matMetal));
  gearHousing.position.set(0, L.gearCenterY, 0);
  animGroup.add(gearHousing);
  gearHousingGeo.dispose();

  const recessW = L.gearBoxW * 0.68;
  const recessH = L.gearBoxH * 0.64;
  const frontRecessGeo = makeRecessedPanel(recessW, recessH, 0.026 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const frontRecess = makeMesh('opener_gear_window_front', frontRecessGeo, matRubber);
  frontRecess.position.set(0, L.gearCenterY, L.gearBoxD * 0.5 - 0.004 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = makeRecessedPanel(recessW, recessH, 0.026 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const backRecess = makeMesh('opener_gear_window_back', backRecessGeo, matRubber);
  backRecess.position.set(0, L.gearCenterY, -L.gearBoxD * 0.5 + 0.004 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.020 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`opener_pivot_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      bolt.position.set(sx * L.leverPivotX, L.gearCenterY, sz * (L.gearBoxD * 0.5 + 0.002 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_opener_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B202A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.hardware;
    ctx2d.font = 'bold 72px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S', w * 0.5, h * 0.53, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.35 });
  mountSurfaceDecal('opener_front_medallion', gearHousing, matMedallion, [0.064 * S, 0.064 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.012 * S, parent: animGroup
  });

  // ---- Helical Corkscrew Worm & Rack Shaft ----
  const wormTopY = L.baseY + L.bellTotalH - 0.025 * S + L.rackShiftY * 0.35;
  const wormBotY = L.baseY + 0.055 * S + L.rackShiftY * 0.35;
  const helixPts = [];
  const helixRadii = [];
  const turns = 3.5;
  const helixSteps = 44;
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const y = wormTopY + (wormBotY - wormTopY) * t;
    const ang = t * turns * Math.PI * 2;
    const radEnvelope = t < 0.12 ? (t / 0.12) : (t > 0.82 ? Math.max(0.05, 1.0 - (t - 0.82) / 0.18) : 1.0);
    const r = L.rHelix * radEnvelope;
    helixPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    helixRadii.push((0.011 - 0.006 * Math.pow(t, 2.2)) * S);
  }
  const helixGeo = makeTaperedTube(helixPts, helixRadii, 48, 8, { profile: 'round' });
  const helixMesh = markNamedPart(makeMesh('opener_helix_worm', helixGeo, matSteel));
  animGroup.add(helixMesh);
  helixGeo.dispose();

  const shaftBotY = wormTopY - 0.015 * S;
  const shaftTopY = L.handleBaseY + L.rackShiftY + 0.015 * S;
  const shaftH = Math.max(0.18 * S, shaftTopY - shaftBotY);
  const rackShaftGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, shaftH * 0.15],
    [0.024 * S, shaftH * 0.85], [0.028 * S, shaftH], [0, shaftH]
  ], 16);
  const rackShaft = markNamedPart(makeMesh('opener_rack_shaft', rackShaftGeo, matSteel));
  rackShaft.position.set(0, shaftBotY, 0);
  animGroup.add(rackShaft);
  rackShaftGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  for (let ti = 0; ti < 6; ti++) {
    const ty = L.gearCenterY - 0.045 * S + ti * 0.024 * S + L.rackShiftY * 0.45;
    if (ty > L.baseY + L.bellTotalH && ty < shaftTopY - 0.02 * S) {
      const tooth = makeMesh(`opener_rack_tooth_${ti + 1}`, toothGeo, matHardware);
      tooth.position.set(0, ty, 0);
      animGroup.add(tooth);
    }
  }
  toothGeo.dispose();

  // ---- Optional Natural Cork Prop ----
  if (hasCorkProp) {
    const corkY = L.baseY + 0.012 * S;
    const corkGeo = makeLatheProfile([
      [0, 0],
      [L.rCork * 0.92, 0],
      [L.rCork, 0.012 * S],
      [L.rCork * 1.03, L.corkH * 0.5],
      [L.rCork, L.corkH - 0.014 * S],
      [L.rCork * 0.90, L.corkH],
      [0, L.corkH]
    ], 22);
    const corkMesh = markNamedPart(makeMesh('opener_wine_cork', corkGeo, matCork));
    corkMesh.position.set(0, corkY, 0);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const foilGeo = makeLatheProfile([
      [L.rCork * 0.98, 0],
      [L.rCork * 1.045, 0],
      [L.rCork * 1.05, 0.052 * S],
      [L.rCork * 1.01, 0.056 * S],
      [L.rCork * 0.98, 0.052 * S],
      [L.rCork * 0.98, 0]
    ], 22);
    const foilMesh = makeMesh('opener_cork_foil_collar', foilGeo, matFoil);
    foilMesh.position.set(0, corkY + 0.004 * S, 0);
    animGroup.add(foilMesh);
    foilGeo.dispose();
  }

  // ---- Articulated Wing Levers (Zeroed Rest Pose) ----
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.056 * S, 0.038 * S, 0.48),
    0.034 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${side}_pivot`, animGroup, [sx * L.leverPivotX, L.gearCenterY, 0], {
      role: 'wing_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sx > 0 ? { z: [0, 108] } : { z: [-108, 0] },
      defaultOpenRatio: wingLift
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `lever_${side}_offset`, { rot: [0, 0, sx * wingLift * 1.62] });

    const cog = makeMesh(`lever_${side}_pinion`, cogGeo, matHardware);
    leverOffset.add(cog);

    const armPts = [
      [0, 0, 0],
      [sx * 0.068 * S, -0.055 * S, 0],
      [sx * 0.128 * S, -0.205 * S, 0],
      [sx * 0.148 * S, -0.375 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.028 * S, 0.025 * S, 0.032 * S], 14, 10, {
      profile: 'strap', aspect: 0.48, widthHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`lever_${side}_arm`, armGeo, matMetal));
    leverOffset.add(armMesh);
    armGeo.dispose();

    const inlayPts = [
      [sx * 0.088 * S, -0.090 * S, 0],
      [sx * 0.138 * S, -0.215 * S, 0],
      [sx * 0.156 * S, -0.340 * S, 0]
    ];
    const inlayGeo = makeTaperedTube(inlayPts, [0.016 * S, 0.018 * S, 0.016 * S], 10, 8, {
      profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const inlayMesh = makeMesh(`lever_${side}_grip_inlay`, inlayGeo, matGrip);
    leverOffset.add(inlayMesh);
    inlayGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.072 * S, 0.016 * S, 2, 2.5));
    const tipCap = makeMesh(`lever_${side}_tip_pad`, tipCapGeo, matHardware);
    tipCap.position.set(sx * 0.148 * S, -0.388 * S, 0);
    tipCap.rotation.z = sx * 0.18;
    leverOffset.add(tipCap);
    tipCapGeo.dispose();
  }
  cogGeo.dispose();

  // ---- Rotary Top Turning Handle + Integrated Bottle-Cap Opener ----
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_spin_pivot', animGroup, [0, L.handleBaseY + L.rackShiftY, 0], {
    role: 'rotary_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const handleCollarGeo = makeLatheProfile([
    [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.052 * S, 0.008 * S],
    [0.042 * S, 0.036 * S], [0, 0.036 * S]
  ], 20);
  const handleCollar = makeMesh('handle_stem_collar', handleCollarGeo, matHardware);
  handlePivot.add(handleCollar);
  handleCollarGeo.dispose();

  const loopPts = [];
  const loopSegs = 28;
  for (let i = 0; i < loopSegs; i++) {
    const a = (i / loopSegs) * Math.PI * 2;
    const lx = Math.cos(a) * 0.165 * S;
    const ly = 0.095 * S + Math.sin(a) * 0.072 * S;
    loopPts.push([lx, ly, 0]);
  }
  const loopGeo = makeTaperedTube(loopPts, 0.022 * S, 32, 10, {
    closed: true, profile: 'strap', aspect: 0.62, widthHint: [0, 0, 1]
  });
  const handleLoop = markNamedPart(makeMesh('handle_turn_loop', loopGeo, matMetal));
  handlePivot.add(handleLoop);
  loopGeo.dispose();

  const openerLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.5));
  const openerLip = makeMesh('handle_cap_opener_lip', openerLipGeo, matSteel);
  openerLip.position.set(0, 0.036 * S, 0);
  handlePivot.add(openerLip);
  openerLipGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const sleeveGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.056 * S, 0.018 * S, 2, 2.5);
    const sleeve = makeMesh(`handle_grip_sleeve_${side}`, sleeveGeo, matGrip);
    sleeve.position.set(sx * 0.162 * S, 0.095 * S, 0);
    handlePivot.add(sleeve);
    sleeveGeo.dispose();
  }

  const crownBezelGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const crownBezel = makeMesh('handle_crown_bezel', crownBezelGeo, matHardware);
  crownBezel.position.set(0, 0.168 * S, 0);
  handlePivot.add(crownBezel);
  crownBezelGeo.dispose();

  const crownGemGeo = new THREE.SphereGeometry(0.016 * S, 12, 8);
  const crownGem = makeMesh('handle_crown_gem', crownGemGeo, matGlow, false);
  crownGem.scale.set(1.0, 0.55, 1.0);
  crownGem.position.set(0, 0.184 * S, 0);
  handlePivot.add(crownGem);
  crownGemGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  const topAnchorY = L.handleBaseY + L.rackShiftY + 0.28 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', handlePivot, [0, 0.095 * S, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_wine_opener_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}