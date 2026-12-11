// Asset: hospital_medical_cart | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Persona: clinical_lab_pro
// Features: recessed drawer bay, dual prismatic drawers, O2 tank rear bay, optional ECG monitor & IV pole

export const meta = {
  id: 'hospital_medical_cart',
  name: 'Hospital Medical Cart',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'cart', 'crash_cart', 'workstation', 'healthcare', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary sterilized top work surface for instruments, trays, or pickups',
    interior_socket: 'Inside top medication drawer cavity for vials, syringes, or small pickups',
    monitor_slot: 'Rear-left equipment mount point for telemetry or status displays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'emergency_red', 'pediatric_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasVitalsMonitor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIvPole: {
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
      label: 'Clinical Crash Cart',
      values: { colorway: 'clinical_white', accentColor: '', cartWidth: 0.78, hasVitalsMonitor: true, hasIvPole: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Utility Cart',
      values: { colorway: 'clinical_white', accentColor: '', cartWidth: 0.64, hasVitalsMonitor: false, hasIvPole: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Trauma ICU Station',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.96, hasVitalsMonitor: true, hasIvPole: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Telemetry',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', cartWidth: 0.82, hasVitalsMonitor: true, hasIvPole: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pediatric IV Cart',
      values: { colorway: 'pediatric_mint', accentColor: '#3FB950', cartWidth: 0.72, hasVitalsMonitor: false, hasIvPole: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'clinic_medicine_cabinet',
    'hospital_iv_drip_stand',
    'clinic_exam_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'emergency_red', 'pediatric_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.64, 0.96, 0.78);
  const hasVitalsMonitor = options.hasVitalsMonitor !== undefined ? Boolean(options.hasVitalsMonitor) : true;
  const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, cartWidth, hasVitalsMonitor, hasIvPole, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { body: '#EDF2F7', trim: '#2F6FD6', bumper: '#3A414A', steel: '#C2CDD8', bin: '#E5A93B', o2: '#2E8B57', glow: '#00E5FF' },
    emergency_red:  { body: '#C93B4B', trim: '#EEF3F8', bumper: '#2E333B', steel: '#B8C4D0', bin: '#E5A93B', o2: '#2E8B57', glow: '#FF5252' },
    pediatric_mint: { body: '#DDF2EC', trim: '#3B9E82', bumper: '#4A5562', steel: '#C4D0DC', bin: '#F0B642', o2: '#2F855A', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const rWheel = 0.044 * S;
  const casterH = 0.115 * S;
  const bumperH = 0.052 * S;
  const workTopY = 0.84 * S;
  const topThick = 0.044 * S;
  const cabW = cartWidth * S;
  const cabD = 0.50 * S;
  const cabBotY = casterH + bumperH - 0.006 * S;
  const cabTopY = workTopY - topThick + 0.006 * S;
  const cabH = cabTopY - cabBotY;
  const bayBorder = 0.036 * S;
  const bayW = cabW - bayBorder * 2;
  const bayH = cabH - bayBorder * 2;
  const drawerW = bayW - 0.014 * S;
  const drawerD = 0.36 * S;
  const drawerTopH = bayH * 0.23;
  const drawerMidH = bayH * 0.28;
  const drawerBotH = bayH * 0.36;
  const drawerStroke = 0.28 * S;
  const rPole = 0.013 * S;
  const rTank = 0.058 * S;
  const rVial = 0.014 * S;

  const L = strictLayout({
    S, rWheel, casterH, bumperH, workTopY, topThick,
    cabW, cabD, cabBotY, cabTopY, cabH, bayBorder, bayW, bayH,
    drawerW, drawerD, drawerTopH, drawerMidH, drawerBotH, drawerStroke,
    rPole, rTank, rVial, hasVitalsMonitor, hasIvPole
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matBumper = makeMat('mat_cart_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_cart_dark_metal', 'metal_hardware', {
    color: '#343B44', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBin = makeMat('mat_cart_sharps', 'secondary_trim', {
    color: pal.bin, roughness: 0.48, metalness: 0.04
  });
  const matO2 = makeMat('mat_cart_o2', 'secondary_trim', {
    color: pal.o2, roughness: 0.34, metalness: 0.22
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matFluid = makeMat('mat_cart_saline', 'primary_surface', {
    color: '#BCEEFF', roughness: 0.14, metalness: 0.06
  });
  const matEmissive = makeMat('mat_cart_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWheelRubber = makeMat('mat_cart_wheel', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, aoAxis: 'radial_y', microKind: 'rubber'
  });

  const matUnitBadge = makeCanvasDecal('mat_cart_unit_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E53E3E';
    ctx2d.fillRect(10, 12, 34, 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(23, 18, 8, 28);
    ctx2d.fillRect(15, 28, 24, 8);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MED-04', 56, 25, w - 68);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('EMERGENCY UNIT', 56, 46, w - 68);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.12 });

  const matSharpsDecal = makeCanvasDecal('mat_cart_sharps_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6C343';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1A202C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1A202C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHARPS', w * 0.5, h * 0.42, w - 24);
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('BIOHAZARD', w * 0.5, h * 0.72, w - 24);
  }, { width: 128, height: 96, roughness: 0.42, metalness: 0.04 });

  const matEcgScreen = makeCanvasDecal('mat_cart_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#143048';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#22E584';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const ecgPts = [
      [20, 115], [75, 115], [95, 102], [110, 115], [130, 115],
      [142, 132], [156, 46], [172, 148], [188, 115], [220, 115],
      [245, 96], [270, 115], [320, 115], [335, 132], [350, 52]
    ];
    ecgPts.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let x = 20; x <= 345; x += 12) {
      const y = 225 - Math.sin(x * 0.06) * 26 - Math.cos(x * 0.12) * 10;
      if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#22E584';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('72', w - 24, 115, 130);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HR BPM', w - 24, 62, 130);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('98%', w - 24, 232, 130);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SpO2', w - 24, 182, 130);
    ctx2d.fillStyle = '#FFB020';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NIBP 120/80', 24, h - 34, 290);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('TEMP 36.8C', w - 24, h - 34, 150);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_bumper) matByName.mat_cart_bumper.color.set(p.bumper);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(gHex);
      setDayEmissive(matByName.mat_cart_led, gHex, 0.24);
      setNightEmissive(matByName.mat_cart_led, gHex, 1.45);
    }
    if (matByName.mat_cart_ecg_screen) {
      setDayEmissive(matByName.mat_cart_ecg_screen, '#38BDF8', 0.35);
      setNightEmissive(matByName.mat_cart_ecg_screen, '#38BDF8', 1.15);
    }
  });

  // 1. Base Bumper Deck & 4 Swivel Casters
  const bumperDeck = markNamedPart(makeMesh(
    'cart_bumper_deck',
    makeRoundedBox(L.cabW + 0.068 * S, L.bumperH, L.cabD + 0.068 * S, 0.022 * S, 2, smoothVal),
    matBumper
  ));
  bumperDeck.position.set(0, L.casterH + L.bumperH * 0.5, 0);
  animGroup.add(bumperDeck);

  const chassisPlate = makeMesh(
    'cart_chassis_plate',
    makeRoundedBox(L.cabW + 0.012 * S, 0.018 * S, L.cabD + 0.012 * S, 0.008 * S, 1, 2.6),
    matDarkMetal
  );
  chassisPlate.position.set(0, L.casterH + 0.004 * S, 0);
  animGroup.add(chassisPlate);

  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.92, -0.018 * S], [L.rWheel, -0.011 * S],
    [L.rWheel, 0.011 * S], [L.rWheel * 0.92, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.021 * S], [L.rWheel * 0.48, -0.021 * S], [L.rWheel * 0.48, 0.021 * S], [0, 0.021 * S]
  ], 10);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const stemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 8);
  const cornerPodGeo = makeRoundedBox(0.068 * S, L.bumperH + 0.012 * S, 0.068 * S, 0.024 * S, 2, 2.2);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.065 * S);
      const cz = sz * (L.cabD * 0.5 - 0.065 * S);

      const wheel = markNamedPart(makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matWheelRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);

      const hub = makeMesh(`cart_caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);

      const yoke = makeMesh(`cart_caster_yoke_${tag}`, yokeGeo, matDarkMetal);
      yoke.position.set(cx, L.rWheel + 0.038 * S, cz);

      const stem = makeMesh(`cart_caster_stem_${tag}`, stemGeo, matSteel);
      stem.position.set(cx, L.casterH - 0.022 * S, cz);

      const pod = makeMesh(`cart_bumper_pod_${tag}`, cornerPodGeo, matBumper);
      pod.position.set(sx * (L.cabW * 0.5 + 0.018 * S), L.casterH + L.bumperH * 0.5, sz * (L.cabD * 0.5 + 0.018 * S));

      animGroup.add(wheel, hub, yoke, stem, pod);

      if (sz > 0) {
        const brake = makeMesh(`cart_caster_brake_${tag}`, makeRoundedBox(0.032 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.6), matTrim);
        brake.position.set(cx, L.rWheel + 0.044 * S, cz + 0.032 * S);
        brake.rotation.x = 0.25;
        animGroup.add(brake);
      }
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); yokeGeo.dispose(); stemGeo.dispose(); cornerPodGeo.dispose();

  // 2. Main Clinical Cabinet (Hollow Front Recessed Bay)
  const cabBody = markNamedPart(makeMesh(
    'cart_cabinet_body',
    makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.bayBorder, L.drawerD + 0.018 * S, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  cabBody.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabBody);

  // Corner vertical accent pillars (stepped proud to avoid Z-fighting)
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.cabH - 0.012 * S, 0.034 * S, 0.010 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`cart_corner_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
      pillar.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.cabBotY + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.010 * S));
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  // Upper front fascia badge & status LED strip
  const fasciaPanel = makeMesh(
    'cart_front_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.012 * S, 0.048 * S, 0.020 * S, 0.006 * S, 1, 2.6)),
    matDarkMetal
  );
  fasciaPanel.position.set(0, L.cabTopY - 0.022 * S, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(fasciaPanel);

  mountSurfaceDecal('cart_unit_badge_decal', fasciaPanel, matUnitBadge, [0.16 * S, 0.038 * S], {
    face: '+z', offsetUV: [-L.bayW * 0.30, 0], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [idx, lx] of [[1, L.bayW * 0.24], [2, L.bayW * 0.30], [3, L.bayW * 0.36]]) {
    const led = makeMesh(`cart_status_led_${idx}`, ledGeo, matEmissive, false);
    led.position.set(lx, L.cabTopY - 0.022 * S, L.cabD * 0.5 + 0.018 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 3. Drawers (Top & Mid Prismatic Slide + Bottom Deep Drawer)
  const bayTopY = L.cabBotY + L.bayBorder + L.bayH - 0.030 * S;
  const topDrawerY = bayTopY - L.drawerTopH * 0.5 - 0.010 * S;
  const midDrawerY = topDrawerY - (L.drawerTopH + L.drawerMidH) * 0.5 - 0.014 * S;
  const botDrawerY = midDrawerY - (L.drawerMidH + L.drawerBotH) * 0.5 - 0.014 * S;

  const buildDrawerHandle = (prefix, parent, yPos, zFace, handleW) => {
    const bar = makeMesh(`${prefix}_handle_bar`, bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.6)), matSteel);
    bar.position.set(0, yPos, zFace + 0.028 * S);
    parent.add(bar);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `${prefix}_handle_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * (handleW * 0.42), yPos, zFace],
        [sx * (handleW * 0.42), yPos, zFace + 0.026 * S],
        0.007 * S, matSteel, { parent, embed: 0.006 * S }
      );
    }
  };

  // Top Drawer (Prismatic Slide + Medical Vials Inside)
  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, topDrawerY, L.cabD * 0.5], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const topBox = markNamedPart(makeMesh(
    'cart_drawer_top_box',
    makeRecessedPanel(L.drawerW, L.drawerTopH, L.drawerD, 0.016 * S, L.drawerTopH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matBody
  ));
  topBox.position.set(0, 0, -L.drawerD * 0.5);
  const topFront = makeMesh(
    'cart_drawer_top_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerTopH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smoothVal)),
    matBody
  );
  topFront.position.set(0, 0, 0.006 * S);
  const topAccent = makeMesh('cart_drawer_top_strip', makeRoundedBox(L.drawerW - 0.03 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
  topAccent.position.set(0, L.drawerTopH * 0.28, 0.019 * S);
  drawerTopOff.add(topBox, topFront, topAccent);
  buildDrawerHandle('cart_drawer_top', drawerTopOff, -0.006 * S, 0.017 * S, L.drawerW * 0.46);

  // Interior medical vials & organizer divider inside top drawer
  const divider = makeMesh('cart_drawer_top_divider', makeRoundedBox(0.008 * S, L.drawerTopH * 0.62, L.drawerD - 0.04 * S, 0.002 * S, 1, 2.4), matSteel);
  divider.position.set(0, -L.drawerTopH * 0.06, -L.drawerD * 0.5);
  drawerTopOff.add(divider);

  const vialGeo = makeLatheProfile([
    [0, 0], [L.rVial, 0], [L.rVial, 0.042 * S], [L.rVial * 0.62, 0.052 * S],
    [L.rVial * 0.62, 0.064 * S], [L.rVial * 0.76, 0.068 * S], [0, 0.068 * S]
  ], 10);
  for (const [vi, vx, vz] of [[1, -0.14, -0.10], [2, -0.09, -0.11], [3, -0.12, -0.16]]) {
    const vial = makeMesh(`cart_med_vial_${vi}`, vialGeo, vi === 2 ? matTrim : matFluid);
    vial.position.set(vx * S, -L.drawerTopH * 0.36, vz * S);
    drawerTopOff.add(vial);
  }
  vialGeo.dispose();

  const medKitBox = makeMesh('cart_med_bandage_box', makeRoundedBox(0.11 * S, 0.044 * S, 0.08 * S, 0.006 * S, 1, 2.5), matTrim);
  medKitBox.position.set(0.11 * S, -L.drawerTopH * 0.18, -0.13 * S);
  drawerTopOff.add(medKitBox);

  // Middle Drawer (Prismatic Slide, staggered open)
  const drawerMidPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [0, midDrawerY, L.cabD * 0.5], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke * 0.9] }, defaultOpenRatio: openAmount * 0.5
  }));
  const drawerMidOff = makeOffsetGroup(drawerMidPivot, 'drawer_mid_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.45] });
  const midBox = markNamedPart(makeMesh(
    'cart_drawer_mid_box',
    makeRecessedPanel(L.drawerW, L.drawerMidH, L.drawerD, 0.016 * S, L.drawerMidH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matBody
  ));
  midBox.position.set(0, 0, -L.drawerD * 0.5);
  const midFront = makeMesh(
    'cart_drawer_mid_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerMidH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smoothVal)),
    matBody
  );
  midFront.position.set(0, 0, 0.006 * S);
  const midAccent = makeMesh('cart_drawer_mid_strip', makeRoundedBox(L.drawerW - 0.03 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
  midAccent.position.set(0, L.drawerMidH * 0.30, 0.019 * S);
  const gauzePack = makeMesh('cart_gauze_pack', makeRoundedBox(0.16 * S, 0.056 * S, 0.12 * S, 0.012 * S, 2, 2.2), matFluid);
  gauzePack.position.set(-0.08 * S, -L.drawerMidH * 0.16, -0.14 * S);
  drawerMidOff.add(midBox, midFront, midAccent, gauzePack);
  buildDrawerHandle('cart_drawer_mid', drawerMidOff, -0.006 * S, 0.017 * S, L.drawerW * 0.46);

  // Bottom Deep Drawer (Closed Heavy Storage)
  const botFront = markNamedPart(makeMesh(
    'cart_drawer_bot_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerBotH + 0.008 * S, 0.026 * S, 0.008 * S, 2, smoothVal)),
    matBody
  ));
  botFront.position.set(0, botDrawerY, L.cabD * 0.5 + 0.006 * S);
  const botAccent = makeMesh('cart_drawer_bot_strip', makeRoundedBox(L.drawerW - 0.03 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
  botAccent.position.set(0, botDrawerY + L.drawerBotH * 0.32, L.cabD * 0.5 + 0.020 * S);
  animGroup.add(botFront, botAccent);
  buildDrawerHandle('cart_drawer_bot', animGroup, botDrawerY + 0.010 * S, L.cabD * 0.5 + 0.019 * S, L.drawerW * 0.50);

  // 4. Molded Worktop, Guard Rails & Tabletop Clinical Props
  const workTop = markNamedPart(makeMesh(
    'cart_worktop',
    makeRoundedBox(L.cabW + 0.040 * S, L.topThick, L.cabD + 0.036 * S, 0.014 * S, 2, smoothVal),
    matBody
  ));
  workTop.position.set(0, L.workTopY - L.topThick * 0.5, 0);
  animGroup.add(workTop);

  const matPad = makeMesh(
    'cart_worktop_mat',
    makeRoundedBox(L.cabW * 0.72, 0.007 * S, L.cabD * 0.66, 0.004 * S, 1, 2.6),
    matBumper
  );
  matPad.position.set(0, L.workTopY + 0.0035 * S, 0.02 * S);
  animGroup.add(matPad);

  // 3-sided perimeter stainless guard rail
  const railY = L.workTopY + 0.056 * S;
  const railX = L.cabW * 0.5 - 0.006 * S;
  const railBackZ = -L.cabD * 0.5 + 0.010 * S;
  const railFwdZ = L.cabD * 0.5 - 0.036 * S;
  makeStrutBetween('cart_rail_back', [-railX, railY, railBackZ], [railX, railY, railBackZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`cart_rail_side_${tag}`, [sx * railX, railY, railBackZ], [sx * railX, railY, railFwdZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`cart_rail_post_${tag}_b`, [sx * railX, L.workTopY - 0.006 * S, railBackZ], [sx * railX, railY, railBackZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`cart_rail_post_${tag}_f`, [sx * railX, L.workTopY - 0.006 * S, railFwdZ], [sx * railX, railY, railFwdZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
  }

  // Stainless instrument tray & clipboard on worktop (clear of tabletop_center)
  const instTray = markNamedPart(makeMesh(
    'cart_instrument_tray',
    makeRecessedPanel(0.18 * S, 0.026 * S, 0.12 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
    matSteel
  ));
  instTray.position.set(L.cabW * 0.25, L.workTopY + 0.016 * S, 0.11 * S);
  const syringeBarrel = makeMesh('cart_syringe_barrel', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.085 * S], [0.002 * S, 0.11 * S], [0, 0.11 * S]], 8), matFluid);
  syringeBarrel.rotation.set(0, 0.4, Math.PI * 0.5);
  syringeBarrel.position.set(L.cabW * 0.25 + 0.045 * S, L.workTopY + 0.020 * S, 0.11 * S);
  animGroup.add(instTray, syringeBarrel);

  // 5. Left Push Handle & Right Sharps Biohazard Bin (Macro Asymmetry)
  const handleX = L.cabW * 0.5 + 0.088 * S;
  const pushHandleGeo = makeTaperedTube([
    [L.cabW * 0.5 - 0.01 * S, L.workTopY - 0.02 * S, -0.14 * S],
    [handleX, L.workTopY + 0.025 * S, -0.14 * S],
    [handleX, L.workTopY + 0.025 * S, 0.14 * S],
    [L.cabW * 0.5 - 0.01 * S, L.workTopY - 0.02 * S, 0.14 * S]
  ], 0.014 * S, 20, 10);
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', pushHandleGeo, matSteel));
  const handleGrip = makeMesh('cart_push_grip', makeRoundedBox(0.036 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, 2.2), matBumper);
  handleGrip.position.set(handleX, L.workTopY + 0.025 * S, 0);
  animGroup.add(pushHandle, handleGrip);
  pushHandleGeo.dispose();

  const binX = -L.cabW * 0.5 - 0.095 * S;
  const binY = L.cabTopY - 0.18 * S;
  const sharpsBin = markNamedPart(makeMesh(
    'cart_sharps_bin',
    makeRoundedBox(0.14 * S, 0.22 * S, 0.16 * S, 0.016 * S, 2, 2.4, 0.90),
    matBin
  ));
  sharpsBin.position.set(binX, binY, 0.02 * S);
  const sharpsLid = makeMesh('cart_sharps_lid', makeRoundedBox(0.152 * S, 0.036 * S, 0.172 * S, 0.010 * S, 2, 2.4), matBody);
  sharpsLid.position.set(binX, binY + 0.118 * S, 0.02 * S);
  const sharpsBracket = makeMesh('cart_sharps_bracket', makeRoundedBox(0.042 * S, 0.064 * S, 0.18 * S, 0.006 * S, 1, 2.6), matDarkMetal);
  sharpsBracket.position.set(-L.cabW * 0.5 - 0.018 * S, binY + 0.03 * S, 0.02 * S);
  animGroup.add(sharpsBin, sharpsLid, sharpsBracket);
  mountSurfaceDecal('cart_sharps_label', sharpsBin, matSharpsDecal, [0.105 * S, 0.080 * S], {
    face: '-x', offsetUV: [0, 0.01 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 6. Back 3/4 Service Panel, Oxygen Tank Cradle & Power Cord Hook
  const rearPanel = markNamedPart(makeMesh(
    'cart_rear_service_panel',
    makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.76, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`cart_rear_vent_${vi + 1}`, makeRoundedBox(L.cabW * 0.28, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.6), matSteel);
    slat.position.set(-L.cabW * 0.18, L.cabBotY + L.cabH * 0.36 + vi * 0.032 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(slat);
  }

  // Rear-left Oxygen Cylinder + Regulator
  const o2X = L.cabW * 0.22;
  const o2Z = -L.cabD * 0.5 - L.rTank - 0.016 * S;
  const o2Geo = makeLatheProfile([
    [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.02 * S], [L.rTank, 0.36 * S],
    [L.rTank * 0.76, 0.43 * S], [L.rTank * 0.34, 0.46 * S], [L.rTank * 0.34, 0.50 * S], [0, 0.50 * S]
  ], 14);
  const o2Tank = markNamedPart(makeMesh('cart_o2_tank', o2Geo, matO2));
  o2Tank.position.set(o2X, L.cabBotY + 0.04 * S, o2Z);
  const o2Valve = makeMesh('cart_o2_regulator', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6)), matBrass);
  o2Valve.position.set(o2X, L.cabBotY + 0.555 * S, o2Z);
  const o2BaseCup = makeMesh('cart_o2_cradle_base', makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.5), matDarkMetal);
  o2BaseCup.position.set(o2X, L.cabBotY + 0.035 * S, o2Z + 0.015 * S);
  animGroup.add(o2Tank, o2Valve, o2BaseCup);
  o2Geo.dispose();

  for (const [si, sy] of [[1, L.cabBotY + 0.16 * S], [2, L.cabBotY + 0.34 * S]]) {
    const strapGeo = makeTaperedTube([
      [o2X - 0.055 * S, sy, -L.cabD * 0.5 + 0.006 * S],
      [o2X - L.rTank - 0.010 * S, sy, o2Z],
      [o2X, sy, o2Z - L.rTank - 0.010 * S],
      [o2X + L.rTank + 0.010 * S, sy, o2Z],
      [o2X + 0.055 * S, sy, -L.cabD * 0.5 + 0.006 * S]
    ], 0.008 * S, 16, 6, { profile: 'strap' });
    animGroup.add(makeMesh(`cart_o2_strap_${si}`, strapGeo, matSteel));
    strapGeo.dispose();
  }

  // 7. Structure Knob 1: Articulated Vitals Monitor (Rear-Left Top)
  const monBaseX = L.cabW * 0.28;
  const monBaseZ = -L.cabD * 0.5 + 0.065 * S;
  if (L.hasVitalsMonitor) {
    const monPostGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.03 * S], [0.018 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const monPost = markNamedPart(makeMesh('cart_monitor_post', monPostGeo, matSteel));
    monPost.position.set(monBaseX, L.workTopY - 0.010 * S, monBaseZ);
    animGroup.add(monPost);
    monPostGeo.dispose();

    const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [monBaseX, L.workTopY + 0.22 * S, monBaseZ], {
      role: 'monitor_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
      limitsDeg: { y: [-45, 45] }
    }));
    const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.12, -0.18, 0] });

    const monW = 0.30 * S, monH = 0.23 * S, monD = 0.088 * S;
    const monHousing = markNamedPart(makeMesh(
      'cart_vitals_monitor',
      makeRecessedPanel(monW, monH, monD, 0.022 * S, 0.016 * S, 0.010 * S, { upAxis: '+z' }),
      matBody
    ));
    monHousing.position.set(0, monH * 0.44, 0.018 * S);

    const monRearCap = makeMesh('cart_monitor_rear_pack', makeRoundedBox(monW * 0.78, monH * 0.72, 0.034 * S, 0.012 * S, 2, 2.4), matDarkMetal);
    monRearCap.position.set(0, monH * 0.44, -0.028 * S);

    const monHandleGeo = makeTaperedTube([
      [-0.085 * S, monH * 0.90, 0.014 * S], [-0.075 * S, monH * 1.07, 0.014 * S],
      [0.075 * S, monH * 1.07, 0.014 * S], [0.085 * S, monH * 0.90, 0.014 * S]
    ], 0.010 * S, 14, 8);
    const monHandle = makeMesh('cart_monitor_handle', monHandleGeo, matTrim);
    monHandleGeo.dispose();

    const monGlass = makeMesh('cart_monitor_glass', makeRoundedBox(monW - 0.048 * S, monH - 0.048 * S, 0.005 * S, 0.002 * S, 1, 2.6), matGlass, false);
    monGlass.position.set(-0.014 * S, monH * 0.44, 0.056 * S);

    const monLed = makeMesh('cart_monitor_power_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matEmissive, false);
    monLed.position.set(monW * 0.40, monH * 0.74, 0.062 * S);

    const monDial = makeMesh('cart_monitor_knob', makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.016 * S], [0, 0.016 * S]], 10), matTrim);
    monDial.rotation.x = Math.PI * 0.5;
    monDial.position.set(monW * 0.40, monH * 0.24, 0.056 * S);

    monitorOff.add(monHousing, monRearCap, monHandle, monGlass, monLed, monDial);

    mountSurfaceDecal('cart_monitor_ecg_decal', monHousing, matEcgScreen, [monW - 0.068 * S, monH - 0.052 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.016 * S, offsetUV: [-0.016 * S, 0],
      surfaceOffset: 0.003 * S, parent: monitorOff
    });
  }

  // 8. Structure Knob 2: Telescoping IV Pole & Saline Bag (Rear-Right Corner)
  if (L.hasIvPole) {
    const ivX = -L.cabW * 0.5 + 0.055 * S;
    const ivZ = -L.cabD * 0.5 + 0.055 * S;
    const ivTopY = 1.64 * S;

    const ivClamp = makeMesh('cart_iv_clamp', makeRoundedBox(0.064 * S, 0.056 * S, 0.064 * S, 0.010 * S, 2, 2.4), matDarkMetal);
    ivClamp.position.set(ivX, L.workTopY + 0.018 * S, ivZ);

    const ivPoleGeo = makeLatheProfile([
      [0, 0], [L.rPole * 1.35, 0], [L.rPole * 1.35, 0.42 * S],
      [L.rPole * 1.75, 0.43 * S], [L.rPole * 1.75, 0.47 * S],
      [L.rPole, 0.48 * S], [L.rPole, ivTopY - L.workTopY], [0, ivTopY - L.workTopY]
    ], 10);
    const ivPole = markNamedPart(makeMesh('cart_iv_pole', ivPoleGeo, matSteel));
    ivPole.position.set(ivX, L.workTopY - 0.010 * S, ivZ);
    animGroup.add(ivClamp, ivPole);
    ivPoleGeo.dispose();

    for (const sx of [-1, 1]) {
      const hookGeo = makeTaperedTube([
        [ivX, ivTopY - 0.01 * S, ivZ],
        [ivX + sx * 0.065 * S, ivTopY + 0.015 * S, ivZ],
        [ivX + sx * 0.095 * S, ivTopY - 0.020 * S, ivZ],
        [ivX + sx * 0.075 * S, ivTopY - 0.036 * S, ivZ]
      ], 0.005 * S, 12, 6);
      animGroup.add(makeMesh(`cart_iv_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matSteel));
      hookGeo.dispose();
    }

    const bagX = ivX - 0.082 * S;
    const bagY = ivTopY - 0.145 * S;
    const ivFluidCore = makeMesh('cart_iv_saline_fluid', makeRoundedBox(0.076 * S, 0.125 * S, 0.034 * S, 0.014 * S, 2, 2.2), matFluid);
    ivFluidCore.position.set(bagX, bagY - 0.012 * S, ivZ);
    const ivBagShell = markNamedPart(makeMesh('cart_iv_bag_shell', makeRoundedBox(0.090 * S, 0.165 * S, 0.044 * S, 0.018 * S, 2, 2.2), matGlass, false));
    ivBagShell.position.set(bagX, bagY, ivZ);
    const ivDrip = makeMesh('cart_iv_drip_chamber', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.055 * S], [0, 0.055 * S]], 8), matGlass, false);
    ivDrip.position.set(bagX, bagY - 0.132 * S, ivZ);
    makeStrutBetween('cart_iv_bag_hanger', [bagX, bagY + 0.075 * S, ivZ], [bagX, ivTopY - 0.025 * S, ivZ], 0.004 * S, matSteel, { parent: animGroup });

    const tubeGeo = makeTaperedTube([
      [bagX, bagY - 0.130 * S, ivZ],
      [bagX - 0.025 * S, bagY - 0.28 * S, ivZ + 0.025 * S],
      [ivX - 0.020 * S, L.workTopY + 0.24 * S, ivZ + 0.030 * S],
      [ivX, L.workTopY + 0.14 * S, ivZ + 0.012 * S]
    ], 0.004 * S, 16, 6);
    animGroup.add(ivFluidCore, ivBagShell, ivDrip, makeMesh('cart_iv_tubing', tubeGeo, matFluid));
    tubeGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.workTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerTopOff, [0, -L.drawerTopH * 0.22, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [monBaseX, L.workTopY, monBaseZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_medical_cart_body',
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