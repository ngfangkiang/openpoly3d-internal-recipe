// Asset: metal_gas_cylinder_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Pressurized industrial metal gas cylinder with lathe-sculpted dome vessel, welded safety collar,
// rotary brass valve handwheel, optional side pressure regulator + dial gauge + coiled rubber hose.

export const meta = {
  id: 'metal_gas_cylinder_tank',
  name: 'Metal Gas Cylinder Tank',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'valve_rotatable', 'customizable_colorway'],
  sceneTags: ['industrial', 'gas', 'cylinder', 'tank', 'hazard', 'pressurized', 'metal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Brass valve outlet nozzle for gas hoses, manifolds, or leak VFX',
    top_stack: 'Top center above valve handwheel for status markers or warning beacons',
    slot_1: 'Rear wall-chain anchor bracket for safety straps or rack mounts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'industrial_teal', 'welding_yellow', 'steel_raw']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.78,
      max: 1.55,
      step: 0.05
    },
    hasRegulatorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Red LPG Cylinder',
      values: {
        colorway: 'hazard_red',
        accentColor: '',
        tankHeight: 1.18,
        hasRegulatorKit: true,
        hasSafetyCollar: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Utility Tank',
      values: {
        colorway: 'welding_yellow',
        accentColor: '',
        tankHeight: 0.78,
        hasRegulatorKit: false,
        hasSafetyCollar: true,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Tall Industrial Oxygen Tank',
      values: {
        colorway: 'industrial_teal',
        accentColor: '',
        tankHeight: 1.50,
        hasRegulatorKit: true,
        hasSafetyCollar: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Telemetry Cylinder',
      values: {
        colorway: 'industrial_teal',
        accentColor: '#00E5FF',
        tankHeight: 1.24,
        hasRegulatorKit: true,
        hasSafetyCollar: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Raw Steel Reserve Tank',
      values: {
        colorway: 'steel_raw',
        accentColor: '#FF9E2C',
        tankHeight: 1.05,
        hasRegulatorKit: false,
        hasSafetyCollar: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'welding_torch_cart',
    'industrial_hazard_barrel',
    'wall_mounted_pressure_manifold',
    'fire_extinguisher_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'industrial_teal', 'welding_yellow', 'steel_raw'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.78, 1.55, 1.18);
  const hasRegulatorKit = options.hasRegulatorKit !== undefined ? Boolean(options.hasRegulatorKit) : true;
  const hasSafetyCollar = options.hasSafetyCollar !== undefined ? Boolean(options.hasSafetyCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasRegulatorKit, hasSafetyCollar, nightMode, scale: scaleVal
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
    hazard_red:      { paint: '#C93B4B', stripe: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', led: '#FF9E2C' },
    industrial_teal: { paint: '#2A7B7B', stripe: '#EEF5FB', iron: '#434C58', brass: '#D4A24C', rubber: '#2A2F36', led: '#00E5FF' },
    welding_yellow:  { paint: '#DF9F24', stripe: '#2E333B', iron: '#363C45', brass: '#C8923C', rubber: '#262B32', led: '#FF3B6B' },
    steel_raw:       { paint: '#9AA6B4', stripe: '#C93B4B', iron: '#3A414A', brass: '#CE9B46', rubber: '#2C313A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = tankHeight * S;
  const rBody = 0.215 * S;
  const rFoot = rBody * 0.94;
  const footH = 0.056 * S;
  const domeH = 0.165 * S;
  const valveStackH = 0.175 * S;
  const barrelBotY = footH + 0.025 * S;
  const shoulderStartY = Math.max(barrelBotY + 0.26 * S, totalH - domeH - valveStackH);
  const shoulderTopY = shoulderStartY + domeH;
  const rNeck = 0.044 * S;
  const neckTopY = shoulderTopY + 0.042 * S;
  const valveBodyY = neckTopY + 0.046 * S;
  const valveWheelY = valveBodyY + 0.072 * S;
  const rWheel = 0.088 * S;
  const collarTopY = shoulderTopY + 0.145 * S;
  const rCollar = rBody * 0.72;
  const stripeCenterY = barrelBotY + (shoulderStartY - barrelBotY) * 0.74;
  const stripeH = 0.095 * S;
  const bracketY = barrelBotY + (shoulderStartY - barrelBotY) * 0.56;
  const regX = 0.135 * S;
  const regY = valveBodyY;
  const rGauge = 0.046 * S;
  const rHose = 0.015 * S;

  const L = strictLayout({
    S, totalH, rBody, rFoot, footH, domeH, valveStackH,
    barrelBotY, shoulderStartY, shoulderTopY, rNeck, neckTopY,
    valveBodyY, valveWheelY, rWheel, collarTopY, rCollar,
    stripeCenterY, stripeH, bracketY, regX, regY, rGauge, rHose,
    hasRegulatorKit: hasRegulatorKit ? 1 : 0,
    hasSafetyCollar: hasSafetyCollar ? 1 : 0
  });

  const smoothN = roleProfile.smoothness || 2.55;
  const matPaint = makeMat('mat_tank_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48,
    clearcoat: 0.25, clearcoatRoughness: 0.35, weathering: 'subtle', microKind: 'metal'
  });
  const matStripe = makeMat('mat_tank_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.54, metalness: 0.08, weathering: 'subtle'
  });
  const matIron = makeMat('mat_tank_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle', microKind: 'metal'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tank_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tank_paint) matByName.mat_tank_paint.color.set(p.paint);
    if (matByName.mat_tank_stripe) matByName.mat_tank_stripe.color.set(p.stripe);
    if (matByName.mat_tank_iron) matByName.mat_tank_iron.color.set(p.iron);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_led) {
      matByName.mat_tank_led.color.set(gHex);
      setDayEmissive(matByName.mat_tank_led, gHex, 0.18);
      setNightEmissive(matByName.mat_tank_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 18);

  const footProfile = [
    [0, 0.002 * S],
    [L.rFoot * 0.84, 0.002 * S],
    [L.rFoot * 0.86, 0.016 * S],
    [L.rFoot * 0.96, 0.016 * S],
    [L.rFoot, 0.004 * S],
    [L.rFoot + 0.008 * S, 0.012 * S],
    [L.rFoot + 0.006 * S, L.footH * 0.72],
    [L.rBody * 0.96, L.footH + 0.022 * S],
    [L.rBody * 0.84, L.footH + 0.030 * S],
    [0, L.footH + 0.030 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, radialSeg, null, 38);
  const footMesh = markNamedPart(makeMesh('tank_foot_ring', footGeo, matIron));
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.044 * S, 0.007 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`tank_foot_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(Math.cos(ang) * (L.rFoot - 0.004 * S), 0.011 * S, Math.sin(ang) * (L.rFoot - 0.004 * S));
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);
  }
  padGeo.dispose();

  const weldY = L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.26;
  const vesselProfile = [
    [0, L.footH * 0.52],
    [L.rBody * 0.58, L.footH * 0.58],
    [L.rBody * 0.90, L.footH + 0.008 * S],
    [L.rBody * 0.99, L.barrelBotY],
    [L.rBody, L.barrelBotY + 0.028 * S],
    [L.rBody, weldY - 0.012 * S],
    [L.rBody + 0.005 * S, weldY],
    [L.rBody, weldY + 0.012 * S],
    [L.rBody, L.shoulderStartY - 0.014 * S],
    [L.rBody * 0.985, L.shoulderStartY + L.domeH * 0.14],
    [L.rBody * 0.91, L.shoulderStartY + L.domeH * 0.36],
    [L.rBody * 0.76, L.shoulderStartY + L.domeH * 0.60],
    [L.rBody * 0.52, L.shoulderStartY + L.domeH * 0.82],
    [L.rNeck * 1.48, L.shoulderTopY - 0.006 * S],
    [L.rNeck * 1.18, L.shoulderTopY + 0.006 * S],
    [L.rNeck, L.shoulderTopY + 0.012 * S],
    [L.rNeck, L.neckTopY],
    [0, L.neckTopY]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, radialSeg, null, 46);
  const vesselMesh = markNamedPart(makeMesh('tank_vessel_body', vesselGeo, matPaint));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const stripeProfile = [
    [0, L.stripeCenterY - L.stripeH * 0.5],
    [L.rBody + 0.006 * S, L.stripeCenterY - L.stripeH * 0.5],
    [L.rBody + 0.008 * S, L.stripeCenterY - L.stripeH * 0.42],
    [L.rBody + 0.008 * S, L.stripeCenterY + L.stripeH * 0.42],
    [L.rBody + 0.006 * S, L.stripeCenterY + L.stripeH * 0.5],
    [0, L.stripeCenterY + L.stripeH * 0.5]
  ];
  const stripeGeo = makeLatheProfile(stripeProfile, radialSeg, null, 35);
  const stripeMesh = markNamedPart(makeMesh('tank_id_band', stripeGeo, matStripe));
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  const ribGeo = new THREE.TorusGeometry(L.rBody + 0.008 * S, 0.011 * S, 8, radialSeg);
  for (const [rIdx, rY] of [[1, L.barrelBotY + 0.055 * S], [2, L.shoulderStartY - 0.032 * S]]) {
    const rib = makeMesh(`tank_reinforce_rib_${rIdx}`, ribGeo, matIron);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, rY, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, L.shoulderTopY - 0.004 * S],
    [L.rNeck * 1.62, L.shoulderTopY - 0.004 * S],
    [L.rNeck * 1.66, L.shoulderTopY + 0.014 * S],
    [L.rNeck * 1.48, L.shoulderTopY + 0.032 * S],
    [0, L.shoulderTopY + 0.032 * S]
  ], 16, null, 35);
  const neckCollar = markNamedPart(makeMesh('tank_neck_collar', neckCollarGeo, matIron));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.42;
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.rotate(Math.PI * 0.25);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(-r * 0.68, -r * 0.68, r * 1.36, r * 1.36);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(-r * 0.62, -r * 0.62, r * 1.24, r * 1.24);
    ctx2d.restore();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.bezierCurveTo(cx + 26, cy - 18, cx + 22, cy + 12, cx, cy + 18);
    ctx2d.bezierCurveTo(cx - 22, cy + 12, cx - 26, cy - 18, cx, cy - 52);
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 26);
    ctx2d.bezierCurveTo(cx + 12, cy - 6, cx + 10, cy + 8, cx, cy + 12);
    ctx2d.bezierCurveTo(cx - 10, cy + 8, cx - 12, cy - 6, cx, cy - 26);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('150 BAR', cx, cy + 48, 128);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, alphaTest: 0.1 });

  mountSurfaceDecal('tank_hazard_placard', vesselMesh, matHazardDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_tank_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GAS-CYL V1', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TARE 24.5 KG', w * 0.5, 78, w - 32);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('TESTED 2026', w * 0.5, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('tank_rear_spec_plate', vesselMesh, matSpecDecal, [0.20 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, smoothN));
  const rearBracket = markNamedPart(makeMesh('tank_rear_chain_bracket', rearBracketGeo, matIron));
  rearBracket.position.set(0, L.bracketY, -(L.rBody + 0.008 * S));
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const rearLoop = makeMesh('tank_rear_chain_loop', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14), matIron);
  rearLoop.position.set(0, L.bracketY, -(L.rBody + 0.028 * S));
  animGroup.add(rearLoop);

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`tank_bracket_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * 0.036 * S, L.bracketY, -(L.rBody + 0.028 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  if (hasSafetyCollar) {
    const arcPts = [];
    const arcSteps = 14;
    const startAng = Math.PI * 0.24;
    const endAng = Math.PI * 1.76;
    for (let i = 0; i <= arcSteps; i++) {
      const a = startAng + (endAng - startAng) * (i / arcSteps);
      arcPts.push([Math.sin(a) * L.rCollar, L.collarTopY, Math.cos(a) * L.rCollar]);
    }
    const collarRimGeo = makeTaperedTube(arcPts, 0.017 * S, 20, 10, { profile: 'round', capEnds: true });
    const collarRim = markNamedPart(makeMesh('tank_safety_collar_rim', collarRimGeo, matIron));
    animGroup.add(collarRim);
    collarRimGeo.dispose();

    const lowerArcPts = arcPts.map(([px, , pz]) => [px * 1.03, L.collarTopY - 0.068 * S, pz * 1.03]);
    const collarLowerGeo = makeTaperedTube(lowerArcPts, 0.012 * S, 18, 8, { profile: 'strap', capEnds: true });
    const collarLower = makeMesh('tank_safety_collar_band', collarLowerGeo, matIron);
    animGroup.add(collarLower);
    collarLowerGeo.dispose();

    const strutAngles = [Math.PI * 0.30, Math.PI * 0.72, Math.PI * 1.28, Math.PI * 1.70];
    for (const [sIdx, ang] of strutAngles.entries()) {
      const topPt = [Math.sin(ang) * L.rCollar, L.collarTopY, Math.cos(ang) * L.rCollar];
      const botPt = [Math.sin(ang) * (L.rBody * 0.74), L.shoulderStartY + L.domeH * 0.56, Math.cos(ang) * (L.rBody * 0.74)];
      makeStrutBetween(`tank_collar_strut_${sIdx + 1}`, botPt, topPt, 0.014 * S, matIron, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
      });
    }

    const gripGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.088 * S, 0.009 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const grip = makeMesh(`tank_collar_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
      grip.position.set(sx * L.rCollar, L.collarTopY, -0.01 * S);
      animGroup.add(grip);
    }
    gripGeo.dispose();
  }

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexPts.push([Math.cos(a) * (L.rNeck * 0.96), Math.sin(a) * (L.rNeck * 0.96)]);
  }
  const valveHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.068 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const valveHex = markNamedPart(makeMesh('tank_valve_manifold', valveHexGeo, matBrass));
  valveHex.position.set(0, L.valveBodyY, 0);
  animGroup.add(valveHex);
  valveHexGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, L.valveBodyY + 0.024 * S],
    [0.022 * S, L.valveBodyY + 0.024 * S],
    [0.024 * S, L.valveBodyY + 0.044 * S],
    [0.016 * S, L.valveBodyY + 0.050 * S],
    [0.016 * S, L.valveWheelY + 0.014 * S],
    [0, L.valveWheelY + 0.014 * S]
  ], 14, null, 35);
  const valveStem = makeMesh('tank_valve_stem', stemGeo, matBrass);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.036 * S],
    [0.026 * S, 0.038 * S],
    [0.026 * S, 0.054 * S],
    [0.018 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 14, null, 35);
  const outletNozzle = markNamedPart(makeMesh('tank_valve_outlet', nozzleGeo, matBrass));
  outletNozzle.rotation.z = -Math.PI * 0.5;
  outletNozzle.position.set(0.022 * S, L.valveBodyY, 0);
  animGroup.add(outletNozzle);

  const reliefPlug = makeMesh('tank_relief_plug', nozzleGeo, matBrass);
  reliefPlug.rotation.z = Math.PI * 0.5;
  reliefPlug.scale.set(0.75, 0.65, 0.75);
  reliefPlug.position.set(-0.020 * S, L.valveBodyY, 0);
  animGroup.add(reliefPlug);
  nozzleGeo.dispose();

  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveWheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.014 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matIron));
  wheelRim.rotation.x = Math.PI * 0.5;
  valveWheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.026 * S, -0.012 * S],
    [0.026 * S, 0.016 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12, null, 35);
  const wheelHub = makeMesh('valve_handwheel_hub', hubGeo, matBrass);
  valveWheelPivot.add(wheelHub);
  hubGeo.dispose();

  const nubGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    makeStrutBetween(`valve_spoke_${i + 1}`, [0, 0, 0], [Math.cos(a) * L.rWheel, 0, Math.sin(a) * L.rWheel], 0.009 * S, matIron, {
      embed: 0.008 * S, radialSeg: 8, parent: valveWheelPivot
    });
    const nub = makeMesh(`valve_grip_nub_${i + 1}`, nubGeo, matIron);
    nub.position.set(Math.cos(a) * (L.rWheel + 0.008 * S), 0, Math.sin(a) * (L.rWheel + 0.008 * S));
    valveWheelPivot.add(nub);
  }
  nubGeo.dispose();

  const ledCapGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);
  const ledCap = makeMesh('valve_status_led', ledCapGeo, matLed, false);
  ledCap.rotation.x = Math.PI * 0.5;
  ledCap.position.set(0, 0.020 * S, 0);
  valveWheelPivot.add(ledCap);
  ledCapGeo.dispose();

  if (hasRegulatorKit) {
    makeStrutBetween('reg_coupler_pipe', [0.045 * S, L.regY, 0], [L.regX, L.regY, 0], 0.014 * S, matBrass, {
      embed: 0.014 * S, radialSeg: 10, parent: animGroup
    });

    const regBodyGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.042 * S, -0.032 * S],
      [0.046 * S, -0.018 * S],
      [0.046 * S, 0.022 * S],
      [0.036 * S, 0.036 * S],
      [0.018 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 16, null, 38);
    const regBody = markNamedPart(makeMesh('reg_brass_housing', regBodyGeo, matBrass));
    regBody.rotation.z = -Math.PI * 0.5;
    regBody.position.set(L.regX, L.regY, 0);
    animGroup.add(regBody);
    regBodyGeo.dispose();

    const tBarGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.4);
    const tBar = makeMesh('reg_adjust_handle', tBarGeo, matIron);
    tBar.position.set(L.regX + 0.052 * S, L.regY, 0);
    animGroup.add(tBar);
    tBarGeo.dispose();

    const gaugeY = L.regY + 0.088 * S;
    makeStrutBetween('reg_gauge_stem', [L.regX, L.regY + 0.028 * S, 0], [L.regX, gaugeY - L.rGauge * 0.72, 0], 0.010 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const gaugeBezelGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rGauge, -0.022 * S],
      [L.rGauge + 0.004 * S, -0.014 * S],
      [L.rGauge + 0.004 * S, 0.018 * S],
      [L.rGauge * 0.94, 0.022 * S],
      [0, 0.022 * S]
    ], 20, null, 38);
    const gaugeBezel = markNamedPart(makeMesh('reg_pressure_gauge', gaugeBezelGeo, matIron));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(L.regX, gaugeY, 0);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_reg_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.80, -Math.PI * 0.18, Math.PI * 0.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#262B33';
      ctx2d.lineWidth = 5;
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E2229';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.48, 84);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.35) * r * 0.72, cy + Math.sin(-Math.PI * 0.35) * r * 0.72);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E2229';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    mountSurfaceDecal('reg_gauge_dial_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.006 * S, 18);
    const lensMesh = makeMesh('reg_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(L.regX, gaugeY, 0.028 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const gaugeGlowGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.004 * S, 8, 20);
    const gaugeGlow = makeMesh('reg_gauge_glow_ring', gaugeGlowGeo, matLed, false);
    gaugeGlow.position.set(L.regX, gaugeY, 0.023 * S);
    animGroup.add(gaugeGlow);
    gaugeGlowGeo.dispose();

    const hookY = L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.62;
    const hookPts = [
      [L.rBody - 0.012 * S, hookY + 0.018 * S, 0],
      [L.rBody + 0.042 * S, hookY + 0.016 * S, 0],
      [L.rBody + 0.048 * S, hookY - 0.014 * S, 0],
      [L.rBody + 0.032 * S, hookY - 0.026 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 8, { profile: 'round', capEnds: true });
    const hoseHook = makeMesh('tank_hose_hook', hookGeo, matIron);
    animGroup.add(hoseHook);
    hookGeo.dispose();

    const hoseClearX = L.rBody + 0.038 * S;
    const hosePts = [
      [L.regX, L.regY - 0.028 * S, 0],
      [L.regX + 0.035 * S, L.regY - 0.11 * S, 0.02 * S],
      [hoseClearX + 0.018 * S, L.shoulderStartY + 0.01 * S, 0.035 * S],
      [hoseClearX + 0.006 * S, hookY + 0.004 * S, 0.012 * S],
      [hoseClearX + 0.022 * S, L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.24, -0.025 * S],
      [hoseClearX - 0.004 * S, L.barrelBotY + 0.08 * S, 0.055 * S],
      [hoseClearX + 0.012 * S, hookY - 0.012 * S, 0.068 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 28, 10, { profile: 'round', capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('reg_armored_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const endPt = hosePts[hosePts.length - 1];
    const nozzleTipGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.019 * S, -0.012 * S],
      [0.021 * S, 0.018 * S],
      [0.014 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 12, null, 35);
    const hoseNozzle = makeMesh('reg_hose_nozzle', nozzleTipGeo, matBrass);
    hoseNozzle.position.set(endPt[0], endPt[1], endPt[2]);
    animGroup.add(hoseNozzle);
    nozzleTipGeo.dispose();

    addAutoCollider([regBody, gaugeBezel, hoseMesh], {
      name: 'col_regulator_kit',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

  addSocket('port_a', animGroup, [hasRegulatorKit ? L.regX + 0.048 * S : 0.082 * S, L.valveBodyY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, L.valveWheelY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.bracketY, -(L.rBody + 0.032 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([footMesh, vesselMesh, valveHex, valveWheelPivot], {
    name: 'col_tank_cylinder',
    type: 'capsule',
    axis: 'y',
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