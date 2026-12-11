// Asset: tracing_light_pad | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop LED tracing light pad with backlit blueprint grid, hinged acrylic drafting shield, and magnetic studio kit.

export const meta = {
  id: 'tracing_light_pad',
  name: 'LED Tracing Light Pad',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'illuminated_surface', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['light_pad', 'tracing', 'drawing', 'studio', 'lamp', 'art', 'creator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Illuminated tracing bed center for vellum sheets, rulers, or small art tools',
    slot_1: 'Right-side magnetic dock for drawing styluses or technical pens',
    interior_socket: 'Rear USB-C power port socket for studio power cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_snow',
      options: ['studio_snow', 'midnight_graphite', 'artisan_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.34,
      max: 0.64,
      step: 0.06
    },
    hasTracingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      label: 'Studio A3 Light Pad',
      values: { colorway: 'studio_snow', accentColor: '', padWidth: 0.48, hasTracingKit: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact A4 Travel Pad',
      values: { colorway: 'midnight_graphite', accentColor: '', padWidth: 0.34, hasTracingKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro A2 Architect Board',
      values: { colorway: 'artisan_walnut', accentColor: '', padWidth: 0.64, hasTracingKit: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio Backlight',
      values: { colorway: 'midnight_graphite', accentColor: '#00E5FF', padWidth: 0.54, hasTracingKit: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Flat Lightbox',
      values: { colorway: 'studio_snow', accentColor: '#FF9E2C', padWidth: 0.42, hasTracingKit: false, openAmount: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_ring_light',
    'architect_drafting_lamp',
    'artist_marker_caddy',
    'adjustable_desk_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_snow', 'midnight_graphite', 'artisan_walnut'], 'studio_snow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.34, 0.64, 0.48);
  const hasTracingKit = options.hasTracingKit !== undefined ? Boolean(options.hasTracingKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasTracingKit, openAmount, nightMode, scale: scaleVal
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
    studio_snow:       { body: '#E8EDF2', frame: '#B8C4D0', hardware: '#D4A24C', rubber: '#363C45', paper: '#FFF8EB', stylus: '#2F6FD6', glow: '#00E5FF', screenDay: '#E6F4FF', screenNight: '#C8F1FF' },
    midnight_graphite: { body: '#363C46', frame: '#5A6474', hardware: '#C8D2DC', rubber: '#22262C', paper: '#F7F2E7', stylus: '#C93B4B', glow: '#00E5FF', screenDay: '#DFF2FF', screenNight: '#B8EEFF' },
    artisan_walnut:    { body: '#8C5E37', frame: '#5C3C20', hardware: '#D4A24C', rubber: '#2E2A27', paper: '#FFF6E5', stylus: '#3B8C5A', glow: '#FF9E2C', screenDay: '#FFF2DC', screenNight: '#FFE0B0' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_snow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = padWidth * S;
  const padD = padW * 0.74;
  const footH = 0.014 * S;
  const baseH = 0.036 * S;
  const bezelW = 0.038 * S;
  const recessD = 0.012 * S;
  const topY = footH + baseH - 0.003 * S;
  const cavityY = topY - recessD;
  const innerW = padW - bezelW * 2;
  const innerD = padD - bezelW * 2;
  const diffuserTopY = cavityY + 0.008 * S;
  const lidHingeY = topY + 0.008 * S;
  const lidHingeZ = -padD * 0.5 + 0.016 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, padW, padD, footH, baseH, bezelW, recessD, topY, cavityY,
    innerW, innerD, diffuserTopY, lidHingeY, lidHingeZ, smoothVal
  });

  const bodyRough = colorway === 'artisan_walnut' ? 0.72 : 0.46;
  const matBody = makeMat('mat_pad_body', colorway === 'artisan_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: 0.04,
    microKind: colorway === 'artisan_walnut' ? 'wood' : 'panel_lines'
  });
  const matFrame = makeMat('mat_pad_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matDiffuser = makeMat('mat_pad_diffuser', 'primary_surface', {
    color: '#F5FAFF', roughness: 0.34, metalness: 0.02
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
  });
  const matPaper = makeMat('mat_pad_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matStylus = makeMat('mat_pad_stylus', 'secondary_trim', {
    color: pal.stylus, roughness: 0.42, metalness: 0.06
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_pad_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.75, '#EAF6FF');
    grad.addColorStop(1, '#D6EBF8');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(72, 130, 178, 0.22)';
    ctx2d.lineWidth = 1.5;
    const step = 32;
    for (let x = step; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 28); ctx2d.lineTo(x, h - 18); ctx2d.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(28, y); ctx2d.lineTo(w - 18, y); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#3B5870';
    ctx2d.fillStyle = '#3B5870';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 13px sans-serif';
    for (let i = 1; i <= 14; i++) {
      const rx = 28 + i * 32;
      if (rx < w - 20) {
        const tickH = i % 2 === 0 ? 14 : 8;
        ctx2d.beginPath(); ctx2d.moveTo(rx, 10); ctx2d.lineTo(rx, 10 + tickH); ctx2d.stroke();
        if (i % 2 === 0) ctx2d.fillText(String(i), rx - 4, 34, 24);
      }
    }
    for (let j = 1; j <= 10; j++) {
      const ry = 28 + j * 32;
      if (ry < h - 20) {
        const tickW = j % 2 === 0 ? 14 : 8;
        ctx2d.beginPath(); ctx2d.moveTo(10, ry); ctx2d.lineTo(10 + tickW, ry); ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = '#2B4257';
    ctx2d.lineWidth = 3.2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.17, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.44, w * 0.5, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.44, w * 0.5, h * 0.24);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.stroke();
    for (let k = -2; k <= 2; k++) {
      const cy = h * 0.52 + k * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, cy);
      ctx2d.lineTo(w * 0.5 + (k % 2 === 0 ? 48 : -48), cy - 22);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#4B6982';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('LUMINA TRACE · LED A-SERIES', 34, h - 24, w - 68);
  }, {
    width: 512, height: 384, roughness: 0.28, metalness: 0.02, transparent: false,
    emissive: pal.screenDay, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: pal.screenDay, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.screenNight, nightEmissiveIntensity: 1.15
  });

  const matRearSpecDecal = makeCanvasDecal('mat_pad_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OPENPOLY STUDIO PAD', 18, 36, w - 36);
    ctx2d.fillStyle = '#9BB0C4';
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('5V USB-C · 6500K CRI 98+', 18, 62, w - 36);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_snow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_body) matByName.mat_pad_body.color.set(p.body);
    if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
    if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_paper) matByName.mat_pad_paper.color.set(p.paper);
    if (matByName.mat_pad_stylus) matByName.mat_pad_stylus.color.set(p.stylus);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
    if (matByName.mat_pad_screen_decal) {
      setDayEmissive(matByName.mat_pad_screen_decal, p.screenDay, 0.32);
      setNightEmissive(matByName.mat_pad_screen_decal, p.screenNight, 1.15);
    }
  });

  const chassisGeo = makeRecessedPanel(L.padW, L.baseH, L.padD, L.bezelW, L.recessD, 0.008 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('pad_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.003 * S, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const diffuserGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.008 * S, L.innerD - 0.006 * S, 0.003 * S, 1, L.smoothVal);
  const diffuserMesh = markNamedPart(makeMesh('pad_diffuser_plate', diffuserGeo, matDiffuser));
  diffuserMesh.position.set(0, L.cavityY + 0.004 * S, 0);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  mountSurfaceDecal('pad_tracing_decal', diffuserMesh, matScreenDecal, [L.innerW - 0.016 * S, L.innerD - 0.016 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const footGeo = makeRoundedBox(0.052 * S, L.footH, 0.044 * S, 0.006 * S, 1, L.smoothVal);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.72, 0.036 * S, 0.007 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pad_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.padW * 0.5 - 0.046 * S), L.footH * 0.5, sz * (L.padD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`pad_corner_bumper_${tag}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.padW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.44, sz * (L.padD * 0.5 - 0.012 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const rearRiserGeo = makeRoundedBox(L.padW * 0.72, L.footH + 0.006 * S, 0.034 * S, 0.006 * S, 1, L.smoothVal);
  const rearRiser = markNamedPart(makeMesh('pad_rear_riser_bar', rearRiserGeo, matFrame));
  rearRiser.position.set(0, (L.footH + 0.006 * S) * 0.5, -L.padD * 0.5 + 0.042 * S);
  animGroup.add(rearRiser);
  rearRiserGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.padW * 0.42, L.baseH * 0.56, 0.014 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('pad_rear_vent_panel', rearVentGeo, matFrame));
  rearVent.position.set(-L.padW * 0.14, L.footH + L.baseH * 0.48, -L.padD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const usbcHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, L.smoothVal));
  const usbcHousing = markNamedPart(makeMesh('pad_usbc_housing', usbcHousingGeo, matFrame));
  usbcHousing.position.set(L.padW * 0.24, L.footH + L.baseH * 0.48, -L.padD * 0.5 - 0.004 * S);
  animGroup.add(usbcHousing);
  usbcHousingGeo.dispose();

  const usbcLed = makeMesh('pad_usbc_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
  usbcLed.position.set(L.padW * 0.24 + 0.034 * S, L.footH + L.baseH * 0.48, -L.padD * 0.5 - 0.004 * S);
  animGroup.add(usbcLed);

  mountSurfaceDecal('pad_rear_spec_decal', chassisMesh, matRearSpecDecal, [0.11 * S, 0.022 * S], {
    face: '-z',
    offsetUV: [-L.padW * 0.14, 0],
    surfaceOffset: 0.0065 * S,
    parent: animGroup
  });

  const ctrlStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.006 * S, 0.022 * S, 0.003 * S, 1, L.smoothVal));
  const ctrlStrip = markNamedPart(makeMesh('pad_control_strip', ctrlStripGeo, matFrame));
  ctrlStrip.position.set(-L.padW * 0.28, L.topY + 0.001 * S, L.padD * 0.5 - L.bezelW * 0.5);
  animGroup.add(ctrlStrip);
  ctrlStripGeo.dispose();

  const touchBtnGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.003 * S, 10);
  for (const [bIdx, bxOff] of [[-0.034 * S, 1], [0, 2], [0.034 * S, 3]].map(([off, idx]) => [idx, off])) {
    const btn = makeMesh(`pad_touch_btn_${bIdx}`, touchBtnGeo, matGlow, false);
    btn.position.set(-L.padW * 0.28 + bxOff, L.topY + 0.0045 * S, L.padD * 0.5 - L.bezelW * 0.5);
    animGroup.add(btn);
  }
  touchBtnGeo.dispose();

  const rKnob = 0.014 * S;
  const dimmerCollarGeo = makeLatheProfile([[0, 0], [rKnob * 1.15, 0], [rKnob * 1.15, 0.008 * S], [0, 0.008 * S]], 12);
  const dimmerCollar = makeMesh('pad_dimmer_collar', dimmerCollarGeo, matFrame);
  dimmerCollar.rotation.z = -Math.PI * 0.5;
  dimmerCollar.position.set(L.padW * 0.5 - 0.002 * S, L.footH + L.baseH * 0.50, -L.padD * 0.26);
  animGroup.add(dimmerCollar);
  dimmerCollarGeo.dispose();

  const dimmerKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rKnob * 0.92, 0], [rKnob, 0.004 * S], [rKnob, 0.016 * S], [rKnob * 0.82, 0.020 * S], [0, 0.020 * S]
  ], 14));
  const dimmerKnob = markNamedPart(makeMesh('pad_dimmer_knob', dimmerKnobGeo, matHardware));
  dimmerKnob.rotation.z = -Math.PI * 0.5;
  dimmerKnob.position.set(L.padW * 0.5 + 0.005 * S, L.footH + L.baseH * 0.50, -L.padD * 0.26);
  animGroup.add(dimmerKnob);
  dimmerKnobGeo.dispose();

  const rHinge = 0.0085 * S;
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [rHinge, -0.022 * S], [rHinge, 0.022 * S], [0, 0.022 * S]
  ], 10));
  for (const [hTag, hx] of [['l', L.padW * 0.30], ['r', -L.padW * 0.30]]) {
    const knuckle = markNamedPart(makeMesh(`pad_hinge_knuckle_${hTag}`, hingeGeo, matHardware));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const coverW = L.padW * 0.92;
  const coverD = L.padD * 0.90;
  const railW = 0.018 * S;
  const railH = 0.010 * S;

  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, 0.012 * S, 0.028 * S, 0.004 * S, 1, L.smoothVal));
  const clampBar = markNamedPart(makeMesh('lid_clamp_bar', clampBarGeo, matFrame));
  clampBar.position.set(0, railH * 0.5, 0.014 * S);
  lidOffset.add(clampBar);
  clampBarGeo.dispose();

  const rPeg = 0.0042 * S;
  const pegGeo = makeLatheProfile([[0, 0], [rPeg, 0], [rPeg * 0.85, 0.009 * S], [0, 0.009 * S]], 8);
  for (const [pIdx, px] of [[1, -coverW * 0.24], [2, 0], [3, coverW * 0.24]]) {
    const peg = makeMesh(`lid_peg_${pIdx}`, pegGeo, matHardware);
    peg.position.set(px, 0.011 * S, 0.014 * S);
    lidOffset.add(peg);
  }
  pegGeo.dispose();

  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, railH, railW, 0.003 * S, 1, L.smoothVal));
  const frontRail = makeMesh('lid_rail_front', frontRailGeo, matFrame);
  frontRail.position.set(0, railH * 0.5, coverD - railW * 0.5);
  lidOffset.add(frontRail);
  frontRailGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, coverD - 0.028 * S - railW + 0.004 * S, 0.003 * S, 1, L.smoothVal));
  for (const [sTag, sx] of [['l', coverW * 0.5 - railW * 0.5], ['r', -coverW * 0.5 + railW * 0.5]]) {
    const sRail = makeMesh(`lid_rail_${sTag}`, sideRailGeo, matFrame);
    sRail.position.set(sx, railH * 0.5, (coverD + 0.014 * S) * 0.5);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const shieldGeo = makeRoundedBox(coverW - railW * 2 - 0.002 * S, 0.0035 * S, coverD - 0.028 * S - railW - 0.002 * S, 0.001 * S, 1, L.smoothVal);
  const shieldMesh = markNamedPart(makeMesh('lid_acrylic_shield', shieldGeo, matGlass, false));
  shieldMesh.position.set(0, railH * 0.5, (coverD + 0.014 * S) * 0.5);
  lidOffset.add(shieldMesh);
  shieldGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, L.smoothVal));
  const lidHandle = makeMesh('lid_lift_tab', lidHandleGeo, matHardware);
  lidHandle.position.set(0, railH * 0.5, coverD + 0.004 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  if (hasTracingKit) {
    const sheetGeo = makeRoundedBox(L.innerW * 0.78, 0.0022 * S, L.innerD * 0.80, 0.0008 * S, 1, 2.2);
    const sheetMesh = markNamedPart(makeMesh('kit_tracing_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(-0.010 * S, L.diffuserTopY + 0.0038 * S, 0.008 * S);
    sheetMesh.rotation.y = 0.042;
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const rPuck = 0.013 * S;
    const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rPuck, 0], [rPuck, 0.0045 * S], [rPuck * 0.72, 0.0062 * S], [0, 0.0062 * S]
    ], 12));
    for (const [mTag, mx, mz] of [['l', L.innerW * 0.28, -L.innerD * 0.28], ['r', -L.innerW * 0.30, -L.innerD * 0.26]]) {
      const puck = makeMesh(`kit_magnet_puck_${mTag}`, puckGeo, matHardware);
      puck.position.set(mx, L.diffuserTopY + 0.0048 * S, mz);
      animGroup.add(puck);
    }
    puckGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, L.padD * 0.54, 0.005 * S, 1, L.smoothVal));
    const cradle = markNamedPart(makeMesh('kit_pen_cradle', cradleGeo, matFrame));
    cradle.position.set(L.padW * 0.5 + 0.010 * S, L.footH + L.baseH * 0.42, 0.04 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const rStylus = 0.0068 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [rStylus * 0.85, 0], [rStylus, 0.012 * S], [rStylus, 0.115 * S], [rStylus * 0.78, 0.132 * S], [0, 0.132 * S]
    ], 10);
    const stylusBarrel = markNamedPart(makeMesh('kit_stylus_barrel', barrelGeo, matStylus));
    stylusBarrel.rotation.x = Math.PI * 0.5;
    stylusBarrel.position.set(L.padW * 0.5 + 0.014 * S, L.footH + L.baseH * 0.42 + 0.012 * S, -0.025 * S);
    animGroup.add(stylusBarrel);
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([[0, 0], [rStylus * 1.12, 0], [rStylus * 1.12, 0.036 * S], [0, 0.036 * S]], 10);
    const stylusGrip = makeMesh('kit_stylus_grip', gripGeo, matRubber);
    stylusGrip.rotation.x = Math.PI * 0.5;
    stylusGrip.position.set(L.padW * 0.5 + 0.014 * S, L.footH + L.baseH * 0.42 + 0.012 * S, 0.062 * S);
    animGroup.add(stylusGrip);
    gripGeo.dispose();

    const nibGeo = makeLatheProfile([[0, 0], [rStylus * 0.75, 0], [rStylus * 0.16, 0.022 * S], [0, 0.024 * S]], 8);
    const stylusNib = makeMesh('kit_stylus_nib', nibGeo, matHardware);
    stylusNib.rotation.x = Math.PI * 0.5;
    stylusNib.position.set(L.padW * 0.5 + 0.014 * S, L.footH + L.baseH * 0.42 + 0.012 * S, 0.105 * S);
    animGroup.add(stylusNib);
    nibGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.diffuserTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.padW * 0.5 + 0.014 * S, L.footH + L.baseH * 0.42 + 0.014 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [L.padW * 0.24, L.footH + L.baseH * 0.48, -L.padD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_light_pad_body',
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