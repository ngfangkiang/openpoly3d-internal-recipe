// Asset: compost_countertop_pail | Pack: interior | OpenPoly3D V1.0 Recipe
// Countertop enameled compost pail with hollow cavity, rear barrel hinge, filter vent cap & swinging wood-grip bail.
// Rig: hinge_mechanism (lid_pivot, bail_pivot) | Align: bottom-only | PBR: vinyl_chibi artisan kitchenware.

export const meta = {
  id: 'compost_countertop_pail',
  name: 'Compost Countertop Pail',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'carry_handle', 'customizable_colorway'],
  sceneTags: ['kitchen', 'compost', 'pail', 'countertop', 'eco', 'interior', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pail cavity for organic waste drops or liner bags',
    top_stack: 'Top finial crown of closed lid for lightweight markers or clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_ceramic',
      options: ['sage_ceramic', 'cream_enamel', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pailHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.19,
      max: 0.31,
      step: 0.02
    },
    hasCompostContents: {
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
      label: 'Sage Ceramic Pail',
      values: { colorway: 'sage_ceramic', accentColor: '', pailHeight: 0.24, hasCompostContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cream Pail',
      values: { colorway: 'cream_enamel', accentColor: '', pailHeight: 0.19, hasCompostContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Charcoal Compost Bin',
      values: { colorway: 'matte_charcoal', accentColor: '', pailHeight: 0.31, hasCompostContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Filter Night Mode',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', pailHeight: 0.25, hasCompostContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Enamel Pail',
      values: { colorway: 'cream_enamel', accentColor: '#FF9E2C', pailHeight: 0.29, hasCompostContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'ceramic_herb_planter',
    'stainless_kitchen_canister',
    'kitchen_compost_scoop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_ceramic', 'cream_enamel', 'matte_charcoal'], 'sage_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pailHeight = clamp(options.pailHeight, 0.19, 0.31, 0.24);
  const hasCompostContents = options.hasCompostContents !== undefined ? Boolean(options.hasCompostContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pailHeight, hasCompostContents, openAmount, nightMode, scale: scaleVal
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
    sage_ceramic:   { body: '#8FA893', trim: '#D4A24C', wood: '#9C6B3F', rubber: '#333840', badgeBg: '#F4EFE4', badgeInk: '#3D5442', led: '#3FB950' },
    cream_enamel:   { body: '#F3ECE0', trim: '#C89B4F', wood: '#8B5A32', rubber: '#3D3A36', badgeBg: '#3D5442', badgeInk: '#F4EFE4', led: '#FF9E2C' },
    matte_charcoal: { body: '#3B414A', trim: '#B8C4D0', wood: '#9C6B3F', rubber: '#24282E', badgeBg: '#2A2F37', badgeInk: '#D4A24C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_ceramic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.014 * S;
  const pailH = pailHeight * S;
  const rBase = 0.092 * S;
  const rTop = 0.106 * S;
  const wallT = 0.011 * S;
  const rInner = rTop - wallT;
  const rRim = rTop + 0.010 * S;
  const yBodyBot = footH;
  const yBodyTop = footH + pailH;
  const yInnerFloor = yBodyBot + 0.016 * S;
  const lidDomeH = 0.048 * S;
  const filterCapH = 0.015 * S;
  const rFilter = 0.052 * S;
  const knobH = 0.026 * S;
  const rKnob = 0.018 * S;
  const lidHingeY = yBodyTop;
  const lidHingeZ = -(rRim + 0.006 * S);
  const yBailY = yBodyBot + pailH * 0.76;
  const rLugX = rTop + 0.010 * S;
  const rBail = rRim + 0.022 * S;

  const L = strictLayout({
    S, footH, pailH, rBase, rTop, wallT, rInner, rRim,
    yBodyBot, yBodyTop, yInnerFloor, lidDomeH, filterCapH, rFilter,
    knobH, rKnob, lidHingeY, lidHingeZ, yBailY, rLugX, rBail, hasCompostContents
  });

  const matBody = makeMat('mat_pail_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_charcoal' ? 0.52 : 0.40,
    metalness: 0.06,
    clearcoat: colorway === 'matte_charcoal' ? 0.12 : 0.36,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_pail_metal', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_pail_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_pail_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCharcoal = makeMat('mat_filter_charcoal', 'stone_mineral', {
    color: '#252930',
    roughness: 0.92,
    metalness: 0.02,
    microKind: 'carbon_weave'
  });
  const matLed = makeMat('mat_filter_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: '#4B3624',
    roughness: 0.92,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matEggshell = makeMat('mat_scrap_eggshell', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.48,
    metalness: 0.02
  });
  const matCarrot = makeMat('mat_scrap_carrot', 'cloth_accent', {
    color: '#E87A30',
    roughness: 0.46,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_scrap_leaf', 'cloth_accent', {
    color: '#56A846',
    roughness: 0.56,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_ceramic;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pail_body) matByName.mat_pail_body.color.set(p.body);
    if (matByName.mat_pail_metal) matByName.mat_pail_metal.color.set(p.trim);
    if (matByName.mat_pail_wood) matByName.mat_pail_wood.color.set(p.wood);
    if (matByName.mat_pail_rubber) matByName.mat_pail_rubber.color.set(p.rubber);
    if (matByName.mat_filter_led) {
      matByName.mat_filter_led.color.set(lHex);
      setDayEmissive(matByName.mat_filter_led, lHex, 0.18);
      setNightEmissive(matByName.mat_filter_led, lHex, 1.35);
    }
  });

  const baseFootGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.99, L.footH * 0.45],
    [L.rBase * 0.98, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 28);
  const baseFoot = markNamedPart(makeMesh('pail_rubber_base', baseFootGeo, matRubber));
  animGroup.add(baseFoot);
  baseFootGeo.dispose();

  const bodyPts = [
    [0, L.yBodyBot],
    [L.rBase * 0.96, L.yBodyBot],
    [L.rBase, L.yBodyBot + 0.012 * S],
    [L.rBase + (L.rTop - L.rBase) * 0.45, L.yBodyBot + L.pailH * 0.45],
    [L.rTop, L.yBodyTop - 0.018 * S],
    [L.rRim, L.yBodyTop - 0.007 * S],
    [L.rRim, L.yBodyTop - 0.001 * S],
    [L.rTop + 0.002 * S, L.yBodyTop + 0.004 * S],
    [L.rInner, L.yBodyTop - 0.002 * S],
    [L.rInner - 0.004 * S, L.yBodyBot + L.pailH * 0.45],
    [L.rBase - L.wallT, L.yInnerFloor + 0.008 * S],
    [L.rBase - L.wallT - 0.008 * S, L.yInnerFloor],
    [0, L.yInnerFloor]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, 32);
  const bodyMesh = markNamedPart(makeMesh('pail_body', bodyGeo, matBody));
  bodyMesh.userData._isConcave = true;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const ribLowerGeo = new THREE.TorusGeometry(L.rBase + (L.rTop - L.rBase) * 0.16, 0.0042 * S, 8, 32);
  const ribLower = makeMesh('pail_rib_lower', ribLowerGeo, matBody);
  ribLower.rotation.x = Math.PI * 0.5;
  ribLower.position.set(0, L.yBodyBot + L.pailH * 0.16, 0);
  animGroup.add(ribLower);
  ribLowerGeo.dispose();

  const ribUpperGeo = new THREE.TorusGeometry(L.rBase + (L.rTop - L.rBase) * 0.84, 0.0045 * S, 8, 32);
  const ribUpper = makeMesh('pail_rib_upper', ribUpperGeo, matMetal);
  ribUpper.rotation.x = Math.PI * 0.5;
  ribUpper.position.set(0, L.yBodyBot + L.pailH * 0.84, 0);
  animGroup.add(ribUpper);
  ribUpperGeo.dispose();

  const linerRimGeo = new THREE.TorusGeometry(L.rInner - 0.003 * S, 0.0045 * S, 8, 28);
  const linerRim = markNamedPart(makeMesh('inner_liner_rim', linerRimGeo, matRubber));
  linerRim.rotation.x = Math.PI * 0.5;
  linerRim.position.set(0, L.yBodyTop - 0.016 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.4));
  const statusBezel = markNamedPart(makeMesh('front_status_bezel', bezelGeo, matMetal));
  statusBezel.position.set(0, L.yBodyBot + L.pailH * 0.91, L.rTop + 0.002 * S);
  animGroup.add(statusBezel);
  bezelGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 1)));
  const statusLed = markNamedPart(makeMesh('front_status_led', ledGeo, matLed, false));
  statusLed.scale.set(1.6, 0.72, 0.7);
  statusLed.position.set(0, L.yBodyBot + L.pailH * 0.91, L.rTop + 0.009 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_compost_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 18, cy - 28, 22, 11, -0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 18, cy - 28, 22, 11, 0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 8);
    ctx2d.lineTo(cx, cy - 38);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPOST', cx, cy + 28, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('pail_front_badge', bodyMesh, matBadgeDecal, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.5));
  const rearHingePlate = markNamedPart(makeMesh('rear_hinge_plate', hingePlateGeo, matMetal));
  rearHingePlate.position.set(0, L.lidHingeY - 0.022 * S, -(L.rTop + 0.001 * S));
  animGroup.add(rearHingePlate);
  hingePlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rivet = makeMesh(`rear_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rivet.position.set(sx * 0.018 * S, L.lidHingeY - 0.026 * S, -(L.rTop + 0.008 * S));
    animGroup.add(rivet);
  }

  const knuckleGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * 0.018 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  const hingePinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.056 * S, 10);
  const hingePin = makeMesh('rear_hinge_pin', hingePinGeo, matWood);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const rearCareGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.038 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const rearCarePlate = markNamedPart(makeMesh('rear_care_plate', rearCareGeo, matMetal));
  rearCarePlate.position.set(0, L.yBodyBot + L.pailH * 0.36, -(L.rBase + (L.rTop - L.rBase) * 0.36));
  animGroup.add(rearCarePlate);
  rearCareGeo.dispose();

  for (const sx of [-1, 1]) {
    const careRivet = makeMesh(`rear_care_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRubber);
    careRivet.position.set(sx * 0.022 * S, L.yBodyBot + L.pailH * 0.36, -(L.rBase + (L.rTop - L.rBase) * 0.36 + 0.006 * S));
    animGroup.add(careRivet);
  }
  rivetGeo.dispose();

  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.4));
  const lugPinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.014 * S, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`bail_lug_${sx > 0 ? 'l' : 'r'}`, lugBaseGeo, matMetal);
    lug.position.set(sx * (L.rTop + 0.001 * S), L.yBailY, 0);
    animGroup.add(lug);

    const pin = makeMesh(`bail_pin_${sx > 0 ? 'l' : 'r'}`, lugPinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.rLugX, L.yBailY, 0);
    animGroup.add(pin);
  }
  lugBaseGeo.dispose();
  lugPinGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.yBailY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [1.45, 0, 0] });

  const bailPts = [];
  const bailSegs = 16;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * L.rLugX;
    const by = Math.sin(ang) * L.rBail;
    bailPts.push([bx, by, 0]);
  }
  const bailWireGeo = makeTaperedTube(bailPts, 0.0046 * S, 24, 8, { profile: 'round' });
  const bailWire = markNamedPart(makeMesh('bail_wire_arch', bailWireGeo, matMetal));
  bailOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripLen = 0.086 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.0085 * S, -gripLen * 0.5],
    [0.0125 * S, -gripLen * 0.25],
    [0.0135 * S, 0],
    [0.0125 * S, gripLen * 0.25],
    [0.0085 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 18);
  const bailGrip = markNamedPart(makeMesh('bail_wood_grip', gripGeo, matWood));
  bailGrip.rotation.z = -Math.PI * 0.5;
  bailGrip.position.set(0, L.rBail, 0);
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.010 * S, 12);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`bail_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matMetal);
    ferrule.rotation.z = Math.PI * 0.5;
    ferrule.position.set(sx * (gripLen * 0.5 + 0.003 * S), L.rBail, 0);
    bailOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  if (L.hasCompostContents) {
    const moundGeo = makeSmoothBlob(L.rInner * 0.88, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
    });
    const soilMound = markNamedPart(makeMesh('compost_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.yInnerFloor + L.pailH * 0.48, 0);
    animGroup.add(soilMound);
    moundGeo.dispose();

    const eggGeo = makeSmoothBlob(0.019 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.9, seed: 3
    });
    for (const [ei, ex, ez, er] of [[1, -0.028, 0.022, 0.4], [2, 0.032, -0.018, -0.6]]) {
      const egg = makeMesh(`compost_eggshell_${ei}`, eggGeo, matEggshell);
      egg.position.set(ex * S, L.yInnerFloor + L.pailH * 0.60, ez * S);
      egg.rotation.set(0.25, er, 0.35);
      animGroup.add(egg);
    }
    eggGeo.dispose();

    const sliceGeo = new THREE.CylinderGeometry(0.016 * S, 0.015 * S, 0.008 * S, 12);
    for (const [ci, cx, cz, rx, rz] of [[1, 0.018, 0.032, 0.35, 0.2], [2, -0.034, -0.022, -0.25, 0.4]]) {
      const slice = makeMesh(`compost_carrot_${ci}`, sliceGeo, matCarrot);
      slice.position.set(cx * S, L.yInnerFloor + L.pailH * 0.61, cz * S);
      slice.rotation.set(rx, 0.5 * ci, rz);
      animGroup.add(slice);
    }
    sliceGeo.dispose();

    const leafGeo = makeCurvedPatch(0.038 * S, 0.024 * S, 0.004 * S, 0.010 * S, 0.006 * S, { segX: 6, segY: 4, oval: 0.85 });
    for (const [li, lx, lz, ry] of [[1, -0.006, -0.026, 0.7], [2, 0.026, 0.004, -1.1]]) {
      const leaf = makeMesh(`compost_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx * S, L.yInnerFloor + L.pailH * 0.62, lz * S);
      leaf.rotation.set(-1.15, ry, 0.25);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidPts = [
    [0, L.lidDomeH - 0.009 * S],
    [L.rFilter * 0.92, L.lidDomeH - 0.009 * S],
    [L.rTop * 0.96, 0.006 * S],
    [L.rRim + 0.003 * S, -0.006 * S],
    [L.rRim + 0.005 * S, 0.008 * S],
    [L.rRim, 0.018 * S],
    [L.rTop * 0.86, L.lidDomeH * 0.78],
    [L.rFilter * 1.06, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPts, 32);
  const lidMesh = markNamedPart(makeMesh('lid_dome_shell', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rTop - 0.002 * S, 0.0045 * S, 8, 28);
  const lidGasket = makeMesh('lid_gasket_ring', gasketGeo, matRubber);
  lidGasket.rotation.x = Math.PI * 0.5;
  lidGasket.position.set(0, 0.001 * S, lidCenterZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const lidKnuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matMetal);
  lidKnuckle.rotation.z = Math.PI * 0.5;
  lidKnuckle.scale.set(1, 1.35, 1);
  lidKnuckle.position.set(0, 0, 0);
  lidOffset.add(lidKnuckle);
  knuckleGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0.016 * S, 0.018 * S], [-0.016 * S, 0.018 * S]],
    0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const thumbTab = markNamedPart(makeMesh('lid_thumb_tab', tabGeo, matMetal));
  thumbTab.position.set(0, 0.002 * S, lidCenterZ + L.rRim + 0.002 * S);
  lidOffset.add(thumbTab);
  tabGeo.dispose();

  const filterBezelGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rFilter, -0.004 * S],
    [L.rFilter, L.filterCapH * 0.65],
    [L.rFilter * 0.90, L.filterCapH],
    [L.rFilter * 0.74, L.filterCapH],
    [L.rFilter * 0.72, L.filterCapH * 0.42],
    [0, L.filterCapH * 0.42]
  ], 28);
  const filterBezel = markNamedPart(makeMesh('lid_filter_bezel', filterBezelGeo, matMetal));
  filterBezel.position.set(0, L.lidDomeH, lidCenterZ);
  lidOffset.add(filterBezel);
  filterBezelGeo.dispose();

  const filterPadGeo = new THREE.CylinderGeometry(L.rFilter * 0.73, L.rFilter * 0.73, 0.006 * S, 20);
  const filterPad = makeMesh('lid_filter_pad', filterPadGeo, matCharcoal);
  filterPad.position.set(0, L.lidDomeH + L.filterCapH * 0.52, lidCenterZ);
  lidOffset.add(filterPad);
  filterPadGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.0045 * S, L.rFilter * 0.82, 0.0015 * S, 1, 2.4));
  for (let si = 0; si < 6; si++) {
    const spoke = makeMesh(`lid_filter_spoke_${si + 1}`, spokeGeo, matMetal);
    const sAng = (si * Math.PI) / 3;
    spoke.rotation.y = sAng;
    spoke.position.set(Math.sin(sAng) * L.rFilter * 0.40, L.lidDomeH + L.filterCapH * 0.86, lidCenterZ + Math.cos(sAng) * L.rFilter * 0.40);
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(L.rKnob * 0.68, L.rKnob * 0.84, 0.008 * S, 16);
  const knobCollar = makeMesh('lid_knob_collar', collarGeo, matMetal);
  knobCollar.position.set(0, L.lidDomeH + L.filterCapH * 0.85, lidCenterZ);
  lidOffset.add(knobCollar);
  collarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rKnob * 0.52, -0.004 * S],
    [L.rKnob * 0.48, L.knobH * 0.28],
    [L.rKnob, L.knobH * 0.68],
    [L.rKnob * 0.86, L.knobH * 0.94],
    [0, L.knobH]
  ], 20);
  const lidKnob = markNamedPart(makeMesh('lid_wood_knob', knobGeo, matWood));
  lidKnob.position.set(0, L.lidDomeH + L.filterCapH, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.yInnerFloor + L.pailH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.filterCapH + L.knobH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pail_body',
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