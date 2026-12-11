// Asset: card_lockbox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty electronic keycard lockbox with hollow recessed cavity,
// articulated rear-hinged vaulted lid, front RFID reader bezel, and interior card tray.

export const meta = {
  id: 'card_lockbox',
  name: 'Card Lockbox',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'keycard_storage', 'customizable_colorway'],
  sceneTags: ['lockbox', 'keycard', 'security', 'safe', 'retro_tech', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow foam-lined lockbox bay for keycards or small security devices',
    slot_1: 'Left card organizer slot inside the lockbox cavity',
    slot_2: 'Right card organizer slot inside the lockbox cavity',
    top_stack: 'Top crown of the lid for stacking small props, badges, or scanners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vault_slate',
      options: ['vault_slate', 'tactical_olive', 'arcade_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.86,
      step: 0.04
    },
    hasStoredCards: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vault Slate Lockbox',
      values: { colorway: 'vault_slate', accentColor: '', boxWidth: 0.66, hasStoredCards: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Safe',
      values: { colorway: 'tactical_olive', accentColor: '', boxWidth: 0.50, hasStoredCards: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Arcade Vault Open',
      values: { colorway: 'arcade_ivory', accentColor: '', boxWidth: 0.86, hasStoredCards: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Reader',
      values: { colorway: 'vault_slate', accentColor: '#00E5FF', boxWidth: 0.68, hasStoredCards: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Strongbox',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', boxWidth: 0.80, hasStoredCards: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_keycard_pass',
    'wall_keycard_scanner',
    'desktop_card_encoder',
    'armored_badge_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vault_slate', 'tactical_olive', 'arcade_ivory'], 'vault_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.50, 0.86, 0.66);
  const hasStoredCards = options.hasStoredCards !== undefined ? Boolean(options.hasStoredCards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasStoredCards, openAmount, nightMode, scale: scaleVal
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
    vault_slate:    { body: '#495361', trim: '#2B313A', hardware: '#B8C4D0', liner: '#262B33', cardA: '#2F6FD6', cardB: '#E04B5A', gold: '#E5B44B', glow: '#00E5FF' },
    tactical_olive: { body: '#55634A', trim: '#2E342A', hardware: '#9FA9A0', liner: '#232820', cardA: '#D98E2B', cardB: '#3B8C5A', gold: '#D4A24C', glow: '#FF9E2C' },
    arcade_ivory:   { body: '#E6DFD1', trim: '#3E4652', hardware: '#B5C0CC', liner: '#323842', cardA: '#2F6FD6', cardB: '#FF5E5B', gold: '#F2B83B', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.vault_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.44 * S;
  const footH = 0.028 * S;
  const wallT = 0.044 * S;
  const cavityDepth = baseH * 0.74;
  const innerFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.078 * S;
  const archH = 0.044 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const readerW = Math.min(0.28 * S, baseW * 0.46);
  const readerH = 0.148 * S;
  const readerD = 0.036 * S;
  const rRivet = 0.009 * S;
  const rHinge = 0.015 * S;
  const rPort = 0.020 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, innerFloorY, innerW, innerD,
    lidH, archH, lidHingeY, lidHingeZ, readerW, readerH, readerD,
    rRivet, rHinge, rPort, smoothness, hasStoredCards
  });

  const matBody = makeMat('mat_lockbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_lockbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_lockbox_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_lockbox_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCardA = makeMat('mat_keycard_primary', 'secondary_trim', {
    color: pal.cardA, roughness: 0.26, metalness: 0.08
  });
  const matCardB = makeMat('mat_keycard_secondary', 'secondary_trim', {
    color: pal.cardB, roughness: 0.26, metalness: 0.08
  });
  const matGold = makeMat('mat_keycard_chip', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontPanelDecal = makeCanvasDecal('mat_reader_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4E6078';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#0D2A36';
    ctx2d.fillRect(26, 26, w - 52, 74);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, 74);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARD LOCK', w * 0.5, 63, w - 76);
    const cols = 4;
    const rows = 2;
    const padX = 32;
    const startY = 120;
    const gap = 14;
    const cellW = (w - padX * 2 - gap * (cols - 1)) / cols;
    const cellH = 44;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = padX + c * (cellW + gap);
        const by = startY + r * (cellH + gap);
        ctx2d.fillStyle = (r === 1 && c === 3) ? '#2E8B57' : '#2C3543';
        ctx2d.fillRect(bx, by, cellW, cellH);
        ctx2d.strokeStyle = '#6B7C93';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(bx, by, cellW, cellH);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 22px monospace';
        const label = r === 1 && c === 3 ? 'OK' : String(r * cols + c + 1);
        ctx2d.fillText(label, bx + cellW * 0.5, by + cellH * 0.5 + 1, cellW - 8);
      }
    }
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.10, transparent: false,
    dayEmissive: '#103542', dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55
  });

  const matTopBadgeDecal = makeCanvasDecal('mat_lid_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEYCARD VAULT', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#9BB0C8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('UNIT SEC-04 // RFID', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35 });

  const matRearBadgeDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8C9E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D5DEE8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SN-4092-KLB', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('DC 12V • TAMPER SEAL', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vault_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lockbox_body) matByName.mat_lockbox_body.color.set(p.body);
    if (matByName.mat_lockbox_trim) matByName.mat_lockbox_trim.color.set(p.trim);
    if (matByName.mat_lockbox_hardware) matByName.mat_lockbox_hardware.color.set(p.hardware);
    if (matByName.mat_lockbox_liner) matByName.mat_lockbox_liner.color.set(p.liner);
    if (matByName.mat_keycard_primary) matByName.mat_keycard_primary.color.set(p.cardA);
    if (matByName.mat_keycard_secondary) matByName.mat_keycard_secondary.color.set(p.cardB);
    if (matByName.mat_keycard_chip) matByName.mat_keycard_chip.color.set(p.gold);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.28);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
    if (matByName.mat_reader_keypad_decal) {
      setDayEmissive(matByName.mat_reader_keypad_decal, '#103542', 0.16);
      setNightEmissive(matByName.mat_reader_keypad_decal, gHex, 0.55);
    }
  });

  // Primary hollow lockbox chassis (upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lockbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber feet, corner armor bumpers, and hex rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.baseH + 0.008 * S, 0.046 * S, 0.010 * S, 2, L.smoothness));
  const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 6);
  rivetGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lockbox_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`lockbox_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      for (const [ryIdx, ryFrac] of [[1, 0.24], [2, 0.78]]) {
        const rivet = makeMesh(`lockbox_rivet_${tag}_${ryIdx}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.010 * S));
        animGroup.add(rivet);
      }
    }

    // Side recessed carry handles on ±X walls
    const sideX = sx * (L.baseW * 0.5 + 0.022 * S);
    const barY = L.footH + L.baseH * 0.54;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, L.smoothness));
    for (const [lzIdx, lz] of [[1, -0.072 * S], [2, 0.072 * S]]) {
      const lug = makeMesh(`side_handle_lug_${sx > 0 ? 'l' : 'r'}_${lzIdx}`, lugGeo, matTrim);
      lug.position.set(sx * (L.baseW * 0.5 + 0.006 * S), barY, lz);
      animGroup.add(lug);
    }
    lugGeo.dispose();
    makeStrutBetween(
      `side_handle_bar_${sx > 0 ? 'l' : 'r'}`,
      [sideX, barY, -0.072 * S],
      [sideX, barY, 0.072 * S],
      0.009 * S,
      matHardware,
      { embed: 0.006 * S, radialSeg: lodSeg(10, 6), parent: animGroup }
    );
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Front Keycard Reader Bezel (+Z hero affordance)
  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.readerW, L.readerH, L.readerD, 0.009 * S, 2, L.smoothness));
  const readerMesh = markNamedPart(makeMesh('card_reader_bezel', readerGeo, matTrim));
  readerMesh.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + L.readerD * 0.5 - 0.010 * S);
  animGroup.add(readerMesh);
  readerGeo.dispose();

  // Recessed vertical keycard insertion slot on left side of reader
  const slotW = L.readerW * 0.24;
  const slotH = L.readerH * 0.76;
  const slotD = 0.018 * S;
  const slotGeo = makeRecessedPanel(slotW, slotH, slotD, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const slotMesh = markNamedPart(makeMesh('card_reader_slot', slotGeo, matHardware));
  slotMesh.position.set(-L.readerW * 0.30, L.footH + L.baseH * 0.48, L.baseD * 0.5 + L.readerD - 0.009 * S);
  animGroup.add(slotMesh);
  slotGeo.dispose();

  // Glowing RFID slot indicator strip & status LED lens
  const slotLedGeo = makeRoundedBox(slotW * 0.72, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const slotLed = markNamedPart(makeMesh('card_status_led', slotLedGeo, matGlow, false));
  slotLed.position.set(-L.readerW * 0.30, L.footH + L.baseH * 0.50 + L.readerH * 0.44, L.baseD * 0.5 + L.readerD - 0.006 * S);
  animGroup.add(slotLed);
  slotLedGeo.dispose();

  // Keypad & LCD display decal + protective acrylic cover on right side of reader
  const screenW = L.readerW * 0.56;
  const screenH = L.readerH * 0.78;
  mountSurfaceDecal('reader_keypad_screen', readerMesh, matFrontPanelDecal, [screenW, screenH], {
    face: '+z',
    offsetUV: [L.readerW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.96, screenH * 0.34, 0.005 * S, 0.002 * S, 1, 2.4);
  const glassMesh = makeMesh('reader_screen_glass', glassGeo, matGlass, false);
  glassMesh.position.set(L.readerW * 0.16, L.footH + L.baseH * 0.50 + screenH * 0.24, L.baseD * 0.5 + L.readerD - 0.002 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Rear detail (-Z): twin hinge knuckles, power conduit port, and compliance spec plate
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]],
    lodSeg(12, 8)
  ));
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx}`, hingeGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const portLen = 0.026 * S;
  const portGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [L.rPort, 0], [L.rPort, portLen * 0.72], [L.rPort * 0.76, portLen], [0, portLen]],
    lodSeg(12, 8)
  ));
  portGeo.rotateX(-Math.PI * 0.5);
  const rearPort = markNamedPart(makeMesh('rear_power_port', portGeo, matHardware));
  rearPort.position.set(L.baseW * 0.22, L.footH + L.baseH * 0.44, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(rearPort);
  portGeo.dispose();

  mountSurfaceDecal('lockbox_rear_badge', baseMesh, matRearBadgeDecal, [L.baseW * 0.34, L.baseH * 0.40], {
    face: '-z',
    offsetUV: [-L.baseW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior EVA-foam lining floor
  const linerH = 0.014 * S;
  const linerGeo = makeRoundedBox(L.innerW - 0.012 * S, linerH, L.innerD - 0.012 * S, 0.004 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('interior_foam_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.innerFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Structure knob: Interior card organizer tray + sculpted RFID keycards
  if (L.hasStoredCards) {
    const trayTopY = L.innerFloorY + linerH;
    const railH = 0.036 * S;
    const railGeo = makeRoundedBox(L.innerW - 0.036 * S, railH, 0.016 * S, 0.004 * S, 1, 2.6);
    for (const [rIdx, rz] of [[1, -L.innerD * 0.28], [2, 0], [3, L.innerD * 0.28]]) {
      const rail = makeMesh(`card_divider_rail_${rIdx}`, railGeo, matTrim);
      rail.position.set(0, trayTopY + railH * 0.5 - 0.004 * S, rz);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const cardW = 0.115 * S;
    const cardH = 0.072 * S;
    const cardThick = 0.007 * S;
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, cardThick, 0.003 * S, 1, 2.6));
    const chipGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    const cardSlots = [
      { id: 1, x: -L.innerW * 0.24, z: -L.innerD * 0.14, tiltX: -0.22, mat: matCardA },
      { id: 2, x: L.innerW * 0.24, z: -L.innerD * 0.14, tiltX: -0.18, mat: matCardB },
      { id: 3, x: -L.innerW * 0.24, z: L.innerD * 0.14, tiltX: -0.20, mat: matCardB },
      { id: 4, x: L.innerW * 0.24, z: L.innerD * 0.14, tiltX: -0.24, mat: matCardA }
    ];
    for (const cs of cardSlots) {
      const card = markNamedPart(makeMesh(`stored_keycard_${cs.id}`, cardGeo, cs.mat));
      card.position.set(cs.x, trayTopY + cardH * 0.52, cs.z);
      card.rotation.x = cs.tiltX;
      animGroup.add(card);

      const chip = makeMesh(`keycard_chip_${cs.id}`, chipGeo, matGold);
      chip.position.set(-cardW * 0.24, 0.004 * S, cardThick * 0.5 + 0.001 * S);
      card.add(chip);
    }
    cardGeo.dispose();
    chipGeo.dispose();
  }

  // Hinged Vaulted Lid (Zeroed Rest Pose + hollow cavity for zero interior clipping)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('lockbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin armored lid reinforcement ribs (hollow to match vaulted lid)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.054 * S, L.lidH + 0.014 * S, L.baseD + 0.018 * S, L.baseD + 0.016 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`lid_armor_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top carry handle on lid crown (top_down silhouette & grip)
  const crownY = L.lidH + L.archH;
  const handlePostH = 0.036 * S;
  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, handlePostH, 0.030 * S, 0.006 * S, 1, L.smoothness));
  const handleSpanX = L.baseW * 0.16;
  const handleZ = L.baseD * 0.62;
  for (const [pIdx, px] of [[1, -handleSpanX], [2, handleSpanX]]) {
    const post = makeMesh(`lid_handle_post_${pIdx}`, handlePostGeo, matTrim);
    post.position.set(px, crownY + handlePostH * 0.5 - 0.010 * S, handleZ);
    lidOffset.add(post);
  }
  handlePostGeo.dispose();
  makeStrutBetween(
    'lid_carry_handle',
    [-handleSpanX, crownY + handlePostH - 0.014 * S, handleZ],
    [handleSpanX, crownY + handlePostH - 0.014 * S, handleZ],
    0.011 * S,
    matHardware,
    { embed: 0.008 * S, radialSeg: lodSeg(10, 6), parent: lidOffset }
  );

  // Top nameplate decal behind carry handle
  mountSurfaceDecal('lockbox_top_badge', lidMesh, matTopBadgeDecal, [L.baseW * 0.34, L.baseD * 0.22], {
    face: '+y',
    offsetUV: [0, L.baseD * 0.14],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Front latch clasp on lid rim
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.028 * S], [0.034 * S, 0.028 * S], [0.026 * S, -0.028 * S], [-0.026 * S, -0.028 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matHardware));
  claspMesh.position.set(0, 0.018 * S, L.baseD + 0.008 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.innerFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.innerFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, crownY + handlePostH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lockbox_body',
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