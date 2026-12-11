// Asset: laboratory_freezer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ultra-low temperature (-80°C) upright laboratory freezer with articulated insulated door,
// recessed cold chamber, sliding sample rack, digital telemetry header, and rear condenser coils.

export const meta = {
  id: 'laboratory_freezer',
  name: 'Laboratory Ultra-Low Freezer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cold_storage', 'status_telemetry'],
  sceneTags: ['laboratory', 'freezer', 'cryo', 'medical', 'hospital', 'clinic', 'science', 'equipment', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cold chamber shelf for cryo boxes or specimen containers',
    slot_1: 'Upper stainless shelf slot inside the insulated cryo chamber',
    slot_2: 'Pull-out cryo sample tray slot for active specimen racks',
    top_stack: 'Top crown surface for lab logbooks, clipboards, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cryo_slate', 'biohazard_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.16,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White -80°C',
      values: { colorway: 'clinical_white', accentColor: '', cabinetWidth: 0.94, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Unit',
      values: { colorway: 'cryo_slate', accentColor: '', cabinetWidth: 0.78, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Biobank High-Capacity',
      values: { colorway: 'biohazard_teal', accentColor: '', cabinetWidth: 1.16, shelfTiers: 5, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Cryo Bay',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', cabinetWidth: 0.96, shelfTiers: 4, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Specimen Access',
      values: { colorway: 'biohazard_teal', accentColor: '#FF9E2C', cabinetWidth: 1.08, shelfTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge',
    'medical_specimen_cart',
    'biosafety_fume_hood',
    'cryo_sample_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cryo_slate', 'biohazard_teal'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.78, 1.16, 0.94);
  const shelfTiers = clampInt(options.shelfTiers, 2, 5, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, shelfTiers, openAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      shell: '#EDF2F7',
      doorFace: '#F6F9FC',
      trim: '#2B333E',
      band: '#2F6FD6',
      steel: '#C4CFD9',
      rackA: '#2F6FD6',
      rackB: '#3B8C5A',
      glow: '#00E5FF'
    },
    cryo_slate: {
      shell: '#4B5563',
      doorFace: '#5A6575',
      trim: '#1F252E',
      band: '#0EA5E9',
      steel: '#B8C4D0',
      rackA: '#0EA5E9',
      rackB: '#F59E0B',
      glow: '#38BDF8'
    },
    biohazard_teal: {
      shell: '#E2F0EE',
      doorFace: '#EEF7F6',
      trim: '#1E3A3D',
      band: '#0F766E',
      steel: '#C0CCD6',
      rackA: '#0F766E',
      rackB: '#D97706',
      glow: '#34D399'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.82 * S;
  const casterH = 0.085 * S;
  const plinthH = 0.30 * S;
  const bodyH = 1.38 * S;
  const crownH = 0.12 * S;
  const bodyY0 = casterH + plinthH;
  const bodyCenterY = bodyY0 + bodyH * 0.5;
  const crownY0 = bodyY0 + bodyH;
  const totalH = crownY0 + crownH;
  const wallBorder = 0.068 * S;
  const recessDepth = cabD - 0.11 * S;
  const innerW = cabW - wallBorder * 2 - 0.016 * S;
  const innerH = bodyH - wallBorder * 2 - 0.016 * S;
  const doorW = cabW - 0.024 * S;
  const doorH = bodyH - 0.016 * S;
  const doorThick = 0.092 * S;
  const doorHingeX = -doorW * 0.5;
  const trayStroke = 0.28 * S;
  const traySlideRatio = Math.max(0, (openAmount - 0.35) / 0.65);

  const L = strictLayout({
    S, cabW, cabD, casterH, plinthH, bodyH, crownH,
    bodyY0, bodyCenterY, crownY0, totalH,
    wallBorder, recessDepth, innerW, innerH,
    doorW, doorH, doorThick, doorHingeX,
    trayStroke, traySlideRatio, shelfTiers
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_freezer_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matDoor = makeMat('mat_freezer_door', 'primary_surface', {
    color: pal.doorFace, roughness: 0.40, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_freezer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matBand = makeMat('mat_freezer_band', 'secondary_trim', {
    color: pal.band, roughness: 0.46, metalness: 0.10
  });
  const matSteel = makeMat('mat_freezer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRackA = makeMat('mat_cryo_rack_a', 'cloth_accent', {
    color: pal.rackA, roughness: 0.52, metalness: 0.14
  });
  const matRackB = makeMat('mat_cryo_rack_b', 'cloth_accent', {
    color: pal.rackB, roughness: 0.52, metalness: 0.14
  });
  const matGlass = makeMat('mat_freezer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_freezer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_freezer_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-80.0°C', 28, 122, 330);

    ctx2d.fillStyle = '#34D399';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ULT CRYO OK', 28, 178, 220);

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SET -80°C | COMP A/B', 28, 218, 300);

    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(355, 195);
    ctx2d.lineTo(385, 188);
    ctx2d.lineTo(415, 192);
    ctx2d.lineTo(445, 186);
    ctx2d.lineTo(482, 188);
    ctx2d.stroke();

    ctx2d.fillStyle = '#22C55E';
    ctx2d.beginPath();
    ctx2d.arc(462, 68, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
  });

  const matBadgeDecal = makeCanvasDecal('mat_freezer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('-80°C ULT', w * 0.5, 58, w - 28);

    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CRYO STORAGE', w * 0.5, 98, w - 28);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_freezer_shell) matByName.mat_freezer_shell.color.set(p.shell);
    if (matByName.mat_freezer_door) matByName.mat_freezer_door.color.set(p.doorFace);
    if (matByName.mat_freezer_trim) matByName.mat_freezer_trim.color.set(p.trim);
    if (matByName.mat_freezer_band) matByName.mat_freezer_band.color.set(p.band);
    if (matByName.mat_freezer_steel) matByName.mat_freezer_steel.color.set(p.steel);
    if (matByName.mat_cryo_rack_a) matByName.mat_cryo_rack_a.color.set(p.rackA);
    if (matByName.mat_cryo_rack_b) matByName.mat_cryo_rack_b.color.set(p.rackB);
    if (matByName.mat_freezer_glow) {
      matByName.mat_freezer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_freezer_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_freezer_glow, gHex, 1.55);
    }
    if (matByName.mat_freezer_display) {
      setDayEmissive(matByName.mat_freezer_display, '#38BDF8', 0.25);
      setNightEmissive(matByName.mat_freezer_display, '#38BDF8', 0.85);
    }
  });

  // 1. Heavy-duty caster wheels & front leveling feet
  const rWheel = 0.032 * S;
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [rWheel, -0.018 * S], [rWheel, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const casterYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.095 * S);
      const cz = sz * (L.cabD * 0.5 - 0.105 * S);
      const wheel = makeMesh(`freezer_caster_wheel_${tag}`, wheelGeo, matTrim);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, rWheel, cz);
      const yoke = makeMesh(`freezer_caster_yoke_${tag}`, casterYokeGeo, matSteel);
      yoke.position.set(cx, L.casterH - 0.014 * S, cz);
      animGroup.add(wheel, yoke);
    }
  }
  wheelGeo.dispose();
  casterYokeGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.018 * S], [0.011 * S, 0.022 * S], [0.011 * S, L.casterH + 0.012 * S], [0, L.casterH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`freezer_level_foot_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matTrim);
    pad.position.set(sx * (L.cabW * 0.5 - 0.19 * S), 0, L.cabD * 0.5 - 0.08 * S);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 2. Lower compressor plinth with recessed front intake louver grille
  const plinthGeo = makeRoundedBox(L.cabW, L.plinthH, L.cabD, 0.016 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('freezer_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const grilleW = L.cabW - 0.10 * S;
  const grilleH = L.plinthH - 0.065 * S;
  const grilleRecessGeo = makeRecessedPanel(grilleW, grilleH, 0.045 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
  const grilleFrame = markNamedPart(makeMesh('freezer_intake_grille', grilleRecessGeo, matTrim));
  grilleFrame.position.set(0, L.casterH + L.plinthH * 0.5, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(grilleFrame);
  grilleRecessGeo.dispose();

  const slatGeo = makeRoundedBox(grilleW - 0.06 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 5; i++) {
    const sy = L.casterH + L.plinthH * 0.5 + (i - 2) * 0.034 * S;
    const slat = makeMesh(`freezer_louver_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, sy, L.cabD * 0.5 + 0.016 * S);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const filterPull = makeMesh('freezer_filter_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8)), matBand);
  filterPull.position.set(L.cabW * 0.30, L.casterH + L.plinthH - 0.024 * S, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(filterPull);

  // 3. Main insulated cryo chamber (true hollow recessed cavity facing +Z)
  const bodyGeo = makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('freezer_chamber_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Stainless inner chamber back & side thermal liners (inset cleanly from recess cavity)
  const linerBack = makeMesh('freezer_inner_back_liner', makeRoundedBox(L.innerW, L.innerH, 0.016 * S, 0.004 * S, 1, 2.8), matSteel);
  linerBack.position.set(0, L.bodyCenterY, L.cabD * 0.5 - L.recessDepth + 0.012 * S);
  animGroup.add(linerBack);

  const frostLed = makeMesh('freezer_chamber_led', makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6), matGlow, false);
  frostLed.position.set(0, L.bodyY0 + L.bodyH - L.wallBorder - 0.014 * S, L.cabD * 0.5 - 0.14 * S);
  animGroup.add(frostLed);

  // 4. Configurable interior stainless shelves + cryo sample boxes + sliding specimen tray
  const shelfDepth = L.recessDepth - 0.09 * S;
  const shelfZ = L.cabD * 0.5 - L.recessDepth * 0.5 - 0.01 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, shelfDepth, 0.004 * S, 1, 2.8));
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.14 * S, 0.008 * S, 1, 2.6));
  const tierSpacing = L.innerH / (L.shelfTiers + 1);
  const drawerTierIdx = Math.min(1, L.shelfTiers - 1);
  let upperSlotY = L.bodyCenterY + 0.18 * S;
  let trayY = L.bodyCenterY - 0.14 * S;

  for (let t = 0; t < L.shelfTiers; t++) {
    const sy = L.bodyY0 + L.wallBorder + tierSpacing * (t + 1);
    const shelf = markNamedPart(makeMesh(`freezer_shelf_${t + 1}`, shelfGeo, matSteel));
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);

    if (t === L.shelfTiers - 1) upperSlotY = sy + 0.012 * S;
    if (t === drawerTierIdx) {
      trayY = sy + 0.012 * S;
    } else {
      const boxCount = L.cabW >= 1.04 * S ? 3 : 2;
      for (let b = 0; b < boxCount; b++) {
        const bx = (b - (boxCount - 1) * 0.5) * 0.21 * S;
        const boxMat = (t + b) % 2 === 0 ? matRackA : matRackB;
        const sampleBox = makeMesh(`freezer_cryo_box_${t + 1}_${b + 1}`, boxGeo, boxMat);
        sampleBox.position.set(bx, sy + 0.056 * S, shelfZ + 0.04 * S);
        animGroup.add(sampleBox);
      }
    }
  }
  shelfGeo.dispose();
  boxGeo.dispose();

  // Pull-out sliding cryo sample rack (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_sample_pivot', animGroup, [0, trayY + 0.055 * S, L.cabD * 0.5 - 0.10 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: L.traySlideRatio
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, L.traySlideRatio * L.trayStroke] });
  const trayW = L.innerW * 0.68;
  const trayD = shelfDepth * 0.78;
  const trayMesh = markNamedPart(makeMesh('freezer_sample_tray', makeRecessedPanel(trayW, 0.082 * S, trayD, 0.016 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
  trayMesh.position.set(0, 0, -trayD * 0.5);
  const trayPull = makeMesh('freezer_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.8)), matBand);
  trayPull.position.set(0, 0.005 * S, 0.010 * S);
  drawerOff.add(trayMesh, trayPull);

  const vialBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.065 * S, 0.115 * S, 0.006 * S, 1, 2.6));
  for (const [idx, vx] of [-0.14 * S, 0, 0.14 * S].entries()) {
    if (Math.abs(vx) + 0.075 * S <= trayW * 0.5) {
      const vb = makeMesh(`freezer_tray_box_${idx + 1}`, vialBoxGeo, idx % 2 === 0 ? matRackA : matRackB);
      vb.position.set(vx, 0.006 * S, -trayD * 0.45);
      drawerOff.add(vb);
    }
  }
  vialBoxGeo.dispose();

  // 5. Top telemetry crown header & recessed digital controller
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, L.crownH, L.cabD + 0.024 * S, 0.018 * S, 2, smooth));
  const crownMesh = markNamedPart(makeMesh('freezer_crown_header', crownGeo, matShell));
  crownMesh.position.set(0, L.crownY0 + L.crownH * 0.5, 0.006 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const accentStripe = makeMesh('freezer_header_band', makeRoundedBox(L.cabW + 0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8), matBand);
  accentStripe.position.set(0, L.crownY0 + 0.018 * S, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(accentStripe);

  const panelW = Math.min(0.46 * S, L.cabW * 0.54);
  const panelH = L.crownH * 0.66;
  const ctrlFrame = markNamedPart(makeMesh('freezer_ctrl_bezel', makeRecessedPanel(panelW, panelH, 0.028 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
  ctrlFrame.position.set(-L.cabW * 0.14, L.crownY0 + L.crownH * 0.56, L.cabD * 0.5 + 0.022 * S);
  animGroup.add(ctrlFrame);

  mountSurfaceDecal('freezer_telemetry_screen', ctrlFrame, matDisplayDecal, [panelW - 0.034 * S, panelH - 0.024 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlass = makeMesh('freezer_screen_glass', makeRoundedBox(panelW - 0.024 * S, panelH - 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(-L.cabW * 0.14, L.crownY0 + L.crownH * 0.56, L.cabD * 0.5 + 0.036 * S);
  animGroup.add(screenGlass);

  const statusLed = makeMesh('freezer_status_led', makeRoundedBox(0.16 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6), matGlow, false);
  statusLed.position.set(L.cabW * 0.28, L.crownY0 + L.crownH * 0.66, L.cabD * 0.5 + 0.022 * S);
  animGroup.add(statusLed);

  const btnGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`freezer_ctrl_btn_${b + 1}`, btnGeo, b === 0 ? matBand : matSteel);
    btn.position.set(L.cabW * 0.20 + b * 0.044 * S, L.crownY0 + L.crownH * 0.42, L.cabD * 0.5 + 0.024 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Top deck details (for top-down view): recessed service hatch + vacuum relief port + twin trim rails
  const topHatch = makeMesh('freezer_top_hatch', makeRecessedPanel(L.cabW * 0.46, 0.024 * S, L.cabD * 0.40, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
  topHatch.position.set(-L.cabW * 0.12, L.totalH + 0.004 * S, -0.06 * S);
  animGroup.add(topHatch);

  const rPort = 0.048 * S;
  const portGeo = makeLatheProfile([
    [0, 0], [rPort, 0], [rPort, 0.018 * S], [rPort * 0.72, 0.024 * S], [rPort * 0.72, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const vacPort = makeMesh('freezer_top_vacuum_port', portGeo, matSteel);
  vacPort.position.set(L.cabW * 0.26, L.totalH - 0.006 * S, -0.10 * S);
  animGroup.add(vacPort);
  portGeo.dispose();

  for (const sx of [-1, 1]) {
    const rail = makeMesh(`freezer_top_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.022 * S, L.cabD * 0.84, 0.008 * S, 1, 2.8), matSteel);
    rail.position.set(sx * (L.cabW * 0.5 - 0.045 * S), L.totalH + 0.006 * S, 0);
    animGroup.add(rail);
  }

  // 6. Articulated heavy insulated front door (hinged on -X, swings outward toward +Z via -Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.cabD * 0.5 + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.018 * S, 2, smooth));
  const doorPanel = markNamedPart(makeMesh('freezer_door_panel', doorPanelGeo, matDoor));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 + 0.006 * S);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  // Recessed front trim bay on outer door face
  const doorInsetW = L.doorW - 0.14 * S;
  const doorInsetH = L.doorH - 0.18 * S;
  const doorInset = makeMesh('freezer_door_recess', makeRecessedPanel(doorInsetW, doorInsetH, 0.020 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matShell);
  doorInset.position.set(L.doorW * 0.5, 0, L.doorThick + 0.008 * S);
  doorOff.add(doorInset);

  // Magnetic cryo door gasket on inner face
  const gasketMesh = makeMesh('freezer_door_gasket', makeRecessedPanel(L.doorW - 0.036 * S, L.doorH - 0.036 * S, 0.020 * S, 0.034 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matTrim);
  gasketMesh.position.set(L.doorW * 0.5, 0, 0.008 * S);
  doorOff.add(gasketMesh);

  // Front cryo rating badge mounted on door panel
  mountSurfaceDecal('freezer_door_badge', doorPanel, matBadgeDecal, [0.22 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [-L.doorW * 0.22, L.doorH * 0.30],
    surfaceOffset: 0.016 * S,
    parent: doorOff
  });

  // Heavy-duty ergonomic vertical cryo-latch handle + cam lock on free (+X) edge of door
  const handleX = L.doorW - 0.095 * S;
  const latchPlate = markNamedPart(makeMesh('freezer_latch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.34 * S, 0.032 * S, 0.010 * S, 2, 2.6)), matTrim));
  latchPlate.position.set(handleX, 0.04 * S, L.doorThick + 0.018 * S);
  doorOff.add(latchPlate);

  const gripBar = makeMesh('freezer_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.28 * S, 0.032 * S, 0.010 * S, 2, 2.4)), matSteel);
  gripBar.position.set(handleX + 0.008 * S, 0.04 * S, L.doorThick + 0.068 * S);
  doorOff.add(gripBar);

  for (const sy of [-1, 1]) {
    makeStrutBetween(
      `freezer_handle_post_${sy > 0 ? 'top' : 'bot'}`,
      [handleX, 0.04 * S + sy * 0.11 * S, L.doorThick + 0.022 * S],
      [handleX + 0.008 * S, 0.04 * S + sy * 0.11 * S, L.doorThick + 0.064 * S],
      0.013 * S, matSteel, { parent: doorOff, embed: 0.012 * S }
    );
  }

  const keyLock = makeMesh('freezer_key_cylinder', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.020 * S], [0, 0.020 * S]], 10), matBand);
  keyLock.rotation.x = Math.PI * 0.5;
  keyLock.position.set(handleX, -0.17 * S, L.doorThick + 0.012 * S);
  doorOff.add(keyLock);

  // Twin heavy barrel hinges bridging cabinet (-X) and door
  const rHinge = 0.016 * S;
  const hingePinGeo = makeLatheProfile([[0, -0.045 * S], [rHinge, -0.045 * S], [rHinge, 0.045 * S], [0, 0.045 * S]], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.038 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hy] of [L.bodyCenterY + L.bodyH * 0.34, L.bodyCenterY - L.bodyH * 0.34].entries()) {
    const pin = makeMesh(`freezer_hinge_pin_${hIdx + 1}`, hingePinGeo, matSteel);
    pin.position.set(L.doorHingeX - 0.008 * S, hy, L.cabD * 0.5 + 0.016 * S);
    const leaf = makeMesh(`freezer_hinge_leaf_${hIdx + 1}`, hingeLeafGeo, matTrim);
    leaf.position.set(L.doorHingeX - 0.012 * S, hy, L.cabD * 0.5 - 0.012 * S);
    animGroup.add(pin, leaf);
  }
  hingePinGeo.dispose();
  hingeLeafGeo.dispose();

  // 7. Rear (-Z) utility bay, serpentine condenser coils, exhaust vent & wall-spacer bumpers (Back 3/4 polish)
  const rearBay = markNamedPart(makeMesh('freezer_rear_service_bay', makeRecessedPanel(L.cabW * 0.74, L.bodyH * 0.78, 0.036 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matTrim));
  rearBay.position.set(0, L.bodyCenterY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);

  const coilPts = [];
  const coilHalfW = L.cabW * 0.28;
  for (let row = 0; row < 6; row++) {
    const cy = L.bodyY0 + 0.24 * S + row * 0.16 * S;
    const dir = row % 2 === 0 ? 1 : -1;
    coilPts.push([-dir * coilHalfW, cy, -L.cabD * 0.5 - 0.022 * S]);
    coilPts.push([dir * coilHalfW, cy, -L.cabD * 0.5 - 0.022 * S]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 48, 8);
  const condenserCoil = markNamedPart(makeMesh('freezer_condenser_coil', coilGeo, matSteel));
  animGroup.add(condenserCoil);
  coilGeo.dispose();

  const rearExhaust = makeMesh('freezer_rear_exhaust', makeRecessedPanel(L.cabW * 0.64, L.plinthH * 0.68, 0.030 * S, 0.020 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
  rearExhaust.position.set(0, L.casterH + L.plinthH * 0.5, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearExhaust);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.055 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [L.bodyY0 + 0.16 * S, L.crownY0 - 0.12 * S]) {
      const bumper = makeMesh(`freezer_rear_bumper_${sx > 0 ? 'l' : 'r'}_${sy > L.bodyCenterY ? 'top' : 'bot'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.065 * S), sy, -L.cabD * 0.5 - 0.024 * S);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const powerBox = makeMesh('freezer_power_inlet', makeRoundedBox(0.11 * S, 0.13 * S, 0.042 * S, 0.008 * S, 1, 2.8), matSteel);
  powerBox.position.set(-L.cabW * 0.30, L.casterH + L.plinthH * 0.52, -L.cabD * 0.5 - 0.016 * S);
  animGroup.add(powerBox);

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, upperSlotY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', drawerOff, [0, 0.02 * S, -trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOff, {
    name: 'col_freezer_door',
    type: 'box',
    parentNode: doorOff,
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