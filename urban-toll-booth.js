// Asset: urban_toll_booth | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Urban checkpoint toll booth with motorized hinged boom barrier, glazed attendant cabin,
// contactless payment kiosk, overhead lane canopy, and day/night LED signage.

export const meta = {
  id: 'urban_toll_booth',
  name: 'Urban Toll Booth',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_barrier', 'lane_checkpoint', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'toll', 'booth', 'barrier', 'gate', 'checkpoint', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Attendant desk counter inside booth for clipboards, mugs, or handheld scanners',
    top_stack: 'Center of booth roof for beacons, solar panels, or surveillance domes',
    slot_1: 'Midpoint of the articulated boom barrier arm for hanging warning placards or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'highway_amber', 'cyber_transit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierLength: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.5,
      max: 2.8,
      step: 0.1
    },
    hasOverheadCanopy: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Toll Gate',
      values: { colorway: 'metro_blue', accentColor: '', barrierLength: 2.1, hasOverheadCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parking Kiosk',
      values: { colorway: 'highway_amber', accentColor: '', barrierLength: 1.5, hasOverheadCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expressway Wide Gate',
      values: { colorway: 'metro_blue', accentColor: '', barrierLength: 2.8, hasOverheadCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cyber Checkpoint',
      values: { colorway: 'cyber_transit', accentColor: '#00E5FF', barrierLength: 2.2, hasOverheadCanopy: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Highway Post',
      values: { colorway: 'highway_amber', accentColor: '#FF9E2C', barrierLength: 2.4, hasOverheadCanopy: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'highway_speed_radar',
    'urban_parking_meter',
    'street_traffic_cone_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'highway_amber', 'cyber_transit'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierLength = clamp(options.barrierLength, 1.5, 2.8, 2.1);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierLength, hasOverheadCanopy, openAmount, nightMode, scale: scaleVal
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
    metro_blue:    { body: '#D9E2EC', band: '#2F6FD6', steel: '#3A414A', trim: '#B8C4D0', concrete: '#7A828E', hazard: '#F2B83B', stripe: '#D9383A', led: '#00E5FF', warm: '#FF9E2C' },
    highway_amber: { body: '#E8E3D5', band: '#E68A1E', steel: '#363C45', trim: '#AEB7C2', concrete: '#747B84', hazard: '#F5C23B', stripe: '#C93B4B', led: '#3FB950', warm: '#FFB347' },
    cyber_transit: { body: '#495364', band: '#1E88E5', steel: '#2A303A', trim: '#8F9EAD', concrete: '#5E6673', hazard: '#FF9E2C', stripe: '#FF3B6B', led: '#00E5FF', warm: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const ledHex = resolveHex(accentColor, pal.led);
  const warmHex = pal.warm;
  const isLaneOpen = openAmount >= 0.35;
  const statusHex = isLaneOpen ? '#3FB950' : '#FF3B4E';

  const S = scaleVal;
  const plinthW = 2.26 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.68 * S;
  const boothW = 1.24 * S;
  const boothD = 1.32 * S;
  const boothX = -0.34 * S;
  const lowerH = 0.94 * S;
  const sillH = 0.068 * S;
  const upperH = 0.98 * S;
  const fasciaH = 0.25 * S;
  const sillY = plinthH + lowerH;
  const upperBotY = sillY + sillH;
  const fasciaBotY = upperBotY + upperH;
  const boothTopY = fasciaBotY + fasciaH;
  const gateW = 0.36 * S;
  const gateH = 0.96 * S;
  const gateD = 0.38 * S;
  const gateX = 0.62 * S;
  const gateZ = 0.08 * S;
  const armLen = barrierLength * S;
  const pivotX = gateX;
  const pivotY = plinthH + gateH * 0.72;
  const pivotZ = gateZ + gateD * 0.5 + 0.042 * S;
  const canopyY = boothTopY + 0.16 * S;
  const rBollard = 0.052 * S;
  const rBeacon = 0.055 * S;
  const rHub = 0.068 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    boothW, boothD, boothX, lowerH, sillH, upperH, fasciaH,
    sillY, upperBotY, fasciaBotY, boothTopY,
    gateW, gateH, gateD, gateX, gateZ,
    armLen, pivotX, pivotY, pivotZ, canopyY,
    rBollard, rBeacon, rHub, hasOverheadCanopy
  });

  const smooth = roleProfile.smoothness || 2.45;

  const matConcrete = makeMat('mat_toll_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_toll_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matBand = makeMat('mat_toll_band', 'secondary_trim', {
    color: pal.band, roughness: 0.38, metalness: 0.12
  });
  const matSteel = makeMat('mat_toll_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matAluminum = makeMat('mat_toll_aluminum', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_toll_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.08
  });
  const matArmWhite = makeMat('mat_toll_arm_white', 'primary_surface', {
    color: '#F4F7FA', roughness: 0.36, metalness: 0.06
  });
  const matArmRed = makeMat('mat_toll_arm_red', 'cloth_accent', {
    color: pal.stripe, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_toll_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_toll_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_toll_status', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.42,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.55
  });
  const matWarmLamp = makeMat('mat_toll_warm_lamp', 'emissive_core', {
    color: warmHex, roughness: 0.18, metalness: 0.08,
    emissive: warmHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: warmHex, dayEmissiveIntensity: 0.14,
    nightEmissive: warmHex, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const lHex = rHex(applied.accentColor, p.led);
    const openNow = Number(applied.openAmount || 0) >= 0.35;
    const sHex = openNow ? '#3FB950' : '#FF3B4E';
    if (matByName.mat_toll_concrete) matByName.mat_toll_concrete.color.set(p.concrete);
    if (matByName.mat_toll_body) matByName.mat_toll_body.color.set(p.body);
    if (matByName.mat_toll_band) matByName.mat_toll_band.color.set(p.band);
    if (matByName.mat_toll_steel) matByName.mat_toll_steel.color.set(p.steel);
    if (matByName.mat_toll_aluminum) matByName.mat_toll_aluminum.color.set(p.trim);
    if (matByName.mat_toll_hazard) matByName.mat_toll_hazard.color.set(p.hazard);
    if (matByName.mat_toll_arm_red) matByName.mat_toll_arm_red.color.set(p.stripe);
    if (matByName.mat_toll_led) {
      matByName.mat_toll_led.color.set(lHex);
      setDayEmissive(matByName.mat_toll_led, lHex, 0.25);
      setNightEmissive(matByName.mat_toll_led, lHex, 1.45);
    }
    if (matByName.mat_toll_status) {
      matByName.mat_toll_status.color.set(sHex);
      setDayEmissive(matByName.mat_toll_status, sHex, 0.42);
      setNightEmissive(matByName.mat_toll_status, sHex, 1.55);
    }
    if (matByName.mat_toll_warm_lamp) {
      matByName.mat_toll_warm_lamp.color.set(p.warm);
      setDayEmissive(matByName.mat_toll_warm_lamp, p.warm, 0.14);
      setNightEmissive(matByName.mat_toll_warm_lamp, p.warm, 1.35);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('toll_concrete_island', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRoundedBox(L.plinthW + 0.044 * S, 0.052 * S, L.plinthD + 0.044 * S, 0.022 * S, 2, 2.6);
  const curbMesh = makeMesh('toll_island_curb', curbGeo, matHazard);
  curbMesh.position.set(0, 0.026 * S, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const kickGeo = makeRoundedBox(L.boothW + 0.032 * S, 0.095 * S, L.boothD + 0.032 * S, 0.024 * S, 2, 2.5);
  const kickMesh = makeMesh('booth_kickplate', kickGeo, matSteel);
  kickMesh.position.set(L.boothX, L.plinthH + 0.042 * S, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.lowerH, L.boothD, 0.046 * S, 2, smooth, 0.97));
  const lowerMesh = markNamedPart(makeMesh('booth_lower_hull', lowerGeo, matBody));
  lowerMesh.position.set(L.boothX, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const lowerBandGeo = makeRoundedBox(L.boothW + 0.024 * S, 0.14 * S, L.boothD + 0.024 * S, 0.032 * S, 2, 2.5);
  const lowerBand = makeMesh('booth_accent_stripe', lowerBandGeo, matBand);
  lowerBand.position.set(L.boothX, L.plinthH + L.lowerH * 0.56, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.08 * S, L.sillH, L.boothD + 0.08 * S, 0.020 * S, 2, 2.4));
  const sillMesh = markNamedPart(makeMesh('booth_counter_sill', sillGeo, matSteel));
  sillMesh.position.set(L.boothX, L.sillY + L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.16 * S, 0.012 * S, 2, 2.4));
  const trayMesh = makeMesh('booth_ticket_tray', trayGeo, matAluminum);
  trayMesh.position.set(L.boothX, L.sillY + L.sillH * 0.62, L.boothD * 0.5 + 0.075 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.upperH + 0.04 * S, 0.095 * S, 0.018 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`booth_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matSteel);
      pillar.position.set(
        L.boothX + sx * (L.boothW * 0.5 - 0.052 * S),
        L.upperBotY + L.upperH * 0.5,
        sz * (L.boothD * 0.5 - 0.052 * S)
      );
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const glassFrontGeo = makeRoundedBox(L.boothW - 0.18 * S, L.upperH - 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.2);
  const glassSideGeo = makeRoundedBox(0.022 * S, L.upperH - 0.04 * S, L.boothD - 0.18 * S, 0.006 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const gPane = makeMesh(`booth_glass_${sz > 0 ? 'front' : 'back'}`, glassFrontGeo, matGlass, false);
    gPane.position.set(L.boothX, L.upperBotY + L.upperH * 0.5, sz * (L.boothD * 0.5 - 0.055 * S));
    animGroup.add(gPane);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`booth_glass_${sx > 0 ? 'right' : 'left'}`, glassSideGeo, matGlass, false);
    gSide.position.set(L.boothX + sx * (L.boothW * 0.5 - 0.055 * S), L.upperBotY + L.upperH * 0.5, 0);
    animGroup.add(gSide);
  }
  glassFrontGeo.dispose();
  glassSideGeo.dispose();

  const sashFrameGeo = makeRecessedPanel(0.56 * S, 0.52 * S, 0.052 * S, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '+z', omitBack: true });
  const sashFrame = makeMesh('booth_sliding_window', sashFrameGeo, matAluminum);
  sashFrame.position.set(L.boothX, L.upperBotY + L.upperH * 0.44, L.boothD * 0.5 - 0.028 * S);
  animGroup.add(sashFrame);
  sashFrameGeo.dispose();

  const intercomGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S], [0.042 * S, 0.024 * S], [0, 0.024 * S]], 14);
  const intercomDisc = makeMesh('booth_intercom_disc', intercomGeo, matAluminum);
  intercomDisc.rotation.x = Math.PI * 0.5;
  intercomDisc.position.set(L.boothX + 0.34 * S, L.upperBotY + L.upperH * 0.42, L.boothD * 0.5 - 0.042 * S);
  animGroup.add(intercomDisc);
  intercomGeo.dispose();

  const deskGeo = makeRoundedBox(L.boothW - 0.24 * S, 0.055 * S, 0.44 * S, 0.012 * S, 1, 2.4);
  const deskMesh = makeMesh('booth_interior_desk', deskGeo, matAluminum);
  deskMesh.position.set(L.boothX, L.upperBotY + 0.015 * S, 0.24 * S);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const posGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.16 * S, 0.018 * S, 2, 2.4));
  const posMesh = markNamedPart(makeMesh('booth_pos_terminal', posGeo, matSteel));
  posMesh.position.set(L.boothX - 0.22 * S, L.upperBotY + 0.135 * S, 0.24 * S);
  posMesh.rotation.y = 0.28;
  animGroup.add(posMesh);
  posGeo.dispose();

  const lampBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.052 * S, 0.028 * S], [0.016 * S, 0.032 * S], [0.016 * S, 0.24 * S], [0, 0.24 * S]], 12);
  const lampBase = makeMesh('booth_desk_lamp_stand', lampBaseGeo, matSteel);
  lampBase.position.set(L.boothX + 0.30 * S, L.upperBotY + 0.04 * S, 0.26 * S);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampBulbGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
  const lampBulb = makeMesh('booth_desk_lamp_glow', lampBulbGeo, matWarmLamp, false);
  lampBulb.position.set(L.boothX + 0.26 * S, L.upperBotY + 0.29 * S, 0.24 * S);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.12 * S, L.fasciaH, L.boothD + 0.12 * S, 0.042 * S, 2, smooth, 1.03));
  const fasciaMesh = markNamedPart(makeMesh('booth_roof_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(L.boothX, L.fasciaBotY + L.fasciaH * 0.5, 0);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const fasciaBandGeo = makeRoundedBox(L.boothW + 0.145 * S, 0.088 * S, L.boothD + 0.145 * S, 0.026 * S, 2, 2.5);
  const fasciaBand = makeMesh('booth_fascia_stripe', fasciaBandGeo, matBand);
  fasciaBand.position.set(L.boothX, L.fasciaBotY + L.fasciaH * 0.48, 0);
  animGroup.add(fasciaBand);
  fasciaBandGeo.dispose();

  const signBoxGeo = makeRecessedPanel(0.86 * S, 0.19 * S, 0.068 * S, 0.024 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const signBox = markNamedPart(makeMesh('booth_front_sign_box', signBoxGeo, matSteel));
  signBox.position.set(L.boothX, L.fasciaBotY + L.fasciaH * 0.52, (L.boothD + 0.12 * S) * 0.5 + 0.024 * S);
  animGroup.add(signBox);
  signBoxGeo.dispose();

  const matTollSignDecal = makeCanvasDecal('mat_toll_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOLL  LANE 01', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('booth_front_sign_face', signBox, matTollSignDecal, [0.78 * S, 0.13 * S], {
    face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(0.54 * S, 0.66 * S, 0.055 * S, 0.036 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('booth_rear_service_panel', rearPanelGeo, matSteel);
  rearPanel.position.set(L.boothX - 0.18 * S, L.plinthH + L.lowerH * 0.48, -(L.boothD * 0.5) - 0.014 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  const jboxMesh = makeMesh('booth_rear_junction_box', jboxGeo, matAluminum);
  jboxMesh.position.set(L.boothX + 0.34 * S, L.plinthH + L.lowerH * 0.54, -(L.boothD * 0.5) - 0.048 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [L.boothX + 0.34 * S, L.plinthH + 0.02 * S, -(L.boothD * 0.5) - 0.045 * S],
      [L.boothX + 0.34 * S, L.plinthH + L.lowerH * 0.45, -(L.boothD * 0.5) - 0.045 * S],
      [L.boothX + 0.34 * S, L.plinthH + L.lowerH * 0.72, -(L.boothD * 0.5) - 0.045 * S],
      [L.boothX + 0.34 * S, L.plinthH + L.lowerH * 0.78, -(L.boothD * 0.5) + 0.02 * S]
    ],
    0.018 * S, 12, 8
  );
  const conduitMesh = makeMesh('booth_rear_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const sideVentGeo = makeRecessedPanel(0.055 * S, 0.34 * S, 0.48 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' });
  const sideVent = makeMesh('booth_side_vent_panel', sideVentGeo, matSteel);
  sideVent.position.set(L.boothX - L.boothW * 0.5 - 0.014 * S, L.plinthH + L.lowerH * 0.48, 0);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  const hvacGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.38 * S, 0.024 * S, 2, 2.5));
  const hvacMesh = markNamedPart(makeMesh('booth_roof_hvac', hvacGeo, matAluminum));
  hvacMesh.position.set(L.boothX - 0.24 * S, L.boothTopY + 0.10 * S, -0.20 * S);
  animGroup.add(hvacMesh);
  hvacGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.04 * S], [0, 0.04 * S]], 12);
  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const roofBeaconBase = makeMesh('booth_roof_beacon_base', beaconBaseGeo, matSteel);
  roofBeaconBase.position.set(L.boothX + 0.36 * S, L.boothTopY - 0.008 * S, 0.34 * S);
  animGroup.add(roofBeaconBase);
  const roofBeaconDome = makeMesh('booth_roof_beacon_dome', beaconDomeGeo, matStatus, false);
  roofBeaconDome.position.set(L.boothX + 0.36 * S, L.boothTopY + 0.032 * S, 0.34 * S);
  animGroup.add(roofBeaconDome);

  if (L.hasOverheadCanopy) {
    const canopyW = 1.88 * S;
    const canopyD = 1.64 * S;
    const canopyH = 0.13 * S;
    const canopyX = L.boothX + 0.04 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, canopyH, canopyD, 0.038 * S, 2, smooth));
    const canopyMesh = markNamedPart(makeMesh('toll_overhead_canopy', canopyGeo, matBody));
    canopyMesh.position.set(canopyX, L.canopyY + canopyH * 0.5, 0.04 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const canopyTrimGeo = makeRoundedBox(canopyW + 0.03 * S, 0.048 * S, canopyD + 0.03 * S, 0.020 * S, 2, 2.5);
    const canopyTrim = makeMesh('toll_canopy_trim', canopyTrimGeo, matBand);
    canopyTrim.position.set(canopyX, L.canopyY + canopyH * 0.45, 0.04 * S);
    animGroup.add(canopyTrim);
    canopyTrimGeo.dispose();

    for (const [sIdx, sx, sz] of [[1, -0.44, 0.42], [2, 0.44, 0.42], [3, -0.44, -0.42], [4, 0.44, -0.42]]) {
      makeStrutBetween(
        `canopy_riser_${sIdx}`,
        [L.boothX + sx * S, L.boothTopY - 0.015 * S, sz * S],
        [L.boothX + sx * S, L.canopyY + 0.025 * S, sz * S],
        0.034 * S, matSteel, { parent: animGroup }
      );
    }

    const statusBoardGeo = makeRecessedPanel(0.46 * S, 0.24 * S, 0.075 * S, 0.026 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
    const statusBoard = markNamedPart(makeMesh('canopy_lane_signal', statusBoardGeo, matSteel));
    statusBoard.position.set(canopyX + 0.56 * S, L.canopyY + canopyH * 0.52, canopyD * 0.5 + 0.068 * S);
    animGroup.add(statusBoard);
    statusBoardGeo.dispose();

    const matLaneSignalDecal = makeCanvasDecal('mat_lane_signal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = statusHex;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = statusHex;
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(isLaneOpen ? 'OPEN' : 'STOP', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
      emissive: statusHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
      dayEmissive: statusHex, dayEmissiveIntensity: 0.45,
      nightEmissive: statusHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('canopy_lane_signal_face', statusBoard, matLaneSignalDecal, [0.39 * S, 0.17 * S], {
      face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const gateBaseGeo = makeRoundedBox(L.gateW + 0.06 * S, 0.048 * S, L.gateD + 0.06 * S, 0.014 * S, 1, 2.6);
  const gateBase = makeMesh('barrier_cabinet_base', gateBaseGeo, matSteel);
  gateBase.position.set(L.gateX, L.plinthH + 0.020 * S, L.gateZ);
  animGroup.add(gateBase);
  gateBaseGeo.dispose();

  const gateCabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, L.gateH, L.gateD, 0.036 * S, 2, smooth, 0.94));
  const gateCab = markNamedPart(makeMesh('barrier_gate_cabinet', gateCabGeo, matHazard));
  gateCab.position.set(L.gateX, L.plinthH + L.gateH * 0.5 + 0.02 * S, L.gateZ);
  animGroup.add(gateCab);
  gateCabGeo.dispose();

  const gateCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.028 * S, 0.072 * S, L.gateD + 0.028 * S, 0.022 * S, 2, 2.5));
  const gateCap = makeMesh('barrier_cabinet_cap', gateCapGeo, matSteel);
  gateCap.position.set(L.gateX, L.plinthH + L.gateH + 0.042 * S, L.gateZ);
  animGroup.add(gateCap);
  gateCapGeo.dispose();

  const gateBeaconBase = makeMesh('barrier_beacon_base', beaconBaseGeo, matSteel);
  gateBeaconBase.position.set(L.gateX, L.plinthH + L.gateH + 0.072 * S, L.gateZ);
  animGroup.add(gateBeaconBase);
  const gateBeaconDome = makeMesh('barrier_beacon_dome', beaconDomeGeo, matStatus, false);
  gateBeaconDome.position.set(L.gateX, L.plinthH + L.gateH + 0.110 * S, L.gateZ);
  animGroup.add(gateBeaconDome);
  beaconBaseGeo.dispose();
  beaconDomeGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i + 22 - h, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#14181F';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('barrier_front_hazard', gateCab, matHazardDecal, [L.gateW * 0.78, 0.24 * S], {
    face: '+z', offsetUV: [0, -0.22 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const axleShaftGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.095 * S], [0, 0.095 * S]], 12);
  const axleShaft = makeMesh('barrier_axle_housing', axleShaftGeo, matSteel);
  axleShaft.rotation.x = Math.PI * 0.5;
  axleShaft.position.set(L.pivotX, L.pivotY, L.gateZ + L.gateD * 0.5 - 0.025 * S);
  animGroup.add(axleShaft);
  axleShaftGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pivotX, L.pivotY, L.pivotZ], {
    role: 'barrier_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const barrierOffset = makeOffsetGroup(leverPivot, 'barrier_open_offset', {
    rot: [0, 0, openAmount * 1.38]
  });

  const hubGeo = makeLatheProfile([[0, -0.032 * S], [L.rHub, -0.032 * S], [L.rHub, 0.032 * S], [L.rHub * 0.76, 0.044 * S], [0, 0.044 * S]], 14);
  const hubMesh = markNamedPart(makeMesh('barrier_pivot_hub', hubGeo, matSteel));
  hubMesh.rotation.x = Math.PI * 0.5;
  barrierOffset.add(hubMesh);
  hubGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.072 * S, 0.016 * S, 2, 2.5));
  const clampMesh = makeMesh('barrier_arm_clamp', clampGeo, matAluminum);
  clampMesh.position.set(0.06 * S, 0, 0.012 * S);
  barrierOffset.add(clampMesh);
  clampGeo.dispose();

  const counterWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.088 * S, 0.018 * S, 2, 2.5));
  const counterW = makeMesh('barrier_counterweight', counterWGeo, matSteel);
  counterW.position.set(-0.14 * S, 0, 0.012 * S);
  barrierOffset.add(counterW);
  counterWGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, 0.076 * S, 0.044 * S, 0.014 * S, 2, 2.4));
  const armMesh = markNamedPart(makeMesh('barrier_boom_arm', armGeo, matArmWhite));
  armMesh.position.set(L.armLen * 0.5 + 0.04 * S, 0, 0.012 * S);
  barrierOffset.add(armMesh);
  armGeo.dispose();

  const stripeCount = Math.max(4, Math.floor(L.armLen / (0.34 * S)));
  const stripeW = (L.armLen * 0.86) / (stripeCount * 2);
  const stripeGeo = makeRoundedBox(stripeW, 0.088 * S, 0.056 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < stripeCount; i++) {
    const sx = 0.22 * S + i * stripeW * 2.02;
    if (sx + stripeW * 0.5 < L.armLen + 0.01 * S) {
      const band = makeMesh(`barrier_red_stripe_${i + 1}`, stripeGeo, matArmRed);
      band.position.set(sx, 0, 0.012 * S);
      barrierOffset.add(band);
    }
  }
  stripeGeo.dispose();

  const armLedGeo = makeRoundedBox(L.armLen * 0.88, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.2);
  const armLed = makeMesh('barrier_arm_led_strip', armLedGeo, matStatus, false);
  armLed.position.set(L.armLen * 0.5 + 0.05 * S, -0.042 * S, 0.012 * S);
  barrierOffset.add(armLed);
  armLedGeo.dispose();

  const tipCapGeo = makeRoundedBox(0.052 * S, 0.092 * S, 0.058 * S, 0.014 * S, 2, 2.4);
  const tipCap = makeMesh('barrier_tip_bumper', tipCapGeo, matSteel);
  tipCap.position.set(L.armLen + 0.045 * S, 0, 0.012 * S);
  barrierOffset.add(tipCap);
  tipCapGeo.dispose();

  const kioskX = 0.30 * S;
  const kioskZ = 0.56 * S;
  const kioskPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.82 * S, 0.20 * S, 0.024 * S, 2, 2.5));
  const kioskPed = markNamedPart(makeMesh('toll_card_kiosk', kioskPedGeo, matSteel));
  kioskPed.position.set(kioskX, L.plinthH + 0.40 * S, kioskZ);
  animGroup.add(kioskPed);
  kioskPedGeo.dispose();

  const kioskHeadGeo = makeRecessedPanel(0.26 * S, 0.30 * S, 0.16 * S, 0.024 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
  const kioskHead = makeMesh('toll_card_reader_head', kioskHeadGeo, matBand);
  kioskHead.position.set(kioskX, L.plinthH + 0.88 * S, kioskZ + 0.02 * S);
  kioskHead.rotation.x = -0.22;
  animGroup.add(kioskHead);
  kioskHeadGeo.dispose();

  const matTapDecal = makeCanvasDecal('mat_card_tap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP PAY', w * 0.5, h * 0.80, w - 24);
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('toll_card_screen', kioskHead, matTapDecal, [0.19 * S, 0.22 * S], {
    face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: kioskHead
  });

  const bollardGeo = makeLatheProfile([
    [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.032 * S],
    [L.rBollard, 0.042 * S], [L.rBollard, 0.56 * S],
    [L.rBollard * 0.86, 0.61 * S], [L.rBollard * 0.45, 0.635 * S], [0, 0.64 * S]
  ], 14);
  const bollardBandGeo = makeLatheProfile([
    [0, 0], [L.rBollard * 1.08, 0], [L.rBollard * 1.08, 0.08 * S], [0, 0.08 * S]
  ], 14);
  for (const [bIdx, bx, bz] of [[1, -0.96, 0.66], [2, 0.96, 0.66], [3, -0.96, -0.66]]) {
    const bol = makeMesh(`toll_safety_bollard_${bIdx}`, bollardGeo, matHazard);
    bol.position.set(bx * S, L.plinthH - 0.012 * S, bz * S);
    animGroup.add(bol);
    const bBand = makeMesh(`toll_bollard_band_${bIdx}`, bollardBandGeo, matSteel);
    bBand.position.set(bx * S, L.plinthH + 0.40 * S, bz * S);
    animGroup.add(bBand);
  }
  bollardGeo.dispose();
  bollardBandGeo.dispose();

  addSocket('interior_socket', animGroup, [L.boothX + 0.04 * S, L.upperBotY + 0.045 * S, 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.boothX, L.hasOverheadCanopy ? L.canopyY + 0.13 * S : L.boothTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', barrierOffset, [L.armLen * 0.52, -0.05 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerMesh, fasciaMesh, gateCab], {
    name: 'col_toll_booth_station',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([armMesh, tipCap], {
    name: 'col_toll_barrier_arm',
    type: 'box',
    parentNode: barrierOffset,
    layer: 'mechanism'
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