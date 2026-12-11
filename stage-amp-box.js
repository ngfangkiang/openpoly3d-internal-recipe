// Asset: stage_amp_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stage guitar amplifier cabinet with optional piggyback tube head,
// glowing rear vacuum-tube service bay, outward-swinging louvered door, and control strip.

export const meta = {
  id: 'stage_amp_box',
  name: 'Stage Guitar Amp Box',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_audio_equipment', 'openable_service_bay', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'amplifier', 'amp', 'guitar', 'speaker', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the amplifier for stacking a pedalboard, tuner, or stage accessory',
    interior_socket: 'Rear vacuum-tube service bay for glowing tube modules or audio pickups',
    front_entry: 'Front 1/4-inch instrument input jack anchor for cable or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_tweed',
      options: ['classic_tweed', 'british_tolex', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.94,
      step: 0.04
    },
    hasTopHead: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Tweed Half-Stack',
      values: { colorway: 'classic_tweed', accentColor: '', cabWidth: 0.72, hasTopHead: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Combo',
      values: { colorway: 'vintage_cream', accentColor: '', cabWidth: 0.56, hasTopHead: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide British Stage Stack',
      values: { colorway: 'british_tolex', accentColor: '', cabWidth: 0.94, hasTopHead: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Live Gig Tube Glow',
      values: { colorway: 'british_tolex', accentColor: '#FF9E2C', cabWidth: 0.76, hasTopHead: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Vintage Combo',
      values: { colorway: 'classic_tweed', accentColor: '#00E5FF', cabWidth: 0.86, hasTopHead: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'electric_guitar_stand',
    'stage_floor_monitor',
    'guitar_pedalboard_rig',
    'studio_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_tweed', 'british_tolex', 'vintage_cream'], 'classic_tweed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabWidth = clamp(options.cabWidth, 0.56, 0.94, 0.72);
  const hasTopHead = options.hasTopHead !== undefined ? Boolean(options.hasTopHead) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, cabWidth, hasTopHead, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_tweed: {
      shell: '#C89B54', grille: '#6E4F32', trim: '#D4A24C', steel: '#363C45',
      rubber: '#262A30', strap: '#5A361E', glow: '#FF9E2C', badgeBg: '#2A1D12'
    },
    british_tolex: {
      shell: '#2B3038', grille: '#4A433B', trim: '#D9AE54', steel: '#242830',
      rubber: '#1C1F24', strap: '#3E2B1E', glow: '#FF3B6B', badgeBg: '#1C1F24'
    },
    vintage_cream: {
      shell: '#E8DEC8', grille: '#8A5A3B', trim: '#B8C4D0', steel: '#454C58',
      rubber: '#2C313A', strap: '#6E4226', glow: '#00E5FF', badgeBg: '#3A281A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_tweed;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.032 * S;
  const cabW = cabWidth * S;
  const cabH = 0.54 * S;
  const cabD = 0.36 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const ctrlH = 0.092 * S;
  const ctrlY = cabTopY - 0.068 * S;
  const grilleH = cabH - ctrlH - 0.082 * S;
  const grilleY = footH + 0.044 * S + grilleH * 0.5;
  const headFootH = 0.020 * S;
  const headW = cabW * 0.88;
  const headH = 0.22 * S;
  const headD = cabD * 0.86;
  const headCenterY = cabTopY + headFootH + headH * 0.5;
  const topDeckY = hasTopHead ? (cabTopY + headFootH + headH) : cabTopY;
  const rearBayW = cabW * 0.72;
  const rearBayH = cabH * 0.62;
  const rearBayD = 0.064 * S;
  const rearBayY = cabCenterY - 0.015 * S;

  const L = strictLayout({
    S, footH, cabW, cabH, cabD, cabCenterY, cabTopY,
    ctrlH, ctrlY, grilleH, grilleY,
    headFootH, headW, headH, headD, headCenterY, topDeckY,
    rearBayW, rearBayH, rearBayD, rearBayY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);

  const matShell = makeMat('mat_amp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matGrille = makeMat('mat_amp_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
  });
  const matTrim = makeMat('mat_amp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_amp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_amp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_amp_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_amp_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_amp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_tweed;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_amp_shell) matByName.mat_amp_shell.color.set(p.shell);
    if (matByName.mat_amp_grille) matByName.mat_amp_grille.color.set(p.grille);
    if (matByName.mat_amp_trim) matByName.mat_amp_trim.color.set(p.trim);
    if (matByName.mat_amp_steel) matByName.mat_amp_steel.color.set(p.steel);
    if (matByName.mat_amp_rubber) matByName.mat_amp_rubber.color.set(p.rubber);
    if (matByName.mat_amp_strap) matByName.mat_amp_strap.color.set(p.strap);
    if (matByName.mat_amp_glow) {
      matByName.mat_amp_glow.color.set(g);
      setDayEmissive(matByName.mat_amp_glow, g, 0.22);
      setNightEmissive(matByName.mat_amp_glow, g, 1.55);
    }
  });

  // 1. Primary Speaker Cabinet & Rubber Feet
  const cabBody = markNamedPart(makeMesh(
    'amp_cab_body',
    makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, smoothVal),
    matShell
  ));
  cabBody.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabBody);

  const rFootBot = 0.026 * S;
  const rFootTop = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootTop, L.footH * 0.78], [rFootTop * 0.92, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`amp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.068 * S), 0, sz * (L.cabD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 8 Metal Corner Protectors + Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.058 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.cabW * 0.5 - 0.018 * S);
        const cy = L.cabCenterY + sy * (L.cabH * 0.5 - 0.018 * S);
        const cz = sz * (L.cabD * 0.5 - 0.018 * S);
        const corner = makeMesh(`amp_corner_${tag}`, cornerGeo, matSteel);
        corner.position.set(cx, cy, cz);
        animGroup.add(corner);

        const rivet = makeMesh(`amp_rivet_${tag}`, rivetGeo, matTrim);
        rivet.position.set(cx, cy, cz + sz * 0.028 * S);
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Recessed Speaker Grille Bay (+Z)
  const bezelW = L.cabW - 0.088 * S;
  const bezelD = 0.036 * S;
  const grilleBezel = markNamedPart(makeMesh(
    'amp_grille_bezel',
    makeRecessedPanel(bezelW, L.grilleH, bezelD, 0.024 * S, 0.020 * S, 0.007 * S, { upAxis: '+z' }),
    matTrim
  ));
  grilleBezel.position.set(0, L.grilleY, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(grilleBezel);

  const baffleW = bezelW - 0.052 * S;
  const baffleH = L.grilleH - 0.052 * S;
  const grilleBaffle = markNamedPart(makeMesh(
    'amp_grille_baffle',
    makeRoundedBox(baffleW, baffleH, 0.014 * S, 0.004 * S, 1, 2.8),
    matGrille
  ));
  grilleBaffle.position.set(0, L.grilleY, L.cabD * 0.5 + 0.015 * S);
  animGroup.add(grilleBaffle);

  const matGrilleDecal = makeCanvasDecal('mat_amp_grille_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.grille;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,244,218,0.16)';
    ctx2d.lineWidth = 2;
    for (let x = -h; x < w + h; x += 12) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    const rCone = Math.min(w, h) * 0.34;
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.52, rCone * 0.12, w * 0.5, h * 0.52, rCone);
    grad.addColorStop(0, 'rgba(18,14,10,0.52)');
    grad.addColorStop(0.7, 'rgba(18,14,10,0.28)');
    grad.addColorStop(1, 'rgba(18,14,10,0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, rCone, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02, transparent: false });
  mountSurfaceDecal('amp_grille_weave_decal', grilleBaffle, matGrilleDecal, [baffleW * 0.94, baffleH * 0.94], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Raised Front Brand Badge Plaque mounted strictly proud of grille
  const badgeW = Math.min(0.20 * S, baffleW * 0.44);
  const badgeH = 0.052 * S;
  const brandPlaque = markNamedPart(makeMesh(
    'amp_brand_badge',
    bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.016 * S, 0.005 * S, 1, 2.8)),
    matTrim
  ));
  mountOnBounds(brandPlaque, grilleBaffle, '+z', 0.002 * S, [0, baffleH * 0.31, 0], animGroup);

  const matBadgeDecal = makeCanvasDecal('mat_amp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOLT 65', w * 0.5, h * 0.54, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25, transparent: false });
  mountSurfaceDecal('amp_brand_text_decal', brandPlaque, matBadgeDecal, [badgeW * 0.90, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Upper Front Control Panel Strip (Knobs, Input Jack, Toggle Lever, Jewel Lamp)
  const ctrlW = L.cabW - 0.10 * S;
  const ctrlPlate = markNamedPart(makeMesh(
    'amp_control_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, L.ctrlH, 0.022 * S, 0.006 * S, 1, 2.8)),
    matTrim
  ));
  ctrlPlate.position.set(0, L.ctrlY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(ctrlPlate);

  const matCtrlDecal = makeCanvasDecal('mat_amp_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['IN', 'VOL', 'BASS', 'MID', 'TREB', 'REV', 'PWR'];
    for (let i = 0; i < labels.length; i++) {
      const lx = w * (0.09 + i * 0.136);
      ctx2d.fillText(labels[i], lx, h * 0.80, 62);
    }
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.18, transparent: false });
  mountSurfaceDecal('amp_ctrl_label_decal', ctrlPlate, matCtrlDecal, [ctrlW * 0.96, L.ctrlH * 0.88], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ctrlFaceZ = L.cabD * 0.5 + 0.020 * S;
  const rKnobBase = 0.017 * S;
  const rKnobTop = 0.013 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnobBase, 0], [rKnobBase, 0.008 * S], [rKnobTop, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const pointerGeo = makeRoundedBox(0.005 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const kx = -ctrlW * 0.28 + i * (ctrlW * 0.136);
    const knob = makeMesh(`amp_knob_${i + 1}`, knobGeo, matRubber);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.ctrlY + 0.006 * S, ctrlFaceZ - 0.002 * S);
    animGroup.add(knob);

    const ptr = makeMesh(`amp_knob_ptr_${i + 1}`, pointerGeo, matTrim);
    ptr.position.set(kx, L.ctrlY + 0.011 * S, ctrlFaceZ + 0.021 * S);
    ptr.rotation.z = -0.55 + i * 0.28;
    animGroup.add(ptr);
  }
  knobGeo.dispose();
  pointerGeo.dispose();

  // Front 1/4-inch Input Jack
  const jackX = -ctrlW * 0.41;
  const jackGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.009 * S, 0.015 * S], [0, 0.015 * S]
  ], 6);
  const inputJack = markNamedPart(makeMesh('amp_input_jack', jackGeo, matSteel));
  inputJack.rotation.x = Math.PI * 0.5;
  inputJack.position.set(jackX, L.ctrlY + 0.006 * S, ctrlFaceZ - 0.002 * S);
  animGroup.add(inputJack);
  jackGeo.dispose();

  // Articulated Front Power Toggle Switch (lever_pivot) + Jewel Pilot Lamp
  const toggleX = ctrlW * 0.36;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [toggleX, L.ctrlY + 0.006 * S, ctrlFaceZ], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
  const toggleBatGeo = makeLatheProfile([
    [0, 0], [0.004 * S, 0], [0.006 * S, 0.024 * S], [0, 0.026 * S]
  ], 8);
  const toggleBat = makeMesh('amp_power_toggle_bat', toggleBatGeo, matTrim);
  toggleBat.rotation.x = Math.PI * 0.5;
  leverOffset.add(toggleBat);
  toggleBatGeo.dispose();

  const jewelLamp = markNamedPart(makeMesh(
    'amp_jewel_lamp',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))),
    matGlow,
    false
  ));
  jewelLamp.position.set(ctrlW * 0.43, L.ctrlY + 0.006 * S, ctrlFaceZ + 0.008 * S);
  animGroup.add(jewelLamp);

  // 4. Side Recessed Carry Pockets (+X / -X)
  const pocketW = 0.026 * S;
  const pocketH = 0.11 * S;
  const pocketD = 0.14 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pocket = makeMesh(
      `amp_side_pocket_${tag}`,
      makeRecessedPanel(pocketW, pocketH, pocketD, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matSteel
    );
    pocket.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY + 0.02 * S, 0);
    animGroup.add(pocket);

    makeStrutBetween(
      `amp_side_bar_${tag}`,
      [sgn * (L.cabW * 0.5 + 0.009 * S), L.cabCenterY + 0.02 * S, -0.045 * S],
      [sgn * (L.cabW * 0.5 + 0.009 * S), L.cabCenterY + 0.02 * S, 0.045 * S],
      0.008 * S,
      matRubber,
      { parent: animGroup, embed: 0.010 * S }
    );
  }

  // 5. Rear Vacuum-Tube Service Bay (-Z) & Outward-Swinging Service Door (door_l_pivot)
  const rearBay = markNamedPart(makeMesh(
    'amp_rear_service_bay',
    makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.024 * S, L.rearBayD - 0.014 * S, 0.007 * S, { upAxis: '-z' }),
    matSteel
  ));
  rearBay.position.set(0, L.rearBayY, -L.cabD * 0.5 - L.rearBayD * 0.5 + 0.010 * S);
  animGroup.add(rearBay);

  const bayInnerZ = -L.cabD * 0.5 - 0.010 * S;
  const tubeSocketGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const tubeBulbGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.068 * S], [0.010 * S, 0.086 * S], [0.003 * S, 0.094 * S], [0, 0.094 * S]
  ], 10);
  const tubeCoreGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.052 * S], [0, 0.056 * S]
  ], 8);

  const tubeShelf = makeMesh(
    'amp_tube_chassis_shelf',
    makeRoundedBox(L.rearBayW - 0.056 * S, 0.022 * S, 0.046 * S, 0.004 * S, 1, 2.8),
    matTrim
  );
  tubeShelf.position.set(0, L.rearBayY - L.rearBayH * 0.24, bayInnerZ - 0.018 * S);
  animGroup.add(tubeShelf);

  for (let t = 0; t < 3; t++) {
    const tx = -L.rearBayW * 0.24 + t * (L.rearBayW * 0.16);
    const ty = L.rearBayY - L.rearBayH * 0.24 + 0.010 * S;
    const tz = bayInnerZ - 0.022 * S;
    const sock = makeMesh(`amp_tube_socket_${t + 1}`, tubeSocketGeo, matRubber);
    sock.position.set(tx, ty, tz);
    const core = makeMesh(`amp_tube_filament_${t + 1}`, tubeCoreGeo, matGlow, false);
    core.position.set(tx, ty + 0.016 * S, tz);
    const bulb = makeMesh(`amp_tube_glass_${t + 1}`, tubeBulbGeo, matGlass, false);
    bulb.position.set(tx, ty + 0.014 * S, tz);
    animGroup.add(sock, core, bulb);
  }
  tubeSocketGeo.dispose();
  tubeBulbGeo.dispose();
  tubeCoreGeo.dispose();

  const transformer = markNamedPart(makeMesh(
    'amp_power_transformer',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.044 * S, 0.008 * S, 1, 2.8)),
    matRubber
  ));
  transformer.position.set(L.rearBayW * 0.24, L.rearBayY - L.rearBayH * 0.08, bayInnerZ - 0.020 * S);
  animGroup.add(transformer);

  // Rear Service Door hinged on +X edge of -Z bay, swinging OUTWARD toward -Z (+Y rotation)
  const doorW = L.rearBayW - 0.046 * S;
  const doorH = L.rearBayH - 0.046 * S;
  const doorThick = 0.016 * S;
  const doorHingeX = doorW * 0.5;
  const doorHingeZ = -L.cabD * 0.5 - L.rearBayD + 0.014 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.rearBayY, doorHingeZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.62, 0] });

  const doorPanel = markNamedPart(makeMesh(
    'amp_rear_door_panel',
    bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.005 * S, 1, 2.8)),
    matSteel
  ));
  doorPanel.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
  doorLOffset.add(doorPanel);

  const louverGeo = makeRoundedBox(doorW * 0.72, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`amp_rear_louver_${lv + 1}`, louverGeo, matTrim);
    louver.position.set(-doorW * 0.5, (lv - 1) * 0.056 * S, -doorThick - 0.004 * S);
    louver.rotation.x = 0.28;
    doorLOffset.add(louver);
  }
  louverGeo.dispose();

  const doorPull = makeMesh(
    'amp_rear_door_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.064 * S, 0.018 * S, 0.004 * S, 1, 2.6)),
    matTrim
  );
  doorPull.position.set(-doorW + 0.036 * S, 0, -doorThick - 0.009 * S);
  doorLOffset.add(doorPull);

  // 6. Optional Piggyback Tube Amp Head (structure knob: hasTopHead)
  const headGroup = hasTopHead ? animGroup : null;
  let headMesh = null;
  if (hasTopHead && headGroup) {
    headMesh = markNamedPart(makeMesh(
      'amp_top_head_body',
      makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, smoothVal),
      matShell
    ));
    headMesh.position.set(0, L.headCenterY, 0);
    headGroup.add(headMesh);

    const hFootGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, L.headFootH + 0.008 * S], [0, L.headFootH + 0.008 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const hf = makeMesh(`amp_head_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hFootGeo, matRubber);
        hf.position.set(sx * (L.headW * 0.5 - 0.055 * S), L.cabTopY - 0.004 * S, sz * (L.headD * 0.5 - 0.050 * S));
        headGroup.add(hf);
      }
    }
    hFootGeo.dispose();

    // Head Front Recessed Preamp & Backlit VU Meter Bay
    const hBayW = L.headW - 0.08 * S;
    const hBayH = L.headH - 0.068 * S;
    const headFaceBezel = markNamedPart(makeMesh(
      'amp_head_front_bezel',
      makeRecessedPanel(hBayW, hBayH, 0.030 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
      matTrim
    ));
    headFaceBezel.position.set(0, L.headCenterY, L.headD * 0.5 + 0.008 * S);
    headGroup.add(headFaceBezel);

    const vuW = 0.14 * S;
    const vuH = hBayH * 0.62;
    const vuBox = makeMesh('amp_head_vu_frame', makeRoundedBox(vuW, vuH, 0.014 * S, 0.004 * S, 1, 2.8), matSteel);
    vuBox.position.set(-hBayW * 0.28, L.headCenterY, L.headD * 0.5 + 0.012 * S);
    headGroup.add(vuBox);

    const matVuDecal = makeCanvasDecal('mat_amp_vu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4D2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B2418';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.92, h * 0.68, Math.PI * 1.18, Math.PI * 1.82);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.92, h * 0.68, Math.PI * 1.62, Math.PI * 1.82);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E1E1E';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.92);
      ctx2d.lineTo(w * 0.68, h * 0.28);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B2418';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VU', w * 0.5, h * 0.62, w - 24);
    }, {
      width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
      dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.14,
      nightEmissive: '#FFBA52', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('amp_head_vu_decal', vuBox, matVuDecal, [vuW * 0.88, vuH * 0.84], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: headGroup
    });

    const hKnobGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.012 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (let k = 0; k < 4; k++) {
      const hk = makeMesh(`amp_head_knob_${k + 1}`, hKnobGeo, matRubber);
      hk.rotation.x = Math.PI * 0.5;
      hk.position.set(hBayW * 0.02 + k * (hBayW * 0.125), L.headCenterY, L.headD * 0.5 + 0.012 * S);
      headGroup.add(hk);
    }
    hKnobGeo.dispose();

    // Rear Patch Cable connecting Amp Head output to Main Cabinet input
    const cablePts = [
      [L.headW * 0.22, L.headCenterY - 0.02 * S, -L.headD * 0.5 + 0.01 * S],
      [L.headW * 0.24, L.headCenterY - 0.04 * S, -L.cabD * 0.5 - 0.065 * S],
      [L.headW * 0.20, L.cabTopY - 0.06 * S, -L.cabD * 0.5 - 0.072 * S],
      [L.rearBayW * 0.34, L.rearBayY + L.rearBayH * 0.24, -L.cabD * 0.5 + 0.005 * S]
    ];
    const patchCable = markNamedPart(makeMesh(
      'amp_rear_patch_cable',
      makeTaperedTube(cablePts, 0.0085 * S, 12, 8, { profile: 'round', capEnds: true }),
      matRubber
    ));
    headGroup.add(patchCable);
  }

  // 7. Top Chunky Leather Carry Handle (mounted on active top deck)
  const handleSpan = 0.20 * S;
  const handlePts = [
    [-handleSpan * 0.5, L.topDeckY - 0.004 * S, 0],
    [-handleSpan * 0.32, L.topDeckY + 0.044 * S, 0],
    [0, L.topDeckY + 0.056 * S, 0],
    [handleSpan * 0.32, L.topDeckY + 0.044 * S, 0],
    [handleSpan * 0.5, L.topDeckY - 0.004 * S, 0]
  ];
  const topHandle = markNamedPart(makeMesh(
    'amp_top_carry_handle',
    makeTaperedTube(handlePts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true }),
    matStrap
  ));
  animGroup.add(topHandle);

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`amp_handle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    cap.position.set(sgn * handleSpan * 0.5, L.topDeckY + 0.008 * S, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topDeckY + 0.058 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rearBayY, bayInnerZ - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [jackX, L.ctrlY + 0.006 * S, ctrlFaceZ + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cabBody, {
    name: 'col_amp_cab',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (headMesh) {
    addAutoCollider(headMesh, {
      name: 'col_amp_head',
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