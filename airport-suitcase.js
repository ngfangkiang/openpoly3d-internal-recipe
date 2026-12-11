// Asset: airport_suitcase | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Upright hardshell spinner suitcase with top-access hinged lid, telescopic handle, TSA lock & travel kit.

export const meta = {
  id: 'airport_suitcase',
  name: 'Airport Spinner Suitcase',
  pack: 'airport_port',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'telescopic_handle'],
  sceneTags: ['airport', 'suitcase', 'luggage', 'travel', 'terminal', 'prop', 'carry_on'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-access luggage compartment for travel items or pickups',
    top_stack: 'Top crown of closed lid for stacking a personal bag or small prop',
    slot_1: 'Telescopic handle sleeve mount for sliding on a carry-on backpack or tote'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airline_cobalt',
      options: ['airline_cobalt', 'champagne_alu', 'coral_voyager']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    hasTravelAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleExtend: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Carry-On Spinner',
      values: { colorway: 'airline_cobalt', accentColor: '', caseHeight: 0.64, hasTravelAccessories: true, handleExtend: 0.55, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cabin Case',
      values: { colorway: 'champagne_alu', accentColor: '', caseHeight: 0.52, hasTravelAccessories: false, handleExtend: 0.0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Check-In Trunk',
      values: { colorway: 'coral_voyager', accentColor: '', caseHeight: 0.78, hasTravelAccessories: true, handleExtend: 1.0, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Terminal Smart Case',
      values: { colorway: 'airline_cobalt', accentColor: '#00E5FF', caseHeight: 0.68, hasTravelAccessories: true, handleExtend: 0.85, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sleek Executive Trunk',
      values: { colorway: 'champagne_alu', accentColor: '#FF9E2C', caseHeight: 0.74, hasTravelAccessories: false, handleExtend: 0.35, openAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'airport_luggage_trolley',
    'airport_check_in_kiosk',
    'airport_baggage_carousel',
    'airport_boarding_gate_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airline_cobalt', 'champagne_alu', 'coral_voyager'], 'airline_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.52, 0.78, 0.64);
  const hasTravelAccessories = options.hasTravelAccessories !== undefined ? Boolean(options.hasTravelAccessories) : true;
  const handleExtend = clamp(options.handleExtend, 0.0, 1.0, 0.55);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasTravelAccessories, handleExtend, openAmount, nightMode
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
    airline_cobalt: { shell: '#2F6FD6', frame: '#B8C4D0', rubber: '#2E333B', leather: '#6E4726', liner: '#3A414A', tag: '#FFF6E5', led: '#00E5FF' },
    champagne_alu:  { shell: '#D6C9B4', frame: '#C7CFD9', rubber: '#333942', leather: '#5A3A22', liner: '#464E59', tag: '#FFF6E5', led: '#FF9E2C' },
    coral_voyager:  { shell: '#D9535F', frame: '#BCC6D1', rubber: '#2D323A', leather: '#8C5832', liner: '#3D4450', tag: '#FFF6E5', led: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.airline_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const bodyH = caseHeight * S;
  const bodyW = (0.38 + (caseHeight - 0.52) * 0.28) * S;
  const bodyD = (0.26 + (caseHeight - 0.52) * 0.14) * S;
  const rWheel = 0.028 * S;
  const bodyBotY = 0.066 * S;
  const bodyTopY = bodyBotY + bodyH;
  const lidH = 0.036 * S;
  const lidHingeY = bodyTopY;
  const lidHingeZ = -bodyD * 0.5 + 0.082 * S;
  const lidD = bodyD * 0.5 - lidHingeZ;
  const handleZ = -bodyD * 0.5 + 0.024 * S;
  const handleSpanX = Math.min(bodyW * 0.36, 0.17 * S);
  const maxHandleSlide = 0.32 * S;
  const rRail = 0.009 * S;
  const rRivet = 0.0075 * S;
  const rStud = 0.011 * S;
  const rHub = 0.012 * S;

  const L = strictLayout({
    S, bodyH, bodyW, bodyD, rWheel, bodyBotY, bodyTopY,
    lidH, lidHingeY, lidHingeZ, lidD,
    handleZ, handleSpanX, maxHandleSlide,
    rRail, rRivet, rStud, rHub
  });

  const shellSmooth = roleProfile.smoothness || 2.35;
  const matShell = makeMat('mat_suitcase_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.06,
    clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_suitcase_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_suitcase_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_suitcase_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matLiner = makeMat('mat_suitcase_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTagPaper = makeMat('mat_suitcase_tag', 'primary_surface', {
    color: pal.tag, roughness: 0.68, metalness: 0.01
  });
  const matLed = makeMat('mat_suitcase_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airline_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_suitcase_shell) matByName.mat_suitcase_shell.color.set(p.shell);
    if (matByName.mat_suitcase_frame) matByName.mat_suitcase_frame.color.set(p.frame);
    if (matByName.mat_suitcase_rubber) matByName.mat_suitcase_rubber.color.set(p.rubber);
    if (matByName.mat_suitcase_leather) matByName.mat_suitcase_leather.color.set(p.leather);
    if (matByName.mat_suitcase_liner) matByName.mat_suitcase_liner.color.set(p.liner);
    if (matByName.mat_suitcase_led) {
      matByName.mat_suitcase_led.color.set(lHex);
      setDayEmissive(matByName.mat_suitcase_led, lHex, 0.18);
      setNightEmissive(matByName.mat_suitcase_led, lHex, 1.35);
    }
  });

  // 1. Primary Hardshell Body with True Upward-Opening Hollow Compartment
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, L.bodyH * 0.26, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('suitcase_body', baseGeo, matShell));
  baseMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerFloorGeo = makeRoundedBox(L.bodyW - 0.072 * S, 0.016 * S, L.bodyD - 0.072 * S, 0.006 * S, 1, 2.6);
  const linerFloor = makeMesh('suitcase_interior_liner', linerFloorGeo, matLiner);
  linerFloor.position.set(0, L.bodyTopY - L.bodyH * 0.25, 0);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  // Horizontal Molded Polycarbonate Ribs (leaving smooth upper front decal bay unobstructed)
  const ribW = L.bodyW - 0.064 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.018 * S, 0.016 * S, 0.006 * S, 1, shellSmooth));
  const frontRibFracs = [0.14, 0.25, 0.36, 0.47, 0.90];
  const backRibFracs = [0.14, 0.25, 0.36, 0.47, 0.60, 0.73, 0.86];
  for (const [ri, fy] of frontRibFracs.entries()) {
    const ribF = makeMesh(`suitcase_rib_f_${ri + 1}`, ribGeo, matShell);
    ribF.position.set(0, L.bodyBotY + L.bodyH * fy, L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(ribF);
  }
  for (const [ri, fy] of backRibFracs.entries()) {
    const ribB = makeMesh(`suitcase_rib_b_${ri + 1}`, ribGeo, matShell);
    ribB.position.set(0, L.bodyBotY + L.bodyH * fy, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(ribB);
  }
  ribGeo.dispose();

  // Clamshell Aluminum Center Seam Frame & Zipper Welt
  const seamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH - 0.036 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  const weltSideGeo = makeRoundedBox(0.018 * S, L.bodyH - 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const seam = makeMesh(`suitcase_seam_${tag}`, seamSideGeo, matFrame);
    seam.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyBotY + L.bodyH * 0.5, 0);
    animGroup.add(seam);

    const welt = makeMesh(`suitcase_zip_welt_${tag}`, weltSideGeo, matRubber);
    welt.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyBotY + L.bodyH * 0.5, 0);
    animGroup.add(welt);
  }
  seamSideGeo.dispose();
  weltSideGeo.dispose();

  const bottomPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.032 * S, 0.016 * S, L.bodyD - 0.032 * S, 0.006 * S, 1, 2.8));
  const bottomPlate = makeMesh('suitcase_bottom_skid', bottomPlateGeo, matRubber);
  bottomPlate.position.set(0, L.bodyBotY - 0.002 * S, 0);
  animGroup.add(bottomPlate);
  bottomPlateGeo.dispose();

  // 2. Four Aluminum Corner Bumpers + Chunky Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.068 * S, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'd'}`;
        const yPos = sy > 0 ? L.bodyTopY - 0.024 * S : L.bodyBotY + 0.024 * S;
        const bumper = makeMesh(`suitcase_bumper_${tag}`, bumperGeo, matFrame);
        bumper.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), yPos, sz * (L.bodyD * 0.5 - 0.022 * S));
        animGroup.add(bumper);

        const rivet = makeMesh(`suitcase_rivet_${tag}`, rivetGeo, matFrame);
        rivet.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), yPos, sz * (L.bodyD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Four Dual-Spinner Caster Wheel Assemblies (Grounded at y = 0)
  const casterHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.056 * S, 0.014 * S, 1, 2.5));
  const wheelProfile = [
    [0, -0.008 * S], [L.rWheel * 0.88, -0.008 * S], [L.rWheel, -0.004 * S],
    [L.rWheel, 0.004 * S], [L.rWheel * 0.88, 0.008 * S], [0, 0.008 * S]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 16);
  const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub, 0.018 * S, 10);
  const axleGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.044 * S, 8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.068 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.056 * S);

      const housing = makeMesh(`caster_housing_${cTag}`, casterHousingGeo, matRubber);
      housing.position.set(cx, L.bodyBotY - 0.010 * S, cz);
      animGroup.add(housing);

      const axle = makeMesh(`caster_axle_${cTag}`, axleGeo, matFrame);
      axle.rotation.z = Math.PI / 2;
      axle.position.set(cx, L.rWheel, cz);
      animGroup.add(axle);

      for (const [wi, wxOff] of [[1, -0.015 * S], [2, 0.015 * S]]) {
        const wheel = makeMesh(`spinner_wheel_${cTag}_${wi}`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(cx + wxOff, L.rWheel, cz);
        animGroup.add(wheel);

        const hub = makeMesh(`spinner_hub_${cTag}_${wi}`, hubGeo, matFrame);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(cx + wxOff + (wi === 1 ? -0.001 * S : 0.001 * S), L.rWheel, cz);
        animGroup.add(hub);
      }
    }
  }
  casterHousingGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();
  axleGeo.dispose();

  // 4. Side Smart TSA Combination Lock + LED Affordance (+X side) & Side Carry Handle (-X side)
  const tsaBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.105 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const tsaLock = markNamedPart(makeMesh('suitcase_tsa_lock', tsaBaseGeo, matFrame));
  tsaLock.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyBotY + L.bodyH * 0.58, 0);
  animGroup.add(tsaLock);
  tsaBaseGeo.dispose();

  const dialGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 10);
  for (const [di, dyOff] of [[1, 0.022 * S], [2, 0], [3, -0.022 * S]]) {
    const dial = makeMesh(`tsa_dial_${di}`, dialGeo, matRubber);
    dial.rotation.z = Math.PI / 2;
    dial.position.set(L.bodyW * 0.5 + 0.022 * S, L.bodyBotY + L.bodyH * 0.58 + dyOff, -0.008 * S);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  const ledGeo = makeRoundedBox(0.008 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const tsaLed = markNamedPart(makeMesh('suitcase_smart_led', ledGeo, matLed, false));
  tsaLed.position.set(L.bodyW * 0.5 + 0.023 * S, L.bodyBotY + L.bodyH * 0.58 + 0.036 * S, 0.010 * S);
  animGroup.add(tsaLed);
  ledGeo.dispose();

  // Side Rest Studs on +X Side
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  for (const [si, syF, szS] of [[1, 0.22, -1], [2, 0.22, 1], [3, 0.78, -1], [4, 0.78, 1]]) {
    const stud = makeMesh(`suitcase_side_stud_${si}`, studGeo, matRubber);
    stud.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyBotY + L.bodyH * syF, szS * (L.bodyD * 0.5 - 0.055 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Side Carry Handle on -X Side
  const sideHandleY = L.bodyBotY + L.bodyH * 0.52;
  const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [mi, dy] of [[1, -0.072 * S], [2, 0.072 * S]]) {
    const sm = makeMesh(`side_handle_mount_${mi}`, sideMountGeo, matFrame);
    sm.position.set(-L.bodyW * 0.5 - 0.006 * S, sideHandleY + dy, 0);
    animGroup.add(sm);
  }
  sideMountGeo.dispose();
  const sideGripGeo = makeTaperedTube([
    [-L.bodyW * 0.5 - 0.006 * S, sideHandleY - 0.072 * S, 0],
    [-L.bodyW * 0.5 - 0.036 * S, sideHandleY - 0.056 * S, 0],
    [-L.bodyW * 0.5 - 0.038 * S, sideHandleY + 0.056 * S, 0],
    [-L.bodyW * 0.5 - 0.006 * S, sideHandleY + 0.072 * S, 0]
  ], 0.013 * S, 14, 10, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
  const sideGrip = markNamedPart(makeMesh('suitcase_side_handle', sideGripGeo, matLeather));
  animGroup.add(sideGrip);
  sideGripGeo.dispose();

  // 5. Rear Telescopic Pull Handle (Prismatic Slide Mechanism)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 2 + 0.056 * S, 0.030 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const handleBezel = markNamedPart(makeMesh('telescopic_bezel', bezelGeo, matRubber));
  handleBezel.position.set(0, L.bodyTopY + 0.004 * S, L.handleZ);
  animGroup.add(handleBezel);
  bezelGeo.dispose();

  const handleSlidePivot = markNamedPart(mountPivotAtLocal('handle_slide_pivot', animGroup, [0, L.bodyTopY, L.handleZ], {
    role: 'telescopic_handle',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxHandleSlide] },
    defaultOpenRatio: handleExtend
  }));
  const handleSlideOffset = makeOffsetGroup(handleSlidePivot, 'handle_slide_offset', [0, 0, 0], [0, handleExtend * L.maxHandleSlide, 0]);

  const railLen = L.maxHandleSlide + 0.048 * S;
  const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, railLen, 10);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`telescopic_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matFrame);
    rail.position.set(sx * L.handleSpanX, -railLen * 0.5 + 0.048 * S, 0);
    handleSlideOffset.add(rail);
  }
  railGeo.dispose();

  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 2 + 0.036 * S, 0.034 * S, 0.032 * S, 0.012 * S, 2, 2.4));
  const gripBar = markNamedPart(makeMesh('telescopic_grip_bar', gripBarGeo, matRubber));
  gripBar.position.set(0, 0.056 * S, 0);
  handleSlideOffset.add(gripBar);
  gripBarGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const releaseBtn = makeMesh('telescopic_release_btn', btnGeo, matFrame);
  releaseBtn.position.set(0, 0.072 * S, 0);
  handleSlideOffset.add(releaseBtn);
  btnGeo.dispose();

  // 6. Top-Access Hinged Lid (Clear of Rear Telescopic Rails Across Full 0..80 deg Arc)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, L.lidH, L.lidD, 0.014 * S, 2, shellSmooth));
  const lidMesh = markNamedPart(makeMesh('suitcase_top_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matFrame);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.bodyW * 0.30), 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const topMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tm = makeMesh(`top_handle_mount_${sx > 0 ? 'l' : 'r'}`, topMountGeo, matFrame);
    tm.position.set(sx * 0.072 * S, L.lidH + 0.004 * S, L.lidD * 0.54);
    lidOffset.add(tm);
  }
  topMountGeo.dispose();

  const topGripGeo = makeTaperedTube([
    [-0.072 * S, L.lidH + 0.004 * S, L.lidD * 0.54],
    [-0.056 * S, L.lidH + 0.032 * S, L.lidD * 0.54],
    [0.056 * S, L.lidH + 0.032 * S, L.lidD * 0.54],
    [0.072 * S, L.lidH + 0.004 * S, L.lidD * 0.54]
  ], 0.012 * S, 14, 10, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
  const topGrip = markNamedPart(makeMesh('suitcase_top_handle', topGripGeo, matLeather));
  lidOffset.add(topGrip);
  topGripGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const lidLatch = makeMesh('suitcase_lid_latch', latchGeo, matFrame);
  lidLatch.position.set(0, L.lidH * 0.32, L.lidD + 0.004 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 7. Travel Accessories, Packed Interior Gear & Destination Decals (Structure Knob)
  if (hasTravelAccessories) {
    // Packed Interior Travel Gear inside the hollow top compartment
    const cubeGeo = makeRoundedBox(L.bodyW * 0.44, 0.068 * S, L.bodyD * 0.56, 0.016 * S, 1, 2.4);
    const packingCube = markNamedPart(makeMesh('interior_packing_cube', cubeGeo, matLeather));
    packingCube.position.set(-L.bodyW * 0.16, L.bodyTopY - L.bodyH * 0.16, 0.012 * S);
    animGroup.add(packingCube);
    cubeGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, -0.068 * S], [0.032 * S, -0.068 * S], [0.034 * S, 0], [0.032 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const rolledSweater = makeMesh('interior_rolled_sweater', rollGeo, matLiner);
    rolledSweater.rotation.x = Math.PI / 2;
    rolledSweater.position.set(L.bodyW * 0.20, L.bodyTopY - L.bodyH * 0.16, 0.012 * S);
    animGroup.add(rolledSweater);
    rollGeo.dispose();

    const passportGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.064 * S, 0.003 * S, 1, 2.8);
    const passport = makeMesh('interior_passport', passportGeo, matTagPaper);
    passport.position.set(-L.bodyW * 0.14, L.bodyTopY - L.bodyH * 0.16 + 0.038 * S, 0.016 * S);
    passport.rotation.y = 0.24;
    animGroup.add(passport);
    passportGeo.dispose();

    // Hanging Airline Barcode Tag on Side Carry Handle (-X Macro Asymmetric Accent)
    const tagCord = makeStrutBetween(
      'airline_tag_loop',
      [-L.bodyW * 0.5 - 0.034 * S, sideHandleY - 0.020 * S, 0.004 * S],
      [-L.bodyW * 0.5 - 0.044 * S, sideHandleY - 0.056 * S, 0.016 * S],
      0.0035 * S, matRubber, { embed: 0.006 * S, parent: animGroup }
    );
    tagCord.castShadow = true;

    const tagCardGeo = makeBeveledExtrude(
      [[-0.022 * S, 0.046 * S], [0.022 * S, 0.046 * S], [0.022 * S, -0.046 * S], [-0.022 * S, -0.046 * S]],
      0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const airlineTag = markNamedPart(makeMesh('airline_barcode_tag', tagCardGeo, matTagPaper));
    airlineTag.position.set(-L.bodyW * 0.5 - 0.044 * S, sideHandleY - 0.098 * S, 0.016 * S);
    airlineTag.rotation.set(0.06, -Math.PI * 0.42, 0.08);
    animGroup.add(airlineTag);
    tagCardGeo.dispose();

    // Leather Luggage ID Tag Dangling from Telescopic Rail (+X Side)
    const idStrap = makeStrutBetween(
      'id_tag_strap',
      [L.handleSpanX, 0.046 * S, 0],
      [L.handleSpanX + 0.024 * S, 0.006 * S, 0.016 * S],
      0.004 * S, matLeather, { embed: 0.006 * S, parent: handleSlideOffset }
    );
    idStrap.castShadow = true;

    const idCardGeo = makeBeveledExtrude(
      [[-0.024 * S, 0.034 * S], [0.024 * S, 0.034 * S], [0.024 * S, -0.034 * S], [-0.024 * S, -0.034 * S]],
      0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const leatherIdTag = markNamedPart(makeMesh('leather_id_tag', idCardGeo, matLeather));
    leatherIdTag.position.set(L.handleSpanX + 0.026 * S, -0.024 * S, 0.018 * S);
    leatherIdTag.rotation.set(0.05, 0.35, -0.06);
    handleSlideOffset.add(leatherIdTag);
    idCardGeo.dispose();

    // Vibrant Front Travel Destination Stickers & Priority Label via mountSurfaceDecal
    const matStickerFront = makeCanvasDecal('mat_travel_stickers_front', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      // Left tilted destination stamp
      ctx2d.save();
      ctx2d.translate(w * 0.28, h * 0.48);
      ctx2d.rotate(-0.14);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(-98, -56, 196, 112);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(-90, -48, 180, 96);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('KUL - NRT', 0, -4, 160);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('AIR MAIL', 0, 30, 160);
      ctx2d.restore();

      // Right circular stamp
      ctx2d.save();
      ctx2d.translate(w * 0.74, h * 0.54);
      ctx2d.rotate(0.16);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 62, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 52, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PRIORITY', 0, 8, 92);
      ctx2d.restore();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

    mountSurfaceDecal('suitcase_front_stickers', baseMesh, matStickerFront, [L.bodyW * 0.72, L.bodyH * 0.24], {
      face: '+z',
      offsetUV: [0, L.bodyH * 0.18],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const matBarcodeDecal = makeCanvasDecal('mat_airline_barcode_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, 46);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PRIORITY', w * 0.5, 32, w - 16);
      ctx2d.fillStyle = '#1E232A';
      for (let i = 0; i < 14; i++) {
        const bw = (i % 3 === 0) ? 10 : 5;
        ctx2d.fillRect(14 + i * 16, 66, bw, 118);
      }
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('KUL 084', w * 0.5, 224, w - 16);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });

    mountSurfaceDecal('airline_tag_barcode_print', airlineTag, matBarcodeDecal, [0.038 * S, 0.082 * S], {
      face: '+z',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  }

  // 8. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyTopY - L.bodyH * 0.14, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.034 * S, L.lidD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', handleSlideOffset, [0, 0.056 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['backpack', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_suitcase_body',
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