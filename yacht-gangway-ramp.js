// Asset: yacht_gangway_ramp | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'yacht_gangway_ramp',
  name: 'Yacht Gangway Ramp',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'walkable_ramp',
    'hinged_mechanism',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['yacht', 'marina', 'gangway', 'ramp', 'dock', 'harbor', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the teak gangway walkway for boarding props, luggage, or welcome mat placement',
    top_stack: 'Top of the transom mounting pedestal for harbor lantern or mooring accessories',
    slot_1: 'Shore-end boarding entry deck point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mediterranean_teak',
      options: ['mediterranean_teak', 'monaco_carbon', 'classic_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.20
    },
    hasHandrails: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mediterranean Teak Passerelle',
      values: {
        colorway: 'mediterranean_teak',
        accentColor: '',
        rampLength: 2.40,
        hasHandrails: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Boarding Plank',
      values: {
        colorway: 'classic_mahogany',
        accentColor: '',
        rampLength: 1.80,
        hasHandrails: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Superyacht Extended Gangway',
      values: {
        colorway: 'mediterranean_teak',
        accentColor: '',
        rampLength: 3.20,
        hasHandrails: true,
        openAmount: 0.4,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Monaco Night Illuminated',
      values: {
        colorway: 'monaco_carbon',
        accentColor: '#00E5FF',
        rampLength: 2.60,
        hasHandrails: true,
        openAmount: 0.2,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Stowed Carbon Deck Ramp',
      values: {
        colorway: 'monaco_carbon',
        accentColor: '#FF9E2C',
        rampLength: 2.20,
        hasHandrails: false,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'marina_mooring_bollard',
    'yacht_life_ring_stand',
    'harbor_deck_lantern',
    'coiled_nautical_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['mediterranean_teak', 'monaco_carbon', 'classic_mahogany'],
    'mediterranean_teak'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampLength = clamp(options.rampLength, 1.80, 3.20, 2.40);
  const hasHandrails = options.hasHandrails !== undefined ? Boolean(options.hasHandrails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    rampLength,
    hasHandrails,
    openAmount,
    nightMode,
    scale: scaleVal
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
    mediterranean_teak: {
      hull: '#F2F5F8',
      teak: '#A66E3E',
      caulk: '#4A3222',
      steel: '#C8D2DC',
      gunmetal: '#3A434E',
      brass: '#D4A24C',
      rope: '#234778',
      rubber: '#2C313A',
      led: '#FF9E2C'
    },
    monaco_carbon: {
      hull: '#2E3540',
      teak: '#6E747E',
      caulk: '#232830',
      steel: '#C2CCD6',
      gunmetal: '#1F252D',
      brass: '#B8C4D0',
      rope: '#C93B4B',
      rubber: '#1E2229',
      led: '#00E5FF'
    },
    classic_mahogany: {
      hull: '#FFF6E5',
      teak: '#7C3F23',
      caulk: '#381E12',
      steel: '#D4A24C',
      gunmetal: '#3E352E',
      brass: '#E0AE48',
      rope: '#1F5E4A',
      rubber: '#2D2724',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mediterranean_teak;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rampLen = rampLength * S;
  const rampW = 0.86 * S;
  const deckThick = 0.088 * S;
  const strW = 0.082 * S;
  const innerW = rampW - strW * 2 - 0.006 * S;
  const pedW = rampW + 0.16 * S;
  const pedH = 0.50 * S;
  const pedD = 0.42 * S;
  const pedBaseH = 0.056 * S;
  const pedCenterZ = -rampLen * 0.5 - pedD * 0.5 - 0.03 * S;
  const hingeY = 0.175 * S;
  const hingeZ = -rampLen * 0.5;
  const rRoller = 0.064 * S;
  const railH = 0.86 * S;
  const rPost = 0.022 * S;
  const rRail = 0.019 * S;
  const rRope = 0.014 * S;
  const rPin = 0.022 * S;
  const rRivet = 0.011 * S;
  const rBeacon = 0.042 * S;
  const rKnob = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const plankCount = Math.max(7, Math.round(rampLength * 4));
  const stanchionCount = rampLength >= 2.8 ? 4 : 3;

  const L = strictLayout({
    S, rampLen, rampW, deckThick, strW, innerW,
    pedW, pedH, pedD, pedBaseH, pedCenterZ,
    hingeY, hingeZ, rRoller, railH, rPost, rRail, rRope,
    rPin, rRivet, rBeacon, rKnob, smooth, plankCount, stanchionCount,
    hasHandrails: hasHandrails ? 1 : 0
  });

  const matHull = makeMat('mat_gangway_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTeak = makeMat('mat_gangway_teak', 'wood_natural', {
    color: pal.teak, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.42
  });
  const matCaulk = makeMat('mat_gangway_caulk', 'wood_natural', {
    color: pal.caulk, roughness: 0.84, metalness: 0.02
  });
  const matSteel = makeMat('mat_gangway_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGunmetal = makeMat('mat_gangway_gunmetal', 'metal_hardware', {
    color: pal.gunmetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_gangway_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_gangway_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matRubber = makeMat('mat_gangway_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matLed = makeMat('mat_gangway_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mediterranean_teak;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_gangway_hull) matByName.mat_gangway_hull.color.set(p.hull);
    if (matByName.mat_gangway_teak) matByName.mat_gangway_teak.color.set(p.teak);
    if (matByName.mat_gangway_caulk) matByName.mat_gangway_caulk.color.set(p.caulk);
    if (matByName.mat_gangway_steel) matByName.mat_gangway_steel.color.set(p.steel);
    if (matByName.mat_gangway_gunmetal) matByName.mat_gangway_gunmetal.color.set(p.gunmetal);
    if (matByName.mat_gangway_brass) matByName.mat_gangway_brass.color.set(p.brass);
    if (matByName.mat_gangway_rope) matByName.mat_gangway_rope.color.set(p.rope);
    if (matByName.mat_gangway_rubber) matByName.mat_gangway_rubber.color.set(p.rubber);
    if (matByName.mat_gangway_led) {
      matByName.mat_gangway_led.color.set(lHex);
      setDayEmissive(matByName.mat_gangway_led, lHex, 0.16);
      setNightEmissive(matByName.mat_gangway_led, lHex, 1.45);
    }
  });

  // ---- 1. Rear Transom Mounting Pedestal (Grounded at y = 0) ----
  const pedestalGroup = makeGroup('transom_pedestal_group');
  animGroup.add(pedestalGroup);

  const pedBaseGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW + 0.08 * S, L.pedBaseH, L.pedD + 0.08 * S, 0.016 * S, 2, L.smooth)
  );
  const pedBase = markNamedPart(makeMesh('pedestal_baseplate', pedBaseGeo, matGunmetal));
  pedBase.position.set(0, L.pedBaseH * 0.5, L.pedCenterZ);
  pedestalGroup.add(pedBase);
  pedBaseGeo.dispose();

  const pedBodyH = L.pedH - L.pedBaseH;
  const pedBodyGeo = makeRoundedBox(L.pedW, pedBodyH, L.pedD, 0.032 * S, 2, L.smooth, 0.94);
  const pedBody = markNamedPart(makeMesh('pedestal_housing', pedBodyGeo, matHull));
  pedBody.position.set(0, L.pedBaseH + pedBodyH * 0.5 - 0.004 * S, L.pedCenterZ);
  pedestalGroup.add(pedBody);
  pedBodyGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW * 0.96, 0.034 * S, L.pedD * 0.96, 0.014 * S, 2, L.smooth)
  );
  const pedCap = makeMesh('pedestal_top_cap', pedCapGeo, matTeak);
  pedCap.position.set(0, L.pedH + 0.012 * S, L.pedCenterZ);
  pedestalGroup.add(pedCap);
  pedCapGeo.dispose();

  // Rear service hatch panel for back_34 visual detail
  const backHatchGeo = makeRecessedPanel(
    L.pedW * 0.58, pedBodyH * 0.58, 0.036 * S,
    0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }
  );
  const backHatch = makeMesh('pedestal_rear_hatch', backHatchGeo, matSteel);
  backHatch.position.set(0, L.pedBaseH + pedBodyH * 0.52, L.pedCenterZ - L.pedD * 0.5 - 0.004 * S);
  pedestalGroup.add(backHatch);
  backHatchGeo.dispose();

  // Anchor bolts on baseplate corners
  const boltGeo = new THREE.CylinderGeometry(L.rRivet * 1.15, L.rRivet * 1.15, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pedestal_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(
        sx * (L.pedW * 0.5 + 0.012 * S),
        L.pedBaseH + 0.008 * S,
        L.pedCenterZ + sz * (L.pedD * 0.5 + 0.012 * S)
      );
      pedestalGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Twin cast stainless hinge clevises bridging pedestal to hinge pin
  const clevisGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.072 * S, 0.115 * S, 0.105 * S, 0.014 * S, 2, 2.5)
  );
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`hinge_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matSteel);
    clevis.position.set(sx * (L.rampW * 0.5 - L.strW * 0.5), L.hingeY, L.hingeZ - 0.028 * S);
    pedestalGroup.add(clevis);
  }
  clevisGeo.dispose();

  const hingePinGeo = makeLatheProfile(
    [
      [0, -L.rampW * 0.54],
      [L.rPin * 1.25, -L.rampW * 0.54],
      [L.rPin * 1.25, -L.rampW * 0.51],
      [L.rPin, -L.rampW * 0.51],
      [L.rPin, L.rampW * 0.51],
      [L.rPin * 1.25, L.rampW * 0.51],
      [L.rPin * 1.25, L.rampW * 0.54],
      [0, L.rampW * 0.54]
    ],
    lodSeg(14, 10)
  );
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  pedestalGroup.add(hingePin);
  hingePinGeo.dispose();

  // Twin mooring cleats on pedestal top
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const cleatHornGeo = makeTaperedTube(
    [[-0.088 * S, 0.022 * S, 0], [-0.042 * S, 0.036 * S, 0], [0.042 * S, 0.036 * S, 0], [0.088 * S, 0.022 * S, 0]],
    [0.010 * S, 0.018 * S, 0.018 * S, 0.010 * S],
    10, 8
  );
  for (const sx of [-1, 1]) {
    const cx = sx * (L.pedW * 0.34);
    const cz = L.pedCenterZ - L.pedD * 0.14;
    const cleatBase = makeMesh(`mooring_cleat_base_${sx > 0 ? 'l' : 'r'}`, cleatBaseGeo, matSteel);
    cleatBase.position.set(cx, L.pedH + 0.036 * S, cz);
    pedestalGroup.add(cleatBase);

    const cleatHorn = makeMesh(`mooring_cleat_horn_${sx > 0 ? 'l' : 'r'}`, cleatHornGeo, matSteel);
    cleatHorn.position.set(cx, L.pedH + 0.042 * S, cz);
    pedestalGroup.add(cleatHorn);
  }
  cleatBaseGeo.dispose();
  cleatHornGeo.dispose();

  // Hero Asymmetry: Coiled nautical mooring line on left top corner + status beacon on right
  const coilPts = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const ang = t * Math.PI * 5.2;
    const rad = (0.042 + t * 0.068) * S;
    coilPts.push([
      Math.cos(ang) * rad,
      (0.014 + Math.sin(t * Math.PI) * 0.012) * S,
      Math.sin(ang) * rad
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.92, 24, 7);
  const ropeCoil = markNamedPart(makeMesh('pedestal_rope_coil', coilGeo, matRope));
  ropeCoil.position.set(L.pedW * 0.16, L.pedH + 0.028 * S, L.pedCenterZ + L.pedD * 0.16);
  pedestalGroup.add(ropeCoil);
  coilGeo.dispose();

  const beaconBaseGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.08, 0.032 * S], [L.rBeacon * 0.85, 0.040 * S], [0, 0.040 * S]],
    lodSeg(14, 10)
  );
  const beaconBase = makeMesh('status_beacon_collar', beaconBaseGeo, matBrass);
  beaconBase.position.set(-L.pedW * 0.34, L.pedH + 0.026 * S, L.pedCenterZ + L.pedD * 0.22);
  pedestalGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rBeacon * 0.88, 0],
      [L.rBeacon * 0.86, 0.028 * S],
      [L.rBeacon * 0.62, 0.056 * S],
      [0, 0.068 * S]
    ],
    lodSeg(14, 10)
  );
  const beaconDome = markNamedPart(makeMesh('status_beacon_dome', beaconDomeGeo, matLed, false));
  beaconDome.position.set(-L.pedW * 0.34, L.pedH + 0.062 * S, L.pedCenterZ + L.pedD * 0.22);
  pedestalGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Side Hydraulic Control Console + Articulated Control Lever + Circular Pressure Gauge
  const ctrlBoxGeo = makeRecessedPanel(
    0.065 * S, 0.21 * S, 0.19 * S,
    0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+x' }
  );
  const ctrlBox = markNamedPart(makeMesh('hydraulic_control_box', ctrlBoxGeo, matGunmetal));
  ctrlBox.position.set(L.pedW * 0.5 + 0.018 * S, L.pedBaseH + pedBodyH * 0.56, L.pedCenterZ);
  pedestalGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const gaugeMat = makeCanvasDecal('mat_pressure_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2C3440';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2C3440';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.2);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.15 });

  const gaugeBezelGeo = makeLatheProfile(
    [[0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0, 0.014 * S]],
    lodSeg(14, 10)
  );
  const gaugeBezel = makeMesh('hydraulic_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.rotation.z = -Math.PI * 0.5;
  gaugeBezel.position.set(L.pedW * 0.5 + 0.036 * S, L.pedBaseH + pedBodyH * 0.68, L.pedCenterZ - 0.042 * S);
  pedestalGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('hydraulic_gauge_face', gaugeBezel, gaugeMat, [0.062 * S, 0.062 * S], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: pedestalGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.pedW * 0.5 + 0.044 * S, L.pedBaseH + pedBodyH * 0.46, L.pedCenterZ + 0.038 * S],
    {
      role: 'control_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', {
    rot: [(openAmount - 0.5) * 0.52, 0, 0]
  });
  const leverStem = makeStrutBetween(
    'control_lever_stem',
    [0, 0, 0],
    [0.028 * S, 0.125 * S, 0],
    [0.009 * S, 0.008 * S],
    matSteel,
    { embedA: 0.01 * S, embedB: 0.01 * S, radialSeg: 8, parent: leverOffset }
  );
  const leverKnobGeo = new THREE.SphereGeometry(L.rKnob, 10, 8);
  const leverKnob = makeMesh('control_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(0.028 * S, 0.132 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- 2. Hinged Gangway Ramp Assembly (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'ramp_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 0.72, 0, 0]
  });

  // Main longitudinal side stringers
  const stringerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.strW, L.deckThick, L.rampLen, 0.018 * S, 2, L.smooth)
  );
  let leftStringer = null;
  for (const sx of [-1, 1]) {
    const strMesh = markNamedPart(makeMesh(`ramp_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matHull));
    strMesh.position.set(sx * (L.rampW * 0.5 - L.strW * 0.5), 0, L.rampLen * 0.5);
    lidOffset.add(strMesh);
    if (sx > 0) leftStringer = strMesh;
  }
  stringerGeo.dispose();

  // Dark caulk sub-deck tray (strictly below teak planks to eliminate coplanar Z-fighting)
  const subDeckGeo = makeRoundedBox(L.innerW, L.deckThick * 0.62, L.rampLen - 0.04 * S, 0.010 * S, 1, 2.8);
  const subDeck = markNamedPart(makeMesh('ramp_sub_deck', subDeckGeo, matCaulk));
  subDeck.position.set(0, -L.deckThick * 0.08, L.rampLen * 0.5);
  lidOffset.add(subDeck);
  subDeckGeo.dispose();

  // Sculpted transverse teak deck planks + anti-slip brass grip strips
  const usableLen = L.rampLen - 0.14 * S;
  const plankPitch = usableLen / L.plankCount;
  const plankD = plankPitch * 0.84;
  const plankGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.018 * S, plankD, 0.005 * S, 1, 2.6);
  const stripGeo = makeRoundedBox(L.innerW * 0.82, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.8);

  for (let i = 0; i < L.plankCount; i++) {
    const pz = 0.07 * S + (i + 0.5) * plankPitch;
    const plank = makeMesh(`teak_plank_${i + 1}`, plankGeo, matTeak);
    plank.position.set(0, L.deckThick * 0.34, pz);
    lidOffset.add(plank);

    if (i % 2 === 0) {
      const strip = makeMesh(`grip_strip_${i + 1}`, stripGeo, matBrass);
      strip.position.set(0, L.deckThick * 0.34 + 0.011 * S, pz);
      lidOffset.add(strip);
    }
  }
  plankGeo.dispose();
  stripGeo.dispose();

  // Under-deck structural cross-braces (visible when ramp is raised)
  const braceGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.innerW + 0.02 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6)
  );
  for (let b = 0; b < 4; b++) {
    const bz = L.rampLen * (0.18 + b * 0.21);
    const brace = makeMesh(`under_deck_brace_${b + 1}`, braceGeo, matGunmetal);
    brace.position.set(0, -L.deckThick * 0.44, bz);
    lidOffset.add(brace);
  }
  braceGeo.dispose();

  // Shore-end tapered boarding toe-plate (beveled wedge)
  const toeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, L.deckThick * 0.38],
      [0.14 * S, -L.deckThick * 0.22],
      [0.14 * S, -L.deckThick * 0.42],
      [0, -L.deckThick * 0.42]
    ],
    L.rampW * 0.86,
    0.006 * S,
    { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const toePlate = markNamedPart(makeMesh('shore_toe_plate', toeGeo, matSteel));
  toePlate.position.set(0, 0, L.rampLen - 0.01 * S);
  lidOffset.add(toePlate);
  toeGeo.dispose();

  // Twin Shore-End Rubber Dock Rollers (bottom rests at world y = 0 when openAmount = 0)
  const rollerCenterY = -L.hingeY + L.rRoller;
  const rollerZ = L.rampLen - 0.14 * S;
  const rollerGeo = makeLatheProfile(
    [
      [0, -0.048 * S],
      [L.rRoller * 0.84, -0.048 * S],
      [L.rRoller, -0.036 * S],
      [L.rRoller, 0.036 * S],
      [L.rRoller * 0.84, 0.048 * S],
      [0, 0.048 * S]
    ],
    lodSeg(16, 10)
  );
  const hubCapGeo = makeLatheProfile(
    [[0, -0.054 * S], [L.rRoller * 0.42, -0.054 * S], [L.rRoller * 0.42, 0.054 * S], [0, 0.054 * S]],
    lodSeg(12, 8)
  );

  for (const sx of [-1, 1]) {
    const rx = sx * (L.rampW * 0.5 - L.strW * 0.5);
    const roller = markNamedPart(makeMesh(`shore_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matRubber));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(rx, rollerCenterY, rollerZ);
    lidOffset.add(roller);

    const hubCap = makeMesh(`shore_roller_hub_${sx > 0 ? 'l' : 'r'}`, hubCapGeo, matSteel);
    hubCap.rotation.z = Math.PI * 0.5;
    hubCap.position.set(rx, rollerCenterY, rollerZ);
    lidOffset.add(hubCap);

    // Dual fork arms bridging stringer underside down to roller axle
    for (const fx of [-0.056 * S, 0.056 * S]) {
      makeStrutBetween(
        `roller_fork_${sx > 0 ? 'l' : 'r'}_${fx > 0 ? 'a' : 'b'}`,
        [rx + fx * 0.72, -L.deckThick * 0.36, rollerZ - 0.025 * S],
        [rx + fx, rollerCenterY, rollerZ],
        [0.013 * S, 0.011 * S],
        matSteel,
        { embedA: 0.016 * S, embedB: 0.012 * S, radialSeg: 8, parent: lidOffset }
      );
    }
  }
  rollerGeo.dispose();
  hubCapGeo.dispose();

  // Courtesy LED Step Strips recessed along inner stringer walls
  const ledStripGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.4);
  const ledCount = 3;
  for (const sx of [-1, 1]) {
    for (let li = 0; li < ledCount; li++) {
      const lz = L.rampLen * (0.22 + li * 0.28);
      const ledMesh = makeMesh(`courtesy_led_${sx > 0 ? 'l' : 'r'}_${li + 1}`, ledStripGeo, matLed, false);
      ledMesh.position.set(sx * (L.innerW * 0.5 - 0.002 * S), L.deckThick * 0.44, lz);
      lidOffset.add(ledMesh);
    }
  }
  ledStripGeo.dispose();

  // Outer Stringer Nameplate Decal
  const matNameplate = makeCanvasDecal('mat_gangway_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2C44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PASSERELLE · BERTH 01', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.24 });

  if (leftStringer) {
    mountSurfaceDecal('gangway_side_nameplate', leftStringer, matNameplate, [0.46 * S, 0.062 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // ---- 3. Twin Coupled Hydraulic Lift Pistons (`buildTelescopingPiston`) ----
  for (const sx of [-1, 1]) {
    const px = sx * (L.rampW * 0.5 + 0.036 * S);
    const lugPed = makeMesh(
      `piston_ped_lug_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.6)),
      matGunmetal
    );
    lugPed.position.set(px - sx * 0.016 * S, L.pedH * 0.80, L.hingeZ - 0.065 * S);
    pedestalGroup.add(lugPed);

    const lugRamp = makeMesh(
      `piston_ramp_lug_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.6)),
      matGunmetal
    );
    lugRamp.position.set(px - sx * 0.016 * S, 0.010 * S, L.rampLen * 0.30);
    lidOffset.add(lugRamp);

    buildTelescopingPiston(
      `lift_piston_${sx > 0 ? 'l' : 'r'}`,
      animGroup,
      [px, L.pedH * 0.80, L.hingeZ - 0.065 * S],
      lidOffset,
      [px, 0.010 * S, L.rampLen * 0.30],
      [0.022 * S, 0.013 * S],
      { cylinder: matGunmetal, rod: matSteel },
      { embed: 0.012 * S, maxStrokeRatio: 0.78 }
    );
  }

  // ---- 4. Optional Stanchions, Stainless Handrails & Braided Safety Ropes (`hasHandrails`) ----
  if (hasHandrails) {
    const collarGeo = makeLatheProfile(
      [[0, 0], [L.rPost * 1.75, 0], [L.rPost * 1.55, 0.036 * S], [L.rPost * 1.15, 0.044 * S], [0, 0.044 * S]],
      lodSeg(12, 8)
    );
    const postGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rPost * 1.05, 0],
        [L.rPost * 0.92, L.railH * 0.52],
        [L.rPost * 0.84, L.railH],
        [L.rPost * 1.24, L.railH + 0.016 * S],
        [0, L.railH + 0.032 * S]
      ],
      lodSeg(12, 8)
    );
    const eyeletGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);

    const zStart = 0.14 * S;
    const zEnd = L.rampLen - 0.16 * S;
    const postZList = [];
    for (let pi = 0; pi < L.stanchionCount; pi++) {
      const t = pi / (L.stanchionCount - 1);
      postZList.push(zStart + t * (zEnd - zStart));
    }

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const postX = sx * (L.rampW * 0.5 - L.strW * 0.5);
      const baseTopY = L.deckThick * 0.5;

      for (let pi = 0; pi < postZList.length; pi++) {
        const pz = postZList[pi];
        const collar = makeMesh(`stanchion_collar_${sideTag}_${pi + 1}`, collarGeo, matBrass);
        collar.position.set(postX, baseTopY - 0.006 * S, pz);
        lidOffset.add(collar);

        const post = markNamedPart(makeMesh(`stanchion_post_${sideTag}_${pi + 1}`, postGeo, matSteel));
        post.position.set(postX, baseTopY + 0.012 * S, pz);
        lidOffset.add(post);

        const eyelet = makeMesh(`rope_eyelet_${sideTag}_${pi + 1}`, eyeletGeo, matBrass);
        eyelet.rotation.y = Math.PI * 0.5;
        eyelet.position.set(postX, baseTopY + L.railH * 0.52, pz);
        lidOffset.add(eyelet);
      }

      // Continuous sculpted stainless steel top handrail with smooth end-returns
      const railPts = [
        [postX, baseTopY + L.railH * 0.78, zStart - 0.04 * S],
        [postX, baseTopY + L.railH, zStart + 0.04 * S],
        [postX, baseTopY + L.railH, (zStart + zEnd) * 0.5],
        [postX, baseTopY + L.railH, zEnd - 0.04 * S],
        [postX, baseTopY + L.railH * 0.78, zEnd + 0.04 * S]
      ];
      const railGeo = makeTaperedTube(railPts, L.rRail, 20, 8);
      const topRail = markNamedPart(makeMesh(`handrail_top_${sideTag}`, railGeo, matSteel));
      lidOffset.add(topRail);
      railGeo.dispose();

      // Catenary braided safety rope segments between stanchions
      const ropeY = baseTopY + L.railH * 0.52;
      for (let pi = 0; pi < postZList.length - 1; pi++) {
        const z0 = postZList[pi];
        const z1 = postZList[pi + 1];
        const zMid = (z0 + z1) * 0.5;
        const ropeSegGeo = makeTaperedTube(
          [
            [postX, ropeY, z0],
            [postX, ropeY - 0.052 * S, zMid],
            [postX, ropeY, z1]
          ],
          L.rRope,
          12,
          7
        );
        const ropeSeg = makeMesh(`safety_rope_${sideTag}_${pi + 1}`, ropeSegGeo, matRope);
        lidOffset.add(ropeSeg);
        ropeSegGeo.dispose();
      }
    }

    collarGeo.dispose();
    postGeo.dispose();
    eyeletGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('interior_socket', lidOffset, [0, L.deckThick * 0.5 + 0.015 * S, L.rampLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pedH + 0.032 * S, L.pedCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.deckThick * 0.5 + 0.015 * S, L.rampLen - 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pedestalGroup, {
    name: 'col_pedestal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_gangway_deck',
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