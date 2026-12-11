// Asset: airport_windsock_pole | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw_pivot + rotor_pivot)
// ICAO 5-band windsock cone, tilt-base mast, 3-cup anemometer, solar telemetry kit & night obstruction beacon.

export const meta = {
  id: 'airport_windsock_pole',
  name: 'Airport Windsock Pole',
  pack: 'airport_port',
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
  affordances: ['placeable_floor', 'rotary_machinery', 'weather_indicator', 'pipe_ports'],
  sceneTags: ['airport', 'runway', 'windsock', 'aviation', 'weather', 'beacon', 'machinery', 'port'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    port_a: 'Left base electrical conduit port for runway power cabling',
    port_b: 'Right base electrical conduit port for daisy-chained runway telemetry',
    vfx_beacon: 'Top mast aviation obstruction beacon glow emitter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'international_orange',
      options: ['international_orange', 'aviation_yellow', 'arctic_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 2.8,
      max: 5.0,
      step: 0.2
    },
    windStrength: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.2,
      max: 1.0,
      step: 0.05
    },
    hasSolarBeaconKit: {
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
      label: 'ICAO Runway Windsock',
      values: { colorway: 'international_orange', accentColor: '', poleHeight: 3.8, windStrength: 0.75, hasSolarBeaconKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Helipad Pole',
      values: { colorway: 'aviation_yellow', accentColor: '', poleHeight: 2.8, windStrength: 0.35, hasSolarBeaconKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Gale-Force Mast',
      values: { colorway: 'arctic_red', accentColor: '', poleHeight: 5.0, windStrength: 1.0, hasSolarBeaconKit: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Illuminated Runway',
      values: { colorway: 'international_orange', accentColor: '#FF3B3B', poleHeight: 4.0, windStrength: 0.85, hasSolarBeaconKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Airfield Mast',
      values: { colorway: 'aviation_yellow', accentColor: '#00E5FF', poleHeight: 3.4, windStrength: 0.55, hasSolarBeaconKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_runway_edge_light',
    'airport_radar_dome_tower',
    'airport_baggage_tug',
    'airport_fuel_hydrant_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['international_orange', 'aviation_yellow', 'arctic_red'], 'international_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.8, 5.0, 3.8);
  const windStrength = clamp(options.windStrength, 0.2, 1.0, 0.75);
  const hasSolarBeaconKit = options.hasSolarBeaconKit !== undefined ? Boolean(options.hasSolarBeaconKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, windStrength, hasSolarBeaconKit, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    international_orange: {
      sockA: '#F25C19',
      sockB: '#F4F7FA',
      poleA: '#E8561A',
      poleB: '#EDF2F7',
      steel: '#3A414A',
      chrome: '#C4CFD9',
      concrete: '#7B828C',
      beacon: '#FF3232',
      flood: '#FFF0C2'
    },
    aviation_yellow: {
      sockA: '#F2B705',
      sockB: '#28303B',
      poleA: '#E5A910',
      poleB: '#F0F4F8',
      steel: '#353D47',
      chrome: '#B8C4D0',
      concrete: '#767D87',
      beacon: '#FF9E2C',
      flood: '#FFE9B0'
    },
    arctic_red: {
      sockA: '#D92B3A',
      sockB: '#F5F8FC',
      poleA: '#C92A38',
      poleB: '#F2F6FA',
      steel: '#2F3844',
      chrome: '#D2DCE6',
      concrete: '#6E7782',
      beacon: '#FF2A4B',
      flood: '#E6F7FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.international_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const plinthW = 0.86 * S;
  const plinthH = 0.20 * S;
  const flangeH = 0.055 * S;
  const hingeH = 0.16 * S;
  const mastBaseY = plinthH + flangeH + hingeH;
  const mastTopY = poleHeight * S;
  const mastSpan = mastTopY - mastBaseY;
  const rMastBot = 0.068 * S;
  const rMastTop = 0.042 * S;
  const swivelY = mastTopY - 0.10 * S;
  const hoopZ = 0.34 * S;
  const rThroat = 0.22 * S;
  const rTail = 0.088 * S;
  const sockLen = 1.68 * S;
  const anemY = mastBaseY + mastSpan * 0.56;
  const anemX = 0.34 * S;
  const boxY = mastBaseY + mastSpan * 0.28;
  const solarY = mastBaseY + mastSpan * 0.44;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    flangeH,
    hingeH,
    mastBaseY,
    mastTopY,
    mastSpan,
    rMastBot,
    rMastTop,
    swivelY,
    hoopZ,
    rThroat,
    rTail,
    sockLen,
    anemY,
    anemX,
    boxY,
    solarY,
    smooth: roleProfile.smoothness || 2.45
  });

  const matConcrete = makeMat('mat_ws_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.03
  });
  const matPoleA = makeMat('mat_ws_pole_a', 'primary_surface', {
    color: pal.poleA, roughness: 0.44, metalness: 0.14
  });
  const matPoleB = makeMat('mat_ws_pole_b', 'primary_surface', {
    color: pal.poleB, roughness: 0.44, metalness: 0.12
  });
  const matSteel = makeMat('mat_ws_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_ws_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matSockA = makeMat('mat_ws_sock_a', 'cloth_accent', {
    color: pal.sockA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y'
  });
  const matSockB = makeMat('mat_ws_sock_b', 'cloth_accent', {
    color: pal.sockB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y'
  });
  const matBeacon = makeMat('mat_ws_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlood = makeMat('mat_ws_flood', 'emissive_core', {
    color: pal.flood, roughness: 0.14, metalness: 0.08,
    emissive: pal.flood, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: pal.flood, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.flood, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.international_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ws_pole_a) matByName.mat_ws_pole_a.color.set(p.poleA);
    if (matByName.mat_ws_pole_b) matByName.mat_ws_pole_b.color.set(p.poleB);
    if (matByName.mat_ws_steel) matByName.mat_ws_steel.color.set(p.steel);
    if (matByName.mat_ws_chrome) matByName.mat_ws_chrome.color.set(p.chrome);
    if (matByName.mat_ws_sock_a) matByName.mat_ws_sock_a.color.set(p.sockA);
    if (matByName.mat_ws_sock_b) matByName.mat_ws_sock_b.color.set(p.sockB);
    if (matByName.mat_ws_concrete) matByName.mat_ws_concrete.color.set(p.concrete);
    if (matByName.mat_ws_beacon) {
      matByName.mat_ws_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ws_beacon, bHex, 0.25);
      setNightEmissive(matByName.mat_ws_beacon, bHex, 1.65);
    }
    if (matByName.mat_ws_flood) {
      matByName.mat_ws_flood.color.set(p.flood);
      setDayEmissive(matByName.mat_ws_flood, p.flood, 0.08);
      setNightEmissive(matByName.mat_ws_flood, p.flood, 1.45);
    }
  });

  // --- 1. Concrete Plinth, Anchor Flange & Tilt-Base Hinge ---
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.plinthW * 0.52, Math.sin(a) * L.plinthW * 0.52]);
  }
  const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  const plinthMesh = markNamedPart(makeMesh('ws_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hazardTrimGeo = makeRoundedBox(L.plinthW * 0.66, 0.045 * S, L.plinthW * 0.66, 0.012 * S, 1, L.smooth);
  const hazardTrim = makeMesh('ws_plinth_collar', hazardTrimGeo, matPoleA);
  hazardTrim.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(hazardTrim);
  hazardTrimGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.24 * S, 0], [0.24 * S, L.flangeH * 0.72],
    [0.22 * S, L.flangeH], [0.11 * S, L.flangeH], [0, L.flangeH]
  ], 16);
  const baseFlange = markNamedPart(makeMesh('ws_base_flange', flangeGeo, matSteel));
  baseFlange.position.set(0, L.plinthH + 0.025 * S, 0);
  animGroup.add(baseFlange);
  flangeGeo.dispose();

  const boltGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.034 * S, 0.007 * S, 1, 2.6);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const bolt = makeMesh(`ws_anchor_bolt_${b + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * 0.185 * S, L.plinthH + 0.025 * S + L.flangeH + 0.008 * S, Math.sin(ang) * 0.185 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const gussetPts = [[0, 0], [0.13 * S, 0], [0.02 * S, 0.15 * S], [0, 0.15 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  for (let g = 0; g < 4; g++) {
    const gusset = makeMesh(`ws_base_gusset_${g + 1}`, gussetGeo, matSteel);
    gusset.position.set(0, L.plinthH + 0.025 * S + L.flangeH - 0.008 * S, 0);
    gusset.rotation.y = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Tilt-maintenance hinge clevis at mast foot
  const clevisCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.hingeH + 0.02 * S, 0.13 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`ws_tilt_cheek_${sgn > 0 ? 'l' : 'r'}`, clevisCheekGeo, matSteel);
    cheek.position.set(sgn * 0.068 * S, L.plinthH + L.flangeH + L.hingeH * 0.52, 0);
    animGroup.add(cheek);
  }
  clevisCheekGeo.dispose();

  const pinGeo = makeLatheProfile([[0, -0.105 * S], [0.020 * S, -0.105 * S], [0.020 * S, 0.105 * S], [0, 0.105 * S]], 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('ws_tilt_pin', pinGeo, matChrome);
  hingePin.position.set(0, L.plinthH + L.flangeH + L.hingeH * 0.62, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Power conduit entry ports on plinth sides
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.038 * S, 0.03 * S], [0.038 * S, 0.09 * S], [0, 0.09 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const pMesh = makeMesh(`ws_conduit_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matSteel);
    pMesh.rotation.z = -sgn * Math.PI * 0.5;
    pMesh.position.set(sgn * (L.plinthW * 0.44), L.plinthH * 0.52, 0);
    animGroup.add(pMesh);
  }
  portFlangeGeo.dispose();

  // --- 2. Tapered Aviation-Striped Mast ---
  const bandCount = 5;
  const bandH = L.mastSpan / bandCount;
  for (let i = 0; i < bandCount; i++) {
    const t0 = i / bandCount;
    const t1 = (i + 1) / bandCount;
    const r0 = L.rMastBot + (L.rMastTop - L.rMastBot) * t0;
    const r1 = L.rMastBot + (L.rMastTop - L.rMastBot) * t1;
    const segGeo = makeLatheProfile([
      [0, 0], [r0, 0], [r1, bandH], [0, bandH]
    ], 16);
    const segMesh = markNamedPart(makeMesh(`ws_mast_band_${i + 1}`, segGeo, i % 2 === 0 ? matPoleA : matPoleB));
    segMesh.position.set(0, L.mastBaseY + i * bandH, 0);
    animGroup.add(segMesh);
    segGeo.dispose();
  }

  // Mast section join collars
  for (let c = 1; c < bandCount; c++) {
    const t = c / bandCount;
    const rAt = L.rMastBot + (L.rMastTop - L.rMastBot) * t;
    const collarGeo = makeLatheProfile([
      [0, -0.018 * S], [rAt + 0.014 * S, -0.018 * S],
      [rAt + 0.018 * S, 0], [rAt + 0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const collar = makeMesh(`ws_mast_collar_${c}`, collarGeo, matSteel);
    collar.position.set(0, L.mastBaseY + c * bandH, 0);
    animGroup.add(collar);
    collarGeo.dispose();
  }

  // --- 3. Top Aviation Obstruction Beacon (Stationary Central Spindle Cap) ---
  const capGeo = makeLatheProfile([
    [0, 0], [L.rMastTop + 0.016 * S, 0], [L.rMastTop + 0.018 * S, 0.05 * S],
    [0.052 * S, 0.075 * S], [0.052 * S, 0.115 * S], [0, 0.115 * S]
  ], 14);
  const topCap = markNamedPart(makeMesh('ws_beacon_pedestal', capGeo, matSteel));
  topCap.position.set(0, L.mastTopY - 0.01 * S, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.054 * S, 0.032 * S],
    [0.050 * S, 0.078 * S], [0.032 * S, 0.112 * S], [0, 0.125 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('ws_obstruction_beacon', domeGeo, matBeacon, false));
  beaconDome.position.set(0, L.mastTopY + 0.10 * S, 0);
  animGroup.add(beaconDome);
  domeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(0.064 * S, 0.007 * S, 6, 16);
  guardRingGeo.rotateX(Math.PI * 0.5);
  const guardRing = makeMesh('ws_beacon_guard_ring', guardRingGeo, matChrome);
  guardRing.position.set(0, L.mastTopY + 0.155 * S, 0);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  // --- 4. Rotating Windsock Swivel Assembly (`turret_yaw_pivot`, 360° Y-Yaw) ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const swivelHubGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rMastTop + 0.026 * S, -0.075 * S],
    [L.rMastTop + 0.032 * S, -0.045 * S], [L.rMastTop + 0.032 * S, 0.045 * S],
    [L.rMastTop + 0.024 * S, 0.075 * S], [0, 0.075 * S]
  ], 16);
  const swivelHub = markNamedPart(makeMesh('ws_swivel_bearing', swivelHubGeo, matChrome));
  turretYawPivot.add(swivelHub);
  swivelHubGeo.dispose();

  // Forward yoke struts connecting swivel bearing to throat hoop
  const yokeTop = makeStrutBetween('ws_yoke_strut_top', [0, 0.04 * S, 0.03 * S], [0, L.rThroat - 0.01 * S, L.hoopZ], 0.014 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
  const yokeBot = makeStrutBetween('ws_yoke_strut_bot', [0, -0.04 * S, 0.03 * S], [0, -L.rThroat + 0.01 * S, L.hoopZ], 0.014 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
  const yokeLeft = makeStrutBetween('ws_yoke_strut_l', [0.035 * S, 0, 0.03 * S], [L.rThroat - 0.01 * S, 0, L.hoopZ], 0.012 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
  const yokeRight = makeStrutBetween('ws_yoke_strut_r', [-0.035 * S, 0, 0.03 * S], [-L.rThroat + 0.01 * S, 0, L.hoopZ], 0.012 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
  void yokeTop; void yokeBot; void yokeLeft; void yokeRight;

  // Rear wind-vane counterweight fin (-Z side)
  const vaneStem = makeStrutBetween('ws_vane_stem', [0, 0, -0.03 * S], [0, 0.02 * S, -0.34 * S], 0.013 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
  void vaneStem;
  const vaneFinPts = [[-0.08 * S, -0.06 * S], [0.10 * S, -0.03 * S], [0.12 * S, 0.10 * S], [-0.06 * S, 0.07 * S]];
  const vaneFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaneFinPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const vaneFin = makeMesh('ws_vane_fin', vaneFinGeo, matPoleA);
  vaneFin.position.set(0, 0.025 * S, -0.34 * S);
  turretYawPivot.add(vaneFin);
  vaneFinGeo.dispose();

  // Stainless steel throat hoop
  const throatHoopGeo = new THREE.TorusGeometry(L.rThroat, 0.015 * S, 10, 24);
  const throatHoop = markNamedPart(makeMesh('ws_throat_hoop', throatHoopGeo, matChrome));
  throatHoop.position.set(0, 0, L.hoopZ);
  turretYawPivot.add(throatHoop);
  throatHoopGeo.dispose();

  // 5-Band ICAO Striped Windsock Cone (analytical wind droop + billow curve)
  const droopDrop = (1.0 - windStrength) * 0.62 * S;
  const evalSockPoint = (u) => {
    const z = L.hoopZ + 0.015 * S + u * L.sockLen * (0.84 + 0.16 * windStrength);
    const droop = -droopDrop * Math.pow(u, 1.45);
    const flutter = Math.sin(u * Math.PI * 2.5) * 0.022 * S * windStrength * u;
    const xSway = Math.sin(u * Math.PI * 1.8) * 0.018 * S * u;
    return [xSway, droop + flutter, z];
  };
  const evalSockRadius = (u) => {
    const baseR = L.rThroat * (1 - u) + L.rTail * u;
    const ripple = 1.0 + Math.sin(u * Math.PI * 10.0) * 0.024 * windStrength;
    return baseR * ripple;
  };

  const sockBands = 5;
  const sockMeshes = [];
  for (let b = 0; b < sockBands; b++) {
    const uStart = b / sockBands;
    const uEnd = (b + 1) / sockBands;
    const pts = [];
    const stations = [];
    const subSteps = 5;
    for (let s = 0; s <= subSteps; s++) {
      const f = s / subSteps;
      const u = uStart + (uEnd - uStart) * f;
      pts.push(evalSockPoint(u));
      const r = evalSockRadius(u);
      stations.push({ t: f, profile: 'circle', scaleX: r, scaleY: r * (0.94 + 0.06 * windStrength) });
    }
    const bandGeo = makeLoftSurface(pts, stations, {
      tubularSeg: 6, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bandMesh = markNamedPart(makeMesh(`ws_sock_band_${b + 1}`, bandGeo, b % 2 === 0 ? matSockA : matSockB));
    turretYawPivot.add(bandMesh);
    sockMeshes.push(bandMesh);
    bandGeo.dispose();

    if (b > 0) {
      const pSeam = evalSockPoint(uStart);
      const rSeam = evalSockRadius(uStart);
      const seamGeo = new THREE.TorusGeometry(rSeam + 0.004 * S, 0.006 * S, 6, 18);
      const seam = makeMesh(`ws_sock_seam_${b}`, seamGeo, matSteel);
      seam.position.set(pSeam[0], pSeam[1], pSeam[2]);
      turretYawPivot.add(seam);
      seamGeo.dispose();
    }
  }

  // --- 5. Secondary Spinning 3-Cup Anemometer (`rotor_pivot`, safely below windsock sweep) ---
  const anemArm = makeStrutBetween('ws_anem_bracket', [0, L.anemY, 0], [L.anemX, L.anemY, 0], 0.016 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  const anemPost = makeStrutBetween('ws_anem_post', [L.anemX, L.anemY - 0.01 * S, 0], [L.anemX, L.anemY + 0.14 * S, 0], 0.015 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  void anemArm; void anemPost;

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.anemX, L.anemY + 0.145 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: Math.round(14 + windStrength * 34), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const anemHubGeo = makeLatheProfile([[0, -0.024 * S], [0.032 * S, -0.024 * S], [0.028 * S, 0.028 * S], [0, 0.036 * S]], 12);
  rotorPivot.add(markNamedPart(makeMesh('ws_anem_hub', anemHubGeo, matSteel)));
  anemHubGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.008 * S], [0.036 * S, 0.028 * S],
    [0.038 * S, 0.052 * S], [0.032 * S, 0.052 * S], [0.028 * S, 0.028 * S], [0, 0.008 * S]
  ], 12);
  for (let c = 0; c < 3; c++) {
    const ang = (c / 3) * Math.PI * 2;
    const armLen = 0.145 * S;
    const cx = Math.cos(ang) * armLen;
    const cz = Math.sin(ang) * armLen;
    makeStrutBetween(`ws_anem_spoke_${c + 1}`, [0, 0, 0], [cx, 0, cz], 0.007 * S, matChrome, { embed: 0.01 * S, radialSeg: 6, parent: rotorPivot });
    const cup = makeMesh(`ws_anem_cup_${c + 1}`, cupGeo, c === 0 ? matPoleA : matChrome);
    cup.position.set(cx, 0, cz);
    cup.rotation.set(Math.PI * 0.5, 0, -ang);
    rotorPivot.add(cup);
  }
  cupGeo.dispose();

  // --- 6. Solar & Aviation Telemetry Kit (`hasSolarBeaconKit` structure toggle) ---
  if (hasSolarBeaconKit) {
    // Weatherproof runway telemetry control box (-X side of mast)
    const boxW = 0.24 * S;
    const boxH = 0.34 * S;
    const boxD = 0.18 * S;
    const boxX = -(L.rMastBot + boxW * 0.5 + 0.025 * S);
    const boxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.026 * S, 0.020 * S, 0.012 * S, { upAxis: '+z' });
    const teleBox = markNamedPart(makeMesh('ws_telemetry_box', boxGeo, matSteel));
    teleBox.position.set(boxX, L.boxY, 0);
    animGroup.add(teleBox);
    boxGeo.dispose();

    for (const sy of [-0.10, 0.10]) {
      makeStrutBetween(`ws_box_clamp_${sy > 0 ? 'top' : 'bot'}`, [0, L.boxY + sy * S, 0], [boxX + boxW * 0.42, L.boxY + sy * S, 0], 0.014 * S, matChrome, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    }

    const matTeleScreen = makeCanvasDecal('mat_ws_telemetry_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5A910';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E5A910';
      ctx2d.fillRect(22, 24, w - 44, 42);
      ctx2d.fillStyle = '#141820';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('RWY 27L WIND', w * 0.5, 54, w - 56);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 46px monospace';
      ctx2d.fillText(`${Math.round(6 + windStrength * 24)} KT`, w * 0.5, 138, w - 48);
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('ICAO MET-04', w * 0.5, 186, w - 48);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, 222, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, transparent: false, roughness: 0.24, metalness: 0.15,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('ws_telemetry_screen', teleBox, matTeleScreen, [boxW * 0.72, boxH * 0.74], {
      face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Tilted solar charging panel on -Z/+X bracket
    const solarPanelGeo = makeRecessedPanel(0.42 * S, 0.036 * S, 0.30 * S, 0.024 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
    const solarPanel = markNamedPart(makeMesh('ws_solar_panel', solarPanelGeo, matSteel));
    solarPanel.position.set(-0.24 * S, L.solarY, -0.18 * S);
    solarPanel.rotation.set(-0.52, 0.25, 0);
    animGroup.add(solarPanel);
    solarPanelGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_ws_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#132B4C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5FA8E6';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 6; gx++) {
        ctx2d.beginPath(); ctx2d.moveTo((w / 6) * gx, 0); ctx2d.lineTo((w / 6) * gx, h); ctx2d.stroke();
      }
      for (let gy = 1; gy < 4; gy++) {
        ctx2d.beginPath(); ctx2d.moveTo(0, (h / 4) * gy); ctx2d.lineTo(w, (h / 4) * gy); ctx2d.stroke();
      }
    }, { width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.32 });
    mountSurfaceDecal('ws_solar_cell_grid', solarPanel, matSolarDecal, [0.35 * S, 0.24 * S], {
      face: '+y', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S, parent: solarPanel
    });

    makeStrutBetween('ws_solar_strut_main', [0, L.solarY - 0.14 * S, 0], [-0.20 * S, L.solarY - 0.02 * S, -0.15 * S], 0.015 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('ws_solar_strut_brace', [0, L.solarY + 0.04 * S, 0], [-0.20 * S, L.solarY - 0.01 * S, -0.15 * S], 0.011 * S, matChrome, { embed: 0.02 * S, radialSeg: 6, parent: animGroup });

    // Conduit cable running cleanly from telemetry box to solar panel
    const conduitGeo = makeTaperedTube([
      [boxX + 0.05 * S, L.boxY + boxH * 0.45, -0.02 * S],
      [-0.08 * S, L.boxY + boxH * 0.65, -0.05 * S],
      [-0.07 * S, L.solarY - 0.12 * S, -0.06 * S],
      [-0.18 * S, L.solarY - 0.03 * S, -0.14 * S]
    ], 0.010 * S, 12, 8);
    animGroup.add(makeMesh('ws_power_conduit', conduitGeo, matSteel));
    conduitGeo.dispose();

    // Twin windsock floodlights mounted on turret_yaw_pivot (co-rotate with sock!)
    const lampBodyGeo = makeRoundedBox(0.085 * S, 0.055 * S, 0.095 * S, 0.012 * S, 1, 2.6);
    const lampLensGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const lx = sgn * 0.135 * S;
      const ly = L.rThroat + 0.11 * S;
      const lz = L.hoopZ - 0.12 * S;
      makeStrutBetween(`ws_flood_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.03 * S, 0.05 * S, 0.02 * S], [lx, ly - 0.02 * S, lz], 0.010 * S, matChrome, { embed: 0.015 * S, radialSeg: 6, parent: turretYawPivot });
      const lamp = makeMesh(`ws_flood_housing_${sgn > 0 ? 'l' : 'r'}`, lampBodyGeo, matSteel);
      lamp.position.set(lx, ly, lz);
      lamp.rotation.x = 0.34;
      turretYawPivot.add(lamp);
      const lens = makeMesh(`ws_flood_lens_${sgn > 0 ? 'l' : 'r'}`, lampLensGeo, matFlood, false);
      lens.position.set(lx, ly - 0.014 * S, lz + 0.044 * S);
      lens.rotation.x = 0.34;
      turretYawPivot.add(lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-(L.plinthW * 0.44 + 0.09 * S), L.plinthH * 0.52, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.plinthW * 0.44 + 0.09 * S, L.plinthH * 0.52, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_beacon', animGroup, [0, L.mastTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, baseFlange], { name: 'col_ws_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(topCap, { name: 'col_ws_mast', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(sockMeshes, { name: 'col_ws_sock', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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