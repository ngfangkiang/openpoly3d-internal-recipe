// Asset: shower_rod | Pack: interior | OpenPoly3D V1.0 Recipe
// Curved/Straight Tension Shower Rod with Wall Flanges, Double-Glide Rings & Pleated Curtain
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'shower_rod',
  name: 'Stylized Shower Rod',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_fixture', 'sliding_curtain', 'towel_hook', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'rod', 'curtain', 'interior', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    rod_center: 'Center crest of the shower rod for hanging caddies or spa mist VFX',
    hook_l: 'Left wall-flange integrated hook for loofahs, washcloths, or small bath props',
    hook_r: 'Right wall-flange integrated hook for towels, brushes, or small bath props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_nickel',
      options: ['brushed_nickel', 'matte_black_brass', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.20,
      max: 1.85,
      step: 0.05
    },
    isCurved: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCurtain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Hotel Curved Nickel Rod',
      values: { colorway: 'brushed_nickel', accentColor: '', rodWidth: 1.52, isCurved: true, hasCurtain: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Tension Rod',
      values: { colorway: 'matte_black_brass', accentColor: '', rodWidth: 1.20, isCurved: false, hasCurtain: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Champagne Spa Rod',
      values: { colorway: 'champagne_gold', accentColor: '', rodWidth: 1.85, isCurved: true, hasCurtain: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Warm Spa Night Glow',
      values: { colorway: 'matte_black_brass', accentColor: '#FF9E2C', rodWidth: 1.55, isCurved: true, hasCurtain: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Straight Brass Curtain Rod',
      values: { colorway: 'champagne_gold', accentColor: '#00E5FF', rodWidth: 1.60, isCurved: false, hasCurtain: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'ceramic_bathtub',
    'wall_mounted_vanity_mirror',
    'tiled_bathroom_vanity',
    'heated_towel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_nickel', 'matte_black_brass', 'champagne_gold'], 'brushed_nickel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodWidth = clamp(options.rodWidth, 1.20, 1.85, 1.52);
  const isCurved = options.isCurved !== undefined ? Boolean(options.isCurved) : true;
  const hasCurtain = options.hasCurtain !== undefined ? Boolean(options.hasCurtain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, rodWidth, isCurved, hasCurtain, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_nickel:    { metal: '#BCC6D0', hardware: '#8E9AA8', rubber: '#383E46', fabric: '#F4F1EA', stripe: '#3A7CA5', glow: '#AEE8FF' },
    matte_black_brass: { metal: '#2E333B', hardware: '#D4A24C', rubber: '#20242A', fabric: '#ECE7DF', stripe: '#C98A3A', glow: '#FF9E2C' },
    champagne_gold:    { metal: '#D6B985', hardware: '#F0DFB8', rubber: '#4B4237', fabric: '#FFF7EA', stripe: '#5E8C7A', glow: '#FFE299' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_nickel;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = rodWidth * 0.5;
  const bowZ = isCurved ? 0.165 : 0.0;
  const curtainH = 1.66;
  const rodY = hasCurtain ? curtainH + 0.12 : 0.14;
  const rRodOuter = 0.018;
  const rRodInner = 0.0145;
  const rFlange = 0.056;
  const rRing = 0.029;
  const rRoller = 0.0075;
  const rGrommet = 0.014;
  const ringCount = 8;
  const slideStroke = rodWidth * 0.48;
  const xAnchor = -halfW * 0.80;
  const xLeadClosed = halfW * 0.80;
  const xLeadOpen = -halfW * 0.16;
  const xLead = xLeadClosed + (xLeadOpen - xLeadClosed) * openAmount;

  const L = strictLayout({
    rodWidth, halfW, bowZ, curtainH, rodY,
    rRodOuter, rRodInner, rFlange, rRing, rRoller, rGrommet,
    ringCount, slideStroke, xAnchor, xLead,
    isCurved, hasCurtain, openAmount
  });

  const evalRodZ = (x) => {
    if (!L.isCurved) return 0;
    const u = clamp(x / L.halfW, -1, 1, 0);
    return L.bowZ * Math.cos(u * Math.PI * 0.5);
  };
  const evalRodSlope = (x) => {
    if (!L.isCurved) return 0;
    const u = clamp(x / L.halfW, -1, 1, 0);
    return -L.bowZ * (Math.PI * 0.5 / L.halfW) * Math.sin(u * Math.PI * 0.5);
  };

  const smooth = roleProfile.smoothness || 2.45;
  const matMetal = makeMat('mat_rod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_rod_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_wall_gasket', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCurtain = makeMat('mat_curtain_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCurtainTrim = makeMat('mat_curtain_trim', 'cloth_accent', {
    color: stripeHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_flange_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_nickel;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rod_metal) matByName.mat_rod_metal.color.set(p.metal);
    if (matByName.mat_rod_hardware) matByName.mat_rod_hardware.color.set(p.hardware);
    if (matByName.mat_wall_gasket) matByName.mat_wall_gasket.color.set(p.rubber);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.fabric);
    if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(sHex);
    if (matByName.mat_flange_glow) {
      matByName.mat_flange_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flange_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_flange_glow, gHex, 1.45);
    }
  });

  const sampleRodPoints = (x0, x1, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x0 + (x1 - x0) * t;
      pts.push([x, L.rodY, evalRodZ(x)]);
    }
    return pts;
  };

  const outerSpan = L.halfW * 0.64;
  const outerGeo = makeTaperedTube(sampleRodPoints(-outerSpan, outerSpan, lodSeg(20, 12)), L.rRodOuter, lodSeg(20, 12), lodSeg(12, 8), {
    capEnds: true, normalHint: [0, 1, 0]
  });
  const rodOuter = markNamedPart(makeMesh('shower_rod_outer', outerGeo, matMetal));
  animGroup.add(rodOuter);
  outerGeo.dispose();

  const innerEnd = L.halfW - 0.044;
  const innerStart = L.halfW * 0.58;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pts = sgn > 0
      ? sampleRodPoints(innerStart, innerEnd, lodSeg(10, 6))
      : sampleRodPoints(-innerEnd, -innerStart, lodSeg(10, 6));
    const innerGeo = makeTaperedTube(pts, L.rRodInner, lodSeg(10, 6), lodSeg(10, 8), {
      capEnds: true, normalHint: [0, 1, 0]
    });
    const innerMesh = markNamedPart(makeMesh(`shower_rod_inner_${tag}`, innerGeo, matHardware));
    animGroup.add(innerMesh);
    innerGeo.dispose();
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026], [L.rRodOuter + 0.005, -0.026], [L.rRodOuter + 0.007, -0.018],
    [L.rRodOuter + 0.005, -0.006], [L.rRodOuter + 0.008, 0.0], [L.rRodOuter + 0.005, 0.006],
    [L.rRodOuter + 0.007, 0.018], [L.rRodOuter + 0.005, 0.026], [0, 0.026]
  ], lodSeg(14, 10)));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * outerSpan;
    const collar = markNamedPart(makeMesh(`rod_tension_collar_${tag}`, collarGeo, matHardware));
    collar.position.set(cx, L.rodY, evalRodZ(cx));
    collar.rotation.set(0, -Math.atan(evalRodSlope(cx)), Math.PI * 0.5);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const centerSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036], [L.rRodOuter + 0.004, -0.036], [L.rRodOuter + 0.006, -0.026],
    [L.rRodOuter + 0.006, 0.026], [L.rRodOuter + 0.004, 0.036], [0, 0.036]
  ], lodSeg(14, 10)));
  const centerSleeve = markNamedPart(makeMesh('rod_center_sleeve', centerSleeveGeo, matHardware));
  centerSleeve.position.set(0, L.rodY, evalRodZ(0));
  centerSleeve.rotation.z = Math.PI * 0.5;
  animGroup.add(centerSleeve);
  centerSleeveGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.020, 0.009, 0.003, 2, smooth));
  const badgeMesh = makeMesh('rod_center_badge', badgeGeo, matMetal);
  badgeMesh.position.set(0, L.rodY, evalRodZ(0) + L.rRodOuter + 0.006);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rod_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA-LOCK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('rod_brand_plaque', badgeMesh, matSpecDecal, [0.048, 0.015], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.008], [L.rFlange - 0.004, 0.010], [0, 0.010]
  ], lodSeg(16, 10));
  const backplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.007], [L.rFlange - 0.005, 0.007], [L.rFlange - 0.005, 0.017], [L.rFlange - 0.010, 0.021], [0, 0.021]
  ], lodSeg(16, 10)));
  const ledRingGeo = makeLatheProfile([
    [0, 0.017], [L.rFlange - 0.010, 0.017], [L.rFlange - 0.010, 0.023], [0, 0.023]
  ], lodSeg(16, 10));
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.020], [L.rFlange - 0.014, 0.020], [L.rFlange - 0.018, 0.032],
    [0.026, 0.044], [0.022, 0.056], [0, 0.056]
  ], lodSeg(16, 10)));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.036, 0.034, 0.008, 2, smooth));
  const pinGeo = makeLatheProfile([
    [0, -0.026], [0.009, -0.026], [0.009, -0.021], [0.0065, -0.019],
    [0.0065, 0.019], [0.009, 0.021], [0.009, 0.026], [0, 0.026]
  ], lodSeg(10, 8));
  const screwGeo = new THREE.SphereGeometry(0.0075, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rotZ = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const fx = sgn * L.halfW;

    const gasket = makeMesh(`flange_gasket_${tag}`, gasketGeo, matRubber);
    gasket.position.set(fx, L.rodY, 0);
    gasket.rotation.z = rotZ;

    const backplate = markNamedPart(makeMesh(`flange_backplate_${tag}`, backplateGeo, matMetal));
    backplate.position.set(fx, L.rodY, 0);
    backplate.rotation.z = rotZ;

    const ledRing = makeMesh(`flange_led_ring_${tag}`, ledRingGeo, matGlow, false);
    ledRing.position.set(fx, L.rodY, 0);
    ledRing.rotation.z = rotZ;

    const bell = markNamedPart(makeMesh(`flange_bell_${tag}`, bellGeo, matMetal));
    bell.position.set(fx, L.rodY, 0);
    bell.rotation.z = rotZ;

    const clevis = markNamedPart(makeMesh(`swivel_clevis_${tag}`, clevisGeo, matHardware));
    clevis.position.set(sgn * (L.halfW - 0.054), L.rodY, 0);

    const pin = makeMesh(`swivel_pin_${tag}`, pinGeo, matMetal);
    pin.position.set(sgn * (L.halfW - 0.056), L.rodY, 0);

    animGroup.add(gasket, backplate, ledRing, bell, clevis, pin);

    for (const [syTag, syOff] of [['top', 0.036], ['bot', -0.036]]) {
      const screw = makeMesh(`flange_screw_${syTag}_${tag}`, screwGeo, matHardware);
      screw.position.set(sgn * (L.halfW - 0.020), L.rodY + syOff, 0);
      animGroup.add(screw);
    }

    const hookPts = [
      [sgn * (L.halfW - 0.028), L.rodY - 0.022, 0.0],
      [sgn * (L.halfW - 0.028), L.rodY - 0.064, 0.006],
      [sgn * (L.halfW - 0.032), L.rodY - 0.088, 0.024],
      [sgn * (L.halfW - 0.034), L.rodY - 0.072, 0.036]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.0065, 0.006, 0.0055, 0.007], lodSeg(10, 6), 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh(`towel_hook_${tag}`, hookGeo, matHardware));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }
  gasketGeo.dispose(); backplateGeo.dispose(); ledRingGeo.dispose();
  bellGeo.dispose(); clevisGeo.dispose(); pinGeo.dispose(); screwGeo.dispose();

  const slidePivot = markNamedPart(mountPivotAtLocal('curtain_slide_pivot', animGroup, [0, L.rodY, 0], {
    role: 'curtain_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const slideOffset = makeOffsetGroup(slidePivot, 'curtain_slide_offset', { pos: [0, 0, 0] });

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0046, 8, lodSeg(16, 12));
  const rollerGeo = new THREE.SphereGeometry(L.rRoller, 8, 6);
  const claspGeo = makeLatheProfile([
    [0, -0.014], [0.0065, -0.014], [0.0075, -0.006], [0.005, 0.004], [0, 0.004]
  ], 8);
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0042, 8, 12);

  for (let i = 0; i < L.ringCount; i++) {
    const t = i / (L.ringCount - 1);
    const rx = L.xAnchor + (L.xLead - L.xAnchor) * t;
    const rz = evalRodZ(rx);
    const yaw = -Math.atan(evalRodSlope(rx));

    const ring = makeMesh(`curtain_ring_${i + 1}`, ringGeo, matHardware);
    ring.position.set(rx, -0.008, rz);
    ring.rotation.set(0, Math.PI * 0.5 + yaw, 0);
    slideOffset.add(ring);

    const roller = makeMesh(`ring_roller_${i + 1}`, rollerGeo, matRubber);
    roller.position.set(rx, L.rRodOuter + L.rRoller * 0.55, rz);
    slideOffset.add(roller);

    const clasp = makeMesh(`ring_clasp_${i + 1}`, claspGeo, matMetal);
    clasp.position.set(rx, -L.rRing - 0.010, rz);
    slideOffset.add(clasp);

    if (L.hasCurtain) {
      const grommet = makeMesh(`curtain_grommet_${i + 1}`, grommetGeo, matHardware);
      grommet.position.set(rx, -L.rRing - 0.036, rz);
      grommet.rotation.y = yaw;
      slideOffset.add(grommet);
    }
  }
  ringGeo.dispose(); rollerGeo.dispose(); claspGeo.dispose(); grommetGeo.dispose();

  if (L.hasCurtain) {
    const curtainW = Math.max(0.28, (L.xLead - L.xAnchor) + 0.08);
    const xMid = (L.xAnchor + L.xLead) * 0.5;
    const zMid = evalRodZ(xMid);
    const midYaw = -Math.atan(evalRodSlope(xMid));
    const wrapCurvX = L.isCurved ? (2.15 * L.bowZ) / (L.halfW * L.halfW) : 0.0;
    const pleatAmp = 0.022 + 0.022 * openAmount;
    const pleatCount = L.ringCount - 1;
    const curtainTopY = -L.rRing - 0.016;

    const bodyGeo = makeSubdividedSheet(curtainW, L.curtainH, 0.008, {
      segX: lodSeg(36, 20), segY: lodSeg(10, 6),
      topWidthRatio: 1.0, bottomWidthRatio: 1.02,
      wrapCurvX, pleatAmp, pleatCount, centered: false
    });
    const curtainBody = markNamedPart(makeMesh('shower_curtain_body', bodyGeo, matCurtain));
    curtainBody.position.set(xMid, curtainTopY, zMid);
    curtainBody.rotation.y = midYaw;
    slideOffset.add(curtainBody);
    bodyGeo.dispose();

    const headerGeo = makeSubdividedSheet(curtainW, 0.072, 0.020, {
      segX: lodSeg(32, 18), segY: 2,
      wrapCurvX, pleatAmp, pleatCount, centered: false
    });
    const headerMesh = markNamedPart(makeMesh('curtain_header_band', headerGeo, matCurtain));
    headerMesh.position.set(xMid, curtainTopY + 0.004, zMid);
    headerMesh.rotation.y = midYaw;
    slideOffset.add(headerMesh);
    headerGeo.dispose();

    const stripeGeo = makeSubdividedSheet(curtainW, 0.14, 0.018, {
      segX: lodSeg(32, 18), segY: 2,
      wrapCurvX, pleatAmp, pleatCount, centered: false
    });
    const stripeMesh = makeMesh('curtain_stripe_band', stripeGeo, matCurtainTrim);
    stripeMesh.position.set(xMid, curtainTopY - L.curtainH * 0.18, zMid);
    stripeMesh.rotation.y = midYaw;
    slideOffset.add(stripeMesh);
    stripeGeo.dispose();

    const hemGeo = makeSubdividedSheet(curtainW * 1.02, 0.068, 0.020, {
      segX: lodSeg(32, 18), segY: 2,
      wrapCurvX, pleatAmp, pleatCount, centered: false
    });
    const hemMesh = makeMesh('curtain_bottom_hem', hemGeo, matCurtainTrim);
    hemMesh.position.set(xMid, curtainTopY - L.curtainH + 0.068, zMid);
    hemMesh.rotation.y = midYaw;
    slideOffset.add(hemMesh);
    hemGeo.dispose();
  }

  addSocket('rod_center', animGroup, [0, L.rodY, evalRodZ(0)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('hook_l', animGroup, [L.halfW - 0.034, L.rodY - 0.078, 0.032], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hook_r', animGroup, [-(L.halfW - 0.034), L.rodY - 0.078, 0.032], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shower_rod',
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