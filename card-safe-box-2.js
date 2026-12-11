// Asset: card_safe_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Keycard-activated stylized security safe with hollow vault interior, hinged door, deadbolts, OLED keypad, and RFID card reader.

export const meta = {
  id: 'card_safe_box',
  name: 'Keycard Safe Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'keycard_trigger', 'loot_source', 'customizable_colorway'],
  sceneTags: ['safe', 'vault', 'keycard', 'security', 'heist', 'trigger', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower vault cavity floor for primary loot, documents, or mission pickups',
    slot_1: 'Upper interior vault shelf for secondary keycards, drives, or small valuables',
    top_stack: 'Top armored plate for stacking small props, folders, or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'arctic_vault', 'crimson_heist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    cardInserted: {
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
      label: 'Tactical Keycard Safe',
      values: { colorway: 'tactical_slate', accentColor: '', safeWidth: 0.72, cardInserted: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Lockbox',
      values: { colorway: 'arctic_vault', accentColor: '', safeWidth: 0.56, cardInserted: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Vault',
      values: { colorway: 'crimson_heist', accentColor: '', safeWidth: 0.92, cardInserted: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Breach Open Vault',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', safeWidth: 0.76, cardInserted: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Uncarded Safe',
      values: { colorway: 'arctic_vault', accentColor: '#FF9E2C', safeWidth: 0.84, cardInserted: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_access_keycard',
    'wall_keycard_terminal',
    'gold_bullion_stack',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'arctic_vault', 'crimson_heist'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.56, 0.92, 0.72);
  const cardInserted = options.cardInserted !== undefined ? Boolean(options.cardInserted) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeWidth, cardInserted, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: { body: '#4A5464', trim: '#2B313B', metal: '#B8C4D0', brass: '#D4A24C', card: '#2F6FD6', led: '#00E5FF', felt: '#323946' },
    arctic_vault:   { body: '#DCE4EC', trim: '#3A414A', metal: '#9AA8B8', brass: '#D4A24C', card: '#FF9E2C', led: '#3FB950', felt: '#445060' },
    crimson_heist:  { body: '#8C323E', trim: '#2E2A32', metal: '#C2CBD6', brass: '#E6B84C', card: '#FFF6E5', led: '#FF9E2C', felt: '#3D262D' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const S = scaleVal;
  const safeW = safeWidth * S;
  const safeH = 0.64 * S;
  const safeD = 0.54 * S;
  const footH = 0.042 * S;
  const wallThick = 0.064 * S;
  const cavityDepth = safeD * 0.78;
  const topCapH = 0.026 * S;
  const doorW = safeW - 0.048 * S;
  const doorH = safeH - 0.048 * S;
  const doorThick = 0.048 * S;
  const doorHingeX = doorW * 0.5;
  const doorCenterY = footH + safeH * 0.5;
  const doorHingeZ = safeD * 0.5 + 0.008 * S;
  const innerHalfW = safeW * 0.5 - wallThick - 0.012 * S;
  const innerFloorY = footH + wallThick;
  const shelfY = footH + safeH * 0.52;
  const handleLocalX = doorW * 0.28;
  const handleLocalY = -doorH * 0.16;
  const screenW = Math.min(doorW * 0.44, 0.28 * S);
  const screenH = 0.115 * S;
  const rRivet = 0.011 * S;
  const rHinge = 0.022 * S;
  const rBolt = 0.015 * S;

  const L = strictLayout({
    S, safeW, safeH, safeD, footH, wallThick, cavityDepth, topCapH,
    doorW, doorH, doorThick, doorHingeX, doorCenterY, doorHingeZ,
    innerHalfW, innerFloorY, shelfY, handleLocalX, handleLocalY,
    screenW, screenH, rRivet, rHinge, rBolt
  });

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_safe_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matMetal = makeMat('mat_safe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_safe_card', 'cloth_accent', {
    color: pal.card, roughness: 0.40, metalness: 0.04
  });
  const matGlass = makeMat('mat_safe_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matScreen = makeCanvasDecal('mat_safe_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(openAmount > 0.05 ? 'UNLOCKED' : 'CARD LOCK', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(cardInserted ? 'ID: SEC-04 OK' : 'INSERT KEYCARD', w * 0.5, h * 0.76, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  const matTopDecal = makeCanvasDecal('mat_safe_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VAULT UNIT 04', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('RFID CLASS-A SAFE', w * 0.5, h * 0.78, w - 56);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });
  const matRearDecal = makeCanvasDecal('mat_safe_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(14, 14, w - 28, 42);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: ANCHORED', w * 0.5, 45, w - 48);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DC 12V / BACKUP CELL', w * 0.5, 108, w - 48);
    ctx2d.fillText('SN: OP3D-9042-K', w * 0.5, 152, w - 48);
  }, { width: 384, height: 192, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_felt) matByName.mat_safe_felt.color.set(p.felt);
    if (matByName.mat_safe_metal) matByName.mat_safe_metal.color.set(p.metal);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_card) matByName.mat_safe_card.color.set(p.card);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(gHex);
      setDayEmissive(matByName.mat_safe_led, gHex, 0.28);
      setNightEmissive(matByName.mat_safe_led, gHex, 1.45);
    }
    if (matByName.mat_safe_screen) {
      setDayEmissive(matByName.mat_safe_screen, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_safe_screen, '#FFFFFF', 0.95);
    }
  });

  // 1. Hollow Safe Chassis (Front-opening +Z cavity)
  const bodyGeo = makeRecessedPanel(L.safeW, L.safeH, L.safeD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('safe_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.safeH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Feet, Corner Bumpers & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.014 * S, 2, smoothVal));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.safeH + 0.008 * S, 0.056 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`safe_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.safeW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.safeD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`safe_corner_${tag}`, cornerGeo, matTrim);
      bumper.position.set(sx * (L.safeW * 0.5 - 0.016 * S), L.footH + L.safeH * 0.5, sz * (L.safeD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      for (const [ri, ry] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`safe_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.safeW * 0.5 + 0.012 * S), L.footH + L.safeH * ry, sz * (L.safeD * 0.5 - 0.018 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Top Armored Plate & Tie-Down Bars (Top-Down Detail)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.safeW * 0.80, L.topCapH, L.safeD * 0.78, 0.008 * S, 2, smoothVal));
  const topCap = markNamedPart(makeMesh('safe_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.footH + L.safeH + L.topCapH * 0.5 - 0.006 * S, -0.01 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, L.safeD * 0.62, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`safe_top_rail_${sx > 0 ? 'l' : 'r'}`, barGeo, matMetal);
    bar.position.set(sx * (L.safeW * 0.34), L.footH + L.safeH + L.topCapH + 0.004 * S, -0.01 * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  mountSurfaceDecal('safe_top_badge', topCap, matTopDecal, [L.safeW * 0.48, 0.15 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side Structural Ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.038 * S, L.safeD * 0.68, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [[1, 0.34], [2, 0.66]]) {
      const rib = makeMesh(`safe_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, sideRibGeo, matMetal);
      rib.position.set(sx * (L.safeW * 0.5 + 0.004 * S), L.footH + L.safeH * ry, 0);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // 5. Rear Maintenance Panel, Power Pack & Anchor Flanges (Back-3/4 Detail)
  const rearPlateGeo = makeRecessedPanel(L.safeW * 0.64, L.safeH * 0.58, 0.024 * S, 0.026 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('safe_rear_panel', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.safeH * 0.54, -L.safeD * 0.5 - 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
  const batteryBox = makeMesh('safe_rear_battery', batteryGeo, matMetal);
  batteryBox.position.set(-L.safeW * 0.18, L.footH + L.safeH * 0.54, -L.safeD * 0.5 - 0.026 * S);
  animGroup.add(batteryBox);
  batteryGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const hexBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`safe_rear_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
    flange.position.set(sx * (L.safeW * 0.28), L.footH + 0.075 * S, -L.safeD * 0.5 - 0.006 * S);
    animGroup.add(flange);

    const bolt = makeMesh(`safe_rear_bolt_${sx > 0 ? 'l' : 'r'}`, hexBoltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(sx * (L.safeW * 0.28), L.footH + 0.075 * S, -L.safeD * 0.5 - 0.020 * S);
    animGroup.add(bolt);
  }
  flangeGeo.dispose();
  hexBoltGeo.dispose();

  mountSurfaceDecal('safe_rear_spec_decal', rearPlate, matRearDecal, [L.safeW * 0.28, 0.13 * S], {
    face: '-z',
    offsetUV: [-L.safeW * 0.12, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hollow Interior Felt Liner, Steel Shelf & Vault Valuables
  const innerDepth = L.cavityDepth - 0.04 * S;
  const innerCenterZ = L.safeD * 0.5 - L.cavityDepth * 0.5 - 0.015 * S;
  const feltGeo = makeRoundedBox(L.innerHalfW * 1.96, 0.014 * S, innerDepth, 0.004 * S, 1, 2.2);
  const feltLiner = markNamedPart(makeMesh('safe_interior_liner', feltGeo, matFelt));
  feltLiner.position.set(0, L.innerFloorY + 0.007 * S, innerCenterZ);
  animGroup.add(feltLiner);
  feltGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 1.96, 0.022 * S, innerDepth * 0.94, 0.005 * S, 1, 2.5));
  const shelfMesh = markNamedPart(makeMesh('safe_interior_shelf', shelfGeo, matMetal));
  shelfMesh.position.set(0, L.shelfY, innerCenterZ - 0.01 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // Bullion Bars (Bottom Bay)
  const barIngotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.175 * S, 0.008 * S, 2, 2.3, 0.82));
  const barCoords = [
    [-0.062 * S, L.innerFloorY + 0.036 * S, innerCenterZ + 0.01 * S, 0.04],
    [0.056 * S, L.innerFloorY + 0.036 * S, innerCenterZ - 0.01 * S, -0.05],
    [-0.004 * S, L.innerFloorY + 0.080 * S, innerCenterZ, 0.02]
  ];
  for (const [bi, [bx, by, bz, rotY]] of barCoords.entries()) {
    const ingot = makeMesh(`safe_bullion_${bi + 1}`, barIngotGeo, matBrass);
    ingot.position.set(bx, by, bz);
    ingot.rotation.y = rotY;
    animGroup.add(ingot);
  }
  barIngotGeo.dispose();

  // Encrypted Data Drive (Upper Shelf)
  const driveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.195 * S, 0.008 * S, 2, smoothVal));
  const dataDrive = markNamedPart(makeMesh('safe_data_drive', driveGeo, matTrim));
  dataDrive.position.set(0.02 * S, L.shelfY + 0.029 * S, innerCenterZ);
  dataDrive.rotation.y = -0.14;
  animGroup.add(dataDrive);
  driveGeo.dispose();

  const driveLedGeo = makeRoundedBox(0.064 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const driveLed = makeMesh('safe_drive_led', driveLedGeo, matLed, false);
  driveLed.position.set(0.02 * S, L.shelfY + 0.032 * S, innerCenterZ + 0.095 * S);
  driveLed.rotation.y = -0.14;
  animGroup.add(driveLed);
  driveLedGeo.dispose();

  // 7. Exterior Barrel Hinges (Mechanical Bridge on -X Edge)
  const hingeGeo = makeLatheProfile([
    [0, -0.048 * S], [L.rHinge * 0.85, -0.048 * S], [L.rHinge, -0.038 * S],
    [L.rHinge, 0.038 * S], [L.rHinge * 0.85, 0.048 * S], [0, 0.048 * S]
  ], 12);
  for (const [hi, hy] of [[1, 0.28], [2, 0.72]]) {
    const hinge = makeMesh(`safe_hinge_barrel_${hi}`, hingeGeo, matMetal);
    hinge.position.set(-L.doorHingeX - 0.004 * S, L.footH + L.safeH * hy, L.doorHingeZ);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 8. Hinged Vault Door Assembly (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.014 * S, 2, smoothVal));
  const doorSlab = markNamedPart(makeMesh('safe_door_slab', doorSlabGeo, matBody));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const doorBezelGeo = makeRecessedPanel(L.doorW - 0.056 * S, L.doorH - 0.056 * S, 0.022 * S, 0.024 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
  const doorBezel = markNamedPart(makeMesh('safe_door_bezel', doorBezelGeo, matTrim));
  doorBezel.position.set(L.doorW * 0.5, 0, L.doorThick + 0.007 * S);
  doorOffset.add(doorBezel);
  doorBezelGeo.dispose();

  // Inner Steel Locking Deadbolts (Visible when door swings open)
  const deadboltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.044 * S], [L.rBolt * 0.78, 0.052 * S], [0, 0.052 * S]
  ], 10);
  for (const [di, dy] of [[1, -0.15 * S], [2, 0.15 * S]]) {
    const bolt = makeMesh(`safe_deadbolt_${di}`, deadboltGeo, matMetal);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.doorW - 0.014 * S, dy, L.doorThick * 0.42);
    doorOffset.add(bolt);
  }
  deadboltGeo.dispose();

  // 9. OLED Display, Protective Glass & Tactile 3x3 Keypad
  const screenBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, 0.016 * S, 0.006 * S, 1, 2.4));
  const screenBox = markNamedPart(makeMesh('safe_screen_housing', screenBoxGeo, matTrim));
  screenBox.position.set(L.doorW * 0.34, L.doorH * 0.24, L.doorThick + 0.014 * S);
  doorOffset.add(screenBox);
  screenBoxGeo.dispose();

  mountSurfaceDecal('safe_oled_screen', screenBox, matScreen, [L.screenW * 0.88, L.screenH * 0.80], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: doorOffset
  });

  const glassGeo = makeRoundedBox(L.screenW * 0.90, L.screenH * 0.82, 0.004 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('safe_screen_glass', glassGeo, matGlass, false);
  glassMesh.position.set(L.doorW * 0.34, L.doorH * 0.24, L.doorThick + 0.027 * S);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.2));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const kMat = (row === 2 && col === 2) ? matLed : matMetal;
      const key = makeMesh(`safe_key_${row}_${col}`, keyGeo, kMat, false);
      key.position.set(
        L.doorW * 0.34 + (col - 1) * 0.044 * S,
        L.doorH * 0.055 - row * 0.036 * S,
        L.doorThick + 0.016 * S
      );
      doorOffset.add(key);
    }
  }
  keyGeo.dispose();

  // 10. Keycard Reader Module & Optional Inserted RFID Keycard
  const readerX = L.doorW * 0.76;
  const readerY = L.doorH * 0.04;
  const readerZ = L.doorThick + 0.022 * S;
  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.23 * S, 0.034 * S, 0.010 * S, 2, smoothVal));
  const readerMesh = markNamedPart(makeMesh('safe_card_reader', readerGeo, matTrim));
  readerMesh.position.set(readerX, readerY, readerZ);
  doorOffset.add(readerMesh);
  readerGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.145 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`safe_card_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(readerX + sx * 0.016 * S, readerY - 0.016 * S, readerZ + 0.018 * S);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.072 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('safe_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(readerX, readerY + 0.084 * S, readerZ + 0.016 * S);
  doorOffset.add(ledBar);
  ledBarGeo.dispose();

  if (cardInserted) {
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.082 * S, 0.118 * S, 0.003 * S, 1, 2.2));
    const cardMesh = markNamedPart(makeMesh('safe_rfid_card', cardGeo, matCard));
    cardMesh.position.set(readerX, readerY - 0.016 * S, readerZ + 0.056 * S);
    doorOffset.add(cardMesh);
    cardGeo.dispose();

    const chipGeo = makeRoundedBox(0.009 * S, 0.020 * S, 0.024 * S, 0.002 * S, 1, 2.0);
    const chipMesh = makeMesh('safe_card_chip', chipGeo, matBrass, false);
    chipMesh.position.set(readerX, readerY - 0.010 * S, readerZ + 0.068 * S);
    doorOffset.add(chipMesh);
    chipGeo.dispose();

    const stripeGeo = makeRoundedBox(0.009 * S, 0.014 * S, 0.098 * S, 0.001 * S, 1, 2.0);
    const stripeMesh = makeMesh('safe_card_stripe', stripeGeo, matTrim, false);
    stripeMesh.position.set(readerX, readerY + 0.018 * S, readerZ + 0.058 * S);
    doorOffset.add(stripeMesh);
    stripeGeo.dispose();

    const clipGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const clipMesh = makeMesh('safe_card_lanyard_ring', clipGeo, matMetal, false);
    clipMesh.rotation.y = Math.PI * 0.5;
    clipMesh.position.set(readerX, readerY - 0.016 * S, readerZ + 0.122 * S);
    doorOffset.add(clipMesh);
    clipGeo.dispose();
  }

  // 11. Articulated Vault Handle (Secondary Joint on Door)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', doorOffset, [L.handleLocalX, L.handleLocalY, L.doorThick + 0.018 * S], {
    role: 'handle_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: openAmount > 0.05 ? 0.5 : 0.0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', {
    rot: [0, 0, openAmount > 0.05 ? -0.78 : 0]
  });

  const hubGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.032 * S, 0.028 * S],
    [0.026 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('safe_handle_hub', hubGeo, matMetal));
  hubMesh.rotation.x = Math.PI * 0.5;
  handleOffset.add(hubMesh);
  hubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, smoothVal));
  const leverArm = makeMesh('safe_handle_arm', leverArmGeo, matMetal);
  leverArm.position.set(0.052 * S, 0, 0.042 * S);
  handleOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.030 * S, 0.010 * S, 2, smoothVal));
  const gripMesh = makeMesh('safe_handle_grip', gripGeo, matBrass);
  gripMesh.position.set(0.088 * S, 0, 0.044 * S);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 12. Standard Sockets & Dual Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.02 * S, innerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.018 * S, innerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.safeH + L.topCapH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorSlab, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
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