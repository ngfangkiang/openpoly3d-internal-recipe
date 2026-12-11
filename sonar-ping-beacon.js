// Asset: sonar_ping_beacon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Deployable rotary sonar ping beacon with ballast outriggers, telemetry console, and emissive transducer core.

export const meta = {
  id: 'sonar_ping_beacon',
  name: 'Sonar Ping Beacon',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'sonar_emitter', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['sonar', 'beacon', 'radar', 'scanner', 'ping', 'scifi', 'machinery', 'telemetry'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged power/coolant conduit port for modular pipe hookup',
    port_b: 'Right flanged power/coolant conduit port for modular pipe hookup',
    vfx_origin: 'Upper sonar transducer core origin for expanding ping wave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_yellow',
      options: ['abyssal_yellow', 'orbital_white', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasSensorArray: {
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
      label: 'Abyssal Survey Beacon',
      values: { colorway: 'abyssal_yellow', accentColor: '', finCount: 3, hasSensorArray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Drop Beacon',
      values: { colorway: 'tactical_slate', accentColor: '', finCount: 3, hasSensorArray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Quad-Leg Array',
      values: { colorway: 'orbital_white', accentColor: '', finCount: 4, hasSensorArray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Ping Mode',
      values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', finCount: 4, hasSensorArray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Orbital Transponder',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', finCount: 4, hasSensorArray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'deep_sea_relay_buoy',
    'orbital_telemetry_console',
    'portable_fusion_generator',
    'seismic_thumper_drill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_yellow', 'orbital_white', 'tactical_slate'], 'abyssal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCount = clampInt(options.finCount, 3, 4, 3);
  const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, finCount, hasSensorArray, nightMode, scale: S });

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
    abyssal_yellow: { hull: '#E5A932', trim: '#2E3642', metal: '#B8C4D0', brass: '#D4A24C', base: '#242930', glow: '#00E5FF' },
    orbital_white:  { hull: '#DCE4EC', trim: '#3B4656', metal: '#9AA8B8', brass: '#D9A74A', base: '#2A3038', glow: '#3FB950' },
    tactical_slate: { hull: '#4A5564', trim: '#252B33', metal: '#B4C0CC', brass: '#C89B42', base: '#1E2329', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    finCount,
    hasSensorArray,
    rBase: 0.42 * S,
    baseH: 0.14 * S,
    rHull: 0.31 * S,
    hullBotY: 0.11 * S,
    hullTopY: 0.90 * S,
    portY: 0.52 * S,
    rFlange: 0.11 * S,
    rotorY: 0.98 * S,
    rRotor: 0.25 * S,
    rDome: 0.175 * S,
    rCore: 0.072 * S,
    rFootRing: 0.52 * S,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBase = makeMat('mat_beacon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matHull = makeMat('mat_beacon_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.28, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotorHull = makeMat('mat_beacon_rotor_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.14, aoAxis: 'radial_y'
  });
  const matRotorTrim = makeMat('mat_beacon_rotor_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.28, aoAxis: 'radial_y'
  });
  const matRotorMetal = makeMat('mat_beacon_rotor_metal', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, aoAxis: 'radial_y'
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_y',
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matRadarScreen = makeCanvasDecal('mat_beacon_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 4;
    for (let r = 0.16; r <= 0.40; r += 0.12) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.46, w * r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.1, h * 0.46); ctx2d.lineTo(w * 0.9, h * 0.46);
    ctx2d.moveTo(w * 0.5, h * 0.08); ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.78, h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.34, 9, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SONAR PING 42kHz', w * 0.5, h * 0.92, w * 0.86);
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matDepthDial = makeCanvasDecal('mat_beacon_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

  const matRearPlate = makeCanvasDecal('mat_beacon_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A932';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - h * 0.5, h); ctx2d.lineTo(x - h * 0.5, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B2026';
    ctx2d.fillRect(14, h * 0.26, w - 28, h * 0.48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPB-09 ACTIVE', w * 0.5, h * 0.60, w - 44);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beacon_hull) matByName.mat_beacon_hull.color.set(p.hull);
    if (matByName.mat_beacon_rotor_hull) matByName.mat_beacon_rotor_hull.color.set(p.hull);
    if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
    if (matByName.mat_beacon_rotor_trim) matByName.mat_beacon_rotor_trim.color.set(p.trim);
    if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
    if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
    if (matByName.mat_beacon_rotor_metal) matByName.mat_beacon_rotor_metal.color.set(p.brass);
    if (matByName.mat_beacon_base) matByName.mat_beacon_base.color.set(p.base);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.32);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
    if (matByName.mat_beacon_screen) {
      setDayEmissive(matByName.mat_beacon_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_screen, gHex, 1.15);
    }
  });

  const basePlinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.045 * S],
    [L.rBase * 0.90, L.baseH],
    [L.rHull * 0.98, L.baseH],
    [0, L.baseH]
  ], 16);
  const basePlinth = markNamedPart(makeMesh('beacon_ballast_plinth', basePlinthGeo, matBase));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const hullGeo = makeLatheProfile([
    [0, L.hullBotY],
    [L.rHull * 0.94, L.hullBotY],
    [L.rHull * 1.02, 0.22 * S],
    [L.rHull, 0.32 * S],
    [L.rHull, 0.72 * S],
    [L.rHull * 0.92, 0.82 * S],
    [L.rHull * 0.82, L.hullTopY],
    [0, L.hullTopY]
  ], 20);
  const hullMesh = markNamedPart(makeMesh('beacon_pressure_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.24 * S],
    [L.rHull * 1.06, 0.24 * S],
    [L.rHull * 1.08, 0.28 * S],
    [L.rHull * 1.06, 0.33 * S],
    [0, 0.33 * S]
  ], 20));
  const lowerBelt = markNamedPart(makeMesh('beacon_lower_bumper_ring', beltGeo, matTrim));
  animGroup.add(lowerBelt);
  beltGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.84 * S],
    [L.rHull * 0.90, 0.84 * S],
    [L.rHull * 0.93, 0.90 * S],
    [L.rRotor * 1.04, 0.92 * S],
    [L.rRotor * 1.04, 0.97 * S],
    [0, 0.97 * S]
  ], 20));
  const slewCollar = markNamedPart(makeMesh('beacon_slew_collar', collarGeo, matTrim));
  animGroup.add(slewCollar);
  collarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.18 * S, 0.012 * S, 2, L.smooth));
  const boltGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.06 * S, 0.24 * S], [0, 0.28 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (let i = 0; i < L.finCount; i++) {
    const ang = (i + 0.5) * ((Math.PI * 2) / L.finCount);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const fx = sinA * L.rFootRing;
    const fz = cosA * L.rFootRing;

    const foot = makeMesh(`beacon_foot_pad_${i + 1}`, footPadGeo, matBase);
    foot.position.set(fx, 0.026 * S, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`beacon_foot_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(fx, 0.056 * S, fz);
    bolt.rotation.y = ang;
    animGroup.add(bolt);

    const legStrut = makeStrutBetween(
      `beacon_outrigger_strut_${i + 1}`,
      [sinA * (L.rHull * 0.88), 0.42 * S, cosA * (L.rHull * 0.88)],
      [fx * 0.96, 0.04 * S, fz * 0.96],
      [0.040 * S, 0.034 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    if (i === 0) markNamedPart(legStrut);

    const gusset = makeMesh(`beacon_leg_gusset_${i + 1}`, gussetGeo, matTrim);
    gusset.position.set(sinA * (L.rHull * 0.94), 0.08 * S, cosA * (L.rHull * 0.94));
    gusset.rotation.y = ang - Math.PI * 0.5;
    animGroup.add(gusset);

    if (L.hasSensorArray) {
      const cagePts = [
        [sinA * (L.rFootRing * 0.92), 0.05 * S, cosA * (L.rFootRing * 0.92)],
        [sinA * (L.rHull * 1.38), 0.36 * S, cosA * (L.rHull * 1.38)],
        [sinA * (L.rHull * 1.24), 0.68 * S, cosA * (L.rHull * 1.24)],
        [sinA * (L.rHull * 0.86), 0.87 * S, cosA * (L.rHull * 0.86)]
      ];
      const cageGeo = makeTaperedTube(cagePts, [0.019 * S, 0.017 * S, 0.017 * S, 0.019 * S], 14, 8);
      const cage = makeMesh(`beacon_guard_arch_${i + 1}`, cageGeo, matMetal);
      animGroup.add(cage);
      cageGeo.dispose();
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();
  gussetGeo.dispose();

  const consoleGeo = makeRecessedPanel(0.28 * S, 0.28 * S, 0.085 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('beacon_telemetry_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, 0.52 * S, L.rHull + 0.012 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('beacon_radar_display', consoleMesh, matRadarScreen, [0.21 * S, 0.21 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const dialCapGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.064 * S, 0.028 * S], [0.056 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  dialCapGeo.rotateX(Math.PI * 0.5);
  const dialCap = markNamedPart(makeMesh('beacon_depth_dial_housing', dialCapGeo, matBrass));
  dialCap.position.set(0, 0.75 * S, L.rHull - 0.015 * S);
  animGroup.add(dialCap);
  dialCapGeo.dispose();

  mountSurfaceDecal('beacon_depth_dial_face', dialCap, matDepthDial, [0.098 * S, 0.098 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.11 * S, 0.018 * S, 2, L.smooth));
  const rearPack = markNamedPart(makeMesh('beacon_rear_battery_pack', rearPackGeo, matTrim));
  rearPack.position.set(0, 0.52 * S, -(L.rHull + 0.018 * S));
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  const finGeo = makeRoundedBox(0.22 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`beacon_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, 0.40 * S + f * 0.062 * S, -(L.rHull + 0.075 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('beacon_rear_stencil', rearPack, matRearPlate, [0.22 * S, 0.088 * S], {
    face: '-z', offsetUV: [0, 0.125 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sideBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.014 * S, 2, L.smooth));
  const sideBox = markNamedPart(makeMesh('beacon_aux_junction_box', sideBoxGeo, matHull));
  sideBox.position.set(-0.22 * S, 0.72 * S, -0.22 * S);
  sideBox.rotation.y = Math.PI * 0.25;
  animGroup.add(sideBox);
  sideBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-0.22 * S, 0.65 * S, -0.22 * S],
    [-0.27 * S, 0.50 * S, -0.26 * S],
    [-0.25 * S, 0.34 * S, -0.23 * S],
    [-0.20 * S, 0.29 * S, -0.19 * S]
  ], 0.018 * S, 12, 8);
  animGroup.add(makeMesh('beacon_aux_conduit', conduitGeo, matBase));
  conduitGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 0.78, 0], [L.rFlange * 0.78, 0.10 * S],
    [L.rFlange, 0.10 * S], [L.rFlange, 0.14 * S], [0, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`beacon_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rHull - 0.015 * S), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'sonar_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rRotor * 0.96, -0.02 * S],
    [L.rRotor * 1.02, 0.04 * S],
    [L.rRotor, 0.18 * S],
    [L.rRotor * 0.86, 0.24 * S],
    [0, 0.24 * S]
  ], 20);
  rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_hub', rotorHubGeo, matRotorHull)));
  rotorHubGeo.dispose();

  const pingRingGeo = new THREE.TorusGeometry(L.rRotor * 1.03, 0.013 * S, 8, 24);
  pingRingGeo.rotateX(Math.PI * 0.5);
  const pingRing = markNamedPart(makeMesh('beacon_ping_emissive_ring', pingRingGeo, matCore, false));
  pingRing.position.set(0, 0.055 * S, 0);
  rotorPivot.add(pingRing);
  pingRingGeo.dispose();

  const frontArrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.12 * S, 0.018 * S, 2, L.smooth));
  const frontArray = markNamedPart(makeMesh('beacon_sonar_emitter_head', frontArrayGeo, matRotorTrim));
  frontArray.position.set(0, 0.13 * S, L.rRotor * 0.88);
  rotorPivot.add(frontArray);
  frontArrayGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  lensGeo.rotateX(Math.PI * 0.5);
  for (const [li, lx] of [-0.068 * S, 0, 0.068 * S].entries()) {
    const lens = makeMesh(`beacon_transducer_lens_${li + 1}`, lensGeo, matRotorMetal);
    lens.position.set(lx, 0.13 * S, L.rRotor * 0.88 + 0.054 * S);
    rotorPivot.add(lens);
  }
  lensGeo.dispose();

  const rearCounterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.11 * S, 0.018 * S, 2, L.smooth));
  const rearCounter = markNamedPart(makeMesh('beacon_rotor_counterweight', rearCounterGeo, matRotorTrim));
  rearCounter.position.set(0, 0.13 * S, -L.rRotor * 0.86);
  rotorPivot.add(rearCounter);
  rearCounterGeo.dispose();

  const rotorRibGeo = makeRoundedBox(0.14 * S, 0.020 * S, 0.028 * S, 0.005 * S, 1, 2.5);
  for (let r = 0; r < 2; r++) {
    const rib = makeMesh(`beacon_rotor_heatsink_${r + 1}`, rotorRibGeo, matRotorMetal);
    rib.position.set(0, 0.10 * S + r * 0.055 * S, -(L.rRotor * 0.86 + 0.056 * S));
    rotorPivot.add(rib);
  }
  rotorRibGeo.dispose();

  if (L.hasSensorArray) {
    const dishGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.004 * S], [0.088 * S, 0.026 * S], [0.115 * S, 0.052 * S],
      [0.104 * S, 0.058 * S], [0.072 * S, 0.034 * S], [0, 0.016 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `beacon_dish_arm_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.rRotor * 0.84), 0.13 * S, 0],
        [sgn * (L.rRotor + 0.11 * S), 0.14 * S, 0],
        [0.022 * S, 0.018 * S],
        matRotorTrim,
        { embed: 0.020 * S, radialSeg: 8, parent: rotorPivot }
      );
      const dish = markNamedPart(makeMesh(`beacon_hydrophone_dish_${sgn > 0 ? 'l' : 'r'}`, dishGeo, matRotorMetal));
      dish.rotation.z = -sgn * Math.PI * 0.5;
      dish.position.set(sgn * (L.rRotor + 0.10 * S), 0.14 * S, 0);
      rotorPivot.add(dish);
    }
    dishGeo.dispose();
  }

  const domeCollarGeo = makeLatheProfile([
    [0, 0.22 * S], [L.rDome * 1.12, 0.22 * S], [L.rDome * 1.12, 0.26 * S], [L.rDome * 1.02, 0.275 * S], [0, 0.275 * S]
  ], 18);
  rotorPivot.add(makeMesh('beacon_dome_bezel', domeCollarGeo, matRotorMetal));
  domeCollarGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0.255 * S], [L.rDome, 0.255 * S], [L.rDome, 0.34 * S],
    [L.rDome * 0.88, 0.41 * S], [L.rDome * 0.56, 0.455 * S], [0, 0.475 * S]
  ], 18);
  const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
  rotorPivot.add(domeMesh);
  domeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.345 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  corePivot.add(markNamedPart(makeMesh('beacon_emitter_core', coreCrystalGeo, matCore, false)));
  coreCrystalGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.011 * S, 8, 16);
  coilGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('beacon_core_coil', coilGeo, matRotorMetal));
  coilGeo.dispose();

  if (L.hasSensorArray) {
    const spireGeo = makeLatheProfile([
      [0, 0.46 * S], [0.036 * S, 0.46 * S], [0.026 * S, 0.49 * S],
      [0.014 * S, 0.65 * S], [0.024 * S, 0.68 * S], [0, 0.70 * S]
    ], 10);
    rotorPivot.add(markNamedPart(makeMesh('beacon_crown_spire', spireGeo, matRotorMetal)));
    spireGeo.dispose();
  }

  addSocket('port_a', animGroup, [-(L.rHull + 0.125 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rHull + 0.125 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_beacon_hull',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_beacon_rotor',
    type: 'box',
    parentNode: rotorPivot,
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