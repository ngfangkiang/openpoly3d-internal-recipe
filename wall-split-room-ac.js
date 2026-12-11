// Asset: wall_split_room_ac | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted split room air conditioner with motorized swinging louver, top-hinged filter service lid, recessed evaporator bay, and optional side refrigerant conduit.

export const meta = {
  id: 'wall_split_room_ac',
  name: 'Wall-Mounted Split Room AC',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'motorized_louver', 'openable_service_panel', 'customizable_colorway'],
  sceneTags: ['ac', 'air_conditioner', 'appliance', 'interior', 'hvac', 'modern', 'wall_mounted'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the top-hinged service bay for removable air filter or sensor modules',
    top_stack: 'Top center of the AC housing above the intake grille',
    airflow_fx: 'Mounted on the motorized louver for chilled air mist or status VFX',
    pipe_port: 'Rear-right refrigerant and condensate drain knockout port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'matte_graphite', 'champagne_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    hasPipeConduit: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Split AC (Active)',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.94, hasPipeConduit: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedroom AC (Off)',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.76, hasPipeConduit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Living Room 2.5HP',
      values: { colorway: 'champagne_silver', accentColor: '', unitWidth: 1.18, hasPipeConduit: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Graphite Sleep Mode',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', unitWidth: 1.00, hasPipeConduit: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Champagne Concealed',
      values: { colorway: 'champagne_silver', accentColor: '#3FB950', unitWidth: 1.06, hasPipeConduit: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ac_outdoor_condenser_unit',
    'smart_wall_thermostat',
    'ac_ir_remote_with_dock',
    'standing_tower_air_purifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'matte_graphite', 'champagne_silver'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.76, 1.18, 0.94);
  const hasPipeConduit = options.hasPipeConduit !== undefined ? Boolean(options.hasPipeConduit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasPipeConduit, openAmount, nightMode, scale: S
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
    arctic_white:     { shell: '#F2F5F8', trim: '#C6D0DA', dark: '#2E343D', metal: '#B8C4D0', copper: '#C9844A', filter: '#47515E', conduit: '#E5EAF0', led: '#00E5FF' },
    matte_graphite:   { shell: '#3C434E', trim: '#8F9AA8', dark: '#1E2228', metal: '#9AA6B4', copper: '#C9844A', filter: '#2C323B', conduit: '#4C5460', led: '#00E5FF' },
    champagne_silver: { shell: '#E6DDD0', trim: '#D4B47A', dark: '#35312D', metal: '#C4BCB0', copper: '#CC8A4E', filter: '#524C45', conduit: '#DDD4C6', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const unitW = unitWidth * S;
  const unitH = 0.305 * S;
  const unitD = 0.225 * S;
  const mountPlateD = 0.012 * S;
  const chassisD = unitD - mountPlateD - 0.036 * S;
  const endCapW = 0.028 * S;
  const innerW = unitW - endCapW * 2;
  const lidHingeY = unitH * 0.44;
  const lidHingeZ = mountPlateD + chassisD * 0.44;
  const louverHingeY = -unitH * 0.38;
  const louverHingeZ = mountPlateD + chassisD * 0.84;
  const outletW = innerW - 0.044 * S;
  const outletH = 0.068 * S;
  const rBlower = 0.024 * S;
  const rPipe = 0.022 * S;
  const rLed = 0.0045 * S;

  const L = strictLayout({
    S,
    unitW,
    unitH,
    unitD,
    mountPlateD,
    chassisD,
    endCapW,
    innerW,
    lidHingeY,
    lidHingeZ,
    louverHingeY,
    louverHingeZ,
    outletW,
    outletH,
    rBlower,
    rPipe,
    rLed,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matShell = makeMat('mat_ac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.36
  });
  const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_ac_vent_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFilter = makeMat('mat_ac_filter_mesh', 'cloth_accent', {
    color: pal.filter, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matConduit = makeMat('mat_ac_conduit', 'secondary_trim', {
    color: pal.conduit, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#18222C', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253342';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('22°C', w * 0.42, h * 0.54, w * 0.56);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('COOL', w * 0.80, h * 0.35, w * 0.26);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#00E5FF' : '#253342';
      ctx2d.fillRect(w * 0.70 + i * 18, h * 0.76 - (i + 1) * 8, 12, (i + 1) * 8);
    }
  }, {
    width: 384, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_ac_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#7C8794';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEROFLOW', w * 0.5, h * 0.48, w * 0.86);
    ctx2d.fillStyle = '#00A8CC';
    ctx2d.fillRect(w * 0.32, h * 0.78, w * 0.36, 4);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });

  const matRearSpecDecal = makeCanvasDecal('mat_ac_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DDE3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A434E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('SPLIT INVERTER AC · R32', 18, 16, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('220-240V~ 50Hz  1.5HP', 18, 52, w - 36);
    ctx2d.fillText('COOLING CAP: 12000 BTU/h', 18, 80, w - 36);
  }, { width: 320, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_shell) matByName.mat_ac_shell.color.set(p.shell);
    if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
    if (matByName.mat_ac_vent_dark) matByName.mat_ac_vent_dark.color.set(p.dark);
    if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
    if (matByName.mat_ac_filter_mesh) matByName.mat_ac_filter_mesh.color.set(p.filter);
    if (matByName.mat_ac_conduit) matByName.mat_ac_conduit.color.set(p.conduit);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(gHex);
      setDayEmissive(matByName.mat_ac_led, gHex, 0.35);
      setNightEmissive(matByName.mat_ac_led, gHex, 1.55);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, gHex, 0.45);
      setNightEmissive(matByName.mat_ac_display_decal, gHex, 1.35);
    }
  });

  // 1. Rear Galvanized Wall-Mounting Plate & Back-View Detail
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW * 0.86, L.unitH * 0.78, L.mountPlateD, 0.004 * S, 1, 2.8));
  const mountPlate = markNamedPart(makeMesh('ac_wall_mount_plate', mountPlateGeo, matMetal));
  mountPlate.position.set(0, 0.008 * S, L.mountPlateD * 0.5);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const ribGeo = makeRoundedBox(L.unitW * 0.74, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  for (const [rIdx, ry] of [[1, L.unitH * 0.22], [2, -L.unitH * 0.18]]) {
    const rib = makeMesh(`ac_mount_rib_${rIdx}`, ribGeo, matMetal);
    rib.position.set(0, ry, L.mountPlateD * 0.35);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`ac_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matDark);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * L.unitW * 0.36, sy * L.unitH * 0.28 + 0.008 * S, L.mountPlateD * 0.25);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const chaseGeo = makeRecessedPanel(L.unitW * 0.52, 0.056 * S, 0.022 * S, 0.009 * S, 0.014 * S, 0.003 * S, { upAxis: '-z' });
  const rearChase = markNamedPart(makeMesh('ac_rear_pipe_chase', chaseGeo, matDark));
  rearChase.position.set(-L.unitW * 0.14, -L.unitH * 0.32, L.mountPlateD + 0.006 * S);
  animGroup.add(rearChase);
  chaseGeo.dispose();

  mountSurfaceDecal('ac_rear_spec_label', mountPlate, matRearSpecDecal, [0.16 * S, 0.064 * S], {
    face: '-z',
    offsetUV: [L.unitW * 0.16, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Main Recessed Chassis Body & Sculpted Aerodynamic End-Caps
  const chassisGeo = makeRecessedPanel(L.innerW, L.unitH, L.chassisD, 0.026 * S, L.chassisD * 0.58, 0.012 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('ac_chassis_body', chassisGeo, matShell));
  chassisMesh.position.set(0, 0, L.mountPlateD + L.chassisD * 0.5 - 0.004 * S);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const endCapProfile = [
    [0.0, -L.unitH * 0.46],
    [L.chassisD + 0.024 * S, -L.unitH * 0.46],
    [L.unitD - L.mountPlateD, -L.unitH * 0.26],
    [L.unitD - L.mountPlateD + 0.006 * S, L.unitH * 0.22],
    [L.chassisD + 0.018 * S, L.unitH * 0.49],
    [0.0, L.unitH * 0.49]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endCapProfile, L.endCapW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`ac_endcap_${tag}`, endCapGeo, matShell));
    cap.position.set(sgn * (L.innerW * 0.5 + L.endCapW * 0.5 - 0.004 * S), 0, L.mountPlateD - 0.002 * S);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // 3. Top Air Intake Grille Bay & Angled Intake Slats (Top-Down Detail)
  const topBayW = L.innerW - 0.04 * S;
  const topBayD = L.chassisD * 0.62;
  const topBayGeo = makeRecessedPanel(topBayW, 0.022 * S, topBayD, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('ac_top_intake_bay', topBayGeo, matDark));
  topBay.position.set(0, L.unitH * 0.5 - 0.006 * S, L.mountPlateD + L.chassisD * 0.44);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const slatGeo = makeRoundedBox(topBayW - 0.032 * S, 0.007 * S, 0.011 * S, 0.002 * S, 1, 2.6);
  const slatCount = 5;
  for (let i = 0; i < slatCount; i++) {
    const t = (i / (slatCount - 1)) - 0.5;
    const slat = makeMesh(`ac_top_intake_slat_${i + 1}`, slatGeo, matShell);
    slat.position.set(0, L.unitH * 0.5 - 0.001 * S, L.mountPlateD + L.chassisD * 0.44 + t * (topBayD - 0.034 * S));
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Interior Evaporator Heat-Exchanger Coil & Dual Mesh Dust Filters
  const coilW = L.innerW - 0.09 * S;
  const coilH = L.unitH * 0.48;
  const coilBank = markNamedPart(makeMesh('ac_evap_coil_bank', makeRoundedBox(coilW, coilH, 0.032 * S, 0.004 * S, 1, 2.8), matMetal));
  coilBank.position.set(0, 0.035 * S, L.mountPlateD + L.chassisD * 0.48);
  coilBank.rotation.x = -0.18;
  animGroup.add(coilBank);

  const finRibGeo = makeRoundedBox(0.006 * S, coilH * 0.92, 0.036 * S, 0.002 * S, 1, 2.8);
  for (let i = 0; i < 6; i++) {
    const fx = ((i / 5) - 0.5) * (coilW - 0.06 * S);
    const fin = makeMesh(`ac_evap_fin_${i + 1}`, finRibGeo, matDark);
    fin.position.set(fx, 0.035 * S, L.mountPlateD + L.chassisD * 0.49);
    fin.rotation.x = -0.18;
    animGroup.add(fin);
  }
  finRibGeo.dispose();

  const uBendGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10, Math.PI);
  for (const sgn of [-1, 1]) {
    const uBend = makeMesh(`ac_evap_ubend_${sgn > 0 ? 'l' : 'r'}`, uBendGeo, matCopper);
    uBend.rotation.y = Math.PI * 0.5;
    uBend.position.set(sgn * (coilW * 0.5 + 0.004 * S), 0.042 * S, L.mountPlateD + L.chassisD * 0.48);
    animGroup.add(uBend);
  }
  uBendGeo.dispose();

  const filterW = coilW * 0.47;
  const filterGeo = makeRoundedBox(filterW, coilH * 0.94, 0.009 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const flt = markNamedPart(makeMesh(`ac_dust_filter_${sgn > 0 ? 'l' : 'r'}`, filterGeo, matFilter));
    flt.position.set(sgn * (filterW * 0.5 + 0.008 * S), 0.038 * S, L.mountPlateD + L.chassisD * 0.64);
    flt.rotation.x = -0.18;
    animGroup.add(flt);
  }
  filterGeo.dispose();

  // 5. Lower Discharge Air-Outlet Plenum, Cross-Flow Blower & Vertical Guide Vanes
  const throatGeo = makeRecessedPanel(L.outletW, L.outletH, 0.056 * S, 0.009 * S, 0.044 * S, 0.004 * S, { upAxis: '+z' });
  const outletThroat = markNamedPart(makeMesh('ac_outlet_throat', throatGeo, matDark));
  outletThroat.position.set(0, -L.unitH * 0.34, L.mountPlateD + L.chassisD * 0.80);
  animGroup.add(outletThroat);
  throatGeo.dispose();

  const blowerGeo = makeLatheProfile([
    [0, -L.outletW * 0.46],
    [L.rBlower, -L.outletW * 0.46],
    [L.rBlower, L.outletW * 0.46],
    [0, L.outletW * 0.46]
  ], 10);
  const blowerDrum = markNamedPart(makeMesh('ac_blower_drum', blowerGeo, matDark));
  blowerDrum.rotation.z = Math.PI * 0.5;
  blowerDrum.position.set(0, -L.unitH * 0.33, L.mountPlateD + L.chassisD * 0.72);
  animGroup.add(blowerDrum);
  blowerGeo.dispose();

  const vaneGeo = makeRoundedBox(0.006 * S, L.outletH * 0.72, 0.026 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const vx = ((i / 4) - 0.5) * (L.outletW - 0.08 * S);
    const vane = makeMesh(`ac_guide_vane_${i + 1}`, vaneGeo, matDark);
    vane.position.set(vx, -L.unitH * 0.34, L.mountPlateD + L.chassisD * 0.86);
    vane.rotation.y = (i - 2) * 0.14;
    animGroup.add(vane);
  }
  vaneGeo.dispose();

  // 6. Top-Hinged Front Service Cover (lid_pivot — Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'service_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const coverH = L.unitH * 0.74;
  const coverD = 0.036 * S;
  const coverLocalY = -(L.lidHingeY - L.unitH * 0.08);
  const coverLocalZ = (L.unitD - coverD * 0.5) - L.lidHingeZ;

  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, coverH, coverD, 0.012 * S, 2, L.smoothness));
  const frontCover = markNamedPart(makeMesh('ac_front_cover', coverGeo, matShell));
  frontCover.position.set(0, coverLocalY, coverLocalZ);
  lidOffset.add(frontCover);
  coverGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.012 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontTrimBar = markNamedPart(makeMesh('ac_front_trim_bar', trimBarGeo, matTrim));
  frontTrimBar.position.set(0, coverLocalY - coverH * 0.44, coverLocalZ + coverD * 0.42);
  lidOffset.add(frontTrimBar);
  trimBarGeo.dispose();

  // Recessed Digital LED Display Window & Smoked Glass Overlay (Asymmetric Right-Biased)
  const dispW = 0.145 * S;
  const dispH = 0.048 * S;
  const dispX = -L.innerW * 0.24;
  const dispY = coverLocalY - 0.010 * S;
  const dispBezelGeo = makeRoundedBox(dispW + 0.012 * S, dispH + 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.8);
  const dispBezel = markNamedPart(makeMesh('ac_display_bezel', dispBezelGeo, matDark));
  dispBezel.position.set(dispX, dispY, coverLocalZ + coverD * 0.48);
  lidOffset.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('ac_display_readout', dispBezel, matDisplayDecal, [dispW, dispH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const dispGlass = makeMesh('ac_display_glass', makeRoundedBox(dispW + 0.004 * S, dispH + 0.004 * S, 0.003 * S, 0.002 * S, 1, 2.8), matGlass, false);
  dispGlass.position.set(dispX, dispY, coverLocalZ + coverD * 0.48 + 0.0105 * S);
  lidOffset.add(dispGlass);

  // Subtle Brand Badge & Asymmetric Power / Wi-Fi Status LEDs
  mountSurfaceDecal('ac_brand_badge', frontCover, matBrandDecal, [0.13 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (const [lName, lx] of [['ac_led_power', dispX - dispW * 0.62], ['ac_led_wifi', dispX - dispW * 0.74]]) {
    const led = makeMesh(lName, ledGeo, matLed, false);
    led.position.set(lx, dispY, coverLocalZ + coverD * 0.50);
    lidOffset.add(led);
  }
  ledGeo.dispose();

  // 7. Motorized Airflow Deflector Louver (louver_pivot — Zeroed Rest Pose)
  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [0, L.louverHingeY, L.louverHingeZ], {
    role: 'louver_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [openAmount * 1.05, 0, 0] });

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outletW + 0.014 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.5));
  const louverBlade = markNamedPart(makeMesh('ac_louver_blade', bladeGeo, matShell));
  louverBlade.position.set(0, 0.016 * S, 0.022 * S);
  louverBlade.rotation.x = 0.22;
  louverOffset.add(louverBlade);
  bladeGeo.dispose();

  const innerLip = makeMesh('ac_louver_inner_lip', makeRoundedBox(L.outletW - 0.01 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.6), matTrim);
  innerLip.position.set(0, 0.032 * S, 0.026 * S);
  louverOffset.add(innerLip);

  const knuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.024 * S, 8);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`ac_louver_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matDark);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.outletW * 0.5 - 0.008 * S), 0.004 * S, 0.008 * S);
    louverOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 8. Optional Side Refrigerant & Condensate Pipe Conduit (Structure Knob)
  let conduitGroup = null;
  if (hasPipeConduit) {
    conduitGroup = K.makeGroup('ac_pipe_conduit_group');
    const exitX = -L.unitW * 0.5;
    const exitY = -L.unitH * 0.24;
    const exitZ = L.mountPlateD + 0.044 * S;

    const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.066 * S, 0.012 * S, 2, 2.5));
    const elbow = markNamedPart(makeMesh('ac_pipe_elbow', elbowGeo, matConduit));
    elbow.position.set(exitX - 0.028 * S, exitY, exitZ);
    conduitGroup.add(elbow);
    elbowGeo.dispose();

    const trunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.24 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const trunk = markNamedPart(makeMesh('ac_pipe_trunking', trunkGeo, matConduit));
    trunk.position.set(exitX - 0.042 * S, exitY - 0.135 * S, exitZ - 0.004 * S);
    conduitGroup.add(trunk);
    trunkGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.046 * S, 0.014 * S],
      [0.036 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const wallFlange = markNamedPart(makeMesh('ac_pipe_wall_flange', flangeGeo, matTrim));
    wallFlange.rotation.x = Math.PI * 0.5;
    wallFlange.position.set(exitX - 0.042 * S, exitY - 0.245 * S, L.mountPlateD * 0.35);
    conduitGroup.add(wallFlange);
    flangeGeo.dispose();

    const drainGeo = makeTaperedTube([
      [exitX + 0.010 * S, exitY - 0.012 * S, exitZ + 0.006 * S],
      [exitX - 0.042 * S, exitY - 0.045 * S, exitZ + 0.004 * S],
      [exitX - 0.042 * S, exitY - 0.245 * S, L.mountPlateD + 0.018 * S]
    ], L.rPipe * 0.52, 12, 8);
    const drainHose = makeMesh('ac_drain_hose', drainGeo, matDark);
    conduitGroup.add(drainHose);
    drainGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
    for (const [nIdx, ny] of [[1, exitY + 0.010 * S], [2, exitY - 0.016 * S]]) {
      const nut = makeMesh(`ac_copper_union_nut_${nIdx}`, nutGeo, matCopper);
      nut.rotation.z = Math.PI * 0.5;
      nut.position.set(exitX - 0.008 * S, ny, exitZ + 0.016 * S);
      conduitGroup.add(nut);
    }
    nutGeo.dispose();

    animGroup.add(conduitGroup);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0.035 * S, L.mountPlateD + L.chassisD * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.unitH * 0.5, L.mountPlateD + L.chassisD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('airflow_fx', louverOffset, [0, 0.012 * S, 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('pipe_port', animGroup, [-L.unitW * 0.5, -L.unitH * 0.24, L.mountPlateD + 0.044 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_ac_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (conduitGroup) {
    addAutoCollider(conduitGroup, {
      name: 'col_ac_conduit',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}