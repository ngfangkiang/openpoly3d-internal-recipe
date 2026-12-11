// Asset: tactical_grenade_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_grenade_crate',
  name: 'Tactical Grenade Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'grenade', 'crate', 'ammo', 'ordnance', 'hazard', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow ordnance cavity for loot drops or explosive pickups',
    top_stack: 'Top center of closed lid for stacking additional crates, radios, or small props',
    slot_1: 'Left interior ordnance bay slot for individual tactical pickups',
    slot_2: 'Right interior ordnance bay slot for individual tactical pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.06
    },
    hasGrenadeTray: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Ordnance Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 0.96, hasGrenadeTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Desert Case',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 0.76, hasGrenadeTray: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Squad Munitions Crate',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', crateWidth: 1.20, hasGrenadeTray: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Ops Crate',
      values: { colorway: 'arctic_ops', accentColor: '#00E5FF', crateWidth: 1.02, hasGrenadeTray: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Locker',
      values: { colorway: 'desert_tan', accentColor: '#FF3B6B', crateWidth: 1.14, hasGrenadeTray: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_frag_grenade',
    'explosive_hazard_barrel',
    'military_ammo_can',
    'field_detonator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const hasGrenadeTray = options.hasGrenadeTray !== undefined ? Boolean(options.hasGrenadeTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasGrenadeTray, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_drab: {
      body: '#4B5B3E',
      rubber: '#2A2E33',
      steel: '#464F59',
      brass: '#D4A24C',
      grenade: '#394A34',
      emissive: '#FF9E2C',
      stencilBg: '#252A24',
      stencilInk: '#F2C13A'
    },
    desert_tan: {
      body: '#B59B72',
      rubber: '#3B342D',
      steel: '#52575E',
      brass: '#D9A74A',
      grenade: '#5C5A3E',
      emissive: '#FF3B6B',
      stencilBg: '#3A3126',
      stencilInk: '#F4D35E'
    },
    arctic_ops: {
      body: '#C6D1DB',
      rubber: '#2C343E',
      steel: '#4C5866',
      brass: '#C9A85C',
      grenade: '#435361',
      emissive: '#00E5FF',
      stencilBg: '#1E2730',
      stencilInk: '#7FE3FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.54 * S;
  const footH = 0.040 * S;
  const lidH = 0.115 * S;
  const wallT = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.15;
  const innerD = baseD - wallT * 2.15;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const cols = crateWidth >= 1.06 ? 4 : 3;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, wallT,
    lidHingeY, lidHingeZ, innerW, innerD, smooth, cols
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.62,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_crate_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrenade = makeMat('mat_grenade_shell', 'primary_surface', {
    color: pal.grenade,
    roughness: 0.44,
    metalness: 0.20,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matEmissive = makeMat('mat_crate_emissive', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_crate_lens', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_grenade_shell) matByName.mat_grenade_shell.color.set(p.grenade);
    if (matByName.mat_crate_emissive) {
      matByName.mat_crate_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_crate_emissive, eHex, 0.22);
      setNightEmissive(matByName.mat_crate_emissive, eHex, 1.45);
    }
  });

  // Primary hollow crate base tub
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Floor skids & corner bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.012 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH * 0.92, 0.064 * S, 0.012 * S, 2, L.smooth));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`crate_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivetTop = makeMesh(`crate_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`crate_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivetBot);
    }

    // Side skid runner
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH * 0.72, L.baseD - 0.16 * S, 0.008 * S, 1, L.smooth));
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSteel);
    skid.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.42, 0);
    animGroup.add(skid);
    skidGeo.dispose();

    // Side heavy carry handles
    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, L.smooth));
    const handleY = L.footH + L.baseH * 0.56;
    const handleX = sx * (L.baseW * 0.5 + 0.006 * S);
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`crate_handle_brk_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, brkGeo, matSteel);
      brk.position.set(handleX, handleY, sz * 0.092 * S);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const gripX = sx * (L.baseW * 0.5 + 0.036 * S);
    const gripY = handleY - 0.032 * S;
    makeStrutBetween(`crate_handle_arm_${sx > 0 ? 'l' : 'r'}_f`, [handleX, handleY, 0.092 * S], [gripX, gripY, 0.088 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`crate_handle_arm_${sx > 0 ? 'l' : 'r'}_b`, [handleX, handleY, -0.092 * S], [gripX, gripY, -0.088 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    const gripBar = markNamedPart(makeStrutBetween(`crate_handle_grip_${sx > 0 ? 'l' : 'r'}`, [gripX, gripY, -0.092 * S], [gripX, gripY, 0.092 * S], 0.015 * S, matRubber, { parent: animGroup, embed: 0.008 * S }));
    gripBar.castShadow = true;
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Structural ribs on front (+Z) and back (-Z) walls
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.baseH * 0.84, 0.024 * S, 0.006 * S, 1, L.smooth));
  const ribX = L.baseW * 0.30;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_wall_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
      rib.position.set(sx * ribX, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Front twin cam-action toggle latches
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.026 * S, 0.007 * S, 1, L.smooth));
  const latchBailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.062 * S, 0.018 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const lx = sx * ribX;
    const lBase = markNamedPart(makeMesh(`crate_latch_${sx > 0 ? 'l' : 'r'}`, latchBaseGeo, matSteel));
    lBase.position.set(lx, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(lBase);

    const lBail = makeMesh(`crate_latch_bail_${sx > 0 ? 'l' : 'r'}`, latchBailGeo, matBrass);
    lBail.position.set(lx, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.026 * S);
    animGroup.add(lBail);
  }
  latchBaseGeo.dispose();
  latchBailGeo.dispose();

  // Rear heavy hinge knuckles (back-3/4 detail)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, 0.032 * S, 0.010 * S, 1, L.smooth));
  for (const [hIdx, hx] of [[1, -ribX], [2, 0], [3, ribX]]) {
    const knuckle = makeMesh(`crate_rear_hinge_${hIdx}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Asymmetric front tactical status transponder + localized LED beacon
  const statusX = -L.baseW * 0.145;
  const statusY = L.lidHingeY - 0.056 * S;
  const statusHostGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.028 * S], [0.046 * S, 0.028 * S], [0.052 * S, -0.028 * S], [-0.052 * S, -0.028 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const statusHousing = markNamedPart(makeMesh('crate_status_housing', statusHostGeo, matSteel));
  statusHousing.position.set(statusX, statusY, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(statusHousing);
  statusHostGeo.dispose();

  const ledGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('crate_status_led', ledGeo, matEmissive, false));
  statusLed.position.set(statusX, statusY, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(0.062 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const statusLens = makeMesh('crate_status_lens', lensGeo, matLens, false);
  statusLens.position.set(statusX, statusY, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(statusLens);
  lensGeo.dispose();

  // Front & back stencil decals (strictly with maxWidth)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencilInk;
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 4, 24);
      ctx2d.lineTo(i - 22, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 30, w - 16, h - 38);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRAG-M67', w * 0.5, h * 0.56, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ORDNANCE // LOT-04', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.42, L.baseH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_crate_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPLOSIVES', w * 0.5, h * 0.40, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.06 });

  mountSurfaceDecal('crate_back_stencil', baseMesh, matBackStencil, [L.baseW * 0.40, L.baseH * 0.42], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Interior die-cut foam tray & stylized tactical grenades
  if (hasGrenadeTray) {
    const trayH = 0.078 * S;
    const trayGeo = makeRoundedBox(L.innerW, trayH, L.innerD, 0.010 * S, 1, 2.6);
    const foamTray = markNamedPart(makeMesh('crate_foam_tray', trayGeo, matRubber));
    foamTray.position.set(0, L.footH + L.baseH * 0.34, 0);
    animGroup.add(foamTray);
    trayGeo.dispose();

    const rGrenade = 0.044 * S;
    const gBodyH = 0.108 * S;
    const grenadeBodyGeo = makeLatheProfile([
      [0, 0],
      [rGrenade * 0.58, 0.006 * S],
      [rGrenade * 0.92, gBodyH * 0.22],
      [rGrenade * 1.00, gBodyH * 0.48],
      [rGrenade * 0.94, gBodyH * 0.74],
      [rGrenade * 0.64, gBodyH * 0.94],
      [rGrenade * 0.44, gBodyH],
      [0, gBodyH]
    ], 10);
    const fuzeGeo = new THREE.CylinderGeometry(0.018 * S, 0.021 * S, 0.032 * S, 8);
    const spoonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.072 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    const rPin = 0.015 * S;
    const ringGeo = new THREE.TorusGeometry(rPin, 0.0032 * S, 6, 10);
    const bandGeo = new THREE.CylinderGeometry(rGrenade * 1.03, rGrenade * 1.03, 0.014 * S, 10);

    const trayTopY = L.footH + L.baseH * 0.34 + trayH * 0.42;
    const spanX = L.innerW * 0.74;
    const spanZ = L.innerD * 0.48;
    let gIdx = 0;

    for (let r = 0; r < 2; r++) {
      const gz = (r === 0 ? -0.5 : 0.5) * spanZ;
      for (let c = 0; c < L.cols; c++) {
        gIdx += 1;
        const u = L.cols > 1 ? c / (L.cols - 1) - 0.5 : 0;
        const gx = u * spanX;
        const yaw = (c % 2 === 0 ? 0.25 : -0.35) + r * 0.4;

        const gBody = makeMesh(`grenade_body_${gIdx}`, grenadeBodyGeo, matGrenade);
        gBody.position.set(gx, trayTopY, gz);
        gBody.rotation.y = yaw;
        animGroup.add(gBody);

        const gBand = makeMesh(`grenade_band_${gIdx}`, bandGeo, matBrass);
        gBand.position.set(gx, trayTopY + gBodyH * 0.62, gz);
        animGroup.add(gBand);

        const gFuze = makeMesh(`grenade_fuze_${gIdx}`, fuzeGeo, matSteel);
        gFuze.position.set(gx, trayTopY + gBodyH + 0.012 * S, gz);
        animGroup.add(gFuze);

        const spoonX = gx + Math.cos(yaw) * (rGrenade * 0.88);
        const spoonZ = gz - Math.sin(yaw) * (rGrenade * 0.88);
        const gSpoon = makeMesh(`grenade_spoon_${gIdx}`, spoonGeo, matBrass);
        gSpoon.position.set(spoonX, trayTopY + gBodyH * 0.76, spoonZ);
        gSpoon.rotation.set(0, yaw, -0.18);
        animGroup.add(gSpoon);

        const ringX = gx - Math.cos(yaw) * (0.022 * S);
        const ringZ = gz + Math.sin(yaw) * (0.022 * S);
        const gRing = makeMesh(`grenade_ring_${gIdx}`, ringGeo, matBrass);
        gRing.position.set(ringX, trayTopY + gBodyH + 0.016 * S, ringZ);
        gRing.rotation.set(0.35, yaw, 0);
        animGroup.add(gRing);
      }
    }
    grenadeBodyGeo.dispose();
    fuzeGeo.dispose();
    spoonGeo.dispose();
    ringGeo.dispose();
    bandGeo.dispose();
  }

  // Hinged hollow lid (zeroed rest pose on lid_pivot, preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidW = L.baseW + 0.014 * S;
  const lidD = L.baseD + 0.014 * S;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.044 * S, L.lidH * 0.62, 0.016 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid stacking corner pads & top reinforcement ribs
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.022 * S, 0.105 * S, 0.008 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_lid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (lidW * 0.5 - 0.072 * S), L.lidH + 0.007 * S, L.baseD * 0.5 + sz * (lidD * 0.5 - 0.072 * S));
      lidOffset.add(pad);
    }
  }
  padGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, lidD * 0.84, 0.006 * S, 1, L.smooth));
  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const lRib = makeMesh(`crate_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matBody);
    lRib.position.set(sx * ribX, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(lRib);

    const striker = makeMesh(`crate_lid_striker_${sx > 0 ? 'l' : 'r'}`, strikerGeo, matSteel);
    striker.position.set(sx * ribX, L.lidH * 0.28, lidD + 0.004 * S);
    lidOffset.add(striker);
  }
  lidRibGeo.dispose();
  strikerGeo.dispose();

  // Asymmetric pressure equalization valve on lid top-left
  const rValve = 0.028 * S;
  const valveGeo = new THREE.CylinderGeometry(rValve, rValve * 1.15, 0.022 * S, 10);
  const valveCapGeo = new THREE.CylinderGeometry(rValve * 0.65, rValve * 0.65, 0.012 * S, 8);
  const valve = markNamedPart(makeMesh('crate_lid_valve', valveGeo, matSteel));
  valve.position.set(L.baseW * 0.16, L.lidH + 0.008 * S, L.baseD * 0.80);
  lidOffset.add(valve);
  const valveCap = makeMesh('crate_lid_valve_cap', valveCapGeo, matBrass);
  valveCap.position.set(L.baseW * 0.16, L.lidH + 0.018 * S, L.baseD * 0.80);
  lidOffset.add(valveCap);
  valveGeo.dispose();
  valveCapGeo.dispose();

  // Top lid stencil decal
  const matTopStencil = makeCanvasDecal('mat_crate_lid_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TACTICAL', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GRENADE CRATE', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.08 });

  mountSurfaceDecal('crate_lid_stencil', lidMesh, matTopStencil, [L.baseW * 0.44, L.baseD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Strongly-bound sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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