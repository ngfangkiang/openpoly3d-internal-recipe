// Asset: emp_grenade_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical hinged EMP ordnance crate with hollow cavity, foam tray, side capacitor pod, and modular EMP grenades.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'emp_grenade_crate',
  name: 'EMP Grenade Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['emp', 'grenade', 'crate', 'tactical', 'scifi', 'ordnance', 'hazard', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow foam tray cavity for EMP grenades or tactical pickups',
    slot_1: 'Left interior ordnance bay for individual grenade or cell pickups',
    slot_2: 'Center interior ordnance bay for individual grenade or cell pickups',
    slot_3: 'Right interior ordnance bay for individual grenade or cell pickups',
    top_stack: 'Top center deck of clamshell lid for stacking crates or small tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'hazard_olive', 'cyber_cobalt']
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
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    grenadeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 6,
      step: 2
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      label: 'Tactical Slate EMP Crate',
      values: { colorway: 'tactical_slate', accentColor: '', crateWidth: 0.96, grenadeCount: 6, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Empty Field Case',
      values: { colorway: 'hazard_olive', accentColor: '', crateWidth: 0.78, grenadeCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Cobalt Full Loadout',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', crateWidth: 1.18, grenadeCount: 6, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night-Charge Crate',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', crateWidth: 1.00, grenadeCount: 4, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Olive Partial Reserve',
      values: { colorway: 'hazard_olive', accentColor: '#FF9E2C', crateWidth: 1.08, grenadeCount: 2, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'emp_pulse_grenade',
    'tactical_ammo_box',
    'portable_shield_generator',
    'hazard_power_cell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'hazard_olive', 'cyber_cobalt'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.18, 0.96);
  const grenadeCountRaw = clampInt(options.grenadeCount, 0, 6, 6);
  const grenadeCount = grenadeCountRaw - (grenadeCountRaw % 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, grenadeCount, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: {
      body: '#4A5564',
      trim: '#2B3038',
      steel: '#AEB9C6',
      copper: '#D4944A',
      grenade: '#39424E',
      emp: '#00E5FF',
      hazard: '#F2B83B'
    },
    hazard_olive: {
      body: '#556648',
      trim: '#2E322B',
      steel: '#A7B1BC',
      copper: '#D99B43',
      grenade: '#3D4838',
      emp: '#FF9E2C',
      hazard: '#F4C430'
    },
    cyber_cobalt: {
      body: '#2F568C',
      trim: '#242B38',
      steel: '#B8C4D0',
      copper: '#D4A24C',
      grenade: '#2C3A52',
      emp: '#00E5FF',
      hazard: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const empHex = resolveHex(accentColor, pal.emp);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallT = 0.052 * S;
  const recessD = baseH * 0.72;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.115 * S;
  const lidW = baseW + 0.014 * S;
  const lidD = baseD + 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rGrenade = 0.052 * S;
  const grenadeH = 0.185 * S;
  const rCap = 0.044 * S;
  const capH = 0.21 * S;
  const smoothK = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    innerW, innerD, lidH, lidW, lidD, lidHingeY, lidHingeZ,
    rGrenade, grenadeH, rCap, capH, smoothK, grenadeCount
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.54,
    metalness: 0.16,
    hdrMetalness: 0.28,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_crate_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrenade = makeMat('mat_grenade_shell', 'primary_surface', {
    color: pal.grenade,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matEmpCore = makeMat('mat_emp_core', 'emissive_core', {
    color: empHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: empHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: empHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: empHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_status_glass', 'glass_clear', {
    color: '#9BE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const eHex = rHex(applied.accentColor, p.emp);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_copper) matByName.mat_crate_copper.color.set(p.copper);
    if (matByName.mat_grenade_shell) matByName.mat_grenade_shell.color.set(p.grenade);
    if (matByName.mat_emp_core) {
      matByName.mat_emp_core.color.set(eHex);
      setDayEmissive(matByName.mat_emp_core, eHex, 0.32);
      setNightEmissive(matByName.mat_emp_core, eHex, 1.55);
    }
  });

  // 1. Primary Hollow Crate Body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Rubber Shock Feet, Corner Bumpers & Bolts
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH + 0.012 * S, 0.13 * S, 0.014 * S, 2, L.smoothK));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.016 * S, 0.068 * S, 0.014 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`crate_foot_${tagX}_${tagZ}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.072 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.072 * S));
      animGroup.add(foot);

      const corner = makeMesh(`crate_bumper_${tagX}_${tagZ}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`crate_bolt_${tagX}_${tagZ}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    // Side carry handle plates and tubular bails
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.21 * S, 0.006 * S, 1, 2.8));
    const plate = makeMesh(`crate_handle_plate_${tagX}`, plateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);
    plateGeo.dispose();

    const hX0 = sx * (L.baseW * 0.5 + 0.004 * S);
    const hX1 = sx * (L.baseW * 0.5 + 0.048 * S);
    const hY = L.footH + L.baseH * 0.54;
    const bailGeo = makeTaperedTube(
      [[hX0, hY, -0.078 * S], [hX1, hY - 0.008 * S, -0.068 * S], [hX1, hY - 0.012 * S, 0.068 * S], [hX0, hY, 0.078 * S]],
      0.012 * S, 14, lodSeg(8, 6)
    );
    const bail = markNamedPart(makeMesh(`crate_handle_${tagX}`, bailGeo, matSteel));
    animGroup.add(bail);
    bailGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Tactical Latch Pair & Telemetry Status Bezel (+Z)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.028 * S, 0.008 * S, 2, 2.6));
  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.baseW * 0.28);
    const latch = markNamedPart(makeMesh(`crate_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel));
    latch.position.set(lx, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);

    const bar = makeMesh(`crate_latch_bar_${sx > 0 ? 'l' : 'r'}`, latchBarGeo, matCopper);
    bar.position.set(lx, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(bar);
  }
  latchGeo.dispose();
  latchBarGeo.dispose();

  const panelW = 0.21 * S;
  const panelH = 0.115 * S;
  const panelD = 0.026 * S;
  const bezelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('crate_status_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.footH + L.baseH * 0.66, L.baseD * 0.5 + panelD * 0.5 - 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_emp_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('EMP-09 ARMED', 20, 42, w - 40);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAPACITOR: 98.4%', 20, 72, w - 40);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#26465C';
      ctx2d.fillRect(20 + i * 36, 86, 28, 22);
    }
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('crate_status_screen', bezelMesh, matScreenDecal, [panelW - 0.036 * S, panelH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(panelW - 0.032 * S, panelH - 0.032 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const lensMesh = makeMesh('crate_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.footH + L.baseH * 0.66, L.baseD * 0.5 + panelD - 0.007 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const frontLedGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const frontLed = makeMesh('crate_front_led', frontLedGeo, matEmpCore, false);
  frontLed.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // Front Hazard Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(8, 8, w - 16, 18);
    ctx2d.fillStyle = '#1E232B';
    for (let x = -16; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 26);
      ctx2d.lineTo(x + 14, 26);
      ctx2d.lineTo(x + 24, 8);
      ctx2d.lineTo(x + 10, 8);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION // EMP ORDNANCE', w * 0.5, 62, w - 24);
  }, { width: 320, height: 80, roughness: 0.52, metalness: 0.06 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.56, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Back 3/4 Mechanical Detail (-Z Hinges, Louvers & Serial Stencil)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = makeLatheProfile(
    [[0, -0.042 * S], [0.021 * S, -0.042 * S], [0.024 * S, -0.025 * S], [0.024 * S, 0.025 * S], [0.021 * S, 0.042 * S], [0, 0.042 * S]],
    lodSeg(12, 8)
  );
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.28);
    const strap = makeMesh(`crate_rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matSteel);
    strap.position.set(hx, L.lidHingeY - 0.056 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const knuckle = markNamedPart(makeMesh(`crate_rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matCopper));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`crate_rear_vent_${vi + 1}`, rearVentGeo, matTrim);
    vent.position.set(0, L.footH + L.baseH * (0.34 + vi * 0.14), L.lidHingeZ - 0.006 * S);
    animGroup.add(vent);
  }
  rearVentGeo.dispose();

  const matRearStencil = makeCanvasDecal('mat_crate_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOT 409-E // 42kV SHIELDED', w * 0.5, 44, w - 28);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.06 });
  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearStencil, [L.baseW * 0.42, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Asymmetric Hero Accent: Side EMP Trickle-Charge Capacitor Pod (+X rear-offset)
  const capX = L.baseW * 0.5 + L.rCap + 0.016 * S;
  const capY = L.footH + L.baseH * 0.52;
  const capZ = -L.baseD * 0.24;

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [capX, capY, capZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const capProfile = [
    [0, -L.capH * 0.5],
    [L.rCap * 0.82, -L.capH * 0.5],
    [L.rCap, -L.capH * 0.38],
    [L.rCap, L.capH * 0.38],
    [L.rCap * 0.82, L.capH * 0.5],
    [0, L.capH * 0.5]
  ];
  const capGeo = makeLatheProfile(capProfile, lodSeg(14, 10));
  const capMesh = markNamedPart(makeMesh('crate_capacitor_pod', capGeo, matTrim));
  corePivot.add(capMesh);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCap + 0.004 * S, 0.008 * S, 8, lodSeg(16, 10));
  for (const [ci, cy] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const coil = makeMesh(`crate_cap_coil_${ci}`, capRingGeo, matCopper);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, cy, 0);
    corePivot.add(coil);
  }
  capRingGeo.dispose();

  const capGlowGeo = new THREE.CylinderGeometry(L.rCap + 0.003 * S, L.rCap + 0.003 * S, 0.036 * S, lodSeg(14, 10));
  const capGlow = markNamedPart(makeMesh('crate_cap_core_glow', capGlowGeo, matEmpCore, false));
  corePivot.add(capGlow);
  capGlowGeo.dispose();

  for (const by of [-0.068 * S, 0.068 * S]) {
    makeStrutBetween(`crate_cap_bracket_${by > 0 ? 't' : 'b'}`, [L.baseW * 0.5 - 0.015 * S, capY + by, capZ], [capX - L.rCap * 0.3, capY + by, capZ], 0.014 * S, matSteel, {
      embed: 0.010 * S,
      parent: animGroup
    });
  }

  const conduitGeo = makeTaperedTube(
    [
      [capX, capY + L.capH * 0.44, capZ],
      [capX + 0.012 * S, capY + L.capH * 0.62, capZ + 0.04 * S],
      [L.baseW * 0.5 + 0.024 * S, L.footH + L.baseH * 0.84, capZ + 0.11 * S],
      [L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.82, capZ + 0.13 * S]
    ],
    0.011 * S, 14, lodSeg(8, 6)
  );
  const conduit = makeMesh('crate_cap_conduit', conduitGeo, matTrim);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 6. Interior Shock Foam Cradle & Modular EMP Grenades
  const foamH = 0.068 * S;
  const foamGeo = makeRoundedBox(L.innerW - 0.016 * S, foamH, L.innerD - 0.016 * S, 0.010 * S, 1, 2.4);
  const foamMesh = markNamedPart(makeMesh('crate_foam_tray', foamGeo, matTrim));
  foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5 - 0.004 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const ribGeo = makeRoundedBox(0.018 * S, 0.056 * S, L.innerD - 0.024 * S, 0.005 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`crate_foam_divider_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.innerW * 0.17), L.cavityFloorY + foamH + 0.020 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  if (L.grenadeCount > 0) {
    const gBodyProfile = [
      [0, 0],
      [L.rGrenade * 0.78, 0],
      [L.rGrenade, 0.022 * S],
      [L.rGrenade, 0.058 * S],
      [L.rGrenade * 0.78, 0.072 * S],
      [L.rGrenade * 0.78, 0.112 * S],
      [L.rGrenade, 0.126 * S],
      [L.rGrenade, 0.156 * S],
      [L.rGrenade * 0.68, 0.174 * S],
      [0, 0.174 * S]
    ];
    const gBodyGeo = makeLatheProfile(gBodyProfile, lodSeg(12, 8));
    const gCoreGeo = new THREE.CylinderGeometry(L.rGrenade * 0.86, L.rGrenade * 0.86, 0.036 * S, lodSeg(12, 8));
    const gCollarGeo = new THREE.TorusGeometry(L.rGrenade * 0.94, 0.006 * S, 6, lodSeg(12, 8));
    const gCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.044 * S, 0.005 * S, 1, 2.6));
    const gPinGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 6, 10);

    const cols = L.grenadeCount / 2;
    const xSpan = Math.min(L.innerW - L.rGrenade * 2.8, (cols - 1) * 0.19 * S);
    const zOffset = Math.min(L.innerD * 0.25, 0.105 * S);
    const gBaseY = L.cavityFloorY + foamH - 0.010 * S;

    let gIdx = 0;
    for (let row = 0; row < 2; row++) {
      const gz = (row === 0 ? -1 : 1) * zOffset;
      for (let col = 0; col < cols; col++) {
        gIdx += 1;
        const gx = cols === 1 ? 0 : -xSpan * 0.5 + (col / (cols - 1)) * xSpan;

        const gBody = makeMesh(`emp_grenade_body_${gIdx}`, gBodyGeo, matGrenade);
        gBody.position.set(gx, gBaseY, gz);
        animGroup.add(gBody);

        const gCore = makeMesh(`emp_grenade_core_${gIdx}`, gCoreGeo, matEmpCore, false);
        gCore.position.set(gx, gBaseY + 0.092 * S, gz);
        animGroup.add(gCore);

        const gCollar = makeMesh(`emp_grenade_collar_${gIdx}`, gCollarGeo, matCopper);
        gCollar.rotation.x = Math.PI * 0.5;
        gCollar.position.set(gx, gBaseY + 0.124 * S, gz);
        animGroup.add(gCollar);

        const gCap = makeMesh(`emp_grenade_cap_${gIdx}`, gCapGeo, matSteel);
        gCap.position.set(gx, gBaseY + L.grenadeH - 0.004 * S, gz);
        animGroup.add(gCap);

        const gPin = makeMesh(`emp_grenade_pin_${gIdx}`, gPinGeo, matCopper);
        gPin.position.set(gx + 0.022 * S, gBaseY + L.grenadeH - 0.002 * S, gz);
        animGroup.add(gPin);
      }
    }

    gBodyGeo.dispose();
    gCoreGeo.dispose();
    gCollarGeo.dispose();
    gCapGeo.dispose();
    gPinGeo.dispose();
  }

  // 7. Hinged Hollow Clamshell Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.044 * S, L.lidH * 0.62, 0.015 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const innerFoamGeo = makeRoundedBox(L.lidW - 0.105 * S, 0.018 * S, L.lidD - 0.105 * S, 0.005 * S, 1, 2.2);
  const innerFoam = makeMesh('crate_lid_inner_foam', innerFoamGeo, matTrim);
  innerFoam.position.set(0, L.lidH * 0.68, L.baseD * 0.5);
  lidOffset.add(innerFoam);
  innerFoamGeo.dispose();

  // Top Reinforcement Ribs & Stacking Lugs (Top-Down Polish)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, L.lidD - 0.065 * S, 0.008 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`crate_lid_rib_${sx > 0 ? 'l' : 'r'}`, topRibGeo, matTrim);
    rib.position.set(sx * (L.lidW * 0.30), L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_lid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
      lug.position.set(sx * (L.lidW * 0.5 - 0.068 * S), L.lidH + 0.007 * S, L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.068 * S));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lCatch = makeMesh(`crate_lid_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matSteel);
    lCatch.position.set(sx * (L.baseW * 0.28), 0.026 * S, L.baseD + 0.012 * S);
    lidOffset.add(lCatch);
  }
  catchGeo.dispose();

  const topLidGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const topLidGrip = makeMesh('crate_lid_front_grip', topLidGripGeo, matTrim);
  topLidGrip.position.set(0, L.lidH * 0.52, L.baseD + 0.016 * S);
  lidOffset.add(topLidGrip);
  topLidGripGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, 34);
    ctx2d.lineTo(w * 0.36, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h - 54);
    ctx2d.lineTo(w * 0.65, h * 0.44);
    ctx2d.lineTo(w * 0.51, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EMP // 42kV', w * 0.5, h - 22, w - 36);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });
  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.34, L.lidD * 0.56], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  for (const [si, sx] of [[1, -L.innerW * 0.28], [2, 0], [3, L.innerW * 0.28]]) {
    addSocket(`slot_${si}`, animGroup, [sx, L.cavityFloorY + foamH + 0.03 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_crate_lid',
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