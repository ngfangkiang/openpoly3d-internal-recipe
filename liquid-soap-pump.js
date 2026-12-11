// Asset: liquid_soap_pump | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'liquid_soap_pump',
  name: 'Liquid Soap Pump',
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
  affordances: ['web3d_showcase', 'interactive_pump', 'customizable_colorway'],
  sceneTags: ['soap', 'dispenser', 'pump', 'bottle', 'ecommerce', 'bathroom', 'spa', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above pump cap for floating product price, scent badge, or callout UI',
    nozzle_fx: 'At spout outlet tip for soap stream, foam, or droplet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'botanical_amber',
      options: ['botanical_amber', 'spa_ceramic', 'ocean_glass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasTrayBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpPress: {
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
      label: 'Botanical Amber Pump',
      values: { colorway: 'botanical_amber', accentColor: '', bottleWidth: 0.56, hasTrayBase: true, pumpPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Spa Dispenser',
      values: { colorway: 'spa_ceramic', accentColor: '', bottleWidth: 0.44, hasTrayBase: false, pumpPress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Marine Refill',
      values: { colorway: 'ocean_glass', accentColor: '', bottleWidth: 0.72, hasTrayBase: true, pumpPress: 0.6, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Spa Dispense',
      values: { colorway: 'ocean_glass', accentColor: '#00E5FF', bottleWidth: 0.60, hasTrayBase: true, pumpPress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Ceramic Counter',
      values: { colorway: 'spa_ceramic', accentColor: '#FF9E2C', bottleWidth: 0.68, hasTrayBase: false, pumpPress: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'frosted_serum_dropper',
    'ceramic_hand_cream_jar',
    'bamboo_soap_dish',
    'minimalist_reed_diffuser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['botanical_amber', 'spa_ceramic', 'ocean_glass'], 'botanical_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleWidth = clamp(options.bottleWidth, 0.44, 0.72, 0.56);
  const hasTrayBase = options.hasTrayBase !== undefined ? Boolean(options.hasTrayBase) : true;
  const pumpPress = clamp(options.pumpPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, bottleWidth, hasTrayBase, pumpPress, nightMode, scale: S });

  const PALETTES = {
    botanical_amber: {
      glass: '#C97B34', soap: '#E5A03A', metal: '#D4A24C', darkTrim: '#3A332E',
      tray: '#463E38', pebble: '#8A8178', labelBg: '#F7F0E4', labelInk: '#2F261F',
      title: 'AMBER BOTANICAL', subtitle: 'HAND WASH · 500 ML', glow: '#FF9E2C'
    },
    spa_ceramic: {
      glass: '#8EC5B6', soap: '#C9E6D6', metal: '#3B424C', darkTrim: '#262B33',
      tray: '#C9B79C', pebble: '#7A828E', labelBg: '#FFF6E5', labelInk: '#26342E',
      title: 'EUCALYPTUS SPA', subtitle: 'GENTLE CLEANSER · 500 ML', glow: '#3FB950'
    },
    ocean_glass: {
      glass: '#52A8DC', soap: '#7EE0E8', metal: '#B8C4D0', darkTrim: '#2D3642',
      tray: '#2C3440', pebble: '#6F7D8C', labelBg: '#EEF5FB', labelInk: '#1C2B3A',
      title: 'MARINE MINERAL', subtitle: 'HYDRATING SOAP · 500 ML', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.botanical_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rBottle = bottleWidth * 0.5 * S;
  const footH = hasTrayBase ? 0.024 * S : 0;
  const trayH = hasTrayBase ? 0.088 * S : 0;
  const trayW = Math.max(0.84 * S, rBottle * 2.55);
  const trayD = Math.max(0.68 * S, rBottle * 2.30);
  const bottleBaseY = hasTrayBase ? (footH + trayH - 0.030 * S) : 0;
  const bottleH = 0.76 * S;
  const neckH = 0.12 * S;
  const rNeck = Math.max(0.085 * S, rBottle * 0.34);
  const collarH = 0.115 * S;
  const rCollar = rNeck * 1.19;
  const collarBaseY = bottleBaseY + bottleH + 0.015 * S;
  const collarTopY = collarBaseY + collarH;
  const stemExposedH = 0.115 * S;
  const pumpStroke = 0.072 * S;
  const pumpBaseY = collarTopY + stemExposedH;
  const headH = 0.098 * S;
  const rHead = rCollar * 0.92;
  const nozzleLen = Math.max(0.24 * S, rBottle * 0.92);
  const nozzleTipY = headH * 0.24;
  const nozzleTipZ = nozzleLen + 0.048 * S;
  const pumpTopY = pumpBaseY + headH;
  const liquidH = bottleH * 0.76;

  const L = strictLayout({
    S, rBottle, footH, trayH, trayW, trayD, bottleBaseY, bottleH, neckH,
    rNeck, collarH, rCollar, collarBaseY, collarTopY, stemExposedH, pumpStroke,
    pumpBaseY, headH, rHead, nozzleLen, nozzleTipY, nozzleTipZ, pumpTopY, liquidH
  });

  const matGlass = makeMat('mat_soap_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
  });
  const matSoap = makeMat('mat_soap_liquid', 'primary_surface', {
    color: pal.soap, roughness: 0.14, metalness: 0.04,
    hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12
  });
  const matMetal = makeMat('mat_soap_pump_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkTrim = makeMat('mat_soap_dark_trim', 'secondary_trim', {
    color: pal.darkTrim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matTray = makeMat('mat_soap_tray', 'stone_mineral', {
    color: pal.tray, roughness: 0.84, metalness: 0.03, microKind: 'stone'
  });
  const matPebble = makeMat('mat_soap_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.62, metalness: 0.04, microKind: 'stone'
  });
  const matTube = makeMat('mat_soap_dip_tube', 'secondary_trim', {
    color: '#EEF5FB', roughness: 0.34, metalness: 0.04
  });
  const matLed = makeMat('mat_soap_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.botanical_amber;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soap_glass) matByName.mat_soap_glass.color.set(p.glass);
    if (matByName.mat_soap_liquid) matByName.mat_soap_liquid.color.set(p.soap);
    if (matByName.mat_soap_pump_metal) matByName.mat_soap_pump_metal.color.set(p.metal);
    if (matByName.mat_soap_dark_trim) matByName.mat_soap_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_soap_tray) matByName.mat_soap_tray.color.set(p.tray);
    if (matByName.mat_soap_pebble) matByName.mat_soap_pebble.color.set(p.pebble);
    if (matByName.mat_soap_led) {
      matByName.mat_soap_led.color.set(g);
      setDayEmissive(matByName.mat_soap_led, g, 0.16);
      setNightEmissive(matByName.mat_soap_led, g, 1.40);
    }
    if (matByName.mat_soap_plaque_decal) {
      setDayEmissive(matByName.mat_soap_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_soap_plaque_decal, g, 1.15);
    }
  });

  if (hasTrayBase) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.052 * S, 0.032 * S, 0.015 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('soap_drip_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.footH - 0.004 * S + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`soap_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
        foot.position.set(sx * (L.trayW * 0.39), L.footH * 0.5, sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const coasterGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 1.04, 0], [L.rBottle * 1.06, 0.008 * S],
      [L.rBottle * 1.02, 0.018 * S], [0, 0.018 * S]
    ], 24);
    const coaster = makeMesh('soap_tray_coaster', coasterGeo, matDarkTrim);
    coaster.position.set(0, L.bottleBaseY - 0.008 * S, 0);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'soap_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_soap_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 112, roughness: 0.32, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('soap_plaque_face', plaqueBezel, matPlaque, [0.25 * S, 0.040 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pebbleX = Math.min(L.trayW * 0.5 - 0.085 * S, L.rBottle + 0.075 * S);
    const pebbleZ = L.trayD * 0.5 - 0.11 * S;
    const pebbleGeoA = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.2, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.92, seed: 11 });
    const pebbleA = makeMesh('soap_tray_pebble_l', pebbleGeoA, matPebble);
    pebbleA.position.set(pebbleX, L.bottleBaseY + 0.018 * S, pebbleZ * 0.65);
    pebbleA.rotation.y = 0.45;
    animGroup.add(pebbleA);
    pebbleGeoA.dispose();

    const pebbleGeoB = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.5, scaleX: 1.15, scaleY: 0.55, scaleZ: 0.95, seed: 23 });
    const pebbleB = makeMesh('soap_tray_pebble_r', pebbleGeoB, matPebble);
    pebbleB.position.set(-pebbleX, L.bottleBaseY + 0.014 * S, -pebbleZ * 0.55);
    pebbleB.rotation.y = -0.62;
    animGroup.add(pebbleB);
    pebbleGeoB.dispose();
  }

  const baseFootGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.86, 0], [L.rBottle * 0.94, 0.014 * S],
    [L.rBottle * 0.96, 0.036 * S], [L.rBottle * 0.91, 0.048 * S], [0, 0.048 * S]
  ], 28);
  const baseFoot = makeMesh('soap_bottle_base_ring', baseFootGeo, matDarkTrim);
  baseFoot.position.set(0, L.bottleBaseY, 0);
  animGroup.add(baseFoot);
  baseFootGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, 0.034 * S],
    [L.rBottle * 0.80, 0.034 * S],
    [L.rBottle * 0.87, 0.08 * S],
    [L.rBottle * 0.89, L.liquidH * 0.45],
    [L.rBottle * 0.88, L.liquidH * 0.88],
    [L.rBottle * 0.84, L.liquidH],
    [L.rBottle * 0.52, L.liquidH - 0.008 * S],
    [0, L.liquidH - 0.010 * S]
  ], 26);
  const liquidMesh = markNamedPart(makeMesh('soap_liquid_core', liquidGeo, matSoap));
  liquidMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const dipTubeGeo = makeTaperedTube([
    [0, L.collarBaseY + 0.04 * S, 0],
    [0.012 * S, L.bottleBaseY + L.bottleH * 0.65, 0.010 * S],
    [0.036 * S, L.bottleBaseY + L.bottleH * 0.30, 0.024 * S],
    [L.rBottle * 0.38, L.bottleBaseY + 0.052 * S, L.rBottle * 0.18]
  ], [0.015 * S, 0.014 * S, 0.014 * S, 0.013 * S], 14, 8);
  const dipTube = makeMesh('soap_dip_tube', dipTubeGeo, matTube, false);
  animGroup.add(dipTube);
  dipTubeGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const bubbleCoords = [
    [L.rBottle * 0.36, 0.004 * S, L.rBottle * 0.34, 1.0],
    [-L.rBottle * 0.42, -0.002 * S, L.rBottle * 0.24, 0.78],
    [L.rBottle * 0.14, 0.005 * S, -L.rBottle * 0.44, 0.88],
    [-L.rBottle * 0.22, 0.003 * S, -L.rBottle * 0.32, 0.66]
  ];
  for (const [idx, [bx, by, bz, bScale]] of bubbleCoords.entries()) {
    const bub = makeMesh(`soap_bubble_${idx + 1}`, bubbleGeo, matTube, false);
    bub.position.set(bx, L.bottleBaseY + L.liquidH + by, bz);
    bub.scale.setScalar(bScale);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rBottle * 0.88, 0.016 * S],
    [L.rBottle * 0.98, 0.055 * S],
    [L.rBottle * 1.00, L.bottleH * 0.28],
    [L.rBottle * 1.00, L.bottleH * 0.68],
    [L.rBottle * 0.94, L.bottleH * 0.80],
    [L.rBottle * 0.74, L.bottleH * 0.91],
    [L.rNeck * 1.06, L.bottleH * 0.98],
    [L.rNeck, L.bottleH],
    [L.rNeck, L.bottleH + L.neckH],
    [0, L.bottleH + L.neckH]
  ], 28);
  const bottleMesh = markNamedPart(makeMesh('soap_bottle_glass', bottleGeo, matGlass));
  bottleMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_soap_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.5 + 20, h * 0.26, w * 0.5, h * 0.31);
    ctx2d.quadraticCurveTo(w * 0.5 - 20, h * 0.26, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.50, w - 88);
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.65, w - 96);
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(w * 0.28, h * 0.76, w * 0.44, 5);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = '500 18px sans-serif';
    ctx2d.fillText('PLANT DERIVED · PH BALANCED', w * 0.5, h * 0.85, w - 96);
  }, { width: 512, height: 512, roughness: 0.64, metalness: 0.02, transparent: false });

  mountSurfaceDecal('soap_front_label', bottleMesh, matFrontLabel, [L.rBottle * 1.18, L.bottleH * 0.46], {
    face: '+z', offsetUV: [0, -0.055 * S], surfaceOffset: 0.005 * S,
    conformToSurface: true, conformSegX: 14, conformSegY: 4, parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_soap_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DIRECTIONS & CARE', 40, 68, w - 80);
    ctx2d.font = '500 18px sans-serif';
    ctx2d.fillText('Apply onto wet hands, lather gently,', 40, 112, w - 80);
    ctx2d.fillText('and rinse clean with warm water.', 40, 142, w - 80);
    for (let i = 0; i < 16; i += 1) {
      const barW = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(48 + i * 14, h - 98, barW, 56);
    }
    ctx2d.font = '600 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('RECYCLABLE', w - 40, h - 58, 160);
  }, { width: 384, height: 320, roughness: 0.64, metalness: 0.02, transparent: false });

  mountSurfaceDecal('soap_back_label', bottleMesh, matBackLabel, [L.rBottle * 0.92, L.bottleH * 0.34], {
    face: '-z', offsetUV: [0, -0.055 * S], surfaceOffset: 0.005 * S,
    conformToSurface: true, conformSegX: 12, conformSegY: 4, parent: animGroup
  });

  const gasketGeo = new THREE.TorusGeometry(L.rCollar * 0.96, 0.011 * S, 8, 24);
  const gasketMesh = makeMesh('soap_collar_gasket', gasketGeo, matDarkTrim);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.collarBaseY + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.98, 0], [L.rCollar, 0.012 * S],
    [L.rCollar, L.collarH - 0.016 * S], [L.rCollar * 0.92, L.collarH],
    [0, L.collarH]
  ], 26);
  const collarMesh = markNamedPart(makeMesh('soap_collar_cap', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, L.collarH * 0.72, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 12; i += 1) {
    const ang = (i / 12) * Math.PI * 2;
    const rib = makeMesh(`soap_collar_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(Math.sin(ang) * (L.rCollar + 0.003 * S), L.collarBaseY + L.collarH * 0.48, Math.cos(ang) * (L.rCollar + 0.003 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const ledGeo = new THREE.TorusGeometry(L.rCollar * 0.90, 0.008 * S, 8, 24);
  const ledRing = markNamedPart(makeMesh('soap_collar_led_ring', ledGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.collarTopY - 0.002 * S, 0);
  animGroup.add(ledRing);
  ledGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.58, 0], [L.rCollar * 0.56, 0.026 * S],
    [L.rCollar * 0.46, 0.034 * S], [0, 0.034 * S]
  ], 20);
  const bushingMesh = makeMesh('soap_stem_bushing', bushingGeo, matDarkTrim);
  bushingMesh.position.set(0, L.collarTopY - 0.006 * S, 0);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const pumpHeadPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpBaseY, 0], {
    role: 'pump_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pumpStroke, 0] },
    defaultOpenRatio: pumpPress
  }));
  const pumpOffset = makeOffsetGroup(pumpHeadPivot, 'pump_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pumpPress * L.pumpStroke, 0]
  });

  const stemDepth = L.stemExposedH + 0.065 * S;
  const stemGeo = makeLatheProfile([
    [0, -stemDepth], [L.rCollar * 0.25, -stemDepth],
    [L.rCollar * 0.25, 0.025 * S], [0, 0.025 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('soap_pump_stem', stemGeo, matMetal));
  pumpOffset.add(stemMesh);
  stemGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0], [L.rHead * 0.86, 0], [L.rHead * 0.98, 0.018 * S],
    [L.rHead * 1.00, L.headH * 0.72], [L.rHead * 0.90, L.headH],
    [L.rHead * 0.54, L.headH - 0.009 * S], [0, L.headH - 0.013 * S]
  ], 26);
  const domeMesh = markNamedPart(makeMesh('soap_pump_dome', domeGeo, matMetal));
  pumpOffset.add(domeMesh);
  domeGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(L.rHead * 0.68, 0.007 * S, 8, 22);
  const topRing = makeMesh('soap_pump_top_ring', topRingGeo, matDarkTrim);
  topRing.rotation.x = Math.PI * 0.5;
  topRing.position.set(0, L.headH - 0.004 * S, 0);
  pumpOffset.add(topRing);
  topRingGeo.dispose();

  const rearTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, 2.5));
  const rearTab = makeMesh('soap_pump_rear_tab', rearTabGeo, matMetal);
  rearTab.position.set(0, L.headH * 0.64, -L.rHead * 0.92);
  pumpOffset.add(rearTab);
  rearTabGeo.dispose();

  const nozzleGeo = makeTaperedTube([
    [0, L.headH * 0.56, L.rHead * 0.30],
    [0, L.headH * 0.54, L.nozzleLen * 0.55],
    [0, L.headH * 0.46, L.nozzleLen * 0.95],
    [0, L.nozzleTipY, L.nozzleTipZ]
  ], [0.034 * S, 0.026 * S, 0.021 * S, 0.017 * S], 14, 12, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.92 });
  const nozzleMesh = markNamedPart(makeMesh('soap_pump_nozzle', nozzleGeo, matMetal));
  pumpOffset.add(nozzleMesh);
  nozzleGeo.dispose();

  const tipCollarGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.022 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const tipCollar = makeMesh('soap_nozzle_tip', tipCollarGeo, matDarkTrim);
  tipCollar.position.set(0, L.nozzleTipY - 0.012 * S, L.nozzleTipZ);
  tipCollar.rotation.x = 0.28;
  pumpOffset.add(tipCollar);
  tipCollarGeo.dispose();

  if (pumpPress > 0.05) {
    const dropScale = 0.65 + pumpPress * 0.55;
    const dropGeo = makeLatheProfile([
      [0, -0.052 * S * dropScale],
      [0.014 * S * dropScale, -0.044 * S * dropScale],
      [0.018 * S * dropScale, -0.026 * S * dropScale],
      [0.011 * S * dropScale, -0.004 * S * dropScale],
      [0.008 * S * dropScale, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    const droplet = markNamedPart(makeMesh('soap_nozzle_droplet', dropGeo, matSoap, false));
    droplet.position.set(0, L.nozzleTipY - 0.012 * S, L.nozzleTipZ + 0.004 * S);
    pumpOffset.add(droplet);
    dropGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.pumpTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_fx', pumpOffset, [0, L.nozzleTipY - 0.018 * S, L.nozzleTipZ + 0.004 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_soap_pump_body',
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