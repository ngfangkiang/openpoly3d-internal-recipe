// Asset: steam_clothes_iron | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted aerodynamic steam clothes iron with translucent water tank, rotary dial, hinged filler cap & optional charging dock.

export const meta = {
  id: 'steam_clothes_iron',
  name: 'Steam Clothes Iron',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway', 'interactive_controls'],
  sceneTags: ['appliance', 'iron', 'steam', 'laundry', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above handle crown for product callouts, pricing tags, or status badges',
    muzzle_fx: 'Front nose mist-spray nozzle for steam puff or water spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_ceramic',
      options: ['cobalt_ceramic', 'rose_champagne', 'graphite_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.12,
      step: 0.04
    },
    hasChargingBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    capOpenAmount: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Ceramic Docked',
      values: { colorway: 'cobalt_ceramic', accentColor: '', bodyLength: 0.96, hasChargingBase: true, capOpenAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Pro',
      values: { colorway: 'graphite_pro', accentColor: '', bodyLength: 0.80, hasChargingBase: false, capOpenAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Rose Steam Station',
      values: { colorway: 'rose_champagne', accentColor: '', bodyLength: 1.12, hasChargingBase: true, capOpenAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Heating Glow',
      values: { colorway: 'cobalt_ceramic', accentColor: '#00E5FF', bodyLength: 1.00, hasChargingBase: true, capOpenAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Corded Rose Refill',
      values: { colorway: 'rose_champagne', accentColor: '#FF9E2C', bodyLength: 1.04, hasChargingBase: false, capOpenAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_ironing_board',
    'garment_steamer_stand',
    'woven_laundry_basket',
    'fabric_spray_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_ceramic', 'rose_champagne', 'graphite_pro'], 'cobalt_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.80, 1.12, 0.96);
  const hasChargingBase = options.hasChargingBase !== undefined ? Boolean(options.hasChargingBase) : true;
  const capOpenAmount = clamp(options.capOpenAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasChargingBase, capOpenAmount, nightMode, scale: S
  });

  const PALETTES = {
    cobalt_ceramic: {
      primary: '#2F6FD6',
      shellWhite: '#EEF3F8',
      trim: '#2B313B',
      soleplate: '#C4CFD9',
      metal: '#B8C4D0',
      water: '#48C6EF',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    rose_champagne: {
      primary: '#C95A6B',
      shellWhite: '#F7EFEA',
      trim: '#3D3136',
      soleplate: '#D6C7B8',
      metal: '#D4A24C',
      water: '#6BD4E8',
      glass: '#B8E4F0',
      glow: '#FF9E2C'
    },
    graphite_pro: {
      primary: '#3B424D',
      shellWhite: '#D8DFE6',
      trim: '#1F232A',
      soleplate: '#AEB8C2',
      metal: '#8F9AA6',
      water: '#36B5D8',
      glass: '#7AC4E0',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const ironLen = bodyLength * S;
  const halfL = ironLen * 0.5;
  const halfW = 0.22 * S;
  const dockH = hasChargingBase ? 0.088 * S : 0;
  const soleY = dockH;
  const soleH = 0.036 * S;
  const skirtH = 0.042 * S;
  const tankH = 0.140 * S;
  const cowlH = 0.072 * S;
  const bodyTopY = soleY + soleH + skirtH + tankH + cowlH;
  const archTopY = bodyTopY + 0.162 * S;
  const dialY = soleY + soleH + skirtH + tankH * 0.88;
  const dialZ = -0.025 * S;
  const rDial = 0.078 * S;
  const capHingeY = soleY + soleH + skirtH + tankH + 0.056 * S;
  const capHingeZ = halfL * 0.44;
  const L = strictLayout({
    S, ironLen, halfL, halfW, dockH, soleY, soleH, skirtH, tankH, cowlH,
    bodyTopY, archTopY, dialY, dialZ, rDial, capHingeY, capHingeZ
  });

  const matPrimary = makeMat('mat_iron_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.18
  });
  const matShellWhite = makeMat('mat_iron_shell_white', 'primary_surface', {
    color: pal.shellWhite, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matTrim = makeMat('mat_iron_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_iron_grip', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matSoleplate = makeMat('mat_iron_soleplate', 'metal_hardware', {
    color: pal.soleplate, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMetal = makeMat('mat_iron_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_iron_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.06,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.28
  });
  const matGlass = makeMat('mat_iron_tank_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_iron_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iron_primary) matByName.mat_iron_primary.color.set(p.primary);
    if (matByName.mat_iron_shell_white) matByName.mat_iron_shell_white.color.set(p.shellWhite);
    if (matByName.mat_iron_trim) matByName.mat_iron_trim.color.set(p.trim);
    if (matByName.mat_iron_grip) matByName.mat_iron_grip.color.set(p.trim);
    if (matByName.mat_iron_soleplate) matByName.mat_iron_soleplate.color.set(p.soleplate);
    if (matByName.mat_iron_metal) matByName.mat_iron_metal.color.set(p.metal);
    if (matByName.mat_iron_tank_glass) matByName.mat_iron_tank_glass.color.set(p.glass);
    if (matByName.mat_iron_water) {
      matByName.mat_iron_water.color.set(p.water);
      setDayEmissive(matByName.mat_iron_water, p.water, 0.06);
      setNightEmissive(matByName.mat_iron_water, p.water, 0.28);
    }
    if (matByName.mat_iron_glow) {
      matByName.mat_iron_glow.color.set(gHex);
      setDayEmissive(matByName.mat_iron_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_iron_glow, gHex, 1.55);
    }
  });

  const evalTeardropWidth = (u) => {
    if (u <= 0.12) return 0.90 + (u / 0.12) * 0.10;
    if (u <= 0.36) return 1.00;
    const t = (u - 0.36) / 0.64;
    return Math.max(0.08, Math.pow(1 - t, 0.82) * 0.94 + 0.06);
  };

  const makeSuperSection = (rx, ry, yMid, pow = 3.0, topArch = 0.0, n = 16) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / pow) * rx;
      let sy = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / pow) * ry;
      if (sa > 0 && topArch > 0) sy += topArch * Math.pow(sa, 1.4);
      pts.push([sx, yMid + sy]);
    }
    return pts;
  };

  const buildTeardropLoft = (z0, z1, widthScale, yBotFn, yTopFn, pow = 3.2, archFn = null) => {
    const uList = [0.0, 0.08, 0.22, 0.38, 0.56, 0.74, 0.88, 0.96, 1.0];
    const path = uList.map((u) => [0, 0, z0 + (z1 - z0) * u]);
    const stations = uList.map((u) => {
      const rx = Math.max(0.012 * S, L.halfW * widthScale * evalTeardropWidth(u));
      const yb = yBotFn(u);
      const yt = yTopFn(u);
      const ry = Math.max(0.008 * S, (yt - yb) * 0.5);
      const yMid = (yb + yt) * 0.5;
      const arch = archFn ? archFn(u) : 0;
      return { t: u, profile: makeSuperSection(rx, ry, yMid, pow, arch, 16), scaleX: 1, scaleY: 1 };
    });
    return makeLoftSurface(path, stations, {
      tubularSeg: 24, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
  };

  // 1. Optional Charging Base / Rest Dock
  if (hasChargingBase) {
    const dockZ0 = -L.halfL * 1.10;
    const dockZ1 = L.halfL * 1.09;
    const dockGeo = buildTeardropLoft(
      dockZ0, dockZ1, 1.15,
      () => 0.014 * S,
      (u) => L.dockH - 0.004 * S * u,
      3.4
    );
    const dockMesh = markNamedPart(makeMesh('iron_dock_base', dockGeo, matTrim));
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dockTrimGeo = buildTeardropLoft(
      dockZ0 + 0.018 * S, dockZ1 - 0.018 * S, 1.09,
      () => L.dockH - 0.014 * S,
      () => L.dockH + 0.006 * S,
      3.2
    );
    const dockTrim = makeMesh('iron_dock_trim_ring', bakeConvexEdgeHighlight(dockTrimGeo), matMetal);
    animGroup.add(dockTrim);
    dockTrimGeo.dispose();

    const footGeo = makeRoundedBox(0.075 * S, 0.018 * S, 0.090 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (const [fIdx, fx, fz] of [
      [1, -L.halfW * 0.72, -L.halfL * 0.78],
      [2, L.halfW * 0.72, -L.halfL * 0.78],
      [3, -L.halfW * 0.42, L.halfL * 0.48],
      [4, L.halfW * 0.42, L.halfL * 0.48]
    ]) {
      const foot = makeMesh(`iron_dock_foot_${fIdx}`, footGeo, matMetal);
      foot.position.set(fx, 0.009 * S, fz);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const dockLed = makeMesh('iron_dock_led_bar', makeRoundedBox(0.070 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4), matGlow, false);
    dockLed.position.set(0, L.dockH * 0.54, dockZ1 - 0.010 * S);
    animGroup.add(dockLed);

    const rearCollar = makeMesh('iron_dock_rear_collar', makeRoundedBox(0.11 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.4), matMetal);
    rearCollar.position.set(0, L.dockH * 0.50, dockZ0 - 0.008 * S);
    animGroup.add(rearCollar);
  }

  // 2. Soleplate & Heat-Break Skirt
  const soleGeo = buildTeardropLoft(
    -L.halfL, L.halfL, 1.0,
    () => L.soleY,
    () => L.soleY + L.soleH,
    3.6
  );
  const soleMesh = markNamedPart(makeMesh('iron_soleplate', bakeConvexEdgeHighlight(soleGeo), matSoleplate));
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const soleFlangeGeo = buildTeardropLoft(
    -L.halfL + 0.010 * S, L.halfL - 0.012 * S, 0.96,
    () => L.soleY + L.soleH - 0.004 * S,
    () => L.soleY + L.soleH + 0.012 * S,
    3.2
  );
  const soleFlange = makeMesh('iron_soleplate_flange', soleFlangeGeo, matMetal);
  animGroup.add(soleFlange);
  soleFlangeGeo.dispose();

  const skirtGeo = buildTeardropLoft(
    -L.halfL + 0.014 * S, L.halfL - 0.024 * S, 0.93,
    () => L.soleY + L.soleH + 0.008 * S,
    (u) => L.soleY + L.soleH + L.skirtH + 0.010 * S * Math.sin(u * Math.PI),
    3.0
  );
  const skirtMesh = markNamedPart(makeMesh('iron_heat_skirt', skirtGeo, matTrim));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Soleplate side steam vent channel ribs
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const u = 0.16 + (i / 6) * 0.66;
      const z = -L.halfL + L.ironLen * u;
      const x = sx * (L.halfW * evalTeardropWidth(u) + 0.002 * S);
      pts.push([x, L.soleY + L.soleH * 0.52, z]);
    }
    const ventRail = makeMesh(`iron_sole_rib_${tag}`, makeTaperedTube(pts, 0.007 * S, 12, 6, { profile: 'd_trim' }), matTrim);
    animGroup.add(ventRail);
  }

  // 3. Translucent Water Tank & Opaque Inner Water Volume
  const tankBotY = L.soleY + L.soleH + L.skirtH - 0.008 * S;
  const tankTopFn = (u) => tankBotY + L.tankH * (0.96 - 0.24 * Math.pow(u, 1.5)) + 0.016 * S * Math.sin(u * Math.PI);

  const waterCoreGeo = buildTeardropLoft(
    -L.halfL + 0.048 * S, L.halfL - 0.090 * S, 0.78,
    () => tankBotY + 0.014 * S,
    (u) => tankBotY + L.tankH * (0.58 - 0.14 * u),
    2.6
  );
  const waterCore = markNamedPart(makeMesh('iron_water_liquid', waterCoreGeo, matWater));
  animGroup.add(waterCore);
  waterCoreGeo.dispose();

  const tankGlassGeo = buildTeardropLoft(
    -L.halfL + 0.024 * S, L.halfL - 0.052 * S, 0.90,
    () => tankBotY,
    tankTopFn,
    2.8,
    (u) => 0.018 * S * Math.sin(u * Math.PI)
  );
  const tankGlass = markNamedPart(makeMesh('iron_water_tank_glass', tankGlassGeo, matGlass));
  animGroup.add(tankGlass);
  tankGlassGeo.dispose();

  const matWaterGauge = makeCanvasDecal('mat_iron_water_gauge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.15, h * 0.28);
    ctx2d.lineTo(w * 0.85, h * 0.28);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    for (let i = 1; i <= 3; i++) {
      const y = h * (0.28 + i * 0.18);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.30, y);
      ctx2d.lineTo(w * 0.70, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX', w * 0.5, h * 0.22, w * 0.82);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.10 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`iron_tank_gauge_${sideTag}`, tankGlass, matWaterGauge, [0.11 * S, 0.095 * S], {
      face,
      offsetUV: [0.04 * S, 0.005 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Sculpted Upper Cowl, Front Nose Prow & Rear Heel Rest
  const cowlGeo = buildTeardropLoft(
    -L.halfL + 0.016 * S, L.halfL - 0.042 * S, 0.88,
    (u) => tankBotY + L.tankH * (0.68 - 0.22 * u),
    (u) => tankBotY + L.tankH + L.cowlH * (0.55 + 0.62 * Math.sin(u * Math.PI * 0.85)),
    2.6,
    (u) => 0.028 * S * Math.sin(u * Math.PI)
  );
  const cowlMesh = markNamedPart(makeMesh('iron_upper_cowl', cowlGeo, matPrimary));
  animGroup.add(cowlMesh);
  cowlGeo.dispose();

  const noseProwGeo = makeRoundedBox(0.155 * S, 0.135 * S, 0.21 * S, 0.042 * S, 3, 2.5, { taper: 0.78 });
  const noseProw = markNamedPart(makeMesh('iron_nose_prow', noseProwGeo, matShellWhite));
  noseProw.position.set(0, L.capHingeY - 0.032 * S, L.halfL * 0.54);
  noseProw.rotation.x = 0.28;
  animGroup.add(noseProw);
  noseProwGeo.dispose();

  // Side accent trim blades along upper cowl
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bladePts = [
      [sx * (L.halfW * 0.88), tankBotY + L.tankH * 0.76, -L.halfL * 0.74],
      [sx * (L.halfW * 0.92), tankBotY + L.tankH * 0.86, -L.halfL * 0.20],
      [sx * (L.halfW * 0.74), tankBotY + L.tankH * 0.82, L.halfL * 0.28],
      [sx * (L.halfW * 0.42), tankBotY + L.tankH * 0.66, L.halfL * 0.62]
    ];
    const blade = makeMesh(`iron_side_trim_${tag}`, makeTaperedTube(bladePts, [0.011 * S, 0.015 * S, 0.013 * S, 0.007 * S], 14, 8, { profile: 'd_trim' }), matMetal);
    animGroup.add(blade);
  }

  // Rear heel-rest stand bumper + recessed rear cooling vent
  const heelBaseY = L.soleY + L.soleH + L.skirtH + L.tankH * 0.56;
  const heelPad = markNamedPart(makeMesh('iron_heel_rest_pad', makeRoundedBox(L.halfW * 1.48, L.tankH * 1.12, 0.056 * S, 0.020 * S, 3, 2.5), matTrim));
  heelPad.position.set(0, heelBaseY, -L.halfL + 0.018 * S);
  animGroup.add(heelPad);

  const rearVent = makeMesh('iron_rear_vent_panel', makeRecessedPanel(L.halfW * 0.92, 0.072 * S, 0.032 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }), matShellWhite);
  rearVent.position.set(0, heelBaseY + 0.044 * S, -L.halfL - 0.006 * S);
  animGroup.add(rearVent);

  for (const sx of [-1, 1]) {
    const heelRib = makeMesh(`iron_heel_rib_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.14 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
    heelRib.position.set(sx * (L.halfW * 0.66), heelBaseY - 0.01 * S, -L.halfL - 0.004 * S);
    animGroup.add(heelRib);
  }

  // Swivel power-cord boot at rear heel
  const cordPivot = markNamedPart(mountPivotAtLocal('cord_boot_pivot', animGroup, [0, heelBaseY - 0.046 * S, -L.halfL - 0.010 * S], {
    role: 'cord_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
    limitsDeg: { x: [-35, 35], y: [-45, 45] }
  }));
  const bootGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.058 * S], [0.016 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const bootMesh = makeMesh('iron_cord_boot', bootGeo, matGrip);
  bootMesh.rotation.x = -Math.PI * 0.5;
  cordPivot.add(bootMesh);
  bootGeo.dispose();

  const cordPts = [
    [0, 0, -0.072 * S],
    [0.012 * S, -0.018 * S, -0.145 * S],
    [0.075 * S, -0.042 * S, -0.205 * S],
    [0.145 * S, -0.046 * S, -0.185 * S],
    [0.175 * S, -0.048 * S, -0.110 * S]
  ];
  const cordTail = makeMesh('iron_power_cord', makeTaperedTube(cordPts, 0.012 * S, 16, 8, { profile: 'round' }), matTrim);
  cordPivot.add(cordTail);

  // 5. Ergonomic Arched Handle, Soft Grip & Top Controls
  const handlePts = [
    [0, L.capHingeY - 0.028 * S, L.halfL * 0.50],
    [0, L.archTopY - 0.012 * S, L.halfL * 0.30],
    [0, L.archTopY + 0.018 * S, L.halfL * 0.04],
    [0, L.archTopY - 0.008 * S, -L.halfL * 0.32],
    [0, L.archTopY - 0.058 * S, -L.halfL * 0.68],
    [0, heelBaseY + 0.055 * S, -L.halfL * 0.88]
  ];
  const handleRadii = [0.048 * S, 0.044 * S, 0.042 * S, 0.040 * S, 0.042 * S, 0.048 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 12, {
    profile: 'd_trim', aspect: 1.25, widthHint: [1, 0, 0]
  });
  const handleMesh = markNamedPart(makeMesh('iron_handle_arch', handleGeo, matShellWhite));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [0, L.archTopY + 0.002 * S, L.halfL * 0.20],
    [0, L.archTopY + 0.022 * S, L.halfL * 0.02],
    [0, L.archTopY - 0.004 * S, -L.halfL * 0.30],
    [0, L.archTopY - 0.036 * S, -L.halfL * 0.56]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.046 * S, 0.048 * S, 0.046 * S, 0.044 * S], 16, 12, {
    profile: 'd_trim', aspect: 1.22, widthHint: [1, 0, 0]
  });
  const gripMesh = markNamedPart(makeMesh('iron_handle_grip_pad', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Twin top burst/spray buttons & steam slider
  const btnGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.054 * S, 0.010 * S, 2, 2.4);
  for (const [bName, bx, bMat] of [
    ['iron_btn_steam_burst', -0.028 * S, matPrimary],
    ['iron_btn_water_spray', 0.028 * S, matMetal]
  ]) {
    const btn = markNamedPart(makeMesh(bName, btnGeo, bMat));
    btn.position.set(bx, L.archTopY + 0.040 * S, L.halfL * 0.28);
    btn.rotation.x = 0.24;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const sliderTrack = makeMesh('iron_steam_slider_track', makeRecessedPanel(0.078 * S, 0.022 * S, 0.056 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matTrim);
  sliderTrack.position.set(0, L.archTopY + 0.026 * S, L.halfL * 0.40);
  sliderTrack.rotation.x = 0.48;
  animGroup.add(sliderTrack);

  const sliderKnob = makeMesh('iron_steam_slider_knob', makeRoundedBox(0.022 * S, 0.024 * S, 0.034 * S, 0.006 * S, 2, 2.4), matMetal);
  sliderKnob.position.set(0.014 * S, L.archTopY + 0.036 * S, L.halfL * 0.40);
  sliderKnob.rotation.x = 0.48;
  animGroup.add(sliderKnob);

  // Heating status LED indicator strip on handle spine
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archTopY + 0.046 * S, -L.halfL * 0.44], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledBezel = makeMesh('iron_heat_led_bezel', makeRoundedBox(0.044 * S, 0.016 * S, 0.088 * S, 0.006 * S, 2, 2.4), matMetal);
  ledBezel.rotation.x = -0.22;
  const ledLens = makeMesh('iron_heat_led_lens', makeRoundedBox(0.024 * S, 0.014 * S, 0.064 * S, 0.005 * S, 2, 2.4), matGlow, false);
  ledLens.position.set(0, 0.005 * S, 0);
  ledLens.rotation.x = -0.22;
  corePivot.add(ledBezel, ledLens);

  // Front nose mist-spray nozzle
  const nozzleBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const nozzleBezel = markNamedPart(makeMesh('iron_spray_nozzle', nozzleBezelGeo, matMetal));
  nozzleBezel.rotation.x = Math.PI * 0.5;
  nozzleBezel.position.set(0, L.capHingeY - 0.048 * S, L.halfL * 0.74);
  animGroup.add(nozzleBezel);
  nozzleBezelGeo.dispose();

  const nozzleTip = makeMesh('iron_spray_nozzle_tip', new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.012 * S, 10), matTrim);
  nozzleTip.rotation.x = Math.PI * 0.5;
  nozzleTip.position.set(0, L.capHingeY - 0.048 * S, L.halfL * 0.74 + 0.028 * S);
  animGroup.add(nozzleTip);

  // 6. Articulated Rotary Temperature Dial
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.dialY, L.dialZ], {
    role: 'temp_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-150, 150] }
  }));

  const dialCollarGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.14, 0], [L.rDial * 1.12, 0.020 * S], [L.rDial * 1.04, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const dialCollar = makeMesh('iron_dial_collar', dialCollarGeo, matMetal);
  dialCollar.position.set(0, -0.006 * S, 0);
  animGroup.add(dialCollar);
  dialCollar.position.set(0, L.dialY - 0.006 * S, L.dialZ);
  dialCollarGeo.dispose();

  const dialBodyGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 1.02, 0.024 * S], [L.rDial * 0.94, 0.042 * S], [L.rDial * 0.88, 0.046 * S], [0, 0.046 * S]
  ], 22);
  const dialBody = markNamedPart(makeMesh('iron_temp_dial', bakeConvexEdgeHighlight(dialBodyGeo), matTrim));
  dialPivot.add(dialBody);
  dialBodyGeo.dispose();

  const dialTab = makeMesh('iron_temp_dial_pointer', makeRoundedBox(0.020 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.4), matMetal);
  dialTab.position.set(0, 0.034 * S, L.rDial * 0.86);
  dialPivot.add(dialTab);

  const matDialFace = makeCanvasDecal('mat_iron_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COTTON', cx, cy - 36, w * 0.58);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STEAM', cx, cy + 48, w * 0.52);
    for (let i = -1; i <= 1; i++) {
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(cx + i * 32, cy + 4, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    size: 512, clipCircle: true, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });

  const dialFaceDia = L.rDial * 2 * 0.82;
  mountSurfaceDecal('iron_temp_dial_face', dialBody, matDialFace, [dialFaceDia, dialFaceDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dialPivot
  });

  // 7. Articulated Front Water-Tank Filler Cap
  const fillerPort = makeMesh('iron_filler_port', makeRecessedPanel(0.088 * S, 0.026 * S, 0.082 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matTrim);
  fillerPort.position.set(0, L.capHingeY - 0.004 * S, L.capHingeZ + 0.044 * S);
  fillerPort.rotation.x = 0.26;
  animGroup.add(fillerPort);

  const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [0, L.capHingeY + 0.006 * S, L.capHingeZ], {
    role: 'filler_cap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-85, 0] }, defaultOpenRatio: capOpenAmount
  }));
  const capOffset = makeOffsetGroup(capPivot, 'cap_open_offset', { rot: [-capOpenAmount * 1.18, 0, 0] });

  const capLid = markNamedPart(makeMesh('iron_filler_cap_lid', makeRoundedBox(0.084 * S, 0.022 * S, 0.086 * S, 0.008 * S, 2, 2.4), matGlass));
  capLid.position.set(0, 0.006 * S, 0.044 * S);
  capLid.rotation.x = 0.24;
  capOffset.add(capLid);

  const capTab = makeMesh('iron_filler_cap_tab', makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.2), matMetal);
  capTab.position.set(0, -0.004 * S, 0.088 * S);
  capTab.rotation.x = 0.24;
  capOffset.add(capTab);

  // 8. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.archTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('muzzle_fx', animGroup, [0, L.capHingeY - 0.048 * S, L.halfL * 0.74 + 0.042 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_iron_main',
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