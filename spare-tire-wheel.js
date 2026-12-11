// Asset: spare_tire_wheel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Standalone upright spare tire & rim assembly with selectable rim styles, wheel chock, and cross lug wrench.
// Target: interactive_prop | static_diorama | bottom-only | vinyl_chibi industrial hazard polish.

export const meta = {
  id: 'spare_tire_wheel',
  name: 'Spare Tire Wheel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'destructible_prop', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['tire', 'wheel', 'spare', 'garage', 'automotive', 'debris', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the upright tire for stacking small tools, cones, or debris props',
    wall_mount: 'Rear hub flange center facing -Z for mounting onto a vehicle tailgate or garage rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_rally',
      options: ['street_rally', 'hazard_offroad', 'pit_racing']
    },
    tireDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.86,
      step: 0.02
    },
    tireWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.36,
      step: 0.02
    },
    rimStyle: {
      type: 'select',
      group: 'structure',
      default: 'alloy_five_spoke',
      options: ['alloy_five_spoke', 'steel_rally', 'offroad_beadlock']
    },
    hasLugWrenchAndChock: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rally Alloy Spare',
      values: {
        colorway: 'street_rally',
        tireDiameter: 0.68,
        tireWidth: 0.26,
        rimStyle: 'alloy_five_spoke',
        hasLugWrenchAndChock: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Steelie Donut',
      values: {
        colorway: 'street_rally',
        tireDiameter: 0.56,
        tireWidth: 0.20,
        rimStyle: 'steel_rally',
        hasLugWrenchAndChock: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Offroad Beadlock',
      values: {
        colorway: 'hazard_offroad',
        tireDiameter: 0.86,
        tireWidth: 0.36,
        rimStyle: 'offroad_beadlock',
        hasLugWrenchAndChock: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Pit Reflective Spare',
      values: {
        colorway: 'pit_racing',
        tireDiameter: 0.72,
        tireWidth: 0.28,
        rimStyle: 'alloy_five_spoke',
        hasLugWrenchAndChock: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standalone Mud-Terrain Tire',
      values: {
        colorway: 'hazard_offroad',
        tireDiameter: 0.76,
        tireWidth: 0.32,
        rimStyle: 'offroad_beadlock',
        hasLugWrenchAndChock: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'hydraulic_floor_jack',
    'garage_oil_drum',
    'traffic_hazard_cone',
    'mechanics_rolling_toolbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_rally', 'hazard_offroad', 'pit_racing'], 'street_rally');
  const tireDiameter = clamp(options.tireDiameter, 0.56, 0.86, 0.68);
  const tireWidth = clamp(options.tireWidth, 0.20, 0.36, 0.26);
  const rimStyle = pick(options.rimStyle, ['alloy_five_spoke', 'steel_rally', 'offroad_beadlock'], 'alloy_five_spoke');
  const hasLugWrenchAndChock = options.hasLugWrenchAndChock !== undefined ? Boolean(options.hasLugWrenchAndChock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, tireDiameter, tireWidth, rimStyle, hasLugWrenchAndChock, nightMode, scale: scaleVal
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
    street_rally:   { rubber: '#2B3038', rim: '#C2CCD6', hub: '#3E4652', accent: '#E0483E', brass: '#D4A24C', glow: '#FF9E2C', chock: '#363C46' },
    hazard_offroad: { rubber: '#262A30', rim: '#48505C', hub: '#2F353F', accent: '#F0B429', brass: '#D4A24C', glow: '#FFB703', chock: '#D98C1A' },
    pit_racing:     { rubber: '#242830', rim: '#D8DEE6', hub: '#2C333E', accent: '#2F6FD6', brass: '#D4A24C', glow: '#00E5FF', chock: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_rally;

  const S = scaleVal;
  const rOuter = (tireDiameter * 0.5) * S;
  const treadH = (rimStyle === 'offroad_beadlock' ? 0.024 : 0.015) * S;
  const rTire = rOuter - treadH;
  const halfW = (tireWidth * 0.5) * S;
  const rBead = rOuter * 0.56;
  const rRimOuter = rBead + 0.016 * S;
  const rRimInner = rBead - 0.020 * S;
  const rHub = rRimInner * 0.42;
  const rLugCircle = rRimInner * 0.28;
  const rLug = 0.015 * S;
  const rBolt = 0.0085 * S;
  const centerY = rOuter;
  const chockH = rOuter * 0.34;
  const chockL = rOuter * 0.50;
  const chockW = tireWidth * S * 0.88;
  const rSock = 0.020 * S;
  const smoothBox = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, rOuter, treadH, rTire, halfW, rBead, rRimOuter, rRimInner,
    rHub, rLugCircle, rLug, rBolt, centerY, chockH, chockL, chockW, rSock, smoothBox
  });

  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matTread = makeMat('mat_tire_tread', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matRim = makeMat('mat_rim_finish', 'secondary_trim', {
    color: pal.rim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', aoAxis: 'radial_y'
  });
  const matHub = makeMat('mat_hub_iron', 'metal_hardware', {
    color: pal.hub, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_wheel_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.14
  });
  const matChock = makeMat('mat_chock_body', 'secondary_trim', {
    color: pal.chock, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matGlow = makeMat('mat_rim_reflector', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.4 : 0.08,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_rally;
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_tread) matByName.mat_tire_tread.color.set(p.rubber);
    if (matByName.mat_rim_finish) matByName.mat_rim_finish.color.set(p.rim);
    if (matByName.mat_hub_iron) matByName.mat_hub_iron.color.set(p.hub);
    if (matByName.mat_wheel_accent) matByName.mat_wheel_accent.color.set(p.accent);
    if (matByName.mat_chock_body) matByName.mat_chock_body.color.set(p.chock);
    if (matByName.mat_rim_reflector) {
      matByName.mat_rim_reflector.color.set(p.glow);
      setDayEmissive(matByName.mat_rim_reflector, p.glow, 0.08);
      setNightEmissive(matByName.mat_rim_reflector, p.glow, 1.4);
    }
  });

  const wheelGroup = markNamedPart(makeGroup('spare_wheel_assembly'));
  wheelGroup.position.set(0, L.centerY, 0);
  animGroup.add(wheelGroup);

  const radialSeg = lodSeg(28, 16);
  const rMidSide = L.rBead + (L.rTire - L.rBead) * 0.52;
  const rShoulder = L.rTire - 0.018 * S;
  const tireProfile = [
    [L.rBead, -L.halfW * 0.76],
    [L.rRimOuter + 0.004 * S, -L.halfW * 0.86],
    [rMidSide, -L.halfW * 0.99],
    [rShoulder, -L.halfW * 0.86],
    [L.rTire, -L.halfW * 0.56],
    [L.rTire + 0.005 * S, 0],
    [L.rTire, L.halfW * 0.56],
    [rShoulder, L.halfW * 0.86],
    [rMidSide, L.halfW * 0.99],
    [L.rRimOuter + 0.004 * S, L.halfW * 0.86],
    [L.rBead, L.halfW * 0.76],
    [L.rBead, -L.halfW * 0.76]
  ];
  const tireGeo = makeLatheProfile(tireProfile, radialSeg);
  const tireMesh = markNamedPart(makeMesh('tire_carcass', tireGeo, matRubber));
  tireMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(tireMesh);
  tireGeo.dispose();

  const ribGeo = new THREE.TorusGeometry(rMidSide, 0.0085 * S, 8, lodSeg(24, 14));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rib = makeMesh(`tire_sidewall_rib_${tag}`, ribGeo, matTread);
    rib.position.set(0, 0, sz * (L.halfW * 0.97));
    wheelGroup.add(rib);
  }
  ribGeo.dispose();

  const treadCount = rimStyle === 'offroad_beadlock' ? 18 : 16;
  const treadW = (2 * Math.PI * L.rTire / treadCount) * 0.56;
  const treadSpanZ = L.halfW * 1.44;
  const treadGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(treadW, L.treadH + 0.016 * S, treadSpanZ, 0.006 * S, 1, L.smoothBox)
  );
  const treadRadiusCenter = L.rOuter - (L.treadH + 0.016 * S) * 0.5;
  for (let i = 0; i < treadCount; i++) {
    const ang = (i / treadCount) * Math.PI * 2;
    const lug = makeMesh(`tire_tread_${i + 1}`, treadGeo, matTread);
    lug.position.set(Math.cos(ang) * treadRadiusCenter, Math.sin(ang) * treadRadiusCenter, 0);
    lug.rotation.z = ang - Math.PI * 0.5;
    lug.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.14;
    wheelGroup.add(lug);
  }
  treadGeo.dispose();

  const barrelProfile = [
    [L.rRimInner, -L.halfW * 0.76],
    [L.rRimOuter + 0.008 * S, -L.halfW * 0.80],
    [L.rRimOuter + 0.008 * S, -L.halfW * 0.68],
    [L.rBead + 0.005 * S, -L.halfW * 0.62],
    [L.rBead + 0.005 * S, L.halfW * 0.62],
    [L.rRimOuter + 0.010 * S, L.halfW * 0.68],
    [L.rRimOuter + 0.010 * S, L.halfW * 0.82],
    [L.rRimInner, L.halfW * 0.78],
    [L.rRimInner, -L.halfW * 0.76]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, radialSeg));
  const barrelMesh = markNamedPart(makeMesh('rim_barrel', barrelGeo, matRim));
  barrelMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(barrelMesh);
  barrelGeo.dispose();

  const dishProfile = [
    [0, -L.halfW * 0.42],
    [L.rHub * 1.15, -L.halfW * 0.42],
    [L.rRimInner + 0.008 * S, -L.halfW * 0.30],
    [L.rRimInner + 0.008 * S, -L.halfW * 0.10],
    [L.rHub * 1.24, L.halfW * 0.22],
    [L.rHub * 1.05, L.halfW * 0.32],
    [0, L.halfW * 0.32]
  ];
  const dishGeo = makeLatheProfile(dishProfile, lodSeg(22, 14));
  const dishMesh = markNamedPart(makeMesh('rim_face_dish', dishGeo, matHub));
  dishMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(dishMesh);
  dishGeo.dispose();

  if (rimStyle === 'alloy_five_spoke') {
    const spokeLen = L.rRimInner - L.rHub * 0.72;
    const spokeGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.044 * S, spokeLen, 0.036 * S, 0.009 * S, 1, L.smoothBox, 0.84)
    );
    const spokeMidR = L.rHub * 0.72 + spokeLen * 0.5;
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
      const spoke = makeMesh(`rim_spoke_${i + 1}`, spokeGeo, matRim);
      spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, L.halfW * 0.34);
      spoke.rotation.z = ang - Math.PI * 0.5;
      wheelGroup.add(spoke);
    }
    spokeGeo.dispose();
  } else if (rimStyle === 'steel_rally') {
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.halfW * 0.18],
      [L.rRimInner + 0.006 * S, L.halfW * 0.18],
      [L.rRimInner + 0.006 * S, L.halfW * 0.30],
      [L.rHub * 1.15, L.halfW * 0.36],
      [0, L.halfW * 0.36]
    ], lodSeg(22, 14)));
    const discMesh = makeMesh('rim_steel_disc', discGeo, matRim);
    discMesh.rotation.x = Math.PI * 0.5;
    wheelGroup.add(discMesh);
    discGeo.dispose();

    const slotBossGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.048 * S, 0.032 * S, 0.022 * S, 0.007 * S, 1, 2.5)
    );
    const rSlot = (L.rHub + L.rRimInner) * 0.54;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const boss = makeMesh(`rim_vent_boss_${i + 1}`, slotBossGeo, matHub);
      boss.position.set(Math.cos(ang) * rSlot, Math.sin(ang) * rSlot, L.halfW * 0.31);
      boss.rotation.z = ang;
      wheelGroup.add(boss);
    }
    slotBossGeo.dispose();
  } else {
    const spokeLen = L.rRimInner - L.rHub * 0.68;
    const spokeGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.052 * S, spokeLen, 0.044 * S, 0.010 * S, 1, 2.55, 0.90)
    );
    const spokeMidR = L.rHub * 0.68 + spokeLen * 0.5;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const spoke = makeMesh(`rim_heavy_spoke_${i + 1}`, spokeGeo, matRim);
      spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, L.halfW * 0.36);
      spoke.rotation.z = ang - Math.PI * 0.5;
      wheelGroup.add(spoke);
    }
    spokeGeo.dispose();

    const beadRingGeo = bakeConvexEdgeHighlight(
      new THREE.TorusGeometry(L.rRimInner + 0.010 * S, 0.018 * S, 8, lodSeg(24, 14))
    );
    const beadRing = markNamedPart(makeMesh('rim_beadlock_ring', beadRingGeo, matAccent));
    beadRing.position.set(0, 0, L.halfW * 0.78);
    wheelGroup.add(beadRing);
    beadRingGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const bolt = makeMesh(`beadlock_bolt_${i + 1}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(
        Math.cos(ang) * (L.rRimInner + 0.010 * S),
        Math.sin(ang) * (L.rRimInner + 0.010 * S),
        L.halfW * 0.85
      );
      wheelGroup.add(bolt);
    }
    boltGeo.dispose();
  }

  const capProfile = [
    [0, 0],
    [L.rHub * 0.62, 0],
    [L.rHub * 0.58, 0.036 * S],
    [L.rHub * 0.48, 0.048 * S],
    [0, 0.048 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, lodSeg(18, 12)));
  const capMesh = markNamedPart(makeMesh('hub_center_cap', capGeo, matAccent));
  capMesh.rotation.x = Math.PI * 0.5;
  capMesh.position.set(0, 0, L.halfW * 0.31);
  wheelGroup.add(capMesh);
  capGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_hub_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GT', w * 0.5, h * 0.52, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  const capDia = L.rHub * 0.48 * 2 * 0.90;
  mountSurfaceDecal('hub_emblem_decal', capMesh, matHubDecal, [capDia, capDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: wheelGroup
  });

  const lugGeo = new THREE.CylinderGeometry(L.rLug, L.rLug * 1.08, 0.030 * S, 6);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
    const lugNut = makeMesh(`lug_nut_${i + 1}`, lugGeo, matSteel);
    lugNut.rotation.x = Math.PI * 0.5;
    lugNut.position.set(
      Math.cos(ang) * L.rLugCircle * 1.48,
      Math.sin(ang) * L.rLugCircle * 1.48,
      L.halfW * 0.38
    );
    wheelGroup.add(lugNut);
  }
  lugGeo.dispose();

  const rearFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rHub * 1.08, -0.024 * S],
    [L.rHub * 1.02, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(18, 12)));
  const rearFlange = markNamedPart(makeMesh('rear_hub_flange', rearFlangeGeo, matSteel));
  rearFlange.rotation.x = Math.PI * 0.5;
  rearFlange.position.set(0, 0, -L.halfW * 0.40);
  wheelGroup.add(rearFlange);
  rearFlangeGeo.dispose();

  const rearStudGeo = new THREE.CylinderGeometry(L.rLug * 0.72, L.rLug * 0.72, 0.022 * S, 6);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const stud = makeMesh(`rear_mount_stud_${i + 1}`, rearStudGeo, matHub);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(
      Math.cos(ang) * L.rLugCircle * 1.48,
      Math.sin(ang) * L.rLugCircle * 1.48,
      -L.halfW * 0.46
    );
    wheelGroup.add(stud);
  }
  rearStudGeo.dispose();

  const valveAng = -Math.PI * 0.25;
  const rValve = L.rRimInner - 0.012 * S;
  const valveStem = makeMesh('valve_stem', new THREE.CylinderGeometry(0.006 * S, 0.008 * S, 0.036 * S, 8), matBrass);
  valveStem.rotation.x = Math.PI * 0.5;
  valveStem.position.set(Math.cos(valveAng) * rValve, Math.sin(valveAng) * rValve, L.halfW * 0.56);
  wheelGroup.add(valveStem);

  const valveCap = makeMesh('valve_cap', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 8), matAccent);
  valveCap.rotation.x = Math.PI * 0.5;
  valveCap.position.set(Math.cos(valveAng) * rValve, Math.sin(valveAng) * rValve, L.halfW * 0.64);
  wheelGroup.add(valveCap);

  const reflectorGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.048 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5)
  );
  const rReflect = L.rRimOuter - 0.002 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const strip = makeMesh(`rim_safety_reflector_${i + 1}`, reflectorGeo, matGlow, false);
    strip.position.set(Math.cos(ang) * rReflect, Math.sin(ang) * rReflect, L.halfW * 0.82);
    strip.rotation.z = ang + Math.PI * 0.5;
    wheelGroup.add(strip);
  }
  reflectorGeo.dispose();

  if (hasLugWrenchAndChock) {
    const chockGroup = markNamedPart(makeGroup('wheel_chock_assembly'));
    const yContactMid = L.chockH * 0.42;
    const xTireEdge = Math.sqrt(Math.max(0.001, 2 * L.rOuter * yContactMid - yContactMid * yContactMid));
    const chockPts = [
      [0, 0],
      [L.chockL, 0],
      [L.chockL, L.chockH * 0.94],
      [L.chockL * 0.82, L.chockH],
      [L.chockL * 0.34, L.chockH * 0.46],
      [0, L.chockH * 0.14]
    ];
    const chockGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(chockPts, L.chockW, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 })
    );
    const chockBody = markNamedPart(makeMesh('wheel_chock_body', chockGeo, matChock));
    chockBody.position.set(xTireEdge - L.chockL * 0.16, 0, 0);
    chockGroup.add(chockBody);
    chockGeo.dispose();

    const handlePts = [
      [xTireEdge + L.chockL * 0.80, L.chockH * 0.42, -L.chockW * 0.28],
      [xTireEdge + L.chockL * 0.98, L.chockH * 0.42, -L.chockW * 0.24],
      [xTireEdge + L.chockL * 0.98, L.chockH * 0.42, L.chockW * 0.24],
      [xTireEdge + L.chockL * 0.80, L.chockH * 0.42, L.chockW * 0.28]
    ];
    const chockHandleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 8);
    const chockHandle = makeMesh('wheel_chock_handle', chockHandleGeo, matSteel);
    chockGroup.add(chockHandle);
    chockHandleGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_chock_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#23272E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#F0B429';
      for (let sx = -h; sx < w + h; sx += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 18, 0);
        ctx2d.lineTo(sx - h + 18, h);
        ctx2d.lineTo(sx - h, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#14171C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 128, height: 64, roughness: 0.50, metalness: 0.08 });

    mountSurfaceDecal('wheel_chock_hazard_stripe', chockBody, matHazardDecal, [L.chockL * 0.46, L.chockH * 0.34], {
      face: '+z',
      offsetUV: [L.chockL * 0.14, -L.chockH * 0.18],
      surfaceOffset: 0.0045 * S,
      parent: chockGroup
    });

    animGroup.add(chockGroup);

    const wrenchGroup = markNamedPart(makeGroup('cross_lug_wrench_assembly'));
    const wrenchLen = L.rOuter * 1.18;
    const wrenchCross = L.rOuter * 0.84;
    const barR = 0.011 * S;
    const wrenchBaseX = -L.rOuter * 0.56;
    const wrenchBaseZ = L.halfW + 0.14 * S;
    const contactY = L.rOuter * 0.72;
    const leanRad = Math.atan2(0.148 * S, Math.max(0.12 * S, contactY - L.rSock));

    wrenchGroup.position.set(wrenchBaseX, L.rSock, wrenchBaseZ);
    wrenchGroup.rotation.set(-leanRad, 0.22, -0.14);

    const mainBar = makeMesh('lug_wrench_main_bar', new THREE.CylinderGeometry(barR, barR, wrenchLen, 10), matSteel);
    mainBar.position.set(0, wrenchLen * 0.5, 0);
    wrenchGroup.add(mainBar);

    const crossBar = makeMesh('lug_wrench_cross_bar', new THREE.CylinderGeometry(barR, barR, wrenchCross, 10), matSteel);
    crossBar.rotation.z = Math.PI * 0.5;
    crossBar.position.set(0, wrenchLen * 0.52, 0);
    wrenchGroup.add(crossBar);

    const centerCollar = makeMesh(
      'lug_wrench_center_collar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.034 * S, 0.008 * S, 1, 2.5)),
      matAccent
    );
    centerCollar.position.set(0, wrenchLen * 0.52, 0);
    wrenchGroup.add(centerCollar);

    const sockGeo = new THREE.CylinderGeometry(L.rSock, L.rSock * 0.92, 0.056 * S, 6);
    const sockPositions = [
      [0, 0.022 * S, 0, 0],
      [0, wrenchLen - 0.016 * S, 0, 0],
      [-wrenchCross * 0.5, wrenchLen * 0.52, 0, Math.PI * 0.5],
      [wrenchCross * 0.5, wrenchLen * 0.52, 0, Math.PI * 0.5]
    ];
    for (let i = 0; i < sockPositions.length; i++) {
      const [sx, sy, sz, rz] = sockPositions[i];
      const sock = makeMesh(`lug_wrench_socket_${i + 1}`, sockGeo, matHub);
      sock.position.set(sx, sy, sz);
      sock.rotation.z = rz;
      wrenchGroup.add(sock);
    }
    sockGeo.dispose();

    animGroup.add(wrenchGroup);

    addAutoCollider(chockGroup, {
      name: 'col_wheel_chock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [0, L.rOuter * 2, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.centerY, -L.halfW * 0.46], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider(wheelGroup, {
    name: 'col_spare_tire_wheel',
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