// Asset: office_paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic bin + hinged safety flap)
// Vinyl-chibi commercial office appliance with hollow recessed cabinet, smoked fill window & night LEDs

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
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'office_appliance', 'customizable_colorway'],
  sceneTags: ['office', 'shredder', 'paper_shredder', 'tech', 'appliance', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out waste bin cavity for shredded paper bundles or dropped items',
    top_stack: 'Top safety cover deck for stacking small office supplies or sticky notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'arctic_studio', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.06
    },
    hasPaperFeedStack: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Pro Shredder',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyHeight: 0.62, hasPaperFeedStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Desk Unit',
      values: { colorway: 'arctic_studio', accentColor: '', bodyHeight: 0.48, hasPaperFeedStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Open Bin',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyHeight: 0.78, hasPaperFeedStack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Overtime Night Standby',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyHeight: 0.66, hasPaperFeedStack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Studio Empty Bin',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', bodyHeight: 0.54, hasPaperFeedStack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'desktop_laser_printer',
    'filing_cabinet_3drawer',
    'office_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'arctic_studio', 'retro_beige'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.48, 0.78, 0.62);
  const hasPaperFeedStack = options.hasPaperFeedStack !== undefined ? Boolean(options.hasPaperFeedStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasPaperFeedStack, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_pro:  { body: '#353B45', trim: '#22262E', metal: '#B8C4D0', glass: '#6FA8C8', paper: '#F6F2E8', led: '#00E5FF', warn: '#FF5A36' },
    arctic_studio: { body: '#E5E9F0', trim: '#4A5260', metal: '#C4CFD9', glass: '#8FD3F4', paper: '#FFFDF7', led: '#2F6FD6', warn: '#FF9E2C' },
    retro_beige:   { body: '#D9CBB3', trim: '#574E44', metal: '#A8B0B8', glass: '#8AA4AE', paper: '#F8F2E0', led: '#3FB950', warn: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = 0.38 * S;
  const bodyD = 0.28 * S;
  const rWheel = 0.018 * S;
  const casterH = 0.044 * S;
  const plinthH = 0.028 * S;
  const totalH = bodyHeight * S;
  const headH = 0.115 * S;
  const cabH = Math.max(0.24 * S, totalH - casterH - plinthH - headH);
  const cabCenterY = casterH + plinthH + cabH * 0.5;
  const headBaseY = casterH + plinthH + cabH;
  const headCenterY = headBaseY + headH * 0.5;
  const binW = bodyW - 0.064 * S;
  const binH = cabH - 0.056 * S;
  const binD = bodyD * 0.76;
  const binStroke = bodyD * 0.62;
  const slotW = bodyW * 0.64;
  const slotD = 0.042 * S;
  const rRoller = 0.011 * S;

  const L = strictLayout({
    S, bodyW, bodyD, rWheel, casterH, plinthH, totalH, headH,
    cabH, cabCenterY, headBaseY, headCenterY,
    binW, binH, binD, binStroke, slotW, slotD, rRoller,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.6, 2.42)
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_shredder_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_shredder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarnLed = makeMat('mat_shredder_warn_led', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.10 : 0.14,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.10
  });

  const matControlDecal = makeCanvasDecal('mat_shredder_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5565';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REV', w * 0.20, h * 0.42, w * 0.22);
    ctx2d.fillStyle = '#E6EDF7';
    ctx2d.fillText('AUTO', w * 0.50, h * 0.42, w * 0.26);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.fillText('FWD', w * 0.80, h * 0.42, w * 0.22);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('P-4 MICRO-CUT · MAX 12 SHEETS', w * 0.50, h * 0.78, w * 0.84);
  }, { width: 512, height: 192, roughness: 0.26, metalness: 0.08, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_shredder_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5E9F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1F242C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OP3D-SH400 SERIES', 18, 42, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 220-240V ~ 50Hz 320W', 18, 76, w - 36);
    ctx2d.fillText('DUTY: 15 MIN ON / 30 OFF', 18, 106, w - 36);
  }, { width: 320, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  const matPaperDecal = makeCanvasDecal('mat_shredder_paper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F4EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, 26, w - 56, 22);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONFIDENTIAL', w * 0.5, 43, w - 68);
    ctx2d.fillStyle = '#6C7480';
    for (let i = 0; i < 8; i++) {
      const lineW = (i === 7 ? 0.52 : 0.78) * (w - 56);
      ctx2d.fillRect(28, 68 + i * 22, lineW, 7);
    }
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_glass) matByName.mat_shredder_glass.color.set(p.glass);
    if (matByName.mat_shredder_paper) matByName.mat_shredder_paper.color.set(p.paper);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(gHex);
      setDayEmissive(matByName.mat_shredder_led, gHex, 0.24);
      setNightEmissive(matByName.mat_shredder_led, gHex, 1.55);
    }
    if (matByName.mat_shredder_warn_led) {
      matByName.mat_shredder_warn_led.color.set(p.warn);
      setDayEmissive(matByName.mat_shredder_warn_led, p.warn, 0.14);
      setNightEmissive(matByName.mat_shredder_warn_led, p.warn, 1.10);
    }
  });

  // 1. Base Plinth & 4 Corner Swivel Casters (resting cleanly at y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.plinthH, L.bodyD - 0.014 * S, 0.009 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('shredder_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rWheel * 0.72, -0.008 * S], [L.rWheel, -0.005 * S],
    [L.rWheel, 0.005 * S], [L.rWheel * 0.72, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.casterH - L.rWheel + 0.012 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.048 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.046 * S);
      const wheel = makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matTrim);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      const yoke = makeMesh(`shredder_caster_yoke_${tag}`, yokeGeo, matMetal);
      yoke.position.set(cx, L.rWheel + (L.casterH - L.rWheel + 0.012 * S) * 0.5, cz);
      animGroup.add(wheel, yoke);
    }
  }
  wheelGeo.dispose();
  yokeGeo.dispose();

  // 2. Hollow Front-Opening Lower Cabinet + Side Grip Accents + Detailed Rear Panel
  const cabGeo = makeRecessedPanel(L.bodyW, L.cabH, L.bodyD, 0.024 * S, L.bodyD * 0.82, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('shredder_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.cabH * 0.76, 0.046 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const band = makeMesh(`shredder_side_trim_${sgn > 0 ? 'l' : 'r'}`, sideBandGeo, matTrim);
    band.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.cabCenterY, -0.02 * S);
    animGroup.add(band);
  }
  sideBandGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.76, L.cabH * 0.72, 0.018 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('shredder_rear_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.cabCenterY + 0.015 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.58, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`shredder_rear_vent_${i + 1}`, slatGeo, matBody);
    slat.position.set(0, L.cabCenterY + L.cabH * 0.24 - i * 0.024 * S, -L.bodyD * 0.5 - 0.009 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const powerBox = makeMesh('shredder_rear_iec_inlet', powerBoxGeo, matMetal);
  powerBox.position.set(-L.bodyW * 0.18, L.cabCenterY - L.cabH * 0.20, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.18, L.cabCenterY - L.cabH * 0.20, -L.bodyD * 0.5 - 0.014 * S],
    [-L.bodyW * 0.16, L.cabCenterY - L.cabH * 0.32, -L.bodyD * 0.5 - 0.036 * S],
    [0.02 * S, L.cabCenterY - L.cabH * 0.34, -L.bodyD * 0.5 - 0.034 * S],
    [L.bodyW * 0.16, L.cabCenterY - L.cabH * 0.24, -L.bodyD * 0.5 - 0.014 * S]
  ], 0.0055 * S, 14, 8);
  const cordMesh = makeMesh('shredder_power_cord', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('shredder_rear_spec_label', rearPanel, matRearPlateDecal, [0.115 * S, 0.046 * S], {
    face: '-z',
    offsetUV: [0.055 * S, -L.cabH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Pull-Out Waste Bin Drawer (prismatic_slide along +Z)
  const binPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.cabCenterY, L.bodyD * 0.5 - 0.016 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const binOffset = makeOffsetGroup(binPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binTubGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.016 * S, L.binH * 0.84, 0.008 * S, { upAxis: '+y' });
  const binTub = markNamedPart(makeMesh('shredder_bin_tub', binTubGeo, matTrim));
  binTub.position.set(0, 0, -L.binD * 0.5);
  binOffset.add(binTub);
  binTubGeo.dispose();

  const fasciaGeo = makeRecessedPanel(L.binW + 0.026 * S, L.binH + 0.014 * S, 0.024 * S, 0.052 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const binFascia = markNamedPart(makeMesh('shredder_bin_front', fasciaGeo, matBody));
  binFascia.position.set(0, 0, 0.008 * S);
  binOffset.add(binFascia);
  fasciaGeo.dispose();

  const winW = L.binW * 0.34;
  const winH = L.binH * 0.62;
  const winFrameGeo = makeRecessedPanel(winW + 0.020 * S, winH + 0.020 * S, 0.014 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const winFrame = makeMesh('shredder_bin_window_frame', winFrameGeo, matTrim);
  winFrame.position.set(0, -0.014 * S, 0.016 * S);
  binOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.004 * S, winH - 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const winGlass = markNamedPart(makeMesh('shredder_bin_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, -0.014 * S, 0.015 * S);
  binOffset.add(winGlass);
  winGlassGeo.dispose();

  const handleY = L.binH * 0.38;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.56, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const handleBar = markNamedPart(makeMesh('shredder_bin_handle', handleBarGeo, matMetal));
  handleBar.position.set(0, handleY, 0.038 * S);
  binOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `shredder_handle_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.binW * 0.22, handleY, 0.010 * S],
      [sgn * L.binW * 0.22, handleY, 0.038 * S],
      0.007 * S, matMetal, { parent: binOffset, embed: 0.006 * S }
    );
  }

  // 4. Sculpted Top Motor Head, Recessed Paper Throat, Steel Cutters & Control Deck
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.headH, L.bodyD + 0.008 * S, 0.022 * S, 2, L.smoothness, 0.96));
  const headMesh = markNamedPart(makeMesh('shredder_motor_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY - 0.004 * S, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const collarGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.014 * S, L.bodyD + 0.012 * S, 0.005 * S, 1, 2.5);
  const collarMesh = makeMesh('shredder_head_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.headBaseY + 0.003 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const throatGeo = makeRecessedPanel(L.slotW + 0.042 * S, 0.026 * S, L.slotD + 0.036 * S, 0.016 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('shredder_paper_throat', throatGeo, matMetal));
  throatMesh.position.set(0, L.totalH - 0.010 * S, 0.008 * S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -L.slotW * 0.48], [L.rRoller, -L.slotW * 0.48], [L.rRoller * 0.72, -L.slotW * 0.30],
    [L.rRoller, -L.slotW * 0.12], [L.rRoller * 0.72, 0], [L.rRoller, L.slotW * 0.12],
    [L.rRoller * 0.72, L.slotW * 0.30], [L.rRoller, L.slotW * 0.48], [0, L.slotW * 0.48]
  ], 10);
  for (const [idx, rz] of [[-0.009 * S, 'rear'], [0.009 * S, 'front']].entries()) {
    const roller = makeMesh(`shredder_cutter_roller_${rz}`, rollerGeo, matMetal);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(0, L.totalH - 0.018 * S, 0.008 * S + (idx === 0 ? -0.009 * S : 0.009 * S));
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const ctrlDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.66, 0.016 * S, 0.068 * S, 0.006 * S, 2, 2.5));
  const ctrlDeck = markNamedPart(makeMesh('shredder_control_deck', ctrlDeckGeo, matTrim));
  ctrlDeck.position.set(0, L.totalH - 0.002 * S, L.bodyD * 0.32);
  animGroup.add(ctrlDeck);
  ctrlDeckGeo.dispose();

  mountSurfaceDecal('shredder_control_graphics', ctrlDeck, matControlDecal, [L.bodyW * 0.58, 0.052 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  for (const [bTag, bx] of [['rev', -0.068 * S], ['auto', 0], ['fwd', 0.068 * S]]) {
    const btn = makeMesh(`shredder_btn_${bTag}`, btnGeo, bTag === 'auto' ? matMetal : matBody);
    btn.position.set(bx, L.totalH + 0.008 * S, L.bodyD * 0.32 - 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const powerLed = markNamedPart(makeMesh('shredder_power_led', ledGeo, matLed, false));
  powerLed.position.set(-L.bodyW * 0.34, L.totalH + 0.002 * S, L.bodyD * 0.32);
  const warnLed = makeMesh('shredder_status_led', ledGeo, matWarnLed, false);
  warnLed.position.set(L.bodyW * 0.34, L.totalH + 0.002 * S, L.bodyD * 0.32);
  animGroup.add(powerLed, warnLed);
  ledGeo.dispose();

  const sensorStripGeo = makeRoundedBox(0.065 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const sensorStrip = makeMesh('shredder_bin_sensor_led', sensorStripGeo, matLed, false);
  sensorStrip.position.set(0, L.headBaseY - 0.008 * S, L.bodyD * 0.36);
  animGroup.add(sensorStrip);
  sensorStripGeo.dispose();

  // 5. Hinged Top Safety Feed Flap (lid_pivot, opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.totalH + 0.004 * S, -0.028 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.026 * S, 0.010 * S, L.slotD + 0.036 * S, 0.004 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('shredder_safety_flap', flapGeo, matGlass, false));
  flapMesh.position.set(0, 0.005 * S, (L.slotD + 0.036 * S) * 0.5);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const flapLipGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const flapLip = makeMesh('shredder_flap_lip', flapLipGeo, matMetal);
  flapLip.position.set(0, 0.006 * S, L.slotD + 0.034 * S);
  lidOffset.add(flapLip);
  flapLipGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.014 * S], [0.007 * S, -0.014 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 8);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`shredder_flap_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * L.slotW * 0.36, 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Optional Structure: Active Paper Sheet, Shredded Confetti Pile & Asymmetric Side Catch Tray
  if (hasPaperFeedStack) {
    const sheetGeo = makeSubdividedSheet(0.185 * S, 0.165 * S, 0.0035 * S, {
      segX: 6, segY: 8, curveZ: -0.022 * S, slopeZ: -0.032 * S, centered: false
    });
    const sheetMesh = markNamedPart(makeMesh('shredder_active_paper', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.totalH - 0.014 * S, 0.010 * S);
    sheetMesh.rotation.y = 0.035;
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('shredder_paper_print', sheetMesh, matPaperDecal, [0.162 * S, 0.132 * S], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.003 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const moundGeo = makeSmoothBlob(L.binW * 0.30, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.24, scaleY: 0.52, scaleZ: 0.88, seed: 19
    });
    const moundMesh = markNamedPart(makeMesh('shredder_confetti_mound', moundGeo, matPaper));
    moundMesh.position.set(0, -L.binH * 0.18, -L.binD * 0.48);
    binOffset.add(moundMesh);
    moundGeo.dispose();

    const stripGeo = makeRoundedBox(0.010 * S, 0.003 * S, 0.072 * S, 0.001 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
      const strip = makeMesh(`shredder_paper_strip_${i + 1}`, stripGeo, matPaper);
      const sx = ((i % 3) - 1) * 0.065 * S + (rand() - 0.5) * 0.02 * S;
      const sz = -L.binD * (0.30 + (i >= 3 ? 0.32 : 0.10));
      strip.position.set(sx, -L.binH * 0.04 + (rand() - 0.5) * 0.02 * S, sz);
      strip.rotation.set((rand() - 0.5) * 0.35, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.35);
      binOffset.add(strip);
    }
    stripGeo.dispose();

    const sideTrayGeo = makeRecessedPanel(0.048 * S, 0.15 * S, L.bodyD * 0.62, 0.010 * S, 0.125 * S, 0.005 * S, { upAxis: '+y' });
    const sideTray = markNamedPart(makeMesh('shredder_side_doc_tray', sideTrayGeo, matTrim));
    sideTray.position.set(L.bodyW * 0.5 + 0.020 * S, L.cabCenterY + L.cabH * 0.12, 0);
    animGroup.add(sideTray);
    sideTrayGeo.dispose();
  }

  addSocket('interior_socket', binOffset, [0, -L.binH * 0.12, -L.binD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, (L.slotD + 0.036 * S) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(binOffset, {
    name: 'col_shredder_bin',
    type: 'box',
    parentNode: binOffset,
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