// Asset: ultrasonic_mist_maker | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop Ultrasonic Mist Maker & Ambient Aroma Diffuser Lamp (hinge_mechanism)
// Hollow ceramic water reservoir, hinged dome lid, tactile rotary dial, OLED display & stylized mist plume.

export const meta = {
  id: 'ultrasonic_mist_maker',
  name: 'Ultrasonic Mist Maker',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ambient_light', 'customizable_colorway'],
  sceneTags: ['lamp', 'diffuser', 'mist', 'humidifier', 'cozy', 'tabletop', 'interior', 'wellness'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside water reservoir for aroma oil drops, crystal stones, or mist VFX',
    top_stack: 'Crown nozzle emitter point for rising vapor VFX or small decorative topper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_zen',
      options: ['ceramic_zen', 'nordic_sage', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasMistPlume: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Zen Diffuser',
      values: { colorway: 'ceramic_zen', accentColor: '', bodyDiameter: 0.42, hasMistPlume: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Standby',
      values: { colorway: 'nordic_sage', accentColor: '', bodyDiameter: 0.34, hasMistPlume: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Slate Aroma Lamp',
      values: { colorway: 'midnight_slate', accentColor: '', bodyDiameter: 0.54, hasMistPlume: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Cyan Glow',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', bodyDiameter: 0.44, hasMistPlume: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Reservoir',
      values: { colorway: 'nordic_sage', accentColor: '#FF9E2C', bodyDiameter: 0.48, hasMistPlume: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'essential_oil_dropper_set',
    'wooden_zen_tray',
    'ambient_salt_lamp',
    'ceramic_tea_warmer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_zen', 'nordic_sage', 'midnight_slate'], 'ceramic_zen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDiameter = clamp(options.bodyDiameter, 0.34, 0.54, 0.42);
  const hasMistPlume = options.hasMistPlume !== undefined ? Boolean(options.hasMistPlume) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyDiameter, hasMistPlume, openAmount, nightMode, scale: scaleVal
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
    ceramic_zen:    { ceramic: '#F4EDE2', wood: '#9C6B3F', trim: '#464B54', metal: '#D4A24C', water: '#78D0EC', led: '#FF9E2C', bottle: '#8C4E22', mist: '#F2F9FF' },
    nordic_sage:    { ceramic: '#8CA89A', wood: '#C8A67D', trim: '#3D4648', metal: '#B8C4D0', water: '#6FD8E0', led: '#00E5FF', bottle: '#5B7C6A', mist: '#EEFBF9' },
    midnight_slate: { ceramic: '#3A414D', wood: '#5E3D26', trim: '#252A32', metal: '#D6A668', water: '#5CB8E8', led: '#FF3B6B', bottle: '#6C3950', mist: '#EEF4FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_zen;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBody = bodyDiameter * 0.5 * S;
  const footH = 0.024 * S;
  const plinthH = 0.068 * S;
  const rPlinth = rBody * 0.94;
  const vesselH = 0.22 * S;
  const wallThick = 0.026 * S;
  const rInner = rBody * 0.88 - wallThick;
  const rRim = rBody * 0.88;
  const vesselBotY = footH + plinthH;
  const rimY = vesselBotY + vesselH;
  const basinFloorY = vesselBotY + 0.045 * S;
  const waterY = vesselBotY + vesselH * 0.68;
  const lidH = 0.145 * S;
  const rNozzle = Math.max(0.036 * S, rBody * 0.21);
  const nozzleH = 0.048 * S;
  const lidHingeY = rimY;
  const lidHingeZ = -rRim;
  const rDial = 0.028 * S;
  const rBottle = 0.030 * S;
  const bottleH = 0.095 * S;

  const L = strictLayout({
    S, rBody, footH, plinthH, rPlinth, vesselH, wallThick, rInner, rRim,
    vesselBotY, rimY, basinFloorY, waterY, lidH, rNozzle, nozzleH,
    lidHingeY, lidHingeZ, rDial, rBottle, bottleH
  });

  const matCeramic = makeMat('mat_mist_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_mist_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTrim = makeMat('mat_mist_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_mist_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_mist_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matWater = makeMat('mat_mist_water', 'secondary_trim', {
    color: pal.water, roughness: 0.10, metalness: 0.22,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.35 : 0.04,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.04,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_mist_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBottle = makeMat('mat_mist_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.18, metalness: 0.08
  });
  const matCork = makeMat('mat_mist_cork', 'wood_natural', {
    color: '#C29563', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matMist = makeMat('mat_mist_plume', 'glass_clear', {
    color: pal.mist, roughness: 0.56, metalness: 0.0,
    transparent: true, opacity: 0.72, depthWrite: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.24 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_mist_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4D63';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('58% RH', 18, h * 0.42, w * 0.62);
    ctx2d.fillStyle = '#9BD8F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MIST · 4H AUTO', 18, h * 0.78, w * 0.68);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w - 38, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.10,
    transparent: false,
    emissive: '#8FD3F4', emissiveIntensity: nightMode ? 0.85 : 0.25,
    dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.25,
    nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_zen;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mist_ceramic) matByName.mat_mist_ceramic.color.set(p.ceramic);
    if (matByName.mat_mist_wood) matByName.mat_mist_wood.color.set(p.wood);
    if (matByName.mat_mist_trim) matByName.mat_mist_trim.color.set(p.trim);
    if (matByName.mat_mist_metal) matByName.mat_mist_metal.color.set(p.metal);
    if (matByName.mat_mist_bottle) matByName.mat_mist_bottle.color.set(p.bottle);
    if (matByName.mat_mist_water) {
      matByName.mat_mist_water.color.set(p.water);
      setDayEmissive(matByName.mat_mist_water, gHex, 0.04);
      setNightEmissive(matByName.mat_mist_water, gHex, 0.35);
    }
    if (matByName.mat_mist_led) {
      matByName.mat_mist_led.color.set(gHex);
      setDayEmissive(matByName.mat_mist_led, gHex, 0.20);
      setNightEmissive(matByName.mat_mist_led, gHex, 1.35);
    }
    if (matByName.mat_mist_plume) {
      matByName.mat_mist_plume.color.set(p.mist);
      setDayEmissive(matByName.mat_mist_plume, '#000000', 0.0);
      setNightEmissive(matByName.mat_mist_plume, gHex, 0.24);
    }
    if (matByName.mat_mist_oled_decal) {
      setDayEmissive(matByName.mat_mist_oled_decal, '#8FD3F4', 0.25);
      setNightEmissive(matByName.mat_mist_oled_decal, '#8FD3F4', 0.85);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Feet & Sculpted Wood Plinth
  const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.010 * S, 1, 2.4);
  const footOrbit = L.rPlinth * 0.72;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`mist_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * footOrbit, L.footH * 0.5, Math.sin(ang) * footOrbit);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.90, 0],
    [L.rPlinth, L.plinthH * 0.22],
    [L.rPlinth * 1.01, L.plinthH * 0.78],
    [L.rPlinth * 0.96, L.plinthH],
    [0, L.plinthH]
  ], radialSeg);
  const plinthMesh = markNamedPart(makeMesh('mist_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Stepped Metal Trim Collar
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.99, 0],
    [L.rBody * 0.98, 0.008 * S],
    [L.rBody * 0.98, 0.020 * S],
    [L.rBody * 0.93, 0.026 * S],
    [0, 0.026 * S]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('mist_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.vesselBotY - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Hollow Sculpted Ceramic Water Vessel (Watertight Lathe Basin)
  const vesselGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.94, 0],
    [L.rBody * 1.00, L.vesselH * 0.24],
    [L.rBody * 1.01, L.vesselH * 0.44],
    [L.rBody * 0.95, L.vesselH * 0.50],
    [L.rBody * 0.95, L.vesselH * 0.59],
    [L.rBody * 0.99, L.vesselH * 0.65],
    [L.rRim, L.vesselH * 0.94],
    [L.rRim - 0.006 * S, L.vesselH],
    [L.rInner + 0.006 * S, L.vesselH],
    [L.rInner, L.vesselH * 0.94],
    [L.rInner * 0.96, L.basinFloorY - L.vesselBotY + 0.010 * S],
    [L.rInner * 0.88, L.basinFloorY - L.vesselBotY],
    [0, L.basinFloorY - L.vesselBotY]
  ], radialSeg);
  const vesselMesh = markNamedPart(makeMesh('mist_ceramic_vessel', vesselGeo, matCeramic));
  vesselMesh.position.set(0, L.vesselBotY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // 4. Ambient LED Light Ring (Seated in Waist Channel)
  const ledRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.94, 0],
    [L.rBody * 0.985, 0.004 * S],
    [L.rBody * 0.985, 0.016 * S],
    [L.rBody * 0.94, 0.020 * S],
    [0, 0.020 * S]
  ], radialSeg);
  const ledRingMesh = markNamedPart(makeMesh('mist_led_ring', ledRingGeo, matLed, false));
  ledRingMesh.position.set(0, L.vesselBotY + L.vesselH * 0.50, 0);
  animGroup.add(ledRingMesh);
  ledRingGeo.dispose();

  // 5. Shimmering Interior Water Surface & Ultrasonic Transducer Core
  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.005 * S, 0],
    [L.rInner - 0.005 * S, 0.010 * S],
    [0, 0.012 * S]
  ], radialSeg);
  const waterMesh = markNamedPart(makeMesh('mist_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.basinFloorY + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const transducerGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.014 * S],
    [0.036 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(18, 12));
  const transducerRing = makeMesh('mist_transducer_housing', transducerGeo, matMetal);
  corePivot.add(transducerRing);
  transducerGeo.dispose();

  const piezoDiscGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(16, 10));
  const piezoDisc = makeMesh('mist_piezo_core', piezoDiscGeo, matLed, false);
  piezoDisc.position.set(0, 0.016 * S, 0);
  corePivot.add(piezoDisc);
  piezoDiscGeo.dispose();

  // 6. Front Control Pod, OLED Display & Rotary Dial
  const podW = Math.min(0.18 * S, L.rBody * 0.92);
  const podH = 0.088 * S;
  const podD = 0.044 * S;
  const podGeo = makeRecessedPanel(podW, podH, podD, 0.012 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const controlPod = markNamedPart(makeMesh('mist_control_pod', podGeo, matTrim));
  controlPod.position.set(0, L.vesselBotY + L.vesselH * 0.26, L.rBody * 0.97);
  animGroup.add(controlPod);
  podGeo.dispose();

  mountSurfaceDecal('mist_oled_screen', controlPod, matOledDecal, [podW * 0.56, podH * 0.58], {
    face: '+z',
    offsetUV: [-podW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.009 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [podW * 0.30, L.vesselBotY + L.vesselH * 0.26, L.rBody * 0.97 + podD * 0.5 + 0.004 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.016 * S],
    [L.rDial * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  const dialMesh = makeMesh('mist_dial_knob', dialGeo, matMetal);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialPipGeo = makeRoundedBox(0.006 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const dialPip = makeMesh('mist_dial_indicator', dialPipGeo, matLed, false);
  dialPip.position.set(0, L.rDial * 0.55, 0.022 * S);
  dialPivot.add(dialPip);
  dialPipGeo.dispose();

  // 7. Side Water-Level Sight Window (+X Front-Right Flank)
  const sightAng = 0.78;
  const sightGroup = new THREE.Group();
  sightGroup.name = 'mist_sight_window_group';
  sightGroup.position.set(Math.sin(sightAng) * (L.rBody * 0.96), L.vesselBotY + L.vesselH * 0.54, Math.cos(sightAng) * (L.rBody * 0.96));
  sightGroup.rotation.y = sightAng;
  animGroup.add(sightGroup);

  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.vesselH * 0.52, 0.018 * S, 0.006 * S, 1, 2.5));
  const sightFrame = makeMesh('mist_sight_frame', sightFrameGeo, matMetal);
  sightGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.020 * S, L.vesselH * 0.42, 0.010 * S, 0.003 * S, 1, 2.2);
  const sightGlass = makeMesh('mist_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(0, 0, 0.008 * S);
  sightGroup.add(sightGlass);
  sightGlassGeo.dispose();

  // 8. Asymmetric Side Essential-Oil Bottle Caddy (-X Flank, Below Lid Rim)
  const caddyX = -(L.rBody + L.rBottle + 0.012 * S);
  const caddyY = L.footH + L.plinthH * 0.65;
  const caddyBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.4));
  const caddyBridge = makeMesh('mist_oil_caddy_arm', caddyBridgeGeo, matWood);
  caddyBridge.position.set(-(L.rBody * 0.88 + 0.022 * S), caddyY, 0.02 * S);
  animGroup.add(caddyBridge);
  caddyBridgeGeo.dispose();

  const caddyCupGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle + 0.010 * S, 0],
    [L.rBottle + 0.012 * S, 0.036 * S],
    [L.rBottle + 0.006 * S, 0.036 * S],
    [L.rBottle + 0.004 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(18, 12));
  const caddyCup = markNamedPart(makeMesh('mist_oil_caddy_cup', caddyCupGeo, matMetal));
  caddyCup.position.set(caddyX, caddyY - 0.010 * S, 0.02 * S);
  animGroup.add(caddyCup);
  caddyCupGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.92, 0],
    [L.rBottle, 0.010 * S],
    [L.rBottle, L.bottleH * 0.62],
    [L.rBottle * 0.44, L.bottleH * 0.78],
    [L.rBottle * 0.44, L.bottleH],
    [0, L.bottleH]
  ], lodSeg(16, 12));
  const oilBottle = markNamedPart(makeMesh('mist_aroma_bottle', bottleGeo, matBottle));
  oilBottle.position.set(caddyX, caddyY + 0.002 * S, 0.02 * S);
  animGroup.add(oilBottle);
  bottleGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.36, 0],
    [L.rBottle * 0.48, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const oilCork = makeMesh('mist_aroma_cork', corkGeo, matCork);
  oilCork.position.set(caddyX, caddyY + L.bottleH - 0.002 * S, 0.02 * S);
  animGroup.add(oilCork);
  corkGeo.dispose();

  // 9. Back-3/4 Detail: Rear Intake Louver, DC Power Port & Brass Hinge Knuckle
  const rearVentGeo = makeRecessedPanel(0.11 * S, 0.056 * S, 0.028 * S, 0.010 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('mist_rear_vent', rearVentGeo, matTrim));
  rearVent.position.set(0, L.vesselBotY + L.vesselH * 0.24, -(L.rBody * 0.95));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerJackGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.024 * S],
    [0.012 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  const powerJack = makeMesh('mist_dc_power_port', powerJackGeo, matMetal);
  powerJack.rotation.x = -Math.PI * 0.5;
  powerJack.position.set(0.068 * S, L.footH + L.plinthH * 0.52, -(L.rPlinth * 0.94));
  animGroup.add(powerJack);
  powerJackGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.5));
  const hingeBase = markNamedPart(makeMesh('mist_hinge_base', hingeBaseGeo, matMetal));
  hingeBase.position.set(0, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // 10. Hinged Diffuser Dome Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const hingeLeaf = makeMesh('mist_hinge_leaf', hingeLeafGeo, matMetal);
  hingeLeaf.position.set(0, 0.010 * S, 0.008 * S);
  lidOffset.add(hingeLeaf);
  hingeLeafGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rRim * 0.98, 0],
    [L.rRim * 0.99, 0.012 * S],
    [L.rInner + 0.004 * S, 0.012 * S],
    [L.rInner + 0.004 * S, 0],
    [0, 0]
  ], radialSeg);
  const gasketMesh = makeMesh('mist_lid_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, -0.004 * S, L.rRim);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.lidH * 0.84],
    [L.rInner * 0.36, L.lidH * 0.84],
    [L.rInner * 0.82, L.lidH * 0.45],
    [L.rInner + 0.006 * S, 0.006 * S],
    [L.rRim + 0.004 * S, 0.006 * S],
    [L.rRim * 0.99, L.lidH * 0.24],
    [L.rRim * 0.86, L.lidH * 0.62],
    [L.rRim * 0.56, L.lidH * 0.90],
    [L.rNozzle * 1.18, L.lidH],
    [0, L.lidH]
  ], radialSeg);
  const lidMesh = markNamedPart(makeMesh('mist_lid_dome', domeGeo, matCeramic));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  domeGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  const liftTab = makeMesh('mist_lid_lift_tab', liftTabGeo, matMetal);
  liftTab.position.set(0, 0.012 * S, L.rRim * 2.0 + 0.008 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 1.18, 0],
    [L.rNozzle * 1.12, L.nozzleH * 0.35],
    [L.rNozzle * 0.94, L.nozzleH],
    [L.rNozzle * 0.62, L.nozzleH],
    [L.rNozzle * 0.56, L.nozzleH * 0.25],
    [0, L.nozzleH * 0.25]
  ], lodSeg(20, 12));
  const nozzleMesh = markNamedPart(makeMesh('mist_nozzle_crown', nozzleGeo, matMetal));
  nozzleMesh.position.set(0, L.lidH - 0.006 * S, L.rRim);
  lidOffset.add(nozzleMesh);
  nozzleGeo.dispose();

  const ventThroatGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 0.52, 0],
    [L.rNozzle * 0.52, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  const ventThroat = makeMesh('mist_nozzle_throat', ventThroatGeo, matTrim);
  ventThroat.position.set(0, L.lidH + 0.004 * S, L.rRim);
  lidOffset.add(ventThroat);
  ventThroatGeo.dispose();

  // 11. Conditional Stylized Rising Mist Plume (Structure Knob)
  if (hasMistPlume) {
    const plumeBaseY = L.lidH + L.nozzleH * 0.72;
    const plumeStemGeo = makeTaperedTube([
      [0, plumeBaseY, L.rRim],
      [0.010 * S, plumeBaseY + 0.085 * S, L.rRim + 0.006 * S],
      [-0.014 * S, plumeBaseY + 0.175 * S, L.rRim - 0.008 * S],
      [0.016 * S, plumeBaseY + 0.265 * S, L.rRim + 0.004 * S]
    ], [L.rNozzle * 0.44, L.rNozzle * 0.68, L.rNozzle * 0.92, L.rNozzle * 0.55], lodSeg(16, 10), lodSeg(10, 8));
    const plumeStem = markNamedPart(makeMesh('mist_vapor_column', plumeStemGeo, matMist, false));
    plumeStem.userData.allowFloat = true;
    lidOffset.add(plumeStem);
    plumeStemGeo.dispose();

    const puffSpecs = [
      { id: 1, x: 0.008, y: 0.14, z: 0.005, r: 0.048, sx: 1.15, sy: 0.85, sz: 1.05, seed: 11 },
      { id: 2, x: -0.022, y: 0.21, z: -0.012, r: 0.062, sx: 1.25, sy: 0.82, sz: 1.12, seed: 23 },
      { id: 3, x: 0.024, y: 0.28, z: 0.014, r: 0.056, sx: 1.20, sy: 0.78, sz: 1.15, seed: 37 },
      { id: 4, x: -0.008, y: 0.34, z: 0.002, r: 0.036, sx: 1.10, sy: 0.90, sz: 1.10, seed: 53 }
    ];
    for (const pf of puffSpecs) {
      const puffGeo = makeSmoothBlob(pf.r * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 2.6,
        scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed
      });
      const puff = makeMesh(`mist_cloud_puff_${pf.id}`, puffGeo, matMist, false);
      puff.position.set(pf.x * S, plumeBaseY + pf.y * S, L.rRim + pf.z * S);
      puff.userData.allowFloat = true;
      lidOffset.add(puff);
      puffGeo.dispose();
    }
  }

  // 12. Sockets & Physical Hardware Collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.nozzleH, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider([plinthMesh, vesselMesh, lidMesh, oilBottle], {
    name: 'col_mist_maker_body',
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