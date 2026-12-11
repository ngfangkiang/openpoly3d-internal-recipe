// Asset: digital_speed_radar_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'digital_speed_radar_sign',
  name: 'Digital Speed Radar Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'emissive_glow'],
  sceneTags: ['traffic', 'sign', 'radar', 'digital', 'safety', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Soket bahagian atas untuk meletakkan sensor, antena pemancar atau aksesori tambahan.',
    power_input: 'Soket sambungan kabel utiliti kuasa luaran di bahagian bawah tiang.'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heavy_hazard',
      options: ['heavy_hazard', 'urban_clean', 'eco_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 2.00,
      max: 3.20,
      step: 0.10
    },
    hasSolarPanel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    radarSpeed: {
      type: 'select',
      group: 'state',
      default: 'speed_ok',
      options: ['speed_ok', 'speed_warn', 'slow_down']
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Hazard Radar',
      values: { colorway: 'heavy_hazard', accentColor: '', signHeight: 2.40, hasSolarPanel: true, radarSpeed: 'speed_ok', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Urban Speed Sign',
      values: { colorway: 'urban_clean', accentColor: '', signHeight: 2.00, hasSolarPanel: false, radarSpeed: 'speed_ok', nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Highway Warning Sign',
      values: { colorway: 'heavy_hazard', accentColor: '#FF3B6B', signHeight: 3.20, hasSolarPanel: true, radarSpeed: 'slow_down', nightMode: true, scale: 1.20 }
    },
    night_or_state: {
      label: 'Eco Solar Night Radar',
      values: { colorway: 'eco_green', accentColor: '#00E5FF', signHeight: 2.60, hasSolarPanel: true, radarSpeed: 'speed_warn', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Smart City Sign',
      values: { colorway: 'urban_clean', accentColor: '', signHeight: 2.80, hasSolarPanel: true, radarSpeed: 'speed_ok', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_cone_heavy',
    'roadblock_barrier_modular',
    'street_lantern_pole',
    'solar_power_substation'
  ],
  trademarkNotice: 'OpenPoly3D Standard - MIT License'
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  // 1. Parsing & Normalization
  const colorway = pick(options.colorway, ['heavy_hazard', 'urban_clean', 'eco_green'], 'heavy_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.00, 3.20, 2.40);
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const radarSpeed = pick(options.radarSpeed, ['speed_ok', 'speed_warn', 'slow_down'], 'speed_ok');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasSolarPanel, radarSpeed, nightMode, scale: scaleVal
  });

  // 2. Palettes & Master Branding Styles
  const PALETTES = {
    heavy_hazard: { body: '#E2C285', trim: '#2E333B', pole: '#3A414A', screen: '#1E222A', light: '#56A846' }, // Yellow safety / Dark trim
    urban_clean:  { body: '#EEF5FB', trim: '#7A828E', pole: '#525964', screen: '#13161B', light: '#00E5FF' }, // Modern white-aluminum / Cyan glow
    eco_green:    { body: '#2E6F40', trim: '#D4A24C', pole: '#3A414A', screen: '#1A1D24', light: '#FF3B6B' }  // Forest Green / Warm Amber / Magenta alert
  };
  const pal = PALETTES[colorway] || PALETTES.heavy_hazard;

  // Speed-based dynamic screen emissive colors
  const SPEED_LIGHTS = {
    speed_ok:   '#56A846', // Calm green
    speed_warn: '#FF9E2C', // Amber alert
    slow_down:  '#FF3B6B'  // Dangerous red/magenta
  };
  const currentSpeedColor = SPEED_LIGHTS[radarSpeed] || SPEED_LIGHTS.speed_ok;
  const emHex = resolveHex(accentColor, currentSpeedColor);

  const S = scaleVal;
  const concreteW = 0.50 * S;
  const concreteH = 0.16 * S;
  const concreteD = 0.50 * S;
  const poleW = 0.08 * S;
  const poleH = (signHeight - 0.70) * S; // Adjustable height pole
  const signW = 0.72 * S;
  const signH = 0.95 * S;
  const signD = 0.14 * S;
  const L = strictLayout({ S, concreteW, concreteH, concreteD, poleW, poleH, signW, signH, signD });

  // 3. Material Declarations
  const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
  const matBody = makeMat('mat_radar_body', 'primary_surface', { color: pal.body, roughness: 0.40, metalness: 0.05 });
  const matTrim = makeMat('mat_radar_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.15 });
  const matPole = makeMat('mat_radar_pole', 'metal_hardware', { color: pal.pole, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
  const matScreen = makeMat('mat_radar_screen', 'glass_clear', { color: pal.screen, roughness: 0.08, metalness: 0.20 });
  const matSolar = makeMat('mat_radar_solar', 'primary_surface', { color: '#1B2432', roughness: 0.18, metalness: 0.45 });
  const matLight = makeMat('mat_radar_light', 'emissive_core', {
    color: emHex, roughness: 0.10, metalness: 0.10,
    emissive: emHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
    dayEmissive: emHex, dayEmissiveIntensity: 0.40,
    nightEmissive: emHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heavy_hazard;
    const lColor = SPEED_LIGHTS[applied.radarSpeed] || SPEED_LIGHTS.speed_ok;
    const lHex = rHex(applied.accentColor, lColor);

    if (matByName.mat_radar_body) matByName.mat_radar_body.color.set(p.body);
    if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
    if (matByName.mat_radar_pole) matByName.mat_radar_pole.color.set(p.pole);
    if (matByName.mat_radar_screen) matByName.mat_radar_screen.color.set(p.screen);
    if (matByName.mat_radar_light) {
      matByName.mat_radar_light.color.set(lHex);
      setDayEmissive(matByName.mat_radar_light, lHex, 0.40);
      setNightEmissive(matByName.mat_radar_light, lHex, 1.60);
    }
  });

  // 4. Mesh Construction (Symmetric Ground Alignment)
  // Base 1: Concrete Block Plinth (Prevents ground clipping)
  const concreteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.concreteW, L.concreteH, L.concreteD, 0.024 * S, 1, 3.2));
  const concreteMesh = markNamedPart(makeMesh('radar_concrete_base', concreteGeo, matConcrete));
  concreteMesh.position.set(0, L.concreteH * 0.5, 0);
  animGroup.add(concreteMesh);
  concreteGeo.dispose();

  // Base 2: Robust Steel Pole
  const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW, L.poleH, L.poleW, 0.012 * S, 1, 3.0));
  const poleMesh = markNamedPart(makeMesh('radar_support_pole', poleGeo, matPole));
  poleMesh.position.set(0, L.concreteH + L.poleH * 0.5, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Base 3: Main Sign Board Frame (Apple Minimal SaaS styled, beveled outer frame)
  const signY = L.concreteH + L.poleH + L.signH * 0.45; // Securely attached overlapping pole
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.038 * S, 1, 3.5));
  const boardMesh = markNamedPart(makeMesh('radar_sign_board', boardGeo, matBody));
  boardMesh.position.set(0, signY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Front Sub-screen housing (Recessed area inside board)
  const screenGeo = makeRecessedPanel(L.signW * 0.88, L.signH * 0.88, L.signD, 0.022 * S, L.signH * 0.78, 0.012 * S, { upAxis: '+z' });
  const screenMesh = markNamedPart(makeMesh('radar_front_screen', screenGeo, matScreen));
  screenMesh.position.set(0, signY, L.signD * 0.05); // Embedded inside the main board slightly protruding front
  animGroup.add(screenMesh);
  screenGeo.dispose();

  // 5. LED Segment Geometry & Dynamic Decals
  // Emissive speed indicator digital nodes
  const textLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.28 * S, 0.015 * S, 0.008 * S, 1, 3.0));
  const textRightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.28 * S, 0.015 * S, 0.008 * S, 1, 3.0));

  // Visual digit segmented arrangement (creates clean 3D feel for segment values)
  const ledLeft = makeMesh('radar_led_left_digit', textLeftGeo, matLight, false);
  ledLeft.position.set(-0.08 * S, signY, L.signD * 0.48);
  animGroup.add(ledLeft);

  const ledRight = makeMesh('radar_led_right_digit', textRightGeo, matLight, false);
  ledRight.position.set(0.08 * S, signY, L.signD * 0.48);
  animGroup.add(ledRight);
  textLeftGeo.dispose(); textRightGeo.dispose();

  // Safety Warning Stencil Graphics (YOUR SPEED, SLOW DOWN, KM/H)
  const matUpperSignDecal = makeCanvasDecal('mat_radar_upper_sign_decal', (ctx, w, h) => {
    ctx.fillStyle = pal.screen;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('YOUR SPEED', w * 0.5, h * 0.5, w - 16);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.10 });

  mountSurfaceDecal('radar_upper_text_decal', boardMesh, matUpperSignDecal, [L.signW * 0.78, 0.15 * S], {
    face: '+z',
    offsetUV: [0, L.signH * 0.32],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matLowerSignDecal = makeCanvasDecal('mat_radar_lower_sign_decal', (ctx, w, h) => {
    ctx.fillStyle = pal.screen;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Choose text based on current state knob
    const speedText = radarSpeed === 'slow_down' ? 'SLOW DOWN' : 'KM / H';
    ctx.fillText(speedText, w * 0.5, h * 0.5, w - 16);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.10 });

  mountSurfaceDecal('radar_lower_text_decal', boardMesh, matLowerSignDecal, [L.signW * 0.78, 0.15 * S], {
    face: '+z',
    offsetUV: [0, -L.signH * 0.32],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Solar Panel Structure (Mandatory Structural Knob Extension)
  if (hasSolarPanel) {
    const solarW = 0.56 * S;
    const solarH = 0.03 * S;
    const solarD = 0.36 * S;

    const solarGroup = makeOffsetGroup(animGroup, 'solar_panel_assembly', {
      pos: [0, signY + L.signH * 0.5 + 0.08 * S, -0.05 * S],
      rot: [-0.35, 0, 0] // Tilted up to capture sunlight
    });

    const solarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, solarH, solarD, 0.008 * S, 1, 3.0));
    const solarBase = makeMesh('radar_solar_frame', solarBaseGeo, matTrim);
    solarGroup.add(solarBase);
    solarBaseGeo.dispose();

    const solarCellGeo = makeRoundedBox(solarW * 0.92, solarH * 0.5, solarD * 0.92, 0.004 * S, 1, 3.0);
    const solarCells = makeMesh('radar_solar_cells', solarCellGeo, matSolar);
    solarCells.position.set(0, solarH * 0.35, 0);
    solarGroup.add(solarCells);
    solarCellGeo.dispose();

    // Connect solar pylon support strut to the main board
    const solarStrutGeo = makeRoundedBox(0.04 * S, 0.12 * S, 0.04 * S, 0.006 * S, 1, 3.0);
    const solarStrut = makeMesh('radar_solar_strut', solarStrutGeo, matPole);
    solarStrut.position.set(0, signY + L.signH * 0.48, -0.08 * S);
    animGroup.add(solarStrut);
    solarStrutGeo.dispose();
  }

  // 7. Ambient Spotlight Sensor (Detail / Tertiary modeling)
  const sensorGeo = new THREE.CylinderGeometry(0.02 * S, 0.02 * S, 0.06 * S, 8);
  const sensor = makeMesh('radar_ambient_sensor', sensorGeo, matTrim);
  sensor.rotation.x = Math.PI / 2;
  sensor.position.set(L.signW * 0.36, signY + L.signH * 0.42, 0);
  animGroup.add(sensor);
  sensorGeo.dispose();

  // 8. Sockets & Analytical Colliders Setup
  addSocket('top_stack', boardMesh, [0, L.signH * 0.5 + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addSocket('power_input', poleMesh, [0, -L.poleH * 0.42, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  // Base support solid pillar collider
  addAutoCollider(animGroup, {
    name: 'col_radar_pole',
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