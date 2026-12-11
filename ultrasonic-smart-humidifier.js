// Asset: ultrasonic_smart_humidifier | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'ultrasonic_smart_humidifier',
  name: 'Ultrasonic Smart Humidifier',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'ambient_night_light', 'customizable_colorway'],
  sceneTags: ['humidifier', 'appliance', 'smart_home', 'product', 'minimal', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above the mist nozzle for product spec badges or UI overlays',
    mist_fx: 'Ultrasonic mist plume emitter centered on the rotating dual-jet nozzle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_pearl',
      options: ['ceramic_pearl', 'sage_nordic', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.72,
      step: 0.04
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAromaTray: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Pearl Hero',
      values: { colorway: 'ceramic_pearl', accentColor: '', tankHeight: 0.52, hasCarryHandle: true, hasAromaTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Edition',
      values: { colorway: 'sage_nordic', accentColor: '', tankHeight: 0.38, hasCarryHandle: false, hasAromaTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Pro Tower',
      values: { colorway: 'obsidian_pro', accentColor: '', tankHeight: 0.72, hasCarryHandle: true, hasAromaTray: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Mist Glow',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', tankHeight: 0.56, hasCarryHandle: true, hasAromaTray: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sage Aroma Table',
      values: { colorway: 'sage_nordic', accentColor: '#FF9E2C', tankHeight: 0.44, hasCarryHandle: false, hasAromaTray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'minimal_aroma_diffuser',
    'desktop_smart_speaker',
    'smart_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_pearl', 'sage_nordic', 'obsidian_pro'], 'ceramic_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.38, 0.72, 0.52);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasAromaTray = options.hasAromaTray !== undefined ? Boolean(options.hasAromaTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasCarryHandle, hasAromaTray, nightMode, scale: S
  });

  const PALETTES = {
    ceramic_pearl: { body: '#EDEAE4', metal: '#B8C4D0', accentMetal: '#D4A24C', rubber: '#2E333B', glass: '#A8DEF5', water: '#66C7E8', glow: '#00E5FF' },
    sage_nordic:   { body: '#C7D3C8', metal: '#C6B79E', accentMetal: '#D4A24C', rubber: '#333A36', glass: '#B5E6DE', water: '#58BFA8', glow: '#FF9E2C' },
    obsidian_pro:  { body: '#2C313A', metal: '#7D8998', accentMetal: '#C99A49', rubber: '#1C2026', glass: '#8FD3F4', water: '#3B95C9', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_pearl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const baseH = 0.25 * S;
  const rBase = 0.245 * S;
  const tankH = tankHeight * S;
  const rTank = 0.228 * S;
  const rWater = 0.202 * S;
  const waterH = tankH * 0.74;
  const collarH = 0.072 * S;
  const rCollar = 0.232 * S;
  const nozzleH = 0.095 * S;
  const rNozzle = 0.088 * S;
  const rNozzleTop = 0.072 * S;
  const rChimney = 0.036 * S;
  const baseTopY = footH + baseH;
  const tankTopY = baseTopY + tankH;
  const collarTopY = tankTopY + collarH;
  const topCapY = collarTopY + nozzleH;

  const L = strictLayout({
    S, footH, baseH, rBase, tankH, rTank, rWater, waterH,
    collarH, rCollar, nozzleH, rNozzle, rNozzleTop, rChimney,
    baseTopY, tankTopY, collarTopY, topCapY,
    hasCarryHandle: hasCarryHandle ? 1 : 0,
    hasAromaTray: hasAromaTray ? 1 : 0
  });

  const matBody = makeMat('mat_hum_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.28
  });
  const matMetal = makeMat('mat_hum_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccentMetal = makeMat('mat_hum_brass', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_hum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWater = makeMat('mat_hum_water', 'secondary_trim', {
    color: pal.water, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.75
  });
  const matGlass = makeMat('mat_hum_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
  });
  const matGlow = makeMat('mat_hum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_hum_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F7FC';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('58%', 34, h * 0.42, 230);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('RH AUTO', 286, h * 0.34, 190);
    ctx2d.fillStyle = '#8FA6BD';
    ctx2d.font = '26px sans-serif';
    ctx2d.fillText('MIST LVL 2', 286, h * 0.56, 190);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#273545';
      ctx2d.fillRect(36 + i * 74, h * 0.76, 56, 20);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matNozzleBadge = makeCanvasDecal('mat_hum_nozzle_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.54, w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.54, w * 0.5, h * 0.24);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.20, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_pearl;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hum_body) matByName.mat_hum_body.color.set(p.body);
    if (matByName.mat_hum_metal) matByName.mat_hum_metal.color.set(p.metal);
    if (matByName.mat_hum_brass) matByName.mat_hum_brass.color.set(p.accentMetal);
    if (matByName.mat_hum_rubber) matByName.mat_hum_rubber.color.set(p.rubber);
    if (matByName.mat_hum_glass) matByName.mat_hum_glass.color.set(p.glass);
    if (matByName.mat_hum_water) matByName.mat_hum_water.color.set(p.water);
    if (matByName.mat_hum_glow) {
      matByName.mat_hum_glow.color.set(g);
      setDayEmissive(matByName.mat_hum_glow, g, 0.28);
      setNightEmissive(matByName.mat_hum_glow, g, 1.45);
    }
    if (matByName.mat_hum_oled) {
      setDayEmissive(matByName.mat_hum_oled, g, 0.32);
      setNightEmissive(matByName.mat_hum_oled, g, 1.25);
    }
    if (matByName.mat_hum_nozzle_badge) {
      setDayEmissive(matByName.mat_hum_nozzle_badge, g, 0.16);
      setNightEmissive(matByName.mat_hum_nozzle_badge, g, 0.85);
    }
  });

  // 1. Base Plinth & Anti-Slip Feet
  const rubberRingGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.86, 0], [L.rBase * 0.90, L.footH * 0.55],
    [L.rBase * 0.88, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 24);
  const rubberRing = markNamedPart(makeMesh('humidifier_rubber_ring', rubberRingGeo, matRubber));
  animGroup.add(rubberRing);
  rubberRingGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.044 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`humidifier_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBase * 0.91, L.footH],
    [L.rBase * 0.99, L.footH + 0.022 * S],
    [L.rBase, L.footH + 0.055 * S],
    [L.rBase * 0.985, L.baseTopY - 0.032 * S],
    [L.rBase * 0.94, L.baseTopY - 0.006 * S],
    [L.rTank * 0.95, L.baseTopY],
    [0, L.baseTopY]
  ], 28);
  const baseMesh = markNamedPart(makeMesh('humidifier_base_shell', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front OLED Display Console + Rotary Control Dial
  const displayBezel = markNamedPart(makeMesh(
    'humidifier_display_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.098 * S, 0.046 * S, 0.012 * S, 2, 2.6)),
    matMetal
  ));
  mountOnBounds(displayBezel, baseMesh, '+z', 0.024 * S, [-0.022 * S, 0.012 * S, 0], animGroup);
  mountSurfaceDecal('humidifier_display_screen', displayBezel, matDisplay, [0.156 * S, 0.074 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dialAngle = 0.56;
  const dialX = Math.sin(dialAngle) * (L.rBase - 0.006 * S);
  const dialZ = Math.cos(dialAngle) * (L.rBase - 0.006 * S);
  const dialY = L.footH + L.baseH * 0.54;
  const dialRingGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.008 * S], [0.032 * S, 0.024 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
  ], 18);
  const dialMesh = markNamedPart(makeMesh('humidifier_control_dial', dialRingGeo, matAccentMetal));
  dialMesh.position.set(dialX, dialY, dialZ);
  dialMesh.rotation.set(Math.PI * 0.5, 0, -dialAngle);
  animGroup.add(dialMesh);
  dialRingGeo.dispose();

  const dialCap = makeMesh('humidifier_dial_cap', new THREE.SphereGeometry(0.014 * S, 10, 8), matRubber);
  dialCap.scale.set(1, 1, 0.45);
  dialCap.position.set(dialX + Math.sin(dialAngle) * 0.026 * S, dialY, dialZ + Math.cos(dialAngle) * 0.026 * S);
  dialCap.rotation.y = dialAngle;
  animGroup.add(dialCap);

  // Side Air Intakes (+X / -X) & Rear Power / Vent Detail (-Z)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const intake = makeMesh(
      `humidifier_side_intake_${tag}`,
      makeRecessedPanel(0.044 * S, 0.072 * S, 0.135 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matRubber
    );
    intake.position.set(sgn * (L.rBase - 0.004 * S), L.footH + L.baseH * 0.36, -0.015 * S);
    animGroup.add(intake);
  }

  const rearVent = markNamedPart(makeMesh(
    'humidifier_rear_vent_recess',
    makeRecessedPanel(0.145 * S, 0.095 * S, 0.044 * S, 0.015 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }),
    matRubber
  ));
  rearVent.position.set(0, L.footH + L.baseH * 0.56, -(L.rBase - 0.005 * S));
  animGroup.add(rearVent);

  const powerPort = makeMesh(
    'humidifier_rear_power_port',
    bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.6)),
    matMetal
  );
  powerPort.position.set(0, L.footH + 0.042 * S, -(L.rBase - 0.006 * S));
  animGroup.add(powerPort);

  // Optional Structure Knob: Essential-Oil Aroma Tray
  if (hasAromaTray) {
    const trayFrame = markNamedPart(makeMesh(
      'humidifier_aroma_tray_frame',
      bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, 0.088 * S, 0.008 * S, 2, 2.5)),
      matMetal
    ));
    trayFrame.position.set(-(L.rBase - 0.002 * S), L.footH + L.baseH * 0.72, 0.028 * S);
    const trayPull = makeMesh(
      'humidifier_aroma_tray_pull',
      bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.046 * S, 0.004 * S, 1, 2.5)),
      matAccentMetal
    );
    trayPull.position.set(-(L.rBase + 0.022 * S), L.footH + L.baseH * 0.72, 0.028 * S);
    const trayDrop = makeMesh('humidifier_aroma_badge', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    trayDrop.position.set(-(L.rBase + 0.026 * S), L.footH + L.baseH * 0.72, 0.028 * S);
    animGroup.add(trayFrame, trayPull, trayDrop);
  }

  // 2. Ambient LED Halo Ring & Ultrasonic Tank Core
  const ledRingGeo = new THREE.TorusGeometry(L.rTank * 0.96, 0.012 * S, 10, 28);
  const ledRing = markNamedPart(makeMesh('humidifier_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.baseTopY + 0.006 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.028 * S, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.0 }
  }));
  const transducerGeo = makeLatheProfile([
    [0, -0.020 * S], [0.072 * S, -0.020 * S], [0.068 * S, 0.008 * S], [0.052 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  corePivot.add(makeMesh('humidifier_transducer_disc', transducerGeo, matMetal));
  transducerGeo.dispose();

  const emitterGem = makeMesh(
    'humidifier_transducer_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
    matGlow,
    false
  );
  emitterGem.position.set(0, 0.024 * S, 0);
  corePivot.add(emitterGem);

  // Inner Water Column + Meniscus + Central Mist Chimney
  const waterGeo = makeLatheProfile([
    [0, L.baseTopY + 0.016 * S],
    [L.rWater * 0.97, L.baseTopY + 0.016 * S],
    [L.rWater, L.baseTopY + 0.040 * S],
    [L.rWater, L.baseTopY + L.waterH],
    [0, L.baseTopY + L.waterH]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('humidifier_water_column', waterGeo, matWater));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const meniscusGeo = makeSmoothBlob(L.rWater * 0.96, {
    wSeg: 14, hSeg: 8, amp: 0.04, freq: 3.4, scaleX: 1.0, scaleY: 0.08, scaleZ: 1.0, seed: 11
  });
  const meniscus = makeMesh('humidifier_water_meniscus', meniscusGeo, matWater);
  meniscus.position.set(0, L.baseTopY + L.waterH, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, L.baseTopY + 0.012 * S],
    [L.rChimney * 1.18, L.baseTopY + 0.012 * S],
    [L.rChimney, L.baseTopY + 0.08 * S],
    [L.rChimney * 0.92, L.tankTopY + 0.03 * S],
    [0, L.tankTopY + 0.03 * S]
  ], 16);
  const chimney = markNamedPart(makeMesh('humidifier_mist_chimney', chimneyGeo, matBody));
  animGroup.add(chimney);
  chimneyGeo.dispose();

  // Outer Translucent Water Tank Shell
  const tankGeo = makeLatheProfile([
    [0, L.baseTopY + 0.004 * S],
    [L.rTank * 0.96, L.baseTopY + 0.004 * S],
    [L.rTank, L.baseTopY + 0.026 * S],
    [L.rTank, L.tankTopY - 0.026 * S],
    [L.rTank * 0.96, L.tankTopY + 0.008 * S],
    [0, L.tankTopY + 0.008 * S]
  ], 28);
  const tankGlass = markNamedPart(makeMesh('humidifier_tank_glass', tankGeo, matGlass, false));
  animGroup.add(tankGlass);
  tankGeo.dispose();

  // Rear Structural Spine Bridging Base -> Top Collar (BACK 3/4 Polish)
  const rearSpine = markNamedPart(makeMesh(
    'humidifier_rear_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.tankH + 0.065 * S, 0.046 * S, 0.012 * S, 2, 2.5)),
    matMetal
  ));
  rearSpine.position.set(0, L.baseTopY + L.tankH * 0.5, -(L.rTank + 0.006 * S));
  animGroup.add(rearSpine);

  const gaugeStrip = makeMesh(
    'humidifier_rear_gauge_bar',
    makeRoundedBox(0.016 * S, L.tankH * 0.72, 0.012 * S, 0.004 * S, 1, 2.6),
    matGlow,
    false
  );
  gaugeStrip.position.set(0, L.baseTopY + L.tankH * 0.5, -(L.rTank + 0.026 * S));
  animGroup.add(gaugeStrip);

  // 3. Top Refill Collar & Concave Dish Lid
  const collarGeo = makeLatheProfile([
    [0, L.tankTopY - 0.008 * S],
    [L.rCollar * 0.97, L.tankTopY - 0.008 * S],
    [L.rCollar, L.tankTopY + 0.012 * S],
    [L.rCollar * 0.985, L.collarTopY - 0.014 * S],
    [L.rCollar * 0.90, L.collarTopY],
    [L.rCollar * 0.56, L.collarTopY - 0.018 * S],
    [0, L.collarTopY - 0.018 * S]
  ], 28);
  const topCollar = markNamedPart(makeMesh('humidifier_top_collar', collarGeo, matBody));
  animGroup.add(topCollar);
  collarGeo.dispose();

  const lidTrimGeo = new THREE.TorusGeometry(L.rCollar * 0.93, 0.009 * S, 8, 28);
  const lidTrim = makeMesh('humidifier_top_lid_ring', lidTrimGeo, matMetal);
  lidTrim.rotation.x = Math.PI * 0.5;
  lidTrim.position.set(0, L.collarTopY - 0.004 * S, 0);
  animGroup.add(lidTrim);
  lidTrimGeo.dispose();

  // Optional Structure Knob: Arched Brushed-Metal Carry Handle
  if (hasCarryHandle) {
    const bossGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
      const boss = makeMesh(`humidifier_handle_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matAccentMetal);
      boss.position.set(sgn * (L.rCollar - 0.006 * S), L.tankTopY + L.collarH * 0.48, 0);
      boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(boss);
    }
    bossGeo.dispose();

    const handlePts = [];
    const hRadX = L.rCollar + 0.018 * S;
    const hBaseY = L.tankTopY + L.collarH * 0.48;
    const hPeakY = L.topCapY + 0.095 * S;
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * (1 - i / 14);
      handlePts.push([Math.cos(a) * hRadX, hBaseY + Math.sin(a) * (hPeakY - hBaseY), 0]);
    }
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 24, 10, {
      profile: 'strap', aspect: 1.75, widthHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('humidifier_carry_handle', handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 4. 360-Degree Rotating Dual-Jet Mist Nozzle (ring_1_pivot)
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.collarTopY - 0.022 * S, 0], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 0.92, 0],
    [L.rNozzle, 0.024 * S],
    [L.rNozzle * 0.94, L.nozzleH - 0.018 * S],
    [L.rNozzleTop, L.nozzleH],
    [0, L.nozzleH]
  ], 24);
  const nozzleTurret = markNamedPart(makeMesh('humidifier_nozzle_turret', nozzleGeo, matMetal));
  ringPivot.add(nozzleTurret);
  nozzleGeo.dispose();

  const jetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.052 * S, 0.008 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const jet = makeMesh(`humidifier_nozzle_jet_${sgn > 0 ? 'l' : 'r'}`, jetGeo, matRubber);
    jet.position.set(sgn * 0.038 * S, L.nozzleH * 0.64, 0.044 * S);
    jet.rotation.set(-0.38, sgn * 0.24, 0);
    ringPivot.add(jet);
  }
  jetGeo.dispose();

  const badgeDiam = L.rNozzleTop * 2 * 0.84;
  mountSurfaceDecal('humidifier_nozzle_badge', nozzleTurret, matNozzleBadge, [badgeDiam, badgeDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: ringPivot
  });

  // 5. Sockets & Analytical Collider
  const anchorY = hasCarryHandle ? L.topCapY + 0.14 * S : L.topCapY + 0.06 * S;
  addSocket('label_anchor', animGroup, [0, anchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('mist_fx', ringPivot, [0, L.nozzleH + 0.010 * S, 0.042 * S], [-0.35, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_humidifier_main',
    type: 'capsule',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}