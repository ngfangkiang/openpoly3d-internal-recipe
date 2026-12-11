// Asset: bagless_upright_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Cyclonic bagless upright vacuum with motorized LED powerhead, rotating brushbar,
// clear multi-cyclone dust canister, OLED suction console, reclining spine, and onboard tool dock.

export const meta = {
  id: 'bagless_upright_vacuum',
  name: 'Bagless Upright Vacuum',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'home_appliance', 'reclinable_handle', 'motorized_brushbar'],
  sceneTags: ['vacuum', 'appliance', 'home', 'ecommerce', 'product', 'cyclonic', 'bagless'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top handle for Web3D product callout badge or spec label',
    wand_dock: 'Side accessory clip on upright spine for detachable crevice or brush tools',
    headlight_fx: 'Front floor powerhead LED bar emitter for illumination VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_cobalt',
      options: ['titanium_cobalt', 'obsidian_copper', 'pearl_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasCreviceToolDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    reclineAmount: {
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
      label: 'Titanium Cobalt Pro',
      values: {
        colorway: 'titanium_cobalt',
        accentColor: '',
        canisterHeight: 0.32,
        hasCreviceToolDock: true,
        reclineAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pearl Lite',
      values: {
        colorway: 'pearl_mint',
        accentColor: '',
        canisterHeight: 0.26,
        hasCreviceToolDock: false,
        reclineAmount: 0.0,
        nightMode: false,
        scale: 0.88
      }
    },
    grand_max: {
      label: 'Obsidian XL Reclined',
      values: {
        colorway: 'obsidian_copper',
        accentColor: '',
        canisterHeight: 0.40,
        hasCreviceToolDock: true,
        reclineAmount: 0.6,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night LED Boost Mode',
      values: {
        colorway: 'titanium_cobalt',
        accentColor: '#00E5FF',
        canisterHeight: 0.34,
        hasCreviceToolDock: true,
        reclineAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Streamlined Copper Sweep',
      values: {
        colorway: 'obsidian_copper',
        accentColor: '#FF9E2C',
        canisterHeight: 0.30,
        hasCreviceToolDock: false,
        reclineAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cordless_stick_vacuum',
    'robot_floor_vacuum',
    'hepa_air_purifier',
    'steam_garment_iron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_cobalt', 'obsidian_copper', 'pearl_mint'], 'titanium_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.26, 0.40, 0.32);
  const hasCreviceToolDock = options.hasCreviceToolDock !== undefined ? Boolean(options.hasCreviceToolDock) : true;
  const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasCreviceToolDock, reclineAmount, nightMode, scale: S
  });

  const PALETTES = {
    titanium_cobalt: {
      body: '#C6D0DA',
      trim: '#353C46',
      rubber: '#252930',
      metal: '#B4C0CC',
      accent: '#2F6FD6',
      glow: '#00E5FF'
    },
    obsidian_copper: {
      body: '#3C424D',
      trim: '#262A32',
      rubber: '#1E2128',
      metal: '#9CA6B2',
      accent: '#D97B38',
      glow: '#FF9E2C'
    },
    pearl_mint: {
      body: '#EAEFF2',
      trim: '#46525C',
      rubber: '#2D343B',
      metal: '#C2CCD4',
      accent: '#3B8C5A',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const headW = 0.34 * S;
  const headH = 0.088 * S;
  const headD = 0.24 * S;
  const headCenterZ = 0.072 * S;
  const rWheel = 0.074 * S;
  const wheelW = 0.036 * S;
  const wheelX = headW * 0.5 + 0.014 * S;
  const wheelZ = -0.056 * S;
  const rBrush = 0.022 * S;
  const reclineY = 0.088 * S;
  const reclineZ = -0.048 * S;
  const motorPodH = 0.205 * S;
  const canisterH = canisterHeight * S;
  const rCanister = 0.086 * S;
  const rShroud = 0.044 * S;
  const canisterBotY = 0.215 * S;
  const canisterCenterY = canisterBotY + canisterH * 0.5;
  const canisterTopY = canisterBotY + canisterH;
  const consoleY = canisterTopY + 0.088 * S;
  const handleTopY = consoleY + 0.36 * S;
  const totalH = reclineY + handleTopY;

  const L = strictLayout({
    S, headW, headH, headD, headCenterZ,
    rWheel, wheelW, wheelX, wheelZ, rBrush,
    reclineY, reclineZ, motorPodH,
    canisterH, rCanister, rShroud, canisterBotY, canisterCenterY, canisterTopY,
    consoleY, handleTopY, totalH
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip', aoAxis: 'radial_y'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vac_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_vac_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('AUTO 94%', 34, 92, w - 68);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(34, 126, w * 0.62, 24);
    ctx2d.fillStyle = '#2B384A';
    ctx2d.fillRect(34 + w * 0.64, 126, w * 0.22, 24);
    ctx2d.fillStyle = '#9FB7CC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HEPA H13 CYCLONE', 34, 206, w - 68);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_vac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9CA6B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CYCLONE PRO 750W', 22, 58, w - 44);
    ctx2d.fillStyle = '#A8B6C4';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('BAGLESS HEPA SYSTEM', 22, 100, w - 44);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(22, 118, w - 44, 10);
  }, { width: 384, height: 150, roughness: 0.36, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_accent) matByName.mat_vac_accent.color.set(aHex);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vac_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_vac_glow, gHex, 1.55);
    }
    if (matByName.mat_vac_oled_decal) {
      setDayEmissive(matByName.mat_vac_oled_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_vac_oled_decal, gHex, 1.35);
    }
  });

  // ---- 1. FLOOR POWERHEAD ASSEMBLY ----
  const headHousing = markNamedPart(makeMesh(
    'vacuum_head_housing',
    makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 3, roleProfile.smoothness),
    matBody
  ));
  headHousing.position.set(0, L.headH * 0.5 + 0.010 * S, L.headCenterZ);
  animGroup.add(headHousing);

  const soleplate = makeMesh(
    'vacuum_head_soleplate',
    makeRoundedBox(L.headW * 0.94, 0.020 * S, L.headD * 0.88, 0.006 * S, 2, 2.6),
    matTrim
  );
  soleplate.position.set(0, 0.010 * S, L.headCenterZ);
  animGroup.add(soleplate);

  const bumper = makeMesh(
    'vacuum_head_bumper',
    makeRoundedBox(L.headW + 0.018 * S, 0.026 * S, L.headD * 0.52, 0.011 * S, 2, 2.5),
    matRubber
  );
  bumper.position.set(0, 0.028 * S, L.headCenterZ + L.headD * 0.26);
  animGroup.add(bumper);

  const brushBay = makeMesh(
    'vacuum_brush_bay',
    makeRecessedPanel(L.headW * 0.80, 0.034 * S, 0.096 * S, 0.016 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' }),
    matTrim
  );
  brushBay.position.set(0, L.headH - 0.004 * S, L.headCenterZ + 0.044 * S);
  animGroup.add(brushBay);

  const brushWindow = markNamedPart(makeMesh(
    'vacuum_brush_window',
    makeRoundedBox(L.headW * 0.78, 0.020 * S, 0.088 * S, 0.008 * S, 2, 2.5),
    matGlass,
    false
  ));
  brushWindow.position.set(0, L.headH + 0.012 * S, L.headCenterZ + 0.044 * S);
  animGroup.add(brushWindow);

  const brushbarPivot = markNamedPart(mountPivotAtLocal('brushbar_pivot', animGroup, [0, 0.058 * S, L.headCenterZ + 0.044 * S], {
    role: 'brush_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const brushLen = L.headW * 0.72;
  const brushCoreGeo = makeLatheProfile([
    [0, -brushLen * 0.5], [L.rBrush * 0.82, -brushLen * 0.5],
    [L.rBrush * 0.82, brushLen * 0.5], [0, brushLen * 0.5]
  ], 12);
  const brushCore = makeMesh('vacuum_brushbar_core', brushCoreGeo, matTrim);
  brushCore.rotation.z = Math.PI * 0.5;
  brushbarPivot.add(brushCore);
  brushCoreGeo.dispose();

  const bristleGeoA = wrapRibbonOnSurface(L.rBrush * 0.86, -brushLen * 0.46, brushLen * 0.46, {
    turns: 2.2, samples: 28, thickness: 0.006 * S, width: 0.012 * S, embed: 0.002 * S, startDeg: 0, profile: 'strap'
  });
  const bristleA = makeMesh('vacuum_brushbar_bristle_a', bristleGeoA, matAccent);
  bristleA.rotation.z = Math.PI * 0.5;
  const bristleGeoB = wrapRibbonOnSurface(L.rBrush * 0.86, -brushLen * 0.46, brushLen * 0.46, {
    turns: 2.2, samples: 28, thickness: 0.006 * S, width: 0.012 * S, embed: 0.002 * S, startDeg: 180, profile: 'strap'
  });
  const bristleB = makeMesh('vacuum_brushbar_bristle_b', bristleGeoB, matMetal);
  bristleB.rotation.z = Math.PI * 0.5;
  brushbarPivot.add(bristleA, bristleB);
  bristleGeoA.dispose();
  bristleGeoB.dispose();

  const headlightBezel = makeMesh(
    'vacuum_headlight_bezel',
    makeRoundedBox(L.headW * 0.70, 0.022 * S, 0.020 * S, 0.006 * S, 2, 2.5),
    matTrim
  );
  headlightBezel.position.set(0, 0.062 * S, L.headCenterZ + L.headD * 0.5 - 0.002 * S);
  const headlightLed = markNamedPart(makeMesh(
    'vacuum_headlight_led',
    makeRoundedBox(L.headW * 0.64, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.6),
    matGlow,
    false
  ));
  headlightLed.position.set(0, 0.062 * S, L.headCenterZ + L.headD * 0.5 + 0.008 * S);
  animGroup.add(headlightBezel, headlightLed);

  const headTopAccent = makeMesh(
    'vacuum_head_top_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.56, 0.016 * S, 0.072 * S, 0.006 * S, 2, 2.5)),
    matAccent
  );
  headTopAccent.position.set(0, L.headH + 0.010 * S, L.headCenterZ - 0.056 * S);
  animGroup.add(headTopAccent);

  const rearYoke = markNamedPart(makeMesh(
    'vacuum_rear_yoke',
    makeRoundedBox(0.165 * S, 0.088 * S, 0.145 * S, 0.022 * S, 2, 2.5),
    matTrim
  ));
  rearYoke.position.set(0, 0.062 * S, -0.044 * S);
  animGroup.add(rearYoke);

  makeStrutBetween(
    'vacuum_rear_axle',
    [-L.wheelX, L.rWheel, L.wheelZ],
    [L.wheelX, L.rWheel, L.wheelZ],
    0.016 * S,
    matMetal,
    { parent: animGroup, embed: 0.012 * S }
  );

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54],
    [L.rWheel * 0.56, -L.wheelW * 0.54],
    [L.rWheel * 0.62, -L.wheelW * 0.42],
    [L.rWheel * 0.62, L.wheelW * 0.42],
    [L.rWheel * 0.56, L.wheelW * 0.54],
    [0, L.wheelW * 0.54]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, -L.wheelW * 0.59],
    [L.rWheel * 0.26, -L.wheelW * 0.59],
    [L.rWheel * 0.26, L.wheelW * 0.59],
    [0, L.wheelW * 0.59]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wheelMesh = markNamedPart(makeMesh(`vacuum_wheel_${tag}`, tireGeo, matRubber));
    wheelMesh.rotation.z = Math.PI * 0.5;
    wheelMesh.position.set(sgn * L.wheelX, L.rWheel, L.wheelZ);
    const hubMesh = makeMesh(`vacuum_wheel_hub_${tag}`, hubGeo, matMetal);
    hubMesh.rotation.z = Math.PI * 0.5;
    hubMesh.position.set(sgn * L.wheelX, L.rWheel, L.wheelZ);
    const capMesh = makeMesh(`vacuum_wheel_cap_${tag}`, capGeo, matAccent);
    capMesh.rotation.z = Math.PI * 0.5;
    capMesh.position.set(sgn * L.wheelX, L.rWheel, L.wheelZ);
    animGroup.add(wheelMesh, hubMesh, capMesh);
  }
  tireGeo.dispose();
  hubGeo.dispose();
  capGeo.dispose();

  const reclinePedal = markNamedPart(makeMesh(
    'vacuum_recline_pedal',
    bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.064 * S, 0.007 * S, 2, 2.5)),
    matAccent
  ));
  reclinePedal.position.set(0.112 * S, 0.048 * S, -0.098 * S);
  reclinePedal.rotation.x = 0.22;
  animGroup.add(reclinePedal);
  makeStrutBetween(
    'vacuum_pedal_arm',
    [0.068 * S, 0.056 * S, -0.062 * S],
    [0.106 * S, 0.048 * S, -0.090 * S],
    0.011 * S,
    matTrim,
    { parent: animGroup, embed: 0.010 * S }
  );

  // ---- 2. ARTICULATED UPRIGHT BODY & CYCLONE ASSEMBLY ----
  const reclinePivot = markNamedPart(mountPivotAtLocal('recline_pivot', animGroup, [0, L.reclineY, L.reclineZ], {
    role: 'body_recline',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: reclineAmount
  }));
  const reclineOffset = makeOffsetGroup(reclinePivot, 'recline_offset', { rot: [-reclineAmount * 0.72, 0, 0] });

  const motorPod = markNamedPart(makeMesh(
    'vacuum_motor_pod',
    makeRoundedBox(0.188 * S, L.motorPodH, 0.174 * S, 0.036 * S, 3, roleProfile.smoothness),
    matBody
  ));
  motorPod.position.set(0, L.motorPodH * 0.5 + 0.016 * S, 0.008 * S);
  reclineOffset.add(motorPod);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ventFace = sgn > 0 ? '+x' : '-x';
    const exhaustVent = makeMesh(
      `vacuum_hepa_vent_${tag}`,
      makeRecessedPanel(0.024 * S, 0.112 * S, 0.096 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: ventFace }),
      matTrim
    );
    exhaustVent.position.set(sgn * (0.094 * S - 0.004 * S), L.motorPodH * 0.54 + 0.016 * S, 0.008 * S);
    reclineOffset.add(exhaustVent);
  }

  const spineH = L.consoleY - 0.12 * S;
  const spineCol = markNamedPart(makeMesh(
    'vacuum_spine_column',
    makeRoundedBox(0.112 * S, spineH, 0.068 * S, 0.020 * S, 2, 2.5),
    matTrim
  ));
  spineCol.position.set(0, 0.12 * S + spineH * 0.5, -0.052 * S);
  reclineOffset.add(spineCol);

  mountSurfaceDecal('vacuum_rear_spec_plate', spineCol, matRearSpecDecal, [0.088 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: reclineOffset
  });

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `vacuum_spine_rail_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.072 * S, 0.14 * S, -0.034 * S],
      [sgn * 0.056 * S, L.consoleY + 0.02 * S, -0.034 * S],
      0.011 * S,
      matMetal,
      { parent: reclineOffset, embed: 0.016 * S }
    );
  }

  // Rear cord hooks (upper and lower) for authentic back-3/4 silhouette
  const cordHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.042 * S, 0.006 * S, 2, 2.5));
  const cordHookLow = makeMesh('vacuum_cord_hook_low', cordHookGeo, matMetal);
  cordHookLow.position.set(0, 0.14 * S, -0.098 * S);
  const cordHookHigh = makeMesh('vacuum_cord_hook_high', cordHookGeo, matMetal);
  cordHookHigh.position.set(0, L.consoleY - 0.02 * S, -0.098 * S);
  reclineOffset.add(cordHookLow, cordHookHigh);
  cordHookGeo.dispose();

  // ---- 3. CLEAR BAGLESS CYCLONE CANISTER ----
  const canisterZ = 0.046 * S;
  const baseCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rCanister * 1.04, 0],
    [L.rCanister * 1.06, 0.018 * S],
    [L.rCanister * 0.98, 0.032 * S],
    [0, 0.032 * S]
  ], 20);
  const canisterBase = makeMesh('vacuum_canister_base', baseCollarGeo, matTrim);
  canisterBase.position.set(0, L.canisterBotY - 0.012 * S, canisterZ);
  reclineOffset.add(canisterBase);
  baseCollarGeo.dispose();

  const binReleaseBtn = makeMesh(
    'vacuum_bin_release_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.5)),
    matAccent
  );
  binReleaseBtn.position.set(0, L.canisterBotY + 0.006 * S, canisterZ + L.rCanister + 0.006 * S);
  reclineOffset.add(binReleaseBtn);

  const glassWall = 0.006 * S;
  const canisterGlassGeo = makeLatheProfile([
    [L.rCanister - glassWall, 0],
    [L.rCanister, 0],
    [L.rCanister, L.canisterH],
    [L.rCanister - glassWall, L.canisterH],
    [L.rCanister - glassWall, 0]
  ], 24);
  const canisterGlass = markNamedPart(makeMesh('vacuum_canister_glass', canisterGlassGeo, matGlass, false));
  canisterGlass.position.set(0, L.canisterBotY, canisterZ);
  reclineOffset.add(canisterGlass);
  canisterGlassGeo.dispose();

  // Inner spinning multi-cyclone core
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', reclineOffset, [0, L.canisterCenterY, canisterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const shroudGeo = makeLatheProfile([
    [0, -L.canisterH * 0.44],
    [L.rShroud * 0.74, -L.canisterH * 0.44],
    [L.rShroud, -L.canisterH * 0.24],
    [L.rShroud * 0.96, L.canisterH * 0.16],
    [L.rShroud * 1.18, L.canisterH * 0.42],
    [0, L.canisterH * 0.42]
  ], 18);
  const cycloneShroud = markNamedPart(makeMesh('vacuum_cyclone_shroud', shroudGeo, matMetal));
  corePivot.add(cycloneShroud);
  shroudGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.020 * S, L.canisterH * 0.28],
    [0, L.canisterH * 0.28]
  ], 10);
  const coneRingR = L.rShroud * 1.16;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const cone = makeMesh(`vacuum_cyclone_cone_${i + 1}`, coneGeo, matAccent);
    cone.position.set(Math.cos(ang) * coneRingR, L.canisterH * 0.12, Math.sin(ang) * coneRingR);
    cone.rotation.set(Math.sin(ang) * 0.14, 0, -Math.cos(ang) * 0.14);
    corePivot.add(cone);
  }
  coneGeo.dispose();

  const vortexGlowRing = makeMesh(
    'vacuum_cyclone_glow_ring',
    new THREE.TorusGeometry(L.rShroud * 1.32, 0.006 * S, 8, 22),
    matGlow,
    false
  );
  vortexGlowRing.rotation.x = Math.PI * 0.5;
  vortexGlowRing.position.set(0, L.canisterH * 0.36, 0);
  corePivot.add(vortexGlowRing);

  const capCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rCanister * 1.05, 0],
    [L.rCanister * 1.02, 0.036 * S],
    [L.rCanister * 0.78, 0.064 * S],
    [0, 0.068 * S]
  ], 20);
  const canisterCap = markNamedPart(makeMesh('vacuum_canister_cap', capCrownGeo, matBody));
  canisterCap.position.set(0, L.canisterTopY - 0.008 * S, canisterZ);
  reclineOffset.add(canisterCap);
  capCrownGeo.dispose();

  // Canister front carry handle arch
  const binHandleGeo = makeTaperedTube([
    [0, L.canisterBotY + L.canisterH * 0.24, canisterZ + L.rCanister - 0.006 * S],
    [0, L.canisterBotY + L.canisterH * 0.34, canisterZ + L.rCanister + 0.044 * S],
    [0, L.canisterBotY + L.canisterH * 0.74, canisterZ + L.rCanister + 0.044 * S],
    [0, L.canisterBotY + L.canisterH * 0.86, canisterZ + L.rCanister - 0.006 * S]
  ], 0.011 * S, 16, 10);
  const binHandle = makeMesh('vacuum_canister_handle', binHandleGeo, matTrim);
  reclineOffset.add(binHandle);
  binHandleGeo.dispose();

  // ---- 4. UPPER CONTROL CONSOLE, OLED DISPLAY & ERGONOMIC HANDLE ----
  const consoleMesh = markNamedPart(makeMesh(
    'vacuum_control_console',
    makeRoundedBox(0.132 * S, 0.098 * S, 0.118 * S, 0.022 * S, 3, roleProfile.smoothness),
    matBody
  ));
  consoleMesh.position.set(0, L.consoleY, -0.012 * S);
  reclineOffset.add(consoleMesh);

  mountSurfaceDecal('vacuum_oled_screen', consoleMesh, matOledDecal, [0.094 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: reclineOffset
  });

  const wandTubeGeo = makeTaperedTube([
    [0, L.consoleY + 0.036 * S, -0.032 * S],
    [0, L.consoleY + 0.165 * S, -0.042 * S],
    [0, L.handleTopY - 0.085 * S, -0.056 * S]
  ], [0.020 * S, 0.018 * S, 0.017 * S], 14, 12);
  const wandTube = markNamedPart(makeMesh('vacuum_upper_wand', wandTubeGeo, matMetal));
  reclineOffset.add(wandTube);
  wandTubeGeo.dispose();

  const handleLoopGeo = makeTaperedTube([
    [0, L.handleTopY - 0.095 * S, -0.054 * S],
    [0, L.handleTopY - 0.012 * S, -0.046 * S],
    [0, L.handleTopY + 0.010 * S, 0.024 * S],
    [0, L.handleTopY - 0.042 * S, 0.072 * S],
    [0, L.handleTopY - 0.155 * S, 0.042 * S],
    [0, L.handleTopY - 0.175 * S, -0.042 * S]
  ], [0.018 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.017 * S, 0.016 * S], 24, 12);
  const handleLoop = markNamedPart(makeMesh('vacuum_handle_loop', handleLoopGeo, matBody));
  reclineOffset.add(handleLoop);
  handleLoopGeo.dispose();

  const handleGripGeo = makeTaperedTube([
    [0, L.handleTopY - 0.004 * S, -0.018 * S],
    [0, L.handleTopY + 0.010 * S, 0.026 * S],
    [0, L.handleTopY - 0.040 * S, 0.070 * S],
    [0, L.handleTopY - 0.118 * S, 0.054 * S]
  ], 0.023 * S, 16, 12);
  const handleGrip = makeMesh('vacuum_handle_grip', handleGripGeo, matRubber);
  reclineOffset.add(handleGrip);
  handleGripGeo.dispose();

  const triggerMesh = makeMesh(
    'vacuum_power_trigger',
    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
    matAccent
  );
  triggerMesh.position.set(0, L.handleTopY - 0.078 * S, 0.036 * S);
  triggerMesh.rotation.x = 0.25;
  reclineOffset.add(triggerMesh);

  // ---- 5. OPTIONAL ONBOARD TOOL DOCK & COILED HOSE ----
  if (hasCreviceToolDock) {
    const hosePts = [
      [0.055 * S, 0.145 * S, -0.072 * S],
      [0.098 * S, 0.245 * S, -0.096 * S],
      [0.092 * S, L.canisterCenterY + 0.04 * S, -0.098 * S],
      [0.068 * S, L.consoleY - 0.04 * S, -0.078 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.021 * S, 20, 12);
    const hoseMesh = markNamedPart(makeMesh('vacuum_flex_hose', hoseGeo, matTrim));
    reclineOffset.add(hoseMesh);
    hoseGeo.dispose();

    const clipGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.036 * S, 0.007 * S, 2, 2.5);
    const clipL = makeMesh('vacuum_tool_clip_l', clipGeo, matTrim);
    clipL.position.set(-0.088 * S, L.canisterCenterY, -0.056 * S);
    const clipR = makeMesh('vacuum_tool_clip_r', clipGeo, matTrim);
    clipR.position.set(0.088 * S, L.canisterCenterY - 0.05 * S, -0.056 * S);
    reclineOffset.add(clipL, clipR);
    clipGeo.dispose();

    const creviceGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.016 * S, 0.08 * S],
      [0.009 * S, 0.22 * S],
      [0, 0.22 * S]
    ], 10, [0.55, 1.0, 1.15]);
    const creviceTool = markNamedPart(makeMesh('vacuum_crevice_tool', creviceGeo, matBody));
    creviceTool.position.set(-0.106 * S, L.canisterCenterY - 0.09 * S, -0.058 * S);
    reclineOffset.add(creviceTool);
    creviceGeo.dispose();

    const brushHead = makeMesh(
      'vacuum_dusting_brush',
      makeRoundedBox(0.036 * S, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.5),
      matAccent
    );
    brushHead.position.set(0.112 * S, L.canisterCenterY - 0.05 * S, -0.058 * S);
    const brushBristles = makeMesh(
      'vacuum_dusting_bristles',
      makeRoundedBox(0.032 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.6),
      matRubber
    );
    brushBristles.position.set(0.112 * S, L.canisterCenterY - 0.084 * S, -0.058 * S);
    reclineOffset.add(brushHead, brushBristles);
  }

  // ---- 6. SOCKETS, COLLIDERS & FINALIZE ----
  addSocket('label_anchor', animGroup, [0, L.totalH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wand_dock', reclineOffset, [-0.112 * S, L.canisterCenterY, -0.058 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('headlight_fx', animGroup, [0, 0.062 * S, L.headCenterZ + L.headD * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(headHousing, {
    name: 'col_vacuum_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(reclineOffset, {
    name: 'col_vacuum_body',
    type: 'box',
    parentNode: reclineOffset,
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