// Asset: portable_fan_heater | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Compact vinyl-chibi portable fan heater with spinning 5-blade rotor, glowing ceramic coils,
// dual rotary thermostat dials, foldable carry handle, rear intake filter, and oscillating turntable base.

export const meta = {
  id: 'portable_fan_heater',
  name: 'Portable Fan Heater',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'toggleable_heat', 'rotary_fan', 'customizable_colorway'],
  sceneTags: ['heater', 'fan', 'appliance', 'retro_tech', 'interior', 'portable', 'warm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of heater housing for placing small props or status icons',
    vfx_exhaust: 'Front air outlet center for warm heat-shimmer or airflow VFX',
    port_a: 'Rear power-cord strain-relief port for attaching external cable runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_cream',
      options: ['retro_cream', 'alpine_mint', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.27,
      min: 0.21,
      max: 0.36,
      step: 0.01
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOscillatingBase: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Cream Swivel Heater',
      values: { colorway: 'retro_cream', accentColor: '', bodyWidth: 0.27, hasCarryHandle: true, hasOscillatingBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Desk Heater',
      values: { colorway: 'alpine_mint', accentColor: '', bodyWidth: 0.21, hasCarryHandle: false, hasOscillatingBase: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Slate Workshop Heater',
      values: { colorway: 'industrial_slate', accentColor: '', bodyWidth: 0.36, hasCarryHandle: true, hasOscillatingBase: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Glowing Night Heating Mode',
      values: { colorway: 'retro_cream', accentColor: '#FF6A1A', bodyWidth: 0.28, hasCarryHandle: true, hasOscillatingBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Fixed-Foot Mint Heater',
      values: { colorway: 'alpine_mint', accentColor: '#FF9E2C', bodyWidth: 0.32, hasCarryHandle: true, hasOscillatingBase: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_desk_fan',
    'vintage_air_purifier',
    'analog_room_thermostat',
    'surge_protector_power_strip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_cream', 'alpine_mint', 'industrial_slate'], 'retro_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.21, 0.36, 0.27);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasOscillatingBase = options.hasOscillatingBase !== undefined ? Boolean(options.hasOscillatingBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarryHandle, hasOscillatingBase, nightMode, scale: scaleVal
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
    retro_cream: {
      body: '#EFE6D5',
      trim: '#363C45',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      blade: '#4A525E',
      coil: '#FF6A1A',
      led: '#FF3B30',
      switchCap: '#D94336',
      panelBg: '#272C33'
    },
    alpine_mint: {
      body: '#88BFA8',
      trim: '#2D383A',
      steel: '#C4D0D8',
      brass: '#DCA952',
      blade: '#3B4D50',
      coil: '#FF7824',
      led: '#FF9E2C',
      switchCap: '#E86A33',
      panelBg: '#212B2D'
    },
    industrial_slate: {
      body: '#525C68',
      trim: '#252A30',
      steel: '#AEB8C2',
      brass: '#C9953E',
      blade: '#343B44',
      coil: '#FF5A1F',
      led: '#00E5FF',
      switchCap: '#E09F2D',
      panelBg: '#1D2228'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_cream;
  const coilHex = resolveHex(accentColor, pal.coil);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.165 * S;
  const footH = hasOscillatingBase ? 0.010 * S : 0.022 * S;
  const baseH = hasOscillatingBase ? 0.038 * S : footH;
  const neckH = hasOscillatingBase ? 0.012 * S : 0.0;
  const bodyBaseY = baseH + neckH;
  const rBase = Math.max(bodyW * 0.46, bodyD * 0.66);

  const outletW = bodyW * 0.78;
  const outletH = bodyH * 0.50;
  const outletFrameD = 0.048 * S;
  const outletRecessD = 0.028 * S;
  const outletBorder = 0.014 * S;
  const outletCenterY = bodyH * 0.37;
  const outletFrameZ = bodyD * 0.5 + 0.012 * S;
  const outletRecessFloorZ = outletFrameZ + outletFrameD * 0.5 - outletRecessD;
  const rRotor = Math.min(outletW - outletBorder * 2.4, outletH - outletBorder * 2.4) * 0.44;

  const consoleW = bodyW * 0.76;
  const consoleH = bodyH * 0.24;
  const consoleFrameD = 0.030 * S;
  const consoleRecessD = 0.010 * S;
  const consoleBorder = 0.010 * S;
  const consoleCenterY = bodyH * 0.79;
  const consoleFrameZ = bodyD * 0.5 + 0.004 * S;
  const consoleRecessFloorZ = consoleFrameZ + consoleFrameD * 0.5 - consoleRecessD;
  const dialSpanX = consoleW * 0.29;
  const rDial = Math.min(consoleH * 0.27, consoleW * 0.11);

  const rearW = bodyW * 0.76;
  const rearH = bodyH * 0.52;
  const rearFrameD = 0.034 * S;
  const rearRecessD = 0.014 * S;
  const rearBorder = 0.013 * S;
  const rearCenterY = bodyH * 0.54;
  const rearFrameZ = -(bodyD * 0.5 + 0.006 * S);
  const rearRecessFloorZ = rearFrameZ - rearFrameD * 0.5 + rearRecessD;

  const handleSpanX = bodyW * 0.33;
  const handleRiseH = 0.068 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, baseH, neckH, bodyBaseY, rBase,
    outletW, outletH, outletFrameD, outletRecessD, outletBorder,
    outletCenterY, outletFrameZ, outletRecessFloorZ, rRotor,
    consoleW, consoleH, consoleFrameD, consoleRecessD, consoleBorder,
    consoleCenterY, consoleFrameZ, consoleRecessFloorZ, dialSpanX, rDial,
    rearW, rearH, rearFrameD, rearRecessD, rearBorder,
    rearCenterY, rearFrameZ, rearRecessFloorZ,
    handleSpanX, handleRiseH, smoothness
  });

  const matBody = makeMat('mat_heater_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.16, clearcoatRoughness: 0.34,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matTrim = makeMat('mat_heater_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matSteel = makeMat('mat_heater_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_heater_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_heater_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.54, metalness: 0.14
  });
  const matSwitch = makeMat('mat_heater_switch', 'cloth_accent', {
    color: pal.switchCap, roughness: 0.36, metalness: 0.06
  });
  const matCoil = makeMat('mat_heater_coil', 'emissive_core', {
    color: coilHex, roughness: 0.34, metalness: 0.28,
    emissive: coilHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: coilHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coilHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_heater_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_heater_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_cream;
    const cHex = rHex(applied.accentColor, p.coil);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_heater_body) matByName.mat_heater_body.color.set(p.body);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_steel) matByName.mat_heater_steel.color.set(p.steel);
    if (matByName.mat_heater_brass) matByName.mat_heater_brass.color.set(p.brass);
    if (matByName.mat_heater_blade) matByName.mat_heater_blade.color.set(p.blade);
    if (matByName.mat_heater_switch) matByName.mat_heater_switch.color.set(p.switchCap);
    if (matByName.mat_heater_coil) {
      matByName.mat_heater_coil.color.set(cHex);
      setDayEmissive(matByName.mat_heater_coil, cHex, 0.22);
      setNightEmissive(matByName.mat_heater_coil, cHex, 1.85);
    }
    if (matByName.mat_heater_led) {
      matByName.mat_heater_led.color.set(lHex);
      setDayEmissive(matByName.mat_heater_led, lHex, 0.35);
      setNightEmissive(matByName.mat_heater_led, lHex, 1.65);
    }
  });

  // 1. Base & Oscillation Turntable
  let bodyHost = animGroup;
  let bodyY0 = L.bodyBaseY;

  if (hasOscillatingBase) {
    const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`heater_base_foot_${fi + 1}`, footGeo, matTrim);
      foot.position.set(Math.cos(ang) * L.rBase * 0.72, (L.footH + 0.004 * S) * 0.5, Math.sin(ang) * L.rBase * 0.72);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plinthGeo = makeLatheProfile([
      [0, L.footH - 0.002 * S],
      [L.rBase * 0.96, L.footH - 0.002 * S],
      [L.rBase, L.footH + 0.006 * S],
      [L.rBase * 0.98, L.baseH - 0.008 * S],
      [L.rBase * 0.90, L.baseH],
      [L.rBase * 0.62, L.baseH],
      [0, L.baseH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('heater_turntable_base', plinthGeo, matTrim));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.baseH - 0.004 * S],
      [L.rBase * 0.68, L.baseH - 0.004 * S],
      [L.rBase * 0.68, L.baseH + L.neckH + 0.008 * S],
      [0, L.baseH + L.neckH + 0.008 * S]
    ], 24));
    const ringMesh = makeMesh('heater_swivel_collar', ringGeo, matSteel);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const cordBootGeo = makeTaperedTube(
      [[0, L.baseH * 0.55, -L.rBase * 0.88], [0, L.baseH * 0.52, -L.rBase - 0.026 * S], [0.018 * S, L.baseH * 0.42, -L.rBase - 0.052 * S]],
      [0.011 * S, 0.008 * S, 0.006 * S], 10, 8, { capEnds: true }
    );
    const cordBoot = makeMesh('heater_cord_boot', cordBootGeo, matTrim);
    animGroup.add(cordBoot);
    cordBootGeo.dispose();

    bodyHost = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.bodyBaseY, 0], {
      role: 'oscillate_yaw',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-45, 45] }
    }));
    bodyY0 = 0;
  } else {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.010 * S, L.bodyD * 0.84, 0.008 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const skid = makeMesh(`heater_skid_foot_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
      skid.position.set(sx * (L.bodyW * 0.34), (L.footH + 0.010 * S) * 0.5, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();
  }

  // 2. Main Sculpted Heater Housing
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, L.smoothness, 0.94);
  const bodyMesh = markNamedPart(makeMesh('heater_body', bodyGeo, matBody));
  bodyMesh.position.set(0, bodyY0 + L.bodyH * 0.5, 0);
  bodyHost.add(bodyMesh);
  bodyGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.72, 0.022 * S, 0.005 * S, 1, 2.4));
  const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`heater_side_rib_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.bodyW * 0.49), bodyY0 + L.bodyH * 0.50, 0);
    bodyHost.add(sideTrim);

    for (const sy of [0.22, 0.78]) {
      const screw = makeMesh(`heater_side_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0.5 ? 't' : 'b'}`, screwGeo, matSteel);
      screw.position.set(sx * (L.bodyW * 0.492), bodyY0 + L.bodyH * sy, 0);
      bodyHost.add(screw);
    }
  }
  sideTrimGeo.dispose();
  screwGeo.dispose();

  // Top decorative heat-vent ridge
  const topVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  const topVent = makeMesh('heater_top_vent_strip', topVentGeo, matTrim);
  topVent.position.set(0, bodyY0 + L.bodyH + 0.002 * S, -0.022 * S);
  bodyHost.add(topVent);
  topVentGeo.dispose();

  // 3. Front Recessed Outlet Bay, Spinning Rotor, Coils & Safety Grille
  const outletGeo = makeRecessedPanel(L.outletW, L.outletH, L.outletFrameD, L.outletBorder, L.outletRecessD, 0.008 * S, { face: '+z' });
  const outletFrame = markNamedPart(makeMesh('heater_outlet_frame', outletGeo, matTrim));
  outletFrame.position.set(0, bodyY0 + L.outletCenterY, L.outletFrameZ);
  bodyHost.add(outletFrame);
  outletGeo.dispose();

  const innerW = L.outletW - L.outletBorder * 2.1;
  const innerH = L.outletH - L.outletBorder * 2.1;

  const reflectorGeo = makeRoundedBox(innerW * 0.96, innerH * 0.94, 0.005 * S, 0.002 * S, 1, 2.2);
  const reflector = makeMesh('heater_inner_reflector', reflectorGeo, matBrass);
  reflector.position.set(0, bodyY0 + L.outletCenterY, L.outletRecessFloorZ + 0.0025 * S);
  bodyHost.add(reflector);
  reflectorGeo.dispose();

  // Spinning Fan Rotor Pivot (Zeroed Rest Pose, local Z spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', bodyHost, [0, bodyY0 + L.outletCenterY, L.outletRecessFloorZ + 0.009 * S], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rRotor * 0.30, -0.005 * S],
    [L.rRotor * 0.28, 0.003 * S],
    [L.rRotor * 0.14, 0.007 * S],
    [0, 0.008 * S]
  ], 16);
  const hubMesh = makeMesh('heater_rotor_hub', hubGeo, matSteel);
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLen = L.rRotor * 0.84;
  const bladeW = L.rRotor * 0.40;
  const bladeGeo = makeRoundedBox(bladeW, bladeLen, 0.0035 * S, 0.0015 * S, 1, 2.2, 1.18);
  const bladeCount = 5;
  for (let bi = 0; bi < bladeCount; bi++) {
    const bAng = (bi / bladeCount) * Math.PI * 2;
    const bGroup = new THREE.Group();
    bGroup.name = `heater_rotor_blade_arm_${bi + 1}`;
    bGroup.rotation.z = bAng;
    const blade = makeMesh(`heater_rotor_blade_${bi + 1}`, bladeGeo, matBlade);
    blade.position.set(0, L.rRotor * 0.16 + bladeLen * 0.5, 0);
    blade.rotation.y = 0.42;
    bGroup.add(blade);
    rotorPivot.add(bGroup);
  }
  bladeGeo.dispose();

  // Ceramic Insulator Posts & Glowing Heating Coils
  const coilZ = L.outletRecessFloorZ + 0.017 * S;
  const postGeo = makeRoundedBox(0.010 * S, innerH * 0.86, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const post = makeMesh(`heater_coil_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
    post.position.set(sx * (innerW * 0.44), bodyY0 + L.outletCenterY, coilZ - 0.002 * S);
    bodyHost.add(post);
  }
  postGeo.dispose();

  const coilRows = [-0.28, 0, 0.28];
  for (let ci = 0; ci < coilRows.length; ci++) {
    const cy = bodyY0 + L.outletCenterY + coilRows[ci] * innerH;
    const pts = [];
    const segs = 12;
    for (let si = 0; si <= segs; si++) {
      const t = si / segs;
      const x = (-0.44 + 0.88 * t) * innerW;
      const waveY = (si === 0 || si === segs) ? 0 : Math.sin(t * Math.PI * 6) * 0.0045 * S;
      pts.push([x, cy + waveY, coilZ]);
    }
    const coilGeo = makeTaperedTube(pts, 0.0030 * S, 20, 6, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`heater_coil_${ci + 1}`, coilGeo, matCoil, false));
    bodyHost.add(coilMesh);
    coilGeo.dispose();
  }

  // Front Protective Safety Grille (Vertical Tie-Rods + Horizontal Steel Louvers)
  const tieZ = L.outletRecessFloorZ + 0.0225 * S;
  const louverZ = L.outletRecessFloorZ + 0.0275 * S;
  for (const [ti, tx] of [[-0.24, 'l'], [0.24, 'r']].entries()) {
    const tieX = tx[0] * innerW;
    makeStrutBetween(
      `heater_grille_tie_${tx[1]}`,
      [tieX, bodyY0 + L.outletCenterY - innerH * 0.50, tieZ],
      [tieX, bodyY0 + L.outletCenterY + innerH * 0.50, tieZ],
      0.0024 * S, matSteel, { embed: 0.006 * S, radialSeg: 6, parent: bodyHost }
    );
    void ti;
  }

  const louverCount = 6;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.012 * S, 0.0055 * S, 0.0045 * S, 0.0018 * S, 1, 2.2));
  for (let li = 0; li < louverCount; li++) {
    const frac = (li / (louverCount - 1)) - 0.5;
    const louver = makeMesh(`heater_grille_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, bodyY0 + L.outletCenterY + frac * innerH * 0.80, louverZ);
    louver.rotation.x = 0.16;
    bodyHost.add(louver);
  }
  louverGeo.dispose();

  // 4. Upper Front Control Console, 512px Faceplate Decal, Dual Rotary Dials & Power LED
  const consoleGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleFrameD, L.consoleBorder, L.consoleRecessD, 0.006 * S, { face: '+z' });
  const consoleFrame = markNamedPart(makeMesh('heater_control_console', consoleGeo, matTrim));
  consoleFrame.position.set(0, bodyY0 + L.consoleCenterY, L.consoleFrameZ);
  bodyHost.add(consoleFrame);
  consoleGeo.dispose();

  const plateW = L.consoleW - L.consoleBorder * 2.1;
  const plateH = L.consoleH - L.consoleBorder * 2.1;
  const plateGeo = makeRoundedBox(plateW, plateH, 0.004 * S, 0.0015 * S, 1, 2.0);
  const plateMesh = makeMesh('heater_console_plate', plateGeo, matTrim);
  plateMesh.position.set(0, bodyY0 + L.consoleCenterY, L.consoleRecessFloorZ + 0.002 * S);
  bodyHost.add(plateMesh);
  plateGeo.dispose();

  const matFaceplateDecal = makeCanvasDecal('mat_heater_faceplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7784';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const drawDialTicks = (cx, cy, r, labels) => {
      ctx2d.strokeStyle = '#D8E0E8';
      ctx2d.lineWidth = 3;
      for (let i = 0; i < 7; i++) {
        const a = (-135 + i * 45) * Math.PI / 180 - Math.PI / 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * (r * 0.78), cy + Math.sin(a) * (r * 0.78));
        ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#E6EDF3';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(labels[0], cx, cy - r - 6, 110);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(labels[1], cx, cy + r + 16, 110);
    };
    drawDialTicks(w * 0.20, h * 0.52, h * 0.30, ['MODE', 'OFF · I · II']);
    drawDialTicks(w * 0.80, h * 0.52, h * 0.30, ['THERMO', '15° — 30°C']);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THERMO-V1', w * 0.50, h * 0.30, w * 0.34);
    ctx2d.fillStyle = '#AAB4C0';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('PWR / HEAT', w * 0.50, h * 0.82, w * 0.34);
  }, { width: 512, height: 160, roughness: 0.44, metalness: 0.12, transparent: false });

  mountSurfaceDecal('heater_console_decal', plateMesh, matFaceplateDecal, [plateW * 0.96, plateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: bodyHost
  });

  // Left & Right Rotary Control Dials
  const dialSpecs = [
    { name: 'dial_mode_pivot', x: -L.dialSpanX, role: 'mode_dial' },
    { name: 'dial_temp_pivot', x: L.dialSpanX, role: 'thermostat_dial' }
  ];
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 0.96, 0.015 * S],
    [L.rDial * 0.80, 0.020 * S],
    [0, 0.020 * S]
  ], 18));
  const dialPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, L.rDial * 1.15, 0.006 * S, 0.0015 * S, 1, 2.0));

  for (const ds of dialSpecs) {
    const dPivot = markNamedPart(mountPivotAtLocal(ds.name, bodyHost, [ds.x, bodyY0 + L.consoleCenterY, L.consoleRecessFloorZ + 0.004 * S], {
      role: ds.role,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-135, 135] }
    }));
    const dKnob = makeMesh(`${ds.name}_knob`, dialGeo, matSteel);
    dKnob.rotation.x = Math.PI * 0.5;
    dPivot.add(dKnob);
    const dPtr = makeMesh(`${ds.name}_pointer`, dialPointerGeo, matBrass);
    dPtr.position.set(0, L.rDial * 0.25, 0.020 * S);
    dPivot.add(dPtr);
  }
  dialGeo.dispose();
  dialPointerGeo.dispose();

  // Center Power LED Jewel + Protective Glass Dome + Asymmetric Rocker Switch
  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.006 * S],
    [0.007 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const ledBezel = makeMesh('heater_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, bodyY0 + L.consoleCenterY, L.consoleRecessFloorZ + 0.004 * S);
  bodyHost.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.0062 * S, 10, 8);
  const ledCore = markNamedPart(makeMesh('heater_power_led', ledCoreGeo, matLed, false));
  ledCore.position.set(0, bodyY0 + L.consoleCenterY, L.consoleRecessFloorZ + 0.010 * S);
  bodyHost.add(ledCore);
  ledCoreGeo.dispose();

  const ledGlassGeo = new THREE.SphereGeometry(0.0084 * S, 10, 8);
  const ledGlass = makeMesh('heater_led_lens', ledGlassGeo, matGlass, false);
  ledGlass.position.set(0, bodyY0 + L.consoleCenterY, L.consoleRecessFloorZ + 0.010 * S);
  bodyHost.add(ledGlass);
  ledGlassGeo.dispose();

  const ecoSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.013 * S, 0.014 * S, 0.003 * S, 1, 2.2));
  const ecoSwitch = makeMesh('heater_eco_rocker', ecoSwitchGeo, matSwitch);
  ecoSwitch.position.set(L.bodyW * 0.34, bodyY0 + L.bodyH * 0.94, L.bodyD * 0.18);
  ecoSwitch.rotation.x = -0.18;
  bodyHost.add(ecoSwitch);
  ecoSwitchGeo.dispose();

  // 5. Optional Hinged Top Carry Handle
  if (hasCarryHandle) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`heater_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
      brk.position.set(sx * L.handleSpanX, bodyY0 + L.bodyH + 0.006 * S, 0.012 * S);
      bodyHost.add(brk);
    }
    bracketGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', bodyHost, [0, bodyY0 + L.bodyH + 0.014 * S, 0.012 * S], {
      role: 'carry_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 25] }
    }));

    const bailGeo = makeTaperedTube([
      [-L.handleSpanX, 0, 0],
      [-L.handleSpanX, L.handleRiseH * 0.72, 0],
      [-L.handleSpanX * 0.76, L.handleRiseH, 0],
      [L.handleSpanX * 0.76, L.handleRiseH, 0],
      [L.handleSpanX, L.handleRiseH * 0.72, 0],
      [L.handleSpanX, 0, 0]
    ], 0.0065 * S, 24, 10, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh('heater_handle_bail', bailGeo, matSteel));
    handlePivot.add(bailMesh);
    bailGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 1.12, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.4));
    const gripMesh = makeMesh('heater_handle_grip', gripGeo, matTrim);
    gripMesh.position.set(0, L.handleRiseH, 0);
    handlePivot.add(gripMesh);
    gripGeo.dispose();
  }

  // 6. Rear Air Intake Bay, Honeycomb Filter Decal, Spec Label & Cord Cleats (Back-3/4 Polish)
  const rearGeo = makeRecessedPanel(L.rearW, L.rearH, L.rearFrameD, L.rearBorder, L.rearRecessD, 0.007 * S, { face: '-z' });
  const rearFrame = markNamedPart(makeMesh('heater_rear_intake', rearGeo, matTrim));
  rearFrame.position.set(0, bodyY0 + L.rearCenterY, L.rearFrameZ);
  bodyHost.add(rearFrame);
  rearGeo.dispose();

  const rearInnerW = L.rearW - L.rearBorder * 2.1;
  const rearInnerH = L.rearH - L.rearBorder * 2.1;
  const filterPlateGeo = makeRoundedBox(rearInnerW, rearInnerH, 0.004 * S, 0.0015 * S, 1, 2.0);
  const filterPlate = makeMesh('heater_rear_filter_plate', filterPlateGeo, matTrim);
  filterPlate.position.set(0, bodyY0 + L.rearCenterY, L.rearRecessFloorZ - 0.002 * S);
  bodyHost.add(filterPlate);
  filterPlateGeo.dispose();

  const matFilterDecal = makeCanvasDecal('mat_heater_filter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#404854';
    ctx2d.lineWidth = 3;
    for (let y = 12; y < h; y += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(8, y);
      ctx2d.lineTo(w - 8, y);
      ctx2d.stroke();
    }
    for (let x = 14; x < w; x += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 8);
      ctx2d.lineTo(x, h - 8);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.12, transparent: false });

  mountSurfaceDecal('heater_rear_filter_decal', filterPlate, matFilterDecal, [rearInnerW * 0.96, rearInnerH * 0.96], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: bodyHost
  });

  const rearLouverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearInnerW + 0.008 * S, 0.005 * S, 0.004 * S, 0.0015 * S, 1, 2.2));
  for (let ri = 0; ri < 5; ri++) {
    const frac = (ri / 4) - 0.5;
    const rl = makeMesh(`heater_rear_louver_${ri + 1}`, rearLouverGeo, matTrim);
    rl.position.set(0, bodyY0 + L.rearCenterY + frac * rearInnerH * 0.76, L.rearFrameZ - L.rearFrameD * 0.5 + 0.002 * S);
    bodyHost.add(rl);
  }
  rearLouverGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1B2026';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL TH-1500', w * 0.5, 38, w - 24);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz 1500W', w * 0.5, 68, w - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('DO NOT COVER', w * 0.5, 102, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });

  mountSurfaceDecal('heater_rear_spec_plate', bodyMesh, matSpecDecal, [L.bodyW * 0.42, 0.044 * S], {
    face: '-z',
    offsetUV: [0, -L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: bodyHost
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.2));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`heater_cord_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matTrim);
    cleat.position.set(sx * (L.bodyW * 0.34), bodyY0 + L.bodyH * 0.16, -(L.bodyD * 0.5 + 0.006 * S));
    bodyHost.add(cleat);
  }
  cleatGeo.dispose();

  // 7. Standard Sockets & Colliders
  const topStackY = hasCarryHandle ? (bodyY0 + L.bodyH + L.handleRiseH + 0.024 * S) : (bodyY0 + L.bodyH + 0.008 * S);
  addSocket('top_stack', bodyHost, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', bodyHost, [0, bodyY0 + L.outletCenterY, L.outletFrameZ + L.outletFrameD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, hasOscillatingBase ? L.baseH * 0.52 : L.bodyBaseY + 0.04 * S, -(hasOscillatingBase ? L.rBase + 0.026 * S : L.bodyD * 0.5 + 0.012 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_heater_body',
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