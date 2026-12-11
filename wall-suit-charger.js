// Asset: wall_suit_charger | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted armored suit energy charger with recessed LCD telemetry, plasma core bay, hinged hatch, and engagement lever.

export const meta = {
  id: 'wall_suit_charger',
  name: 'Wall Suit Charger',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'energy_station', 'openable_hatch', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['scifi', 'retro_tech', 'wall_mount', 'charger', 'suit', 'industrial', 'energy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed plasma docking bay for battery cells or charging VFX',
    power_port_top: 'Top conduit manifold port for wall power cables or pipe junctions',
    top_stack: 'Upper hood deck for small tools, fuse modules, or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hev_hazard',
      options: ['hev_hazard', 'lab_clinical', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chargerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasSideConduits: {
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
      label: 'HEV Hazard Station',
      values: { colorway: 'hev_hazard', accentColor: '', chargerHeight: 0.86, hasSideConduits: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Wall Unit',
      values: { colorway: 'lab_clinical', accentColor: '', chargerHeight: 0.68, hasSideConduits: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Bunker Charger',
      values: { colorway: 'military_olive', accentColor: '', chargerHeight: 1.08, hasSideConduits: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Recharge',
      values: { colorway: 'hev_hazard', accentColor: '#00E5FF', chargerHeight: 0.90, hasSideConduits: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Facility Charger',
      values: { colorway: 'lab_clinical', accentColor: '#FF9E2C', chargerHeight: 0.80, hasSideConduits: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_medkit_station',
    'hev_battery_cell',
    'industrial_fuse_box',
    'corridor_bulkhead_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hev_hazard', 'lab_clinical', 'military_olive'], 'hev_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chargerHeight = clamp(options.chargerHeight, 0.68, 1.08, 0.86);
  const hasSideConduits = options.hasSideConduits !== undefined ? Boolean(options.hasSideConduits) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chargerHeight, hasSideConduits, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hev_hazard:     { body: '#D97B29', trim: '#2E343D', steel: '#6A7585', brass: '#D4A24C', grip: '#C93B4B', glow: '#FF9E2C' },
    lab_clinical:   { body: '#DCE4EC', trim: '#39424E', steel: '#8B98A8', brass: '#C79E52', grip: '#2F6FD6', glow: '#00E5FF' },
    military_olive: { body: '#526247', trim: '#2C312B', steel: '#5F6963', brass: '#C49A45', grip: '#C86D2D', glow: '#56E378' }
  };
  const pal = PALETTES[colorway] || PALETTES.hev_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = chargerHeight * S;
  const mountW = 0.50 * S;
  const mountH = totalH * 0.92;
  const mountD = 0.038 * S;
  const bodyW = 0.42 * S;
  const bodyH = totalH * 0.76;
  const bodyD = 0.21 * S;
  const bodyCenterY = totalH * 0.50;
  const bodyCenterZ = mountD + bodyD * 0.5 - 0.012 * S;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;

  const hoodW = bodyW * 1.06;
  const hoodH = 0.088 * S;
  const hoodD = bodyD + 0.068 * S;
  const hoodY = bodyCenterY + bodyH * 0.5 + hoodH * 0.28;
  const hoodTopY = hoodY + hoodH * 0.5;

  const chinW = bodyW * 0.84;
  const chinH = 0.082 * S;
  const chinD = bodyD * 0.78;
  const chinY = bodyCenterY - bodyH * 0.5 - chinH * 0.22;

  const dispW = bodyW * 0.78;
  const dispH = bodyH * 0.27;
  const dispD = 0.052 * S;
  const dispRecess = 0.026 * S;
  const dispY = bodyCenterY + bodyH * 0.27;
  const dispCenterZ = bodyFrontZ + dispD * 0.5 - 0.012 * S;
  const dispFrontZ = dispCenterZ + dispD * 0.5;

  const dockW = bodyW * 0.74;
  const dockH = bodyH * 0.36;
  const dockD = 0.088 * S;
  const dockRecess = 0.056 * S;
  const dockY = bodyCenterY - bodyH * 0.10;
  const dockCenterZ = bodyFrontZ + dockD * 0.5 - 0.014 * S;
  const dockFrontZ = dockCenterZ + dockD * 0.5;
  const dockBackZ = dockFrontZ - dockRecess;

  const rBevel = 0.016 * S;
  const rCore = 0.042 * S;
  const rPipe = 0.022 * S;
  const rBolt = 0.013 * S;
  const rBeacon = 0.040 * S;
  const rGauge = 0.044 * S;
  const rLever = 0.015 * S;

  const L = strictLayout({
    S, totalH, mountW, mountH, mountD,
    bodyW, bodyH, bodyD, bodyCenterY, bodyCenterZ, bodyFrontZ,
    hoodW, hoodH, hoodD, hoodY, hoodTopY,
    chinW, chinH, chinD, chinY,
    dispW, dispH, dispD, dispRecess, dispY, dispCenterZ, dispFrontZ,
    dockW, dockH, dockD, dockRecess, dockY, dockCenterZ, dockFrontZ, dockBackZ,
    rBevel, rCore, rPipe, rBolt, rBeacon, rGauge, rLever,
    hasSideConduits
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_charger_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_charger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_charger_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_charger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_charger_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.74, metalness: 0.05,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_charger_glass', 'glass_clear', {
    color: '#A7D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_charger_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SUIT CHARGE', 28, 62, w - 160);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('100%', w - 28, 64, 130);
    const barCount = 10;
    const barGap = 8;
    const barW = (w - 56 - (barCount - 1) * barGap) / barCount;
    for (let i = 0; i < barCount; i++) {
      ctx2d.fillStyle = i < 8 ? '#22D3EE' : '#F59E0B';
      ctx2d.fillRect(28 + i * (barW + barGap), 92, barW, 88);
    }
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HEV MK-IV  |  240V DC READY', 28, 222, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.26, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.08, transparent: false });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#DC2626' : '#334155';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0F172A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + r * 0.52, r * 0.9);
  }, { width: 256, height: 256, roughness: 0.25, metalness: 0.08, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hev_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_charger_body) matByName.mat_charger_body.color.set(p.body);
    if (matByName.mat_charger_trim) matByName.mat_charger_trim.color.set(p.trim);
    if (matByName.mat_charger_steel) matByName.mat_charger_steel.color.set(p.steel);
    if (matByName.mat_charger_brass) matByName.mat_charger_brass.color.set(p.brass);
    if (matByName.mat_charger_grip) matByName.mat_charger_grip.color.set(p.grip);
    if (matByName.mat_charger_emissive) {
      matByName.mat_charger_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_charger_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_charger_emissive, gHex, 1.45);
    }
    if (matByName.mat_display_decal) {
      setDayEmissive(matByName.mat_display_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_display_decal, gHex, 0.95);
    }
  });

  // 1. Wall-mount octagonal backplate + rear service detail (back_34 polish)
  const mw = L.mountW * 0.5;
  const mh = L.mountH * 0.5;
  const ch = 0.055 * S;
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-mw + ch, mh], [mw - ch, mh], [mw, mh - ch], [mw, -mh + ch], [mw - ch, -mh], [-mw + ch, -mh], [-mw, -mh + ch], [-mw, mh - ch]],
    L.mountD, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const backplateMesh = markNamedPart(makeMesh('charger_backplate', backplateGeo, matTrim));
  backplateMesh.position.set(0, L.bodyCenterY, L.mountD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const lx = sx * (mw - 0.044 * S);
      const ly = L.bodyCenterY + sy * (mh - 0.044 * S);
      const lug = makeMesh(`mount_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matSteel);
      lug.position.set(lx, ly, L.mountD + 0.004 * S);
      animGroup.add(lug);
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(lx, ly, L.mountD + 0.016 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose(); lugGeo.dispose();

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.mountH * 0.56, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [fi, fx] of [-0.11 * S, 0, 0.11 * S].entries()) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, rearFinGeo, matSteel);
    fin.position.set(fx, L.bodyCenterY, 0.004 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  // 2. Main armored chassis + top hood + lower chin sump
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, L.rBevel, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const chassisMesh = markNamedPart(makeMesh('charger_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  }));
  const hoodMesh = markNamedPart(makeMesh('charger_top_hood', hoodGeo, matSteel));
  hoodMesh.position.set(0, L.hoodY, L.mountD + L.hoodD * 0.5 - 0.012 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`top_vent_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(-L.bodyW * 0.14, L.hoodTopY + 0.004 * S, L.mountD + 0.065 * S + i * 0.044 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const liftRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const lugRing = makeMesh(`top_lift_lug_${sx > 0 ? 'l' : 'r'}`, liftRingGeo, matBrass);
    lugRing.rotation.y = Math.PI / 2;
    lugRing.position.set(sx * (L.hoodW * 0.42), L.hoodTopY + 0.012 * S, L.mountD + L.bodyD * 0.55);
    animGroup.add(lugRing);
  }
  liftRingGeo.dispose();

  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chinW, L.chinH, L.chinD, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.08
  }));
  const chinMesh = markNamedPart(makeMesh('charger_chin_sump', chinGeo, matTrim));
  chinMesh.position.set(0, L.chinY, L.mountD + L.chinD * 0.5 - 0.010 * S);
  animGroup.add(chinMesh);
  chinGeo.dispose();

  const guardBarGeo = makeTaperedTube([
    [-L.chinW * 0.44, L.chinY - 0.008 * S, L.mountD + L.chinD * 0.55],
    [-L.chinW * 0.36, L.chinY - 0.014 * S, L.bodyFrontZ + 0.045 * S],
    [L.chinW * 0.36, L.chinY - 0.014 * S, L.bodyFrontZ + 0.045 * S],
    [L.chinW * 0.44, L.chinY - 0.008 * S, L.mountD + L.chinD * 0.55]
  ], 0.013 * S, 18, 8);
  const guardBar = markNamedPart(makeMesh('chin_guard_bar', guardBarGeo, matSteel));
  animGroup.add(guardBar);
  guardBarGeo.dispose();

  // 3. Upper recessed telemetry display + opaque LCD decal + protective glass
  const dispFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dispW, L.dispH, L.dispD, 0.022 * S, L.dispRecess, 0.008 * S, { upAxis: '+z' }
  ));
  const dispFrame = markNamedPart(makeMesh('display_recess_frame', dispFrameGeo, matTrim));
  dispFrame.position.set(0, L.dispY, L.dispCenterZ);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  const dispBackZ = L.dispFrontZ - L.dispRecess;
  const screenBackGeo = makeRoundedBox(L.dispW - 0.048 * S, L.dispH - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const screenBack = makeMesh('display_screen_back', screenBackGeo, matTrim);
  screenBack.position.set(0, L.dispY, dispBackZ + 0.004 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('display_screen_decal', screenBack, matDisplayDecal, [L.dispW - 0.056 * S, L.dispH - 0.056 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const dispGlassGeo = makeRoundedBox(L.dispW - 0.044 * S, L.dispH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const dispGlass = makeMesh('display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, L.dispY, L.dispFrontZ - 0.006 * S);
  animGroup.add(dispGlass);
  dispGlassGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [li, lx] of [-0.045 * S, 0, 0.045 * S].entries()) {
    const led = makeMesh(`status_led_${li + 1}`, ledGeo, li === 1 ? matEmissive : matBrass, false);
    led.position.set(lx, L.dispY + L.dispH * 0.5 + 0.012 * S, L.bodyFrontZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 4. Center recessed plasma docking bay + energy core (core_pivot)
  const dockFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dockW, L.dockH, L.dockD, 0.026 * S, L.dockRecess, 0.010 * S, { upAxis: '+z' }
  ));
  const dockFrame = markNamedPart(makeMesh('dock_recess_bay', dockFrameGeo, matSteel));
  dockFrame.position.set(0, L.dockY, L.dockCenterZ);
  animGroup.add(dockFrame);
  dockFrameGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.dockY, L.dockBackZ + L.rCore * 0.72], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
  }));

  const coreH = L.dockH * 0.62;
  const coreGeo = makeLatheProfile([
    [0, -coreH * 0.5],
    [L.rCore * 0.72, -coreH * 0.5],
    [L.rCore, -coreH * 0.34],
    [L.rCore * 0.88, 0],
    [L.rCore, coreH * 0.34],
    [L.rCore * 0.72, coreH * 0.5],
    [0, coreH * 0.5]
  ], 14);
  const coreMesh = markNamedPart(makeMesh('suit_energy_core', coreGeo, matEmissive, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.008 * S, 8, 16);
  for (const [ri, ry] of [-coreH * 0.34, 0, coreH * 0.34].entries()) {
    const ring = makeMesh(`core_containment_ring_${ri + 1}`, ringGeo, matTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, ry, 0);
    corePivot.add(ring);
  }
  ringGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.048 * S], [0.016 * S, 0.048 * S], [0.022 * S, -0.048 * S], [-0.022 * S, -0.048 * S]],
    0.036 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const prong = makeMesh(`dock_contact_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matBrass);
    prong.position.set(sx * (L.rCore * 1.85), L.dockY, L.dockBackZ + 0.022 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 5. Hinged protective bay hatch (door_l_pivot -> door_l_offset)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.dockW * 0.5, L.dockY, L.dockFrontZ], {
    role: 'bay_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorThick = 0.022 * S;
  const doorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dockW * 0.96, L.dockH * 0.94, doorThick, 0.028 * S, doorThick * 0.65, 0.005 * S, { upAxis: '+z', omitBack: true }
  ));
  const doorFrame = markNamedPart(makeMesh('dock_bay_door', doorFrameGeo, matBody));
  doorFrame.position.set(L.dockW * 0.48, 0, doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.dockW * 0.96 - 0.056 * S, L.dockH * 0.94 - 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const doorGlass = makeMesh('dock_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.dockW * 0.48, 0, doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const handleGeo = makeTaperedTube([
    [L.dockW * 0.88, 0.044 * S, doorThick * 0.7],
    [L.dockW * 0.88, 0.036 * S, doorThick + 0.028 * S],
    [L.dockW * 0.88, -0.036 * S, doorThick + 0.028 * S],
    [L.dockW * 0.88, -0.044 * S, doorThick * 0.7]
  ], 0.009 * S, 14, 8);
  const doorHandle = makeMesh('dock_door_handle', handleGeo, matBrass);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.034 * S, 8);
  for (const sy of [-1, 1]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${sy > 0 ? 't' : 'b'}`, knuckleGeo, matSteel);
    knuckle.position.set(-L.dockW * 0.5, L.dockY + sy * (L.dockH * 0.30), L.dockFrontZ + 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Side engagement lever (lever_pivot -> lever_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5, L.dockY + 0.03 * S, L.bodyCenterZ], {
    role: 'activation_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 1.15, 0, 0] });

  const bossGeo = makeLatheProfile([
    [0, -0.016 * S], [0.034 * S, -0.016 * S], [0.038 * S, 0.014 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const leverBoss = makeMesh('lever_pivot_boss', bossGeo, matSteel);
  leverBoss.rotation.z = -Math.PI / 2;
  leverOffset.add(leverBoss);
  bossGeo.dispose();

  makeStrutBetween('lever_arm_bar', [0.024 * S, 0, 0], [0.054 * S, 0.145 * S, 0.045 * S], [L.rLever * 0.82, L.rLever * 0.68], matSteel, {
    embed: 0.014 * S, radialSeg: 10, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, -0.048 * S], [0.018 * S, -0.046 * S], [0.023 * S, 0], [0.018 * S, 0.046 * S], [0, 0.048 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matGrip));
  leverGrip.rotation.z = -Math.PI / 2;
  leverGrip.position.set(0.068 * S, 0.148 * S, 0.046 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 7. Asymmetric top focal details: right warning beacon + left analog voltage gauge
  const beaconX = L.hoodW * 0.28;
  const beaconZ = L.mountD + L.bodyD * 0.54;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.024 * S], [L.rBeacon * 0.92, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(beaconX, L.hoodTopY - 0.008 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.88, 1)));
  const beaconDome = markNamedPart(makeMesh('warning_beacon_lens', beaconDomeGeo, matEmissive, false));
  beaconDome.scale.set(1.0, 1.18, 1.0);
  beaconDome.position.set(beaconX, L.hoodTopY + 0.038 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  for (const ang of [0, Math.PI / 2]) {
    const cageGeo = makeTaperedTube([
      [beaconX + Math.cos(ang) * L.rBeacon * 1.15, L.hoodTopY + 0.014 * S, beaconZ + Math.sin(ang) * L.rBeacon * 1.15],
      [beaconX + Math.cos(ang) * L.rBeacon * 1.05, L.hoodTopY + 0.072 * S, beaconZ + Math.sin(ang) * L.rBeacon * 1.05],
      [beaconX, L.hoodTopY + 0.092 * S, beaconZ],
      [beaconX - Math.cos(ang) * L.rBeacon * 1.05, L.hoodTopY + 0.072 * S, beaconZ - Math.sin(ang) * L.rBeacon * 1.05],
      [beaconX - Math.cos(ang) * L.rBeacon * 1.15, L.hoodTopY + 0.014 * S, beaconZ - Math.sin(ang) * L.rBeacon * 1.15]
    ], 0.005 * S, 14, 6);
    animGroup.add(makeMesh(`beacon_cage_arch_${ang === 0 ? 'x' : 'z'}`, cageGeo, matSteel));
    cageGeo.dispose();
  }

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rGauge * 1.08, -0.016 * S], [L.rGauge * 1.08, 0.014 * S], [L.rGauge * 0.94, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('volt_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(-L.hoodW * 0.26, L.hoodY + 0.002 * S, L.mountD + L.hoodD - 0.014 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('volt_gauge_decal', gaugeBezel, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 8. Front hazard stencil plate + side vents + corner rivets
  const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const hazardPlate = markNamedPart(makeMesh('front_hazard_plate', hazardPlateGeo, matTrim));
  hazardPlate.position.set(0, L.bodyCenterY - L.bodyH * 0.40, L.bodyFrontZ + 0.006 * S);
  animGroup.add(hazardPlate);
  hazardPlateGeo.dispose();

  mountSurfaceDecal('front_hazard_decal', hazardPlate, matHazardDecal, [L.bodyW * 0.66, 0.056 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const sideVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.022 * S, 0.14 * S, 0.10 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' }));
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`side_cooling_vent_${sx > 0 ? 'l' : 'r'}`, sideVentGeo, matTrim);
    if (sx < 0) vent.rotation.y = Math.PI;
    vent.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.dispY, L.bodyCenterZ);
    animGroup.add(vent);
  }
  sideVentGeo.dispose();

  // 9. Optional structural power conduits + top manifold + coiled charging whip (hasSideConduits)
  if (L.hasSideConduits) {
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const manifold = markNamedPart(makeMesh('top_power_manifold', manifoldGeo, matTrim));
    manifold.position.set(0, L.hoodTopY + 0.020 * S, L.mountD + L.bodyD * 0.46);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.026 * S, 6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.052 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const nut = makeMesh(`manifold_coupling_${sx > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
      nut.position.set(sx * 0.048 * S, L.hoodTopY + 0.050 * S, L.mountD + L.bodyD * 0.46);
      animGroup.add(nut);

      const pipeX = sx * (L.bodyW * 0.5 + 0.034 * S);
      const conduitGeo = makeTaperedTube([
        [sx * 0.052 * S, L.hoodTopY + 0.022 * S, L.mountD + L.bodyD * 0.46],
        [pipeX, L.hoodY + 0.010 * S, L.bodyCenterZ - 0.012 * S],
        [pipeX, L.bodyCenterY, L.bodyCenterZ - 0.012 * S],
        [pipeX, L.chinY + 0.014 * S, L.bodyCenterZ - 0.012 * S],
        [sx * (L.chinW * 0.42), L.chinY, L.mountD + L.chinD * 0.48]
      ], L.rPipe, 22, 8);
      animGroup.add(markNamedPart(makeMesh(`side_power_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matSteel)));
      conduitGeo.dispose();

      for (const [ci, cy] of [L.bodyCenterY + L.bodyH * 0.22, L.bodyCenterY - L.bodyH * 0.22].entries()) {
        const cl = makeMesh(`conduit_clamp_${sx > 0 ? 'l' : 'r'}_${ci + 1}`, clampGeo, matBrass);
        cl.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), cy, L.bodyCenterZ - 0.012 * S);
        animGroup.add(cl);
      }
    }
    nutGeo.dispose(); clampGeo.dispose();

    const whipGeo = makeTaperedTube([
      [-L.chinW * 0.36, L.chinY - 0.008 * S, L.mountD + L.chinD * 0.65],
      [-L.bodyW * 0.56, L.chinY - 0.068 * S, L.bodyCenterZ + 0.020 * S],
      [-L.bodyW * 0.60, L.dockY - 0.04 * S, L.bodyCenterZ + 0.032 * S],
      [-L.bodyW * 0.50, L.dockY + 0.06 * S, L.bodyCenterZ + 0.010 * S]
    ], 0.014 * S, 18, 8);
    animGroup.add(markNamedPart(makeMesh('suit_umbilical_hose', whipGeo, matTrim)));
    whipGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.dockY, L.dockBackZ + L.rCore * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('power_port_top', animGroup, [0, L.hoodTopY + (L.hasSideConduits ? 0.062 * S : 0.004 * S), L.mountD + L.bodyD * 0.46], [-Math.PI / 2, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.hoodW * 0.12, L.hoodTopY, L.mountD + L.bodyD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_charger_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_charger_door',
    type: 'box',
    parentNode: doorPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}