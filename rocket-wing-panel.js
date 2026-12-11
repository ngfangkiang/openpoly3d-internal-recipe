// Asset: rocket_wing_panel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Swept aerospace delta rocket wing panel with rotary RCS gyro-fan, hinged elevon + hydraulic piston, thermal tiles & optional wingtip thruster pod.

export const meta = {
  id: 'rocket_wing_panel',
  name: 'Rocket Wing Panel',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_module', 'customizable_colorway'],
  sceneTags: ['rocket', 'wing', 'panel', 'space', 'aerospace', 'scifi', 'fin', 'thruster'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left root manifold cryo-fuel quick-disconnect pipe port',
    port_b: 'Right root manifold cryo-fuel quick-disconnect pipe port',
    thruster_fx: 'Exhaust nozzle anchor for RCS thruster plume VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_ceramic', 'stealth_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.68,
      step: 0.06
    },
    tileRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasThrusterPod: {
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
      label: 'Orbital Shuttle Wing',
      values: { colorway: 'orbital_white', accentColor: '', wingSpan: 1.38, tileRows: 3, hasThrusterPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Booster Fin',
      values: { colorway: 'stealth_titanium', accentColor: '', wingSpan: 1.10, tileRows: 2, hasThrusterPod: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Mars Lander Wing',
      values: { colorway: 'mars_ceramic', accentColor: '', wingSpan: 1.68, tileRows: 5, hasThrusterPod: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Launch Wing',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', wingSpan: 1.44, tileRows: 4, hasThrusterPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Stealth Stabilizer',
      values: { colorway: 'stealth_titanium', accentColor: '#FF9E2C', wingSpan: 1.28, tileRows: 4, hasThrusterPod: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rocket_booster_nozzle',
    'orbital_fuel_tank_module',
    'space_docking_collar',
    'rcs_thruster_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_ceramic', 'stealth_titanium'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpan = clamp(options.wingSpan, 1.10, 1.68, 1.38);
  const tileRows = clampInt(options.tileRows, 2, 5, 3);
  const hasThrusterPod = options.hasThrusterPod !== undefined ? Boolean(options.hasThrusterPod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, wingSpan, tileRows, hasThrusterPod, nightMode, scale: S });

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
    orbital_white:    { hull: '#E8EEF5', trim: '#D95338', frame: '#454E5C', thermal: '#2B3038', rotor: '#B8C4D0', rubber: '#22262D', glow: '#00E5FF' },
    mars_ceramic:     { hull: '#D98A54', trim: '#F2B83B', frame: '#4E443E', thermal: '#332A26', rotor: '#D4A24C', rubber: '#262220', glow: '#FF9E2C' },
    stealth_titanium: { hull: '#505A68', trim: '#2F6FD6', frame: '#2E343E', thermal: '#1E2229', rotor: '#9AA8B8', rubber: '#1B1E24', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const padH = 0.032 * S;
  const cradleW = 1.26 * S;
  const cradleH = 0.14 * S;
  const cradleD = 0.56 * S;
  const rootY = padH + cradleH;
  const spanH = wingSpan * S;
  const rootChord = 1.12 * S;
  const tipChord = 0.44 * S;
  const wingThick = 0.18 * S;
  const leadRootX = -rootChord * 0.5;
  const trailRootX = rootChord * 0.5;
  const trailTipX = rootChord * 0.5 - 0.10 * S;
  const leadTipX = trailTipX - tipChord;
  const rRotor = 0.155 * S;
  const rotorX = 0.16 * S;
  const rotorY = rootY + spanH * 0.64;
  const rDial = 0.095 * S;
  const rPod = 0.088 * S;
  const podLen = 0.46 * S;
  const aileronY = rootY + spanH * 0.30;
  const aileronH = spanH * 0.42;
  const aileronW = 0.18 * S;
  const aileronHingeX = trailRootX - 0.03 * S + 0.025 * S;

  const L = strictLayout({
    S, padH, cradleW, cradleH, cradleD, rootY, spanH,
    rootChord, tipChord, wingThick,
    leadRootX, trailRootX, trailTipX, leadTipX,
    rRotor, rotorX, rotorY, rDial, rPod, podLen,
    aileronY, aileronH, aileronW, aileronHingeX,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matHull = makeMat('mat_wing_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_wing_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.12
  });
  const matFrame = makeMat('mat_wing_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matThermal = makeMat('mat_wing_thermal', 'stone_mineral', {
    color: pal.thermal, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
  });
  const matRotor = makeMat('mat_wing_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matChrome = makeMat('mat_wing_chrome', 'metal_hardware', {
    color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_wing_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_wing_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFrontStencil = makeCanvasDecal('mat_wing_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(10, 10, w - 20, 26);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-01 WING', w * 0.5, h * 0.52, w - 44);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('AERO-THERMAL PANEL', w * 0.5, h * 0.78, w - 44);
  }, {
    width: 384, height: 192, roughness: 0.36, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearDial = makeCanvasDecal('mat_wing_rear_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.6);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wing_hull) matByName.mat_wing_hull.color.set(p.hull);
    if (matByName.mat_wing_trim) matByName.mat_wing_trim.color.set(p.trim);
    if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
    if (matByName.mat_wing_thermal) matByName.mat_wing_thermal.color.set(p.thermal);
    if (matByName.mat_wing_rotor) matByName.mat_wing_rotor.color.set(p.rotor);
    if (matByName.mat_wing_rubber) matByName.mat_wing_rubber.color.set(p.rubber);
    if (matByName.mat_wing_glow) {
      matByName.mat_wing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wing_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_wing_glow, gHex, 1.55);
    }
    if (matByName.mat_wing_front_stencil) {
      setDayEmissive(matByName.mat_wing_front_stencil, gHex, 0.12);
      setNightEmissive(matByName.mat_wing_front_stencil, gHex, 0.85);
    }
    if (matByName.mat_wing_rear_dial) {
      setDayEmissive(matByName.mat_wing_rear_dial, gHex, 0.20);
      setNightEmissive(matByName.mat_wing_rear_dial, gHex, 1.15);
    }
  });

  // 1. Root Docking Cradle, Isolation Pads, Bolts & Cryo Manifold Ports
  const padGeo = makeRoundedBox(0.22 * S, L.padH, 0.18 * S, 0.010 * S, 1, 2.5);
  const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`wing_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.cradleW * 0.39), L.padH * 0.5, sz * (L.cradleD * 0.34));
      animGroup.add(pad);

      const bolt = makeMesh(`wing_root_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.cradleW * 0.42), L.rootY + 0.012 * S, sz * (L.cradleD * 0.34));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.024 * S, 2, L.smoothness));
  const cradleMesh = markNamedPart(makeMesh('wing_root_cradle', cradleGeo, matFrame));
  cradleMesh.position.set(0, L.padH + L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rootChord + 0.08 * S, 0.075 * S, L.wingThick + 0.10 * S, 0.016 * S, 2, L.smoothness));
  const rootCollar = markNamedPart(makeMesh('wing_root_collar', collarGeo, matTrim));
  rootCollar.position.set(0, L.rootY + 0.025 * S, 0);
  animGroup.add(rootCollar);
  collarGeo.dispose();

  const rFlange = 0.055 * S;
  const flangeGeo = makeLatheProfile([
    [0, 0], [rFlange * 1.45, 0], [rFlange * 1.45, 0.028 * S],
    [rFlange, 0.028 * S], [rFlange, 0.13 * S], [rFlange * 1.25, 0.13 * S], [rFlange * 1.25, 0.155 * S], [0, 0.155 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`wing_cryo_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.cradleW * 0.5 - 0.015 * S), L.padH + L.cradleH * 0.5, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 2. Swept Delta Rocket Wing Primary Panel & Leading-Edge Thermal Cap
  const wingPts = [
    [L.leadRootX, 0],
    [L.trailRootX, 0],
    [L.trailTipX, L.spanH],
    [L.leadTipX, L.spanH]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingThick, 0.022 * S, {
    axis: 'z', cornerRadius: 0.035 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const wingMesh = markNamedPart(makeMesh('wing_main_panel', wingGeo, matHull));
  wingMesh.position.set(0, L.rootY - 0.015 * S, 0);
  animGroup.add(wingMesh);
  wingGeo.dispose();

  const leadStart = [L.leadRootX + 0.012 * S, L.rootY + 0.01 * S, 0];
  const leadEnd = [L.leadTipX + 0.012 * S, L.rootY + L.spanH - 0.02 * S, 0];
  const leadCapGeo = makeTaperedTube([leadStart, leadEnd], [0.068 * S, 0.054 * S], 12, 10, {
    profile: 'd_trim', aspect: 1.55, normalHint: [-1, 0, 0], capEnds: true
  });
  const leadCap = markNamedPart(makeMesh('wing_leading_edge_cap', leadCapGeo, matThermal));
  animGroup.add(leadCap);
  leadCapGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tipChord + 0.03 * S, 0.055 * S, L.wingThick + 0.024 * S, 0.014 * S, 2, L.smoothness));
  const tipCap = markNamedPart(makeMesh('wing_tip_cap', tipCapGeo, matTrim));
  tipCap.position.set((L.leadTipX + L.trailTipX) * 0.5, L.rootY + L.spanH - 0.01 * S, 0);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  // 3. Recessed Avionics (Front +Z) & Hydraulic Service (Back -Z) Bays + Decals
  const bayW = 0.44 * S;
  const bayH = 0.34 * S;
  const bayD = 0.046 * S;
  const frontBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('wing_front_avionics_bay', frontBayGeo, matFrame));
  frontBay.position.set(0.08 * S, L.rootY + L.spanH * 0.28, L.wingThick * 0.5 + 0.014 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  mountSurfaceDecal('wing_front_insignia', frontBay, matFrontStencil, [bayW * 0.78, bayH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBayGeo = makeRecessedPanel(bayW * 0.92, bayH * 0.92, bayD, 0.034 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('wing_rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(0.06 * S, L.rootY + L.spanH * 0.28, -(L.wingThick * 0.5 + 0.014 * S));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.028 * S], [L.rDial * 0.88, 0.034 * S], [0, 0.034 * S]
  ], 16);
  dialBezelGeo.rotateX(-Math.PI * 0.5);
  const dialBezel = markNamedPart(makeMesh('wing_rear_pressure_bezel', dialBezelGeo, matChrome));
  dialBezel.position.set(-0.04 * S, L.rootY + L.spanH * 0.28, -(L.wingThick * 0.5 + 0.012 * S));
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('wing_rear_pressure_dial', dialBezel, matRearDial, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Stepped Ceramic Thermal Protection Tiles (Structure Knob: tileRows)
  const tileH = (L.spanH * 0.64) / tileRows;
  const tileW = 0.16 * S;
  const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, tileH * 0.78, 0.026 * S, 0.007 * S, 1, 2.8));
  for (let i = 0; i < tileRows; i++) {
    const u = 0.14 + (i + 0.5) * (0.68 / tileRows);
    const leadXAtU = L.leadRootX + u * (L.leadTipX - L.leadRootX);
    const ty = L.rootY + u * L.spanH;
    const tx = leadXAtU + 0.14 * S;
    for (const sz of [-1, 1]) {
      const tile = makeMesh(`wing_thermal_tile_${i + 1}_${sz > 0 ? 'f' : 'b'}`, tileGeo, matThermal);
      tile.position.set(tx, ty, sz * (L.wingThick * 0.5 + 0.008 * S));
      animGroup.add(tile);
    }
  }
  tileGeo.dispose();

  // 5. Rotary RCS Gyro-Fan Impeller (Mandatory rotary_mechanism pivot)
  const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.022 * S, 0.024 * S, 10, 20);
  for (const sz of [-1, 1]) {
    const shroud = makeMesh(`wing_gyro_shroud_${sz > 0 ? 'f' : 'b'}`, shroudGeo, matFrame);
    shroud.position.set(L.rotorX, L.rotorY, sz * (L.wingThick * 0.5 + 0.010 * S));
    animGroup.add(shroud);
  }
  shroudGeo.dispose();

  const intakeBackingGeo = makeLatheProfile([
    [0, 0], [L.rRotor + 0.01 * S, 0], [L.rRotor + 0.01 * S, 0.02 * S], [0, 0.02 * S]
  ], 16);
  intakeBackingGeo.rotateX(Math.PI * 0.5);
  const intakeBacking = makeMesh('wing_gyro_recess_plate', intakeBackingGeo, matRubber);
  intakeBacking.position.set(L.rotorX, L.rotorY, L.wingThick * 0.5 - 0.006 * S);
  animGroup.add(intakeBacking);
  intakeBackingGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rotorX, L.rotorY, L.wingThick * 0.5 + 0.016 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.040 * S, 0.016 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('wing_gyro_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.rRotor * 0.78, 0.012 * S, 0.004 * S, 1, 2.6));
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`wing_gyro_blade_${b + 1}`, bladeGeo, matRotor);
    const rMid = L.rRotor * 0.54;
    blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
    blade.rotation.set(0.28, 0, ang - Math.PI * 0.5);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Rear protective louver bars across back gyro-fan shroud
  const louverGeo = makeRoundedBox(L.rRotor * 1.85, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (const [li, ly] of [[1, -0.075], [2, 0], [3, 0.075]]) {
    const bar = makeMesh(`wing_rear_louver_${li}`, louverGeo, matFrame);
    bar.position.set(L.rotorX, L.rotorY + ly * S, -(L.wingThick * 0.5 + 0.014 * S));
    animGroup.add(bar);
  }
  louverGeo.dispose();

  // 6. Articulated Trailing-Edge Elevon Flap + Coupled Telescoping Piston
  const aileronPivot = markNamedPart(mountPivotAtLocal('aileron_pivot', animGroup, [L.aileronHingeX, L.aileronY, 0], {
    role: 'control_surface',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-30, 30] },
    defaultOpenRatio: 0.25
  }));
  const aileronOffset = makeOffsetGroup(aileronPivot, 'aileron_offset', { rot: [0, 0.16, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.aileronW, L.aileronH, 0.095 * S, 0.016 * S, 2, L.smoothness));
  const flapMesh = markNamedPart(makeMesh('wing_elevon_flap', flapGeo, matTrim));
  flapMesh.position.set(L.aileronW * 0.5 + 0.012 * S, 0, 0);
  aileronOffset.add(flapMesh);
  flapGeo.dispose();

  for (const [ki, ky] of [[1, L.aileronH * 0.34], [2, -L.aileronH * 0.34]]) {
    makeStrutBetween(
      `wing_elevon_hinge_${ki}`,
      [L.aileronHingeX - 0.075 * S, L.aileronY + ky, 0],
      [L.aileronHingeX + 0.025 * S, L.aileronY + ky, 0],
      0.018 * S, matFrame, { embed: 0.012 * S, parent: animGroup }
    );
  }

  buildTelescopingPiston(
    'elevon_actuator',
    animGroup,
    [L.aileronHingeX - 0.16 * S, L.aileronY, -(L.wingThick * 0.5 + 0.018 * S)],
    aileronOffset,
    [L.aileronW * 0.55, 0, -0.048 * S],
    [0.020 * S, 0.011 * S],
    { cylinder: matFrame, rod: matChrome },
    { embed: 0.014 * S, maxStrokeRatio: 1.45 }
  );

  // 7. Rear Asymmetric Cryo-Conduit Pipe & Root Status Beacon
  const conduitPts = [
    [-0.36 * S, L.rootY + 0.02 * S, -(L.wingThick * 0.5 + 0.026 * S)],
    [-0.30 * S, L.rootY + L.spanH * 0.36, -(L.wingThick * 0.5 + 0.030 * S)],
    [-0.14 * S, L.rootY + L.spanH * 0.62, -(L.wingThick * 0.5 + 0.028 * S)],
    [0.04 * S, L.rootY + L.spanH * 0.72, -(L.wingThick * 0.5 + 0.020 * S)]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.020 * S, 16, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('wing_rear_cryo_conduit', conduitGeo, matChrome)));
  conduitGeo.dispose();

  const clampGeo = makeRoundedBox(0.055 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.6);
  for (const [ci, cp] of [[1, conduitPts[1]], [2, conduitPts[2]]]) {
    const cl = makeMesh(`wing_conduit_clamp_${ci}`, clampGeo, matFrame);
    cl.position.set(cp[0], cp[1], cp[2] + 0.012 * S);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.026 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], 10);
  const beaconBase = makeMesh('wing_cradle_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(-L.cradleW * 0.36, L.rootY, L.cradleD * 0.28);
  const beaconDome = makeMesh('wing_cradle_beacon_dome', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
  beaconDome.position.set(-L.cradleW * 0.36, L.rootY + 0.046 * S, L.cradleD * 0.28);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 8. Optional Wingtip RCS Thruster Pod (Structure Knob: hasThrusterPod)
  let thrusterFxPos = [L.rotorX, L.rotorY, -(L.wingThick * 0.5 + 0.04 * S)];
  if (hasThrusterPod) {
    const podX = (L.leadTipX + L.trailTipX) * 0.5 + 0.02 * S;
    const podY = L.rootY + L.spanH + L.rPod * 0.92;

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.014 * S, 1, 2.6));
    const pylon = makeMesh('wing_pod_pylon', pylonGeo, matFrame);
    pylon.position.set(podX, L.rootY + L.spanH + 0.025 * S, 0);
    animGroup.add(pylon);
    pylonGeo.dispose();

    const podGeo = makeLatheProfile([
      [0, -L.podLen * 0.45],
      [L.rPod * 0.82, -L.podLen * 0.45],
      [L.rPod, -L.podLen * 0.28],
      [L.rPod, L.podLen * 0.22],
      [L.rPod * 0.68, L.podLen * 0.44],
      [0, L.podLen * 0.54]
    ], 16);
    podGeo.rotateX(Math.PI * 0.5);
    const podMesh = markNamedPart(makeMesh('wingtip_thruster_pod', podGeo, matHull));
    podMesh.position.set(podX, podY, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.54, 0],
      [L.rPod * 0.46, 0.04 * S],
      [L.rPod * 0.78, 0.14 * S],
      [L.rPod * 0.72, 0.14 * S],
      [0, 0.05 * S]
    ], 16);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('wingtip_thruster_nozzle', nozzleGeo, matThermal));
    nozzleMesh.position.set(podX, podY, -L.podLen * 0.44);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [podX, podY, -L.podLen * 0.44 - 0.08 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const coreRing = makeMesh('wingtip_ion_core', new THREE.TorusGeometry(L.rPod * 0.48, 0.016 * S, 8, 16), matGlow, false);
    corePivot.add(coreRing);

    const navStrobe = makeMesh('wingtip_nav_strobe', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    navStrobe.position.set(podX, podY + L.rPod * 0.96, L.podLen * 0.10);
    animGroup.add(navStrobe);

    thrusterFxPos = [podX, podY, -L.podLen * 0.44 - 0.15 * S];
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-(L.cradleW * 0.5 + 0.14 * S), L.padH + L.cradleH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.cradleW * 0.5 + 0.14 * S, L.padH + L.cradleH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('thruster_fx', animGroup, thrusterFxPos, [0, Math.PI, 0], {
    accepts: ['vfx_thruster']
  });

  addAutoCollider(animGroup, {
    name: 'col_rocket_wing_panel',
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