// Asset: laboratory_computer_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Role: Interactive Retro-Scientific Laboratory Computer Terminal (hinge_mechanism)
// Features: Recessed CRT & lower service bay, swinging door, sliding keyboard tray, power lever & side analyzer pod

export const meta = {
  id: 'laboratory_computer_terminal',
  name: 'Laboratory Computer Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_terminal', 'data_console', 'customizable_colorway'],
  sceneTags: ['laboratory', 'computer', 'terminal', 'retro_tech', 'console', 'science', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat deck of the monitor housing for notebooks, beakers, or diagnostic tools',
    slot_1: 'Front magnetic data-cartridge drive bay for insertable lab cassettes',
    interior_socket: 'Inside the hinged lower equipment bay for power cells or server modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_ivory',
      options: ['clinical_ivory', 'aperture_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.70,
      max: 1.12,
      step: 0.04
    },
    hasSideAnalyzer: {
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
      label: 'Clinical Ivory Lab Terminal',
      values: { colorway: 'clinical_ivory', accentColor: '', terminalWidth: 0.86, hasSideAnalyzer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Console',
      values: { colorway: 'aperture_slate', accentColor: '', terminalWidth: 0.70, hasSideAnalyzer: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Mainframe',
      values: { colorway: 'hazard_amber', accentColor: '', terminalWidth: 1.12, hasSideAnalyzer: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Active',
      values: { colorway: 'aperture_slate', accentColor: '#00E5FF', terminalWidth: 0.90, hasSideAnalyzer: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Terminal',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', terminalWidth: 1.02, hasSideAnalyzer: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'magnetic_data_cartridge',
    'laboratory_oscilloscope_unit',
    'ergonomic_lab_stool',
    'biohazard_sample_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_ivory', 'aperture_slate', 'hazard_amber'], 'clinical_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.70, 1.12, 0.86);
  const hasSideAnalyzer = options.hasSideAnalyzer !== undefined ? Boolean(options.hasSideAnalyzer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasSideAnalyzer, openAmount, nightMode, scale: scaleVal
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
    clinical_ivory: {
      body: '#E4DFD3',
      chassis: '#3E4652',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      keyAccent: '#D9534F',
      emissive: '#00E5FF',
      screenBg: '#092428'
    },
    aperture_slate: {
      body: '#5D6878',
      chassis: '#2A303A',
      metal: '#C2CDD8',
      brass: '#C99846',
      keyAccent: '#E07A38',
      emissive: '#39FF9F',
      screenBg: '#08261B'
    },
    hazard_amber: {
      body: '#D89B32',
      chassis: '#343840',
      metal: '#AEB8C4',
      brass: '#E2B44B',
      keyAccent: '#C93B4B',
      emissive: '#FF9E2C',
      screenBg: '#261808'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_ivory;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const baseW = terminalWidth * S;
  const footH = 0.044 * S;
  const plinthH = 0.082 * S;
  const pedH = 0.68 * S;
  const pedD = 0.50 * S;
  const pedZ = -0.02 * S;
  const pedBotY = footH + plinthH;
  const pedCenterY = pedBotY + pedH * 0.5;
  const pedFrontZ = pedZ + pedD * 0.5;
  const pedBackZ = pedZ - pedD * 0.5;
  const bayBorder = 0.056 * S;
  const bayRecess = 0.16 * S;
  const bayW = baseW - bayBorder * 2;
  const bayH = pedH - bayBorder * 2;

  const deskH = 0.105 * S;
  const deskW = baseW + 0.05 * S;
  const deskD = 0.64 * S;
  const deskZ = 0.045 * S;
  const deskCenterY = pedBotY + pedH + deskH * 0.5;
  const deskTopY = pedBotY + pedH + deskH;
  const deskFrontZ = deskZ + deskD * 0.5;

  const drawerY = pedBotY + pedH + 0.012 * S;
  const drawerRestZ = deskFrontZ - 0.14 * S;
  const drawerSlideMax = 0.18 * S;

  const neckH = 0.042 * S;
  const monW = baseW * 0.94;
  const monH = 0.52 * S;
  const monD = 0.44 * S;
  const monZ = -0.03 * S;
  const monBotY = deskTopY + neckH - 0.012 * S;
  const monCenterY = monBotY + monH * 0.5;
  const monTopY = monBotY + monH;
  const monFrontZ = monZ + monD * 0.5;
  const monBackZ = monZ - monD * 0.5;

  const crtW = monW * 0.62;
  const crtH = monH * 0.74;
  const crtX = -monW * 0.14;
  const crtY = monCenterY + 0.012 * S;
  const crtBezelD = 0.076 * S;
  const crtRecess = 0.046 * S;

  const podW = 0.21 * S;
  const podH = 0.36 * S;
  const podD = 0.30 * S;
  const podX = baseW * 0.5 + podW * 0.5 + 0.042 * S;
  const podY = monCenterY - 0.04 * S;
  const podZ = monZ + 0.02 * S;

  const rFoot = 0.038 * S;
  const rDial = 0.068 * S;
  const rKnob = 0.022 * S;
  const rCable = 0.013 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, baseW, footH, plinthH, pedH, pedD, pedZ, pedBotY, pedCenterY, pedFrontZ, pedBackZ,
    bayBorder, bayRecess, bayW, bayH,
    deskH, deskW, deskD, deskZ, deskCenterY, deskTopY, deskFrontZ,
    drawerY, drawerRestZ, drawerSlideMax,
    neckH, monW, monH, monD, monZ, monBotY, monCenterY, monTopY, monFrontZ, monBackZ,
    crtW, crtH, crtX, crtY, crtBezelD, crtRecess,
    podW, podH, podD, podX, podY, podZ,
    rFoot, rDial, rKnob, rCable, rBeacon,
    hasSideAnalyzer
  });

  const smooth = clamp(roleProfile?.smoothness, 2.15, 2.65, 2.32);

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_term_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.78, metalness: 0.08, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_term_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matKeyAccent = makeMat('mat_term_key_accent', 'cloth_accent', {
    color: pal.keyAccent, roughness: 0.50, metalness: 0.04
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_term_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.10)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 20); ctx2d.lineTo(gx, h - 20); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 42) {
      ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LAB-OS v4.2 // BIO-SCAN', 34, 62, w - 68);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('CORE TEMP: 21.4 C   SYNC: OK', 34, 96, w - 68);

    ctx2d.beginPath();
    ctx2d.lineWidth = 5;
    for (let x = 36; x <= w - 36; x += 6) {
      const t = (x - 36) / (w - 72);
      const wave = Math.sin(t * Math.PI * 6) * 44 * Math.sin(t * Math.PI) + Math.cos(t * Math.PI * 14) * 14;
      const y = h * 0.56 + wave;
      if (x === 36) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CH-A: 98.4%   CH-B: NOMINAL', 34, h - 42, w - 68);
  }, {
    width: 512, height: 384, roughness: 0.18, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_term_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 18 + h * 0.6, 0);
      ctx2d.lineTo(sx + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVICE BAY 01', w * 0.5, h * 0.62, w * 0.50);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });

  const matSpecDecal = makeCanvasDecal('mat_term_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MY-LAB TERMINAL MK-IV', 20, 44, w - 40);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('240V AC // 50HZ // MAX 650W', 20, 76, w - 40);
    ctx2d.fillText('S/N: RT-8840-KL', 20, 104, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  const matDialDecal = makeCanvasDecal('mat_term_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#343840';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2A303A';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.65) * rad * 0.70, cy + Math.sin(-0.65) * rad * 0.70);
    ctx2d.stroke();
    ctx2d.fillStyle = '#343840';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', cx, cy + rad * 0.52, rad * 0.9);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.08, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_ivory;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_chassis) matByName.mat_term_chassis.color.set(p.chassis);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_brass) matByName.mat_term_brass.color.set(p.brass);
    if (matByName.mat_term_key_accent) matByName.mat_term_key_accent.color.set(p.keyAccent);
    if (matByName.mat_term_emissive) {
      matByName.mat_term_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_term_emissive, eHex, 0.22);
      setNightEmissive(matByName.mat_term_emissive, eHex, 1.45);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, eHex, 0.35);
      setNightEmissive(matByName.mat_term_screen_decal, eHex, 1.15);
    }
  });

  // 1. Leveling Feet & Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.72, L.footH * 0.58], [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`term_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChassis);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), 0, L.pedZ + sz * (L.pedD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, L.plinthH, L.pedD + 0.036 * S, 0.016 * S, 2, smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('term_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.pedZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Mainframe Pedestal (Hollow Front Bay via makeRecessedPanel)
  const pedGeo = makeRecessedPanel(L.baseW, L.pedH, L.pedD, L.bayBorder, L.bayRecess, 0.016 * S, { face: '+z' });
  const pedMesh = markNamedPart(makeMesh('term_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.pedCenterY, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Internal Server & Power-Cell Rack Units inside recessed bay
  const rackUnitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.048 * S, 0.14 * S, 0.11 * S, 0.010 * S, 1, 2.4));
  const rackHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [ri, ry] of [[-0.14 * S], [0.10 * S]].map((v, i) => [i + 1, v[0]])) {
    const unit = makeMesh(`term_rack_unit_${ri}`, rackUnitGeo, matChassis);
    unit.position.set(0, L.pedCenterY + ry, L.pedFrontZ - L.bayRecess + 0.052 * S);
    animGroup.add(unit);

    const handle = makeMesh(`term_rack_handle_${ri}`, rackHandleGeo, matBrass);
    handle.position.set(-L.bayW * 0.24, L.pedCenterY + ry, L.pedFrontZ - L.bayRecess + 0.114 * S);
    animGroup.add(handle);

    const led = makeMesh(`term_rack_led_${ri}`, ledGeo, matEmissive, false);
    led.position.set(L.bayW * 0.30, L.pedCenterY + ry, L.pedFrontZ - L.bayRecess + 0.108 * S);
    animGroup.add(led);
  }
  rackUnitGeo.dispose();
  rackHandleGeo.dispose();

  // Articulated Lower Service Bay Door (door_l_pivot, hinges on viewer-left -X, opens outward -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5, L.pedCenterY, L.pedFrontZ + 0.004 * S], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorPanelW = L.bayW - 0.012 * S;
  const doorPanelH = L.bayH - 0.012 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.026 * S, 0.009 * S, 1, smooth));
  const doorMesh = markNamedPart(makeMesh('term_service_door', doorGeo, matChassis));
  doorMesh.position.set(L.bayW * 0.5, 0, 0.014 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const doorLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const doorLatch = makeMesh('term_door_latch', doorLatchGeo, matMetal);
  doorLatch.position.set(L.bayW - 0.056 * S, 0.02 * S, 0.032 * S);
  doorLOffset.add(doorLatch);
  doorLatchGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.012 * S, -0.026 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]], 8);
  for (const [hi, hy] of [[1, doorPanelH * 0.30], [2, -doorPanelH * 0.30]]) {
    const kn = makeMesh(`term_door_hinge_${hi}`, hingeKnuckleGeo, matMetal);
    kn.position.set(0, hy, 0.012 * S);
    doorLOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  mountSurfaceDecal('term_door_hazard_stripe', doorMesh, matHazardDecal, [doorPanelW * 0.78, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -doorPanelH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 3. Cantilevered Desk Ledge & Sliding Keyboard Tray (drawer_keyboard_pivot)
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.deskH, L.deskD, 0.020 * S, 2, smooth));
  const deskMesh = markNamedPart(makeMesh('term_desk_ledge', deskGeo, matBody));
  deskMesh.position.set(0, L.deskCenterY, L.deskZ);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.014 * S, 0.026 * S, L.deskD + 0.014 * S, 0.008 * S, 1, 2.5));
  const trimBand = makeMesh('term_desk_trim', trimBandGeo, matChassis);
  trimBand.position.set(0, L.deskCenterY - 0.022 * S, L.deskZ);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_keyboard_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_keyboard_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const kbW = L.baseW * 0.74;
  const kbD = 0.24 * S;
  const kbTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, 0.036 * S, kbD, 0.010 * S, 1, smooth));
  const kbTray = markNamedPart(makeMesh('term_keyboard_tray', kbTrayGeo, matChassis));
  kbTray.position.set(-0.04 * S, 0, 0.06 * S);
  drawerOffset.add(kbTray);
  kbTrayGeo.dispose();

  const keyBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.56, 0.018 * S, kbD * 0.54, 0.005 * S, 1, 2.6));
  const keyBlock = makeMesh('term_keycap_cluster', keyBlockGeo, matBody);
  keyBlock.position.set(-0.12 * S, 0.022 * S, 0.055 * S);
  drawerOffset.add(keyBlock);
  keyBlockGeo.dispose();

  const numPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.20, 0.018 * S, kbD * 0.54, 0.005 * S, 1, 2.6));
  const numPad = makeMesh('term_numpad_cluster', numPadGeo, matMetal);
  numPad.position.set(kbW * 0.20, 0.022 * S, 0.055 * S);
  drawerOffset.add(numPad);
  numPadGeo.dispose();

  const abortKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  const abortKey = makeMesh('term_abort_key', abortKeyGeo, matKeyAccent);
  abortKey.position.set(-kbW * 0.36, 0.024 * S, 0.005 * S);
  drawerOffset.add(abortKey);
  abortKeyGeo.dispose();

  const trackballGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
  const trackball = makeMesh('term_trackball', trackballGeo, matKeyAccent);
  trackball.position.set(kbW * 0.36, 0.024 * S, 0.075 * S);
  drawerOffset.add(trackball);
  trackballGeo.dispose();

  // Articulated Right-Side Main Power Lever (lever_pivot)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.11 * S, 0.009 * S, 1, 2.4));
  const leverBase = makeMesh('term_lever_housing', leverBaseGeo, matChassis);
  leverBase.position.set(L.baseW * 0.5 - 0.072 * S, L.deskTopY + 0.014 * S, L.deskFrontZ - 0.10 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.baseW * 0.5 - 0.072 * S, L.deskTopY + 0.028 * S, L.deskFrontZ - 0.10 * S], {
    role: 'power_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });

  const leverShaftGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.088 * S], [0, 0.088 * S]], 8);
  const leverShaft = makeMesh('term_lever_shaft', leverShaftGeo, matMetal);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const leverKnob = makeMesh('term_lever_knob', leverKnobGeo, matKeyAccent);
  leverKnob.position.set(0, 0.094 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Upper CRT Monitor Housing & Recessed Display
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.84, L.neckH + 0.024 * S, L.monD * 0.80, 0.014 * S, 1, smooth));
  const neckMesh = makeMesh('term_monitor_collar', neckGeo, matChassis);
  neckMesh.position.set(0, L.deskTopY + L.neckH * 0.5, L.monZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const monGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.028 * S, 2, smooth, 0.93));
  const monMesh = markNamedPart(makeMesh('term_monitor_housing', monGeo, matBody));
  monMesh.position.set(0, L.monCenterY, L.monZ);
  animGroup.add(monMesh);
  monGeo.dispose();

  const crtBezelGeo = makeRecessedPanel(L.crtW, L.crtH, L.crtBezelD, 0.036 * S, L.crtRecess, 0.012 * S, { face: '+z' });
  const crtBezel = markNamedPart(makeMesh('term_crt_bezel', crtBezelGeo, matChassis));
  crtBezel.position.set(L.crtX, L.crtY, L.monFrontZ + 0.026 * S);
  animGroup.add(crtBezel);
  crtBezelGeo.dispose();

  mountSurfaceDecal('term_crt_screen', crtBezel, matScreenDecal, [L.crtW - 0.084 * S, L.crtH - 0.084 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.crtRecess,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.crtW - 0.076 * S, L.crtH - 0.076 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const crtGlass = makeMesh('term_crt_glass', glassGeo, matGlass, false);
  crtGlass.position.set(L.crtX, L.crtY, L.monFrontZ + 0.044 * S);
  animGroup.add(crtGlass);
  glassGeo.dispose();

  // Right Fascia: Magnetic Data Cartridge Drive & Status Buttons
  const driveX = L.monW * 0.30;
  const driveBezelGeo = makeRecessedPanel(L.monW * 0.24, 0.16 * S, 0.048 * S, 0.018 * S, 0.028 * S, 0.007 * S, { face: '+z' });
  const driveBezel = markNamedPart(makeMesh('term_tape_drive_bay', driveBezelGeo, matChassis));
  driveBezel.position.set(driveX, L.monCenterY + 0.085 * S, L.monFrontZ + 0.014 * S);
  animGroup.add(driveBezel);
  driveBezelGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  for (const [bi, bx, bMat] of [[1, -0.046 * S, matEmissive], [2, 0, matBrass], [3, 0.046 * S, matKeyAccent]]) {
    const btn = makeMesh(`term_status_btn_${bi}`, btnGeo, bMat, bMat !== matEmissive);
    btn.position.set(driveX + bx, L.monCenterY - 0.065 * S, L.monFrontZ + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const dialKnobGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const [ki, kx] of [[1, -0.038 * S], [2, 0.038 * S]]) {
    const knob = makeMesh(`term_tuner_knob_${ki}`, dialKnobGeo, matMetal);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(driveX + kx, L.monCenterY - 0.135 * S, L.monFrontZ + 0.006 * S);
    animGroup.add(knob);
  }
  dialKnobGeo.dispose();

  // Top-Down Polish: Cooling Vents, Equipment Pad & Lifting Handles
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.56, 0.024 * S, L.monD * 0.54, 0.008 * S, 1, 2.4));
  const topPad = makeMesh('term_top_equipment_pad', topPadGeo, matChassis);
  topPad.position.set(-L.monW * 0.10, L.monTopY + 0.006 * S, L.monZ + 0.02 * S);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, L.monD * 0.58, 0.004 * S, 1, 2.6));
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`term_top_vent_${vi + 1}`, ventGeo, matMetal);
    vent.position.set(L.monW * 0.24 + vi * 0.038 * S, L.monTopY + 0.004 * S, L.monZ);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rail = makeStrutBetween(
      `term_lift_handle_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.monW * 0.44), L.monTopY + 0.042 * S, L.monZ - 0.11 * S],
      [sx * (L.monW * 0.44), L.monTopY + 0.042 * S, L.monZ + 0.11 * S],
      0.011 * S, matMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    void rail;
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `term_lift_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.monW * 0.44), L.monTopY - 0.012 * S, L.monZ + sz * 0.10 * S],
        [sx * (L.monW * 0.44), L.monTopY + 0.044 * S, L.monZ + sz * 0.10 * S],
        0.011 * S, matMetal, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
      const bolt = makeMesh(`term_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.deskTopY + 0.004 * S, L.deskZ + sz * (L.deskD * 0.5 - 0.038 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 5. Back-3/4 Polish: Rear Cooling Radiator, Spec Plate & Power Conduit Cables
  const rearGrilleGeo = makeRecessedPanel(L.baseW * 0.66, 0.34 * S, 0.056 * S, 0.026 * S, 0.032 * S, 0.008 * S, { face: '-z' });
  const rearGrille = markNamedPart(makeMesh('term_rear_radiator', rearGrilleGeo, matChassis));
  rearGrille.position.set(0, L.pedCenterY + 0.04 * S, L.pedBackZ - 0.018 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.25 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (let fi = -3; fi <= 3; fi++) {
    const fin = makeMesh(`term_rear_fin_${fi + 4}`, finGeo, matMetal);
    fin.position.set(fi * (L.baseW * 0.078), L.pedCenterY + 0.04 * S, L.pedBackZ - 0.026 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('term_rear_spec_plate', monMesh, matSpecDecal, [L.monW * 0.44, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.05 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  for (const [ci, cx] of [[1, -L.monW * 0.22], [2, L.monW * 0.22]]) {
    const cablePts = [
      [cx, L.monCenterY - 0.10 * S, L.monBackZ + 0.025 * S],
      [cx, L.monCenterY - 0.14 * S, L.monBackZ - 0.09 * S],
      [cx * 0.88, L.deskCenterY - 0.04 * S, L.pedBackZ - 0.12 * S],
      [cx * 0.82, L.pedCenterY + 0.16 * S, L.pedBackZ + 0.025 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
    const cable = makeMesh(`term_rear_cable_${ci}`, cableGeo, ci === 1 ? matChassis : matBrass);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 6. Hero Asymmetry: Optional Side Diagnostic Analyzer Pod (+X)
  let podMesh = null;
  if (L.hasSideAnalyzer) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.020 * S, 2, smooth));
    podMesh = markNamedPart(makeMesh('term_side_analyzer_pod', podGeo, matBody));
    podMesh.position.set(L.podX, L.podY, L.podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    for (const [si, sy] of [[1, L.podY + 0.10 * S], [2, L.podY - 0.10 * S]]) {
      makeStrutBetween(
        `term_pod_bracket_${si}`,
        [L.monW * 0.5 - 0.03 * S, sy, L.podZ],
        [L.podX - L.podW * 0.5 + 0.03 * S, sy, L.podZ],
        0.018 * S, matMetal, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const dialBezelGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.026 * S],
      [L.rDial * 0.88, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(16, 10));
    const dialBezel = markNamedPart(makeMesh('term_analyzer_dial_bezel', dialBezelGeo, matBrass));
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(L.podX, L.podY + 0.055 * S, L.podZ + L.podD * 0.5 - 0.008 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const dialFaceD = L.rDial * 1.62;
    mountSurfaceDecal('term_analyzer_dial_face', dialBezel, matDialDecal, [dialFaceD, dialFaceD], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const podLed = makeMesh('term_analyzer_led', ledGeo, matEmissive, false);
    podLed.position.set(L.podX - 0.042 * S, L.podY - 0.095 * S, L.podZ + L.podD * 0.5 + 0.006 * S);
    animGroup.add(podLed);

    const togglePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.036 * S, -0.022 * S], [-0.036 * S, -0.022 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const togglePlate = makeMesh('term_analyzer_switch_plate', togglePlateGeo, matChassis);
    togglePlate.position.set(L.podX + 0.032 * S, L.podY - 0.095 * S, L.podZ + L.podD * 0.5 + 0.004 * S);
    animGroup.add(togglePlate);
    togglePlateGeo.dispose();

    // Top Beacon Mast & Glowing Status Dome
    const mastTopY = L.podY + L.podH * 0.5 + 0.14 * S;
    makeStrutBetween(
      'term_beacon_mast',
      [L.podX, L.podY + L.podH * 0.5 - 0.02 * S, L.podZ],
      [L.podX, mastTopY, L.podZ],
      [0.016 * S, 0.011 * S], matMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );

    const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.72, 10, 8);
    const beaconCore = markNamedPart(makeMesh('term_beacon_core', beaconCoreGeo, matEmissive, false));
    beaconCore.position.set(L.podX, mastTopY + L.rBeacon * 0.55, L.podZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
    const beaconDome = makeMesh('term_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(L.podX, mastTopY + L.rBeacon * 0.55, L.podZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  }
  ledGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pedCenterY, L.pedFrontZ - L.bayRecess * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [driveX, L.monCenterY + 0.085 * S, L.monFrontZ + 0.034 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-L.monW * 0.10, L.monTopY + 0.018 * S, L.monZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, deskMesh], {
    name: 'col_term_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monMesh, crtBezel], {
    name: 'col_term_monitor',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (podMesh) {
    addAutoCollider(podMesh, {
      name: 'col_term_analyzer',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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