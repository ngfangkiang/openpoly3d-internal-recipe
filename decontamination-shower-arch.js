// Asset: decontamination_shower_arch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walk-through industrial/lab decontamination arch with drainage sump plinth, mist manifolds,
// rooftop chemical tank, recessed telemetry bay, analog pressure gauge, emergency pull-lever, and swinging splash gates.

export const meta = {
  id: 'decontamination_shower_arch',
  name: 'Decontamination Shower Arch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walk_through_trigger', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['decontamination', 'shower', 'arch', 'hazmat', 'lab', 'industrial', 'safety', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the walk-through drainage grate for mist VFX or character alignment',
    top_stack: 'Top center of the overhead manifold header for auxiliary sensors or signage',
    port_a: 'Rear-left pressurized fluid supply inlet flange',
    port_b: 'Rear-right pressurized fluid supply inlet flange'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazmat_yellow',
      options: ['hazmat_yellow', 'clinical_white', 'biohazard_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.30,
      max: 1.80,
      step: 0.05
    },
    hasBarrierGates: {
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
      label: 'Hazmat Yellow Arch',
      values: { colorway: 'hazmat_yellow', accentColor: '', archWidth: 1.52, hasBarrierGates: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Lab Arch',
      values: { colorway: 'clinical_white', accentColor: '', archWidth: 1.30, hasBarrierGates: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Tactical Bio-Arch',
      values: { colorway: 'biohazard_olive', accentColor: '', archWidth: 1.80, hasBarrierGates: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Night Decon Cycle',
      values: { colorway: 'hazmat_yellow', accentColor: '#00E5FF', archWidth: 1.55, hasBarrierGates: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cleanroom Portal',
      values: { colorway: 'clinical_white', accentColor: '#FF3B6B', archWidth: 1.65, hasBarrierGates: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hazmat_containment_drum',
    'biohazard_airlock_console',
    'emergency_eyewash_station',
    'pressurized_chemical_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazmat_yellow', 'clinical_white', 'biohazard_olive'], 'hazmat_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 1.30, 1.80, 1.52);
  const hasBarrierGates = options.hasBarrierGates !== undefined ? Boolean(options.hasBarrierGates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasBarrierGates, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazmat_yellow:   { body: '#E6B830', trim: '#3A414A', steel: '#B8C4D0', base: '#2B3038', lever: '#C93B4B', glow: '#00E5FF', glass: '#8FD3F4' },
    clinical_white:  { body: '#E4EBF2', trim: '#4B5868', steel: '#C6D2DE', base: '#323A44', lever: '#E67E22', glow: '#3FB950', glass: '#AEE4FA' },
    biohazard_olive: { body: '#52664C', trim: '#2E343D', steel: '#D4A24C', base: '#252930', lever: '#D64545', glow: '#FF9E2C', glass: '#9AC5D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazmat_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const archW = archWidth * S;
  const archH = 2.38 * S;
  const colW = 0.24 * S;
  const colD = 0.54 * S;
  const plinthH = 0.10 * S;
  const plinthW = archW + 0.16 * S;
  const plinthD = 0.96 * S;
  const headerH = 0.30 * S;
  const headerW = archW + 0.08 * S;
  const headerD = 0.62 * S;
  const colH = archH - plinthH - headerH;
  const colCenterX = archW * 0.5 - colW * 0.5;
  const innerHalfW = colCenterX - colW * 0.5;
  const headerCenterY = plinthH + colH + headerH * 0.5;
  const rBeacon = 0.068 * S;
  const rTank = 0.115 * S;
  const rGauge = 0.072 * S;
  const rPipe = 0.026 * S;
  const rNozzle = 0.036 * S;

  const L = strictLayout({
    S, archW, archH, colW, colD, plinthH, plinthW, plinthD,
    headerH, headerW, headerD, colH, colCenterX, innerHalfW, headerCenterY,
    rBeacon, rTank, rGauge, rPipe, rNozzle
  });

  const smooth = clamp(roleProfile?.smoothness, 2.25, 2.65, 2.48);

  const matBody = makeMat('mat_decon_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_decon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_decon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBase = makeMat('mat_decon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matLever = makeMat('mat_decon_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.36, metalness: 0.12
  });
  const matGlass = makeMat('mat_decon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matEmissive = makeMat('mat_decon_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_decon_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECON READY', w * 0.5, 54, w - 36);
    ctx2d.fillStyle = '#DCE8F2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PSI: 48.2', w * 0.5, 102, w - 36);
    ctx2d.fillText('TEMP: 36C', w * 0.5, 134, w - 36);
    ctx2d.fillStyle = '#1B3A4B';
    ctx2d.fillRect(28, 160, w - 56, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(32, 164, (w - 64) * 0.78, 18);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PULL LEVER TO WASH', w * 0.5, 222, w - 32);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });

  const matHeaderSign = makeCanvasDecal('mat_decon_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B830';
    for (let i = -2; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, 0);
      ctx2d.lineTo(i * 42 + 18, 0);
      ctx2d.lineTo(i * 42 - 6, 22);
      ctx2d.lineTo(i * 42 - 24, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, h - 22);
      ctx2d.lineTo(i * 42 + 18, h - 22);
      ctx2d.lineTo(i * 42 - 6, h);
      ctx2d.lineTo(i * 42 - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECON SHOWER // BIO-WASH', w * 0.5, h * 0.62, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });

  const matGaugeDecal = makeCanvasDecal('mat_decon_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.68, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1D2229';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D2229';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.06 });

  const matRearSign = makeCanvasDecal('mat_decon_rear_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B830';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESSURIZED LINE', w * 0.5, 56, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 60 PSI // UNIT-04', w * 0.5, 96, w - 32);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazmat_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_decon_body) matByName.mat_decon_body.color.set(p.body);
    if (matByName.mat_decon_trim) matByName.mat_decon_trim.color.set(p.trim);
    if (matByName.mat_decon_steel) matByName.mat_decon_steel.color.set(p.steel);
    if (matByName.mat_decon_base) matByName.mat_decon_base.color.set(p.base);
    if (matByName.mat_decon_lever) matByName.mat_decon_lever.color.set(p.lever);
    if (matByName.mat_decon_glass) matByName.mat_decon_glass.color.set(p.glass);
    if (matByName.mat_decon_emissive) {
      matByName.mat_decon_emissive.color.set(g);
      setDayEmissive(matByName.mat_decon_emissive, g, 0.32);
      setNightEmissive(matByName.mat_decon_emissive, g, 1.55);
    }
    if (matByName.mat_decon_screen_decal) {
      setDayEmissive(matByName.mat_decon_screen_decal, g, 0.28);
      setNightEmissive(matByName.mat_decon_screen_decal, g, 1.10);
    }
  });

  // 1. Drainage Sump Plinth, Grate Slats & Anti-Slip Ramps
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 0.055 * S, 0.014 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('decon_sump_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const grateW = L.plinthW - 0.26 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  const slatCount = 7;
  const slatSpanZ = L.plinthD - 0.30 * S;
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`decon_grate_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.plinthH - 0.015 * S, t * slatSpanZ);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rampW = L.innerHalfW * 2.0 + 0.04 * S;
  const rampD = 0.18 * S;
  const rampH = L.plinthH - 0.014 * S;
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [rampD, 0], [0, rampH]],
    rampW, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sz of [-1, 1]) {
    const ramp = makeMesh(`decon_ramp_${sz > 0 ? 'front' : 'rear'}`, rampGeo, matBase);
    ramp.position.set(0, 0.002 * S, sz * (L.plinthD * 0.5 - 0.008 * S));
    if (sz < 0) ramp.rotation.y = Math.PI;
    animGroup.add(ramp);
  }
  rampGeo.dispose();

  // 2. Twin Structural Arch Columns, Base Flanges, Gussets & Side Mist Manifolds
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.03 * S, L.colD, 0.026 * S, 2, smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.06 * S, 0.044 * S, L.colD + 0.06 * S, 0.010 * S, 1, 2.8));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.10 * S, 0], [0, 0.22 * S]],
    0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  const sideNozzleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0.016 * S, 0.032 * S],
    [L.rNozzle, 0.056 * S], [L.rNozzle * 0.85, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const stripGeo = makeRoundedBox(0.018 * S, L.colH * 0.62, 0.020 * S, 0.005 * S, 1, 2.6);

  const pillarMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.colCenterX;

    const col = markNamedPart(makeMesh(`decon_pillar_${tag}`, colGeo, matBody));
    col.position.set(cx, L.plinthH + L.colH * 0.5, 0);
    animGroup.add(col);
    pillarMeshes[tag] = col;

    const flange = makeMesh(`decon_pillar_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(cx, L.plinthH + 0.018 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`decon_flange_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(cx + bx * (L.colW * 0.44), L.plinthH + 0.044 * S, bz * (L.colD * 0.44));
        animGroup.add(bolt);
      }
    }

    const gusset = makeMesh(`decon_pillar_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(cx + sgn * (L.colW * 0.48), L.plinthH + 0.036 * S, 0);
    if (sgn < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);

    // Inner vertical mist manifold pipe & 3 angled nozzles
    const pipeX = sgn * (L.innerHalfW - 0.036 * S);
    const mistPipeGeo = makeTaperedTube([
      [pipeX, L.plinthH + 0.28 * S, 0],
      [pipeX, L.plinthH + L.colH - 0.08 * S, 0]
    ], L.rPipe * 0.82, 8, 8, { capEnds: true });
    animGroup.add(makeMesh(`decon_side_pipe_${tag}`, mistPipeGeo, matSteel));
    mistPipeGeo.dispose();

    for (let n = 0; n < 3; n++) {
      const ny = L.plinthH + (0.56 + n * 0.54) * S;
      animGroup.add(makeStrutBetween(`decon_pipe_clamp_${tag}_${n + 1}`, [cx, ny, 0], [pipeX, ny, 0], 0.018 * S, matTrim, { embed: 0.012 * S }));
      const noz = makeMesh(`decon_side_nozzle_${tag}_${n + 1}`, sideNozzleGeo, matSteel);
      noz.position.set(pipeX - sgn * 0.008 * S, ny, 0);
      noz.rotation.z = sgn * Math.PI * 0.5;
      animGroup.add(noz);
    }

    // Front inner-edge vertical status light strip
    const strip = makeMesh(`decon_status_strip_${tag}`, stripGeo, matEmissive, false);
    strip.position.set(sgn * (L.innerHalfW + 0.022 * S), L.plinthH + L.colH * 0.52, L.colD * 0.5 + 0.006 * S);
    animGroup.add(strip);
  }
  colGeo.dispose(); flangeGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose(); sideNozzleGeo.dispose(); stripGeo.dispose();

  // 3. Overhead Header Canopy, Signage, Shower Manifold & Asymmetric Rooftop Assemblies
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.032 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('decon_overhead_header', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.032 * S, 0.048 * S, L.headerD + 0.032 * S, 0.012 * S, 1, 2.8));
  const headerTrim = makeMesh('decon_header_collar', headerTrimGeo, matTrim);
  headerTrim.position.set(0, L.plinthH + L.colH + 0.018 * S, 0);
  animGroup.add(headerTrim);
  headerTrimGeo.dispose();

  mountSurfaceDecal('decon_header_front_sign', headerMesh, matHeaderSign, [L.headerW * 0.78, L.headerH * 0.54], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Overhead central shower manifold + 3 downward nozzles
  const overBarGeo = makeRoundedBox(L.innerHalfW * 1.65, 0.052 * S, 0.14 * S, 0.012 * S, 1, 2.6);
  const overBar = makeMesh('decon_overhead_manifold', overBarGeo, matTrim);
  overBar.position.set(0, L.plinthH + L.colH - 0.018 * S, 0);
  animGroup.add(overBar);
  overBarGeo.dispose();

  const topNozzleGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.018 * S, 0.038 * S],
    [0.052 * S, 0.072 * S], [0.048 * S, 0.082 * S], [0, 0.082 * S]
  ], 12);
  for (const [idx, nx] of [-0.30 * S, 0, 0.30 * S].entries()) {
    const tNoz = makeMesh(`decon_top_nozzle_${idx + 1}`, topNozzleGeo, matSteel);
    tNoz.position.set(nx, L.plinthH + L.colH - 0.034 * S, 0);
    tNoz.rotation.x = Math.PI;
    animGroup.add(tNoz);
  }
  topNozzleGeo.dispose();

  // Asymmetric rooftop pressurized chemical tank (left-top) + curved feed pipe
  const tankGeo = makeLatheProfile([
    [0, -0.26 * S], [L.rTank * 0.72, -0.25 * S], [L.rTank, -0.19 * S],
    [L.rTank, 0.19 * S], [L.rTank * 0.72, 0.25 * S], [0, 0.26 * S]
  ], 14);
  tankGeo.rotateZ(Math.PI * 0.5);
  const tankMesh = markNamedPart(makeMesh('decon_roof_tank', tankGeo, matSteel));
  tankMesh.position.set(-L.headerW * 0.22, L.archH + L.rTank + 0.032 * S, -0.04 * S);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, L.rTank * 1.75, 0.010 * S, 1, 2.6));
  for (const [sIdx, sx] of [-0.14 * S, 0.14 * S].entries()) {
    const saddle = makeMesh(`decon_tank_saddle_${sIdx + 1}`, saddleGeo, matTrim);
    saddle.position.set(-L.headerW * 0.22 + sx, L.archH + 0.036 * S, -0.04 * S);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const roofFeedGeo = makeTaperedTube([
    [-L.headerW * 0.22 + 0.24 * S, L.archH + L.rTank + 0.032 * S, -0.04 * S],
    [-L.headerW * 0.22 + 0.34 * S, L.archH + L.rTank + 0.032 * S, -0.04 * S],
    [-L.headerW * 0.22 + 0.36 * S, L.archH - 0.02 * S, -0.04 * S]
  ], L.rPipe * 0.85, 10, 8, { capEnds: true });
  animGroup.add(makeMesh('decon_roof_feed_pipe', roofFeedGeo, matSteel));
  roofFeedGeo.dispose();

  // Asymmetric rooftop warning beacon (right-top)
  const beaconX = L.headerW * 0.30;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.18, 0.042 * S], [L.rBeacon * 0.92, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const beaconBase = makeMesh('decon_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(beaconX, L.archH - 0.012 * S, 0.04 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCore = makeMesh('decon_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.46, L.rBeacon * 0.56, 0.088 * S, 10), matEmissive, false);
  beaconCore.position.set(beaconX, L.archH + 0.082 * S, 0.04 * S);
  animGroup.add(beaconCore);

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.072 * S], [L.rBeacon * 0.82, 0.118 * S], [L.rBeacon * 0.45, 0.140 * S], [0, 0.146 * S]
  ], 12);
  const beaconDome = markNamedPart(makeMesh('decon_beacon_dome', beaconDomeGeo, matGlass, false));
  beaconDome.position.set(beaconX, L.archH + 0.042 * S, 0.04 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 4. Recessed Telemetry Control Bay (Left Pillar Front) & Circular Pressure Gauge (Right Pillar Front)
  const ctrlW = L.colW * 0.84;
  const ctrlH = 0.34 * S;
  const ctrlD = 0.075 * S;
  const ctrlBayGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.022 * S, 0.032 * S, 0.008 * S, { face: '+z' });
  const ctrlBay = markNamedPart(makeMesh('decon_control_bay', ctrlBayGeo, matTrim));
  ctrlBay.position.set(L.colCenterX, L.plinthH + 1.38 * S, L.colD * 0.5 + ctrlD * 0.5 - 0.012 * S);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  const screenGeo = makeRoundedBox(ctrlW - 0.052 * S, ctrlH * 0.58, 0.012 * S, 0.003 * S, 1, 2.4);
  const screenMesh = makeMesh('decon_telemetry_screen', screenGeo, matTrim);
  screenMesh.position.set(L.colCenterX, L.plinthH + 1.43 * S, L.colD * 0.5 + 0.032 * S);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('decon_screen_face', screenMesh, matScreenDecal, [ctrlW - 0.056 * S, ctrlH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 8);
  btnGeo.rotateX(Math.PI * 0.5);
  const btnRed = makeMesh('decon_btn_stop', btnGeo, matLever);
  btnRed.position.set(L.colCenterX - 0.038 * S, L.plinthH + 1.26 * S, L.colD * 0.5 + 0.044 * S);
  const btnGlow = makeMesh('decon_btn_start', btnGeo, matEmissive, false);
  btnGlow.position.set(L.colCenterX + 0.038 * S, L.plinthH + 1.26 * S, L.colD * 0.5 + 0.044 * S);
  animGroup.add(btnRed, btnGlow);
  btnGeo.dispose();

  // Analog Pressure Gauge on Right Pillar Front
  const gaugeHousingGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.052 * S],
    [L.rGauge * 0.98, 0.062 * S], [0, 0.062 * S]
  ], 14);
  gaugeHousingGeo.rotateX(Math.PI * 0.5);
  const gaugeMesh = markNamedPart(makeMesh('decon_pressure_gauge', gaugeHousingGeo, matSteel));
  gaugeMesh.position.set(-L.colCenterX, L.plinthH + 1.56 * S, L.colD * 0.5 - 0.008 * S);
  animGroup.add(gaugeMesh);
  gaugeHousingGeo.dispose();

  mountSurfaceDecal('decon_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Pressurized Supply Manifold & Service Panel (Back-3/4 Polish)
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.52, L.headerH * 0.68, 0.036 * S, 0.008 * S, 1, 2.6));
  const rearPanel = markNamedPart(makeMesh('decon_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.headerCenterY, -L.headerD * 0.5 - 0.012 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('decon_rear_warning_sign', rearPanel, matRearSign, [L.headerW * 0.44, L.headerH * 0.52], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const inletFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S],
    [0.044 * S, 0.026 * S], [0.044 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  inletFlangeGeo.rotateX(-Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.colCenterX;
    const pz = -L.colD * 0.5 - 0.052 * S;
    const riserGeo = makeTaperedTube([
      [px, L.plinthH + 0.34 * S, pz],
      [px, L.headerCenterY, pz],
      [px, L.headerCenterY, -L.headerD * 0.5 + 0.04 * S]
    ], L.rPipe, 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`decon_rear_riser_${tag}`, riserGeo, matSteel));
    riserGeo.dispose();

    const inlet = makeMesh(`decon_pipe_inlet_${tag}`, inletFlangeGeo, matTrim);
    inlet.position.set(px, L.plinthH + 0.34 * S, pz - 0.012 * S);
    animGroup.add(inlet);

    animGroup.add(makeStrutBetween(
      `decon_rear_bracket_${tag}`,
      [px, L.plinthH + L.colH * 0.55, -L.colD * 0.5 + 0.02 * S],
      [px, L.plinthH + L.colH * 0.55, pz],
      0.020 * S, matTrim, { embed: 0.012 * S }
    ));
  }
  inletFlangeGeo.dispose();

  // 6. Hinged Emergency Pull-Lever (Right Pillar Front — Mandatory Always-Present Joint)
  const leverMountY = L.plinthH + 1.24 * S;
  const leverMountZ = L.colD * 0.5 + 0.016 * S;
  const leverBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const leverBracket = makeMesh('decon_lever_bracket', leverBracketGeo, matTrim);
  leverBracket.position.set(-L.colCenterX, leverMountY, leverMountZ);
  animGroup.add(leverBracket);
  leverBracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.colCenterX, leverMountY, leverMountZ + 0.018 * S], {
    role: 'emergency_pull_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 58] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.92, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.24 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`decon_lever_arm_${sx > 0 ? 'l' : 'r'}`, leverArmGeo, matSteel);
    arm.position.set(sx * 0.048 * S, -0.11 * S, 0.052 * S);
    arm.rotation.x = -0.32;
    leverOffset.add(arm);
  }
  leverArmGeo.dispose();

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.4));
  const leverBar = markNamedPart(makeMesh('decon_lever_handle', leverBarGeo, matLever));
  leverBar.position.set(0, -0.22 * S, 0.090 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  // 7. Optional Twin Swinging Clear-Vinyl Splash Barrier Gates (Structure Knob)
  if (hasBarrierGates) {
    const gateW = L.innerHalfW - 0.042 * S;
    const gateH = 1.12 * S;
    const gateThick = 0.028 * S;
    const gateY = L.plinthH + 0.84 * S;
    const gateZ = 0.16 * S;
    const hingePinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.09 * S, 8);
    const gateFrameGeo = makeRecessedPanel(gateW, gateH, gateThick, 0.042 * S, 0.012 * S, 0.006 * S, { face: '+z' });
    const gatePaneGeo = makeRoundedBox(gateW - 0.088 * S, gateH - 0.092 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW - 0.020 * S, 0.068 * S, gateThick + 0.012 * S, 0.008 * S, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * (L.innerHalfW - 0.012 * S), gateY, gateZ], {
        role: 'barrier_gate_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-85, 85] },
        defaultOpenRatio: openAmount
      }));
      const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.22, 0] });

      for (const hy of [-gateH * 0.34, gateH * 0.34]) {
        const pin = makeMesh(`decon_gate_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, hingePinGeo, matSteel);
        pin.position.set(0, hy, 0);
        doorOffset.add(pin);
      }

      const frame = markNamedPart(makeMesh(`decon_gate_frame_${tag}`, gateFrameGeo, matTrim));
      frame.position.set(-sgn * (gateW * 0.5 + 0.012 * S), 0, 0);
      doorOffset.add(frame);

      const pane = makeMesh(`decon_gate_pane_${tag}`, gatePaneGeo, matGlass, false);
      pane.position.set(-sgn * (gateW * 0.5 + 0.012 * S), 0, 0);
      doorOffset.add(pane);

      const bumper = makeMesh(`decon_gate_bumper_${tag}`, bumperGeo, matBody);
      bumper.position.set(-sgn * (gateW * 0.5 + 0.012 * S), -gateH * 0.24, 0);
      doorOffset.add(bumper);
    }
    hingePinGeo.dispose(); gateFrameGeo.dispose(); gatePaneGeo.dispose(); bumperGeo.dispose();
  }

  // 8. Standard Sockets & Walk-Through-Safe Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.archH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('port_a', animGroup, [-L.colCenterX, L.plinthH + 0.34 * S, -L.colD * 0.5 - 0.14 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.colCenterX, L.plinthH + 0.34 * S, -L.colD * 0.5 - 0.14 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(plinthMesh, { name: 'col_decon_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes.l, { name: 'col_decon_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes.r, { name: 'col_decon_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_decon_header', type: 'box', parentNode: animGroup, layer: 'prop' });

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