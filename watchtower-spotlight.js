// Asset: watchtower_spotlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated Industrial Watchtower Searchlight (360° Yaw Yoke + Pitch Drum + Night Core)
// Rig: static_diorama + zeroed turret_yaw_pivot -> lamp_pitch_pivot -> core_pivot

export const meta = {
  id: 'watchtower_spotlight',
  name: 'Watchtower Spotlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'rotary_aim', 'customizable_colorway'],
  sceneTags: ['watchtower', 'spotlight', 'searchlight', 'lamp', 'security', 'industrial', 'fortress'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front lens center of the searchlight drum for volumetric light cone or beam VFX',
    top_stack: 'Upper housing mounting rail for beacon strobes, sensors, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortress_olive',
      options: ['fortress_olive', 'harbor_brass', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.75,
      max: 1.65,
      step: 0.10
    },
    hasGlareHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseGuard: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fortress Watchtower Searchlight',
      values: { colorway: 'fortress_olive', accentColor: '', pedestalHeight: 1.15, hasGlareHood: true, hasBaseGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Deck Beacon',
      values: { colorway: 'harbor_brass', accentColor: '', pedestalHeight: 0.75, hasGlareHood: false, hasBaseGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Industrial Perimeter Light',
      values: { colorway: 'hazard_yellow', accentColor: '', pedestalHeight: 1.55, hasGlareHood: true, hasBaseGuard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Patrol Active Beam',
      values: { colorway: 'fortress_olive', accentColor: '#FFE8A3', pedestalHeight: 1.25, hasGlareHood: true, hasBaseGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Face Brass Pier Spotlight',
      values: { colorway: 'harbor_brass', accentColor: '#00E5FF', pedestalHeight: 1.05, hasGlareHood: false, hasBaseGuard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'perimeter_warning_siren',
    'watchtower_guard_railing',
    'industrial_floodlight_mast',
    'armored_power_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortress_olive', 'harbor_brass', 'hazard_yellow'], 'fortress_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.65, 1.15);
  const hasGlareHood = options.hasGlareHood !== undefined ? Boolean(options.hasGlareHood) : true;
  const hasBaseGuard = options.hasBaseGuard !== undefined ? Boolean(options.hasBaseGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, pedestalHeight, hasGlareHood, hasBaseGuard, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fortress_olive: { housing: '#4A5748', iron: '#343B44', brass: '#D4A24C', base: '#636A73', rubber: '#262A30', glow: '#FFE29A' },
    harbor_brass:   { housing: '#3B5166', iron: '#2F3640', brass: '#E0AE52', base: '#6D747D', rubber: '#282522', glow: '#FFAD42' },
    hazard_yellow:  { housing: '#D49A2A', iron: '#323740', brass: '#B8C4D0', base: '#596068', rubber: '#22262B', glow: '#FFF3C4' }
  };
  const pal = PALETTES[colorway] || PALETTES.fortress_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    baseW: 0.72 * S,
    baseH: 0.16 * S,
    baseD: 0.72 * S,
    colH: pedestalHeight * S,
    rColBot: 0.17 * S,
    rColTop: 0.125 * S,
    slewH: 0.08 * S,
    slewY: (0.16 + pedestalHeight) * S,
    yokeHalfW: 0.34 * S,
    yokeArmW: 0.064 * S,
    yokeArmD: 0.092 * S,
    trunnionH: 0.42 * S,
    rDrum: 0.265 * S,
    drumHalfL: 0.24 * S,
    drumFrontZ: 0.24 * S,
    rLens: 0.232 * S,
    rWheel: 0.078 * S,
    hasGlareHood,
    hasBaseGuard
  });

  const matBase = makeMat('mat_spot_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_spot_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_spot_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_spot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_spot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_spot_reflector', 'metal_hardware', {
    color: '#DCE4EE', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_spot_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_spot_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 2.15 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_spot_status', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.14, metalness: 0.10,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortress_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spot_housing) matByName.mat_spot_housing.color.set(p.housing);
    if (matByName.mat_spot_iron) matByName.mat_spot_iron.color.set(p.iron);
    if (matByName.mat_spot_brass) matByName.mat_spot_brass.color.set(p.brass);
    if (matByName.mat_spot_base) matByName.mat_spot_base.color.set(p.base);
    if (matByName.mat_spot_rubber) matByName.mat_spot_rubber.color.set(p.rubber);
    if (matByName.mat_spot_core) {
      matByName.mat_spot_core.color.set(gHex);
      setDayEmissive(matByName.mat_spot_core, gHex, 0.32);
      setNightEmissive(matByName.mat_spot_core, gHex, 2.15);
    }
    if (matByName.mat_spot_status) {
      setDayEmissive(matByName.mat_spot_status, '#FF3B4E', 0.22);
      setNightEmissive(matByName.mat_spot_status, '#FF3B4E', 1.55);
    }
  });

  // --- Primary Base Plinth & Anchored Pedestal ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.55, 0.94));
  const plinthMesh = markNamedPart(makeMesh('spot_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.044 * S, L.baseD * 0.72, 0.016 * S, 1, 2.6));
  const flangePlate = markNamedPart(makeMesh('spot_base_flange', flangePlateGeo, matIron));
  flangePlate.position.set(0, L.baseH + 0.016 * S, 0);
  animGroup.add(flangePlate);
  flangePlateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`spot_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.39), L.baseH - 0.004 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.18, 0],
    [L.rColBot * 1.18, 0.06 * S],
    [L.rColBot, 0.11 * S],
    [L.rColBot * 0.88, L.colH * 0.36],
    [L.rColTop * 1.08, L.colH * 0.40],
    [L.rColTop * 1.08, L.colH * 0.45],
    [L.rColTop, L.colH * 0.48],
    [L.rColTop, L.colH - 0.06 * S],
    [L.rColTop * 1.24, L.colH - 0.03 * S],
    [L.rColTop * 1.24, L.colH],
    [0, L.colH]
  ], 16);
  const colMesh = markNamedPart(makeMesh('spot_pedestal_column', colGeo, matHousing));
  colMesh.position.set(0, L.baseH, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const gussetShape = [[0, 0], [0.14 * S, 0], [0.14 * S, 0.03 * S], [0.03 * S, 0.18 * S], [0, 0.18 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetShape, 0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const gusset = makeMesh(`spot_column_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(Math.cos(ang) * (L.rColBot * 0.88), L.baseH + 0.03 * S, Math.sin(ang) * (L.rColBot * 0.88));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // --- Asymmetric Junction Control Box & Coiled Power Conduit (Strictly Below Slew Ring) ---
  const jboxY = L.baseH + Math.min(L.colH * 0.44, L.colH - 0.28 * S);
  const jboxW = 0.20 * S;
  const jboxH = 0.24 * S;
  const jboxD = 0.15 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(jboxW, jboxH, jboxD, 0.022 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }));
  const jboxMesh = markNamedPart(makeMesh('spot_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(L.rColTop + jboxW * 0.42, jboxY, 0.02 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_spot_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0); ctx2d.lineTo(x - 10, 38); ctx2d.lineTo(x - 28, 38);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HV-400V', w * 0.5, 110, w - 32);
    ctx2d.fillStyle = '#FFAD42';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TOWER 04', w * 0.5, 165, w - 32);
  }, { width: 256, height: 224, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('spot_jbox_stencil', jboxMesh, matHazardDecal, [jboxW * 0.72, jboxH * 0.52], {
    face: '+z', offsetUV: [0, -0.028 * S], insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const dialBezelGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.038 * S, 0.028 * S], [0, 0.028 * S]], 14);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('spot_volt_gauge_bezel', dialBezelGeo, matBrass);
  dialBezel.position.set(L.rColTop + jboxW * 0.42, jboxY + jboxH * 0.28, 0.02 * S + jboxD * 0.5 - 0.012 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matVoltDial = makeCanvasDecal('mat_spot_volt_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.55); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.1 });
  mountSurfaceDecal('spot_volt_dial_face', dialBezel, matVoltDial, [0.068 * S, 0.068 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const cablePts = [
    [L.rColTop + jboxW * 0.42, jboxY + jboxH * 0.46, 0.02 * S],
    [L.rColTop + 0.14 * S, jboxY + jboxH * 0.78, -0.04 * S],
    [L.rColTop + 0.06 * S, L.slewY - 0.10 * S, -0.07 * S],
    [0.04 * S, L.slewY - 0.03 * S, -0.04 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.018 * S, 14, 8, { capEnds: true });
  animGroup.add(makeMesh('spot_power_conduit', cableGeo, matRubber));
  cableGeo.dispose();

  if (L.hasBaseGuard) {
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.26 * S, 0.020 * S, 1, 2.6));
    const battMesh = markNamedPart(makeMesh('spot_battery_pack', battGeo, matHousing));
    battMesh.position.set(-L.rColBot - 0.09 * S, L.baseH + 0.092 * S, -0.06 * S);
    animGroup.add(battMesh);
    battGeo.dispose();

    const battCableGeo = makeTaperedTube([
      [-L.rColBot - 0.02 * S, L.baseH + 0.16 * S, -0.06 * S],
      [-L.rColBot * 0.92, L.baseH + 0.22 * S, -0.04 * S],
      [-L.rColBot * 0.78, L.baseH + 0.18 * S, -0.02 * S]
    ], 0.015 * S, 10, 8, { capEnds: true });
    animGroup.add(makeMesh('spot_battery_cable', battCableGeo, matRubber));
    battCableGeo.dispose();

    const railPts = [
      [-L.baseW * 0.44, L.baseH + 0.01 * S, L.baseD * 0.34],
      [-L.baseW * 0.44, L.baseH + 0.28 * S, L.baseD * 0.34],
      [-L.baseW * 0.34, L.baseH + 0.30 * S, L.baseD * 0.42],
      [L.baseW * 0.34, L.baseH + 0.30 * S, L.baseD * 0.42],
      [L.baseW * 0.44, L.baseH + 0.28 * S, L.baseD * 0.34],
      [L.baseW * 0.44, L.baseH + 0.01 * S, L.baseD * 0.34]
    ];
    const railGeo = makeTaperedTube(railPts, 0.018 * S, 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('spot_base_bump_bar', railGeo, matBrass)));
    railGeo.dispose();
  }

  // --- Articulated 360° Yaw Turret & U-Yoke Cradle ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const yawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, 0, 0] });

  const slewGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rColTop * 1.28, -0.015 * S],
    [L.rColTop * 1.32, 0.02 * S],
    [L.rColTop * 1.22, 0.045 * S],
    [L.rColTop * 1.30, L.slewH],
    [0, L.slewH]
  ], 16);
  yawOffset.add(markNamedPart(makeMesh('spot_slew_bearing', slewGeo, matBrass)));
  slewGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + L.yokeArmW, 0.082 * S, 0.14 * S, 0.022 * S, 2, 2.5));
  const yokeBar = markNamedPart(makeMesh('spot_yoke_crossbar', yokeBarGeo, matIron));
  yokeBar.position.set(0, L.slewH + 0.032 * S, 0);
  yawOffset.add(yokeBar);
  yokeBarGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, L.trunnionH - L.slewH + 0.04 * S, L.yokeArmD, 0.018 * S, 2, 2.5, 0.86));
  const hubGeo = makeLatheProfile([[0, -0.04 * S], [0.056 * S, -0.04 * S], [0.056 * S, 0.04 * S], [0, 0.04 * S]], 12);
  hubGeo.rotateZ(Math.PI * 0.5);
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.015 * S, 8, 16);
  wheelRimGeo.rotateY(Math.PI * 0.5);
  const wheelSpokeGeo = makeRoundedBox(0.016 * S, L.rWheel * 1.85, 0.018 * S, 0.005 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`spot_yoke_arm_${tag}`, armGeo, matIron));
    arm.position.set(sgn * L.yokeHalfW, L.slewH + (L.trunnionH - L.slewH) * 0.5 + 0.01 * S, 0);
    yawOffset.add(arm);

    const hub = makeMesh(`spot_trunnion_hub_${tag}`, hubGeo, matBrass);
    hub.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.42), L.trunnionH, 0);
    yawOffset.add(hub);

    const wheelRim = makeMesh(`spot_lock_wheel_${tag}`, wheelRimGeo, matBrass);
    wheelRim.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.85), L.trunnionH, 0);
    yawOffset.add(wheelRim);

    const spA = makeMesh(`spot_wheel_spoke_${tag}_1`, wheelSpokeGeo, matIron);
    spA.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.85), L.trunnionH, 0);
    const spB = makeMesh(`spot_wheel_spoke_${tag}_2`, wheelSpokeGeo, matIron);
    spB.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.85), L.trunnionH, 0);
    spB.rotation.x = Math.PI * 0.5;
    yawOffset.add(spA, spB);
  }
  armGeo.dispose(); hubGeo.dispose(); wheelRimGeo.dispose(); wheelSpokeGeo.dispose();

  // --- Articulated Pitch Searchlight Drum ---
  const lampPitchPivot = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', yawOffset, [0, L.trunnionH, 0], {
    role: 'lamp_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] }
  }));
  const pitchOffset = makeOffsetGroup(lampPitchPivot, 'lamp_pitch_offset', { rot: [-0.14, 0, 0] });

  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfL - 0.04 * S],
    [0.14 * S, -L.drumHalfL - 0.03 * S],
    [0.22 * S, -L.drumHalfL + 0.02 * S],
    [L.rDrum, -L.drumHalfL + 0.09 * S],
    [L.rDrum, L.drumHalfL - 0.05 * S],
    [L.rDrum + 0.028 * S, L.drumHalfL - 0.02 * S],
    [L.rDrum + 0.028 * S, L.drumHalfL],
    [L.rDrum - 0.022 * S, L.drumHalfL],
    [L.rDrum - 0.022 * S, 0.035 * S],
    [0, 0.035 * S]
  ], 20);
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('spot_searchlight_drum', drumGeo, matHousing));
  pitchOffset.add(drumMesh);
  drumGeo.dispose();

  const trunnionAxleGeo = makeLatheProfile([[0, -L.yokeHalfW], [0.036 * S, -L.yokeHalfW], [0.036 * S, L.yokeHalfW], [0, L.yokeHalfW]], 10);
  trunnionAxleGeo.rotateZ(Math.PI * 0.5);
  pitchOffset.add(makeMesh('spot_trunnion_axle', trunnionAxleGeo, matIron));
  trunnionAxleGeo.dispose();

  const bezelRingGeo = new THREE.TorusGeometry(L.rDrum + 0.008 * S, 0.022 * S, 8, 22);
  const bezelRing = markNamedPart(makeMesh('spot_front_bezel_ring', bezelRingGeo, matBrass));
  bezelRing.position.set(0, 0, L.drumFrontZ);
  pitchOffset.add(bezelRing);
  bezelRingGeo.dispose();

  // Parabolic Mirror Reflector (Watertight Thin Shell)
  const reflectorGeo = makeLatheProfile([
    [0, 0.048 * S],
    [L.rLens, 0.194 * S],
    [L.rLens, 0.204 * S],
    [L.rLens * 0.72, 0.132 * S],
    [L.rLens * 0.36, 0.078 * S],
    [0, 0.058 * S]
  ], 18);
  reflectorGeo.rotateX(Math.PI * 0.5);
  pitchOffset.add(markNamedPart(makeMesh('spot_parabolic_reflector', reflectorGeo, matReflector)));
  reflectorGeo.dispose();

  // Energy Core Bulb (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchOffset, [0, 0, 0.105 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const bulbBaseGeo = makeLatheProfile([[0, -0.045 * S], [0.038 * S, -0.045 * S], [0.034 * S, 0.01 * S], [0, 0.01 * S]], 10);
  bulbBaseGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('spot_bulb_socket', bulbBaseGeo, matIron));
  bulbBaseGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.062 * S, 12, 10);
  bulbGeo.scale(1.0, 1.0, 1.28);
  const bulbMesh = markNamedPart(makeMesh('spot_arc_bulb_core', bulbGeo, matCore, false));
  bulbMesh.position.set(0, 0, 0.032 * S);
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentRingGeo = new THREE.TorusGeometry(0.088 * S, 0.012 * S, 8, 16);
  const filamentRing = makeMesh('spot_filament_ring', filamentRingGeo, matCore, false);
  filamentRing.position.set(0, 0, 0.038 * S);
  corePivot.add(filamentRing);
  filamentRingGeo.dispose();

  // Protective Fresnel Glass Lens & Wire Guard Cage
  const lensGeo = makeLatheProfile([
    [L.rLens, 0],
    [L.rLens * 0.80, 0.022 * S],
    [L.rLens * 0.45, 0.038 * S],
    [0, 0.044 * S]
  ], 18);
  lensGeo.rotateX(Math.PI * 0.5);
  const lensMesh = markNamedPart(makeMesh('spot_fresnel_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, L.drumFrontZ - 0.024 * S);
  pitchOffset.add(lensMesh);
  lensGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rLens * 0.56, 0.008 * S, 6, 16);
  const cageRing = makeMesh('spot_lens_guard_ring', cageRingGeo, matIron);
  cageRing.position.set(0, 0, L.drumFrontZ + 0.026 * S);
  pitchOffset.add(cageRing);
  cageRingGeo.dispose();

  makeStrutBetween('spot_lens_guard_h', [-L.rDrum, 0, L.drumFrontZ + 0.026 * S], [L.rDrum, 0, L.drumFrontZ + 0.026 * S], 0.009 * S, matIron, { parent: pitchOffset });
  makeStrutBetween('spot_lens_guard_v', [0, -L.rDrum, L.drumFrontZ + 0.026 * S], [0, L.rDrum, L.drumFrontZ + 0.026 * S], 0.009 * S, matIron, { parent: pitchOffset });

  // Back-3/4 Polish: Radial Cooling Fins, Twin Grab Handles & Status Beacon
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.22 * S, 0.006 * S, 1, 2.6));
  for (let f = 0; f < 6; f++) {
    const ang = (f * Math.PI * 2) / 6;
    const fin = makeMesh(`spot_cooling_fin_${f + 1}`, finGeo, matIron);
    fin.position.set(Math.sin(ang) * (L.rDrum - 0.015 * S), Math.cos(ang) * (L.rDrum - 0.015 * S), -0.09 * S);
    fin.rotation.z = -ang;
    pitchOffset.add(fin);
  }
  finGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gripGeo = makeTaperedTube([
      [sgn * 0.12 * S, 0.08 * S, -L.drumHalfL],
      [sgn * 0.14 * S, 0.08 * S, -L.drumHalfL - 0.10 * S],
      [sgn * 0.14 * S, -0.08 * S, -L.drumHalfL - 0.10 * S],
      [sgn * 0.12 * S, -0.08 * S, -L.drumHalfL]
    ], 0.014 * S, 12, 8, { capEnds: true });
    pitchOffset.add(makeMesh(`spot_rear_handle_${tag}`, gripGeo, matRubber));
    gripGeo.dispose();
  }

  const ledHousingGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const ledHousing = makeMesh('spot_status_housing', ledHousingGeo, matIron);
  ledHousing.position.set(0, L.rDrum - 0.01 * S, -0.14 * S);
  const ledDome = makeMesh('spot_status_led', new THREE.SphereGeometry(0.022 * S, 10, 8), matStatus, false);
  ledDome.position.set(0, L.rDrum + 0.022 * S, -0.14 * S);
  pitchOffset.add(ledHousing, ledDome);
  ledHousingGeo.dispose();

  // Optional Glare Hood, Barn Doors & Optical Sight Tube
  if (L.hasGlareHood) {
    const hoodGeo = makeLatheProfile([
      [L.rDrum + 0.014 * S, 0],
      [L.rDrum + 0.034 * S, 0.14 * S],
      [L.rDrum + 0.022 * S, 0.14 * S],
      [L.rDrum + 0.002 * S, 0]
    ], 20);
    hoodGeo.rotateX(Math.PI * 0.5);
    const hoodMesh = markNamedPart(makeMesh('spot_glare_hood', hoodGeo, matHousing));
    hoodMesh.position.set(0, 0, L.drumFrontZ - 0.01 * S);
    pitchOffset.add(hoodMesh);
    hoodGeo.dispose();

    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.6));
    const flapConfigs = [
      ['top', 0, L.rDrum + 0.055 * S, -0.28, 0],
      ['bot', 0, -(L.rDrum + 0.055 * S), 0.28, 0],
      ['l', L.rDrum + 0.055 * S, 0, 0, 0.28],
      ['r', -(L.rDrum + 0.055 * S), 0, 0, -0.28]
    ];
    for (const [fTag, fx, fy, rx, ry] of flapConfigs) {
      const flap = makeMesh(`spot_barn_door_${fTag}`, flapGeo, matIron);
      flap.position.set(fx, fy, L.drumFrontZ + 0.14 * S);
      if (fTag === 'l' || fTag === 'r') {
        flap.rotation.z = Math.PI * 0.5;
        flap.rotation.y = ry;
      } else {
        flap.rotation.x = rx;
      }
      pitchOffset.add(flap);
    }
    flapGeo.dispose();

    const sightGeo = makeLatheProfile([
      [0, -0.14 * S], [0.026 * S, -0.14 * S], [0.026 * S, 0.14 * S],
      [0.034 * S, 0.15 * S], [0.034 * S, 0.17 * S], [0, 0.17 * S]
    ], 12);
    sightGeo.rotateX(Math.PI * 0.5);
    const sightTube = markNamedPart(makeMesh('spot_aiming_sight', sightGeo, matBrass));
    sightTube.position.set(0.11 * S, L.rDrum + 0.055 * S, 0.02 * S);
    pitchOffset.add(sightTube);
    sightGeo.dispose();

    makeStrutBetween('spot_sight_mount_f', [0.09 * S, L.rDrum - 0.01 * S, 0.08 * S], [0.11 * S, L.rDrum + 0.045 * S, 0.08 * S], 0.012 * S, matIron, { parent: pitchOffset });
    makeStrutBetween('spot_sight_mount_b', [0.09 * S, L.rDrum - 0.01 * S, -0.06 * S], [0.11 * S, L.rDrum + 0.045 * S, -0.06 * S], 0.012 * S, matIron, { parent: pitchOffset });
  }

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('vfx_emitter', pitchOffset, [0, 0, L.drumFrontZ + (L.hasGlareHood ? 0.16 : 0.04) * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', pitchOffset, [0, L.rDrum + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, colMesh, jboxMesh], {
    name: 'col_spotlight_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pitchOffset, {
    name: 'col_spotlight_drum',
    type: 'box',
    parentNode: pitchOffset,
    layer: 'mechanism'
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