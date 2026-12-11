// Asset: office_paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'office_paper_shredder',
  name: 'Office Paper Shredder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'office_appliance', 'customizable_colorway'],
  sceneTags: ['office', 'shredder', 'appliance', 'tech', 'workstation', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top motor deck for placing a paper stack, stapler, or small desk accessory',
    interior_socket: 'Inside the pull-out waste bin for shredded debris or hidden pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'alpine_white', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.56,
      max: 0.78,
      step: 0.04
    },
    hasPaperFeed: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Shredder',
      values: { colorway: 'studio_graphite', accentColor: '', bodyHeight: 0.66, hasPaperFeed: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deskside Unit',
      values: { colorway: 'alpine_white', accentColor: '', bodyHeight: 0.56, hasPaperFeed: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Open Bin',
      values: { colorway: 'studio_graphite', accentColor: '', bodyHeight: 0.78, hasPaperFeed: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Active Mode',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyHeight: 0.68, hasPaperFeed: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige Archive',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', bodyHeight: 0.62, hasPaperFeed: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_chair',
    'dual_monitor_desk',
    'office_laser_printer',
    'rolling_filing_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'alpine_white', 'retro_beige'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.56, 0.78, 0.66);
  const hasPaperFeed = options.hasPaperFeed !== undefined ? Boolean(options.hasPaperFeed) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyHeight, hasPaperFeed, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_graphite: { body: '#3C424D', trim: '#252931', metal: '#BCC6D2', paper: '#F7F3E9', led: '#00E5FF', glass: '#7CA8C4' },
    alpine_white:    { body: '#E8EDF2', trim: '#4A5260', metal: '#B8C4D0', paper: '#FFFDF7', led: '#2F6FD6', glass: '#8FD3F4' },
    retro_beige:     { body: '#D9CCB4', trim: '#5B4E42', metal: '#C6B89E', paper: '#FBF5E6', led: '#FF9E2C', glass: '#9CB8AE' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const totalH = bodyHeight * S;
  const bodyW = 0.39 * S;
  const bodyD = 0.31 * S;
  const rWheel = 0.024 * S;
  const wheelW = 0.018 * S;
  const plinthBotY = rWheel * 2.0 - 0.004 * S;
  const plinthH = 0.036 * S;
  const headH = 0.128 * S;
  const collarH = 0.018 * S;
  const cabinetH = Math.max(0.28 * S, totalH - plinthBotY - plinthH - collarH - headH);
  const cabinetBotY = plinthBotY + plinthH;
  const cabinetTopY = cabinetBotY + cabinetH;
  const collarY = cabinetTopY + collarH * 0.5;
  const headBotY = cabinetTopY + collarH;
  const headTopY = headBotY + headH;
  const binW = bodyW - 0.072 * S;
  const binH = cabinetH - 0.068 * S;
  const binD = bodyD - 0.056 * S;
  const binCenterY = cabinetBotY + cabinetH * 0.5;
  const binStroke = bodyD * 0.72;
  const slotW = bodyW * 0.64;
  const slotD = 0.038 * S;
  const slotZ = -0.018 * S;
  const slotRearZ = slotZ - slotD * 0.5;

  const L = strictLayout({
    S, totalH, bodyW, bodyD, rWheel, wheelW, plinthBotY, plinthH,
    headH, collarH, cabinetH, cabinetBotY, cabinetTopY, collarY, headBotY, headTopY,
    binW, binH, binD, binCenterY, binStroke, slotW, slotD, slotZ, slotRearZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_shredder_rubber', 'secondary_trim', {
    color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_shredder_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matLed = makeMat('mat_shredder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_shredder_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5565';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(24, 24, w * 0.48, h - 48);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w * 0.48, h - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AUTO READY', 38, 66, w * 0.42);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('P-4 CROSS CUT', 38, 102, w * 0.42);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#3FB950' : '#323C4A';
      ctx2d.fillRect(38 + i * 32, 124, 24, 18);
    }
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FWD', w * 0.62, 62, 70);
    ctx2d.fillText('REV', w * 0.62, 114, 70);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.84, 42);
    ctx2d.lineTo(w * 0.92, 118);
    ctx2d.lineTo(w * 0.76, 118);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('!', w * 0.822, 108, 36);
  }, {
    width: 512, height: 192, roughness: 0.28, metalness: 0.10, transparent: false,
    dayEmissive: '#142634', dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_shredder_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EAAB8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OPENPOLY SHRED-400X', 22, 46, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 220-240V ~ 50Hz 480W', 22, 80, w - 44);
    ctx2d.fillText('DUTY: 30 MIN ON / 15 OFF', 22, 108, w - 44);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

  const matDocDecal = makeCanvasDecal('mat_shredder_doc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(42, 36, w - 84, 54);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CONFIDENTIAL', 58, 75, w - 116);
    ctx2d.fillStyle = '#525964';
    for (let i = 0; i < 8; i++) {
      const lw = i % 3 === 2 ? w * 0.56 : w * 0.74;
      ctx2d.fillRect(42, 120 + i * 28, lw, 10);
    }
  }, { width: 256, height: 384, roughness: 0.84, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_paper) matByName.mat_shredder_paper.color.set(p.paper);
    if (matByName.mat_shredder_glass) matByName.mat_shredder_glass.color.set(p.glass);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(lHex);
      setDayEmissive(matByName.mat_shredder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_shredder_led, lHex, 1.55);
    }
    if (matByName.mat_shredder_console_decal) {
      setDayEmissive(matByName.mat_shredder_console_decal, '#142634', 0.14);
      setNightEmissive(matByName.mat_shredder_console_decal, lHex, 0.45);
    }
  });

  // 1. Base Plinth & 4 Swivel Casters
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.plinthH, L.bodyD + 0.012 * S, 0.012 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('shredder_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.85, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32], [L.rWheel * 0.85, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.014 * S, L.rWheel * 1.45, L.rWheel * 1.35, 0.005 * S, 1, 2.6));
  const casterX = L.bodyW * 0.5 - 0.056 * S;
  const casterZ = L.bodyD * 0.5 - 0.052 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const wheel = makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.position.set(sx * casterX, L.rWheel, sz * casterZ);
      const fork = makeMesh(`shredder_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(sx * casterX, L.rWheel * 1.52, sz * casterZ);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Main Cabinet Housing (True Hollow Front Bay)
  const cabGeo = makeRecessedPanel(L.bodyW, L.cabinetH, L.bodyD, 0.030 * S, L.bodyD - 0.032 * S, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('shredder_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabinetBotY + L.cabinetH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side Trim Ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.cabinetH * 0.78, 0.048 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rib = makeMesh(`shredder_side_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.binCenterY, -0.02 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // Rear Service Panel, Cooling Louvers & Power Cord (-Z Polish)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.72, L.cabinetH * 0.44, 0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('shredder_rear_vent_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.cabinetBotY + L.cabinetH * 0.66, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.60, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`shredder_rear_louver_${i + 1}`, slatGeo, matBody);
    const sy = L.cabinetBotY + L.cabinetH * 0.53 + i * (L.cabinetH * 0.065);
    slat.position.set(0, sy, -L.bodyD * 0.5 - 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const iecBox = makeMesh('shredder_iec_inlet', makeRoundedBox(0.058 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6), matRubber);
  iecBox.position.set(-L.bodyW * 0.22, L.cabinetBotY + 0.072 * S, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(iecBox);

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.22, L.cabinetBotY + 0.072 * S, -L.bodyD * 0.5],
    [-L.bodyW * 0.22, L.cabinetBotY + 0.056 * S, -L.bodyD * 0.5 - 0.034 * S],
    [-L.bodyW * 0.08, L.cabinetBotY + 0.022 * S, -L.bodyD * 0.5 - 0.038 * S],
    [L.bodyW * 0.14, L.cabinetBotY + 0.018 * S, -L.bodyD * 0.5 - 0.026 * S],
    [L.bodyW * 0.18, L.cabinetBotY + 0.052 * S, -L.bodyD * 0.5 - 0.008 * S]
  ], 0.0065 * S, 16, 8);
  const cordMesh = makeMesh('shredder_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('shredder_rear_spec_plate', cabMesh, matRearPlateDecal, [0.14 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0.065 * S, -L.cabinetH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Pull-Out Waste Bin (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.binCenterY, L.bodyD * 0.5 - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.018 * S, L.binH * 0.86, 0.006 * S, { upAxis: '+y' });
  const binBox = markNamedPart(makeMesh('shredder_bin_box', binBoxGeo, matTrim));
  binBox.position.set(0, 0, -L.binD * 0.5 - 0.006 * S);
  drawerOff.add(binBox);
  binBoxGeo.dispose();

  const binFrontW = L.binW + 0.022 * S;
  const binFrontH = L.binH + 0.020 * S;
  const binFasciaGeo = makeRecessedPanel(binFrontW, binFrontH, 0.024 * S, 0.044 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const binFascia = markNamedPart(makeMesh('shredder_bin_front', binFasciaGeo, matBody));
  binFascia.position.set(0, 0, 0.006 * S);
  drawerOff.add(binFascia);
  binFasciaGeo.dispose();

  const winW = binFrontW - 0.096 * S;
  const winH = binFrontH - 0.110 * S;
  const winBack = makeMesh('shredder_bin_window_back', makeRoundedBox(winW, winH, 0.006 * S, 0.003 * S, 1, 2.4), matTrim);
  winBack.position.set(0, -0.014 * S, 0.007 * S);
  const winGlass = markNamedPart(makeMesh('shredder_bin_window_glass', makeRoundedBox(winW + 0.004 * S, winH + 0.004 * S, 0.006 * S, 0.003 * S, 1, 2.4), matGlass, false));
  winGlass.position.set(0, -0.014 * S, 0.016 * S);
  drawerOff.add(winBack, winGlass);

  const handleBar = makeMesh('shredder_bin_handle_bar', bakeConvexEdgeHighlight(makeRoundedBox(binFrontW * 0.44, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matMetal);
  handleBar.position.set(0, binFrontH * 0.5 - 0.032 * S, 0.034 * S);
  drawerOff.add(handleBar);
  const stanchionGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const st = makeMesh(`shredder_bin_handle_post_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matMetal);
    st.position.set(sgn * (binFrontW * 0.18), binFrontH * 0.5 - 0.032 * S, 0.020 * S);
    drawerOff.add(st);
  }
  stanchionGeo.dispose();

  if (hasPaperFeed) {
    const pileGeo = makeSmoothBlob(L.binW * 0.34, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.15, scaleY: 0.46, scaleZ: 0.88, seed: 19
    });
    const pile = markNamedPart(makeMesh('shredder_paper_pile', pileGeo, matPaper));
    pile.position.set(0, -L.binH * 0.20, -L.binD * 0.5);
    drawerOff.add(pile);
    pileGeo.dispose();

    const stripGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.068 * S, 0.001 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
      const strip = makeMesh(`shredder_confetti_strip_${i + 1}`, stripGeo, matPaper);
      strip.position.set((rand() - 0.5) * L.binW * 0.58, -L.binH * 0.04 + (rand() - 0.5) * 0.03 * S, -L.binD * 0.5 + (rand() - 0.5) * L.binD * 0.52);
      strip.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
      drawerOff.add(strip);
    }
    stripGeo.dispose();
  }

  // 4. Brushed Waist Collar & Upper Motor Head
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.collarH, L.bodyD + 0.016 * S, 0.007 * S, 2, L.smooth));
  const collarMesh = markNamedPart(makeMesh('shredder_waist_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.headH, L.bodyD + 0.008 * S, 0.022 * S, 2, L.smooth, 0.94));
  const headMesh = markNamedPart(makeMesh('shredder_motor_head', headGeo, matBody));
  headMesh.position.set(0, L.headBotY + L.headH * 0.5, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Recessed Paper Feed Throat & Cross-Cut Rollers
  const throatGeo = makeRecessedPanel(L.slotW, 0.036 * S, L.slotD, 0.012 * S, 0.028 * S, 0.005 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('shredder_feed_throat', throatGeo, matTrim));
  throatMesh.position.set(0, L.headTopY - 0.010 * S, L.slotZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const rRoller = 0.007 * S;
  const rollerGeo = makeLatheProfile([
    [0, -L.slotW * 0.42], [rRoller, -L.slotW * 0.42], [rRoller, L.slotW * 0.42], [0, L.slotW * 0.42]
  ], 10);
  rollerGeo.rotateZ(Math.PI * 0.5);
  const rollerMesh = makeMesh('shredder_cutter_shaft', rollerGeo, matMetal);
  rollerMesh.position.set(0, L.headTopY - 0.016 * S, L.slotZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const rCutter = 0.0105 * S;
  const cutterDiscGeo = makeLatheProfile([
    [0, -0.0025 * S], [rCutter, -0.0025 * S], [rCutter, 0.0025 * S], [0, 0.0025 * S]
  ], 10);
  cutterDiscGeo.rotateZ(Math.PI * 0.5);
  for (let i = -3; i <= 3; i++) {
    const disc = makeMesh(`shredder_cutter_blade_${i + 4}`, cutterDiscGeo, matMetal);
    disc.position.set(i * (L.slotW * 0.11), L.headTopY - 0.016 * S, L.slotZ);
    animGroup.add(disc);
  }
  cutterDiscGeo.dispose();

  // 5. Hinged Safety Feed Flap (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.headTopY + 0.006 * S, L.slotRearZ - 0.006 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const flapGeo = makeRoundedBox(L.slotW + 0.016 * S, 0.008 * S, L.slotD + 0.022 * S, 0.003 * S, 1, 2.4);
  const flapMesh = markNamedPart(makeMesh('shredder_safety_flap', flapGeo, matGlass, false));
  flapMesh.position.set(0, 0.004 * S, (L.slotD + 0.012 * S) * 0.5);
  const flapRim = makeMesh('shredder_flap_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.020 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matMetal);
  flapRim.position.set(0, 0.004 * S, 0.004 * S);
  lidOff.add(flapMesh, flapRim);
  flapGeo.dispose();

  // 6. Control Console Deck, Tactile Buttons & Status LED Bar
  const consoleBezel = markNamedPart(makeMesh('shredder_control_bezel', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.016 * S, 0.074 * S, 0.006 * S, 2, 2.5)), matTrim));
  consoleBezel.position.set(0, L.headTopY + 0.004 * S, L.bodyD * 0.24);
  animGroup.add(consoleBezel);

  mountSurfaceDecal('shredder_control_ui', consoleBezel, matConsoleDecal, [L.bodyW * 0.58, 0.056 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBar = markNamedPart(makeMesh('shredder_status_led', makeRoundedBox(L.bodyW * 0.28, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLed, false));
  ledBar.position.set(0, L.headBotY + L.headH * 0.58, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(ledBar);

  const rBtn = 0.010 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn * 0.88, 0.009 * S], [0, 0.009 * S]], 10);
  for (const [bIdx, bx] of [[1, -0.105 * S], [2, -0.072 * S], [3, 0.105 * S]]) {
    const btn = makeMesh(`shredder_top_btn_${bIdx}`, btnGeo, bIdx === 3 ? matLed : matMetal, bIdx !== 3);
    btn.position.set(bx, L.headTopY + 0.008 * S, L.bodyD * 0.24);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 7. Optional Active Paper Feed Sheet & Asymmetric Side Clip Tray
  if (hasPaperFeed) {
    const sheetGeo = makeSubdividedSheet(0.18 * S, 0.21 * S, 0.003 * S, {
      segX: 4, segY: 8, curveZ: 0.028 * S, slopeZ: 0.015 * S, centered: false
    });
    const sheetMesh = markNamedPart(makeMesh('shredder_feed_paper', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.headTopY - 0.014 * S, L.slotZ);
    sheetMesh.rotation.set(0.10, 0.04, -0.03);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('shredder_paper_print', sheetMesh, matDocDecal, [0.155 * S, 0.175 * S], {
      face: '+z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const clipTrayGeo = makeRecessedPanel(0.056 * S, 0.030 * S, 0.12 * S, 0.009 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' });
    const clipTray = markNamedPart(makeMesh('shredder_side_clip_tray', clipTrayGeo, matTrim));
    clipTray.position.set(L.bodyW * 0.5 + 0.026 * S, L.headBotY + L.headH * 0.44, 0.01 * S);
    animGroup.add(clipTray);
    clipTrayGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.binD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_shredder_bin',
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