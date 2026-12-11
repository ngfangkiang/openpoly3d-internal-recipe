// Asset: monopropellant_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Spacecraft pressurized hydrazine/monopropellant storage vessel with rotary equalizer & valve

export const meta = {
  id: 'monopropellant_tank',
  name: 'Monopropellant Tank',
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
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'propellant_storage', 'customizable_colorway'],
  sceneTags: ['space', 'monopropellant', 'tank', 'propellant', 'rcs', 'aerospace', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower-left cryogenic feed manifold flange for propellant pipe connections',
    port_b: 'Lower-right pressure relief manifold flange for propellant pipe connections',
    top_stack: 'Top bulkhead docking collar for auxiliary thrusters or small aerospace equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_gold',
      options: ['orbital_gold', 'deep_space_slate', 'mars_colony_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 1.95,
      step: 0.1
    },
    ribBands: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRollCage: {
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
      label: 'Orbital Gold RCS Tank',
      values: { colorway: 'orbital_gold', accentColor: '', tankHeight: 1.55, ribBands: 3, hasRollCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Reserve',
      values: { colorway: 'deep_space_slate', accentColor: '', tankHeight: 1.15, ribBands: 2, hasRollCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Mars Propellant Silo',
      values: { colorway: 'mars_colony_orange', accentColor: '', tankHeight: 1.95, ribBands: 4, hasRollCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Pressurized Feed',
      values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', tankHeight: 1.65, ribBands: 3, hasRollCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Colony Vessel',
      values: { colorway: 'mars_colony_orange', accentColor: '#FF9E2C', tankHeight: 1.45, ribBands: 4, hasRollCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rcs_thruster_quad',
    'orbital_solar_array',
    'cryogenic_fuel_manifold',
    'space_station_airlock_hatch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_gold', 'deep_space_slate', 'mars_colony_orange'], 'orbital_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.15, 1.95, 1.55);
  const ribBands = clampInt(options.ribBands, 2, 4, 3);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tankHeight, ribBands, hasRollCage, nightMode, scale: S });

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
    orbital_gold:       { hull: '#E6ECF2', frame: '#3A414A', foil: '#D4A24C', rubber: '#252932', valve: '#C93B4B', glow: '#00E5FF' },
    deep_space_slate:   { hull: '#525964', frame: '#2E333B', foil: '#B8C4D0', rubber: '#1D2128', valve: '#D4A24C', glow: '#FF9E2C' },
    mars_colony_orange: { hull: '#D96B27', frame: '#3E4652', foil: '#E2C285', rubber: '#262A30', valve: '#B8C4D0', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTank = 0.40 * S;
  const baseW = 1.12 * S;
  const baseD = 1.12 * S;
  const baseH = 0.14 * S;
  const footH = 0.042 * S;
  const totalTankH = tankHeight * S;
  const vesselBotY = footH + baseH + 0.06 * S;
  const vesselTopY = vesselBotY + totalTankH;
  const cylBotY = vesselBotY + rTank * 0.62;
  const cylTopY = vesselTopY - rTank * 0.62;
  const portY = footH + baseH + 0.24 * S;
  const rRotor = 0.21 * S;
  const topCapY = vesselTopY + 0.11 * S;
  const manifoldY = footH + baseH + 0.28 * S;
  const manifoldZ = rTank + 0.06 * S;
  const rValve = 0.105 * S;
  const rGauge = 0.082 * S;
  const rCage = rTank + 0.135 * S;

  const L = strictLayout({
    S, rTank, baseW, baseD, baseH, footH, totalTankH,
    vesselBotY, vesselTopY, cylBotY, cylTopY, portY,
    rRotor, topCapY, manifoldY, manifoldZ, rValve, rGauge, rCage,
    ribBands, hasRollCage
  });

  const matHull = makeMat('mat_tank_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.30,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_tank_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFoil = makeMat('mat_tank_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_z'
  });
  const matTopRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_foil) matByName.mat_tank_foil.color.set(p.foil);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.foil);
    if (matByName.mat_tank_glow) {
      matByName.mat_tank_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tank_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tank_glow, gHex, 1.50);
    }
  });

  // 1. Launch Skid Plinth & Isolation Feet
  const baseSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5));
  const baseSkid = markNamedPart(makeMesh('tank_base_skid', baseSkidGeo, matFrame));
  baseSkid.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseSkid);
  baseSkidGeo.dispose();

  const footGeo = makeRoundedBox(0.22 * S, L.footH + 0.014 * S, 0.22 * S, 0.016 * S, 1, 2.5);
  const anchorBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.038 * S, 0.06 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tank_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.37), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.37));
      animGroup.add(foot);

      const bolt = makeMesh(`tank_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matFoil);
      bolt.position.set(sx * (L.baseW * 0.40), L.footH + L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  anchorBoltGeo.dispose();

  // Lower Saddle Skirt Collar
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 1.06, 0],
    [L.rTank * 1.06, 0.06 * S],
    [L.rTank * 0.94, 0.14 * S],
    [L.rTank * 0.88, 0.24 * S],
    [0, 0.24 * S]
  ], 20);
  const cradleMesh = markNamedPart(makeMesh('tank_lower_cradle', cradleGeo, matFrame));
  cradleMesh.position.set(0, L.footH + L.baseH - 0.012 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 2. Primary Monopropellant Pressure Vessel
  const domeH = L.rTank * 0.62;
  const vesselProfile = [[0, 0]];
  const domeSteps = 6;
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    vesselProfile.push([Math.sin(ang) * L.rTank, (1 - Math.cos(ang)) * domeH]);
  }
  const midSpan = Math.max(0.18 * S, L.totalTankH - domeH * 2);
  vesselProfile.push([L.rTank, domeH + midSpan * 0.18]);
  vesselProfile.push([L.rTank * 0.985, domeH + midSpan * 0.22]);
  vesselProfile.push([L.rTank * 0.985, domeH + midSpan * 0.78]);
  vesselProfile.push([L.rTank, domeH + midSpan * 0.82]);
  vesselProfile.push([L.rTank, domeH + midSpan]);
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    vesselProfile.push([Math.cos(ang) * L.rTank, domeH + midSpan + Math.sin(ang) * domeH]);
  }
  vesselProfile.push([0, domeH * 2 + midSpan]);

  const vesselGeo = makeLatheProfile(vesselProfile, 22);
  const vesselMesh = markNamedPart(makeMesh('tank_pressure_vessel', vesselGeo, matHull));
  vesselMesh.position.set(0, L.vesselBotY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // 3. Structural Girth Rib Bands (Controlled by ribBands knob)
  const bandRingGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.022 * S, 8, 24);
  bandRingGeo.rotateX(Math.PI * 0.5);
  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  for (let b = 0; b < L.ribBands; b++) {
    const frac = L.ribBands === 1 ? 0.5 : b / (L.ribBands - 1);
    const bandY = L.cylBotY + 0.06 * S + frac * Math.max(0.08 * S, (L.cylTopY - L.cylBotY) - 0.12 * S);
    const band = makeMesh(`tank_rib_band_${b + 1}`, bandRingGeo, matFoil);
    band.position.set(0, bandY, 0);
    animGroup.add(band);

    for (const sx of [-1, 1]) {
      const clampBlk = makeMesh(`tank_band_clamp_${b + 1}_${sx > 0 ? 'l' : 'r'}`, clampBlockGeo, matFrame);
      clampBlk.position.set(sx * (L.rTank + 0.024 * S), bandY, 0);
      animGroup.add(clampBlk);
    }
  }
  bandRingGeo.dispose();
  clampBlockGeo.dispose();

  // Front Hazard & Spec Stencil Decal (conformed to cylindrical vessel belt)
  const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 4, 24);
      ctx2d.lineTo(x - 14, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 28, w - 12, h - 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MONOPROP', w * 0.5, 68, w - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('N2H4 // 3.2 MPa', w * 0.5, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tank_hazard_stencil', vesselMesh, matHazardDecal, [0.38 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Top Bulkhead Docking Cap & Rotary Pressure-Equalizer Vent Ring (rotor_pivot)
  const topCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.64, 0],
    [L.rTank * 0.64, 0.05 * S],
    [L.rTank * 0.52, 0.10 * S],
    [L.rTank * 0.46, 0.15 * S],
    [0, 0.15 * S]
  ], 18);
  const topCollar = markNamedPart(makeMesh('tank_top_collar', topCollarGeo, matFrame));
  topCollar.position.set(0, L.vesselTopY - 0.03 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topCapY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.022 * S, 8, 20);
  rotorRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('tank_vent_rotor_ring', rotorRingGeo, matTopRotor)));
  rotorRingGeo.dispose();

  const rotorHubGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.085 * S, -0.025 * S],
    [0.095 * S, 0.022 * S],
    [0.068 * S, 0.045 * S],
    [0, 0.045 * S]
  ], 14);
  rotorPivot.add(makeMesh('tank_vent_rotor_hub', rotorHubGeo, matTopRotor));
  rotorHubGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, L.rRotor * 0.92, 0.006 * S, 1, 2.6));
  for (let v = 0; v < 6; v++) {
    const ang = (v / 6) * Math.PI * 2;
    const vane = makeMesh(`tank_vent_vane_${v + 1}`, vaneGeo, matTopRotor);
    vane.position.set(Math.sin(ang) * (L.rRotor * 0.52), 0, Math.cos(ang) * (L.rRotor * 0.52));
    vane.rotation.y = ang;
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  // Asymmetric Top-Left Status Beacon (strictly outside rotor_pivot 360-deg sweep)
  const beaconX = 0.29 * S;
  const beaconZ = -0.14 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.046 * S, 0.048 * S], [0.034 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  const beaconBase = makeMesh('tank_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(beaconX, L.vesselTopY - 0.055 * S, beaconZ);
  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false));
  beaconDome.position.set(beaconX, L.vesselTopY + 0.018 * S, beaconZ);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 5. Front Telemetry Manifold, Circular Pressure Gauge & Rotary Isolation Valve
  const manifoldW = 0.44 * S;
  const manifoldH = 0.28 * S;
  const manifoldD = 0.16 * S;
  const manifoldGeo = makeRecessedPanel(manifoldW, manifoldH, manifoldD, 0.032 * S, 0.035 * S, 0.012 * S, { face: '+z' });
  const manifoldBox = markNamedPart(makeMesh('tank_front_manifold', manifoldGeo, matFrame));
  manifoldBox.position.set(0, L.manifoldY, L.manifoldZ);
  animGroup.add(manifoldBox);
  manifoldGeo.dispose();

  // Circular Pressure Gauge (Left side of front manifold)
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [L.rGauge * 0.86, 0.036 * S], [0, 0.036 * S]
  ], 16);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('tank_gauge_bezel', gaugeBezelGeo, matFoil));
  gaugeBezel.position.set(-0.105 * S, L.manifoldY + 0.01 * S, L.manifoldZ + manifoldD * 0.5 - 0.022 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_tank_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('tank_pressure_gauge', gaugeBezel, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rotary Isolation Valve Wheel (Right side of front manifold)
  const valveX = 0.115 * S;
  const valveZ = L.manifoldZ + manifoldD * 0.5 + 0.062 * S;
  const stemGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  stemGeo.rotateX(Math.PI * 0.5);
  const valveStem = makeMesh('tank_valve_stem', stemGeo, matFrame);
  valveStem.position.set(valveX, L.manifoldY + 0.01 * S, L.manifoldZ + manifoldD * 0.5 - 0.03 * S);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [valveX, L.manifoldY + 0.01 * S, valveZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const valveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, L.rValve, L.rValve * 0.78, 0.44),
    0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  valvePivot.add(markNamedPart(makeMesh('tank_valve_wheel', valveCogGeo, matValve)));
  valveCogGeo.dispose();

  const valveHubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  valveHubGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('tank_valve_hub', valveHubGeo, matFoil));
  valveHubGeo.dispose();

  // 6. Asymmetric Sight-Glass Propellant Level Column (Right-Front Shoulder)
  const sightAng = -0.68;
  const sightR = L.rTank + 0.038 * S;
  const sightX = Math.sin(sightAng) * sightR;
  const sightZ = Math.cos(sightAng) * sightR;
  const sightH = Math.max(0.28 * S, (L.cylTopY - L.cylBotY) * 0.78);
  const sightMidY = (L.cylBotY + L.cylTopY) * 0.5;

  const fluidGeo = makeLatheProfile([
    [0, -sightH * 0.46], [0.022 * S, -sightH * 0.46], [0.022 * S, sightH * 0.34], [0, sightH * 0.34]
  ], 10);
  const fluidCol = markNamedPart(makeMesh('tank_propellant_level', fluidGeo, matGlow, false));
  fluidCol.position.set(sightX, sightMidY, sightZ);
  animGroup.add(fluidCol);
  fluidGeo.dispose();

  const glassTubeGeo = makeLatheProfile([
    [0, -sightH * 0.5], [0.036 * S, -sightH * 0.5], [0.036 * S, sightH * 0.5], [0, sightH * 0.5]
  ], 12);
  const glassTube = markNamedPart(makeMesh('tank_sight_glass', glassTubeGeo, matGlass, false));
  glassTube.position.set(sightX, sightMidY, sightZ);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  for (const [eIdx, ey] of [[1, sightMidY - sightH * 0.5], [2, sightMidY + sightH * 0.5]]) {
    const innerX = Math.sin(sightAng) * (L.rTank - 0.025 * S);
    const innerZ = Math.cos(sightAng) * (L.rTank - 0.025 * S);
    const elbowGeo = makeTaperedTube([[innerX, ey, innerZ], [sightX, ey, sightZ]], 0.028 * S, 8, 8);
    animGroup.add(makeMesh(`tank_sight_elbow_${eIdx}`, elbowGeo, matFoil));
    elbowGeo.dispose();
  }

  // 7. Side Cryogenic Pipe Manifold Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.038 * S],
    [0.112 * S, 0.038 * S],
    [0.112 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`tank_pipe_flange_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
    port.rotation.z = sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rTank + 0.12 * S), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 8. Rear (-Z) Cryogenic Transfer Conduits & Radiator Fin Stack (Back-3/4 Polish)
  for (const [pIdx, px] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const pipeGeo = makeTaperedTube([
      [px, L.footH + L.baseH - 0.01 * S, -(L.rTank + 0.045 * S)],
      [px, L.cylTopY + 0.02 * S, -(L.rTank + 0.045 * S)],
      [px * 0.72, L.vesselTopY - 0.06 * S, -(L.rTank * 0.55)]
    ], 0.026 * S, 14, 10);
    animGroup.add(makeMesh(`tank_rear_conduit_${pIdx}`, pipeGeo, matFoil));
    pipeGeo.dispose();
  }

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.028 * S, 0.095 * S, 0.007 * S, 1, 2.6));
  const finBaseY = L.cylBotY + 0.06 * S;
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`tank_rear_radiator_fin_${f + 1}`, rearFinGeo, matFrame);
    fin.position.set(0, finBaseY + f * 0.095 * S, -(L.rTank + 0.04 * S));
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  // 9. Optional Protective Exo-Frame Roll Cage (Controlled by hasRollCage knob)
  if (L.hasRollCage) {
    const topHaloY = L.cylTopY + 0.08 * S;
    const haloGeo = new THREE.TorusGeometry(L.rCage, 0.024 * S, 8, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    const topHalo = markNamedPart(makeMesh('tank_cage_top_halo', haloGeo, matFrame));
    topHalo.position.set(0, topHaloY, 0);
    animGroup.add(topHalo);
    haloGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.085 * S, 0.014 * S, 1, 2.6));
    const cageAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let c = 0; c < cageAngles.length; c++) {
      const a = cageAngles[c];
      const botX = Math.cos(a) * (L.baseW * 0.44);
      const botZ = Math.sin(a) * (L.baseD * 0.44);
      const topX = Math.cos(a) * L.rCage;
      const topZ = Math.sin(a) * L.rCage;
      makeStrutBetween(
        `tank_cage_strut_${c + 1}`,
        [botX, L.footH + L.baseH - 0.01 * S, botZ],
        [topX, topHaloY, topZ],
        0.024 * S,
        matFrame,
        { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
      );

      const bumper = makeMesh(`tank_cage_bumper_${c + 1}`, bumperGeo, matRubber);
      bumper.position.set(topX, topHaloY, topZ);
      bumper.rotation.y = -a;
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rTank + 0.12 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rTank + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topCapY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_thruster']
  });

  addAutoCollider(animGroup, {
    name: 'col_monopropellant_tank',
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