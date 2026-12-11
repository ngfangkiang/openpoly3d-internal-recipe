// Asset: subway_emergency_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted industrial subway emergency call box with hinged windowed door, armored handset & optional strobe beacon.

export const meta = {
  id: 'subway_emergency_phone',
  name: 'Subway Emergency Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'emergency', 'phone', 'intercom', 'transit', 'industrial', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed telecom bay for status VFX or small equipment pickups',
    top_stack: 'Top crown of housing or beacon for status signifiers or small props',
    wall_mount: 'Rear wall-mounting anchor centered on backplate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_crimson',
      options: ['metro_crimson', 'hazard_amber', 'civic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.02
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Metro Crimson Call Box',
      values: { colorway: 'metro_crimson', accentColor: '', boxHeight: 0.58, hasStrobeBeacon: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Intercom',
      values: { colorway: 'civic_cobalt', accentColor: '', boxHeight: 0.48, hasStrobeBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Hazard Station Phone',
      values: { colorway: 'hazard_amber', accentColor: '', boxHeight: 0.72, hasStrobeBeacon: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Emergency Alert',
      values: { colorway: 'metro_crimson', accentColor: '#FF3B4E', boxHeight: 0.62, hasStrobeBeacon: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low-Profile Platform Unit',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', boxHeight: 0.66, hasStrobeBeacon: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'subway_ticket_turnstile',
    'metro_platform_signboard',
    'industrial_fire_alarm_box',
    'station_cctv_dome_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_crimson', 'hazard_amber', 'civic_cobalt'], 'metro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.48, 0.72, 0.58);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasStrobeBeacon, openAmount, nightMode, scale: scaleVal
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
    metro_crimson: { body: '#C93B4B', iron: '#343B44', steel: '#BCC7D2', trim: '#E6A832', rubber: '#262B31', beacon: '#FF3B4E' },
    hazard_amber:  { body: '#E5A928', iron: '#2E343C', steel: '#B2BEC9', trim: '#C93B4B', rubber: '#24282E', beacon: '#FF9E2C' },
    civic_cobalt:  { body: '#2F6FD6', iron: '#323A46', steel: '#C4CFD9', trim: '#E8B84B', rubber: '#262C34', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const boxH = boxHeight * S;
  const boxW = 0.36 * S;
  const boxD = 0.21 * S;
  const wallThick = 0.032 * S;
  const recessD = boxD * 0.72;
  const plateW = boxW + 0.064 * S;
  const plateH = boxH + 0.064 * S;
  const plateD = 0.022 * S;
  const housingCenterZ = plateD + boxD * 0.5 - 0.006 * S;
  const housingFrontZ = housingCenterZ + boxD * 0.5;
  const cavityBackZ = housingFrontZ - recessD;
  const innerW = boxW - wallThick * 2;
  const innerH = boxH - wallThick * 2;
  const doorW = boxW - 0.012 * S;
  const doorH = boxH - 0.014 * S;
  const doorThick = 0.024 * S;
  const doorHingeX = -boxW * 0.5 + 0.008 * S;
  const doorHingeZ = housingFrontZ + 0.010 * S;
  const hoodY = boxH * 0.5 + 0.016 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, boxH, boxW, boxD, wallThick, recessD,
    plateW, plateH, plateD,
    housingCenterZ, housingFrontZ, cavityBackZ,
    innerW, innerH, doorW, doorH, doorThick,
    doorHingeX, doorHingeZ, hoodY, smoothVal
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matIron = makeMat('mat_phone_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.72, metalness: 0.36, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_phone_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_phone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.55
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.4
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: '#D6EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconDome = makeMat('mat_beacon_dome', 'glass_clear', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_phone_emissive', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_iron) matByName.mat_phone_iron.color.set(p.iron);
    if (matByName.mat_phone_steel) matByName.mat_phone_steel.color.set(p.steel);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_dome) matByName.mat_beacon_dome.color.set(bHex);
    if (matByName.mat_phone_emissive) {
      matByName.mat_phone_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_phone_emissive, bHex, 0.32);
      setNightEmissive(matByName.mat_phone_emissive, bHex, 1.65);
    }
  });

  // 1. Wall Mounting Backplate, Rear Isolators & Corner Hex Bolts
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, L.smoothVal));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', plateGeo, matIron));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  const padGeo = makeRoundedBox(L.plateW * 0.72, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.plateW * 0.5 - 0.018 * S), sy * (L.plateH * 0.5 - 0.018 * S), L.plateD + 0.004 * S);
      animGroup.add(bolt);
    }
  }
  for (const [pIdx, py] of [[1, L.plateH * 0.34], [2, -L.plateH * 0.34]]) {
    const pad = makeMesh(`rear_isolator_pad_${pIdx}`, padGeo, matRubber);
    pad.position.set(0, py, 0.004 * S);
    animGroup.add(pad);
  }
  boltGeo.dispose();
  padGeo.dispose();

  // 2. Main Recessed Cast-Metal Cabinet Housing & Rain Hood
  const housingGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.recessD, 0.014 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('phone_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0, L.housingCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.026 * S, 0.026 * S, L.boxD + 0.044 * S, 0.009 * S, 2, L.smoothVal));
  const hoodMesh = markNamedPart(makeMesh('rain_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodY, L.housingCenterZ + 0.018 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, L.boxD * 0.68, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const ry = -L.boxH * 0.22 + rIdx * 0.068 * S;
      const rib = makeMesh(`side_rib_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, sideRibGeo, matIron);
      rib.position.set(sx * (L.boxW * 0.5 + 0.004 * S), ry, L.housingCenterZ);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Asymmetric Industrial Conduit & Side Junction Box on +X (clear of -X hinged door)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.092 * S, 0.066 * S, 0.008 * S, 2, 2.5));
  const jboxMesh = markNamedPart(makeMesh('side_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(L.boxW * 0.5 + 0.018 * S, L.boxH * 0.22, L.housingCenterZ - 0.024 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const rPipe = 0.016 * S;
  const conduitGeo = makeTaperedTube(
    [
      [L.boxW * 0.5 + 0.018 * S, L.boxH * 0.18, L.housingCenterZ - 0.024 * S],
      [L.boxW * 0.5 + 0.018 * S, -L.boxH * 0.42, L.housingCenterZ - 0.024 * S],
      [L.boxW * 0.24, -L.boxH * 0.54, L.housingCenterZ - 0.024 * S],
      [L.boxW * 0.24, -L.boxH * 0.62, L.housingCenterZ - 0.024 * S]
    ],
    rPipe, 14, 8, { capEnds: true }
  );
  const conduitMesh = markNamedPart(makeMesh('armored_conduit_pipe', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(rPipe * 1.48, rPipe * 1.48, 0.022 * S, 8);
  const collarMesh = makeMesh('conduit_entry_collar', collarGeo, matIron);
  collarMesh.position.set(L.boxW * 0.24, -L.boxH * 0.50, L.housingCenterZ - 0.024 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Interior Brushed Steel Faceplate, Speaker Grille & Glowing SOS Button
  const faceW = L.innerW - 0.010 * S;
  const faceH = L.innerH - 0.010 * S;
  const faceThick = 0.014 * S;
  const faceZ = L.cavityBackZ + faceThick * 0.5;
  const faceGeo = makeRoundedBox(faceW, faceH, faceThick, 0.005 * S, 1, 2.6);
  const faceMesh = markNamedPart(makeMesh('inner_faceplate', faceGeo, matSteel));
  faceMesh.position.set(0, 0, faceZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const speakerX = faceW * 0.20;
  const speakerY = faceH * 0.27;
  const speakerBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.014 * S, 0.006 * S, 1, 2.5));
  const speakerBezel = markNamedPart(makeMesh('speaker_grille_bezel', speakerBezelGeo, matIron));
  speakerBezel.position.set(speakerX, speakerY, faceZ + faceThick * 0.5 + 0.004 * S);
  animGroup.add(speakerBezel);
  speakerBezelGeo.dispose();

  const louverGeo = makeRoundedBox(0.088 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let lIdx = 0; lIdx < 4; lIdx++) {
    const louver = makeMesh(`speaker_louver_${lIdx + 1}`, louverGeo, matRubber);
    louver.position.set(speakerX, speakerY + 0.024 * S - lIdx * 0.016 * S, faceZ + faceThick * 0.5 + 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const sosX = faceW * 0.20;
  const sosY = -faceH * 0.02;
  const sosBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.018 * S, 0.008 * S, 2, 2.5));
  const sosBezel = markNamedPart(makeMesh('sos_button_bezel', sosBezelGeo, matTrim));
  sosBezel.position.set(sosX, sosY, faceZ + faceThick * 0.5 + 0.006 * S);
  animGroup.add(sosBezel);
  sosBezelGeo.dispose();

  const rSos = 0.026 * S;
  const sosCapGeo = makeLatheProfile(
    [[0, 0], [rSos, 0], [rSos * 0.96, 0.014 * S], [rSos * 0.72, 0.022 * S], [0, 0.025 * S]],
    14
  );
  const sosCap = markNamedPart(makeMesh('sos_button_cap', sosCapGeo, matEmissive, false));
  sosCap.rotation.x = Math.PI * 0.5;
  sosCap.position.set(sosX, sosY, faceZ + faceThick * 0.5 + 0.012 * S);
  animGroup.add(sosCap);
  sosCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const statusLed = makeMesh('status_indicator_led', ledGeo, matEmissive, false);
  statusLed.position.set(sosX, sosY + 0.056 * S, faceZ + faceThick * 0.5 + 0.008 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Instructional Decal on Lower-Right Inner Faceplate
  const matPanelDecal = makeCanvasDecal('mat_panel_instruction_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A832';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EMERGENCY', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LIFT HANDSET OR', w * 0.5, h * 0.62, w - 40);
    ctx2d.fillText('PRESS SOS BUTTON', w * 0.5, h * 0.82, w - 40);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('panel_instruction_plate', faceMesh, matPanelDecal, [0.118 * S, 0.078 * S], {
    face: '+z',
    offsetUV: [sosX, -faceH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Armored Handset, Cradle Hooks & Coiled Armored Cord
  const cradleX = -faceW * 0.24;
  const cradleZ = faceZ + faceThick * 0.5 + 0.022 * S;
  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.054 * S, 0.005 * S, 1, 2.5));
  for (const [hTag, hy] of [['top', faceH * 0.17], ['bot', -faceH * 0.11]]) {
    const hook = makeMesh(`handset_cradle_${hTag}`, hookGeo, matIron);
    hook.position.set(cradleX, hy, cradleZ);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const handsetZ = cradleZ + 0.026 * S;
  const handleGeo = makeTaperedTube(
    [
      [cradleX, faceH * 0.23, handsetZ - 0.006 * S],
      [cradleX, faceH * 0.08, handsetZ + 0.016 * S],
      [cradleX, -faceH * 0.05, handsetZ + 0.016 * S],
      [cradleX, -faceH * 0.18, handsetZ - 0.006 * S]
    ],
    [0.017 * S, 0.019 * S, 0.019 * S, 0.017 * S],
    14, 10, { capEnds: true }
  );
  const handsetHandle = markNamedPart(makeMesh('armored_handset_handle', handleGeo, matRubber));
  animGroup.add(handsetHandle);
  handleGeo.dispose();

  const rCup = 0.032 * S;
  const cupGeo = makeLatheProfile(
    [[0, 0], [rCup * 0.62, 0], [rCup, 0.018 * S], [rCup * 0.94, 0.034 * S], [0, 0.036 * S]],
    14
  );
  for (const [cTag, cy] of [['earcup', faceH * 0.24], ['mouthcup', -faceH * 0.19]]) {
    const cup = markNamedPart(makeMesh(`handset_${cTag}`, cupGeo, matRubber));
    cup.rotation.x = -Math.PI * 0.5;
    cup.position.set(cradleX, cy, handsetZ + 0.010 * S);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  const cordPts = [];
  const cordTurns = 5;
  const cordSamples = 28;
  const rSpiral = 0.012 * S;
  const cordTopY = -faceH * 0.21;
  const cordBotY = -faceH * 0.42;
  for (let i = 0; i <= cordSamples; i++) {
    const t = i / cordSamples;
    const ang = t * cordTurns * Math.PI * 2;
    const cx = cradleX + 0.022 * S * t + Math.cos(ang) * rSpiral * Math.sin(t * Math.PI);
    const cy = cordTopY + (cordBotY - cordTopY) * t - Math.sin(t * Math.PI) * 0.024 * S;
    const cz = handsetZ - 0.018 * S * t + Math.sin(ang) * rSpiral * 0.75 * Math.sin(t * Math.PI);
    cordPts.push([cx, cy, cz]);
  }
  const rCord = 0.0055 * S;
  const cordGeo = makeTaperedTube(cordPts, rCord, 28, 7, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('armored_coiled_cord', cordGeo, matSteel));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const grommetGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 8);
  const grommetMesh = makeMesh('cord_grommet', grommetGeo, matIron);
  grommetMesh.rotation.x = Math.PI * 0.5;
  grommetMesh.position.set(cradleX + 0.022 * S, cordBotY, faceZ + faceThick * 0.5 + 0.005 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // 5. Hinged Protective Windowed Front Door (door_l_pivot — Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, 0, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const railTopH = 0.088 * S;
  const railBotH = 0.056 * S;
  const stileW = 0.038 * S;
  const winW = L.doorW - stileW * 2;
  const winH = L.doorH - railTopH - railBotH;
  const winCenterY = (railBotH - railTopH) * 0.5;
  const doorMidX = L.doorW * 0.5;

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railTopH, L.doorThick, 0.006 * S, 2, L.smoothVal));
  const topRail = markNamedPart(makeMesh('door_rail_top', topRailGeo, matBody));
  topRail.position.set(doorMidX, L.doorH * 0.5 - railTopH * 0.5, 0);
  doorOffset.add(topRail);
  topRailGeo.dispose();

  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railBotH, L.doorThick, 0.006 * S, 2, L.smoothVal));
  const botRail = makeMesh('door_rail_bottom', botRailGeo, matBody);
  botRail.position.set(doorMidX, -L.doorH * 0.5 + railBotH * 0.5, 0);
  doorOffset.add(botRail);
  botRailGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, winH + 0.012 * S, L.doorThick, 0.005 * S, 1, L.smoothVal));
  const hingeStile = makeMesh('door_stile_hinge', stileGeo, matBody);
  hingeStile.position.set(stileW * 0.5, winCenterY, 0);
  doorOffset.add(hingeStile);

  const latchStile = makeMesh('door_stile_latch', stileGeo, matBody);
  latchStile.position.set(L.doorW - stileW * 0.5, winCenterY, 0);
  doorOffset.add(latchStile);
  stileGeo.dispose();

  const winGeo = makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const winMesh = markNamedPart(makeMesh('door_window_glass', winGeo, matGlass, false));
  winMesh.position.set(doorMidX, winCenterY, -0.002 * S);
  doorOffset.add(winMesh);
  winGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [
      [L.doorW - 0.022 * S, 0.055 * S, L.doorThick * 0.42],
      [L.doorW - 0.022 * S, 0.055 * S, L.doorThick * 0.5 + 0.032 * S],
      [L.doorW - 0.022 * S, -0.055 * S, L.doorThick * 0.5 + 0.032 * S],
      [L.doorW - 0.022 * S, -0.055 * S, L.doorThick * 0.42]
    ],
    0.009 * S, 14, 8, { capEnds: true }
  );
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matSteel));
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.052 * S, 8);
  for (const [kTag, ky] of [['top', L.doorH * 0.30], ['bot', -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${kTag}`, hingeGeo, matSteel);
    knuckle.position.set(0, ky, -0.002 * S);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Crisp Header Signage Decal on Door Top Rail
  const matDoorDecal = makeCanvasDecal('mat_door_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOS PHONE', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 72, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('door_header_sign', topRail, matDoorDecal, [L.doorW * 0.80, railTopH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Optional Top Armored Strobe Beacon Assembly (Structure Knob)
  let topCrownY = L.hoodY + 0.013 * S;
  if (hasStrobeBeacon) {
    const beaconBaseY = L.hoodY + 0.010 * S;
    const beaconZ = L.housingCenterZ + 0.010 * S;
    const rBeacon = 0.058 * S;

    const baseLatheGeo = makeLatheProfile(
      [[0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.12, 0.018 * S], [rBeacon * 0.94, 0.036 * S], [0, 0.036 * S]],
      14
    );
    const beaconBase = markNamedPart(makeMesh('strobe_beacon_base', baseLatheGeo, matIron));
    beaconBase.position.set(0, beaconBaseY, beaconZ);
    animGroup.add(beaconBase);
    baseLatheGeo.dispose();

    const domeGeo = makeLatheProfile(
      [
        [0, 0], [rBeacon * 0.86, 0], [rBeacon * 0.88, 0.055 * S],
        [rBeacon * 0.72, 0.095 * S], [rBeacon * 0.42, 0.115 * S], [0, 0.122 * S]
      ],
      16
    );
    const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', domeGeo, matBeaconDome, false));
    beaconDome.position.set(0, beaconBaseY + 0.032 * S, beaconZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconBaseY + 0.082 * S, beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const beaconCore = markNamedPart(makeMesh('strobe_beacon_core', coreGeo, matEmissive, false));
    corePivot.add(beaconCore);
    coreGeo.dispose();

    const rCage = rBeacon * 1.02;
    const cageH = 0.132 * S;
    for (const [cIdx, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const archPts = [];
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI;
        archPts.push([Math.cos(a) * rCage, Math.sin(a) * cageH, 0]);
      }
      const archGeo = makeTaperedTube(archPts, 0.0045 * S, 14, 6, { capEnds: true });
      const archMesh = makeMesh(`strobe_guard_arch_${cIdx}`, archGeo, matSteel);
      archMesh.position.set(0, beaconBaseY + 0.026 * S, beaconZ);
      archMesh.rotation.y = rotY;
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    const guardRing = makeMesh('strobe_guard_ring', new THREE.TorusGeometry(rCage, 0.0045 * S, 6, 16), matSteel);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, beaconBaseY + 0.082 * S, beaconZ);
    animGroup.add(guardRing);

    topCrownY = beaconBaseY + 0.032 * S + cageH;
  } else {
    const capGeo = makeLatheProfile(
      [[0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]],
      12
    );
    const topCap = markNamedPart(makeMesh('weatherproof_top_cap', capGeo, matIron));
    topCap.position.set(0, L.hoodY + 0.010 * S, L.housingCenterZ + 0.010 * S);
    animGroup.add(topCap);
    capGeo.dispose();
    topCrownY = L.hoodY + 0.032 * S;
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, 0, L.cavityBackZ + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topCrownY, L.housingCenterZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_subway_phone_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}