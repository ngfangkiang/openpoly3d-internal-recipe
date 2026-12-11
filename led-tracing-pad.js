// Asset: led_tracing_pad | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio LED tracing pad with tilted ergonomic wedge base, backlit artwork grid, hinged paper clamp & sliding stylus drawer.

export const meta = {
  id: 'led_tracing_pad',
  name: 'Studio LED Tracing Pad',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'illuminated_surface', 'openable_drawer', 'hinged_clamp', 'customizable_colorway'],
  sceneTags: ['tracing_pad', 'lightbox', 'studio', 'art', 'drawing', 'led', 'luminaire', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the tilted illuminated tracing surface for vellum sheets or small studio tools',
    interior_socket: 'Inside the sliding front tool drawer for spare nibs, pens, or clips',
    slot_1: 'Right-bezel magnetic stylus dock for resting a drawing pen or fineliner'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'midnight_pro', 'atelier_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasAccessories: {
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
      label: 'Studio Silver A3 Pad',
      values: { colorway: 'studio_silver', accentColor: '', padWidth: 0.62, hasAccessories: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Midnight A4',
      values: { colorway: 'midnight_pro', accentColor: '', padWidth: 0.48, hasAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Atelier Studio',
      values: { colorway: 'atelier_walnut', accentColor: '', padWidth: 0.82, hasAccessories: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Backlit',
      values: { colorway: 'midnight_pro', accentColor: '#00E5FF', padWidth: 0.66, hasAccessories: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Walnut Lightbox',
      values: { colorway: 'atelier_walnut', accentColor: '#FF9E2C', padWidth: 0.74, hasAccessories: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'articulated_studio_desk_lamp',
    'architect_drafting_stool',
    'magnetic_brush_caddy',
    'desktop_color_swatch_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'midnight_pro', 'atelier_walnut'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.48, 0.82, 0.62);
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasAccessories, openAmount, nightMode, scale: scaleVal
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
    studio_silver: {
      chassis: '#DCE3EC',
      base: '#47505E',
      metal: '#B8C4D0',
      trim: '#2F3640',
      rubber: '#252930',
      wood: '#C89B6E',
      screenBg: '#F6FAFF',
      led: '#00E5FF',
      pen: '#2F6FD6'
    },
    midnight_pro: {
      chassis: '#2F3540',
      base: '#1F242C',
      metal: '#8A96A6',
      trim: '#464F5E',
      rubber: '#191C22',
      wood: '#5A4A3A',
      screenBg: '#F2F8FF',
      led: '#00E5FF',
      pen: '#C93B4B'
    },
    atelier_walnut: {
      chassis: '#8A5A34',
      base: '#5C3A21',
      metal: '#D4A24C',
      trim: '#3D2A1C',
      rubber: '#26211E',
      wood: '#A9784E',
      screenBg: '#FFFBF0',
      led: '#FF9E2C',
      pen: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const padW = padWidth * S;
  const padD = padWidth * 0.74 * S;
  const deckH = 0.032 * S;
  const bezelW = 0.044 * S;
  const recessDepth = 0.010 * S;
  const screenW = padW - bezelW * 2 - 0.004 * S;
  const screenD = padD - bezelW * 2 - 0.004 * S;
  const footH = 0.014 * S;
  const baseW = padW * 0.86;
  const baseD = padD * 0.84;
  const baseFrontH = 0.056 * S;
  const baseRearH = 0.152 * S;
  const tiltRad = Math.atan2(baseRearH - baseFrontH, baseD);
  const wedgeMidY = footH + (baseFrontH + baseRearH) * 0.5;
  const deckLift = deckH * 0.5 - 0.006 * S;
  const deckCenterY = wedgeMidY + deckLift * Math.cos(tiltRad);
  const deckCenterZ = deckLift * Math.sin(tiltRad);
  const drawerW = baseW * 0.54;
  const drawerH = 0.032 * S;
  const drawerD = baseD * 0.56;
  const drawerStroke = 0.135 * S;
  const rFoot = 0.022 * S;
  const rPuck = 0.017 * S;
  const rPen = 0.0065 * S;
  const rCable = 0.0055 * S;
  const rKnuckle = 0.0075 * S;
  const rLed = 0.0042 * S;

  const L = strictLayout({
    S, padW, padD, deckH, bezelW, recessDepth, screenW, screenD,
    footH, baseW, baseD, baseFrontH, baseRearH, tiltRad, wedgeMidY,
    deckCenterY, deckCenterZ, drawerW, drawerH, drawerD, drawerStroke,
    rFoot, rPuck, rPen, rCable, rKnuckle, rLed
  });

  const isWalnut = colorway === 'atelier_walnut';
  const matChassis = makeMat('mat_pad_chassis', isWalnut ? 'wood_natural' : 'primary_surface', {
    color: pal.chassis,
    roughness: isWalnut ? 0.68 : 0.36,
    metalness: isWalnut ? 0.03 : 0.24,
    hdrMetalness: isWalnut ? 0.05 : 0.45,
    microKind: isWalnut ? 'wood' : 'panel_lines'
  });
  const matBase = makeMat('mat_pad_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.64,
    metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.22
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPen = makeMat('mat_pad_pen', 'cloth_accent', {
    color: pal.pen,
    roughness: 0.38,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#EAF6FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  });
  const matLed = makeMat('mat_pad_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tracing_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle backlit radial vignette
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.55);
    grad.addColorStop(0, 'rgba(255,255,255,0.98)');
    grad.addColorStop(1, 'rgba(220,235,248,0.85)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Light cyan drafting grid
    ctx2d.strokeStyle = 'rgba(72, 138, 198, 0.22)';
    ctx2d.lineWidth = 1;
    const step = 32;
    for (let x = step; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 22); ctx2d.lineTo(x, h - 22); ctx2d.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(22, y); ctx2d.lineTo(w - 22, y); ctx2d.stroke();
    }

    // Perimeter centimeter ruler ticks (top & left)
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.fillStyle = '#3A4A5E';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    for (let i = 0; i <= 14; i++) {
      const tx = 36 + i * 31;
      if (tx < w - 24) {
        ctx2d.beginPath(); ctx2d.moveTo(tx, 18); ctx2d.lineTo(tx, 28); ctx2d.stroke();
        if (i % 2 === 0) ctx2d.fillText(`${i}`, tx, 14, 24);
      }
    }
    for (let j = 0; j <= 10; j++) {
      const ty = 36 + j * 31;
      if (ty < h - 24) {
        ctx2d.beginPath(); ctx2d.moveTo(18, ty); ctx2d.lineTo(28, ty); ctx2d.stroke();
      }
    }

    // Botanical & architectural tracing line-art subject
    ctx2d.save();
    ctx2d.translate(w * 0.52, h * 0.53);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 2.4;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([6, 5]);
    ctx2d.strokeStyle = 'rgba(47, 111, 214, 0.55)';
    ctx2d.lineWidth = 1.6;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 110, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Stylized compass / lotus line-art petals
    ctx2d.strokeStyle = '#1E2A38';
    ctx2d.lineWidth = 2.2;
    for (let k = 0; k < 8; k++) {
      ctx2d.save();
      ctx2d.rotate((k * Math.PI) / 4);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -18);
      ctx2d.quadraticCurveTo(22, -52, 0, -82);
      ctx2d.quadraticCurveTo(-22, -52, 0, -18);
      ctx2d.stroke();
      ctx2d.restore();
    }
    ctx2d.beginPath();
    ctx2d.arc(0, 0, 18, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.restore();

    // Registration crosshairs & title stamp
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 1.5;
    for (const [cx, cy] of [[44, h - 42], [w - 44, h - 42], [w - 44, 44]]) {
      ctx2d.beginPath(); ctx2d.moveTo(cx - 8, cy); ctx2d.lineTo(cx + 8, cy); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(cx, cy - 8); ctx2d.lineTo(cx, cy + 8); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A4A5E';
    ctx2d.textAlign = 'right';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('TRACE SHEET · A3-PRO · 1:1', w - 28, h - 24, 210);
  }, {
    width: 512,
    height: 384,
    roughness: 0.22,
    metalness: 0.04,
    transparent: false,
    emissive: pal.screenBg,
    emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: pal.screenBg,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.screenBg,
    nightEmissiveIntensity: 0.85
  });

  const matRearPlateDecal = makeCanvasDecal('mat_pad_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LUMINA TRACE A3', 24, 48, w - 48);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('5V USB-C · 6500K CRI96 · 4500 LUX', 24, 84, w - 48);
    ctx2d.fillText('MODEL: OP3D-TP100 · CLASS III LED', 24, 114, w - 48);
  }, { width: 512, height: 144, roughness: 0.34, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_base) matByName.mat_pad_base.color.set(p.base);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_pen) matByName.mat_pad_pen.color.set(p.pen);
    if (matByName.mat_pad_led) {
      matByName.mat_pad_led.color.set(lHex);
      setDayEmissive(matByName.mat_pad_led, lHex, 0.28);
      setNightEmissive(matByName.mat_pad_led, lHex, 1.40);
    }
    if (matByName.mat_tracing_screen_decal) {
      setDayEmissive(matByName.mat_tracing_screen_decal, p.screenBg, 0.22);
      setNightEmissive(matByName.mat_tracing_screen_decal, p.screenBg, 0.85);
    }
  });

  // 1. Non-slip rubber feet resting on y = 0
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35], [L.rFoot * 0.86, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Ergonomic tilted wedge base (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z front)
  const wedgePts = [
    [-L.baseD * 0.5, L.footH - 0.003 * S],
    [L.baseD * 0.5, L.footH - 0.003 * S],
    [L.baseD * 0.5, L.footH + L.baseFrontH],
    [-L.baseD * 0.5, L.footH + L.baseRearH]
  ];
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW, 0.010 * S, {
    axis: 'x',
    cornerRadius: 0.012 * S,
    bevelSegments: roleProfile.bevelSegments || 2
  }));
  const wedgeBase = markNamedPart(makeMesh('pad_wedge_base', wedgeGeo, matBase));
  animGroup.add(wedgeBase);
  wedgeGeo.dispose();

  // Side accent trim ribs on wedge base
  const sideRibGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.baseD * 0.72, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rib = makeMesh(`pad_base_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matMetal);
    rib.position.set(sgn * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseFrontH * 0.62, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // Rear ventilation bay, USB-C port, braided power cable stub & spec nameplate (BACK 3/4 polish)
  const ventBayW = L.baseW * 0.44;
  const ventBayH = L.baseRearH * 0.44;
  const ventBay = markNamedPart(makeMesh('pad_rear_vent_bay', makeRecessedPanel(
    ventBayW, ventBayH, 0.020 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }
  ), matTrim));
  ventBay.position.set(-L.baseW * 0.14, L.footH + L.baseRearH * 0.54, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(ventBay);

  const louverGeo = makeRoundedBox(ventBayW - 0.028 * S, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`pad_rear_louver_${i + 1}`, louverGeo, matMetal);
    const ly = L.footH + L.baseRearH * 0.54 + (i - 1.5) * (ventBayH * 0.18);
    slat.position.set(-L.baseW * 0.14, ly, -L.baseD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const specPlate = makeMesh('pad_rear_spec_plate', makeRoundedBox(L.baseW * 0.30, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.5), matTrim);
  specPlate.position.set(L.baseW * 0.24, L.footH + L.baseRearH * 0.64, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(specPlate);
  mountSurfaceDecal('pad_rear_spec_decal', specPlate, matRearPlateDecal, [L.baseW * 0.28, 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const usbPortX = L.baseW * 0.24;
  const usbPortY = L.footH + 0.028 * S;
  const usbHousing = markNamedPart(makeMesh('pad_usbc_housing', makeRoundedBox(0.032 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal));
  usbHousing.position.set(usbPortX, usbPortY, -L.baseD * 0.5 - 0.005 * S);
  animGroup.add(usbHousing);

  const cableGeo = makeTaperedTube([
    [usbPortX, usbPortY, -L.baseD * 0.5 - 0.006 * S],
    [usbPortX, usbPortY - 0.004 * S, -L.baseD * 0.5 - 0.048 * S],
    [usbPortX + 0.036 * S, L.rCable + 0.002 * S, -L.baseD * 0.5 - 0.088 * S],
    [usbPortX + 0.095 * S, L.rCable + 0.001 * S, -L.baseD * 0.5 - 0.110 * S]
  ], [L.rCable * 1.35, L.rCable, L.rCable, L.rCable * 0.92], 14, 8, { capEnds: true });
  const usbCable = markNamedPart(makeMesh('pad_power_cable', cableGeo, matRubber));
  animGroup.add(usbCable);
  cableGeo.dispose();

  // 3. Sliding front stylus & accessory drawer (prismatic_slide)
  const drawerY = L.footH + L.baseFrontH * 0.46;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, drawerY, L.baseD * 0.5 + 0.002 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('pad_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.014 * S, 0.004 * S, 2, 2.5));
  const drawerFront = makeMesh('pad_drawer_front', drawerFrontGeo, matChassis);
  drawerFront.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const drawerPull = makeMesh('pad_drawer_pull', drawerPullGeo, matMetal);
  drawerPull.position.set(0, 0, 0.016 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Spare fineliner & eraser inside the sliding drawer
  const sparePenGeo = makeLatheProfile([
    [0, 0], [0.0018 * S, 0.014 * S], [0.0052 * S, 0.022 * S], [0.0052 * S, 0.132 * S], [0.0042 * S, 0.140 * S], [0, 0.140 * S]
  ], 10);
  const sparePen = makeMesh('pad_drawer_spare_pen', sparePenGeo, matPen);
  sparePen.rotation.z = Math.PI * 0.5;
  sparePen.position.set(0.07 * S, -L.drawerH * 0.14, -L.drawerD * 0.34);
  drawerOffset.add(sparePen);
  sparePenGeo.dispose();

  const eraserMesh = makeMesh('pad_drawer_eraser', makeRoundedBox(0.042 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.5), matRubber);
  eraserMesh.position.set(-L.drawerW * 0.24, -L.drawerH * 0.14, -L.drawerD * 0.62);
  drawerOffset.add(eraserMesh);

  // 4. Tilted Illuminated Light-Pad Deck Assembly
  const deckGroup = makeGroup('pad_deck_group');
  deckGroup.position.set(0, L.deckCenterY, L.deckCenterZ);
  deckGroup.rotation.x = L.tiltRad;
  animGroup.add(deckGroup);

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.padW, L.deckH, L.padD, L.bezelW, L.recessDepth, 0.008 * S, { upAxis: '+y' }
  ));
  const padFrame = markNamedPart(makeMesh('pad_outer_frame', frameGeo, matChassis));
  deckGroup.add(padFrame);
  frameGeo.dispose();

  // Chamfered metallic outer bumper band around deck perimeter
  const rimSideGeo = makeRoundedBox(0.007 * S, L.deckH * 0.52, L.padD - 0.028 * S, 0.002 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rim = makeMesh(`pad_side_trim_${sgn > 0 ? 'l' : 'r'}`, rimSideGeo, matMetal);
    rim.position.set(sgn * (L.padW * 0.5 + 0.001 * S), -0.002 * S, 0);
    deckGroup.add(rim);
  }
  rimSideGeo.dispose();

  // Backlit diffuser screen + 512px tracing artwork decal + protective clear acrylic top sheet
  const screenPlate = markNamedPart(makeMesh('pad_diffuser_plate', makeRoundedBox(L.screenW, 0.005 * S, L.screenD, 0.001 * S, 1, 2.6), matTrim));
  screenPlate.position.set(0, L.deckH * 0.5 - L.recessDepth + 0.003 * S, 0);
  deckGroup.add(screenPlate);

  mountSurfaceDecal('pad_tracing_artwork', screenPlate, matScreenDecal, [L.screenW * 0.985, L.screenD * 0.985], {
    face: '+y',
    surfaceOffset: 0.0018 * S,
    parent: deckGroup
  });

  const acrylicGlass = markNamedPart(makeMesh('pad_acrylic_glass', makeRoundedBox(L.screenW + 0.002 * S, 0.0025 * S, L.screenD + 0.002 * S, 0.0008 * S, 1, 2.6), matGlass, false));
  acrylicGlass.position.set(0, L.deckH * 0.5 - 0.0015 * S, 0);
  deckGroup.add(acrylicGlass);

  // Subtle localized perimeter LED light-pipe rails (<= 4% surface area for crisp night accent)
  const ledStripY = L.deckH * 0.5 - 0.0035 * S;
  const ledRailH = 0.003 * S;
  const ledRailW = 0.004 * S;
  const ledHGeo = makeRoundedBox(L.screenW + 0.006 * S, ledRailH, ledRailW, 0.001 * S, 1, 2.4);
  const ledVGeo = makeRoundedBox(ledRailW, ledRailH, L.screenD - 0.004 * S, 0.001 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const hRail = makeMesh(`pad_led_rail_h_${sgn > 0 ? 'f' : 'b'}`, ledHGeo, matLed, false);
    hRail.position.set(0, ledStripY, sgn * (L.screenD * 0.5 + 0.0025 * S));
    deckGroup.add(hRail);

    const vRail = makeMesh(`pad_led_rail_v_${sgn > 0 ? 'l' : 'r'}`, ledVGeo, matLed, false);
    vRail.position.set(sgn * (L.screenW * 0.5 + 0.0025 * S), ledStripY, 0);
    deckGroup.add(vRail);
  }
  ledHGeo.dispose();
  ledVGeo.dispose();

  // Front anti-slip drafting paper ledge
  const frontLip = markNamedPart(makeMesh('pad_front_paper_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.92, 0.007 * S, 0.011 * S, 0.0025 * S, 1, 2.5)), matMetal));
  frontLip.position.set(0, L.deckH * 0.5 + 0.003 * S, L.padD * 0.5 - 0.018 * S);
  deckGroup.add(frontLip);

  // Left-bezel touch capacitive controls (power ring + dimmer buttons + 3 brightness pips)
  const ctrlX = -L.padW * 0.5 + L.bezelW * 0.5;
  const ctrlY = L.deckH * 0.5 + 0.0018 * S;
  const powerRing = makeMesh('pad_power_ring', new THREE.TorusGeometry(0.010 * S, 0.0022 * S, 8, 16), matMetal);
  powerRing.rotation.x = Math.PI * 0.5;
  powerRing.position.set(ctrlX, ctrlY + 0.001 * S, 0.068 * S);
  deckGroup.add(powerRing);

  const powerLed = makeMesh('pad_power_led', new THREE.CylinderGeometry(L.rLed, L.rLed, 0.003 * S, 10), matLed, false);
  powerLed.position.set(ctrlX, ctrlY, 0.068 * S);
  deckGroup.add(powerLed);

  const btnGeo = makeRoundedBox(0.016 * S, 0.0035 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (const [tag, bz] of [['plus', 0.022 * S], ['minus', -0.016 * S]]) {
    const btn = makeMesh(`pad_dimmer_btn_${tag}`, btnGeo, matTrim);
    btn.position.set(ctrlX, ctrlY, bz);
    deckGroup.add(btn);
  }
  btnGeo.dispose();

  const pipGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.0025 * S, 8);
  for (let i = 0; i < 3; i++) {
    const pip = makeMesh(`pad_brightness_pip_${i + 1}`, pipGeo, matLed, false);
    pip.position.set(ctrlX, ctrlY, -0.056 * S - i * 0.015 * S);
    deckGroup.add(pip);
  }
  pipGeo.dispose();

  // 5. Hinged Upper Paper Clamp Bar (lid_pivot at upper-rear rim, opens upward around -X)
  const clampHingeZ = -L.padD * 0.5 + 0.018 * S;
  const clampHingeY = L.deckH * 0.5 + 0.005 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', deckGroup, [0, clampHingeY, clampHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const clampW = L.screenW * 0.62;
  const knuckleGeo = makeLatheProfile([
    [0, 0], [L.rKnuckle, 0], [L.rKnuckle, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`pad_clamp_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (clampW * 0.42) + 0.011 * S, 0, 0);
    deckGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, 0.010 * S, 0.028 * S, 0.003 * S, 2, 2.5));
  const clampBar = markNamedPart(makeMesh('pad_paper_clamp_bar', clampBarGeo, matMetal));
  clampBar.position.set(0, 0.004 * S, 0.024 * S);
  lidOffset.add(clampBar);
  clampBarGeo.dispose();

  const clampTab = makeMesh('pad_clamp_lift_tab', makeRoundedBox(0.056 * S, 0.007 * S, 0.016 * S, 0.0025 * S, 1, 2.5), matRubber);
  clampTab.position.set(0, 0.009 * S, 0.036 * S);
  lidOffset.add(clampTab);

  // 6. Optional Studio Accessories (structure knob: hasAccessories)
  if (hasAccessories) {
    // Magnetic paper pucks seated on top corners of the tracing area
    const puckGeo = makeLatheProfile([
      [0, 0], [L.rPuck, 0], [L.rPuck, 0.006 * S], [L.rPuck * 0.82, 0.011 * S], [0, 0.011 * S]
    ], 14);
    for (const [tag, px, pz] of [
      ['tl', -L.screenW * 0.43, -L.screenD * 0.41],
      ['tr', L.screenW * 0.43, -L.screenD * 0.41]
    ]) {
      const puck = makeMesh(`pad_magnet_puck_${tag}`, puckGeo, matMetal);
      puck.position.set(px, L.deckH * 0.5 - 0.001 * S, pz);
      deckGroup.add(puck);
    }
    puckGeo.dispose();

    // Right-bezel magnetic stylus cradle + sculpted artist stylus
    const dockX = L.padW * 0.5 - L.bezelW * 0.48;
    const penCradle = makeMesh('pad_stylus_cradle', makeRoundedBox(0.018 * S, 0.007 * S, 0.145 * S, 0.003 * S, 1, 2.5), matRubber);
    penCradle.position.set(dockX, L.deckH * 0.5 + 0.002 * S, 0.010 * S);
    deckGroup.add(penCradle);

    const stylusGeo = makeLatheProfile([
      [0, 0], [0.0015 * S, 0.018 * S], [L.rPen * 0.92, 0.028 * S], [L.rPen, 0.148 * S], [L.rPen * 0.86, 0.162 * S], [0, 0.162 * S]
    ], 12);
    const stylus = markNamedPart(makeMesh('pad_artist_stylus', stylusGeo, matPen));
    stylus.rotation.x = Math.PI * 0.5;
    stylus.position.set(dockX, L.deckH * 0.5 + 0.009 * S, -0.068 * S);
    deckGroup.add(stylus);
    stylusGeo.dispose();

    const stylusClip = makeMesh('pad_stylus_clip', makeRoundedBox(0.004 * S, 0.005 * S, 0.036 * S, 0.001 * S, 1, 2.4), matMetal);
    stylusClip.position.set(dockX, L.deckH * 0.5 + 0.015 * S, -0.040 * S);
    deckGroup.add(stylusClip);

    // Studio drafting scale ruler resting against the front paper lip
    const rulerW = L.screenW * 0.56;
    const ruler = markNamedPart(makeMesh('pad_drafting_ruler', bakeConvexEdgeHighlight(makeRoundedBox(rulerW, 0.0045 * S, 0.028 * S, 0.0015 * S, 1, 2.5)), matMetal));
    ruler.position.set(-L.screenW * 0.14, L.deckH * 0.5 + 0.0025 * S, L.screenD * 0.42);
    ruler.rotation.y = 0.035;
    deckGroup.add(ruler);
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('top_stack', deckGroup, [0, L.deckH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.004 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', deckGroup, [L.padW * 0.5 - L.bezelW * 0.48, L.deckH * 0.5 + 0.008 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tracing_pad_main',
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