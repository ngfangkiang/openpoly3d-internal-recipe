// Asset: studio_patchbay_rack | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// 19-inch studio patchbay equipment rack with recessed hardware bay, braided patch cables, VU meter bridge, hinged glass door, and sliding utility drawer.
export const meta = {
  id: 'studio_patchbay_rack',
  name: 'Studio Patchbay Rack',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_pro_rig', 'openable_door', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['studio', 'patchbay', 'rack', 'audio', 'hardware', 'synth', 'broadcast', 'creator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of rack cabinet for stacking studio monitors, headphones, or desktop synths',
    interior_socket: 'Inside lower sliding utility drawer for spare adapters, cables, or small gear',
    slot_1: 'Right-flank studio mount hook for hanging headphones or coiled test leads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'analog_walnut', 'broadcast_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackUnits: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasPatchCables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlassDoor: {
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
    }
  },
  presets: {
    default_hero: {
      label: '12U Studio Slate Rack',
      values: { colorway: 'studio_slate', accentColor: '', rackUnits: 12, hasPatchCables: true, hasGlassDoor: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: '8U Open Broadcast Rack',
      values: { colorway: 'broadcast_ivory', accentColor: '', rackUnits: 8, hasPatchCables: false, hasGlassDoor: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: '16U Walnut Mastering Tower',
      values: { colorway: 'analog_walnut', accentColor: '', rackUnits: 16, hasPatchCables: true, hasGlassDoor: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: '14U Night Session Bay',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', rackUnits: 14, hasPatchCables: true, hasGlassDoor: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: '10U Clean Walnut Glass Bay',
      values: { colorway: 'analog_walnut', accentColor: '#FF9E2C', rackUnits: 10, hasPatchCables: false, hasGlassDoor: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_mixing_console',
    'modular_synth_case',
    'studio_monitor_speaker',
    'broadcast_boom_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'analog_walnut', 'broadcast_ivory'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackUnits = clampInt(options.rackUnits, 8, 16, 12);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const hasGlassDoor = options.hasGlassDoor !== undefined ? Boolean(options.hasGlassDoor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackUnits, hasPatchCables, hasGlassDoor, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_slate: {
      body: '#353C47', trim: '#232830', metal: '#B8C4D0', brass: '#D4A24C',
      rubber: '#1E2228', faceDark: '#262B34', glass: '#8FD3F4',
      cableA: '#C93B4B', cableB: '#2F6FD6', cableC: '#E6A832',
      led: '#00E5FF', ledWarm: '#FF9E2C'
    },
    analog_walnut: {
      body: '#7A4F2B', trim: '#2E2825', metal: '#C6CED6', brass: '#E0AE4E',
      rubber: '#24201E', faceDark: '#2A2726', glass: '#A2D6E8',
      cableA: '#D64545', cableB: '#3B8C5A', cableC: '#F2B83B',
      led: '#FF9E2C', ledWarm: '#3FB950'
    },
    broadcast_ivory: {
      body: '#D8D4C8', trim: '#4A525E', metal: '#C8D2DC', brass: '#CFA049',
      rubber: '#2C313A', faceDark: '#363D48', glass: '#9AD4F2',
      cableA: '#C93B4B', cableB: '#2F6FD6', cableC: '#3B8C5A',
      led: '#00E5FF', ledWarm: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const isWoodBody = colorway === 'analog_walnut';

  const unitH = 0.085;
  const footH = 0.075;
  const plinthH = 0.055;
  const topCapH = 0.048;
  const rackW = 0.64;
  const rackD = 0.56;
  const wallT = 0.042;
  const recessD = 0.135;
  const innerW = rackW - wallT * 2;
  const drawerBayH = 0.215;
  const dividerH = 0.028;
  const upperBayH = rackUnits * unitH;
  const cabH = drawerBayH + dividerH + upperBayH + wallT * 2;
  const cabBotY = footH + plinthH;
  const cabMidY = cabBotY + cabH * 0.5;
  const totalH = cabBotY + cabH + topCapH;
  const cabFrontZ = rackD * 0.5;
  const cabBackZ = -rackD * 0.5;
  const faceZ = cabFrontZ - 0.078;
  const drawerW = innerW - 0.024;
  const drawerH = drawerBayH - 0.024;
  const drawerD = 0.36;
  const drawerStroke = 0.24;
  const drawerCenterY = cabBotY + wallT + drawerBayH * 0.5;
  const upperBayBotY = cabBotY + wallT + drawerBayH + dividerH;
  const upperBayTopY = upperBayBotY + upperBayH;
  const patchbayCount = rackUnits >= 14 ? 4 : (rackUnits >= 10 ? 3 : 2);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    unitH, footH, plinthH, topCapH, rackW, rackD, wallT, recessD, innerW,
    drawerBayH, dividerH, upperBayH, cabH, cabBotY, cabMidY, totalH,
    cabFrontZ, cabBackZ, faceZ, drawerW, drawerH, drawerD, drawerStroke,
    drawerCenterY, upperBayBotY, upperBayTopY, patchbayCount, smoothVal
  });

  const matBody = makeMat('mat_rack_body', isWoodBody ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWoodBody ? 0.72 : 0.56,
    metalness: isWoodBody ? 0.03 : 0.18,
    microKind: isWoodBody ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.36, microKind: 'metal', hdrMetalness: 0.72
  });
  const matFaceDark = makeMat('mat_rack_face_dark', 'secondary_trim', {
    color: pal.faceDark, roughness: 0.48, metalness: 0.32, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCableA = makeMat('mat_rack_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matCableB = makeMat('mat_rack_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matCableC = makeMat('mat_rack_cable_c', 'cloth_accent', {
    color: pal.cableC, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_rack_led_warm', 'emissive_core', {
    color: pal.ledWarm, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledWarm, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.ledWarm, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ledWarm, nightEmissiveIntensity: 1.25
  });

  const matVuDecal = makeCanvasDecal('mat_rack_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B485A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const meters = [
      { cx: w * 0.25, label: 'MAIN BUS L', needleDeg: -18 },
      { cx: w * 0.75, label: 'MAIN BUS R', needleDeg: 8 }
    ];
    for (const m of meters) {
      const mw = w * 0.40;
      const mh = h * 0.72;
      const mx = m.cx - mw * 0.5;
      const my = h * 0.14;
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.fillRect(mx, my, mw, mh);
      ctx2d.strokeStyle = '#1E242E';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(mx, my, mw, mh);
      ctx2d.beginPath();
      ctx2d.arc(m.cx, my + mh * 0.92, mh * 0.68, Math.PI * 1.18, Math.PI * 1.66);
      ctx2d.strokeStyle = '#222830';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(m.cx, my + mh * 0.92, mh * 0.68, Math.PI * 1.66, Math.PI * 1.82);
      ctx2d.strokeStyle = '#D93848';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
      const rad = (m.needleDeg - 90) * Math.PI / 180;
      ctx2d.beginPath();
      ctx2d.moveTo(m.cx, my + mh * 0.92);
      ctx2d.lineTo(m.cx + Math.cos(rad) * mh * 0.66, my + mh * 0.92 + Math.sin(rad) * mh * 0.66);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E242E';
      ctx2d.font = 'bold 14px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(m.label, m.cx, my + mh * 0.86, mw - 16);
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('48KHz SYNC', w * 0.5, h * 0.56, w * 0.18);
  }, {
    width: 512, height: 128, roughness: 0.18, metalness: 0.08, transparent: false,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.85
  });

  const matStripDecal = makeCanvasDecal('mat_rack_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EDE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A303A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
    const cols = 10;
    const cw = (w - 16) / cols;
    const labels = ['MIC1', 'MIC2', 'PRE3', 'PRE4', 'BUS1', 'BUS2', 'COMP', 'EQ-A', 'FX-L', 'FX-R'];
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < cols; i++) {
      const x = 8 + i * cw;
      if (i > 0) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 4);
        ctx2d.lineTo(x, h - 4);
        ctx2d.strokeStyle = '#9AA3AF';
        ctx2d.lineWidth = 2;
        ctx2d.stroke();
      }
      ctx2d.fillStyle = i % 2 === 0 ? '#232830' : '#B8323F';
      ctx2d.fillText(labels[i], x + cw * 0.5, h * 0.66, cw - 6);
    }
  }, { width: 512, height: 64, roughness: 0.55, metalness: 0.04, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_rack_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PATCHBAY RACK', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('19-IN PRO AUDIO BUS', w * 0.5, 72, w - 32);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('240V AC 50/60Hz 400W', w * 0.5, 102, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_body) matByName.mat_rack_body.color.set(p.body);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_face_dark) matByName.mat_rack_face_dark.color.set(p.faceDark);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_cable_a) matByName.mat_rack_cable_a.color.set(p.cableA);
    if (matByName.mat_rack_cable_b) matByName.mat_rack_cable_b.color.set(p.cableB);
    if (matByName.mat_rack_cable_c) matByName.mat_rack_cable_c.color.set(p.cableC);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.32);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
    if (matByName.mat_rack_led_warm) {
      matByName.mat_rack_led_warm.color.set(p.ledWarm);
      setDayEmissive(matByName.mat_rack_led_warm, p.ledWarm, 0.24);
      setNightEmissive(matByName.mat_rack_led_warm, p.ledWarm, 1.25);
    }
    if (matByName.mat_rack_vu_decal) {
      setDayEmissive(matByName.mat_rack_vu_decal, '#FFE8B8', 0.16);
      setNightEmissive(matByName.mat_rack_vu_decal, '#FFE8B8', 0.85);
    }
  });

  // 1. Plinth & 4 studio leveling/caster feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.040, 0.016], [0.034, 0.036], [0.022, 0.050], [0.032, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.075), 0, sz * (L.rackD * 0.5 - 0.075));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.022, L.plinthH, L.rackD + 0.022, 0.014, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main cabinet chassis with genuine recessed front rack bay
  const cabGeo = makeRecessedPanel(L.rackW, L.cabH, L.rackD, L.wallT, L.recessD, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_cabinet_chassis', cabGeo, matBody));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Top deck cap with recessed ventilation tray & status beacon
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018, L.topCapH, L.rackD + 0.018, 0.014, 2, L.smoothVal));
  const topCap = markNamedPart(makeMesh('rack_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.cabBotY + L.cabH + L.topCapH * 0.5 - 0.004, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topVentGeo = makeRecessedPanel(L.rackW * 0.68, 0.018, L.rackD * 0.54, 0.024, 0.010, 0.004, { upAxis: '+y' });
  const topVent = makeMesh('rack_top_vent_tray', topVentGeo, matFaceDark);
  topVent.position.set(0, L.totalH - 0.004, -0.02);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const ventSlatGeo = makeRoundedBox(L.rackW * 0.56, 0.008, 0.016, 0.003, 1, 2.5);
  for (let vi = 0; vi < 5; vi++) {
    const vz = -0.11 + vi * 0.048;
    const slat = makeMesh(`rack_top_vent_slat_${vi + 1}`, ventSlatGeo, matMetal);
    slat.position.set(0, L.totalH - 0.001, vz);
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const topLedStrip = makeMesh('rack_top_status_strip', makeRoundedBox(0.18, 0.010, 0.014, 0.004, 1, 2.6), matLed, false);
  topLedStrip.position.set(0, L.totalH - 0.018, L.cabFrontZ + 0.006);
  animGroup.add(topLedStrip);

  // Corner bumper guards & recessed side carry handles
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, 0.036, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideGripGeo = makeRecessedPanel(0.026, 0.11, 0.22, 0.018, 0.018, 0.005, { upAxis: sx > 0 ? '+x' : '-x' });
    const sideGrip = makeMesh(`rack_side_handle_bay_${tag}`, sideGripGeo, matTrim);
    sideGrip.position.set(sx * (L.rackW * 0.5 - 0.004), L.cabBotY + L.cabH * 0.64, 0);
    animGroup.add(sideGrip);
    sideGripGeo.dispose();

    makeStrutBetween(
      `rack_side_handle_bar_${tag}`,
      [sx * (L.rackW * 0.5 + 0.004), L.cabBotY + L.cabH * 0.64, -0.075],
      [sx * (L.rackW * 0.5 + 0.004), L.cabBotY + L.cabH * 0.64, 0.075],
      0.010, matMetal, { parent: animGroup, embed: 0.008 }
    );

    for (const sy of [L.cabBotY + 0.024, L.cabBotY + L.cabH - 0.024]) {
      for (const sz of [-1, 1]) {
        const b = makeMesh(`rack_bumper_${tag}_${sy > L.cabMidY ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, bumperGeo, matRubber);
        b.position.set(sx * (L.rackW * 0.5 - 0.006), sy, sz * (L.rackD * 0.5 - 0.006));
        animGroup.add(b);
      }
    }
  }
  bumperGeo.dispose();

  // Asymmetric right-flank studio headphone / test-lead hook (hero asymmetry)
  const sideHookBase = makeMesh('rack_side_hook_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.09, 0.06, 0.006, 1, 2.5)), matTrim);
  sideHookBase.position.set(-L.rackW * 0.5 - 0.006, L.cabBotY + L.cabH * 0.78, 0.06);
  animGroup.add(sideHookBase);
  makeStrutBetween(
    'rack_side_hook_arm',
    [-L.rackW * 0.5 - 0.008, L.cabBotY + L.cabH * 0.78, 0.06],
    [-L.rackW * 0.5 - 0.068, L.cabBotY + L.cabH * 0.79, 0.06],
    0.009, matBrass, { parent: animGroup, embed: 0.008 }
  );

  // 3. Rear service face (-Z) — louvered vents, cooling fan grilles, IEC power bus, spec plate
  const rearBayGeo = makeRecessedPanel(L.innerW * 0.92, L.cabH * 0.84, 0.036, 0.028, 0.022, 0.006, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rack_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.cabMidY, L.cabBackZ - 0.006);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearLouverGeo = makeRoundedBox(L.innerW * 0.74, 0.014, 0.018, 0.004, 1, 2.6);
  for (let li = 0; li < 6; li++) {
    const ly = L.cabBotY + L.cabH * 0.54 + li * 0.044;
    const louver = makeMesh(`rack_rear_louver_${li + 1}`, rearLouverGeo, matFaceDark);
    louver.position.set(0, ly, L.cabBackZ - 0.010);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  rearLouverGeo.dispose();

  const rFan = 0.072;
  const fanRingGeo = new THREE.TorusGeometry(rFan, 0.009, 8, 16);
  const fanHubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.016, 10);
  for (const [fi, fx] of [[1, -0.11], [2, 0.11]]) {
    const fanRing = makeMesh(`rack_rear_fan_ring_${fi}`, fanRingGeo, matMetal);
    fanRing.position.set(fx, L.cabBotY + L.cabH * 0.34, L.cabBackZ - 0.014);
    const fanHub = makeMesh(`rack_rear_fan_hub_${fi}`, fanHubGeo, matRubber);
    fanHub.rotation.x = Math.PI / 2;
    fanHub.position.set(fx, L.cabBotY + L.cabH * 0.34, L.cabBackZ - 0.012);
    animGroup.add(fanRing, fanHub);
  }
  fanRingGeo.dispose();
  fanHubGeo.dispose();

  const rearPdu = markNamedPart(makeMesh('rack_rear_pdu_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.78, 0.075, 0.042, 0.008, 2, 2.5)), matFaceDark));
  rearPdu.position.set(0, L.cabBotY + 0.14, L.cabBackZ - 0.018);
  animGroup.add(rearPdu);

  const rearPowerSwitch = makeMesh('rack_rear_power_switch', makeRoundedBox(0.036, 0.026, 0.018, 0.004, 1, 2.5), matLedWarm, false);
  rearPowerSwitch.position.set(L.innerW * 0.28, L.cabBotY + 0.14, L.cabBackZ - 0.038);
  animGroup.add(rearPowerSwitch);

  makeStrutBetween(
    'rack_rear_cable_bar',
    [-L.innerW * 0.38, L.cabBotY + 0.22, L.cabBackZ - 0.036],
    [L.innerW * 0.38, L.cabBotY + 0.22, L.cabBackZ - 0.036],
    0.008, matMetal, { parent: animGroup, embed: 0.010 }
  );

  const rearPlateFrame = makeMesh('rack_rear_spec_frame', makeRoundedBox(0.20, 0.10, 0.012, 0.003, 1, 2.5), matMetal);
  rearPlateFrame.position.set(0, L.cabBotY + L.cabH * 0.86, L.cabBackZ - 0.012);
  animGroup.add(rearPlateFrame);
  mountSurfaceDecal('rack_rear_spec_decal', rearPlateFrame, matRearPlateDecal, [0.185, 0.088], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 4. Internal rack rails & divider shelf between upper patchbay zone and lower utility drawer
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.upperBayH + 0.012, 0.022, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`rack_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.innerW * 0.5 - 0.013), L.upperBayBotY + L.upperBayH * 0.5, L.faceZ - 0.008);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const dividerShelf = markNamedPart(makeMesh('rack_bay_divider', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008, L.dividerH, L.recessD + 0.04, 0.006, 1, 2.5)), matTrim));
  dividerShelf.position.set(0, L.upperBayBotY - L.dividerH * 0.5, L.cabFrontZ - L.recessD * 0.5);
  animGroup.add(dividerShelf);

  // 5. Rackmount hardware modules inside the upper bay (top-down layout)
  const modW = L.innerW - 0.012;
  const rScrew = 0.0075;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.010, 6);
  const rLed = 0.007;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const rKnob = 0.019;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.08, 0], [rKnob, 0.010], [rKnob * 0.88, 0.026], [0, 0.028]
  ], 10);

  let cursorY = L.upperBayTopY - 0.010;

  // 5A. Top 2U VU Meter & Master Telemetry Bridge
  const vuH = L.unitH * 2 - 0.010;
  const vuY = cursorY - vuH * 0.5;
  cursorY -= L.unitH * 2;
  const vuPanel = markNamedPart(makeMesh('rack_vu_bridge', bakeConvexEdgeHighlight(makeRoundedBox(modW, vuH, 0.036, 0.007, 2, 2.5)), matMetal));
  vuPanel.position.set(0, vuY, L.faceZ);
  animGroup.add(vuPanel);

  const vuScreenFrame = makeMesh('rack_vu_screen_frame', makeRoundedBox(modW * 0.64, vuH * 0.72, 0.016, 0.005, 1, 2.5), matTrim);
  vuScreenFrame.position.set(0, vuY, L.faceZ + 0.014);
  animGroup.add(vuScreenFrame);
  mountSurfaceDecal('rack_vu_screen_decal', vuScreenFrame, matVuDecal, [modW * 0.60, vuH * 0.64], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const k = makeMesh(`rack_vu_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    k.rotation.x = Math.PI / 2;
    k.position.set(sx * (modW * 0.39), vuY - 0.012, L.faceZ + 0.016);
    animGroup.add(k);

    const statusLed = makeMesh(`rack_vu_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, sx > 0 ? matLed : matLedWarm, false);
    statusLed.position.set(sx * (modW * 0.39), vuY + 0.034, L.faceZ + 0.020);
    animGroup.add(statusLed);

    const scr = makeMesh(`rack_vu_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matTrim);
    scr.rotation.x = Math.PI / 2;
    scr.position.set(sx * (modW * 0.468), vuY, L.faceZ + 0.018);
    animGroup.add(scr);
  }

  // 5B. Stacked 2U Dual-Row TT/Bantam Patchbay Modules
  const jackPositions = [];
  const rJack = 0.0095;
  const jackCollarGeo = new THREE.CylinderGeometry(rJack, rJack * 1.06, 0.012, 8);
  const jackHoleGeo = new THREE.CylinderGeometry(rJack * 0.56, rJack * 0.56, 0.014, 6);
  const pbH = L.unitH * 2 - 0.012;

  for (let b = 0; b < L.patchbayCount; b++) {
    const bayY = cursorY - pbH * 0.5;
    cursorY -= L.unitH * 2;
    const pbPanel = markNamedPart(makeMesh(`rack_patchbay_${b + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(modW, pbH, 0.034, 0.006, 2, 2.5)), matFaceDark));
    pbPanel.position.set(0, bayY, L.faceZ);
    animGroup.add(pbPanel);

    const stripBacking = makeMesh(`rack_scribble_strip_${b + 1}`, makeRoundedBox(modW * 0.84, 0.028, 0.008, 0.002, 1, 2.6), matMetal);
    stripBacking.position.set(0, bayY + pbH * 0.28, L.faceZ + 0.016);
    animGroup.add(stripBacking);
    mountSurfaceDecal(`rack_scribble_decal_${b + 1}`, stripBacking, matStripDecal, [modW * 0.82, 0.024], {
      face: '+z', surfaceOffset: 0.0042, parent: animGroup
    });

    const cols = 10;
    const spanX = modW * 0.78;
    const bayRowCoords = [];
    for (let row = 0; row < 2; row++) {
      const jy = bayY - 0.004 - row * 0.034;
      for (let col = 0; col < cols; col++) {
        const jx = -spanX * 0.5 + (col / (cols - 1)) * spanX;
        const collar = makeMesh(`rack_pb${b + 1}_j_${row}_${col}`, jackCollarGeo, row === 0 ? matMetal : matBrass);
        collar.rotation.x = Math.PI / 2;
        collar.position.set(jx, jy, L.faceZ + 0.018);
        const hole = makeMesh(`rack_pb${b + 1}_h_${row}_${col}`, jackHoleGeo, matRubber, false);
        hole.rotation.x = Math.PI / 2;
        hole.position.set(jx, jy, L.faceZ + 0.020);
        animGroup.add(collar, hole);
        bayRowCoords.push([jx, jy, L.faceZ + 0.022]);
      }
    }
    jackPositions.push(bayRowCoords);

    const bayLed = makeMesh(`rack_pb${b + 1}_led`, ledGeo, b % 2 === 0 ? matLed : matLedWarm, false);
    bayLed.position.set(-modW * 0.445, bayY + pbH * 0.28, L.faceZ + 0.020);
    animGroup.add(bayLed);

    for (const sx of [-1, 1]) {
      const scr = makeMesh(`rack_pb${b + 1}_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
      scr.rotation.x = Math.PI / 2;
      scr.position.set(sx * (modW * 0.468), bayY, L.faceZ + 0.017);
      animGroup.add(scr);
    }
  }
  jackCollarGeo.dispose();
  jackHoleGeo.dispose();

  // 5C. Lower Analog Preamp / Power Conditioner Unit (fills remaining space above divider)
  const remH = cursorY - L.upperBayBotY - 0.010;
  if (remH >= 0.075) {
    const preH = Math.min(remH, L.unitH * 2 - 0.012);
    const preY = L.upperBayBotY + 0.008 + preH * 0.5;
    const prePanel = markNamedPart(makeMesh('rack_preamp_unit', bakeConvexEdgeHighlight(makeRoundedBox(modW, preH, 0.036, 0.007, 2, 2.5)), matMetal));
    prePanel.position.set(0, preY, L.faceZ);
    animGroup.add(prePanel);

    for (let ki = 0; ki < 4; ki++) {
      const kx = -modW * 0.30 + ki * (modW * 0.16);
      const k = makeMesh(`rack_preamp_knob_${ki + 1}`, knobGeo, ki % 2 === 0 ? matTrim : matBrass);
      k.rotation.x = Math.PI / 2;
      k.position.set(kx, preY, L.faceZ + 0.016);
      animGroup.add(k);
    }
    const pwrLed = makeMesh('rack_preamp_pwr_led', ledGeo, matLed, false);
    pwrLed.position.set(modW * 0.34, preY, L.faceZ + 0.020);
    animGroup.add(pwrLed);
  }
  knobGeo.dispose();
  screwGeo.dispose();
  ledGeo.dispose();

  // 6. Braided Hanging Patch Cables & TRS Plugs (structure knob: hasPatchCables)
  if (hasPatchCables && jackPositions.length >= 2) {
    const plugGeo = makeLatheProfile([
      [0, 0], [0.0085, 0], [0.0095, 0.018], [0.0075, 0.028], [0, 0.030]
    ], 8);
    const cableMats = [matCableA, matCableB, matCableC];
    const routes = [
      [0, 1, 1, 13, 0.042, 0.038],
      [0, 4, 1, 8, 0.048, 0.034],
      [0, 16, 1, 18, 0.038, 0.036],
      [0, 7, 1, 15, 0.044, 0.040]
    ];
    if (jackPositions.length >= 3) {
      routes.push([1, 2, 2, 11, 0.046, 0.038]);
      routes.push([1, 17, 2, 6, 0.040, 0.035]);
    }
    const rCable = 0.0058;
    for (let ri = 0; ri < routes.length; ri++) {
      const [bA, idxA, bB, idxB, droopY, bulgeZ] = routes[ri];
      const pA = jackPositions[bA][idxA];
      const pB = jackPositions[bB][idxB];
      const cMat = cableMats[ri % cableMats.length];

      for (const [pi, pt] of [[1, pA], [2, pB]]) {
        const plug = makeMesh(`rack_patch_plug_${ri + 1}_${pi}`, plugGeo, matBrass);
        plug.rotation.x = Math.PI / 2;
        plug.position.set(pt[0], pt[1], pt[2] - 0.008);
        animGroup.add(plug);
      }

      const midX = (pA[0] + pB[0]) * 0.5;
      const lowY = Math.min(pA[1], pB[1]) - droopY;
      const zOut = Math.min(L.cabFrontZ - 0.018, pA[2] + bulgeZ);
      const pts = [
        [pA[0], pA[1], pA[2] + 0.016],
        [pA[0] * 0.72 + midX * 0.28, (pA[1] + lowY) * 0.5, zOut],
        [midX, lowY, zOut + 0.004],
        [pB[0] * 0.72 + midX * 0.28, (pB[1] + lowY) * 0.5, zOut],
        [pB[0], pB[1], pB[2] + 0.016]
      ];
      const cordGeo = makeTaperedTube(pts, rCable, 14, 6, { capEnds: true });
      const cord = markNamedPart(makeMesh(`rack_patch_cable_${ri + 1}`, cordGeo, cMat));
      animGroup.add(cord);
      cordGeo.dispose();
    }
    plugGeo.dispose();

    // Spare looped patch cable draped on the right-flank side hook
    const hookX = -L.rackW * 0.5 - 0.048;
    const hookY = L.cabBotY + L.cabH * 0.785;
    const sparePts = [
      [hookX, hookY - 0.16, 0.032],
      [hookX - 0.008, hookY - 0.08, 0.036],
      [hookX, hookY + 0.006, 0.060],
      [hookX - 0.008, hookY - 0.08, 0.084],
      [hookX, hookY - 0.16, 0.088]
    ];
    const spareGeo = makeTaperedTube(sparePts, 0.0062, 12, 6, { capEnds: true });
    const spareCord = makeMesh('rack_side_spare_cable', spareGeo, matCableA);
    animGroup.add(spareCord);
    spareGeo.dispose();
  }

  // 7. Lower Sliding Utility Drawer (prismatic_slide, sits cleanly below the upper door bay)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.cabFrontZ - 0.024], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.76, 0.006, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('rack_drawer_box', drawerBoxGeo, matFaceDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010, L.drawerBayH - 0.012, 0.024, 0.007, 2, 2.5));
  const drawerFace = markNamedPart(makeMesh('rack_drawer_front', drawerFaceGeo, matTrim));
  drawerFace.position.set(0, 0, 0.008);
  drawerOff.add(drawerFace);
  drawerFaceGeo.dispose();

  makeStrutBetween('rack_drawer_handle', [-0.11, 0, 0.036], [0.11, 0, 0.036], 0.009, matMetal, { parent: drawerOff });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`rack_drawer_post_${sx > 0 ? 'l' : 'r'}`, [sx * 0.095, 0, 0.016], [sx * 0.095, 0, 0.036], 0.007, matMetal, { parent: drawerOff, embed: 0.006 });
  }

  // Interior coiled spare cable & adapter inside drawer cavity
  const coilGeo = new THREE.TorusGeometry(0.058, 0.009, 8, 16);
  const coilMesh = makeMesh('rack_drawer_spare_coil', coilGeo, matCableB);
  coilMesh.rotation.x = Math.PI / 2;
  coilMesh.position.set(-0.08, -L.drawerH * 0.24, -L.drawerD * 0.42);
  const adapterBox = makeMesh('rack_drawer_adapter', makeRoundedBox(0.09, 0.038, 0.07, 0.008, 1, 2.5), matBrass);
  adapterBox.position.set(0.10, -L.drawerH * 0.20, -L.drawerD * 0.46);
  drawerOff.add(coilMesh, adapterBox);
  coilGeo.dispose();

  // 8. Articulated Hinged Tinted-Glass Access Door (structure knob: hasGlassDoor)
  if (hasGlassDoor) {
    const doorW = L.innerW + 0.020;
    const doorH = L.upperBayH + 0.018;
    const doorY = L.upperBayBotY + L.upperBayH * 0.5;
    const hingeX = -doorW * 0.5;
    const frameBar = 0.034;

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, doorY, L.cabFrontZ + 0.010], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBar, doorH, 0.024, 0.006, 2, 2.5));
    const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - frameBar * 2 + 0.010, frameBar, 0.024, 0.006, 2, 2.5));
    const leftStile = makeMesh('rack_door_stile_l', stileGeo, matTrim);
    leftStile.position.set(frameBar * 0.5, 0, 0);
    const rightStile = makeMesh('rack_door_stile_r', stileGeo, matTrim);
    rightStile.position.set(doorW - frameBar * 0.5, 0, 0);
    const topRail = makeMesh('rack_door_rail_top', railBarGeo, matTrim);
    topRail.position.set(doorW * 0.5, doorH * 0.5 - frameBar * 0.5, 0);
    const botRail = makeMesh('rack_door_rail_bot', railBarGeo, matTrim);
    botRail.position.set(doorW * 0.5, -doorH * 0.5 + frameBar * 0.5, 0);
    doorOff.add(leftStile, rightStile, topRail, botRail);
    stileGeo.dispose();
    railBarGeo.dispose();

    const glassPaneGeo = makeRoundedBox(doorW - frameBar * 1.85, doorH - frameBar * 1.85, 0.008, 0.003, 1, 2.5);
    const glassPane = markNamedPart(makeMesh('rack_door_glass', glassPaneGeo, matGlass, false));
    glassPane.position.set(doorW * 0.5, 0, 0);
    doorOff.add(glassPane);
    glassPaneGeo.dispose();

    // Door pull handle & brass keylock cylinder on latch stile
    makeStrutBetween('rack_door_handle', [doorW - frameBar * 0.5, -0.09, 0.032], [doorW - frameBar * 0.5, 0.09, 0.032], 0.009, matMetal, { parent: doorOff });
    for (const sy of [-0.075, 0.075]) {
      makeStrutBetween(`rack_door_handle_post_${sy > 0 ? 't' : 'b'}`, [doorW - frameBar * 0.5, sy, 0.008], [doorW - frameBar * 0.5, sy, 0.032], 0.007, matMetal, { parent: doorOff, embed: 0.006 });
    }
    const lockGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.014, 8);
    const doorLock = makeMesh('rack_door_lock', lockGeo, matBrass);
    doorLock.rotation.x = Math.PI / 2;
    doorLock.position.set(doorW - frameBar * 0.5, 0.14, 0.012);
    doorOff.add(doorLock);
    lockGeo.dispose();

    // Twin hinge knuckles bridging cabinet to door pivot
    const knuckleGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.044, 8);
    for (const [hi, hy] of [[1, doorY + doorH * 0.34], [2, doorY - doorH * 0.34]]) {
      const k = makeMesh(`rack_hinge_knuckle_${hi}`, knuckleGeo, matMetal);
      k.position.set(hingeX, hy, L.cabFrontZ + 0.006);
      animGroup.add(k);
    }
    knuckleGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.18, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.rackW * 0.5 - 0.055, L.cabBotY + L.cabH * 0.79, 0.06], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_patchbay_rack',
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