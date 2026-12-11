// Asset: prison_steel_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional stainless steel prison toilet-sink combo with hinged steel lid, recessed TP bay, and rear plumbing chase.

export const meta = {
  id: 'prison_steel_toilet',
  name: 'Prison Steel Toilet',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['seating_fixture', 'openable_lid', 'rear_service_hatch', 'customizable_colorway'],
  sceneTags: ['prison', 'cell', 'toilet', 'steel', 'stainless', 'institutional', 'fixture', 'interior', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Ergonomic stainless steel toilet seat center for seated characters or props',
    top_stack: 'Upper sink ledge or cistern top for soap bars, cups, or small cell props',
    interior_socket: 'Recessed rear plumbing chase cavity for hidden contraband or maintenance tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'weathered_cellblock', 'high_security_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.64,
      step: 0.02
    },
    hasSinkCombo: {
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
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Cellblock Combo',
      values: { colorway: 'brushed_steel', accentColor: '', unitWidth: 0.54, hasSinkCombo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Toilet',
      values: { colorway: 'weathered_cellblock', accentColor: '', unitWidth: 0.46, hasSinkCombo: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Inspection Unit',
      values: { colorway: 'high_security_slate', accentColor: '', unitWidth: 0.64, hasSinkCombo: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lockdown Night Maintenance',
      values: { colorway: 'high_security_slate', accentColor: '#00E5FF', unitWidth: 0.56, hasSinkCombo: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Weathered Cistern',
      values: { colorway: 'weathered_cellblock', accentColor: '#FF9E2C', unitWidth: 0.58, hasSinkCombo: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_steel_bunk_bed',
    'prison_cell_desk_stool',
    'prison_wall_mirror_shelf',
    'prison_cell_bar_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'weathered_cellblock', 'high_security_slate'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.46, 0.64, 0.54);
  const hasSinkCombo = options.hasSinkCombo !== undefined ? Boolean(options.hasSinkCombo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, unitWidth, hasSinkCombo, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_steel: {
      steel: '#B6C0CA', chrome: '#D9E2EC', darkIron: '#3A414A',
      rubber: '#262A30', copper: '#B87344', water: '#2A6F8E',
      paper: '#F2EFE9', led: '#3FB950', labelBg: '#2C333B'
    },
    weathered_cellblock: {
      steel: '#9DA4AB', chrome: '#BDC6CE', darkIron: '#3D3B38',
      rubber: '#2B2826', copper: '#9C5E35', water: '#2F6475',
      paper: '#E6DEC8', led: '#FF9E2C', labelBg: '#3A352F'
    },
    high_security_slate: {
      steel: '#7B8794', chrome: '#C4D0DC', darkIron: '#262C34',
      rubber: '#1E2228', copper: '#A86E48', water: '#1F5D7A',
      paper: '#ECEFF2', led: '#00E5FF', labelBg: '#1F252D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const unitW = unitWidth * S;
  const cabinetD = 0.34 * S;
  const cabinetH = (hasSinkCombo ? 0.90 : 0.72) * S;
  const cabinetZ = -0.15 * S;
  const cabinetFrontZ = cabinetZ + cabinetD * 0.5;
  const cabinetBackZ = cabinetZ - cabinetD * 0.5;
  const plinthH = 0.032 * S;
  const seatY = 0.43 * S;
  const rBowlX = 0.175 * S;
  const rBowlZ = 0.215 * S;
  const bowlZ = cabinetFrontZ + rBowlZ * 0.92;
  const lidHingeZ = cabinetFrontZ + 0.032 * S;
  const lidW = rBowlX * 1.94;
  const lidD = rBowlZ * 1.94;
  const doorW = unitW * 0.66;
  const doorH = 0.44 * S;
  const doorHalfW = doorW * 0.5;
  const doorCenterY = plinthH + 0.09 * S + doorH * 0.5;
  const rPipe = 0.016 * S;
  const rBolt = 0.011 * S;

  const L = strictLayout({
    S, unitW, cabinetD, cabinetH, cabinetZ, cabinetFrontZ, cabinetBackZ,
    plinthH, seatY, rBowlX, rBowlZ, bowlZ, lidHingeZ, lidW, lidD,
    doorW, doorH, doorHalfW, doorCenterY, rPipe, rBolt, hasSinkCombo
  });

  const smoothVal = Math.max(2.2, Math.min(2.65, roleProfile.smoothness || 2.45));

  const matSteel = makeMat('mat_toilet_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_toilet_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matDarkIron = makeMat('mat_toilet_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_toilet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_toilet_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_toilet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWater = makeMat('mat_toilet_water', 'glass_clear', {
    color: pal.water, roughness: 0.09, metalness: 0.14
  });
  const matBtnHot = makeMat('mat_toilet_btn_hot', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.12
  });
  const matBtnCold = makeMat('mat_toilet_btn_cold', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.36, metalness: 0.12
  });
  const matLed = makeMat('mat_toilet_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_toilet_steel) matByName.mat_toilet_steel.color.set(p.steel);
    if (matByName.mat_toilet_chrome) matByName.mat_toilet_chrome.color.set(p.chrome);
    if (matByName.mat_toilet_iron) matByName.mat_toilet_iron.color.set(p.darkIron);
    if (matByName.mat_toilet_rubber) matByName.mat_toilet_rubber.color.set(p.rubber);
    if (matByName.mat_toilet_copper) matByName.mat_toilet_copper.color.set(p.copper);
    if (matByName.mat_toilet_paper) matByName.mat_toilet_paper.color.set(p.paper);
    if (matByName.mat_toilet_water) matByName.mat_toilet_water.color.set(p.water);
    if (matByName.mat_toilet_led) {
      matByName.mat_toilet_led.color.set(lHex);
      setDayEmissive(matByName.mat_toilet_led, lHex, 0.18);
      setNightEmissive(matByName.mat_toilet_led, lHex, 1.40);
    }
  });

  // 1. Floor Mounting Plinth & Tamper-Proof Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.036 * S, L.plinthH, L.cabinetD + 0.036 * S, 0.009 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('toilet_floor_flange', plinthGeo, matDarkIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.cabinetZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gasketGeo = makeRoundedBox(L.unitW + 0.018 * S, 0.008 * S, L.cabinetD + 0.018 * S, 0.004 * S, 1, 2.6);
  const gasketMesh = makeMesh('toilet_floor_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.plinthH + 0.004 * S, L.cabinetZ);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 0, 1]) {
      const bolt = makeMesh(`toilet_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz + 1}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.unitW * 0.5 + 0.002 * S), L.plinthH + 0.005 * S, L.cabinetZ + sz * (L.cabinetD * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Rear Stainless Chase Cabinet with Recessed Back Plumbing Bay (-Z)
  const cabBodyH = L.cabinetH - L.plinthH - (L.hasSinkCombo ? 0.11 * S : 0.045 * S);
  const cabBodyY = L.plinthH + cabBodyH * 0.5;
  const cabGeo = makeRecessedPanel(L.unitW, cabBodyH, L.cabinetD, 0.065 * S, 0.13 * S, 0.014 * S, { upAxis: '-z' });
  const cabMesh = markNamedPart(makeMesh('toilet_chase_cabinet', cabGeo, matSteel));
  cabMesh.position.set(0, cabBodyY, L.cabinetZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Reinforced front corner bumper strips
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, cabBodyH - 0.02 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`toilet_cabinet_trim_${sx > 0 ? 'l' : 'r'}`, cornerTrimGeo, matChrome);
    trim.position.set(sx * (L.unitW * 0.5 - 0.004 * S), cabBodyY, L.cabinetFrontZ - 0.004 * S);
    animGroup.add(trim);
  }
  cornerTrimGeo.dispose();

  // 3. Sculpted Cantilevered Stainless Steel Pedestal & Hollow Toilet Bowl (+Z)
  const shroudW = L.rBowlX * 1.46;
  const shroudH = L.seatY - L.plinthH - 0.09 * S;
  const shroudD = L.rBowlZ * 1.55;
  const shroudGeo = makeRoundedBox(shroudW, shroudH, shroudD, 0.048 * S, { segments: 3, smoothness: 2.35, taper: 1.12 });
  const shroudMesh = markNamedPart(makeMesh('toilet_bowl_pedestal', shroudGeo, matSteel));
  shroudMesh.position.set(0, L.plinthH + shroudH * 0.5, L.cabinetFrontZ + shroudD * 0.36);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Front floor footplate under bowl shroud
  const bowlFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(shroudW * 1.06, L.plinthH, shroudD * 0.88, 0.012 * S, 2, smoothVal));
  const bowlFoot = makeMesh('toilet_bowl_footplate', bowlFootGeo, matDarkIron);
  bowlFoot.position.set(0, L.plinthH * 0.5, L.cabinetFrontZ + shroudD * 0.38);
  animGroup.add(bowlFoot);
  bowlFootGeo.dispose();

  // Hollow watertight double-walled stainless steel toilet bowl (Lathe scaled to elongated oval)
  const bowlProfile = [
    [0, 0.0],
    [0.52, 0.0],
    [0.74, 0.045],
    [0.92, 0.11],
    [1.00, 0.165],
    [0.97, 0.195],
    [0.86, 0.198],
    [0.76, 0.185],
    [0.72, 0.12],
    [0.54, 0.055],
    [0.34, 0.032],
    [0, 0.032]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 24, [L.rBowlX, S, L.rBowlZ]);
  const bowlMesh = markNamedPart(makeMesh('toilet_steel_bowl', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.seatY - 0.198 * S, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Polished rolled seat rim ring
  const rimGeo = new THREE.TorusGeometry(1.0, 0.115, 10, 24);
  rimGeo.rotateX(Math.PI * 0.5);
  rimGeo.scale(L.rBowlX * 0.88, 0.16 * S, L.rBowlZ * 0.88);
  const rimMesh = markNamedPart(makeMesh('toilet_seat_rim', rimGeo, matChrome));
  rimMesh.position.set(0, L.seatY - 0.008 * S, L.bowlZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Glossy dark water surface inside bowl trap
  const waterGeo = new THREE.CylinderGeometry(1.0, 0.85, 0.012 * S, 18);
  waterGeo.scale(L.rBowlX * 0.58, 1.0, L.rBowlZ * 0.58);
  const waterMesh = makeMesh('toilet_bowl_water', waterGeo, matWater, false);
  waterMesh.position.set(0, L.seatY - 0.132 * S, L.bowlZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Rear bowl-to-cabinet welded gusset collar
  const neckCollarGeo = makeRoundedBox(L.rBowlX * 1.65, 0.15 * S, 0.09 * S, 0.022 * S, 2, smoothVal);
  const neckCollar = makeMesh('toilet_bowl_collar', neckCollarGeo, matSteel);
  neckCollar.position.set(0, L.seatY - 0.085 * S, L.cabinetFrontZ + 0.03 * S);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // 4. Hinged Heavy Security Steel Lid (lid_pivot at upper-rear rim, clears cabinet front)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatY + 0.016 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  // Twin hinge knuckles anchored at pivot origin
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`toilet_lid_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matDarkIron);
    kn.position.set(sx * 0.085 * S, 0, 0);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // Sculpted domed stainless steel lid slab extending in +Z from hinge
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.024 * S, L.lidD, 0.010 * S, 2, 2.3));
  const lidMesh = markNamedPart(makeMesh('toilet_steel_lid', lidGeo, matSteel));
  lidMesh.position.set(0, 0.008 * S, L.lidD * 0.5 + 0.006 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Recessed grip lip & rubber bumpers on underside of lid
  const lidGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const lidGrip = makeMesh('toilet_lid_pull', lidGripGeo, matChrome);
  lidGrip.position.set(0, 0.020 * S, L.lidD - 0.016 * S);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    const bmp = makeMesh(`toilet_lid_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bmp.position.set(sx * (L.lidW * 0.34), -0.006 * S, L.lidD * 0.72);
    lidOffset.add(bmp);
  }
  bumperGeo.dispose();

  // 5. Front Flush Control Panel & Localized Status LED
  const flushY = L.hasSinkCombo ? (L.cabinetH - 0.21 * S) : (L.cabinetH - 0.14 * S);
  const flushPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.018 * S, 0.007 * S, 2, 2.8));
  const flushPlate = markNamedPart(makeMesh('toilet_flush_escutcheon', flushPlateGeo, matDarkIron));
  flushPlate.position.set(0, flushY, L.cabinetFrontZ + 0.007 * S);
  animGroup.add(flushPlate);
  flushPlateGeo.dispose();

  const flushBtnGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.018 * S, 12);
  flushBtnGeo.rotateX(Math.PI * 0.5);
  const flushBtn = markNamedPart(makeMesh('toilet_flush_button', flushBtnGeo, matChrome));
  flushBtn.position.set(-0.028 * S, flushY, L.cabinetFrontZ + 0.018 * S);
  animGroup.add(flushBtn);
  flushBtnGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 10);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledBezel = makeMesh('toilet_status_bezel', ledBezelGeo, matChrome);
  ledBezel.position.set(0.044 * S, flushY, L.cabinetFrontZ + 0.015 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBulbGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  const ledBulb = markNamedPart(makeMesh('toilet_status_led', ledBulbGeo, matLed, false));
  ledBulb.position.set(0.044 * S, flushY, L.cabinetFrontZ + 0.020 * S);
  animGroup.add(ledBulb);
  ledBulbGeo.dispose();

  // 6. Upper Deck: Integrated Stainless Sink Combo OR Standalone Flat Cistern Cap
  if (L.hasSinkCombo) {
    const sinkH = 0.11 * S;
    const sinkY = L.cabinetH - sinkH * 0.5;
    const sinkGeo = makeRecessedPanel(L.unitW + 0.012 * S, sinkH, L.cabinetD + 0.024 * S, 0.052 * S, sinkH * 0.74, 0.012 * S, { upAxis: '+y' });
    const sinkMesh = markNamedPart(makeMesh('toilet_sink_basin', sinkGeo, matSteel));
    sinkMesh.position.set(0, sinkY, L.cabinetZ + 0.008 * S);
    animGroup.add(sinkMesh);
    sinkGeo.dispose();

    // Drain strainer ring & dark drain throat
    const drainRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 16);
    drainRingGeo.rotateX(Math.PI * 0.5);
    const drainRing = makeMesh('toilet_sink_drain_ring', drainRingGeo, matChrome);
    drainRing.position.set(0, L.cabinetH - sinkH * 0.72, L.cabinetZ + 0.02 * S);
    animGroup.add(drainRing);
    drainRingGeo.dispose();

    const drainHoleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.006 * S, 12);
    const drainHole = makeMesh('toilet_sink_drain_hole', drainHoleGeo, matDarkIron);
    drainHole.position.set(0, L.cabinetH - sinkH * 0.725, L.cabinetZ + 0.02 * S);
    animGroup.add(drainHole);
    drainHoleGeo.dispose();

    // Anti-ligature slanted backsplash & bubbler spout
    const splashH = 0.16 * S;
    const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.010 * S, splashH, 0.056 * S, 0.010 * S, 2, smoothVal));
    const splashMesh = markNamedPart(makeMesh('toilet_sink_backsplash', splashGeo, matSteel));
    splashMesh.position.set(0, L.cabinetH + splashH * 0.5 - 0.008 * S, L.cabinetBackZ + 0.028 * S);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    const spoutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.064 * S, 0.010 * S, 2, 2.5));
    const spoutBase = markNamedPart(makeMesh('toilet_sink_faucet', spoutBaseGeo, matChrome));
    spoutBase.position.set(0, L.cabinetH + 0.048 * S, L.cabinetBackZ + 0.072 * S);
    animGroup.add(spoutBase);
    spoutBaseGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.048 * S], [0, 0.048 * S]], 10);
    const nozzle = makeMesh('toilet_sink_nozzle', nozzleGeo, matChrome);
    nozzle.position.set(0, L.cabinetH + 0.038 * S, L.cabinetBackZ + 0.098 * S);
    nozzle.rotation.x = 1.95;
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    // Hot & Cold push buttons on backsplash
    const tapBtnGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 10);
    tapBtnGeo.rotateX(Math.PI * 0.5);
    const hotBtn = makeMesh('toilet_tap_hot', tapBtnGeo, matBtnHot);
    hotBtn.position.set(-0.088 * S, L.cabinetH + 0.052 * S, L.cabinetBackZ + 0.058 * S);
    const coldBtn = makeMesh('toilet_tap_cold', tapBtnGeo, matBtnCold);
    coldBtn.position.set(0.088 * S, L.cabinetH + 0.052 * S, L.cabinetBackZ + 0.058 * S);
    animGroup.add(hotBtn, coldBtn);
    tapBtnGeo.dispose();

    // Recessed soap bar resting on upper right deck
    const soapGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.046 * S, 0.008 * S, 2, 2.2);
    const soapMesh = makeMesh('toilet_cell_soap', soapGeo, matPaper);
    soapMesh.position.set(L.unitW * 0.31, L.cabinetH + 0.009 * S, L.cabinetZ + 0.06 * S);
    soapMesh.rotation.y = -0.18;
    animGroup.add(soapMesh);
    soapGeo.dispose();
  } else {
    // Standalone flat-top security cistern cap with recessed bolts
    const capH = 0.048 * S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.016 * S, capH, L.cabinetD + 0.016 * S, 0.011 * S, 2, smoothVal));
    const capMesh = markNamedPart(makeMesh('toilet_cistern_cap', capGeo, matSteel));
    capMesh.position.set(0, L.cabinetH - capH * 0.5, L.cabinetZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW * 0.58, 0.012 * S, L.cabinetD * 0.52, 0.005 * S, 1, 2.6));
    const topPlate = makeMesh('toilet_cistern_top_plate', topPlateGeo, matDarkIron);
    topPlate.position.set(0, L.cabinetH + 0.005 * S, L.cabinetZ);
    animGroup.add(topPlate);
    topPlateGeo.dispose();
  }

  // 7. Side Recessed Toilet Paper Alcove (+X face) & Roll
  const tpY = L.seatY + 0.08 * S;
  const tpBoxGeo = makeRecessedPanel(0.09 * S, 0.15 * S, 0.15 * S, 0.018 * S, 0.072 * S, 0.006 * S, { upAxis: '+x' });
  const tpBox = markNamedPart(makeMesh('toilet_tp_alcove', tpBoxGeo, matDarkIron));
  tpBox.position.set(L.unitW * 0.5 - 0.026 * S, tpY, L.cabinetZ + 0.03 * S);
  animGroup.add(tpBox);
  tpBoxGeo.dispose();

  const tpRollGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.046 * S, -0.048 * S],
    [0.048 * S, 0],
    [0.046 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  tpRollGeo.rotateX(Math.PI * 0.5);
  const tpRoll = markNamedPart(makeMesh('toilet_tp_roll', tpRollGeo, matPaper));
  tpRoll.position.set(L.unitW * 0.5 - 0.016 * S, tpY, L.cabinetZ + 0.03 * S);
  animGroup.add(tpRoll);
  tpRollGeo.dispose();

  const tpCoreGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.102 * S, 10);
  tpCoreGeo.rotateX(Math.PI * 0.5);
  const tpCore = makeMesh('toilet_tp_core', tpCoreGeo, matDarkIron);
  tpCore.position.set(L.unitW * 0.5 - 0.016 * S, tpY, L.cabinetZ + 0.03 * S);
  animGroup.add(tpCore);
  tpCoreGeo.dispose();

  // 8. Rear Plumbing Chase Interior & Outward-Swinging Service Hatch (-Z)
  const pipeZ = L.cabinetBackZ + 0.075 * S;
  makeStrutBetween('toilet_pipe_supply_l', [-0.095 * S, L.plinthH + 0.04 * S, pipeZ], [-0.095 * S, L.cabinetH - 0.14 * S, pipeZ], L.rPipe, matCopper, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('toilet_pipe_supply_r', [0.095 * S, L.plinthH + 0.04 * S, pipeZ], [0.095 * S, L.cabinetH - 0.14 * S, pipeZ], L.rPipe, matCopper, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('toilet_pipe_crossbar', [-0.095 * S, L.doorCenterY + 0.06 * S, pipeZ], [0.095 * S, L.doorCenterY + 0.06 * S, pipeZ], L.rPipe * 0.85, matCopper, { parent: animGroup, embed: 0.010 * S });

  // Cast-iron rear waste stub
  const wastePipeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.06 * S], [0.044 * S, 0.065 * S], [0.044 * S, 0.11 * S], [0, 0.11 * S]], 12);
  wastePipeGeo.rotateX(-Math.PI * 0.5);
  const wastePipe = makeMesh('toilet_waste_stub', wastePipeGeo, matDarkIron);
  wastePipe.position.set(0, L.plinthH + 0.14 * S, L.cabinetBackZ + 0.12 * S);
  animGroup.add(wastePipe);
  wastePipeGeo.dispose();

  // Shutoff valve handwheel inside rear bay
  const valveWheelGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 14);
  const valveWheel = markNamedPart(makeMesh('toilet_shutoff_valve', valveWheelGeo, matBtnHot));
  valveWheel.position.set(-0.095 * S, L.doorCenterY + 0.06 * S, pipeZ - 0.026 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  // Outward-swinging rear service door hinged at +X on -Z face (rot.y < 0 swings outward toward -Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHalfW, L.doorCenterY, L.cabinetBackZ - 0.006 * S], {
    role: 'rear_service_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.018 * S, 0.006 * S, 2, 2.7));
  const doorPanel = markNamedPart(makeMesh('toilet_rear_hatch_door', doorPanelGeo, matSteel));
  doorPanel.position.set(-L.doorHalfW, 0, -0.009 * S);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  // Louvered vent slats & security lock on rear hatch
  const louverGeo = makeRoundedBox(L.doorW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`toilet_rear_louver_${i + 1}`, louverGeo, matDarkIron);
    slat.position.set(-L.doorHalfW, 0.11 * S - i * 0.036 * S, -0.020 * S);
    slat.rotation.x = 0.25;
    doorOff.add(slat);
  }
  louverGeo.dispose();

  const keyLockGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 10);
  keyLockGeo.rotateX(Math.PI * 0.5);
  const keyLock = makeMesh('toilet_rear_keylock', keyLockGeo, matChrome);
  keyLock.position.set(-L.doorW + 0.042 * S, 0, -0.020 * S);
  doorOff.add(keyLock);
  keyLockGeo.dispose();

  // 9. Stamped Institutional Serial Plate Decals (Front & Rear)
  const matSerialDecal = makeCanvasDecal('mat_toilet_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9E2EC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL-04B // 304SS', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('toilet_front_serial_plate', cabMesh, matSerialDecal, [0.19 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, cabBodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('toilet_rear_warning_plate', doorPanel, matSerialDecal, [L.doorW * 0.56, 0.044 * S], {
    face: '-z',
    offsetUV: [0, -0.12 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOff
  });

  // 10. Sockets & Analytical Physics Collider
  addSocket('seat_point', animGroup, [0, L.seatY, L.bowlZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabinetH, L.cabinetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.doorCenterY - 0.08 * S, L.cabinetBackZ + 0.06 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_toilet_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}