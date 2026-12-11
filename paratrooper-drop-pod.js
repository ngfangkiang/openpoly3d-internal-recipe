// Asset: paratrooper_drop_pod | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical single-trooper armored drop pod with twin clamshell blast doors, hollow crash-seat cabin,
// shock-absorber landing struts, retro-thrusters, drogue-chute canister, and deployable airbrakes.

export const meta = {
  id: 'paratrooper_drop_pod',
  name: 'Paratrooper Drop Pod',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'spawn_pod', 'customizable_colorway'],
  sceneTags: ['paratrooper', 'drop_pod', 'military', 'tactical', 'scifi', 'capsule', 'deployment', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside armored cabin cavity for a deploying trooper or supply crate',
    top_stack: 'Top drogue-parachute canister deck for relay beacons or cargo packs',
    slot_1: 'Interior left-wall tactical clamp for a rifle, carbine, or medkit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_airborne',
      options: ['olive_airborne', 'orbital_slate', 'arctic_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.00,
      max: 2.70,
      step: 0.05
    },
    hasAirbrakes: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Airborne Olive Pod',
      values: { colorway: 'olive_airborne', accentColor: '', podHeight: 2.35, hasAirbrakes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Drop',
      values: { colorway: 'orbital_slate', accentColor: '', podHeight: 2.00, hasAirbrakes: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deployed Assault',
      values: { colorway: 'olive_airborne', accentColor: '', podHeight: 2.70, hasAirbrakes: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Drop',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', podHeight: 2.40, hasAirbrakes: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arctic Recon Open',
      values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', podHeight: 2.25, hasAirbrakes: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_supply_crate',
    'airborne_signal_beacon',
    'parachute_cargo_pallet',
    'portable_radar_relay'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_airborne', 'orbital_slate', 'arctic_recon'], 'olive_airborne');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 2.00, 2.70, 2.35);
  const hasAirbrakes = options.hasAirbrakes !== undefined ? Boolean(options.hasAirbrakes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasAirbrakes, openAmount, nightMode, scale: scaleVal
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
    olive_airborne: {
      armor: '#4C5B44',
      frame: '#2E343B',
      heatshield: '#433A34',
      hardware: '#B8C4D0',
      cushion: '#5A4634',
      hazard: '#E6B84C',
      glow: '#FF9E2C'
    },
    orbital_slate: {
      armor: '#465264',
      frame: '#262C35',
      heatshield: '#3A373C',
      hardware: '#C4D0DC',
      cushion: '#3C4552',
      hazard: '#F2B83B',
      glow: '#00E5FF'
    },
    arctic_recon: {
      armor: '#C2CCD6',
      frame: '#343E4A',
      heatshield: '#484E56',
      hardware: '#98A4B2',
      cushion: '#4C5866',
      hazard: '#FF7A2F',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_airborne;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = podHeight * S;
  const padH = 0.062 * S;
  const baseBotY = 0.14 * S;
  const shieldH = 0.28 * S;
  const rShieldBot = 0.50 * S;
  const rShieldTop = 0.68 * S;
  const cabinBotY = baseBotY + shieldH;
  const cabinH = totalH * 0.54;
  const cabinTopY = cabinBotY + cabinH;
  const cabinW = 1.12 * S;
  const cabinD = 1.06 * S;
  const wallT = 0.088 * S;
  const capH = Math.max(0.28 * S, totalH - cabinTopY - 0.22 * S);
  const capTopY = cabinTopY + capH;
  const chuteH = 0.22 * S;
  const rChute = 0.30 * S;
  const legSpreadR = 0.86 * S;
  const doorThick = 0.056 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, totalH, padH, baseBotY, shieldH, rShieldBot, rShieldTop,
    cabinBotY, cabinH, cabinTopY, cabinW, cabinD, wallT,
    capH, capTopY, chuteH, rChute, legSpreadR, doorThick, smooth
  });

  const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.62,
    microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matHeatshield = makeMat('mat_pod_heatshield', 'stone_mineral', {
    color: pal.heatshield, roughness: 0.88, metalness: 0.06,
    microKind: 'stone', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCushion = makeMat('mat_pod_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matHazard = makeMat('mat_pod_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.50, metalness: 0.14
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_pod_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDoorStencil = makeCanvasDecal('mat_pod_door_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.hazard;
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(22 + i * 38, h - 22);
      ctx2d.lineTo(40 + i * 38, h - 22);
      ctx2d.lineTo(56 + i * 38, h - 46);
      ctx2d.lineTo(38 + i * 38, h - 46);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP-07', w * 0.5, h * 0.36, w - 48);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AIRBORNE', w * 0.5, h * 0.62, w - 48);
  }, { width: 256, height: 192, roughness: 0.48, metalness: 0.12 });

  const matChuteDecal = makeCanvasDecal('mat_pod_chute_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHUTE', w * 0.5, h * 0.44, w * 0.54);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DEPLOY', w * 0.5, h * 0.60, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  const matConsoleDecal = makeCanvasDecal('mat_pod_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALT: 0000M', 24, 48, w - 48);
    ctx2d.fillText('LOCK: SAFE', 24, 92, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 126, w - 64, 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('READY FOR EXIT', 24, 174, w - 48);
  }, {
    width: 256, height: 208, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_airborne;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_heatshield) matByName.mat_pod_heatshield.color.set(p.heatshield);
    if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
    if (matByName.mat_pod_cushion) matByName.mat_pod_cushion.color.set(p.cushion);
    if (matByName.mat_pod_hazard) matByName.mat_pod_hazard.color.set(p.hazard);
    if (matByName.mat_pod_beacon) {
      matByName.mat_pod_beacon.color.set(g);
      setDayEmissive(matByName.mat_pod_beacon, g, 0.26);
      setNightEmissive(matByName.mat_pod_beacon, g, 1.55);
    }
    if (matByName.mat_pod_console_screen) {
      setDayEmissive(matByName.mat_pod_console_screen, g, 0.35);
      setNightEmissive(matByName.mat_pod_console_screen, g, 1.15);
    }
  });

  // 1. Ablative Heatshield Base & Shock Collar
  const shieldGeo = makeLatheProfile([
    [0, 0],
    [L.rShieldBot * 0.72, 0.015 * S],
    [L.rShieldBot, 0.055 * S],
    [L.rShieldTop * 0.96, L.shieldH * 0.58],
    [L.rShieldTop, L.shieldH * 0.88],
    [L.rShieldTop * 0.92, L.shieldH],
    [0, L.shieldH]
  ], 16);
  const heatshieldMesh = markNamedPart(makeMesh('pod_heatshield_base', shieldGeo, matHeatshield));
  heatshieldMesh.position.set(0, L.baseBotY, 0);
  animGroup.add(heatshieldMesh);
  shieldGeo.dispose();

  const shockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cabinW + 0.08 * S, 0.095 * S, L.cabinD + 0.08 * S, 0.024 * S, 2, L.smooth
  ));
  const shockCollar = markNamedPart(makeMesh('pod_shock_collar', shockCollarGeo, matFrame));
  shockCollar.position.set(0, L.cabinBotY + 0.01 * S, 0);
  animGroup.add(shockCollar);
  shockCollarGeo.dispose();

  // 2. Four Splayed Shock-Absorber Landing Legs (Clear of +Z Exit)
  const legAnglesDeg = [46, -46, 136, -136];
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.padH, 0.26 * S, 0.018 * S, 2, 2.5));
  const hipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.16 * S, 0.018 * S, 1, 2.6));
  const knuckleGeo = new THREE.SphereGeometry(0.044 * S, 8, 6);

  for (let i = 0; i < legAnglesDeg.length; i++) {
    const rad = (legAnglesDeg[i] * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);
    const padX = dx * L.legSpreadR;
    const padZ = dz * L.legSpreadR;
    const hipX = dx * (L.rShieldTop * 0.88);
    const hipZ = dz * (L.rShieldTop * 0.88);
    const hipY = L.baseBotY + L.shieldH * 0.72;
    const upperX = dx * (L.cabinW * 0.49);
    const upperZ = dz * (L.cabinD * 0.49);
    const upperY = L.cabinBotY + 0.34 * S;

    const footPad = makeMesh(`pod_landing_pad_${i + 1}`, footGeo, matFrame);
    footPad.position.set(padX, L.padH * 0.5, padZ);
    footPad.rotation.y = rad;
    animGroup.add(footPad);

    const hipMount = makeMesh(`pod_leg_mount_${i + 1}`, hipMountGeo, matFrame);
    hipMount.position.set(hipX, hipY, hipZ);
    hipMount.rotation.y = rad;
    animGroup.add(hipMount);

    const mainStrut = makeStrutBetween(
      `pod_leg_strut_${i + 1}`,
      [hipX, hipY, hipZ],
      [padX, L.padH * 0.72, padZ],
      [0.042 * S, 0.032 * S],
      matHardware,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    mainStrut.userData.partRole = 'landing_gear';

    const midX = (hipX + padX) * 0.52;
    const midY = (hipY + L.padH) * 0.52;
    const midZ = (hipZ + padZ) * 0.52;
    const braceStrut = makeStrutBetween(
      `pod_leg_brace_${i + 1}`,
      [upperX, upperY, upperZ],
      [midX, midY, midZ],
      [0.026 * S, 0.022 * S],
      matFrame,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    braceStrut.userData.partRole = 'landing_gear';

    const knuckle = makeMesh(`pod_leg_knuckle_${i + 1}`, knuckleGeo, matHazard);
    knuckle.position.set(midX, midY, midZ);
    animGroup.add(knuckle);
  }
  footGeo.dispose();
  hipMountGeo.dispose();
  knuckleGeo.dispose();

  // 3. Hollow Armored Cabin Hull (+Z Open Cavity)
  const cabinGeo = makeRecessedPanel(
    L.cabinW, L.cabinH, L.cabinD, L.wallT, L.cabinD - L.wallT, 0.032 * S, { upAxis: '+z' }
  );
  const cabinMesh = markNamedPart(makeMesh('pod_cabin_hull', cabinGeo, matArmor));
  cabinMesh.position.set(0, L.cabinBotY + L.cabinH * 0.5, 0);
  animGroup.add(cabinMesh);
  cabinGeo.dispose();

  // Side armored cheek fairings (stepped proud to avoid coplanar overlap)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.072 * S, L.cabinH * 0.84, L.cabinD * 0.78, 0.020 * S, 2, L.smooth, 0.90
  ));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.042 * S, 0.058 * S, L.cabinD * 0.84, 0.012 * S, 1, 2.6
  ));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = makeMesh(`pod_side_cheek_${tag}`, cheekGeo, matArmor);
    cheek.position.set(sgn * (L.cabinW * 0.5 + 0.024 * S), L.cabinBotY + L.cabinH * 0.50, -0.02 * S);
    animGroup.add(cheek);

    for (const [ri, ryFrac] of [[1, 0.24], [2, 0.76]]) {
      const rib = makeMesh(`pod_side_rib_${tag}_${ri}`, ribGeo, matFrame);
      rib.position.set(sgn * (L.cabinW * 0.5 + 0.048 * S), L.cabinBotY + L.cabinH * ryFrac, -0.02 * S);
      animGroup.add(rib);
    }
  }
  cheekGeo.dispose();
  ribGeo.dispose();

  // Rear dorsal manifold, cooling louvers & propellant canisters (Back-3/4 Polish)
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cabinW * 0.62, L.cabinH * 0.86, 0.14 * S, 0.024 * S, 2, L.smooth
  ));
  const backSpine = markNamedPart(makeMesh('pod_rear_manifold', backSpineGeo, matFrame));
  backSpine.position.set(0, L.cabinBotY + L.cabinH * 0.50, -L.cabinD * 0.5 - 0.055 * S);
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabinW * 0.48, 0.036 * S, 0.045 * S, 0.008 * S, 1, 2.5);
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`pod_rear_louver_${lv + 1}`, louverGeo, matArmor);
    louver.position.set(0, L.cabinBotY + L.cabinH * (0.28 + lv * 0.14), -L.cabinD * 0.5 - 0.125 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0.02 * S],
    [0.074 * S, 0.07 * S],
    [0.074 * S, L.cabinH * 0.56],
    [0.058 * S, L.cabinH * 0.62],
    [0, L.cabinH * 0.64]
  ], 12);
  for (const sgn of [-1, 1]) {
    const tank = makeMesh(`pod_rear_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matHardware);
    tank.position.set(sgn * (L.cabinW * 0.36), L.cabinBotY + L.cabinH * 0.18, -L.cabinD * 0.5 - 0.08 * S);
    animGroup.add(tank);

    const conduitGeo = makeTaperedTube([
      [sgn * (L.cabinW * 0.36), L.cabinBotY + L.cabinH * 0.78, -L.cabinD * 0.5 - 0.08 * S],
      [sgn * (L.cabinW * 0.30), L.cabinBotY + L.cabinH * 0.90, -L.cabinD * 0.5 - 0.12 * S],
      [sgn * (L.cabinW * 0.18), L.cabinTopY + 0.04 * S, -L.cabinD * 0.42]
    ], 0.018 * S, 10, 8);
    animGroup.add(makeMesh(`pod_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matFrame));
    conduitGeo.dispose();
  }
  tankGeo.dispose();

  // 4. Interior Crash-Seat, 4-Point Harness, Backlit Console & Weapon Rack
  const innerBackZ = -L.cabinD * 0.5 + L.wallT;
  const innerFloorY = L.cabinBotY + L.wallT;

  const seatBaseGeo = makeRoundedBox(0.52 * S, 0.12 * S, 0.42 * S, 0.026 * S, 2, 2.4);
  const seatBase = markNamedPart(makeMesh('pod_crash_seat', seatBaseGeo, matCushion));
  seatBase.position.set(0, innerFloorY + 0.18 * S, innerBackZ + 0.24 * S);
  animGroup.add(seatBase);
  seatBaseGeo.dispose();

  const seatPedestalGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.28 * S, 0.016 * S, 1, 2.5);
  const seatPedestal = makeMesh('pod_seat_pedestal', seatPedestalGeo, matFrame);
  seatPedestal.position.set(0, innerFloorY + 0.07 * S, innerBackZ + 0.22 * S);
  animGroup.add(seatPedestal);
  seatPedestalGeo.dispose();

  const seatBackGeo = makeRoundedBox(0.50 * S, L.cabinH * 0.52, 0.11 * S, 0.026 * S, 2, 2.4);
  const seatBack = makeMesh('pod_seat_backrest', seatBackGeo, matCushion);
  seatBack.position.set(0, innerFloorY + 0.22 * S + L.cabinH * 0.26, innerBackZ + 0.08 * S);
  animGroup.add(seatBack);
  seatBackGeo.dispose();

  const headrestGeo = makeRoundedBox(0.30 * S, 0.18 * S, 0.10 * S, 0.024 * S, 2, 2.3);
  const headrest = makeMesh('pod_seat_headrest', headrestGeo, matCushion);
  headrest.position.set(0, innerFloorY + 0.28 * S + L.cabinH * 0.54, innerBackZ + 0.09 * S);
  animGroup.add(headrest);
  headrestGeo.dispose();

  for (const sgn of [-1, 1]) {
    const strapGeo = makeTaperedTube([
      [sgn * 0.14 * S, innerFloorY + 0.22 * S + L.cabinH * 0.48, innerBackZ + 0.145 * S],
      [sgn * 0.11 * S, innerFloorY + 0.22 * S + L.cabinH * 0.26, innerBackZ + 0.165 * S],
      [sgn * 0.06 * S, innerFloorY + 0.26 * S, innerBackZ + 0.20 * S]
    ], 0.022 * S, 8, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] });
    animGroup.add(makeMesh(`pod_harness_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matHazard));
    strapGeo.dispose();
  }

  // Right interior wall tactical telemetry console
  const consoleBoxGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.34 * S, 0.014 * S, 1, 2.6);
  const consoleBox = makeMesh('pod_interior_console', consoleBoxGeo, matFrame);
  consoleBox.position.set(-L.cabinW * 0.5 + L.wallT + 0.036 * S, innerFloorY + L.cabinH * 0.46, 0.06 * S);
  animGroup.add(consoleBox);
  consoleBoxGeo.dispose();

  mountSurfaceDecal('pod_console_display', consoleBox, matConsoleDecal, [0.28 * S, 0.22 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Left interior wall tactical weapon rack clamp
  const rackRailGeo = makeRoundedBox(0.045 * S, 0.52 * S, 0.08 * S, 0.010 * S, 1, 2.6);
  const rackRail = makeMesh('pod_weapon_rack', rackRailGeo, matHardware);
  rackRail.position.set(L.cabinW * 0.5 - L.wallT - 0.022 * S, innerFloorY + L.cabinH * 0.44, 0.04 * S);
  animGroup.add(rackRail);
  rackRailGeo.dispose();

  // 5. Twin Articulated Clamshell Armored Blast Doors (hinge_mechanism)
  const doorW = L.cabinW * 0.5 - 0.012 * S;
  const doorH = L.cabinH - 0.04 * S;
  const doorOpenRad = openAmount * 1.68;

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    doorW, doorH, L.doorThick, 0.016 * S, 2, L.smooth
  ));
  const viewportFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    doorW * 0.58, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.6
  ));
  const viewportGlassGeo = makeRoundedBox(doorW * 0.46, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.055 * S], [0.026 * S, -0.055 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.24 * S, 0.028 * S, 0.008 * S, 1, 2.6));

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const limits = sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] };
    const doorPivot = markNamedPart(mountPivotAtLocal(
      pivotName,
      animGroup,
      [sgn * (L.cabinW * 0.5 - 0.008 * S), L.cabinBotY + L.cabinH * 0.5, L.cabinD * 0.5 + 0.006 * S],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: limits,
        defaultOpenRatio: openAmount
      }
    ));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * doorOpenRad, 0]
    });

    const localCenterX = -sgn * (doorW * 0.5);
    const doorMesh = markNamedPart(makeMesh(`pod_blast_door_${tag}`, doorPanelGeo, matArmor));
    doorMesh.position.set(localCenterX, 0, L.doorThick * 0.5);
    doorOffset.add(doorMesh);

    const vpFrame = makeMesh(`pod_door_viewport_frame_${tag}`, viewportFrameGeo, matFrame);
    vpFrame.position.set(localCenterX, doorH * 0.24, L.doorThick + 0.008 * S);
    doorOffset.add(vpFrame);

    const vpGlass = makeMesh(`pod_door_viewport_glass_${tag}`, viewportGlassGeo, matGlass, false);
    vpGlass.position.set(localCenterX, doorH * 0.24, L.doorThick + 0.016 * S);
    doorOffset.add(vpGlass);

    const lockBar = makeMesh(`pod_door_lock_${tag}`, lockBarGeo, matHardware);
    lockBar.position.set(-sgn * (doorW - 0.036 * S), 0, L.doorThick + 0.012 * S);
    doorOffset.add(lockBar);

    for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
      const knuckle = makeMesh(`pod_door_hinge_${tag}_${hi}`, hingeBarrelGeo, matHardware);
      knuckle.position.set(0, hy, L.doorThick * 0.45);
      doorOffset.add(knuckle);
    }

    if (sgn > 0) {
      mountSurfaceDecal('pod_door_l_stencil', doorMesh, matDoorStencil, [doorW * 0.72, doorW * 0.54], {
        face: '+z',
        offsetUV: [0, -doorH * 0.14],
        surfaceOffset: 0.0045 * S,
        parent: doorOffset
      });
    }
  }
  doorPanelGeo.dispose();
  viewportFrameGeo.dispose();
  viewportGlassGeo.dispose();
  hingeBarrelGeo.dispose();
  lockBarGeo.dispose();

  // 6. Upper Tapered Nosecap, Drogue Parachute Canister & Retro-Thrusters
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cabinW * 0.98, L.capH, L.cabinD * 0.96, 0.045 * S, 2, L.smooth, 0.66
  ));
  const capMesh = markNamedPart(makeMesh('pod_upper_shroud', capGeo, matArmor));
  capMesh.position.set(0, L.cabinTopY + L.capH * 0.5 - 0.02 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const chuteGeo = makeLatheProfile([
    [0, 0],
    [L.rChute * 1.08, 0],
    [L.rChute * 1.08, 0.04 * S],
    [L.rChute, 0.06 * S],
    [L.rChute * 0.96, L.chuteH * 0.85],
    [L.rChute * 0.86, L.chuteH],
    [0, L.chuteH]
  ], 16);
  const chuteMesh = markNamedPart(makeMesh('pod_parachute_canister', chuteGeo, matFrame));
  chuteMesh.position.set(0, L.capTopY - 0.03 * S, 0);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  mountSurfaceDecal('pod_chute_top_stencil', chuteMesh, matChuteDecal, [L.rChute * 1.50, L.rChute * 1.50], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tieRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 6, 12);
  for (let t = 0; t < 4; t++) {
    const a = (t * Math.PI) / 2 + Math.PI / 4;
    const ring = makeMesh(`pod_chute_ring_${t + 1}`, tieRingGeo, matHardware);
    ring.position.set(Math.sin(a) * (L.rChute * 1.02), L.capTopY + L.chuteH * 0.42, Math.cos(a) * (L.rChute * 1.02));
    ring.rotation.y = a;
    animGroup.add(ring);
  }
  tieRingGeo.dispose();

  // Four angled retro-thruster bells around upper shoulder
  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.036 * S, 0.04 * S],
    [0.068 * S, 0.14 * S],
    [0.056 * S, 0.14 * S],
    [0, 0.06 * S]
  ], 12);
  for (let n = 0; n < 4; n++) {
    const a = ((45 + n * 90) * Math.PI) / 180;
    const nozzle = makeMesh(`pod_retro_thruster_${n + 1}`, nozzleGeo, matHardware);
    nozzle.position.set(Math.sin(a) * (L.cabinW * 0.44), L.cabinTopY + L.capH * 0.46, Math.cos(a) * (L.cabinD * 0.42));
    nozzle.rotation.set(Math.cos(a) * 0.62, 0, -Math.sin(a) * 0.62);
    animGroup.add(nozzle);
  }
  nozzleGeo.dispose();

  // 7. Hero Asymmetry: Left Shoulder Comms Whip + Recovery Beacon, Right External Med Canister
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.055 * S], [0.042 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);
  const beaconBase = makeMesh('pod_beacon_mast', beaconBaseGeo, matFrame);
  beaconBase.position.set(L.cabinW * 0.34, L.capTopY - 0.03 * S, -0.18 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconBulb = markNamedPart(makeMesh('pod_recovery_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
  beaconBulb.position.set(L.cabinW * 0.34, L.capTopY + 0.068 * S, -0.18 * S);
  animGroup.add(beaconBulb);

  const whipGeo = makeTaperedTube([
    [L.cabinW * 0.38, L.capTopY - 0.04 * S, -0.24 * S],
    [L.cabinW * 0.41, L.capTopY + 0.24 * S, -0.28 * S],
    [L.cabinW * 0.43, L.capTopY + 0.48 * S, -0.34 * S]
  ], [0.014 * S, 0.008 * S, 0.004 * S], 10, 6);
  animGroup.add(makeMesh('pod_comms_antenna', whipGeo, matHardware));
  whipGeo.dispose();

  const medCanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.30 * S, 0.16 * S, 0.022 * S, 2, 2.4));
  const medCan = markNamedPart(makeMesh('pod_side_med_canister', medCanGeo, matHazard));
  medCan.position.set(-(L.cabinW * 0.5 + 0.082 * S), L.cabinBotY + L.cabinH * 0.48, 0.14 * S);
  animGroup.add(medCan);
  medCanGeo.dispose();

  // 8. Optional Deployable Side Airbrake Stabilizer Fins (structure knob)
  if (hasAirbrakes) {
    const finPts = [
      [0, 0],
      [0.28 * S, -0.04 * S],
      [0.24 * S, -0.46 * S],
      [0.04 * S, -0.52 * S],
      [0, -0.46 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const brakeFlare = 0.18 + openAmount * 0.42;

    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const abPivot = markNamedPart(mountPivotAtLocal(
        `airbrake_${tag}_pivot`,
        animGroup,
        [sgn * (L.cabinW * 0.44), L.cabinTopY + L.capH * 0.62, -0.06 * S],
        {
          role: 'airbrake_flap',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['z'],
          limitsDeg: sgn > 0 ? { z: [0, 55] } : { z: [-55, 0] },
          defaultOpenRatio: openAmount
        }
      ));
      const abOffset = makeOffsetGroup(abPivot, `airbrake_${tag}_offset`, {
        rot: [0, 0, sgn * brakeFlare]
      });
      const finMesh = makeMesh(`pod_airbrake_fin_${tag}`, finGeo, matFrame);
      if (sgn < 0) finMesh.rotation.y = Math.PI;
      abOffset.add(finMesh);
    }
    finGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.34 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['character_driver', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY + L.chuteH - 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabinW * 0.5 - L.wallT - 0.055 * S, innerFloorY + L.cabinH * 0.44, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drop_pod_body',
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