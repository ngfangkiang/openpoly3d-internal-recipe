// Asset: hand_sanitizer_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'hand_sanitizer_bottle',
  name: 'Hand Sanitizer Pump Bottle',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'pump_dispenser', 'customizable_colorway'],
  sceneTags: ['sanitizer', 'bottle', 'hygiene', 'clinical', 'ecommerce', 'product', 'pump', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the pump head for floating product badges or UI callouts',
    tip_fx: 'At the dispenser nozzle tip for gel droplet or mist VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_aqua',
      options: ['clinical_aqua', 'botanical_aloe', 'citrus_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.60,
      max: 0.90,
      step: 0.05
    },
    hasDisplayPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpPressed: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Aqua Showcase',
      values: { colorway: 'clinical_aqua', accentColor: '', bottleHeight: 0.74, hasDisplayPlinth: true, pumpPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aloe Travel',
      values: { colorway: 'botanical_aloe', accentColor: '', bottleHeight: 0.60, hasDisplayPlinth: false, pumpPressed: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Citrus Dispenser',
      values: { colorway: 'citrus_amber', accentColor: '', bottleHeight: 0.90, hasDisplayPlinth: true, pumpPressed: 0.4, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Active Dispense',
      values: { colorway: 'clinical_aqua', accentColor: '#00E5FF', bottleHeight: 0.78, hasDisplayPlinth: true, pumpPressed: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Countertop Aloe Bottle',
      values: { colorway: 'botanical_aloe', accentColor: '#3FB950', bottleHeight: 0.70, hasDisplayPlinth: false, pumpPressed: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'liquid_soap_dispenser',
    'facial_tissue_box',
    'antiseptic_spray_bottle',
    'first_aid_travel_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_aqua', 'botanical_aloe', 'citrus_amber'], 'clinical_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.60, 0.90, 0.74);
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const pumpPressed = clamp(options.pumpPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, hasDisplayPlinth, pumpPressed, nightMode, scale: S
  });

  const PALETTES = {
    clinical_aqua: {
      glass: '#D6F3FA',
      gel: '#6ECFF6',
      pump: '#F4F8FB',
      metal: '#B8C4D0',
      rubber: '#2B3642',
      plinth: '#232B35',
      glow: '#00E5FF',
      labelBg: '#F7FCFF',
      labelAccent: '#1B82C5',
      labelTitle: 'PURE SHIELD',
      labelSub: '75% CLINICAL GEL'
    },
    botanical_aloe: {
      glass: '#DEF7EC',
      gel: '#74D99F',
      pump: '#F5F7F2',
      metal: '#C5B896',
      rubber: '#2B3B32',
      plinth: '#24312A',
      glow: '#3FB950',
      labelBg: '#F6FBF7',
      labelAccent: '#2E8555',
      labelTitle: 'ALOE GUARD',
      labelSub: 'BOTANICAL 70% GEL'
    },
    citrus_amber: {
      glass: '#FCEFD6',
      gel: '#F7B955',
      pump: '#FAF6F0',
      metal: '#D4A24C',
      rubber: '#3C3028',
      plinth: '#2D2520',
      glow: '#FF9E2C',
      labelBg: '#FFFBF2',
      labelAccent: '#D97718',
      labelTitle: 'CITRUS CLEAN',
      labelSub: 'VITAMIN E 75% GEL'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_aqua;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthH = hasDisplayPlinth ? 0.14 * S : 0;
  const footH = hasDisplayPlinth ? 0.024 * S : 0;
  const plinthW = 0.68 * S;
  const plinthD = 0.56 * S;
  const bottleBaseY = plinthH;
  const bodyH = bottleHeight * S;
  const rBottle = 0.21 * S;
  const scaleX = 1.12;
  const scaleZ = 0.84;
  const rNeck = 0.068 * S;
  const rCollar = 0.088 * S;
  const collarH = 0.085 * S;
  const neckTopY = bottleBaseY + bodyH;
  const collarTopY = neckTopY + collarH;
  const stemExposedH = 0.095 * S;
  const pumpHeadY = collarTopY + stemExposedH;
  const pumpStroke = 0.044 * S;
  const rStem = 0.026 * S;
  const rSpout = 0.020 * S;
  const rOrbit = 0.39 * S;

  const L = strictLayout({
    S, plinthH, footH, plinthW, plinthD, bottleBaseY, bodyH,
    rBottle, scaleX, scaleZ, rNeck, rCollar, collarH,
    neckTopY, collarTopY, stemExposedH, pumpHeadY, pumpStroke,
    rStem, rSpout, rOrbit, hasDisplayPlinth
  });

  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    hdrClearcoat: 0.92,
    hdrClearcoatRoughness: 0.08
  });

  const matGel = makeMat('mat_gel_core', 'primary_surface', {
    color: pal.gel,
    roughness: 0.18,
    metalness: 0.04,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.12
  });

  const matPump = makeMat('mat_pump_plastic', 'primary_surface', {
    color: pal.pump,
    roughness: 0.42,
    metalness: 0.02,
    hdrClearcoat: 0.28
  });

  const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });

  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });

  const matPlinth = makeMat('mat_plinth_body', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'panel_lines'
  });

  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDipTube = makeMat('mat_dip_tube', 'primary_surface', {
    color: '#EAF4FA',
    roughness: 0.32,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_aqua;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_gel_core) matByName.mat_gel_core.color.set(p.gel);
    if (matByName.mat_pump_plastic) matByName.mat_pump_plastic.color.set(p.pump);
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_accent_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_accent_glow, gHex, 1.45);
    }
    if (matByName.mat_plaque_decal) {
      setDayEmissive(matByName.mat_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_plaque_decal, gHex, 1.25);
    }
  });

  const segLathe = lodSeg(26, 16);

  // ---- 1. Optional Commercial Showcase Plinth ----
  if (L.hasDisplayPlinth) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH - L.footH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + (L.plinthH - L.footH) * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.10 * S, L.footH + 0.008 * S, 0.10 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.38), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const stageRingGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 1.18, 0],
      [L.rBottle * 1.22, 0.008 * S],
      [L.rBottle * 1.16, 0.018 * S],
      [0, 0.018 * S]
    ], segLathe, [L.scaleX, 1, L.scaleZ]);
    const stageRing = makeMesh('showcase_plinth_ring', stageRingGeo, matMetal);
    stageRing.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(stageRing);
    stageRingGeo.dispose();

    const ledGeo = new THREE.TorusGeometry(L.rBottle * 1.22, 0.008 * S, 8, segLathe);
    ledGeo.scale(L.scaleX, L.scaleZ, 1);
    const ledStrip = makeMesh('showcase_led_strip', ledGeo, matGlow, false);
    ledStrip.rotation.x = Math.PI * 0.5;
    ledStrip.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(ledStrip);
    ledGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueGeo, matMetal));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121822';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('99.9% ANTISEPTIC · 500 ML', w * 0.5, h * 0.72, w - 56);
    }, {
      width: 512,
      height: 144,
      roughness: 0.24,
      metalness: 0.12,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.060 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearBayGeo = makeRecessedPanel(0.28 * S, 0.064 * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
    const rearBay = makeMesh('showcase_rear_bay', rearBayGeo, matRubber);
    mountOnBounds(rearBay, plinthMesh, '-z', 0.012 * S, [0, 0, 0], animGroup);
    rearBayGeo.dispose();
  }

  // ---- 2. Bottle Outer Shell, Gel Core, Base Bumper & Dip Tube ----
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.94, 0],
    [L.rBottle * 1.03, 0.018 * S],
    [L.rBottle * 1.035, 0.056 * S],
    [L.rBottle * 0.99, 0.066 * S],
    [0, 0.066 * S]
  ], segLathe, [L.scaleX, 1, L.scaleZ]);
  const baseBumper = markNamedPart(makeMesh('bottle_base_bumper', bumperGeo, matRubber));
  baseBumper.position.set(0, L.bottleBaseY, 0);
  animGroup.add(baseBumper);
  bumperGeo.dispose();

  const gelH = L.bodyH * 0.78;
  const rGel = L.rBottle - 0.018 * S;
  const gelGeo = makeLatheProfile([
    [0, 0.022 * S],
    [rGel * 0.88, 0.022 * S],
    [rGel * 0.99, 0.075 * S],
    [rGel * 1.00, gelH * 0.45],
    [rGel * 0.98, gelH * 0.86],
    [rGel * 0.92, gelH],
    [0, gelH - 0.008 * S]
  ], segLathe, [L.scaleX, 1, L.scaleZ]);
  const gelMesh = markNamedPart(makeMesh('bottle_gel_core', gelGeo, matGel));
  gelMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(gelMesh);
  gelGeo.dispose();

  const meniscusGeo = makeLatheProfile([
    [0, 0],
    [rGel * 0.90, 0.008 * S],
    [rGel * 0.94, 0.016 * S],
    [0, 0.010 * S]
  ], segLathe, [L.scaleX, 1, L.scaleZ]);
  const meniscusMesh = makeMesh('bottle_gel_meniscus', meniscusGeo, matPump);
  meniscusMesh.position.set(0, L.bottleBaseY + gelH - 0.010 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const [bIdx, bx, by, bz, bScale] of [
    [1, -0.068, 0.34, 0.095, 1.15],
    [2, 0.082, 0.56, 0.082, 0.85],
    [3, 0.020, 0.72, -0.088, 0.95]
  ]) {
    const bubble = makeMesh(`gel_bubble_${bIdx}`, bubbleGeo, matGlow, false);
    bubble.position.set(bx * S, L.bottleBaseY + gelH * by, bz * S);
    bubble.scale.setScalar(bScale);
    animGroup.add(bubble);
  }
  bubbleGeo.dispose();

  const dipTubePts = [
    [0, L.neckTopY + 0.025 * S, 0],
    [0.005 * S, L.bottleBaseY + L.bodyH * 0.65, 0.006 * S],
    [0.016 * S, L.bottleBaseY + L.bodyH * 0.30, 0.018 * S],
    [0.036 * S, L.bottleBaseY + 0.040 * S, 0.032 * S]
  ];
  const dipTubeGeo = makeTaperedTube(dipTubePts, 0.011 * S, 14, 8, { capEnds: true });
  const dipTube = markNamedPart(makeMesh('bottle_dip_tube', dipTubeGeo, matDipTube));
  animGroup.add(dipTube);
  dipTubeGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rBottle * 0.92, 0.010 * S],
    [L.rBottle * 1.00, 0.070 * S],
    [L.rBottle * 1.01, L.bodyH * 0.45],
    [L.rBottle * 0.99, L.bodyH * 0.74],
    [L.rBottle * 0.82, L.bodyH * 0.87],
    [L.rNeck * 1.12, L.bodyH * 0.95],
    [L.rNeck, L.bodyH],
    [0, L.bodyH]
  ], segLathe, [L.scaleX, 1, L.scaleZ]);
  const glassMesh = markNamedPart(makeMesh('bottle_glass_shell', glassGeo, matGlass));
  glassMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // ---- 3. Front & Rear Embossed Commercial Product Labels ----
  const labelW = L.rBottle * L.scaleX * 1.30;
  const labelH = L.bodyH * 0.50;
  const labelY = L.bottleBaseY + L.bodyH * 0.44;
  const labelZ = L.rBottle * L.scaleZ - 0.006 * S;

  const frontLabelBackGeo = makeRoundedBox(labelW, labelH, 0.024 * S, 0.010 * S, 2, 2.4);
  const frontLabelBack = markNamedPart(makeMesh('bottle_front_label_plate', frontLabelBackGeo, matPump));
  frontLabelBack.position.set(0, labelY, labelZ);
  animGroup.add(frontLabelBack);
  frontLabelBackGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bottle_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.24));
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.125, w - 44);

    // Clinical shield + cross emblem
    const cx = w * 0.5;
    const cy = h * 0.46;
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 68, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(cx - 14, cy - 40, 28, 80);
    ctx2d.fillRect(cx - 40, cy - 14, 80, 28);

    ctx2d.fillStyle = '#1B2430';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HAND SANITIZER', cx, h * 0.72, w - 48);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.labelSub, cx, h * 0.83, w - 48);
    ctx2d.fillStyle = '#52606D';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('KILLS 99.9% GERMS · 500 mL', cx, h * 0.92, w - 48);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.04 });

  mountSurfaceDecal('bottle_front_label_decal', frontLabelBack, matFrontLabel, [labelW * 0.90, labelH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearLabelBackGeo = makeRoundedBox(labelW * 0.88, labelH * 0.88, 0.022 * S, 0.009 * S, 2, 2.4);
  const rearLabelBack = markNamedPart(makeMesh('bottle_rear_label_plate', rearLabelBackGeo, matPump));
  rearLabelBack.position.set(0, labelY, -labelZ);
  animGroup.add(rearLabelBack);
  rearLabelBackGeo.dispose();

  const matRearLabel = makeCanvasDecal('mat_bottle_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#1B2430';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRUG FACTS', 36, 56, w - 72);
    ctx2d.fillRect(36, 82, w - 72, 6);
    ctx2d.font = '22px sans-serif';
    ctx2d.fillStyle = '#334155';
    ctx2d.fillText('Active: Ethyl Alcohol 75% v/v', 36, 120, w - 72);
    ctx2d.fillText('Purpose: Antiseptic Hand Gel', 36, 156, w - 72);
    ctx2d.fillText('Use: Rub hands briskly until dry.', 36, 200, w - 72);
    ctx2d.fillText('Caution: Flammable. Keep cool.', 36, 236, w - 72);
    // Stylized barcode at bottom
    ctx2d.fillStyle = '#111827';
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(64 + i * 16, 320, bw, 110);
    }
    ctx2d.font = '20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('8 801234 567890', w * 0.5, 456, w - 72);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.02 });

  mountSurfaceDecal('bottle_rear_label_decal', rearLabelBack, matRearLabel, [labelW * 0.78, labelH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 4. Shoulder Trim, Ribbed Screw Collar & Safety Lock Clip ----
  const shoulderTrimGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.12, 0],
    [L.rCollar * 1.14, 0.016 * S],
    [L.rCollar * 1.04, 0.026 * S],
    [0, 0.026 * S]
  ], segLathe);
  const shoulderTrim = makeMesh('bottle_shoulder_trim', shoulderTrimGeo, matMetal);
  shoulderTrim.position.set(0, L.neckTopY - 0.014 * S, 0);
  animGroup.add(shoulderTrim);
  shoulderTrimGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar, L.collarH * 0.86],
    [L.rCollar * 0.86, L.collarH],
    [0, L.collarH]
  ], segLathe);
  const screwCollar = markNamedPart(makeMesh('bottle_screw_collar', collarGeo, matPump));
  screwCollar.position.set(0, L.neckTopY, 0);
  animGroup.add(screwCollar);
  collarGeo.dispose();

  const metalBandGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.04, 0],
    [L.rCollar * 1.04, 0.018 * S],
    [0, 0.018 * S]
  ], segLathe);
  const metalBand = makeMesh('bottle_metal_band', metalBandGeo, matMetal);
  metalBand.position.set(0, L.neckTopY + L.collarH * 0.72, 0);
  animGroup.add(metalBand);
  metalBandGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, L.collarH * 0.64, 0.016 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`bottle_collar_rib_${i + 1}`, ribGeo, matPump);
    rib.position.set(Math.sin(ang) * (L.rCollar - 0.002 * S), L.neckTopY + L.collarH * 0.36, Math.cos(ang) * (L.rCollar - 0.002 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const clipPts = [];
  const rClip = L.rStem + 0.014 * S;
  for (let i = 0; i <= 10; i++) {
    const ang = -Math.PI * 0.68 + (i / 10) * Math.PI * 1.36;
    clipPts.push([Math.sin(ang) * rClip, L.collarTopY + 0.018 * S, Math.cos(ang) * rClip]);
  }
  const clipGeo = makeTaperedTube(clipPts, 0.010 * S, 16, 8, { profile: 'strap', aspect: 1.4, capEnds: true });
  const safetyClip = markNamedPart(makeMesh('bottle_safety_clip', clipGeo, matRubber));
  animGroup.add(safetyClip);
  clipGeo.dispose();

  const clipTabGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.044 * S, 0.005 * S, 2, 2.4);
  const clipTab = makeMesh('bottle_safety_clip_tab', clipTabGeo, matRubber);
  clipTab.position.set(0, L.collarTopY + 0.018 * S, rClip + 0.018 * S);
  animGroup.add(clipTab);
  clipTabGeo.dispose();

  // ---- 5. Articulated Pump Dispenser Head (Zeroed Prismatic Slide Pivot) ----
  const pumpPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpHeadY, 0], {
    role: 'pump_actuator',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pumpStroke, 0] },
    defaultOpenRatio: pumpPressed
  }));
  const pumpOffset = makeOffsetGroup(pumpPivot, 'pump_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pumpPressed * L.pumpStroke, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -L.stemExposedH - 0.055 * S],
    [L.rStem, -L.stemExposedH - 0.055 * S],
    [L.rStem, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(18, 12));
  const plungerStem = markNamedPart(makeMesh('pump_plunger_stem', stemGeo, matMetal));
  pumpOffset.add(plungerStem);
  stemGeo.dispose();

  const headW = 0.118 * S;
  const headH = 0.072 * S;
  const headD = 0.155 * S;
  const headGeo = makeRoundedBox(headW, headH, headD, 0.024 * S, 3, 2.5);
  const actuatorHead = markNamedPart(makeMesh('pump_actuator_head', headGeo, matPump));
  actuatorHead.position.set(0, headH * 0.42, 0.010 * S);
  pumpOffset.add(actuatorHead);
  headGeo.dispose();

  const thumbPadGeo = makeRoundedBox(headW * 0.74, 0.016 * S, headD * 0.68, 0.008 * S, 2, 2.5);
  const thumbPad = makeMesh('pump_thumb_pad', thumbPadGeo, matRubber);
  thumbPad.position.set(0, headH * 0.88, -0.004 * S);
  pumpOffset.add(thumbPad);
  thumbPadGeo.dispose();

  const matTopArrow = makeCanvasDecal('mat_pump_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3642';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAF4FA';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 80, Math.PI * 0.2, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EAF4FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('pump_top_arrow_decal', thumbPad, matTopArrow, [0.068 * S, 0.068 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pumpOffset
  });

  const spoutPts = [
    [0, headH * 0.44, 0.055 * S],
    [0, headH * 0.45, 0.145 * S],
    [0, headH * 0.36, 0.215 * S],
    [0, headH * 0.14, 0.242 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [L.rSpout * 1.15, L.rSpout * 0.96, L.rSpout * 0.84, L.rSpout * 0.72], 16, 12, {
    profile: 'd_trim',
    aspect: 1.05,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const spoutArm = markNamedPart(makeMesh('pump_spout_arm', spoutGeo, matPump));
  pumpOffset.add(spoutArm);
  spoutGeo.dispose();

  const nozzleTipGeo = makeLatheProfile([
    [0, 0],
    [L.rSpout * 0.84, 0],
    [L.rSpout * 0.88, 0.016 * S],
    [L.rSpout * 0.72, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const nozzleTip = makeMesh('pump_nozzle_tip', nozzleTipGeo, matMetal);
  nozzleTip.position.set(0, headH * 0.14 - 0.018 * S, 0.242 * S);
  pumpOffset.add(nozzleTip);
  nozzleTipGeo.dispose();

  const dropScale = 0.75 + pumpPressed * 0.55;
  const dropletGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S * dropScale, 0.010 * S * dropScale],
    [0.016 * S * dropScale, 0.024 * S * dropScale],
    [0.008 * S * dropScale, 0.044 * S * dropScale],
    [0, 0.052 * S * dropScale]
  ], 12);
  const gelDroplet = markNamedPart(makeMesh('pump_gel_droplet', dropletGeo, matGlow, false));
  gelDroplet.position.set(0, headH * 0.14 - 0.018 * S - 0.044 * S * dropScale, 0.242 * S);
  pumpOffset.add(gelDroplet);
  dropletGeo.dispose();

  // ---- 6. Optional Orbital Hygiene Halo Ring (Web3D Showcase Motion) ----
  if (L.hasDisplayPlinth) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bottleBaseY + L.bodyH * 0.50, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.010 * S, 8, 32);
    const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
    orbitRing.rotation.set(0.32, 0, -0.22);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const [oIdx, sgn] of [[1, 1], [2, -1]]) {
      const orb = makeMesh(`showcase_orbit_node_${oIdx}`, orbGeo, matGlow, false);
      orb.position.set(sgn * L.rOrbit * Math.cos(-0.22), sgn * L.rOrbit * Math.sin(-0.22), 0);
      orb.userData.allowFloat = true;
      ringPivot.add(orb);
    }
    orbGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('label_anchor', animGroup, [0, L.pumpHeadY + headH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('tip_fx', pumpOffset, [0, headH * 0.14 - 0.020 * S, 0.242 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sanitizer_bottle',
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