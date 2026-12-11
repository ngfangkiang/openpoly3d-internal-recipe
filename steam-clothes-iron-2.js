// Asset: steam_clothes_iron | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center
// Primary: Lofted teardrop soleplate & tank | Secondary: Swept arch handle & docking pad | Tertiary: Rotary dial, LED halo & decals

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
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['iron', 'appliance', 'steam', 'laundry', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above handle crest for floating product callout tags or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_cobalt',
      options: ['ceramic_cobalt', 'nordic_mint', 'obsidian_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasDockingPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCordBoot: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Cobalt Steam Iron',
      values: { colorway: 'ceramic_cobalt', accentColor: '', bodyWidth: 0.44, hasDockingPad: true, hasCordBoot: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Cordless',
      values: { colorway: 'nordic_mint', accentColor: '', bodyWidth: 0.36, hasDockingPad: false, hasCordBoot: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Pro Obsidian Steam Station',
      values: { colorway: 'obsidian_copper', accentColor: '', bodyWidth: 0.52, hasDockingPad: true, hasCordBoot: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Standby Cordless Dock',
      values: { colorway: 'obsidian_copper', accentColor: '#00E5FF', bodyWidth: 0.46, hasDockingPad: true, hasCordBoot: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Corded Mint',
      values: { colorway: 'nordic_mint', accentColor: '#FF9E2C', bodyWidth: 0.42, hasDockingPad: false, hasCordBoot: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'folding_ironing_board',
    'garment_handheld_steamer',
    'woven_laundry_hamper',
    'detergent_dispenser_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_cobalt', 'nordic_mint', 'obsidian_copper'], 'ceramic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.54, 0.44);
  const hasDockingPad = options.hasDockingPad !== undefined ? Boolean(options.hasDockingPad) : true;
  const hasCordBoot = options.hasCordBoot !== undefined ? Boolean(options.hasCordBoot) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyWidth, hasDockingPad, hasCordBoot, nightMode, scale: S });

  const PALETTES = {
    ceramic_cobalt:  { body: '#F4F7FA', accent: '#2F6FD6', rubber: '#2E3440', metal: '#C2CDD8', tank: '#7FD1F5', water: '#3AA6E8', dock: '#262C36', led: '#00E5FF' },
    nordic_mint:     { body: '#F6F4EE', accent: '#3B9B7E', rubber: '#384248', metal: '#CFD6DC', tank: '#9BE8D8', water: '#4CC9B0', dock: '#2D363A', led: '#3FB950' },
    obsidian_copper: { body: '#2C313A', accent: '#D48A4C', rubber: '#1F2329', metal: '#B89B7A', tank: '#8AB4D8', water: '#4A8BC2', dock: '#1C2026', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const padH = hasDockingPad ? 0.056 * S : 0;
  const ironBaseY = hasDockingPad ? padH + 0.010 * S : 0;
  const ironLen = 0.96 * S;
  const halfL = ironLen * 0.5;
  const ironW = bodyWidth * S;
  const halfW = ironW * 0.5;
  const soleH = 0.036 * S;
  const skirtH = 0.032 * S;
  const bodyH = 0.215 * S;
  const handleArchY = ironBaseY + soleH + skirtH + bodyH + 0.165 * S;
  const dialY = ironBaseY + soleH + skirtH + bodyH * 0.86;
  const dialZ = -0.02 * S;
  const rDial = 0.078 * S;
  const L = strictLayout({
    S, padH, ironBaseY, ironLen, halfL, ironW, halfW, soleH, skirtH, bodyH,
    handleArchY, dialY, dialZ, rDial,
    padW: ironW + 0.18 * S,
    padD: ironLen + 0.16 * S,
    rHandle: 0.042 * S,
    rBoot: 0.034 * S,
    rCord: 0.017 * S
  });

  const matBody = makeMat('mat_iron_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matAccent = makeMat('mat_iron_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matRubber = makeMat('mat_iron_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSole = makeMat('mat_iron_soleplate', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matChrome = makeMat('mat_iron_chrome', 'metal_hardware', {
    color: '#D8E0E8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matTankGlass = makeMat('mat_iron_tank_glass', 'glass_clear', {
    color: pal.tank, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matWater = makeMat('mat_iron_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85
  });
  const matDock = makeMat('mat_iron_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matLed = makeMat('mat_iron_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_cobalt;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.body);
    if (matByName.mat_iron_accent) matByName.mat_iron_accent.color.set(p.accent);
    if (matByName.mat_iron_rubber) matByName.mat_iron_rubber.color.set(p.rubber);
    if (matByName.mat_iron_soleplate) matByName.mat_iron_soleplate.color.set(p.metal);
    if (matByName.mat_iron_tank_glass) matByName.mat_iron_tank_glass.color.set(p.tank);
    if (matByName.mat_iron_water) matByName.mat_iron_water.color.set(p.water);
    if (matByName.mat_iron_dock) matByName.mat_iron_dock.color.set(p.dock);
    if (matByName.mat_iron_led) {
      matByName.mat_iron_led.color.set(g);
      setDayEmissive(matByName.mat_iron_led, g, 0.35);
      setNightEmissive(matByName.mat_iron_led, g, 1.55);
    }
  });

  const makeSectionLoop = (rx, ryBot, ryTop, flatTop = 0.65, flatBot = 0.82) => {
    const pts = [];
    const segs = 16;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * rx;
      const ry = sa >= 0 ? ryTop : ryBot;
      const p = sa >= 0 ? flatTop : flatBot;
      const y = Math.sign(sa) * Math.pow(Math.abs(sa), p) * ry;
      pts.push([x, y]);
    }
    return pts;
  };

  const ironWidthRatio = (u) => {
    if (u < 0.14) return 0.78 + (u / 0.14) * 0.22;
    if (u < 0.38) return 1.00;
    const t = (u - 0.38) / 0.62;
    return Math.max(0.08, 1.00 * Math.pow(1 - t, 0.78) * (1 - 0.18 * t));
  };

  const buildIronLoft = (zFrac0, zFrac1, yBotFn, yTopFn, widthInset, opts = {}) => {
    const steps = opts.steps || 9;
    const pathPts = [];
    const stations = [];
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const u = zFrac0 + (zFrac1 - zFrac0) * frac;
      const z = -L.halfL + u * L.ironLen;
      const yB = yBotFn(u);
      const yT = yTopFn(u);
      const yMid = (yB + yT) * 0.5;
      const halfH = Math.max(0.006 * S, (yT - yB) * 0.5);
      const rx = Math.max(0.014 * S, L.halfW * ironWidthRatio(u) - widthInset);
      pathPts.push([0, yMid, z]);
      stations.push({
        t: frac,
        profile: makeSectionLoop(rx, halfH, halfH, opts.flatTop ?? 0.68, opts.flatBot ?? 0.85),
        scaleX: 1,
        scaleY: 1
      });
    }
    return makeLoftSurface(pathPts, stations, {
      tubularSeg: opts.tubularSeg || 20,
      radialSeg: 16,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
  };

  if (hasDockingPad) {
    const dockBase = markNamedPart(makeMesh(
      'iron_dock_pad',
      makeRoundedBox(L.padW, L.padH, L.padD, 0.024 * S, 3, roleProfile.smoothness),
      matDock
    ));
    dockBase.position.set(0, L.padH * 0.5, 0);
    animGroup.add(dockBase);

    const dockRim = makeMesh(
      'iron_dock_trim_ring',
      makeRoundedBox(L.padW + 0.016 * S, 0.016 * S, L.padD + 0.016 * S, 0.010 * S, 2, 2.6),
      matSole
    );
    dockRim.position.set(0, 0.018 * S, 0);
    animGroup.add(dockRim);

    const ribGeo = makeRoundedBox(L.ironW * 0.72, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.5);
    for (let i = 0; i < 5; i++) {
      const rz = -0.34 * S + i * 0.17 * S;
      const rib = makeMesh(`iron_dock_rib_${i + 1}`, ribGeo, matRubber);
      rib.position.set(0, L.padH + 0.005 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const footGeo = makeRoundedBox(0.08 * S, 0.016 * S, 0.08 * S, 0.006 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`iron_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChrome);
        foot.position.set(sx * (L.padW * 0.40), 0.008 * S, sz * (L.padD * 0.41));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'iron_dock_plaque_bezel',
      makeRoundedBox(0.28 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.6),
      matChrome
    ));
    mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_iron_dock_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('AEROSTEAM PRO 2400', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 96, roughness: 0.25, metalness: 0.15,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('iron_dock_plaque_face', plaqueHousing, matPlaqueDecal, [0.24 * S, 0.032 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const soleGeo = bakeConvexEdgeHighlight(buildIronLoft(
    0.0, 1.0,
    () => L.ironBaseY,
    () => L.ironBaseY + L.soleH,
    0,
    { flatTop: 0.90, flatBot: 0.96, tubularSeg: 24 }
  ));
  const soleMesh = markNamedPart(makeMesh('iron_soleplate', soleGeo, matSole));
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const skirtGeo = buildIronLoft(
    0.02, 0.97,
    () => L.ironBaseY + L.soleH - 0.004 * S,
    () => L.ironBaseY + L.soleH + L.skirtH,
    0.016 * S,
    { flatTop: 0.80, flatBot: 0.90, tubularSeg: 20 }
  );
  const skirtMesh = markNamedPart(makeMesh('iron_thermal_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const skirtTopY = L.ironBaseY + L.soleH + L.skirtH;
  const tankGeo = buildIronLoft(
    0.08, 0.93,
    () => skirtTopY - 0.006 * S,
    (u) => skirtTopY + L.bodyH * (0.48 + 0.52 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.62) * (1 - 0.42 * u)),
    0.022 * S,
    { flatTop: 0.62, flatBot: 0.85, tubularSeg: 20 }
  );
  const tankMesh = markNamedPart(makeMesh('iron_water_tank_glass', tankGeo, matTankGlass));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterGeo = buildIronLoft(
    0.13, 0.86,
    () => skirtTopY + 0.008 * S,
    (u) => skirtTopY + L.bodyH * 0.52 * (1 - 0.30 * u),
    0.042 * S,
    { flatTop: 0.88, flatBot: 0.88, tubularSeg: 14 }
  );
  const waterMesh = makeMesh('iron_water_level_core', waterGeo, matWater);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const deckGeo = buildIronLoft(
    0.02, 0.95,
    (u) => skirtTopY + L.bodyH * (0.46 + 0.36 * (1 - u)) - 0.012 * S,
    (u) => skirtTopY + L.bodyH * (0.64 + 0.48 * (1 - u) * (1 - 0.25 * u)),
    0.028 * S,
    { flatTop: 0.58, flatBot: 0.78, tubularSeg: 20 }
  );
  const deckMesh = markNamedPart(makeMesh('iron_upper_deck', deckGeo, matBody));
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const noseCowlGeo = buildIronLoft(
    0.66, 0.96,
    (u) => skirtTopY + L.bodyH * 0.24 * (1 - (u - 0.66) * 1.6),
    (u) => skirtTopY + L.bodyH * (0.94 - (u - 0.66) * 1.45),
    0.036 * S,
    { flatTop: 0.56, flatBot: 0.80, tubularSeg: 14 }
  );
  const noseCowl = markNamedPart(makeMesh('iron_nose_cowl', noseCowlGeo, matAccent));
  animGroup.add(noseCowl);
  noseCowlGeo.dispose();

  for (const sx of [-1, 1]) {
    const sidePts = [
      [sx * (L.halfW * 0.88), skirtTopY + 0.045 * S, -L.halfL * 0.72],
      [sx * (L.halfW * 0.95), skirtTopY + 0.055 * S, -L.halfL * 0.15],
      [sx * (L.halfW * 0.72), skirtTopY + 0.048 * S, L.halfL * 0.42],
      [sx * (L.halfW * 0.34), skirtTopY + 0.032 * S, L.halfL * 0.78]
    ];
    const trimGeo = makeTaperedTube(sidePts, [0.011 * S, 0.013 * S, 0.011 * S, 0.008 * S], 16, 8, {
      profile: 'd_trim', normalHint: [sx, 0, 0]
    });
    animGroup.add(makeMesh(`iron_flank_trim_${sx > 0 ? 'l' : 'r'}`, trimGeo, matChrome));
    trimGeo.dispose();
  }

  const handlePts = [
    [0, skirtTopY + L.bodyH * 0.66, L.halfL * 0.56],
    [0, L.handleArchY - 0.035 * S, L.halfL * 0.34],
    [0, L.handleArchY + 0.006 * S, 0.02 * S],
    [0, L.handleArchY - 0.012 * S, -L.halfL * 0.44],
    [0, skirtTopY + L.bodyH * 0.92, -L.halfL * 0.78],
    [0, skirtTopY + L.bodyH * 0.42, -L.halfL * 0.88]
  ];
  const handleGeo = makeTaperedTube(
    handlePts,
    [L.rHandle * 1.15, L.rHandle * 0.96, L.rHandle * 0.92, L.rHandle * 0.98, L.rHandle * 1.18, L.rHandle * 1.32],
    26, 14,
    { profile: 'strap', aspect: 0.68, widthHint: [1, 0, 0], normalHint: [0, 1, 0] }
  );
  const handleMesh = markNamedPart(makeMesh('iron_handle_arch', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [0, L.handleArchY - 0.012 * S, L.halfL * 0.22],
    [0, L.handleArchY + 0.008 * S, 0.02 * S],
    [0, L.handleArchY - 0.006 * S, -L.halfL * 0.36]
  ];
  const gripGeo = makeTaperedTube(
    gripPts,
    [L.rHandle * 1.05, L.rHandle * 1.08, L.rHandle * 1.05],
    16, 12,
    { profile: 'strap', aspect: 0.72, widthHint: [1, 0, 0], normalHint: [0, 1, 0] }
  );
  const gripMesh = markNamedPart(makeMesh('iron_handle_grip', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const collarGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.095 * S, 0.009 * S, 2, 2.5);
  const collarFront = makeMesh('iron_handle_collar_front', collarGeo, matChrome);
  collarFront.position.set(0, skirtTopY + L.bodyH * 0.88, L.halfL * 0.50);
  collarFront.rotation.x = 0.52;
  animGroup.add(collarFront);
  collarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal(
    'core_pivot',
    animGroup,
    [0, L.handleArchY - 0.028 * S, L.halfL * 0.36],
    { role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 } }
  ));
  const ledRingGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 20);
  const ledRing = makeMesh('iron_led_ready_ring', ledRingGeo, matLed, false);
  ledRing.rotation.x = Math.PI * 0.5 - 0.42;
  corePivot.add(ledRing);
  ledRingGeo.dispose();

  const btnGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.056 * S, 0.009 * S, 2, 2.6);
  for (const [bName, bx, matB] of [
    ['iron_btn_steam_burst', 0.024 * S, matAccent],
    ['iron_btn_water_spray', -0.024 * S, matChrome]
  ]) {
    const btn = markNamedPart(makeMesh(bName, btnGeo, matB));
    btn.position.set(bx, L.handleArchY + 0.036 * S, L.halfL * 0.14);
    btn.rotation.x = 0.14;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const sliderTrack = makeMesh(
    'iron_steam_slider_track',
    makeRecessedPanel(0.052 * S, 0.020 * S, 0.095 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
    matRubber
  );
  sliderTrack.position.set(0, L.handleArchY + 0.016 * S, L.halfL * 0.28);
  sliderTrack.rotation.x = 0.38;
  animGroup.add(sliderTrack);

  const sliderThumb = makeMesh(
    'iron_steam_slider_knob',
    makeRoundedBox(0.032 * S, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.5),
    matAccent
  );
  sliderThumb.position.set(0, L.handleArchY + 0.026 * S, L.halfL * 0.27);
  sliderThumb.rotation.x = 0.38;
  animGroup.add(sliderThumb);

  const dialPedestalGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.14, 0.018 * S], [L.rDial * 1.04, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const dialPedestal = makeMesh('iron_dial_bezel', dialPedestalGeo, matChrome);
  dialPedestal.position.set(0, L.dialY - 0.010 * S, L.dialZ);
  animGroup.add(dialPedestal);
  dialPedestalGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.dialY + 0.012 * S, L.dialZ], {
    role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-150, 150] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_setting_offset', { rot: [0, 0.45, 0] });

  const dialWheelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.94, 0], [L.rDial, 0.010 * S], [L.rDial, 0.034 * S],
    [L.rDial * 0.88, 0.042 * S], [0, 0.042 * S]
  ], 24);
  const dialWheel = markNamedPart(makeMesh('iron_temp_dial', dialWheelGeo, matRubber));
  dialOffset.add(dialWheel);
  dialWheelGeo.dispose();

  const dialPointer = makeMesh(
    'iron_dial_pointer',
    makeRoundedBox(0.016 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.5),
    matAccent
  );
  dialPointer.position.set(0, 0.038 * S, L.rDial * 0.72);
  dialOffset.add(dialPointer);

  const matDialDecal = makeCanvasDecal('mat_iron_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D4E0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    const stops = [
      { label: 'SILK', ang: -2.1, col: '#56CCF2' },
      { label: 'WOOL', ang: -1.1, col: '#6FCF97' },
      { label: 'COTTON', ang: 0.0, col: '#F2C94C' },
      { label: 'LINEN', ang: 1.1, col: '#EB5757' }
    ];
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const st of stops) {
      const rx = cx + Math.sin(st.ang) * w * 0.30;
      const ry = cy - Math.cos(st.ang) * h * 0.30;
      ctx2d.fillStyle = st.col;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.sin(st.ang) * w * 0.40, cy - Math.cos(st.ang) * h * 0.40, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F0F4F8';
      ctx2d.fillText(st.label, rx, ry, 110);
    }
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('iron_dial_face', dialWheel, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dialOffset
  });

  const fillCap = markNamedPart(makeMesh(
    'iron_water_fill_lid',
    makeRoundedBox(0.068 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.5),
    matTankGlass
  ));
  fillCap.position.set(0, skirtTopY + L.bodyH * 0.56, L.halfL * 0.67);
  fillCap.rotation.x = 0.48;
  animGroup.add(fillCap);

  const nozzleBezelGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.022 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const nozzleBezel = markNamedPart(makeMesh('iron_spray_nozzle', nozzleBezelGeo, matChrome));
  nozzleBezel.rotation.x = Math.PI * 0.5;
  nozzleBezel.position.set(0, skirtTopY + L.bodyH * 0.30, L.halfL * 0.87);
  animGroup.add(nozzleBezel);
  nozzleBezelGeo.dispose();

  const heelRest = markNamedPart(makeMesh(
    'iron_heel_rest_frame',
    makeRoundedBox(L.ironW * 0.74, L.bodyH * 0.84, 0.044 * S, 0.016 * S, 2, 2.6),
    matAccent
  ));
  heelRest.position.set(0, skirtTopY + L.bodyH * 0.48, -L.halfL * 0.91);
  animGroup.add(heelRest);

  const bumperGeo = makeRoundedBox(0.046 * S, L.bodyH * 0.72, 0.028 * S, 0.010 * S, 2, 2.6);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`iron_heel_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.ironW * 0.32), skirtTopY + L.bodyH * 0.48, -L.halfL * 0.94);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const rearSpecPanel = makeMesh(
    'iron_rear_spec_panel',
    makeRecessedPanel(L.ironW * 0.46, 0.082 * S, 0.024 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
    matRubber
  );
  rearSpecPanel.position.set(0, skirtTopY + L.bodyH * 0.64, -L.halfL * 0.945);
  animGroup.add(rearSpecPanel);

  const matRearSpecDecal = makeCanvasDecal('mat_iron_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C212B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('2400W · CERAMIC', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('220-240V ~ 50/60Hz', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('iron_rear_spec_face', rearSpecPanel, matRearSpecDecal, [L.ironW * 0.36, 0.056 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasCordBoot) {
    const bootGeo = makeLatheProfile([
      [0, 0], [L.rBoot * 1.12, 0], [L.rBoot * 1.05, 0.022 * S], [L.rBoot * 0.82, 0.048 * S],
      [L.rBoot * 0.90, 0.064 * S], [L.rBoot * 0.68, 0.095 * S], [L.rBoot * 0.56, 0.118 * S], [0, 0.118 * S]
    ], 16);
    const cordBoot = markNamedPart(makeMesh('iron_swivel_cord_boot', bootGeo, matRubber));
    cordBoot.rotation.x = -Math.PI * 0.5;
    cordBoot.position.set(0, skirtTopY + L.bodyH * 0.24, -L.halfL * 0.92);
    animGroup.add(cordBoot);
    bootGeo.dispose();

    const cordPts = [
      [0, skirtTopY + L.bodyH * 0.24, -L.halfL * 0.92 - 0.105 * S],
      [0.025 * S, skirtTopY + L.bodyH * 0.14, -L.halfL - 0.16 * S],
      [0.095 * S, L.ironBaseY + 0.036 * S, -L.halfL - 0.14 * S],
      [0.185 * S, L.ironBaseY + 0.024 * S, -L.halfL * 0.76]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 10, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('iron_braided_cord', cordGeo, matAccent));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const cordCap = makeMesh('iron_cord_ferrule', makeRoundedBox(0.036 * S, 0.032 * S, 0.048 * S, 0.008 * S, 2, 2.5), matChrome);
    cordCap.position.set(0.185 * S, L.ironBaseY + 0.024 * S, -L.halfL * 0.74);
    animGroup.add(cordCap);
  } else {
    const contactPlate = markNamedPart(makeMesh(
      'iron_cordless_contact_plate',
      makeRoundedBox(0.12 * S, 0.064 * S, 0.022 * S, 0.008 * S, 2, 2.5),
      matChrome
    ));
    contactPlate.position.set(0, skirtTopY + L.bodyH * 0.24, -L.halfL * 0.95);
    animGroup.add(contactPlate);

    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.018 * S, 8);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`iron_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matSole);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(sx * 0.032 * S, skirtTopY + L.bodyH * 0.24, -L.halfL * 0.962);
      animGroup.add(pin);
    }
    pinGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.handleArchY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_steam_iron_main',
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