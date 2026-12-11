// Asset: weapon_locker_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Tactical double-door armory cabinet with hollow bays, slide-out ammo drawer,
// biometric keypad, armored viewing ports, and toggleable interior weapon loadout.

export const meta = {
  id: 'weapon_locker_cabinet',
  name: 'Weapon Locker Cabinet',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: [
    'placeable_floor',
    'openable_container',
    'storage_cabinet',
    'weapon_storage',
    'customizable_colorway'
  ],
  sceneTags: [
    'weapon',
    'locker',
    'cabinet',
    'armory',
    'tactical',
    'storage',
    'industrial',
    'furniture'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper interior tactical shelf for ammo cases, helmets, or gear pickups',
    slot_1: 'Left vertical rifle rack bay inside the upper locker cavity',
    slot_2: 'Center vertical rifle rack bay inside the upper locker cavity',
    slot_3: 'Right vertical rifle rack bay inside the upper locker cavity',
    top_stack: 'Top recessed utility deck for stacking crates, radios, or small props',
    drawer_slot: 'Inside the lower slide-out ammo drawer cavity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'armory_slate', 'hazard_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    hasWeaponLoadout: {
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
      step: 0.05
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
      label: 'Tactical Olive Armory',
      values: {
        colorway: 'tactical_olive',
        accentColor: '',
        lockerWidth: 1.04,
        hasWeaponLoadout: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Locker',
      values: {
        colorway: 'armory_slate',
        accentColor: '',
        lockerWidth: 0.84,
        hasWeaponLoadout: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Wide Open Field Armory',
      values: {
        colorway: 'hazard_sand',
        accentColor: '',
        lockerWidth: 1.28,
        hasWeaponLoadout: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Ops Security Vault',
      values: {
        colorway: 'armory_slate',
        accentColor: '#00E5FF',
        lockerWidth: 1.08,
        hasWeaponLoadout: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Desert Empty Supply Case',
      values: {
        colorway: 'hazard_sand',
        accentColor: '#FF9E2C',
        lockerWidth: 1.16,
        hasWeaponLoadout: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'armory_workbench_table',
    'wall_mounted_gun_rack',
    'security_keycard_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'armory_slate', 'hazard_sand'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerWidth = clamp(options.lockerWidth, 0.84, 1.28, 1.04);
  const hasWeaponLoadout = options.hasWeaponLoadout !== undefined ? Boolean(options.hasWeaponLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    lockerWidth,
    hasWeaponLoadout,
    openAmount,
    nightMode,
    scale: scaleVal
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
    tactical_olive: {
      body: '#4A5745',
      trim: '#2D3238',
      metal: '#A6B2BE',
      brass: '#D4A24C',
      wood: '#7A5030',
      crate: '#5B6B4D',
      glow: '#38E884'
    },
    armory_slate: {
      body: '#414A58',
      trim: '#252A33',
      metal: '#B8C4D0',
      brass: '#C9A255',
      wood: '#69462C',
      crate: '#3C4A5C',
      glow: '#00E5FF'
    },
    hazard_sand: {
      body: '#9E8560',
      trim: '#35312D',
      metal: '#9CA6B0',
      brass: '#DFAA42',
      wood: '#6E4726',
      crate: '#7B6745',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = lockerWidth * S;
  const cabD = 0.56 * S;
  const footH = 0.044 * S;
  const plinthH = 0.096 * S;
  const wallT = 0.042 * S;
  const drawerBayH = 0.34 * S;
  const upperBayH = 1.26 * S;
  const crownH = 0.088 * S;

  const plinthTopY = footH + plinthH;
  const drawerBayBotY = plinthTopY;
  const drawerBayTopY = drawerBayBotY + drawerBayH;
  const upperBayBotY = drawerBayTopY;
  const upperBayTopY = upperBayBotY + upperBayH;
  const crownTopY = upperBayTopY + crownH;

  const innerW = cabW - wallT * 2;
  const innerD = cabD - wallT;
  const shelfY = upperBayBotY + upperBayH * 0.72;
  const shelfThick = 0.024 * S;

  const doorGap = 0.010 * S;
  const doorMargin = 0.016 * S;
  const doorW = (cabW - doorMargin * 2 - doorGap) * 0.5;
  const doorH = upperBayH - 0.024 * S;
  const doorThick = 0.036 * S;
  const doorHingeX = cabW * 0.5 - doorMargin;
  const doorHingeY = upperBayBotY + upperBayH * 0.5;
  const doorHingeZ = cabD * 0.5 + doorThick * 0.42;

  const drawerW = innerW - 0.024 * S;
  const drawerH = drawerBayH - wallT * 2 - 0.018 * S;
  const drawerD = innerD - 0.028 * S;
  const drawerStroke = 0.34 * S;
  const drawerCenterY = drawerBayBotY + drawerBayH * 0.5;

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.48);
  const L = strictLayout({
    S,
    cabW,
    cabD,
    footH,
    plinthH,
    wallT,
    drawerBayH,
    upperBayH,
    crownH,
    plinthTopY,
    drawerBayBotY,
    drawerBayTopY,
    upperBayBotY,
    upperBayTopY,
    crownTopY,
    innerW,
    innerD,
    shelfY,
    shelfThick,
    doorGap,
    doorMargin,
    doorW,
    doorH,
    doorThick,
    doorHingeX,
    doorHingeY,
    doorHingeZ,
    drawerW,
    drawerH,
    drawerD,
    drawerStroke,
    drawerCenterY,
    smoothVal,
    hasWeaponLoadout
  });

  const matBody = makeMat('mat_locker_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.62,
    metalness: 0.28,
    hdrMetalness: 0.48,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_locker_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_locker_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_locker_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matCrate = makeMat('mat_locker_crate', 'primary_surface', {
    color: pal.crate,
    roughness: 0.68,
    metalness: 0.16,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_locker_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_locker_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = -2; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 22, 0);
      ctx2d.lineTo(i * 22 + 12, 0);
      ctx2d.lineTo(i * 22 - 6, h);
      ctx2d.lineTo(i * 22 - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w - i * 22, 0);
      ctx2d.lineTo(w - i * 22 - 12, 0);
      ctx2d.lineTo(w - i * 22 + 6, h);
      ctx2d.lineTo(w - i * 22 + 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(54, 6, w - 108, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(54, 6, w - 108, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // SEC-04', w * 0.5, h * 0.52, w - 128);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.20, transparent: false });

  const matKeypadDecal = makeCanvasDecal('mat_locker_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E3A34';
    ctx2d.fillRect(20, 18, w - 40, 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCKED', w * 0.5, 48, w - 56);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        ctx2d.fillStyle = row === 3 && col === 2 ? glowHex : '#2B3544';
        ctx2d.fillRect(26 + col * 72, 92 + row * 38, 56, 28);
      }
    }
  }, {
    width: 256,
    height: 256,
    roughness: 0.16,
    metalness: 0.12,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
    if (matByName.mat_locker_trim) matByName.mat_locker_trim.color.set(p.trim);
    if (matByName.mat_locker_metal) matByName.mat_locker_metal.color.set(p.metal);
    if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
    if (matByName.mat_locker_wood) matByName.mat_locker_wood.color.set(p.wood);
    if (matByName.mat_locker_crate) matByName.mat_locker_crate.color.set(p.crate);
    if (matByName.mat_locker_glow) {
      matByName.mat_locker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_locker_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_locker_glow, gHex, 1.45);
    }
    if (matByName.mat_locker_keypad_decal) {
      setDayEmissive(matByName.mat_locker_keypad_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_locker_keypad_decal, gHex, 0.85);
    }
  });

  const rFootBot = 0.044 * S;
  const rFootTop = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFootBot, 0],
    [rFootBot, L.footH * 0.42],
    [rFootTop, L.footH * 0.72],
    [rFootTop, L.footH],
    [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(
        `locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        footGeo,
        matTrim
      );
      foot.position.set(
        sx * (L.cabW * 0.5 - 0.085 * S),
        0,
        sz * (L.cabD * 0.5 - 0.085 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.024 * S, 0.014 * S, 2, L.smoothVal)
  );
  const plinthMesh = markNamedPart(makeMesh('locker_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerBayGeo = makeRecessedPanel(
    L.cabW,
    L.drawerBayH,
    L.cabD,
    L.wallT,
    L.innerD,
    0.012 * S,
    { upAxis: '+z' }
  );
  const lowerBayMesh = markNamedPart(makeMesh('locker_lower_bay', lowerBayGeo, matBody));
  lowerBayMesh.position.set(0, L.drawerCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const upperBayGeo = makeRecessedPanel(
    L.cabW,
    L.upperBayH,
    L.cabD,
    L.wallT,
    L.innerD,
    0.014 * S,
    { upAxis: '+z' }
  );
  const upperBayMesh = markNamedPart(makeMesh('locker_upper_bay', upperBayGeo, matBody));
  upperBayMesh.position.set(0, L.upperBayBotY + L.upperBayH * 0.5, 0);
  animGroup.add(upperBayMesh);
  upperBayGeo.dispose();

  const beltBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW + 0.016 * S, 0.028 * S, L.cabD + 0.016 * S, 0.008 * S, 1, L.smoothVal)
  );
  const beltBand = makeMesh('locker_mid_belt_trim', beltBandGeo, matTrim);
  beltBand.position.set(0, L.drawerBayTopY, 0);
  animGroup.add(beltBand);
  beltBandGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW - 0.020 * S, L.crownH, L.cabD - 0.020 * S, 0.016 * S, 2, L.smoothVal)
  );
  const crownMesh = markNamedPart(makeMesh('locker_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.upperBayTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const topDeckGeo = makeRecessedPanel(
    L.cabW - 0.14 * S,
    0.028 * S,
    L.cabD - 0.14 * S,
    0.032 * S,
    0.018 * S,
    0.006 * S,
    { upAxis: '+y' }
  );
  const topDeck = markNamedPart(makeMesh('locker_top_utility_deck', topDeckGeo, matTrim));
  topDeck.position.set(0, L.crownTopY + 0.008 * S, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const headerPlaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW * 0.62, L.crownH * 0.68, 0.018 * S, 0.005 * S, 1, L.smoothVal)
  );
  const headerPlaque = markNamedPart(makeMesh('locker_header_plaque', headerPlaqueGeo, matTrim));
  mountOnBounds(headerPlaque, crownMesh, '+z', 0.004 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('locker_header_decal', headerPlaque, matHeaderDecal, [L.cabW * 0.58, L.crownH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  headerPlaqueGeo.dispose();

  const rRivet = 0.009 * S;
  const cornerGuardGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.038 * S, L.upperBayH + L.drawerBayH - 0.04 * S, 0.038 * S, 0.009 * S, 1, L.smoothVal)
  );
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`locker_corner_guard_${tag}`, cornerGuardGeo, matTrim);
      guard.position.set(
        sx * (L.cabW * 0.5 - 0.004 * S),
        L.plinthTopY + (L.drawerBayH + L.upperBayH) * 0.5,
        sz * (L.cabD * 0.5 - 0.004 * S)
      );
      animGroup.add(guard);

      for (const ry of [L.upperBayBotY + 0.14 * S, L.upperBayTopY - 0.14 * S]) {
        const rivet = makeMesh(`locker_rivet_${tag}_${ry > L.shelfY ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.cabW * 0.5 + 0.012 * S),
          ry,
          sz * (L.cabD * 0.5 - 0.008 * S)
        );
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const sideFace = sx > 0 ? '+x' : '-x';
    const ventPanel = makeMesh(
      `locker_side_vent_${sideTag}`,
      makeRecessedPanel(0.022 * S, 0.24 * S, L.cabD * 0.52, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: sideFace }),
      matTrim
    );
    ventPanel.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.upperBayTopY - 0.26 * S, 0);
    animGroup.add(ventPanel);

    const handleZ0 = -0.09 * S;
    const handleZ1 = 0.09 * S;
    const handleY = L.upperBayBotY + L.upperBayH * 0.42;
    const handleX = sx * (L.cabW * 0.5 + 0.036 * S);
    makeStrutBetween(
      `locker_side_handle_bar_${sideTag}`,
      [handleX, handleY, handleZ0],
      [handleX, handleY, handleZ1],
      0.012 * S,
      matMetal,
      { parent: animGroup, embed: 0.006 * S }
    );
    for (const hz of [handleZ0, handleZ1]) {
      makeStrutBetween(
        `locker_side_handle_post_${sideTag}_${hz > 0 ? 'f' : 'b'}`,
        [sx * (L.cabW * 0.5 - 0.012 * S), handleY, hz],
        [handleX, handleY, hz],
        0.010 * S,
        matTrim,
        { parent: animGroup, embed: 0.008 * S }
      );
    }

    const tieRing = makeMesh(`locker_top_ring_${sideTag}`, new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12), matMetal);
    tieRing.position.set(sx * (L.cabW * 0.5 - 0.08 * S), L.crownTopY + 0.016 * S, -L.cabD * 0.5 + 0.09 * S);
    tieRing.rotation.x = Math.PI * 0.35;
    animGroup.add(tieRing);
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const rearServiceGeo = makeRecessedPanel(
    L.cabW * 0.68,
    L.upperBayH * 0.58,
    0.024 * S,
    0.036 * S,
    0.014 * S,
    0.006 * S,
    { upAxis: '-z' }
  );
  const rearService = markNamedPart(makeMesh('locker_rear_service_panel', rearServiceGeo, matTrim));
  rearService.position.set(0, L.upperBayBotY + L.upperBayH * 0.52, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.032 * S, L.upperBayH + L.drawerBayH - 0.16 * S, 0.026 * S, 0.007 * S, 1, L.smoothVal)
  );
  for (const sx of [-1, 1]) {
    const conduit = makeMesh(`locker_rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matMetal);
    conduit.position.set(sx * (L.cabW * 0.40), L.plinthTopY + (L.drawerBayH + L.upperBayH) * 0.5, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(conduit);
  }
  conduitGeo.dispose();

  const rearLouverGeo = makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.018 * S, 0.004 * S, 1, L.smoothVal);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`locker_rear_louver_${i + 1}`, rearLouverGeo, matMetal);
    louver.position.set(0, L.drawerCenterY - 0.06 * S + i * 0.040 * S, -L.cabD * 0.5 - 0.008 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  rearLouverGeo.dispose();

  const shelfGeo = makeRoundedBox(L.innerW - 0.008 * S, L.shelfThick, L.innerD - 0.016 * S, 0.006 * S, 1, L.smoothVal);
  const shelfMesh = markNamedPart(makeMesh('locker_interior_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfY, -L.wallT * 0.35);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.innerW * 0.72, 0.016 * S, 0.026 * S, 0.005 * S, 1, L.smoothVal);
  const ledStrip = markNamedPart(makeMesh('locker_interior_led', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.upperBayTopY - L.wallT - 0.012 * S, L.cabD * 0.5 - 0.12 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const rackBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.innerW - 0.024 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, L.smoothVal)
  );
  const barrelRestBar = markNamedPart(makeMesh('locker_rifle_rest_bar', rackBarGeo, matTrim));
  barrelRestBar.position.set(0, L.upperBayBotY + 0.58 * S, -L.cabD * 0.5 + L.wallT + 0.075 * S);
  const stockCradle = makeMesh('locker_stock_cradle', rackBarGeo, matTrim);
  stockCradle.position.set(0, L.upperBayBotY + L.wallT + 0.022 * S, -L.cabD * 0.5 + L.wallT + 0.11 * S);
  animGroup.add(barrelRestBar, stockCradle);
  rackBarGeo.dispose();

  const rifleSpacing = Math.min(0.24 * S, (L.innerW - 0.16 * S) / 2.2);
  const rifleXs = [-rifleSpacing, 0, rifleSpacing];
  const rifleBaseY = L.upperBayBotY + L.wallT + 0.044 * S;
  const rifleZ = -L.cabD * 0.5 + L.wallT + 0.11 * S;

  if (L.hasWeaponLoadout) {
    const rBarrel = 0.012 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [rBarrel, 0],
      [rBarrel, 0.34 * S],
      [rBarrel * 1.35, 0.35 * S],
      [rBarrel * 1.35, 0.40 * S],
      [0, 0.40 * S]
    ], 10);
    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.22 * S, 0.095 * S, 0.008 * S, 1, 2.4));
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.24 * S, 0.076 * S, 0.008 * S, 1, 2.5));
    const magGeo = makeRoundedBox(0.028 * S, 0.11 * S, 0.056 * S, 0.005 * S, 1, 2.4);
    const opticGeo = makeRoundedBox(0.030 * S, 0.095 * S, 0.044 * S, 0.006 * S, 1, 2.4);

    for (let i = 0; i < rifleXs.length; i++) {
      const rx = rifleXs[i];
      const idx = i + 1;
      const stock = makeMesh(`locker_rifle_stock_${idx}`, stockGeo, i === 1 ? matTrim : matWood);
      stock.position.set(rx, rifleBaseY + 0.11 * S, rifleZ);
      const receiver = markNamedPart(makeMesh(`locker_rifle_receiver_${idx}`, receiverGeo, matMetal));
      receiver.position.set(rx, rifleBaseY + 0.33 * S, rifleZ + 0.006 * S);
      const barrel = makeMesh(`locker_rifle_barrel_${idx}`, barrelGeo, matTrim);
      barrel.position.set(rx, rifleBaseY + 0.44 * S, rifleZ + 0.008 * S);
      const mag = makeMesh(`locker_rifle_mag_${idx}`, magGeo, matTrim);
      mag.position.set(rx, rifleBaseY + 0.32 * S, rifleZ + 0.062 * S);
      mag.rotation.x = 0.26;
      const optic = makeMesh(`locker_rifle_optic_${idx}`, opticGeo, matBrass);
      optic.position.set(rx, rifleBaseY + 0.35 * S, rifleZ - 0.036 * S);
      animGroup.add(stock, receiver, barrel, mag, optic);
    }
    barrelGeo.dispose();
    stockGeo.dispose();
    receiverGeo.dispose();
    magGeo.dispose();
    opticGeo.dispose();

    const caseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.18 * S, 0.010 * S, 1, L.smoothVal));
    const caseLatchGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const shelfTopY = L.shelfY + L.shelfThick * 0.5;
    const casePositions = [
      [-L.innerW * 0.24, shelfTopY + 0.065 * S, -0.02 * S, 0.03],
      [L.innerW * 0.20, shelfTopY + 0.065 * S, -0.01 * S, -0.04]
    ];
    for (let ci = 0; ci < casePositions.length; ci++) {
      const [cx, cy, cz, cyaw] = casePositions[ci];
      const ammoCase = markNamedPart(makeMesh(`locker_shelf_ammo_case_${ci + 1}`, caseGeo, matCrate));
      ammoCase.position.set(cx, cy, cz);
      ammoCase.rotation.y = cyaw + (rand() - 0.5) * 0.04;
      const latch = makeMesh(`locker_shelf_case_latch_${ci + 1}`, caseLatchGeo, matBrass);
      latch.position.set(cx, cy + 0.010 * S, cz + 0.092 * S);
      animGroup.add(ammoCase, latch);
    }
    caseGeo.dispose();
    caseLatchGeo.dispose();

    const rBeacon = 0.046 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 1.18, 0],
      [rBeacon * 1.18, 0.028 * S],
      [rBeacon * 0.92, 0.038 * S],
      [0, 0.038 * S]
    ], 12);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.78, 0],
      [rBeacon * 0.74, 0.048 * S],
      [rBeacon * 0.44, 0.072 * S],
      [0, 0.078 * S]
    ], 12);
    const beaconX = L.cabW * 0.28;
    const beaconZ = -0.04 * S;
    const beaconBase = markNamedPart(makeMesh('locker_top_beacon_base', beaconBaseGeo, matTrim));
    beaconBase.position.set(beaconX, L.crownTopY + 0.014 * S, beaconZ);
    const beaconDome = makeMesh('locker_top_beacon_dome', beaconDomeGeo, matGlow, false);
    beaconDome.position.set(beaconX, L.crownTopY + 0.048 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    makeStrutBetween(
      'locker_comms_antenna',
      [-L.cabW * 0.34, L.crownTopY + 0.012 * S, -L.cabD * 0.22],
      [-L.cabW * 0.36, L.crownTopY + 0.24 * S, -L.cabD * 0.26],
      [0.011 * S, 0.004 * S],
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.drawerCenterY, L.cabD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW,
    L.drawerH,
    L.drawerD,
    0.024 * S,
    L.drawerH * 0.78,
    0.006 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('locker_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.008 * S);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW - 0.036 * S, L.drawerBayH - 0.036 * S, 0.032 * S, 0.009 * S, 2, L.smoothVal)
  );
  const drawerFront = markNamedPart(makeMesh('locker_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.010 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerHandleW = Math.min(0.28 * S, L.cabW * 0.32);
  makeStrutBetween(
    'locker_drawer_handle_bar',
    [-drawerHandleW * 0.5, 0.02 * S, 0.048 * S],
    [drawerHandleW * 0.5, 0.02 * S, 0.048 * S],
    0.011 * S,
    matMetal,
    { parent: drawerOff, embed: 0.005 * S }
  );
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `locker_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * drawerHandleW * 0.5, 0.02 * S, 0.016 * S],
      [sx * drawerHandleW * 0.5, 0.02 * S, 0.048 * S],
      0.009 * S,
      matTrim,
      { parent: drawerOff, embed: 0.008 * S }
    );
  }

  if (L.hasWeaponLoadout) {
    const packGeo = makeRoundedBox(0.14 * S, 0.095 * S, 0.16 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const ammoPack = makeMesh(`locker_drawer_ammo_pack_${sx > 0 ? 'l' : 'r'}`, packGeo, matBrass);
      ammoPack.position.set(sx * (L.drawerW * 0.22), -L.drawerH * 0.14, -L.drawerD * 0.45);
      drawerOff.add(ammoPack);
    }
    packGeo.dispose();
  }

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', {
    rot: [0, openAmount * 1.62, 0]
  });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', {
    rot: [0, -openAmount * 1.62, 0]
  });

  const rHinge = 0.015 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.036 * S],
    [rHinge, -0.036 * S],
    [rHinge, 0.036 * S],
    [0, 0.036 * S]
  ], 10);

  const winW = L.doorW - 0.11 * S;
  const winH = L.doorH * 0.34;
  const winCenterY = L.doorH * 0.21;
  const lowerPanelH = L.doorH * 0.38;
  const lowerPanelY = -L.doorH * 0.24;

  const doorFrameOuter = [
    [-L.doorW * 0.5, -L.doorH * 0.5],
    [L.doorW * 0.5, -L.doorH * 0.5],
    [L.doorW * 0.5, L.doorH * 0.5],
    [-L.doorW * 0.5, L.doorH * 0.5]
  ];
  const doorWindowHole = [
    [-winW * 0.5, winCenterY - winH * 0.5],
    [winW * 0.5, winCenterY - winH * 0.5],
    [winW * 0.5, winCenterY + winH * 0.5],
    [-winW * 0.5, winCenterY + winH * 0.5]
  ];
  const doorLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorFrameOuter, L.doorThick, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1,
    holes: [doorWindowHole]
  }));
  const doorGlassGeo = makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const doorKickGeo = makeRecessedPanel(L.doorW - 0.09 * S, lowerPanelH, 0.016 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });

  const doorsCfg = [
    { side: 'l', dirX: -1, host: doorLOff },
    { side: 'r', dirX: 1, host: doorROff }
  ];

  for (const cfg of doorsCfg) {
    const cx = cfg.dirX * (L.doorW * 0.5);
    const leaf = markNamedPart(makeMesh(`locker_door_leaf_${cfg.side}`, doorLeafGeo, matBody));
    leaf.position.set(cx, 0, 0);
    cfg.host.add(leaf);

    const glass = makeMesh(`locker_door_glass_${cfg.side}`, doorGlassGeo, matGlass, false);
    glass.position.set(cx, winCenterY, 0);
    cfg.host.add(glass);

    const kick = makeMesh(`locker_door_kick_${cfg.side}`, doorKickGeo, matTrim);
    kick.position.set(cx, lowerPanelY, L.doorThick * 0.5 + 0.004 * S);
    cfg.host.add(kick);

    for (const by of [winCenterY - winH * 0.22, winCenterY + winH * 0.22]) {
      makeStrutBetween(
        `locker_door_bar_${cfg.side}_${by > winCenterY ? 't' : 'b'}`,
        [cx - winW * 0.5 - 0.012 * S, by, L.doorThick * 0.5 + 0.008 * S],
        [cx + winW * 0.5 + 0.012 * S, by, L.doorThick * 0.5 + 0.008 * S],
        0.007 * S,
        matMetal,
        { parent: cfg.host, embed: 0.006 * S }
      );
    }

    for (const [hi, hy] of [[1, -L.doorH * 0.34], [2, 0], [3, L.doorH * 0.34]]) {
      const hinge = makeMesh(`locker_hinge_${cfg.side}_${hi}`, hingeGeo, matMetal);
      hinge.position.set(0, hy, 0);
      cfg.host.add(hinge);
    }

    const handleX = cfg.dirX * (L.doorW - 0.056 * S);
    makeStrutBetween(
      `locker_door_handle_${cfg.side}`,
      [handleX, -0.10 * S, L.doorThick * 0.5 + 0.036 * S],
      [handleX, 0.08 * S, L.doorThick * 0.5 + 0.036 * S],
      0.011 * S,
      matMetal,
      { parent: cfg.host, embed: 0.005 * S }
    );
    for (const hy of [-0.10 * S, 0.08 * S]) {
      makeStrutBetween(
        `locker_door_handle_post_${cfg.side}_${hy > 0 ? 't' : 'b'}`,
        [handleX, hy, L.doorThick * 0.5 - 0.006 * S],
        [handleX, hy, L.doorThick * 0.5 + 0.036 * S],
        0.009 * S,
        matTrim,
        { parent: cfg.host, embed: 0.008 * S }
      );
    }
  }
  doorLeafGeo.dispose();
  doorGlassGeo.dispose();
  doorKickGeo.dispose();
  hingeGeo.dispose();

  const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.026 * S, 0.007 * S, 1, L.smoothVal));
  const keypadMesh = markNamedPart(makeMesh('locker_biometric_keypad', keypadGeo, matTrim));
  keypadMesh.position.set(-(L.doorW - 0.115 * S), -0.02 * S, L.doorThick * 0.5 + 0.014 * S);
  doorLOff.add(keypadMesh);
  mountSurfaceDecal('locker_keypad_screen', keypadMesh, matKeypadDecal, [0.095 * S, 0.122 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: doorLOff
  });
  keypadGeo.dispose();

  const statusLed = makeMesh('locker_keypad_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
  statusLed.position.set(-(L.doorW - 0.115 * S), 0.072 * S, L.doorThick * 0.5 + 0.024 * S);
  doorLOff.add(statusLed);

  const lockHubGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.038 * S, 0.022 * S],
    [0.026 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 12);
  const lockHub = markNamedPart(makeMesh('locker_vault_lock_hub', lockHubGeo, matBrass));
  lockHub.rotation.x = Math.PI * 0.5;
  lockHub.position.set(L.doorW - 0.11 * S, -0.02 * S, L.doorThick * 0.5 + 0.006 * S);
  doorROff.add(lockHub);
  lockHubGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.shelfY + L.shelfThick * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'weapon_ranged', 'weapon_melee']
  });
  for (let i = 0; i < rifleXs.length; i++) {
    addSocket(`slot_${i + 1}`, animGroup, [rifleXs[i], rifleBaseY, rifleZ], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
  }
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('drawer_slot', drawerOff, [0, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'ammo_quiver']
  });

  addAutoCollider([plinthMesh, lowerBayMesh, upperBayMesh, crownMesh], {
    name: 'col_locker_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOff, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOff,
    layer: 'prop'
  });
  addAutoCollider(doorROff, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROff,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_drawer_ammo',
    type: 'box',
    parentNode: drawerOff,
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