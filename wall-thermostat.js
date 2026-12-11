// Asset: wall_thermostat | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted smart/retro thermostat with recessed backlit LCD, knurled rotary dial, tactile mode lever, and optional conduit kit.
// Rig: hinge_mechanism (lever_pivot + dial_pivot, zeroed rest pose) | Align: wall-back

export const meta = {
  id: 'wall_thermostat',
  name: 'Wall Thermostat',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_dial', 'toggle_switch', 'night_backlit', 'customizable_colorway'],
  sceneTags: ['thermostat', 'hvac', 'wall', 'retro_tech', 'dial', 'gauge', 'smart_home', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear flush wall-mounting anchor facing into the supporting wall surface',
    vfx_status: 'Front status LED indicator anchor for active heating or cooling signifiers',
    port_a: 'Bottom low-voltage wiring and conduit port for wall pipe routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'smart_ivory',
      options: ['smart_ivory', 'retro_brass', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.22,
      max: 0.34,
      step: 0.02
    },
    hasConduitKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    targetTempRatio: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Smart Ivory Thermostat',
      values: { colorway: 'smart_ivory', accentColor: '', bodyWidth: 0.26, hasConduitKit: true, targetTempRatio: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Unit',
      values: { colorway: 'smart_ivory', accentColor: '', bodyWidth: 0.22, hasConduitKit: false, targetTempRatio: 0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brass HVAC Controller',
      values: { colorway: 'retro_brass', accentColor: '', bodyWidth: 0.34, hasConduitKit: true, targetTempRatio: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Backlit Slate',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bodyWidth: 0.28, hasConduitKit: true, targetTempRatio: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Retro Dial Console',
      values: { colorway: 'retro_brass', accentColor: '#FF9E2C', bodyWidth: 0.30, hasConduitKit: false, targetTempRatio: 0.9, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_breaker_box',
    'retro_light_switch_panel',
    'wall_mounted_intercom',
    'industrial_air_vent_grille'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['smart_ivory', 'retro_brass', 'industrial_slate'], 'smart_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.22, 0.34, 0.26);
  const hasConduitKit = options.hasConduitKit !== undefined ? Boolean(options.hasConduitKit) : true;
  const targetTempRatio = clamp(options.targetTempRatio, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasConduitKit, targetTempRatio, nightMode, scale: scaleVal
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
    smart_ivory:      { body: '#E8E3D9', back: '#4B525C', metal: '#B8C4D0', dark: '#363C45', grip: '#2B3038', accent: '#00E5FF', screenBg: '#12242E', screenText: '#7CF2FF' },
    retro_brass:      { body: '#D9C8A9', back: '#544334', metal: '#D4A24C', dark: '#3E332B', grip: '#2E2620', accent: '#FF9E2C', screenBg: '#1F1B14', screenText: '#FFD17A' },
    industrial_slate: { body: '#525964', back: '#2F343C', metal: '#9AA6B4', dark: '#272C33', grip: '#1E2228', accent: '#3FB950', screenBg: '#10211A', screenText: '#79F29B' }
  };
  const pal = PALETTES[colorway] || PALETTES.smart_ivory;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.27 * S;
  const bodyD = 0.056 * S;
  const plateW = bodyW * 0.86;
  const plateH = bodyH * 0.86;
  const plateD = 0.014 * S;
  const housingFrontZ = plateD + bodyD;
  const dispW = bodyW * 0.78;
  const dispH = 0.074 * S;
  const dispD = 0.022 * S;
  const dispRecess = 0.006 * S;
  const dispY = bodyH * 0.24;
  const rDial = 0.048 * S;
  const dialX = -bodyW * 0.14;
  const dialY = -bodyH * 0.17;
  const dialAngleRad = (0.5 - targetTempRatio) * 2.1;
  const leverX = bodyW * 0.27;
  const leverY = -bodyH * 0.17;
  const leverAngleRad = (0.5 - targetTempRatio) * 0.92;
  const rScrew = 0.0055 * S;
  const rLed = 0.0058 * S;
  const rConduit = 0.012 * S;
  const conduitLen = 0.14 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateW, plateH, plateD, housingFrontZ,
    dispW, dispH, dispD, dispRecess, dispY,
    rDial, dialX, dialY, dialAngleRad,
    leverX, leverY, leverAngleRad,
    rScrew, rLed, rConduit, conduitLen, smoothness
  });

  const matBody = makeMat('mat_thermo_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBack = makeMat('mat_thermo_backplate', 'secondary_trim', {
    color: pal.back, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_thermo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_thermo_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGrip = makeMat('mat_thermo_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_thermo_copper', 'metal_hardware', {
    color: '#C87A4B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_thermo_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_thermo_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const tempVal = (16 + targetTempRatio * 14).toFixed(1);
  const modeLabel = targetTempRatio > 0.62 ? 'HEAT' : (targetTempRatio < 0.38 ? 'COOL' : 'AUTO');

  const matScreenDecal = makeCanvasDecal('mat_thermo_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.screenText;
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${tempVal}C`, 32, h * 0.52, w * 0.56);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(w * 0.65, 28, w * 0.27, 46);
    ctx2d.fillStyle = '#0D1418';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(modeLabel, w * 0.785, 53, w * 0.24);
    ctx2d.fillStyle = pal.screenText;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('RH 48%', w * 0.785, h * 0.62, w * 0.25);
    ctx2d.fillStyle = 'rgba(255,255,255,0.22)';
    ctx2d.fillRect(w * 0.65, h * 0.76, w * 0.27, 14);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(w * 0.65, h * 0.76, w * 0.27 * Math.max(0.12, targetTempRatio), 14);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.72 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_thermo_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 12; i++) {
      const ang = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
      const inner = i % 3 === 0 ? r * 0.72 : r * 0.82;
      ctx2d.strokeStyle = i < 4 ? '#4FC3F7' : (i > 8 ? '#FF8A65' : '#E8E3D9');
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.94), cy + Math.sin(ang) * (r * 0.94));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8E3D9';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SET', cx, cy + 4, w * 0.45);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.14, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.smart_ivory;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_thermo_body) matByName.mat_thermo_body.color.set(p.body);
    if (matByName.mat_thermo_backplate) matByName.mat_thermo_backplate.color.set(p.back);
    if (matByName.mat_thermo_metal) matByName.mat_thermo_metal.color.set(p.metal);
    if (matByName.mat_thermo_dark) matByName.mat_thermo_dark.color.set(p.dark);
    if (matByName.mat_thermo_grip) matByName.mat_thermo_grip.color.set(p.grip);
    if (matByName.mat_thermo_glow) {
      matByName.mat_thermo_glow.color.set(aHex);
      setDayEmissive(matByName.mat_thermo_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_thermo_glow, aHex, 1.35);
    }
    if (matByName.mat_thermo_screen_decal) {
      setDayEmissive(matByName.mat_thermo_screen_decal, aHex, 0.14);
      setNightEmissive(matByName.mat_thermo_screen_decal, aHex, 0.72);
    }
  });

  // 1. Rear Wall-Mounting Plate & Back-3/4 Industrial Details (flush at z = 0)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, { segments: 2, smoothness: L.smoothness }));
  const plateMesh = markNamedPart(makeMesh('thermostat_wall_plate', plateGeo, matBack));
  plateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tab = makeMesh(`wall_mount_tab_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, tabGeo, matDark);
      tab.position.set(sx * (L.plateW * 0.46), sy * (L.plateH * 0.44), 0.004 * S);
      animGroup.add(tab);

      const screw = makeMesh(`wall_mount_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.plateW * 0.46), sy * (L.plateH * 0.44), 0.009 * S);
      animGroup.add(screw);
    }
  }
  tabGeo.dispose();
  screwGeo.dispose();

  // Rear terminal strip along upper-back overhang (visible in back_34, stays strictly at z >= 0.002 * S)
  const termBlockGeo = makeRoundedBox(L.plateW * 0.48, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const termBlock = makeMesh('back_terminal_block', termBlockGeo, matGrip);
  termBlock.position.set(0, L.plateH * 0.5 + 0.002 * S, L.plateD * 0.65);
  animGroup.add(termBlock);
  termBlockGeo.dispose();

  const postGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.008 * S, 8);
  for (const [ti, tx] of [[-0.032, -0.032], [0, 0], [0.032, 0.032]].entries()) {
    const post = makeMesh(`back_terminal_post_${ti + 1}`, postGeo, matCopper);
    post.rotation.x = Math.PI * 0.5;
    post.position.set(tx[0] * S, L.plateH * 0.5 + 0.002 * S, L.plateD * 0.30);
    animGroup.add(post);
  }
  postGeo.dispose();

  // 2. Main Sculpted Thermostat Housing
  const housingDepthFull = L.bodyD + 0.006 * S;
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, housingDepthFull, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const housingMesh = markNamedPart(makeMesh('thermostat_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0, L.housingFrontZ - housingDepthFull * 0.5);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Top & Bottom Thermal Airflow Louver Slats (top_down & bottom detail)
  const slatGeo = makeRoundedBox(L.bodyW * 0.14, 0.005 * S, L.bodyD * 0.46, 0.0018 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const xPos = (-0.27 + i * 0.18) * L.bodyW;
    const topSlat = makeMesh(`vent_slat_top_${i + 1}`, slatGeo, matDark);
    topSlat.position.set(xPos, L.bodyH * 0.5 + 0.001 * S, L.plateD + L.bodyD * 0.48);
    animGroup.add(topSlat);

    const botSlat = makeMesh(`vent_slat_bot_${i + 1}`, slatGeo, matDark);
    botSlat.position.set(xPos, -L.bodyH * 0.5 - 0.001 * S, L.plateD + L.bodyD * 0.48);
    animGroup.add(botSlat);
  }
  slatGeo.dispose();

  // Side Ambient Temperature Sensor Cage (right flank asymmetry)
  const sensorCageGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const sensorCage = markNamedPart(makeMesh('ambient_sensor_cage', sensorCageGeo, matMetal));
  sensorCage.rotation.z = -Math.PI * 0.5;
  sensorCage.position.set(L.bodyW * 0.5 - 0.006 * S, L.bodyH * 0.12, L.plateD + L.bodyD * 0.5);
  animGroup.add(sensorCage);
  sensorCageGeo.dispose();

  const sensorBulb = makeMesh('ambient_sensor_bulb', new THREE.SphereGeometry(0.0065 * S, 10, 8), matCopper);
  sensorBulb.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyH * 0.12, L.plateD + L.bodyD * 0.5);
  animGroup.add(sensorBulb);

  // 3. Upper Recessed Backlit Display Bay + Glass Lens + 512px Screen Decal
  const dispBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dispW, L.dispH, L.dispD, 0.009 * S, L.dispRecess, 0.003 * S, { upAxis: '+z' }
  ));
  const dispBezel = markNamedPart(makeMesh('display_recess_bezel', dispBezelGeo, matDark));
  dispBezel.position.set(0, L.dispY, L.housingFrontZ + 0.002 * S);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('thermostat_screen_decal', dispBezel, matScreenDecal, [L.dispW - 0.022 * S, L.dispH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.dispRecess,
    surfaceOffset: 0.0015 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dispW - 0.019 * S, L.dispH - 0.019 * S, 0.0025 * S, 0.001 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('display_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.dispY, L.housingFrontZ + 0.011 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Hero Rotary Temperature Dial Assembly (dial_pivot -> dial_set_offset)
  const haloRing = markNamedPart(makeMesh('dial_glow_ring', new THREE.TorusGeometry(L.rDial * 1.03, 0.0032 * S, 8, 28), matGlow, false));
  haloRing.position.set(L.dialX, L.dialY, L.housingFrontZ + 0.0025 * S);
  animGroup.add(haloRing);

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.dialX, L.dialY, L.housingFrontZ], {
    role: 'dial_rotary',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: targetTempRatio
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_set_offset', { rot: [0, 0, L.dialAngleRad] });

  const dialCoreGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rDial * 0.94, -0.008 * S], [L.rDial * 0.96, 0.006 * S],
    [L.rDial * 0.92, 0.024 * S], [L.rDial * 0.84, 0.028 * S], [0, 0.028 * S]
  ], 24);
  const dialCoreMesh = markNamedPart(makeMesh('dial_body_core', dialCoreGeo, matDark));
  dialCoreMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(dialCoreMesh);
  dialCoreGeo.dispose();

  const knurlPts = makeCogPoints(28, L.rDial, L.rDial * 0.94, 0.46);
  const knurlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knurlPts, 0.016 * S, 0.002 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const knurlMesh = markNamedPart(makeMesh('dial_knurl_ring', knurlGeo, matMetal));
  knurlMesh.position.set(0, 0, 0.014 * S);
  dialOffset.add(knurlMesh);
  knurlGeo.dispose();

  const dialCapGeo = makeLatheProfile([
    [0, 0.024 * S], [L.rDial * 0.80, 0.024 * S], [L.rDial * 0.78, 0.029 * S], [0, 0.029 * S]
  ], 24);
  const dialCapMesh = makeMesh('dial_face_cap', dialCapGeo, matMetal);
  dialCapMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(dialCapMesh);
  dialCapGeo.dispose();

  mountSurfaceDecal('dial_scale_decal', dialCapMesh, matDialDecal, [L.rDial * 1.40, L.rDial * 1.40], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: dialOffset
  });

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.018 * S, 0.005 * S, 0.0015 * S, 1, 2.5));
  const pointerMesh = makeMesh('dial_pointer_notch', pointerGeo, matGlow, false);
  pointerMesh.position.set(0, L.rDial * 0.62, 0.031 * S);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  // 5. Right-Side Tactile Mode Toggle Lever (hinge_mechanism baseline: lever_pivot -> lever_toggle_offset)
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const leverPlate = markNamedPart(makeMesh('mode_lever_plate', leverPlateGeo, matDark));
  leverPlate.position.set(L.leverX, L.leverY, L.housingFrontZ + 0.003 * S);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.housingFrontZ + 0.008 * S], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: targetTempRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [L.leverAngleRad, 0, 0] });

  const stalkGeo = makeTaperedTube([[0, 0, -0.006 * S], [0, 0, 0.025 * S]], [0.0052 * S, 0.0038 * S], 6, 10);
  const stalkMesh = markNamedPart(makeMesh('mode_lever_stalk', stalkGeo, matMetal));
  leverOffset.add(stalkMesh);
  stalkGeo.dispose();

  const leverTip = makeMesh('mode_lever_tip', new THREE.SphereGeometry(0.0082 * S, 10, 8), matGlow, false);
  leverTip.position.set(0, 0, 0.027 * S);
  leverOffset.add(leverTip);

  // Status LEDs & Tactile Micro-Buttons
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledBezelGeo = new THREE.TorusGeometry(L.rLed * 1.15, 0.0018 * S, 6, 14);
  for (const [idx, dx] of [-0.012, 0.012].entries()) {
    const led = makeMesh(`status_led_${idx + 1}`, ledGeo, idx === 0 ? matGlow : matCopper, false);
    led.position.set(L.leverX + dx * S, L.leverY + 0.048 * S, L.housingFrontZ + 0.003 * S);
    animGroup.add(led);

    const bezel = makeMesh(`status_led_bezel_${idx + 1}`, ledBezelGeo, matMetal);
    bezel.position.set(L.leverX + dx * S, L.leverY + 0.048 * S, L.housingFrontZ + 0.002 * S);
    animGroup.add(bezel);
  }
  ledGeo.dispose();
  ledBezelGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (const [bIdx, bx] of [-0.012, 0.012].entries()) {
    const btn = makeMesh(`micro_button_${bIdx + 1}`, btnGeo, matMetal);
    btn.position.set(L.leverX + bx * S, L.leverY - 0.048 * S, L.housingFrontZ + 0.003 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 6. Optional Lower Steel Conduit & Sensor Junction Kit (structure knob)
  if (hasConduitKit) {
    const pipeZ = L.plateD + L.bodyD * 0.42;
    const flangeGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rConduit * 1.65, -0.008 * S], [L.rConduit * 1.65, 0.008 * S],
      [L.rConduit * 1.35, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const flange = markNamedPart(makeMesh('conduit_top_flange', flangeGeo, matMetal));
    flange.rotation.x = Math.PI;
    flange.position.set(0, -L.bodyH * 0.5 + 0.006 * S, pipeZ);
    animGroup.add(flange);
    flangeGeo.dispose();

    const pipeGeo = makeTaperedTube([
      [0, -L.bodyH * 0.5 + 0.010 * S, pipeZ],
      [0, -L.bodyH * 0.5 - L.conduitLen, pipeZ]
    ], [L.rConduit, L.rConduit], 8, 12);
    const pipeMesh = markNamedPart(makeMesh('conduit_steel_pipe', pipeGeo, matMetal));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rConduit * 3.4, 0.014 * S, pipeZ + L.rConduit * 1.15, 0.003 * S, 1, 2.4));
    for (const [ci, cyFrac] of [0.35, 0.78].entries()) {
      const clampMesh = makeMesh(`conduit_wall_clamp_${ci + 1}`, clampGeo, matDark);
      clampMesh.position.set(0, -L.bodyH * 0.5 - L.conduitLen * cyFrac, (pipeZ + L.rConduit * 1.15) * 0.5);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matDark));
    jBox.position.set(0, -L.bodyH * 0.5 - L.conduitLen - 0.020 * S, 0.022 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const jCapGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const jCap = makeMesh('conduit_junction_cover', jCapGeo, matMetal);
    jCap.position.set(0, -L.bodyH * 0.5 - L.conduitLen - 0.020 * S, 0.045 * S);
    animGroup.add(jCap);
    jCapGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('vfx_status', animGroup, [L.leverX, L.leverY + 0.048 * S, L.housingFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('port_a', animGroup, [0, -L.bodyH * 0.5 - (hasConduitKit ? L.conduitLen + 0.048 * S : 0), L.plateD + L.bodyD * 0.42], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermostat_body',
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