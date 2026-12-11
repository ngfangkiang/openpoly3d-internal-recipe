// Asset: retro_floppy_disk_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_floppy_disk_box',
  name: 'Retro Floppy Disk Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_box', 'customizable_colorway'],
  sceneTags: ['retro', 'floppy', 'disk', 'storage', 'tech', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside disk box tray for pickups, keys, or small retro media',
    slot_1: 'Front filing slot for an interactive floppy disk or data cartridge',
    top_stack: 'Flat top surface of the hinged acrylic lid for stacking small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beige_classic',
      options: ['beige_classic', 'charcoal_pro', 'translucent_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    diskCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Beige Archive',
      values: { colorway: 'beige_classic', accentColor: '', boxDepth: 0.58, diskCount: 6, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'charcoal_pro', accentColor: '', boxDepth: 0.44, diskCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Full Teal Media Vault',
      values: { colorway: 'translucent_teal', accentColor: '', boxDepth: 0.76, diskCount: 8, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Workstation Box',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', boxDepth: 0.60, diskCount: 5, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Full Desk Tray',
      values: { colorway: 'beige_classic', accentColor: '#FF9E2C', boxDepth: 0.72, diskCount: 3, openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'mechanical_beige_keyboard',
    'external_floppy_drive',
    'cassette_tape_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beige_classic', 'charcoal_pro', 'translucent_teal'], 'beige_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxDepth = clamp(options.boxDepth, 0.44, 0.76, 0.58);
  const diskCount = clampInt(options.diskCount, 0, 8, 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxDepth, diskCount, openAmount, nightMode, scale: scaleVal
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
    beige_classic:    { body: '#DDD3BE', trim: '#8C8476', rubber: '#363A40', metal: '#C2CBD4', glass: '#6A635B', led: '#3FB950', diskA: '#2F6FD6', diskB: '#D94B4B', diskC: '#E2A83B', tab: '#FFF6E5' },
    charcoal_pro:     { body: '#454C56', trim: '#2B3038', rubber: '#1F2329', metal: '#B8C4D0', glass: '#546478', led: '#00E5FF', diskA: '#2E86DE', diskB: '#FF6B4A', diskC: '#3B8C5A', tab: '#DCE6F2' },
    translucent_teal: { body: '#2C7A7B', trim: '#1F4E54', rubber: '#263238', metal: '#CAD4DE', glass: '#68C4C8', led: '#FF9E2C', diskA: '#2F6FD6', diskB: '#E0566A', diskC: '#F2B83B', tab: '#E8FFF9' }
  };
  const pal = PALETTES[colorway] || PALETTES.beige_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = 0.44 * S;
  const baseD = boxDepth * S;
  const baseH = 0.20 * S;
  const footH = 0.022 * S;
  const wallT = 0.032 * S;
  const cavityFloorY = footH + baseH * 0.26;
  const lidH = 0.155 * S;
  const lidWallT = 0.022 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2 - 0.016 * S;
  const innerD = baseD - wallT * 2 - 0.020 * S;
  const diskW = innerW * 0.90;
  const diskH = 0.225 * S;
  const diskThick = 0.017 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, cavityFloorY,
    lidH, lidWallT, lidHingeY, lidHingeZ, innerW, innerD,
    diskW, diskH, diskThick, smoothness
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06
  });
  const matRubber = makeMat('mat_box_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_box_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLidGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matDiskA = makeMat('mat_disk_a', 'cloth_accent', { color: pal.diskA, roughness: 0.42, metalness: 0.04 });
  const matDiskB = makeMat('mat_disk_b', 'cloth_accent', { color: pal.diskB, roughness: 0.42, metalness: 0.04 });
  const matDiskC = makeMat('mat_disk_c', 'cloth_accent', { color: pal.diskC, roughness: 0.42, metalness: 0.04 });
  const matPaper = makeMat('mat_disk_paper', 'primary_surface', { color: pal.tab, roughness: 0.84, metalness: 0.01 });
  const matLed = makeMat('mat_box_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beige_classic;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_rubber) matByName.mat_box_rubber.color.set(p.rubber);
    if (matByName.mat_box_metal) matByName.mat_box_metal.color.set(p.metal);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.glass);
    if (matByName.mat_disk_a) matByName.mat_disk_a.color.set(p.diskA);
    if (matByName.mat_disk_b) matByName.mat_disk_b.color.set(p.diskB);
    if (matByName.mat_disk_c) matByName.mat_disk_c.color.set(p.diskC);
    if (matByName.mat_disk_paper) matByName.mat_disk_paper.color.set(p.tab);
    if (matByName.mat_box_led) {
      matByName.mat_box_led.color.set(lHex);
      setDayEmissive(matByName.mat_box_led, lHex, 0.18);
      setNightEmissive(matByName.mat_box_led, lHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('disk_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW + 0.004 * S, 0.010 * S, L.innerD + 0.004 * S, 0.003 * S, 1, 2.5);
  const linerMesh = makeMesh('disk_tray_liner', linerGeo, matRubber);
  linerMesh.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.068 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5 + 0.003 * S, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const gripRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, L.baseD * 0.54, 0.006 * S, 2, L.smoothness));
  const gripPadGeo = makeRoundedBox(0.012 * S, 0.024 * S, L.baseD * 0.44, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`side_grip_rail_${sx > 0 ? 'l' : 'r'}`, gripRailGeo, matTrim);
    rail.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(rail);

    const pad = makeMesh(`side_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matRubber);
    pad.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(pad);
  }
  gripRailGeo.dispose();
  gripPadGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.018 * S, 0.008 * S, 2, 2.5));
  const lockBezel = markNamedPart(makeMesh('front_lock_bezel', lockBezelGeo, matTrim));
  lockBezel.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockCylGeo = makeLatheProfile([
    [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.022 * S, 0.008 * S],
    [0.018 * S, 0.013 * S], [0, 0.013 * S]
  ], 14);
  const lockCyl = markNamedPart(makeMesh('front_cam_lock', lockCylGeo, matMetal));
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const keySlotGeo = makeRoundedBox(0.006 * S, 0.018 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const keySlot = makeMesh('front_lock_keyslot', keySlotGeo, matRubber);
  keySlot.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(keySlot);
  keySlotGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledBezel = makeMesh('front_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(0.088 * S, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = makeRoundedBox(0.015 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledCore = markNamedPart(makeMesh('front_status_led', ledCoreGeo, matLed, false));
  ledCore.position.set(0.088 * S, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  const cardFrameGeo = makeRoundedBox(0.21 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.4);
  const cardFrame = makeMesh('front_index_frame', cardFrameGeo, matTrim);
  cardFrame.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(cardFrame);
  cardFrameGeo.dispose();

  const matIndexDecal = makeCanvasDecal('mat_index_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('3.5" HD ARCHIVE  A-Z', 24, 38, w - 48);
    ctx2d.strokeStyle = '#9AA4B2';
    ctx2d.lineWidth = 2;
    for (let row = 0; row < 3; row += 1) {
      const ly = 68 + row * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(22, ly);
      ctx2d.lineTo(w - 22, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#333A42';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SYS-OS / DRIVERS / BACKUP', 24, 64, w - 48);
    ctx2d.fillText('1.44 MB  DOUBLE-SIDED', 24, 88, w - 48);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('front_index_card', cardFrame, matIndexDecal, [0.188 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rearRibGeo = makeRoundedBox(L.baseW * 0.56, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let ri = 0; ri < 3; ri += 1) {
    const rib = makeMesh(`rear_vent_rib_${ri + 1}`, rearRibGeo, matTrim);
    rib.position.set(0, L.footH + L.baseH * (0.28 + ri * 0.16), -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DATA VAULT DB-350', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#9CB0C4';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('CAPACITY: 50 DISKETTES', w * 0.5, 62, w - 24);
  }, { width: 256, height: 84, roughness: 0.52, metalness: 0.12 });
  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearDecal, [0.17 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [0, 0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.072 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`rear_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  if (diskCount > 0) {
    const diskShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.diskW, L.diskH, L.diskThick, 0.005 * S, 1, 2.4));
    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.diskW * 0.34, L.diskH * 0.34, L.diskThick + 0.004 * S, 0.0025 * S, 1, 2.4));
    const diskLabelGeo = makeRoundedBox(L.diskW * 0.68, L.diskH * 0.42, 0.003 * S, 0.001 * S, 1, 2.0);
    const diskMats = [matDiskA, matDiskB, matDiskC];
    const usableSpanZ = L.innerD * 0.78;
    const zStart = -usableSpanZ * 0.5;
    const stepZ = diskCount > 1 ? usableSpanZ / (diskCount - 1) : 0;

    for (let i = 0; i < diskCount; i += 1) {
      const dz = diskCount > 1 ? zStart + i * stepZ : 0;
      const dMat = diskMats[i % diskMats.length];
      const tiltX = -0.09;
      const diskCenterY = L.cavityFloorY + 0.010 * S + L.diskH * 0.5;

      const disk = makeMesh(`floppy_disk_${i + 1}`, diskShellGeo, dMat);
      disk.position.set(0, diskCenterY, dz);
      disk.rotation.x = tiltX;
      animGroup.add(disk);

      const shutter = makeMesh(`floppy_shutter_${i + 1}`, shutterGeo, matMetal);
      shutter.position.set(-L.diskW * 0.06, diskCenterY + L.diskH * 0.32, dz - 0.006 * S);
      shutter.rotation.x = tiltX;
      animGroup.add(shutter);

      const label = makeMesh(`floppy_label_${i + 1}`, diskLabelGeo, matPaper);
      label.position.set(0, diskCenterY - L.diskH * 0.14, dz + L.diskThick * 0.5 + 0.002 * S);
      label.rotation.x = tiltX;
      animGroup.add(label);
    }

    diskShellGeo.dispose();
    shutterGeo.dispose();
    diskLabelGeo.dispose();

    const dividerCount = Math.min(3, Math.max(1, Math.floor(diskCount / 2)));
    for (let di = 0; di < dividerCount; di += 1) {
      const tabShiftX = (di - (dividerCount - 1) * 0.5) * (L.diskW * 0.30);
      const divW = L.diskW * 0.52;
      const divH = L.diskH * 0.96;
      const tabW = 0.068 * S;
      const tabH = 0.028 * S;
      const divGeo = makeBeveledExtrude([
        [-divW, 0], [divW, 0], [divW, divH],
        [tabShiftX + tabW * 0.5, divH],
        [tabShiftX + tabW * 0.42, divH + tabH],
        [tabShiftX - tabW * 0.42, divH + tabH],
        [tabShiftX - tabW * 0.5, divH],
        [-divW, divH]
      ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
      const divMesh = makeMesh(`index_divider_${di + 1}`, divGeo, matPaper);
      const frac = (di + 0.5) / dividerCount;
      const divZ = -usableSpanZ * 0.42 + frac * usableSpanZ * 0.84 + 0.015 * S;
      divMesh.position.set(0, L.cavityFloorY + 0.010 * S, Math.min(L.innerD * 0.44, divZ));
      divMesh.rotation.x = -0.09;
      animGroup.add(divMesh);
      divGeo.dispose();
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.lidWallT, L.lidH - L.lidWallT, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('disk_box_lid', lidShellGeo, matLidGlass));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  const rimThick = 0.016 * S;
  const rimH = 0.018 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.010 * S, rimH, rimThick, 0.004 * S, 1, 2.5));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.baseD - rimThick * 1.4, 0.004 * S, 1, 2.5));

  const rimFront = makeMesh('lid_rim_front', rimFBGeo, matTrim);
  rimFront.position.set(0, rimH * 0.5, L.baseD - rimThick * 0.35);
  lidOffset.add(rimFront);

  const rimBack = makeMesh('lid_rim_back', rimFBGeo, matTrim);
  rimBack.position.set(0, rimH * 0.5, rimThick * 0.35);
  lidOffset.add(rimBack);

  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`lid_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rimSide.position.set(sx * (L.baseW * 0.5 - rimThick * 0.35), rimH * 0.5, L.baseD * 0.5);
    lidOffset.add(rimSide);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.4));
  const liftTab = markNamedPart(makeMesh('lid_lift_tab', liftTabGeo, matTrim));
  liftTab.position.set(0, 0.012 * S, L.baseD + 0.012 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const stackRibGeo = makeRoundedBox(0.018 * S, 0.010 * S, L.baseD * 0.72, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_stack_rib_${sx > 0 ? 'l' : 'r'}`, stackRibGeo, matTrim);
    rib.position.set(sx * (L.baseW * 0.36), L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  stackRibGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.cavityFloorY + L.diskH * 0.5, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_disk_box_body',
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