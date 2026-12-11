// Asset: cryogenic_stasis_chamber | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Vertical sci-fi cryo stasis pod with twin curved clamshell doors, biometric console, and optional LN2 tanks.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lever_pivot, core_pivot) | Sockets: interior_socket, top_stack, slot_1.

export const meta = {
  id: 'cryogenic_stasis_chamber',
  name: 'Cryogenic Stasis Chamber',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'checkpoint_spawn', 'customizable_colorway'],
  sceneTags: ['scifi', 'cryo', 'stasis', 'chamber', 'pod', 'lab', 'trigger', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stasis chamber floor emitter pad for occupant, relic, or cryo mist VFX',
    top_stack: 'Top center of overhead cryo-crown for beacon, antenna, or status signifier',
    slot_1: 'Right-side telemetry console tray for datapad, keycard, or tool pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_lab',
      options: ['arctic_lab', 'orbital_titanium', 'quarantine_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chamberHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.85,
      max: 2.55,
      step: 0.05
    },
    hasCryoCanisters: {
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
      label: 'Arctic Lab Stasis Pod',
      values: { colorway: 'arctic_lab', accentColor: '', chamberHeight: 2.20, hasCryoCanisters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Pod',
      values: { colorway: 'orbital_titanium', accentColor: '', chamberHeight: 1.85, hasCryoCanisters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Space Bio Vault',
      values: { colorway: 'orbital_titanium', accentColor: '', chamberHeight: 2.55, hasCryoCanisters: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Cryo Stasis',
      values: { colorway: 'arctic_lab', accentColor: '#00E5FF', chamberHeight: 2.25, hasCryoCanisters: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quarantine Open Pod',
      values: { colorway: 'quarantine_hazard', accentColor: '#FF9E2C', chamberHeight: 2.05, hasCryoCanisters: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_coolant_canister',
    'lab_biometric_terminal',
    'hazmat_airlock_door',
    'medical_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_lab', 'orbital_titanium', 'quarantine_hazard'], 'arctic_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chamberHeight = clamp(options.chamberHeight, 1.85, 2.55, 2.20);
  const hasCryoCanisters = options.hasCryoCanisters !== undefined ? Boolean(options.hasCryoCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chamberHeight, hasCryoCanisters, openAmount, nightMode, scale: scaleVal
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
    arctic_lab: {
      shell: '#E8EEF4', trim: '#47586E', metal: '#B8C4D0', dark: '#2E3540',
      rubber: '#262B33', cushion: '#3B4D63', tank: '#C8DCE8', glass: '#8FD3F4',
      lever: '#D93B4B', glow: '#00E5FF'
    },
    orbital_titanium: {
      shell: '#6E7987', trim: '#3A414C', metal: '#D4A24C', dark: '#252A33',
      rubber: '#1F232A', cushion: '#4A3F35', tank: '#5A6775', glass: '#9BE2F8',
      lever: '#E04B3A', glow: '#38D9FF'
    },
    quarantine_hazard: {
      shell: '#DCE0D8', trim: '#D99B26', metal: '#9BA6B2', dark: '#2C3138',
      rubber: '#23272C', cushion: '#3D4542', tank: '#B8C0B4', glass: '#A8E6CF',
      lever: '#D63838', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = chamberHeight * S;
  const baseH = 0.24 * S;
  const crownH = 0.25 * S;
  const cavityH = totalH - baseH - crownH;
  const rPod = 0.45 * S;
  const plinthW = 1.20 * S;
  const plinthD = 1.14 * S;
  const hingeX = rPod + 0.018 * S;
  const hingeZ = 0.06 * S;
  const cavityMidY = baseH + cavityH * 0.5;
  const crownY = baseH + cavityH;
  const consoleX = -hingeX - 0.30 * S;
  const consoleZ = -0.14 * S;
  const consoleH = 1.08 * S;
  const rTank = 0.115 * S;
  const tankH = Math.min(cavityH * 0.72, 1.18 * S);
  const rDial = 0.048 * S;
  const rCore = 0.065 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, baseH, crownH, cavityH, rPod, plinthW, plinthD,
    hingeX, hingeZ, cavityMidY, crownY, consoleX, consoleZ, consoleH,
    rTank, tankH, rDial, rCore, smooth, hasCryoCanisters, openAmount
  });

  const matShell = makeMat('mat_cryo_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cryo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.14, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_cryo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDark = makeMat('mat_cryo_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_cryo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCushion = makeMat('mat_cryo_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matTank = makeMat('mat_cryo_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.58, microKind: 'metal'
  });
  const matLever = makeMat('mat_cryo_lever_grip', 'cloth_accent', {
    color: pal.lever, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_cryo_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B4A66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CRYO-04 // STASIS', 28, 52, w - 56);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('-196.4 C', 28, 112, 240);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('VITALS NOMINAL', 280, 108, w - 308);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const waveY = 176;
    ctx2d.moveTo(28, waveY);
    for (let i = 0; i < 14; i++) {
      const x = 28 + i * 32;
      const y = i % 4 === 2 ? waveY - 34 : (i % 4 === 3 ? waveY + 18 : waveY);
      ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(28 + i * 74, 214, 58, 18);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_cryo_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    for (let i = -2; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 34, 0);
      ctx2d.lineTo(i * 34 + 18, 0);
      ctx2d.lineTo(i * 34 - 8, 28);
      ctx2d.lineTo(i * 34 - 26, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LN2 // -196C', 18, 72, w - 36);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('UNIT-04 STASIS BAY', 18, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  const matGaugeDecal = makeCanvasDecal('mat_cryo_pressure_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E3540';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00A8CC';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.75, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1D232A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + h * 0.28, w * 0.5);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_lab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cryo_shell) matByName.mat_cryo_shell.color.set(p.shell);
    if (matByName.mat_cryo_trim) matByName.mat_cryo_trim.color.set(p.trim);
    if (matByName.mat_cryo_metal) matByName.mat_cryo_metal.color.set(p.metal);
    if (matByName.mat_cryo_dark) matByName.mat_cryo_dark.color.set(p.dark);
    if (matByName.mat_cryo_rubber) matByName.mat_cryo_rubber.color.set(p.rubber);
    if (matByName.mat_cryo_cushion) matByName.mat_cryo_cushion.color.set(p.cushion);
    if (matByName.mat_cryo_tank) matByName.mat_cryo_tank.color.set(p.tank);
    if (matByName.mat_cryo_lever_grip) matByName.mat_cryo_lever_grip.color.set(p.lever);
    if (matByName.mat_cryo_glass) matByName.mat_cryo_glass.color.set(p.glass);
    if (matByName.mat_cryo_glow) {
      matByName.mat_cryo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cryo_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cryo_glow, gHex, 1.45);
    }
    if (matByName.mat_cryo_telemetry_screen) {
      setDayEmissive(matByName.mat_cryo_telemetry_screen, gHex, 0.35);
      setNightEmissive(matByName.mat_cryo_telemetry_screen, gHex, 1.15);
    }
  });

  const octPts = (hw, hd, cut) => [
    [-hw + cut, -hd], [hw - cut, -hd], [hw, -hd + cut], [hw, hd - cut],
    [hw - cut, hd], [-hw + cut, hd], [-hw, hd - cut], [-hw, -hd + cut]
  ];

  // 1. Primary Base Plinth & Floor Stasis Emitter Deck
  const padGeo = makeBeveledExtrude(octPts(L.plinthW * 0.5, L.plinthD * 0.5, 0.22 * S), 0.045 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  });
  const padMesh = markNamedPart(makeMesh('cryo_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, 0.0225 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.plinthW * 0.475, L.plinthD * 0.475, 0.21 * S), L.baseH - 0.04 * S, 0.018 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('cryo_base_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, 0.04 * S + (L.baseH - 0.04 * S) * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.plinthW * 0.62, 0.065 * S, 0.14 * S, 0.014 * S, 2, L.smooth);
  const frontStep = markNamedPart(makeMesh('cryo_front_step', collarGeo, matTrim));
  frontStep.position.set(0, 0.055 * S, L.plinthD * 0.48 + 0.03 * S);
  animGroup.add(frontStep);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.16 * S, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cryo_stabilizer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.plinthW * 0.44), 0.055 * S, sz * (L.plinthD * 0.42));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const emitterDeckGeo = makeLatheProfile([
    [0, 0], [L.rPod * 0.96, 0], [L.rPod * 0.98, 0.035 * S],
    [L.rPod * 0.88, 0.052 * S], [L.rPod * 0.62, 0.052 * S], [L.rPod * 0.56, 0.040 * S], [0, 0.040 * S]
  ], 24);
  const emitterDeck = markNamedPart(makeMesh('cryo_floor_emitter_deck', emitterDeckGeo, matDark));
  emitterDeck.position.set(0, L.baseH - 0.008 * S, 0);
  animGroup.add(emitterDeck);
  emitterDeckGeo.dispose();

  const floorRingGeo = new THREE.TorusGeometry(L.rPod * 0.72, 0.014 * S, 8, 28);
  const floorRing = makeMesh('cryo_floor_glow_ring', floorRingGeo, matGlow, false);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.set(0, L.baseH + 0.044 * S, 0);
  animGroup.add(floorRing);
  floorRingGeo.dispose();

  // 2. Hollow Faceted Rear Bulkhead Alcove, Hinge Pilasters & Interior Cryo-Cradle
  const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.cavityH + 0.04 * S, 0.105 * S, 0.018 * S, 2, L.smooth));
  const rearWall = markNamedPart(makeMesh('cryo_rear_bulkhead', rearWallGeo, matShell));
  rearWall.position.set(0, L.cavityMidY, -L.rPod - 0.01 * S);
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const flankLen = Math.hypot(L.hingeX - 0.24 * S, L.hingeZ + L.rPod);
  const flankYaw = Math.atan2(L.hingeZ + L.rPod, L.hingeX - 0.24 * S);
  const flankGeo = bakeConvexEdgeHighlight(makeRoundedBox(flankLen + 0.06 * S, L.cavityH + 0.03 * S, 0.088 * S, 0.015 * S, 2, L.smooth));
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.cavityH + 0.05 * S, 0.115 * S, 0.016 * S, 2, L.smooth));
  const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.095 * S, 12);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flank = makeMesh(`cryo_flank_wall_${tag}`, flankGeo, matTrim);
    flank.position.set(sx * (0.24 * S + L.hingeX) * 0.5, L.cavityMidY, (L.hingeZ - L.rPod) * 0.5);
    flank.rotation.y = -sx * flankYaw;
    flank.userData.aoOccluder = false;
    animGroup.add(flank);

    const pilaster = markNamedPart(makeMesh(`cryo_hinge_pilaster_${tag}`, pilasterGeo, matTrim));
    pilaster.position.set(sx * L.hingeX, L.cavityMidY, L.hingeZ);
    animGroup.add(pilaster);

    for (const [kIdx, ky] of [[1, L.baseH + L.cavityH * 0.20], [2, L.baseH + L.cavityH * 0.80]]) {
      const knuckle = makeMesh(`cryo_hinge_knuckle_${tag}_${kIdx}`, knuckleGeo, matMetal);
      knuckle.position.set(sx * (L.hingeX + 0.01 * S), ky, L.hingeZ + 0.045 * S);
      animGroup.add(knuckle);

      const riv = makeMesh(`cryo_pilaster_rivet_${tag}_${kIdx}`, rivetGeo, matMetal);
      riv.position.set(sx * (L.hingeX + 0.048 * S), ky, L.hingeZ);
      animGroup.add(riv);
    }
  }
  flankGeo.dispose(); pilasterGeo.dispose(); knuckleGeo.dispose();

  // Back-3/4 External Spine Ribs & Hazard Stencil Plate
  const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cavityH * 0.94, 0.068 * S, 0.012 * S, 2, L.smooth));
  for (const [rIdx, rx] of [[1, -0.17 * S], [2, 0], [3, 0.17 * S]]) {
    const rib = makeMesh(`cryo_rear_spine_rib_${rIdx}`, spineRibGeo, matDark);
    rib.position.set(rx, L.cavityMidY, -L.rPod - 0.068 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.026 * S, 0.008 * S, 1, L.smooth));
  const rearPlate = markNamedPart(makeMesh('cryo_rear_service_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.baseH + L.cavityH * 0.42, -L.rPod - 0.105 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('cryo_rear_hazard_decal', rearPlate, matHazardDecal, [0.26 * S, 0.13 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Interior Sculpted Cryo-Cradle Backrest, Headrest & Shoulder Clamps
  const cradleBackGeo = makeRoundedBox(0.38 * S, L.cavityH * 0.72, 0.095 * S, 0.028 * S, 2, L.smooth, 0.92);
  const cradleBack = markNamedPart(makeMesh('cryo_interior_cradle', cradleBackGeo, matCushion));
  cradleBack.position.set(0, L.baseH + L.cavityH * 0.46, -L.rPod + 0.072 * S);
  animGroup.add(cradleBack);
  cradleBackGeo.dispose();

  const headrestGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.085 * S, 0.032 * S, 2, L.smooth);
  const headrest = makeMesh('cryo_interior_headrest', headrestGeo, matCushion);
  headrest.position.set(0, L.baseH + L.cavityH * 0.78, -L.rPod + 0.095 * S);
  animGroup.add(headrest);
  headrestGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.14 * S, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const shClamp = makeMesh(`cryo_shoulder_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matMetal);
    shClamp.position.set(sx * 0.19 * S, L.baseH + L.cavityH * 0.66, -L.rPod + 0.12 * S);
    animGroup.add(shClamp);
  }
  clampGeo.dispose();

  // 3. Overhead Cryo-Crown Canopy, Recessed Top Louvers & Energy Core Pivot
  const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.rPod + 0.11 * S, L.rPod + 0.10 * S, 0.18 * S), L.crownH * 0.62, 0.018 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const crownBase = markNamedPart(makeMesh('cryo_crown_canopy', crownBaseGeo, matShell));
  crownBase.position.set(0, L.crownY + L.crownH * 0.31, 0);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const crownTopGeo = makeRecessedPanel(0.68 * S, L.crownH * 0.42, 0.64 * S, 0.075 * S, 0.055 * S, 0.014 * S, { upAxis: '+y' });
  const crownTop = markNamedPart(makeMesh('cryo_crown_vent_bay', crownTopGeo, matTrim));
  crownTop.position.set(0, L.crownY + L.crownH * 0.79, -0.02 * S);
  animGroup.add(crownTop);
  crownTopGeo.dispose();

  const louverGeo = makeRoundedBox(0.46 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, L.smooth);
  for (const [lIdx, lz] of [[1, -0.14 * S], [2, -0.02 * S], [3, 0.10 * S]]) {
    const louver = makeMesh(`cryo_top_louver_${lIdx}`, louverGeo, matDark);
    louver.position.set(0, L.totalH - 0.032 * S, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const beaconRingGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.075 * S, 0.045 * S], [0, 0.045 * S]
  ], 16);
  const beaconBase = makeMesh('cryo_beacon_collar', beaconRingGeo, matMetal);
  beaconBase.position.set(0, L.crownY + L.crownH * 0.62, L.rPod * 0.62);
  animGroup.add(beaconBase);
  beaconRingGeo.dispose();

  const beaconDome = makeMesh('cryo_status_beacon', new THREE.SphereGeometry(0.052 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), matGlow, false);
  beaconDome.position.set(0, L.crownY + L.crownH * 0.62 + 0.035 * S, L.rPod * 0.62);
  animGroup.add(beaconDome);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY - 0.015 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('cryo_emitter_core', coreCrystalGeo, matGlow, false));
  coreCrystal.scale.set(1.0, 1.35, 1.0);
  coreCrystal.position.set(0, -L.rCore * 0.85, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreHaloGeo = new THREE.TorusGeometry(L.rPod * 0.66, 0.013 * S, 8, 28);
  const coreHalo = makeMesh('cryo_upper_glow_ring', coreHaloGeo, matGlow, false);
  coreHalo.rotation.x = Math.PI / 2;
  coreHalo.position.set(0, 0.004 * S, 0);
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  // 4. Twin Articulated Curved Stasis Clamshell Doors (Zeroed Rest Pose, Full-Arc Clearance)
  const buildClamshellDoor = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * L.hingeX, L.cavityMidY, L.hingeZ], {
      role: 'pod_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 85] } : { y: [-85, 0] },
      defaultOpenRatio: openAmount
    }));
    const openRad = sgn * openAmount * 1.38;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });

    const doorH = L.cavityH - 0.025 * S;
    const midX = -sgn * (L.hingeX * 0.44);
    const midZ = L.rPod * 0.72 - L.hingeZ;
    const endX = -sgn * (L.hingeX - 0.008 * S);
    const endZ = L.rPod * 0.94 - L.hingeZ;

    const segs = [
      { tag: 'outer', x0: 0, z0: 0, x1: midX, z1: midZ },
      { tag: 'inner', x0: midX, z0: midZ, x1: endX, z1: endZ }
    ];

    for (const seg of segs) {
      const dx = seg.x1 - seg.x0;
      const dz = seg.z1 - seg.z0;
      const segW = Math.hypot(dx, dz);
      const yaw = Math.atan2(-dz, dx);
      const cx = (seg.x0 + seg.x1) * 0.5;
      const cz = (seg.z0 + seg.z1) * 0.5;

      const paneGeo = makeRoundedBox(segW - 0.02 * S, doorH - 0.18 * S, 0.018 * S, 0.004 * S, 1, L.smooth);
      const pane = makeMesh(`cryo_door_${side}_glass_${seg.tag}`, paneGeo, matGlass, false);
      pane.position.set(cx, 0, cz);
      pane.rotation.y = yaw;
      doorOffset.add(pane);
      paneGeo.dispose();

      const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(segW + 0.012 * S, 0.088 * S, 0.044 * S, 0.010 * S, 1, L.smooth));
      for (const [rTag, ry] of [['top', doorH * 0.5 - 0.044 * S], ['bot', -doorH * 0.5 + 0.044 * S]]) {
        const rail = makeMesh(`cryo_door_${side}_rail_${seg.tag}_${rTag}`, railGeo, matMetal);
        rail.position.set(cx, ry, cz);
        rail.rotation.y = yaw;
        doorOffset.add(rail);
      }
      railGeo.dispose();
    }

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, doorH - 0.01 * S, 0.046 * S, 0.008 * S, 1, L.smooth));
    const midMullion = makeMesh(`cryo_door_${side}_mullion`, mullionGeo, matDark);
    midMullion.position.set(midX, 0, midZ);
    doorOffset.add(midMullion);

    const latchStile = makeMesh(`cryo_door_${side}_latch_stile`, mullionGeo, matMetal);
    latchStile.position.set(endX, 0, endZ);
    doorOffset.add(latchStile);
    mullionGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, L.smooth));
    const handle = makeMesh(`cryo_door_${side}_handle`, handleGeo, matTrim);
    handle.position.set(endX + sgn * 0.026 * S, -0.04 * S, endZ + 0.032 * S);
    doorOffset.add(handle);
    handleGeo.dispose();
  };

  buildClamshellDoor('l');
  buildClamshellDoor('r');

  // 5. Asymmetric Right-Side Telemetry Console & Articulated Release Lever
  const consoleGroup = makeGroup('cryo_telemetry_console_group');
  animGroup.add(consoleGroup);

  const bridgeGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.22 * S, 0.012 * S, 1, L.smooth);
  const consoleBridge = makeMesh('cryo_console_cable_bridge', bridgeGeo, matRubber);
  consoleBridge.position.set((L.consoleX - L.hingeX) * 0.5 + 0.04 * S, 0.04 * S, L.consoleZ);
  consoleGroup.add(consoleBridge);
  bridgeGeo.dispose();

  const pedFootGeo = makeRoundedBox(0.36 * S, 0.07 * S, 0.34 * S, 0.014 * S, 2, L.smooth);
  const pedFoot = makeMesh('cryo_console_base', pedFootGeo, matDark);
  pedFoot.position.set(L.consoleX, 0.035 * S, L.consoleZ);
  consoleGroup.add(pedFoot);
  pedFootGeo.dispose();

  const pedColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.consoleH - 0.16 * S, 0.22 * S, 0.020 * S, 2, L.smooth, 0.88));
  const pedCol = markNamedPart(makeMesh('cryo_console_pedestal', pedColGeo, matShell));
  pedCol.position.set(L.consoleX, 0.06 * S + (L.consoleH - 0.16 * S) * 0.5, L.consoleZ);
  consoleGroup.add(pedCol);
  pedColGeo.dispose();

  const headHousingGeo = makeRecessedPanel(0.42 * S, 0.28 * S, 0.14 * S, 0.032 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const headHousing = markNamedPart(makeMesh('cryo_console_monitor', headHousingGeo, matTrim));
  headHousing.position.set(L.consoleX, L.consoleH + 0.02 * S, L.consoleZ + 0.03 * S);
  headHousing.rotation.set(-0.32, 0.22, 0);
  consoleGroup.add(headHousing);
  headHousingGeo.dispose();

  mountSurfaceDecal('cryo_console_screen_decal', headHousing, matScreenDecal, [0.34 * S, 0.19 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.030 * S, surfaceOffset: 0.0045 * S, parent: consoleGroup
  });

  const trayGeo = makeRoundedBox(0.28 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, L.smooth);
  const consoleTray = makeMesh('cryo_console_tray', trayGeo, matDark);
  consoleTray.position.set(L.consoleX, L.consoleH - 0.15 * S, L.consoleZ + 0.12 * S);
  consoleGroup.add(consoleTray);
  trayGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [L.consoleX - 0.14 * S, L.consoleH - 0.14 * S, L.consoleZ + 0.03 * S], {
    role: 'cryo_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const leverBoss = makeMesh('cryo_lever_boss', new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.042 * S, 12), matMetal);
  leverBoss.rotation.z = Math.PI / 2;
  leverOffset.add(leverBoss);

  const leverArm = makeStrutBetween('cryo_lever_arm', [-0.015 * S, 0, 0], [-0.032 * S, 0.16 * S, 0.06 * S], [0.013 * S, 0.011 * S], matDark, {
    embed: 0.012 * S, parent: leverOffset
  });
  void leverArm;

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.036 * S, 0.014 * S, 2, L.smooth));
  const leverGrip = markNamedPart(makeMesh('cryo_lever_grip', leverGripGeo, matLever));
  leverGrip.position.set(-0.042 * S, 0.165 * S, 0.064 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Optional Pressurized LN2 Cryo Canisters, Gauges & Braided Coolant Hoses
  if (hasCryoCanisters) {
    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.82, 0], [L.rTank, 0.04 * S], [L.rTank, L.tankH - 0.09 * S],
      [L.rTank * 0.72, L.tankH - 0.03 * S], [L.rTank * 0.34, L.tankH], [0, L.tankH]
    ], 18);
    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 20);
    const gaugeBodyGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.026 * S], [L.rDial * 0.92, 0.032 * S], [0, 0.032 * S]
    ], 16);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tx = sx * 0.42 * S;
      const tz = -L.rPod - 0.14 * S;
      const ty = L.baseH + 0.02 * S;

      const tank = markNamedPart(makeMesh(`cryo_ln2_tank_${tag}`, tankGeo, matTank));
      tank.position.set(tx, ty, tz);
      animGroup.add(tank);

      for (const [bIdx, by] of [[1, ty + L.tankH * 0.24], [2, ty + L.tankH * 0.74]]) {
        const band = makeMesh(`cryo_tank_band_${tag}_${bIdx}`, bandGeo, matDark);
        band.rotation.x = Math.PI / 2;
        band.position.set(tx, by, tz);
        animGroup.add(band);

        makeStrutBetween(`cryo_tank_bracket_${tag}_${bIdx}`, [tx, by, tz], [sx * 0.28 * S, by, -L.rPod + 0.02 * S], 0.022 * S, matMetal, {
          embed: 0.018 * S, parent: animGroup
        });
      }

      const gauge = makeMesh(`cryo_tank_gauge_${tag}`, gaugeBodyGeo, matMetal);
      gauge.position.set(tx + sx * (L.rTank + 0.004 * S), ty + L.tankH * 0.62, tz + 0.04 * S);
      gauge.rotation.z = -sx * Math.PI * 0.5;
      animGroup.add(gauge);

      mountSurfaceDecal(`cryo_tank_gauge_face_${tag}`, gauge, matGaugeDecal, [L.rDial * 1.66, L.rDial * 1.66], {
        face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
      });

      const hoseGeo = makeTaperedTube([
        [tx, ty + L.tankH - 0.01 * S, tz],
        [tx * 1.04, L.crownY - 0.02 * S, tz - 0.04 * S],
        [sx * 0.26 * S, L.crownY + 0.08 * S, -L.rPod * 0.65]
      ], 0.024 * S, 14, 10);
      const hose = makeMesh(`cryo_coolant_hose_${tag}`, hoseGeo, matRubber);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
    tankGeo.dispose(); bandGeo.dispose(); gaugeBodyGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.baseH + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.consoleX, L.consoleH - 0.132 * S, L.consoleZ + 0.12 * S], [0, 0.22, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider([plinthMesh, rearWall, crownBase], {
    name: 'col_cryo_chamber_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_cryo_telemetry_console',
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