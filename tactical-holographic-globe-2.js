// Asset: tactical_holographic_globe | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Tactical holographic command globe pedestal with rotary calibration collar, floating globe core, gimbal rings, and telemetry console.

export const meta = {
  id: 'tactical_holographic_globe',
  name: 'Tactical Holographic Globe',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'holographic_display', 'command_console', 'pipe_ports'],
  sceneTags: ['scifi', 'tactical', 'hologram', 'globe', 'command', 'machinery', 'space'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left side power/coolant conduit flange',
    port_b: 'Right side power/coolant conduit flange',
    vfx_origin: 'Center of the floating holographic globe for pulse or alert VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_navy',
      options: ['orbital_navy', 'stealth_graphite', 'frontier_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    emitterCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasOrbitalRings: {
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
      label: 'Orbital Command Globe',
      values: { colorway: 'orbital_navy', accentColor: '', globeRadius: 0.42, emitterCount: 4, hasOrbitalRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Projector',
      values: { colorway: 'stealth_graphite', accentColor: '', globeRadius: 0.32, emitterCount: 3, hasOrbitalRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Fleet War Table',
      values: { colorway: 'frontier_brass', accentColor: '', globeRadius: 0.54, emitterCount: 6, hasOrbitalRings: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Ops Active Mode',
      values: { colorway: 'orbital_navy', accentColor: '#00E5FF', globeRadius: 0.44, emitterCount: 4, hasOrbitalRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Tactical Beacon',
      values: { colorway: 'stealth_graphite', accentColor: '#FF9E2C', globeRadius: 0.48, emitterCount: 5, hasOrbitalRings: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_comms_terminal',
    'tactical_command_chair',
    'starship_wall_display',
    'armored_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_navy', 'stealth_graphite', 'frontier_brass'], 'orbital_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.32, 0.54, 0.42);
  const emitterCount = clampInt(options.emitterCount, 3, 6, 4);
  const hasOrbitalRings = options.hasOrbitalRings !== undefined ? Boolean(options.hasOrbitalRings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, emitterCount, hasOrbitalRings, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_navy: {
      armor: '#36465C',
      frame: '#232B36',
      base: '#1E232B',
      machined: '#B8C4D0',
      holo: '#00E5FF',
      alert: '#FF9E2C'
    },
    stealth_graphite: {
      armor: '#3A414A',
      frame: '#252A32',
      base: '#1B1F26',
      machined: '#8E99A8',
      holo: '#38BDF8',
      alert: '#FF3B6B'
    },
    frontier_brass: {
      armor: '#4A433B',
      frame: '#2D2926',
      base: '#211E1C',
      machined: '#D4A24C',
      holo: '#2EE6A6',
      alert: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_navy;
  const holoHex = resolveHex(accentColor, pal.holo);

  const rBase = 0.66 * S;
  const baseH = 0.14 * S;
  const pedH = 0.62 * S;
  const deckH = 0.14 * S;
  const deckY = baseH + pedH + deckH;
  const rPedestal = 0.34 * S;
  const rDeck = 0.56 * S;
  const rCollar = 0.42 * S;
  const rGlobe = globeRadius * S;
  const rInnerRing = rGlobe + 0.085 * S;
  const rOuterRing = rGlobe + 0.165 * S;
  const globeY = deckY + rGlobe + 0.24 * S;
  const consoleZ = rDeck + 0.18 * S;
  const consoleY = deckY - 0.02 * S;
  const mastX = 0.58 * S;
  const mastZ = -0.52 * S;

  const L = strictLayout({
    S, rBase, baseH, pedH, deckH, deckY,
    rPedestal, rDeck, rCollar, rGlobe, rInnerRing, rOuterRing, globeY,
    consoleZ, consoleY, mastX, mastZ, emitterCount, hasOrbitalRings
  });

  const matBase = makeMat('mat_holo_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_holo_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_holo_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.70,
    weathering: roleProfile.weatheringPreset
  });
  const matMachined = makeMat('mat_holo_machined', 'metal_hardware', {
    color: pal.machined, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matHoloShell = makeMat('mat_holo_shell', 'glass_clear', {
    color: holoHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    aoAxis: 'radial_y',
    emissive: holoHex, emissiveIntensity: nightMode ? 0.65 : 0.22,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.22,
    nightEmissive: holoHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
    color: holoHex, roughness: 0.12, metalness: 0.08,
    aoAxis: 'radial_y',
    emissive: holoHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.42,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_holo_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.14, metalness: 0.10,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.60 : 0.45,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.45,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.60
  });

  const matConsoleScreen = makeCanvasDecal('mat_holo_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.28)';
    ctx2d.lineWidth = 2;
    for (let x = 36; x < w - 24; x += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 20); ctx2d.lineTo(x, h - 20); ctx2d.stroke();
    }
    for (let y = 36; y < h - 20; y += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(20, y); ctx2d.lineTo(w - 20, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(w * 0.28, h * 0.54, h * 0.28, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(w * 0.28, h * 0.54, h * 0.14, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = pal.alert;
    ctx2d.beginPath(); ctx2d.arc(w * 0.34, h * 0.44, 7, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.beginPath(); ctx2d.arc(w * 0.22, h * 0.62, 6, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = holoHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SECTOR 04-A', w * 0.50, 56, w * 0.44);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('ORBIT SYNC: LOCKED', w * 0.50, 96, w * 0.44);
    ctx2d.fillStyle = pal.alert;
    ctx2d.fillText('TARGETS: 04 ACTIVE', w * 0.50, 130, w * 0.44);
    ctx2d.fillStyle = holoHex;
    for (let b = 0; b < 6; b++) {
      const bh = 24 + ((b * 19) % 44);
      ctx2d.fillRect(w * 0.52 + b * 28, h - 32 - bh, 18, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.32,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_holo_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.machined;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.alert;
    ctx2d.fillRect(16, 16, w - 32, 26);
    ctx2d.fillStyle = '#161B22';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HIGH OUTPUT EMITTER', 26, 35, w - 52);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MK-IV HOLO-CORE', 26, 78, w - 52);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('PWR 440V · GYRO SYNC', 26, 108, w - 52);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });

  const matDialGauge = makeCanvasDecal('mat_holo_dial_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = pal.alert;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.25,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_navy;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_holo_base) matByName.mat_holo_base.color.set(p.base);
    if (matByName.mat_holo_armor) matByName.mat_holo_armor.color.set(p.armor);
    if (matByName.mat_holo_frame) matByName.mat_holo_frame.color.set(p.frame);
    if (matByName.mat_holo_machined) matByName.mat_holo_machined.color.set(p.machined);
    if (matByName.mat_holo_shell) {
      matByName.mat_holo_shell.color.set(hHex);
      setDayEmissive(matByName.mat_holo_shell, hHex, 0.22);
      setNightEmissive(matByName.mat_holo_shell, hHex, 0.65);
    }
    if (matByName.mat_holo_core) {
      matByName.mat_holo_core.color.set(hHex);
      setDayEmissive(matByName.mat_holo_core, hHex, 0.42);
      setNightEmissive(matByName.mat_holo_core, hHex, 1.50);
    }
    if (matByName.mat_holo_alert) {
      matByName.mat_holo_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_holo_alert, p.alert, 0.45);
      setNightEmissive(matByName.mat_holo_alert, p.alert, 1.60);
    }
    if (matByName.mat_holo_console_screen) {
      setDayEmissive(matByName.mat_holo_console_screen, hHex, 0.32);
      setNightEmissive(matByName.mat_holo_console_screen, hHex, 1.15);
    }
    if (matByName.mat_holo_dial_gauge) {
      setDayEmissive(matByName.mat_holo_dial_gauge, hHex, 0.25);
      setNightEmissive(matByName.mat_holo_dial_gauge, hHex, 1.10);
    }
  });

  // 1. Armored Plinth & Central Pedestal
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseH * 0.55],
    [L.rBase * 0.90, L.baseH],
    [0, L.baseH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('holo_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.baseH - 0.02 * S],
    [L.rPedestal * 1.18, L.baseH - 0.02 * S],
    [L.rPedestal * 1.12, L.baseH + 0.08 * S],
    [L.rPedestal * 0.86, L.baseH + L.pedH * 0.45],
    [L.rPedestal * 0.94, L.baseH + L.pedH * 0.85],
    [L.rDeck * 0.94, L.baseH + L.pedH + 0.02 * S],
    [0, L.baseH + L.pedH + 0.02 * S]
  ], 16);
  const pedMesh = markNamedPart(makeMesh('holo_pedestal_column', pedGeo, matArmor));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Upper Flared Emitter Deck with Recessed Optical Well
  const deckGeo = makeLatheProfile([
    [0, L.baseH + L.pedH],
    [L.rDeck * 0.92, L.baseH + L.pedH],
    [L.rDeck, L.baseH + L.pedH + L.deckH * 0.45],
    [L.rDeck * 0.96, L.deckY],
    [L.rCollar * 0.88, L.deckY],
    [L.rCollar * 0.78, L.deckY - 0.055 * S],
    [0, L.deckY - 0.055 * S]
  ], 20);
  const deckMesh = markNamedPart(makeMesh('holo_emitter_deck', deckGeo, matArmor));
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Central Recessed Optical Projector Lens
  const lensFrameGeo = makeLatheProfile([
    [0, L.deckY - 0.058 * S],
    [0.24 * S, L.deckY - 0.058 * S],
    [0.24 * S, L.deckY - 0.015 * S],
    [0.19 * S, L.deckY - 0.010 * S],
    [0, L.deckY - 0.010 * S]
  ], 16);
  const lensFrame = markNamedPart(makeMesh('holo_lens_housing', lensFrameGeo, matFrame));
  animGroup.add(lensFrame);
  lensFrameGeo.dispose();

  const lensCoreGeo = makeLatheProfile([
    [0, L.deckY - 0.022 * S],
    [0.175 * S, L.deckY - 0.022 * S],
    [0.165 * S, L.deckY + 0.012 * S],
    [0.08 * S, L.deckY + 0.024 * S],
    [0, L.deckY + 0.028 * S]
  ], 16);
  const lensCore = markNamedPart(makeMesh('holo_lens_emitter', lensCoreGeo, matHoloCore, false));
  animGroup.add(lensCore);
  lensCoreGeo.dispose();

  // 2. Radial Stabilizer Feet, Buttresses & Projector Emitter Arms (driven by emitterCount)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.24 * S, 0.022 * S, 2, 2.5));
  const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.09 * S, L.pedH * 0.88], [0, L.pedH * 0.96]],
    0.085 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.11 * S, 0.15 * S, 0.016 * S, 2, 2.5));
  const tipGeo = new THREE.CylinderGeometry(0.022 * S, 0.030 * S, 0.055 * S, 10);

  for (let i = 0; i < L.emitterCount; i++) {
    const ang = (i / L.emitterCount) * Math.PI * 2 + Math.PI * 0.25;
    const cx = Math.sin(ang);
    const cz = Math.cos(ang);

    const foot = makeMesh(`holo_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(cx * (L.rBase - 0.02 * S), 0.055 * S, cz * (L.rBase - 0.02 * S));
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`holo_foot_bolt_${i + 1}`, boltGeo, matMachined);
    bolt.position.set(cx * (L.rBase + 0.045 * S), 0.115 * S, cz * (L.rBase + 0.045 * S));
    bolt.rotation.y = ang;
    animGroup.add(bolt);

    const buttress = makeMesh(`holo_buttress_${i + 1}`, buttressGeo, matFrame);
    buttress.position.set(cx * (L.rPedestal * 0.92), L.baseH - 0.015 * S, cz * (L.rPedestal * 0.92));
    buttress.rotation.y = ang - Math.PI * 0.5;
    animGroup.add(buttress);

    const nozzle = makeMesh(`holo_emitter_nozzle_${i + 1}`, nozzleGeo, matArmor);
    nozzle.position.set(cx * (L.rDeck - 0.03 * S), L.deckY + 0.032 * S, cz * (L.rDeck - 0.03 * S));
    nozzle.rotation.set(-0.34, ang, 0, 'YXZ');
    animGroup.add(nozzle);

    const tip = makeMesh(`holo_emitter_tip_${i + 1}`, tipGeo, matHoloCore, false);
    tip.position.set(cx * (L.rDeck - 0.085 * S), L.deckY + 0.072 * S, cz * (L.rDeck - 0.085 * S));
    tip.rotation.set(0.75, ang, 0, 'YXZ');
    animGroup.add(tip);
  }
  footGeo.dispose();
  boltGeo.dispose();
  buttressGeo.dispose();
  nozzleGeo.dispose();
  tipGeo.dispose();

  // 3. Front Cantilevered Tactical Control Console (+Z side, clear of globe sweep)
  makeStrutBetween(
    'holo_console_arm_l',
    [-0.14 * S, L.baseH + L.pedH * 0.68, L.rPedestal * 0.78],
    [-0.16 * S, L.consoleY - 0.04 * S, L.consoleZ - 0.03 * S],
    [0.038 * S, 0.032 * S],
    matFrame,
    { embed: 0.035 * S, parent: animGroup }
  );
  makeStrutBetween(
    'holo_console_arm_r',
    [0.14 * S, L.baseH + L.pedH * 0.68, L.rPedestal * 0.78],
    [0.16 * S, L.consoleY - 0.04 * S, L.consoleZ - 0.03 * S],
    [0.038 * S, 0.032 * S],
    matFrame,
    { embed: 0.035 * S, parent: animGroup }
  );

  const consoleGroup = new THREE.Group();
  consoleGroup.name = 'holo_console_group';
  consoleGroup.position.set(0, L.consoleY, L.consoleZ);
  consoleGroup.rotation.x = 0.42;
  animGroup.add(consoleGroup);

  const consoleBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.54 * S, 0.095 * S, 0.30 * S, 0.036 * S, 0.022 * S, 0.014 * S, { upAxis: '+y' }));
  const consoleBody = markNamedPart(makeMesh('holo_console_body', consoleBodyGeo, matArmor));
  consoleGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  mountSurfaceDecal('holo_console_display', consoleBody, matConsoleScreen, [0.44 * S, 0.20 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.022 * S,
    parent: consoleGroup
  });

  const btnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (let b = 0; b < 4; b++) {
    const bx = (-0.15 + b * 0.075) * S;
    const btn = makeMesh(`holo_console_btn_${b + 1}`, btnGeo, b === 3 ? matAlert : matMachined, false);
    btn.position.set(bx, 0.052 * S, 0.125 * S);
    consoleGroup.add(btn);
  }
  btnGeo.dispose();

  const stickBase = makeMesh('holo_console_stick_base', new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.022 * S, 10), matFrame);
  stickBase.position.set(0.19 * S, 0.052 * S, 0.115 * S);
  const stickShaft = makeMesh('holo_console_stick_shaft', new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.068 * S, 8), matMachined);
  stickShaft.position.set(0.19 * S, 0.088 * S, 0.115 * S);
  const stickCap = makeMesh('holo_console_stick_cap', new THREE.SphereGeometry(0.018 * S, 10, 8), matAlert, false);
  stickCap.position.set(0.19 * S, 0.124 * S, 0.115 * S);
  consoleGroup.add(stickBase, stickShaft, stickCap);

  // 4. Rear Cooling Radiator, Pipe Ports & Asymmetric Telemetry Mast (-Z Back-3/4 Polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.20 * S, 0.024 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('holo_rear_manifold', rearBoxGeo, matFrame));
  rearBox.position.set(0, L.baseH + L.pedH * 0.50, -(L.rPedestal + 0.04 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  mountSurfaceDecal('holo_rear_spec_plate', rearBox, matRearPlate, [0.30 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [0, 0.09 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const finGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`holo_cooling_fin_${f + 1}`, finGeo, matMachined);
    fin.position.set(0, L.baseH + 0.11 * S + f * 0.052 * S, -(L.rPedestal + 0.145 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Side Pipe Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0.065 * S, 0],
    [0.125 * S, 0],
    [0.125 * S, 0.034 * S],
    [0.095 * S, 0.034 * S],
    [0.095 * S, 0.14 * S],
    [0.065 * S, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`holo_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rPedestal * 0.96), L.baseH + L.pedH * 0.42, -0.06 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Side Analog Pressure/Gyro Gauge Housing
  const dialHousingGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.048 * S],
    [0.082 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 16);
  const dialHousing = makeMesh('holo_side_gauge_housing', dialHousingGeo, matMachined);
  dialHousing.rotation.z = Math.PI * 0.5;
  dialHousing.position.set(-(L.rPedestal * 0.94), L.baseH + L.pedH * 0.72, 0.02 * S);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  mountSurfaceDecal('holo_side_gauge_face', dialHousing, matDialGauge, [0.145 * S, 0.145 * S], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Side Telemetry Transceiver Mast (outside 360° gimbal sweep)
  const mastBaseGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.088 * S, 0.11 * S],
    [0.052 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 12);
  const mastBase = markNamedPart(makeMesh('holo_comm_mast_base', mastBaseGeo, matFrame));
  mastBase.position.set(L.mastX, 0, L.mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  makeStrutBetween(
    'holo_comm_mast_bridge',
    [L.rBase * 0.65, 0.07 * S, -L.rBase * 0.58],
    [L.mastX, 0.07 * S, L.mastZ],
    [0.042 * S, 0.036 * S],
    matFrame,
    { embed: 0.03 * S, parent: animGroup }
  );
  makeStrutBetween(
    'holo_comm_mast_pole',
    [L.mastX, 0.14 * S, L.mastZ],
    [L.mastX, L.deckY + 0.58 * S, L.mastZ],
    [0.028 * S, 0.018 * S],
    matMachined,
    { embed: 0.02 * S, parent: animGroup }
  );
  const mastBeacon = makeMesh('holo_comm_beacon', new THREE.OctahedronGeometry(0.038 * S, 0), matAlert, false);
  mastBeacon.position.set(L.mastX, L.deckY + 0.61 * S, L.mastZ);
  animGroup.add(mastBeacon);

  // 5. Mechanical Rotary Calibration Collar (`rotor_pivot`)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY + 0.012 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(24, L.rCollar, L.rCollar * 0.88, 0.44),
    0.032 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const cogRing = markNamedPart(makeMesh('holo_calibration_collar', cogRingGeo, matMachined));
  rotorPivot.add(cogRing);
  cogRingGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.072 * S, 0.008 * S, 1, 2.4));
  for (let p = 0; p < 4; p++) {
    const pa = (p / 4) * Math.PI * 2;
    const prism = makeMesh(`holo_collar_prism_${p + 1}`, prismGeo, matFrame);
    prism.position.set(Math.sin(pa) * (L.rCollar * 0.80), 0.024 * S, Math.cos(pa) * (L.rCollar * 0.80));
    prism.rotation.y = pa;
    rotorPivot.add(prism);
  }
  prismGeo.dispose();

  // Volumetric Projection Cone (floating VFX)
  const beamGeo = new THREE.CylinderGeometry(L.rGlobe * 0.72, 0.16 * S, L.globeY - L.deckY - L.rGlobe * 0.45, 20, 1, true);
  const beamMesh = makeMesh('holo_projection_beam', beamGeo, matHoloShell, false);
  beamMesh.position.set(0, L.deckY + (L.globeY - L.deckY - L.rGlobe * 0.45) * 0.5 + 0.015 * S, 0);
  beamMesh.userData.allowFloat = true;
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // 6. Floating Holographic Globe (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.024, bobHz: 0.65 }
  }));

  const globeShellGeo = new THREE.SphereGeometry(L.rGlobe, 24, 18);
  const globeShell = markNamedPart(makeMesh('holo_globe_shell', globeShellGeo, matHoloShell, false));
  globeShell.userData.allowFloat = true;
  corePivot.add(globeShell);
  globeShellGeo.dispose();

  const innerCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rGlobe * 0.34, 1));
  const innerCore = makeMesh('holo_globe_inner_core', innerCoreGeo, matHoloCore, false);
  innerCore.userData.allowFloat = true;
  corePivot.add(innerCore);
  innerCoreGeo.dispose();

  // Latitude & Longitude Holographic Wireframe Rings
  const latSpecs = [
    { name: 'holo_lat_equator', y: 0, r: L.rGlobe * 1.015, tube: 0.0085 * S },
    { name: 'holo_lat_north', y: L.rGlobe * 0.50, r: L.rGlobe * 0.875, tube: 0.0065 * S },
    { name: 'holo_lat_south', y: -L.rGlobe * 0.50, r: L.rGlobe * 0.875, tube: 0.0065 * S }
  ];
  for (const ls of latSpecs) {
    const rGeo = new THREE.TorusGeometry(ls.r, ls.tube, 8, 28);
    rGeo.rotateX(Math.PI * 0.5);
    const rMesh = makeMesh(ls.name, rGeo, matHoloCore, false);
    rMesh.position.y = ls.y;
    rMesh.userData.allowFloat = true;
    corePivot.add(rMesh);
    rGeo.dispose();
  }

  const lonGeo = new THREE.TorusGeometry(L.rGlobe * 1.012, 0.0062 * S, 8, 28);
  for (let m = 0; m < 3; m++) {
    const mMesh = makeMesh(`holo_lon_meridian_${m + 1}`, lonGeo, matHoloCore, false);
    mMesh.rotation.y = (m / 3) * Math.PI;
    mMesh.userData.allowFloat = true;
    corePivot.add(mMesh);
  }
  lonGeo.dispose();

  // Tactical Target Beacons pinned on Globe Surface
  const pinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const pinCoords = [
    [0.52, 0.38],
    [-0.85, 0.22],
    [2.15, -0.30],
    [-2.40, 0.55]
  ];
  for (let t = 0; t < pinCoords.length; t++) {
    const [az, el] = pinCoords[t];
    const rPin = L.rGlobe * 1.06;
    const px = Math.cos(el) * Math.sin(az) * rPin;
    const py = Math.sin(el) * rPin;
    const pz = Math.cos(el) * Math.cos(az) * rPin;
    const pin = makeMesh(`holo_target_pin_${t + 1}`, pinGeo, matAlert, false);
    pin.position.set(px, py, pz);
    pin.userData.allowFloat = true;
    corePivot.add(pin);
  }
  pinGeo.dispose();

  // 7. Inner Gimbal Orbital Ring (`ring_inner_pivot`)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.globeY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.34, 0, 0.22] });

  const innerTrackGeo = new THREE.TorusGeometry(L.rInnerRing, 0.009 * S, 8, 36);
  innerTrackGeo.rotateX(Math.PI * 0.5);
  const innerTrack = markNamedPart(makeMesh('holo_inner_orbital_ring', innerTrackGeo, matHoloCore, false));
  innerTrack.userData.allowFloat = true;
  ringInnerTilt.add(innerTrack);
  innerTrackGeo.dispose();

  const satGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
  for (const [si, sa] of [[1, 0], [2, Math.PI]]) {
    const sat = makeMesh(`holo_inner_sat_${si}`, satGeo, matAlert, false);
    sat.position.set(Math.sin(sa) * L.rInnerRing, 0, Math.cos(sa) * L.rInnerRing);
    sat.userData.allowFloat = true;
    ringInnerTilt.add(sat);
  }
  satGeo.dispose();

  // 8. Optional Outer Tactical Orbital Ring & Upper Arc Brackets (`hasOrbitalRings`)
  if (L.hasOrbitalRings) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.globeY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOuterTilt = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [-0.18, 0, -0.14] });

    const outerTrackGeo = new THREE.TorusGeometry(L.rOuterRing, 0.011 * S, 8, 40);
    outerTrackGeo.rotateX(Math.PI * 0.5);
    const outerTrack = markNamedPart(makeMesh('holo_outer_orbital_ring', outerTrackGeo, matHoloCore, false));
    outerTrack.userData.allowFloat = true;
    ringOuterTilt.add(outerTrack);
    outerTrackGeo.dispose();

    const tickGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.048 * S, 0.004 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
      const ka = (k / 4) * Math.PI * 2;
      const tick = makeMesh(`holo_outer_reticle_${k + 1}`, tickGeo, matAlert, false);
      tick.position.set(Math.sin(ka) * L.rOuterRing, 0, Math.cos(ka) * L.rOuterRing);
      tick.rotation.y = ka;
      tick.userData.allowFloat = true;
      ringOuterTilt.add(tick);
    }
    tickGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rPedestal * 0.96 + 0.14 * S), L.baseH + L.pedH * 0.42, -0.06 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rPedestal * 0.96 + 0.14 * S, L.baseH + L.pedH * 0.42, -0.06 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh, consoleBody, rearBox], {
    name: 'col_holo_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(corePivot, {
    name: 'col_holo_globe',
    type: 'sphere',
    parentNode: corePivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}