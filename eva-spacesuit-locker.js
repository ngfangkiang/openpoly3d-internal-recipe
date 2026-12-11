// Asset: eva_spacesuit_locker | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Dual-Door Pressurized EVA Suit Cabinet

export const meta = {
  id: 'eva_spacesuit_locker',
  name: 'EVA Spacesuit Locker',
  pack: 'space_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'equipment_storage', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'eva', 'spacesuit', 'locker', 'airlock', 'station', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior hanger mount for EVA spacesuit or gear',
    slot_1: 'Upper interior shelf slot for EVA helmet or diagnostic kit',
    slot_2: 'Lower interior deck slot for spare oxygen tank or magnetic boots',
    top_stack: 'Top roof deck for beacon, cargo case, or telemetry module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_expedition', 'deep_void_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.24,
      step: 0.04
    },
    hasEvaGear: {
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
      label: 'Orbital Airlock Locker',
      values: { colorway: 'orbital_white', accentColor: '', lockerWidth: 0.96, hasEvaGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crew Bay',
      values: { colorway: 'deep_void_navy', accentColor: '', lockerWidth: 0.80, hasEvaGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mars EVA Vault',
      values: { colorway: 'mars_expedition', accentColor: '', lockerWidth: 1.24, hasEvaGear: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Standby Airlock',
      values: { colorway: 'deep_void_navy', accentColor: '#00E5FF', lockerWidth: 1.00, hasEvaGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Mars Bay',
      values: { colorway: 'mars_expedition', accentColor: '#FF9E2C', lockerWidth: 1.12, hasEvaGear: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'eva_oxygen_tank_rack',
    'airlock_control_console',
    'magnetic_eva_boots',
    'space_station_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_expedition', 'deep_void_navy'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerWidth = clamp(options.lockerWidth, 0.80, 1.24, 0.96);
  const hasEvaGear = options.hasEvaGear !== undefined ? Boolean(options.hasEvaGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lockerWidth, hasEvaGear, openAmount, nightMode, scale: scaleVal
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
    orbital_white:   { shell: '#DCE3EC', frame: '#3A4350', interior: '#4B5563', metal: '#B8C4D0', brass: '#D99B38', suit: '#EEF5FB', glow: '#00E5FF', visor: '#E0A832' },
    mars_expedition: { shell: '#D97B48', frame: '#3E3633', interior: '#524944', metal: '#AEB7C0', brass: '#E2B44F', suit: '#EFE6D8', glow: '#FF9E2C', visor: '#D98C2B' },
    deep_void_navy:  { shell: '#3C5270', frame: '#252C38', interior: '#333D4D', metal: '#A6B4C4', brass: '#C99846', suit: '#D8E3F0', glow: '#00E5FF', visor: '#E8B848' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = lockerWidth * S;
  const bodyH = 1.88 * S;
  const bodyD = 0.72 * S;
  const plinthH = 0.10 * S;
  const footH = 0.028 * S;
  const wallT = 0.055 * S;
  const backWallT = 0.068 * S;
  const innerW = bodyW - wallT * 2;
  const innerH = bodyH - wallT * 2;
  const innerD = bodyD - backWallT;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const bodyTopY = footH + plinthH + bodyH;
  const innerFloorY = footH + plinthH + wallT;
  const innerTopY = bodyTopY - wallT;
  const innerBackZ = -bodyD * 0.5 + backWallT;
  const doorThick = 0.044 * S;
  const doorH = innerH - 0.012 * S;
  const doorLeafW = innerW * 0.5 - 0.006 * S;
  const doorHingeX = innerW * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.008 * S;
  const shelfY = innerTopY - 0.36 * S;
  const railY = shelfY - 0.11 * S;
  const roofHoodH = 0.13 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plinthH, footH, wallT, backWallT,
    innerW, innerH, innerD, bodyCenterY, bodyTopY, innerFloorY, innerTopY, innerBackZ,
    doorThick, doorH, doorLeafW, doorHingeX, doorHingeZ, shelfY, railY, roofHoodH, sm,
    hasEvaGear
  });

  const matShell = makeMat('mat_locker_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matInterior = makeMat('mat_locker_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_locker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSuit = makeMat('mat_suit_fabric', 'cloth_accent', {
    color: pal.suit, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.22,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matVisor = makeMat('mat_helmet_visor', 'glass_clear', {
    color: pal.visor, roughness: 0.10, metalness: 0.54, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDoorDecal = makeCanvasDecal('mat_locker_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252C38';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D99B38';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EVA-01', w * 0.5, h * 0.40, w - 44);
    ctx2d.fillStyle = '#D99B38';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRESSURIZED', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.14 });

  const matDiagDecal = makeCanvasDecal('mat_diag_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('O2  99.4%', 24, 56, w - 48);
    ctx2d.fillStyle = '#56E39F';
    ctx2d.fillText('SEAL  OK', 24, 96, w - 48);
    ctx2d.fillStyle = '#18344A';
    ctx2d.fillRect(24, 122, w - 48, 22);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 122, (w - 48) * 0.84, 22);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BAT 100%', 24, 178, w - 48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.fillText('BAY 01 READY', 24, 214, w - 48);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F3F6FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3340';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#D93B3B' : '#2A3340';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.48, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3340';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.20, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_locker_shell) matByName.mat_locker_shell.color.set(p.shell);
    if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
    if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
    if (matByName.mat_locker_metal) matByName.mat_locker_metal.color.set(p.metal);
    if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
    if (matByName.mat_suit_fabric) matByName.mat_suit_fabric.color.set(p.suit);
    if (matByName.mat_helmet_visor) matByName.mat_helmet_visor.color.set(p.visor);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.45);
    }
    if (matByName.mat_diag_screen_decal) {
      setDayEmissive(matByName.mat_diag_screen_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_diag_screen_decal, gHex, 0.85);
    }
  });

  // 1. Stabilizer plinth & 4 floor-leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH, L.bodyD + 0.036 * S, 0.016 * S, 2, L.sm));
  const plinthMesh = markNamedPart(makeMesh('locker_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, L.plinthH * 0.56, 0.022 * S, 0.006 * S, 1, 2.6));
  const kickPlate = makeMesh('locker_kick_plate', kickPlateGeo, matBrass);
  kickPlate.position.set(0, L.footH + L.plinthH * 0.5, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const rFoot = 0.056 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.65], [rFoot * 0.78, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main hollow pressurized cabinet shell (+Z open cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.innerD, 0.020 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('locker_cabinet_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner armor bumpers & chunky 1.5x dome rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bodyH - 0.03 * S, 0.058 * S, 0.014 * S, 2, L.sm));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`locker_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matFrame);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      for (const ryFrac of [0.18, 0.82]) {
        const rivet = makeMesh(`locker_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.bodyW * 0.5 + 0.010 * S),
          L.footH + L.plinthH + L.bodyH * ryFrac,
          sz * (L.bodyD * 0.5 - 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Interior bay architecture (acoustic back liner, shelf, boot grate, chrome rail, LED strip)
  const backLinerGeo = makeRoundedBox(L.innerW - 0.024 * S, L.innerH - 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.5);
  const backLiner = makeMesh('interior_back_liner', backLinerGeo, matInterior);
  backLiner.position.set(0, L.bodyCenterY, L.innerBackZ + 0.008 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016 * S, 0.028 * S, L.innerD - 0.08 * S, 0.008 * S, 1, 2.6));
  const shelfMesh = markNamedPart(makeMesh('interior_helmet_shelf', shelfGeo, matFrame));
  shelfMesh.position.set(0, L.shelfY, L.innerBackZ + (L.innerD - 0.08 * S) * 0.5 + 0.010 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const grateDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.020 * S, 0.024 * S, L.innerD - 0.04 * S, 0.006 * S, 1, 2.6));
  const grateDeck = makeMesh('interior_boot_grate', grateDeckGeo, matFrame);
  grateDeck.position.set(0, L.innerFloorY + 0.012 * S, L.innerBackZ + (L.innerD - 0.04 * S) * 0.5 + 0.008 * S);
  animGroup.add(grateDeck);
  grateDeckGeo.dispose();

  const suitRail = makeStrutBetween(
    'interior_suit_rail',
    [-L.innerW * 0.5 + 0.006 * S, L.railY, 0.02 * S],
    [L.innerW * 0.5 - 0.006 * S, L.railY, 0.02 * S],
    0.014 * S,
    matMetal,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(suitRail);

  const bayLightGeo = makeRoundedBox(L.innerW * 0.68, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.4);
  const bayLight = makeMesh('interior_led_bar', bayLightGeo, matGlow, false);
  bayLight.position.set(0, L.innerTopY - 0.010 * S, L.bodyD * 0.5 - 0.14 * S);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  // 4. Roof telemetry cowling, ventilation louvers, beacon & crane lift lugs (Top-Down polish)
  const roofHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, L.roofHoodH, L.bodyD * 0.82, 0.022 * S, 2, L.sm, 0.88));
  const roofHood = markNamedPart(makeMesh('locker_roof_hood', roofHoodGeo, matShell));
  roofHood.position.set(0, L.bodyTopY + L.roofHoodH * 0.5 - 0.012 * S, -0.02 * S);
  animGroup.add(roofHood);
  roofHoodGeo.dispose();

  const roofBeaconBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.062 * S, 0.032 * S], [0.048 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const roofBeaconBase = makeMesh('roof_beacon_base', roofBeaconBaseGeo, matFrame);
  roofBeaconBase.position.set(0, L.bodyTopY + L.roofHoodH - 0.016 * S, L.bodyD * 0.24);
  animGroup.add(roofBeaconBase);
  roofBeaconBaseGeo.dispose();

  const roofBeaconLensGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.032 * S], [0.024 * S, 0.048 * S], [0, 0.052 * S]
  ], 12);
  const roofBeaconLens = makeMesh('roof_beacon_lens', roofBeaconLensGeo, matGlow, false);
  roofBeaconLens.position.set(0, L.bodyTopY + L.roofHoodH + 0.024 * S, L.bodyD * 0.24);
  animGroup.add(roofBeaconLens);
  roofBeaconLensGeo.dispose();

  const rLug = 0.038 * S;
  const lugGeo = new THREE.TorusGeometry(rLug, 0.011 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`roof_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * (L.bodyW * 0.36), L.bodyTopY + L.roofHoodH * 0.72, -0.04 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 5. Left side (+X): Asymmetric O2 Charging Manifold, Hose & Circular Pressure Gauge
  const manifoldBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.64 * S, 0.24 * S, 0.014 * S, 2, L.sm));
  const manifoldBox = markNamedPart(makeMesh('side_o2_manifold', manifoldBoxGeo, matFrame));
  manifoldBox.position.set(L.bodyW * 0.5 + 0.022 * S, L.bodyCenterY - 0.08 * S, -0.04 * S);
  animGroup.add(manifoldBox);
  manifoldBoxGeo.dispose();

  const rPipe = 0.018 * S;
  const o2PipeGeo = makeTaperedTube([
    [L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY + 0.36 * S, -0.04 * S],
    [L.bodyW * 0.5 + 0.056 * S, L.bodyCenterY + 0.34 * S, -0.04 * S],
    [L.bodyW * 0.5 + 0.056 * S, L.bodyCenterY - 0.42 * S, -0.04 * S],
    [L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY - 0.44 * S, -0.04 * S]
  ], rPipe, 18, 10);
  const o2Pipe = makeMesh('side_o2_pipe', o2PipeGeo, matMetal);
  animGroup.add(o2Pipe);
  o2PipeGeo.dispose();

  const hoseGeo = makeTaperedTube([
    [L.bodyW * 0.5 + 0.046 * S, L.bodyCenterY + 0.08 * S, 0.04 * S],
    [L.bodyW * 0.5 + 0.086 * S, L.bodyCenterY - 0.08 * S, 0.12 * S],
    [L.bodyW * 0.5 + 0.082 * S, L.bodyCenterY - 0.30 * S, 0.06 * S],
    [L.bodyW * 0.5 + 0.046 * S, L.bodyCenterY - 0.26 * S, -0.02 * S]
  ], 0.013 * S, 18, 8);
  const hoseMesh = makeMesh('side_umbilical_hose', hoseGeo, matBrass);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const rGauge = 0.052 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.026 * S], [rGauge * 0.90, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const gaugeBezel = makeMesh('side_o2_gauge_bezel', gaugeBezelGeo, matMetal);
  gaugeBezel.rotation.z = -Math.PI * 0.5;
  gaugeBezel.position.set(L.bodyW * 0.5 + 0.046 * S, L.bodyCenterY + 0.14 * S, -0.04 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('side_o2_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Right side (-X): Recessed Diagnostic Telemetry Console & Armored Grab Handle
  const diagPanelGeo = makeRecessedPanel(0.062 * S, 0.34 * S, 0.28 * S, 0.032 * S, 0.022 * S, 0.010 * S, { upAxis: '-x' });
  const diagPanel = markNamedPart(makeMesh('side_diag_console', diagPanelGeo, matFrame));
  diagPanel.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY + 0.22 * S, 0.02 * S);
  animGroup.add(diagPanel);
  diagPanelGeo.dispose();

  const diagBackingGeo = makeRoundedBox(0.012 * S, 0.25 * S, 0.20 * S, 0.003 * S, 1, 2.2);
  const diagBacking = makeMesh('side_diag_screen_backing', diagBackingGeo, matFrame);
  diagBacking.position.set(-L.bodyW * 0.5 - 0.028 * S, L.bodyCenterY + 0.22 * S, 0.02 * S);
  animGroup.add(diagBacking);
  diagBackingGeo.dispose();

  mountSurfaceDecal('side_diag_screen', diagBacking, matDiagDecal, [0.19 * S, 0.23 * S], {
    face: '-x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const sideHandleGeo = makeTaperedTube([
    [-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY - 0.12 * S, 0.02 * S],
    [-L.bodyW * 0.5 - 0.052 * S, L.bodyCenterY - 0.14 * S, 0.02 * S],
    [-L.bodyW * 0.5 - 0.052 * S, L.bodyCenterY - 0.36 * S, 0.02 * S],
    [-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY - 0.38 * S, 0.02 * S]
  ], 0.013 * S, 14, 8);
  const sideHandle = makeMesh('side_grab_handle', sideHandleGeo, matMetal);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  // 7. Rear (-Z) Heat-Exchanger Fins, Power Junction Box & Conduit Pipes (Back-3/4 Polish)
  const rearBoxGeo = makeRecessedPanel(L.bodyW * 0.44, 0.36 * S, 0.068 * S, 0.030 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const rearBox = makeMesh('rear_power_junction', rearBoxGeo, matFrame);
  rearBox.position.set(0, L.bodyCenterY - 0.34 * S, -L.bodyD * 0.5 - 0.022 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.72 * S, 0.048 * S, 0.006 * S, 1, 2.4));
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`rear_cooling_fin_${fi + 3}`, finGeo, matMetal);
    fin.position.set(fi * (L.bodyW * 0.14), L.bodyCenterY + 0.34 * S, -L.bodyD * 0.5 - 0.016 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_conduit_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.bodyW * 0.14), L.bodyCenterY - 0.18 * S, -L.bodyD * 0.5 - 0.024 * S],
      [sx * (L.bodyW * 0.14), L.bodyCenterY + 0.02 * S, -L.bodyD * 0.5 - 0.024 * S],
      0.014 * S,
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Twin Articulated Split Airlock Doors (Zeroed Rest Pose + makeOffsetGroup)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 1.62, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.62, 0] });

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorH, L.doorThick, 0.012 * S, 2, L.sm));
  const viewportW = L.doorLeafW * 0.58;
  const viewportH = L.doorH * 0.44;
  const viewportFrameGeo = makeRecessedPanel(viewportW, viewportH, 0.022 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const viewportGlassGeo = makeRoundedBox(viewportW - 0.044 * S, viewportH - 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const rHinge = 0.017 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]
  ], 10);

  for (const [sideTag, sgn, host] of [['l', 1, doorLOffset], ['r', -1, doorROffset]]) {
    const cx = -sgn * (L.doorLeafW * 0.5);
    const leaf = markNamedPart(makeMesh(`locker_door_${sideTag}`, leafGeo, matShell));
    leaf.position.set(cx, 0, L.doorThick * 0.5 - 0.008 * S);
    host.add(leaf);

    const vpFrame = makeMesh(`door_viewport_frame_${sideTag}`, viewportFrameGeo, matFrame);
    vpFrame.position.set(cx, L.doorH * 0.14, L.doorThick - 0.006 * S);
    host.add(vpFrame);

    const vpGlass = makeMesh(`door_viewport_glass_${sideTag}`, viewportGlassGeo, matGlass, false);
    vpGlass.position.set(cx, L.doorH * 0.14, L.doorThick - 0.004 * S);
    host.add(vpGlass);

    const handleX = -sgn * (L.doorLeafW - 0.056 * S);
    const handleGeo = makeTaperedTube([
      [handleX, 0.09 * S, L.doorThick - 0.012 * S],
      [handleX, 0.08 * S, L.doorThick + 0.042 * S],
      [handleX, -0.08 * S, L.doorThick + 0.042 * S],
      [handleX, -0.09 * S, L.doorThick - 0.012 * S]
    ], 0.012 * S, 14, 8);
    const handle = makeMesh(`door_handle_${sideTag}`, handleGeo, matBrass);
    host.add(handle);
    handleGeo.dispose();

    const stripGeo = makeRoundedBox(L.doorLeafW * 0.56, 0.020 * S, 0.012 * S, 0.005 * S, 1, 2.2);
    const strip = makeMesh(`door_status_led_${sideTag}`, stripGeo, matGlow, false);
    strip.position.set(cx, L.doorH * 0.43, L.doorThick - 0.004 * S);
    host.add(strip);
    stripGeo.dispose();

    for (const hyFrac of [-0.34, 0.34]) {
      const hinge = makeMesh(`door_hinge_${sideTag}_${hyFrac > 0 ? 't' : 'b'}`, hingeGeo, matMetal);
      hinge.position.set(0, L.doorH * hyFrac, 0.002 * S);
      host.add(hinge);
    }

    if (sideTag === 'l') {
      const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.034 * S, 0.052 * S], [0.034 * S, 0.052 * S], [0.026 * S, -0.052 * S], [-0.026 * S, -0.052 * S]],
        0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
      ));
      const latch = makeMesh('door_center_latch', latchGeo, matMetal);
      latch.position.set(-L.doorLeafW, 0, L.doorThick + 0.004 * S);
      host.add(latch);
      latchGeo.dispose();

      mountSurfaceDecal('door_l_stencil', leaf, matDoorDecal, [L.doorLeafW * 0.72, L.doorLeafW * 0.36], {
        face: '+z',
        offsetUV: [0, -L.doorH * 0.24],
        surfaceOffset: 0.0045 * S,
        parent: host
      });
    }
  }
  leafGeo.dispose();
  viewportFrameGeo.dispose();
  viewportGlassGeo.dispose();
  hingeGeo.dispose();

  // 9. Optional Interior EVA Spacesuit, Helmet, PLSS Life-Support Pack & Spare O2 Bottle
  if (L.hasEvaGear) {
    // 9A. EVA Helmet resting cleanly on upper shelf
    const rHelmet = 0.145 * S;
    const helmetShellGeo = makeSmoothBlob(rHelmet, {
      wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.04, seed: 11
    });
    const helmetShell = markNamedPart(makeMesh('eva_helmet_shell', helmetShellGeo, matSuit));
    const helmetBaseY = L.shelfY + 0.014 * S;
    helmetShell.position.set(-L.innerW * 0.12, helmetBaseY + rHelmet * 0.92, 0.02 * S);
    animGroup.add(helmetShell);
    helmetShellGeo.dispose();

    const neckRingGeo = makeLatheProfile([
      [0, 0], [rHelmet * 0.78, 0], [rHelmet * 0.82, 0.026 * S], [rHelmet * 0.72, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const neckRing = makeMesh('eva_helmet_neck_ring', neckRingGeo, matMetal);
    neckRing.position.set(-L.innerW * 0.12, helmetBaseY, 0.02 * S);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    const visorGeo = makeSmoothBlob(rHelmet * 0.78, {
      wSeg: 12, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 1.04, scaleY: 0.76, scaleZ: 0.70, seed: 12
    });
    const visorMesh = makeMesh('eva_helmet_visor', visorGeo, matVisor);
    visorMesh.position.set(-L.innerW * 0.12, helmetBaseY + rHelmet * 0.94, 0.02 * S + rHelmet * 0.56);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const headlampGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.4);
    const headlamp = makeMesh('eva_helmet_lamp', headlampGeo, matBrass);
    headlamp.position.set(-L.innerW * 0.12 + rHelmet * 0.96, helmetBaseY + rHelmet * 1.02, 0.04 * S);
    animGroup.add(headlamp);
    headlampGeo.dispose();

    // 9B. Hanging EVA Pressure Suit Torso + DCM Chest Pack + PLSS Backpack
    const hangerGeo = makeTaperedTube([
      [0, L.railY + 0.010 * S, 0.02 * S],
      [0, L.railY - 0.065 * S, 0.02 * S],
      [-0.20 * S, L.railY - 0.145 * S, 0.02 * S],
      [0.20 * S, L.railY - 0.145 * S, 0.02 * S],
      [0, L.railY - 0.065 * S, 0.02 * S]
    ], 0.010 * S, 16, 8);
    const hanger = makeMesh('eva_suit_hanger', hangerGeo, matMetal);
    animGroup.add(hanger);
    hangerGeo.dispose();

    const suitTopY = L.railY - 0.12 * S;
    const suitTorsoH = 0.56 * S;
    const suitTorsoW = Math.min(L.innerW * 0.56, 0.44 * S);
    const suitTorsoGeo = makeRoundedBox(suitTorsoW, suitTorsoH, 0.24 * S, 0.055 * S, 2, 2.35, 1.08);
    const suitTorso = markNamedPart(makeMesh('eva_suit_torso', suitTorsoGeo, matSuit));
    suitTorso.position.set(0, suitTopY - suitTorsoH * 0.5, 0.02 * S);
    animGroup.add(suitTorso);
    suitTorsoGeo.dispose();

    const dcmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.065 * S, 0.014 * S, 2, 2.5));
    const dcmUnit = makeMesh('eva_chest_dcm', dcmGeo, matFrame);
    dcmUnit.position.set(0, suitTopY - 0.20 * S, 0.145 * S);
    animGroup.add(dcmUnit);
    dcmGeo.dispose();

    const dcmLedGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const dcmLed = makeMesh('eva_chest_dcm_led', dcmLedGeo, matGlow, false);
    dcmLed.position.set(0, suitTopY - 0.165 * S, 0.178 * S);
    animGroup.add(dcmLed);
    dcmLedGeo.dispose();

    const plssGeo = bakeConvexEdgeHighlight(makeRoundedBox(suitTorsoW * 0.84, 0.48 * S, 0.14 * S, 0.024 * S, 2, 2.4));
    const plssPack = markNamedPart(makeMesh('eva_plss_backpack', plssGeo, matFrame));
    plssPack.position.set(0, suitTopY - 0.26 * S, -0.14 * S);
    animGroup.add(plssPack);
    plssGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.11 * S, 0.46 * S, 0.12 * S, 0.036 * S, 2, 2.2, 0.86);
    const legGeo = makeRoundedBox(0.13 * S, 0.52 * S, 0.14 * S, 0.040 * S, 2, 2.2, 0.88);
    for (const sx of [-1, 1]) {
      const sleeve = makeMesh(`eva_suit_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matSuit);
      sleeve.position.set(sx * (suitTorsoW * 0.5 + 0.032 * S), suitTopY - 0.26 * S, 0.02 * S);
      sleeve.rotation.z = sx * 0.08;
      animGroup.add(sleeve);

      const leg = makeMesh(`eva_suit_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matSuit);
      leg.position.set(sx * (suitTorsoW * 0.24), suitTopY - suitTorsoH - 0.22 * S, 0.02 * S);
      animGroup.add(leg);
    }
    sleeveGeo.dispose();
    legGeo.dispose();

    // 9C. Spare Pressurized O2 Tank & EVA Boots on lower deck
    const rBottle = 0.068 * S;
    const bottleH = 0.36 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, bottleH * 0.74], [rBottle * 0.65, bottleH * 0.88],
      [rBottle * 0.32, bottleH * 0.94], [rBottle * 0.32, bottleH], [0, bottleH]
    ], 12);
    const spareO2 = markNamedPart(makeMesh('eva_spare_o2_tank', bottleGeo, matBrass));
    spareO2.position.set(L.innerW * 0.32, L.innerFloorY + 0.024 * S, -0.06 * S);
    animGroup.add(spareO2);
    bottleGeo.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.22 * S, 0.024 * S, 2, 2.3));
    for (const [bi, bx] of [[1, -L.innerW * 0.24], [2, -L.innerW * 0.06]]) {
      const boot = makeMesh(`eva_mag_boot_${bi}`, bootGeo, matFrame);
      boot.position.set(bx, L.innerFloorY + 0.024 * S + 0.06 * S, 0.06 * S);
      animGroup.add(boot);
    }
    bootGeo.dispose();
  }

  // 10. Strongly-bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.16, L.shelfY + 0.020 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['helmet', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.innerFloorY + 0.028 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.roofHoodH - 0.012 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_locker_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'prop'
  });
  addAutoCollider(doorROffset, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROffset,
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