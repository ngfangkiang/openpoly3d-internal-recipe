// Asset: kitchen_stove_hood | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized kitchen range hood with 3 canopy silhouettes, hinged steam visor,
// prismatic pull-out grease filter tray, 512px digital control panel, and under-hood LED task lights.

export const meta = {
  id: 'kitchen_stove_hood',
  name: 'Kitchen Stove Hood',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kitchen_appliance', 'openable_visor', 'prismatic_filter_tray', 'task_lighting', 'customizable_colorway'],
  sceneTags: ['kitchen', 'stove_hood', 'range_hood', 'appliance', 'interior', 'extractor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting cleat anchor facing -Z into kitchen wall',
    pipe_port: 'Top circular 150mm exhaust flue duct connection facing +Y',
    slot_1: 'Front brass utensil rail anchor for hanging spatulas or ladles',
    interior_socket: 'Under-hood steam extraction zone for rising steam VFX or cookware alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_graphite', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hoodStyle: {
      type: 'select',
      group: 'structure',
      default: 'pyramid_classic',
      options: ['pyramid_classic', 'curved_glass', 'pro_box']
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brushed Steel Pyramid',
      values: { colorway: 'brushed_steel', accentColor: '', hoodWidth: 0.90, hoodStyle: 'pyramid_classic', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Enamel Box',
      values: { colorway: 'vintage_cream', accentColor: '', hoodWidth: 0.65, hoodStyle: 'pro_box', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Graphite Curved Glass',
      values: { colorway: 'matte_graphite', accentColor: '', hoodWidth: 1.15, hoodStyle: 'curved_glass', openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Chef Task Light',
      values: { colorway: 'matte_graphite', accentColor: '#FF9E2C', hoodWidth: 0.90, hoodStyle: 'curved_glass', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bistro Pro Canopy',
      values: { colorway: 'vintage_cream', accentColor: '#00E5FF', hoodWidth: 1.05, hoodStyle: 'pro_box', openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gas_cooking_range',
    'kitchen_island_counter',
    'wall_spice_rack',
    'stainless_refrigerator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_graphite', 'vintage_cream'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 0.65, 1.15, 0.90);
  const hoodStyle = pick(options.hoodStyle, ['pyramid_classic', 'curved_glass', 'pro_box'], 'pyramid_classic');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoodWidth, hoodStyle, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:  { body: '#B8C4D0', dark: '#353C46', hardware: '#D4A24C', filter: '#94A1AE', glass: '#8FD3F4', glow: '#FFCB77', ui: '#00E5FF' },
    matte_graphite: { body: '#3E4550', dark: '#232830', hardware: '#D98A4E', filter: '#6B7480', glass: '#7AB8D6', glow: '#FFAE42', ui: '#00E5FF' },
    vintage_cream:  { body: '#EFE6D5', dark: '#484F5A', hardware: '#D4A24C', filter: '#9AA4B0', glass: '#A2DDF5', glow: '#FF9E2C', ui: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const uiHex = resolveHex(accentColor, pal.ui);

  const hoodW = hoodWidth * S;
  const hoodD = 0.50 * S;
  const plinthH = 0.11 * S;
  const pyramidH = (hoodStyle === 'pro_box' ? 0.22 : (hoodStyle === 'curved_glass' ? 0.16 : 0.24)) * S;
  const chimneyW = Math.min(hoodW * 0.44, 0.34 * S);
  const chimneyD = 0.24 * S;
  const chimneyLowerH = 0.34 * S;
  const chimneyUpperH = 0.30 * S;
  const chimneyZ = -hoodD * 0.5 + chimneyD * 0.5 + 0.014 * S;
  const canopyTopY = plinthH + pyramidH;
  const totalH = canopyTopY + chimneyLowerH + chimneyUpperH;
  const trayStroke = 0.14 * S;
  const rDuct = 0.075 * S;
  const rKnob = 0.016 * S;
  const rRail = 0.008 * S;
  const rBolt = 0.007 * S;

  const L = strictLayout({
    S, hoodW, hoodD, plinthH, pyramidH,
    chimneyW, chimneyD, chimneyLowerH, chimneyUpperH, chimneyZ,
    canopyTopY, totalH, trayStroke, rDuct, rKnob, rRail, rBolt
  });

  const bodyRough = colorway === 'brushed_steel' ? 0.28 : (colorway === 'vintage_cream' ? 0.44 : 0.64);
  const bodyMetal = colorway === 'brushed_steel' ? 0.56 : (colorway === 'vintage_cream' ? 0.06 : 0.22);
  const bodyHdrMetal = colorway === 'brushed_steel' ? 0.90 : (colorway === 'vintage_cream' ? 0.12 : 0.42);

  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal, hdrMetalness: bodyHdrMetal,
    microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_hood_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_hood_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFilter = makeMat('mat_hood_filter', 'metal_hardware', {
    color: pal.filter, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hood_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matControlDecal = makeCanvasDecal('mat_hood_control_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141921';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334050';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = uiHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FAN 02', 24, h * 0.48, 170);

    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? uiHex : '#2E3845';
      const bh = 20 + i * 12;
      ctx2d.fillRect(216 + i * 24, h * 0.72 - bh, 16, bh);
    }

    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('18:30', w - 24, h * 0.48, 140);
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: uiHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: uiHex, dayEmissiveIntensity: 0.24,
    nightEmissive: uiHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    const uHex = rHex(applied.accentColor, p.ui);
    const bR = applied.colorway === 'brushed_steel' ? 0.28 : (applied.colorway === 'vintage_cream' ? 0.44 : 0.64);
    const bM = applied.colorway === 'brushed_steel' ? 0.56 : (applied.colorway === 'vintage_cream' ? 0.06 : 0.22);
    const bHM = applied.colorway === 'brushed_steel' ? 0.90 : (applied.colorway === 'vintage_cream' ? 0.12 : 0.42);
    if (matByName.mat_hood_body) {
      matByName.mat_hood_body.color.set(p.body);
      setBasePbr(matByName.mat_hood_body, { roughness: bR, metalness: bM, hdrMetalness: bHM });
    }
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_hardware) matByName.mat_hood_hardware.color.set(p.hardware);
    if (matByName.mat_hood_filter) matByName.mat_hood_filter.color.set(p.filter);
    if (matByName.mat_hood_glass) matByName.mat_hood_glass.color.set(p.glass);
    if (matByName.mat_hood_led) {
      matByName.mat_hood_led.color.set(gHex);
      setDayEmissive(matByName.mat_hood_led, gHex, 0.22);
      setNightEmissive(matByName.mat_hood_led, gHex, 1.50);
    }
    if (matByName.mat_hood_control_ui) {
      setDayEmissive(matByName.mat_hood_control_ui, uHex, 0.24);
      setNightEmissive(matByName.mat_hood_control_ui, uHex, 0.95);
    }
  });

  // ---- 1. Primary Lower Canopy Plinth (True Downward-Opening Hollow Suction Plenum) ----
  const smoothK = roleProfile.smoothness || 2.45;
  const canopyBaseGeo = makeRecessedPanel(
    L.hoodW, L.plinthH, L.hoodD, 0.044 * S, L.plinthH * 0.62, 0.014 * S, { upAxis: '-y' }
  );
  const canopyBase = markNamedPart(makeMesh('hood_canopy_base', canopyBaseGeo, matBody));
  canopyBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(canopyBase);
  canopyBaseGeo.dispose();

  // ---- 2. Upper Canopy Silhouette (3 Distinct Architectural Forms) ----
  if (hoodStyle === 'pyramid_classic') {
    const pyrGeo = makeRoundedBox(
      L.hoodW - 0.018 * S, L.pyramidH + 0.016 * S, L.hoodD - 0.018 * S,
      0.022 * S, { segments: 2, smoothness: smoothK, taper: 0.48, taperAnchor: 'bottom' }
    );
    const pyrMesh = markNamedPart(makeMesh('hood_pyramid_crown', pyrGeo, matBody));
    pyrMesh.position.set(0, L.plinthH + L.pyramidH * 0.5 - 0.008 * S, -0.008 * S);
    animGroup.add(pyrMesh);
    pyrGeo.dispose();

    const trimLipGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.hoodW + 0.012 * S, 0.018 * S, L.hoodD + 0.012 * S, 0.007 * S, 2, 2.5)
    );
    const trimLip = makeMesh('hood_crown_trim_band', trimLipGeo, matHardware);
    trimLip.position.set(0, L.plinthH - 0.006 * S, 0);
    animGroup.add(trimLip);
    trimLipGeo.dispose();
  } else if (hoodStyle === 'curved_glass') {
    const motorHousingGeo = makeRoundedBox(
      L.chimneyW + 0.14 * S, L.pyramidH + 0.02 * S, L.chimneyD + 0.10 * S,
      0.020 * S, { segments: 2, smoothness: smoothK, taper: 0.78, taperAnchor: 'bottom' }
    );
    const motorHousing = markNamedPart(makeMesh('hood_motor_dome', motorHousingGeo, matBody));
    motorHousing.position.set(0, L.plinthH + L.pyramidH * 0.5 - 0.008 * S, L.chimneyZ + 0.03 * S);
    animGroup.add(motorHousing);
    motorHousingGeo.dispose();

    const glassPts = [
      [-L.hoodD * 0.50, 0.010 * S],
      [-L.hoodD * 0.24, 0.068 * S],
      [0.0, 0.088 * S],
      [L.hoodD * 0.26, 0.072 * S],
      [L.hoodD * 0.52, 0.018 * S],
      [L.hoodD * 0.52, 0.002 * S],
      [L.hoodD * 0.25, 0.054 * S],
      [0.0, 0.070 * S],
      [-L.hoodD * 0.24, 0.050 * S],
      [-L.hoodD * 0.50, -0.006 * S]
    ];
    const glassWingGeo = makeBeveledExtrude(glassPts, L.hoodW + 0.04 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    });
    const glassWing = markNamedPart(makeMesh('hood_curved_glass_wing', glassWingGeo, matGlass, false));
    glassWing.position.set(0, L.plinthH - 0.006 * S, 0);
    animGroup.add(glassWing);
    glassWingGeo.dispose();

    const clampGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S], [0.012 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const clampMesh = makeMesh(`hood_glass_clamp_${tag}`, clampGeo, matHardware);
        clampMesh.position.set(sx * (L.hoodW * 0.34), L.plinthH + 0.042 * S, sz * (L.hoodD * 0.24));
        animGroup.add(clampMesh);
      }
    }
    clampGeo.dispose();
  } else {
    const boxCanopyGeo = makeRoundedBox(
      L.hoodW - 0.014 * S, L.pyramidH + 0.016 * S, L.hoodD - 0.014 * S,
      0.018 * S, { segments: 2, smoothness: 2.55, taper: 0.94, taperAnchor: 'bottom' }
    );
    const boxCanopy = markNamedPart(makeMesh('hood_pro_box_canopy', boxCanopyGeo, matBody));
    boxCanopy.position.set(0, L.plinthH + L.pyramidH * 0.5 - 0.008 * S, 0);
    animGroup.add(boxCanopy);
    boxCanopyGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.hoodW + 0.016 * S, 0.026 * S, L.hoodD + 0.016 * S, 0.008 * S, 2, 2.5)
    );
    const cornice = makeMesh('hood_pro_cornice', corniceGeo, matHardware);
    cornice.position.set(0, L.canopyTopY - 0.006 * S, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.pyramidH + 0.01 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rBolt * 1.35, 8, 6);
    for (const sgn of [-1, 1]) {
      const sx = sgn * (L.hoodW * 0.34);
      const strap = makeMesh(`hood_pro_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matHardware);
      strap.position.set(sx, L.plinthH + L.pyramidH * 0.5, L.hoodD * 0.495);
      animGroup.add(strap);

      for (const [ri, ry] of [L.plinthH + 0.05 * S, L.canopyTopY - 0.05 * S].entries()) {
        const riv = makeMesh(`hood_pro_rivet_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matHardware);
        riv.position.set(sx, ry, L.hoodD * 0.506);
        animGroup.add(riv);
      }
    }
    strapGeo.dispose();
    rivetGeo.dispose();
  }

  // ---- 3. Telescoping Chimney Flue Stack, Side Louvers & Top Exhaust Duct ----
  const chimLowGeo = makeRoundedBox(L.chimneyW, L.chimneyLowerH + 0.03 * S, L.chimneyD, 0.014 * S, 2, 2.5);
  const chimLow = markNamedPart(makeMesh('hood_chimney_lower', chimLowGeo, matBody));
  chimLow.position.set(0, L.canopyTopY + L.chimneyLowerH * 0.5 - 0.015 * S, L.chimneyZ);
  animGroup.add(chimLow);
  chimLowGeo.dispose();

  const chimUpW = L.chimneyW - 0.024 * S;
  const chimUpD = L.chimneyD - 0.024 * S;
  const chimUpGeo = makeRoundedBox(chimUpW, L.chimneyUpperH + 0.03 * S, chimUpD, 0.012 * S, 2, 2.5);
  const chimUp = markNamedPart(makeMesh('hood_chimney_upper', chimUpGeo, matBody));
  chimUp.position.set(0, L.canopyTopY + L.chimneyLowerH + L.chimneyUpperH * 0.5 - 0.015 * S, L.chimneyZ);
  animGroup.add(chimUp);
  chimUpGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(chimUpW + 0.030 * S, 0.026 * S, chimUpD + 0.030 * S, 0.008 * S, 2, 2.5)
  );
  const ceilingCollar = markNamedPart(makeMesh('hood_ceiling_collar', collarGeo, matDark));
  ceilingCollar.position.set(0, L.totalH - 0.013 * S, L.chimneyZ);
  animGroup.add(ceilingCollar);
  collarGeo.dispose();

  // Side exhaust louvers on upper chimney
  const louverGeoL = makeRecessedPanel(0.014 * S, 0.11 * S, chimUpD * 0.64, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' });
  const louverGeoR = makeRecessedPanel(0.014 * S, 0.11 * S, chimUpD * 0.64, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' });
  const louverL = makeMesh('hood_chimney_louver_l', louverGeoL, matDark);
  louverL.position.set(chimUpW * 0.5 + 0.003 * S, L.totalH - 0.12 * S, L.chimneyZ);
  const louverR = makeMesh('hood_chimney_louver_r', louverGeoR, matDark);
  louverR.position.set(-chimUpW * 0.5 - 0.003 * S, L.totalH - 0.12 * S, L.chimneyZ);
  animGroup.add(louverL, louverR);
  louverGeoL.dispose();
  louverGeoR.dispose();

  // Top-down detail: circular HVAC exhaust duct collar + damper vane + bolts
  const ductGeo = makeLatheProfile([
    [0, 0], [L.rDuct + 0.018 * S, 0], [L.rDuct + 0.018 * S, 0.012 * S],
    [L.rDuct, 0.014 * S], [L.rDuct, 0.056 * S],
    [L.rDuct - 0.009 * S, 0.056 * S], [L.rDuct - 0.009 * S, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const ductCollar = markNamedPart(makeMesh('hood_exhaust_duct', ductGeo, matFilter));
  ductCollar.position.set(0, L.totalH - 0.004 * S, L.chimneyZ);
  animGroup.add(ductCollar);
  ductGeo.dispose();

  const damperGeo = makeRoundedBox(L.rDuct * 1.65, 0.008 * S, L.rDuct * 0.72, 0.003 * S, 1, 2.5);
  const damperFin = makeMesh('hood_duct_damper', damperGeo, matHardware);
  damperFin.position.set(0, L.totalH + 0.024 * S, L.chimneyZ);
  damperFin.rotation.x = 0.28 + openAmount * 0.85;
  animGroup.add(damperFin);
  damperGeo.dispose();

  // ---- 4. Front Control Panel Bezel, 512px Digital UI & Rotary/Push Controls ----
  const panelW = Math.min(L.hoodW * 0.44, 0.38 * S);
  const panelH = L.plinthH * 0.64;
  const panelBezelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(panelW, panelH, 0.018 * S, 0.006 * S, 2, 2.5)
  );
  const panelBezel = markNamedPart(makeMesh('hood_control_bezel', panelBezelGeo, matDark));
  panelBezel.position.set(0, L.plinthH * 0.52, L.hoodD * 0.5 + 0.006 * S);
  animGroup.add(panelBezel);
  panelBezelGeo.dispose();

  mountSurfaceDecal('hood_control_display', panelBezel, matControlDecal, [panelW * 0.72, panelH * 0.68], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.15, 0], [L.rKnob * 1.15, 0.008 * S],
    [L.rKnob, 0.010 * S], [L.rKnob * 0.92, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [ki, kx] of [-panelW * 0.5 - 0.042 * S, -panelW * 0.5 - 0.088 * S, panelW * 0.5 + 0.042 * S, panelW * 0.5 + 0.088 * S].entries()) {
    if (Math.abs(kx) < L.hoodW * 0.45) {
      const knob = makeMesh(`hood_control_knob_${ki + 1}`, knobGeo, matHardware);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(kx, L.plinthH * 0.52, L.hoodD * 0.5 + 0.003 * S);
      animGroup.add(knob);
    }
  }
  knobGeo.dispose();

  // ---- 5. Hinged Front Steam Deflector Visor (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.plinthH - 0.012 * S, L.hoodD * 0.5 + 0.010 * S], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.98, 0, 0] });

  const visorW = L.hoodW * 0.92;
  const visorD = 0.095 * S;
  const visorGeo = makeRoundedBox(visorW, 0.012 * S, visorD, 0.004 * S, 2, 2.5);
  const visorMesh = markNamedPart(makeMesh('hood_steam_visor', visorGeo, matGlass, false));
  visorMesh.position.set(0, -0.002 * S, visorD * 0.5 + 0.008 * S);
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  const visorEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW + 0.008 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const visorEdge = makeMesh('hood_visor_front_trim', visorEdgeGeo, matHardware);
  visorEdge.position.set(0, -0.002 * S, visorD + 0.010 * S);
  lidOffset.add(visorEdge);
  visorEdgeGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const hinge = makeMesh(`hood_visor_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matHardware);
    hinge.position.set(sgn * (visorW * 0.36), 0, 0.006 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // ---- 6. Pull-Out Telescoping Grease Filter Tray (`drawer_tray_pivot`, prismatic_slide) ----
  const trayW = L.hoodW - 0.105 * S;
  const trayH = 0.036 * S;
  const trayD = L.hoodD - 0.11 * S;
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, trayH * 0.5 + 0.010 * S, 0], {
    role: 'filter_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayFrameGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayFrame = markNamedPart(makeMesh('hood_filter_tray_frame', trayFrameGeo, matDark));
  trayOff.add(trayFrame);
  trayFrameGeo.dispose();

  // 3 stainless baffle filter cassettes inside the pull-out tray
  const cassetteCount = 3;
  const cassetteGap = 0.014 * S;
  const cassetteW = (trayW - 0.056 * S - cassetteGap * (cassetteCount - 1)) / cassetteCount;
  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(cassetteW, 0.018 * S, trayD - 0.052 * S, 0.004 * S, 1, 2.6));
  const slatGeo = makeRoundedBox(cassetteW * 0.84, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.5);
  for (let c = 0; c < cassetteCount; c++) {
    const cx = -((cassetteCount - 1) * 0.5 - c) * (cassetteW + cassetteGap);
    const cass = makeMesh(`hood_baffle_cassette_${c + 1}`, cassetteGeo, matFilter);
    cass.position.set(cx, -0.004 * S, 0);
    trayOff.add(cass);

    for (let s = -1; s <= 1; s++) {
      const slat = makeMesh(`hood_baffle_slat_${c + 1}_${s + 2}`, slatGeo, matDark);
      slat.position.set(cx, -0.012 * S, s * (trayD * 0.22));
      trayOff.add(slat);
    }
  }
  cassetteGeo.dispose();
  slatGeo.dispose();

  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW * 0.42, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const trayHandle = makeMesh('hood_tray_pull_bar', trayHandleGeo, matHardware);
  trayHandle.position.set(0, -0.004 * S, trayD * 0.5 + 0.006 * S);
  trayOff.add(trayHandle);
  trayHandleGeo.dispose();

  // ---- 7. Under-Hood Twin LED Task Light Pods (Day/Night Decoupled) ----
  const lampHousingGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.5);
  const lampLensGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.hoodW * 0.30);
    const lz = -L.hoodD * 0.34;
    const housing = makeMesh(`hood_led_housing_${tag}`, lampHousingGeo, matDark);
    housing.position.set(lx, 0.022 * S, lz);
    const lens = markNamedPart(makeMesh(`hood_led_lens_${tag}`, lampLensGeo, matGlow, false));
    lens.position.set(lx, 0.013 * S, lz);
    animGroup.add(housing, lens);
  }
  lampHousingGeo.dispose();
  lampLensGeo.dispose();

  // ---- 8. Culinary Brass Utensil Rail & Asymmetric Hanging S-Hooks ----
  const railHalfW = L.hoodW * 0.44;
  const railY = 0.024 * S;
  const railZ = L.hoodD * 0.5 + 0.036 * S;
  makeStrutBetween('hood_utensil_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], L.rRail, matHardware, {
    parent: animGroup, embed: 0.006 * S
  });
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `hood_rail_stanchion_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (railHalfW - 0.014 * S), railY, L.hoodD * 0.5 - 0.008 * S],
      [sgn * (railHalfW - 0.014 * S), railY, railZ + 0.004 * S],
      L.rRail * 1.05, matHardware, { parent: animGroup, embed: 0.008 * S }
    );
  }
  // 3 asymmetric culinary S-hooks on the rail
  const hookPts = [
    [0, 0.006 * S, -0.005 * S],
    [0, 0.009 * S, 0.008 * S],
    [0, -0.014 * S, 0.004 * S],
    [0, -0.036 * S, 0.010 * S],
    [0, -0.042 * S, -0.004 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0036 * S, 10, 6);
  for (const [hi, hx] of [-railHalfW * 0.78, -railHalfW * 0.52, railHalfW * 0.72].entries()) {
    const hook = makeMesh(`hood_utensil_hook_${hi + 1}`, hookGeo, matHardware);
    hook.position.set(hx, railY, railZ);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // ---- 9. Back-3/4 Wall Mounting Cleats, Rear Knockout & Electrical Junction Box ----
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.74, 0.038 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const cleatLow = markNamedPart(makeMesh('hood_wall_cleat_lower', cleatGeo, matDark));
  cleatLow.position.set(0, L.plinthH * 0.65, -L.hoodD * 0.5 - 0.004 * S);
  animGroup.add(cleatLow);
  cleatGeo.dispose();

  const cleatUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW * 0.88, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const cleatUp = makeMesh('hood_wall_cleat_upper', cleatUpGeo, matDark);
  cleatUp.position.set(0, L.totalH - 0.08 * S, L.chimneyZ - L.chimneyD * 0.5 - 0.004 * S);
  animGroup.add(cleatUp);
  cleatUpGeo.dispose();

  const rearKnockoutGeo = makeRecessedPanel(L.chimneyW * 0.56, 0.14 * S, 0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearKnockout = makeMesh('hood_rear_exhaust_plate', rearKnockoutGeo, matFilter);
  rearKnockout.position.set(0, L.canopyTopY + 0.14 * S, L.chimneyZ - L.chimneyD * 0.5 - 0.003 * S);
  animGroup.add(rearKnockout);
  rearKnockoutGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, 0.038 * S, 0.008 * S, 1, 2.6));
  const jBox = markNamedPart(makeMesh('hood_rear_junction_box', jBoxGeo, matDark));
  jBox.position.set(L.chimneyW * 0.34, L.plinthH + 0.08 * S, -L.hoodD * 0.5 + 0.016 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  makeStrutBetween(
    'hood_power_conduit',
    [L.chimneyW * 0.34, L.plinthH + 0.12 * S, -L.hoodD * 0.5 + 0.016 * S],
    [L.chimneyW * 0.34, L.canopyTopY + 0.04 * S, L.chimneyZ - L.chimneyD * 0.42],
    0.009 * S, matHardware, { parent: animGroup, embed: 0.010 * S }
  );

  // ---- 10. Sockets & Tight Dual Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, L.totalH * 0.48, -L.hoodD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'wall_mount'
  });
  addSocket('pipe_port', animGroup, [0, L.totalH + 0.045 * S, L.chimneyZ], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('slot_1', animGroup, [-railHalfW * 0.78, railY - 0.04 * S, railZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, 0.015 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.canopyTopY * 0.5, 0],
    halfExtents: [L.hoodW * 0.5, L.canopyTopY * 0.5, L.hoodD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hood_chimney',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.canopyTopY + (L.chimneyLowerH + L.chimneyUpperH) * 0.5, L.chimneyZ],
    halfExtents: [L.chimneyW * 0.5, (L.chimneyLowerH + L.chimneyUpperH) * 0.5, L.chimneyD * 0.5],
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