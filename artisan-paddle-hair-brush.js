// Asset: artisan_paddle_hair_brush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted salon paddle hair brush with pneumatic rubber cushion, splayed ball-tip bristles, ionic collar indicator & optional vanity display stand.
export const meta = {
  id: 'artisan_paddle_hair_brush',
  name: 'Artisan Paddle Hair Brush',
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
  affordances: ['web3d_showcase', 'handheld_grooming', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'hair_brush', 'grooming', 'vanity', 'salon', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the brush crown for e-commerce price tags, ratings, or UI callouts',
    grip: 'Mid-handle ergonomic grip point for character holding or turntable rigging'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'blush_ceramic', 'obsidian_salon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paddleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingLoop: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Salon Hero',
      values: { colorway: 'warm_walnut', accentColor: '', paddleWidth: 0.42, hasDisplayStand: true, hasHangingLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Brush',
      values: { colorway: 'blush_ceramic', accentColor: '', paddleWidth: 0.34, hasDisplayStand: false, hasHangingLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Detangling Paddle',
      values: { colorway: 'obsidian_salon', accentColor: '', paddleWidth: 0.52, hasDisplayStand: true, hasHangingLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Ionic Night Showcase',
      values: { colorway: 'obsidian_salon', accentColor: '#00E5FF', paddleWidth: 0.44, hasDisplayStand: true, hasHangingLoop: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Blush Ceramic Handheld',
      values: { colorway: 'blush_ceramic', accentColor: '#FF9E2C', paddleWidth: 0.48, hasDisplayStand: false, hasHangingLoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_hair_dryer',
    'vanity_makeup_mirror',
    'artisan_wooden_comb',
    'botanical_hair_serum_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'blush_ceramic', 'obsidian_salon'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paddleWidth = clamp(options.paddleWidth, 0.34, 0.52, 0.42);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasHangingLoop = options.hasHangingLoop !== undefined ? Boolean(options.hasHangingLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, paddleWidth, hasDisplayStand, hasHangingLoop, nightMode, scale: S
  });

  const PALETTES = {
    warm_walnut:    { body: '#8C5835', cushion: '#2B2F36', metal: '#D4A24C', pin: '#D8B282', tip: '#FFF5E6', plinth: '#E5DDD2', leather: '#5A3A22', glow: '#FF9E2C' },
    blush_ceramic:  { body: '#E8B8B4', cushion: '#F4EAE6', metal: '#E0B57E', pin: '#F2E5DC', tip: '#FFFFFF', plinth: '#EFE9E4', leather: '#B97A73', glow: '#FF5C8D' },
    obsidian_salon: { body: '#2C313A', cushion: '#1E2228', metal: '#B8C4D0', pin: '#464E59', tip: '#D6E2EE', plinth: '#232830', leather: '#3A3F47', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const standLiftY = hasDisplayStand ? 0.14 * S : 0.0;
  const plinthW = 0.54 * S;
  const plinthH = 0.12 * S;
  const plinthD = 0.42 * S;
  const handleH = 0.48 * S;
  const handleBotY = standLiftY;
  const neckY = handleBotY + handleH;
  const rNeck = 0.044 * S;
  const paddleW = paddleWidth * S;
  const paddleH = 0.56 * S;
  const paddleThick = 0.064 * S;
  const paddleHalfW = paddleW * 0.5;
  const paddleHalfH = paddleH * 0.5;
  const paddleCenterY = neckY + paddleHalfH - 0.025 * S;
  const cushionRx = paddleHalfW * 0.80;
  const cushionRy = paddleHalfH * 0.82;
  const cushionRz = 0.046 * S;
  const cushionCenterZ = paddleThick * 0.5 - 0.010 * S;
  const pinLen = 0.078 * S;
  const rPinBase = 0.0075 * S;
  const rPinTip = 0.0048 * S;
  const rBall = 0.0105 * S;

  const L = strictLayout({
    S, standLiftY, plinthW, plinthH, plinthD,
    handleH, handleBotY, neckY, rNeck,
    paddleW, paddleH, paddleThick, paddleHalfW, paddleHalfH, paddleCenterY,
    cushionRx, cushionRy, cushionRz, cushionCenterZ,
    pinLen, rPinBase, rPinTip, rBall
  });

  const matBody = makeMat('mat_brush_body', colorway === 'warm_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.body, roughness: colorway === 'warm_walnut' ? 0.68 : 0.42, metalness: 0.03,
    hdrClearcoat: colorway === 'warm_walnut' ? 0.25 : 0.55
  });
  const matCushion = makeMat('mat_brush_cushion', 'secondary_trim', {
    color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_brush_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPin = makeMat('mat_brush_pin', 'wood_natural', {
    color: pal.pin, roughness: 0.44, metalness: 0.12
  });
  const matTip = makeMat('mat_brush_tip', 'primary_surface', {
    color: pal.tip, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.72
  });
  const matPlinth = makeMat('mat_brush_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02
  });
  const matLeather = makeMat('mat_brush_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matGlow = makeMat('mat_brush_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brush_body) matByName.mat_brush_body.color.set(p.body);
    if (matByName.mat_brush_cushion) matByName.mat_brush_cushion.color.set(p.cushion);
    if (matByName.mat_brush_metal) matByName.mat_brush_metal.color.set(p.metal);
    if (matByName.mat_brush_pin) matByName.mat_brush_pin.color.set(p.pin);
    if (matByName.mat_brush_tip) matByName.mat_brush_tip.color.set(p.tip);
    if (matByName.mat_brush_plinth) matByName.mat_brush_plinth.color.set(p.plinth);
    if (matByName.mat_brush_leather) matByName.mat_brush_leather.color.set(p.leather);
    if (matByName.mat_brush_glow) {
      matByName.mat_brush_glow.color.set(gHex);
      setDayEmissive(matByName.mat_brush_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_brush_glow, gHex, 1.45);
    }
    if (matByName.mat_brush_plaque_decal) {
      setDayEmissive(matByName.mat_brush_plaque_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_brush_plaque_decal, gHex, 1.15);
    }
  });

  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6);
    const plinth = markNamedPart(makeMesh('brush_display_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, 0.018 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const trimRingGeo = makeRoundedBox(L.plinthW * 0.88, 0.016 * S, L.plinthD * 0.86, 0.012 * S, 2, roleProfile.smoothness);
    const trimRing = makeMesh('brush_plinth_trim', trimRingGeo, matMetal);
    trimRing.position.set(0, 0.018 * S + L.plinthH + 0.005 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const footGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.072 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`brush_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.36), 0.011 * S, sz * (L.plinthD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleCupGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.092 * S, 0.024 * S],
      [0.074 * S, 0.068 * S],
      [0.064 * S, 0.074 * S],
      [0, 0.060 * S]
    ], 20, [1.0, 1.0, 0.82]);
    const cradleCup = markNamedPart(makeMesh('brush_stand_cradle', cradleCupGeo, matMetal));
    cradleCup.position.set(0, 0.018 * S + L.plinthH, 0);
    animGroup.add(cradleCup);
    cradleCupGeo.dispose();

    for (const sx of [-1, 1]) {
      const prongGeo = makeTaperedTube([
        [sx * 0.064 * S, L.plinthH + 0.045 * S, 0],
        [sx * 0.076 * S, L.plinthH + 0.115 * S, 0],
        [sx * 0.056 * S, L.plinthH + 0.185 * S, 0]
      ], [0.012 * S, 0.010 * S, 0.008 * S], 10, 8, { profile: 'strap', widthHint: [0, 0, 1] });
      const prong = makeMesh(`brush_stand_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matMetal);
      animGroup.add(prong);
      prongGeo.dispose();
    }

    const plaqueBezelGeo = makeRoundedBox(0.26 * S, 0.072 * S, 0.032 * S, 0.010 * S, 2, 2.6);
    const plaqueBezel = markNamedPart(makeMesh('brush_stand_plaque', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_brush_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F6F2EA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER', w * 0.5, h * 0.42, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 22px sans-serif';
      ctx2d.fillText('IONIC PADDLE', w * 0.5, h * 0.74, w - 48);
    }, {
      width: 512, height: 160, roughness: 0.28, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('brush_stand_plaque_face', plaqueBezel, matPlaque, [0.22 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0.004 * S],
    [0.056 * S, 0.045 * S],
    [0.062 * S, 0.130 * S],
    [0.054 * S, 0.250 * S],
    [0.043 * S, 0.370 * S],
    [0.046 * S, 0.455 * S],
    [0.052 * S, L.handleH + 0.025 * S],
    [0, L.handleH + 0.025 * S]
  ], 22, [1.0, 1.0, 0.76]);
  const handleMesh = markNamedPart(makeMesh('brush_handle', handleGeo, matBody));
  handleMesh.position.set(0, L.handleBotY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.052 * S, 0.012 * S],
    [0.058 * S, 0.036 * S],
    [0.052 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 20, [1.0, 1.0, 0.78]);
  const pommelCap = markNamedPart(makeMesh('brush_pommel_cap', pommelGeo, matMetal));
  pommelCap.position.set(0, L.handleBotY - 0.002 * S, 0);
  animGroup.add(pommelCap);
  pommelGeo.dispose();

  const gripBandGeo = makeLatheProfile([
    [0, 0.105 * S],
    [0.064 * S, 0.112 * S],
    [0.066 * S, 0.165 * S],
    [0.060 * S, 0.245 * S],
    [0.056 * S, 0.268 * S],
    [0, 0.268 * S]
  ], 20, [1.0, 1.0, 0.78]);
  const gripBand = markNamedPart(makeMesh('brush_grip_inlay', gripBandGeo, matCushion));
  gripBand.position.set(0, L.handleBotY, 0);
  animGroup.add(gripBand);
  gripBandGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.049 * S, 0.006 * S],
    [0.054 * S, 0.024 * S],
    [0.054 * S, 0.052 * S],
    [0.058 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 20, [1.0, 1.0, 0.78]);
  const ferrule = markNamedPart(makeMesh('brush_neck_ferrule', ferruleGeo, matMetal));
  ferrule.position.set(0, L.neckY - 0.042 * S, 0);
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.048 * S, 0.0065 * S, 8, 22);
  const ledRing = makeMesh('brush_ionic_led_ring', ledRingGeo, matGlow, false);
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.scale.set(1.0, 0.78, 1.0);
  ledRing.position.set(0, L.neckY - 0.010 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY - 0.010 * S, L.rNeck * 0.92 + 0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ionicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const ionicGem = makeMesh('brush_ionic_core_gem', ionicGemGeo, matGlow, false);
  ionicGem.scale.set(1.0, 1.0, 0.55);
  corePivot.add(ionicGem);
  ionicGemGeo.dispose();

  if (hasHangingLoop) {
    const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 14);
    const eyelet = markNamedPart(makeMesh('brush_pommel_eyelet', eyeletGeo, matMetal));
    eyelet.rotation.y = Math.PI * 0.5;
    eyelet.position.set(0, L.handleBotY + 0.046 * S, -0.042 * S);
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const loopGeo = makeTaperedTube([
      [0, L.handleBotY + 0.052 * S, -0.044 * S],
      [0.016 * S, L.handleBotY + 0.088 * S, -0.105 * S],
      [0.022 * S, L.handleBotY + 0.055 * S, -0.165 * S],
      [0.008 * S, L.handleBotY + 0.024 * S, -0.140 * S],
      [0, L.handleBotY + 0.040 * S, -0.048 * S]
    ], [0.007 * S, 0.008 * S, 0.008 * S, 0.008 * S, 0.007 * S], 18, 8, {
      profile: 'strap', widthHint: [1, 0, 0]
    });
    const loopMesh = markNamedPart(makeMesh('brush_hanging_loop', loopGeo, matLeather));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const paddlePts = [];
  const paddleSegs = 28;
  for (let i = 0; i < paddleSegs; i++) {
    const ang = (i / paddleSegs) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const taper = sa < 0 ? 1.0 - 0.16 * Math.abs(sa) : 1.0 + 0.04 * sa;
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.84) * L.paddleHalfW * taper;
    const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.88) * L.paddleHalfH;
    paddlePts.push([px, py]);
  }
  const paddleGeo = makeBeveledExtrude(paddlePts, L.paddleThick, 0.014 * S, {
    axis: 'z', bevelSegments: 3, smoothBevel: true
  });
  const paddleBody = markNamedPart(makeMesh('brush_paddle_body', paddleGeo, matBody));
  paddleBody.position.set(0, L.paddleCenterY, 0);
  animGroup.add(paddleBody);
  paddleGeo.dispose();

  const backDomeGeo = makeSmoothBlob(1.0, {
    wSeg: 18, hSeg: 14, amp: 0.0, freq: 1.0,
    scaleX: L.paddleHalfW * 0.86, scaleY: L.paddleHalfH * 0.88, scaleZ: 0.044 * S, seed: 3
  });
  const backDome = markNamedPart(makeMesh('brush_paddle_back_dome', backDomeGeo, matBody));
  backDome.position.set(0, L.paddleCenterY, -L.paddleThick * 0.5 + 0.008 * S);
  animGroup.add(backDome);
  backDomeGeo.dispose();

  const backMedallionGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.058 * S, 0.008 * S],
    [0.052 * S, 0.015 * S],
    [0, 0.015 * S]
  ], 20);
  const backMedallion = markNamedPart(makeMesh('brush_back_medallion', backMedallionGeo, matMetal));
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.paddleCenterY + 0.015 * S, -L.paddleThick * 0.5 - 0.028 * S);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_brush_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 92px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });
  mountSurfaceDecal('brush_back_monogram', backMedallion, matMedallionDecal, [0.092 * S, 0.092 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rimPts = paddlePts.map(([px, py]) => [px * 0.99, L.paddleCenterY + py * 0.99, L.paddleThick * 0.42]);
  const rimGeo = makeTaperedTube(rimPts, 0.0085 * S, 36, 8, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('brush_paddle_rim', rimGeo, matMetal));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const cushionGeo = makeSmoothBlob(1.0, {
    wSeg: 20, hSeg: 16, amp: 0.0, freq: 1.0,
    scaleX: L.cushionRx, scaleY: L.cushionRy, scaleZ: L.cushionRz, seed: 5
  });
  const cushionMesh = markNamedPart(makeMesh('brush_air_cushion', cushionGeo, matCushion));
  cushionMesh.position.set(0, L.paddleCenterY, L.cushionCenterZ);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const ventRowY = -L.cushionRy * 0.62;
  const ventU2 = (ventRowY / L.cushionRy) * (ventRowY / L.cushionRy);
  const ventZ = L.cushionCenterZ + L.cushionRz * Math.sqrt(Math.max(0.08, 1 - ventU2));
  const ventRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
  const ventRing = makeMesh('brush_air_vent_ring', ventRingGeo, matMetal);
  ventRing.position.set(0, L.paddleCenterY + ventRowY, ventZ + 0.001 * S);
  animGroup.add(ventRing);
  ventRingGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPinTip, L.rPinBase, L.pinLen, 6, 1);
  const ballGeo = new THREE.SphereGeometry(L.rBall, 7, 5);
  const cols = paddleWidth >= 0.46 ? 7 : 5;
  const rows = 7;
  const stepX = (L.cushionRx * 1.54) / Math.max(1, cols - 1);
  const stepY = (L.cushionRy * 1.56) / Math.max(1, rows - 1);
  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  let bristleIdx = 0;

  for (let r = 0; r < rows; r++) {
    const dy = (r - (rows - 1) * 0.5) * stepY;
    const rowCols = r === 0 || r === rows - 1 ? Math.max(3, cols - 2) : cols;
    for (let c = 0; c < rowCols; c++) {
      const dx = (c - (rowCols - 1) * 0.5) * stepX;
      if (r === 1 && Math.abs(dx) < stepX * 0.45) continue;
      const u2 = (dx / L.cushionRx) * (dx / L.cushionRx) + (dy / L.cushionRy) * (dy / L.cushionRy);
      if (u2 > 0.78) continue;

      const surfZ = L.cushionCenterZ + L.cushionRz * Math.sqrt(Math.max(0.08, 1 - u2));
      const splayX = (dx / L.cushionRx) * 0.24;
      const splayY = (dy / L.cushionRy) * 0.22;
      dirVec.set(splayX, splayY, 1.0).normalize();
      quat.setFromUnitVectors(upVec, dirVec);

      const embed = 0.014 * S;
      const pinCenterDist = L.pinLen * 0.5 - embed;
      const tipDist = L.pinLen - embed;

      bristleIdx++;
      const pinMesh = makeMesh(`brush_bristle_pin_${bristleIdx}`, pinGeo, matPin, false);
      pinMesh.position.set(dx + dirVec.x * pinCenterDist, L.paddleCenterY + dy + dirVec.y * pinCenterDist, surfZ + dirVec.z * pinCenterDist);
      pinMesh.quaternion.copy(quat);
      animGroup.add(pinMesh);

      const tipMesh = makeMesh(`brush_bristle_tip_${bristleIdx}`, ballGeo, matTip, false);
      tipMesh.position.set(dx + dirVec.x * tipDist, L.paddleCenterY + dy + dirVec.y * tipDist, surfZ + dirVec.z * tipDist);
      animGroup.add(tipMesh);
    }
  }
  pinGeo.dispose();
  ballGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.paddleCenterY + L.paddleHalfH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.handleBotY + L.handleH * 0.46, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_hair_brush_main',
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