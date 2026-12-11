// Asset: scifi_cryo_pod | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Inclined sci-fi cryo stasis pod with hollow tub, hinged vaulted glass canopy,
// glowing cryo core, angled telemetry HUD console, rear condenser manifold & optional side coolant tanks.

export const meta = {
  id: 'scifi_cryo_pod',
  name: 'Sci-Fi Cryo Stasis Pod',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'respawn_station', 'customizable_colorway'],
  sceneTags: ['scifi', 'cryo', 'stasis', 'pod', 'capsule', 'lab', 'trigger', 'futuristic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stasis chamber cradle for occupant, relic, or cryo status VFX',
    top_stack: 'Top crown of hinged canopy for stacking small diagnostic props or beacons',
    slot_1: 'Right telemetry deck slot for mounting handheld scanners or status modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'deep_space_navy', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.08,
      max: 1.64,
      step: 0.04
    },
    hasCoolantTanks: {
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
      label: 'Orbital Stasis Pod',
      values: { colorway: 'orbital_white', accentColor: '', podWidth: 1.36, hasCoolantTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Escape Pod',
      values: { colorway: 'deep_space_navy', accentColor: '', podWidth: 1.08, hasCoolantTanks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Colony Cryo Chamber',
      values: { colorway: 'hazard_amber', accentColor: '', podWidth: 1.64, hasCoolantTanks: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Deep-Freeze Mode',
      values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', podWidth: 1.40, hasCoolantTanks: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Medbay Stasis Bed',
      values: { colorway: 'orbital_white', accentColor: '#3FB950', podWidth: 1.48, hasCoolantTanks: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_diagnostic_terminal',
    'cryo_coolant_canister',
    'medbay_vital_monitor',
    'airlock_security_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'deep_space_navy', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podWidth = clamp(options.podWidth, 1.08, 1.64, 1.36);
  const hasCoolantTanks = options.hasCoolantTanks !== undefined ? Boolean(options.hasCoolantTanks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podWidth, hasCoolantTanks, openAmount, nightMode, scale: scaleVal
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
    orbital_white:   { hull: '#E6EEF5', chassis: '#47525E', trim: '#B8C4D0', cushion: '#2E4A62', dark: '#2B313A', glass: '#8FD3F4', glow: '#00E5FF' },
    deep_space_navy: { hull: '#3B4D66', chassis: '#26303D', trim: '#9BA8B8', cushion: '#1F2D3D', dark: '#1E242C', glass: '#7AC5E8', glow: '#38BDF8' },
    hazard_amber:    { hull: '#D9932B', chassis: '#3D434C', trim: '#C4CDD6', cushion: '#3A3532', dark: '#2A2E35', glass: '#9AD8E8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const podW = podWidth * S;
  const podD = 0.82 * S;
  const footH = 0.055 * S;
  const plinthH = 0.13 * S;
  const plinthY = footH - 0.015 * S + plinthH * 0.5;
  const plinthTopY = footH - 0.015 * S + plinthH;
  const tubH = 0.42 * S;
  const tubWall = 0.088 * S;
  const tubRecessD = tubH * 0.78;
  const tubBotY = plinthTopY - 0.012 * S;
  const tubCenterY = tubBotY + tubH * 0.5;
  const tubTopY = tubBotY + tubH;
  const innerFloorY = tubTopY - tubRecessD;
  const canopyH = 0.20 * S;
  const archH = 0.22 * S;
  const lidHingeY = tubTopY;
  const lidHingeZ = -podD * 0.5;
  const rTank = 0.092 * S;
  const rHose = 0.019 * S;
  const rBeacon = 0.016 * S;
  const rCore = 0.036 * S;

  const L = strictLayout({
    S, podW, podD, footH, plinthH, plinthY, plinthTopY,
    tubH, tubWall, tubRecessD, tubBotY, tubCenterY, tubTopY, innerFloorY,
    canopyH, archH, lidHingeY, lidHingeZ,
    rTank, rHose, rBeacon, rCore,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matHull = makeMat('mat_cryo_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_cryo_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cryo_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cryo_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matCushion = makeMat('mat_cryo_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHudDecal = makeCanvasDecal('mat_cryo_hud_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('-196 C', 28, 76, 220);
    ctx2d.fillStyle = '#D8F3FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('STASIS LOCK', 28, 114, 220);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 178);
    ctx2d.lineTo(105, 178);
    ctx2d.lineTo(132, 136);
    ctx2d.lineTo(160, 212);
    ctx2d.lineTo(192, 178);
    ctx2d.lineTo(290, 178);
    ctx2d.stroke();
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? glowHex : '#274056';
      ctx2d.fillRect(320, 42 + i * 44, 152, 26);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cryo_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    for (let x = -32; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 28, h - 24);
      ctx2d.lineTo(x + 14, h - 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.fillText('CRYO-07', 24, 62, w - 48);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  const matGaugeDecal = makeCanvasDecal('mat_cryo_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#101A24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, cx - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, cx - 22, Math.PI * 0.78, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5A5F';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + 28, cy - 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.15, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cryo_hull) matByName.mat_cryo_hull.color.set(p.hull);
    if (matByName.mat_cryo_chassis) matByName.mat_cryo_chassis.color.set(p.chassis);
    if (matByName.mat_cryo_trim) matByName.mat_cryo_trim.color.set(p.trim);
    if (matByName.mat_cryo_dark) matByName.mat_cryo_dark.color.set(p.dark);
    if (matByName.mat_cryo_cushion) matByName.mat_cryo_cushion.color.set(p.cushion);
    if (matByName.mat_cryo_glass) matByName.mat_cryo_glass.color.set(p.glass);
    if (matByName.mat_cryo_glow) {
      matByName.mat_cryo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cryo_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cryo_glow, gHex, 1.45);
    }
    if (matByName.mat_cryo_hud_decal) {
      setDayEmissive(matByName.mat_cryo_hud_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_cryo_hud_decal, gHex, 1.15);
    }
  });

  // --- PRIMARY: Base Plinth & Stabilizer Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.podW * 1.06, L.plinthH, L.podD * 1.06, 0.024 * S, 2, L.smoothness, 0.96
  ));
  const plinthMesh = markNamedPart(makeMesh('cryo_base_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.16 * S, 0.014 * S, 2, 2.5, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cryo_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.podW * 0.44), L.footH * 0.5, sz * (L.podD * 0.42));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- PRIMARY: Hollow Stasis Tub ---
  const tubGeo = makeRecessedPanel(
    L.podW, L.tubH, L.podD, L.tubWall, L.tubRecessD, 0.022 * S, { upAxis: '+y' }
  );
  const tubMesh = markNamedPart(makeMesh('cryo_stasis_tub', tubGeo, matHull));
  tubMesh.position.set(0, L.tubCenterY, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.tubH + 0.012 * S, 0.068 * S, 0.014 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`cryo_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.podW * 0.5 - 0.022 * S), L.tubCenterY, sz * (L.podD * 0.5 - 0.022 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`cryo_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDark);
      rivet.position.set(sx * (L.podW * 0.5 - 0.018 * S), L.tubTopY - 0.048 * S, sz * (L.podD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // --- INTERIOR: Contoured Stasis Cradle & Cryo Rails ---
  const innerW = L.podW - L.tubWall * 2 - 0.032 * S;
  const innerD = L.podD - L.tubWall * 2 - 0.032 * S;
  const bedGeo = makeRoundedBox(innerW, 0.068 * S, innerD, 0.020 * S, 2, 2.2);
  const bedMesh = markNamedPart(makeMesh('cryo_stasis_bed', bedGeo, matCushion));
  bedMesh.position.set(0, L.innerFloorY + 0.026 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const headRestGeo = makeRoundedBox(innerW * 0.24, 0.082 * S, innerD * 0.72, 0.024 * S, 2, 2.1);
  const headRest = markNamedPart(makeMesh('cryo_headrest_pillow', headRestGeo, matCushion));
  headRest.position.set(-innerW * 0.34, L.innerFloorY + 0.078 * S, 0);
  headRest.rotation.z = -0.22;
  animGroup.add(headRest);
  headRestGeo.dispose();

  const bolsterGeo = makeRoundedBox(innerW * 0.22, 0.036 * S, innerD * 0.80, 0.014 * S, 2, 2.2);
  for (const [bIdx, bx] of [[1, 0.02 * innerW], [2, 0.30 * innerW]]) {
    const bolster = makeMesh(`cryo_bed_bolster_${bIdx}`, bolsterGeo, matChassis);
    bolster.position.set(bx, L.innerFloorY + 0.064 * S, 0);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const railGeo = makeRoundedBox(innerW * 0.88, 0.022 * S, 0.020 * S, 0.008 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`cryo_inner_glow_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matGlow, false);
    rail.position.set(0, L.innerFloorY + 0.14 * S, sz * (innerD * 0.5 - 0.008 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  // --- FRONT CORE EMITTER (`core_pivot` Standard Energy Core) ---
  const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.048 * S, 0.016 * S, 2, 2.4));
  const coreHousing = markNamedPart(makeMesh('cryo_core_housing', coreHousingGeo, matTrim));
  coreHousing.position.set(0, L.tubCenterY + 0.02 * S, L.podD * 0.5 + 0.014 * S);
  animGroup.add(coreHousing);
  coreHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tubCenterY + 0.02 * S, L.podD * 0.5 + 0.042 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = makeMesh('cryo_core_crystal', coreCrystalGeo, matGlow, false);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.008 * S, 8, 16);
  const coreRing = makeMesh('cryo_core_bezel_ring', coreRingGeo, matDark);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // --- FRONT ASYMMETRIC TELEMETRY CONSOLE & HUD ---
  const consoleX = L.podW * 0.28;
  const consoleZ = L.podD * 0.5 + 0.085 * S;
  const consoleStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.11 * S, 0.016 * S, 2, 2.4, 0.85));
  const consoleStand = markNamedPart(makeMesh('cryo_console_pedestal', consoleStandGeo, matChassis));
  consoleStand.position.set(consoleX, L.footH + 0.15 * S, consoleZ);
  animGroup.add(consoleStand);
  consoleStandGeo.dispose();

  const consoleHeadGeo = makeRecessedPanel(0.28 * S, 0.17 * S, 0.056 * S, 0.020 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const consoleHead = markNamedPart(makeMesh('cryo_telemetry_console', consoleHeadGeo, matTrim));
  consoleHead.position.set(consoleX, L.footH + 0.35 * S, consoleZ + 0.020 * S);
  consoleHead.rotation.x = -0.46;
  animGroup.add(consoleHead);
  consoleHeadGeo.dispose();

  mountSurfaceDecal('cryo_hud_screen', consoleHead, matHudDecal, [0.22 * S, 0.118 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    parent: consoleHead
  });

  const consoleGlassGeo = makeRoundedBox(0.232 * S, 0.126 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const consoleGlass = makeMesh('cryo_hud_glass', consoleGlassGeo, matGlass, false);
  consoleGlass.position.set(0, 0, 0.024 * S);
  consoleHead.add(consoleGlass);
  consoleGlassGeo.dispose();

  const consoleBridge = makeStrutBetween(
    'cryo_console_conduit',
    [consoleX, L.tubBotY + 0.12 * S, L.podD * 0.5 - 0.01 * S],
    [consoleX, L.tubBotY + 0.12 * S, consoleZ],
    0.022 * S, matDark, { embed: 0.015 * S, parent: animGroup }
  );
  markNamedPart(consoleBridge);

  // --- FRONT & REAR HULL DECALS ---
  mountSurfaceDecal('cryo_front_serial_decal', tubMesh, matBadgeDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [-L.podW * 0.27, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- ASYMMETRIC STATUS BEACON MAST (Right-Rear, Outside Canopy Sweep) ---
  const mastX = L.podW * 0.5 + 0.042 * S;
  const mastZ = -L.podD * 0.30;
  const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.10 * S, 0.068 * S, 0.012 * S, 2, 2.4));
  const mastBase = makeMesh('cryo_beacon_mount', mastBaseGeo, matChassis);
  mastBase.position.set(mastX, L.tubCenterY, mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  makeStrutBetween(
    'cryo_beacon_mast',
    [mastX, L.tubCenterY + 0.03 * S, mastZ],
    [mastX, L.tubTopY + 0.34 * S, mastZ],
    [L.rBeacon, L.rBeacon * 0.72], matTrim, { embed: 0.015 * S, parent: animGroup }
  );
  const beaconBulbGeo = new THREE.SphereGeometry(L.rBeacon * 1.45, 10, 8);
  const beaconBulb = markNamedPart(makeMesh('cryo_beacon_bulb', beaconBulbGeo, matGlow, false));
  beaconBulb.position.set(mastX, L.tubTopY + 0.35 * S, mastZ);
  animGroup.add(beaconBulb);
  beaconBulbGeo.dispose();

  // --- BACK-3/4 DETAIL: Rear Cryo-Condenser Radiator & Conduits ---
  const radW = L.podW * 0.56;
  const radH = L.tubH * 0.62;
  const radGeo = makeRecessedPanel(radW, radH, 0.058 * S, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const radMesh = markNamedPart(makeMesh('cryo_rear_condenser', radGeo, matChassis));
  radMesh.position.set(0, L.tubCenterY - 0.015 * S, -L.podD * 0.5 - 0.016 * S);
  animGroup.add(radMesh);
  radGeo.dispose();

  const finGeo = makeRoundedBox(radW - 0.064 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`cryo_radiator_fin_${i + 1}`, finGeo, matDark);
    fin.position.set(0, L.tubCenterY - 0.015 * S + (-0.068 + i * 0.045) * S, -L.podD * 0.5 - 0.024 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const rearPipeGeo = makeTaperedTube([
      [sx * (L.podW * 0.36), L.plinthTopY - 0.01 * S, -L.podD * 0.48],
      [sx * (L.podW * 0.38), L.tubCenterY - 0.02 * S, -L.podD * 0.5 - 0.065 * S],
      [sx * (radW * 0.48), L.tubCenterY + 0.04 * S, -L.podD * 0.5 - 0.038 * S]
    ], L.rHose, 12, 8);
    const rearPipe = makeMesh(`cryo_rear_conduit_${sx > 0 ? 'l' : 'r'}`, rearPipeGeo, matDark);
    animGroup.add(rearPipe);
    rearPipeGeo.dispose();
  }

  // --- OPTIONAL STRUCTURE KNOB: Twin Side Cryo Coolant Tanks ---
  if (hasCoolantTanks) {
    const tankH = 0.40 * S;
    const tankProfile = [
      [0, 0],
      [L.rTank * 0.82, 0],
      [L.rTank, 0.032 * S],
      [L.rTank, tankH - 0.032 * S],
      [L.rTank * 0.82, tankH],
      [0, tankH]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 16);
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTank * 1.08, 0],
      [L.rTank * 1.08, 0.036 * S],
      [L.rTank * 0.88, 0.052 * S],
      [0, 0.052 * S]
    ], 16));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.24 * S, 0.016 * S, 2, 2.4));
    const sightGeo = makeRoundedBox(0.024 * S, tankH * 0.58, 0.028 * S, 0.008 * S, 1, 2.2);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tankX = sx * (L.podW * 0.5 + L.rTank + 0.048 * S);
      const tankZ = 0.06 * S;
      const tankBotY = L.plinthY + 0.02 * S;

      const cradle = makeMesh(`cryo_tank_cradle_${sideTag}`, cradleGeo, matChassis);
      cradle.position.set(sx * (L.podW * 0.5 + 0.055 * S), tankBotY + 0.06 * S, tankZ);
      animGroup.add(cradle);

      const tankMesh = markNamedPart(makeMesh(`cryo_coolant_tank_${sideTag}`, tankGeo, matHull));
      tankMesh.position.set(tankX, tankBotY, tankZ);
      animGroup.add(tankMesh);

      const topCap = makeMesh(`cryo_tank_cap_top_${sideTag}`, capGeo, matTrim);
      topCap.position.set(tankX, tankBotY + tankH - 0.018 * S, tankZ);
      animGroup.add(topCap);

      const botCap = makeMesh(`cryo_tank_cap_bot_${sideTag}`, capGeo, matDark);
      botCap.position.set(tankX, tankBotY - 0.014 * S, tankZ);
      animGroup.add(botCap);

      const sight = makeMesh(`cryo_tank_sight_${sideTag}`, sightGeo, matGlow, false);
      sight.position.set(tankX + sx * (L.rTank * 0.72), tankBotY + tankH * 0.5, tankZ + L.rTank * 0.62);
      animGroup.add(sight);

      const gaugeDia = L.rTank * 1.25;
      mountSurfaceDecal(`cryo_tank_gauge_${sideTag}`, topCap, matGaugeDecal, [gaugeDia, gaugeDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });

      const hoseGeo = makeTaperedTube([
        [tankX, tankBotY + tankH - 0.01 * S, tankZ - 0.02 * S],
        [tankX - sx * 0.02 * S, tankBotY + tankH + 0.08 * S, tankZ - 0.05 * S],
        [sx * (L.podW * 0.5 - 0.02 * S), L.tubTopY - 0.06 * S, tankZ - 0.05 * S]
      ], L.rHose, 12, 8);
      const hose = makeMesh(`cryo_tank_hose_${sideTag}`, hoseGeo, matDark);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
    tankGeo.dispose();
    capGeo.dispose();
    cradleGeo.dispose();
    sightGeo.dispose();
  }

  // --- REAR HINGE KNUCKLES & HINGED CANOPY (`lid_pivot`) ---
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.078 * S, 0.014 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cryo_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * (L.podW * 0.28), L.lidHingeY, L.lidHingeZ - 0.016 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const glassCanopyGeo = makeVaultedChestBox(
    L.podW * 0.90, L.podW * 0.88, L.canopyH, L.podD * 0.92, L.podD * 0.90, L.archH,
    { hollow: true, wallThickness: 0.024 * S }
  );
  const glassCanopy = markNamedPart(makeMesh('cryo_canopy_glass', glassCanopyGeo, matGlass, false));
  glassCanopy.position.set(0, L.canopyH * 0.5, L.podD * 0.5);
  lidOffset.add(glassCanopy);
  glassCanopyGeo.dispose();

  const endCapGeo = makeVaultedChestBox(
    0.15 * S, 0.14 * S, L.canopyH + 0.014 * S, L.podD * 1.01, L.podD * 0.99, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.036 * S }
  );
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`cryo_canopy_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHull);
    endCap.position.set(sx * (L.podW * 0.5 - 0.075 * S), L.canopyH * 0.5, L.podD * 0.5);
    lidOffset.add(endCap);
  }
  endCapGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.062 * S, L.canopyH + 0.020 * S, L.podD * 1.02, L.podD * 1.00, L.archH + 0.020 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.podW * 0.18], [2, L.podW * 0.18]]) {
    const rib = makeMesh(`cryo_canopy_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(rx, L.canopyH * 0.5, L.podD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const sealFBGeo = makeRoundedBox(L.podW * 0.98, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.4);
  for (const [sIdx, sz] of [[1, 0.024 * S], [2, L.podD - 0.024 * S]]) {
    const seal = makeMesh(`cryo_canopy_seal_fb_${sIdx}`, sealFBGeo, matDark);
    seal.position.set(0, 0.014 * S, sz);
    lidOffset.add(seal);
  }
  sealFBGeo.dispose();

  const sealLRGeo = makeRoundedBox(0.044 * S, 0.028 * S, L.podD * 0.92, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const seal = makeMesh(`cryo_canopy_seal_lr_${sx > 0 ? 'l' : 'r'}`, sealLRGeo, matDark);
    seal.position.set(sx * (L.podW * 0.5 - 0.024 * S), 0.014 * S, L.podD * 0.5);
    lidOffset.add(seal);
  }
  sealLRGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, 0.046 * S, 0.012 * S, 2, 2.4));
  const handle = markNamedPart(makeMesh('cryo_canopy_latch_handle', handleGeo, matTrim));
  handle.position.set(0, 0.038 * S, L.podD + 0.018 * S);
  lidOffset.add(handle);
  handleGeo.dispose();

  const latchGlowGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const latchGlow = makeMesh('cryo_canopy_latch_led', latchGlowGeo, matGlow, false);
  latchGlow.position.set(0, 0.038 * S, L.podD + 0.040 * S);
  lidOffset.add(latchGlow);
  latchGlowGeo.dispose();

  // --- SOCKETS & COLLIDERS ---
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.canopyH + L.archH + 0.012 * S, L.podD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [consoleX, L.footH + 0.46 * S, consoleZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider([plinthMesh, tubMesh], {
    name: 'col_cryo_pod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_cryo_pod_canopy',
    type: 'box',
    parentNode: lidOffset,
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