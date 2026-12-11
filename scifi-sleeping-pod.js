// Asset: scifi_sleeping_pod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated cryo-sleep capsule with hollow recessed chamber, vaulted glass canopy, hydraulic struts & optional life-support tower.

export const meta = {
  id: 'scifi_sleeping_pod',
  name: 'Sci-Fi Sleeping Pod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rest_station', 'customizable_colorway'],
  sceneTags: ['scifi', 'cryo', 'sleeping_pod', 'stasis', 'capsule', 'retro_tech', 'space'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cushioned stasis chamber for resting character, status hologram, or pickup',
    top_stack: 'Top crown of the vaulted canopy for placing small diagnostic props or beacons',
    slot_1: 'Front telemetry console shoulder mount for status indicator or compact datapad'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cryo_cobalt', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podLength: {
      type: 'number',
      group: 'proportion',
      default: 2.16,
      min: 1.85,
      max: 2.45,
      step: 0.05
    },
    hasLifeSupportUnit: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Cryo Pod',
      values: { colorway: 'orbital_white', accentColor: '', podLength: 2.16, hasLifeSupportUnit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crew Berth',
      values: { colorway: 'cryo_cobalt', accentColor: '', podLength: 1.85, hasLifeSupportUnit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Space Stasis Bay',
      values: { colorway: 'industrial_amber', accentColor: '', podLength: 2.45, hasLifeSupportUnit: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Stasis',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', podLength: 2.20, hasLifeSupportUnit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Field Capsule',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', podLength: 2.05, hasLifeSupportUnit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_medbay_console',
    'cryo_coolant_canister',
    'scifi_wall_locker',
    'holographic_vital_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'industrial_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podLength = clamp(options.podLength, 1.85, 2.45, 2.16);
  const hasLifeSupportUnit = options.hasLifeSupportUnit !== undefined ? Boolean(options.hasLifeSupportUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, podLength, hasLifeSupportUnit, openAmount, nightMode, scale: scaleVal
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
    orbital_white: {
      hull: '#DCE4EC',
      chassis: '#3A424D',
      metal: '#B4C0CC',
      cushion: '#4E5D70',
      pillow: '#66778D',
      glass: '#8FD3F4',
      accent: '#00E5FF',
      tank: '#C8D3DE'
    },
    cryo_cobalt: {
      hull: '#3E5C82',
      chassis: '#28313D',
      metal: '#A6B4C4',
      cushion: '#354355',
      pillow: '#4B5E75',
      glass: '#7ED4F8',
      accent: '#00E5FF',
      tank: '#8EA2BA'
    },
    industrial_amber: {
      hull: '#C98A3C',
      chassis: '#3B3E44',
      metal: '#AEB6BF',
      cushion: '#4E463F',
      pillow: '#675D53',
      glass: '#9CD8EE',
      accent: '#FF9E2C',
      tank: '#B79C73'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const podW = podLength * S;
  const podD = 0.96 * S;
  const footH = 0.052 * S;
  const plinthH = 0.105 * S;
  const tubH = 0.42 * S;
  const tubBotY = footH + plinthH;
  const tubTopY = tubBotY + tubH;
  const wallBorder = 0.088 * S;
  const recessDepth = tubH * 0.72;
  const cavityFloorY = tubTopY - recessDepth;
  const lidH = 0.12 * S;
  const archH = 0.32 * S;
  const lidHingeY = tubTopY;
  const lidHingeZ = -podD * 0.45;
  const lidCenterZ = -lidHingeZ;
  const rTank = 0.088 * S;
  const rHose = 0.022 * S;
  const rPin = 0.018 * S;
  const rGauge = 0.052 * S;
  const towerX = -podW * 0.5 - 0.17 * S;
  const towerW = 0.22 * S;
  const towerD = 0.58 * S;
  const towerH = 0.84 * S;

  const L = strictLayout({
    S, podW, podD, footH, plinthH, tubH, tubBotY, tubTopY,
    wallBorder, recessDepth, cavityFloorY, lidH, archH,
    lidHingeY, lidHingeZ, lidCenterZ,
    rTank, rHose, rPin, rGauge,
    towerX, towerW, towerD, towerH,
    hasLifeSupportUnit
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.35
  });
  const matChassis = makeMat('mat_pod_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.68,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.3
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTank = makeMat('mat_pod_tank', 'metal_hardware', {
    color: pal.tank,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matCushion = makeMat('mat_pod_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matPillow = makeMat('mat_pod_pillow', 'cloth_accent', {
    color: pal.pillow,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matEmissive = makeMat('mat_pod_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matHudDecal = makeCanvasDecal('mat_pod_hud_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#13283D';
    ctx2d.fillRect(24, 24, w - 48, 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CRYO-STASIS // POD-07', 36, 62, w - 72);
    ctx2d.strokeStyle = '#38F2A6';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const midY = 148;
    ctx2d.moveTo(28, midY);
    ctx2d.lineTo(118, midY);
    ctx2d.lineTo(142, midY - 36);
    ctx2d.lineTo(164, midY + 42);
    ctx2d.lineTo(192, midY - 22);
    ctx2d.lineTo(216, midY);
    ctx2d.lineTo(310, midY);
    ctx2d.lineTo(334, midY - 32);
    ctx2d.lineTo(356, midY + 36);
    ctx2d.lineTo(382, midY);
    ctx2d.lineTo(w - 28, midY);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TEMP -18.4C   O2 99%', 36, h - 32, w - 72);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.30,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_pod_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252D38';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(6, 6, 18, h - 12);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('UNIT 07-A', 36, 52, w - 52);
    ctx2d.fillStyle = '#9AC7DE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SLEEP CHAMBER', 36, 86, w - 52);
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.12 });

  const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#151C26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, Math.PI * 0.8, Math.PI * 1.9);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, Math.PI * 1.9, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.58, r * 1.2);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_chassis) matByName.mat_pod_chassis.color.set(p.chassis);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_tank) matByName.mat_pod_tank.color.set(p.tank);
    if (matByName.mat_pod_cushion) matByName.mat_pod_cushion.color.set(p.cushion);
    if (matByName.mat_pod_pillow) matByName.mat_pod_pillow.color.set(p.pillow);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_emissive) {
      matByName.mat_pod_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_pod_emissive, aHex, 0.24);
      setNightEmissive(matByName.mat_pod_emissive, aHex, 1.35);
    }
    if (matByName.mat_pod_hud_decal) {
      setDayEmissive(matByName.mat_pod_hud_decal, aHex, 0.30);
      setNightEmissive(matByName.mat_pod_hud_decal, aHex, 0.95);
    }
  });

  // 1. Stabilizer Feet & Stepped Structural Plinth
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH, 0.18 * S, 0.016 * S, 2, 2.5));
  const footStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH * 0.72, 0.13 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.podW * 0.38);
      const fz = sz * (L.podD * 0.36);
      const foot = makeMesh(`pod_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matChassis);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);
      const collar = makeMesh(`pod_foot_collar_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footStrutGeo, matMetal);
      collar.position.set(fx, L.footH + 0.012 * S, fz);
      animGroup.add(collar);
    }
  }
  footPadGeo.dispose();
  footStrutGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.podW * 0.94, L.plinthH + 0.022 * S, L.podD * 0.90, 0.028 * S, 2, smoothVal, 1.04
  ));
  const plinthMesh = markNamedPart(makeMesh('pod_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Hollow Sleep Chamber Tub
  const tubGeo = makeRecessedPanel(
    L.podW, L.tubH, L.podD, L.wallBorder, L.recessDepth, 0.022 * S, { upAxis: '+y' }
  );
  const tubMesh = markNamedPart(makeMesh('pod_tub_base', tubGeo, matHull));
  tubMesh.position.set(0, L.tubBotY + L.tubH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Armored End Bulkhead Caps (-X head, +X foot) with Native Side Vents
  const endCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S, L.tubH * 0.92, L.podD * 0.88, 0.026 * S, 2, smoothVal
  ));
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'head' : 'foot';
    const cowl = markNamedPart(makeMesh(`pod_bulkhead_${tag}`, endCowlGeo, matChassis));
    cowl.position.set(sx * (L.podW * 0.5 - 0.012 * S), L.tubBotY + L.tubH * 0.48, 0);
    animGroup.add(cowl);

    const ventGeo = makeRecessedPanel(
      0.048 * S, L.tubH * 0.46, L.podD * 0.48, 0.026 * S, 0.022 * S, 0.008 * S,
      { upAxis: sx < 0 ? '-x' : '+x' }
    );
    const vent = makeMesh(`pod_side_vent_${tag}`, ventGeo, matMetal);
    vent.position.set(sx * (L.podW * 0.5 + 0.024 * S), L.tubBotY + L.tubH * 0.48, 0);
    animGroup.add(vent);
    ventGeo.dispose();
  }
  endCowlGeo.dispose();

  // 3. Interior Ergonomic Mattress, Quilted Bolsters, Headrest Pillow & Ambient Light Rails
  const innerW = L.podW - L.wallBorder * 2 - 0.032 * S;
  const innerD = L.podD - L.wallBorder * 2 - 0.032 * S;
  const mattressH = 0.095 * S;
  const mattressGeo = makeRoundedBox(innerW, mattressH, innerD, 0.030 * S, 2, 2.25);
  const mattressMesh = markNamedPart(makeMesh('pod_mattress', mattressGeo, matCushion));
  mattressMesh.position.set(0, L.cavityFloorY + mattressH * 0.45, 0);
  animGroup.add(mattressMesh);
  mattressGeo.dispose();

  const ribGeo = makeRoundedBox(0.14 * S, 0.028 * S, innerD * 0.88, 0.012 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const rx = -innerW * 0.16 + i * (innerW * 0.19);
    const rib = makeMesh(`pod_mattress_bolster_${i + 1}`, ribGeo, matPillow);
    rib.position.set(rx, L.cavityFloorY + mattressH * 0.92, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const pillowGeo = makeRoundedBox(0.32 * S, 0.088 * S, innerD * 0.72, 0.032 * S, 2, 2.15);
  const pillowMesh = markNamedPart(makeMesh('pod_headrest_pillow', pillowGeo, matPillow));
  pillowMesh.position.set(-innerW * 0.36, L.cavityFloorY + mattressH * 0.98, 0);
  pillowMesh.rotation.z = -0.18;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const innerLedGeo = makeRoundedBox(innerW * 0.82, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const led = makeMesh(`pod_inner_led_${sz > 0 ? 'f' : 'b'}`, innerLedGeo, matEmissive, false);
    led.position.set(0, L.tubTopY - 0.055 * S, sz * (innerD * 0.5 + 0.004 * S));
    animGroup.add(led);
  }
  innerLedGeo.dispose();

  // 4. Front Entry Step, Magnetic Latch, Grab Rails & Biometric Control Console
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.56, 0.055 * S, 0.11 * S, 0.014 * S, 2, 2.6));
  const stepMesh = markNamedPart(makeMesh('pod_front_step', stepGeo, matMetal));
  stepMesh.position.set(0.06 * S, L.footH + 0.028 * S, L.podD * 0.5 + 0.022 * S);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.058 * S], [0.095 * S, 0.058 * S], [0.075 * S, -0.058 * S], [-0.075 * S, -0.058 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('pod_front_latch', latchGeo, matMetal));
  latchMesh.position.set(0.06 * S, L.tubTopY - 0.052 * S, L.podD * 0.5 + 0.010 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const statusLed = makeMesh('pod_status_indicator', statusLedGeo, matEmissive, false);
  statusLed.position.set(0.06 * S, L.tubTopY - 0.052 * S, L.podD * 0.5 + 0.024 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  for (const [rIdx, rx] of [[1, -L.podW * 0.16], [2, L.podW * 0.30]]) {
    const railGeo = makeTaperedTube([
      [rx - 0.11 * S, L.tubBotY + L.tubH * 0.36, L.podD * 0.5 - 0.012 * S],
      [rx - 0.11 * S, L.tubBotY + L.tubH * 0.36, L.podD * 0.5 + 0.048 * S],
      [rx + 0.11 * S, L.tubBotY + L.tubH * 0.36, L.podD * 0.5 + 0.048 * S],
      [rx + 0.11 * S, L.tubBotY + L.tubH * 0.36, L.podD * 0.5 - 0.012 * S]
    ], 0.013 * S, 18, lodSeg(8, 6));
    const rail = makeMesh(`pod_front_rail_${rIdx}`, railGeo, matMetal);
    animGroup.add(rail);
    railGeo.dispose();
  }

  // Biometric Telemetry Console on Front-Left Shoulder (-X, +Z)
  const consoleX = -L.podW * 0.32;
  const consolePedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.12 * S, 0.016 * S, 1, 2.6));
  const consolePed = makeMesh('pod_console_mount', consolePedGeo, matChassis);
  consolePed.position.set(consoleX, L.tubBotY + L.tubH * 0.68, L.podD * 0.5 + 0.028 * S);
  animGroup.add(consolePed);
  consolePedGeo.dispose();

  const consoleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.068 * S, 0.018 * S, 2, 2.5));
  const consoleHousing = markNamedPart(makeMesh('pod_control_console', consoleHousingGeo, matChassis));
  consoleHousing.position.set(consoleX, L.tubTopY + 0.025 * S, L.podD * 0.5 + 0.072 * S);
  consoleHousing.rotation.x = -0.42;
  animGroup.add(consoleHousing);
  consoleHousingGeo.dispose();

  mountSurfaceDecal('pod_hud_screen', consoleHousing, matHudDecal, [0.32 * S, 0.165 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: consoleHousing
  });

  mountSurfaceDecal('pod_unit_stencil', tubMesh, matStencilDecal, [0.28 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [L.podW * 0.30, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Mechanical Detail (-Z for Back-3/4 Polish): Hinge Knuckles, Power Bay & Heatsink Fins
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.088 * S, 0.082 * S, 0.014 * S, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.14 * S, lodSeg(10, 6));
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.podW * 0.34], [2, 0], [3, L.podW * 0.34]]) {
    const knuckle = makeMesh(`pod_hinge_knuckle_${hIdx}`, knuckleGeo, matMetal);
    knuckle.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.022 * S);
    animGroup.add(knuckle);
    const pin = makeMesh(`pod_hinge_pin_${hIdx}`, pinGeo, matChassis);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const rearBayGeo = makeRecessedPanel(
    L.podW * 0.42, L.tubH * 0.56, 0.052 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }
  );
  const rearBay = markNamedPart(makeMesh('pod_rear_service_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, L.tubBotY + L.tubH * 0.48, -L.podD * 0.5 - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.tubH * 0.42, 0.046 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const fx = -L.podW * 0.14 + i * (L.podW * 0.056);
    const fin = makeMesh(`pod_rear_heatsink_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.tubBotY + L.tubH * 0.48, -L.podD * 0.5 - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 6. Hinged Vaulted Glass & Armored Frame Canopy Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.24, 0, 0] });

  const lidGlassGeo = makeVaultedChestBox(
    L.podW * 0.90, L.podW * 0.82, L.lidH, L.podD * 0.88, L.podD * 0.80, L.archH,
    { hollow: true, wallThickness: 0.030 * S }
  );
  const lidGlassMesh = markNamedPart(makeMesh('pod_canopy_glass', lidGlassGeo, matGlass, false));
  lidGlassMesh.position.set(0, L.lidH * 0.5, L.lidCenterZ);
  lidOffset.add(lidGlassMesh);
  lidGlassGeo.dispose();

  const endRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.16 * S, 0.14 * S, L.lidH + 0.018 * S, L.podD * 0.92, L.podD * 0.84, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.036 * S }
  ));
  for (const [eIdx, ex] of [[1, -L.podW * 0.42], [2, L.podW * 0.42]]) {
    const endRib = makeMesh(`pod_canopy_end_frame_${eIdx}`, endRibGeo, matHull);
    endRib.position.set(ex, L.lidH * 0.5, L.lidCenterZ);
    lidOffset.add(endRib);
  }
  endRibGeo.dispose();

  const centerArchGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.092 * S, 0.084 * S, L.lidH + 0.022 * S, L.podD * 0.94, L.podD * 0.86, L.archH + 0.022 * S,
    { hollow: true, wallThickness: 0.032 * S }
  ));
  const centerArch = markNamedPart(makeMesh('pod_canopy_arch_rib', centerArchGeo, matMetal));
  centerArch.position.set(0.06 * S, L.lidH * 0.5, L.lidCenterZ);
  lidOffset.add(centerArch);
  centerArchGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.86, 0.032 * S, 0.072 * S, 0.010 * S, 1, 2.6));
  const spineMesh = makeMesh('pod_canopy_crown_spine', spineGeo, matChassis);
  spineMesh.position.set(0, L.lidH + L.archH + 0.014 * S, L.lidCenterZ);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.92, 0.042 * S, 0.048 * S, 0.012 * S, 1, 2.5));
  const lidFrontRim = makeMesh('pod_canopy_front_rim', lidRimGeo, matChassis);
  lidFrontRim.position.set(0, 0.016 * S, L.lidCenterZ + L.podD * 0.44);
  lidOffset.add(lidFrontRim);
  lidRimGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.14 * S, 0.045 * S, L.lidCenterZ + L.podD * 0.45],
    [-0.14 * S, 0.045 * S, L.lidCenterZ + L.podD * 0.52],
    [0.26 * S, 0.045 * S, L.lidCenterZ + L.podD * 0.52],
    [0.26 * S, 0.045 * S, L.lidCenterZ + L.podD * 0.45]
  ], 0.014 * S, 18, lodSeg(8, 6));
  const lidHandle = markNamedPart(makeMesh('pod_canopy_handle', handleGeo, matMetal));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  // Coupled Telescoping Hydraulic Lid Actuators (Left & Right)
  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const px = sx * (L.podW * 0.42);
    buildTelescopingPiston(
      `pod_lid_piston_${sideTag}`,
      animGroup,
      [px, L.tubTopY - 0.14 * S, L.lidHingeZ + 0.14 * S],
      lidOffset,
      [px, L.lidH * 0.65, 0.24 * S],
      [0.018 * S, 0.011 * S],
      { cylinder: matChassis, rod: matMetal },
      { maxStrokeRatio: 1.9 }
    );
  }

  // 7. Optional Structure: External Cryo-Coolant Life-Support Tower (-X Head End, Clear of Lid Sweep)
  if (L.hasLifeSupportUnit) {
    const towerBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.06 * S, 0.08 * S, L.towerD + 0.06 * S, 0.018 * S, 2, 2.5));
    const towerBase = markNamedPart(makeMesh('pod_cryo_tower_base', towerBaseGeo, matChassis));
    towerBase.position.set(L.towerX, 0.04 * S, 0);
    animGroup.add(towerBase);
    towerBaseGeo.dispose();

    const towerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.026 * S, 2, smoothVal));
    const towerBody = markNamedPart(makeMesh('pod_cryo_tower', towerBodyGeo, matHull));
    towerBody.position.set(L.towerX, 0.06 * S + L.towerH * 0.5, 0);
    animGroup.add(towerBody);
    towerBodyGeo.dispose();

    // Bridge Manifold Connecting Tower to Pod Head Bulkhead
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.34 * S, 0.016 * S, 1, 2.6));
    const bridgeMesh = makeMesh('pod_cryo_bridge', bridgeGeo, matChassis);
    bridgeMesh.position.set(-L.podW * 0.5 - 0.04 * S, L.tubBotY + L.tubH * 0.46, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // Dual Pressurized Cryo-Coolant Cylinders (Watertight Lathe Profile)
    const tankH = 0.52 * S;
    const tankGeo = makeLatheProfile([
      [0, 0],
      [L.rTank * 0.86, 0],
      [L.rTank, 0.04 * S],
      [L.rTank, tankH - 0.06 * S],
      [L.rTank * 0.72, tankH - 0.015 * S],
      [L.rTank * 0.38, tankH],
      [0, tankH]
    ], lodSeg(16, 10));
    const tankCapGeo = new THREE.CylinderGeometry(L.rTank * 0.44, L.rTank * 0.44, 0.055 * S, lodSeg(12, 8));
    for (const [tIdx, tz] of [[1, -0.15 * S], [2, 0.15 * S]]) {
      const tank = markNamedPart(makeMesh(`pod_cryo_tank_${tIdx}`, tankGeo, matTank));
      tank.position.set(L.towerX - L.towerW * 0.32, 0.18 * S, tz);
      animGroup.add(tank);
      const cap = makeMesh(`pod_cryo_tank_cap_${tIdx}`, tankCapGeo, matMetal);
      cap.position.set(L.towerX - L.towerW * 0.32, 0.18 * S + tankH + 0.015 * S, tz);
      animGroup.add(cap);
    }
    tankGeo.dispose();
    tankCapGeo.dispose();

    // Tower Coolant Level Emissive Strip & Circular Pressure Gauge
    const towerLedGeo = makeRoundedBox(0.022 * S, 0.34 * S, 0.048 * S, 0.006 * S, 1, 2.4);
    const towerLed = makeMesh('pod_cryo_level_led', towerLedGeo, matEmissive, false);
    towerLed.position.set(L.towerX, 0.54 * S, L.towerD * 0.5 + 0.004 * S);
    animGroup.add(towerLed);
    towerLedGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge * 1.12, 0],
      [L.rGauge * 1.12, 0.026 * S],
      [L.rGauge * 0.96, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(16, 10));
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('pod_pressure_gauge', gaugeBezelGeo, matMetal);
    gaugeBezel.position.set(L.towerX, 0.78 * S, L.towerD * 0.5 - 0.006 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('pod_pressure_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: gaugeBezel
    });

    // Dual Braided Flexible Cryo Hoses Routing Into Head Bulkhead
    for (const [hIdx, hz] of [[1, -0.15 * S], [2, 0.15 * S]]) {
      const hoseGeo = makeTaperedTube([
        [L.towerX - L.towerW * 0.32, 0.18 * S + tankH + 0.035 * S, hz],
        [L.towerX - 0.02 * S, L.towerH + 0.11 * S, hz],
        [-L.podW * 0.5 - 0.05 * S, L.tubTopY + 0.06 * S, hz * 0.85],
        [-L.podW * 0.5 + 0.03 * S, L.tubTopY - 0.08 * S, hz * 0.75]
      ], L.rHose, 20, lodSeg(8, 6));
      const hose = makeMesh(`pod_cryo_hose_${hIdx}`, hoseGeo, matChassis);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + mattressH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.028 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [consoleX, L.tubTopY + 0.14 * S, L.podD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(tubMesh, {
    name: 'col_pod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidGlassMesh, {
    name: 'col_pod_canopy',
    type: 'box',
    parentNode: lidOffset,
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