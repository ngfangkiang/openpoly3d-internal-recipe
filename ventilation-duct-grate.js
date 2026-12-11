// Asset: ventilation_duct_grate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted hinged industrial ventilation duct grate with recessed plenum, angled louvers, optional exhaust fan, and hazard nameplate.

export const meta = {
  id: 'ventilation_duct_grate',
  name: 'Ventilation Duct Grate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_hatch', 'stealth_passage', 'customizable_colorway'],
  sceneTags: ['ventilation', 'duct', 'grate', 'industrial', 'stealth', 'hatch', 'trigger', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed ventilation duct cavity for hidden pickups, keycards, or airflow VFX',
    top_stack: 'Upper outer duct flange edge for mounting sensors, beacons, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_steel',
      options: ['industrial_steel', 'hazard_yellow', 'bunker_olive']
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.06,
      step: 0.06
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasExhaustFan: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Steel Vent',
      values: { colorway: 'industrial_steel', grateWidth: 0.78, slatCount: 6, hasExhaustFan: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Service Vent',
      values: { colorway: 'bunker_olive', grateWidth: 0.58, slatCount: 4, hasExhaustFan: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Hazard Exhaust',
      values: { colorway: 'hazard_yellow', grateWidth: 1.06, slatCount: 9, hasExhaustFan: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Duct',
      values: { colorway: 'industrial_steel', grateWidth: 0.84, slatCount: 7, hasExhaustFan: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Crawlspace Hatch',
      values: { colorway: 'bunker_olive', grateWidth: 0.96, slatCount: 5, hasExhaustFan: false, openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'industrial_exhaust_fan',
    'wall_conduit_junction_box',
    'security_keycard_panel',
    'metal_duct_elbow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'bunker_olive'], 'industrial_steel');
  const grateWidth = clamp(options.grateWidth, 0.58, 1.06, 0.78);
  const slatCount = clampInt(options.slatCount, 4, 9, 6);
  const hasExhaustFan = options.hasExhaustFan !== undefined ? Boolean(options.hasExhaustFan) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, grateWidth, slatCount, hasExhaustFan, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    industrial_steel: { frame: '#8A96A4', plenum: '#3B434E', hardware: '#4A525D', warning: '#E59A24', led: '#00E5FF' },
    hazard_yellow:    { frame: '#D9A426', plenum: '#363C44', hardware: '#2F353D', warning: '#C93B4B', led: '#FF9E2C' },
    bunker_olive:     { frame: '#5B6B56', plenum: '#333A34', hardware: '#464E48', warning: '#D97B29', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_steel;

  const S = scaleVal;
  const outerW = grateWidth * S;
  const outerH = Math.max(0.50, grateWidth * 0.76) * S;
  const flangeW = 0.068 * S;
  const flangeD = 0.044 * S;
  const plenumW = outerW - flangeW * 1.15;
  const plenumH = outerH - flangeW * 1.15;
  const plenumD = 0.24 * S;
  const innerW = outerW - flangeW * 2;
  const innerH = outerH - flangeW * 2;
  const doorW = innerW + 0.024 * S;
  const doorH = innerH + 0.024 * S;
  const doorStile = 0.036 * S;
  const doorThick = 0.024 * S;
  const doorZ = plenumD + flangeD + doorThick * 0.5 + 0.004 * S;
  const hingeY = doorH * 0.30;
  const plateW = Math.min(0.24 * S, outerW * 0.34);
  const plateH = flangeW * 0.68;
  const plateD = 0.012 * S;
  const rBolt = 0.011 * S;
  const rPin = 0.010 * S;
  const rFan = Math.min(innerW, innerH) * 0.40;
  const rHub = rFan * 0.28;
  const rLed = 0.014 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, outerW, outerH, flangeW, flangeD, plenumW, plenumH, plenumD,
    innerW, innerH, doorW, doorH, doorStile, doorThick, doorZ, hingeY,
    plateW, plateH, plateD, rBolt, rPin, rFan, rHub, rLed, smooth,
    slatCount, hasExhaustFan
  });

  const matFrame = makeMat('mat_vent_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPlenum = makeMat('mat_vent_plenum', 'secondary_trim', {
    color: pal.plenum, roughness: 0.58, metalness: 0.42, hdrMetalness: 0.76,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_vent_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_vent_gasket', 'secondary_trim', {
    color: '#25292E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWarning = makeMat('mat_vent_warning', 'cloth_accent', {
    color: pal.warning, roughness: 0.46, metalness: 0.08
  });
  const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
    color: '#BCE8F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLed = makeMat('mat_vent_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
    if (matByName.mat_vent_frame) matByName.mat_vent_frame.color.set(p.frame);
    if (matByName.mat_vent_plenum) matByName.mat_vent_plenum.color.set(p.plenum);
    if (matByName.mat_vent_hardware) matByName.mat_vent_hardware.color.set(p.hardware);
    if (matByName.mat_vent_warning) matByName.mat_vent_warning.color.set(p.warning);
    if (matByName.mat_vent_led) {
      matByName.mat_vent_led.color.set(p.led);
      setDayEmissive(matByName.mat_vent_led, p.led, 0.22);
      setNightEmissive(matByName.mat_vent_led, p.led, 1.45);
    }
  });

  // 1. Recessed galvanized duct plenum (true hollow +Z cavity)
  const plenumGeo = makeRecessedPanel(
    L.plenumW, L.plenumH, L.plenumD,
    0.032 * S, L.plenumD * 0.84, 0.010 * S,
    { upAxis: '+z' }
  );
  const plenumMesh = markNamedPart(makeMesh('duct_plenum_body', plenumGeo, matPlenum));
  plenumMesh.position.set(0, 0, L.plenumD * 0.5);
  animGroup.add(plenumMesh);
  plenumGeo.dispose();

  // Rear duct coupling collar & stiffening ribs (intentional back_34 & top_down detail)
  const rearCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.plenumW * 0.52, -L.plenumH * 0.52],
      [L.plenumW * 0.52, -L.plenumH * 0.52],
      [L.plenumW * 0.52, L.plenumH * 0.52],
      [-L.plenumW * 0.52, L.plenumH * 0.52]
    ],
    0.028 * S, 0.006 * S,
    {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2,
      holes: [[
        [-L.plenumW * 0.42, -L.plenumH * 0.42],
        [-L.plenumW * 0.42, L.plenumH * 0.42],
        [L.plenumW * 0.42, L.plenumH * 0.42],
        [L.plenumW * 0.42, -L.plenumH * 0.42]
      ]]
    }
  ));
  const rearCollar = markNamedPart(makeMesh('duct_rear_collar', rearCollarGeo, matHardware));
  rearCollar.position.set(0, 0, 0.022 * S);
  animGroup.add(rearCollar);
  rearCollarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plenumW * 0.78, 0.026 * S, 0.018 * S, 0.005 * S, 1, L.smooth));
  for (const [rIdx, ry] of [[1, L.plenumH * 0.22], [2, -L.plenumH * 0.22]]) {
    const rib = makeMesh(`duct_rear_rib_${rIdx}`, ribGeo, matHardware);
    rib.position.set(0, ry, 0.002 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const topConduitGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.088 * S, 0.008 * S, 1, L.smooth);
  const topConduit = markNamedPart(makeMesh('duct_top_junction', topConduitGeo, matHardware));
  topConduit.position.set(L.plenumW * 0.26, L.plenumH * 0.5 + 0.012 * S, L.plenumD * 0.52);
  animGroup.add(topConduit);
  topConduitGeo.dispose();

  // 2. Heavy outer wall-mounting flange frame + acoustic rubber gasket + corner bolts
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.outerW * 0.5, -L.outerH * 0.5],
      [L.outerW * 0.5, -L.outerH * 0.5],
      [L.outerW * 0.5, L.outerH * 0.5],
      [-L.outerW * 0.5, L.outerH * 0.5]
    ],
    L.flangeD, 0.009 * S,
    {
      axis: 'z',
      cornerRadius: 0.016 * S,
      bevelSegments: 2,
      holes: [[
        [-L.innerW * 0.5, -L.innerH * 0.5],
        [-L.innerW * 0.5, L.innerH * 0.5],
        [L.innerW * 0.5, L.innerH * 0.5],
        [L.innerW * 0.5, -L.innerH * 0.5]
      ]]
    }
  ));
  const flangeMesh = markNamedPart(makeMesh('vent_outer_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, 0, L.plenumD + L.flangeD * 0.5 - 0.006 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gasketGeo = makeBeveledExtrude(
    [
      [-(L.innerW * 0.5 + 0.016 * S), -(L.innerH * 0.5 + 0.016 * S)],
      [L.innerW * 0.5 + 0.016 * S, -(L.innerH * 0.5 + 0.016 * S)],
      [L.innerW * 0.5 + 0.016 * S, L.innerH * 0.5 + 0.016 * S],
      [-(L.innerW * 0.5 + 0.016 * S), L.innerH * 0.5 + 0.016 * S]
    ],
    0.012 * S, 0.003 * S,
    {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1,
      holes: [[
        [-L.innerW * 0.5, -L.innerH * 0.5],
        [-L.innerW * 0.5, L.innerH * 0.5],
        [L.innerW * 0.5, L.innerH * 0.5],
        [L.innerW * 0.5, -L.innerH * 0.5]
      ]]
    }
  );
  const gasketMesh = markNamedPart(makeMesh('vent_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.plenumD + L.flangeD - 0.004 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  const boltX = L.outerW * 0.5 - L.flangeW * 0.45;
  const boltY = L.outerH * 0.5 - L.flangeW * 0.45;
  const boltZ = L.plenumD + L.flangeD - 0.002 * S;
  const boltCoords = [
    [-boltX, boltY], [boltX, boltY], [-boltX, -boltY], [boltX, -boltY],
    [-boltX, 0], [boltX, 0], [0, -boltY]
  ];
  for (let i = 0; i < boltCoords.length; i++) {
    const [bx, by] = boltCoords[i];
    const bolt = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, by, boltZ);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Top-right airflow status indicator bezel + LED + protective glass dome
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.007 * S, 1, L.smooth));
  const statusBezel = markNamedPart(makeMesh('vent_status_bezel', bezelGeo, matHardware));
  const statusX = L.outerW * 0.5 - L.flangeW * 1.45;
  const statusY = L.outerH * 0.5 - L.flangeW * 0.50;
  const statusZ = L.plenumD + L.flangeD + 0.002 * S;
  statusBezel.position.set(statusX, statusY, statusZ);
  animGroup.add(statusBezel);
  bezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed * 0.72, 10, 8);
  const ledMesh = markNamedPart(makeMesh('vent_status_led', ledGeo, matLed, false));
  ledMesh.position.set(statusX, statusY, statusZ + 0.008 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rLed, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  domeGeo.rotateX(Math.PI / 2);
  const domeMesh = makeMesh('vent_status_dome', domeGeo, matGlass, false);
  domeMesh.position.set(statusX, statusY, statusZ + 0.008 * S);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Riveted industrial hazard nameplate + crisp stencil decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.003 * S, 1, 2.6));
  const nameplateMesh = markNamedPart(makeMesh('vent_nameplate', plateGeo, matHardware));
  nameplateMesh.position.set(-L.outerW * 0.14, L.outerH * 0.5 - L.flangeW * 0.50, L.plenumD + L.flangeD + L.plateD * 0.25);
  animGroup.add(nameplateMesh);
  plateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_vent_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A823';
    for (let sx = -h; sx < w * 0.22; sx += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 12, h);
      ctx2d.lineTo(sx + 12 + h * 0.65, 0);
      ctx2d.lineTo(sx + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A823';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VENT-04 // EXHAUST', w * 0.26, h * 0.52, w * 0.70);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('vent_hazard_stencil', nameplateMesh, matHazardDecal, [L.plateW * 0.90, L.plateH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Optional internal exhaust fan assembly inside recessed plenum
  if (L.hasExhaustFan) {
    const fanZ = L.plenumD * 0.46;
    const shroudGeo = new THREE.TorusGeometry(L.rFan + 0.014 * S, 0.013 * S, 8, 24);
    const shroudMesh = markNamedPart(makeMesh('exhaust_fan_shroud', shroudGeo, matHardware));
    shroudMesh.position.set(0, 0, fanZ);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const strutAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < strutAngles.length; i++) {
      const ang = strutAngles[i];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pA = [ca * (L.rFan + 0.008 * S), sa * (L.rFan + 0.008 * S), fanZ];
      const pB = [ca * (L.innerW * 0.52), sa * (L.innerH * 0.52), fanZ - 0.014 * S];
      makeStrutBetween(`fan_mount_strut_${i + 1}`, pA, pB, 0.009 * S, matHardware, {
        embed: 0.014 * S, radialSeg: 6, parent: animGroup
      });
    }

    const fanPivot = markNamedPart(mountPivotAtLocal('fan_pivot', animGroup, [0, 0, fanZ], {
      role: 'exhaust_fan',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 42, spinAxis: 'z' }
    }));

    const hubGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rHub, -0.028 * S],
      [L.rHub * 0.96, 0.016 * S],
      [L.rHub * 0.62, 0.032 * S],
      [0, 0.036 * S]
    ], 14);
    hubGeo.rotateX(Math.PI / 2);
    const hubMesh = markNamedPart(makeMesh('exhaust_fan_hub', hubGeo, matHardware));
    fanPivot.add(hubMesh);
    hubGeo.dispose();

    const bladeLen = L.rFan - L.rHub * 0.72;
    const bladeGeo = makeRoundedBox(bladeLen, L.rHub * 0.96, 0.010 * S, 0.003 * S, 1, 2.4);
    const bladeCount = 5;
    for (let b = 0; b < bladeCount; b++) {
      const bAng = (b / bladeCount) * Math.PI * 2;
      const bladeHolder = makeOffsetGroup(fanPivot, `fan_blade_holder_${b + 1}`, { rot: [0, 0, bAng] });
      const blade = makeMesh(`exhaust_fan_blade_${b + 1}`, bladeGeo, matFrame);
      blade.position.set(L.rHub * 0.70 + bladeLen * 0.5, 0, 0.004 * S);
      blade.rotation.x = 0.42;
      bladeHolder.add(blade);
    }
    bladeGeo.dispose();
  }

  // 4. Hinged Louver Grate Door (Zeroed Rest Pose, opens outward via -Y)
  const hingeWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, L.smooth));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 8);
  for (const [hIdx, hy] of [[1, L.hingeY], [2, -L.hingeY]]) {
    const wallLeaf = makeMesh(`hinge_wall_leaf_${hIdx}`, hingeWallGeo, matHardware);
    wallLeaf.position.set(-L.doorW * 0.5 - 0.018 * S, hy, L.doorZ - L.doorThick * 0.35);
    animGroup.add(wallLeaf);

    const pin = makeMesh(`hinge_pin_${hIdx}`, hingePinGeo, matWarning);
    pin.position.set(-L.doorW * 0.5, hy, L.doorZ);
    animGroup.add(pin);
  }
  hingeWallGeo.dispose();
  hingePinGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, 0, L.doorZ], {
    role: 'grate_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hingeDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, L.smooth));
  for (const [hIdx, hy] of [[1, L.hingeY], [2, -L.hingeY]]) {
    const doorLeaf = makeMesh(`hinge_door_leaf_${hIdx}`, hingeDoorGeo, matHardware);
    doorLeaf.position.set(0.012 * S, hy, -0.004 * S);
    doorOffset.add(doorLeaf);
  }
  hingeDoorGeo.dispose();

  const doorHoleW = L.doorW - L.doorStile * 2;
  const doorHoleH = L.doorH - L.doorStile * 2;
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.doorW * 0.5, -L.doorH * 0.5],
      [L.doorW * 0.5, -L.doorH * 0.5],
      [L.doorW * 0.5, L.doorH * 0.5],
      [-L.doorW * 0.5, L.doorH * 0.5]
    ],
    L.doorThick, 0.006 * S,
    {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2,
      holes: [[
        [-doorHoleW * 0.5, -doorHoleH * 0.5],
        [-doorHoleW * 0.5, doorHoleH * 0.5],
        [doorHoleW * 0.5, doorHoleH * 0.5],
        [doorHoleW * 0.5, -doorHoleH * 0.5]
      ]]
    }
  ));
  const doorFrameMesh = markNamedPart(makeMesh('grate_door_frame', doorFrameGeo, matFrame));
  doorFrameMesh.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorFrameMesh);
  doorFrameGeo.dispose();

  // Central vertical reinforcing mullion bar (stepped behind slat front edges for zero Z-fighting)
  const spineGeo = makeRoundedBox(0.018 * S, doorHoleH + 0.016 * S, 0.012 * S, 0.003 * S, 1, L.smooth);
  const spineMesh = markNamedPart(makeMesh('grate_center_spine', spineGeo, matHardware));
  spineMesh.position.set(L.doorW * 0.5, 0, -L.doorThick * 0.24);
  doorOffset.add(spineMesh);
  spineGeo.dispose();

  // Parametric angled louver slats
  const slatSpan = doorHoleW + 0.016 * S;
  const slatPitch = doorHoleH / (L.slatCount + 0.6);
  const slatH = Math.min(0.036 * S, slatPitch * 0.72);
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpan, slatH, 0.008 * S, 0.0025 * S, 1, 2.4));
  for (let i = 0; i < L.slatCount; i++) {
    const t = L.slatCount === 1 ? 0 : (i / (L.slatCount - 1)) - 0.5;
    const sy = -t * (doorHoleH - slatPitch * 1.15);
    const slat = makeMesh(`grate_louver_slat_${i + 1}`, slatGeo, matFrame);
    slat.position.set(L.doorW * 0.5, sy, 0.003 * S);
    slat.rotation.x = 0.50;
    doorOffset.add(slat);
  }
  slatGeo.dispose();

  // High-contrast interactive latch escutcheon + U-bar pull handle + captive fasteners
  const latchX = L.doorW - L.doorStile * 0.52;
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.14 * S, 0.014 * S, 0.004 * S, 1, L.smooth));
  const latchPlate = markNamedPart(makeMesh('grate_latch_plate', latchPlateGeo, matHardware));
  latchPlate.position.set(latchX, 0, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handleGeo = makeTaperedTube([
    [latchX, -0.044 * S, L.doorThick * 0.5 + 0.002 * S],
    [latchX, -0.044 * S, L.doorThick * 0.5 + 0.038 * S],
    [latchX, 0.044 * S, L.doorThick * 0.5 + 0.038 * S],
    [latchX, 0.044 * S, L.doorThick * 0.5 + 0.002 * S]
  ], 0.0085 * S, 14, 8, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('grate_pull_handle', handleGeo, matWarning));
  doorOffset.add(handleMesh);
  handleGeo.dispose();

  const fastenerGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8);
  fastenerGeo.rotateX(Math.PI / 2);
  for (const [fIdx, fy] of [[1, 0.056 * S], [2, -0.056 * S]]) {
    const fMesh = makeMesh(`grate_fastener_${fIdx}`, fastenerGeo, matHardware);
    fMesh.position.set(latchX, fy, L.doorThick * 0.5 + 0.010 * S);
    doorOffset.add(fMesh);
  }
  fastenerGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, L.plenumD * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.outerH * 0.5, L.plenumD + L.flangeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plenumMesh, flangeMesh], {
    name: 'col_duct_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_grate_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}