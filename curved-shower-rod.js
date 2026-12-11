// Asset: curved_shower_rod | Pack: interior | OpenPoly3D V1.0 Recipe
// Curved telescoping shower rod with wall-mount swivel rosettes, roller rings, pleated spa curtain, and swivel towel hook.

export const meta = {
  id: 'curved_shower_rod',
  name: 'Curved Shower Rod',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_fixture', 'sliding_curtain', 'towel_hook', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'curtain', 'rod', 'interior', 'fixture', 'spa'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount_l: 'Left alcove wall flange anchor facing outward toward -X',
    wall_mount_r: 'Right alcove wall flange anchor facing outward toward +X',
    slot_1: 'Swivel towel/robe hook tip on the right wall bracket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_nickel',
      options: ['brushed_nickel', 'matte_black', 'warm_brass']
    },
    rodSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    curveBow: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.14,
      max: 0.36,
      step: 0.02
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Nickel Spa Rod',
      values: { colorway: 'brushed_nickel', rodSpan: 1.52, curveBow: 0.26, hasCurtain: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matte Black Rod Only',
      values: { colorway: 'matte_black', rodSpan: 1.15, curveBow: 0.14, hasCurtain: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Wide Alcove',
      values: { colorway: 'warm_brass', rodSpan: 1.80, curveBow: 0.36, hasCurtain: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Ambient Spa Glow',
      values: { colorway: 'matte_black', rodSpan: 1.52, curveBow: 0.28, hasCurtain: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deep-Arch Brass Bare Fixture',
      values: { colorway: 'warm_brass', rodSpan: 1.40, curveBow: 0.34, hasCurtain: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_freestanding_bathtub',
    'floating_bathroom_vanity',
    'heated_towel_warmer_rack',
    'rainfall_showerhead_column'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_nickel', 'matte_black', 'warm_brass'], 'brushed_nickel');
  const rodSpan = clamp(options.rodSpan, 1.15, 1.85, 1.52);
  const curveBow = clamp(options.curveBow, 0.14, 0.36, 0.26);
  const hasCurtain = options.hasCurtain !== undefined ? Boolean(options.hasCurtain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, rodSpan, curveBow, hasCurtain, openAmount, nightMode, scale: scaleVal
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
    brushed_nickel: {
      rod: '#C2CBD4',
      hardware: '#DCE3EA',
      gasket: '#383E47',
      curtain: '#F4EFE6',
      trim: '#5B8291',
      wood: '#9C6B3F',
      glow: '#00E5FF'
    },
    matte_black: {
      rod: '#2D323A',
      hardware: '#4D5562',
      gasket: '#1F2329',
      curtain: '#EAE4DA',
      trim: '#3B424D',
      wood: '#7A502D',
      glow: '#FF9E2C'
    },
    warm_brass: {
      rod: '#D4A24C',
      hardware: '#E8C478',
      gasket: '#463A2E',
      curtain: '#FFF6E5',
      trim: '#3B6E5C',
      wood: '#6E4726',
      glow: '#FFCA6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_nickel;

  const S = scaleVal;
  const span = rodSpan * S;
  const halfSpan = span * 0.5;
  const bow = curveBow * S;
  const rodY = (hasCurtain ? 1.84 : 0.12) * S;
  const rRod = 0.017 * S;
  const rSleeve = 0.022 * S;
  const rFlange = 0.056 * S;
  const flangeThick = 0.024 * S;
  const yokeInset = 0.046 * S;
  const curtainH = 1.76 * S;
  const rRing = 0.028 * S;
  const rBead = 0.0065 * S;
  const rGrommet = 0.017 * S;
  const rBolt = 0.006 * S;
  const ringCount = 8;
  const curtainStartX = -halfSpan + yokeInset + 0.055 * S;
  const curtainEndClosedX = halfSpan - yokeInset - 0.055 * S;
  const fullCurtainSpan = curtainEndClosedX - curtainStartX;
  const slideStroke = fullCurtainSpan * 0.56;
  const activeCurtainEndX = curtainEndClosedX - openAmount * slideStroke;
  const activeCurtainSpan = activeCurtainEndX - curtainStartX;

  const L = strictLayout({
    S, span, halfSpan, bow, rodY, rRod, rSleeve, rFlange, flangeThick,
    yokeInset, curtainH, rRing, rBead, rGrommet, rBolt, ringCount,
    curtainStartX, curtainEndClosedX, fullCurtainSpan, slideStroke,
    activeCurtainEndX, activeCurtainSpan
  });

  const evalArcZ = (x) => {
    const nx = x / L.halfSpan;
    return L.bow * Math.max(0, 1 - nx * nx);
  };
  const evalArcYaw = (x) => {
    const dzdx = (-2 * L.bow * x) / (L.halfSpan * L.halfSpan);
    return Math.atan(-dzdx);
  };

  const rodRough = colorway === 'matte_black' ? 0.34 : 0.24;
  const rodMetal = colorway === 'matte_black' ? 0.48 : 0.56;
  const matRod = makeMat('mat_rod_metal', 'metal_hardware', {
    color: pal.rod,
    roughness: rodRough,
    metalness: rodMetal,
    hdrMetalness: colorway === 'matte_black' ? 0.72 : 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_rod_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGasket = makeMat('mat_rod_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCurtain = makeMat('mat_curtain_fabric', 'cloth_accent', {
    color: pal.curtain,
    roughness: 0.84,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matCurtainTrim = makeMat('mat_curtain_trim', 'primary_surface', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_rod_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_rod_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_nickel;
    const isMatte = applied.colorway === 'matte_black';
    if (matByName.mat_rod_metal) {
      matByName.mat_rod_metal.color.set(p.rod);
      setBasePbr(matByName.mat_rod_metal, {
        roughness: isMatte ? 0.34 : 0.24,
        metalness: isMatte ? 0.48 : 0.56,
        hdrMetalness: isMatte ? 0.72 : 0.90
      });
    }
    if (matByName.mat_rod_hardware) matByName.mat_rod_hardware.color.set(p.hardware);
    if (matByName.mat_rod_gasket) matByName.mat_rod_gasket.color.set(p.gasket);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.curtain);
    if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(p.trim);
    if (matByName.mat_rod_wood) matByName.mat_rod_wood.color.set(p.wood);
    if (matByName.mat_rod_glow) {
      matByName.mat_rod_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_rod_glow, p.glow, 0.14);
      setNightEmissive(matByName.mat_rod_glow, p.glow, 1.45);
    }
  });

  const rodColliders = [];

  // 1. Main curved shower rod & telescoping center sleeve
  const arcPts = [];
  const arcSamples = 24;
  for (let i = 0; i <= arcSamples; i++) {
    const t = i / arcSamples;
    const x = -L.halfSpan + L.yokeInset + t * (L.span - L.yokeInset * 2);
    arcPts.push([x, L.rodY, evalArcZ(x)]);
  }
  const rodGeo = makeTaperedTube(arcPts, L.rRod, 28, 12, { capEnds: true });
  const rodMesh = markNamedPart(makeMesh('rod_main_arc', rodGeo, matRod));
  animGroup.add(rodMesh);
  rodColliders.push(rodMesh);
  rodGeo.dispose();

  const sleevePts = [];
  const sleeveSamples = 12;
  for (let i = 0; i <= sleeveSamples; i++) {
    const t = 0.30 + (i / sleeveSamples) * 0.40;
    const x = -L.halfSpan + L.yokeInset + t * (L.span - L.yokeInset * 2);
    sleevePts.push([x, L.rodY, evalArcZ(x)]);
  }
  const sleeveGeo = makeTaperedTube(sleevePts, L.rSleeve, 16, 12, { capEnds: true });
  const sleeveMesh = markNamedPart(makeMesh('rod_center_sleeve', sleeveGeo, matHardware));
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rSleeve * 1.18, -0.018 * S],
    [L.rSleeve * 1.24, -0.008 * S],
    [L.rSleeve * 1.24, 0.008 * S],
    [L.rSleeve * 1.18, 0.018 * S],
    [0, 0.018 * S]
  ], 14));
  for (const [tag, tCol] of [['l', 0.30], ['r', 0.70]]) {
    const cx = -L.halfSpan + L.yokeInset + tCol * (L.span - L.yokeInset * 2);
    const cz = evalArcZ(cx);
    const collar = markNamedPart(makeMesh(`rod_collar_${tag}`, collarGeo, matRod));
    collar.position.set(cx, L.rodY, cz);
    collar.rotation.set(0, evalArcYaw(cx), -Math.PI * 0.5);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 2. Left & right wall-mount rosette flanges, silicone gaskets, LED rings, swivel clevises & bolts
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.008 * S],
    [L.rFlange * 0.88, 0.016 * S],
    [L.rFlange * 0.58, L.flangeThick],
    [0, L.flangeThick]
  ], 16));
  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 1.05, 0],
    [L.rFlange * 1.05, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  const ledRingGeo = new THREE.TorusGeometry(L.rFlange * 0.72, 0.0038 * S, 8, 18);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.044 * S, 0.008 * S, 2, 2.5));
  const pinGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.0085 * S, -0.024 * S],
    [0.0085 * S, 0.024 * S],
    [0.0115 * S, 0.027 * S],
    [0, 0.029 * S]
  ], 10);
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 6, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const wallX = sgn * L.halfSpan;
    const rotZ = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const gasket = markNamedPart(makeMesh(`flange_gasket_${tag}`, gasketGeo, matGasket));
    gasket.position.set(wallX, L.rodY, 0);
    gasket.rotation.z = rotZ;
    animGroup.add(gasket);

    const flange = markNamedPart(makeMesh(`flange_base_${tag}`, flangeGeo, matRod));
    flange.position.set(wallX - sgn * 0.005 * S, L.rodY, 0);
    flange.rotation.z = rotZ;
    animGroup.add(flange);
    rodColliders.push(flange);

    const ledRing = makeMesh(`flange_led_${tag}`, ledRingGeo, matGlow, false);
    ledRing.position.set(wallX - sgn * (L.flangeThick - 0.004 * S), L.rodY, 0);
    ledRing.rotation.y = Math.PI * 0.5;
    animGroup.add(ledRing);

    const yokeX = wallX - sgn * (L.flangeThick + 0.012 * S);
    const yoke = markNamedPart(makeMesh(`clevis_yoke_${tag}`, yokeGeo, matHardware));
    yoke.position.set(yokeX, L.rodY, 0.006 * S);
    animGroup.add(yoke);

    const pin = makeMesh(`clevis_pin_${tag}`, pinGeo, matRod);
    pin.position.set(yokeX - sgn * 0.006 * S, L.rodY, 0.014 * S);
    animGroup.add(pin);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matHardware);
      bolt.position.set(
        wallX - sgn * 0.017 * S,
        L.rodY + Math.sin(ang) * L.rFlange * 0.80,
        Math.cos(ang) * L.rFlange * 0.80
      );
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose(); gasketGeo.dispose(); ledRingGeo.dispose();
  yokeGeo.dispose(); pinGeo.dispose(); boltGeo.dispose();

  // 3. Articulated swivel towel/robe hook on the right wall flange
  const hookPivot = markNamedPart(mountPivotAtLocal('hook_r_pivot', animGroup, [L.halfSpan - L.flangeThick - 0.010 * S, L.rodY - 0.030 * S, 0.018 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-60, 60] }
  }));
  const hookOffset = makeOffsetGroup(hookPivot, 'hook_r_offset', { rot: [0, -0.22, 0] });
  const hookArmGeo = makeTaperedTube([
    [0, 0.012 * S, 0],
    [0, -0.022 * S, 0.016 * S],
    [0, -0.048 * S, 0.042 * S],
    [0, -0.036 * S, 0.064 * S]
  ], [0.0065 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 12, 8, { capEnds: true });
  const hookArm = markNamedPart(makeMesh('swivel_hook_r_arm', hookArmGeo, matHardware));
  const hookTipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const hookTip = makeMesh('swivel_hook_r_tip', hookTipGeo, matWood);
  hookTip.position.set(0, -0.034 * S, 0.066 * S);
  hookOffset.add(hookArm, hookTip);
  hookArmGeo.dispose(); hookTipGeo.dispose();

  // 4. Double-glide roller rings seated along the curved rod
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 14);
  const beadGeo = new THREE.SphereGeometry(L.rBead, 6, 6);
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0048 * S, 6, 12);

  for (let i = 0; i < L.ringCount; i++) {
    const frac = L.ringCount > 1 ? i / (L.ringCount - 1) : 0.5;
    const rx = hasCurtain
      ? L.curtainStartX + frac * L.activeCurtainSpan
      : -L.halfSpan * 0.72 + frac * (L.span * 0.72);
    const rz = evalArcZ(rx);
    const ryaw = evalArcYaw(rx);

    const ring = markNamedPart(makeMesh(`curtain_ring_${i + 1}`, ringGeo, matHardware));
    ring.position.set(rx, L.rodY - 0.010 * S, rz);
    ring.rotation.set(0, ryaw + Math.PI * 0.5, 0);
    animGroup.add(ring);

    const bead = makeMesh(`ring_bead_${i + 1}`, beadGeo, matRod);
    bead.position.set(rx, L.rodY + L.rRod + L.rBead * 0.55, rz);
    animGroup.add(bead);

    if (hasCurtain) {
      const grom = makeMesh(`curtain_grommet_${i + 1}`, grommetGeo, matHardware);
      grom.position.set(rx, L.rodY - L.rRing - 0.012 * S, rz);
      grom.rotation.y = ryaw;
      animGroup.add(grom);
    }
  }
  ringGeo.dispose(); beadGeo.dispose(); grommetGeo.dispose();

  // 5. Sculpted curved pleated shower curtain & sliding draw wand (when hasCurtain is true)
  const leadClosedZ = evalArcZ(L.curtainEndClosedX);
  const leadActiveZ = evalArcZ(L.activeCurtainEndX);
  const curtainSlidePivot = markNamedPart(mountPivotAtLocal('curtain_slide_pivot', animGroup, [L.curtainEndClosedX, L.rodY - L.rRing - 0.014 * S, leadClosedZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const curtainSlideOffset = makeOffsetGroup(curtainSlidePivot, 'curtain_slide_offset', {
    pos: [L.activeCurtainEndX - L.curtainEndClosedX, 0, leadActiveZ - leadClosedZ]
  });

  if (hasCurtain) {
    const xMid = (L.curtainStartX + L.activeCurtainEndX) * 0.5;
    const zMid = evalArcZ(xMid);
    const midYaw = evalArcYaw(xMid);
    const arcChordLen = L.activeCurtainSpan / Math.max(0.75, Math.cos(midYaw));
    const wrapCurvX = (2 * L.bow) / (L.halfSpan * L.halfSpan);
    const pleatAmp = (0.018 + openAmount * 0.022) * S;
    const pleatCount = 7;
    const curtainTopY = L.rodY - L.rRing - 0.008 * S;
    const headerH = 0.095 * S;
    const hemH = 0.085 * S;
    const bodyH = L.curtainH - headerH - hemH;

    const headerGeo = makeSubdividedSheet(arcChordLen, headerH, 0.014 * S, {
      segX: 24, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      wrapCurvX, pleatAmp: pleatAmp * 0.8, pleatCount, centered: false
    });
    const headerMesh = markNamedPart(makeMesh('curtain_header_band', headerGeo, matCurtainTrim));
    headerMesh.position.set(xMid, curtainTopY, zMid);
    headerMesh.rotation.y = midYaw;
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const bodyGeo = makeSubdividedSheet(arcChordLen, bodyH + 0.012 * S, 0.010 * S, {
      segX: 28, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 1.03,
      wrapCurvX, pleatAmp, pleatCount, centered: false
    });
    const bodyMesh = markNamedPart(makeMesh('curtain_body', bodyGeo, matCurtain));
    bodyMesh.position.set(xMid, curtainTopY - headerH + 0.006 * S, zMid);
    bodyMesh.rotation.y = midYaw;
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const hemGeo = makeSubdividedSheet(arcChordLen * 1.03, hemH, 0.014 * S, {
      segX: 24, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      wrapCurvX, pleatAmp: pleatAmp * 1.05, pleatCount, centered: false
    });
    const hemMesh = markNamedPart(makeMesh('curtain_hem_band', hemGeo, matCurtainTrim));
    hemMesh.position.set(xMid, curtainTopY - headerH - bodyH + 0.004 * S, zMid);
    hemMesh.rotation.y = midYaw;
    animGroup.add(hemMesh);
    hemGeo.dispose();

    // Sculpted curtain pull-wand mounted on curtain_slide_offset
    const wandLen = 0.56 * S;
    makeStrutBetween('curtain_pull_wand', [0, 0.008 * S, 0.012 * S], [0, -wandLen, 0.022 * S], 0.0055 * S, matHardware, {
      parent: curtainSlideOffset, embed: 0.006 * S
    });
    const gripGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.011 * S, -0.048 * S],
      [0.013 * S, -0.018 * S],
      [0.009 * S, 0.010 * S],
      [0, 0.014 * S]
    ], 10);
    const gripMesh = markNamedPart(makeMesh('curtain_pull_grip', gripGeo, matWood));
    gripMesh.position.set(0, -wandLen, 0.022 * S);
    curtainSlideOffset.add(gripMesh);
    gripGeo.dispose();

    addAutoCollider([headerMesh, bodyMesh, hemMesh], {
      name: 'col_curtain_drape',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    // Minimal glider stopper on curtain_slide_offset when bare rod is displayed
    const stopGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const stopMesh = makeMesh('rod_glider_stop', stopGeo, matHardware);
    stopMesh.position.set(0, 0.018 * S, 0);
    curtainSlideOffset.add(stopMesh);
    stopGeo.dispose();
  }

  // 6. Standard Sockets & Primary Collider
  addSocket('wall_mount_l', animGroup, [-L.halfSpan, L.rodY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('wall_mount_r', animGroup, [L.halfSpan, L.rodY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', hookOffset, [0, -0.034 * S, 0.066 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(rodColliders, {
    name: 'col_rod_arch',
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