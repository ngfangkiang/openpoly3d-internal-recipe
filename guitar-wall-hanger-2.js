// Asset: guitar_wall_hanger | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted wall-mounted auto-grip guitar hanger with swiveling yoke, spring gates, pick shelf, and studio LED halo.

export const meta = {
  id: 'guitar_wall_hanger',
  name: 'Auto-Grip Guitar Wall Hanger',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'instrument_hanger', 'auto_grip_gate', 'customizable_colorway'],
  sceneTags: ['music', 'guitar', 'hanger', 'wall_mount', 'studio', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Padded U-cradle neck rest for hanging acoustic, electric, or bass guitars',
    top_stack: 'Top pick ledge or backplate crown for small studio accessories and plectrums',
    wall_mount: 'Rear wall mounting face flush against studio wall surface'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_chrome', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.11,
      max: 0.21,
      step: 0.02
    },
    hasPickShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    gateClosed: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Hanger',
      values: { colorway: 'walnut_brass', accentColor: '', armReach: 0.15, hasPickShelf: true, gateClosed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Electric Mount',
      values: { colorway: 'maple_chrome', accentColor: '', armReach: 0.11, hasPickShelf: false, gateClosed: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deep Acoustic Locked',
      values: { colorway: 'walnut_brass', accentColor: '', armReach: 0.21, hasPickShelf: true, gateClosed: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backstage Neon Lock',
      values: { colorway: 'ebony_stage', accentColor: '#00E5FF', armReach: 0.17, hasPickShelf: true, gateClosed: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Ebony Yoke',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', armReach: 0.19, hasPickShelf: false, gateClosed: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'electric_guitar_stand',
    'studio_tube_amplifier',
    'acoustic_wall_panel',
    'music_sheet_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_chrome', 'ebony_stage'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.11, 0.21, 0.15);
  const hasPickShelf = options.hasPickShelf !== undefined ? Boolean(options.hasPickShelf) : true;
  const gateClosed = clamp(options.gateClosed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, armReach, hasPickShelf, gateClosed, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_brass: { wood: '#7D4E2B', metal: '#D4A24C', iron: '#353B45', rubber: '#262A30', pickA: '#C93B4B', pickB: '#FFF6E5', glow: '#FF9E2C' },
    maple_chrome: { wood: '#D9B684', metal: '#C2CDD8', iron: '#434B57', rubber: '#2C313A', pickA: '#2F6FD6', pickB: '#FFF6E5', glow: '#00E5FF' },
    ebony_stage:  { wood: '#2E2B30', metal: '#D4A24C', iron: '#23272E', rubber: '#1D2026', pickA: '#FF3B6B', pickB: '#E2C285', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plateW = 0.20 * S;
  const plateH = 0.30 * S;
  const plateD = 0.032 * S;
  const hubY = 0.015 * S;
  const reach = armReach * S;
  const yokePivotZ = plateD + reach;
  const cradleHalfW = 0.056 * S;
  const cradleLen = 0.088 * S;
  const tipY = 0.014 * S;
  const tipZ = 0.034 * S + cradleLen;
  const gateLen = cradleHalfW * 0.82;
  const rArm = 0.015 * S;
  const rPad = 0.0145 * S;
  const rCore = 0.0085 * S;
  const rFlange = 0.044 * S;
  const rScrew = 0.0085 * S;

  const L = strictLayout({
    S, plateW, plateH, plateD, hubY, reach, yokePivotZ,
    cradleHalfW, cradleLen, tipY, tipZ, gateLen,
    rArm, rPad, rCore, rFlange, rScrew,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_hanger_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matMetal = makeMat('mat_hanger_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_hanger_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
  const matRubber = makeMat('mat_hanger_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matPickA = makeMat('mat_hanger_pick_a', 'cloth_accent', { color: pal.pickA, roughness: 0.38, metalness: 0.04 });
  const matPickB = makeMat('mat_hanger_pick_b', 'primary_surface', { color: pal.pickB, roughness: 0.40, metalness: 0.04 });
  const matLed = makeMat('mat_hanger_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_metal) matByName.mat_hanger_metal.color.set(p.metal);
    if (matByName.mat_hanger_iron) matByName.mat_hanger_iron.color.set(p.iron);
    if (matByName.mat_hanger_rubber) matByName.mat_hanger_rubber.color.set(p.rubber);
    if (matByName.mat_hanger_pick_a) matByName.mat_hanger_pick_a.color.set(p.pickA);
    if (matByName.mat_hanger_pick_b) matByName.mat_hanger_pick_b.color.set(p.pickB);
    if (matByName.mat_hanger_led) {
      matByName.mat_hanger_led.color.set(g);
      setDayEmissive(matByName.mat_hanger_led, g, 0.18);
      setNightEmissive(matByName.mat_hanger_led, g, 1.45);
    }
  });

  // Primary: sculpted guitar-pick / shield hardwood backplate
  const shieldPts = [
    [-0.082 * S, 0.132 * S],
    [0, 0.150 * S],
    [0.082 * S, 0.132 * S],
    [0.098 * S, 0.055 * S],
    [0.084 * S, -0.052 * S],
    [0.052 * S, -0.128 * S],
    [0, -0.150 * S],
    [-0.052 * S, -0.128 * S],
    [-0.084 * S, -0.052 * S],
    [-0.098 * S, 0.055 * S]
  ];
  const backplateGeo = makeBeveledExtrude(shieldPts, L.plateD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2
  });
  const backplateMesh = markNamedPart(makeMesh('hanger_backplate', backplateGeo, matWood));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Rear 3/4 engineering detail: keyhole wall-mount bracket, rubber bumpers & ambient LED halo
  const rearKeyholeGeo = makeRecessedPanel(0.068 * S, 0.125 * S, 0.010 * S, 0.014 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const rearKeyhole = markNamedPart(makeMesh('hanger_rear_keyhole', rearKeyholeGeo, matIron));
  rearKeyhole.position.set(0, 0.010 * S, 0.002 * S);
  animGroup.add(rearKeyhole);
  rearKeyholeGeo.dispose();

  const bumperGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.007 * S], [0, 0.007 * S]], 10);
  for (const [idx, by] of [[1, 0.105 * S], [2, -0.105 * S]]) {
    const bumper = makeMesh(`hanger_rear_bumper_${idx}`, bumperGeo, matRubber);
    bumper.rotation.x = -Math.PI / 2;
    bumper.position.set(0, by, 0.004 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const haloPts = shieldPts.map(([px, py]) => [px * 1.03, py * 1.02, 0.007 * S]);
  const rearHaloGeo = makeTaperedTube(haloPts, 0.0045 * S, 24, 6, { closed: true });
  const rearHalo = markNamedPart(makeMesh('hanger_rear_led_ring', rearHaloGeo, matLed, false));
  animGroup.add(rearHalo);
  rearHaloGeo.dispose();

  // Front escutcheon trim, decorative screws & studio crest decal
  const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFlange * 1.18, 0], [L.rFlange * 1.14, 0.009 * S], [L.rFlange * 0.92, 0.011 * S], [0, 0.011 * S]
  ], 18));
  const escMesh = markNamedPart(makeMesh('hanger_front_escutcheon', escGeo, matMetal));
  escMesh.rotation.x = Math.PI / 2;
  escMesh.position.set(0, L.hubY, L.plateD - 0.002 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.005 * S], [L.rScrew * 0.65, 0.009 * S], [0, 0.010 * S]
  ], 10));
  for (const [tag, sy] of [['top', 0.092 * S], ['bot', -0.092 * S]]) {
    const screw = makeMesh(`hanger_screw_${tag}`, screwGeo, matMetal);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(0, sy, L.plateD - 0.001 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_hanger_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('hanger_crest_decal', backplateMesh, matCrestDecal, [0.092 * S, 0.034 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary: cast-metal mounting hub, radial bolts, cantilevered arm & gusset brace
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange * 0.94, 0.014 * S], [L.rFlange * 0.62, 0.024 * S], [L.rFlange * 0.56, 0.030 * S], [0, 0.030 * S]
  ], 16));
  const hubMesh = markNamedPart(makeMesh('hanger_hub_flange', hubGeo, matIron));
  hubMesh.rotation.x = Math.PI / 2;
  hubMesh.position.set(0, L.hubY, L.plateD + 0.004 * S);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.009 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`hanger_flange_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.74, L.hubY + Math.sin(ang) * L.rFlange * 0.74, L.plateD + 0.017 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const stemGeo = makeTaperedTube(
    [[0, L.hubY, L.plateD + 0.016 * S], [0, L.hubY, L.plateD + L.reach * 0.55], [0, L.hubY, L.yokePivotZ + 0.008 * S]],
    [L.rArm * 1.18, L.rArm * 0.96, L.rArm * 0.88],
    12, 12, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }
  );
  const stemMesh = markNamedPart(makeMesh('hanger_stem_arm', stemGeo, matIron));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  makeStrutBetween(
    'hanger_stem_gusset',
    [0, L.hubY - 0.038 * S, L.plateD + 0.010 * S],
    [0, L.hubY - 0.005 * S, L.plateD + L.reach * 0.68],
    [0.009 * S, 0.007 * S],
    matMetal,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );

  const statusLedGeo = new THREE.TorusGeometry(L.rArm * 1.05, 0.0042 * S, 8, 20);
  const statusLed = markNamedPart(makeMesh('hanger_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(0, L.hubY, L.yokePivotZ - 0.010 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Articulated swiveling yoke + twin padded U-cradle arms + spring auto-grip safety gates
  const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.hubY, L.yokePivotZ], {
    role: 'yoke_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['z', 'x'],
    limitsDeg: { z: [-25, 25], x: [-10, 12] },
    defaultOpenRatio: gateClosed
  }));
  const yokeOffset = makeOffsetGroup(yokePivot, 'yoke_load_offset', { rot: [gateClosed * 0.09, 0, 0] });

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.044 * S, 0.012 * S, 2, L.smoothness));
  const housingMesh = markNamedPart(makeMesh('hanger_yoke_housing', housingGeo, matIron));
  housingMesh.position.set(0, 0, 0.018 * S);
  yokeOffset.add(housingMesh);
  housingGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPad * 1.02, 0], [L.rPad * 0.92, 0.014 * S], [0, 0.016 * S]
  ], 12));
  const knuckleGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.022 * S, 10);
  const gateArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, L.gateLen, 0.004 * S, 1, 2.5));
  const gatePadGeo = makeRoundedBox(0.016 * S, 0.020 * S, L.gateLen * 0.72, 0.006 * S, 2, 2.2);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const corePts = [
      [sgn * 0.016 * S, 0, 0.022 * S],
      [sgn * L.cradleHalfW, -0.004 * S, 0.036 * S],
      [sgn * L.cradleHalfW, -0.003 * S, 0.034 * S + L.cradleLen * 0.58],
      [sgn * L.cradleHalfW, L.tipY, L.tipZ]
    ];
    const coreGeo = makeTaperedTube(corePts, L.rCore, 14, 10);
    const coreMesh = markNamedPart(makeMesh(`hanger_cradle_core_${tag}`, coreGeo, matMetal));
    yokeOffset.add(coreMesh);
    coreGeo.dispose();

    const padPts = [
      [sgn * L.cradleHalfW, -0.004 * S, 0.038 * S],
      [sgn * L.cradleHalfW, -0.003 * S, 0.034 * S + L.cradleLen * 0.56],
      [sgn * L.cradleHalfW, L.tipY * 0.85, L.tipZ - 0.008 * S]
    ];
    const padGeo = makeTaperedTube(padPts, [L.rPad * 0.96, L.rPad * 1.06, L.rPad * 0.98], 12, 12);
    const padMesh = markNamedPart(makeMesh(`hanger_cradle_pad_${tag}`, padGeo, matRubber));
    yokeOffset.add(padMesh);
    padGeo.dispose();

    const tipCap = makeMesh(`hanger_cradle_tip_${tag}`, tipCapGeo, matMetal);
    tipCap.rotation.x = Math.PI / 2;
    tipCap.position.set(sgn * L.cradleHalfW, L.tipY, L.tipZ - 0.004 * S);
    yokeOffset.add(tipCap);

    // Articulated spring-loaded auto-grip safety gate (swings inward to lock guitar neck)
    const gatePivot = markNamedPart(mountPivotAtLocal(`gate_${tag}_pivot`, yokeOffset, [sgn * L.cradleHalfW, L.tipY, L.tipZ + 0.006 * S], {
      role: `safety_gate_${tag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [-85, 15] } : { y: [-15, 85] },
      defaultOpenRatio: gateClosed
    }));
    const gateYaw = -sgn * (-0.16 + gateClosed * 1.38);
    const gateOff = makeOffsetGroup(gatePivot, `gate_${tag}_offset`, { rot: [0, gateYaw, 0] });

    const knuckle = makeMesh(`hanger_gate_knuckle_${tag}`, knuckleGeo, matMetal);
    const gateArm = makeMesh(`hanger_gate_arm_${tag}`, gateArmGeo, matIron);
    gateArm.position.set(0, 0, L.gateLen * 0.5);
    const gatePad = makeMesh(`hanger_gate_pad_${tag}`, gatePadGeo, matRubber);
    gatePad.position.set(-sgn * 0.002 * S, 0, L.gateLen * 0.54);
    gateOff.add(knuckle, gateArm, gatePad);
  }
  tipCapGeo.dispose(); knuckleGeo.dispose(); gateArmGeo.dispose(); gatePadGeo.dispose();

  // Tertiary: conditional top guitar-pick shelf + 3 plectrums + lower brass strap hook
  if (hasPickShelf) {
    const shelfGeo = makeRecessedPanel(0.118 * S, 0.022 * S, 0.040 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const shelfMesh = markNamedPart(makeMesh('hanger_pick_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, 0.118 * S, L.plateD + 0.014 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const pickPts = [
      [-0.014 * S, 0.016 * S],
      [0.014 * S, 0.016 * S],
      [0.011 * S, -0.002 * S],
      [0, -0.018 * S],
      [-0.011 * S, -0.002 * S]
    ];
    const pickGeo = makeBeveledExtrude(pickPts, 0.0035 * S, 0.0012 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    });
    const pickSpecs = [
      { idx: 1, x: -0.032 * S, rz: 0.14, mat: matPickA },
      { idx: 2, x: 0.0, rz: -0.06, mat: matPickB },
      { idx: 3, x: 0.032 * S, rz: -0.15, mat: matMetal }
    ];
    for (const ps of pickSpecs) {
      const pMesh = makeMesh(`hanger_pick_${ps.idx}`, pickGeo, ps.mat);
      pMesh.position.set(ps.x, 0.132 * S, L.plateD + 0.014 * S);
      pMesh.rotation.set(-0.18, 0, ps.rz);
      animGroup.add(pMesh);
    }
    pickGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const strapCollar = makeMesh('hanger_strap_collar', collarGeo, matMetal);
    strapCollar.rotation.x = Math.PI / 2;
    strapCollar.position.set(0, -0.118 * S, L.plateD - 0.002 * S);
    animGroup.add(strapCollar);
    collarGeo.dispose();

    const hookPts = [
      [0, -0.118 * S, L.plateD + 0.002 * S],
      [0, -0.122 * S, L.plateD + 0.024 * S],
      [0, -0.134 * S, L.plateD + 0.032 * S],
      [0, -0.120 * S, L.plateD + 0.042 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.0055 * S], 10, 8);
    const strapHook = markNamedPart(makeMesh('hanger_strap_hook', hookGeo, matMetal));
    animGroup.add(strapHook);
    hookGeo.dispose();
  }

  addSocket('slot_1', yokeOffset, [0, 0.005 * S, 0.034 * S + L.cradleLen * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'weapon_melee']
  });
  addSocket('top_stack', animGroup, [0, hasPickShelf ? 0.129 * S : 0.150 * S, L.plateD + (hasPickShelf ? 0.014 * S : 0)], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider([backplateMesh, hubMesh, stemMesh], {
    name: 'col_hanger_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(yokePivot, {
    name: 'col_hanger_yoke',
    type: 'box',
    parentNode: yokePivot,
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