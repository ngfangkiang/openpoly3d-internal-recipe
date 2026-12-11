// Asset: urban_crosswalk_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban pedestrian crosswalk signal pole with LED display, tactile push-button, street blades & amber beacon.

export const meta = {
  id: 'urban_crosswalk_pole',
  name: 'Urban Crosswalk Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_luminaire', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['city', 'urban', 'crosswalk', 'traffic', 'signal', 'signage', 'street', 'pedestrian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown for perches, CCTV domes, or waypoint signifiers',
    wall_mount: 'Rear mid-mast clamp for utility boxes, flyers, or secondary signs',
    slot_1: 'Front pedestrian push-button interaction point for UI prompts or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'safety_yellow', 'civic_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasStreetBlades: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconArm: {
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
      label: 'Metro Slate Crosswalk',
      values: { colorway: 'metro_slate', accentColor: '', poleHeight: 3.2, hasStreetBlades: true, hasBeaconArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Safety Signal',
      values: { colorway: 'safety_yellow', accentColor: '', poleHeight: 2.6, hasStreetBlades: false, hasBeaconArm: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Civic Intersection',
      values: { colorway: 'civic_green', accentColor: '', poleHeight: 3.8, hasStreetBlades: true, hasBeaconArm: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Metro Crossing',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', poleHeight: 3.4, hasStreetBlades: true, hasBeaconArm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Downtown Street Signpost',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', poleHeight: 3.0, hasStreetBlades: true, hasBeaconArm: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_fire_hydrant',
    'street_parking_meter',
    'city_bus_stop_sign',
    'cast_iron_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'safety_yellow', 'civic_green'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 3.8, 3.2);
  const hasStreetBlades = options.hasStreetBlades !== undefined ? Boolean(options.hasStreetBlades) : true;
  const hasBeaconArm = options.hasBeaconArm !== undefined ? Boolean(options.hasBeaconArm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasStreetBlades, hasBeaconArm, nightMode, scale: scaleVal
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
    metro_slate:   { paint: '#46505C', trim: '#E5A93B', iron: '#2F3640', signBg: '#2B6E4F', led: '#00E5FF', beacon: '#FF9E2C' },
    safety_yellow: { paint: '#E0A82E', trim: '#343B44', iron: '#3A414A', signBg: '#235A8C', led: '#39E68B', beacon: '#FF7A1A' },
    civic_green:   { paint: '#356652', trim: '#D9A74A', iron: '#2C3B35', signBg: '#264E3D', led: '#00E5FF', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const poleH = poleHeight * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.10 * S;
  const baseBellH = 0.34 * S;
  const rMastBase = 0.072 * S;
  const rMastMid = 0.058 * S;
  const rMastTop = 0.048 * S;
  const pushBoxY = 1.08 * S;
  const pushBoxW = 0.14 * S;
  const pushBoxH = 0.24 * S;
  const pushBoxD = 0.088 * S;
  const pushBoxZ = rMastMid + pushBoxD * 0.5 + 0.022 * S;
  const signalY = Math.min(poleH - 0.86 * S, 2.18 * S);
  const signalW = 0.38 * S;
  const signalH = 0.44 * S;
  const signalD = 0.22 * S;
  const signalZ = rMastMid + signalD * 0.5 + 0.068 * S;
  const bladeH = 0.145 * S;
  const bladeLen = 0.72 * S;
  const bladeThick = 0.026 * S;
  const bladeZ_Y = poleH - 0.36 * S;
  const bladeX_Y = poleH - 0.18 * S;
  const beaconY = poleH - 0.50 * S;
  const beaconReachX = 0.54 * S;

  const L = strictLayout({
    S, smooth, poleH, plinthW, plinthH, baseBellH,
    rMastBase, rMastMid, rMastTop,
    pushBoxY, pushBoxW, pushBoxH, pushBoxD, pushBoxZ,
    signalY, signalW, signalH, signalD, signalZ,
    bladeH, bladeLen, bladeThick, bladeZ_Y, bladeX_Y,
    beaconY, beaconReachX
  });

  const matConcrete = makeMat('mat_pole_concrete', 'stone_mineral', {
    color: '#88909A', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_pole_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pole_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.28, hdrMetalness: 0.56,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_pole_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_pole_chrome', 'metal_hardware', {
    color: '#C6D1DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSignBg = makeMat('mat_pole_sign_bg', 'secondary_trim', {
    color: pal.signBg, roughness: 0.48, metalness: 0.10
  });
  const matGlass = makeMat('mat_pole_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_pole_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_pole_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matSignalFace = makeCanvasDecal('mat_signal_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10141A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B333E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(24, h * 0.5 - 6, w - 48, 12);

    ctx2d.fillStyle = '#FF5E3A';
    ctx2d.beginPath();
    ctx2d.roundRect(76, 86, 88, 92, 18);
    ctx2d.fill();
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.roundRect(82 + i * 21, 36 + (i === 0 || i === 3 ? 12 : 0), 15, 62, 7);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.roundRect(54, 108, 22, 52, 9);
    ctx2d.fill();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 124px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12', w * 0.72, h * 0.27, w * 0.40);

    ctx2d.fillStyle = '#E8FCFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.62, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8FCFF';
    ctx2d.lineWidth = 22;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.67);
    ctx2d.lineTo(w * 0.48, h * 0.79);
    ctx2d.moveTo(w * 0.48, h * 0.70);
    ctx2d.lineTo(w * 0.37, h * 0.76);
    ctx2d.moveTo(w * 0.50, h * 0.70);
    ctx2d.lineTo(w * 0.62, h * 0.75);
    ctx2d.moveTo(w * 0.48, h * 0.79);
    ctx2d.lineTo(w * 0.39, h * 0.91);
    ctx2d.moveTo(w * 0.48, h * 0.79);
    ctx2d.lineTo(w * 0.59, h * 0.91);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.24, metalness: 0.05,
    transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPushPlaque = makeCanvasDecal('mat_push_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1D232A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH BUTTON', w * 0.5, h * 0.28, w - 36);
    ctx2d.fillText('FOR WALK', w * 0.5, h * 0.50, w - 36);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(46, h * 0.68, w - 92, 16);
    ctx2d.beginPath();
    ctx2d.moveTo(w - 48, h * 0.60);
    ctx2d.lineTo(w - 24, h * 0.72);
    ctx2d.lineTo(w - 48, h * 0.84);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

  const makeStreetDecal = (decalName, labelText, blockNum) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#215B41';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F7F9FA';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(labelText, w * 0.46, h * 0.52, w * 0.70);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText(blockNum, w * 0.86, h * 0.34, w * 0.16);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.06 });

  const matBladeMain = makeStreetDecal('mat_blade_main_decal', 'MAIN ST', '100');
  const matBladeCross = makeStreetDecal('mat_blade_cross_decal', 'MARKET AVE', '200');

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pole_paint) matByName.mat_pole_paint.color.set(p.paint);
    if (matByName.mat_pole_trim) matByName.mat_pole_trim.color.set(p.trim);
    if (matByName.mat_pole_iron) matByName.mat_pole_iron.color.set(p.iron);
    if (matByName.mat_pole_sign_bg) matByName.mat_pole_sign_bg.color.set(p.signBg);
    if (matByName.mat_pole_led) {
      matByName.mat_pole_led.color.set(lHex);
      setDayEmissive(matByName.mat_pole_led, lHex, 0.28);
      setNightEmissive(matByName.mat_pole_led, lHex, 1.50);
    }
    if (matByName.mat_pole_beacon) {
      matByName.mat_pole_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pole_beacon, bHex, 0.30);
      setNightEmissive(matByName.mat_pole_beacon, bHex, 1.65);
    }
    if (matByName.mat_signal_face_decal) {
      setDayEmissive(matByName.mat_signal_face_decal, lHex, 0.26);
      setNightEmissive(matByName.mat_signal_face_decal, lHex, 1.15);
    }
  });

  // 1. Concrete Curb Plinth & Cast-Iron Civic Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, 2, L.smooth, 0.93));
  const plinthMesh = markNamedPart(makeMesh('pole_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bellProfile = [
    [0, 0],
    [0.195 * S, 0],
    [0.195 * S, 0.042 * S],
    [0.168 * S, 0.062 * S],
    [0.146 * S, 0.13 * S],
    [0.132 * S, 0.24 * S],
    [0.144 * S, 0.265 * S],
    [0.108 * S, 0.31 * S],
    [L.rMastBase + 0.012 * S, L.baseBellH],
    [0, L.baseBellH]
  ];
  const baseBellGeo = makeLatheProfile(bellProfile, 16, null, 38);
  const baseBell = markNamedPart(makeMesh('pole_base_flange', baseBellGeo, matIron));
  baseBell.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(baseBell);
  baseBellGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bolt = makeMesh(`pole_anchor_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * 0.162 * S, L.plinthH + 0.042 * S, Math.sin(ang) * 0.162 * S);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.036 * S, 0.009 * S, 1, L.smooth));
  const hatchMesh = markNamedPart(makeMesh('pole_inspection_hatch', hatchGeo, matPaint));
  hatchMesh.position.set(0, L.plinthH + 0.18 * S, -0.136 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rIdx, ry] of [[1, 0.052], [2, -0.052]]) {
    const rv = makeMesh(`pole_hatch_rivet_${rIdx}`, rivetGeo, matChrome);
    rv.position.set(0, L.plinthH + 0.18 * S + ry * S, -0.156 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Stepped Tapered Steel Mast & Pedestrian Hazard Collar
  const mastStartY = L.plinthH + L.baseBellH - 0.03 * S;
  const mastSpan = L.poleH - mastStartY;
  const mastProfile = [
    [0, 0],
    [L.rMastBase, 0],
    [L.rMastMid + 0.004 * S, mastSpan * 0.42],
    [L.rMastMid + 0.014 * S, mastSpan * 0.435],
    [L.rMastMid + 0.014 * S, mastSpan * 0.455],
    [L.rMastMid, mastSpan * 0.465],
    [L.rMastTop, mastSpan * 0.96],
    [L.rMastTop + 0.018 * S, mastSpan * 0.975],
    [L.rMastTop + 0.012 * S, mastSpan],
    [0.028 * S, mastSpan + 0.038 * S],
    [0, mastSpan + 0.052 * S]
  ];
  const mastGeo = makeLatheProfile(mastProfile, 16, null, 42);
  const mastMesh = markNamedPart(makeMesh('pole_main_mast', mastGeo, matPaint));
  mastMesh.position.set(0, mastStartY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const hazardBandGeo = makeLatheProfile([
    [0, 0],
    [L.rMastMid + 0.014 * S, 0],
    [L.rMastMid + 0.016 * S, 0.18 * S],
    [L.rMastMid + 0.012 * S, 0.19 * S],
    [0, 0.19 * S]
  ], 16, null, 38);
  const hazardBand = markNamedPart(makeMesh('pole_hazard_band', hazardBandGeo, matTrim));
  hazardBand.position.set(0, 1.38 * S, 0);
  animGroup.add(hazardBand);
  hazardBandGeo.dispose();

  // 3. Tactile Pedestrian Push-Button Box (+Z Front)
  const pushClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastMid * 2.35, 0.068 * S, L.rMastMid * 2.55, 0.012 * S, 1, L.smooth));
  const pushClamp = makeMesh('pushbox_mast_clamp', pushClampGeo, matIron);
  pushClamp.position.set(0, L.pushBoxY, 0.018 * S);
  animGroup.add(pushClamp);
  pushClampGeo.dispose();

  const pushBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pushBoxW, L.pushBoxH, L.pushBoxD, 0.016 * S, 2, L.smooth, 0.96));
  const pushBody = markNamedPart(makeMesh('pushbox_housing', pushBodyGeo, matTrim));
  pushBody.position.set(0, L.pushBoxY, L.pushBoxZ);
  animGroup.add(pushBody);
  pushBodyGeo.dispose();

  const plaqueFrameGeo = makeRecessedPanel(L.pushBoxW * 0.84, L.pushBoxH * 0.44, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const plaqueFrame = makeMesh('pushbox_plaque_frame', plaqueFrameGeo, matIron);
  plaqueFrame.position.set(0, L.pushBoxY + L.pushBoxH * 0.22, L.pushBoxZ + L.pushBoxD * 0.5 + 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('pushbox_instruction_decal', plaqueFrame, matPushPlaque, [L.pushBoxW * 0.70, L.pushBoxH * 0.34], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const btnBezelGeo = makeLatheProfile([
    [0, 0],
    [0.040 * S, 0],
    [0.036 * S, 0.020 * S],
    [0.026 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14, null, 36);
  const btnBezel = makeMesh('pushbox_button_bezel', btnBezelGeo, matIron);
  btnBezel.rotation.x = Math.PI * 0.5;
  btnBezel.position.set(0, L.pushBoxY - L.pushBoxH * 0.22, L.pushBoxZ + L.pushBoxD * 0.5 - 0.004 * S);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [0.025 * S, 0],
    [0.024 * S, 0.012 * S],
    [0.016 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 14, null, 36);
  const btnCap = markNamedPart(makeMesh('pushbox_button_cap', btnCapGeo, matChrome));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(0, L.pushBoxY - L.pushBoxH * 0.22, L.pushBoxZ + L.pushBoxD * 0.5 + 0.014 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const btnRing = makeMesh('pushbox_led_ring', new THREE.TorusGeometry(0.031 * S, 0.0055 * S, 8, 18), matLed, false);
  btnRing.position.set(0, L.pushBoxY - L.pushBoxH * 0.22, L.pushBoxZ + L.pushBoxD * 0.5 + 0.016 * S);
  animGroup.add(btnRing);

  const speakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.048 * S, 0.005 * S, 1, 2.8));
  const speakerPlate = makeMesh('pushbox_speaker_grille', speakerGeo, matIron);
  speakerPlate.position.set(L.pushBoxW * 0.5 + 0.003 * S, L.pushBoxY - 0.01 * S, L.pushBoxZ);
  animGroup.add(speakerPlate);
  speakerGeo.dispose();

  // 4. Dual-Aspect Pedestrian Signal Head (+Z Front)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rMastMid + 0.022 * S, 0],
    [L.rMastMid + 0.022 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14, null, 36);
  for (const [mIdx, dy] of [[1, 0.135 * S], [2, -0.135 * S]]) {
    const mCollar = makeMesh(`signal_mast_collar_${mIdx}`, collarGeo, matIron);
    mCollar.position.set(0, L.signalY + dy - 0.024 * S, 0);
    animGroup.add(mCollar);

    makeStrutBetween(
      `signal_mount_arm_${mIdx}`,
      [0, L.signalY + dy, L.rMastMid * 0.6],
      [0, L.signalY + dy, L.signalZ - L.signalD * 0.35],
      0.018 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }
  collarGeo.dispose();

  const signalBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signalW, L.signalH, L.signalD, 0.024 * S, 2, L.smooth));
  const signalBody = markNamedPart(makeMesh('signal_housing_body', signalBodyGeo, matIron));
  signalBody.position.set(0, L.signalY, L.signalZ);
  animGroup.add(signalBody);
  signalBodyGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signalW * 0.52, L.signalH * 0.48, 0.056 * S, 0.012 * S, 1, L.smooth));
  const rearJunction = markNamedPart(makeMesh('signal_rear_junction', rearJunctionGeo, matPaint));
  rearJunction.position.set(0, L.signalY, L.signalZ - L.signalD * 0.5 - 0.012 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.signalY - 0.05 * S, L.signalZ - L.signalD * 0.5 - 0.015 * S],
    [0.055 * S, L.signalY - 0.14 * S, L.rMastMid + 0.04 * S],
    [0.012 * S, L.signalY - 0.24 * S, L.rMastMid * 0.45]
  ], 0.013 * S, 12, 8, { profile: 'round' });
  const conduitMesh = makeMesh('signal_conduit_cable', conduitGeo, matIron);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const recessD = 0.036 * S;
  const signalBezelGeo = makeRecessedPanel(L.signalW * 0.90, L.signalH * 0.90, recessD, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const signalBezel = markNamedPart(makeMesh('signal_recess_frame', signalBezelGeo, matTrim));
  signalBezel.position.set(0, L.signalY, L.signalZ + L.signalD * 0.5 + recessD * 0.5 - 0.006 * S);
  animGroup.add(signalBezel);
  signalBezelGeo.dispose();

  const screenW = L.signalW * 0.74;
  const screenH = L.signalH * 0.74;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.016 * S, 0.004 * S, 1, 2.8);
  const screenBack = markNamedPart(makeMesh('signal_screen_backing', screenBackGeo, matIron));
  screenBack.position.set(0, L.signalY, L.signalZ + L.signalD * 0.5 + 0.004 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('signal_led_face', screenBack, matSignalFace, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(screenW * 1.02, screenH * 1.02, 0.010 * S, 0.004 * S, 1, 2.6);
  const lensMesh = markNamedPart(makeMesh('signal_glass_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.signalY, L.signalZ + L.signalD * 0.5 + 0.024 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const visorHalfW = L.signalW * 0.49;
  const visorTopY = L.signalH * 0.49;
  const visorBotY = -L.signalH * 0.04;
  const visorThick = 0.020 * S;
  const visorPts = [
    [-visorHalfW, visorBotY],
    [-visorHalfW, visorTopY],
    [visorHalfW, visorTopY],
    [visorHalfW, visorBotY],
    [visorHalfW - visorThick, visorBotY],
    [visorHalfW - visorThick, visorTopY - visorThick],
    [-visorHalfW + visorThick, visorTopY - visorThick],
    [-visorHalfW + visorThick, visorBotY]
  ];
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, 0.16 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const visorMesh = markNamedPart(makeMesh('signal_sun_visor', visorGeo, matPaint));
  visorMesh.position.set(0, L.signalY, L.signalZ + L.signalD * 0.5 + 0.072 * S);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`signal_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matChrome);
    clasp.position.set(sx * (L.signalW * 0.5 + 0.004 * S), L.signalY, L.signalZ + 0.03 * S);
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // 5. Optional Dual Perpendicular Street-Name Sign Blades
  if (hasStreetBlades) {
    const hubGeo = makeLatheProfile([
      [0, 0],
      [L.rMastTop + 0.024 * S, 0],
      [L.rMastTop + 0.024 * S, 0.28 * S],
      [0, 0.28 * S]
    ], 14, null, 36);
    const bladeHub = markNamedPart(makeMesh('blade_clamp_hub', hubGeo, matIron));
    bladeHub.position.set(0, L.bladeZ_Y - 0.05 * S, 0);
    animGroup.add(bladeHub);
    hubGeo.dispose();

    const bladeZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen, L.bladeH, L.bladeThick, 0.008 * S, 1, L.smooth));
    const bladeZ = markNamedPart(makeMesh('street_blade_main', bladeZGeo, matSignBg));
    bladeZ.position.set(0, L.bladeZ_Y, 0);
    animGroup.add(bladeZ);
    bladeZGeo.dispose();

    mountSurfaceDecal('street_blade_main_front', bladeZ, matBladeMain, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('street_blade_main_back', bladeZ, matBladeMain, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const bladeXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThick, L.bladeH, L.bladeLen, 0.008 * S, 1, L.smooth));
    const bladeX = markNamedPart(makeMesh('street_blade_cross', bladeXGeo, matSignBg));
    bladeX.position.set(0, L.bladeX_Y, 0);
    animGroup.add(bladeX);
    bladeXGeo.dispose();

    mountSurfaceDecal('street_blade_cross_left', bladeX, matBladeCross, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+x', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('street_blade_cross_right', bladeX, matBladeCross, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-x', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // 6. Optional Cantilevered Amber Crosswalk Beacon Arm (+X Hero Asymmetry)
  let beaconBoomMesh = null;
  let beaconHoodMesh = null;
  if (hasBeaconArm) {
    const bCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rMastTop + 0.026 * S, 0],
      [L.rMastTop + 0.026 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 14, null, 36);
    const bCollar = makeMesh('beacon_arm_collar', bCollarGeo, matIron);
    bCollar.position.set(0, L.beaconY - 0.034 * S, 0);
    animGroup.add(bCollar);
    bCollarGeo.dispose();

    const boomGeo = makeTaperedTube([
      [0, L.beaconY, 0],
      [L.beaconReachX * 0.45, L.beaconY + 0.08 * S, 0],
      [L.beaconReachX * 0.88, L.beaconY + 0.05 * S, 0],
      [L.beaconReachX, L.beaconY - 0.02 * S, 0]
    ], [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S], 14, 10, { profile: 'round' });
    beaconBoomMesh = markNamedPart(makeMesh('beacon_arm_boom', boomGeo, matPaint));
    animGroup.add(beaconBoomMesh);
    boomGeo.dispose();

    makeStrutBetween(
      'beacon_arm_gusset',
      [0.02 * S, L.beaconY - 0.19 * S, 0],
      [L.beaconReachX * 0.56, L.beaconY + 0.065 * S, 0],
      0.015 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const hoodGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.105 * S, 0.035 * S],
      [0.072 * S, 0.088 * S],
      [0.032 * S, 0.115 * S],
      [0, 0.120 * S]
    ], 16, null, 36);
    beaconHoodMesh = markNamedPart(makeMesh('beacon_lamp_hood', hoodGeo, matTrim));
    beaconHoodMesh.position.set(L.beaconReachX, L.beaconY - 0.105 * S, 0);
    animGroup.add(beaconHoodMesh);
    hoodGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
    const beaconDome = markNamedPart(makeMesh('beacon_lens_core', domeGeo, matBeacon, false));
    beaconDome.position.set(L.beaconReachX, L.beaconY - 0.135 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const cageRing = makeMesh('beacon_cage_ring', new THREE.TorusGeometry(0.078 * S, 0.009 * S, 8, 16), matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(L.beaconReachX, L.beaconY - 0.132 * S, 0);
    animGroup.add(cageRing);

    const solarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.6));
    const solarPanel = markNamedPart(makeMesh('beacon_solar_panel', solarBaseGeo, matIron));
    solarPanel.position.set(L.beaconReachX, L.beaconY + 0.042 * S, 0);
    solarPanel.rotation.z = -0.22;
    animGroup.add(solarPanel);
    solarBaseGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleH + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.poleH * 0.52, -L.rMastMid - 0.015 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.pushBoxY, L.pushBoxZ + L.pushBoxD * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthMesh, baseBell, mastMesh], {
    name: 'col_pole_mast',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([signalBody, visorMesh], {
    name: 'col_signal_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasBeaconArm && beaconBoomMesh && beaconHoodMesh) {
    addAutoCollider([beaconBoomMesh, beaconHoodMesh], {
      name: 'col_beacon_arm',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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