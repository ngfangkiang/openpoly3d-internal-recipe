// Asset: card_safe_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Keycard-operated stylized security safe box with hollow vault cavity, hinged door, locking wheel, and sliding card tray.
export const meta = {
  id: 'card_safe_box',
  name: 'Card Safe Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'keycard_lock', 'customizable_colorway'],
  sceneTags: ['safe', 'vault', 'keycard', 'card', 'security', 'container', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding vault card tray for collectible cards, keycards, or small pickups',
    top_stack: 'Top center deck of safe housing for stacking props or scanners',
    slot_1: 'Front keycard reader slot on the vault door'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vault_slate',
      options: ['vault_slate', 'obsidian_gold', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.88,
      step: 0.04
    },
    hasCardStacks: {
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
      label: 'Vault Slate Safe',
      values: { colorway: 'vault_slate', accentColor: '', safeWidth: 0.68, hasCardStacks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'tactical_olive', accentColor: '', safeWidth: 0.54, hasCardStacks: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Vault',
      values: { colorway: 'obsidian_gold', accentColor: '', safeWidth: 0.88, hasCardStacks: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cyber Vault',
      values: { colorway: 'vault_slate', accentColor: '#00E5FF', safeWidth: 0.72, hasCardStacks: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Treasury',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', safeWidth: 0.80, hasCardStacks: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_access_keycard',
    'wall_keycard_terminal',
    'armored_loot_case',
    'desk_card_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vault_slate', 'obsidian_gold', 'tactical_olive'], 'vault_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.54, 0.88, 0.68);
  const hasCardStacks = options.hasCardStacks !== undefined ? Boolean(options.hasCardStacks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeWidth, hasCardStacks, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vault_slate:    { body: '#465160', trim: '#262C35', hardware: '#B8C4D0', lining: '#2B3A55', foil: '#D4A24C', card: '#E8EEF5', led: '#00E5FF' },
    obsidian_gold:  { body: '#2D313A', trim: '#1C1F26', hardware: '#D4A24C', lining: '#6E2233', foil: '#F2C14E', card: '#FFF6E5', led: '#FF9E2C' },
    tactical_olive: { body: '#4D5C46', trim: '#2A3027', hardware: '#9EA8B0', lining: '#384234', foil: '#C99846', card: '#E2E6DC', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.vault_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = safeWidth * S;
  const bodyH = 0.50 * S;
  const bodyD = 0.48 * S;
  const footH = 0.036 * S;
  const wallT = 0.044 * S;
  const cavityD = bodyD - wallT;
  const innerW = bodyW - wallT * 2;
  const innerH = bodyH - wallT * 2;
  const doorW = bodyW - wallT * 0.92;
  const doorH = bodyH - wallT * 0.92;
  const doorThick = 0.042 * S;
  const hingeX = -bodyW * 0.5 + wallT * 0.46;
  const hingeY = footH + bodyH * 0.5;
  const hingeZ = bodyD * 0.5 + 0.008 * S;
  const trayBaseY = footH + wallT + 0.014 * S;
  const traySlide = openAmount > 0.35 ? ((openAmount - 0.35) / 0.65) * (cavityD * 0.34) : 0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallT, cavityD, innerW, innerH,
    doorW, doorH, doorThick, hingeX, hingeY, hingeZ, trayBaseY, traySlide, smooth
  });

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_safe_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLining = makeMat('mat_safe_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matFoil = makeMat('mat_card_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_card_body', 'primary_surface', {
    color: pal.card, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vault_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_hardware) matByName.mat_safe_hardware.color.set(p.hardware);
    if (matByName.mat_safe_lining) matByName.mat_safe_lining.color.set(p.lining);
    if (matByName.mat_card_foil) matByName.mat_card_foil.color.set(p.foil);
    if (matByName.mat_card_body) matByName.mat_card_body.color.set(p.card);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(lHex);
      setDayEmissive(matByName.mat_safe_led, lHex, 0.25);
      setNightEmissive(matByName.mat_safe_led, lHex, 1.45);
    }
  });

  const bodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.016 * S, { face: '+z' }
  ));
  const bodyMesh = markNamedPart(makeMesh('safe_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.012 * S, 1, L.smooth));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.26, 0.056 * S, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`safe_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const guardTop = makeMesh(`safe_guard_top_${tag}`, cornerGuardGeo, matTrim);
      guardTop.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.footH + L.bodyH - 0.058 * S, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(guardTop);
    }

    const sideHandleGeo = makeTaperedTube([
      [0, 0.065 * S, -0.055 * S],
      [sx * 0.036 * S, 0.065 * S, -0.045 * S],
      [sx * 0.036 * S, 0.065 * S, 0.045 * S],
      [0, 0.065 * S, 0.055 * S]
    ], 0.011 * S, 14, 8, { profile: 'round', capEnds: true });
    const sideHandle = makeMesh(`safe_side_handle_${sx > 0 ? 'l' : 'r'}`, sideHandleGeo, matHardware);
    sideHandle.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.bodyH * 0.46, 0);
    animGroup.add(sideHandle);
    sideHandleGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.bodyD * 0.78, 0.008 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`safe_top_rail_${sx > 0 ? 'l' : 'r'}`, topRailGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), L.footH + L.bodyH + 0.008 * S, 0);
    animGroup.add(rail);
  }
  topRailGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.014 * S, L.bodyD * 0.34, 0.006 * S, 1, L.smooth));
  const topPlate = markNamedPart(makeMesh('safe_top_badge_plate', topPlateGeo, matHardware));
  topPlate.position.set(0, L.footH + L.bodyH + 0.004 * S, -0.02 * S);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.54, L.bodyH * 0.36, 0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('safe_rear_vent', rearVentGeo, matTrim));
  rearVent.position.set(0, L.footH + L.bodyH * 0.64, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.42, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`safe_rear_slat_${i + 1}`, louverGeo, matHardware);
    slat.position.set(0, L.footH + L.bodyH * (0.54 + i * 0.065), -L.bodyD * 0.5 - 0.010 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.075 * S, 0.032 * S, 0.008 * S, 1, L.smooth));
  const conduit = makeMesh('safe_rear_conduit', conduitGeo, matTrim);
  conduit.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const rCable = 0.009 * S;
  const cableGeo = makeTaperedTube([
    [-L.bodyW * 0.22, L.footH + L.bodyH * 0.20, -L.bodyD * 0.5 - 0.012 * S],
    [-L.bodyW * 0.22, L.footH + L.bodyH * 0.10, -L.bodyD * 0.5 - 0.038 * S],
    [-L.bodyW * 0.14, L.footH + 0.016 * S, -L.bodyD * 0.5 - 0.018 * S]
  ], rCable, 12, 8, { profile: 'round', capEnds: true });
  const cableMesh = makeMesh('safe_rear_cable', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_safe_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERIES CS-09 VAULT', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS IV · CARD LOCK', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('safe_rear_serial', bodyMesh, matSerialDecal, [0.19 * S, 0.085 * S], {
    face: '-z',
    offsetUV: [0.10 * S, -0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const interiorLedGeo = makeRoundedBox(L.innerW * 0.62, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const interiorLed = makeMesh('safe_interior_led', interiorLedGeo, matLed, false);
  interiorLed.userData.aoOccluder = false;
  interiorLed.position.set(0, L.footH + L.bodyH - L.wallT - 0.006 * S, 0.04 * S);
  animGroup.add(interiorLed);
  interiorLedGeo.dispose();

  const trayPivot = markNamedPart(mountPivotAtLocal('card_tray_pivot', animGroup, [0, L.trayBaseY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.cavityD * 0.52] },
    defaultOpenRatio: openAmount > 0.35 ? (openAmount - 0.35) / 0.65 : 0
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'card_tray_offset', { rot: [0, 0, 0], pos: [0, 0, L.traySlide] });

  const trayW = L.innerW - 0.026 * S;
  const trayD = L.cavityD - 0.048 * S;
  const trayBaseGeo = makeRoundedBox(trayW, 0.024 * S, trayD, 0.006 * S, 1, 2.4);
  const trayBase = markNamedPart(makeMesh('safe_card_tray', trayBaseGeo, matLining));
  trayBase.userData.aoOccluder = false;
  trayBase.position.set(0, 0, 0.006 * S);
  trayOffset.add(trayBase);
  trayBaseGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW * 0.52, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const trayLip = makeMesh('safe_tray_pull', trayLipGeo, matHardware);
  trayLip.userData.aoOccluder = false;
  trayLip.position.set(0, 0.012 * S, trayD * 0.5 + 0.004 * S);
  trayOffset.add(trayLip);
  trayLipGeo.dispose();

  if (hasCardStacks) {
    const divGeo = makeRoundedBox(0.010 * S, L.innerH * 0.36, trayD * 0.84, 0.003 * S, 1, 2.2);
    for (const [dIdx, dx] of [[1, -trayW * 0.17], [2, trayW * 0.17]]) {
      const divMesh = makeMesh(`safe_tray_divider_${dIdx}`, divGeo, matTrim);
      divMesh.userData.aoOccluder = false;
      divMesh.position.set(dx, L.innerH * 0.18 + 0.008 * S, 0);
      trayOffset.add(divMesh);
    }
    divGeo.dispose();

    const slabW = trayW * 0.25;
    const slabH = L.innerH * 0.54;
    const slabT = 0.016 * S;
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabT, 0.004 * S, 1, 2.4));
    const matCardEmblem = makeCanvasDecal('mat_vault_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182230';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.72, h * 0.50);
      ctx2d.lineTo(w * 0.5, h * 0.78);
      ctx2d.lineTo(w * 0.28, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('MINT 10', w * 0.5, h * 0.90, w - 32);
    }, { width: 128, height: 192, roughness: 0.24, metalness: 0.30 });

    const lanes = [-trayW * 0.33, 0, trayW * 0.33];
    for (let li = 0; li < lanes.length; li++) {
      const lx = lanes[li];
      for (let ci = 0; ci < 3; ci++) {
        const cardMat = (li === 1 && ci === 0) ? matFoil : matCard;
        const cardMesh = makeMesh(`vault_card_${li + 1}_${ci + 1}`, slabGeo, cardMat);
        cardMesh.userData.aoOccluder = false;
        cardMesh.position.set(lx, slabH * 0.5 + 0.010 * S, (0.075 - ci * 0.072) * S);
        cardMesh.rotation.x = -0.14;
        trayOffset.add(cardMesh);
        if (li === 1 && ci === 0) {
          mountSurfaceDecal('vault_hero_card_art', cardMesh, matCardEmblem, [slabW * 0.80, slabH * 0.78], {
            face: '+z',
            surfaceOffset: 0.0035 * S,
            parent: cardMesh
          });
        }
      }
    }
    slabGeo.dispose();
  }

  const rHinge = 0.018 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.036 * S], [rHinge, -0.036 * S], [rHinge, 0.036 * S], [0, 0.036 * S]
  ], 12);
  for (const [hIdx, hy] of [[1, -L.bodyH * 0.26], [2, L.bodyH * 0.26]]) {
    const knuckle = makeMesh(`safe_hinge_knuckle_${hIdx}`, hingeGeo, matHardware);
    knuckle.position.set(L.hingeX, L.hingeY + hy, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 1, L.smooth));
  const doorMesh = markNamedPart(makeMesh('safe_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorPlugGeo = makeRoundedBox(L.doorW - 0.032 * S, L.doorH - 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const doorPlug = makeMesh('safe_door_plug', doorPlugGeo, matTrim);
  doorPlug.position.set(L.doorW * 0.5, 0, -0.008 * S);
  doorOffset.add(doorPlug);
  doorPlugGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [rBolt, 0], [rBolt, 0.034 * S], [rBolt * 0.72, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [bIdx, by] of [[1, -L.doorH * 0.24], [2, L.doorH * 0.24]]) {
    const bolt = makeMesh(`safe_door_bolt_${bIdx}`, boltGeo, matHardware);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.doorW - 0.016 * S, by, -0.008 * S);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  const wheelX = L.doorW * 0.34;
  const wheelZ = L.doorThick + 0.026 * S;
  const rWheel = 0.072 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [0.028 * S, -0.026 * S], [0.032 * S, 0.006 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const wheelHub = markNamedPart(makeMesh('safe_wheel_hub', hubGeo, matHardware));
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelHub.position.set(wheelX, 0, wheelZ);
  doorOffset.add(wheelHub);
  hubGeo.dispose();

  const wheelRim = makeMesh('safe_wheel_rim', new THREE.TorusGeometry(rWheel, 0.013 * S, 10, 20), matHardware);
  wheelRim.position.set(wheelX, 0, wheelZ + 0.008 * S);
  doorOffset.add(wheelRim);

  const spokeGeo = makeRoundedBox(0.016 * S, rWheel * 0.96, 0.014 * S, 0.004 * S, 1, 2.2);
  for (let si = 0; si < 3; si++) {
    const ang = (si * Math.PI * 2) / 3 + Math.PI / 6;
    const spoke = makeMesh(`safe_wheel_spoke_${si + 1}`, spokeGeo, matHardware);
    spoke.position.set(wheelX + Math.sin(ang) * rWheel * 0.48, Math.cos(ang) * rWheel * 0.48, wheelZ + 0.006 * S);
    spoke.rotation.z = -ang;
    doorOffset.add(spoke);
  }
  spokeGeo.dispose();

  const wheelCap = makeMesh('safe_wheel_cap', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.010 * S, 12), matFoil);
  wheelCap.rotation.x = Math.PI * 0.5;
  wheelCap.position.set(wheelX, 0, wheelZ + 0.020 * S);
  doorOffset.add(wheelCap);

  const readerX = L.doorW * 0.74;
  const readerY = 0.012 * S;
  const readerW = 0.145 * S;
  const readerH = 0.225 * S;
  const readerD = 0.028 * S;
  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(readerW, readerH, readerD, 0.009 * S, 1, L.smooth));
  const readerMesh = markNamedPart(makeMesh('safe_keycard_reader', readerGeo, matTrim));
  readerMesh.position.set(readerX, readerY, L.doorThick + readerD * 0.5 - 0.004 * S);
  doorOffset.add(readerMesh);
  readerGeo.dispose();

  const ledBarGeo = makeRoundedBox(readerW * 0.72, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('safe_reader_led', ledBarGeo, matLed, false));
  ledBar.position.set(readerX, readerY + readerH * 0.38, L.doorThick + readerD - 0.002 * S);
  doorOffset.add(ledBar);
  ledBarGeo.dispose();

  const matKeypadDecal = makeCanvasDecal('mat_reader_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0A2633';
    ctx2d.fillRect(18, 16, w - 36, 78);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 16, w - 36, 78);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARD LOCK', w * 0.5, 64, w - 52);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx2d.fillStyle = '#2B3544';
        ctx2d.fillRect(24 + c * 74, 114 + r * 54, 58, 40);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText(String(r * 3 + c + 1), 53 + c * 74, 142 + r * 54, 48);
      }
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('INSERT KEYCARD', w * 0.5, h - 18, w - 32);
  }, {
    width: 256, height: 320, roughness: 0.24, metalness: 0.10, transparent: false,
    dayEmissive: '#0C2D3A', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('safe_reader_screen', readerMesh, matKeypadDecal, [readerW * 0.78, readerH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const lensGeo = makeRoundedBox(readerW * 0.80, readerH * 0.64, 0.004 * S, 0.002 * S, 1, 2.0);
  const lensMesh = makeMesh('safe_reader_lens', lensGeo, matGlass, false);
  lensMesh.position.set(readerX, readerY + 0.004 * S, L.doorThick + readerD + 0.003 * S);
  doorOffset.add(lensMesh);
  lensGeo.dispose();

  const slotBezelGeo = makeRoundedBox(readerW * 0.76, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const slotBezel = makeMesh('safe_card_slot_bezel', slotBezelGeo, matHardware);
  slotBezel.position.set(readerX, readerY - readerH * 0.37, L.doorThick + readerD - 0.002 * S);
  doorOffset.add(slotBezel);
  slotBezelGeo.dispose();

  if (hasCardStacks) {
    const keycardGeo = bakeConvexEdgeHighlight(makeRoundedBox(readerW * 0.58, 0.006 * S, 0.072 * S, 0.002 * S, 1, 2.0));
    const keycard = markNamedPart(makeMesh('safe_inserted_keycard', keycardGeo, matCard));
    keycard.position.set(readerX, readerY - readerH * 0.37, L.doorThick + readerD + 0.028 * S);
    doorOffset.add(keycard);
    keycardGeo.dispose();

    const chipGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.016 * S, 0.001 * S, 1, 2.0);
    const chip = makeMesh('safe_keycard_chip', chipGeo, matFoil);
    chip.position.set(readerX - 0.018 * S, readerY - readerH * 0.37 + 0.001 * S, L.doorThick + readerD + 0.042 * S);
    doorOffset.add(chip);
    chipGeo.dispose();
  }

  addSocket('interior_socket', trayOffset, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorOffset, [readerX, readerY - readerH * 0.37, L.doorThick + readerD + 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_safe_body',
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