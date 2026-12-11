// Asset: rocket_nose_cone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Role: Orbital payload fairing & rocket nose cone assembly with rotary RCS sensor collar & telescoping telemetry probe

export const meta = {
  id: 'rocket_nose_cone',
  name: 'Orbital Rocket Nose Cone',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_module', 'customizable_colorway'],
  sceneTags: ['rocket', 'nose_cone', 'fairing', 'space', 'aerospace', 'sci_fi', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Cryogenic umbilical quick-disconnect flange on starboard lower skirt',
    port_b: 'Aft thermal purge manifold port on rear lower skirt',
    thruster_fx_1: 'RCS attitude thruster nozzle 1 on rotary sensor collar',
    thruster_fx_2: 'RCS attitude thruster nozzle 2 on rotary sensor collar',
    thruster_fx_3: 'RCS attitude thruster nozzle 3 on rotary sensor collar',
    thruster_fx_4: 'RCS attitude thruster nozzle 4 on rotary sensor collar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'heavy_titanium', 'crimson_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.70,
      step: 0.10
    },
    hasTelemetryProbe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAerodynamicFins: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Fairing',
      values: { colorway: 'orbital_white', accentColor: '', coneHeight: 2.10, hasTelemetryProbe: true, hasAerodynamicFins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Capsule',
      values: { colorway: 'heavy_titanium', accentColor: '', coneHeight: 1.60, hasTelemetryProbe: false, hasAerodynamicFins: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Vanguard Nose',
      values: { colorway: 'crimson_vanguard', accentColor: '', coneHeight: 2.65, hasTelemetryProbe: true, hasAerodynamicFins: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Launch Telemetry',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', coneHeight: 2.15, hasTelemetryProbe: true, hasAerodynamicFins: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Finless Probe',
      values: { colorway: 'heavy_titanium', accentColor: '#FF9E2C', coneHeight: 2.30, hasTelemetryProbe: true, hasAerodynamicFins: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_booster_stage',
    'orbital_thruster_nozzle',
    'space_launch_gantry_arm',
    'satellite_payload_core'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'heavy_titanium', 'crimson_vanguard'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 1.60, 2.70, 2.10);
  const hasTelemetryProbe = options.hasTelemetryProbe !== undefined ? Boolean(options.hasTelemetryProbe) : true;
  const hasAerodynamicFins = options.hasAerodynamicFins !== undefined ? Boolean(options.hasAerodynamicFins) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, hasTelemetryProbe, hasAerodynamicFins, nightMode, scale: S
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
    orbital_white:    { fairing: '#E8EEF4', trim: '#C93B4B', hardware: '#B8C4D0', dark: '#343B46', ablative: '#262B33', glow: '#00E5FF' },
    heavy_titanium:   { fairing: '#8D99A8', trim: '#D4A24C', hardware: '#CFD8E3', dark: '#2A303A', ablative: '#22262E', glow: '#FF9E2C' },
    crimson_vanguard: { fairing: '#C93B4B', trim: '#F4F6F8', hardware: '#C4CDD8', dark: '#2E343E', ablative: '#23272F', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBase = 0.52 * S;
  const rFlange = rBase + 0.068 * S;
  const ringH = 0.20 * S;
  const coneStartY = ringH - 0.015 * S;
  const coneH = coneHeight * S;
  const tipY = coneStartY + coneH;
  const rTipCap = 0.088 * S;
  const sensorRingU = 0.63;
  const sensorRingY = coneStartY + coneH * sensorRingU;
  const skirtTopY = coneStartY + coneH * 0.24;

  const evalFairingR = (u) => {
    const cu = Math.max(0, Math.min(1, u));
    if (cu <= 0.24) return rBase;
    if (cu >= 0.91) {
      const capT = (cu - 0.91) / 0.09;
      return rTipCap * Math.sqrt(Math.max(0, 1 - capT * capT));
    }
    const t = (cu - 0.24) / 0.67;
    const ogive = Math.pow(1 - Math.pow(t, 1.52), 0.62);
    return rTipCap + (rBase - rTipCap) * ogive;
  };
  const rSensorBase = evalFairingR(sensorRingU);
  const rSensorOuter = rSensorBase + 0.048 * S;

  const L = strictLayout({
    S, rBase, rFlange, ringH, coneStartY, coneH, tipY, rTipCap,
    sensorRingU, sensorRingY, skirtTopY, rSensorBase, rSensorOuter,
    hasTelemetryProbe: hasTelemetryProbe ? 1 : 0,
    hasAerodynamicFins: hasAerodynamicFins ? 1 : 0
  });

  const matFairing = makeMat('mat_nose_fairing', 'primary_surface', {
    color: pal.fairing, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_nose_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.36
  });
  const matHardware = makeMat('mat_nose_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotorRing = makeMat('mat_nose_rotor_ring', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matDark = makeMat('mat_nose_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
  });
  const matAblative = makeMat('mat_nose_ablative', 'stone_mineral', {
    color: pal.ablative, roughness: 0.88, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matGlass = makeMat('mat_nose_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_nose_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nose_fairing) matByName.mat_nose_fairing.color.set(p.fairing);
    if (matByName.mat_nose_trim) matByName.mat_nose_trim.color.set(p.trim);
    if (matByName.mat_nose_hardware) matByName.mat_nose_hardware.color.set(p.hardware);
    if (matByName.mat_nose_rotor_ring) matByName.mat_nose_rotor_ring.color.set(p.hardware);
    if (matByName.mat_nose_dark) matByName.mat_nose_dark.color.set(p.dark);
    if (matByName.mat_nose_ablative) matByName.mat_nose_ablative.color.set(p.ablative);
    if (matByName.mat_nose_beacon) {
      matByName.mat_nose_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_nose_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_nose_beacon, gHex, 1.55);
    }
    if (matByName.mat_nose_gauge_decal) {
      setDayEmissive(matByName.mat_nose_gauge_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_nose_gauge_decal, gHex, 1.15);
    }
  });

  // 1. Interstage Docking Ring & Thermal Gasket
  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rFlange - 0.014 * S, 0], [L.rFlange, 0.012 * S],
    [L.rFlange, 0.042 * S], [L.rBase + 0.02 * S, 0.048 * S], [0, 0.048 * S]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('nose_base_gasket', gasketGeo, matAblative));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const dockRingGeo = makeLatheProfile([
    [0, 0.042 * S], [L.rFlange, 0.042 * S], [L.rFlange, 0.115 * S],
    [L.rBase + 0.036 * S, 0.135 * S], [L.rBase + 0.036 * S, L.ringH],
    [L.rBase + 0.012 * S, L.ringH + 0.015 * S], [0, L.ringH + 0.015 * S]
  ], 24);
  const dockRingMesh = markNamedPart(makeMesh('nose_docking_ring', dockRingGeo, matDark));
  animGroup.add(dockRingMesh);
  dockRingGeo.dispose();

  // Interstage Flange Bolts (8 radial lugs)
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  const boltOrbitR = L.rFlange - 0.022 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`nose_flange_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.sin(ang) * boltOrbitR, 0.125 * S, Math.cos(ang) * boltOrbitR);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Primary Ogive Fairing Body & Ablative Nose Tip Cap
  const fairingPts = [[0, L.coneStartY]];
  const bodySteps = 18;
  for (let i = 0; i <= bodySteps; i++) {
    const u = (i / bodySteps) * 0.89;
    fairingPts.push([evalFairingR(u), L.coneStartY + u * L.coneH]);
  }
  fairingPts.push([0, L.coneStartY + 0.89 * L.coneH]);
  const fairingGeo = makeLatheProfile(fairingPts, 24);
  const fairingMesh = markNamedPart(makeMesh('nose_fairing_body', fairingGeo, matFairing));
  animGroup.add(fairingMesh);
  fairingGeo.dispose();

  // Ablative Thermal Tip Cap (watertight from u = 0.875 to 1.0)
  const tipPts = [[0, L.coneStartY + 0.875 * L.coneH]];
  for (let i = 0; i <= 10; i++) {
    const u = 0.875 + (i / 10) * 0.125;
    const r = evalFairingR(u) + (i < 9 ? 0.006 * S : 0);
    tipPts.push([r, L.coneStartY + u * L.coneH]);
  }
  tipPts.push([0, L.tipY]);
  const tipCapGeo = makeLatheProfile(tipPts, 20);
  const tipCapMesh = markNamedPart(makeMesh('nose_tip_cap', tipCapGeo, matAblative));
  animGroup.add(tipCapMesh);
  tipCapGeo.dispose();

  // Livery Accent Band (proud by 8mm on mid-lower transition)
  const bandU0 = 0.25;
  const bandU1 = 0.35;
  const bandPts = [
    [evalFairingR(bandU0) - 0.008 * S, L.coneStartY + bandU0 * L.coneH],
    [evalFairingR(bandU0) + 0.009 * S, L.coneStartY + bandU0 * L.coneH],
    [evalFairingR(0.30) + 0.009 * S, L.coneStartY + 0.30 * L.coneH],
    [evalFairingR(bandU1) + 0.009 * S, L.coneStartY + bandU1 * L.coneH],
    [evalFairingR(bandU1) - 0.008 * S, L.coneStartY + bandU1 * L.coneH]
  ];
  const bandGeo = makeLatheProfile(bandPts, 24);
  const bandMesh = markNamedPart(makeMesh('nose_livery_band', bandGeo, matTrim));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Split-Fairing Separation Seam Ribs (lower & upper segments clear of rotary ring)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lowerPts = [];
    for (let i = 0; i <= 7; i++) {
      const u = 0.04 + (i / 7) * 0.49;
      lowerPts.push([sgn * (evalFairingR(u) + 0.004 * S), L.coneStartY + u * L.coneH, 0]);
    }
    const lowerRibGeo = makeTaperedTube(lowerPts, 0.015 * S, 12, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
    animGroup.add(makeMesh(`nose_seam_rib_low_${tag}`, lowerRibGeo, matHardware));
    lowerRibGeo.dispose();

    const upperPts = [];
    for (let i = 0; i <= 5; i++) {
      const u = 0.72 + (i / 5) * 0.16;
      upperPts.push([sgn * (evalFairingR(u) + 0.004 * S), L.coneStartY + u * L.coneH, 0]);
    }
    const upperRibGeo = makeTaperedTube(upperPts, 0.012 * S, 8, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
    animGroup.add(makeMesh(`nose_seam_rib_hi_${tag}`, upperRibGeo, matHardware));
    upperRibGeo.dispose();
  }

  // 3. Front (+Z) Recessed Avionics Bay & Mission Insignia Decal
  const bayGeo = makeRecessedPanel(0.28 * S, 0.22 * S, 0.068 * S, 0.026 * S, 0.034 * S, 0.008 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('nose_telemetry_bay', bayGeo, matDark));
  bayMesh.position.set(0, L.ringH + 0.17 * S, L.rBase + 0.012 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const bayHandle = makeMesh('nose_bay_handle', handleBarGeo, matHardware);
  bayHandle.position.set(0, L.ringH + 0.17 * S, L.rBase + 0.030 * S);
  animGroup.add(bayHandle);
  handleBarGeo.dispose();

  const matInsignia = makeCanvasDecal('mat_nose_insignia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.72);
    ctx2d.lineTo(w * 0.28, h * 0.26);
    ctx2d.lineTo(w * 0.38, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-09', w * 0.44, h * 0.42, w * 0.48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FAIRING', w * 0.44, h * 0.70, w * 0.48);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18 });
  const frontPlaqueGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const frontPlaque = makeMesh('nose_front_plaque', frontPlaqueGeo, matHardware);
  frontPlaque.position.set(0, L.ringH + 0.35 * S, L.rBase + 0.004 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();
  mountSurfaceDecal('nose_front_insignia', frontPlaque, matInsignia, [0.21 * S, 0.092 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Asymmetric Starboard (-X) Cryogenic Umbilical Conduit & Port A
  const conduitPts = [
    [-L.rBase - 0.036 * S, L.ringH - 0.02 * S, 0.08 * S],
    [-L.rBase - 0.044 * S, L.ringH + 0.14 * S, 0.08 * S],
    [-L.rBase - 0.040 * S, L.skirtTopY - 0.04 * S, 0.06 * S],
    [-evalFairingR(0.36) - 0.028 * S, L.coneStartY + 0.36 * L.coneH, 0.04 * S],
    [-evalFairingR(0.42) + 0.02 * S, L.coneStartY + 0.42 * L.coneH, 0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 14, 10);
  const conduitMesh = markNamedPart(makeMesh('nose_umbilical_conduit', conduitGeo, matHardware));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  for (const [ci, cy] of [[1, L.ringH + 0.24 * S], [2, L.skirtTopY - 0.02 * S]]) {
    const cl = makeMesh(`nose_umbilical_clamp_${ci}`, clampGeo, matDark);
    cl.position.set(-L.rBase - 0.022 * S, cy, 0.075 * S);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S],
    [0.052 * S, 0.03 * S], [0.052 * S, 0.085 * S], [0, 0.085 * S]
  ], 14);
  const portAMesh = markNamedPart(makeMesh('nose_umbilical_port', portFlangeGeo, matHardware));
  portAMesh.rotation.z = Math.PI * 0.5;
  portAMesh.position.set(-L.rBase + 0.01 * S, L.ringH + 0.14 * S, 0);
  animGroup.add(portAMesh);

  // 5. Asymmetric Port (+X) Circular Telemetry Pressure Gauge & Status Beacon
  const gaugeHousingGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.042 * S],
    [0.086 * S, 0.058 * S], [0, 0.058 * S]
  ], 18);
  const gaugeHousing = markNamedPart(makeMesh('nose_gauge_housing', gaugeHousingGeo, matDark));
  gaugeHousing.rotation.z = -Math.PI * 0.5;
  gaugeHousing.position.set(L.rBase - 0.014 * S, L.ringH + 0.20 * S, 0.08 * S);
  animGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(0.082 * S, 0.012 * S, 8, 18);
  gaugeRimGeo.rotateY(Math.PI * 0.5);
  const gaugeRim = makeMesh('nose_gauge_rim', gaugeRimGeo, matHardware);
  gaugeRim.position.set(L.rBase + 0.044 * S, L.ringH + 0.20 * S, 0.08 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_nose_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.48);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('nose_gauge_decal', gaugeHousing, matGaugeDecal, [0.150 * S, 0.150 * S], {
    face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 12);
  const beaconBase = makeMesh('nose_beacon_base', beaconBaseGeo, matDark);
  beaconBase.rotation.z = -Math.PI * 0.5;
  beaconBase.position.set(L.rBase - 0.01 * S, L.ringH + 0.34 * S, 0.08 * S);
  const beaconLens = makeMesh('nose_status_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
  beaconLens.position.set(L.rBase + 0.028 * S, L.ringH + 0.34 * S, 0.08 * S);
  animGroup.add(beaconBase, beaconLens);
  beaconBaseGeo.dispose();

  // 6. Rear (-Z) Thermal Heat-Shield Plate, Purge Manifold & Hazard Stripe
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('nose_rear_shield_plate', rearPlateGeo, matAblative));
  rearPlate.position.set(0, L.ringH + 0.22 * S, -L.rBase - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const portBMesh = markNamedPart(makeMesh('nose_rear_purge_port', portFlangeGeo, matHardware));
  portBMesh.rotation.x = -Math.PI * 0.5;
  portBMesh.position.set(0, L.ringH + 0.14 * S, -L.rBase + 0.012 * S);
  animGroup.add(portBMesh);
  portFlangeGeo.dispose();

  const ventPipeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 10);
  for (const [vi, vx] of [[1, -0.09 * S], [2, 0.09 * S]]) {
    const vp = makeMesh(`nose_rear_vent_${vi}`, ventPipeGeo, matHardware);
    vp.position.set(vx, L.ringH + 0.08 * S, -L.rBase - 0.032 * S);
    animGroup.add(vp);
  }
  ventPipeGeo.dispose();

  const matHazard = makeCanvasDecal('mat_nose_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 20 - h * 0.6, h); ctx2d.lineTo(x - h * 0.6, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.52);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEP CHARGE', w * 0.5, h * 0.5, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('nose_rear_hazard', rearPlate, matHazard, [0.26 * S, 0.095 * S], {
    face: '-z', offsetUV: [0, 0.065 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Rotary RCS & Optical Star-Tracker Collar (Primary rotary_mechanism joint)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sensorRingY, 0], {
    role: 'sensor_collar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const collarGeo = makeLatheProfile([
    [L.rSensorBase - 0.022 * S, -0.056 * S],
    [L.rSensorOuter, -0.044 * S],
    [L.rSensorOuter + 0.008 * S, 0],
    [L.rSensorOuter, 0.044 * S],
    [L.rSensorBase - 0.026 * S, 0.056 * S],
    [L.rSensorBase - 0.022 * S, -0.056 * S]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('nose_sensor_ring', collarGeo, matRotorRing)));
  collarGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.084 * S, 0.092 * S, 0.016 * S, 1, 2.5));
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, 0.032 * S], [0.034 * S, 0.064 * S], [0, 0.064 * S]
  ], 12);
  const lensGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    const pod = makeMesh(`nose_rcs_pod_${i + 1}`, podGeo, matRotorRing);
    pod.position.set(sx * (L.rSensorOuter + 0.022 * S), 0, cz * (L.rSensorOuter + 0.022 * S));
    pod.rotation.y = ang;
    rotorPivot.add(pod);

    const nozzle = makeMesh(`nose_rcs_nozzle_${i + 1}`, nozzleGeo, matDark);
    nozzle.position.set(sx * (L.rSensorOuter + 0.046 * S), -0.024 * S, cz * (L.rSensorOuter + 0.046 * S));
    nozzle.rotation.x = Math.PI;
    rotorPivot.add(nozzle);

    const lens = makeMesh(`nose_rcs_lens_${i + 1}`, lensGeo, matGlass, false);
    lens.position.set(sx * (L.rSensorOuter + 0.064 * S), 0.012 * S, cz * (L.rSensorOuter + 0.064 * S));
    rotorPivot.add(lens);

    addSocket(`thruster_fx_${i + 1}`, rotorPivot, [sx * (L.rSensorOuter + 0.046 * S), -0.09 * S, cz * (L.rSensorOuter + 0.046 * S)], [Math.PI, ang, 0], {
      accepts: ['vfx_thruster']
    });
  }
  podGeo.dispose(); nozzleGeo.dispose(); lensGeo.dispose();

  // 8. Optional Structure Knob 1: Retractable Nose-Tip Telemetry Probe (prismatic_slide)
  if (hasTelemetryProbe) {
    const probePivot = markNamedPart(mountPivotAtLocal('probe_pivot', animGroup, [0, L.tipY - 0.035 * S, 0], {
      role: 'telemetry_probe',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['y'],
      limitsMeters: { y: [0, 0.24 * S] }
    }));

    const probeCollarGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.056 * S, 0.048 * S], [0.036 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    probePivot.add(makeMesh('nose_probe_collar', probeCollarGeo, matHardware));
    probeCollarGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0.05 * S], [0.026 * S, 0.05 * S], [0.018 * S, 0.24 * S],
      [0.010 * S, 0.42 * S], [0.006 * S, 0.48 * S], [0, 0.49 * S]
    ], 12);
    probePivot.add(markNamedPart(makeMesh('nose_pitot_probe', mastGeo, matHardware)));
    mastGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.065 * S, -0.025 * S], [0.065 * S, 0.018 * S], [0, 0.042 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let v = 0; v < 4; v++) {
      const vane = makeMesh(`nose_probe_vane_${v + 1}`, vaneGeo, matTrim);
      vane.position.set(0, 0.14 * S, 0);
      vane.rotation.y = (v / 4) * Math.PI * 2;
      probePivot.add(vane);
    }
    vaneGeo.dispose();

    const apexBeacon = makeMesh('nose_probe_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    apexBeacon.position.set(0, 0.495 * S, 0);
    probePivot.add(apexBeacon);
  }

  // 9. Optional Structure Knob 2: 4 Lower Aerodynamic Canard Strakes (45° diagonal clearance)
  if (hasAerodynamicFins) {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [0.24 * S, -0.02 * S],
        [0.21 * S, 0.14 * S],
        [0.04 * S, 0.36 * S],
        [0, 0.36 * S]
      ],
      0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const finRootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.36 * S, 0.062 * S, 0.010 * S, 1, 2.6));
    for (let f = 0; f < 4; f++) {
      const ang = (f / 4) * Math.PI * 2 + Math.PI / 4;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);

      const rootMount = makeMesh(`nose_fin_bracket_${f + 1}`, finRootGeo, matDark);
      rootMount.position.set(sx * (L.rBase - 0.006 * S), L.ringH + 0.19 * S, cz * (L.rBase - 0.006 * S));
      rootMount.rotation.y = ang;
      animGroup.add(rootMount);

      const fin = makeMesh(`nose_aero_fin_${f + 1}`, finGeo, matTrim);
      fin.position.set(sx * (L.rBase - 0.022 * S), L.ringH + 0.03 * S, cz * (L.rBase - 0.022 * S));
      fin.rotation.y = ang - Math.PI * 0.5;
      animGroup.add(fin);

      makeStrutBetween(
        `nose_fin_strut_${f + 1}`,
        [sx * (L.rBase - 0.01 * S), L.ringH + 0.34 * S, cz * (L.rBase - 0.01 * S)],
        [sx * (L.rBase + 0.14 * S), L.ringH + 0.14 * S, cz * (L.rBase + 0.14 * S)],
        0.011 * S, matHardware, { embed: 0.018 * S, parent: animGroup }
      );
    }
    finGeo.dispose();
    finRootGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.rBase - 0.075 * S, L.ringH + 0.14 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.ringH + 0.14 * S, -L.rBase - 0.075 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([gasketMesh, dockRingMesh, fairingMesh], {
    name: 'col_nose_lower',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_nose_upper_cone',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.coneStartY + L.coneH * 0.68, 0],
    radius: L.rSensorOuter,
    height: L.coneH * 0.56,
    axis: 'y',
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