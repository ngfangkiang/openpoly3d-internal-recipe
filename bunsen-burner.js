// Asset: bunsen_burner | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical-grade laboratory Bunsen burner showcase with rotary air collar, needle valve, luminous flame, and optional tripod gauze & gas hose.
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bunsen_burner',
  name: 'Laboratory Bunsen Burner',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_apparatus', 'heat_source', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'lab', 'bunsen', 'burner', 'education', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the burner assembly',
    top_stack: 'Heating surface atop the wire gauze or nozzle for beakers and flasks',
    vfx_origin: 'Nozzle crown origin for custom flame or heat-shimmer particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_steel',
      options: ['clinical_steel', 'vintage_brass', 'academic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.82,
      step: 0.04
    },
    hasTripodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGasHose: {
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
      label: 'Clinical Lab Burner',
      values: { colorway: 'clinical_steel', accentColor: '', barrelHeight: 0.62, hasTripodStand: true, hasGasHose: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Burner',
      values: { colorway: 'vintage_brass', accentColor: '', barrelHeight: 0.46, hasTripodStand: false, hasGasHose: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Chemistry Rig',
      values: { colorway: 'academic_cobalt', accentColor: '', barrelHeight: 0.82, hasTripodStand: true, hasGasHose: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Roaring Blue Flame',
      values: { colorway: 'clinical_steel', accentColor: '#00E5FF', barrelHeight: 0.66, hasTripodStand: true, hasGasHose: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Burner & Hose',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', barrelHeight: 0.58, hasTripodStand: false, hasGasHose: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'erlenmeyer_flask_set',
    'laboratory_microscope',
    'test_tube_rack',
    'periodic_element_cube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_steel', 'vintage_brass', 'academic_cobalt'], 'clinical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.46, 0.82, 0.62);
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const hasGasHose = options.hasGasHose !== undefined ? Boolean(options.hasGasHose) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, barrelHeight, hasTripodStand, hasGasHose, nightMode, scale: S });

  const PALETTES = {
    clinical_steel:  { base: '#3A4350', plinth: '#262C34', steel: '#C2CDD8', brass: '#D4A24C', iron: '#343B44', hose: '#3C424A', ceramic: '#EEF3F7', flameIn: '#00E5FF', flameOut: '#2F80FF' },
    vintage_brass:   { base: '#3C322A', plinth: '#2B2420', steel: '#D8B162', brass: '#C48A34', iron: '#3A3430', hose: '#6E362A', ceramic: '#F2EAD9', flameIn: '#FF9E2C', flameOut: '#FF5E3A' },
    academic_cobalt: { base: '#284B7A', plinth: '#232B36', steel: '#B8C6D6', brass: '#DFB054', iron: '#303946', hose: '#2E3A48', ceramic: '#EDF4FA', flameIn: '#00E5FF', flameOut: '#4B6BFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_steel;
  const flameInHex = resolveHex(accentColor, pal.flameIn);
  const flameOutHex = resolveHex(accentColor, pal.flameOut);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.72 * S;
  const plinthTopY = footH + plinthH;
  const castBaseH = 0.105 * S;
  const castTopY = plinthTopY + castBaseH;
  const throatH = 0.110 * S;
  const throatY = castTopY + throatH * 0.52;
  const throatTopY = castTopY + throatH;
  const barrelH = barrelHeight * S;
  const barrelTopY = throatTopY + barrelH;
  const crownH = 0.055 * S;
  const crownTopY = barrelTopY + crownH;
  const tripodY = crownTopY + 0.19 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    castBaseH, castTopY, throatH, throatY, throatTopY,
    barrelH, barrelTopY, crownH, crownTopY, tripodY,
    rCastBase: 0.185 * S,
    rThroat: 0.062 * S,
    rCollar: 0.056 * S,
    rBarrel: 0.044 * S,
    rCrown: 0.054 * S,
    rTripodRing: 0.215 * S,
    rTripodFoot: 0.285 * S,
    rFlameIn: 0.028 * S,
    rFlameOut: 0.044 * S,
    rHose: 0.022 * S
  });

  const matBase = makeMat('mat_burner_base', 'primary_surface', {
    color: pal.base, roughness: 0.44, metalness: 0.16, hdrClearcoat: 0.45
  });
  const matPlinth = makeMat('mat_burner_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_burner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_burner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_burner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matHose = makeMat('mat_burner_hose', 'secondary_trim', {
    color: pal.hose, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_burner_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.78, metalness: 0.02
  });
  const matFlameIn = makeMat('mat_flame_inner', 'emissive_core', {
    color: flameInHex, roughness: 0.10, metalness: 0.05,
    emissive: flameInHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameInHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameInHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOut = makeMat('mat_flame_outer', 'glass_clear', {
    color: flameOutHex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    emissive: flameOutHex, emissiveIntensity: nightMode ? 1.35 : 0.40,
    dayEmissive: flameOutHex, dayEmissiveIntensity: 0.40,
    nightEmissive: flameOutHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
    const fIn = rHex(applied.accentColor, p.flameIn);
    const fOut = rHex(applied.accentColor, p.flameOut);
    if (matByName.mat_burner_base) matByName.mat_burner_base.color.set(p.base);
    if (matByName.mat_burner_plinth) matByName.mat_burner_plinth.color.set(p.plinth);
    if (matByName.mat_burner_steel) matByName.mat_burner_steel.color.set(p.steel);
    if (matByName.mat_burner_brass) matByName.mat_burner_brass.color.set(p.brass);
    if (matByName.mat_burner_iron) matByName.mat_burner_iron.color.set(p.iron);
    if (matByName.mat_burner_hose) matByName.mat_burner_hose.color.set(p.hose);
    if (matByName.mat_burner_ceramic) matByName.mat_burner_ceramic.color.set(p.ceramic);
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(fIn);
      setDayEmissive(matByName.mat_flame_inner, fIn, 0.65);
      setNightEmissive(matByName.mat_flame_inner, fIn, 1.85);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fOut);
      setDayEmissive(matByName.mat_flame_outer, fOut, 0.40);
      setNightEmissive(matByName.mat_flame_outer, fOut, 1.35);
    }
    if (matByName.mat_burner_plaque_decal) {
      setDayEmissive(matByName.mat_burner_plaque_decal, fIn, 0.25);
      setNightEmissive(matByName.mat_burner_plaque_decal, fIn, 1.15);
    }
  });

  // 1. Lab Display Plinth, Feet, Front Telemetry Plaque & Rear Service Panel
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('lab_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.105 * S, L.footH + 0.010 * S, 0.105 * S, 0.012 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lab_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.55));
  const plaqueHousing = markNamedPart(makeMesh('burner_plaque_bezel', plaqueBezelGeo, matSteel));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_burner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = flameInHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F1FA';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BUNSEN LAB-01', 30, 68, w - 130);
    ctx2d.fillStyle = flameInHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('1500 C  |  CH4', 30, 118, w - 130);
    ctx2d.fillStyle = flameInHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 58, h * 0.5, 20, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.10,
    dayEmissive: flameInHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameInHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('burner_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(0.30 * S, 0.072 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S);
  const rearPanel = makeMesh('burner_rear_vent', rearPanelGeo, matIron);
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`burner_rear_screw_${sx > 0 ? 'l' : 'r'}`, rearBoltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(sx * 0.175 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(bolt);
  }
  rearBoltGeo.dispose();

  // 2. Heavy Cast-Iron Stepped Burner Base & Brass Bolts
  const castGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rCastBase, -0.010 * S],
    [L.rCastBase, 0.022 * S],
    [L.rCastBase * 0.90, 0.036 * S],
    [L.rCastBase * 0.72, 0.056 * S],
    [L.rCastBase * 0.48, 0.088 * S],
    [L.rThroat * 1.12, L.castBaseH],
    [0, L.castBaseH]
  ], 24);
  const castBase = markNamedPart(makeMesh('burner_cast_foot', castGeo, matBase));
  castBase.position.set(0, L.plinthTopY, 0);
  animGroup.add(castBase);
  castGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rv = makeMesh(`burner_base_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * L.rCastBase * 0.80, L.plinthTopY + 0.038 * S, Math.sin(ang) * L.rCastBase * 0.80);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const pilotLed = makeMesh('burner_indicator_led', ledGeo, matFlameIn, false);
  pilotLed.position.set(0, L.plinthTopY + 0.050 * S, L.rCastBase * 0.76);
  animGroup.add(pilotLed);
  ledGeo.dispose();

  // 3. Brass Throat Coupling, Needle Valve (-X), & Serrated Gas Barb (+X)
  const throatGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rThroat * 1.16, -0.012 * S],
    [L.rThroat * 1.16, 0.024 * S],
    [L.rThroat, 0.032 * S],
    [L.rThroat, L.throatH - 0.018 * S],
    [L.rCollar * 0.92, L.throatH],
    [0, L.throatH]
  ], 18);
  const throatMesh = markNamedPart(makeMesh('burner_base_neck', throatGeo, matBrass));
  throatMesh.position.set(0, L.castTopY, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const valveStemGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.026 * S, 0.055 * S],
    [0.018 * S, 0.062 * S],
    [0.018 * S, 0.115 * S],
    [0, 0.115 * S]
  ], 14);
  const valveStem = makeMesh('burner_needle_valve_stem', valveStemGeo, matBrass);
  valveStem.rotation.z = Math.PI * 0.5;
  valveStem.position.set(-L.rThroat * 0.72, L.throatY, 0);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-L.rThroat * 0.72 - 0.112 * S, L.throatY, 0], {
    role: 'needle_valve', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
  }));
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.052 * S, 0.042 * S, 0.45),
    0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }
  ));
  const wheelMesh = makeMesh('burner_valve_wheel', wheelGeo, matSteel);
  valvePivot.add(wheelMesh);
  wheelGeo.dispose();

  const capGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const valveCap = makeMesh('burner_valve_cap', capGeo, matBrass);
  valveCap.position.set(-0.012 * S, 0, 0);
  valvePivot.add(valveCap);
  capGeo.dispose();

  const barbGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.032 * S],
    [0.020 * S, 0.040 * S],
    [0.025 * S, 0.064 * S],
    [0.018 * S, 0.070 * S],
    [0.024 * S, 0.096 * S],
    [0.017 * S, 0.102 * S],
    [0.021 * S, 0.128 * S],
    [0.015 * S, 0.138 * S],
    [0, 0.138 * S]
  ], 14);
  const gasBarb = markNamedPart(makeMesh('burner_gas_barb', barbGeo, matBrass));
  gasBarb.rotation.z = -Math.PI * 0.5;
  gasBarb.position.set(L.rThroat * 0.72, L.throatY, 0);
  animGroup.add(gasBarb);
  barbGeo.dispose();

  // 4. Rotary Air-Intake Collar (`collar_pivot`)
  const collarH = 0.095 * S;
  const collarPivot = markNamedPart(mountPivotAtLocal('collar_pivot', animGroup, [0, L.throatTopY + collarH * 0.5, 0], {
    role: 'air_intake_collar', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
  }));

  const collarGeo = makeLatheProfile([
    [0, -collarH * 0.5],
    [L.rCollar * 1.06, -collarH * 0.5],
    [L.rCollar * 1.06, -collarH * 0.34],
    [L.rCollar, -collarH * 0.28],
    [L.rCollar, collarH * 0.28],
    [L.rCollar * 1.06, collarH * 0.34],
    [L.rCollar * 1.06, collarH * 0.5],
    [0, collarH * 0.5]
  ], 20);
  const collarMesh = makeMesh('burner_air_collar', collarGeo, matBrass);
  collarPivot.add(collarMesh);
  collarGeo.dispose();

  const portGeo = makeRoundedBox(0.042 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.5);
  for (const sz of [-1, 1]) {
    const port = makeMesh(`burner_air_port_${sz > 0 ? 'f' : 'b'}`, portGeo, matIron);
    port.position.set(0, 0, sz * (L.rCollar - 0.002 * S));
    collarPivot.add(port);
  }
  portGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.005 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`burner_collar_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matSteel);
    grip.position.set(sx * (L.rCollar + 0.006 * S), 0, 0);
    collarPivot.add(grip);
  }
  gripGeo.dispose();

  // 5. Tall Brushed-Steel Mixing Barrel, Cooling Ring & Flame Stabilizer Crown
  const barrelGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rBarrel, -0.015 * S],
    [L.rBarrel, L.barrelH - 0.020 * S],
    [L.rBarrel * 0.94, L.barrelH + 0.010 * S],
    [0, L.barrelH + 0.010 * S]
  ], 20);
  const barrelMesh = markNamedPart(makeMesh('burner_barrel_tube', barrelGeo, matSteel));
  barrelMesh.position.set(0, L.throatTopY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const coolRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.18, 0.011 * S, 8, 22);
  const coolRing = makeMesh('burner_heat_shield_ring', coolRingGeo, matBrass);
  coolRing.rotation.x = Math.PI * 0.5;
  coolRing.position.set(0, L.barrelTopY - 0.065 * S, 0);
  animGroup.add(coolRing);
  coolRingGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rBarrel * 1.04, -0.010 * S],
    [L.rCrown, 0.018 * S],
    [L.rCrown * 1.06, 0.036 * S],
    [L.rCrown * 0.96, L.crownH],
    [L.rCrown * 0.68, L.crownH],
    [L.rCrown * 0.62, L.crownH - 0.018 * S],
    [0, L.crownH - 0.018 * S]
  ], 22);
  const crownMesh = markNamedPart(makeMesh('burner_flame_crown', crownGeo, matBrass));
  crownMesh.position.set(0, L.barrelTopY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 6. Luminous Dual-Cone Bunsen Flame (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY - 0.014 * S, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.5 }
  }));

  const flameInGeo = makeLatheProfile([
    [0, 0],
    [L.rFlameIn * 0.72, 0.006 * S],
    [L.rFlameIn, 0.032 * S],
    [L.rFlameIn * 0.76, 0.075 * S],
    [L.rFlameIn * 0.34, 0.112 * S],
    [0, 0.132 * S]
  ], 16);
  const flameIn = makeMesh('flame_inner_cone', flameInGeo, matFlameIn, false);
  corePivot.add(flameIn);
  flameInGeo.dispose();

  const flameOutGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rFlameOut * 0.76, 0.008 * S],
    [L.rFlameOut, 0.048 * S],
    [L.rFlameOut * 0.84, 0.108 * S],
    [L.rFlameOut * 0.44, 0.162 * S],
    [0, 0.192 * S]
  ], 18);
  const flameOut = makeMesh('flame_outer_mantle', flameOutGeo, matFlameOut, false);
  flameOut.renderOrder = 4;
  corePivot.add(flameOut);
  flameOutGeo.dispose();

  // 7. Optional Structure A: Flexible Rubber Gas Supply Hose & Bench Coupler
  if (hasGasHose) {
    const couplerX = L.plinthW * 0.33;
    const couplerZ = -L.plinthD * 0.27;
    const hosePts = [
      [L.rThroat * 0.72 + 0.112 * S, L.throatY, 0],
      [L.rThroat * 0.72 + 0.195 * S, L.throatY - 0.008 * S, -0.025 * S],
      [couplerX + 0.02 * S, L.throatY - 0.075 * S, -0.105 * S],
      [couplerX + 0.01 * S, L.plinthTopY + 0.068 * S, couplerZ + 0.035 * S],
      [couplerX, L.plinthTopY + 0.018 * S, couplerZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 24, 12);
    const hoseMesh = markNamedPart(makeMesh('gas_hose_tube', hoseGeo, matHose));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const clampGeo = new THREE.TorusGeometry(L.rHose * 1.15, 0.006 * S, 8, 16);
    const clampBarb = makeMesh('gas_hose_clamp_barb', clampGeo, matBrass);
    clampBarb.rotation.y = Math.PI * 0.5;
    clampBarb.position.set(L.rThroat * 0.72 + 0.125 * S, L.throatY, 0);
    animGroup.add(clampBarb);

    const clampBase = makeMesh('gas_hose_clamp_coupler', clampGeo, matBrass);
    clampBase.rotation.x = Math.PI * 0.5;
    clampBase.position.set(couplerX, L.plinthTopY + 0.044 * S, couplerZ);
    animGroup.add(clampBase);
    clampGeo.dispose();

    const couplerGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.044 * S, -0.010 * S],
      [0.044 * S, 0.018 * S],
      [0.032 * S, 0.028 * S],
      [0.032 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 16);
    const coupler = makeMesh('gas_bench_coupler', couplerGeo, matBrass);
    coupler.position.set(couplerX, L.plinthTopY, couplerZ);
    animGroup.add(coupler);
    couplerGeo.dispose();
  }

  // 8. Optional Structure B: 3-Leg Forged Iron Tripod Stand & Ceramic Wire Gauze
  if (hasTripodStand) {
    const ringGeo = new THREE.TorusGeometry(L.rTripodRing, 0.018 * S, 10, 28);
    const tripodRing = markNamedPart(makeMesh('tripod_top_ring', ringGeo, matIron));
    tripodRing.rotation.x = Math.PI * 0.5;
    tripodRing.position.set(0, L.tripodY, 0);
    animGroup.add(tripodRing);
    ringGeo.dispose();

    const padGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.028 * S, -0.008 * S],
      [0.025 * S, 0.022 * S],
      [0.018 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 12);
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    for (let i = 0; i < legAngles.length; i++) {
      const a = legAngles[i];
      const topPt = [Math.cos(a) * L.rTripodRing, L.tripodY - 0.004 * S, Math.sin(a) * L.rTripodRing];
      const botPt = [Math.cos(a) * L.rTripodFoot, L.plinthTopY + 0.012 * S, Math.sin(a) * L.rTripodFoot];
      makeStrutBetween(`tripod_leg_${i + 1}`, topPt, botPt, [0.013 * S, 0.015 * S], matSteel, {
        embedA: 0.010 * S, embedB: 0.014 * S, radialSeg: 10, parent: animGroup
      });
      const pad = makeMesh(`tripod_foot_pad_${i + 1}`, padGeo, matIron);
      pad.position.set(botPt[0], L.plinthTopY, botPt[2]);
      animGroup.add(pad);
    }
    padGeo.dispose();

    const gauzeW = L.rTripodRing * 2.08;
    const gauzeGeo = bakeConvexEdgeHighlight(makeRoundedBox(gauzeW, 0.014 * S, gauzeW, 0.005 * S, 2, 2.5));
    const gauzeMesh = markNamedPart(makeMesh('tripod_gauze_frame', gauzeGeo, matIron));
    gauzeMesh.position.set(0, L.tripodY + 0.020 * S, 0);
    animGroup.add(gauzeMesh);
    gauzeGeo.dispose();

    const ceramicGeo = makeLatheProfile([
      [0, 0],
      [L.rTripodRing * 0.62, 0],
      [L.rTripodRing * 0.60, 0.010 * S],
      [0, 0.010 * S]
    ], 20);
    const ceramicDisc = makeMesh('tripod_ceramic_disc', ceramicGeo, matCeramic);
    ceramicDisc.position.set(0, L.tripodY + 0.026 * S, 0);
    animGroup.add(ceramicDisc);
    ceramicGeo.dispose();

    const barXGeo = makeRoundedBox(gauzeW * 0.88, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    const barZGeo = makeRoundedBox(0.010 * S, 0.005 * S, gauzeW * 0.88, 0.002 * S, 1, 2.5);
    for (const sOff of [-1, 1]) {
      const bx = makeMesh(`tripod_gauze_bar_x_${sOff > 0 ? 'f' : 'b'}`, barXGeo, matSteel);
      bx.position.set(0, L.tripodY + 0.028 * S, sOff * L.rTripodRing * 0.78);
      animGroup.add(bx);
      const bz = makeMesh(`tripod_gauze_bar_z_${sOff > 0 ? 'l' : 'r'}`, barZGeo, matSteel);
      bz.position.set(sOff * L.rTripodRing * 0.78, L.tripodY + 0.033 * S, 0);
      animGroup.add(bz);
    }
    barXGeo.dispose();
    barZGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  const topAnchorY = hasTripodStand ? L.tripodY + 0.036 * S : L.crownTopY + 0.010 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bunsen_burner',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}