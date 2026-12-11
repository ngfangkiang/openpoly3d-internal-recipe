// Asset: rocket_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Spacecraft re-entry ablative heat shield on an aerospace test & alignment cradle.

export const meta = {
  id: 'rocket_heat_shield',
  name: 'Rocket Heat Shield',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['space', 'rocket', 'heat_shield', 'aerospace', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left coolant manifold flange on rear test cradle housing',
    port_b: 'Right coolant manifold flange on rear test cradle housing',
    umbilical_port: 'Center rear umbilical docking hub on rotating heat shield bulkhead'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_ceramic',
      options: ['orbital_ceramic', 'mars_ablative', 'gold_foil_titan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    tileSegments: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 4
    },
    hasAeroPetals: {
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
      label: 'Orbital Ceramic Shield',
      values: { colorway: 'orbital_ceramic', accentColor: '', shieldDiameter: 1.50, tileSegments: 12, hasAeroPetals: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Probe Shield',
      values: { colorway: 'mars_ablative', accentColor: '', shieldDiameter: 1.15, tileSegments: 8, hasAeroPetals: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Titan Aeroshell',
      values: { colorway: 'gold_foil_titan', accentColor: '', shieldDiameter: 1.85, tileSegments: 16, hasAeroPetals: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Re-Entry Thermal Glow',
      values: { colorway: 'orbital_ceramic', accentColor: '#FF9E2C', shieldDiameter: 1.55, tileSegments: 12, hasAeroPetals: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mars Clean Dish',
      values: { colorway: 'mars_ablative', accentColor: '#00E5FF', shieldDiameter: 1.65, tileSegments: 16, hasAeroPetals: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_thruster_nozzle',
    'orbital_docking_ring',
    'cryogenic_fuel_tank',
    'launch_gantry_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_ceramic', 'mars_ablative', 'gold_foil_titan'], 'orbital_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldDiameter = clamp(options.shieldDiameter, 1.15, 1.85, 1.50);
  const tileSegments = clampInt(options.tileSegments, 8, 16, 12);
  const hasAeroPetals = options.hasAeroPetals !== undefined ? Boolean(options.hasAeroPetals) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldDiameter, tileSegments, hasAeroPetals, nightMode, scale: S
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
    orbital_ceramic: { ablative: '#2C313A', rim: '#B8C4D0', housing: '#4A5260', base: '#22262E', glow: '#FF9E2C' },
    mars_ablative:   { ablative: '#6E3B2B', rim: '#C8A882', housing: '#3F4652', base: '#252930', glow: '#00E5FF' },
    gold_foil_titan: { ablative: '#343842', rim: '#D4A24C', housing: '#384454', base: '#20242B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShield = shieldDiameter * 0.5 * S;
  const petalSpan = hasAeroPetals ? 0.15 * S : 0.0;
  const rOuterMax = rShield + petalSpan;
  const baseH = 0.16 * S;
  const footH = 0.045 * S;
  const cradleW = Math.max(1.22 * S, rShield * 1.48);
  const cradleD = 1.06 * S;
  const axleY = footH + baseH + rOuterMax + 0.10 * S;
  const shieldZ = 0.16 * S;
  const driveZ = -0.26 * S;
  const rNose = rShield * 0.28;
  const rHub = rShield * 0.24;
  const dishDepth = 0.24 * S;
  const consoleX = -(cradleW * 0.5 - 0.14 * S);
  const consoleZ = driveZ - 0.12 * S;

  const L = strictLayout({
    S, rShield, petalSpan, rOuterMax, baseH, footH, cradleW, cradleD,
    axleY, shieldZ, driveZ, rNose, rHub, dishDepth, consoleX, consoleZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;

  const matBase = makeMat('mat_shield_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matAblative = makeMat('mat_shield_ablative', 'primary_surface', {
    color: pal.ablative, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave', aoAxis: 'radial_z'
  });
  const matHousing = makeMat('mat_shield_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
    color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matHardware = makeMat('mat_shield_hardware', 'metal_hardware', {
    color: pal.rim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_shield_thermal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_ceramic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_base) matByName.mat_shield_base.color.set(p.base);
    if (matByName.mat_shield_ablative) matByName.mat_shield_ablative.color.set(p.ablative);
    if (matByName.mat_shield_housing) matByName.mat_shield_housing.color.set(p.housing);
    if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
    if (matByName.mat_shield_hardware) matByName.mat_shield_hardware.color.set(p.rim);
    if (matByName.mat_shield_thermal_glow) {
      matByName.mat_shield_thermal_glow.color.set(g);
      setDayEmissive(matByName.mat_shield_thermal_glow, g, 0.24);
      setNightEmissive(matByName.mat_shield_thermal_glow, g, 1.55);
    }
  });

  // ---- 1. Static Aerospace Cradle & Rear Drive Housing ----
  const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.baseH, L.cradleD, 0.028 * S, 2, smoothVal));
  const baseSlab = markNamedPart(makeMesh('shield_cradle_base', baseSlabGeo, matHousing));
  baseSlab.position.set(0, L.footH + L.baseH * 0.5, -0.14 * S);
  animGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const footGeo = makeRoundedBox(0.22 * S, L.footH + 0.012 * S, 0.22 * S, 0.014 * S, 1, 2.6);
  const boltGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cradleW * 0.5 - 0.14 * S);
      const fz = -0.14 * S + sz * (L.cradleD * 0.5 - 0.14 * S);
      const foot = makeMesh(`shield_cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`shield_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(fx, L.footH + L.baseH + 0.010 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const driveH = L.axleY - (L.footH + L.baseH) + 0.24 * S;
  const driveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, driveH, 0.44 * S, 0.036 * S, 2, smoothVal, 0.92));
  const driveHousing = markNamedPart(makeMesh('shield_drive_housing', driveBoxGeo, matHousing));
  driveHousing.position.set(0, L.footH + L.baseH + driveH * 0.5 - 0.02 * S, L.driveZ);
  animGroup.add(driveHousing);
  driveBoxGeo.dispose();

  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, driveH * 0.86, 0.26 * S, 0.020 * S, 2, smoothVal, 0.84));
  for (const sx of [-1, 1]) {
    const stanchion = makeMesh(`shield_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matHousing);
    stanchion.position.set(sx * 0.36 * S, L.footH + L.baseH + driveH * 0.41, L.driveZ);
    animGroup.add(stanchion);

    makeStrutBetween(
      `shield_cradle_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cradleW * 0.42), L.footH + L.baseH, L.driveZ + 0.16 * S],
      [sx * 0.34 * S, L.axleY - 0.12 * S, L.driveZ],
      [0.036 * S, 0.030 * S],
      matHardware,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }
  stanchionGeo.dispose();

  const finGeo = makeRoundedBox(0.52 * S, 0.028 * S, 0.075 * S, 0.007 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`shield_cooling_fin_${i + 1}`, finGeo, matBase);
    fin.position.set(0, L.footH + L.baseH + 0.18 * S + i * 0.13 * S, L.driveZ - 0.23 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S], [0.11 * S, 0.036 * S],
    [0.11 * S, 0.15 * S], [0, 0.15 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`shield_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * 0.33 * S, L.footH + L.baseH + 0.28 * S, L.driveZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, -0.04 * S], [0.22 * S, -0.04 * S], [0.22 * S, 0.08 * S],
    [0.16 * S, 0.12 * S], [0.16 * S, 0.36 * S], [0, 0.36 * S]
  ], 16);
  shaftGeo.rotateX(Math.PI * 0.5);
  const driveShaft = markNamedPart(makeMesh('shield_drive_shaft', shaftGeo, matHardware));
  driveShaft.position.set(0, L.axleY, L.driveZ + 0.14 * S);
  animGroup.add(driveShaft);
  shaftGeo.dispose();

  // ---- Asymmetric Side Telemetry Console (Strictly Outside Rotor Sweep) ----
  const consoleH = 0.54 * S;
  const consoleGeo = makeRecessedPanel(0.28 * S, consoleH, 0.24 * S, 0.032 * S, 0.03 * S, 0.012 * S, { upAxis: '+z' });
  const telemetryConsole = markNamedPart(makeMesh('shield_telemetry_console', consoleGeo, matHousing));
  telemetryConsole.position.set(L.consoleX, L.footH + L.baseH + consoleH * 0.5 - 0.015 * S, L.consoleZ);
  animGroup.add(telemetryConsole);
  consoleGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_shield_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-16C', w * 0.5, 58, w - 44);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('1850 K', w * 0.5, h - 42, w - 44);
  }, {
    width: 256, height: 384, transparent: false, roughness: 0.20, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('shield_telemetry_display', telemetryConsole, matScreenDecal, [0.19 * S, 0.34 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12);
  const beaconBase = makeMesh('shield_beacon_base', beaconBaseGeo, matHardware);
  beaconBase.position.set(L.consoleX, L.footH + L.baseH + consoleH - 0.018 * S, L.consoleZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
  const beaconMesh = markNamedPart(makeMesh('shield_status_beacon', beaconGeo, matGlow, false));
  beaconMesh.position.set(L.consoleX, L.footH + L.baseH + consoleH + 0.052 * S, L.consoleZ);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // ---- 2. Rotary Heat Shield Assembly (Centered at [0,0,0] on rotor_pivot) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.shieldZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Convex watertight ablative ceramic dish (revolved around Y, rotated to +Z so aoAxis:'radial_z' is exact)
  const dishPairs = [
    [0, -0.05 * S],
    [L.rShield * 0.92, -0.05 * S],
    [L.rShield * 0.99, 0.02 * S],
    [L.rShield * 0.95, 0.085 * S],
    [L.rShield * 0.78, 0.148 * S],
    [L.rShield * 0.52, 0.198 * S],
    [L.rShield * 0.26, 0.228 * S],
    [0, L.dishDepth]
  ];
  const dishGeo = makeLatheProfile(dishPairs, Math.max(24, tileSegments * 2));
  dishGeo.rotateX(Math.PI * 0.5);
  const dishMesh = markNamedPart(makeMesh('shield_ablative_dish', dishGeo, matAblative));
  rotorPivot.add(dishMesh);
  dishGeo.dispose();

  // Central reinforced stagnation nose cap
  const noseGeo = makeLatheProfile([
    [0, 0.17 * S],
    [L.rNose * 1.06, 0.17 * S],
    [L.rNose * 1.02, 0.225 * S],
    [L.rNose * 0.84, 0.268 * S],
    [0, 0.275 * S]
  ], 20);
  noseGeo.rotateX(Math.PI * 0.5);
  const noseCap = markNamedPart(makeMesh('shield_nose_cap', bakeConvexEdgeHighlight(noseGeo), matRim));
  rotorPivot.add(noseCap);
  noseGeo.dispose();

  const matNoseDecal = makeCanvasDecal('mat_shield_nose_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-01', w * 0.5, h * 0.54, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('shield_nose_decal', noseCap, matNoseDecal, [L.rNose * 1.48, L.rNose * 1.48], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: rotorPivot
  });

  // Outer notched titanium compression collar (gear-like docking ring)
  const rimPts = makeCogPoints(tileSegments, L.rShield * 1.045, L.rShield * 0.965, 0.36);
  const rimRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.078 * S, 0.012 * S, {
    axis: 'z', bevelSegments: 1,
    holes: [Array.from({ length: 24 }, (_, k) => {
      const a = (k / 24) * Math.PI * 2;
      return [Math.cos(a) * L.rShield * 0.87, Math.sin(a) * L.rShield * 0.87];
    })]
  }));
  const outerRim = markNamedPart(makeMesh('shield_outer_rim', rimRingGeo, matRim));
  outerRim.position.set(0, 0, -0.012 * S);
  rotorPivot.add(outerRim);
  rimRingGeo.dispose();

  // Mid thermal expansion ring & glowing re-entry stress collar
  const stressRingGeo = new THREE.TorusGeometry(L.rShield * 0.64, 0.016 * S, 8, 28);
  const stressRing = markNamedPart(makeMesh('shield_thermal_ring', stressRingGeo, matGlow, false));
  stressRing.position.set(0, 0, 0.168 * S);
  rotorPivot.add(stressRing);
  stressRingGeo.dispose();

  // Radial tile rib dividers & perimeter clamp lugs
  const ribLen = L.rShield * 0.64;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, ribLen, 0.036 * S, 0.007 * S, 1, 2.8));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (let i = 0; i < tileSegments; i++) {
    const ang = (i / tileSegments) * Math.PI * 2;
    const midR = L.rShield * 0.60;
    const rib = makeMesh(`shield_tile_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, 0.155 * S);
    rib.rotation.set(0, 0, ang - Math.PI * 0.5);
    rib.rotateX(0.24);
    rotorPivot.add(rib);

    const lugR = L.rShield * 0.94;
    const lug = makeMesh(`shield_rim_lug_${i + 1}`, lugGeo, matHousing);
    lug.position.set(Math.cos(ang) * lugR, Math.sin(ang) * lugR, 0.022 * S);
    lug.rotation.set(0, 0, ang - Math.PI * 0.5);
    rotorPivot.add(lug);
  }
  ribGeo.dispose();
  lugGeo.dispose();

  // Rear structural honeycomb bulkhead & umbilical hub (back_34 detail)
  const rearHubGeo = makeLatheProfile([
    [0, -0.14 * S], [L.rHub, -0.14 * S], [L.rHub * 1.12, -0.09 * S],
    [L.rHub * 1.12, -0.03 * S], [0, -0.03 * S]
  ], 16);
  rearHubGeo.rotateX(Math.PI * 0.5);
  const rearHub = markNamedPart(makeMesh('shield_rear_hub', bakeConvexEdgeHighlight(rearHubGeo), matRim));
  rotorPivot.add(rearHub);
  rearHubGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.rShield * 0.72, 0.075 * S, 0.010 * S, 1, 2.6));
  for (let r = 0; r < 6; r++) {
    const a = (r / 6) * Math.PI * 2 + Math.PI / 6;
    const rr = L.rShield * 0.54;
    const rRib = makeMesh(`shield_rear_rib_${r + 1}`, rearRibGeo, matHousing);
    rRib.position.set(Math.cos(a) * rr, Math.sin(a) * rr, -0.068 * S);
    rRib.rotation.set(0, 0, a - Math.PI * 0.5);
    rotorPivot.add(rRib);
  }
  rearRibGeo.dispose();

  // ---- 3. Optional Deployable Aero-Brake Thermal Petals (Structure Knob) ----
  if (hasAeroPetals) {
    const petalCount = 6;
    const petalPts = [
      [-0.16 * S, 0],
      [0.16 * S, 0],
      [0.11 * S, 0.19 * S],
      [-0.11 * S, 0.19 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.044 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
    }));
    const tipSensorGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6);

    for (let p = 0; p < petalCount; p++) {
      const ang = (p / petalCount) * Math.PI * 2;
      const baseR = L.rShield * 0.95;
      const petalGroup = new THREE.Group();
      petalGroup.name = `shield_petal_group_${p + 1}`;
      petalGroup.position.set(Math.cos(ang) * baseR, Math.sin(ang) * baseR, -0.010 * S);
      petalGroup.rotation.set(0, 0, ang - Math.PI * 0.5);

      const petalMesh = makeMesh(`shield_aero_petal_${p + 1}`, petalGeo, matAblative);
      petalMesh.rotation.x = -0.32;
      petalGroup.add(petalMesh);

      const tipMesh = makeMesh(`shield_petal_sensor_${p + 1}`, tipSensorGeo, matGlow, false);
      tipMesh.position.set(0, 0.155 * S, 0.068 * S);
      tipMesh.rotation.x = -0.32;
      petalGroup.add(tipMesh);

      rotorPivot.add(petalGroup);
    }
    petalGeo.dispose();
    tipSensorGeo.dispose();
  }

  // ---- 4. Sockets & Colliders ----
  addSocket('port_a', animGroup, [-0.48 * S, L.footH + L.baseH + 0.28 * S, L.driveZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.48 * S, L.footH + L.baseH + 0.28 * S, L.driveZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('umbilical_port', rotorPivot, [0, 0, -0.14 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_thruster']
  });

  addAutoCollider(animGroup, {
    name: 'col_shield_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_shield_dish',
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