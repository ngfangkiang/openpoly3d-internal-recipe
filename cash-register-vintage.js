// Asset: cash_register_vintage | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cash_register_vintage',
  name: 'Vintage Cash Register',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'commercial_tool'],
  sceneTags: ['retro', 'vintage', 'steampunk', 'machinery', 'shop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_display: 'Top socket for glowing price flags, custom signs or lamps',
    side_crank: 'Right-side crank handle attachment point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'aged_bronze', 'steampunk_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.60,
      max: 1.00,
      step: 0.05
    },
    hasCrank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpenAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Polished Brass Register',
      values: { colorway: 'polished_brass', accentColor: '', registerWidth: 0.76, hasCrank: true, drawerOpenAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Iron Till',
      values: { colorway: 'steampunk_nickel', accentColor: '', registerWidth: 0.60, hasCrank: false, drawerOpenAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Merchant Register',
      values: { colorway: 'polished_brass', accentColor: '', registerWidth: 1.00, hasCrank: true, drawerOpenAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow Tavern Till',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', registerWidth: 0.80, hasCrank: true, drawerOpenAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Steampunk Nickel Coffer',
      values: { colorway: 'steampunk_nickel', accentColor: '#00E5FF', registerWidth: 0.85, hasCrank: true, drawerOpenAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_merchant_scale',
    'vintage_rotary_telephone',
    'merchant_leather_ledger',
    'steampunk_goggles_loot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'aged_bronze', 'steampunk_nickel'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.60, 1.00, 0.76);
  const hasCrank = options.hasCrank !== undefined ? Boolean(options.hasCrank) : true;
  const drawerOpenAmount = clamp(options.drawerOpenAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasCrank, drawerOpenAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    polished_brass:   { mainWood: '#5A341A', metalBase: '#D4A24C', trimHighlight: '#E6C687', keys: '#EEE8D5', screenGlow: '#FF8A80' },
    aged_bronze:      { mainWood: '#3E2412', metalBase: '#8C6F4F', trimHighlight: '#B09A80', keys: '#CDCDCD', screenGlow: '#FF9E2C' },
    steampunk_nickel: { mainWood: '#212121', metalBase: '#8E99A8', trimHighlight: '#B8C4D0', keys: '#F0F3F6', screenGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.screenGlow);

  const S = scaleVal;
  const baseW = registerWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.72 * S;
  const mainBodyH = 0.44 * S;
  const mainBodyW = baseW * 0.90;
  const mainBodyD = baseD * 0.82;
  const displayH = 0.16 * S;

  const L = strictLayout({ S, baseW, baseH, baseD, mainBodyH, mainBodyW, mainBodyD, displayH });

  // PBR Roughness & Metalness spreads (matte wood vs gleaming engraved brass)
  const matWood = makeMat('mat_reg_wood', 'wood_natural', { color: pal.mainWood, roughness: 0.72, metalness: 0.04 });
  const matMetal = makeMat('mat_reg_metal', 'metal_hardware', { color: pal.metalBase, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matTrim = makeMat('mat_reg_trim', 'metal_hardware', { color: pal.trimHighlight, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.90 });
  const matKeys = makeMat('mat_reg_keys', 'primary_surface', { color: pal.keys, roughness: 0.42, metalness: 0.08 });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.35, transparent: true, opacity: 0.45 });
  const matGlow = makeMat('mat_reg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.mainWood);
    if (matByName.mat_reg_metal) matByName.mat_reg_metal.color.set(p.metalBase);
    if (matByName.mat_reg_trim) matByName.mat_reg_trim.color.set(p.trimHighlight);
    if (matByName.mat_reg_keys) matByName.mat_reg_keys.color.set(p.keys);
    if (matByName.mat_reg_glow) {
      matByName.mat_reg_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reg_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_reg_glow, gHex, 1.45);
    }
  });

  // 1. Lower Till base cabinet (recessed wood panel holding sliding cash drawer)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, { segments: 1, smoothness: 2.2 }));
  const baseCabinet = markNamedPart(makeMesh('register_base_cabinet', baseGeo, matWood));
  baseCabinet.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);
  baseGeo.dispose();

  // 2. Linear sliding Cash Drawer inside the base cabinet
  const drawerSlideOffset = drawerOpenAmount * 0.28 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', baseCabinet, [0, 0, 0], {
    role: 'drawer_prismatic',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28 * S] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: drawerOpenAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, drawerSlideOffset] });

  // Drawer faceplate (chunky brass facade with ornate key lock)
  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.baseH * 0.88, 0.035 * S, 0.012 * S, { segments: 1 }));
  const faceplate = makeMesh('drawer_faceplate', faceplateGeo, matMetal);
  faceplate.position.set(0, 0, L.baseD * 0.5 + 0.008 * S);
  drawerOffset.add(faceplate);
  faceplateGeo.dispose();

  // Drawer inner tray (hollow loot structure carrying gold cash/coins)
  const drawerTrayGeo = makeRecessedPanel(L.baseW * 0.86, L.baseH * 0.72, L.baseD * 0.86, 0.030 * S, L.baseH * 0.55, 0.010 * S, { upAxis: '+y' });
  const drawerTray = makeMesh('drawer_tray', drawerTrayGeo, matWood);
  drawerTray.position.set(0, 0, 0);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  // Gold coin piles/hoard inside the drawer trays
  const goldMoundGeo = makeSmoothBlob(L.baseW * 0.18, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.5, scaleX: 1.8, scaleY: 0.35, scaleZ: 0.7, seed: 12 });
  const coinMound = makeMesh('drawer_coins', goldMoundGeo, matTrim);
  coinMound.position.set(0, 0.010 * S, -0.06 * S);
  drawerOffset.add(coinMound);
  goldMoundGeo.dispose();

  // Drawer Pull handle (arch cup)
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.038 * S, 0.030 * S, 0.008 * S, 1));
  const handle = makeMesh('drawer_pull_handle', handleGeo, matTrim);
  handle.position.set(0, 0, L.baseD * 0.5 + 0.030 * S);
  drawerOffset.add(handle);
  handleGeo.dispose();

  // 3. Ornate Main Housing (Stepped/Sloped profile rising above drawer till)
  // Beveled profile coordinates
  const sideProfile2D = [
    [-L.mainBodyD * 0.5, -L.mainBodyH * 0.5],
    [L.mainBodyD * 0.5, -L.mainBodyH * 0.5],
    [L.mainBodyD * 0.5, -L.mainBodyH * 0.1],
    [L.mainBodyD * 0.1, L.mainBodyH * 0.5],
    [-L.mainBodyD * 0.35, L.mainBodyH * 0.5],
    [-L.mainBodyD * 0.5, L.mainBodyH * 0.1]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, L.mainBodyW, 0.015 * S, { axis: 'x', bevelSegments: 1 }));
  const registerBody = markNamedPart(makeMesh('register_body_shell', bodyGeo, matWood));
  registerBody.position.set(0, L.baseH + L.mainBodyH * 0.5, 0);
  animGroup.add(registerBody);
  bodyGeo.dispose();

  // Main mechanical metal facade panels conformed on front-slope
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBodyW * 0.94, L.mainBodyH * 0.74, 0.024 * S, 0.012 * S, { segments: 1 }));
  const frontMetalPlate = makeMesh('register_front_plate', frontPlateGeo, matMetal);
  frontMetalPlate.position.set(0, L.baseH + L.mainBodyH * 0.44, L.mainBodyD * 0.28);
  frontMetalPlate.rotation.x = -Math.PI * 0.18; // slanted layout matching side profile
  animGroup.add(frontMetalPlate);
  frontPlateGeo.dispose();

  // 4. Vintage Keyboard rows & Key Plungers (Step-mounted array of gold-capped keys)
  const keyPlungerGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.060 * S, 6);
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.015 * S, 0.024 * S, 0.005 * S, 1, 2.5));

  // Generates 3 tiered rows of keys representing prices
  for (let row = 0; row < 3; row++) {
    const rowY = L.baseH + (0.16 + row * 0.06) * S;
    const rowZ = (0.18 - row * 0.075) * S;
    for (let keyIdx = -3; keyIdx <= 3; keyIdx++) {
      const colX = keyIdx * 0.072 * S;
      const keyId = `key_r${row}_c${keyIdx + 3}`;

      // Keys staggered forward slightly for steampunk variety
      const plunger = makeMesh(`${keyId}_plunger`, keyPlungerGeo, matTrim);
      plunger.position.set(colX, rowY + 0.015 * S, rowZ);
      plunger.rotation.x = -Math.PI * 0.18;
      animGroup.add(plunger);

      const cap = makeMesh(`${keyId}_cap`, keyCapGeo, matKeys);
      cap.position.set(colX, rowY + 0.040 * S, rowZ);
      cap.rotation.x = -Math.PI * 0.18;
      animGroup.add(cap);
    }
  }
  keyPlungerGeo.dispose();
  keyCapGeo.dispose();

  // 5. Ornate side mechanical hand-crank pivot (rotatable)
  if (hasCrank) {
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', registerBody, [L.mainBodyW * 0.5 + 0.012 * S, -0.05 * S, 0], {
      role: 'hand_crank',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 45, spinAxis: 'x' }
    }));

    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.015 * S, 0.006 * S, 1));
    const crankArm = makeMesh('crank_arm', crankArmGeo, matTrim);
    crankArm.position.set(0.015 * S, 0.05 * S, 0);
    crankPivot.add(crankArm);
    crankArmGeo.dispose();

    const crankHandleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.065 * S, 8);
    const crankHandle = makeMesh('crank_handle_grip', crankHandleGeo, matWood);
    crankHandle.rotation.x = Math.PI / 2;
    crankHandle.position.set(0.024 * S, 0.11 * S, 0);
    crankPivot.add(crankHandle);
    crankHandleGeo.dispose();
  }

  // 6. Vintage mechanical pop-up screen and indicators
  const flagDisplayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBodyW * 0.68, L.displayH, 0.075 * S, 0.012 * S, { segments: 1 }));
  const displayBody = makeMesh('register_display_body', flagDisplayGeo, matMetal);
  displayBody.position.set(0, L.baseH + L.mainBodyH + L.displayH * 0.5, -L.mainBodyD * 0.22);
  animGroup.add(displayBody);
  flagDisplayGeo.dispose();

  const glassWindowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBodyW * 0.56, L.displayH * 0.55, 0.082 * S, 0.005 * S, 1));
  const glassWindow = makeMesh('register_glass_window', glassWindowGeo, matGlass);
  glassWindow.position.set(0, L.baseH + L.mainBodyH + L.displayH * 0.5, -L.mainBodyD * 0.22);
  animGroup.add(glassWindow);
  glassWindowGeo.dispose();

  const ledFlagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBodyW * 0.44, L.displayH * 0.45, 0.068 * S, 0.004 * S, 1));
  const ledFlag = makeMesh('register_led_flag', ledFlagGeo, matGlow);
  ledFlag.position.set(0, L.baseH + L.mainBodyH + L.displayH * 0.5, -L.mainBodyD * 0.22);
  animGroup.add(ledFlag);
  ledFlagGeo.dispose();

  // Vintage Shop Sign Decal over display window (mount logo on rear)
  const matBrandDecal = makeCanvasDecal('mat_brand_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.mainWood;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trimHighlight;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.trimHighlight;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CASH TILL', w * 0.5, h * 0.55, w * 0.85);
  }, { width: 128, height: 64, roughness: 0.28, metalness: 0.12 });
  
  mountSurfaceDecal('register_top_brand', displayBody, matBrandDecal, [0.32 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Sockets & Colliders configuration
  addSocket('top_display', animGroup, [0, L.baseH + L.mainBodyH + L.displayH, -L.mainBodyD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  
  addAutoCollider(animGroup, {
    name: 'col_register_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}