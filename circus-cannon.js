// Asset: circus_cannon | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'circus_cannon',
  name: 'Circus Cannon',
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
  affordances: ['placeable_floor', 'aimable_launcher', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['circus', 'carnival', 'cannon', 'launcher', 'minigame', 'prop', 'festive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    muzzle_fx: 'Flared cannon muzzle rim facing +Z for launch bursts, confetti VFX, or stunt projectiles',
    interior_socket: 'Rear carriage deck tray for spare stunt cannonballs or pickup charges',
    top_stack: 'Rear carriage star plinth top for small carnival props or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'big_top_red',
      options: ['big_top_red', 'royal_starlight', 'emerald_fairground']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasMarqueeAndAmmo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    aimElevation: {
      type: 'number',
      group: 'state',
      default: 0.38,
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
      label: 'Big Top Star Cannon',
      values: { colorway: 'big_top_red', accentColor: '', barrelLength: 1.28, hasMarqueeAndAmmo: true, aimElevation: 0.38, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stunt Launcher',
      values: { colorway: 'emerald_fairground', accentColor: '', barrelLength: 0.95, hasMarqueeAndAmmo: false, aimElevation: 0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Finale Super Cannon',
      values: { colorway: 'royal_starlight', accentColor: '', barrelLength: 1.65, hasMarqueeAndAmmo: true, aimElevation: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Carnival Marquee Cannon',
      values: { colorway: 'big_top_red', accentColor: '#FF9E2C', barrelLength: 1.35, hasMarqueeAndAmmo: true, aimElevation: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Barrel Classic Cannon',
      values: { colorway: 'royal_starlight', accentColor: '#00E5FF', barrelLength: 1.55, hasMarqueeAndAmmo: false, aimElevation: 0.15, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'circus_target_ring',
    'carnival_trampoline_pad',
    'big_top_ticket_booth',
    'striped_stunt_cannonball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['big_top_red', 'royal_starlight', 'emerald_fairground'], 'big_top_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.95, 1.65, 1.28);
  const hasMarqueeAndAmmo = options.hasMarqueeAndAmmo !== undefined ? Boolean(options.hasMarqueeAndAmmo) : true;
  const aimElevation = clamp(options.aimElevation, 0.0, 1.0, 0.38);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasMarqueeAndAmmo, aimElevation, nightMode, scale: scaleVal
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
    big_top_red:        { primary: '#D13647', cream: '#FFF4DF', wood: '#8E5A32', brass: '#DFA846', iron: '#3A414C', rope: '#D7B98E', bulb: '#FF9E2C', star: '#F7C948' },
    royal_starlight:    { primary: '#2B5EC4', cream: '#F4EFE2', wood: '#6E472A', brass: '#E6B84C', iron: '#2F3642', rope: '#D1B68E', bulb: '#00E5FF', star: '#FFD166' },
    emerald_fairground: { primary: '#2F855A', cream: '#FAF1DD', wood: '#7D4E2D', brass: '#D99B3E', iron: '#363D47', rope: '#D9C096', bulb: '#FF3B6B', star: '#F4C542' }
  };
  const pal = PALETTES[colorway] || PALETTES.big_top_red;
  const glowHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rWheel = 0.34 * S;
  const wheelThick = 0.082 * S;
  const axleY = rWheel;
  const axleZ = 0.16 * S;
  const cheekThick = 0.068 * S;
  const cheekHalfSpan = 0.255 * S;
  const wheelX = cheekHalfSpan + cheekThick * 0.5 + wheelThick * 0.62;
  const trunnionY = axleY + 0.38 * S;
  const trunnionZ = 0.08 * S;
  const barrelL = barrelLength * S;
  const rearLen = barrelL * 0.28;
  const fwdLen = barrelL - rearLen;
  const rBreech = 0.185 * S;
  const rMid = 0.155 * S;
  const rMuzzle = 0.215 * S;
  const rBore = 0.135 * S;
  const aimRad = 0.18 + aimElevation * 0.60;
  const deckY = 0.135 * S;
  const rearEndZ = -0.68 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, axleY, axleZ, cheekThick, cheekHalfSpan, wheelX,
    trunnionY, trunnionZ, barrelL, rearLen, fwdLen, rBreech, rMid, rMuzzle, rBore,
    aimRad, deckY, rearEndZ, hasMarqueeAndAmmo: hasMarqueeAndAmmo ? 1 : 0
  });

  const matBarrel = makeMat('mat_cannon_barrel', 'primary_surface', {
    color: pal.primary, roughness: 0.38, metalness: 0.08, clearcoat: 0.32, clearcoatRoughness: 0.28, weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_cannon_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.44, metalness: 0.04, weathering: 'none'
  });
  const matWood = makeMat('mat_carriage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y', microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_cannon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
  });
  const matBore = makeMat('mat_cannon_bore', 'metal_hardware', {
    color: '#181C22', roughness: 0.84, metalness: 0.12
  });
  const matRope = makeMat('mat_fuse_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSpark = makeMat('mat_fuse_spark', 'emissive_core', {
    color: '#FFD166', roughness: 0.12, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.big_top_red;
    const gHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.primary);
    if (matByName.mat_cannon_cream) matByName.mat_cannon_cream.color.set(p.cream);
    if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_fuse_rope) matByName.mat_fuse_rope.color.set(p.rope);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_marquee_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, gHex, 1.55);
    }
    if (matByName.mat_fuse_spark) {
      setDayEmissive(matByName.mat_fuse_spark, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_fuse_spark, gHex, 1.85);
    }
  });

  const makeStarPoints = (outerR, innerR, pts = 5) => {
    const out = [];
    for (let i = 0; i < pts * 2; i++) {
      const ang = (i * Math.PI) / pts + Math.PI * 0.5;
      const r = i % 2 === 0 ? outerR : innerR;
      out.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    return out;
  };

  // ---- 1. Carriage Side Cheeks, Transoms & Rear Skid ----
  const cheekPts = [
    [0.32 * S, 0.28 * S],
    [0.24 * S, L.trunnionY + 0.04 * S],
    [-0.08 * S, L.trunnionY + 0.04 * S],
    [-0.22 * S, 0.50 * S],
    [-0.44 * S, 0.34 * S],
    [L.rearEndZ, 0.24 * S],
    [L.rearEndZ, 0.06 * S],
    [-0.24 * S, 0.14 * S],
    [0.28 * S, 0.18 * S]
  ];
  const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
    axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
  });
  let cheekLMesh = null;
  let cheekRMesh = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * L.cheekHalfSpan, 0, 0);
    animGroup.add(cheek);
    if (sx > 0) cheekLMesh = cheek;
    else cheekRMesh = cheek;

    const trunnionCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.018 * S, 0.055 * S, 0.145 * S, 0.014 * S, 2, 2.4));
    const trunnionCap = makeMesh(`carriage_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
    trunnionCap.position.set(sx * L.cheekHalfSpan, L.trunnionY + 0.048 * S, L.trunnionZ);
    animGroup.add(trunnionCap);
    trunnionCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [ri, rz, ry] of [[1, 0.22, 0.48], [2, -0.14, 0.42], [3, -0.38, 0.28], [4, -0.58, 0.16]]) {
      const rv = makeMesh(`cheek_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cheekHalfSpan + L.cheekThick * 0.5 + 0.004 * S), ry * S, rz * S);
      animGroup.add(rv);
    }
    rivetGeo.dispose();
  }
  cheekGeo.dispose();

  const innerSpan = L.cheekHalfSpan * 2 - L.cheekThick + 0.024 * S;
  const frontTransomGeo = makeRoundedBox(innerSpan, 0.12 * S, 0.14 * S, 0.016 * S, 2, 2.3);
  const frontTransom = markNamedPart(makeMesh('carriage_front_transom', frontTransomGeo, matWood));
  frontTransom.position.set(0, L.axleY + 0.04 * S, L.axleZ + 0.05 * S);
  animGroup.add(frontTransom);
  frontTransomGeo.dispose();

  const rearDeckGeo = makeRoundedBox(innerSpan, 0.072 * S, 0.56 * S, 0.014 * S, 2, 2.3);
  const rearDeck = markNamedPart(makeMesh('carriage_rear_deck', rearDeckGeo, matWood));
  rearDeck.position.set(0, L.deckY, -0.38 * S);
  animGroup.add(rearDeck);
  rearDeckGeo.dispose();

  const rearSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekHalfSpan * 2 + L.cheekThick + 0.02 * S, 0.08 * S, 0.15 * S, 0.016 * S, 2, 2.5));
  const rearSkid = markNamedPart(makeMesh('carriage_rear_skid', rearSkidGeo, matIron));
  rearSkid.position.set(0, 0.04 * S, L.rearEndZ + 0.055 * S);
  animGroup.add(rearSkid);
  rearSkidGeo.dispose();

  // Axle Beam
  const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelX * 2 + 0.06 * S, 0.082 * S, 0.082 * S, 0.018 * S, 2, 2.4));
  const axleBeam = markNamedPart(makeMesh('carriage_axle_beam', axleGeo, matIron));
  axleBeam.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleBeam);
  axleGeo.dispose();

  // ---- 2. Chunky Spoked Circus Wheels (Zeroed Rotary Pivots + Radial AO) ----
  const tireHalfW = L.wheelThick * 0.5;
  const rTireOut = L.rWheel;
  const rTireIn = L.rWheel - 0.028 * S;
  const rFelloeIn = L.rWheel - 0.078 * S;
  const tireGeo = makeLatheProfile([
    [rTireIn, -tireHalfW], [rTireOut, -tireHalfW * 0.92], [rTireOut, tireHalfW * 0.92],
    [rTireIn, tireHalfW], [rTireIn, -tireHalfW]
  ], 24);
  const felloeGeo = makeLatheProfile([
    [rFelloeIn, -tireHalfW * 0.86], [rTireIn + 0.006 * S, -tireHalfW * 0.86],
    [rTireIn + 0.006 * S, tireHalfW * 0.86], [rFelloeIn, tireHalfW * 0.86], [rFelloeIn, -tireHalfW * 0.86]
  ], 24);
  const hubGeo = makeLatheProfile([
    [0, -tireHalfW * 1.18], [0.085 * S, -tireHalfW * 1.18], [0.095 * S, -tireHalfW * 0.75],
    [0.095 * S, tireHalfW * 0.75], [0.078 * S, tireHalfW * 1.15], [0.045 * S, tireHalfW * 1.48], [0, tireHalfW * 1.54]
  ], 18);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const tireMesh = makeMesh(`wheel_tire_${tag}`, tireGeo, matWheelIron);
    tireMesh.rotation.z = rotZ;
    wheelPivot.add(tireMesh);

    const felloeMesh = makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood);
    felloeMesh.rotation.z = rotZ;
    wheelPivot.add(felloeMesh);

    const hubMesh = makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelBrass);
    hubMesh.rotation.z = rotZ;
    wheelPivot.add(hubMesh);

    for (let si = 0; si < 8; si++) {
      const ang = (si * Math.PI * 2) / 8;
      const pA = [0, Math.cos(ang) * 0.075 * S, Math.sin(ang) * 0.075 * S];
      const pB = [0, Math.cos(ang) * (rFelloeIn + 0.015 * S), Math.sin(ang) * (rFelloeIn + 0.015 * S)];
      makeStrutBetween(`wheel_spoke_${tag}_${si + 1}`, pA, pB, [0.018 * S, 0.014 * S], matWheelWood, {
        embed: 0.012 * S, radialSeg: 8, parent: wheelPivot
      });
    }
  }
  tireGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose();

  // ---- 3. Side Carnival Emblems, Pressure Gauge & Asymmetric Hardware ----
  const matCheekEmblem = makeCanvasDecal('mat_circus_cheek_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.primary;
    ctx2d.beginPath();
    ctx2d.roundRect(12, 16, w - 24, h - 32, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7C948';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAR', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  if (cheekLMesh) {
    mountSurfaceDecal('cheek_decal_l', cheekLMesh, matCheekEmblem, [0.28 * S, 0.13 * S], {
      face: '+x', offsetUV: [-0.14 * S, -0.06 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (cheekRMesh) {
    mountSurfaceDecal('cheek_decal_r', cheekRMesh, matCheekEmblem, [0.28 * S, 0.13 * S], {
      face: '-x', offsetUV: [0.14 * S, -0.06 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Right Cheek (-X): Launch Lever (Zeroed Hinge Pivot) + Circular Brass Pressure Gauge
  const leverOrigin = [-(L.cheekHalfSpan + L.cheekThick * 0.5 + 0.018 * S), L.axleY + 0.12 * S, -0.26 * S];
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.11 * S, 0.16 * S, 0.014 * S, 2, 2.4));
  const leverHousing = markNamedPart(makeMesh('launch_lever_housing', leverHousingGeo, matBrass));
  leverHousing.position.set(leverOrigin[0] + 0.010 * S, leverOrigin[1], leverOrigin[2]);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverOrigin, {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: aimElevation
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.18 - aimElevation * 0.45, 0, 0] });

  makeStrutBetween('launch_lever_rod', [0, 0, 0], [-0.032 * S, 0.24 * S, 0], [0.013 * S, 0.011 * S], matIron, {
    embed: 0.014 * S, radialSeg: 10, parent: leverOffset
  });
  const knobGeo = makeSmoothBlob(0.042 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, seed: 3 });
  const leverKnob = markNamedPart(makeMesh('launch_lever_knob', knobGeo, matBarrel));
  leverKnob.position.set(-0.032 * S, 0.255 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.024 * S], [0.058 * S, 0.032 * S], [0, 0.032 * S]
  ], 20);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = Math.PI * 0.5;
  gaugeBezel.position.set(-(L.cheekHalfSpan + L.cheekThick * 0.5 - 0.008 * S), L.axleY + 0.20 * S, -0.06 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D13647';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.8, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_face', gaugeBezel, matGaugeDial, [0.105 * S, 0.105 * S], {
    face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Left Cheek (+X): Elevation Crank Handwheel & Coiled Fuse Rope (Asymmetry Accent)
  const crankOrigin = [L.cheekHalfSpan + L.cheekThick * 0.5 + 0.036 * S, L.axleY + 0.18 * S, -0.14 * S];
  makeStrutBetween('crank_axle_pin', [L.cheekHalfSpan, crankOrigin[1], crankOrigin[2]], crankOrigin, 0.018 * S, matIron, {
    embed: 0.015 * S, radialSeg: 10, parent: animGroup
  });
  const crankRing = markNamedPart(makeMesh('elevation_crank_wheel', new THREE.TorusGeometry(0.088 * S, 0.016 * S, 10, 20), matBrass));
  crankRing.rotation.y = Math.PI * 0.5;
  crankRing.position.set(crankOrigin[0], crankOrigin[1], crankOrigin[2]);
  animGroup.add(crankRing);
  for (let ci = 0; ci < 4; ci++) {
    const a = (ci * Math.PI) / 2;
    makeStrutBetween(`crank_spoke_${ci + 1}`, crankOrigin, [
      crankOrigin[0], crankOrigin[1] + Math.cos(a) * 0.082 * S, crankOrigin[2] + Math.sin(a) * 0.082 * S
    ], 0.010 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  }
  const crankHandleGeo = makeRoundedBox(0.065 * S, 0.026 * S, 0.026 * S, 0.010 * S, 1, 2.2);
  const crankHandle = makeMesh('elevation_crank_handle', crankHandleGeo, matWood);
  crankHandle.position.set(crankOrigin[0] + 0.034 * S, crankOrigin[1] + 0.088 * S, crankOrigin[2]);
  animGroup.add(crankHandle);
  crankHandleGeo.dispose();

  const ropeCoilPts = [];
  for (let ri = 0; ri < 14; ri++) {
    const t = ri / 13;
    const ang = t * Math.PI * 2;
    ropeCoilPts.push([
      L.cheekHalfSpan + L.cheekThick * 0.5 + 0.022 * S + Math.sin(ang * 2) * 0.008 * S,
      L.axleY + 0.02 * S + Math.cos(ang) * 0.075 * S,
      -0.44 * S + Math.sin(ang) * 0.068 * S
    ]);
  }
  const ropeCoilGeo = makeTaperedTube(ropeCoilPts, 0.015 * S, 20, 8, { closed: true });
  const ropeCoil = markNamedPart(makeMesh('carriage_fuse_coil', ropeCoilGeo, matRope));
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // ---- 4. Aimable Hollow Circus Cannon Barrel (Zeroed Trunnion Pivot + Pitch Offset) ----
  const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 8] },
    defaultOpenRatio: aimElevation
  }));
  const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_pitch_offset', { rot: [-L.aimRad, 0, 0] });

  // Watertight Hollow Barrel Lathe (+Y mapped to +Z via rotation.x = +PI/2)
  const boreDepth = L.fwdLen * 0.72;
  const barrelProfile = [
    [0, -L.rearLen],
    [L.rBreech * 0.72, -L.rearLen],
    [L.rBreech, -L.rearLen * 0.76],
    [L.rBreech * 0.98, -L.rearLen * 0.15],
    [L.rMid * 1.06, L.fwdLen * 0.12],
    [L.rMid * 0.96, L.fwdLen * 0.58],
    [L.rMid * 1.02, L.fwdLen * 0.80],
    [L.rMuzzle * 0.96, L.fwdLen * 0.92],
    [L.rMuzzle, L.fwdLen * 0.97],
    [L.rMuzzle * 0.95, L.fwdLen],
    [L.rBore * 1.08, L.fwdLen],
    [L.rBore, L.fwdLen * 0.94],
    [L.rBore * 0.92, L.fwdLen - boreDepth],
    [0, L.fwdLen - boreDepth]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 28);
  const barrelMesh = markNamedPart(makeMesh('cannon_barrel_body', barrelGeo, matBarrel));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Dark Interior Bore Liner Sleeve (distinct recessed depth)
  const boreCapGeo = makeLatheProfile([
    [0, L.fwdLen - boreDepth + 0.006 * S],
    [L.rBore * 0.88, L.fwdLen - boreDepth + 0.006 * S],
    [L.rBore * 0.94, L.fwdLen * 0.88],
    [L.rBore * 0.90, L.fwdLen * 0.88],
    [0, L.fwdLen - boreDepth + 0.012 * S]
  ], 20);
  const boreCap = makeMesh('cannon_bore_liner', boreCapGeo, matBore, false);
  boreCap.rotation.x = Math.PI * 0.5;
  barrelOffset.add(boreCap);
  boreCapGeo.dispose();

  // Raised Cream Carnival Stripe Bands (proud by +0.008*S to prevent Z-fighting)
  const stripeSpecs = [
    { z0: -L.rearLen * 0.52, z1: -L.rearLen * 0.24, r0: L.rBreech + 0.008 * S, r1: L.rBreech * 0.985 + 0.008 * S },
    { z0: L.fwdLen * 0.22, z1: L.fwdLen * 0.44, r0: L.rMid * 1.035 + 0.008 * S, r1: L.rMid * 0.99 + 0.008 * S },
    { z0: L.fwdLen * 0.62, z1: L.fwdLen * 0.78, r0: L.rMid * 0.985 + 0.008 * S, r1: L.rMid * 1.02 + 0.008 * S }
  ];
  stripeSpecs.forEach((st, idx) => {
    const rInner = Math.min(st.r0, st.r1) - 0.016 * S;
    const sGeo = makeLatheProfile([
      [rInner, st.z0], [st.r0, st.z0 + 0.006 * S], [st.r1, st.z1 - 0.006 * S], [rInner, st.z1], [rInner, st.z0]
    ], 26);
    const sMesh = makeMesh(`barrel_cream_stripe_${idx + 1}`, sGeo, matCream);
    sMesh.rotation.x = Math.PI * 0.5;
    barrelOffset.add(sMesh);
    sGeo.dispose();
  });

  // Chunky Brass Barrel Reinforcement Hoops & Muzzle Crown
  const hoopSpecs = [
    { z: -L.rearLen * 0.72, r: L.rBreech + 0.018 * S, w: 0.048 * S },
    { z: L.fwdLen * 0.14, r: L.rMid * 1.06 + 0.018 * S, w: 0.052 * S },
    { z: L.fwdLen * 0.54, r: L.rMid * 0.97 + 0.018 * S, w: 0.046 * S },
    { z: L.fwdLen * 0.95, r: L.rMuzzle + 0.016 * S, w: 0.058 * S }
  ];
  hoopSpecs.forEach((hp, idx) => {
    const hw = hp.w * 0.5;
    const hGeo = makeLatheProfile([
      [hp.r - 0.022 * S, hp.z - hw], [hp.r, hp.z - hw * 0.78], [hp.r, hp.z + hw * 0.78],
      [hp.r - 0.022 * S, hp.z + hw], [hp.r - 0.022 * S, hp.z - hw]
    ], 26);
    const hMesh = markNamedPart(makeMesh(`barrel_brass_hoop_${idx + 1}`, hGeo, matBrass));
    hMesh.rotation.x = Math.PI * 0.5;
    barrelOffset.add(hMesh);
    hGeo.dispose();
  });

  // Sculpted 5-Point Brass Carnival Stars on Barrel Flanks & Top
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPoints(0.068 * S, 0.030 * S, 5), 0.024 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const starPlacements = [
    { name: 'barrel_star_top', pos: [0, L.rMid * 1.02 + 0.012 * S, L.fwdLen * 0.33], rot: [-Math.PI * 0.5, 0, 0] },
    { name: 'barrel_star_l', pos: [L.rMid * 1.02 + 0.012 * S, 0, L.fwdLen * 0.33], rot: [0, Math.PI * 0.5, 0] },
    { name: 'barrel_star_r', pos: [-(L.rMid * 1.02 + 0.012 * S), 0, L.fwdLen * 0.33], rot: [0, -Math.PI * 0.5, 0] }
  ];
  for (const sp of starPlacements) {
    const sm = makeMesh(sp.name, starGeo, matBrass);
    sm.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    sm.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
    barrelOffset.add(sm);
  }
  starGeo.dispose();

  // Trunnion Shaft Bridging Barrel into Cheek Caps
  makeStrutBetween('barrel_trunnion_shaft', [-(L.cheekHalfSpan + 0.02 * S), 0, 0], [L.cheekHalfSpan + 0.02 * S, 0, 0], 0.044 * S, matBrass, {
    embed: 0.01 * S, radialSeg: 14, parent: barrelOffset
  });

  // Rear Breech Cascabel Pommel & Lit Carnival Fuse
  const cascabelGeo = makeLatheProfile([
    [0, -L.rearLen - 0.115 * S], [0.052 * S, -L.rearLen - 0.105 * S], [0.068 * S, -L.rearLen - 0.068 * S],
    [0.036 * S, -L.rearLen - 0.028 * S], [0.062 * S, -L.rearLen + 0.015 * S], [0, -L.rearLen + 0.015 * S]
  ], 18);
  const cascabel = markNamedPart(makeMesh('barrel_breech_cascabel', cascabelGeo, matBrass));
  cascabel.rotation.x = Math.PI * 0.5;
  barrelOffset.add(cascabel);
  cascabelGeo.dispose();

  const fuseBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.056 * S, 0.012 * S, 1, 2.4));
  const fuseBoss = makeMesh('barrel_fuse_boss', fuseBossGeo, matBrass);
  fuseBoss.position.set(0, L.rBreech - 0.004 * S, -L.rearLen * 0.62);
  barrelOffset.add(fuseBoss);
  fuseBossGeo.dispose();

  const fusePts = [
    [0, L.rBreech + 0.012 * S, -L.rearLen * 0.62],
    [0.012 * S, L.rBreech + 0.085 * S, -L.rearLen * 0.68],
    [-0.018 * S, L.rBreech + 0.135 * S, -L.rearLen * 0.78],
    [0.014 * S, L.rBreech + 0.165 * S, -L.rearLen * 0.88]
  ];
  const fuseCordGeo = makeTaperedTube(fusePts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8);
  const fuseCord = markNamedPart(makeMesh('barrel_fuse_cord', fuseCordGeo, matRope));
  barrelOffset.add(fuseCord);
  fuseCordGeo.dispose();

  const sparkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPoints(0.036 * S, 0.016 * S, 6), 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const sparkTip = markNamedPart(makeMesh('barrel_fuse_spark', sparkGeo, matSpark, false));
  sparkTip.position.set(fusePts[3][0], fusePts[3][1], fusePts[3][2]);
  sparkTip.rotation.set(0.35, 0.5, 0.2);
  barrelOffset.add(sparkTip);
  sparkGeo.dispose();

  // ---- 5. Structure Knob: Carnival Marquee Lights, Rear Star Plinth & Ammo Rack ----
  if (hasMarqueeAndAmmo) {
    // Side Cheek Marquee Light Rails (outside barrel sweep envelope)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.42 * S, 0.008 * S, 1, 2.4));
    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const railX = sx * (L.cheekHalfSpan + L.cheekThick * 0.5 + 0.012 * S);
      const rail = markNamedPart(makeMesh(`marquee_light_rail_${tag}`, railGeo, matBrass));
      rail.position.set(railX, L.axleY + 0.02 * S, -0.22 * S);
      rail.rotation.x = 0.24;
      animGroup.add(rail);

      for (let bi = 0; bi < 4; bi++) {
        const bz = -0.37 * S + bi * 0.10 * S;
        const by = L.axleY + 0.02 * S - (bz + 0.22 * S) * Math.sin(0.24);
        const bulb = makeMesh(`marquee_bulb_${tag}_${bi + 1}`, bulbGeo, matBulb, false);
        bulb.position.set(railX + sx * 0.016 * S, by, bz);
        animGroup.add(bulb);
      }
    }
    railGeo.dispose();

    // Rear Ammo Tray & Analytical 3-Ball Stunt Cannonball Pyramid (clear of breech sweep)
    const trayW = innerSpan - 0.06 * S;
    const trayH = 0.055 * S;
    const trayD = 0.22 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
    const ammoTray = markNamedPart(makeMesh('rear_ammo_tray', trayGeo, matIron));
    ammoTray.position.set(0, L.deckY + 0.036 * S + trayH * 0.5 - 0.006 * S, -0.54 * S);
    animGroup.add(ammoTray);
    trayGeo.dispose();

    const rBall = 0.068 * S;
    const ballBaseY = L.deckY + 0.036 * S + 0.018 * S + rBall;
    const ballGeo = makeSmoothBlob(rBall, { wSeg: 14, hSeg: 10, amp: 0.015, freq: 2.0, seed: 11 });
    const ballPositions = [
      [-rBall * 1.04, ballBaseY, -0.54 * S],
      [rBall * 1.04, ballBaseY, -0.54 * S],
      [0, ballBaseY + rBall * 1.62, -0.54 * S]
    ];
    ballPositions.forEach((bp, bi) => {
      const bm = makeMesh(`stunt_cannonball_${bi + 1}`, ballGeo, bi === 2 ? matBrass : matIron);
      bm.position.set(bp[0], bp[1], bp[2]);
      animGroup.add(bm);
    });
    ballGeo.dispose();

    // Rear Carnival Star Plaque (strictly behind breech at z = rearEndZ)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.032 * S, 0.012 * S, 2, 2.3));
    const rearPlaque = markNamedPart(makeMesh('rear_marquee_plaque', plaqueGeo, matBrass));
    rearPlaque.position.set(0, 0.19 * S, L.rearEndZ - 0.010 * S);
    animGroup.add(rearPlaque);
    plaqueGeo.dispose();

    const matRearSign = makeCanvasDecal('mat_rear_marquee_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1D12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F7C948';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF4DF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOOM!', w * 0.5, h * 0.54, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15 });
    mountSurfaceDecal('rear_marquee_decal', rearPlaque, matRearSign, [0.26 * S, 0.105 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const bx of [-0.13 * S, 0, 0.13 * S]) {
      const topBulb = makeMesh(`rear_plaque_bulb_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, bulbGeo, matBulb, false);
      topBulb.position.set(bx, 0.272 * S, L.rearEndZ - 0.010 * S);
      animGroup.add(topBulb);
    }
    bulbGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('muzzle_fx', barrelOffset, [0, 0, L.fwdLen + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'projectile']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.06 * S, -0.54 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, 0.28 * S, L.rearEndZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cannon_carriage',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(barrelOffset, {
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