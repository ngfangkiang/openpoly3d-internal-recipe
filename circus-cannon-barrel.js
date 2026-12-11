// Asset: circus_cannon_barrel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'circus_cannon_barrel',
  name: 'Circus Cannon Barrel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'aimable_launcher', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['circus', 'carnival', 'cannon', 'barrel', 'launcher', 'minigame', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cannon muzzle bore for loading acrobats, cannonballs, or status VFX',
    top_stack: 'Rear carriage deck pad for mounting spare props, flags, or pickups',
    muzzle_fx: 'Front bell mouth of the cannon barrel for confetti bursts, smoke, and launch VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'big_top_red',
      options: ['big_top_red', 'royal_starlight', 'midnight_carnival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    hasSideWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationRatio: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Big Top Stunt Cannon',
      values: {
        colorway: 'big_top_red',
        accentColor: '',
        barrelLength: 1.32,
        hasSideWheels: true,
        elevationRatio: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Skid Launcher',
      values: {
        colorway: 'royal_starlight',
        accentColor: '',
        barrelLength: 1.05,
        hasSideWheels: false,
        elevationRatio: 0.15,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Grand Daredevil Cannon',
      values: {
        colorway: 'big_top_red',
        accentColor: '#FFCA3A',
        barrelLength: 1.65,
        hasSideWheels: true,
        elevationRatio: 0.75,
        nightMode: false,
        scale: 1.28
      }
    },
    night_or_state: {
      label: 'Midnight Carnival Cannon',
      values: {
        colorway: 'midnight_carnival',
        accentColor: '#00E5FF',
        barrelLength: 1.38,
        hasSideWheels: true,
        elevationRatio: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Pedestal Starlight Cannon',
      values: {
        colorway: 'royal_starlight',
        accentColor: '#FF3B6B',
        barrelLength: 1.50,
        hasSideWheels: false,
        elevationRatio: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'circus_target_ring',
    'carnival_trampoline_pad',
    'striped_circus_tent_booth',
    'confetti_cannonball_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['big_top_red', 'royal_starlight', 'midnight_carnival'], 'big_top_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.05, 1.65, 1.32);
  const hasSideWheels = options.hasSideWheels !== undefined ? Boolean(options.hasSideWheels) : true;
  const elevationRatio = clamp(options.elevationRatio, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barrelLength,
    hasSideWheels,
    elevationRatio,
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
    big_top_red: {
      paint: '#C93B4B',
      cream: '#FFF6E5',
      wood: '#8C532A',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    royal_starlight: {
      paint: '#2F6FD6',
      cream: '#FFF6E5',
      wood: '#6E4726',
      iron: '#323B48',
      brass: '#E6B84C',
      glow: '#FF3B6B'
    },
    midnight_carnival: {
      paint: '#5B3A8C',
      cream: '#F2E8D5',
      wood: '#4B362A',
      iron: '#2A303B',
      brass: '#D4A24C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.big_top_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const zRearLen = barrelLen * 0.30;
  const zFrontLen = barrelLen * 0.70;
  const rRear = 0.245 * S;
  const rMid = 0.205 * S;
  const rMuzzle = 0.268 * S;
  const rBore = 0.172 * S;
  const rWheel = 0.275 * S;
  const wheelThick = 0.072 * S;
  const cheekThick = 0.082 * S;
  const cheekHalfSpan = rRear + 0.052 * S;
  const trunnionY = 0.64 * S;
  const trunnionZ = 0.06 * S;
  const axleY = rWheel;
  const axleZ = 0.14 * S;
  const deckY = 0.14 * S;
  const pitchRad = 0.14 + elevationRatio * 0.68;

  const L = strictLayout({
    S,
    barrelLen,
    zRearLen,
    zFrontLen,
    rRear,
    rMid,
    rMuzzle,
    rBore,
    rWheel,
    wheelThick,
    cheekThick,
    cheekHalfSpan,
    trunnionY,
    trunnionZ,
    axleY,
    axleZ,
    deckY,
    pitchRad,
    hasSideWheels: hasSideWheels ? 1 : 0
  });

  const matPaint = makeMat('mat_cannon_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.42,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_cannon_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.48,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_cannon_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_cannon_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBore = makeMat('mat_cannon_bore', 'primary_surface', {
    color: '#1F232B',
    roughness: 0.88,
    metalness: 0.02
  });
  const matRope = makeMat('mat_cannon_rope', 'cloth_accent', {
    color: '#D8BE8C',
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matBulb = makeMat('mat_cannon_bulb', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.big_top_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cannon_paint) matByName.mat_cannon_paint.color.set(p.paint);
    if (matByName.mat_cannon_cream) matByName.mat_cannon_cream.color.set(p.cream);
    if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_cannon_bulb) {
      matByName.mat_cannon_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_cannon_bulb, gHex, 0.20);
      setNightEmissive(matByName.mat_cannon_bulb, gHex, 1.45);
    }
  });

  // ---- 1. Carriage Side Cheeks & Transoms ----
  const cheekPts = [
    [-0.54 * S, 0.09 * S],
    [-0.54 * S, 0.24 * S],
    [-0.32 * S, 0.27 * S],
    [-0.24 * S, 0.44 * S],
    [-0.12 * S, 0.56 * S],
    [-0.08 * S, L.trunnionY + 0.04 * S],
    [0.22 * S, L.trunnionY + 0.04 * S],
    [0.34 * S, 0.42 * S],
    [0.36 * S, 0.14 * S],
    [0.24 * S, 0.09 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.022 * S,
    bevelSegments: 2
  }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.022 * S, 0.064 * S, 0.175 * S, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, lodSeg(10, 6), lodSeg(8, 6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * L.cheekHalfSpan, 0, 0);
    animGroup.add(cheek);

    const cap = makeMesh(`trunnion_cap_${tag}`, capGeo, matBrass);
    cap.position.set(sx * L.cheekHalfSpan, L.trunnionY + 0.048 * S, L.trunnionZ);
    animGroup.add(cap);

    for (const [ri, rz, ry] of [
      [1, -0.44, 0.17],
      [2, -0.18, 0.34],
      [3, 0.06, 0.50],
      [4, 0.25, 0.26]
    ]) {
      const rv = makeMesh(`cheek_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cheekHalfSpan + L.cheekThick * 0.5 + 0.005 * S), ry * S, rz * S);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  capGeo.dispose();

  // Front axle transom & low rear deck (clears barrel breech at all elevations)
  const frontTransomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekHalfSpan * 2.0, 0.135 * S, 0.19 * S, 0.018 * S, 2, 2.4));
  const frontTransom = markNamedPart(makeMesh('carriage_front_transom', frontTransomGeo, matWood));
  frontTransom.position.set(0, L.axleY, L.axleZ);
  animGroup.add(frontTransom);
  frontTransomGeo.dispose();

  const rearDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekHalfSpan * 2.02, 0.088 * S, 0.44 * S, 0.016 * S, 2, 2.4));
  const rearDeck = markNamedPart(makeMesh('carriage_rear_deck', rearDeckGeo, matWood));
  rearDeck.position.set(0, L.deckY, -0.32 * S);
  animGroup.add(rearDeck);
  rearDeckGeo.dispose();

  // Rear brass pressure gauge (Back-3/4 detail + circular decal)
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.094 * S, 0.018 * S],
    [0.094 * S, 0.042 * S],
    [0.078 * S, 0.048 * S],
    [0, 0.048 * S]
  ], lodSeg(18, 12));
  const gaugeBezel = markNamedPart(makeMesh('rear_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(0, L.deckY + 0.055 * S, -0.525 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 26, -Math.PI * 0.25, Math.PI * 0.22);
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#2A303B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 34), cy + Math.sin(a) * (rad - 34));
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 14), cy + Math.sin(a) * (rad - 14));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A303B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.56, rad * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.1 });

  mountSurfaceDecal('rear_gauge_face', gaugeBezel, matGaugeDecal, [0.138 * S, 0.138 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Ground Support: Carnival Wheels OR Flared Skid Pedestal ----
  if (hasSideWheels) {
    const axleHalfW = L.cheekHalfSpan + L.cheekThick * 0.5 + L.wheelThick + 0.055 * S;
    const axleBeam = markNamedPart(makeStrutBetween(
      'carriage_axle_beam',
      [-axleHalfW, L.axleY, L.axleZ],
      [axleHalfW, L.axleY, L.axleZ],
      0.034 * S,
      matIron,
      { embed: 0.0, radialSeg: lodSeg(12, 8), parent: animGroup }
    ));
    axleBeam.castShadow = true;

    const wheelRimGeo = makeLatheProfile([
      [L.rWheel * 0.72, -L.wheelThick * 0.5],
      [L.rWheel * 0.94, -L.wheelThick * 0.5],
      [L.rWheel * 0.94, L.wheelThick * 0.5],
      [L.rWheel * 0.72, L.wheelThick * 0.5],
      [L.rWheel * 0.72, -L.wheelThick * 0.5]
    ], lodSeg(22, 14));
    const wheelTireGeo = makeLatheProfile([
      [L.rWheel * 0.93, -L.wheelThick * 0.44],
      [L.rWheel, -L.wheelThick * 0.36],
      [L.rWheel, L.wheelThick * 0.36],
      [L.rWheel * 0.93, L.wheelThick * 0.44],
      [L.rWheel * 0.93, -L.wheelThick * 0.44]
    ], lodSeg(22, 14));
    const hubGeo = makeLatheProfile([
      [0, -L.wheelThick * 0.55],
      [0.072 * S, -L.wheelThick * 0.55],
      [0.082 * S, 0],
      [0.068 * S, L.wheelThick * 0.62],
      [0.044 * S, L.wheelThick * 0.78],
      [0, L.wheelThick * 0.80]
    ], lodSeg(14, 10));
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rWheel * 0.76, 0.034 * S, 0.008 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wx = sx * (L.cheekHalfSpan + L.cheekThick * 0.5 + L.wheelThick * 0.5 + 0.018 * S);

      const rim = markNamedPart(makeMesh(`carriage_wheel_rim_${tag}`, wheelRimGeo, matPaint));
      rim.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      rim.position.set(wx, L.axleY, L.axleZ);
      animGroup.add(rim);

      const tire = makeMesh(`carriage_wheel_tire_${tag}`, wheelTireGeo, matIron);
      tire.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      tire.position.set(wx, L.axleY, L.axleZ);
      animGroup.add(tire);

      const hub = makeMesh(`carriage_wheel_hub_${tag}`, hubGeo, matBrass);
      hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      hub.position.set(wx, L.axleY, L.axleZ);
      animGroup.add(hub);

      for (let sp = 0; sp < 6; sp++) {
        const ang = (sp / 6) * Math.PI * 2;
        const spoke = makeMesh(`carriage_spoke_${tag}_${sp + 1}`, spokeGeo, matCream);
        spoke.position.set(
          wx,
          L.axleY + Math.cos(ang) * L.rWheel * 0.39,
          L.axleZ + Math.sin(ang) * L.rWheel * 0.39
        );
        spoke.rotation.x = ang;
        animGroup.add(spoke);
      }
    }
    wheelRimGeo.dispose();
    wheelTireGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // Rear ground-contact trail shoe (3-point floor stance)
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekHalfSpan * 1.92, 0.098 * S, 0.16 * S, 0.016 * S, 2, 2.4));
    const rearShoe = markNamedPart(makeMesh('carriage_rear_shoe', shoeGeo, matIron));
    rearShoe.position.set(0, 0.049 * S, -0.45 * S);
    animGroup.add(rearShoe);
    shoeGeo.dispose();
  } else {
    // Flared Carnival Turntable Plinth + 4 Splayed Brass Feet
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [0.48 * S, 0],
      [0.46 * S, 0.045 * S],
      [0.40 * S, 0.082 * S],
      [0.38 * S, 0.125 * S],
      [0, 0.125 * S]
    ], lodSeg(24, 16));
    const plinth = markNamedPart(makeMesh('carriage_turntable_plinth', plinthGeo, matIron));
    plinth.position.set(0, 0, -0.08 * S);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthTrimGeo = makeLatheProfile([
      [0.37 * S, 0.078 * S],
      [0.43 * S, 0.082 * S],
      [0.43 * S, 0.118 * S],
      [0.37 * S, 0.122 * S],
      [0.37 * S, 0.078 * S]
    ], lodSeg(24, 16));
    const plinthTrim = makeMesh('carriage_plinth_brass_ring', plinthTrimGeo, matBrass);
    plinthTrim.position.set(0, 0, -0.08 * S);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.068 * S, 0.18 * S, 0.014 * S, 2, 2.4));
    for (const [fi, fx, fz] of [
      [1, -0.34, 0.24],
      [2, 0.34, 0.24],
      [3, -0.34, -0.40],
      [4, 0.34, -0.40]
    ]) {
      const pad = makeMesh(`pedestal_foot_${fi}`, footPadGeo, matBrass);
      pad.position.set(fx * S, 0.034 * S, fz * S);
      animGroup.add(pad);
    }
    footPadGeo.dispose();
  }

  // ---- 3. Articulated Firing Lever (`lever_pivot` — hinge_mechanism contract) ----
  const leverX = -(L.cheekHalfSpan + L.cheekThick * 0.5 + 0.014 * S);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.trunnionY - 0.22 * S, -0.20 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: elevationRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-0.24 + elevationRatio * 0.44, 0, 0]
  });

  const ratchetGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.068 * S, -0.018 * S],
    [0.068 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const ratchetHub = makeMesh('lever_ratchet_hub', ratchetGeo, matIron);
  ratchetHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(ratchetHub);
  ratchetGeo.dispose();

  const leverShaft = makeStrutBetween('lever_arm_shaft', [-0.012 * S, 0, 0], [-0.022 * S, 0.26 * S, 0], 0.014 * S, matBrass, {
    embed: 0.01 * S,
    radialSeg: lodSeg(10, 6),
    parent: leverOffset
  });
  leverShaft.castShadow = true;

  const leverKnobGeo = new THREE.SphereGeometry(0.044 * S, lodSeg(14, 10), lodSeg(12, 8));
  const leverKnob = markNamedPart(makeMesh('lever_handle_knob', leverKnobGeo, matPaint));
  leverKnob.position.set(-0.022 * S, 0.275 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- 4. Articulated Cannon Barrel (`barrel_pivot` -> `barrel_pitch_offset`) ----
  const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 8] },
    defaultOpenRatio: elevationRatio
  }));
  const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_pitch_offset', {
    rot: [-L.pitchRad, 0, 0]
  });

  // Trunnion bar bridging cleanly into both carriage cheeks
  makeStrutBetween(
    'barrel_trunnion_pin',
    [-(L.cheekHalfSpan + L.cheekThick * 0.45), 0, 0],
    [L.cheekHalfSpan + L.cheekThick * 0.45, 0, 0],
    0.044 * S,
    matIron,
    { embed: 0.0, radialSeg: lodSeg(12, 8), parent: barrelOffset }
  );

  // Main hollow-mouthed sculpted circus cannon barrel (lathe +Y mapped to +Z via rotation.x = +PI/2)
  const zBreech = -L.zRearLen;
  const zMuzzle = L.zFrontLen;
  const zBoreFloor = zMuzzle - Math.min(0.42 * S, L.barrelLen * 0.34);

  const barrelProfile = [
    [0, zBreech],
    [L.rRear * 0.62, zBreech + 0.018 * S],
    [L.rRear * 0.94, zBreech + 0.07 * S],
    [L.rRear, zBreech + L.barrelLen * 0.16],
    [L.rRear * 0.96, 0],
    [L.rMid * 1.04, L.zFrontLen * 0.36],
    [L.rMid, L.zFrontLen * 0.72],
    [L.rMid * 1.07, zMuzzle - 0.14 * S],
    [L.rMuzzle, zMuzzle - 0.055 * S],
    [L.rMuzzle * 0.98, zMuzzle],
    [L.rBore * 1.06, zMuzzle],
    [L.rBore, zMuzzle - 0.035 * S],
    [L.rBore * 0.94, zBoreFloor],
    [0, zBoreFloor]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(26, 18));
  const barrelMesh = markNamedPart(makeMesh('cannon_barrel_body', barrelGeo, matPaint));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Deep matte bore liner + glowing stunt-launch core pad
  const boreDiscGeo = makeLatheProfile([
    [0, zBoreFloor + 0.008 * S],
    [L.rBore * 0.88, zBoreFloor + 0.008 * S],
    [L.rBore * 0.88, zBoreFloor + 0.026 * S],
    [0, zBoreFloor + 0.026 * S]
  ], lodSeg(18, 12));
  const boreDisc = makeMesh('cannon_bore_floor', boreDiscGeo, matBore, false);
  boreDisc.rotation.x = Math.PI * 0.5;
  barrelOffset.add(boreDisc);
  boreDiscGeo.dispose();

  const boreCoreGeo = makeLatheProfile([
    [0, zBoreFloor + 0.026 * S],
    [L.rBore * 0.44, zBoreFloor + 0.026 * S],
    [L.rBore * 0.38, zBoreFloor + 0.052 * S],
    [0, zBoreFloor + 0.056 * S]
  ], lodSeg(16, 10));
  const boreCore = markNamedPart(makeMesh('cannon_launch_core', boreCoreGeo, matBulb, false));
  boreCore.rotation.x = Math.PI * 0.5;
  barrelOffset.add(boreCore);
  boreCoreGeo.dispose();

  // Alternating cream carnival barrel bands (stepped proud by 0.008*S to prevent Z-fighting)
  const creamBandSpecs = [
    { name: 'barrel_cream_band_rear', z0: zBreech + L.barrelLen * 0.13, z1: zBreech + L.barrelLen * 0.25, r0: L.rRear + 0.008 * S, r1: L.rRear * 0.97 + 0.008 * S },
    { name: 'barrel_cream_band_mid', z0: L.zFrontLen * 0.22, z1: L.zFrontLen * 0.44, r0: L.rMid * 1.07 + 0.008 * S, r1: L.rMid * 1.03 + 0.008 * S },
    { name: 'barrel_cream_band_front', z0: L.zFrontLen * 0.62, z1: L.zFrontLen * 0.78, r0: L.rMid * 1.01 + 0.008 * S, r1: L.rMid * 1.04 + 0.008 * S }
  ];
  for (const bs of creamBandSpecs) {
    const bGeo = makeLatheProfile([
      [bs.r0 - 0.012 * S, bs.z0],
      [bs.r0, bs.z0 + 0.010 * S],
      [bs.r1, bs.z1 - 0.010 * S],
      [bs.r1 - 0.012 * S, bs.z1],
      [bs.r0 - 0.012 * S, bs.z0]
    ], lodSeg(24, 16));
    const bMesh = makeMesh(bs.name, bGeo, matCream);
    bMesh.rotation.x = Math.PI * 0.5;
    barrelOffset.add(bMesh);
    bGeo.dispose();
  }

  // Heavy reinforcing iron & brass hoops + chunky rivets
  const hoopSpecs = [
    { name: 'barrel_hoop_breech', z: zBreech + 0.095 * S, r: L.rRear + 0.018 * S, w: 0.048 * S, mat: matBrass, rivets: 8 },
    { name: 'barrel_hoop_mid', z: L.zFrontLen * 0.48, r: L.rMid * 1.05 + 0.018 * S, w: 0.052 * S, mat: matIron, rivets: 8 },
    { name: 'barrel_hoop_muzzle', z: zMuzzle - 0.072 * S, r: L.rMuzzle + 0.016 * S, w: 0.058 * S, mat: matBrass, rivets: 0 }
  ];
  for (const hs of hoopSpecs) {
    const hGeo = makeLatheProfile([
      [hs.r - 0.022 * S, hs.z - hs.w * 0.5],
      [hs.r, hs.z - hs.w * 0.36],
      [hs.r, hs.z + hs.w * 0.36],
      [hs.r - 0.022 * S, hs.z + hs.w * 0.5],
      [hs.r - 0.022 * S, hs.z - hs.w * 0.5]
    ], lodSeg(24, 16));
    const hMesh = markNamedPart(makeMesh(hs.name, hGeo, hs.mat));
    hMesh.rotation.x = Math.PI * 0.5;
    barrelOffset.add(hMesh);
    hGeo.dispose();

    for (let r = 0; r < hs.rivets; r++) {
      const a = (r / hs.rivets) * Math.PI * 2 + Math.PI / hs.rivets;
      const rv = makeMesh(`${hs.name}_rivet_${r + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(a) * (hs.r + 0.004 * S), Math.sin(a) * (hs.r + 0.004 * S), hs.z);
      barrelOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Marquee chase bulbs around muzzle collar (localized emissive accent <= 10%)
  const rBulb = 0.021 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, lodSeg(10, 6), lodSeg(8, 6));
  const socketRingGeo = new THREE.CylinderGeometry(rBulb * 1.15, rBulb * 1.32, 0.018 * S, 8);
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2;
    const bx = Math.cos(ang) * (L.rMuzzle + 0.020 * S);
    const by = Math.sin(ang) * (L.rMuzzle + 0.020 * S);
    const bz = zMuzzle - 0.072 * S;

    const cup = makeMesh(`muzzle_bulb_cup_${b + 1}`, socketRingGeo, matIron);
    cup.position.set(bx * 0.97, by * 0.97, bz);
    cup.rotation.z = ang - Math.PI * 0.5;
    barrelOffset.add(cup);

    const bulb = makeMesh(`muzzle_marquee_bulb_${b + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(bx, by, bz);
    barrelOffset.add(bulb);
  }
  bulbGeo.dispose();
  socketRingGeo.dispose();

  // Rear Cascabel Brass Knob + Asymmetric Fuse Vent & Braided Fuse Wick
  const cascabelGeo = makeLatheProfile([
    [0, zBreech - 0.125 * S],
    [0.052 * S, zBreech - 0.118 * S],
    [0.074 * S, zBreech - 0.088 * S],
    [0.068 * S, zBreech - 0.052 * S],
    [0.040 * S, zBreech - 0.026 * S],
    [0.088 * S, zBreech + 0.010 * S],
    [0, zBreech + 0.012 * S]
  ], lodSeg(18, 12));
  const cascabel = markNamedPart(makeMesh('cannon_cascabel_knob', cascabelGeo, matBrass));
  cascabel.rotation.x = Math.PI * 0.5;
  barrelOffset.add(cascabel);
  cascabelGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.036 * S, 0.032 * S],
    [0.024 * S, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(12, 8));
  const fuseVent = makeMesh('cannon_fuse_vent', ventGeo, matBrass);
  fuseVent.position.set(0.035 * S, L.rRear * 0.88, zBreech + 0.14 * S);
  fuseVent.rotation.z = -0.18;
  barrelOffset.add(fuseVent);
  ventGeo.dispose();

  const fusePts = [
    [0.038 * S, L.rRear * 0.94, zBreech + 0.14 * S],
    [0.065 * S, L.rRear + 0.095 * S, zBreech + 0.11 * S],
    [0.125 * S, L.rRear + 0.135 * S, zBreech + 0.04 * S],
    [0.155 * S, L.rRear + 0.095 * S, zBreech - 0.02 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.015 * S, 0.013 * S, 0.012 * S, 0.010 * S], lodSeg(14, 10), 8, {
    capEnds: true
  });
  const fuseMesh = markNamedPart(makeMesh('cannon_braided_fuse', fuseGeo, matRope));
  barrelOffset.add(fuseMesh);
  fuseGeo.dispose();

  const sparkGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  const fuseTip = makeMesh('cannon_fuse_spark', sparkGeo, matBulb, false);
  fuseTip.position.set(0.155 * S, L.rRear + 0.095 * S, zBreech - 0.02 * S);
  barrelOffset.add(fuseTip);
  sparkGeo.dispose();

  // 5-Point Brass Circus Star Emblems on Both Sides of Barrel
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.088 : 0.040) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.006 * S, {
    axis: 'x',
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const star = markNamedPart(makeMesh(`barrel_star_emblem_${sx > 0 ? 'l' : 'r'}`, starGeo, matBrass));
    star.position.set(sx * (L.rMid * 1.04 + 0.008 * S), 0.01 * S, L.zFrontLen * 0.33);
    barrelOffset.add(star);
  }
  starGeo.dispose();

  // Top Circus Crest Banner Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.4));
  const plaque = markNamedPart(makeMesh('barrel_top_banner_plaque', plaqueGeo, matBrass));
  plaque.position.set(0, L.rMid * 1.06 + 0.012 * S, L.zFrontLen * 0.33);
  barrelOffset.add(plaque);
  plaqueGeo.dispose();

  const matBannerDecal = makeCanvasDecal('mat_circus_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIG TOP', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('★ BLAST ★', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('barrel_banner_decal', plaque, matBannerDecal, [0.21 * S, 0.112 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: barrelOffset
  });

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', barrelOffset, [0, 0, zMuzzle - 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckY + 0.044 * S, -0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', barrelOffset, [0, 0, zMuzzle + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'projectile']
  });

  addAutoCollider([frontTransom, rearDeck], {
    name: 'col_cannon_carriage',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(barrelMesh, {
    name: 'col_cannon_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: barrelOffset,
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