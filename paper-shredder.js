// Asset: paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (pull-out waste bin prismatic_slide + top safety flap rigid_pivot)

export const meta = {
  id: 'paper_shredder',
  name: 'Paper Shredder',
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
  sceneTags: ['office', 'shredder', 'appliance', 'tech', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out waste bin for shredded paper or small office pickups',
    top_stack: 'Top cutter head deck for stacking folders or small desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'obsidian_pro', 'retro_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasAutoFeedTray: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Cross-Cut Shredder',
      values: { colorway: 'studio_matte', accentColor: '', widthSpan: 0.38, hasAutoFeedTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Desk',
      values: { colorway: 'obsidian_pro', accentColor: '', widthSpan: 0.32, hasAutoFeedTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Duty Office Pro',
      values: { colorway: 'obsidian_pro', accentColor: '', widthSpan: 0.48, hasAutoFeedTray: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Overtime Standby Mode',
      values: { colorway: 'studio_matte', accentColor: '#00E5FF', widthSpan: 0.40, hasAutoFeedTray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Sage Manual Feed',
      values: { colorway: 'retro_sage', accentColor: '#3FB950', widthSpan: 0.42, hasAutoFeedTray: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_desk_organizer',
    'office_laser_printer',
    'ergonomic_mesh_chair',
    'desktop_monitor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeSmoothBlob, makeSubdividedSheet, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'obsidian_pro', 'retro_sage'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.32, 0.48, 0.38);
  const hasAutoFeedTray = options.hasAutoFeedTray !== undefined ? Boolean(options.hasAutoFeedTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasAutoFeedTray, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_matte: { body: '#E4E8EE', head: '#343A44', metal: '#BCC6D2', rubber: '#242830', paper: '#F7F5EE', led: '#00E5FF', warn: '#FF9E2C' },
    obsidian_pro: { body: '#323842', head: '#22262E', metal: '#C2CCD6', rubber: '#1B1E24', paper: '#F4F2EA', led: '#FF9E2C', warn: '#FF3B6B' },
    retro_sage:   { body: '#638071', head: '#ECE5D6', metal: '#D4A24C', rubber: '#2A2F36', paper: '#FFF8EB', led: '#3FB950', warn: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const ledHex = resolveHex(accentColor, pal.led);

  const rCaster = 0.020 * S;
  const casterH = rCaster * 2 + 0.008 * S;
  const plinthH = 0.026 * S;
  const bodyW = widthSpan * S;
  const bodyD = 0.28 * S;
  const cabH = 0.39 * S;
  const wallT = 0.024 * S;
  const headH = 0.115 * S;
  const cabCenterY = casterH + plinthH + cabH * 0.5 - 0.004 * S;
  const headBaseY = casterH + plinthH + cabH - 0.006 * S;
  const headTopY = headBaseY + headH;
  const binW = bodyW - wallT * 2 - 0.014 * S;
  const binH = cabH - wallT * 2 - 0.014 * S;
  const binD = bodyD - wallT * 1.45;
  const binStroke = binD * 0.72;
  const throatW = bodyW * 0.72;
  const throatD = 0.068 * S;
  const throatZ = 0.014 * S;
  const lidHingeZ = throatZ - throatD * 0.5;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rCaster, casterH, plinthH, bodyW, bodyD, cabH, wallT, headH,
    cabCenterY, headBaseY, headTopY, binW, binH, binD, binStroke,
    throatW, throatD, throatZ, lidHingeZ, smooth
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines'
  });
  const matHead = makeMat('mat_shredder_head', 'secondary_trim', {
    color: pal.head, roughness: 0.56, metalness: 0.08
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBlade = makeMat('mat_shredder_blade', 'metal_hardware', {
    color: '#9BA6B2', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_shredder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_shredder_window', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLedPower = makeMat('mat_shredder_led_power', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedWarn = makeMat('mat_shredder_led_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.05,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_head) matByName.mat_shredder_head.color.set(p.head);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_rubber) matByName.mat_shredder_rubber.color.set(p.rubber);
    if (matByName.mat_shredder_paper) matByName.mat_shredder_paper.color.set(p.paper);
    if (matByName.mat_shredder_led_power) {
      matByName.mat_shredder_led_power.color.set(gHex);
      setDayEmissive(matByName.mat_shredder_led_power, gHex, 0.28);
      setNightEmissive(matByName.mat_shredder_led_power, gHex, 1.55);
    }
    if (matByName.mat_shredder_led_warn) {
      matByName.mat_shredder_led_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_shredder_led_warn, p.warn, 0.14);
      setNightEmissive(matByName.mat_shredder_led_warn, p.warn, 1.25);
    }
  });

  // 1. Base Plinth & 4 Corner Casters
  const plinthMesh = markNamedPart(makeMesh(
    'shredder_plinth',
    makeRoundedBox(L.bodyW - 0.012 * S, L.plinthH, L.bodyD - 0.012 * S, 0.008 * S, 2, L.smooth),
    matHead
  ));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const wheelGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rCaster * 0.85, -0.011 * S], [L.rCaster, -0.007 * S],
    [L.rCaster, 0.007 * S], [L.rCaster * 0.85, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const forkGeo = makeRoundedBox(0.028 * S, L.casterH * 0.72, 0.032 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.048 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.046 * S);
      const wheel = makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`shredder_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.rCaster + L.casterH * 0.42, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Main Hollow Cabinet Shell (Open +Z Cavity for Pull-Out Waste Bin)
  const cabGeo = makeRecessedPanel(
    L.bodyW, L.cabH, L.bodyD, L.wallT, L.bodyD - L.wallT * 1.15, 0.014 * S, { upAxis: '+z' }
  );
  const cabMesh = markNamedPart(makeMesh('shredder_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side recessed grip/accent trim panels (+X / -X)
  const sideRecessGeoL = makeRecessedPanel(0.016 * S, L.cabH * 0.68, L.bodyD * 0.56, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
  const sideRecessGeoR = makeRecessedPanel(0.016 * S, L.cabH * 0.68, L.bodyD * 0.56, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' });
  const sidePanelL = makeMesh('shredder_side_panel_l', sideRecessGeoL, matBody);
  sidePanelL.position.set(L.bodyW * 0.5 + 0.004 * S, L.cabCenterY, 0);
  const sidePanelR = makeMesh('shredder_side_panel_r', sideRecessGeoR, matBody);
  sidePanelR.position.set(-L.bodyW * 0.5 - 0.004 * S, L.cabCenterY, 0);
  animGroup.add(sidePanelL, sidePanelR);
  sideRecessGeoL.dispose();
  sideRecessGeoR.dispose();

  // Rear cooling louvers, power inlet, rocker switch & molded power cord (-Z detail)
  const rearVentBay = markNamedPart(makeMesh(
    'shredder_rear_vent_bay',
    makeRecessedPanel(L.bodyW * 0.62, L.cabH * 0.34, 0.020 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
    matHead
  ));
  rearVentBay.position.set(0, L.cabCenterY + L.cabH * 0.20, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearVentBay);

  const slatGeo = makeRoundedBox(L.bodyW * 0.52, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const sy = L.cabCenterY + L.cabH * 0.20 + (1.5 - i) * 0.024 * S;
    const slat = makeMesh(`shredder_rear_slat_${i + 1}`, slatGeo, matBody);
    slat.position.set(0, sy, -L.bodyD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const powerBox = makeMesh('shredder_power_inlet', makeRoundedBox(0.068 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6), matHead);
  powerBox.position.set(-L.bodyW * 0.20, L.casterH + L.plinthH + 0.072 * S, -L.bodyD * 0.5 - 0.005 * S);
  const rockerSwitch = makeMesh('shredder_power_switch', makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLedWarn);
  rockerSwitch.position.set(-L.bodyW * 0.20 + 0.016 * S, L.casterH + L.plinthH + 0.072 * S, -L.bodyD * 0.5 - 0.014 * S);
  rockerSwitch.rotation.x = 0.18;
  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.20 - 0.016 * S, L.casterH + L.plinthH + 0.072 * S, -L.bodyD * 0.5 - 0.004 * S],
    [-L.bodyW * 0.20 - 0.016 * S, L.casterH + L.plinthH + 0.062 * S, -L.bodyD * 0.5 - 0.042 * S],
    [-L.bodyW * 0.14, L.casterH + 0.022 * S, -L.bodyD * 0.5 - 0.056 * S],
    [-L.bodyW * 0.06, 0.010 * S, -L.bodyD * 0.5 - 0.024 * S]
  ], 0.007 * S, 12, 8);
  const cordMesh = makeMesh('shredder_power_cord', cordGeo, matRubber);
  animGroup.add(powerBox, rockerSwitch, cordMesh);
  cordGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_shredder_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E4E8EE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CROSS-CUT P4', 18, 36, w - 36);
    ctx2d.font = '14px monospace';
    ctx2d.fillStyle = '#BCC6D2';
    ctx2d.fillText('220-240V ~ 50Hz', 18, 62, w - 36);
    ctx2d.fillText('MAX 12 SHEETS', 18, 84, w - 36);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('shredder_rear_spec_plate', cabMesh, matRearSpecDecal, [0.13 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, -L.cabH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Pull-Out Waste Bin Assembly (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.cabCenterY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binTubGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.014 * S, L.binH * 0.86, 0.006 * S, { upAxis: '+y' });
  const binTub = markNamedPart(makeMesh('shredder_bin_tub', binTubGeo, matHead));
  binTub.position.set(0, 0, -L.binD * 0.5 - 0.004 * S);
  drawerOff.add(binTub);
  binTubGeo.dispose();

  // 4-part framed front faceplate with genuine see-through window opening
  const fpW = L.binW + 0.014 * S;
  const fpH = L.binH + 0.010 * S;
  const fpD = 0.022 * S;
  const winW = L.binW * 0.36;
  const winH = L.binH * 0.56;
  const stileW = (fpW - winW) * 0.5;
  const railH = (fpH - winH) * 0.5;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, fpH, fpD, 0.007 * S, 2, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.008 * S, railH, fpD - 0.004 * S, 0.006 * S, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const stile = makeMesh(`shredder_bin_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matBody);
    stile.position.set(sgn * (winW * 0.5 + stileW * 0.5), 0, 0.007 * S);
    const rail = makeMesh(`shredder_bin_rail_${sgn > 0 ? 'top' : 'bot'}`, railGeo, matBody);
    rail.position.set(0, sgn * (winH * 0.5 + railH * 0.5), 0.006 * S);
    drawerOff.add(stile, rail);
  }
  stileGeo.dispose();
  railGeo.dispose();

  const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    winW + 0.020 * S, winH + 0.020 * S, 0.012 * S, 0.009 * S, 0.006 * S, 0.003 * S, { upAxis: '+z', omitBack: true }
  ));
  const winFrame = makeMesh('shredder_window_bezel', winFrameGeo, matMetal);
  winFrame.position.set(0, 0, 0.015 * S);
  const winGlass = markNamedPart(makeMesh(
    'shredder_window_glass',
    makeRoundedBox(winW + 0.004 * S, winH + 0.004 * S, 0.005 * S, 0.002 * S, 1, 2.4),
    matGlass, false
  ));
  winGlass.position.set(0, 0, 0.009 * S);
  drawerOff.add(winFrame, winGlass);
  winFrameGeo.dispose();

  // Pull handle bar + standoffs
  const handleY = fpH * 0.5 - railH * 0.48;
  const handleBar = markNamedPart(makeMesh(
    'shredder_bin_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(winW * 0.92, 0.016 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
    matMetal
  ));
  handleBar.position.set(0, handleY, 0.030 * S);
  drawerOff.add(handleBar);
  const postGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const post = makeMesh(`shredder_bin_handle_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matMetal);
    post.position.set(sgn * (winW * 0.36), handleY, 0.018 * S);
    drawerOff.add(post);
  }
  postGeo.dispose();

  // Shredded paper mound + crinkled strips inside waste bin
  const moundGeo = makeSmoothBlob(L.binW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.74, seed: 19
  });
  const paperMound = markNamedPart(makeMesh('shredder_paper_mound', moundGeo, matPaper));
  paperMound.position.set(0, -L.binH * 0.14, -L.binD * 0.48);
  drawerOff.add(paperMound);
  moundGeo.dispose();

  const stripGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.058 * S, 0.001 * S, 1, 2.4);
  const stripCount = hasAutoFeedTray ? 8 : 5;
  for (let i = 0; i < stripCount; i++) {
    const strip = makeMesh(`shredder_paper_strip_${i + 1}`, stripGeo, matPaper);
    strip.position.set(
      (rand() - 0.5) * (L.binW * 0.56),
      -L.binH * 0.02 + rand() * 0.04 * S,
      -L.binD * 0.24 - rand() * (L.binD * 0.46)
    );
    strip.rotation.set((rand() - 0.5) * 0.55, rand() * Math.PI, (rand() - 0.5) * 0.45);
    drawerOff.add(strip);
  }
  stripGeo.dispose();

  // 4. Sculpted Top Cutter Head + Recessed Feed Throat & Steel Cutter Blades
  const headMesh = markNamedPart(makeMesh(
    'shredder_cutter_head',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.headH, L.bodyD + 0.010 * S, 0.020 * S, 2, L.smooth)),
    matHead
  ));
  headMesh.position.set(0, L.headBaseY + L.headH * 0.5, 0);
  animGroup.add(headMesh);

  // Decorative metallic collar seam between cabinet and head
  const seamCollar = makeMesh(
    'shredder_head_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.012 * S, L.bodyD + 0.016 * S, 0.005 * S, 1, 2.5)),
    matMetal
  );
  seamCollar.position.set(0, L.headBaseY + 0.006 * S, 0);
  animGroup.add(seamCollar);

  const throatBay = markNamedPart(makeMesh(
    'shredder_feed_throat',
    makeRecessedPanel(L.throatW, 0.036 * S, L.throatD, 0.014 * S, 0.028 * S, 0.005 * S, { upAxis: '+y' }),
    matRubber
  ));
  throatBay.position.set(0, L.headTopY - 0.012 * S, L.throatZ);
  animGroup.add(throatBay);

  // Twin rotary cutter shafts with steel cog teeth visible inside the throat
  const rGear = 0.012 * S;
  const cogGeo = makeBeveledExtrude(makeCogPoints(7, rGear, rGear * 0.62, 0.44), 0.010 * S, 0.0015 * S, {
    axis: 'x', bevelSegments: 1
  });
  const shaftGeo = makeLatheProfile([
    [0, -L.throatW * 0.42], [0.006 * S, -L.throatW * 0.42],
    [0.006 * S, L.throatW * 0.42], [0, L.throatW * 0.42]
  ], 8);
  for (const [sIdx, sz] of [[1, -0.011 * S], [2, 0.011 * S]]) {
    const shaft = makeMesh(`shredder_cutter_shaft_${sIdx}`, shaftGeo, matBlade);
    shaft.rotation.z = Math.PI * 0.5;
    shaft.position.set(0, L.headTopY - 0.014 * S, L.throatZ + sz);
    animGroup.add(shaft);
    for (let c = 0; c < 5; c++) {
      const gx = (-2 + c) * (L.throatW * 0.16);
      const cog = makeMesh(`shredder_cutter_cog_${sIdx}_${c + 1}`, cogGeo, matBlade);
      cog.position.set(gx, L.headTopY - 0.014 * S, L.throatZ + sz);
      cog.rotation.x = c * 0.45 + sIdx * 0.3;
      animGroup.add(cog);
    }
  }
  cogGeo.dispose();
  shaftGeo.dispose();

  // 5. Hinged Safety Feed Flap (lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.headTopY + 0.006 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_flap_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const flapMesh = markNamedPart(makeMesh(
    'shredder_safety_flap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.throatW - 0.012 * S, 0.010 * S, L.throatD - 0.006 * S, 0.004 * S, 2, 2.5)),
    matGlass, false
  ));
  flapMesh.position.set(0, 0.004 * S, L.throatD * 0.5);
  const flapTab = makeMesh(
    'shredder_flap_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.throatW * 0.34, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
    matMetal
  );
  flapTab.position.set(0, 0.006 * S, L.throatD - 0.004 * S);
  lidOffset.add(flapMesh, flapTab);

  // 6. Front Control Console, Tactile Buttons, Status LEDs & UI Decal
  const consoleMesh = markNamedPart(makeMesh(
    'shredder_control_console',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.74, 0.024 * S, 0.056 * S, 0.007 * S, 2, 2.5)),
    matBody
  ));
  consoleMesh.position.set(0, L.headTopY - 0.004 * S, L.bodyD * 0.5 - 0.036 * S);
  consoleMesh.rotation.x = 0.22;
  animGroup.add(consoleMesh);

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const [bIdx, bx, bMat] of [[1, -0.056 * S, matMetal], [2, -0.022 * S, matRubber], [3, 0.012 * S, matMetal]]) {
    const btn = makeMesh(`shredder_btn_${bIdx}`, btnGeo, bMat);
    btn.position.set(bx, L.headTopY + 0.008 * S, L.bodyD * 0.5 - 0.036 * S);
    btn.rotation.x = 0.22;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rLed = 0.0075 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledPower = markNamedPart(makeMesh('shredder_led_power', ledGeo, matLedPower, false));
  ledPower.position.set(0.052 * S, L.headTopY + 0.008 * S, L.bodyD * 0.5 - 0.034 * S);
  const ledWarn = makeMesh('shredder_led_warn', ledGeo, matLedWarn, false);
  ledWarn.position.set(0.076 * S, L.headTopY + 0.008 * S, L.bodyD * 0.5 - 0.034 * S);
  animGroup.add(ledPower, ledWarn);
  ledGeo.dispose();

  const matFrontUiDecal = makeCanvasDecal('mat_shredder_front_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(10, 10, 8, h - 20);
    ctx2d.fillStyle = '#EEF2F7';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MICRO-CUT PRO', 28, 34, w - 42);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('AUTO  |  OFF  |  REV', 28, 56, w - 42);
  }, { width: 256, height: 72, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('shredder_front_badge', headMesh, matFrontUiDecal, [L.bodyW * 0.52, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Structure Knob: Rear Auto-Feed Hopper Tray & Mid-Feed Document Stack
  if (hasAutoFeedTray) {
    const trayZ = -L.bodyD * 0.5 + 0.034 * S;
    const trayH = 0.16 * S;
    const trayBack = markNamedPart(makeMesh(
      'shredder_autofeed_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(L.throatW + 0.024 * S, trayH, 0.016 * S, 0.006 * S, 2, L.smooth)),
      matBody
    ));
    trayBack.position.set(0, L.headTopY + trayH * 0.44, trayZ - 0.022 * S);
    trayBack.rotation.x = -0.34;
    animGroup.add(trayBack);

    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, trayH * 0.72, 0.036 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const guide = makeMesh(`shredder_tray_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matMetal);
      guide.position.set(sgn * (L.throatW * 0.48), L.headTopY + trayH * 0.36, trayZ - 0.006 * S);
      guide.rotation.x = -0.34;
      animGroup.add(guide);
    }
    guideGeo.dispose();

    const matDocDecal = makeCanvasDecal('mat_shredder_doc_lines', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F5EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(24, 22, w - 48, 16);
      ctx2d.fillStyle = '#525964';
      for (let row = 0; row < 6; row++) {
        ctx2d.fillRect(24, 56 + row * 24, w - 48 - (row % 2) * 34, 8);
      }
    }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0 });

    const sheetGeo = makeSubdividedSheet(L.throatW * 0.76, 0.15 * S, 0.003 * S, {
      segX: 6, segY: 8, curveZ: -0.016 * S, centered: false
    });
    for (let s = 0; s < 2; s++) {
      const sheet = makeMesh(`shredder_feed_sheet_${s + 1}`, sheetGeo, s === 0 ? matDocDecal : matPaper);
      sheet.position.set(s * 0.006 * S, L.headTopY - 0.004 * S, L.throatZ - 0.008 * S - s * 0.008 * S);
      sheet.rotation.set(-0.28 - s * 0.05, (s - 0.5) * 0.04, 0);
      animGroup.add(sheet);
    }
    sheetGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', drawerOff, [0, -L.binH * 0.06, -L.binD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY, -L.bodyD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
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