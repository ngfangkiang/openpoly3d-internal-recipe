// Asset: desktop_paper_stapler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'desktop_paper_stapler',
  name: 'Desktop Paper Stapler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_mechanism', 'office_stationery', 'customizable_colorway'],
  sceneTags: ['stapler', 'office', 'desktop', 'stationery', 'retro_tech', 'prop', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Paper throat above the brushed-steel anvil for sheet or document props',
    top_stack: 'Top center of the palm press pad for stacking tiny desk figurines or sticky notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'studio_cream', 'slate_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasPaperStack: {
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
      label: 'Classic Crimson 747',
      values: { colorway: 'crimson_classic', accentColor: '', bodyLength: 0.44, hasPaperStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Mini',
      values: { colorway: 'studio_cream', accentColor: '', bodyLength: 0.36, hasPaperStack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long-Reach Reload Open',
      values: { colorway: 'slate_navy', accentColor: '', bodyLength: 0.54, hasPaperStack: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Studio Desk',
      values: { colorway: 'slate_navy', accentColor: '#00E5FF', bodyLength: 0.46, hasPaperStack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Tack Mode',
      values: { colorway: 'crimson_classic', accentColor: '#FF9E2C', bodyLength: 0.50, hasPaperStack: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_tape_dispenser',
    'heavy_duty_hole_punch',
    'retro_desk_calculator',
    'wooden_pen_cup_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'studio_cream', 'slate_navy'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.36, 0.54, 0.44);
  const hasPaperStack = options.hasPaperStack !== undefined ? Boolean(options.hasPaperStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasPaperStack, openAmount, nightMode, scale: scaleVal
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
    crimson_classic: { enamel: '#C93B4B', rubber: '#2B3038', steel: '#C2CCD6', brass: '#D4A24C', dark: '#3A414A', paper: '#F7F2E7', led: '#FF9E2C' },
    studio_cream:    { enamel: '#E6DEC8', rubber: '#3D3A35', steel: '#BCC6D0', brass: '#CFA052', dark: '#4A4742', paper: '#FFFDF7', led: '#3FB950' },
    slate_navy:      { enamel: '#2F486D', rubber: '#232830', steel: '#C6D0DA', brass: '#B8C4D0', dark: '#2E3540', paper: '#F4F7FA', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseL = bodyLength * S;
  const baseW = 0.118 * S;
  const padH = 0.014 * S;
  const baseH = 0.036 * S;
  const baseTopY = padH + baseH;
  const hingeZ = -baseL * 0.40;
  const hingeY = baseTopY + 0.026 * S;
  const armLen = baseL * 0.88;
  const anvilZ = hingeZ + armLen - 0.036 * S;
  const magW = baseW * 0.66;
  const magH = 0.034 * S;
  const hoodW = baseW * 0.90;
  const hoodH = 0.052 * S;
  const hoodTopY = magH * 0.5 + hoodH + 0.010 * S;
  const rPin = 0.009 * S;
  const rRivet = 0.0065 * S;
  const rCoil = 0.0082 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseL, baseW, padH, baseH, baseTopY,
    hingeZ, hingeY, armLen, anvilZ,
    magW, magH, hoodW, hoodH, hoodTopY,
    rPin, rRivet, rCoil, smooth, hasPaperStack
  });

  const matEnamel = makeMat('mat_stapler_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matRubber = makeMat('mat_stapler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stapler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccentMetal = makeMat('mat_stapler_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_stapler_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80
  });
  const matPaper = makeMat('mat_stapler_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matLed = makeMat('mat_stapler_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stapler_enamel) matByName.mat_stapler_enamel.color.set(p.enamel);
    if (matByName.mat_stapler_rubber) matByName.mat_stapler_rubber.color.set(p.rubber);
    if (matByName.mat_stapler_steel) matByName.mat_stapler_steel.color.set(p.steel);
    if (matByName.mat_stapler_accent) matByName.mat_stapler_accent.color.set(p.brass);
    if (matByName.mat_stapler_dark) matByName.mat_stapler_dark.color.set(p.dark);
    if (matByName.mat_stapler_paper) matByName.mat_stapler_paper.color.set(p.paper);
    if (matByName.mat_stapler_led) {
      matByName.mat_stapler_led.color.set(gHex);
      setDayEmissive(matByName.mat_stapler_led, gHex, 0.16);
      setNightEmissive(matByName.mat_stapler_led, gHex, 1.35);
    }
  });

  const padGeo = makeRoundedBox(L.baseW * 0.94, L.padH, L.baseL * 0.95, 0.006 * S, 2, L.smooth);
  const rubberPad = markNamedPart(makeMesh('stapler_rubber_pad', padGeo, matRubber));
  rubberPad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rubberPad);
  padGeo.dispose();

  const ribGeo = makeRoundedBox(L.baseW * 0.98, 0.007 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const rz = -L.baseL * 0.34 + i * (L.baseL * 0.225);
    const rib = makeMesh(`stapler_pad_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, 0.0055 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const baseBodyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.baseH, L.baseL, 0.010 * S, 2, L.smooth, 0.94)
  );
  const baseBody = markNamedPart(makeMesh('stapler_base_body', baseBodyGeo, matEnamel));
  baseBody.position.set(0, L.padH + L.baseH * 0.5, 0);
  animGroup.add(baseBody);
  baseBodyGeo.dispose();

  const baseTrayGeo = makeRecessedPanel(
    L.baseW * 0.80, 0.016 * S, L.baseL * 0.66, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }
  );
  const baseTray = markNamedPart(makeMesh('stapler_base_tray', baseTrayGeo, matDarkMetal));
  baseTray.position.set(0, L.baseTopY + 0.003 * S, L.baseL * 0.08);
  animGroup.add(baseTray);
  baseTrayGeo.dispose();

  const anvilGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.62, 0.013 * S, 0.074 * S, 0.004 * S, 2, 2.5)
  );
  const anvilPlate = markNamedPart(makeMesh('stapler_anvil_plate', anvilGeo, matSteel));
  anvilPlate.position.set(0, L.baseTopY + 0.010 * S, L.anvilZ);
  animGroup.add(anvilPlate);
  anvilGeo.dispose();

  const grooveGeo = makeRoundedBox(0.009 * S, 0.005 * S, 0.026 * S, 0.002 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const groove = makeMesh(`stapler_anvil_groove_${sgn > 0 ? 'l' : 'r'}`, grooveGeo, matDarkMetal);
    groove.position.set(sgn * 0.016 * S, L.baseTopY + 0.0165 * S, L.anvilZ + 0.006 * S);
    animGroup.add(groove);
  }
  grooveGeo.dispose();

  const studGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.005 * S], [0.005 * S, 0.007 * S], [0, 0.007 * S]], 10);
  const anvilStud = makeMesh('stapler_anvil_stud', studGeo, matAccentMetal);
  anvilStud.position.set(0, L.baseTopY + 0.015 * S, L.anvilZ - 0.014 * S);
  animGroup.add(anvilStud);
  studGeo.dispose();

  const clevisPts = [
    [-0.026 * S, -0.010 * S],
    [0.028 * S, -0.010 * S],
    [0.022 * S, 0.036 * S],
    [0.008 * S, 0.044 * S],
    [-0.012 * S, 0.044 * S],
    [-0.024 * S, 0.032 * S]
  ];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const clevis = markNamedPart(makeMesh(`stapler_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matSteel));
    clevis.position.set(sgn * (L.magW * 0.5 + 0.010 * S), L.baseTopY, L.hingeZ);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinLen = L.magW + 0.040 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5], [L.rPin, -pinLen * 0.5],
    [L.rPin, pinLen * 0.5], [0, pinLen * 0.5]
  ], 12);
  const hingePin = markNamedPart(makeMesh('stapler_hinge_pin', pinGeo, matSteel));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rPin * 1.35, 0], [L.rPin * 1.35, 0.007 * S],
    [L.rPin * 0.95, 0.011 * S], [0, 0.011 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`stapler_hinge_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matAccentMetal);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (pinLen * 0.5 - 0.002 * S), L.hingeY, L.hingeZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const rearBumperGeo = makeRoundedBox(L.baseW * 0.72, L.baseH * 0.58, 0.016 * S, 0.005 * S, 1, 2.5);
  const rearBumper = makeMesh('stapler_rear_bumper', rearBumperGeo, matRubber);
  rearBumper.position.set(0, L.padH + L.baseH * 0.48, -L.baseL * 0.5 - 0.004 * S);
  animGroup.add(rearBumper);
  rearBumperGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_stapler_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 747 · 24/6', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stapler_rear_plate', rearBumper, matRearPlateDecal, [L.baseW * 0.58, L.baseH * 0.42], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gaugeGeo = makeRoundedBox(0.010 * S, 0.009 * S, L.baseL * 0.52, 0.003 * S, 1, 2.4);
  const depthScale = makeMesh('stapler_depth_scale', gaugeGeo, matSteel);
  depthScale.position.set(L.baseW * 0.5 + 0.003 * S, L.padH + L.baseH * 0.62, L.baseL * 0.08);
  animGroup.add(depthScale);
  gaugeGeo.dispose();

  if (L.hasPaperStack) {
    const sheetW = L.baseW * 1.48;
    const sheetD = L.baseL * 0.50;
    const sheetGeo = makeRoundedBox(sheetW, 0.0045 * S, sheetD, 0.0015 * S, 1, 2.6);
    let topSheetMesh = null;
    for (let s = 0; s < 3; s++) {
      const sheet = markNamedPart(makeMesh(`stapler_paper_sheet_${s + 1}`, sheetGeo, matPaper));
      const jitterYaw = (rand() - 0.5) * 0.055;
      sheet.position.set(0.008 * S * (s - 1), L.baseTopY + 0.018 * S + s * 0.0052 * S, L.anvilZ + 0.036 * S);
      sheet.rotation.y = jitterYaw;
      animGroup.add(sheet);
      if (s === 2) topSheetMesh = sheet;
    }
    sheetGeo.dispose();

    const matPaperDecal = makeCanvasDecal('mat_stapler_paper_lines', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F2E7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F486D';
      ctx2d.fillRect(22, 22, w - 44, 14);
      ctx2d.fillStyle = '#9AA5B4';
      for (let r = 0; r < 6; r++) {
        ctx2d.fillRect(22, 54 + r * 28, (w - 44) * (r % 2 === 0 ? 0.92 : 0.74), 7);
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('MEMO · Q4', 22, h - 22, w - 48);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });
    if (topSheetMesh) {
      mountSurfaceDecal('stapler_paper_text', topSheetMesh, matPaperDecal, [sheetW * 0.86, sheetD * 0.86], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
      });
    }

    const clinchedGeo = makeRoundedBox(0.022 * S, 0.0035 * S, 0.004 * S, 0.001 * S, 1, 2.4);
    const clinchedStaple = makeMesh('stapler_clinched_staple', clinchedGeo, matSteel);
    clinchedStaple.position.set(-sheetW * 0.30, L.baseTopY + 0.033 * S, L.anvilZ + 0.068 * S);
    clinchedStaple.rotation.y = -0.35;
    animGroup.add(clinchedStaple);
    clinchedGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'stapler_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const magGeo = makeRecessedPanel(
    L.magW, L.magH, L.armLen, 0.009 * S, L.magH * 0.66, 0.004 * S, { upAxis: '+y' }
  );
  const magChannel = markNamedPart(makeMesh('stapler_magazine_channel', magGeo, matSteel));
  magChannel.position.set(0, 0.006 * S, L.armLen * 0.5 - 0.010 * S);
  lidOffset.add(magChannel);
  magGeo.dispose();

  const noseFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.magW * 0.96, L.magH * 1.18, 0.038 * S, 0.005 * S, 2, 2.5)
  );
  const noseFoot = markNamedPart(makeMesh('stapler_nose_foot', noseFootGeo, matSteel));
  noseFoot.position.set(0, -0.004 * S, L.armLen - 0.024 * S);
  lidOffset.add(noseFoot);
  noseFootGeo.dispose();

  const exitSlotGeo = makeRoundedBox(L.magW * 0.52, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  const exitSlot = makeMesh('stapler_exit_slot', exitSlotGeo, matDarkMetal);
  exitSlot.position.set(0, -L.magH * 0.62, L.armLen - 0.024 * S);
  lidOffset.add(exitSlot);
  exitSlotGeo.dispose();

  const stripLen = L.armLen * 0.44;
  const stapleStripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.magW * 0.60, L.magH * 0.44, stripLen, 0.003 * S, 1, 2.5)
  );
  const stapleStrip = markNamedPart(makeMesh('stapler_staple_strip', stapleStripGeo, matSteel));
  stapleStrip.position.set(0, 0.006 * S, L.armLen - 0.050 * S - stripLen * 0.5);
  lidOffset.add(stapleStrip);
  stapleStripGeo.dispose();

  const pusherZ = L.armLen - 0.056 * S - stripLen;
  const pusherGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.magW * 0.66, L.magH * 0.54, 0.024 * S, 0.004 * S, 1, 2.5)
  );
  const pusherSled = markNamedPart(makeMesh('stapler_pusher_sled', pusherGeo, matAccentMetal));
  pusherSled.position.set(0, 0.008 * S, pusherZ);
  lidOffset.add(pusherSled);
  pusherGeo.dispose();

  makeStrutBetween('stapler_guide_rod', [0, 0.006 * S, 0.012 * S], [0, 0.006 * S, pusherZ], 0.004 * S, matDarkMetal, {
    parent: lidOffset, embed: 0.006 * S
  });

  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.0022 * S, 6, 12);
  for (let c = 0; c < 5; c++) {
    const cz = 0.028 * S + c * ((pusherZ - 0.044 * S) / 4);
    const coil = makeMesh(`stapler_spring_coil_${c + 1}`, coilGeo, matSteel);
    coil.position.set(0, 0.006 * S, cz);
    lidOffset.add(coil);
  }
  coilGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hoodW, L.hoodH, L.armLen * 0.94, 0.016 * S, 2, L.smooth, 0.93)
  );
  const topHood = markNamedPart(makeMesh('stapler_top_hood', hoodGeo, matEnamel));
  topHood.position.set(0, L.magH * 0.5 + L.hoodH * 0.5 - 0.004 * S, L.armLen * 0.50);
  lidOffset.add(topHood);
  hoodGeo.dispose();

  const palmPadGeo = makeRoundedBox(L.hoodW * 0.78, 0.014 * S, L.armLen * 0.34, 0.006 * S, 2, 2.25);
  const palmPad = markNamedPart(makeMesh('stapler_palm_pad', palmPadGeo, matRubber));
  palmPad.position.set(0, L.magH * 0.5 + L.hoodH - 0.002 * S, L.armLen * 0.76);
  lidOffset.add(palmPad);
  palmPadGeo.dispose();

  const palmRidgeGeo = makeRoundedBox(L.hoodW * 0.58, 0.0045 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (let r = 0; r < 3; r++) {
    const ridge = makeMesh(`stapler_palm_ridge_${r + 1}`, palmRidgeGeo, matDarkMetal);
    ridge.position.set(0, L.magH * 0.5 + L.hoodH + 0.0055 * S, L.armLen * 0.68 + r * 0.024 * S);
    lidOffset.add(ridge);
  }
  palmRidgeGeo.dispose();

  const windowGeo = makeRoundedBox(0.008 * S, 0.014 * S, L.armLen * 0.30, 0.003 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const winFrame = makeMesh(`stapler_level_window_${tag}`, windowGeo, matDarkMetal);
    winFrame.position.set(sgn * (L.hoodW * 0.5 + 0.001 * S), L.magH * 0.5 + L.hoodH * 0.36, L.armLen * 0.58);
    lidOffset.add(winFrame);

    const sideRivet = makeMesh(`stapler_side_rivet_${tag}`, rivetGeo, matAccentMetal);
    sideRivet.position.set(sgn * (L.hoodW * 0.5 + 0.002 * S), L.magH * 0.5 + L.hoodH * 0.42, L.armLen * 0.14);
    lidOffset.add(sideRivet);
  }
  windowGeo.dispose();
  rivetGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hoodW * 0.38, 0.018 * S, 0.030 * S, 0.005 * S, 1, 2.5)
  );
  const releaseLatch = markNamedPart(makeMesh('stapler_release_latch', latchGeo, matAccentMetal));
  releaseLatch.position.set(0, L.magH * 0.5 + L.hoodH * 0.68, L.armLen * 0.04);
  lidOffset.add(releaseLatch);
  latchGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.005 * S], [0.007 * S, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const ledBezel = makeMesh('stapler_led_bezel', ledBezelGeo, matDarkMetal);
  ledBezel.position.set(0, L.magH * 0.5 + L.hoodH - 0.004 * S, L.armLen * 0.18);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledPip = markNamedPart(makeMesh('stapler_status_led', new THREE.SphereGeometry(0.0068 * S, 10, 8), matLed, false));
  ledPip.position.set(0, L.magH * 0.5 + L.hoodH + 0.0035 * S, L.armLen * 0.18);
  lidOffset.add(ledPip);

  const matTopBadgeDecal = makeCanvasDecal('mat_stapler_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STD 24/6', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.30 });
  mountSurfaceDecal('stapler_top_badge', topHood, matTopBadgeDecal, [L.hoodW * 0.64, 0.036 * S], {
    face: '+y',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.016 * S, L.anvilZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodTopY, L.armLen * 0.76], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_stapler_body',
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