// Asset: bean_to_cup_brewer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Hinged bean hopper lid, prismatic sliding drip tray, articulated steam wand & pitcher, OLED & pressure gauge decals

export const meta = {
  id: 'bean_to_cup_brewer',
  name: 'Bean-to-Cup Espresso Brewer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['coffee', 'espresso', 'brewer', 'appliance', 'cafe', 'kitchen', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the front brew bay beneath the twin coffee spouts',
    top_stack: 'Top center of the closed bean hopper lid for stacking small props',
    cup_slot: 'Front drip grate placement point for espresso cups or travel mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_inox',
      options: ['brushed_inox', 'crema_walnut', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brewerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasMilkFrother: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Inox Barista',
      values: { colorway: 'brushed_inox', accentColor: '', brewerWidth: 0.36, hasMilkFrother: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Obsidian',
      values: { colorway: 'matte_obsidian', accentColor: '', brewerWidth: 0.30, hasMilkFrother: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cafe Crema',
      values: { colorway: 'crema_walnut', accentColor: '', brewerWidth: 0.44, hasMilkFrother: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Roast Active',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', brewerWidth: 0.38, hasMilkFrother: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Espresso Only',
      values: { colorway: 'crema_walnut', accentColor: '#00E5FF', brewerWidth: 0.42, hasMilkFrother: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'coffee_bean_canister',
    'espresso_knock_box',
    'ceramic_pour_over_set',
    'cafe_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_inox', 'crema_walnut', 'matte_obsidian'], 'brushed_inox');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brewerWidth = clamp(options.brewerWidth, 0.30, 0.44, 0.36);
  const hasMilkFrother = options.hasMilkFrother !== undefined ? Boolean(options.hasMilkFrother) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, brewerWidth, hasMilkFrother, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_inox:   { body: '#BCC6D1', trim: '#2E343D', wood: '#8B5A32', chrome: '#D7E0E8', led: '#00E5FF', cup: '#FFF6E5' },
    crema_walnut:   { body: '#EFE5D1', trim: '#3D352E', wood: '#7D4B28', chrome: '#D4A24C', led: '#FF9E2C', cup: '#F7EFE2' },
    matte_obsidian: { body: '#363C45', trim: '#22262C', wood: '#6E4726', chrome: '#B8C4D0', led: '#FF9E2C', cup: '#EAEFF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_inox;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = brewerWidth * S;
  const bodyD = 0.44 * S;
  const footH = 0.018 * S;
  const plinthH = 0.046 * S;
  const towerH = 0.355 * S;
  const towerD = bodyD * 0.58;
  const towerZ = -bodyD * 0.5 + towerD * 0.5 + 0.032 * S;
  const towerFrontZ = towerZ + towerD * 0.5;
  const towerBackZ = towerZ - towerD * 0.5;
  const topY = footH + plinthH + towerH;
  const headH = 0.118 * S;
  const headD = bodyD * 0.36;
  const headY = topY - headH * 0.5;
  const headZ = towerFrontZ + headD * 0.5 - 0.016 * S;
  const headFrontZ = headZ + headD * 0.5;
  const trayW = baseW * 0.88;
  const trayH = 0.040 * S;
  const trayD = bodyD * 0.36;
  const trayZ = towerFrontZ + trayD * 0.5 - 0.008 * S;
  const hopperW = baseW * 0.50;
  const hopperH = 0.082 * S;
  const hopperD = towerD * 0.72;
  const hopperX = -baseW * 0.16;
  const hopperZ = towerZ + 0.010 * S;
  const lidHingeY = topY + hopperH;
  const lidHingeZ = hopperZ - hopperD * 0.5;
  const tankW = baseW * 0.78;
  const tankH = towerH * 0.78;
  const tankD = 0.064 * S;
  const tankZ = towerBackZ - tankD * 0.5 + 0.010 * S;
  const rDial = 0.022 * S;
  const rGauge = 0.024 * S;
  const rCup = 0.036 * S;
  const rPitcher = 0.042 * S;

  const L = strictLayout({
    S, baseW, bodyD, footH, plinthH, towerH, towerD, towerZ, towerFrontZ, towerBackZ,
    topY, headH, headD, headY, headZ, headFrontZ,
    trayW, trayH, trayD, trayZ,
    hopperW, hopperH, hopperD, hopperX, hopperZ, lidHingeY, lidHingeZ,
    tankW, tankH, tankD, tankZ,
    rDial, rGauge, rCup, rPitcher, hasMilkFrother
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const matBody = makeMat('mat_brewer_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'brushed_inox' ? 0.32 : 0.44,
    metalness: colorway === 'brushed_inox' ? 0.50 : 0.12,
    hdrMetalness: colorway === 'brushed_inox' ? 0.84 : 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_brewer_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_brewer_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_brewer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBeans = makeMat('mat_brewer_beans', 'stone_mineral', {
    color: '#4E2D18',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_brewer_glass', 'glass_clear', {
    color: '#8FA8BA',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matWater = makeMat('mat_brewer_water', 'glass_clear', {
    color: '#6BC6EB',
    roughness: 0.14,
    metalness: 0.08
  });
  const matCup = makeMat('mat_brewer_cup', 'primary_surface', {
    color: pal.cup,
    roughness: 0.26,
    metalness: 0.02
  });
  const matCrema = makeMat('mat_brewer_crema', 'organic_skin', {
    color: '#8D4B1E',
    roughness: 0.30,
    metalness: 0.04
  });
  const matLed = makeMat('mat_brewer_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.38 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matFloatRed = makeMat('mat_brewer_float', 'cloth_accent', {
    color: '#D6403B',
    roughness: 0.42,
    metalness: 0.05
  });

  const matOled = makeCanvasDecal('mat_brewer_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3B52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ESPRESSO', 28, 62, w - 160);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('93 C', w - 28, 60, 110);
    ctx2d.fillStyle = '#7AA2C4';
    ctx2d.font = '20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('9.0 BAR  |  DOUBLE SHOT', 28, 102, w - 56);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? '#FF9E2C' : '#263447';
      ctx2d.beginPath();
      ctx2d.ellipse(46 + i * 38, 152, 11, 15, 0.35, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B2838';
    ctx2d.fillRect(28, 192, w - 56, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 192, (w - 56) * 0.78, 26);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.95
  });

  const matGauge = makeCanvasDecal('mat_brewer_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.28, -Math.PI * 0.05);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1F242B';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.8 + (i / 8) * Math.PI * 1.4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 0.9);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.44) * rad * 0.68, cy + Math.sin(-Math.PI * 0.44) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_inox;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_brewer_body) {
      matByName.mat_brewer_body.color.set(p.body);
      const isInox = applied.colorway === 'brushed_inox';
      setBasePbr(matByName.mat_brewer_body, {
        roughness: isInox ? 0.32 : 0.44,
        metalness: isInox ? 0.50 : 0.12,
        hdrMetalness: isInox ? 0.84 : 0.18
      });
    }
    if (matByName.mat_brewer_trim) matByName.mat_brewer_trim.color.set(p.trim);
    if (matByName.mat_brewer_wood) matByName.mat_brewer_wood.color.set(p.wood);
    if (matByName.mat_brewer_chrome) matByName.mat_brewer_chrome.color.set(p.chrome);
    if (matByName.mat_brewer_cup) matByName.mat_brewer_cup.color.set(p.cup);
    if (matByName.mat_brewer_led) {
      matByName.mat_brewer_led.color.set(lHex);
      setDayEmissive(matByName.mat_brewer_led, lHex, 0.24);
      setNightEmissive(matByName.mat_brewer_led, lHex, 1.38);
    }
    if (matByName.mat_brewer_oled) {
      setDayEmissive(matByName.mat_brewer_oled, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_brewer_oled, '#FFFFFF', 0.95);
    }
  });

  // 1. Primary Chassis: Feet, Lower Plinth, Main Rear Tower, Overhanging Brew Head
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.55], [0.020 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`brewer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.bodyD * 0.92, 0.012 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('brewer_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, -0.012 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.towerH, L.towerD, 0.022 * S, 2, smooth, 0.97));
  const towerMesh = markNamedPart(makeMesh('brewer_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.footH + L.plinthH + L.towerH * 0.5 - 0.008 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.towerH * 0.76, L.towerD * 0.74, 0.006 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.008 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sideInlay = makeMesh(`brewer_side_inlay_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matWood);
    sideInlay.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.plinthH + L.towerH * 0.48, L.towerZ);
    animGroup.add(sideInlay);
    for (const [bi, by, bz] of [[1, 0.30, -0.28], [2, 0.30, 0.28], [3, -0.30, -0.28], [4, -0.30, 0.28]]) {
      const bolt = makeMesh(`brewer_side_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matChrome, false);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.009 * S), L.footH + L.plinthH + L.towerH * (0.48 + by * 0.76), L.towerZ + bz * L.towerD * 0.74);
      animGroup.add(bolt);
    }
  }
  sidePanelGeo.dispose();
  boltGeo.dispose();

  const splashBackGeo = makeRoundedBox(L.baseW * 0.84, L.towerH - L.headH + 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const splashBack = markNamedPart(makeMesh('brewer_brew_bay_back', splashBackGeo, matChrome));
  splashBack.position.set(0, L.footH + L.plinthH + (L.towerH - L.headH) * 0.5, L.towerFrontZ + 0.002 * S);
  animGroup.add(splashBack);
  splashBackGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.99, L.headH, L.headD, 0.020 * S, 2, smooth));
  const headMesh = markNamedPart(makeMesh('brewer_head', headGeo, matBody));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // 2. Front Control Fascia: Recessed Bezel, OLED Display, Pressure Gauge, Rotary Dial & Buttons
  const bezelW = L.baseW * 0.84;
  const bezelH = L.headH * 0.74;
  const bezelD = 0.020 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.010 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('brewer_control_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.headY + 0.003 * S, L.headFrontZ + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const oledW = bezelW * 0.44;
  const oledH = bezelH * 0.56;
  const oledHostGeo = makeRoundedBox(oledW, oledH, 0.008 * S, 0.002 * S, 1, 2.4);
  const oledHost = markNamedPart(makeMesh('brewer_oled_panel', oledHostGeo, matTrim, false));
  oledHost.position.set(0, L.headY + 0.006 * S, L.headFrontZ + 0.009 * S);
  animGroup.add(oledHost);
  oledHostGeo.dispose();
  mountSurfaceDecal('brewer_oled_screen', oledHost, matOled, [oledW * 0.94, oledH * 0.92], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const gaugeRimGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.014 * S], [L.rGauge * 0.96, 0.016 * S], [0, 0.016 * S]
  ], 18);
  gaugeRimGeo.rotateX(Math.PI * 0.5);
  const gaugeMesh = markNamedPart(makeMesh('brewer_pressure_gauge', gaugeRimGeo, matChrome));
  gaugeMesh.position.set(-bezelW * 0.34, L.headY + 0.004 * S, L.headFrontZ + 0.004 * S);
  animGroup.add(gaugeMesh);
  gaugeRimGeo.dispose();
  mountSurfaceDecal('brewer_gauge_dial', gaugeMesh, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [L.rDial * 0.84, 0.024 * S], [0, 0.024 * S]
  ], 18);
  dialGeo.rotateX(Math.PI * 0.5);
  const dialMesh = markNamedPart(makeMesh('brewer_rotary_dial', dialGeo, matChrome));
  dialMesh.position.set(bezelW * 0.34, L.headY + 0.004 * S, L.headFrontZ + 0.006 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialRing = makeMesh('brewer_dial_led_ring', new THREE.TorusGeometry(L.rDial * 1.08, 0.0032 * S, 8, 20), matLed, false);
  dialRing.position.set(bezelW * 0.34, L.headY + 0.004 * S, L.headFrontZ + 0.012 * S);
  animGroup.add(dialRing);

  const btnGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const bx = (-1.5 + i) * 0.032 * S;
    const btn = makeMesh(`brewer_btn_${i + 1}`, btnGeo, i === 0 ? matLed : matChrome, false);
    btn.position.set(bx, L.headY - bezelH * 0.36, L.headFrontZ + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 3. Coffee Spout Dispenser Block & Cup-Bay Downlight
  const dispW = 0.088 * S;
  const dispH = 0.056 * S;
  const dispD = 0.052 * S;
  const dispGeo = bakeConvexEdgeHighlight(makeRoundedBox(dispW, dispH, dispD, 0.010 * S, 2, 2.4));
  const dispMesh = markNamedPart(makeMesh('brewer_spout_block', dispGeo, matTrim));
  dispMesh.position.set(0, L.headY - L.headH * 0.5 - dispH * 0.38, L.headZ + L.headD * 0.14);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  const spoutFrontPlateGeo = makeRoundedBox(dispW * 0.78, dispH * 0.74, 0.010 * S, 0.004 * S, 1, 2.4);
  const spoutFrontPlate = makeMesh('brewer_spout_trim', spoutFrontPlateGeo, matChrome);
  spoutFrontPlate.position.set(0, L.headY - L.headH * 0.5 - dispH * 0.38, L.headZ + L.headD * 0.14 + dispD * 0.5);
  animGroup.add(spoutFrontPlate);
  spoutFrontPlateGeo.dispose();

  for (const [si, sx] of [[1, -0.018 * S], [2, 0.018 * S]]) {
    const spoutGeo = makeTaperedTube([
      [sx, L.headY - L.headH * 0.5 - dispH * 0.65, L.headZ + L.headD * 0.14],
      [sx, L.headY - L.headH * 0.5 - dispH * 1.10, L.headZ + L.headD * 0.14 + 0.004 * S]
    ], [0.0085 * S, 0.006 * S], 8, 10, { capEnds: true });
    const spout = makeMesh(`brewer_coffee_spout_${si}`, spoutGeo, matChrome);
    animGroup.add(spout);
    spoutGeo.dispose();
  }

  const bayLightGeo = makeRoundedBox(L.baseW * 0.36, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const bayLight = makeMesh('brewer_bay_downlight', bayLightGeo, matLed, false);
  bayLight.position.set(0, L.headY - L.headH * 0.5 - 0.002 * S, L.towerFrontZ + 0.032 * S);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  // 4. Top Deck: Hollow Smoked-Glass Bean Hopper, Coffee Beans, Hinged Lid (lid_pivot), & Cup Warmer Rail
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.012 * S, L.hopperH * 0.78, 0.008 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('brewer_bean_hopper', hopperGeo, matGlass, false));
  hopperMesh.position.set(L.hopperX, L.topY + L.hopperH * 0.5 - 0.008 * S, L.hopperZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const hopperCollarGeo = makeRoundedBox(L.hopperW + 0.012 * S, 0.016 * S, L.hopperD + 0.012 * S, 0.006 * S, 1, 2.4);
  const hopperCollar = makeMesh('brewer_hopper_collar', hopperCollarGeo, matTrim);
  hopperCollar.position.set(L.hopperX, L.topY + 0.002 * S, L.hopperZ);
  animGroup.add(hopperCollar);
  hopperCollarGeo.dispose();

  const beanMoundGeo = makeSmoothBlob(L.hopperW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.05, scaleY: 0.52, scaleZ: 0.92, seed: 19
  });
  const beanMound = markNamedPart(makeMesh('brewer_bean_mound', beanMoundGeo, matBeans));
  beanMound.position.set(L.hopperX, L.topY + L.hopperH * 0.38, L.hopperZ);
  animGroup.add(beanMound);
  beanMoundGeo.dispose();

  const singleBeanGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  singleBeanGeo.scale(0.85, 0.58, 1.32);
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2 + 0.3;
    const rad = (0.018 + (b % 3) * 0.014) * S;
    const bean = makeMesh(`brewer_coffee_bean_${b + 1}`, singleBeanGeo, matBeans, false);
    bean.position.set(L.hopperX + Math.cos(ang) * rad, L.topY + L.hopperH * 0.60 + (b % 2) * 0.005 * S, L.hopperZ + Math.sin(ang) * rad * 0.85);
    bean.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
    animGroup.add(bean);
  }
  singleBeanGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hopperX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidThickness = 0.016 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.014 * S, lidThickness, L.hopperD + 0.014 * S, 0.007 * S, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('brewer_hopper_lid', lidGeo, matTrim));
  lidMesh.position.set(0, lidThickness * 0.5, L.hopperD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidInlayGeo = makeRoundedBox(L.hopperW * 0.72, 0.008 * S, L.hopperD * 0.68, 0.004 * S, 1, 2.4);
  const lidInlay = makeMesh('brewer_lid_inlay', lidInlayGeo, matWood);
  lidInlay.position.set(0, lidThickness + 0.002 * S, L.hopperD * 0.5);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  const lidTabGeo = makeRoundedBox(0.052 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  const lidTab = makeMesh('brewer_lid_tab', lidTabGeo, matChrome);
  lidTab.position.set(0, lidThickness * 0.5, L.hopperD + 0.012 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -L.hopperW * 0.28], [2, L.hopperW * 0.28]]) {
    const knuckle = makeMesh(`brewer_lid_hinge_${hi}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Top-right Cup Warmer Tray & Chrome Guard Rail
  const warmerX = L.baseW * 0.27;
  const warmerW = L.baseW * 0.34;
  const warmerD = L.towerD * 0.72;
  const warmerGeo = makeRoundedBox(warmerW, 0.010 * S, warmerD, 0.004 * S, 1, 2.4);
  const warmerMesh = markNamedPart(makeMesh('brewer_cup_warmer', warmerGeo, matChrome));
  warmerMesh.position.set(warmerX, L.topY + 0.002 * S, L.towerZ);
  animGroup.add(warmerMesh);
  warmerGeo.dispose();

  const railH = 0.026 * S;
  const railGeo = makeTaperedTube([
    [warmerX - warmerW * 0.44, L.topY + 0.004 * S, L.towerZ + warmerD * 0.44],
    [warmerX - warmerW * 0.44, L.topY + railH, L.towerZ + warmerD * 0.44],
    [warmerX + warmerW * 0.44, L.topY + railH, L.towerZ + warmerD * 0.44],
    [warmerX + warmerW * 0.44, L.topY + railH, L.towerZ - warmerD * 0.44],
    [warmerX - warmerW * 0.44, L.topY + railH, L.towerZ - warmerD * 0.44],
    [warmerX - warmerW * 0.44, L.topY + 0.004 * S, L.towerZ - warmerD * 0.44]
  ], 0.0042 * S, 24, 8, { capEnds: true });
  const railMesh = makeMesh('brewer_warmer_rail', railGeo, matChrome);
  animGroup.add(railMesh);
  railGeo.dispose();

  const spareCupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.036 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
  ], 16);
  const spareCup = makeMesh('brewer_warming_cup', spareCupGeo, matCup);
  spareCup.position.set(warmerX + 0.004 * S, L.topY + 0.006 * S, L.towerZ - 0.008 * S);
  animGroup.add(spareCup);
  spareCupGeo.dispose();

  // 5. Prismatic Sliding Drip Tray (drip_tray_pivot) & Espresso Cup
  const dripTrayPivot = markNamedPart(mountPivotAtLocal('drip_tray_pivot', animGroup, [0, L.footH + L.plinthH, L.trayZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.09 * S] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(dripTrayPivot, 'drip_tray_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.065 * S] });

  const trayBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.010 * S, 2, 2.4));
  const trayBox = markNamedPart(makeMesh('brewer_drip_tray', trayBoxGeo, matTrim));
  trayBox.position.set(0, L.trayH * 0.5 - 0.008 * S, 0);
  trayOffset.add(trayBox);
  trayBoxGeo.dispose();

  const grateGeo = makeRoundedBox(L.trayW * 0.90, 0.008 * S, L.trayD * 0.84, 0.003 * S, 1, 2.4);
  const grateMesh = markNamedPart(makeMesh('brewer_drip_grate', grateGeo, matChrome));
  grateMesh.position.set(0, L.trayH - 0.004 * S, 0);
  trayOffset.add(grateMesh);
  grateGeo.dispose();

  const ribGeo = makeRoundedBox(L.trayW * 0.80, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  for (let r = 0; r < 5; r++) {
    const rz = (-2 + r) * (L.trayD * 0.14);
    const rib = makeMesh(`brewer_grate_rib_${r + 1}`, ribGeo, matTrim, false);
    rib.position.set(0, L.trayH + 0.001 * S, rz);
    trayOffset.add(rib);
  }
  ribGeo.dispose();

  const floatNibGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const floatNib = makeMesh('brewer_drip_float', floatNibGeo, matFloatRed, false);
  floatNib.position.set(-L.trayW * 0.36, L.trayH + 0.003 * S, L.trayD * 0.32);
  trayOffset.add(floatNib);
  floatNibGeo.dispose();

  // Ceramic Espresso Cup on Drip Grate
  const cupBaseY = L.trayH + 0.001 * S;
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.66, 0], [L.rCup * 0.88, 0.022 * S], [L.rCup, 0.062 * S],
    [L.rCup * 0.86, 0.062 * S], [L.rCup * 0.78, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const cupMesh = markNamedPart(makeMesh('brewer_espresso_cup', cupGeo, matCup));
  cupMesh.position.set(0, cupBaseY, 0.008 * S);
  trayOffset.add(cupMesh);
  cupGeo.dispose();

  const cupHandleGeo = makeTaperedTube([
    [L.rCup * 0.82, cupBaseY + 0.050 * S, 0.008 * S],
    [L.rCup * 1.38, cupBaseY + 0.048 * S, 0.008 * S],
    [L.rCup * 1.34, cupBaseY + 0.022 * S, 0.008 * S],
    [L.rCup * 0.76, cupBaseY + 0.018 * S, 0.008 * S]
  ], 0.005 * S, 12, 8, { capEnds: true });
  const cupHandle = makeMesh('brewer_cup_handle', cupHandleGeo, matCup);
  trayOffset.add(cupHandle);
  cupHandleGeo.dispose();

  const cremaGeo = new THREE.CylinderGeometry(L.rCup * 0.84, L.rCup * 0.80, 0.006 * S, 16);
  const cremaMesh = makeMesh('brewer_espresso_crema', cremaGeo, matCrema, false);
  cremaMesh.position.set(0, cupBaseY + 0.052 * S, 0.008 * S);
  trayOffset.add(cremaMesh);
  cremaGeo.dispose();

  // 6. Optional Articulated Steam Wand & Milk Frothing Pitcher (hasMilkFrother structure knob)
  if (hasMilkFrother) {
    const valveY = L.footH + L.plinthH + L.towerH * 0.72;
    const valveZ = L.towerFrontZ - 0.042 * S;
    const bossGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    bossGeo.rotateZ(-Math.PI * 0.5);
    const bossMesh = makeMesh('brewer_steam_boss', bossGeo, matChrome);
    bossMesh.position.set(L.baseW * 0.5 - 0.006 * S, valveY, valveZ);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const steamKnobGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.020 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    steamKnobGeo.rotateZ(-Math.PI * 0.5);
    const steamKnob = makeMesh('brewer_steam_knob', steamKnobGeo, matWood);
    steamKnob.position.set(L.baseW * 0.5 + 0.016 * S, valveY, valveZ);
    animGroup.add(steamKnob);
    steamKnobGeo.dispose();

    const wandPivot = markNamedPart(mountPivotAtLocal('steam_wand_pivot', animGroup, [L.baseW * 0.5 + 0.016 * S, valveY - 0.018 * S, valveZ + 0.010 * S], {
      role: 'lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 35], z: [-10, 45] }
    }));
    const wandOffset = makeOffsetGroup(wandPivot, 'steam_wand_offset', { rot: [0.10, 0, 0.14] });

    const wandGeo = makeTaperedTube([
      [0, 0.010 * S, 0],
      [0.014 * S, -0.048 * S, 0.012 * S],
      [0.022 * S, -0.125 * S, 0.028 * S]
    ], [0.006 * S, 0.0052 * S, 0.0048 * S], 14, 10, { capEnds: true });
    const wandMesh = markNamedPart(makeMesh('brewer_steam_wand', wandGeo, matChrome));
    wandOffset.add(wandMesh);
    wandGeo.dispose();

    const gripGeo = makeTaperedTube([
      [0.010 * S, -0.032 * S, 0.008 * S],
      [0.016 * S, -0.068 * S, 0.016 * S]
    ], 0.0095 * S, 8, 10, { capEnds: true });
    const gripMesh = makeMesh('brewer_wand_grip', gripGeo, matTrim);
    wandOffset.add(gripMesh);
    gripGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0], [0.0095 * S, 0.014 * S], [0.006 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const tipMesh = makeMesh('brewer_wand_tip', tipGeo, matChrome);
    tipMesh.position.set(0.022 * S, -0.145 * S, 0.028 * S);
    wandOffset.add(tipMesh);
    tipGeo.dispose();

    // Side Stainless Milk Pitcher (Sum-of-Radii Clear of Plinth)
    const pitcherX = L.baseW * 0.5 + L.rPitcher + 0.024 * S;
    const pitcherZ = L.towerFrontZ + 0.036 * S;
    const coasterGeo = makeLatheProfile([
      [0, 0], [L.rPitcher * 1.12, 0], [L.rPitcher * 1.12, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const coaster = makeMesh('brewer_pitcher_coaster', coasterGeo, matTrim);
    coaster.position.set(pitcherX, 0, pitcherZ);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const pitcherGeo = makeLatheProfile([
      [0, 0], [L.rPitcher, 0], [L.rPitcher * 0.96, 0.045 * S], [L.rPitcher * 0.80, 0.112 * S],
      [L.rPitcher * 0.84, 0.118 * S], [L.rPitcher * 0.72, 0.118 * S], [L.rPitcher * 0.70, 0.088 * S], [0, 0.088 * S]
    ], 18);
    const pitcherMesh = markNamedPart(makeMesh('brewer_milk_pitcher', pitcherGeo, matChrome));
    pitcherMesh.position.set(pitcherX, 0.006 * S, pitcherZ);
    animGroup.add(pitcherMesh);
    pitcherGeo.dispose();

    const pHandleGeo = makeTaperedTube([
      [pitcherX + L.rPitcher * 0.78, 0.106 * S, pitcherZ],
      [pitcherX + L.rPitcher * 1.48, 0.098 * S, pitcherZ],
      [pitcherX + L.rPitcher * 1.42, 0.036 * S, pitcherZ],
      [pitcherX + L.rPitcher * 0.92, 0.028 * S, pitcherZ]
    ], 0.0055 * S, 12, 8, { capEnds: true });
    const pHandle = makeMesh('brewer_pitcher_handle', pHandleGeo, matChrome);
    animGroup.add(pHandle);
    pHandleGeo.dispose();
  }

  // 7. Back-3/4 Polish: Removable Translucent Water Tank, Inner Water Column, Rear Louvers & Power Cord Grommet
  const tankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.012 * S, 2, 2.4));
  const tankMesh = markNamedPart(makeMesh('brewer_water_tank', tankGeo, matGlass, false));
  tankMesh.position.set(0, L.footH + L.plinthH + L.tankH * 0.5 + 0.022 * S, L.tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterGeo = makeRoundedBox(L.tankW * 0.86, L.tankH * 0.72, L.tankD * 0.72, 0.008 * S, 1, 2.4);
  const waterMesh = makeMesh('brewer_water_column', waterGeo, matWater, false);
  waterMesh.position.set(0, L.footH + L.plinthH + L.tankH * 0.38 + 0.022 * S, L.tankZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const tankCapGeo = makeRoundedBox(L.tankW + 0.008 * S, 0.014 * S, L.tankD + 0.008 * S, 0.005 * S, 1, 2.4);
  const tankCap = makeMesh('brewer_tank_lid', tankCapGeo, matTrim);
  tankCap.position.set(0, L.footH + L.plinthH + L.tankH + 0.026 * S, L.tankZ);
  animGroup.add(tankCap);
  tankCapGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.54, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const louver = makeMesh(`brewer_rear_louver_${v + 1}`, louverGeo, matTrim, false);
    louver.position.set(0, L.footH + L.plinthH + 0.042 * S + v * 0.016 * S, L.towerBackZ - 0.005 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.011 * S, 0.018 * S], [0.008 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  grommetGeo.rotateX(-Math.PI * 0.5);
  const grommet = makeMesh('brewer_power_grommet', grommetGeo, matTrim);
  grommet.position.set(-L.baseW * 0.34, L.footH + L.plinthH * 0.52, L.towerBackZ - 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.plinthH + L.trayH + 0.004 * S, L.trayZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThickness + 0.006 * S, L.hopperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', trayOffset, [0, cupBaseY, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_brewer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hopper_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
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