// Asset: rocket_fuel_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Pressurized cryo vessel + launch skid + sight-glass bay + rotary vent turbine & shutoff valve

export const meta = {
  id: 'rocket_fuel_tank',
  name: 'Rocket Fuel Tank',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'cryo_fuel_storage', 'customizable_colorway'],
  sceneTags: ['rocket', 'fuel_tank', 'space', 'cryo', 'propellant', 'machinery', 'launchpad'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower cryogenic propellant intake flange for pipe_port connections',
    port_b: 'Right lower cryogenic propellant discharge flange for pipe_port connections',
    top_vent: 'Top exhaust collar mount for vent VFX or auxiliary space beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'nasa_orange', 'lunar_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.30,
      step: 0.10
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideManifold: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Cryo Tank',
      values: { colorway: 'orbital_white', accentColor: '', tankHeight: 1.85, ringCount: 3, hasSideManifold: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lunar Reserve',
      values: { colorway: 'lunar_titanium', accentColor: '', tankHeight: 1.50, ringCount: 2, hasSideManifold: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Booster Orange Tank',
      values: { colorway: 'nasa_orange', accentColor: '', tankHeight: 2.30, ringCount: 4, hasSideManifold: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Launchpad Fueling',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', tankHeight: 1.95, ringCount: 3, hasSideManifold: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Orange Core Tank',
      values: { colorway: 'nasa_orange', accentColor: '#FF9E2C', tankHeight: 2.10, ringCount: 4, hasSideManifold: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_fuel_pipe_elbow',
    'launchpad_umbilical_tower',
    'orbital_thruster_nozzle',
    'space_cargo_container'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'nasa_orange', 'lunar_titanium'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.50, 2.30, 1.85);
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, ringCount, hasSideManifold, nightMode, scale: S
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
    orbital_white:  { shell: '#E6ECF2', trim: '#363E4A', metal: '#B8C4D0', valve: '#C93B4B', base: '#2B3038', glow: '#00E5FF' },
    nasa_orange:    { shell: '#D96B27', trim: '#2E343E', metal: '#C6CED8', valve: '#D4A24C', base: '#262A32', glow: '#FF9E2C' },
    lunar_titanium: { shell: '#8A96A4', trim: '#2A303A', metal: '#DCE4EC', valve: '#2F6FD6', base: '#22262E', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.24 * S;
  const baseH = 0.14 * S;
  const baseD = 1.18 * S;
  const rTank = 0.44 * S;
  const vesselBotY = baseH + 0.16 * S;
  const vesselH = tankHeight * S;
  const cylBotY = vesselBotY + 0.24 * S;
  const cylTopY = vesselBotY + vesselH - 0.28 * S;
  const topCapY = vesselBotY + vesselH + 0.08 * S;
  const portY = vesselBotY + 0.30 * S;
  const rRotor = 0.19 * S;
  const rValve = 0.125 * S;
  const rHelium = 0.175 * S;
  const rGauge = 0.095 * S;
  const valveX = 0.27 * S;
  const valveY = vesselBotY + 0.34 * S;
  const valveZ = rTank + 0.14 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, rTank, vesselBotY, vesselH, cylBotY, cylTopY,
    topCapY, portY, rRotor, rValve, rHelium, rGauge, valveX, valveY, valveZ,
    ringCount, hasSideManifold
  });

  const smoothVal = roleProfile.smoothness || 2.55;

  const matBase = makeMat('mat_tank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matShell = makeMat('mat_tank_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
    color: pal.valve, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
    if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
    if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
    if (matByName.mat_tank_metal) matByName.mat_tank_metal.color.set(p.metal);
    if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.valve);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_glow) {
      matByName.mat_tank_glow.color.set(g);
      setDayEmissive(matByName.mat_tank_glow, g, 0.28);
      setNightEmissive(matByName.mat_tank_glow, g, 1.50);
    }
    if (matByName.mat_tank_gauge_decal) {
      setDayEmissive(matByName.mat_tank_gauge_decal, g, 0.22);
      setNightEmissive(matByName.mat_tank_gauge_decal, g, 1.15);
    }
  });

  // 1. Launchpad Skid Plinth & 4 Heavy Support Legs
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smoothVal));
  const skidMesh = markNamedPart(makeMesh('tank_skid_base', skidGeo, matBase));
  skidMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const skidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.036 * S, L.baseD - 0.14 * S, 0.012 * S, 1, smoothVal));
  const skidTrim = makeMesh('tank_skid_plate', skidTrimGeo, matTrim);
  skidTrim.position.set(0, L.baseH + 0.014 * S, 0);
  animGroup.add(skidTrim);
  skidTrimGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.16 * S, 0.012 * S, 1, smoothVal));
  const cornerBoltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const footX = cx * (L.rTank + 0.14 * S);
    const footZ = cz * (L.rTank + 0.14 * S);
    const topX = cx * (L.rTank * 0.86);
    const topZ = cz * (L.rTank * 0.86);

    const pad = makeMesh(`tank_leg_pad_${i + 1}`, padGeo, matTrim);
    pad.position.set(footX, L.baseH + 0.022 * S, footZ);
    animGroup.add(pad);

    makeStrutBetween(
      `tank_support_leg_${i + 1}`,
      [footX, L.baseH + 0.03 * S, footZ],
      [topX, L.cylBotY + 0.06 * S, topZ],
      [0.054 * S, 0.042 * S],
      matTrim,
      { embedA: 0.02 * S, embedB: 0.035 * S, radialSeg: 10, parent: animGroup }
    );

    const bolt = makeMesh(`tank_skid_bolt_${i + 1}`, cornerBoltGeo, matMetal);
    bolt.position.set(Math.sign(cx) * (L.baseW * 0.42), L.baseH + 0.016 * S, Math.sign(cz) * (L.baseD * 0.41));
    animGroup.add(bolt);
  }
  padGeo.dispose();
  cornerBoltGeo.dispose();

  // 2. Main Pressurized Cryo Rocket Vessel (Watertight Lathe Profile)
  const vesselProfile = [
    [0, 0],
    [L.rTank * 0.42, 0.015 * S],
    [L.rTank * 0.78, 0.08 * S],
    [L.rTank * 0.96, 0.18 * S],
    [L.rTank, 0.26 * S],
    [L.rTank, L.vesselH - 0.30 * S],
    [L.rTank * 0.94, L.vesselH - 0.18 * S],
    [L.rTank * 0.74, L.vesselH - 0.07 * S],
    [L.rTank * 0.48, L.vesselH - 0.015 * S],
    [L.rTank * 0.44, L.vesselH + 0.04 * S],
    [0, L.vesselH + 0.04 * S]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, 28, null, 28);
  const vesselMesh = markNamedPart(makeMesh('tank_main_vessel', vesselGeo, matShell));
  vesselMesh.position.set(0, L.vesselBotY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Lower Sump Drain Cap (closes underside detail)
  const sumpGeo = makeLatheProfile([
    [0, -0.08 * S], [0.11 * S, -0.08 * S], [0.13 * S, -0.03 * S], [0.16 * S, 0.02 * S], [0, 0.02 * S]
  ], 14);
  const sumpMesh = makeMesh('tank_lower_sump', sumpGeo, matTrim);
  sumpMesh.position.set(0, L.vesselBotY + 0.01 * S, 0);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  // 3. Structural Girth Bands & Flange Bolts (ringCount structure knob)
  const ringProfile = [
    [L.rTank - 0.012 * S, -0.036 * S],
    [L.rTank + 0.028 * S, -0.028 * S],
    [L.rTank + 0.032 * S, 0],
    [L.rTank + 0.028 * S, 0.028 * S],
    [L.rTank - 0.012 * S, 0.036 * S]
  ];
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 24, null, 30));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const usableCylH = Math.max(0.45 * S, (L.cylTopY - L.cylBotY) - 0.14 * S);
  for (let rIdx = 0; rIdx < L.ringCount; rIdx++) {
    const frac = L.ringCount === 1 ? 0.5 : rIdx / (L.ringCount - 1);
    const ry = L.cylBotY + 0.07 * S + frac * usableCylH;
    const band = makeMesh(`tank_girth_ring_${rIdx + 1}`, ringGeo, matMetal);
    band.position.set(0, ry, 0);
    animGroup.add(band);

    if (rIdx === 0 || rIdx === L.ringCount - 1) {
      for (let b = 0; b < 6; b++) {
        const bAng = (b / 6) * Math.PI * 2 + Math.PI / 6;
        const rv = makeMesh(`tank_ring_bolt_${rIdx + 1}_${b + 1}`, rivetGeo, matTrim);
        rv.position.set(Math.cos(bAng) * (L.rTank + 0.030 * S), ry, Math.sin(bAng) * (L.rTank + 0.030 * S));
        animGroup.add(rv);
      }
    }
  }
  ringGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Recessed Cryogenic Sight-Glass Bay (Zero Z-Fighting)
  const bayW = 0.22 * S;
  const bayH = Math.min(0.68 * S, usableCylH * 0.62);
  const bayD = 0.12 * S;
  const bayY = L.cylBotY + (L.cylTopY - L.cylBotY) * 0.44;
  const bayZ = L.rTank + 0.018 * S;

  const sightHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.032 * S, 0.048 * S, 0.012 * S, { face: '+z' }));
  const sightHousing = markNamedPart(makeMesh('tank_sight_housing', sightHousingGeo, matTrim));
  sightHousing.position.set(-0.08 * S, bayY, bayZ);
  animGroup.add(sightHousing);
  sightHousingGeo.dispose();

  const fuelColH = bayH - 0.10 * S;
  const fuelColGeo = makeLatheProfile([
    [0, -fuelColH * 0.5], [0.036 * S, -fuelColH * 0.5], [0.036 * S, fuelColH * 0.5], [0, fuelColH * 0.5]
  ], 12);
  const fuelCol = markNamedPart(makeMesh('tank_cryo_level_core', fuelColGeo, matGlow, false));
  fuelCol.position.set(-0.08 * S, bayY, bayZ + 0.030 * S);
  animGroup.add(fuelCol);
  fuelColGeo.dispose();

  const glassTubeGeo = makeLatheProfile([
    [0, -fuelColH * 0.52], [0.048 * S, -fuelColH * 0.52], [0.048 * S, fuelColH * 0.52], [0, fuelColH * 0.52]
  ], 14);
  const glassTube = makeMesh('tank_sight_glass', glassTubeGeo, matGlass, false);
  glassTube.position.set(-0.08 * S, bayY, bayZ + 0.036 * S);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  const tickGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let t = -1; t <= 1; t++) {
    const tick = makeMesh(`tank_sight_tick_${t + 2}`, tickGeo, matMetal);
    tick.position.set(-0.08 * S, bayY + t * (fuelColH * 0.28), bayZ + 0.068 * S);
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // 5. Front Aerospace Hazard Stencil & Rear Service Placard
  const matFrontStencil = makeCanvasDecal('mat_tank_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 8, 30);
      ctx2d.lineTo(x - 16, 30);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOX / RP-1', w * 0.5, h * 0.56, w - 44);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CRYO PROPELLANT', w * 0.5, h * 0.84, w - 44);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.08 });

  const stencilY = L.cylTopY - 0.16 * S;
  const stencilOffsetV = stencilY - (L.vesselBotY + L.vesselH * 0.5);
  mountSurfaceDecal('tank_front_stencil', vesselMesh, matFrontStencil, [0.40 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, stencilOffsetV],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearPlacard = makeCanvasDecal('mat_tank_rear_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VENT 420 PSI', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.72, w - 36);
  }, { width: 320, height: 160, roughness: 0.44, metalness: 0.10 });

  mountSurfaceDecal('tank_rear_placard', vesselMesh, matRearPlacard, [0.30 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [0, stencilOffsetV],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Rear Cryo Downcomer Feed Pipe & Service Clamps (Back-3/4 Polish)
  const rearPipePts = [
    [-0.14 * S, L.cylTopY + 0.08 * S, -(L.rTank - 0.04 * S)],
    [-0.14 * S, L.cylTopY + 0.04 * S, -(L.rTank + 0.09 * S)],
    [-0.14 * S, L.cylBotY + 0.04 * S, -(L.rTank + 0.09 * S)],
    [-0.14 * S, L.cylBotY - 0.02 * S, -(L.rTank - 0.03 * S)]
  ];
  const rearPipeGeo = makeTaperedTube(rearPipePts, 0.034 * S, 18, 10);
  const rearPipe = markNamedPart(makeMesh('tank_rear_downcomer', rearPipeGeo, matMetal));
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.13 * S, 0.008 * S, 1, 2.5));
  for (let c = 0; c < 3; c++) {
    const cy = L.cylBotY + 0.16 * S + (c / 2) * (L.cylTopY - L.cylBotY - 0.28 * S);
    const cl = makeMesh(`tank_rear_clamp_${c + 1}`, clampGeo, matTrim);
    cl.position.set(-0.14 * S, cy, -(L.rTank + 0.045 * S));
    animGroup.add(cl);
  }
  clampGeo.dispose();

  // 7. Left & Right Lower Propellant Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.045 * S],
    [0.088 * S, 0.045 * S], [0.088 * S, 0.17 * S], [0, 0.17 * S]
  ], 16);
  const fBoltGeo = new THREE.SphereGeometry(0.013 * S, 6, 6);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`tank_pipe_flange_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matMetal));
    port.rotation.z = sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rTank + 0.14 * S), L.portY, 0);
    animGroup.add(port);

    for (let fb = 0; fb < 4; fb++) {
      const fAng = (fb * Math.PI * 0.5) + Math.PI * 0.25;
      const fbMesh = makeMesh(`tank_flange_bolt_${sgn < 0 ? 'a' : 'b'}_${fb + 1}`, fBoltGeo, matTrim);
      fbMesh.position.set(
        sgn * (L.rTank + 0.12 * S),
        L.portY + Math.cos(fAng) * 0.105 * S,
        Math.sin(fAng) * 0.105 * S
      );
      animGroup.add(fbMesh);
    }
  }
  flangeGeo.dispose();
  fBoltGeo.dispose();

  // 8. Top Protective Collar Cage & Continuous Rotary Cryo Vent Turbine (rotor_pivot)
  const collarRingGeo = new THREE.TorusGeometry(L.rRotor + 0.045 * S, 0.022 * S, 8, 22);
  collarRingGeo.rotateX(Math.PI * 0.5);
  const collarRing = markNamedPart(makeMesh('tank_top_shroud_ring', collarRingGeo, matTrim));
  collarRing.position.set(0, L.topCapY + 0.04 * S, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  for (let p = 0; p < 4; p++) {
    const pAng = (p * Math.PI * 0.5);
    const px = Math.cos(pAng) * (L.rRotor + 0.045 * S);
    const pz = Math.sin(pAng) * (L.rRotor + 0.045 * S);
    makeStrutBetween(
      `tank_shroud_post_${p + 1}`,
      [px * 0.92, L.vesselBotY + L.vesselH - 0.03 * S, pz * 0.92],
      [px, L.topCapY + 0.04 * S, pz],
      0.018 * S,
      matTrim,
      { embedA: 0.02 * S, embedB: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topCapY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.05 * S], [0.068 * S, -0.05 * S], [0.068 * S, 0.045 * S], [0.045 * S, 0.072 * S], [0, 0.072 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('tank_vent_rotor_hub', rotorHubGeo, matMetal)));
  rotorHubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.74, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.4));
  for (let bl = 0; bl < 6; bl++) {
    const blAng = (bl / 6) * Math.PI * 2;
    const blade = makeMesh(`tank_vent_blade_${bl + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(blAng) * (L.rRotor * 0.56), 0.012 * S, Math.sin(blAng) * (L.rRotor * 0.56));
    blade.rotation.set(0.32, -blAng, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const rotorRimGeo = new THREE.TorusGeometry(L.rRotor, 0.015 * S, 8, 20);
  rotorRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('tank_vent_rotor_rim', rotorRimGeo, matRotor));
  rotorRimGeo.dispose();

  // Upper-Left Asymmetric Status Beacon Mast (strictly outside rotor_pivot sweep radius)
  const beaconX = -(L.rRotor + 0.14 * S);
  const beaconBaseY = L.vesselBotY + L.vesselH - 0.10 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.06 * S], [0.036 * S, 0.10 * S], [0, 0.10 * S]
  ], 12);
  const beaconBase = makeMesh('tank_beacon_mast', beaconBaseGeo, matTrim);
  beaconBase.position.set(beaconX, beaconBaseY, 0.04 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlow, false));
  beaconDome.position.set(beaconX, beaconBaseY + 0.125 * S, 0.04 * S);
  animGroup.add(beaconDome);

  // 9. Front-Right Rotary Shutoff Valve Wheel (gear_pivot)
  const valveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.016 * S, 1, smoothVal));
  const valveBox = makeMesh('tank_valve_manifold', valveBoxGeo, matTrim);
  valveBox.position.set(L.valveX, L.valveY, L.valveZ - 0.12 * S);
  animGroup.add(valveBox);
  valveBoxGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.09 * S], [0, 0.09 * S]
  ], 10);
  stemGeo.rotateX(Math.PI * 0.5);
  const valveStem = makeMesh('tank_valve_stem', stemGeo, matMetal);
  valveStem.position.set(L.valveX, L.valveY, L.valveZ - 0.08 * S);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 18);
  valvePivot.add(markNamedPart(makeMesh('tank_valve_rim', wheelRimGeo, matValve)));
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const sp1 = makeMesh('tank_valve_spoke_1', spokeGeo, matValve);
  const sp2 = makeMesh('tank_valve_spoke_2', spokeGeo, matValve);
  sp2.rotation.z = Math.PI * 0.5;
  valvePivot.add(sp1, sp2);
  spokeGeo.dispose();

  const capNutGeo = makeLatheProfile([[0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 10);
  capNutGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('tank_valve_cap', capNutGeo, matMetal));
  capNutGeo.dispose();

  // 10. Macro Hero Asymmetry: Side Helium Pressurant Sphere & Analog Pressure Gauge (hasSideManifold)
  if (L.hasSideManifold) {
    const heX = L.rTank + L.rHelium + 0.055 * S;
    const heY = L.cylBotY + (L.cylTopY - L.cylBotY) * 0.62;
    const heZ = -0.08 * S;

    const heProfile = [];
    for (let k = 0; k <= 12; k++) {
      const a = -Math.PI * 0.5 + (k / 12) * Math.PI;
      heProfile.push([Math.max(0, Math.cos(a) * L.rHelium), Math.sin(a) * L.rHelium * 1.15]);
    }
    const heGeo = makeLatheProfile(heProfile, 18);
    const heSphere = markNamedPart(makeMesh('tank_helium_copv', heGeo, matMetal));
    heSphere.position.set(heX, heY, heZ);
    animGroup.add(heSphere);
    heGeo.dispose();

    const heBandGeo = new THREE.TorusGeometry(L.rHelium + 0.008 * S, 0.014 * S, 8, 18);
    heBandGeo.rotateX(Math.PI * 0.5);
    const heBand = makeMesh('tank_helium_band', heBandGeo, matTrim);
    heBand.position.set(heX, heY, heZ);
    animGroup.add(heBand);
    heBandGeo.dispose();

    for (const dy of [-0.08 * S, 0.08 * S]) {
      makeStrutBetween(
        `tank_helium_bracket_${dy > 0 ? 'top' : 'bot'}`,
        [L.rTank - 0.03 * S, heY + dy, heZ],
        [heX - L.rHelium * 0.82, heY + dy, heZ],
        0.022 * S,
        matTrim,
        { embedA: 0.025 * S, embedB: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const cryoLineGeo = makeTaperedTube([
      [heX, heY + L.rHelium * 1.05, heZ],
      [heX, L.cylTopY + 0.04 * S, heZ],
      [L.rTank * 0.72, L.cylTopY + 0.04 * S, heZ]
    ], 0.020 * S, 14, 8);
    animGroup.add(makeMesh('tank_helium_feed_line', cryoLineGeo, matMetal));
    cryoLineGeo.dispose();

    // Circular Analog Pressure Gauge Pod facing +Z
    const gX = L.rTank + 0.06 * S;
    const gY = L.cylBotY + (L.cylTopY - L.cylBotY) * 0.36;
    const gZ = 0.24 * S;

    makeStrutBetween(
      'tank_gauge_arm',
      [L.rTank * 0.76, gY, gZ - 0.14 * S],
      [gX, gY, gZ - 0.02 * S],
      0.020 * S,
      matTrim,
      { embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugePodGeo = makeLatheProfile([
      [0, -0.042 * S], [L.rGauge, -0.042 * S], [L.rGauge, 0.034 * S],
      [L.rGauge * 0.84, 0.034 * S], [L.rGauge * 0.84, 0.024 * S], [0, 0.024 * S]
    ], 18);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('tank_pressure_gauge_pod', gaugePodGeo, matTrim));
    gaugePod.position.set(gX, gY, gZ);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.95, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.76, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.55);
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.22,
      metalness: 0.06,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15
    });

    const dialDiam = L.rGauge * 2 * 0.82;
    mountSurfaceDecal('tank_pressure_gauge_face', gaugePod, matGaugeDecal, [dialDiam, dialDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 11. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rTank + 0.16 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rTank + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_vent', animGroup, [0, L.topCapY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_status', 'prop_small']
  });

  addAutoCollider(skidMesh, {
    name: 'col_tank_skid',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(vesselMesh, {
    name: 'col_tank_vessel',
    type: 'capsule',
    axis: 'y',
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