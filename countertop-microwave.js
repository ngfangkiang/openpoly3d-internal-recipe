// Asset: countertop_microwave | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'countertop_microwave',
  name: 'Countertop Microwave',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_door', 'rotary_turntable', 'customizable_colorway'],
  sceneTags: ['kitchen', 'microwave', 'appliance', 'interior', 'countertop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of rotating glass turntable inside cavity for bowls, mugs, or food pickups',
    top_stack: 'Flat upper casing surface for stacking mugs, cookbooks, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'brushed_steel', 'midnight_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.62,
      step: 0.02
    },
    hasFoodBowl: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Retro Microwave',
      values: { colorway: 'cream_retro', accentColor: '', widthSpan: 0.54, hasFoodBowl: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Steel',
      values: { colorway: 'brushed_steel', accentColor: '', widthSpan: 0.46, hasFoodBowl: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Midnight',
      values: { colorway: 'midnight_matte', accentColor: '', widthSpan: 0.62, hasFoodBowl: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late-Night Reheat',
      values: { colorway: 'midnight_matte', accentColor: '#00E5FF', widthSpan: 0.56, hasFoodBowl: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Stainless Pro',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', widthSpan: 0.58, hasFoodBowl: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_espresso_machine',
    'countertop_toaster_oven',
    'ceramic_ramen_bowl',
    'kitchen_island_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'brushed_steel', 'midnight_matte'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.46, 0.62, 0.54);
  const hasFoodBowl = options.hasFoodBowl !== undefined ? Boolean(options.hasFoodBowl) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasFoodBowl, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cream_retro: {
      shell: '#F2E7D3', trim: '#383D47', cavity: '#E5E8EC', metal: '#D4A24C',
      rubber: '#262A30', bowl: '#C93B4B', broth: '#E69A3A', glow: '#FF9E2C', led: '#38F2A6'
    },
    brushed_steel: {
      shell: '#B8C4D0', trim: '#2E343E', cavity: '#DCE2E8', metal: '#DCE4EC',
      rubber: '#22262C', bowl: '#2F6FD6', broth: '#E08C2E', glow: '#FFF0B8', led: '#00E5FF'
    },
    midnight_matte: {
      shell: '#323842', trim: '#1E2229', cavity: '#CFD6DE', metal: '#B8C4D0',
      rubber: '#171A1F', bowl: '#F4A261', broth: '#D97B29', glow: '#FF9E2C', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const ledHex = resolveHex(accentColor, pal.led);
  const lampHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = widthSpan * S;
  const bodyH = 0.31 * S;
  const bodyD = 0.39 * S;
  const footH = 0.020 * S;
  const controlW = 0.128 * S;
  const seamGap = 0.004 * S;
  const cavityW = bodyW - controlW - seamGap;
  const cavityCenterX = -bodyW * 0.5 + cavityW * 0.5;
  const controlCenterX = bodyW * 0.5 - controlW * 0.5;
  const wallThick = 0.028 * S;
  const cavityDepth = bodyD - 0.048 * S;
  const cavityFloorY = footH + wallThick;
  const bodyCenterY = footH + bodyH * 0.5;
  const doorW = cavityW - 0.008 * S;
  const doorH = bodyH - 0.016 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -bodyW * 0.5 + 0.012 * S;
  const doorHingeZ = bodyD * 0.5;
  const rTurntable = Math.min(cavityW - wallThick * 2, cavityDepth - 0.03 * S) * 0.42;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, controlW, seamGap, cavityW,
    cavityCenterX, controlCenterX, wallThick, cavityDepth, cavityFloorY,
    bodyCenterY, doorW, doorH, doorThick, doorHingeX, doorHingeZ, rTurntable
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matShell = makeMat('mat_mw_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.36, metalness: colorway === 'brushed_steel' ? 0.46 : 0.08,
    hdrMetalness: colorway === 'brushed_steel' ? 0.82 : 0.14,
    clearcoat: 0.30, clearcoatRoughness: 0.24, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_mw_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.06
  });
  const matCavity = makeMat('mat_mw_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.48, metalness: 0.04
  });
  const matMetal = makeMat('mat_mw_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_mw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_mw_glass', 'glass_clear', {
    color: '#1E2A36', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matPlateGlass = makeMat('mat_mw_plate_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.18, metalness: 0.10,
    transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
  });
  const matBowl = makeMat('mat_mw_bowl', 'cloth_accent', {
    color: pal.bowl, roughness: 0.32, metalness: 0.02
  });
  const matBroth = makeMat('mat_mw_broth', 'primary_surface', {
    color: pal.broth, roughness: 0.18, metalness: 0.04
  });
  const matLamp = makeMat('mat_mw_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.05,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : (openAmount > 0.05 ? 0.85 : 0.18),
    dayEmissive: lampHex, dayEmissiveIntensity: openAmount > 0.05 ? 0.85 : 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
  });
  const matLedDot = makeMat('mat_mw_led_dot', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
  });

  const matClockDecal = makeCanvasDecal('mat_mw_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253545';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:30', w * 0.5, h * 0.46, w - 24);
    ctx2d.fillStyle = '#9BC4D8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HIGH · 900W', w * 0.5, h * 0.82, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_mw_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 3, rows = 4;
    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'DEF', '0', '+30'];
    const padX = 16, padY = 14, gap = 10;
    const cellW = (w - padX * 2 - gap * (cols - 1)) / cols;
    const cellH = (h - padY * 2 - gap * (rows - 1)) / rows;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const bx = padX + c * (cellW + gap);
        const by = padY + r * (cellH + gap);
        ctx2d.fillStyle = idx === 11 ? '#2F6FD6' : (idx === 9 ? '#C96A2B' : '#3A4250');
        ctx2d.fillRect(bx, by, cellW, cellH);
        ctx2d.strokeStyle = '#606B7D';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(bx, by, cellW, cellH);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = idx >= 9 ? 'bold 18px sans-serif' : 'bold 26px sans-serif';
        ctx2d.fillText(labels[idx], bx + cellW * 0.5, by + cellH * 0.52, cellW - 8);
      }
    }
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, transparent: false });

  const matSpecDecal = makeCanvasDecal('mat_mw_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL MW-900', 18, 36, w - 36);
    ctx2d.font = '17px monospace';
    ctx2d.fillText('240V ~ 50Hz  900W', 18, 68, w - 36);
    ctx2d.fillText('2450MHz CLASS B', 18, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const lHex = rHex(applied.accentColor, p.led);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mw_shell) matByName.mat_mw_shell.color.set(p.shell);
    if (matByName.mat_mw_trim) matByName.mat_mw_trim.color.set(p.trim);
    if (matByName.mat_mw_cavity) matByName.mat_mw_cavity.color.set(p.cavity);
    if (matByName.mat_mw_metal) matByName.mat_mw_metal.color.set(p.metal);
    if (matByName.mat_mw_bowl) matByName.mat_mw_bowl.color.set(p.bowl);
    if (matByName.mat_mw_lamp) {
      matByName.mat_mw_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_mw_lamp, gHex, openAmount > 0.05 ? 0.85 : 0.18);
      setNightEmissive(matByName.mat_mw_lamp, gHex, 1.45);
    }
    if (matByName.mat_mw_led_dot) {
      matByName.mat_mw_led_dot.color.set(lHex);
      setDayEmissive(matByName.mat_mw_led_dot, lHex, 0.45);
      setNightEmissive(matByName.mat_mw_led_dot, lHex, 1.55);
    }
    if (matByName.mat_mw_clock_decal) {
      setDayEmissive(matByName.mat_mw_clock_decal, lHex, 0.42);
      setNightEmissive(matByName.mat_mw_clock_decal, lHex, 1.25);
    }
  });

  const cavityHousingGeo = makeRecessedPanel(
    L.cavityW, L.bodyH, L.bodyD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+z' }
  );
  const cavityHousing = markNamedPart(makeMesh('mw_cavity_housing', cavityHousingGeo, matShell));
  cavityHousing.position.set(L.cavityCenterX, L.bodyCenterY, 0);
  animGroup.add(cavityHousing);
  cavityHousingGeo.dispose();

  const controlHousingGeo = makeRoundedBox(L.controlW, L.bodyH, L.bodyD, 0.014 * S, 2, smooth);
  const controlHousing = markNamedPart(makeMesh('mw_control_housing', controlHousingGeo, matShell));
  controlHousing.position.set(L.controlCenterX, L.bodyCenterY, 0);
  animGroup.add(controlHousing);
  controlHousingGeo.dispose();

  const seamStripGeo = makeRoundedBox(L.seamGap + 0.010 * S, L.bodyH - 0.012 * S, L.bodyD - 0.012 * S, 0.003 * S, 1, 2.6);
  const seamStrip = makeMesh('mw_seam_divider', seamStripGeo, matTrim);
  seamStrip.position.set(-L.bodyW * 0.5 + L.cavityW + L.seamGap * 0.5, L.bodyCenterY, 0);
  animGroup.add(seamStrip);
  seamStripGeo.dispose();

  const innerFloorGeo = makeRoundedBox(L.cavityW - L.wallThick * 2.08, 0.008 * S, L.cavityDepth - 0.016 * S, 0.003 * S, 1, 2.4);
  const innerFloor = makeMesh('mw_cavity_liner_floor', innerFloorGeo, matCavity);
  innerFloor.position.set(L.cavityCenterX, L.cavityFloorY + 0.004 * S, 0.014 * S);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const micaGeo = makeRoundedBox(0.006 * S, 0.095 * S, 0.11 * S, 0.002 * S, 1, 2.6);
  const micaCover = makeMesh('mw_waveguide_cover', micaGeo, matCavity);
  micaCover.position.set(L.cavityCenterX + L.cavityW * 0.5 - L.wallThick - 0.004 * S, L.bodyCenterY + 0.01 * S, 0.01 * S);
  animGroup.add(micaCover);
  micaGeo.dispose();

  const lampHousingGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.5);
  const lampLens = markNamedPart(makeMesh('mw_interior_lamp', lampHousingGeo, matLamp, false));
  lampLens.position.set(L.cavityCenterX + L.cavityW * 0.22, L.footH + L.bodyH - L.wallThick - 0.006 * S, 0.02 * S);
  animGroup.add(lampLens);
  lampHousingGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.45], [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mw_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const topVentRecessGeo = makeRecessedPanel(L.cavityW * 0.62, 0.012 * S, 0.088 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' });
  const topVentBay = makeMesh('mw_top_vent_bay', topVentRecessGeo, matTrim);
  topVentBay.position.set(L.cavityCenterX - 0.01 * S, L.footH + L.bodyH + 0.001 * S, -L.bodyD * 0.22);
  animGroup.add(topVentBay);
  topVentRecessGeo.dispose();

  const topSlatGeo = makeRoundedBox(L.cavityW * 0.54, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`mw_top_vent_slat_${i + 1}`, topSlatGeo, matShell);
    slat.position.set(L.cavityCenterX - 0.01 * S, L.footH + L.bodyH + 0.003 * S, -L.bodyD * 0.22 + (i - 1.5) * 0.016 * S);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  const sideVentGeo = makeRecessedPanel(0.012 * S, 0.14 * S, 0.16 * S, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: '-x' });
  const sideVent = makeMesh('mw_side_vent_bay', sideVentGeo, matTrim);
  sideVent.position.set(-L.bodyW * 0.5 - 0.001 * S, L.bodyCenterY + 0.01 * S, -0.02 * S);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  const sideSlatGeo = makeRoundedBox(0.006 * S, 0.007 * S, 0.128 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`mw_side_vent_slat_${i + 1}`, sideSlatGeo, matShell);
    slat.position.set(-L.bodyW * 0.5 - 0.003 * S, L.bodyCenterY + 0.01 * S + (i - 2) * 0.022 * S, -0.02 * S);
    animGroup.add(slat);
  }
  sideSlatGeo.dispose();

  const fasciaGeo = makeRoundedBox(L.controlW - 0.018 * S, L.bodyH - 0.026 * S, 0.012 * S, 0.006 * S, 2, 2.5);
  const controlFascia = markNamedPart(makeMesh('mw_control_fascia', fasciaGeo, matTrim));
  controlFascia.position.set(L.controlCenterX, L.bodyCenterY, L.bodyD * 0.5 + 0.003 * S);
  animGroup.add(controlFascia);
  fasciaGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.controlW - 0.032 * S, 0.056 * S, 0.012 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('mw_clock_bezel', screenBezelGeo, matMetal));
  screenBezel.position.set(L.controlCenterX, L.bodyCenterY + L.bodyH * 0.31, L.bodyD * 0.5 + 0.009 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('mw_clock_display', controlFascia, matClockDecal, [L.controlW - 0.048 * S, 0.040 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.31],
    surfaceOffset: 0.010 * S,
    parent: animGroup
  });

  mountSurfaceDecal('mw_keypad_grid', controlFascia, matKeypadDecal, [L.controlW - 0.034 * S, 0.098 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.02],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledDot = makeMesh('mw_status_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLedDot, false);
  ledDot.position.set(L.controlCenterX + L.controlW * 0.28, L.bodyCenterY + L.bodyH * 0.20, L.bodyD * 0.5 + 0.011 * S);
  animGroup.add(ledDot);

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [
    L.controlCenterX, L.bodyCenterY - L.bodyH * 0.23, L.bodyD * 0.5 + 0.009 * S
  ], {
    role: 'timer_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const dialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.025 * S, 0.005 * S], [0.021 * S, 0.019 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const dialMesh = makeMesh('mw_timer_dial', dialGeo, matMetal);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialTick = makeMesh('mw_dial_tick', makeRoundedBox(0.004 * S, 0.012 * S, 0.004 * S, 0.001 * S, 1, 2.4), matTrim);
  dialTick.position.set(0, 0.010 * S, 0.022 * S);
  dialPivot.add(dialTick);

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.controlW - 0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.5));
  const releaseBtn = markNamedPart(makeMesh('mw_release_button', releaseBtnGeo, matMetal));
  releaseBtn.position.set(L.controlCenterX, L.bodyCenterY - L.bodyH * 0.39, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [
    L.cavityCenterX, L.cavityFloorY + 0.014 * S, 0.014 * S
  ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const rollerRing = makeMesh('mw_roller_ring', new THREE.TorusGeometry(L.rTurntable * 0.56, 0.0045 * S, 6, 16), matTrim);
  rollerRing.rotation.x = Math.PI * 0.5;
  rollerRing.position.set(0, -0.006 * S, 0);
  turntablePivot.add(rollerRing);

  const plateGeo = makeLatheProfile([
    [0, 0], [L.rTurntable * 0.88, 0], [L.rTurntable, 0.008 * S], [L.rTurntable, 0.014 * S],
    [L.rTurntable * 0.88, 0.009 * S], [0, 0.009 * S]
  ], 24);
  const plateMesh = markNamedPart(makeMesh('mw_glass_turntable', plateGeo, matPlateGlass, false));
  turntablePivot.add(plateMesh);
  plateGeo.dispose();

  if (hasFoodBowl) {
    const rBowl = L.rTurntable * 0.56;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.52, 0], [rBowl * 0.56, 0.010 * S], [rBowl * 0.92, 0.042 * S],
      [rBowl, 0.072 * S], [rBowl * 0.90, 0.074 * S], [rBowl * 0.80, 0.044 * S],
      [rBowl * 0.48, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const bowlMesh = markNamedPart(makeMesh('mw_food_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, 0.008 * S, 0);
    turntablePivot.add(bowlMesh);
    bowlGeo.dispose();

    const brothGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.84, 0], [rBowl * 0.84, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const brothMesh = makeMesh('mw_bowl_broth', brothGeo, matBroth);
    brothMesh.position.set(0, 0.050 * S, 0);
    turntablePivot.add(brothMesh);
    brothGeo.dispose();
  }

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.doorHingeX, L.bodyCenterY, L.doorHingeZ
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const hw = L.doorW * 0.5;
  const hh = L.doorH * 0.5;
  const winW = L.doorW * 0.68;
  const winH = L.doorH * 0.62;
  const whw = winW * 0.5;
  const whh = winH * 0.5;
  const doorOuterPts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const doorHolePts = [[-whw, -whh], [-whw, whh], [whw, whh], [whw, -whh]];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorOuterPts, L.doorThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, holes: [doorHolePts]
  }));
  const doorFrame = markNamedPart(makeMesh('mw_door_frame', doorFrameGeo, matShell));
  doorFrame.position.set(hw, 0, L.doorThick * 0.5);
  doorOff.add(doorFrame);
  doorFrameGeo.dispose();

  const winTrimOuter = [[-whw - 0.010 * S, -whh - 0.010 * S], [whw + 0.010 * S, -whh - 0.010 * S], [whw + 0.010 * S, whh + 0.010 * S], [-whw - 0.010 * S, whh + 0.010 * S]];
  const winTrimHole = [[-whw + 0.003 * S, -whh + 0.003 * S], [-whw + 0.003 * S, whh - 0.003 * S], [whw - 0.003 * S, whh - 0.003 * S], [whw - 0.003 * S, -whh + 0.003 * S]];
  const winTrimGeo = makeBeveledExtrude(winTrimOuter, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1, holes: [winTrimHole]
  });
  const winTrim = makeMesh('mw_door_window_bezel', winTrimGeo, matTrim);
  winTrim.position.set(hw, 0, L.doorThick + 0.001 * S);
  doorOff.add(winTrim);
  winTrimGeo.dispose();

  const glassGeo = makeRoundedBox(winW + 0.004 * S, winH + 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const doorGlass = markNamedPart(makeMesh('mw_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(hw, 0, L.doorThick * 0.5);
  doorOff.add(doorGlass);
  glassGeo.dispose();

  const handleX = L.doorW - 0.028 * S;
  const handleSpan = L.doorH * 0.60;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, handleSpan, 0.016 * S, 0.007 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('mw_door_handle', handleBarGeo, matMetal));
  handleBar.position.set(handleX, 0, L.doorThick + 0.032 * S);
  doorOff.add(handleBar);
  handleBarGeo.dispose();

  const standoffGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.030 * S, 0.004 * S, 1, 2.5);
  const latchGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.020 * S, 0.003 * S, 1, 2.5);
  for (const sy of [-1, 1]) {
    const standoff = makeMesh(`mw_handle_post_${sy > 0 ? 't' : 'b'}`, standoffGeo, matMetal);
    standoff.position.set(handleX, sy * (handleSpan * 0.38), L.doorThick + 0.016 * S);
    doorOff.add(standoff);

    const latch = makeMesh(`mw_door_latch_${sy > 0 ? 't' : 'b'}`, latchGeo, matTrim);
    latch.position.set(L.doorW - 0.016 * S, sy * (L.doorH * 0.28), -0.006 * S);
    doorOff.add(latch);
  }
  standoffGeo.dispose(); latchGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const sy of [-1, 1]) {
    const knuckle = makeMesh(`mw_hinge_knuckle_${sy > 0 ? 't' : 'b'}`, knuckleGeo, matMetal);
    knuckle.position.set(L.doorHingeX, L.bodyCenterY + sy * (L.doorH * 0.36) - 0.012 * S, L.doorHingeZ + 0.002 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rearBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.72, 0.024 * S, 0.010 * S, 2, 2.5));
  const rearBump = markNamedPart(makeMesh('mw_rear_housing_bump', rearBumpGeo, matShell));
  rearBump.position.set(-0.02 * S, L.bodyCenterY, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearBump);
  rearBumpGeo.dispose();

  const rearFanRing = makeMesh('mw_rear_fan_ring', new THREE.TorusGeometry(0.056 * S, 0.007 * S, 8, 18), matTrim);
  rearFanRing.position.set(L.controlCenterX - 0.04 * S, L.bodyCenterY + 0.01 * S, -L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(rearFanRing);

  const rearFanBarGeo = makeRoundedBox(0.098 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const bar = makeMesh(`mw_rear_fan_slat_${i + 1}`, rearFanBarGeo, matTrim);
    bar.position.set(L.controlCenterX - 0.04 * S, L.bodyCenterY + 0.01 * S + (i - 1.5) * 0.022 * S, -L.bodyD * 0.5 - 0.018 * S);
    animGroup.add(bar);
  }
  rearFanBarGeo.dispose();

  mountSurfaceDecal('mw_rear_spec_plate', rearBump, matSpecDecal, [0.11 * S, 0.055 * S], {
    face: '-z',
    offsetUV: [-0.07 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordBushingGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const cordBushing = makeMesh('mw_cord_bushing', cordBushingGeo, matRubber);
  cordBushing.rotation.x = -Math.PI * 0.5;
  cordBushing.position.set(L.controlCenterX, L.footH + 0.042 * S, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(cordBushing);
  cordBushingGeo.dispose();

  const cordPts = [
    [L.controlCenterX, L.footH + 0.042 * S, -L.bodyD * 0.5 - 0.010 * S],
    [L.controlCenterX + 0.01 * S, L.footH + 0.028 * S, -L.bodyD * 0.5 - 0.045 * S],
    [L.controlCenterX - 0.03 * S, L.footH * 0.65, -L.bodyD * 0.5 - 0.068 * S],
    [L.controlCenterX - 0.11 * S, L.footH * 0.55, -L.bodyD * 0.5 - 0.052 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 14, 8);
  const powerCord = makeMesh('mw_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  const plugGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  const powerPlug = makeMesh('mw_power_plug', plugGeo, matRubber);
  powerPlug.position.set(L.controlCenterX - 0.125 * S, L.footH * 0.55 + 0.003 * S, -L.bodyD * 0.5 - 0.048 * S);
  powerPlug.rotation.y = 0.35;
  animGroup.add(powerPlug);
  plugGeo.dispose();

  addSocket('interior_socket', turntablePivot, [0, 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH, 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_microwave_body',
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