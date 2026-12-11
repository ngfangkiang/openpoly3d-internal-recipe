// Asset: giant_red_button | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-kinematic interactive giant button with prismatic plunger, hinged safety hood & tactile console.
// Built strictly with OpenPoly3D V1.0 kernel operators.

export const meta = {
  id: 'giant_red_button',
  name: 'Giant Red Button',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressable_trigger', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['button', 'trigger', 'switch', 'hazard', 'arcade', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the giant button dome for weighted crates, icons, or trigger props',
    interior_socket: 'Center of the recessed bezel well for glowing activation VFX or status rings',
    slot_1: 'Front console diagnostic badge or mini indicator attachment point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'arcade_cyan', 'lab_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buttonDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.14,
      step: 0.04
    },
    hasSafetyGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressDepth: {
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
      label: 'Hazard Launch Button',
      values: { colorway: 'hazard_red', accentColor: '', buttonDiameter: 0.86, hasSafetyGuard: true, pressDepth: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unshielded Switch',
      values: { colorway: 'lab_amber', accentColor: '', buttonDiameter: 0.66, hasSafetyGuard: false, pressDepth: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Activated Detonator',
      values: { colorway: 'hazard_red', accentColor: '', buttonDiameter: 1.10, hasSafetyGuard: true, pressDepth: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arcade Trigger',
      values: { colorway: 'arcade_cyan', accentColor: '#00E5FF', buttonDiameter: 0.90, hasSafetyGuard: true, pressDepth: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Arena Buzzer',
      values: { colorway: 'arcade_cyan', accentColor: '#FF9E2C', buttonDiameter: 1.02, hasSafetyGuard: false, pressDepth: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'industrial_pull_lever',
    'hazard_beacon_post',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'arcade_cyan', 'lab_amber'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buttonDiameter = clamp(options.buttonDiameter, 0.62, 1.14, 0.86);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const pressDepth = clamp(options.pressDepth, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, buttonDiameter, hasSafetyGuard, pressDepth, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_red:  { housing: '#3A414A', plinth: '#2A2F37', trim: '#E8B931', metal: '#B8C4D0', dome: '#D92B3A', glow: '#FF3B4E', label: 'PUSH' },
    arcade_cyan: { housing: '#2E3648', plinth: '#1E2430', trim: '#FF9E2C', metal: '#C4D0DC', dome: '#1FA2D6', glow: '#00E5FF', label: 'START' },
    lab_amber:   { housing: '#D8D4C8', plinth: '#464E59', trim: '#D4A24C', metal: '#8E9AA8', dome: '#E8831E', glow: '#FF9E2C', label: 'ACTIVATE' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rButton = (buttonDiameter * 0.5) * S;
  const rBezel = rButton + 0.075 * S;
  const baseW = rBezel * 2 + 0.30 * S;
  const baseD = baseW;
  const footH = 0.044 * S;
  const skirtH = 0.105 * S;
  const deckH = 0.18 * S;
  const plinthTopY = footH + skirtH + deckH;
  const bezelH = 0.078 * S;
  const domeH = 0.165 * S;
  const pressTravel = 0.072 * S;
  const plungerRestY = plinthTopY + bezelH * 0.56;
  const hingeZ = -baseD * 0.5 + 0.045 * S;
  const guardHalfW = rBezel + 0.025 * S;
  const guardLen = baseD - 0.10 * S;
  const guardH = bezelH + domeH + 0.045 * S;
  const guardOpenRatio = pressDepth > 0.05 ? 0.88 : 0.62;
  const L = strictLayout({
    S, rButton, rBezel, baseW, baseD, footH, skirtH, deckH, plinthTopY,
    bezelH, domeH, pressTravel, plungerRestY, hingeZ,
    guardHalfW, guardLen, guardH, guardOpenRatio
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matPlinth = makeMat('mat_button_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matHousing = makeMat('mat_button_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.58, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_button_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08
  });
  const matMetal = makeMat('mat_button_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const domeDayEmissive = pressDepth > 0.05 ? 0.24 : 0.08;
  const domeNightEmissive = pressDepth > 0.05 ? 0.58 : 0.36;
  const matDome = makeMat('mat_button_dome', 'primary_surface', {
    color: pal.dome, roughness: 0.16, metalness: 0.08,
    clearcoat: 0.55, clearcoatRoughness: 0.12,
    emissive: pal.dome, emissiveIntensity: nightMode ? domeNightEmissive : domeDayEmissive,
    dayEmissive: pal.dome, dayEmissiveIntensity: domeDayEmissive,
    nightEmissive: pal.dome, nightEmissiveIntensity: domeNightEmissive
  });
  const glowDayEmissive = pressDepth > 0.05 ? 0.85 : 0.32;
  const glowNightEmissive = pressDepth > 0.05 ? 1.65 : 1.25;
  const matGlow = makeMat('mat_button_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? glowNightEmissive : glowDayEmissive,
    dayEmissive: glowHex, dayEmissiveIntensity: glowDayEmissive,
    nightEmissive: glowHex, nightEmissiveIntensity: glowNightEmissive,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_button_guard_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const pressed = Number(applied.pressDepth || 0) > 0.05;
    if (matByName.mat_button_plinth) matByName.mat_button_plinth.color.set(p.plinth);
    if (matByName.mat_button_housing) matByName.mat_button_housing.color.set(p.housing);
    if (matByName.mat_button_trim) matByName.mat_button_trim.color.set(p.trim);
    if (matByName.mat_button_metal) matByName.mat_button_metal.color.set(p.metal);
    if (matByName.mat_button_dome) {
      matByName.mat_button_dome.color.set(p.dome);
      setDayEmissive(matByName.mat_button_dome, p.dome, pressed ? 0.24 : 0.08);
      setNightEmissive(matByName.mat_button_dome, p.dome, pressed ? 0.58 : 0.36);
    }
    if (matByName.mat_button_glow) {
      matByName.mat_button_glow.color.set(gHex);
      setDayEmissive(matByName.mat_button_glow, gHex, pressed ? 0.85 : 0.32);
      setNightEmissive(matByName.mat_button_glow, gHex, pressed ? 1.65 : 1.25);
    }
  });

  // 1. Heavy Rubber Feet & Tapered Plinth Skirt
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.012 * S, 0.18 * S, 0.018 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`button_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
      foot.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.05 * S, L.skirtH + 0.012 * S, L.baseD + 0.05 * S, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom'
  }));
  const skirtMesh = markNamedPart(makeMesh('button_plinth_skirt', skirtGeo, matPlinth));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Recessed Main Housing Deck
  const deckGeo = makeRecessedPanel(L.baseW, L.deckH, L.baseD, 0.075 * S, 0.042 * S, 0.020 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('button_housing_deck', deckGeo, matHousing));
  deckMesh.position.set(0, L.footH + L.skirtH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 3. Machined Brushed-Steel Circular Bezel Collar & 8 Radial Hex Bolts
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rBezel + 0.022 * S, -0.025 * S],
    [L.rBezel + 0.022 * S, 0.022 * S],
    [L.rBezel, 0.044 * S],
    [L.rBezel - 0.016 * S, L.bezelH],
    [L.rButton + 0.016 * S, L.bezelH],
    [L.rButton + 0.010 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(32, 20)));
  const bezelMesh = markNamedPart(makeMesh('button_bezel_collar', bezelGeo, matMetal));
  bezelMesh.position.set(0, L.plinthTopY - 0.018 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const rBolt = 0.018 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.06, 0.022 * S, 6);
  const boltOrbit = L.rBezel + 0.002 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`bezel_hex_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * boltOrbit, L.plinthTopY + 0.014 * S, Math.sin(ang) * boltOrbit);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4. Prismatic Button Plunger Rig & Hero Glossy Dome
  const plungerPivot = markNamedPart(mountPivotAtLocal('button_plunger_pivot', animGroup, [0, L.plungerRestY, 0], {
    role: 'button_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressDepth
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressDepth * L.pressTravel, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -0.09 * S],
    [L.rButton * 0.94, -0.09 * S],
    [L.rButton * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(24, 16));
  const stemMesh = makeMesh('button_plunger_stem', stemGeo, matPlinth);
  plungerOffset.add(stemMesh);
  stemGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rButton * 0.985, 0.012 * S, 8, lodSeg(32, 20));
  const ledRing = markNamedPart(makeMesh('button_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, 0.014 * S, 0);
  plungerOffset.add(ledRing);
  ledRingGeo.dispose();

  const domeProfile = [[0, 0]];
  const rCap = L.rButton * 0.97;
  domeProfile.push([rCap * 0.96, 0]);
  domeProfile.push([rCap, 0.020 * S]);
  const domeSteps = 8;
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * (Math.PI * 0.46);
    const rr = rCap * Math.cos(ang);
    const yy = 0.020 * S + (L.domeH - 0.024 * S) * Math.pow(Math.sin(ang), 0.78);
    domeProfile.push([rr, yy]);
  }
  domeProfile.push([0, L.domeH]);
  const domeGeo = makeLatheProfile(domeProfile, lodSeg(36, 22));
  const domeMesh = markNamedPart(makeMesh('button_hero_dome', domeGeo, matDome));
  plungerOffset.add(domeMesh);
  domeGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_button_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 250, 240, 0.88)';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, cx, cy + 4, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.04 });
  const decalDiam = L.rButton * 0.82;
  mountSurfaceDecal('button_top_decal', domeMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: plungerOffset
  });

  // 5. Front Console Hazard Fascia, Warning Decal & 3 Status LEDs
  const fasciaW = L.baseW * 0.64;
  const fasciaH = L.deckH * 0.62;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.032 * S, 0.008 * S, 1, 2.8));
  const fasciaMesh = markNamedPart(makeMesh('button_front_fascia', fasciaGeo, matPlinth));
  fasciaMesh.position.set(0, L.footH + L.skirtH + L.deckH * 0.48, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_button_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B931';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.45, h);
      ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(16, h * 0.20, w - 32, h * 0.60);
    ctx2d.strokeStyle = '#E8B931';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, h * 0.20, w - 32, h * 0.60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS TO TRIGGER', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.40, metalness: 0.06 });
  mountSurfaceDecal('button_front_hazard_sign', fasciaMesh, matHazardDecal, [fasciaW * 0.88, fasciaH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.016 * S, 10);
  const rLed = 0.013 * S;
  const ledPipGeo = new THREE.SphereGeometry(rLed, 10, 8);
  for (const [idx, lx] of [[1, -0.095 * S], [2, 0], [3, 0.095 * S]]) {
    const lBez = makeMesh(`status_led_bezel_${idx}`, ledBezelGeo, matMetal);
    lBez.position.set(lx, L.plinthTopY + 0.004 * S, L.baseD * 0.5 - 0.048 * S);
    animGroup.add(lBez);
    const lPip = makeMesh(`status_led_pip_${idx}`, ledPipGeo, matGlow, false);
    lPip.position.set(lx, L.plinthTopY + 0.012 * S, L.baseD * 0.5 - 0.048 * S);
    animGroup.add(lPip);
  }
  ledBezelGeo.dispose();
  ledPipGeo.dispose();

  // 6. Asymmetric Front-Corner Hardware: Key-Override Switch (+X) & Pressure Gauge (-X)
  const cornerX = L.rBezel + 0.088 * S;
  const cornerZ = L.baseD * 0.5 - 0.088 * S;
  const keyBaseGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const keyBase = markNamedPart(makeMesh('override_key_cylinder', keyBaseGeo, matMetal));
  keyBase.position.set(cornerX, L.plinthTopY - 0.006 * S, cornerZ);
  animGroup.add(keyBase);
  keyBaseGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.038 * S, 0.046 * S, 0.004 * S, 1, 2.5));
  const keyBow = makeMesh('override_key_tab', keyBowGeo, matTrim);
  keyBow.position.set(cornerX, L.plinthTopY + 0.040 * S, cornerZ);
  keyBow.rotation.y = 0.42;
  animGroup.add(keyBow);
  keyBowGeo.dispose();

  const rGauge = 0.042 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.024 * S], [rGauge * 0.84, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const gaugeMesh = markNamedPart(makeMesh('corner_pressure_gauge', gaugeGeo, matMetal));
  gaugeMesh.position.set(-cornerX, L.plinthTopY - 0.006 * S, cornerZ);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_button_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F5F0E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D92B3A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.26, cy - h * 0.14);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('corner_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.48, rGauge * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Side Recessed Vents, Carry Handles & Rear Power Conduit (Back 3/4 Polish)
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(0.036 * S, L.deckH * 0.56, L.baseD * 0.46, 0.022 * S, 0.015 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventMesh = makeMesh(`side_vent_${sideTag}`, ventGeo, matPlinth);
    ventMesh.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.skirtH + L.deckH * 0.48, 0);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    const hX0 = sx * (L.baseW * 0.5 - 0.012 * S);
    const hX1 = sx * (L.baseW * 0.5 + 0.056 * S);
    const hY = L.footH + L.skirtH + L.deckH * 0.50;
    const handleGeo = makeTaperedTube([
      [hX0, hY, -0.14 * S],
      [hX1, hY, -0.11 * S],
      [hX1, hY, 0.11 * S],
      [hX0, hY, 0.14 * S]
    ], 0.014 * S, 16, 10, { profile: 'round' });
    const handleMesh = makeMesh(`side_carry_handle_${sideTag}`, handleGeo, matMetal);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.deckH * 0.62, 0.075 * S, 0.014 * S, 1, 2.6));
  const junctionMesh = markNamedPart(makeMesh('rear_power_junction', junctionGeo, matPlinth));
  junctionMesh.position.set(0, L.footH + L.skirtH + L.deckH * 0.48, -L.baseD * 0.5 - 0.026 * S);
  animGroup.add(junctionMesh);
  junctionGeo.dispose();

  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube([
      [sx * 0.08 * S, L.footH + L.skirtH + L.deckH * 0.42, -L.baseD * 0.5 - 0.05 * S],
      [sx * 0.11 * S, L.footH + L.skirtH * 0.72, -L.baseD * 0.5 - 0.09 * S],
      [sx * 0.13 * S, L.footH + L.skirtH * 0.35, -L.baseD * 0.5 - 0.01 * S]
    ], 0.016 * S, 12, 8, { profile: 'round' });
    const cable = makeMesh(`rear_power_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matTrim);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 8. Conditional Structure: Hinged Flip-Up Safety Hood & Corner Roll-Bar Bumpers
  if (hasSafetyGuard) {
    const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.068 * S, 0.010 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`guard_hinge_lug_${sx > 0 ? 'l' : 'r'}`, hingeLugGeo, matMetal);
      lug.position.set(sx * (L.guardHalfW - 0.02 * S), L.plinthTopY + 0.012 * S, L.hingeZ);
      animGroup.add(lug);
    }
    hingeLugGeo.dispose();

    const hingePin = makeStrutBetween(
      'guard_hinge_pin',
      [-(L.guardHalfW + 0.025 * S), L.plinthTopY + 0.018 * S, L.hingeZ],
      [L.guardHalfW + 0.025 * S, L.plinthTopY + 0.018 * S, L.hingeZ],
      0.014 * S, matTrim, { radialSeg: 10, parent: animGroup }
    );
    markNamedPart(hingePin);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.plinthTopY + 0.018 * S, L.hingeZ], {
      role: 'safety_guard_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: L.guardOpenRatio
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.guardOpenRatio * 1.45, 0, 0] });

    const railThick = 0.024 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railThick * 1.25, L.guardLen, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`guard_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
      rail.position.set(sx * L.guardHalfW, L.guardH * 0.5, L.guardLen * 0.5);
      lidOffset.add(rail);

      makeStrutBetween(
        `guard_rear_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.guardHalfW, 0, 0.01 * S],
        [sx * L.guardHalfW, L.guardH * 0.5, 0.02 * S],
        0.014 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: lidOffset }
      );
    }
    sideRailGeo.dispose();

    const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardHalfW * 2 + railThick, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const frontBar = markNamedPart(makeMesh('guard_front_lip', frontBarGeo, matTrim));
    frontBar.position.set(0, L.guardH * 0.5, L.guardLen);
    lidOffset.add(frontBar);
    frontBarGeo.dispose();

    const shieldGeo = makeRoundedBox(L.guardHalfW * 2 - 0.016 * S, L.guardH * 0.42, L.guardLen - 0.032 * S, 0.032 * S, 2, 2.3);
    const shieldMesh = markNamedPart(makeMesh('guard_clear_hood', shieldGeo, matGlass, false));
    shieldMesh.position.set(0, L.guardH * 0.72, L.guardLen * 0.5);
    lidOffset.add(shieldMesh);
    shieldGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.014 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`corner_guard_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(sx * (L.baseW * 0.5 - 0.038 * S), L.footH + L.skirtH + L.deckH * 0.5, sz * (L.baseD * 0.5 - 0.038 * S));
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', plungerOffset, [0, L.domeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + L.bezelH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.skirtH + L.deckH * 0.48, L.baseD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_button_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plungerOffset, {
    name: 'col_button_plunger',
    type: 'box',
    parentNode: plungerOffset,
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