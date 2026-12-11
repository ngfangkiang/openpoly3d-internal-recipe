// Asset: biohazard_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Industrial freestanding biohazard stanchion sign with procedural 512px trefoil decal,
// switchable triangle/diamond silhouette, lower quarantine placard, and day/night strobe beacon.

export const meta = {
  id: 'biohazard_warning_sign',
  name: 'Biohazard Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['biohazard', 'warning', 'sign', 'hazard', 'quarantine', 'industrial', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach anchor for hazard cones or status VFX',
    top_stack: 'Top crown anchor above beacon or finial for overhead alert VFX',
    wall_mount: 'Rear stanchion utility mount for secondary junction or sensor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'quarantine_orange', 'lab_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 3.10,
      step: 0.10
    },
    signShape: {
      type: 'select',
      group: 'structure',
      default: 'triangle',
      options: ['triangle', 'diamond']
    },
    hasBeaconLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLowerPlacard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Hazard Triangle',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        signHeight: 2.50,
        signShape: 'triangle',
        hasBeaconLight: true,
        hasLowerPlacard: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Lab Stanchion',
      values: {
        colorway: 'lab_white',
        accentColor: '',
        signHeight: 2.10,
        signShape: 'triangle',
        hasBeaconLight: false,
        hasLowerPlacard: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Quarantine Diamond',
      values: {
        colorway: 'quarantine_orange',
        accentColor: '',
        signHeight: 3.10,
        signShape: 'diamond',
        hasBeaconLight: true,
        hasLowerPlacard: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Lockdown Alert',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF3B30',
        signHeight: 2.60,
        signShape: 'triangle',
        hasBeaconLight: true,
        hasLowerPlacard: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Diamond Perimeter Beacon',
      values: {
        colorway: 'quarantine_orange',
        accentColor: '#00E5FF',
        signHeight: 2.40,
        signShape: 'diamond',
        hasBeaconLight: true,
        hasLowerPlacard: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'radiation_hazard_sign',
    'quarantine_barrier_gate',
    'decontamination_beacon_lamp',
    'chemical_spill_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'quarantine_orange', 'lab_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.10, 3.10, 2.50);
  const signShape = pick(options.signShape, ['triangle', 'diamond'], 'triangle');
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const hasLowerPlacard = options.hasLowerPlacard !== undefined ? Boolean(options.hasLowerPlacard) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, signShape, hasBeaconLight, hasLowerPlacard, nightMode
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
    hazard_yellow: {
      signBg: '#F4C41A',
      signInk: '#1A1E24',
      iron: '#343B44',
      steel: '#A6B3C2',
      rubber: '#262A30',
      beacon: '#FF8C1A',
      glassTint: '#FFB84D',
      led: '#FF3B30'
    },
    quarantine_orange: {
      signBg: '#EC6A1E',
      signInk: '#181B20',
      iron: '#2F363E',
      steel: '#9BA8B8',
      rubber: '#23272D',
      beacon: '#FF3B30',
      glassTint: '#FF7066',
      led: '#FF9E2C'
    },
    lab_white: {
      signBg: '#EEF2F6',
      signInk: '#1C222B',
      iron: '#434C58',
      steel: '#BCC7D4',
      rubber: '#2C313A',
      beacon: '#FF3B6B',
      glassTint: '#FF85A1',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = signHeight / 2.50;
  const baseW = 0.64 * S;
  const baseD = 0.64 * S;
  const baseFootH = 0.032 * S;
  const basePlinthH = 0.115 * S;
  const baseCapH = 0.055 * S;
  const baseTopY = baseFootH + basePlinthH + baseCapH;
  const rPost = 0.044 * S;
  const beaconH = hasBeaconLight ? 0.27 * S : 0.08 * S;
  const postTopY = signHeight - beaconH;
  const postH = postTopY - baseTopY;
  const signW = (signShape === 'triangle' ? 0.82 : 0.72) * S;
  const signH = (signShape === 'triangle' ? 0.74 : 0.72) * S;
  const signThick = 0.034 * S;
  const signCenterY = postTopY - signH * 0.56 - 0.05 * S;
  const signFrontZ = rPost + 0.058 * S;
  const placardW = 0.58 * S;
  const placardH = 0.24 * S;
  const placardD = 0.032 * S;
  const placardCenterY = signCenterY - signH * 0.52 - placardH * 0.62 - 0.04 * S;
  const rBeacon = 0.078 * S;
  const rBolt = 0.014 * S;
  const rRivet = 0.010 * S;
  const rConduit = 0.013 * S;
  const rLed = 0.011 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, baseW, baseD, baseFootH, basePlinthH, baseCapH, baseTopY,
    rPost, beaconH, postTopY, postH,
    signW, signH, signThick, signCenterY, signFrontZ,
    placardW, placardH, placardD, placardCenterY,
    rBeacon, rBolt, rRivet, rConduit, rLed, smooth,
    signHeight, hasBeaconLight, hasLowerPlacard
  });

  const matSignBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.signBg,
    roughness: 0.42,
    metalness: 0.10,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.85,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_rubber_base', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glassTint,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.signBg);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rubber_base) matByName.mat_rubber_base.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glassTint);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.18);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // 1. Weighted Industrial Ballast Base
  const baseGroup = animGroup;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.basePlinthH, L.baseD, 0.024 * S, 2, L.smooth, 0.92));
  const plinthMesh = markNamedPart(makeMesh('sign_base_plinth', plinthGeo, matDarkIron));
  plinthMesh.position.set(0, L.baseFootH + L.basePlinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, L.baseCapH, L.baseD * 0.72, 0.018 * S, 2, L.smooth, 0.86));
  const capMesh = markNamedPart(makeMesh('sign_base_collar', capGeo, matSignBody));
  capMesh.position.set(0, L.baseFootH + L.basePlinthH + L.baseCapH * 0.5 - 0.008 * S, 0);
  baseGroup.add(capMesh);
  capGeo.dispose();

  const footPadGeo = makeRoundedBox(0.15 * S, L.baseFootH + 0.012 * S, 0.15 * S, 0.012 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.030 * S, 6);
  const gussetPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.025 * S],
    [0.022 * S, 0.16 * S],
    [0, 0.16 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`base_foot_${tag}`, footPadGeo, matRubber);
      pad.position.set(sx * (L.baseW * 0.5 - 0.08 * S), (L.baseFootH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.08 * S));
      baseGroup.add(pad);

      const bolt = makeMesh(`base_anchor_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.38), L.baseFootH + L.basePlinthH + 0.006 * S, sz * (L.baseD * 0.38));
      baseGroup.add(bolt);
    }
  }
  for (let gi = 0; gi < 4; gi++) {
    const ang = gi * (Math.PI * 0.5) + Math.PI * 0.25;
    const gusset = makeMesh(`base_gusset_${gi + 1}`, gussetGeo, matDarkIron);
    gusset.position.set(Math.cos(ang) * (L.rPost * 0.72), L.baseTopY - 0.018 * S, Math.sin(ang) * (L.rPost * 0.72));
    gusset.rotation.y = -ang;
    baseGroup.add(gusset);
  }
  footPadGeo.dispose();
  boltGeo.dispose();
  gussetGeo.dispose();

  const matStripeDecal = makeCanvasDecal('mat_base_hazard_stripe', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signInk;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.08 });

  mountSurfaceDecal('base_stripe_front', plinthMesh, matStripeDecal, [L.baseW * 0.82, L.basePlinthH * 0.48], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });
  mountSurfaceDecal('base_stripe_back', plinthMesh, matStripeDecal, [L.baseW * 0.82, L.basePlinthH * 0.48], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  // 2. Central Sculpted Industrial Stanchion Post
  const postProfile = [
    [0, 0],
    [L.rPost * 1.95, 0],
    [L.rPost * 1.95, 0.045 * S],
    [L.rPost * 1.48, 0.095 * S],
    [L.rPost * 1.18, 0.14 * S],
    [L.rPost * 1.06, 0.22 * S],
    [L.rPost, 0.48 * S],
    [L.rPost * 1.24, 0.50 * S],
    [L.rPost * 1.24, 0.54 * S],
    [L.rPost, 0.56 * S],
    [L.rPost * 0.96, L.postH - 0.06 * S],
    [L.rPost * 1.45, L.postH - 0.03 * S],
    [L.rPost * 1.45, L.postH],
    [0, L.postH]
  ];
  const postGeo = makeLatheProfile(postProfile, 16, null, 38);
  const postMesh = markNamedPart(makeMesh('stanchion_post', postGeo, matSteel));
  postMesh.position.set(0, L.baseTopY - 0.016 * S, 0);
  baseGroup.add(postMesh);
  postGeo.dispose();

  // Rear Junction Box + Asymmetric Armored Conduit (Back-3/4 Polish)
  const jboxY = L.baseTopY + L.postH * 0.32;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.095 * S, 0.014 * S, 2, L.smooth));
  const jboxMesh = markNamedPart(makeMesh('rear_junction_box', jboxGeo, matDarkIron));
  jboxMesh.position.set(0, jboxY, -(L.rPost + 0.040 * S));
  baseGroup.add(jboxMesh);
  jboxGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const ledMesh = makeMesh('junction_status_led', ledGeo, matStatusLed, false);
  ledMesh.position.set(0.036 * S, jboxY + 0.048 * S, -(L.rPost + 0.088 * S));
  baseGroup.add(ledMesh);
  ledGeo.dispose();

  const conduitPts = [
    [-0.055 * S, jboxY + 0.04 * S, -(L.rPost + 0.025 * S)],
    [-(L.rPost + 0.032 * S), jboxY + 0.09 * S, -0.015 * S],
    [-(L.rPost + 0.026 * S), L.postTopY - 0.14 * S, -0.012 * S],
    [-(L.rPost * 0.72), L.postTopY - 0.03 * S, -0.008 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 14, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('side_power_conduit', conduitGeo, matDarkIron));
  baseGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clipGeo = makeRoundedBox(0.055 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.8);
  for (const [ci, cy] of [[1, jboxY + 0.34 * S], [2, L.postTopY - 0.32 * S]]) {
    const clip = makeMesh(`conduit_clip_${ci}`, clipGeo, matSteel);
    clip.position.set(-(L.rPost + 0.016 * S), cy, -0.012 * S);
    baseGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Primary Biohazard Signboard (Triangle or Diamond)
  const buildSignPolygon = (w, h, shapeMode) => {
    if (shapeMode === 'diamond') {
      return [
        [0, h * 0.50],
        [w * 0.50, 0],
        [0, -h * 0.50],
        [-w * 0.50, 0]
      ];
    }
    return [
      [0, h * 0.54],
      [w * 0.50, -h * 0.44],
      [-w * 0.50, -h * 0.44]
    ];
  };

  const signPts = buildSignPolygon(L.signW, L.signH, signShape);
  const framePts = buildSignPolygon(L.signW + 0.056 * S, L.signH + 0.056 * S, signShape);
  const cornerR = (signShape === 'triangle' ? 0.062 : 0.052) * S;

  const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(signPts, L.signThick, 0.012 * S, {
    axis: 'z', cornerRadius: cornerR, bevelSegments: 2
  }));
  const signMesh = markNamedPart(makeMesh('biohazard_sign_plate', signGeo, matSignBody));
  signMesh.position.set(0, L.signCenterY, L.signFrontZ);
  baseGroup.add(signMesh);
  signGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.signThick * 0.85, 0.012 * S, {
    axis: 'z', cornerRadius: cornerR + 0.012 * S, bevelSegments: 2
  }));
  const frameMesh = markNamedPart(makeMesh('biohazard_sign_frame', frameGeo, matDarkIron));
  frameMesh.position.set(0, L.signCenterY, L.signFrontZ - L.signThick * 0.62);
  baseGroup.add(frameMesh);
  frameGeo.dispose();

  // Rear Mounting Brackets & Bolts bridging Sign to Stanchion
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.75, 0.058 * S, L.rPost * 2.55, 0.010 * S, 1, 2.8));
  const signBoltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.022 * S, 6);
  for (const [bi, byOff] of [[1, 0.14 * S], [2, -0.16 * S]]) {
    const brk = makeMesh(`sign_mount_clamp_${bi}`, bracketGeo, matDarkIron);
    brk.position.set(0, L.signCenterY + byOff, L.signFrontZ * 0.32);
    baseGroup.add(brk);

    for (const sx of [-1, 1]) {
      const sb = makeMesh(`sign_clamp_bolt_${bi}_${sx > 0 ? 'l' : 'r'}`, signBoltGeo, matSteel);
      sb.rotation.x = Math.PI * 0.5;
      sb.position.set(sx * (L.rPost * 1.15), L.signCenterY + byOff, -(L.rPost * 0.85));
      baseGroup.add(sb);
    }
  }
  bracketGeo.dispose();
  signBoltGeo.dispose();

  // Procedural 512x512 Biohazard Trefoil Decal
  const matBioDecal = makeCanvasDecal('mat_biohazard_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = signShape === 'triangle' ? h * 0.56 : h * 0.45;
    const unit = signShape === 'triangle' ? w * 0.155 : w * 0.175;
    const ink = pal.signInk;
    const bg = pal.signBg;

    // Outer hazard border matching sign shape
    ctx2d.strokeStyle = ink;
    ctx2d.lineWidth = 18;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    if (signShape === 'triangle') {
      ctx2d.moveTo(w * 0.50, h * 0.07);
      ctx2d.lineTo(w * 0.91, h * 0.89);
      ctx2d.lineTo(w * 0.09, h * 0.89);
    } else {
      ctx2d.moveTo(w * 0.50, h * 0.06);
      ctx2d.lineTo(w * 0.94, h * 0.50);
      ctx2d.lineTo(w * 0.50, h * 0.94);
      ctx2d.lineTo(w * 0.06, h * 0.50);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    // Inner reference ring
    ctx2d.lineWidth = unit * 0.24;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, unit * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    // 3 outer biohazard crescents (120 deg apart)
    const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
    ctx2d.fillStyle = ink;
    for (const a of angles) {
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * unit * 0.72, cy + Math.sin(a) * unit * 0.72, unit * 0.86, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // 3 offset inner cutouts creating sharp trefoil horns
    ctx2d.fillStyle = bg;
    for (const a of angles) {
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * unit * 0.94, cy + Math.sin(a) * unit * 0.94, unit * 0.62, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // 3 radial separation slits through central ring
    ctx2d.strokeStyle = bg;
    ctx2d.lineWidth = unit * 0.16;
    for (const a of angles) {
      const slitA = a + Math.PI / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(slitA) * unit * 1.15, cy + Math.sin(slitA) * unit * 1.15);
      ctx2d.stroke();
    }

    // Central core void
    ctx2d.fillStyle = bg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, unit * 0.28, 0, Math.PI * 2);
    ctx2d.fill();

    // Bold BIOHAZARD label
    ctx2d.fillStyle = ink;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labelY = signShape === 'triangle' ? h * 0.82 : h * 0.75;
    const labelMaxW = signShape === 'triangle' ? w * 0.64 : w * 0.48;
    ctx2d.fillText('BIOHAZARD', cx, labelY, labelMaxW);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06 });

  mountSurfaceDecal('biohazard_front_graphic', signMesh, matBioDecal, [L.signW * 0.90, L.signH * 0.90], {
    face: '+z',
    offsetUV: [0, signShape === 'triangle' ? -0.02 * S : 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  // Back-face industrial inspection stencil
  const matBackStencil = makeCanvasDecal('mat_sign_back_stencil', (ctx2d, w, h) => {
    ctx2d.strokeStyle = '#DCE3EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 // BSL-4', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CONTAINMENT UNIT', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.10 });

  mountSurfaceDecal('sign_back_stencil', frameMesh, matBackStencil, [L.signW * 0.42, 0.14 * S], {
    face: '-z',
    offsetUV: [0, signShape === 'triangle' ? -0.14 * S : 0.16 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  // 4. Optional Lower Quarantine Placard
  if (hasLowerPlacard) {
    const placardGeo = makeRecessedPanel(L.placardW, L.placardH, L.placardD, 0.024 * S, 0.010 * S, 0.008 * S, { upAxis: '+z' });
    const placardMesh = markNamedPart(makeMesh('lower_quarantine_placard', placardGeo, matDarkIron));
    placardMesh.position.set(0, L.placardCenterY, L.signFrontZ - 0.006 * S);
    baseGroup.add(placardMesh);
    placardGeo.dispose();

    const pClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.036 * S, L.rPost * 2.35, 0.008 * S, 1, 2.8));
    for (const [pi, pyOff] of [[1, L.placardH * 0.24], [2, -L.placardH * 0.24]]) {
      const pc = makeMesh(`placard_clamp_${pi}`, pClampGeo, matSteel);
      pc.position.set(0, L.placardCenterY + pyOff, L.signFrontZ * 0.28);
      baseGroup.add(pc);
    }
    pClampGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rv = makeMesh(`placard_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
        rv.position.set(sx * (L.placardW * 0.44), L.placardCenterY + sy * (L.placardH * 0.36), L.signFrontZ + L.placardD * 0.36);
        baseGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    const matPlacardDecal = makeCanvasDecal('mat_placard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.fillRect(0, 0, w, 42);
      ctx2d.fillRect(0, h - 22, w, 22);
      ctx2d.fillStyle = pal.signBg;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION // AUTHORIZED ONLY', w * 0.5, 22, w - 32);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.fillText('QUARANTINE ZONE', w * 0.5, h * 0.56, w - 40);
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('LEVEL 4 BIO-CONTAINMENT', w * 0.5, h * 0.80, w - 40);
    }, { width: 512, height: 224, roughness: 0.38, metalness: 0.06, transparent: false });

    mountSurfaceDecal('lower_placard_graphic', placardMesh, matPlacardDecal, [L.placardW * 0.88, L.placardH * 0.82], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.010 * S,
      surfaceOffset: 0.004 * S,
      parent: baseGroup
    });
  }

  // 5. Top Strobe Warning Beacon (or Industrial Finial Cap)
  let topCrownY = L.postTopY;
  if (hasBeaconLight) {
    const pedProfile = [
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.18, 0.032 * S],
      [L.rBeacon * 1.02, 0.052 * S],
      [L.rBeacon * 0.96, 0.082 * S],
      [0, 0.082 * S]
    ];
    const pedGeo = makeLatheProfile(pedProfile, 16, null, 36);
    const pedMesh = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matDarkIron));
    pedMesh.position.set(0, L.postTopY - 0.012 * S, 0);
    baseGroup.add(pedMesh);
    pedGeo.dispose();

    const beaconCoreY = L.postTopY + 0.135 * S;
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', baseGroup, [0, beaconCoreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 48, spinAxis: 'y' }
    }));

    const coreGeo = makeLatheProfile([
      [0, -0.055 * S],
      [L.rBeacon * 0.44, -0.055 * S],
      [L.rBeacon * 0.50, 0.018 * S],
      [L.rBeacon * 0.38, 0.056 * S],
      [0, 0.066 * S]
    ], 12, null, 32);
    const coreMesh = makeMesh('beacon_emissive_core', coreGeo, matBeaconCore, false);
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 0.82, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const reflectorMesh = makeMesh('beacon_rotary_reflector', reflectorGeo, matSteel);
    reflectorMesh.position.set(0, 0, -L.rBeacon * 0.28);
    beaconPivot.add(reflectorMesh);
    reflectorGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.90, 0],
      [L.rBeacon * 0.90, 0.095 * S],
      [L.rBeacon * 0.80, 0.142 * S],
      [L.rBeacon * 0.52, 0.172 * S],
      [0, 0.184 * S]
    ], 18, null, 28);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(0, L.postTopY + 0.062 * S, 0);
    baseGroup.add(domeMesh);
    domeGeo.dispose();

    const cageTopY = L.postTopY + 0.258 * S;
    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * (Math.PI * 0.5) + Math.PI * 0.25;
      const rCage = L.rBeacon * 1.06;
      const ribPts = [
        [Math.cos(ang) * rCage, L.postTopY + 0.048 * S, Math.sin(ang) * rCage],
        [Math.cos(ang) * rCage, L.postTopY + 0.165 * S, Math.sin(ang) * rCage],
        [Math.cos(ang) * (rCage * 0.68), cageTopY - 0.012 * S, Math.sin(ang) * (rCage * 0.68)],
        [0, cageTopY, 0]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0095 * S, 10, 6, { profile: 'round', capEnds: true });
      const ribMesh = makeMesh(`beacon_guard_rib_${ci + 1}`, ribGeo, matDarkIron);
      baseGroup.add(ribMesh);
      ribGeo.dispose();
    }

    const guardCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.36, 0],
      [L.rBeacon * 0.36, 0.018 * S],
      [L.rBeacon * 0.22, 0.026 * S],
      [0, 0.026 * S]
    ], 12, null, 32);
    const guardCap = makeMesh('beacon_guard_cap', guardCapGeo, matSteel);
    guardCap.position.set(0, cageTopY - 0.008 * S, 0);
    baseGroup.add(guardCap);
    guardCapGeo.dispose();

    topCrownY = cageTopY + 0.020 * S;
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rPost * 1.52, 0],
      [L.rPost * 1.52, 0.028 * S],
      [L.rPost * 1.18, 0.058 * S],
      [L.rPost * 0.65, 0.078 * S],
      [0, 0.086 * S]
    ], 14, null, 34);
    const finialMesh = markNamedPart(makeMesh('stanchion_finial_cap', finialGeo, matDarkIron));
    finialMesh.position.set(0, L.postTopY - 0.010 * S, 0);
    baseGroup.add(finialMesh);
    finialGeo.dispose();
    topCrownY = L.postTopY + 0.076 * S;
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', baseGroup, [0, 0, L.baseD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', baseGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', baseGroup, [0, L.signCenterY, -(L.rPost + 0.02 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthMesh, capMesh], {
    name: 'col_sign_base',
    type: 'box',
    parentNode: baseGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, signMesh, frameMesh], {
    name: 'col_sign_upper',
    type: 'box',
    parentNode: baseGroup,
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