// Asset: scifi_cryo_chamber | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (spinning top cryo-turbine + hinged front cryo canopy + glowing core)
// Features: hollow recessed stasis bay, ergonomic cradle, curved glass hatch, optional twin LN2 tanks, asymmetric ECG telemetry console

export const meta = {
  id: 'scifi_cryo_chamber',
  name: 'Sci-Fi Cryo Chamber',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['scifi', 'cryo', 'chamber', 'stasis', 'pod', 'space', 'machinery', 'lab'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryo-coolant intake flange for modular space-station pipe networks',
    port_b: 'Right cryo-coolant return flange for modular space-station pipe networks',
    interior_socket: 'Interior stasis cradle anchor for subject, relic, or frost status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'deep_navy', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.05,
      max: 2.65,
      step: 0.05
    },
    hasSideTanks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Stasis Pod',
      values: { colorway: 'orbital_white', accentColor: '', podHeight: 2.35, hasSideTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crew Sleeper',
      values: { colorway: 'deep_navy', accentColor: '', podHeight: 2.05, hasSideTanks: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Hazard Cryo Vault',
      values: { colorway: 'hazard_amber', accentColor: '', podHeight: 2.65, hasSideTanks: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Stasis Bay',
      values: { colorway: 'deep_navy', accentColor: '#00E5FF', podHeight: 2.40, hasSideTanks: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bio-Research Pod',
      values: { colorway: 'orbital_white', accentColor: '#3FB950', podHeight: 2.25, hasSideTanks: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_medbay_console',
    'cryo_coolant_manifold_pipe',
    'orbital_airlock_door',
    'bio_specimen_containment_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'deep_navy', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 2.05, 2.65, 2.35);
  const hasSideTanks = options.hasSideTanks !== undefined ? Boolean(options.hasSideTanks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasSideTanks, openAmount, nightMode, scale: scaleVal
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
    orbital_white: { hull: '#DCE4EC', frame: '#363E4A', steel: '#B8C4D0', cushion: '#2E4057', rubber: '#232830', glass: '#8FD3F4', glow: '#00E5FF' },
    deep_navy:     { hull: '#34455E', frame: '#222936', steel: '#A8B6C6', cushion: '#1E2D3D', rubber: '#1A1F26', glass: '#7CC6EB', glow: '#00E5FF' },
    hazard_amber:  { hull: '#C98A32', frame: '#2E343D', steel: '#C4B79C', cushion: '#3D352B', rubber: '#1F232A', glass: '#9ADAF0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = podHeight * S;
  const footH = 0.045 * S;
  const plinthH = 0.19 * S;
  const baseTopY = footH + plinthH;
  const crownH = 0.24 * S;
  const bayH = totalH - baseTopY - crownH;
  const bayW = 0.98 * S;
  const bayD = 0.78 * S;
  const baseW = bayW + 0.34 * S;
  const baseD = bayD + 0.30 * S;
  const bayMidY = baseTopY + bayH * 0.5;
  const bayFrontZ = bayD * 0.5;
  const hatchTopY = baseTopY + bayH - 0.055 * S;
  const hatchH = bayH - 0.11 * S;
  const hatchW = bayW - 0.13 * S;
  const rRotor = 0.25 * S;
  const rTank = 0.135 * S;
  const rFlange = 0.115 * S;
  const rCore = 0.068 * S;
  const rGauge = 0.062 * S;
  const rotorY = baseTopY + bayH + crownH * 0.88;
  const rotorZ = -0.06 * S;
  const flangeY = baseTopY + 0.42 * S;
  const flangeZ = -0.10 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, baseTopY, crownH,
    bayH, bayW, bayD, baseW, baseD, bayMidY, bayFrontZ,
    hatchTopY, hatchH, hatchW,
    rRotor, rTank, rFlange, rCore, rGauge,
    rotorY, rotorZ, flangeY, flangeZ,
    hasSideTanks
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.45;
  const matHull = makeMat('mat_cryo_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_cryo_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_cryo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_cryo_rotor', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matCushion = makeMat('mat_cryo_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_cryo_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cryo_hull) matByName.mat_cryo_hull.color.set(p.hull);
    if (matByName.mat_cryo_frame) matByName.mat_cryo_frame.color.set(p.frame);
    if (matByName.mat_cryo_steel) matByName.mat_cryo_steel.color.set(p.steel);
    if (matByName.mat_cryo_rotor) matByName.mat_cryo_rotor.color.set(p.steel);
    if (matByName.mat_cryo_cushion) matByName.mat_cryo_cushion.color.set(p.cushion);
    if (matByName.mat_cryo_rubber) matByName.mat_cryo_rubber.color.set(p.rubber);
    if (matByName.mat_cryo_glass) matByName.mat_cryo_glass.color.set(p.glass);
    if (matByName.mat_cryo_glow) {
      matByName.mat_cryo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cryo_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_cryo_glow, gHex, 1.50);
    }
    if (matByName.mat_cryo_telemetry) {
      setDayEmissive(matByName.mat_cryo_telemetry, gHex, 0.32);
      setNightEmissive(matByName.mat_cryo_telemetry, gHex, 1.25);
    }
  });

  // 1. Stepped Plinth Base & Anti-Vibration Feet
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH * 0.62, L.baseD, 0.026 * S, 2, smooth, 0.95));
  const plinthLower = markNamedPart(makeMesh('cryo_plinth_lower', plinthLowerGeo, matFrame));
  plinthLower.position.set(0, L.footH + L.plinthH * 0.31, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.10 * S, L.plinthH * 0.42, L.baseD - 0.08 * S, 0.022 * S, 2, smooth, 0.96));
  const plinthUpper = markNamedPart(makeMesh('cryo_plinth_upper', plinthUpperGeo, matHull));
  plinthUpper.position.set(0, L.footH + L.plinthH * 0.79, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const footGeo = makeRoundedBox(0.18 * S, L.footH + 0.012 * S, 0.18 * S, 0.016 * S, 1, 2.4);
  const boltGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cryo_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.41), L.footH * 0.5, sz * (L.baseD * 0.39));
      animGroup.add(foot);

      const bolt = makeMesh(`cryo_deck_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.43), L.footH + L.plinthH * 0.62 + 0.010 * S, sz * (L.baseD * 0.41));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.74, 0.095 * S, 0.22 * S, 0.016 * S, 2, 2.5, 0.92));
  const frontStep = markNamedPart(makeMesh('cryo_access_step', stepGeo, matRubber));
  frontStep.position.set(0, L.footH + 0.0475 * S, L.baseD * 0.5 + 0.075 * S);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cryo_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYO STASIS -196C', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 512, height: 96, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('cryo_step_stencil', frontStep, matHazardDecal, [L.bayW * 0.62, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hollow Armored Cryo Bay Shell & Stasis Interior
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW, L.bayH, L.bayD, 0.085 * S, L.bayD * 0.72, 0.024 * S, { upAxis: '+z' }
  ));
  const bayShell = markNamedPart(makeMesh('cryo_chamber_shell', bayGeo, matHull));
  bayShell.position.set(0, L.bayMidY, 0);
  animGroup.add(bayShell);
  bayGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.bayH * 0.88, L.bayD * 0.78, 0.018 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`cryo_side_armor_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.bayW * 0.5 + 0.016 * S), L.bayMidY, -0.03 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const stripGeo = makeRoundedBox(0.022 * S, L.bayH * 0.72, 0.022 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`cryo_glow_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.bayW * 0.5 - 0.042 * S), L.bayMidY, L.bayFrontZ + 0.006 * S);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  const cradleBackGeo = makeRoundedBox(L.bayW * 0.58, L.bayH * 0.74, 0.09 * S, 0.026 * S, 2, 2.3);
  const cradleBack = markNamedPart(makeMesh('cryo_stasis_cradle', cradleBackGeo, matCushion));
  cradleBack.position.set(0, L.bayMidY - 0.04 * S, -L.bayD * 0.14);
  cradleBack.rotation.x = -0.09;
  animGroup.add(cradleBack);
  cradleBackGeo.dispose();

  const headrestGeo = makeRoundedBox(L.bayW * 0.34, 0.18 * S, 0.11 * S, 0.032 * S, 2, 2.2);
  const headrest = makeMesh('cryo_headrest_pad', headrestGeo, matCushion);
  headrest.position.set(0, L.baseTopY + L.bayH * 0.78, -L.bayD * 0.12);
  animGroup.add(headrest);
  headrestGeo.dispose();

  const footplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.56, 0.048 * S, 0.24 * S, 0.012 * S, 1, 2.6));
  const footplate = makeMesh('cryo_interior_footplate', footplateGeo, matSteel);
  footplate.position.set(0, L.baseTopY + 0.105 * S, 0.04 * S);
  animGroup.add(footplate);
  footplateGeo.dispose();

  const yokeGeo = makeRoundedBox(0.085 * S, 0.22 * S, 0.18 * S, 0.022 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const yoke = makeMesh(`cryo_restraint_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matFrame);
    yoke.position.set(sx * (L.bayW * 0.24), L.baseTopY + L.bayH * 0.65, -0.04 * S);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // Energy Core Node (core_pivot) inside upper interior spine
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + L.bayH * 0.89, 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('cryo_emitter_core', coreCrystalGeo, matGlow, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.013 * S, 8, 16);
  coreRingGeo.rotateX(Math.PI * 0.5);
  const coreRing = makeMesh('cryo_emitter_ring', coreRingGeo, matSteel);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 3. Rear Heat Exchanger, Coolant Hoses & Service Plate (Back-3/4 Polish)
  const finGeo = makeRoundedBox(L.bayW * 0.72, 0.032 * S, 0.085 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`cryo_rear_fin_${i + 1}`, finGeo, matFrame);
    fin.position.set(0, L.baseTopY + 0.26 * S + i * (L.bayH * 0.115), -L.bayD * 0.5 - 0.036 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const servicePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.52, 0.24 * S, 0.042 * S, 0.012 * S, 1, 2.5));
  const servicePlate = markNamedPart(makeMesh('cryo_rear_service_plate', servicePlateGeo, matSteel));
  servicePlate.position.set(0, L.baseTopY + L.bayH * 0.85, -L.bayD * 0.5 - 0.018 * S);
  animGroup.add(servicePlate);
  servicePlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_cryo_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-IV // LN2', w * 0.5, h * 0.38, w * 0.84);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HIGH PRESSURE CRYO', w * 0.5, h * 0.70, w * 0.84);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('cryo_rear_serial_decal', servicePlate, matRearDecal, [L.bayW * 0.44, 0.19 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const hosePts = [
      [sx * (L.bayW * 0.30), L.baseTopY + 0.14 * S, -L.bayD * 0.5 + 0.01 * S],
      [sx * (L.bayW * 0.34), L.baseTopY + L.bayH * 0.42, -L.bayD * 0.5 - 0.11 * S],
      [sx * (L.bayW * 0.30), L.baseTopY + L.bayH * 0.82, -L.bayD * 0.5 - 0.06 * S],
      [sx * (L.bayW * 0.24), L.baseTopY + L.bayH + 0.03 * S, -L.bayD * 0.35]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [0.032 * S, 0.028 * S, 0.028 * S, 0.030 * S], 14, 8);
    const hose = makeMesh(`cryo_rear_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matRubber);
    animGroup.add(hose);
    hoseGeo.dispose();
  }

  // 4. Top Condenser Crown & Spinning Cryo-Turbine (rotor_pivot)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.96, L.crownH * 0.78, L.bayD * 0.88, 0.032 * S, 2, smooth, 0.88));
  const crownCap = markNamedPart(makeMesh('cryo_top_crown', crownGeo, matFrame));
  crownCap.position.set(0, L.baseTopY + L.bayH + L.crownH * 0.36, -0.05 * S);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [0, 0], [L.rRotor + 0.06 * S, 0], [L.rRotor + 0.06 * S, 0.085 * S],
    [L.rRotor + 0.025 * S, 0.095 * S], [L.rRotor + 0.025 * S, 0.025 * S],
    [0, 0.025 * S]
  ], 18);
  const shroud = markNamedPart(makeMesh('cryo_rotor_shroud', shroudGeo, matHull));
  shroud.position.set(0, L.baseTopY + L.bayH + L.crownH * 0.70, L.rotorZ);
  animGroup.add(shroud);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const hubGeo = makeLatheProfile([
    [0, -0.03 * S], [0.065 * S, -0.03 * S], [0.055 * S, 0.035 * S], [0, 0.045 * S]
  ], 12);
  rotorPivot.add(markNamedPart(makeMesh('cryo_rotor_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = makeRoundedBox(L.rRotor * 0.82, 0.016 * S, 0.062 * S, 0.005 * S, 1, 2.5);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`cryo_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(ang) * (L.rRotor * 0.46), 0.005 * S, Math.sin(ang) * (L.rRotor * 0.46));
    blade.rotation.set(0.32, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const beaconPedGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.046 * S, 0.055 * S], [0.036 * S, 0.070 * S], [0, 0.070 * S]
  ], 10);
  const beaconPed = makeMesh('cryo_beacon_pedestal', beaconPedGeo, matSteel);
  beaconPed.position.set(L.bayW * 0.38, L.baseTopY + L.bayH + L.crownH * 0.72, -0.22 * S);
  const beaconDome = makeMesh('cryo_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
  beaconDome.position.set(L.bayW * 0.38, L.baseTopY + L.bayH + L.crownH * 0.72 + 0.088 * S, -0.22 * S);
  animGroup.add(beaconPed, beaconDome);
  beaconPedGeo.dispose();

  // 5. Articulated Hinged Cryo Glass Canopy (lid_pivot -> lid_open_offset)
  const knuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.032 * S, -0.042 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cryo_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * (L.hatchW * 0.34), L.hatchTopY, L.bayFrontZ + 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchTopY, L.bayFrontZ + 0.012 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const glassGeo = makeCurvedPatch(L.hatchW * 0.92, L.hatchH * 0.88, 0.022 * S, 0.14 * S, 0.04 * S, {
    segX: 12, segY: 10, oval: 0.25
  });
  const glassMesh = markNamedPart(makeMesh('cryo_canopy_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, -L.hatchH * 0.5, 0.135 * S);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const collarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, 0.095 * S, 0.09 * S, 0.018 * S, 2, 2.4));
  const topCollar = markNamedPart(makeMesh('cryo_hatch_top_frame', collarBarGeo, matHull));
  topCollar.position.set(0, -0.042 * S, 0.048 * S);
  const botCollar = markNamedPart(makeMesh('cryo_hatch_bot_frame', collarBarGeo, matHull));
  botCollar.position.set(0, -L.hatchH + 0.042 * S, 0.048 * S);
  lidOffset.add(topCollar, botCollar);
  collarBarGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.hatchH - 0.06 * S, 0.068 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const mullion = makeMesh(`cryo_hatch_mullion_${sx > 0 ? 'l' : 'r'}`, mullionGeo, matFrame);
    mullion.position.set(sx * (L.hatchW * 0.47), -L.hatchH * 0.5, 0.044 * S);
    lidOffset.add(mullion);
  }
  mullionGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5));
  const handleBar = makeMesh('cryo_hatch_latch', handleBarGeo, matSteel);
  handleBar.position.set(0, -L.hatchH + 0.042 * S, 0.115 * S);
  const handleGlow = makeMesh('cryo_hatch_latch_glow', makeRoundedBox(0.14 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
  handleGlow.position.set(0, -L.hatchH + 0.042 * S, 0.144 * S);
  lidOffset.add(handleBar, handleGlow);
  handleBarGeo.dispose();

  // 6. Side Pipe Flanges (port_a, port_b) & Optional Twin Liquid-Nitrogen Tanks
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 1.28, 0], [L.rFlange * 1.28, 0.035 * S],
    [L.rFlange * 0.92, 0.035 * S], [L.rFlange * 0.92, 0.14 * S],
    [L.rFlange * 1.15, 0.14 * S], [L.rFlange * 1.15, 0.175 * S], [0, 0.175 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`cryo_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
    flange.rotation.z = -sx * Math.PI * 0.5;
    flange.position.set(sx * (L.bayW * 0.5 + 0.04 * S), L.flangeY, L.flangeZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  if (L.hasSideTanks) {
    const tankH = L.bayH * 0.54;
    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.72, 0], [L.rTank, 0.055 * S],
      [L.rTank, tankH - 0.075 * S], [L.rTank * 0.78, tankH - 0.02 * S],
      [L.rTank * 0.36, tankH], [L.rTank * 0.36, tankH + 0.055 * S], [0, tankH + 0.055 * S]
    ], 16);
    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.015 * S, 8, 16);
    strapGeo.rotateX(Math.PI * 0.5);
    const dialGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [0, 0.028 * S]
    ], 14);
    dialGeo.rotateX(Math.PI * 0.5);

    const matGaugeDecal = makeCanvasDecal('mat_cryo_tank_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.30);
      ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.10 });

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tx = sx * (L.bayW * 0.5 + L.rTank + 0.075 * S);
      const ty = L.baseTopY + L.bayH * 0.36;
      const tz = -L.bayD * 0.22;

      const tank = markNamedPart(makeMesh(`cryo_ln2_tank_${sideTag}`, tankGeo, matHull));
      tank.position.set(tx, ty, tz);
      animGroup.add(tank);

      for (const [si, frac] of [[1, 0.24], [2, 0.74]]) {
        const strap = makeMesh(`cryo_tank_strap_${sideTag}_${si}`, strapGeo, matFrame);
        strap.position.set(tx, ty + tankH * frac, tz);
        animGroup.add(strap);

        makeStrutBetween(
          `cryo_tank_brace_${sideTag}_${si}`,
          [sx * (L.bayW * 0.5 + 0.01 * S), ty + tankH * frac, tz],
          [tx, ty + tankH * frac, tz],
          0.022 * S,
          matFrame,
          { embed: 0.02 * S, parent: animGroup }
        );
      }

      const conduitPts = [
        [tx, ty + tankH + 0.04 * S, tz],
        [tx, ty + tankH + 0.14 * S, tz],
        [sx * (L.bayW * 0.44), ty + tankH + 0.15 * S, tz + 0.02 * S]
      ];
      const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 10, 8);
      animGroup.add(makeMesh(`cryo_tank_conduit_${sideTag}`, conduitGeo, matSteel));
      conduitGeo.dispose();

      const dial = makeMesh(`cryo_tank_gauge_body_${sideTag}`, dialGeo, matSteel);
      dial.position.set(tx, ty + tankH * 0.52, tz + L.rTank - 0.008 * S);
      animGroup.add(dial);
      mountSurfaceDecal(`cryo_tank_gauge_face_${sideTag}`, dial, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
    tankGeo.dispose();
    strapGeo.dispose();
    dialGeo.dispose();
  }

  // 7. Hero Asymmetry: Right-Side Cantilevered Telemetry Vitals Console
  const consoleX = -(L.bayW * 0.5 + 0.22 * S);
  const consoleY = L.baseTopY + 1.02 * S;
  const consoleZ = L.bayFrontZ - 0.08 * S;

  makeStrutBetween(
    'cryo_console_arm',
    [-(L.bayW * 0.5 + 0.01 * S), consoleY - 0.04 * S, consoleZ - 0.06 * S],
    [consoleX + 0.08 * S, consoleY, consoleZ - 0.02 * S],
    [0.028 * S, 0.024 * S],
    matSteel,
    { embed: 0.025 * S, parent: animGroup }
  );

  const consoleBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.34 * S, 0.24 * S, 0.056 * S, 0.024 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }
  ));
  const consoleBody = markNamedPart(makeMesh('cryo_telemetry_console', consoleBodyGeo, matFrame));
  consoleBody.position.set(consoleX, consoleY, consoleZ);
  consoleBody.rotation.set(-0.18, 0.26, 0);
  animGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  const matScreen = makeCanvasDecal('mat_cryo_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#183C58';
    ctx2d.lineWidth = 4;
    for (let x = 32; x < w; x += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('POD-04 // STASIS OK', 26, 54, w - 52);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TEMP: -196.2 C   O2: 99%', 26, 100, w - 52);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 185);
    ctx2d.lineTo(130, 185);
    ctx2d.lineTo(155, 130);
    ctx2d.lineTo(185, 232);
    ctx2d.lineTo(215, 155);
    ctx2d.lineTo(245, 185);
    ctx2d.lineTo(360, 185);
    ctx2d.lineTo(385, 138);
    ctx2d.lineTo(415, 224);
    ctx2d.lineTo(445, 185);
    ctx2d.lineTo(488, 185);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(26, 265, 310, 26);
    ctx2d.fillStyle = '#1C364A';
    ctx2d.fillRect(344, 265, 140, 26);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('cryo_telemetry_screen', consoleBody, matScreen, [0.285 * S, 0.185 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: consoleBody
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [L.bayW * 0.5 + 0.215 * S, L.flangeY, L.flangeZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-(L.bayW * 0.5 + 0.215 * S), L.flangeY, L.flangeZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.14 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper, frontStep], {
    name: 'col_cryo_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([bayShell, crownCap], {
    name: 'col_cryo_tower',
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