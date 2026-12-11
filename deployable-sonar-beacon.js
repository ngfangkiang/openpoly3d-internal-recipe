// Asset: deployable_sonar_beacon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Deployable tactical acoustic sonar beacon with hinged tripod outriggers and spinning 3-way transducer head.

export const meta = {
  id: 'deployable_sonar_beacon',
  name: 'Deployable Sonar Beacon',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'deployable_legs', 'sonar_ping', 'customizable_colorway'],
  sceneTags: ['sonar', 'beacon', 'radar', 'deployable', 'scifi', 'tactical', 'sensor', 'space'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left umbilical power and data coupler on lower armored hull',
    port_b: 'Right umbilical power and data coupler on lower armored hull',
    vfx_emitter: 'Top acoustic transducer apex for sonar ping wave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'deep_abyss',
      options: ['deep_abyss', 'rescue_orange', 'stealth_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.98,
      max: 1.58,
      step: 0.04
    },
    hasTelemetryRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Deep Abyss Active',
      values: { colorway: 'deep_abyss', accentColor: '', mastHeight: 1.28, hasTelemetryRig: true, deployAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stowed Unit',
      values: { colorway: 'stealth_navy', accentColor: '', mastHeight: 0.98, hasTelemetryRig: false, deployAmount: 0.2, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Rescue Array',
      values: { colorway: 'rescue_orange', accentColor: '', mastHeight: 1.58, hasTelemetryRig: true, deployAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Sonar Ping',
      values: { colorway: 'deep_abyss', accentColor: '#00E5FF', mastHeight: 1.32, hasTelemetryRig: true, deployAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Recon Beacon',
      values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', mastHeight: 1.16, hasTelemetryRig: false, deployAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_relay_drone',
    'abyssal_supply_pod',
    'portable_generator_unit',
    'orbital_sensor_mast'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['deep_abyss', 'rescue_orange', 'stealth_navy'], 'deep_abyss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.98, 1.58, 1.28);
  const hasTelemetryRig = options.hasTelemetryRig !== undefined ? Boolean(options.hasTelemetryRig) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasTelemetryRig, deployAmount, nightMode, scale: scaleVal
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
    deep_abyss:    { hull: '#2B5B78', trim: '#D4A24C', dark: '#2E343E', rubber: '#22262E', chrome: '#C4D0DC', glow: '#00E5FF' },
    rescue_orange: { hull: '#D96428', trim: '#E8E2D4', dark: '#323842', rubber: '#24272D', chrome: '#C8D2DC', glow: '#FF9E2C' },
    stealth_navy:  { hull: '#38465C', trim: '#7E8E9F', dark: '#232830', rubber: '#1C1F26', chrome: '#AEB8C4', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.deep_abyss;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mastDeployDrop = (1.0 - deployAmount) * 0.14 * S;
  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    rBase: 0.25 * S,
    baseH: 0.14 * S,
    rHull: 0.235 * S,
    hullTopY: 0.62 * S,
    legPivotY: 0.24 * S,
    rLegMount: 0.22 * S,
    legOutZ: 0.30 * S,
    footPadH: 0.044 * S,
    bezelW: 0.24 * S,
    bezelH: 0.24 * S,
    bezelD: 0.072 * S,
    bezelBorder: 0.024 * S,
    bezelRecess: 0.028 * S,
    rGauge: 0.056 * S,
    mastTopY: Math.max(0.84 * S, (mastHeight * S) - mastDeployDrop),
    rMastOuter: 0.088 * S,
    rMastInner: 0.052 * S,
    rRotor: 0.145 * S,
    rotorDishOut: 0.225 * S,
    rDish: 0.068 * S,
    rotorCrownY: 0.26 * S
  });

  const matHull = makeMat('mat_sonar_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.38, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sonar_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matDark = makeMat('mat_sonar_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_sonar_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_sonar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sonar_glass', 'glass_clear', {
    color: '#9BE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_sonar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRadarDecal = makeCanvasDecal('mat_sonar_radar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09161E';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.54;
    const rMax = w * 0.36;
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.32)';
    ctx2d.lineWidth = 4;
    for (const frac of [0.34, 0.66, 1.0]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax, cy); ctx2d.lineTo(cx + rMax, cy);
    ctx2d.moveTo(cx, cy - rMax); ctx2d.lineTo(cx, cy + rMax);
    ctx2d.stroke();
    const grad = ctx2d.createRadialGradient(cx, cy, 4, cx, cy, rMax);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0.65)');
    grad.addColorStop(1, 'rgba(0, 229, 255, 0.08)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.arc(cx, cy, rMax, -1.15, -0.35);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#7CFFF4';
    for (const [bx, by, br] of [[0.64, 0.42, 8], [0.36, 0.64, 6], [0.58, 0.68, 5]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * bx, h * by, br, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#9BE4FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SONAR ACTIVE', w * 0.5, 42, w - 40);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.24, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDepthGauge = makeCanvasDecal('mat_sonar_depth_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151B22';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -0.4, 0.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, h * 0.78, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.deep_abyss;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sonar_hull) matByName.mat_sonar_hull.color.set(p.hull);
    if (matByName.mat_sonar_trim) matByName.mat_sonar_trim.color.set(p.trim);
    if (matByName.mat_sonar_dark) matByName.mat_sonar_dark.color.set(p.dark);
    if (matByName.mat_sonar_chrome) matByName.mat_sonar_chrome.color.set(p.chrome);
    if (matByName.mat_sonar_rubber) matByName.mat_sonar_rubber.color.set(p.rubber);
    if (matByName.mat_sonar_glow) {
      matByName.mat_sonar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sonar_glow, gHex, 0.34);
      setNightEmissive(matByName.mat_sonar_glow, gHex, 1.55);
    }
    if (matByName.mat_sonar_radar_decal) {
      setDayEmissive(matByName.mat_sonar_radar_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_sonar_radar_decal, gHex, 1.15);
    }
    if (matByName.mat_sonar_depth_gauge) {
      setDayEmissive(matByName.mat_sonar_depth_gauge, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_sonar_depth_gauge, gHex, 0.75);
    }
  });

  // --- 1. Central Hydro-Ballast Base & Rubber Bumper ---
  const baseSumpGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase, 0.03 * S],
    [L.rBase, L.baseH * 0.72],
    [L.rBase * 0.90, L.baseH],
    [0, L.baseH]
  ], 16);
  const baseSump = markNamedPart(makeMesh('beacon_ballast_sump', baseSumpGeo, matDark));
  animGroup.add(baseSump);
  baseSumpGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rBase * 0.97, 0.026 * S, 8, 20);
  bumperGeo.rotateX(Math.PI * 0.5);
  const bumper = markNamedPart(makeMesh('beacon_rubber_bumper', bumperGeo, matRubber));
  bumper.position.set(0, 0.055 * S, 0);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const boltGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`beacon_base_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.sin(a) * L.rBase * 0.82, L.baseH + 0.006 * S, Math.cos(a) * L.rBase * 0.82);
    bolt.rotation.y = a;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- 2. Main Armored Pressure Hull ---
  const hullGeo = makeLatheProfile([
    [0, L.baseH - 0.02 * S],
    [L.rHull * 0.96, L.baseH - 0.02 * S],
    [L.rHull, L.baseH + 0.04 * S],
    [L.rHull * 1.02, 0.36 * S],
    [L.rHull * 0.94, 0.54 * S],
    [L.rHull * 0.80, L.hullTopY],
    [0, L.hullTopY]
  ], 16);
  const hullMesh = markNamedPart(makeMesh('beacon_pressure_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.hullTopY - 0.03 * S],
    [L.rHull * 0.86, L.hullTopY - 0.03 * S],
    [L.rHull * 0.86, L.hullTopY + 0.028 * S],
    [L.rHull * 0.72, L.hullTopY + 0.048 * S],
    [0, L.hullTopY + 0.048 * S]
  ], 16);
  const topCollar = markNamedPart(makeMesh('beacon_upper_collar', collarGeo, matTrim));
  animGroup.add(topCollar);
  collarGeo.dispose();

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.36 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const rib = makeMesh(`beacon_hull_buttress_${i + 1}`, buttressGeo, matDark);
    rib.position.set(Math.sin(ang) * (L.rHull - 0.012 * S), 0.36 * S, Math.cos(ang) * (L.rHull - 0.012 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  buttressGeo.dispose();

  // Shoulder lifting handles (+X / -X)
  const handleCurve = [[0, 0.05 * S, -0.055 * S], [0.055 * S, 0.035 * S, -0.045 * S], [0.055 * S, 0.035 * S, 0.045 * S], [0, 0.05 * S, 0.055 * S]];
  for (const sgn of [-1, 1]) {
    const pts = handleCurve.map(([x, y, z]) => [sgn * x, y, z]);
    const hGeo = makeTaperedTube(pts, 0.013 * S, 10, 8);
    const handle = makeMesh(`beacon_carry_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matChrome);
    handle.position.set(sgn * (L.rHull * 0.78), 0.54 * S, 0);
    animGroup.add(handle);
    hGeo.dispose();
  }

  // Side umbilical power/data coupler ports (+X / -X)
  const portGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.058 * S, -0.02 * S],
    [0.058 * S, 0.028 * S],
    [0.042 * S, 0.028 * S],
    [0.042 * S, 0.058 * S],
    [0, 0.058 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`beacon_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matTrim);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rHull * 0.96), 0.38 * S, 0);
    animGroup.add(port);
  }
  portGeo.dispose();

  // --- 3. Front Sonar Display Bay & Depth Gauge (+Z) ---
  const bezelZ = L.rHull * 0.88;
  const bezelY = 0.42 * S;
  const bezelGeo = makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, L.bezelBorder, L.bezelRecess, 0.008 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('beacon_display_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, bezelY, bezelZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const innerW = L.bezelW - L.bezelBorder * 2.1;
  const innerH = L.bezelH - L.bezelBorder * 2.1;
  const screenPlateGeo = makeRoundedBox(innerW, innerH, 0.010 * S, 0.003 * S, 1, 2.4);
  const screenPlate = makeMesh('beacon_screen_plate', screenPlateGeo, matDark);
  screenPlate.position.set(0, bezelY, bezelZ + L.bezelD * 0.5 - L.bezelRecess + 0.006 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('beacon_sonar_screen', screenPlate, matRadarDecal, [innerW * 0.94, innerH * 0.94], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(innerW * 0.98, innerH * 0.98, 0.006 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('beacon_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, bezelY, bezelZ + L.bezelD * 0.5 - 0.006 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Circular depth/pressure dial gauge below display (+Z)
  const gaugeGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rGauge * 1.08, -0.024 * S],
    [L.rGauge * 1.08, 0.020 * S],
    [L.rGauge, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  gaugeGeo.rotateX(Math.PI * 0.5);
  const gaugeMesh = markNamedPart(makeMesh('beacon_depth_gauge', gaugeGeo, matTrim));
  gaugeMesh.position.set(0, 0.21 * S, L.rHull * 0.96);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  mountSurfaceDecal('beacon_depth_decal', gaugeMesh, matDepthGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 4. Rear Service Hatch & Heat-Sink Fins (-Z back_34 polish) ---
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.036 * S, 0.009 * S, 2, L.smoothness));
  const rearHatch = markNamedPart(makeMesh('beacon_rear_hatch', rearHatchGeo, matDark));
  rearHatch.position.set(0, 0.44 * S, -L.rHull * 0.93);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const finGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`beacon_rear_fin_${f + 1}`, finGeo, matChrome);
    fin.position.set(0, 0.37 * S + f * 0.044 * S, -L.rHull * 0.93 - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- 5. Deployable Hinged Tripod Stabilizer Legs (3x radial outriggers) ---
  const foldRotX = -(1.0 - deployAmount) * 1.32;
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footPadH, 0.135 * S, 0.012 * S, 2, L.smoothness));
  const footTopCapGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.098 * S, 0.008 * S, 1, 2.4);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.062 * S, 0.056 * S, 0.009 * S, 1, 2.5));

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const legMount = makeGroup(`beacon_leg_mount_${i + 1}`);
    legMount.rotation.y = ang;
    animGroup.add(legMount);

    const clevis = makeMesh(`beacon_leg_clevis_${i + 1}`, clevisGeo, matTrim);
    clevis.position.set(0, L.legPivotY, L.rLegMount);
    legMount.add(clevis);

    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${i + 1}_pivot`, legMount, [0, L.legPivotY, L.rLegMount], {
      role: 'stabilizer_leg',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-78, 0] },
      defaultOpenRatio: deployAmount
    }));
    const legOffset = makeOffsetGroup(legPivot, `leg_${i + 1}_deploy_offset`, { rot: [foldRotX, 0, 0] });

    const footY = -L.legPivotY + L.footPadH * 0.5;
    makeStrutBetween(
      `beacon_leg_strut_${i + 1}`,
      [0, 0.012 * S, -0.012 * S],
      [0, footY + 0.018 * S, L.legOutZ],
      [0.028 * S, 0.022 * S],
      matHull,
      { embed: 0.016 * S, radialSeg: 8, parent: legOffset }
    );
    makeStrutBetween(
      `beacon_leg_brace_${i + 1}`,
      [0, -0.048 * S, -0.010 * S],
      [0, footY + 0.042 * S, L.legOutZ * 0.72],
      0.014 * S,
      matChrome,
      { embed: 0.014 * S, radialSeg: 8, parent: legOffset }
    );

    const pad = makeMesh(`beacon_leg_footpad_${i + 1}`, footPadGeo, matRubber);
    pad.position.set(0, footY, L.legOutZ);
    legOffset.add(pad);

    const padCap = makeMesh(`beacon_leg_footcap_${i + 1}`, footTopCapGeo, matTrim);
    padCap.position.set(0, footY + L.footPadH * 0.5 + 0.008 * S, L.legOutZ);
    legOffset.add(padCap);
  }
  footPadGeo.dispose();
  footTopCapGeo.dispose();
  clevisGeo.dispose();

  // --- 6. Optional Asymmetric Telemetry Pod & Whip Antenna (Outside 360-deg rotor sweep!) ---
  if (hasTelemetryRig) {
    const podX = -(L.rHull + 0.045 * S);
    const podZ = -0.05 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.24 * S, 0.14 * S, 0.016 * S, 2, L.smoothness));
    const pod = markNamedPart(makeMesh('beacon_telemetry_pod', podGeo, matHull));
    pod.position.set(podX, 0.42 * S, podZ);
    animGroup.add(pod);
    podGeo.dispose();

    const bracketGeo = makeRoundedBox(0.05 * S, 0.16 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    const bracket = makeMesh('beacon_telemetry_bracket', bracketGeo, matDark);
    bracket.position.set(podX + 0.04 * S, 0.42 * S, podZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const antBaseGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const antBase = makeMesh('beacon_whip_base', antBaseGeo, matTrim);
    antBase.position.set(podX - 0.028 * S, 0.535 * S, podZ - 0.02 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const whipTopY = L.mastTopY + 0.18 * S;
    makeStrutBetween(
      'beacon_whip_antenna',
      [podX - 0.028 * S, 0.56 * S, podZ - 0.02 * S],
      [podX - 0.042 * S, whipTopY, podZ - 0.03 * S],
      [0.011 * S, 0.0045 * S],
      matChrome,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const whipTip = makeMesh('beacon_whip_tip', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
    whipTip.position.set(podX - 0.042 * S, whipTopY + 0.006 * S, podZ - 0.03 * S);
    animGroup.add(whipTip);
  }

  // --- 7. Telescoping Pneumatic Mast ---
  const sleeveTopY = L.hullTopY + (L.mastTopY - L.hullTopY) * 0.52;
  const sleeveGeo = makeLatheProfile([
    [0, L.hullTopY - 0.02 * S],
    [L.rMastOuter * 1.15, L.hullTopY - 0.02 * S],
    [L.rMastOuter, L.hullTopY + 0.04 * S],
    [L.rMastOuter, sleeveTopY],
    [L.rMastOuter * 1.14, sleeveTopY + 0.015 * S],
    [L.rMastOuter * 1.14, sleeveTopY + 0.048 * S],
    [L.rMastOuter * 0.85, sleeveTopY + 0.062 * S],
    [0, sleeveTopY + 0.062 * S]
  ], 14);
  const mastSleeve = markNamedPart(makeMesh('beacon_mast_sleeve', sleeveGeo, matDark));
  animGroup.add(mastSleeve);
  sleeveGeo.dispose();

  const innerMastGeo = makeLatheProfile([
    [0, sleeveTopY - 0.04 * S],
    [L.rMastInner, sleeveTopY - 0.04 * S],
    [L.rMastInner, L.mastTopY + 0.025 * S],
    [0, L.mastTopY + 0.025 * S]
  ], 14);
  const mastShaft = markNamedPart(makeMesh('beacon_mast_shaft', innerMastGeo, matChrome));
  animGroup.add(mastShaft);
  innerMastGeo.dispose();

  // --- 8. Continuous Rotating 3-Way Acoustic Sonar Head (rotor_pivot) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.mastTopY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorDrumGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rRotor * 0.82, -0.02 * S],
    [L.rRotor, 0.02 * S],
    [L.rRotor, 0.088 * S],
    [L.rRotor * 0.86, 0.105 * S],
    [0, 0.105 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('sonar_rotor_drum', rotorDrumGeo, matDark)));
  rotorDrumGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 0.42, 0.008 * S],
    [L.rDish, 0.046 * S],
    [L.rDish * 0.90, 0.056 * S],
    [L.rDish * 0.36, 0.024 * S],
    [0, 0.018 * S]
  ], 14);
  dishGeo.rotateX(Math.PI * 0.5);
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.10 * S, 0.007 * S, 1, 2.4));
  const lensGeo = new THREE.SphereGeometry(L.rDish * 0.36, 10, 8);

  for (let t = 0; t < 3; t++) {
    const a = (t / 3) * Math.PI * 2;
    const tx = Math.sin(a);
    const tz = Math.cos(a);

    const arm = makeMesh(`sonar_transducer_arm_${t + 1}`, armGeo, matTrim);
    arm.position.set(tx * (L.rRotor + 0.03 * S), 0.054 * S, tz * (L.rRotor + 0.03 * S));
    arm.rotation.y = a;
    rotorPivot.add(arm);

    const dish = makeMesh(`sonar_acoustic_dish_${t + 1}`, dishGeo, matHull);
    dish.position.set(tx * L.rotorDishOut, 0.054 * S, tz * L.rotorDishOut);
    dish.rotation.y = a;
    rotorPivot.add(dish);

    const lens = makeMesh(`sonar_piezo_lens_${t + 1}`, lensGeo, matGlow, false);
    lens.position.set(tx * (L.rotorDishOut + 0.024 * S), 0.054 * S, tz * (L.rotorDishOut + 0.024 * S));
    rotorPivot.add(lens);

    // Protective titanium roll-cage hoop arching over the core
    const hoopPts = [
      [tx * (L.rRotor * 0.92), 0.065 * S, tz * (L.rRotor * 0.92)],
      [tx * (L.rRotor * 1.12), 0.165 * S, tz * (L.rRotor * 1.12)],
      [tx * (L.rRotor * 0.62), L.rotorCrownY, tz * (L.rRotor * 0.62)]
    ];
    const hoopGeo = makeTaperedTube(hoopPts, 0.013 * S, 10, 8);
    rotorPivot.add(makeMesh(`sonar_cage_hoop_${t + 1}`, hoopGeo, matChrome));
    hoopGeo.dispose();
  }
  dishGeo.dispose();
  armGeo.dispose();
  lensGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rRotor * 0.64, 0.016 * S, 8, 18);
  crownRingGeo.rotateX(Math.PI * 0.5);
  const crownRing = makeMesh('sonar_crown_ring', crownRingGeo, matTrim);
  crownRing.position.set(0, L.rotorCrownY, 0);
  rotorPivot.add(crownRing);
  crownRingGeo.dispose();

  // Central Energy Core (core_pivot) + Protective Glass Dome
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.165 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  crystalGeo.scale(0.88, 1.28, 0.88);
  corePivot.add(markNamedPart(makeMesh('sonar_piezo_core', crystalGeo, matGlow, false)));
  crystalGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0.095 * S],
    [0.092 * S, 0.095 * S],
    [0.092 * S, 0.215 * S],
    [0.072 * S, 0.255 * S],
    [0, 0.268 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('sonar_core_dome', domeGeo, matGlass, false)));
  domeGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, L.rotorCrownY - 0.008 * S],
    [0.078 * S, L.rotorCrownY - 0.008 * S],
    [0.064 * S, L.rotorCrownY + 0.032 * S],
    [0, L.rotorCrownY + 0.038 * S]
  ], 14);
  rotorPivot.add(makeMesh('sonar_top_cap', topCapGeo, matDark));
  topCapGeo.dispose();

  const strobe = makeMesh('sonar_apex_strobe', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
  strobe.position.set(0, L.rotorCrownY + 0.048 * S, 0);
  rotorPivot.add(strobe);

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-(L.rHull * 0.96 + 0.058 * S), 0.38 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rHull * 0.96 + 0.058 * S, 0.38 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_emitter', rotorPivot, [0, L.rotorCrownY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider([baseSump, hullMesh, mastSleeve], {
    name: 'col_beacon_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_sonar_head',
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