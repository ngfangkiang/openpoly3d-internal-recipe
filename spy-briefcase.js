// Asset: spy_briefcase | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'spy_briefcase',
  name: 'Tactical Spy Briefcase',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['spy', 'espionage', 'briefcase', 'gadget', 'case', 'retro_tech', 'tactical', 'secret'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside foam-lined briefcase tray for classified drives, dossiers, or gadget pickups',
    slot_1: 'Left interior gadget bay slot for encrypted storage or micro-transceiver',
    slot_2: 'Right interior gadget bay slot for frequency scrambler or cipher vials',
    top_stack: 'Top center of closed briefcase lid for stacking passports, files, or trackers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_carbon',
      options: ['obsidian_carbon', 'brushed_titanium', 'vintage_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasGadgetLoadout: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Agent Obsidian',
      values: { colorway: 'obsidian_carbon', accentColor: '', caseWidth: 0.56, hasGadgetLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Courier Case',
      values: { colorway: 'vintage_leather', accentColor: '', caseWidth: 0.46, hasGadgetLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Ops Command Case',
      values: { colorway: 'brushed_titanium', accentColor: '', caseWidth: 0.72, hasGadgetLoadout: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cyber-Ops Open',
      values: { colorway: 'obsidian_carbon', accentColor: '#00E5FF', caseWidth: 0.60, hasGadgetLoadout: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Diplomat Briefcase',
      values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', caseWidth: 0.64, hasGadgetLoadout: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'encrypted_spy_drive',
    'tactical_earpiece_radio',
    'classified_manila_dossier',
    'portable_signal_decoder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_carbon', 'brushed_titanium', 'vintage_leather'], 'obsidian_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.46, 0.72, 0.56);
  const hasGadgetLoadout = options.hasGadgetLoadout !== undefined ? Boolean(options.hasGadgetLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasGadgetLoadout, openAmount, nightMode, scale: scaleVal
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
    obsidian_carbon: {
      shell: '#2B313C', metal: '#8C99A8', darkMetal: '#39414E', rubber: '#22262E',
      foam: '#20242B', accent: '#00E5FF', shellRough: 0.44, shellMetal: 0.16, shellMicro: 'carbon_weave'
    },
    brushed_titanium: {
      shell: '#9AA7B6', metal: '#CFD9E4', darkMetal: '#485260', rubber: '#272C35',
      foam: '#232830', accent: '#FF3B6B', shellRough: 0.30, shellMetal: 0.54, shellMicro: 'panel_lines'
    },
    vintage_leather: {
      shell: '#5E3A23', metal: '#D4A24C', darkMetal: '#47362A', rubber: '#2E221A',
      foam: '#2A2320', accent: '#FF9E2C', shellRough: 0.72, shellMetal: 0.04, shellMicro: 'leather'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_carbon;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.40 * S;
  const footH = 0.018 * S;
  const baseH = 0.115 * S;
  const lidH = 0.072 * S;
  const wallT = 0.026 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const openAng = openAmount * 1.62;
  const latchX = Math.min(baseW * 0.31, baseW * 0.5 - 0.075 * S);
  const hingeX = Math.min(baseW * 0.32, baseW * 0.5 - 0.070 * S);
  const innerW = baseW - wallT * 2 - 0.012 * S;
  const innerD = baseD - wallT * 2 - 0.012 * S;
  const floorInnerY = footH + baseH * 0.24;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, lidH, wallT,
    lidHingeY, lidHingeZ, openAng, latchX, hingeX,
    innerW, innerD, floorInnerY, smooth
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: pal.shellRough,
    metalness: pal.shellMetal,
    hdrMetalness: colorway === 'brushed_titanium' ? 0.86 : 0.22,
    microTexture: true,
    microKind: pal.shellMicro,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_case_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDossier = makeMat('mat_case_dossier', 'cloth_accent', {
    color: '#DFC38C',
    roughness: 0.82,
    metalness: 0.02
  });
  const matAccent = makeMat('mat_case_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });

  const matTopEmblem = makeCanvasDecal('mat_case_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-07 // COVERT', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('BIOMETRIC LOCKED', w * 0.5, h * 0.70, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  const matRearPlate = makeCanvasDecal('mat_case_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#CFD9E4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SN: OP3D-007X', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('DO NOT X-RAY', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30 });

  const matDossierStamp = makeCanvasDecal('mat_dossier_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5CB97';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOP SECRET', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#3A3228';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('EYES ONLY // FILE 42', w * 0.5, h * 0.70, w - 56);
  }, { width: 256, height: 160, roughness: 0.80, metalness: 0.02 });

  const matSpyScreen = makeCanvasDecal('mat_lid_spy_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#194A68';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.52, h * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.52, h * 0.16, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, h * 0.58);
    ctx2d.lineTo(w * 0.60, h * 0.38);
    ctx2d.lineTo(w * 0.68, h * 0.70);
    ctx2d.lineTo(w * 0.76, h * 0.42);
    ctx2d.lineTo(w * 0.84, h * 0.60);
    ctx2d.lineTo(w * 0.92, h * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAT-LINK ACTIVE', w * 0.52, h * 0.22, w * 0.44);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('AES-512 // LOCKED', w * 0.52, h * 0.84, w * 0.44);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#00B8D4', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_carbon;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_case_shell) {
      matByName.mat_case_shell.color.set(p.shell);
      setBasePbr(matByName.mat_case_shell, {
        roughness: p.shellRough,
        metalness: p.shellMetal,
        hdrMetalness: applied.colorway === 'brushed_titanium' ? 0.86 : 0.22
      });
    }
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_accent) {
      matByName.mat_case_accent.color.set(aHex);
      setDayEmissive(matByName.mat_case_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_case_accent, aHex, 1.35);
    }
    if (matByName.mat_lid_spy_screen) {
      setDayEmissive(matByName.mat_lid_spy_screen, aHex, 0.24);
      setNightEmissive(matByName.mat_lid_spy_screen, aHex, 0.95);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rimThick = 0.012 * S;
  const rimH = 0.016 * S;
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.010 * S, rimH, rimThick, 0.003 * S, 1, 2.8));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.baseD - rimThick * 1.4, 0.003 * S, 1, 2.8));
  for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
    const rb = makeMesh(`case_rim_lower_${tag}`, rimFrontBackGeo, matMetal);
    rb.position.set(0, L.lidHingeY - rimH * 0.5, sz * (L.baseD * 0.5 + 0.002 * S));
    animGroup.add(rb);
  }
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const rs = makeMesh(`case_rim_lower_${tag}`, rimSideGeo, matMetal);
    rs.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.lidHingeY - rimH * 0.5, 0);
    animGroup.add(rs);
  }

  const footGeo = makeRoundedBox(0.058 * S, L.footH + 0.008 * S, 0.058 * S, 0.007 * S, 1, 2.6);
  const bumperBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.054 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${sTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_bot_${sTag}`, bumperBotGeo, matDarkMetal);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.019 * S), L.footH + 0.021 * S, sz * (L.baseD * 0.5 - 0.019 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`case_rivet_bot_${sTag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + 0.022 * S, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperBotGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const handleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.046 * S, 0.004 * S, 1, 2.6));
  const handleSpan = 0.14 * S;
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const mount = makeMesh(`case_handle_mount_${tag}`, handleMountGeo, matMetal);
    mount.position.set(sx * (handleSpan * 0.5), L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(mount);

    const arm = makeMesh(`case_handle_arm_${tag}`, handleArmGeo, matDarkMetal);
    arm.position.set(sx * (handleSpan * 0.5), L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.034 * S);
    animGroup.add(arm);
  }
  const handleGripGeo = makeRoundedBox(handleSpan + 0.020 * S, 0.026 * S, 0.026 * S, 0.009 * S, 2, 2.4);
  const handleGrip = markNamedPart(makeMesh('case_handle_grip', handleGripGeo, matRubber));
  handleGrip.position.set(0, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.056 * S);
  animGroup.add(handleGrip);
  handleMountGeo.dispose();
  handleArmGeo.dispose();
  handleGripGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const dialGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.009 * S, 10);
  const ledGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const latch = markNamedPart(makeMesh(`case_latch_${tag}`, latchBodyGeo, matMetal));
    latch.position.set(sx * L.latchX, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);

    for (let di = -1; di <= 1; di++) {
      const dial = makeMesh(`case_latch_dial_${tag}_${di + 2}`, dialGeo, matDarkMetal);
      dial.rotation.z = Math.PI * 0.5;
      dial.position.set(sx * L.latchX + di * 0.015 * S, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.021 * S);
      animGroup.add(dial);
    }
    const led = makeMesh(`case_latch_led_${tag}`, ledGeo, matAccent, false);
    led.position.set(sx * L.latchX, L.lidHingeY - 0.008 * S, L.baseD * 0.5 + 0.021 * S);
    animGroup.add(led);
  }
  latchBodyGeo.dispose();
  dialGeo.dispose();
  ledGeo.dispose();

  const bioBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.064 * S, 0.032 * S, 0.018 * S, 0.007 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }));
  const bioBezel = markNamedPart(makeMesh('case_biometric_pad', bioBezelGeo, matDarkMetal));
  bioBezel.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(bioBezel);
  bioBezelGeo.dispose();

  const bioGlowGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const bioGlow = makeMesh('case_biometric_glow', bioGlowGeo, matAccent, false);
  bioGlow.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(bioGlow);
  bioGlowGeo.dispose();

  const bioGlassGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  const bioGlass = makeMesh('case_biometric_glass', bioGlassGeo, matGlass, false);
  bioGlass.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(bioGlass);
  bioGlassGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.068 * S, 10);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const rearSkidGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const barrel = markNamedPart(makeMesh(`case_hinge_${tag}`, hingeBarrelGeo, matMetal));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.hingeX, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(barrel);

    const plate = makeMesh(`case_hinge_plate_${tag}`, hingePlateGeo, matDarkMetal);
    plate.position.set(sx * L.hingeX, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(plate);

    const skid = makeMesh(`case_rear_skid_${tag}`, rearSkidGeo, matRubber);
    skid.position.set(sx * (L.baseW * 0.38), L.footH + L.baseH * 0.42, L.lidHingeZ - 0.006 * S);
    animGroup.add(skid);
  }
  hingeBarrelGeo.dispose();
  hingePlateGeo.dispose();
  rearSkidGeo.dispose();

  mountSurfaceDecal('case_rear_serial_plate', baseMesh, matRearPlate, [0.16 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const valveGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0.016 * S, 0.012 * S],
    [0.016 * S, 0.022 * S], [0.012 * S, 0.025 * S], [0, 0.025 * S]
  ], 14);
  const valve = markNamedPart(makeMesh('case_pressure_valve', valveGeo, matDarkMetal));
  valve.rotation.z = -Math.PI * 0.5;
  valve.position.set(L.baseW * 0.5 - 0.003 * S, L.footH + L.baseH * 0.52, 0.055 * S);
  animGroup.add(valve);
  valveGeo.dispose();

  const valveRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 8, 14);
  const valveRing = makeMesh('case_valve_ring', valveRingGeo, matAccent, false);
  valveRing.rotation.y = Math.PI * 0.5;
  valveRing.position.set(L.baseW * 0.5 + 0.011 * S, L.footH + L.baseH * 0.52, 0.055 * S);
  animGroup.add(valveRing);
  valveRingGeo.dispose();

  const foamBedGeo = makeRoundedBox(L.innerW, 0.022 * S, L.innerD, 0.004 * S, 1, 2.4);
  const foamBed = markNamedPart(makeMesh('case_foam_bed', foamBedGeo, matFoam));
  foamBed.position.set(0, L.floorInnerY + 0.010 * S, 0);
  animGroup.add(foamBed);
  foamBedGeo.dispose();

  const dividerGeo = makeRoundedBox(0.014 * S, 0.046 * S, L.innerD - 0.016 * S, 0.003 * S, 1, 2.4);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const div = makeMesh(`case_foam_divider_${tag}`, dividerGeo, matFoam);
    div.position.set(sx * (L.innerW * 0.19), L.floorInnerY + 0.032 * S, 0);
    animGroup.add(div);
  }
  dividerGeo.dispose();

  if (hasGadgetLoadout) {
    const gadgetBaseY = L.floorInnerY + 0.021 * S;
    const leftBayX = -L.innerW * 0.34;
    const rightBayX = L.innerW * 0.34;

    const driveW = Math.min(0.11 * S, L.innerW * 0.24);
    const driveD = Math.min(0.18 * S, L.innerD * 0.54);
    const driveGeo = bakeConvexEdgeHighlight(makeRoundedBox(driveW, 0.032 * S, driveD, 0.006 * S, 1, 2.6));
    const drive = markNamedPart(makeMesh('gadget_crypto_drive', driveGeo, matDarkMetal));
    drive.position.set(leftBayX, gadgetBaseY + 0.016 * S, -0.025 * S);
    animGroup.add(drive);
    driveGeo.dispose();

    const driveCoreGeo = makeRoundedBox(driveW * 0.58, 0.006 * S, driveD * 0.16, 0.002 * S, 1, 2.2);
    const driveCore = makeMesh('gadget_crypto_led', driveCoreGeo, matAccent, false);
    driveCore.position.set(leftBayX, gadgetBaseY + 0.033 * S, -0.025 * S + driveD * 0.24);
    animGroup.add(driveCore);
    driveCoreGeo.dispose();

    const drivePlugGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.026 * S, 0.002 * S, 1, 2.6);
    const drivePlug = makeMesh('gadget_crypto_plug', drivePlugGeo, matMetal);
    drivePlug.position.set(leftBayX, gadgetBaseY + 0.016 * S, -0.025 * S + driveD * 0.5 + 0.008 * S);
    animGroup.add(drivePlug);
    drivePlugGeo.dispose();

    const dossierW = Math.min(0.18 * S, L.innerW * 0.33);
    const dossierD = Math.min(0.24 * S, L.innerD * 0.74);
    const dossierGeo = makeRoundedBox(dossierW, 0.020 * S, dossierD, 0.003 * S, 1, 2.2);
    const dossier = markNamedPart(makeMesh('gadget_dossier', dossierGeo, matDossier));
    dossier.position.set(0, gadgetBaseY + 0.010 * S, 0.004 * S);
    dossier.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(dossier);
    dossierGeo.dispose();

    mountSurfaceDecal('gadget_dossier_stamp', dossier, matDossierStamp, [dossierW * 0.86, dossierD * 0.62], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const scramblerW = Math.min(0.105 * S, L.innerW * 0.23);
    const scramblerD = Math.min(0.145 * S, L.innerD * 0.44);
    const scramblerGeo = bakeConvexEdgeHighlight(makeRoundedBox(scramblerW, 0.034 * S, scramblerD, 0.006 * S, 1, 2.6));
    const scrambler = markNamedPart(makeMesh('gadget_scrambler', scramblerGeo, matMetal));
    scrambler.position.set(rightBayX, gadgetBaseY + 0.017 * S, -0.048 * S);
    animGroup.add(scrambler);
    scramblerGeo.dispose();

    const knobGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.014 * S, 10);
    const knob = makeMesh('gadget_scrambler_knob', knobGeo, matRubber);
    knob.position.set(rightBayX + scramblerW * 0.18, gadgetBaseY + 0.038 * S, -0.048 * S - scramblerD * 0.16);
    animGroup.add(knob);
    knobGeo.dispose();

    const antGeo = new THREE.CylinderGeometry(0.0035 * S, 0.005 * S, 0.072 * S, 8);
    const ant = makeMesh('gadget_scrambler_ant', antGeo, matDarkMetal);
    ant.rotation.x = Math.PI * 0.5;
    ant.position.set(rightBayX - scramblerW * 0.24, gadgetBaseY + 0.022 * S, -0.048 * S - scramblerD * 0.5 - 0.028 * S);
    animGroup.add(ant);
    antGeo.dispose();

    const vialGeo = makeLatheProfile([
      [0, -0.045 * S], [0.013 * S, -0.045 * S], [0.013 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    for (const [vi, vz] of [[1, 0.068 * S], [2, 0.102 * S]]) {
      const vial = makeMesh(`gadget_cipher_tube_${vi}`, vialGeo, vi === 1 ? matAccent : matMetal, vi !== 1);
      vial.rotation.z = Math.PI * 0.5;
      vial.position.set(rightBayX, gadgetBaseY + 0.013 * S, vz);
      animGroup.add(vial);
    }
    vialGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAng, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.72, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
    const rb = makeMesh(`case_rim_upper_${tag}`, rimFrontBackGeo, matMetal);
    rb.position.set(0, rimH * 0.5, L.baseD * 0.5 + sz * (L.baseD * 0.5 + 0.002 * S));
    lidOffset.add(rb);
  }
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const rs = makeMesh(`case_rim_upper_${tag}`, rimSideGeo, matMetal);
    rs.position.set(sx * (L.baseW * 0.5 + 0.002 * S), rimH * 0.5, L.baseD * 0.5);
    lidOffset.add(rs);
  }
  rimFrontBackGeo.dispose();
  rimSideGeo.dispose();

  const bumperTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.054 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`case_bumper_top_${sTag}`, bumperTopGeo, matDarkMetal);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.019 * S), L.lidH - 0.014 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.019 * S));
      lidOffset.add(bumper);

      const rivet = makeMesh(`case_rivet_top_${sTag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.lidH + 0.004 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.014 * S));
      lidOffset.add(rivet);
    }
  }
  bumperTopGeo.dispose();
  rivetGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, L.baseD * 0.72, 0.004 * S, 1, 2.6));
  const ribOffsets = [-L.baseW * 0.34, -L.baseW * 0.24, L.baseW * 0.24, L.baseW * 0.34];
  for (const [ri, rx] of ribOffsets.entries()) {
    const rib = makeMesh(`case_top_rib_${ri + 1}`, ribGeo, matDarkMetal);
    rib.position.set(rx, L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  mountSurfaceDecal('case_top_emblem', lidMesh, matTopEmblem, [0.17 * S, 0.092 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.026 * S], [0.022 * S, 0.026 * S], [0.018 * S, -0.024 * S], [-0.018 * S, -0.024 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const clasp = markNamedPart(makeMesh(`case_clasp_${tag}`, claspGeo, matMetal));
    clasp.position.set(sx * L.latchX, 0.018 * S, L.baseD + 0.011 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  if (hasGadgetLoadout) {
    const screenW = Math.min(0.26 * S, L.innerW * 0.56);
    const screenD = Math.min(0.15 * S, L.innerD * 0.52);
    const screenHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(screenW + 0.024 * S, 0.020 * S, screenD + 0.024 * S, 0.004 * S, 1, 2.6));
    const screenHousing = markNamedPart(makeMesh('lid_spy_screen', screenHousingGeo, matDarkMetal));
    screenHousing.position.set(-L.innerW * 0.14, L.lidH - 0.026 * S, L.baseD * 0.5);
    lidOffset.add(screenHousing);
    screenHousingGeo.dispose();

    mountSurfaceDecal('lid_spy_screen_ui', screenHousing, matSpyScreen, [screenW, screenD], {
      face: '-y',
      surfaceOffset: 0.003 * S,
      parent: lidOffset
    });

    const screenGlassGeo = makeRoundedBox(screenW, 0.003 * S, screenD, 0.001 * S, 1, 2.2);
    const screenGlass = makeMesh('lid_spy_screen_glass', screenGlassGeo, matGlass, false);
    screenGlass.position.set(-L.innerW * 0.14, L.lidH - 0.041 * S, L.baseD * 0.5);
    lidOffset.add(screenGlass);
    screenGlassGeo.dispose();

    const cardGeo = makeRoundedBox(0.088 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.4);
    const keycard = markNamedPart(makeMesh('lid_keycard', cardGeo, matMetal));
    keycard.position.set(L.innerW * 0.30, L.lidH - 0.021 * S, L.baseD * 0.5);
    lidOffset.add(keycard);
    cardGeo.dispose();

    const strapGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.095 * S, 0.002 * S, 1, 2.4);
    for (const [si, sx] of [[1, L.innerW * 0.25], [2, L.innerW * 0.35]]) {
      const strap = makeMesh(`lid_strap_${si}`, strapGeo, matRubber);
      strap.position.set(sx, L.lidH - 0.024 * S, L.baseD * 0.5);
      lidOffset.add(strap);
    }
    strapGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.34, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.34, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_briefcase_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_briefcase_lid',
    type: 'box',
    parentNode: lidOffset,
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