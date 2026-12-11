// Asset: energy_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable sci-fi energy barrier with twin emitter pylons, hinged projector gates,
// recessed control console, power cell canister, central energy core, and optional overhead arch.

export const meta = {
  id: 'energy_barrier',
  name: 'Energy Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'blocking_barrier', 'toggleable_field', 'customizable_colorway'],
  sceneTags: ['scifi', 'barrier', 'forcefield', 'energy', 'trigger', 'security', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front control console module slot for keycards, hack devices, or status beacons',
    top_stack: 'Top center of left emitter pylon for stacking relays, sensors, or small props',
    interior_socket: 'Center energy field focal point for status VFX or disruption charges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aegis_cyan',
      options: ['aegis_cyan', 'hazard_amber', 'crimson_lockdown']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.8,
      step: 0.2
    },
    hasOverheadArch: {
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
      label: 'Aegis Security Barrier',
      values: { colorway: 'aegis_cyan', accentColor: '', barrierWidth: 2.0, hasOverheadArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Barricade',
      values: { colorway: 'hazard_amber', accentColor: '', barrierWidth: 1.4, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Lockdown Gate',
      values: { colorway: 'crimson_lockdown', accentColor: '', barrierWidth: 2.8, hasOverheadArch: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Forcefield',
      values: { colorway: 'aegis_cyan', accentColor: '#00E5FF', barrierWidth: 2.2, hasOverheadArch: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Standby Pylons',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrierWidth: 1.8, hasOverheadArch: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_access_terminal',
    'portable_power_cell',
    'laser_tripwire_post',
    'tactical_cover_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aegis_cyan', 'hazard_amber', 'crimson_lockdown'], 'aegis_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.4, 2.8, 2.0);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, hasOverheadArch, openAmount, nightMode, scale: scaleVal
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
    aegis_cyan: {
      body: '#4A5666',
      trim: '#2A303A',
      hardware: '#B8C4D0',
      accentPaint: '#E6A82E',
      energy: '#00E5FF',
      lens: '#8FD3F4'
    },
    hazard_amber: {
      body: '#5A5854',
      trim: '#2D2B29',
      hardware: '#C4BEB4',
      accentPaint: '#E86A2C',
      energy: '#FF9E2C',
      lens: '#FFD599'
    },
    crimson_lockdown: {
      body: '#3C404C',
      trim: '#22242C',
      hardware: '#A8B2C0',
      accentPaint: '#C93B4B',
      energy: '#FF3B6B',
      lens: '#FF9EB5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
  const energyHex = resolveHex(accentColor, pal.energy);

  const S = scaleVal;
  const totalW = barrierWidth * S;
  const pylonW = 0.34 * S;
  const pylonD = 0.42 * S;
  const baseH = 0.12 * S;
  const pylonH = 1.48 * S;
  const capH = 0.14 * S;
  const pylonTopY = baseH + pylonH + capH;
  const pylonX = totalW * 0.5 - pylonW * 0.5;
  const clearSpan = Math.max(0.60 * S, totalW - pylonW * 2.0);
  const railH = 0.075 * S;
  const railD = 0.30 * S;
  const archY = pylonTopY + 0.20 * S;
  const archBeamH = 0.15 * S;
  const archBeamD = 0.24 * S;
  const gatePivotX = pylonX - pylonW * 0.44;
  const gatePivotY = baseH + pylonH * 0.50;
  const gatePivotZ = pylonD * 0.34;
  const gateLen = Math.min(clearSpan * 0.36, 0.38 * S);
  const gateH = pylonH * 0.62;
  const fieldH = hasOverheadArch ? (archY - archBeamH * 0.5 - railH - 0.04 * S) : (pylonH * 0.86);
  const fieldY = railH + 0.03 * S + fieldH * 0.5;
  const rBolt = 0.018 * S;
  const rCore = 0.055 * S;
  const rCell = 0.072 * S;
  const rBeacon = 0.062 * S;
  const rCable = 0.018 * S;

  const L = strictLayout({
    S, totalW, pylonW, pylonD, baseH, pylonH, capH, pylonTopY,
    pylonX, clearSpan, railH, railD, archY, archBeamH, archBeamD,
    gatePivotX, gatePivotY, gatePivotZ, gateLen, gateH, fieldH, fieldY,
    rBolt, rCore, rCell, rBeacon, rCable, hasOverheadArch, openAmount
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;

  const matBody = makeMat('mat_barrier_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.52,
    metalness: 0.18,
    microKind: 'panel_lines',
    weathering: weather
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber',
    weathering: weather
  });
  const matHardware = makeMat('mat_barrier_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_barrier_accent', 'cloth_accent', {
    color: pal.accentPaint,
    roughness: 0.42,
    metalness: 0.12
  });
  const matLens = makeMat('mat_barrier_lens', 'glass_clear', {
    color: pal.lens,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_barrier_core', 'emissive_core', {
    color: energyHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: energyHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: energyHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: energyHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matField = makeCanvasDecal('mat_barrier_field', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, 'rgba(255,255,255,0.62)');
    grad.addColorStop(0.14, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.14)');
    grad.addColorStop(0.86, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.62)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.68)';
    ctx2d.lineWidth = 3;
    const hexR = 24;
    const dx = hexR * 1.5;
    const dy = hexR * Math.sqrt(3);
    for (let row = -1; row <= Math.ceil(h / dy) + 1; row++) {
      for (let col = -1; col <= Math.ceil(w / dx) + 1; col++) {
        const cx = col * dx;
        const cy = row * dy + (col % 2 === 0 ? 0 : dy * 0.5);
        ctx2d.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k;
          const px = cx + Math.cos(ang) * hexR;
          const py = cy + Math.sin(ang) * hexR;
          if (k === 0) ctx2d.moveTo(px, py);
          else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 256,
    height: 256,
    tint: energyHex,
    roughness: 0.14,
    metalness: 0.05,
    transparent: true,
    doubleSide: true,
    emissive: energyHex,
    emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: energyHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: energyHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  matField.depthWrite = false;
  registerMaterialEffect(matField, {
    scrollUV: [0, 0.18],
    pulseHz: 1.2,
    pulseAmpRange: [0.85, 1.15]
  });

  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#15181E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.10 });

  const matScreenDecal = makeCanvasDecal('mat_barrier_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = energyHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = energyHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIELD ACTIVE', w * 0.5, h * 0.34, w - 44);
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('SEC-04 LOCKED', w * 0.5, h * 0.56, w - 44);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? energyHex : '#32485C';
      ctx2d.fillRect(36 + i * 32, h * 0.70, 22, 24);
    }
  }, {
    width: 256,
    height: 192,
    transparent: false,
    roughness: 0.18,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.85 : 0.25,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.85
  });

  const matArchSignDecal = makeCanvasDecal('mat_barrier_arch_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ENERGY BARRIER // 04', w * 0.5, h * 0.64, w - 40);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
    const eHex = rHex(applied.accentColor, p.energy);
    if (matByName.mat_barrier_body) matByName.mat_barrier_body.color.set(p.body);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_hardware) matByName.mat_barrier_hardware.color.set(p.hardware);
    if (matByName.mat_barrier_accent) matByName.mat_barrier_accent.color.set(p.accentPaint);
    if (matByName.mat_barrier_lens) matByName.mat_barrier_lens.color.set(p.lens);
    if (matByName.mat_barrier_core) {
      matByName.mat_barrier_core.color.set(eHex);
      setDayEmissive(matByName.mat_barrier_core, eHex, 0.32);
      setNightEmissive(matByName.mat_barrier_core, eHex, 1.45);
    }
    if (matByName.mat_barrier_field) {
      matByName.mat_barrier_field.color.set(eHex);
      setDayEmissive(matByName.mat_barrier_field, eHex, 0.38);
      setNightEmissive(matByName.mat_barrier_field, eHex, 1.15);
    }
    if (matByName.mat_barrier_screen_decal) {
      setDayEmissive(matByName.mat_barrier_screen_decal, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_barrier_screen_decal, '#FFFFFF', 0.85);
    }
  });

  // 1. Grounded Threshold Conduit Rail & Recessed Emitter Channel
  const railGeo = makeRecessedPanel(L.clearSpan + 0.08 * S, L.railH, L.railD, 0.055 * S, L.railH * 0.46, 0.012 * S, { upAxis: '+y' });
  const railMesh = markNamedPart(makeMesh('barrier_threshold_rail', railGeo, matTrim));
  railMesh.position.set(0, L.railH * 0.5, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const rampPts = [
    [-L.railD * 0.5 - 0.09 * S, 0],
    [L.railD * 0.5 + 0.09 * S, 0],
    [L.railD * 0.5 + 0.01 * S, L.railH * 0.72],
    [-L.railD * 0.5 - 0.01 * S, L.railH * 0.72]
  ];
  const rampGeo = makeBeveledExtrude(rampPts, L.clearSpan * 0.86, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const rampMesh = makeMesh('barrier_threshold_ramp', rampGeo, matBody);
  rampMesh.position.set(0, 0, 0);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const floorStripGeo = makeRoundedBox(L.clearSpan * 0.88, 0.018 * S, 0.048 * S, 0.006 * S, 1, 2.4);
  const floorStrip = makeMesh('barrier_floor_emitter_strip', floorStripGeo, matCore, false);
  floorStrip.position.set(0, L.railH * 0.68, 0);
  animGroup.add(floorStrip);
  floorStripGeo.dispose();

  // 2. Standard Energy Core Node (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.railH + 0.045 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('barrier_energy_core', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.85, 1.35, 0.85);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCollarGeo = new THREE.TorusGeometry(L.rCore * 1.35, 0.014 * S, 8, 16);
  const coreCollar = makeMesh('barrier_core_collar', coreCollarGeo, matHardware);
  coreCollar.rotation.x = Math.PI * 0.5;
  coreCollar.position.set(0, L.railH + 0.020 * S, 0);
  animGroup.add(coreCollar);
  coreCollarGeo.dispose();

  // 3. Left & Right Armored Emitter Pylons
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.24, L.baseH, L.pylonD * 1.24, 0.020 * S, 2, smooth, 0.90));
  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.028 * S, 2, smooth, 0.88));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.94, L.capH, L.pylonD * 0.94, 0.022 * S, 2, smooth, 0.84));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.028 * S, 6);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.62, 0.026 * S, 0.075 * S, 0.006 * S, 1, 2.4));
  const sideEmitterGeo = makeRoundedBox(0.030 * S, L.pylonH * 0.72, 0.055 * S, 0.008 * S, 1, 2.4);
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, L.pylonH * 0.78, 0.11 * S, 0.010 * S, 1, 2.4));

  const pylonMeshes = {};
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const px = sgn * L.pylonX;

    const plinth = markNamedPart(makeMesh(`pylon_base_${sideTag}`, plinthGeo, matTrim));
    plinth.position.set(px, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_bolt_${sideTag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(px + bx * (L.pylonW * 0.50), L.baseH + 0.006 * S, bz * (L.pylonD * 0.50));
        animGroup.add(bolt);
      }
    }

    const body = markNamedPart(makeMesh(`pylon_body_${sideTag}`, pylonBodyGeo, matBody));
    body.position.set(px, L.baseH + L.pylonH * 0.5 - 0.010 * S, 0);
    animGroup.add(body);
    pylonMeshes[sideTag] = body;

    const cap = markNamedPart(makeMesh(`pylon_cap_${sideTag}`, pylonCapGeo, matTrim));
    cap.position.set(px, L.baseH + L.pylonH + L.capH * 0.5 - 0.018 * S, 0);
    animGroup.add(cap);

    // Inner recessed emitter channel facing the barrier opening
    const innerX = px - sgn * (L.pylonW * 0.45);
    const bezel = makeMesh(`pylon_emitter_bezel_${sideTag}`, bezelGeo, matHardware);
    bezel.position.set(innerX, L.baseH + L.pylonH * 0.50, 0);
    animGroup.add(bezel);

    const emitterBar = makeMesh(`pylon_emitter_core_${sideTag}`, sideEmitterGeo, matCore, false);
    emitterBar.position.set(innerX - sgn * 0.016 * S, L.baseH + L.pylonH * 0.50, 0);
    animGroup.add(emitterBar);

    // Front & rear hazard decals
    mountSurfaceDecal(`pylon_hazard_front_${sideTag}`, body, matHazardDecal, [L.pylonW * 0.72, 0.095 * S], {
      face: '+z',
      offsetUV: [0, -L.pylonH * 0.30],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal(`pylon_hazard_back_${sideTag}`, body, matHazardDecal, [L.pylonW * 0.72, 0.095 * S], {
      face: '-z',
      offsetUV: [0, -L.pylonH * 0.30],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Back-3/4 cooling fins & looped power conduit cable
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`pylon_heatsink_${sideTag}_${fi + 1}`, finGeo, matHardware);
      fin.position.set(px, L.baseH + L.pylonH * (0.48 + fi * 0.11), -L.pylonD * 0.48);
      animGroup.add(fin);
    }

    const cablePts = [
      [px, L.baseH + L.pylonH * 0.32, -L.pylonD * 0.40],
      [px, L.baseH + L.pylonH * 0.24, -L.pylonD * 0.62],
      [px - sgn * 0.08 * S, L.baseH * 1.15, -L.pylonD * 0.58],
      [px - sgn * 0.18 * S, L.railH * 0.55, -L.railD * 0.36]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 12, 8);
    const cableMesh = makeMesh(`pylon_cable_${sideTag}`, cableGeo, matTrim);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Accent shoulder trim collar
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.02, 0.055 * S, L.pylonD * 1.02, 0.012 * S, 1, 2.4));
    const collar = makeMesh(`pylon_collar_${sideTag}`, collarGeo, matAccent);
    collar.position.set(px, L.baseH + L.pylonH * 0.84, 0);
    animGroup.add(collar);
    collarGeo.dispose();
  }
  plinthGeo.dispose();
  pylonBodyGeo.dispose();
  pylonCapGeo.dispose();
  boltGeo.dispose();
  finGeo.dispose();
  sideEmitterGeo.dispose();
  bezelGeo.dispose();

  // 4. Asymmetric Hero Accents: Left Control Console (+X) & Right Power Cell Canister (-X)
  const consoleW = 0.28 * S;
  const consoleH = 0.34 * S;
  const consoleD = 0.14 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.028 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('barrier_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(L.pylonX, L.baseH + L.pylonH * 0.56, L.pylonD * 0.48 + consoleD * 0.36);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('barrier_console_screen', consoleMesh, matScreenDecal, [consoleW * 0.74, consoleH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.005 * S,
    insideRecess: true,
    recessDepth: 0.022 * S,
    parent: animGroup
  });

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.032 * S, 0.030 * S, 0.008 * S, 1, 2.4));
  const switchMesh = makeMesh('barrier_override_switch', switchGeo, matAccent);
  switchMesh.position.set(L.pylonX, L.baseH + L.pylonH * 0.56 - consoleH * 0.32, L.pylonD * 0.48 + consoleD * 0.82);
  animGroup.add(switchMesh);
  switchGeo.dispose();

  // Left pylon telemetry antenna stub
  const antennaPts = [
    [L.pylonX + L.pylonW * 0.28, L.pylonTopY - 0.03 * S, -L.pylonD * 0.20],
    [L.pylonX + L.pylonW * 0.32, L.pylonTopY + 0.26 * S, -L.pylonD * 0.24]
  ];
  const antennaGeo = makeTaperedTube(antennaPts, [0.016 * S, 0.008 * S], 8, 8);
  const antennaMesh = makeMesh('pylon_antenna_l', antennaGeo, matHardware);
  animGroup.add(antennaMesh);
  antennaGeo.dispose();

  // Right pylon detachable power cell canister (watertight lathe with [0, y0] and [0, y1])
  const cellH = 0.42 * S;
  const cellProfile = [
    [0, 0],
    [L.rCell * 0.86, 0],
    [L.rCell, 0.025 * S],
    [L.rCell, cellH * 0.22],
    [L.rCell * 0.90, cellH * 0.26],
    [L.rCell * 0.90, cellH * 0.74],
    [L.rCell, cellH * 0.78],
    [L.rCell, cellH - 0.025 * S],
    [L.rCell * 0.82, cellH],
    [0, cellH]
  ];
  const cellGeo = makeLatheProfile(cellProfile, 14);
  const cellX = -L.pylonX - L.pylonW * 0.56;
  const cellBaseY = L.baseH + L.pylonH * 0.34;
  const cellMesh = markNamedPart(makeMesh('barrier_power_cell', cellGeo, matHardware));
  cellMesh.position.set(cellX, cellBaseY, 0);
  animGroup.add(cellMesh);
  cellGeo.dispose();

  const cellCoreGeo = new THREE.CylinderGeometry(L.rCell * 0.93, L.rCell * 0.93, cellH * 0.38, 12);
  const cellCore = makeMesh('barrier_power_cell_core', cellCoreGeo, matCore, false);
  cellCore.position.set(cellX, cellBaseY + cellH * 0.50, 0);
  animGroup.add(cellCore);
  cellCoreGeo.dispose();

  for (const cy of [cellBaseY + cellH * 0.16, cellBaseY + cellH * 0.84]) {
    makeStrutBetween(`cell_bracket_${cy > cellBaseY + cellH * 0.5 ? 'top' : 'bot'}`,
      [-L.pylonX - L.pylonW * 0.36, cy, 0],
      [cellX, cy, 0],
      0.024 * S, matTrim, { embed: 0.018 * S, parent: animGroup });
  }

  // 5. Hinged Emitter Gate Wings (door_l_pivot & door_r_pivot — Zeroed Rest Pose)
  const wingPts = [
    [0, -L.gateH * 0.5],
    [L.gateLen, -L.gateH * 0.36],
    [L.gateLen, L.gateH * 0.36],
    [0, L.gateH * 0.5]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.048 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateLen * 0.78, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.4));
  const nozzleGeo = makeRoundedBox(0.032 * S, L.gateH * 0.62, 0.036 * S, 0.008 * S, 1, 2.4);
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.095 * S, 10);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const pivotName = `door_${sideTag}_pivot`;
    const limits = sgn > 0 ? { y: [-95, 0] } : { y: [0, 95] };
    const gatePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.gatePivotX, L.gatePivotY, L.gatePivotZ], {
      role: 'emitter_gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: limits,
      defaultOpenRatio: openAmount
    }));

    const previewAngle = sgn > 0 ? (-openAmount * 1.48) : (openAmount * 1.48);
    const gateOffset = makeOffsetGroup(gatePivot, `door_${sideTag}_offset`, { rot: [0, previewAngle, 0] });

    // Mechanical hinge knuckles bridging pylon and gate wing
    for (const ky of [-L.gateH * 0.32, L.gateH * 0.32]) {
      const knuckle = makeMesh(`gate_hinge_${sideTag}_${ky > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matHardware);
      knuckle.position.set(0, ky, 0);
      gateOffset.add(knuckle);
    }

    const wingMesh = markNamedPart(makeMesh(`emitter_gate_wing_${sideTag}`, wingGeo, matBody));
    if (sgn > 0) {
      wingMesh.rotation.y = Math.PI;
    }
    gateOffset.add(wingMesh);

    for (const vy of [-L.gateH * 0.22, L.gateH * 0.22]) {
      const vane = makeMesh(`emitter_vane_${sideTag}_${vy > 0 ? 'top' : 'bot'}`, vaneGeo, matHardware);
      vane.position.set(-sgn * L.gateLen * 0.48, vy, 0);
      gateOffset.add(vane);
    }

    const nozzle = makeMesh(`emitter_nozzle_${sideTag}`, nozzleGeo, matCore, false);
    nozzle.position.set(-sgn * (L.gateLen + 0.012 * S), 0, 0);
    gateOffset.add(nozzle);
  }
  wingGeo.dispose();
  vaneGeo.dispose();
  nozzleGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 6. Optional Overhead Emitter Arch vs. Twin Beacon Caps (Structure Knob)
  if (hasOverheadArch) {
    const archW = L.totalW - L.pylonW * 0.35;
    const archBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(archW, L.archBeamH, L.archBeamD, 0.022 * S, 2, smooth));
    const archBeam = markNamedPart(makeMesh('barrier_overhead_arch', archBeamGeo, matBody));
    archBeam.position.set(0, L.archY, 0);
    animGroup.add(archBeam);
    archBeamGeo.dispose();

    const archTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(archW * 0.92, 0.036 * S, L.archBeamD + 0.020 * S, 0.008 * S, 1, 2.4));
    const archTrim = makeMesh('barrier_arch_top_trim', archTrimGeo, matTrim);
    archTrim.position.set(0, L.archY + L.archBeamH * 0.5 + 0.010 * S, 0);
    animGroup.add(archTrim);
    archTrimGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(`arch_stanchion_${sideTag}`,
        [sgn * L.pylonX, L.pylonTopY - 0.03 * S, 0],
        [sgn * (archW * 0.44), L.archY - L.archBeamH * 0.20, 0],
        [0.068 * S, 0.056 * S], matHardware, { embed: 0.020 * S, parent: animGroup });
    }

    const topEmitterGeo = makeRoundedBox(L.clearSpan * 0.78, 0.024 * S, 0.052 * S, 0.008 * S, 1, 2.4);
    const topEmitter = makeMesh('barrier_arch_emitter_bar', topEmitterGeo, matCore, false);
    topEmitter.position.set(0, L.archY - L.archBeamH * 0.5 - 0.006 * S, 0);
    animGroup.add(topEmitter);
    topEmitterGeo.dispose();

    mountSurfaceDecal('barrier_arch_sign_front', archBeam, matArchSignDecal, [Math.min(archW * 0.72, 1.15 * S), L.archBeamH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('barrier_arch_sign_back', archBeam, matArchSignDecal, [Math.min(archW * 0.72, 1.15 * S), L.archBeamH * 0.72], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const beaconProfile = [
      [0, 0],
      [L.rBeacon * 1.15, 0],
      [L.rBeacon * 1.15, 0.026 * S],
      [L.rBeacon * 0.88, 0.042 * S],
      [L.rBeacon * 0.72, 0.115 * S],
      [L.rBeacon * 0.35, 0.145 * S],
      [0, 0.155 * S]
    ];
    const beaconLensGeo = makeLatheProfile(beaconProfile, 14);
    const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.46, 10, 8);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const bLens = markNamedPart(makeMesh(`pylon_beacon_dome_${sideTag}`, beaconLensGeo, matLens, false));
      bLens.position.set(sgn * L.pylonX, L.pylonTopY - 0.015 * S, 0);
      animGroup.add(bLens);

      const bCore = makeMesh(`pylon_beacon_core_${sideTag}`, beaconCoreGeo, matCore, false);
      bCore.position.set(sgn * L.pylonX, L.pylonTopY + 0.052 * S, 0);
      animGroup.add(bCore);
    }
    beaconLensGeo.dispose();
    beaconCoreGeo.dispose();
  }

  // 7. Active Holographic Energy Barrier Field Sheet (retracts cleanly as openAmount approaches 1)
  if (openAmount < 0.80) {
    const fieldScale = clamp(1.0 - openAmount * 0.85, 0.25, 1.0, 1.0);
    const fieldW = L.clearSpan * 0.96 * fieldScale;
    const fieldGeo = makeSubdividedSheet(fieldW, L.fieldH, 0.010 * S, {
      segX: 4,
      segY: 3,
      centered: true
    });
    const fieldMesh = markNamedPart(makeMesh('barrier_energy_field', fieldGeo, matField, false));
    fieldMesh.position.set(0, L.fieldY, 0);
    fieldMesh.userData.allowFloat = true;
    animGroup.add(fieldMesh);
    fieldGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [L.pylonX, L.baseH + L.pylonH * 0.56, L.pylonD * 0.48 + consoleD + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.pylonX, L.pylonTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.fieldY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(pylonMeshes.l, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pylonMeshes.r, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(railMesh, { name: 'col_threshold_rail', type: 'box', parentNode: animGroup, layer: 'prop' });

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