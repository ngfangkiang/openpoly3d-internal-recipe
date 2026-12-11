// Asset: retro_plasma_sphere | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (core_pivot + switch_pivot)
// Vinyl-Chibi Retro Tesla Plasma Globe with Glass Dome, Rotating Plasma Arcs & Containment Cage

export const meta = {
  id: 'retro_plasma_sphere',
  name: 'Retro Plasma Sphere',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['plasma', 'sphere', 'lamp', 'retro', 'tech', 'science', 'desk', 'electric', 'glow'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the plasma globe for electric arc and glow VFX emitters',
    top_stack: 'Apex of the plasma sphere or crown finial for touch-arc interaction markers',
    cable_port: 'Rear IEC power inlet for connecting retro power cables or conduits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_tesla',
      options: ['midnight_tesla', 'brass_laboratory', 'cyber_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.12,
      max: 0.21,
      step: 0.01
    },
    arcCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 4,
      max: 11,
      step: 1
    },
    hasContainmentCage: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Tesla Sphere',
      values: { colorway: 'midnight_tesla', accentColor: '', globeRadius: 0.16, arcCount: 7, hasContainmentCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Orb',
      values: { colorway: 'cyber_ivory', accentColor: '', globeRadius: 0.12, arcCount: 4, hasContainmentCage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Lab Plasma Globe',
      values: { colorway: 'brass_laboratory', accentColor: '', globeRadius: 0.21, arcCount: 11, hasContainmentCage: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Overcharged Cyan Surge',
      values: { colorway: 'midnight_tesla', accentColor: '#00E5FF', globeRadius: 0.17, arcCount: 9, hasContainmentCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Collector',
      values: { colorway: 'brass_laboratory', accentColor: '#FF9E2C', globeRadius: 0.18, arcCount: 6, hasContainmentCage: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_lava_lamp',
    'nixie_tube_clock',
    'crt_oscilloscope',
    'tesla_coil_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_tesla', 'brass_laboratory', 'cyber_ivory'], 'midnight_tesla');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.12, 0.21, 0.16);
  const arcCount = clampInt(options.arcCount, 4, 11, 7);
  const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, arcCount, hasContainmentCage, nightMode, scale: scaleVal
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
    midnight_tesla:   { body: '#2C3442', trim: '#D4A24C', dark: '#232832', ceramic: '#D8DDE4', switchTip: '#E5484D', plasma: '#FF3B6B', core: '#C86BFF' },
    brass_laboratory: { body: '#3B4A3E', trim: '#E0AC48', dark: '#2A2622', ceramic: '#E8DFCF', switchTip: '#FF8C2B', plasma: '#00E5FF', core: '#7DF3FF' },
    cyber_ivory:      { body: '#D9DFEA', trim: '#7B8A9E', dark: '#353C48', ceramic: '#F2F5FA', switchTip: '#FF3B6B', plasma: '#7B5CFF', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_tesla;
  const plasmaHex = resolveHex(accentColor, pal.plasma);
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const footH = 0.014 * S;
  const baseH = 0.135 * S;
  const rBaseBot = Math.max(0.135 * S, rGlobe * 0.86);
  const rBaseMid = rBaseBot * 0.86;
  const rBaseTop = rBaseBot * 0.64;
  const collarH = 0.036 * S;
  const rCollar = rBaseTop * 0.92;
  const collarTopY = footH + baseH + collarH;
  const globeCenterY = collarTopY + rGlobe * 0.82;
  const rCore = Math.max(0.024 * S, rGlobe * 0.17);
  const rStalk = 0.013 * S;
  const rCage = rGlobe + 0.015 * S;
  const consoleW = rBaseBot * 0.92;
  const consoleH = baseH * 0.66;
  const consoleD = 0.048 * S;
  const consoleZ = rBaseMid + 0.008 * S;
  const consoleY = footH + baseH * 0.46;
  const rearPortY = footH + baseH * 0.44;
  const topY = hasContainmentCage ? (globeCenterY + rCage + 0.042 * S) : (globeCenterY + rGlobe);

  const L = strictLayout({
    S, rGlobe, footH, baseH, rBaseBot, rBaseMid, rBaseTop,
    collarH, rCollar, collarTopY, globeCenterY, rCore, rStalk, rCage,
    consoleW, consoleH, consoleD, consoleZ, consoleY, rearPortY, topY,
    arcCount, hasContainmentCage: hasContainmentCage ? 1 : 0
  });

  const matBody = makeMat('mat_plasma_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_plasma_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_plasma_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_plasma_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matCeramic = makeMat('mat_plasma_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.60, metalness: 0.04
  });
  const matSwitch = makeMat('mat_plasma_switch', 'cloth_accent', {
    color: pal.switchTip, roughness: 0.38, metalness: 0.05
  });
  const matCoreGlow = makeMat('mat_plasma_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matArcGlow = makeMat('mat_plasma_arc', 'emissive_core', {
    color: plasmaHex, roughness: 0.12, metalness: 0.08,
    emissive: plasmaHex, emissiveIntensity: nightMode ? 2.15 : 0.62,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.62,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_plasma_glass', 'glass_clear', {
    color: '#C8ECFF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.23, depthWrite: false,
    side: THREE.FrontSide, clearcoat: 1.0, clearcoatRoughness: 0.06,
    transparentLayer: 'outer', renderOrder: 6
  });

  registerMaterialEffect(matArcGlow, { pulseHz: 3.2, pulseAmpRange: [0.75, 1.35] });
  registerMaterialEffect(matCoreGlow, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_tesla;
    const pHex = rHex(applied.accentColor, p.plasma);
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_plasma_body) matByName.mat_plasma_body.color.set(p.body);
    if (matByName.mat_plasma_metal) matByName.mat_plasma_metal.color.set(p.trim);
    if (matByName.mat_plasma_dark) matByName.mat_plasma_dark.color.set(p.dark);
    if (matByName.mat_plasma_ceramic) matByName.mat_plasma_ceramic.color.set(p.ceramic);
    if (matByName.mat_plasma_switch) matByName.mat_plasma_switch.color.set(p.switchTip);
    if (matByName.mat_plasma_core) {
      matByName.mat_plasma_core.color.set(cHex);
      setDayEmissive(matByName.mat_plasma_core, cHex, 0.48);
      setNightEmissive(matByName.mat_plasma_core, cHex, 1.85);
    }
    if (matByName.mat_plasma_arc) {
      matByName.mat_plasma_arc.color.set(pHex);
      setDayEmissive(matByName.mat_plasma_arc, pHex, 0.62);
      setNightEmissive(matByName.mat_plasma_arc, pHex, 2.15);
    }
  });

  // 1. Stepped Base Plinth & 4 Rubber Isolation Feet
  const baseProfile = [
    [0, 0],
    [L.rBaseBot * 0.94, 0],
    [L.rBaseBot, 0.014 * S],
    [L.rBaseBot * 0.99, 0.036 * S],
    [L.rBaseBot * 0.91, 0.052 * S],
    [L.rBaseMid, L.baseH * 0.56],
    [L.rBaseTop * 1.08, L.baseH * 0.86],
    [L.rBaseTop, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, lodSeg(28, 16), null, 34);
  const baseMesh = markNamedPart(makeMesh('plasma_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fDist = L.rBaseBot * 0.78;
    const foot = makeMesh(`plasma_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * fDist, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * fDist);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Base Decorative Trim Ring
  const trimRingGeo = new THREE.TorusGeometry(L.rBaseBot * 0.96, 0.0085 * S, 8, lodSeg(28, 16));
  const trimRing = makeMesh('plasma_base_trim_ring', trimRingGeo, matMetal);
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.set(0, L.footH + 0.036 * S, 0);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  // 2. Chunky Metallic Neck Collar, Rivets & Ribbed HV Insulator
  const collarProfile = [
    [0, -0.010 * S],
    [L.rCollar * 1.06, -0.010 * S],
    [L.rCollar * 1.08, L.collarH * 0.35],
    [L.rCollar * 0.96, L.collarH * 0.72],
    [L.rCollar * 1.02, L.collarH],
    [L.rCollar * 0.86, L.collarH + 0.008 * S],
    [0, L.collarH + 0.008 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(24, 14), null, 32);
  const collarMesh = markNamedPart(makeMesh('plasma_neck_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.baseH, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const rivet = makeMesh(`plasma_collar_rivet_${i + 1}`, rivetGeo, matDarkMetal);
    rivet.position.set(
      Math.cos(ang) * (L.rCollar * 1.06),
      L.footH + L.baseH + L.collarH * 0.42,
      Math.sin(ang) * (L.rCollar * 1.06)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const insulProfile = [
    [0, 0],
    [L.rStalk * 2.1, 0],
    [L.rStalk * 2.3, 0.014 * S],
    [L.rStalk * 1.6, 0.022 * S],
    [L.rStalk * 2.1, 0.032 * S],
    [L.rStalk * 1.5, 0.042 * S],
    [L.rStalk * 1.8, 0.052 * S],
    [0, 0.054 * S]
  ];
  const insulGeo = makeLatheProfile(insulProfile, lodSeg(16, 10), null, 30);
  const insulMesh = makeMesh('plasma_hv_insulator', insulGeo, matCeramic);
  insulMesh.position.set(0, L.collarTopY - 0.008 * S, 0);
  animGroup.add(insulMesh);
  insulGeo.dispose();

  // 3. Front Recessed Control Console (+Z) with Gauge Dial, Toggle Switch & Voltage Knob
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.010 * S, 2, 2.35, 0.92));
  const consoleMesh = markNamedPart(makeMesh('plasma_front_console', consoleGeo, matDarkMetal));
  consoleMesh.position.set(0, L.consoleY, L.consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matFaceplateDecal = makeCanvasDecal('mat_plasma_faceplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TESLA-88', w * 0.5, 30, w - 28);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('PWR    kV    ADJ', w * 0.5, h - 14, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('plasma_console_faceplate', consoleMesh, matFaceplateDecal, [L.consoleW * 0.86, L.consoleH * 0.80], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Circular Analog kV Gauge on Front Console Center
  const rGauge = L.consoleH * 0.25;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge * 1.18, 0], [rGauge * 1.18, 0.010 * S],
    [rGauge * 1.02, 0.013 * S], [0, 0.013 * S]
  ], lodSeg(18, 12), null, 30);
  const gaugeBezel = makeMesh('plasma_kv_gauge_bezel', gaugeBezelGeo, matMetal);
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(0, L.consoleY + 0.002 * S, L.consoleZ + L.consoleD * 0.5 + 0.001 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_plasma_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 4;
    for (let t = 0; t <= 6; t++) {
      const a = Math.PI * 0.82 + (t / 6) * Math.PI * 1.36;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E5484D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#232832';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + rad * 0.62, rad * 1.1);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('plasma_kv_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.82, rGauge * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: gaugeBezel
  });

  // Articulated Toggle Switch (Left side of console)
  const switchBaseX = -L.consoleW * 0.30;
  const switchBaseZ = L.consoleZ + L.consoleD * 0.5;
  const switchNutGeo = makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.010 * S, 6));
  const switchNut = makeMesh('plasma_switch_nut', switchNutGeo, matMetal);
  switchNut.rotation.x = Math.PI / 2;
  switchNut.position.set(switchBaseX, L.consoleY, switchBaseZ + 0.004 * S);
  animGroup.add(switchNut);
  switchNutGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [switchBaseX, L.consoleY, switchBaseZ + 0.006 * S], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_lever_offset', { rot: [nightMode ? -0.45 : 0.38, 0, 0] });

  const leverStemGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0045 * S, 0.022 * S, 8);
  const leverStem = makeMesh('plasma_switch_stem', leverStemGeo, matMetal);
  leverStem.rotation.x = Math.PI / 2;
  leverStem.position.set(0, 0, 0.010 * S);
  switchOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const leverTip = makeMesh('plasma_switch_tip', leverTipGeo, matSwitch);
  leverTip.position.set(0, 0, 0.022 * S);
  switchOffset.add(leverTip);
  leverTipGeo.dispose();

  // Knurled Rotary Voltage Dial (Right side of console)
  const rDial = 0.016 * S;
  const dialX = L.consoleW * 0.30;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.016 * S], [rDial * 0.86, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(16, 10), null, 28);
  const dialMesh = markNamedPart(makeMesh('plasma_voltage_dial', dialGeo, matMetal));
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(dialX, L.consoleY, switchBaseZ + 0.001 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialPipGeo = makeRoundedBox(0.004 * S, 0.009 * S, 0.004 * S, 0.0012 * S, 1, 2.2);
  const dialPip = makeMesh('plasma_dial_pip', dialPipGeo, matSwitch);
  dialPip.position.set(dialX + 0.004 * S, L.consoleY + 0.006 * S, switchBaseZ + 0.021 * S);
  dialPip.rotation.z = -0.5;
  animGroup.add(dialPip);
  dialPipGeo.dispose();

  // Tiny Localized Power LED
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ledMesh = makeMesh('plasma_power_led', ledGeo, matArcGlow, false);
  ledMesh.position.set(switchBaseX, L.consoleY + L.consoleH * 0.28, switchBaseZ + 0.003 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 4. Back-3/4 Polish (-Z): Recessed Power Bay, Cooling Vents, Strain Relief & Serial Plate
  const rearBayW = L.rBaseMid * 0.72;
  const rearBayH = L.baseH * 0.56;
  const rearBayD = 0.036 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.012 * S, 0.016 * S, 0.005 * S, { face: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('plasma_rear_power_bay', rearBayGeo, matDarkMetal));
  rearBayMesh.position.set(0, L.rearPortY, -L.rBaseMid + 0.006 * S);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const bootGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.013 * S, 0.012 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
  ], 12, null, 28);
  const bootMesh = makeMesh('plasma_cord_boot', bootGeo, matRubber);
  bootMesh.rotation.x = -Math.PI / 2;
  bootMesh.position.set(-rearBayW * 0.16, L.rearPortY - 0.004 * S, -L.rBaseMid - 0.006 * S);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const cordStubGeo = makeTaperedTube([
    [-rearBayW * 0.16, L.rearPortY - 0.004 * S, -L.rBaseMid - 0.026 * S],
    [-rearBayW * 0.16, L.rearPortY - 0.016 * S, -L.rBaseMid - 0.050 * S],
    [-rearBayW * 0.10, L.footH + 0.008 * S, -L.rBaseBot - 0.030 * S]
  ], [0.0065 * S, 0.006 * S, 0.0055 * S], 10, 8, { capEnds: true });
  const cordStub = makeMesh('plasma_power_cord_stub', cordStubGeo, matRubber);
  animGroup.add(cordStub);
  cordStubGeo.dispose();

  const ventGeo = makeRoundedBox(rearBayW * 0.34, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 3; v++) {
    const vent = makeMesh(`plasma_rear_vent_${v + 1}`, ventGeo, matMetal);
    vent.position.set(rearBayW * 0.18, L.rearPortY + (v - 1) * 0.015 * S, -L.rBaseMid - 0.008 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 5. Rotating Plasma Core & Internal Lightning Filaments (`core_pivot`)
  const stalkH = L.globeCenterY - (L.collarTopY - 0.010 * S);
  const stalkGeo = new THREE.CylinderGeometry(L.rStalk * 0.78, L.rStalk, stalkH, lodSeg(14, 8));
  const stalkMesh = markNamedPart(makeMesh('plasma_electrode_stalk', stalkGeo, matDarkMetal));
  stalkMesh.position.set(0, L.collarTopY - 0.010 * S + stalkH * 0.5, 0);
  animGroup.add(stalkMesh);
  stalkGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const electrodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore * 0.76, 1)));
  const electrodeMesh = markNamedPart(makeMesh('plasma_center_electrode', electrodeGeo, matDarkMetal));
  corePivot.add(electrodeMesh);
  electrodeGeo.dispose();

  const innerCoreGeo = new THREE.IcosahedronGeometry(L.rCore, 2);
  const innerCoreMesh = markNamedPart(makeMesh('plasma_core_glow', innerCoreGeo, matCoreGlow, false));
  innerCoreMesh.userData.allowFloat = true;
  corePivot.add(innerCoreMesh);
  innerCoreGeo.dispose();

  const nodeGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const rInnerWall = L.rGlobe * 0.92;
  for (let i = 0; i < L.arcCount; i++) {
    const tFrac = (i + 0.5) / L.arcCount;
    const yUnit = 0.88 - tFrac * 1.18; // Concentrate upper & equatorial hemisphere above stalk
    const rHoriz = Math.sqrt(Math.max(0.08, 1 - yUnit * yUnit));
    const theta = i * goldenAngle + 0.4;
    const dx = Math.cos(theta) * rHoriz;
    const dy = yUnit;
    const dz = Math.sin(theta) * rHoriz;

    const pA = [dx * L.rCore * 0.65, dy * L.rCore * 0.65, dz * L.rCore * 0.65];
    const pB = [dx * rInnerWall, dy * rInnerWall, dz * rInnerWall];
    const boltGeo = makeLightningBoltGeo(pA, pB, {
      segments: 7,
      jaggedness: 0.022 * S,
      radius: 0.0036 * S,
      branches: i % 2 === 0 ? 1 : 0,
      seed: 17 + i * 31
    });
    const boltMesh = makeMesh(`plasma_arc_${i + 1}`, boltGeo, matArcGlow, false);
    boltMesh.userData.allowFloat = true;
    corePivot.add(boltMesh);
    boltGeo.dispose();

    const nodeMesh = makeMesh(`plasma_arc_node_${i + 1}`, nodeGeo, matCoreGlow, false);
    nodeMesh.position.set(pB[0], pB[1], pB[2]);
    nodeMesh.userData.allowFloat = true;
    corePivot.add(nodeMesh);
  }
  nodeGeo.dispose();

  // 6. Crystal-Clear Outer Glass Globe
  const glassGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(28, 16), lodSeg(20, 12));
  const glassMesh = markNamedPart(makeMesh('plasma_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.globeCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 7. Optional Tesla Containment Cage, Crown Finial & Asymmetric Grounding Probe
  if (hasContainmentCage) {
    const crownY = L.globeCenterY + L.rCage;
    const crownRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, lodSeg(20, 12));
    const crownRing = markNamedPart(makeMesh('plasma_crown_ring', crownRingGeo, matMetal));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, crownY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, -0.008 * S], [0.018 * S, -0.008 * S], [0.012 * S, 0.010 * S],
      [0.022 * S, 0.024 * S], [0.019 * S, 0.036 * S], [0, 0.042 * S]
    ], lodSeg(16, 10), null, 34);
    const finialMesh = markNamedPart(makeMesh('plasma_crown_finial', finialGeo, matMetal));
    finialMesh.position.set(0, crownY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const eqRingGeo = new THREE.TorusGeometry(L.rCage, 0.0068 * S, 8, lodSeg(32, 18));
    const eqRing = markNamedPart(makeMesh('plasma_equatorial_ring', eqRingGeo, matMetal));
    eqRing.rotation.x = Math.PI / 2;
    eqRing.position.set(0, L.globeCenterY, 0);
    animGroup.add(eqRing);
    eqRingGeo.dispose();

    const eqInsulGeo = makeLatheProfile([
      [0, -0.012 * S], [0.012 * S, -0.012 * S], [0.015 * S, 0], [0.012 * S, 0.012 * S], [0, 0.012 * S]
    ], 12, null, 30);

    for (let k = 0; k < 3; k++) {
      const az = (k * Math.PI * 2) / 3 + Math.PI / 3;
      const ca = Math.cos(az);
      const sa = Math.sin(az);
      const pts = [];
      const steps = 10;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const phi = -0.68 + u * (Math.PI * 0.5 + 0.58);
        const rad = u === 0 ? L.rCollar * 0.96 : (u === 1 ? 0.026 * S : L.rCage);
        const py = u === 0 ? (L.footH + L.baseH + L.collarH * 0.45) : (L.globeCenterY + Math.sin(phi) * L.rCage);
        const pr = u === 0 ? rad : Math.max(0.026 * S, Math.cos(phi) * L.rCage);
        pts.push([ca * pr, py, sa * pr]);
      }
      const ribGeo = makeTaperedTube(pts, [0.009 * S, 0.0072 * S, 0.0072 * S, 0.0068 * S], lodSeg(16, 10), 8, {
        profile: 'd_trim', capEnds: true
      });
      const ribMesh = makeMesh(`plasma_cage_rib_${k + 1}`, ribGeo, matMetal);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const ins = makeMesh(`plasma_cage_insulator_${k + 1}`, eqInsulGeo, matCeramic);
      ins.position.set(ca * L.rCage, L.globeCenterY, sa * L.rCage);
      animGroup.add(ins);
    }
    eqInsulGeo.dispose();

    // Macro Asymmetric Focal Accent: Side Grounding Discharge Probe (+X)
    const probePts = [
      [L.rBaseMid * 0.90, L.footH + L.baseH * 0.58, 0.012 * S],
      [L.rBaseBot * 1.12, L.footH + L.baseH * 0.85, 0.016 * S],
      [L.rCage + 0.036 * S, L.globeCenterY - 0.020 * S, 0.012 * S],
      [L.rCage + 0.020 * S, L.globeCenterY + 0.028 * S, 0.006 * S]
    ];
    const probeGeo = makeTaperedTube(probePts, [0.0085 * S, 0.007 * S, 0.0055 * S, 0.0045 * S], 12, 8, { capEnds: true });
    const probeArm = markNamedPart(makeMesh('plasma_ground_probe_arm', probeGeo, matMetal));
    animGroup.add(probeArm);
    probeGeo.dispose();

    const probeTipGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const probeTip = makeMesh('plasma_ground_probe_tip', probeTipGeo, matMetal);
    probeTip.position.set(probePts[3][0], probePts[3][1], probePts[3][2]);
    animGroup.add(probeTip);
    probeTipGeo.dispose();

    const probeInsulGeo = makeLatheProfile([
      [0, -0.010 * S], [0.013 * S, -0.010 * S], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0, 0.010 * S]
    ], 12, null, 30);
    const probeInsul = makeMesh('plasma_ground_probe_insulator', probeInsulGeo, matCeramic);
    probeInsul.position.set(probePts[1][0], probePts[1][1], probePts[1][2]);
    animGroup.add(probeInsul);
    probeInsulGeo.dispose();
  }

  // 8. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('cable_port', animGroup, [0, L.rearPortY, -L.rBaseMid], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addCollider({
    name: 'col_plasma_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH + L.collarH) * 0.5, 0],
    halfExtents: [L.rBaseBot, (L.footH + L.baseH + L.collarH) * 0.5, L.rBaseBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_plasma_globe',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.globeCenterY, 0],
    radius: hasContainmentCage ? L.rCage : L.rGlobe,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}