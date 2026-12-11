// Asset: rocket_fairing_half | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Payload fairing clamshell half on heavy aerospace servicing cradle with rotary purge valve & recovery transponder

export const meta = {
  id: 'rocket_fairing_half',
  name: 'Rocket Fairing Half',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'space_hardware', 'customizable_colorway'],
  sceneTags: ['rocket', 'fairing', 'space', 'aerospace', 'launch', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Aft nitrogen purge umbilical port on servicing manifold',
    port_b: 'Side avionics coolant port on servicing manifold',
    interior_socket: 'Center payload bay cavity mount for satellite hardware or diagnostic crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'reentry_charred', 'deep_space_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fairingLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.8,
      max: 3.8,
      step: 0.2
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasRecoveryBay: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Fairing',
      values: { colorway: 'orbital_white', accentColor: '', fairingLength: 3.2, ribCount: 4, hasRecoveryBay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Reentry Shell',
      values: { colorway: 'reentry_charred', accentColor: '', fairingLength: 2.8, ribCount: 3, hasRecoveryBay: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deep-Space Fairing',
      values: { colorway: 'deep_space_navy', accentColor: '', fairingLength: 3.8, ribCount: 5, hasRecoveryBay: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Pad Servicing',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', fairingLength: 3.4, ribCount: 4, hasRecoveryBay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Recovered Bare Hull',
      values: { colorway: 'reentry_charred', accentColor: '#FF9E2C', fairingLength: 3.6, ribCount: 5, hasRecoveryBay: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_booster_stage',
    'launch_gantry_crane',
    'satellite_payload_bus',
    'orbital_fuel_tank_skid'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeCogPoints, makeBeveledExtrude, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'reentry_charred', 'deep_space_navy'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fairingLength = clamp(options.fairingLength, 2.8, 3.8, 3.2);
  const ribCount = clampInt(options.ribCount, 3, 5, 4);
  const hasRecoveryBay = options.hasRecoveryBay !== undefined ? Boolean(options.hasRecoveryBay) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, fairingLength, ribCount, hasRecoveryBay, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white:   { shell: '#EDF1F6', alloy: '#B8C4D0', steel: '#3A4350', foam: '#4A4E58', foil: '#D9A648', rubber: '#262A30', glow: '#00E5FF', stripe: '#D94B3D' },
    reentry_charred: { shell: '#C4C2BC', alloy: '#9BA5B0', steel: '#353942', foam: '#3E3A36', foil: '#C8923C', rubber: '#222428', glow: '#FF9E2C', stripe: '#E07A2E' },
    deep_space_navy: { shell: '#3B4D6B', alloy: '#C6D2DE', steel: '#2A313D', foam: '#343B48', foil: '#E2B450', rubber: '#1F232A', glow: '#3FB950', stripe: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shellLen = fairingLength * S;
  const halfLen = shellLen * 0.5;
  const rOuter = 0.78 * S;
  const rInner = 0.67 * S;
  const skidH = 0.16 * S;
  const shellAxisY = 1.06 * S;
  const skidHalfW = rOuter + 0.22 * S;
  const rearSaddleZ = -halfLen + 0.16 * shellLen;
  const frontSaddleZ = -halfLen + 0.44 * shellLen;
  const noseBolsterZ = halfLen * 0.46;
  const consoleX = rOuter + 0.28 * S;
  const consoleZ = -0.26 * S;
  const mastX = -rOuter - 0.20 * S;
  const mastZ = -halfLen + 0.22 * S;
  const rGear = 0.13 * S;
  const rDial = 0.082 * S;
  const rRotor = 0.15 * S;

  const L = strictLayout({
    S, shellLen, halfLen, rOuter, rInner, skidH, shellAxisY, skidHalfW,
    rearSaddleZ, frontSaddleZ, noseBolsterZ, consoleX, consoleZ, mastX, mastZ,
    rGear, rDial, rRotor, ribCount, hasRecoveryBay
  });

  const evalOgiveScale = (t) => {
    if (t <= 0.48) return 1.0;
    const u = (t - 0.48) / 0.52;
    return Math.max(0.11, Math.pow(Math.cos(u * Math.PI * 0.48), 0.72));
  };

  const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.08,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matAlloy = makeMat('mat_fairing_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cradle_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matFoam = makeMat('mat_fairing_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFoil = makeMat('mat_foil_gold', 'metal_hardware', {
    color: pal.foil, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGear = makeMat('mat_purge_gear', 'metal_hardware', {
    color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matRotor = makeMat('mat_transponder_rotor', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlow = makeMat('mat_fairing_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
    if (matByName.mat_fairing_alloy) matByName.mat_fairing_alloy.color.set(p.alloy);
    if (matByName.mat_cradle_steel) matByName.mat_cradle_steel.color.set(p.steel);
    if (matByName.mat_fairing_foam) matByName.mat_fairing_foam.color.set(p.foam);
    if (matByName.mat_foil_gold) matByName.mat_foil_gold.color.set(p.foil);
    if (matByName.mat_purge_gear) matByName.mat_purge_gear.color.set(p.foil);
    if (matByName.mat_transponder_rotor) matByName.mat_transponder_rotor.color.set(p.alloy);
    if (matByName.mat_fairing_beacon) {
      matByName.mat_fairing_beacon.color.set(g);
      setDayEmissive(matByName.mat_fairing_beacon, g, 0.28);
      setNightEmissive(matByName.mat_fairing_beacon, g, 1.6);
    }
  });

  // 1. Primary Hero Silhouette: Double-Walled Composite Ogive Fairing Half-Shell
  const cShellProfile = [];
  const arcSteps = 12;
  for (let i = 0; i <= arcSteps; i++) {
    const ang = -Math.PI + (i / arcSteps) * Math.PI;
    cShellProfile.push([Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter]);
  }
  for (let i = 0; i <= arcSteps; i++) {
    const ang = -(i / arcSteps) * Math.PI;
    cShellProfile.push([Math.cos(ang) * L.rInner, Math.sin(ang) * L.rInner]);
  }

  const shellPath = [];
  const shellStations = [];
  const stationCount = 14;
  for (let i = 0; i <= stationCount; i++) {
    const t = i / stationCount;
    const z = -L.halfLen + t * L.shellLen;
    const rf = evalOgiveScale(t);
    shellPath.push([0, L.shellAxisY, z]);
    shellStations.push({ t, profile: cShellProfile, scaleX: rf, scaleY: rf });
  }
  const fairingGeo = makeLoftSurface(shellPath, shellStations, {
    tubularSeg: 28,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const fairingMesh = markNamedPart(makeMesh('fairing_outer_shell', fairingGeo, matShell));
  animGroup.add(fairingMesh);
  fairingGeo.dispose();

  // Aft Adapter Bulkhead Flange Ring
  const flangeProfile = [];
  for (let i = 0; i <= 10; i++) {
    const ang = -Math.PI + (i / 10) * Math.PI;
    flangeProfile.push([Math.cos(ang) * (L.rOuter + 0.045 * S), Math.sin(ang) * (L.rOuter + 0.045 * S)]);
  }
  for (let i = 0; i <= 10; i++) {
    const ang = -(i / 10) * Math.PI;
    flangeProfile.push([Math.cos(ang) * (L.rInner - 0.03 * S), Math.sin(ang) * (L.rInner - 0.03 * S)]);
  }
  const aftFlangeGeo = makeLoftSurface(
    [[0, L.shellAxisY, -L.halfLen - 0.055 * S], [0, L.shellAxisY, -L.halfLen + 0.035 * S]],
    [{ t: 0, profile: flangeProfile, scale: 1 }, { t: 1, profile: flangeProfile, scale: 1 }],
    { tubularSeg: 3, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  animGroup.add(markNamedPart(makeMesh('fairing_aft_flange', aftFlangeGeo, matSteel)));
  aftFlangeGeo.dispose();

  // Titanium Nose Tip Half-Cap
  const tipRf = evalOgiveScale(1.0);
  const rNoseTip = L.rOuter * tipRf * 1.06;
  const noseCapGeo = makeLatheProfile([
    [0, -0.05 * S],
    [rNoseTip, -0.05 * S],
    [rNoseTip * 0.96, 0.04 * S],
    [rNoseTip * 0.72, 0.13 * S],
    [rNoseTip * 0.34, 0.19 * S],
    [0, 0.21 * S]
  ], 14);
  noseCapGeo.rotateX(Math.PI * 0.5);
  const noseCap = markNamedPart(makeMesh('fairing_nose_cap', noseCapGeo, matSteel));
  noseCap.position.set(0, L.shellAxisY - rNoseTip * 0.42, L.halfLen - 0.02 * S);
  animGroup.add(noseCap);
  noseCapGeo.dispose();

  // 2. Interior Aerospace Structure: Isogrid Ribs, Stringers & Acoustic Foam Panels
  const barrelEndZ = -L.halfLen + 0.46 * L.shellLen;
  for (let ri = 0; ri < L.ribCount; ri++) {
    const frac = (ri + 0.65) / (L.ribCount + 0.3);
    const rz = -L.halfLen + 0.10 * L.shellLen + frac * (barrelEndZ - (-L.halfLen + 0.10 * L.shellLen) + 0.24 * L.shellLen);
    const tPos = clamp((rz + L.halfLen) / L.shellLen, 0.06, 0.76, 0.3);
    const rf = evalOgiveScale(tPos);
    const rArc = L.rInner * rf - 0.012 * S;
    const ribPts = [];
    for (let k = 0; k <= 10; k++) {
      const ang = -Math.PI + 0.06 + (k / 10) * (Math.PI - 0.12);
      ribPts.push([Math.cos(ang) * rArc, L.shellAxisY + Math.sin(ang) * rArc, rz]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.028 * S, 14, 6, { profile: 'rect', aspect: 0.75 });
    animGroup.add(makeMesh(`fairing_isogrid_rib_${ri + 1}`, ribGeo, matAlloy));
    ribGeo.dispose();
  }

  for (const [si, ang] of [[1, -Math.PI * 0.5], [2, -Math.PI * 0.28], [3, -Math.PI * 0.72]]) {
    const strPts = [];
    for (let k = 0; k <= 8; k++) {
      const t = 0.04 + (k / 8) * 0.70;
      const rf = evalOgiveScale(t);
      const rStr = L.rInner * rf - 0.014 * S;
      strPts.push([Math.cos(ang) * rStr, L.shellAxisY + Math.sin(ang) * rStr, -L.halfLen + t * L.shellLen]);
    }
    const strGeo = makeTaperedTube(strPts, 0.022 * S, 12, 6, { profile: 'rect', aspect: 0.65 });
    animGroup.add(makeMesh(`fairing_inner_stringer_${si}`, strGeo, matAlloy));
    strGeo.dispose();
  }

  // Acoustic Damping Blanket Mats (recessed cleanly along inner cylinder wall)
  const foamProfile = [];
  for (let i = 0; i <= 8; i++) {
    const ang = -Math.PI * 0.84 + (i / 8) * (Math.PI * 0.68);
    foamProfile.push([Math.cos(ang) * (L.rInner + 0.005 * S), Math.sin(ang) * (L.rInner + 0.005 * S)]);
  }
  for (let i = 0; i <= 8; i++) {
    const ang = -Math.PI * 0.16 - (i / 8) * (Math.PI * 0.68);
    foamProfile.push([Math.cos(ang) * (L.rInner - 0.026 * S), Math.sin(ang) * (L.rInner - 0.026 * S)]);
  }
  const foamSegs = [
    [-L.halfLen + 0.14 * L.shellLen, -L.halfLen + 0.28 * L.shellLen],
    [-L.halfLen + 0.31 * L.shellLen, -L.halfLen + 0.45 * L.shellLen]
  ];
  foamSegs.forEach(([z0, z1], idx) => {
    const fGeo = makeLoftSurface(
      [[0, L.shellAxisY, z0], [0, L.shellAxisY, z1]],
      [{ t: 0, profile: foamProfile, scale: 1 }, { t: 1, profile: foamProfile, scale: 1 }],
      { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    animGroup.add(makeMesh(`fairing_acoustic_mat_${idx + 1}`, fGeo, matFoam));
    fGeo.dispose();
  });

  // Longitudinal Clamshell Separation Latch Rails & Pneumatic Latches
  const railMidR = (L.rOuter + L.rInner) * 0.5;
  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const latchPinGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.055 * S], [0, 0.055 * S]], 8);
  const railLen = L.shellLen * 0.52;
  const railCenterZ = -L.halfLen + railLen * 0.5 + 0.02 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, railLen, 0.012 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`fairing_latch_rail_${sideTag}`, railGeo, matAlloy));
    rail.position.set(sgn * railMidR, L.shellAxisY + 0.018 * S, railCenterZ);
    animGroup.add(rail);

    for (let li = 0; li < 3; li++) {
      const lz = -L.halfLen + (0.14 + li * 0.17) * L.shellLen;
      const housing = makeMesh(`fairing_latch_block_${sideTag}_${li + 1}`, latchHousingGeo, matSteel);
      housing.position.set(sgn * (L.rOuter - 0.02 * S), L.shellAxisY + 0.042 * S, lz);
      animGroup.add(housing);

      const pin = makeMesh(`fairing_latch_pin_${sideTag}_${li + 1}`, latchPinGeo, matFoil);
      pin.position.set(sgn * railMidR, L.shellAxisY + 0.042 * S, lz);
      animGroup.add(pin);
    }

    // Cold-Gas Nitrogen Attitude Thruster Pods on Aft Flanks
    const pod = makeMesh(`fairing_thruster_pod_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.28 * S, 0.018 * S, 1, 2.5)), matSteel);
    pod.position.set(sgn * (L.rOuter + 0.015 * S), L.shellAxisY - 0.18 * S, -L.halfLen + 0.34 * S);
    animGroup.add(pod);

    const nozGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.03 * S], [0.034 * S, 0.095 * S], [0.026 * S, 0.095 * S], [0, 0.035 * S]], 10);
    const nozUp = makeMesh(`fairing_thruster_nozzle_${sideTag}`, nozGeo, matAlloy);
    nozUp.rotation.z = -sgn * Math.PI * 0.35;
    nozUp.position.set(sgn * (L.rOuter + 0.055 * S), L.shellAxisY - 0.12 * S, -L.halfLen + 0.34 * S);
    animGroup.add(nozUp);
    nozGeo.dispose();
  }
  railGeo.dispose(); latchHousingGeo.dispose(); latchPinGeo.dispose();

  // Optional Structure Knob: Forward Recovery Parafoil & Avionics Bay
  if (L.hasRecoveryBay) {
    const bayZ = L.halfLen * 0.24;
    const bayRf = evalOgiveScale((bayZ + L.halfLen) / L.shellLen);
    const bayFloorY = L.shellAxisY - L.rInner * bayRf + 0.14 * S;

    const paraPack = markNamedPart(makeMesh('fairing_parafoil_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.56 * S, 0.035 * S, 2, 2.4)), matFoil));
    paraPack.position.set(0, bayFloorY + 0.09 * S, bayZ);
    animGroup.add(paraPack);

    const strapGeo = makeRoundedBox(0.48 * S, 0.235 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const [si, szOff] of [[1, -0.14 * S], [2, 0.14 * S]]) {
      const strap = makeMesh(`fairing_parafoil_strap_${si}`, strapGeo, matSteel);
      strap.position.set(0, bayFloorY + 0.09 * S, bayZ + szOff);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const avBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.24 * S, 0.016 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const avBox = makeMesh(`fairing_avionics_box_${sgn > 0 ? 'l' : 'r'}`, avBoxGeo, matSteel);
      avBox.position.set(sgn * 0.34 * S, bayFloorY + 0.13 * S, bayZ - 0.32 * S);
      animGroup.add(avBox);
    }
    avBoxGeo.dispose();

    const avLed = makeMesh('fairing_avionics_led', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
    avLed.position.set(0, bayFloorY + 0.21 * S, bayZ + 0.26 * S);
    animGroup.add(avLed);

    const drogueHatch = makeMesh('fairing_drogue_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.05 * S, 0.28 * S, 0.012 * S, 1, 2.6)), matAlloy);
    drogueHatch.position.set(0, bayFloorY + 0.21 * S, bayZ - 0.02 * S);
    animGroup.add(drogueHatch);
  }

  // 3. Heavy Aerospace Servicing Skid Base & Padded U-Saddle Cradles
  const skidLen = L.shellLen * 0.86;
  const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, skidLen, 0.016 * S, 1, 2.6));
  const jackPadGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const skidRail = markNamedPart(makeMesh(`cradle_skid_rail_${sideTag}`, railBeamGeo, matSteel));
    skidRail.position.set(sgn * (L.skidHalfW - 0.10 * S), 0.10 * S, -0.06 * S);
    animGroup.add(skidRail);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`cradle_jack_pad_${sideTag}_${sz > 0 ? 'f' : 'b'}`, jackPadGeo, matRubber);
      pad.position.set(sgn * (L.skidHalfW - 0.10 * S), 0.0225 * S, -0.06 * S + sz * (skidLen * 0.44));
      animGroup.add(pad);
    }
  }
  railBeamGeo.dispose(); jackPadGeo.dispose();

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidHalfW * 2 - 0.08 * S, 0.10 * S, 0.16 * S, 0.014 * S, 1, 2.6));
  const crossPositions = [L.rearSaddleZ, L.frontSaddleZ, L.noseBolsterZ];
  crossPositions.forEach((cz, idx) => {
    const cross = makeMesh(`cradle_cross_beam_${idx + 1}`, crossGeo, matSteel);
    cross.position.set(0, 0.10 * S, cz);
    animGroup.add(cross);
  });
  crossGeo.dispose();

  // Front Hazard Stencil Beam
  const frontBumper = markNamedPart(makeMesh('cradle_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.skidHalfW * 1.92, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.6)), matSteel));
  frontBumper.position.set(0, 0.10 * S, -0.06 * S + skidLen * 0.5 - 0.05 * S);
  animGroup.add(frontBumper);

  // Sculpted U-Saddle Cradles (hugging the cylindrical barrel at exact rOuter)
  const buildSaddlePts = (rFit, cradleBaseY) => {
    const pts = [];
    const halfW = rFit + 0.15 * S;
    pts.push([-halfW, cradleBaseY]);
    pts.push([halfW, cradleBaseY]);
    pts.push([halfW, L.shellAxisY - rFit * 0.34]);
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const ang = -Math.PI * 0.18 - (i / steps) * (Math.PI * 0.64);
      pts.push([Math.cos(ang) * (rFit + 0.012 * S), L.shellAxisY + Math.sin(ang) * (rFit + 0.012 * S)]);
    }
    pts.push([-halfW, L.shellAxisY - rFit * 0.34]);
    return pts;
  };

  const mainSaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildSaddlePts(L.rOuter, 0.14 * S), 0.16 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [sTag, sz] of [['rear', L.rearSaddleZ], ['front', L.frontSaddleZ]]) {
    const saddle = markNamedPart(makeMesh(`cradle_saddle_${sTag}`, mainSaddleGeo, matSteel));
    saddle.position.set(0, 0, sz);
    animGroup.add(saddle);

    const padPts = [];
    for (let k = 0; k <= 8; k++) {
      const ang = -Math.PI * 0.80 + (k / 8) * (Math.PI * 0.60);
      padPts.push([Math.cos(ang) * (L.rOuter + 0.010 * S), L.shellAxisY + Math.sin(ang) * (L.rOuter + 0.010 * S), sz]);
    }
    const rubGeo = makeTaperedTube(padPts, 0.032 * S, 10, 6, { profile: 'rect', aspect: 2.8 });
    animGroup.add(makeMesh(`cradle_rubber_pad_${sTag}`, rubGeo, matRubber));
    rubGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `cradle_brace_${sTag}_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.rOuter + 0.06 * S), 0.13 * S, sz + (sTag === 'rear' ? 0.32 * S : -0.32 * S)],
        [sgn * (L.rOuter + 0.06 * S), 0.56 * S, sz],
        0.026 * S, matAlloy, { embed: 0.025 * S, parent: animGroup }
      );
    }
  }
  mainSaddleGeo.dispose();

  // Forward Ogive Support Bolster (matched analytically to evalOgiveScale at noseBolsterZ)
  const noseRf = evalOgiveScale((L.noseBolsterZ + L.halfLen) / L.shellLen);
  const noseBolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildSaddlePts(L.rOuter * noseRf, 0.14 * S), 0.14 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
  const noseBolster = markNamedPart(makeMesh('cradle_nose_bolster', noseBolsterGeo, matSteel));
  noseBolster.position.set(0, 0, L.noseBolsterZ);
  animGroup.add(noseBolster);
  noseBolsterGeo.dispose();

  // 4. Asymmetric Side Servicing Manifold + Rotary Purge Gear (gear_pivot)
  const consoleDeck = makeMesh('purge_console_deck', makeRoundedBox(0.38 * S, 0.09 * S, 0.54 * S, 0.014 * S, 1, 2.6), matSteel);
  consoleDeck.position.set(L.consoleX, 0.10 * S, L.consoleZ);
  animGroup.add(consoleDeck);

  const consoleHousing = markNamedPart(makeMesh('purge_console_housing', makeRecessedPanel(0.34 * S, 0.56 * S, 0.42 * S, 0.036 * S, 0.045 * S, 0.014 * S, { face: '+z' }), matSteel));
  consoleHousing.position.set(L.consoleX, 0.14 * S + 0.28 * S, L.consoleZ);
  animGroup.add(consoleHousing);

  // Circular Pressure Gauge Bezel & Dial (clipCircle + shape: 'circle')
  const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.038 * S], [L.rDial * 0.92, 0.044 * S], [0, 0.044 * S]], 16);
  dialGeo.rotateX(Math.PI * 0.5);
  const dialMesh = markNamedPart(makeMesh('purge_pressure_bezel', dialGeo, matAlloy));
  dialMesh.position.set(L.consoleX, 0.56 * S, L.consoleZ + 0.195 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_purge_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.75); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.78, Math.PI * 2.15); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N2 PSI', w * 0.5, h * 0.74, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
  mountSurfaceDecal('purge_pressure_gauge', dialMesh, matGaugeDecal, [L.rDial * 1.66, L.rDial * 1.66], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Rotary Purge Valve Gear (gear_pivot — centered at [0,0,0], radial_z AO)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.consoleX, 0.31 * S, L.consoleZ + 0.245 * S], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('purge_valve_gear', cogGeo, matGear)));
  cogGeo.dispose();
  const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.042 * S, -0.045 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('purge_gear_hub', gearHubGeo, matSteel));
  gearHubGeo.dispose();

  // Pipe Flanges on Manifold (port_a & port_b)
  const pipeFlangeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.068 * S, 0.03 * S], [0.068 * S, 0.11 * S], [0, 0.11 * S]], 12);
  const portA = makeMesh('purge_port_a_flange', pipeFlangeGeo, matAlloy);
  portA.rotation.x = -Math.PI * 0.5;
  portA.position.set(L.consoleX, 0.42 * S, L.consoleZ - 0.20 * S);
  const portB = makeMesh('purge_port_b_flange', pipeFlangeGeo, matAlloy);
  portB.rotation.z = -Math.PI * 0.5;
  portB.position.set(L.consoleX + 0.16 * S, 0.42 * S, L.consoleZ);
  animGroup.add(portA, portB);
  pipeFlangeGeo.dispose();

  // 5. Rear Telemetry & Recovery Beacon Mast (rotor_pivot — centered at [0,0,0], radial_y AO)
  const mastBase = makeMesh('beacon_mast_base', makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.016 * S, 1, 2.6), matSteel);
  mastBase.position.set(L.mastX, 0.12 * S, L.mastZ);
  animGroup.add(mastBase);

  const mastTopY = L.shellAxisY + 0.36 * S;
  const mastPoleGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, mastTopY - 0.16 * S], [0.056 * S, mastTopY - 0.12 * S], [0, mastTopY - 0.12 * S]], 10);
  const mastPole = markNamedPart(makeMesh('beacon_mast_pole', mastPoleGeo, matAlloy));
  mastPole.position.set(L.mastX, 0.16 * S, L.mastZ);
  animGroup.add(mastPole);
  mastPoleGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.mastX, mastTopY + 0.06 * S, L.mastZ], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorBar = makeMesh('transponder_rotor_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 2, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.6)), matRotor);
  const rotorCapL = makeMesh('transponder_dish_l', makeRoundedBox(0.036 * S, 0.075 * S, 0.09 * S, 0.008 * S, 1, 2.5), matFoil);
  rotorCapL.position.set(L.rRotor - 0.01 * S, 0.01 * S, 0);
  const rotorCapR = makeMesh('transponder_dish_r', makeRoundedBox(0.036 * S, 0.075 * S, 0.09 * S, 0.008 * S, 1, 2.5), matFoil);
  rotorCapR.position.set(-L.rRotor + 0.01 * S, 0.01 * S, 0);
  const rotorHub = makeMesh('transponder_strobe_dome', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
  rotorHub.position.set(0, 0.045 * S, 0);
  rotorPivot.add(rotorBar, rotorCapL, rotorCapR, rotorHub);

  // 6. High-Resolution Mission Livery & Hazard Stencil Decals
  const matLiveryDecal = makeCanvasDecal('mat_fairing_livery_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, 18, w, 46);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(24, 86, w - 48, 118);
    ctx2d.strokeStyle = '#E6ECF2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(32, 94, w - 64, 102);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORBITAL-09', w * 0.5, 148, w - 96);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FAIRING HALF // A-1', w * 0.5, 184, w - 96);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  const decalZCenter = (L.rearSaddleZ + L.frontSaddleZ) * 0.5;
  for (const [sideFace, dName] of [['+x', 'fairing_livery_l'], ['-x', 'fairing_livery_r']]) {
    mountSurfaceDecal(dName, fairingMesh, matLiveryDecal, [0.68 * S, 0.34 * S], {
      face: sideFace,
      offsetUV: [sideFace === '+x' ? -decalZCenter : decalZCenter, 0.08 * S],
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const matHazardDecal = makeCanvasDecal('mat_cradle_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2128';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(w * 0.24, 14, w * 0.52, h - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: PRESSURIZED', w * 0.5, h * 0.64, w * 0.48);
  }, { width: 512, height: 96, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('cradle_hazard_plaque', frontBumper, matHazardDecal, [0.92 * S, 0.092 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Sockets & Colliders
  addSocket('port_a', animGroup, [L.consoleX, 0.42 * S, L.consoleZ - 0.31 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.consoleX + 0.27 * S, 0.42 * S, L.consoleZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.shellAxisY - L.rInner * 0.62, -0.35 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([fairingMesh, noseCap], {
    name: 'col_fairing_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([frontBumper, consoleHousing, mastPole], {
    name: 'col_cradle_skid',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}