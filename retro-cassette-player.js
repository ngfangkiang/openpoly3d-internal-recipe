// Asset: retro_cassette_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'retro_cassette_player',
  name: 'Retro Cassette Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'cassette', 'audio', 'tech', 'prop', 'music', '80s'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cassette tape bay for compact cassette pickups or status VFX',
    top_stack: 'Top deck lid surface for stacking mixtapes or small props',
    slot_1: 'Right-side 3.5mm headphone jack port for audio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walkman_blue',
      options: ['walkman_blue', 'studio_silver', 'sunset_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasCassetteTape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryHandle: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walkman Blue',
      values: { colorway: 'walkman_blue', accentColor: '', deckWidth: 0.70, hasCassetteTape: true, hasCarryHandle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Deck',
      values: { colorway: 'studio_silver', accentColor: '', deckWidth: 0.56, hasCassetteTape: false, hasCarryHandle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Studio Recorder',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', deckWidth: 0.88, hasCassetteTape: true, hasCarryHandle: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Mixtape Glow',
      values: { colorway: 'walkman_blue', accentColor: '#00E5FF', deckWidth: 0.72, hasCassetteTape: true, hasCarryHandle: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sunset Tabletop Deck',
      values: { colorway: 'sunset_orange', accentColor: '#FF3B6B', deckWidth: 0.80, hasCassetteTape: true, hasCarryHandle: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'vintage_wired_headphones',
    'portable_boombox_speaker',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walkman_blue', 'studio_silver', 'sunset_orange'], 'walkman_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.56, 0.88, 0.70);
  const hasCassetteTape = options.hasCassetteTape !== undefined ? Boolean(options.hasCassetteTape) : true;
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasCassetteTape, hasCarryHandle, openAmount, nightMode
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
    walkman_blue:  { body: '#2F6FD6', faceplate: '#B8C4D0', trim: '#2B313B', chrome: '#CFD8E3', tape: '#F2E7D3', led: '#00E5FF', vuBg: '#FFF4D8' },
    studio_silver: { body: '#A8B4C2', faceplate: '#3C4452', trim: '#232830', chrome: '#D5DEE8', tape: '#E66B37', led: '#FF9E2C', vuBg: '#FFF0C8' },
    sunset_orange: { body: '#E56A38', faceplate: '#F0E5D2', trim: '#2E343F', chrome: '#D0D8E0', tape: '#2D8A99', led: '#FF3B6B', vuBg: '#FFF5DE' }
  };
  const pal = PALETTES[colorway] || PALETTES.walkman_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = deckWidth;
  const bodyD = 0.44;
  const footH = 0.024;
  const lowerH = 0.145;
  const plateH = 0.016;
  const deckTopY = footH + lowerH + plateH - 0.004;
  const wellW = bodyW * 0.56;
  const wellD = bodyD * 0.58;
  const wellH = 0.062;
  const wellX = -bodyW * 0.16;
  const wellZ = -bodyD * 0.09;
  const wellTopY = deckTopY + wellH - 0.008;
  const wellFloorY = wellTopY - wellH * 0.78;
  const wellRearZ = wellZ - wellD * 0.5;
  const vuW = bodyW * 0.27;
  const vuD = bodyD * 0.52;
  const vuH = 0.052;
  const vuX = wellX + wellW * 0.5 + 0.022 + vuW * 0.5;
  const vuZ = wellZ;
  const reelSpan = wellW * 0.21;
  const rReel = Math.min(0.042, wellW * 0.115);
  const rDial = 0.026;
  const rFoot = 0.032;
  const rLed = 0.010;
  const rJack = 0.012;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    bodyW, bodyD, footH, lowerH, plateH, deckTopY,
    wellW, wellD, wellH, wellX, wellZ, wellTopY, wellFloorY, wellRearZ,
    vuW, vuD, vuH, vuX, vuZ,
    reelSpan, rReel, rDial, rFoot, rLed, rJack, smoothness
  });

  const matBody = makeMat('mat_player_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFaceplate = makeMat('mat_player_faceplate', 'metal_hardware', {
    color: pal.faceplate, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_player_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_player_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCassette = makeMat('mat_cassette_shell', 'cloth_accent', {
    color: pal.tape, roughness: 0.52, metalness: 0.04
  });
  const matTapeRibbon = makeMat('mat_tape_ribbon', 'secondary_trim', {
    color: '#3A251C', roughness: 0.38, metalness: 0.16
  });
  const matRecBtn = makeMat('mat_rec_button', 'cloth_accent', {
    color: '#D63B4B', roughness: 0.40, metalness: 0.05
  });
  const matKeyDark = makeMat('mat_transport_key', 'secondary_trim', {
    color: '#383F4B', roughness: 0.48, metalness: 0.06
  });
  const matGlass = makeMat('mat_player_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_player_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF2CF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.94, w * 0.36, Math.PI * 1.15, Math.PI * 1.72);
    ctx2d.strokeStyle = '#2A313C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.94, w * 0.36, Math.PI * 1.72, Math.PI * 1.88);
    ctx2d.strokeStyle = '#D93B48';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B48';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.92);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU LEVEL dB', w * 0.5, h * 0.78, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.04, transparent: false,
    dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFB347', nightEmissiveIntensity: 0.92
  });

  const matSpeakerDecal = makeCanvasDecal('mat_speaker_grille_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#12151B';
    for (let gy = 14; gy < h - 10; gy += 14) {
      for (let gx = 14; gx < w - 10; gx += 14) {
        ctx2d.beginPath();
        ctx2d.arc(gx, gy, 4.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.34, h * 0.40, w * 0.32, h * 0.22);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HI-FI STEREO', w * 0.5, h * 0.56, w * 0.29);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.22, transparent: false });

  const matTapeLabelDecal = makeCanvasDecal('mat_tape_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E66A38';
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, h * 0.30, w, h * 0.12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A  MIX TAPE', 14, h * 0.22, w * 0.60);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('C-90', w - 14, h * 0.22, w * 0.28);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHROME BIAS · STEREO', w * 0.5, h * 0.86, w - 24);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04, transparent: false });

  const matBackPlateDecal = makeCanvasDecal('mat_back_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO DECK RD-84', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('DC 6V · 4xAA · AUTO STOP', w * 0.5, h * 0.64, w - 24);
    ctx2d.fillText('SERIAL NO. 1984-042', w * 0.5, h * 0.84, w - 24);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walkman_blue;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_player_body) matByName.mat_player_body.color.set(p.body);
    if (matByName.mat_player_faceplate) matByName.mat_player_faceplate.color.set(p.faceplate);
    if (matByName.mat_player_trim) matByName.mat_player_trim.color.set(p.trim);
    if (matByName.mat_player_chrome) matByName.mat_player_chrome.color.set(p.chrome);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.tape);
    if (matByName.mat_player_led) {
      matByName.mat_player_led.color.set(gHex);
      setDayEmissive(matByName.mat_player_led, gHex, 0.22);
      setNightEmissive(matByName.mat_player_led, gHex, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, '#FFE8B0', 0.14);
      setNightEmissive(matByName.mat_vu_meter_decal, '#FFB347', 0.92);
    }
  });

  // 1. Rubber Feet
  const footGeo = new THREE.CylinderGeometry(L.rFoot * 0.86, L.rFoot, L.footH + 0.008, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`player_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068), L.footH * 0.5 + 0.002, sz * (L.bodyD * 0.5 - 0.062));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Primary Lower Chassis & Brushed Aluminum Deck Plate
  const chassisGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.024, { segments: 2, smoothness: L.smoothness, taper: 0.97 });
  const chassisMesh = markNamedPart(makeMesh('player_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.032, L.plateH, L.bodyD - 0.030, 0.008, 1, 2.6));
  const plateMesh = markNamedPart(makeMesh('player_deck_plate', plateGeo, matFaceplate));
  plateMesh.position.set(0, L.deckTopY - L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Side rubber bumper guards (left & right corners)
  const bumperGeo = makeRoundedBox(0.018, L.lowerH * 0.66, L.bodyD * 0.72, 0.006, 1, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.002), L.footH + L.lowerH * 0.5, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 3. Hollow Top-Loading Cassette Bay
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.026, L.wellH * 0.78, 0.009, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('cassette_bay_well', wellGeo, matTrim));
  wellMesh.position.set(L.wellX, L.wellTopY - L.wellH * 0.5, L.wellZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Magnetic read/write head & rubber pinch roller inside front of cassette well
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wellW * 0.24, 0.026, 0.024, 0.004, 1, 2.6));
  const headBlock = makeMesh('tape_read_head', headBlockGeo, matChrome);
  headBlock.position.set(L.wellX, L.wellFloorY + 0.012, L.wellZ + L.wellD * 0.34);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const pinchGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 10);
  const pinchRoller = makeMesh('tape_pinch_roller', pinchGeo, matTrim);
  pinchRoller.position.set(L.wellX + L.wellW * 0.22, L.wellFloorY + 0.011, L.wellZ + L.wellD * 0.33);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  // 4. Rotary Capstan Spindles (reel_l_pivot & reel_r_pivot)
  const spindleGeo = makeBeveledExtrude(makeCogPoints(6, 0.020, 0.013, 0.45), 0.026, 0.002, { axis: 'y', bevelSegments: 1 });
  const spindleCapGeo = new THREE.CylinderGeometry(0.009, 0.011, 0.032, 10);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${side}_pivot`, animGroup, [L.wellX + sx * L.reelSpan, L.wellFloorY + 0.004, L.wellZ], {
      role: 'tape_reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 30, spinAxis: 'y' }
    }));
    const cog = makeMesh(`spindle_cog_${side}`, spindleGeo, matChrome);
    cog.position.set(0, 0.012, 0);
    reelPivot.add(cog);
    const cap = makeMesh(`spindle_pin_${side}`, spindleCapGeo, matFaceplate);
    cap.position.set(0, 0.015, 0);
    reelPivot.add(cap);
  }
  spindleGeo.dispose();
  spindleCapGeo.dispose();

  // 5. Optional Compact Cassette Tape inside Bay (Structure Knob #1)
  if (hasCassetteTape) {
    const tapeW = L.wellW - 0.072;
    const tapeD = L.wellD - 0.074;
    const tapeH = 0.028;
    const tapeY = L.wellFloorY + tapeH * 0.5 + 0.004;

    const tapeGeo = makeRoundedBox(tapeW, tapeH, tapeD, 0.006, 1, 2.5);
    const tapeMesh = markNamedPart(makeMesh('compact_cassette_tape', tapeGeo, matCassette));
    tapeMesh.position.set(L.wellX, tapeY, L.wellZ - 0.004);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const tapeBridgeGeo = makeRoundedBox(tapeW * 0.66, tapeH + 0.006, 0.034, 0.004, 1, 2.6);
    const tapeBridge = makeMesh('cassette_bottom_bridge', tapeBridgeGeo, matTrim);
    tapeBridge.position.set(L.wellX, tapeY + 0.002, L.wellZ + tapeD * 0.5 - 0.014);
    animGroup.add(tapeBridge);
    tapeBridgeGeo.dispose();

    const reelRingGeo = new THREE.CylinderGeometry(L.rReel, L.rReel, tapeH + 0.005, 16);
    const hubRingGeo = new THREE.CylinderGeometry(L.rReel * 0.48, L.rReel * 0.48, tapeH + 0.008, 12);
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const ribbon = makeMesh(`cassette_ribbon_${side}`, reelRingGeo, matTapeRibbon);
      ribbon.position.set(L.wellX + sx * L.reelSpan, tapeY, L.wellZ - 0.004);
      animGroup.add(ribbon);
      const hub = makeMesh(`cassette_hub_${side}`, hubRingGeo, matChrome);
      hub.position.set(L.wellX + sx * L.reelSpan, tapeY, L.wellZ - 0.004);
      animGroup.add(hub);
    }
    reelRingGeo.dispose();
    hubRingGeo.dispose();

    mountSurfaceDecal('cassette_top_label', tapeMesh, matTapeLabelDecal, [tapeW * 0.84, tapeD * 0.64], {
      face: '+y',
      offsetUV: [0, 0.012],
      surfaceOffset: 0.003,
      parent: animGroup
    });
  }

  // 6. Hinged Top-Loading Cassette Lid (Zeroed Rest Pose at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.wellTopY, L.wellRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidThick = 0.022;
  const railW = 0.028;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wellW + 0.008, lidThick, railW, 0.006, 1, 2.6));
  const rearRail = makeMesh('lid_rail_rear', fbRailGeo, matFaceplate);
  rearRail.position.set(0, lidThick * 0.5, railW * 0.5);
  lidOffset.add(rearRail);

  const frontRail = makeMesh('lid_rail_front', fbRailGeo, matFaceplate);
  frontRail.position.set(0, lidThick * 0.5, L.wellD - railW * 0.5);
  lidOffset.add(frontRail);
  fbRailGeo.dispose();

  const innerSpanD = L.wellD - railW * 2;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, lidThick - 0.002, innerSpanD + 0.004, 0.005, 1, 2.6));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const sRail = makeMesh(`lid_rail_${side}`, sideRailGeo, matFaceplate);
    sRail.position.set(sx * (L.wellW * 0.5 - railW * 0.5 + 0.004), lidThick * 0.5, L.wellD * 0.5);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const windowGeo = makeRoundedBox(L.wellW - railW * 2 + 0.010, 0.008, innerSpanD + 0.010, 0.002, 1, 2.8);
  const windowMesh = markNamedPart(makeMesh('lid_acrylic_window', windowGeo, matGlass, false));
  windowMesh.position.set(0, lidThick * 0.56, L.wellD * 0.5);
  lidOffset.add(windowMesh);
  windowGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.012, 0.020, 0.004, 1, 2.6));
  const liftTab = makeMesh('lid_lift_tab', liftTabGeo, matChrome);
  liftTab.position.set(0, lidThick * 0.42, L.wellD + 0.008);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // Rear chrome hinge barrels bridging well & lid
  const hingeGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.044, 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${side}`, hingeGeo, matChrome);
    knuckle.position.set(L.wellX + sx * (L.wellW * 0.34), L.wellTopY + 0.004, L.wellRearZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 7. Right Control Pod: Backlit Analog VU Meter + 3-Digit Counter + Power LED
  const vuPodGeo = makeRecessedPanel(L.vuW, L.vuH, L.vuD, 0.018, 0.020, 0.008, { upAxis: '+y' });
  const vuPod = markNamedPart(makeMesh('vu_control_pod', vuPodGeo, matTrim));
  vuPod.position.set(L.vuX, L.deckTopY + L.vuH * 0.5 - 0.008, L.vuZ);
  animGroup.add(vuPod);
  vuPodGeo.dispose();

  const vuCardGeo = makeRoundedBox(L.vuW - 0.040, 0.006, L.vuD * 0.48, 0.002, 1, 2.8);
  const vuCard = makeMesh('vu_meter_face', vuCardGeo, matTrim);
  vuCard.position.set(L.vuX, L.deckTopY + L.vuH - 0.024, L.vuZ - L.vuD * 0.14);
  animGroup.add(vuCard);
  vuCardGeo.dispose();

  mountSurfaceDecal('vu_meter_dial', vuCard, matVuDecal, [L.vuW - 0.046, L.vuD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(L.vuW - 0.036, 0.005, L.vuD * 0.50, 0.002, 1, 2.8);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(L.vuX, L.deckTopY + L.vuH - 0.010, L.vuZ - L.vuD * 0.14);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // 3-Digit mechanical tape counter + reset stud
  const counterGeo = makeRoundedBox(L.vuW * 0.52, 0.016, 0.036, 0.004, 1, 2.6);
  const counterBox = makeMesh('tape_counter_drums', counterGeo, matKeyDark);
  counterBox.position.set(L.vuX - L.vuW * 0.12, L.deckTopY + L.vuH - 0.018, L.vuZ + L.vuD * 0.24);
  animGroup.add(counterBox);
  counterGeo.dispose();

  const resetBtnGeo = new THREE.CylinderGeometry(0.010, 0.011, 0.018, 10);
  const resetBtn = makeMesh('counter_reset_btn', resetBtnGeo, matChrome);
  resetBtn.position.set(L.vuX + L.vuW * 0.24, L.deckTopY + L.vuH - 0.014, L.vuZ + L.vuD * 0.24);
  animGroup.add(resetBtn);
  resetBtnGeo.dispose();

  // 8. Front Piano-Key Transport Buttons (REC, PLAY, REW, FF, STOP/EJECT)
  const keyCount = 5;
  const keySpanW = L.wellW * 0.96;
  const keyW = (keySpanW / keyCount) - 0.010;
  const keyD = 0.056;
  const keyH = 0.034;
  const keyZ = L.bodyD * 0.5 - 0.058;
  const keyStartX = L.wellX - keySpanW * 0.5 + keyW * 0.5;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.006, 1, 2.4));

  for (let i = 0; i < keyCount; i++) {
    const isRec = i === 0;
    const isPlay = i === 1;
    const keyMesh = makeMesh(`transport_key_${i + 1}`, keyGeo, isRec ? matRecBtn : matKeyDark);
    keyMesh.position.set(keyStartX + i * (keyW + 0.010), L.deckTopY + keyH * 0.5 - 0.004 + (isPlay ? 0.005 : 0), keyZ);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Glowing Status LEDs on front-right deck
  const ledBezelGeo = new THREE.CylinderGeometry(L.rLed + 0.005, L.rLed + 0.006, 0.012, 12);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  for (const [idx, lx] of [[1, L.vuX - 0.026], [2, L.vuX + 0.026]]) {
    const bezel = makeMesh(`led_bezel_${idx}`, ledBezelGeo, matChrome);
    bezel.position.set(lx, L.deckTopY + 0.004, keyZ);
    animGroup.add(bezel);
    const dome = makeMesh(`status_led_${idx}`, ledDomeGeo, matLed, false);
    dome.position.set(lx, L.deckTopY + 0.010, keyZ);
    animGroup.add(dome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  // 9. Front Facade: Recessed Speaker Grille + Chrome Accent Trim
  const spkW = L.bodyW * 0.56;
  const spkH = L.lowerH * 0.58;
  const spkGeo = makeRecessedPanel(spkW, spkH, 0.024, 0.014, 0.012, 0.006, { upAxis: '+z' });
  const spkMesh = markNamedPart(makeMesh('front_speaker_grille', spkGeo, matTrim));
  spkMesh.position.set(L.wellX, L.footH + L.lowerH * 0.50, L.bodyD * 0.5 + 0.004);
  animGroup.add(spkMesh);
  spkGeo.dispose();

  mountSurfaceDecal('speaker_mesh_decal', spkMesh, matSpeakerDecal, [spkW - 0.032, spkH - 0.030], {
    face: '+z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Front-right metallic brand badge plate
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vuW * 0.86, 0.034, 0.014, 0.004, 1, 2.6));
  const badgeMesh = makeMesh('front_brand_badge', badgeGeo, matChrome);
  badgeMesh.position.set(L.vuX, L.footH + L.lowerH * 0.56, L.bodyD * 0.5 + 0.004);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // 10. Right Side: Rotary Volume Dial (`volume_dial_pivot`) + 3.5mm Headphone/MIC Jacks
  const dialPivot = markNamedPart(mountPivotAtLocal('volume_dial_pivot', animGroup, [L.bodyW * 0.5 + 0.014, L.footH + L.lowerH * 0.56, L.bodyD * 0.16], {
    role: 'volume_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-150, 150] }
  }));
  const dialGeo = makeBeveledExtrude(makeCogPoints(16, L.rDial, L.rDial * 0.88, 0.5), 0.026, 0.003, { axis: 'x', bevelSegments: 1 });
  const dialMesh = makeMesh('volume_dial_knob', dialGeo, matChrome);
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialIndexGeo = makeRoundedBox(0.030, 0.006, 0.010, 0.002, 1, 2.6);
  const dialIndex = makeMesh('volume_dial_notch', dialIndexGeo, matRecBtn);
  dialIndex.position.set(0.002, L.rDial * 0.62, 0);
  dialPivot.add(dialIndex);
  dialIndexGeo.dispose();

  const jackCollarGeo = new THREE.CylinderGeometry(L.rJack, L.rJack + 0.003, 0.018, 12);
  jackCollarGeo.rotateZ(-Math.PI * 0.5);
  const jackHoleGeo = new THREE.CylinderGeometry(L.rJack * 0.48, L.rJack * 0.48, 0.021, 10);
  jackHoleGeo.rotateZ(-Math.PI * 0.5);
  for (const [jName, jz] of [['phones', -0.025], ['mic', -0.088]]) {
    const collar = makeMesh(`jack_collar_${jName}`, jackCollarGeo, matChrome);
    collar.position.set(L.bodyW * 0.5 + 0.008, L.footH + L.lowerH * 0.52, jz);
    animGroup.add(collar);
    const hole = makeMesh(`jack_hole_${jName}`, jackHoleGeo, matTrim);
    hole.position.set(L.bodyW * 0.5 + 0.009, L.footH + L.lowerH * 0.52, jz);
    animGroup.add(hole);
  }
  jackCollarGeo.dispose();
  jackHoleGeo.dispose();

  // 11. Left Side: Strap Lug Bracket + DC 6V Port
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.048, 0.036, 0.006, 1, 2.4));
  const lugMesh = makeMesh('left_strap_lug', lugGeo, matChrome);
  lugMesh.position.set(-L.bodyW * 0.5 - 0.006, L.footH + L.lowerH * 0.56, 0.06);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const dcPortGeo = new THREE.CylinderGeometry(0.014, 0.015, 0.018, 12);
  dcPortGeo.rotateZ(Math.PI * 0.5);
  const dcPort = makeMesh('dc_power_port', dcPortGeo, matTrim);
  dcPort.position.set(-L.bodyW * 0.5 - 0.006, L.footH + L.lowerH * 0.44, -0.09);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  // 12. Rear Facade (`-Z` Back-3/4 Detail): Battery Door, Latch, Vent Ribs & Spec Plate
  const battW = L.bodyW * 0.44;
  const battH = L.lowerH * 0.62;
  const battGeo = makeRecessedPanel(battW, battH, 0.022, 0.014, 0.010, 0.005, { upAxis: '-z' });
  const battDoor = markNamedPart(makeMesh('rear_battery_door', battGeo, matTrim));
  battDoor.position.set(-L.bodyW * 0.18, L.footH + L.lowerH * 0.50, -L.bodyD * 0.5 - 0.003);
  animGroup.add(battDoor);
  battGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', battDoor, matBackPlateDecal, [battW - 0.034, battH - 0.028], {
    face: '-z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const ventGeo = makeRoundedBox(L.bodyW * 0.24, 0.010, 0.014, 0.003, 1, 2.6);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`rear_vent_rib_${v + 1}`, ventGeo, matTrim);
    vent.position.set(L.bodyW * 0.24, L.footH + L.lowerH * (0.28 + v * 0.15), -L.bodyD * 0.5 - 0.004);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 13. Optional Folding Chrome Carry Handle & Telescopic Antenna (Structure Knob #2)
  if (hasCarryHandle) {
    const hY = L.footH + L.lowerH * 0.62;
    const hX = L.bodyW * 0.5 + 0.022;
    const hZBack = -L.bodyD * 0.5 - 0.072;
    const handleGeo = makeTaperedTube([
      [-hX + 0.018, hY, -L.bodyD * 0.34],
      [-hX, hY, -L.bodyD * 0.46],
      [-hX, hY, hZBack],
      [hX, hY, hZBack],
      [hX, hY, -L.bodyD * 0.46],
      [hX - 0.018, hY, -L.bodyD * 0.34]
    ], 0.011, 20, 10, { profile: 'round' });
    const handleBar = markNamedPart(makeMesh('rear_carry_handle', handleGeo, matChrome));
    animGroup.add(handleBar);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(L.bodyW * 0.46, 0.028, 0.030, 0.008, 1, 2.4);
    const handleGrip = makeMesh('carry_handle_grip', gripGeo, matTrim);
    handleGrip.position.set(0, hY, hZBack);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // Telescopic whip antenna mounted on far-right rear corner (outside lid sweep envelope)
    const antBaseX = L.bodyW * 0.5 - 0.042;
    const antBaseZ = -L.bodyD * 0.5 + 0.042;
    const antBaseY = L.deckTopY;
    const antTipPos = [antBaseX + 0.036, antBaseY + 0.26, antBaseZ - 0.024];
    makeStrutBetween('telescopic_antenna_rod', [antBaseX, antBaseY - 0.008, antBaseZ], antTipPos, [0.008, 0.004], matChrome, {
      embedA: 0.008, embedB: 0.004, radialSeg: 10, parent: animGroup
    });
    const antTipGeo = new THREE.SphereGeometry(0.009, 10, 8);
    const antTip = makeMesh('antenna_tip_ball', antTipGeo, matChrome);
    antTip.position.set(antTipPos[0], antTipPos[1], antTipPos[2]);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  // 14. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.wellX, L.wellFloorY + 0.024, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick + 0.002, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.018, L.footH + L.lowerH * 0.52, -0.025], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cassette_player_body',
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