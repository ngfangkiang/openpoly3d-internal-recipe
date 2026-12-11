// Asset: kidney_tray | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical stainless/polymer surgical kidney tray (emesis basin) with rolled lip,
// graduation rings, sterile gauze/syringe/forceps kit, and clip-on sterility pod.

export const meta = {
  id: 'kidney_tray',
  name: 'Surgical Kidney Tray',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'medical_container', 'surgical_prop', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'surgical', 'kidney_tray', 'emesis_basin', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow kidney basin for placing surgical tools, swabs, or pickups',
    top_stack: 'Top rim plane for stacking nested kidney trays or sterile drapes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_316l',
      options: ['stainless_316l', 'surgical_teal', 'sterile_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    traySize: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasSurgicalKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInstrumentStand: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: '316L Surgical Kit Tray',
      values: { colorway: 'stainless_316l', accentColor: '', traySize: 0.30, hasSurgicalKit: true, hasInstrumentStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basin',
      values: { colorway: 'sterile_ivory', accentColor: '', traySize: 0.24, hasSurgicalKit: false, hasInstrumentStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Large OR Instrument Basin',
      values: { colorway: 'stainless_316l', accentColor: '', traySize: 0.38, hasSurgicalKit: true, hasInstrumentStand: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Ward Sterile Pod',
      values: { colorway: 'surgical_teal', accentColor: '#00E5FF', traySize: 0.32, hasSurgicalKit: true, hasInstrumentStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Teal Clinic Prep Tray',
      values: { colorway: 'surgical_teal', accentColor: '#FF9E2C', traySize: 0.34, hasSurgicalKit: true, hasInstrumentStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'surgical_instrument_cart',
    'medical_sharps_container',
    'hospital_iv_stand',
    'clinic_examination_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_316l', 'surgical_teal', 'sterile_ivory'], 'stainless_316l');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const traySize = clamp(options.traySize, 0.24, 0.38, 0.30);
  const hasSurgicalKit = options.hasSurgicalKit !== undefined ? Boolean(options.hasSurgicalKit) : true;
  const hasInstrumentStand = options.hasInstrumentStand !== undefined ? Boolean(options.hasInstrumentStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, traySize, hasSurgicalKit, hasInstrumentStand, nightMode, scale: scaleVal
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
    stainless_316l: {
      tray: '#C4CFD9', trayRough: 0.24, trayMetal: 0.56, trayHdrMetal: 0.90,
      trim: '#2B8C82', metal: '#B8C4D0', darkMetal: '#48525E',
      gauze: '#F4F6F8', serum: '#3B9ED6', wood: '#C9A472', glow: '#00E5FF'
    },
    surgical_teal: {
      tray: '#2E8B8A', trayRough: 0.38, trayMetal: 0.06, trayHdrMetal: 0.14,
      trim: '#215B5C', metal: '#C2CDD8', darkMetal: '#39424D',
      gauze: '#F7F9FB', serum: '#FF9E2C', wood: '#C69D6B', glow: '#FF9E2C'
    },
    sterile_ivory: {
      tray: '#EAE4D8', trayRough: 0.40, trayMetal: 0.04, trayHdrMetal: 0.10,
      trim: '#C93B4B', metal: '#B8C4D0', darkMetal: '#434A54',
      gauze: '#FFFBF2', serum: '#3FB950', wood: '#BD925E', glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_316l;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rx = traySize * 0.5 * S;
  const rz = rx * 0.54;
  const bend = rz * 0.56;
  const footH = 0.006 * S;
  const floorH = 0.008 * S;
  const wallLowerH = 0.022 * S;
  const wallUpperH = 0.024 * S;
  const rimY = footH + floorH + wallLowerH + wallUpperH - 0.006 * S;
  const rRim = 0.0056 * S;
  const floorTopY = footH + floorH - 0.002 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rx, rz, bend, footH, floorH, wallLowerH, wallUpperH,
    rimY, rRim, floorTopY, smoothVal,
    hasSurgicalKit, hasInstrumentStand
  });

  const matTray = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.tray,
    roughness: pal.trayRough,
    metalness: pal.trayMetal,
    hdrMetalness: pal.trayHdrMetal,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.18
  });
  const matSilicone = makeMat('mat_tray_silicone', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matSteel = makeMat('mat_instrument_steel', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_tray_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGauze = makeMat('mat_sterile_gauze', 'cloth_accent', {
    color: pal.gauze,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matSwabWood = makeMat('mat_swab_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_medical_glass', 'glass_clear', {
    color: '#DDF2FC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matSerum = makeMat('mat_medical_serum', 'emissive_core', {
    color: pal.serum,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.serum,
    emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: pal.serum,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.serum,
    nightEmissiveIntensity: 0.55
  });
  const matLed = makeMat('mat_sterility_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_316l;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.tray);
      setBasePbr(matByName.mat_tray_body, { roughness: p.trayRough, metalness: p.trayMetal, hdrMetalness: p.trayHdrMetal });
    }
    if (matByName.mat_tray_silicone) matByName.mat_tray_silicone.color.set(p.trim);
    if (matByName.mat_instrument_steel) matByName.mat_instrument_steel.color.set(p.metal);
    if (matByName.mat_tray_dark_metal) matByName.mat_tray_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sterile_gauze) matByName.mat_sterile_gauze.color.set(p.gauze);
    if (matByName.mat_swab_wood) matByName.mat_swab_wood.color.set(p.wood);
    if (matByName.mat_medical_serum) {
      matByName.mat_medical_serum.color.set(p.serum);
      setDayEmissive(matByName.mat_medical_serum, p.serum, 0.08);
      setNightEmissive(matByName.mat_medical_serum, p.serum, 0.55);
    }
    if (matByName.mat_sterility_led) {
      matByName.mat_sterility_led.color.set(gHex);
      setDayEmissive(matByName.mat_sterility_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sterility_led, gHex, 1.45);
    }
  });

  const segCurve = lodSeg(40, 24);
  const evalKidneyXZ = (t, sX, sZ, bScale = 1.0) => {
    const c = Math.cos(t);
    const s = Math.sin(t);
    const waist = 1.0 - 0.24 * Math.exp(-4.5 * c * c);
    const x = L.rx * sX * c;
    const y2d = L.rz * sZ * s * waist + L.bend * bScale * Math.cos(c * Math.PI * 0.5);
    return [x, y2d];
  };

  const makeKidney2D = (sX, sZ, bScale = 1.0, reverse = false) => {
    const pts = [];
    for (let i = 0; i < segCurve; i++) {
      const idx = reverse ? (segCurve - i) % segCurve : i;
      const t = (idx / segCurve) * Math.PI * 2;
      pts.push(evalKidneyXZ(t, sX, sZ, bScale));
    }
    return pts;
  };

  const makeKidney3DRing = (sX, sZ, yPos, bScale = 1.0) => {
    const pts = [];
    for (let i = 0; i < segCurve; i++) {
      const t = (i / segCurve) * Math.PI * 2;
      const [x, y2d] = evalKidneyXZ(t, sX, sZ, bScale);
      pts.push([x, yPos, -y2d]);
    }
    return pts;
  };

  // ---- Primary: Watertight Hollow Kidney Basin (Foot -> Floor -> Flared Walls -> Rolled Lip) ----
  const footGeo = makeBeveledExtrude(makeKidney2D(0.76, 0.74, 0.92), L.footH, 0.0018 * S, { axis: 'z', bevelSegments: 2 });
  const footMesh = markNamedPart(makeMesh('tray_foot_ring', footGeo, matDarkMetal));
  footMesh.rotation.x = -Math.PI * 0.5;
  footMesh.position.set(0, L.footH * 0.5 + 0.002 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const floorGeo = makeBeveledExtrude(makeKidney2D(0.84, 0.82, 0.96), L.floorH, 0.0022 * S, { axis: 'z', bevelSegments: 2 });
  const floorMesh = markNamedPart(makeMesh('tray_basin_floor', floorGeo, matTray));
  floorMesh.rotation.x = -Math.PI * 0.5;
  floorMesh.position.set(0, L.footH + L.floorH * 0.5 - 0.001 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const lowerWallGeo = makeBeveledExtrude(makeKidney2D(0.92, 0.90, 0.98), L.wallLowerH, 0.002 * S, {
    axis: 'z',
    bevelSegments: 2,
    holes: [makeKidney2D(0.82, 0.80, 0.96, true)]
  });
  const lowerWallMesh = markNamedPart(makeMesh('tray_wall_lower', lowerWallGeo, matTray));
  lowerWallMesh.rotation.x = -Math.PI * 0.5;
  lowerWallMesh.position.set(0, L.footH + L.floorH + L.wallLowerH * 0.5 - 0.004 * S, 0);
  lowerWallMesh.userData._isConcave = true;
  animGroup.add(lowerWallMesh);
  lowerWallGeo.dispose();

  const upperWallGeo = makeBeveledExtrude(makeKidney2D(0.99, 0.98, 1.0), L.wallUpperH, 0.0022 * S, {
    axis: 'z',
    bevelSegments: 2,
    holes: [makeKidney2D(0.90, 0.88, 0.99, true)]
  });
  const upperWallMesh = markNamedPart(makeMesh('tray_wall_upper', upperWallGeo, matTray));
  upperWallMesh.rotation.x = -Math.PI * 0.5;
  upperWallMesh.position.set(0, L.footH + L.floorH + L.wallLowerH + L.wallUpperH * 0.5 - 0.008 * S, 0);
  upperWallMesh.userData._isConcave = true;
  animGroup.add(upperWallMesh);
  upperWallGeo.dispose();

  const rimGeo = makeTaperedTube(makeKidney3DRing(0.975, 0.965, L.rimY, 1.0), L.rRim, segCurve, lodSeg(10, 6), { closed: true });
  const rimMesh = markNamedPart(makeMesh('tray_rolled_rim', rimGeo, matSteel));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // ---- Secondary: Interior Volume Graduation Rings, Non-Slip Silicone Feet, Side Lobe Grips & Rear Spec Plate ----
  const grad1Geo = makeTaperedTube(makeKidney3DRing(0.835, 0.815, L.floorTopY + 0.012 * S, 0.96), 0.0014 * S, segCurve, 6, { closed: true });
  const grad1Mesh = makeMesh('tray_grad_ring_250', grad1Geo, matDarkMetal);
  const grad2Geo = makeTaperedTube(makeKidney3DRing(0.905, 0.885, L.floorTopY + 0.028 * S, 0.99), 0.0014 * S, segCurve, 6, { closed: true });
  const grad2Mesh = makeMesh('tray_grad_ring_500', grad2Geo, matDarkMetal);
  animGroup.add(grad1Mesh, grad2Mesh);
  grad1Geo.dispose(); grad2Geo.dispose();

  const footPadGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.012 * S, 0.0035 * S], [0, 0.0035 * S]], 10);
  const footAngles = [Math.PI * 0.22, Math.PI * 0.78, Math.PI * 1.24, Math.PI * 1.76];
  for (let i = 0; i < footAngles.length; i++) {
    const [px, py2d] = evalKidneyXZ(footAngles[i], 0.66, 0.64, 0.90);
    const pad = makeMesh(`tray_bumper_foot_${i + 1}`, footPadGeo, matSilicone);
    pad.position.set(px, 0, -py2d);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const gripTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.044 * S, 0.004 * S, 2, L.smoothVal));
  const gripPadGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.032 * S, 0.002 * S, 1, L.smoothVal);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.034 * S, 0.004 * S, 2, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tab = markNamedPart(makeMesh(`tray_grip_tab_${tag}`, gripTabGeo, matTray));
    tab.position.set(sgn * (L.rx * 0.99 + 0.006 * S), L.rimY - 0.002 * S, 0);
    const gpad = makeMesh(`tray_grip_pad_${tag}`, gripPadGeo, matSilicone);
    gpad.position.set(sgn * (L.rx * 0.99 + 0.008 * S), L.rimY + 0.004 * S, 0);
    const collar = makeMesh(`tray_rim_collar_${tag}`, collarGeo, matSteel);
    collar.position.set(sgn * (L.rx * 0.975), L.rimY - 0.005 * S, 0);
    animGroup.add(tab, gpad, collar);
  }
  gripTabGeo.dispose(); gripPadGeo.dispose(); collarGeo.dispose();

  const frontGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.013 * S, 0.014 * S, 0.004 * S, 2, L.smoothVal));
  const [, frontY2d] = evalKidneyXZ(Math.PI * 1.5, 0.975, 0.965, 1.0);
  const frontGuard = makeMesh('tray_front_lip_guard', frontGuardGeo, matSilicone);
  frontGuard.position.set(0, L.rimY - 0.001 * S, -frontY2d);
  animGroup.add(frontGuard);
  frontGuardGeo.dispose();

  // Back-3/4 Detail: Autoclave 316L Spec Plate + Twin Rivets + Canvas Decal on convex rear wall (-Z)
  const [, rearY2d] = evalKidneyXZ(Math.PI * 0.5, 0.96, 0.94, 0.99);
  const rearZ = -rearY2d;
  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.006 * S, 0.002 * S, 2, L.smoothVal));
  const specPlate = markNamedPart(makeMesh('tray_rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.floorTopY + 0.021 * S, rearZ - 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0026 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const rv = makeMesh(`tray_rear_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
    rv.position.set(sgn * 0.029 * S, L.floorTopY + 0.021 * S, rearZ - 0.0052 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_tray_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB3C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('316L · 500mL', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#7ED6DF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('AUTOCLAVE 134°C', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('tray_rear_spec_decal', specPlate, matSpecDecal, [0.054 * S, 0.018 * S], {
    face: '-z',
    surfaceOffset: 0.0018 * S,
    parent: animGroup
  });

  // Interior Floor Medical Cross Emblem Decal
  const matFloorDecal = makeCanvasDecal('mat_tray_floor_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(43, 140, 130, 0.85)';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(43, 140, 130, 0.90)';
    ctx2d.fillRect(w * 0.43, h * 0.22, w * 0.14, h * 0.56);
    ctx2d.fillRect(w * 0.22, h * 0.43, w * 0.56, h * 0.14);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('tray_floor_emblem', floorMesh, matFloorDecal, [0.036 * S, 0.036 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // ---- Structure Knob 1: Surgical Kit Contents (Gauze Stack, Syringe, Forceps, Swabs, Serum Vial) ----
  if (hasSurgicalKit) {
    // 1. Folded Sterile Gauze Pads (Left lobe)
    const gauzeGeo = makeRoundedBox(0.058 * S, 0.007 * S, 0.052 * S, 0.003 * S, 2, 2.2);
    const gauzeCfg = [
      { idx: 1, x: -L.rx * 0.40, y: L.floorTopY + 0.0035 * S, z: -0.018 * S, ry: 0.18 },
      { idx: 2, x: -L.rx * 0.38, y: L.floorTopY + 0.0108 * S, z: -0.021 * S, ry: 0.34 },
      { idx: 3, x: -L.rx * 0.39, y: L.floorTopY + 0.0180 * S, z: -0.016 * S, ry: 0.08 }
    ];
    for (const g of gauzeCfg) {
      const pad = markNamedPart(makeMesh(`kit_gauze_pad_${g.idx}`, gauzeGeo, matGauze));
      pad.position.set(g.x, g.y, g.z);
      pad.rotation.y = g.ry;
      animGroup.add(pad);
    }
    gauzeGeo.dispose();

    // 2. Medical Syringe (Diagonal across center-right basin)
    const syrGroup = new THREE.Group();
    syrGroup.name = 'kit_syringe_group';
    const rBarrel = 0.0075 * S;
    const barrelLen = 0.064 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [rBarrel, 0], [rBarrel, barrelLen], [rBarrel * 0.32, barrelLen + 0.008 * S], [0, barrelLen + 0.008 * S]
    ], 12);
    const barrel = markNamedPart(makeMesh('kit_syringe_barrel', barrelGeo, matGlass, false));
    barrel.rotation.z = -Math.PI * 0.5;
    syrGroup.add(barrel);
    barrelGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.014 * S], [rBarrel * 0.78, 0.014 * S], [rBarrel * 0.78, barrelLen * 0.84], [0, barrelLen * 0.84]
    ], 10);
    const liq = makeMesh('kit_syringe_liquid', liqGeo, matSerum, false);
    liq.rotation.z = -Math.PI * 0.5;
    syrGroup.add(liq);
    liqGeo.dispose();

    const flangeGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.024 * S, 0.0018 * S, 1, 2.4);
    const flange = makeMesh('kit_syringe_flange', flangeGeo, matSteel);
    flange.position.set(0.002 * S, 0, 0);
    syrGroup.add(flange);
    flangeGeo.dispose();

    const plungerRodGeo = makeLatheProfile([
      [0, -0.026 * S], [0.0032 * S, -0.026 * S], [0.0032 * S, 0.016 * S], [0, 0.016 * S]
    ], 8);
    const plungerRod = makeMesh('kit_syringe_plunger', plungerRodGeo, matGauze);
    plungerRod.rotation.z = -Math.PI * 0.5;
    syrGroup.add(plungerRod);
    plungerRodGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, -0.029 * S], [0.0085 * S, -0.029 * S], [0.0085 * S, -0.025 * S], [0, -0.025 * S]
    ], 10);
    const thumb = makeMesh('kit_syringe_thumb_pad', thumbGeo, matSilicone);
    thumb.rotation.z = -Math.PI * 0.5;
    syrGroup.add(thumb);
    thumbGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, barrelLen + 0.005 * S], [0.0042 * S, barrelLen + 0.005 * S], [0.0026 * S, barrelLen + 0.032 * S], [0, barrelLen + 0.032 * S]
    ], 10);
    const needleCap = makeMesh('kit_syringe_needle_cap', capGeo, matSilicone);
    needleCap.rotation.z = -Math.PI * 0.5;
    syrGroup.add(needleCap);
    capGeo.dispose();

    syrGroup.position.set(-0.005 * S, L.floorTopY + rBarrel + 0.002 * S, -0.030 * S);
    syrGroup.rotation.set(0, -0.32, 0.04);
    animGroup.add(syrGroup);

    // 3. Stainless Surgical Dressing Forceps (Resting along rear-right curve)
    const forcepsGroup = new THREE.Group();
    forcepsGroup.name = 'kit_forceps_group';
    const armAGeo = makeTaperedTube([[0, 0, 0], [0.055 * S, 0, 0.006 * S], [0.115 * S, 0, 0.002 * S]], [0.0032 * S, 0.0028 * S, 0.0014 * S], 12, 8, { profile: 'strap', aspect: 0.45 });
    const armBGeo = makeTaperedTube([[0, 0, 0], [0.055 * S, 0, -0.006 * S], [0.115 * S, 0, -0.002 * S]], [0.0032 * S, 0.0028 * S, 0.0014 * S], 12, 8, { profile: 'strap', aspect: 0.45 });
    const armA = markNamedPart(makeMesh('kit_forceps_arm_a', armAGeo, matSteel));
    const armB = makeMesh('kit_forceps_arm_b', armBGeo, matSteel);
    const fHinge = makeMesh('kit_forceps_hinge', makeRoundedBox(0.012 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.4), matDarkMetal);
    forcepsGroup.add(armA, armB, fHinge);
    armAGeo.dispose(); armBGeo.dispose();
    forcepsGroup.position.set(-0.015 * S, L.floorTopY + 0.005 * S, -0.052 * S);
    forcepsGroup.rotation.set(0, 0.24, 0.08);
    animGroup.add(forcepsGroup);

    // 4. Glass Antiseptic Serum Vial + Crimped Cap (Right lobe)
    const rVial = 0.0115 * S;
    const vialH = 0.036 * S;
    const vialX = L.rx * 0.46;
    const vialZ = -0.016 * S;
    const vialBodyGeo = makeLatheProfile([
      [0, 0], [rVial, 0], [rVial, vialH * 0.68], [rVial * 0.56, vialH * 0.82], [rVial * 0.56, vialH], [0, vialH]
    ], 12);
    const vialBody = markNamedPart(makeMesh('kit_serum_vial', vialBodyGeo, matGlass, false));
    vialBody.position.set(vialX, L.floorTopY, vialZ);
    const vialLiqGeo = makeLatheProfile([
      [0, 0.002 * S], [rVial * 0.82, 0.002 * S], [rVial * 0.82, vialH * 0.56], [0, vialH * 0.56]
    ], 10);
    const vialLiq = makeMesh('kit_serum_liquid', vialLiqGeo, matSerum, false);
    vialLiq.position.set(vialX, L.floorTopY, vialZ);
    const vialCapGeo = makeLatheProfile([
      [0, vialH * 0.84], [rVial * 0.68, vialH * 0.84], [rVial * 0.68, vialH * 1.08], [0, vialH * 1.08]
    ], 10);
    const vialCap = makeMesh('kit_serum_cap', vialCapGeo, matSilicone);
    vialCap.position.set(vialX, L.floorTopY, vialZ);
    animGroup.add(vialBody, vialLiq, vialCap);
    vialBodyGeo.dispose(); vialLiqGeo.dispose(); vialCapGeo.dispose();

    // 5. Twin Cotton Applicator Swabs
    const swabTipGeo = makeLatheProfile([[0, 0], [0.0042 * S, 0.004 * S], [0.0038 * S, 0.011 * S], [0, 0.014 * S]], 8);
    for (const [idx, sx, sz, ry] of [[1, 0.012 * S, 0.002 * S, 0.22], [2, 0.022 * S, -0.006 * S, 0.34]]) {
      const pA = [sx, L.floorTopY + 0.0035 * S, sz];
      const pB = [sx + Math.cos(ry) * 0.068 * S, L.floorTopY + 0.0045 * S, sz - Math.sin(ry) * 0.068 * S];
      makeStrutBetween(`kit_swab_stick_${idx}`, pA, pB, 0.0014 * S, matSwabWood, { parent: animGroup, embed: 0.001 * S });
      const tip = makeMesh(`kit_swab_tip_${idx}`, swabTipGeo, matGauze);
      tip.position.set(pB[0], pB[1], pB[2]);
      tip.rotation.set(0, ry, -Math.PI * 0.5);
      animGroup.add(tip);
    }
    swabTipGeo.dispose();
  }

  // ---- Structure Knob 2: Clip-On Sterile Instrument Rest Bar & Autoclave Status LED Pod ----
  if (hasInstrumentStand) {
    const standZ = rearZ + 0.004 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.020 * S, 0.004 * S, 2, L.smoothVal));
    for (const sgn of [-1, 1]) {
      const clip = markNamedPart(makeMesh(`stand_rim_clip_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matDarkMetal));
      clip.position.set(sgn * 0.056 * S, L.rimY + 0.002 * S, standZ + 0.006 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.009 * S, 0.014 * S, 0.003 * S, 2, L.smoothVal));
    const restBar = markNamedPart(makeMesh('stand_instrument_bar', restBarGeo, matSteel));
    restBar.position.set(0, L.rimY + 0.014 * S, standZ + 0.006 * S);
    animGroup.add(restBar);
    restBarGeo.dispose();

    const notchGeo = makeRoundedBox(0.007 * S, 0.012 * S, 0.016 * S, 0.002 * S, 1, L.smoothVal);
    for (const [ni, nx] of [[1, -0.034 * S], [2, 0.034 * S]]) {
      const notch = makeMesh(`stand_divider_${ni}`, notchGeo, matSilicone);
      notch.position.set(nx, L.rimY + 0.019 * S, standZ + 0.006 * S);
      animGroup.add(notch);
    }
    notchGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, L.smoothVal));
    const pod = markNamedPart(makeMesh('stand_sterility_pod', podGeo, matDarkMetal));
    pod.position.set(0, L.rimY + 0.022 * S, standZ + 0.004 * S);
    animGroup.add(pod);
    podGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0052 * S, 10, 8);
    const led = markNamedPart(makeMesh('stand_sterility_led', ledGeo, matLed, false));
    led.position.set(0.012 * S, L.rimY + 0.024 * S, standZ + 0.012 * S);
    animGroup.add(led);
    ledGeo.dispose();

    const matPodDecal = makeCanvasDecal('mat_sterility_pod_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#18222B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#E6F4F1';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STERILE', w * 0.5, h * 0.52, w - 18);
    }, { width: 128, height: 64, transparent: false, roughness: 0.22, metalness: 0.10 });
    mountSurfaceDecal('stand_pod_readout', pod, matPodDecal, [0.024 * S, 0.012 * S], {
      face: '+z',
      offsetUV: [-0.006 * S, 0],
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.006 * S, -0.022 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.rRim, -0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_kidney_tray',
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