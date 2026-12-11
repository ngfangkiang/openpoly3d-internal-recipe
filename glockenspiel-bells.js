// Asset: glockenspiel_bells | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert orchestral glockenspiel with chromatic metal tone bars, hollow hardwood resonator case, hinged stage lid, mallets & optional stand.
export const meta = {
  id: 'glockenspiel_bells',
  name: 'Concert Glockenspiel Bells',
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
  affordances: ['musical_instrument', 'openable_case', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['glockenspiel', 'bells', 'percussion', 'music', 'stage', 'orchestra', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the glockenspiel tone bar bed for mallets or small music accessories',
    interior_socket: 'Inside the felt-lined resonator cavity beneath the hinged carrying lid',
    top_stack: 'Outer top surface of the carrying lid when closed for stacking sheet music or cases'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_mahogany',
      options: ['concert_mahogany', 'school_maple', 'stage_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.66,
      max: 1.04,
      step: 0.06
    },
    hasStageStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Concert Stage Bells',
      values: { colorway: 'concert_mahogany', accentColor: '', widthSpan: 0.82, hasStageStand: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classroom Tabletop Kit',
      values: { colorway: 'school_maple', accentColor: '', widthSpan: 0.66, hasStageStand: false, openAmount: 0.75, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Symphony Bells',
      values: { colorway: 'stage_ebony', accentColor: '', widthSpan: 1.04, hasStageStand: true, openAmount: 0.95, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Pit Orchestra Night',
      values: { colorway: 'stage_ebony', accentColor: '#FF9E2C', widthSpan: 0.88, hasStageStand: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Road Case',
      values: { colorway: 'concert_mahogany', accentColor: '#00E5FF', widthSpan: 0.82, hasStageStand: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concert_music_stand',
    'orchestral_timpani_drum',
    'stage_studio_microphone',
    'wooden_acoustic_marimba'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_mahogany', 'school_maple', 'stage_ebony'], 'concert_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.66, 1.04, 0.82);
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasStageStand, openAmount, nightMode, scale: scaleVal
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
    concert_mahogany: {
      wood: '#7B3F28', felt: '#8F2430', bellNat: '#D8E0E8', bellShp: '#BCC6D2',
      brass: '#D4A24C', stand: '#323842', rubber: '#262A30', malletHead: '#E2B44B', glow: '#FF9E2C'
    },
    school_maple: {
      wood: '#C89B62', felt: '#2C5E4F', bellNat: '#DCE4EC', bellShp: '#586472',
      brass: '#D6A64E', stand: '#464F5C', rubber: '#2C3138', malletHead: '#C93B4B', glow: '#FFF2A6'
    },
    stage_ebony: {
      wood: '#333740', felt: '#2A4378', bellNat: '#E0E7EF', bellShp: '#D4A24C',
      brass: '#E0B254', stand: '#242830', rubber: '#1F2228', malletHead: '#F4F7FA', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseW = widthSpan * S;
  const caseD = 0.44 * S;
  const caseH = 0.115 * S;
  const lidH = 0.070 * S;
  const wallT = 0.028 * S;
  const footH = 0.022 * S;
  const standH = hasStageStand ? 0.645 * S : 0.0;
  const caseBotY = hasStageStand ? standH : footH;
  const caseTopY = caseBotY + caseH;
  const cavityFloorY = caseBotY + 0.028 * S;
  const lidHingeY = caseTopY;
  const lidHingeZ = -caseD * 0.5;
  const barCount = Math.round(clamp(Math.floor((widthSpan - 0.60) / 0.055) + 10, 10, 16, 14));
  const innerW = caseW - wallT * 2 - 0.024 * S;
  const innerD = caseD - wallT * 2 - 0.016 * S;
  const rPin = 0.0042 * S;
  const rMalletHead = 0.015 * S;
  const rColumn = 0.018 * S;
  const rFoot = 0.018 * S;

  const L = strictLayout({
    S, caseW, caseD, caseH, lidH, wallT, footH, standH,
    caseBotY, caseTopY, cavityFloorY, lidHingeY, lidHingeZ,
    barCount, innerW, innerD, rPin, rMalletHead, rColumn, rFoot,
    hasStageStand: hasStageStand ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_glock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matFelt = makeMat('mat_glock_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBellNat = makeMat('mat_glock_bell_nat', 'metal_hardware', {
    color: pal.bellNat, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBellShp = makeMat('mat_glock_bell_shp', 'metal_hardware', {
    color: pal.bellShp, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_glock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_glock_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_glock_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMalletHead = makeMat('mat_glock_mallet_head', 'primary_surface', {
    color: pal.malletHead, roughness: 0.34, metalness: 0.14
  });
  const matGlow = makeMat('mat_glock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glock_wood) matByName.mat_glock_wood.color.set(p.wood);
    if (matByName.mat_glock_felt) matByName.mat_glock_felt.color.set(p.felt);
    if (matByName.mat_glock_bell_nat) matByName.mat_glock_bell_nat.color.set(p.bellNat);
    if (matByName.mat_glock_bell_shp) matByName.mat_glock_bell_shp.color.set(p.bellShp);
    if (matByName.mat_glock_brass) matByName.mat_glock_brass.color.set(p.brass);
    if (matByName.mat_glock_stand) matByName.mat_glock_stand.color.set(p.stand);
    if (matByName.mat_glock_rubber) matByName.mat_glock_rubber.color.set(p.rubber);
    if (matByName.mat_glock_mallet_head) matByName.mat_glock_mallet_head.color.set(p.malletHead);
    if (matByName.mat_glock_glow) {
      matByName.mat_glock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_glock_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_glock_glow, gHex, 1.45);
    }
  });

  // 1. Resonator Case Base (upward-opening hollow cavity)
  const caseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.caseH - 0.028 * S, 0.010 * S, { upAxis: '+y' });
  const caseMesh = markNamedPart(makeMesh('glock_case_base', caseGeo, matWood));
  caseMesh.position.set(0, L.caseBotY + L.caseH * 0.5, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const feltBedGeo = makeRoundedBox(L.innerW + 0.008 * S, 0.012 * S, L.innerD + 0.006 * S, 0.004 * S, 1, 2.6);
  const feltBed = markNamedPart(makeMesh('glock_felt_liner', feltBedGeo, matFelt));
  feltBed.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(feltBed);
  feltBedGeo.dispose();

  // Rear acoustic louvered vent panel on -Z for back_34 visual richness
  const rearVentGeo = makeRecessedPanel(L.caseW * 0.44, L.caseH * 0.56, 0.016 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = makeMesh('glock_rear_acoustic_vent', rearVentGeo, matStand);
  rearVent.position.set(0, L.caseBotY + L.caseH * 0.5, -L.caseD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // Corner guards, rivets, latches, hinges & side carry handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.caseH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`glock_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.caseW * 0.5 - 0.015 * S), L.caseBotY + L.caseH * 0.5, sz * (L.caseD * 0.5 - 0.015 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`glock_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.caseBotY + L.caseH * 0.78, sz * (L.caseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    const handleBracketGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.11 * S, 0.005 * S, 1, 2.5);
    const handleBracket = makeMesh(`glock_handle_base_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matBrass);
    handleBracket.position.set(sx * (L.caseW * 0.5 + 0.005 * S), L.caseBotY + L.caseH * 0.5, 0);
    animGroup.add(handleBracket);
    handleBracketGeo.dispose();

    const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.088 * S, 0.007 * S, 1, 2.4));
    const handleGrip = makeMesh(`glock_handle_grip_${sx > 0 ? 'l' : 'r'}`, handleGripGeo, matRubber);
    handleGrip.position.set(sx * (L.caseW * 0.5 + 0.022 * S), L.caseBotY + L.caseH * 0.5, 0);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const hingeKnuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.009 * S, -0.026 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]], 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = makeMesh(`glock_front_latch_${tag}`, latchGeo, matBrass);
    latch.position.set(sx * (L.caseW * 0.30), L.caseTopY - 0.028 * S, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(latch);

    const hinge = makeMesh(`glock_rear_hinge_${tag}`, hingeKnuckleGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.caseW * 0.32), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(hinge);
  }
  latchGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Front Brass Plaque + Nameplate Decal & Subtle Stage Power LED
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('glock_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaqueFrame, caseMesh, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_glock_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BA5A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7DC8C';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT BELLS', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.35, transparent: false });
  mountSurfaceDecal('glock_nameplate_decal', plaqueFrame, matNameDecal, [0.195 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const statusLed = makeMesh('glock_stage_led', ledGeo, matGlow, false);
  statusLed.position.set(0, L.caseBotY + L.caseH * 0.22, L.caseD * 0.5 + 0.004 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 2. Trapezoidal Felt Mounting Rails & Double-Row Chromatic Tone Bars
  const pitchX = L.innerW / L.barCount;
  const barW = pitchX * 0.78;
  const barThick = 0.011 * S;
  const natZ = 0.056 * S;
  const shpZ = -0.072 * S;
  const natRailY = L.cavityFloorY + 0.036 * S;
  const shpRailY = L.cavityFloorY + 0.056 * S;
  const barMinLen = 0.088 * S;
  const barMaxLen = 0.168 * S;

  const railGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [rTag, ry, rz] of [
    ['nat_f', natRailY, natZ + 0.032 * S],
    ['nat_b', natRailY, natZ - 0.032 * S],
    ['shp_f', shpRailY, shpZ + 0.026 * S],
    ['shp_b', shpRailY, shpZ - 0.026 * S]
  ]) {
    const rail = makeMesh(`glock_rail_${rTag}`, railGeo, matRubber);
    rail.position.set(0, ry, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.018 * S, 6);
  const gromGeo = new THREE.CylinderGeometry(L.rPin * 1.65, L.rPin * 1.65, 0.007 * S, 6);
  const sharpPattern = [0, 1, 3, 4, 5];

  for (let i = 0; i < L.barCount; i++) {
    const t = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
    const bx = -L.innerW * 0.5 + (i + 0.5) * pitchX;
    const bLen = barMaxLen - t * (barMaxLen - barMinLen);
    const natBarY = natRailY + 0.011 * S + barThick * 0.5;

    const natBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barThick, bLen, 0.003 * S, 1, 2.5));
    const natBar = makeMesh(`glock_bar_nat_${i + 1}`, natBarGeo, matBellNat);
    natBar.position.set(bx, natBarY, natZ);
    animGroup.add(natBar);
    natBarGeo.dispose();

    for (const [pTag, pzOff] of [['f', bLen * 0.24], ['b', -bLen * 0.24]]) {
      const pin = makeMesh(`glock_pin_nat_${i + 1}_${pTag}`, pinGeo, matBrass);
      pin.position.set(bx, natBarY + 0.005 * S, natZ + pzOff);
      const grom = makeMesh(`glock_grom_nat_${i + 1}_${pTag}`, gromGeo, matRubber);
      grom.position.set(bx, natBarY + 0.005 * S, natZ + pzOff);
      animGroup.add(pin, grom);
    }

    if (i < L.barCount - 1 && sharpPattern.includes(i % 7)) {
      const sxPos = bx + pitchX * 0.5;
      const sLen = bLen * 0.80;
      const shpBarY = shpRailY + 0.011 * S + barThick * 0.5;

      const shpBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW * 0.88, barThick, sLen, 0.003 * S, 1, 2.5));
      const shpBar = makeMesh(`glock_bar_shp_${i + 1}`, shpBarGeo, matBellShp);
      shpBar.position.set(sxPos, shpBarY, shpZ);
      animGroup.add(shpBar);
      shpBarGeo.dispose();

      for (const [pTag, pzOff] of [['f', sLen * 0.24], ['b', -sLen * 0.24]]) {
        const sPin = makeMesh(`glock_pin_shp_${i + 1}_${pTag}`, pinGeo, matBrass);
        sPin.position.set(sxPos, shpBarY + 0.005 * S, shpZ + pzOff);
        animGroup.add(sPin);
      }
    }
  }
  pinGeo.dispose();
  gromGeo.dispose();

  // 3. Pair of Sculpted Percussion Mallets Resting in Front Felt Trough
  const malletLen = Math.min(L.innerW * 0.42, 0.30 * S);
  const shaftGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0.004 * S], [0.0046 * S, malletLen * 0.55],
    [0.0036 * S, malletLen], [0, malletLen]
  ], 8);
  const headGeo = new THREE.SphereGeometry(L.rMalletHead, 10, 8);
  const malletY = L.cavityFloorY + 0.025 * S;
  const malletZ = L.caseD * 0.5 - L.wallT - 0.026 * S;

  for (const [mIdx, mx, dirX, tiltY] of [
    [1, -L.innerW * 0.22, 1, 0.03 + (rand() - 0.5) * 0.02],
    [2, L.innerW * 0.22, -1, -0.03 + (rand() - 0.5) * 0.02]
  ]) {
    const shaft = markNamedPart(makeMesh(`glock_mallet_shaft_${mIdx}`, shaftGeo, matWood));
    shaft.rotation.z = dirX > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    shaft.rotation.y = tiltY;
    shaft.position.set(mx - dirX * malletLen * 0.45, malletY, malletZ);
    animGroup.add(shaft);

    const head = makeMesh(`glock_mallet_head_${mIdx}`, headGeo, matMalletHead);
    head.position.set(mx + dirX * malletLen * 0.55, malletY, malletZ - Math.sin(tiltY) * malletLen * 0.45);
    animGroup.add(head);
  }
  shaftGeo.dispose();
  headGeo.dispose();

  // 4. Hinged Carrying Case Lid (Zeroed Rest Pose + Downward-Opening Hollow Cavity)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH - 0.018 * S, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('glock_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLinerGeo = makeRoundedBox(L.innerW + 0.008 * S, 0.010 * S, L.innerD + 0.006 * S, 0.003 * S, 1, 2.6);
  const lidLiner = makeMesh('glock_lid_velvet_liner', lidLinerGeo, matFelt);
  lidLiner.position.set(0, L.lidH - 0.022 * S, L.caseD * 0.5);
  lidOffset.add(lidLiner);
  lidLinerGeo.dispose();

  // Built-in sheet music ledge + score decal inside the open lid
  const musicLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.68, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const musicLedge = makeMesh('glock_lid_music_ledge', musicLedgeGeo, matBrass);
  musicLedge.position.set(0, L.lidH - 0.032 * S, L.caseD * 0.22);
  lidOffset.add(musicLedge);
  musicLedgeGeo.dispose();

  const matScoreDecal = makeCanvasDecal('mat_glock_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF2DE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B38C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYMPHONY NO. 9 — BELLS', w * 0.5, 42, w - 48);
    ctx2d.strokeStyle = '#3B322B';
    ctx2d.lineWidth = 2;
    for (const baseY of [88, 172]) {
      for (let l = 0; l < 5; l++) {
        ctx2d.beginPath();
        ctx2d.moveTo(36, baseY + l * 11);
        ctx2d.lineTo(w - 36, baseY + l * 11);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E1A16';
      for (let n = 0; n < 9; n++) {
        const nx = 68 + n * 44;
        const ny = baseY + ((n * 7) % 5) * 11;
        ctx2d.beginPath();
        ctx2d.ellipse(nx, ny, 7, 5, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(nx + 5, ny - 28, 2.5, 28);
      }
    }
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });
  mountSurfaceDecal('glock_lid_score_decal', lidLiner, matScoreDecal, [L.innerW * 0.56, L.innerD * 0.58], {
    face: '-y', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  // Localized LED Stage Light Bar along upper-front inner lid rim
  const lightBarHousingGeo = makeRoundedBox(L.innerW * 0.48, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const lightBarHousing = makeMesh('glock_lid_light_housing', lightBarHousingGeo, matStand);
  lightBarHousing.position.set(0, L.lidH - 0.025 * S, L.caseD - L.wallT - 0.016 * S);
  const lightBarDiffuserGeo = makeRoundedBox(L.innerW * 0.42, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const lightBarDiffuser = makeMesh('glock_lid_stage_light', lightBarDiffuserGeo, matGlow, false);
  lightBarDiffuser.position.set(0, L.lidH - 0.032 * S, L.caseD - L.wallT - 0.016 * S);
  lidOffset.add(lightBarHousing, lightBarDiffuser);
  lightBarHousingGeo.dispose();
  lightBarDiffuserGeo.dispose();

  // Lid brass trim & top corners
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.lidH + 0.006 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [0.015 * S, L.caseD - 0.015 * S]) {
      const lc = makeMesh(`glock_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > L.caseD * 0.5 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(sx * (L.caseW * 0.5 - 0.015 * S), L.lidH * 0.5, sz);
      lidOffset.add(lc);
    }
    const claspGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const clasp = makeMesh(`glock_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * (L.caseW * 0.30), 0.014 * S, L.caseD + 0.005 * S);
    lidOffset.add(clasp);
    claspGeo.dispose();
  }
  lidCornerGeo.dispose();

  // 5. Optional Concert Stage Stand OR Tabletop Rubber Feet
  if (hasStageStand) {
    const colX = L.caseW * 0.34;
    const skidLen = L.caseD * 1.12;
    const skidH = 0.030 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, skidH, skidLen, 0.009 * S, 1, 2.6));
    const capGeo = makeRoundedBox(0.048 * S, skidH + 0.006 * S, 0.046 * S, 0.010 * S, 1, 2.5);
    const colGeo = makeLatheProfile([
      [0, 0], [L.rColumn * 1.25, 0], [L.rColumn * 1.25, 0.035 * S],
      [L.rColumn, 0.05 * S], [L.rColumn, L.standH * 0.52],
      [L.rColumn * 1.38, L.standH * 0.53], [L.rColumn * 1.38, L.standH * 0.60],
      [L.rColumn * 0.84, L.standH * 0.61], [L.rColumn * 0.84, L.standH], [0, L.standH]
    ], 12);
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, L.caseD * 0.92, 0.007 * S, 1, 2.5));
    const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.004 * S], [0.018 * S, 0.022 * S], [0, 0.026 * S]], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matStand));
      skid.position.set(sx * colX, skidH * 0.5 + 0.003 * S, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const cap = makeMesh(`stand_rubber_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matRubber);
        cap.position.set(sx * colX, (skidH + 0.006 * S) * 0.5, sz * (skidLen * 0.5 - 0.016 * S));
        animGroup.add(cap);
      }

      const col = markNamedPart(makeMesh(`stand_column_${tag}`, colGeo, matStand));
      col.position.set(sx * colX, skidH * 0.5, 0);
      animGroup.add(col);

      const knob = makeMesh(`stand_clutch_knob_${tag}`, knobGeo, matBrass);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sx * (colX + L.rColumn * 1.35), skidH * 0.5 + L.standH * 0.565, 0);
      animGroup.add(knob);

      const cradle = makeMesh(`stand_cradle_${tag}`, cradleGeo, matStand);
      cradle.position.set(sx * colX, L.caseBotY - 0.008 * S, 0);
      animGroup.add(cradle);
    }
    skidGeo.dispose();
    capGeo.dispose();
    colGeo.dispose();
    cradleGeo.dispose();
    knobGeo.dispose();

    // Structural horizontal crossbars & diagonal X-braces
    const lowerBarY = 0.16 * S;
    const upperBarY = L.caseBotY - 0.018 * S;
    makeStrutBetween('stand_crossbar_low', [-colX, lowerBarY, 0], [colX, lowerBarY, 0], 0.014 * S, matStand, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_crossbar_up', [-colX, upperBarY, 0], [colX, upperBarY, 0], 0.013 * S, matStand, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_brace_diag_1', [-colX, lowerBarY, -0.012 * S], [colX, upperBarY - 0.04 * S, -0.012 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_brace_diag_2', [colX, lowerBarY, 0.012 * S], [-colX, upperBarY - 0.04 * S, 0.012 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    // Articulated Brass Damper Pedal
    const pedalPivot = markNamedPart(mountPivotAtLocal('damper_pedal_pivot', animGroup, [0, lowerBarY, -0.01 * S], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 18] }
    }));
    const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.145 * S, 0.005 * S, 1, 2.5));
    const pedalMesh = makeMesh('stand_damper_pedal', pedalGeo, matBrass);
    pedalMesh.position.set(0, -0.018 * S, 0.072 * S);
    pedalPivot.add(pedalMesh);
    pedalGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot, 0], [L.rFoot * 1.15, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.caseW * 0.5 - 0.055 * S), 0, sz * (L.caseD * 0.5 - 0.055 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.caseTopY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.050 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_glockenspiel_main',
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