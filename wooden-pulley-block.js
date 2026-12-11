// Asset: wooden_pulley_block | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism (rotor_pivot + swivel_pivot)
// Proportions: Sculpted ovoid wooden cheeks, forged iron straps, deep-grooved brass sheave(s), swivel hook & braided hemp rope

export const meta = {
  id: 'wooden_pulley_block',
  name: 'Wooden Pulley Block',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'hoist_rigging', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['pulley', 'block', 'wooden', 'hoist', 'rigging', 'dockyard', 'steampunk', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Upper forged swivel hook saddle for attaching overhead crane chains or beam rings',
    port_b: 'Lower forged becket eye for attaching cargo slings, ropes, or counterweight loads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dockyard_oak',
      options: ['dockyard_oak', 'dark_ironwood', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheaveCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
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
      label: 'Dockyard Oak Single Block',
      values: { colorway: 'dockyard_oak', accentColor: '', sheaveCount: 1, hasRope: true, blockHeight: 0.52, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrung Block',
      values: { colorway: 'dark_ironwood', accentColor: '', sheaveCount: 1, hasRope: false, blockHeight: 0.42, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Double Tackle Block',
      values: { colorway: 'gilded_brass', accentColor: '', sheaveCount: 2, hasRope: true, blockHeight: 0.62, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Double Block',
      values: { colorway: 'dark_ironwood', accentColor: '#FF9E2C', sheaveCount: 2, hasRope: true, blockHeight: 0.54, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brass Twin Sheave Frame',
      values: { colorway: 'gilded_brass', accentColor: '#00E5FF', sheaveCount: 2, hasRope: false, blockHeight: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_dockyard_winch',
    'wooden_cargo_sling_crate',
    'forged_anchor_chain_hook',
    'steampunk_overhead_gantry_beam'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dockyard_oak', 'dark_ironwood', 'gilded_brass'], 'dockyard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheaveCount = clampInt(options.sheaveCount, 1, 2, 1);
  const hasRope = options.hasRope !== undefined ? Boolean(options.hasRope) : true;
  const blockHeight = clamp(options.blockHeight, 0.42, 0.64, 0.52);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheaveCount, hasRope, blockHeight, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    dockyard_oak:  { wood: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', sheave: '#C6923A', rope: '#C8A878', glow: '#FF9E2C' },
    dark_ironwood: { wood: '#5E3D26', iron: '#2C323B', brass: '#B8C4D0', sheave: '#8E99A8', rope: '#B59B72', glow: '#00E5FF' },
    gilded_brass:  { wood: '#7D4E2B', iron: '#433830', brass: '#E6B84C', sheave: '#D9A738', rope: '#D4BA8A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.dockyard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cheekH = blockHeight * S;
  const cheekHalfH = cheekH * 0.5;
  const cheekHalfD = cheekH * 0.36;
  const cheekThick = 0.048 * S;
  const midCheekThick = 0.036 * S;
  const sheaveThick = 0.068 * S;
  const slotGap = sheaveThick + 0.022 * S;
  const outerCheekX = sheaveCount === 2
    ? midCheekThick * 0.5 + slotGap + cheekThick * 0.5
    : slotGap * 0.5 + cheekThick * 0.5;
  const sheaveOffsetX = sheaveCount === 2 ? (midCheekThick * 0.5 + slotGap * 0.5) : 0;
  const strapThick = 0.022 * S;
  const strapW = 0.095 * S;
  const outerStrapX = outerCheekX + cheekThick * 0.5 + strapThick * 0.5 - 0.004 * S;
  const totalSpanX = (outerStrapX + strapThick * 0.5) * 2;
  const becketH = 0.145 * S;
  const axleY = becketH + cheekHalfH;
  const rSheave = cheekHalfD * 0.86;
  const rGroove = rSheave * 0.72;
  const rHub = rSheave * 0.34;
  const rAxle = 0.026 * S;
  const rRope = 0.021 * S;
  const crownY = axleY + cheekHalfH + 0.018 * S;
  const baseY = axleY - cheekHalfH - 0.016 * S;
  const topSwivelY = crownY + 0.044 * S;
  const hookSaddleY = topSwivelY + 0.175 * S;
  const becketEyeY = 0.055 * S;

  const L = strictLayout({
    S, cheekH, cheekHalfH, cheekHalfD, cheekThick, midCheekThick, sheaveThick, slotGap,
    outerCheekX, sheaveOffsetX, strapThick, strapW, outerStrapX, totalSpanX, becketH,
    axleY, rSheave, rGroove, rHub, rAxle, rRope, crownY, baseY, topSwivelY, hookSaddleY, becketEyeY
  });

  const matWood = makeMat('mat_pulley_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_pulley_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pulley_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSheave = makeMat('mat_pulley_sheave', 'metal_hardware', {
    color: pal.sheave, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_x'
  });
  const matRope = makeMat('mat_pulley_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_pulley_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dockyard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pulley_wood) matByName.mat_pulley_wood.color.set(p.wood);
    if (matByName.mat_pulley_iron) matByName.mat_pulley_iron.color.set(p.iron);
    if (matByName.mat_pulley_brass) matByName.mat_pulley_brass.color.set(p.brass);
    if (matByName.mat_pulley_sheave) matByName.mat_pulley_sheave.color.set(p.sheave);
    if (matByName.mat_pulley_rope) matByName.mat_pulley_rope.color.set(p.rope);
    if (matByName.mat_pulley_beacon) {
      matByName.mat_pulley_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_pulley_beacon, gHex, 0.20);
      setNightEmissive(matByName.mat_pulley_beacon, gHex, 1.45);
    }
  });

  // 1. Primary Wooden Cheek Shells (left, right, and center septum for double sheave)
  const cheekPts = [
    [-L.cheekHalfD * 0.44, -L.cheekHalfH],
    [ L.cheekHalfD * 0.44, -L.cheekHalfH],
    [ L.cheekHalfD,        -L.cheekHalfH * 0.32],
    [ L.cheekHalfD,         L.cheekHalfH * 0.32],
    [ L.cheekHalfD * 0.44,  L.cheekHalfH],
    [-L.cheekHalfD * 0.44,  L.cheekHalfH],
    [-L.cheekHalfD,         L.cheekHalfH * 0.32],
    [-L.cheekHalfD,        -L.cheekHalfH * 0.32]
  ];
  const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekThick, 0.011 * S, {
    axis: 'x', cornerRadius: 0.044 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
  });
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`pulley_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sgn * L.outerCheekX, L.axleY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  if (sheaveCount === 2) {
    const midGeo = makeBeveledExtrude(cheekPts, L.midCheekThick, 0.008 * S, {
      axis: 'x', cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
    });
    const midCheek = markNamedPart(makeMesh('pulley_cheek_mid', midGeo, matWood));
    midCheek.position.set(0, L.axleY, 0);
    animGroup.add(midCheek);
    midGeo.dispose();
  }

  // 2. Forged Iron Outer Straps, Crown Yoke, Base Yoke & Domed Rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapThick, L.cheekH + 0.036 * S, L.strapW, 0.007 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const bushingGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.042 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  bushingGeo.rotateZ(-Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`pulley_strap_${sideTag}`, strapGeo, matIron));
    strap.position.set(sgn * L.outerStrapX, L.axleY, 0);
    animGroup.add(strap);

    const bushing = makeMesh(`pulley_bushing_${sideTag}`, bushingGeo, matBrass);
    bushing.position.set(sgn * (L.outerStrapX + L.strapThick * 0.42), L.axleY, 0);
    if (sgn < 0) bushing.rotation.y = Math.PI;
    animGroup.add(bushing);

    for (const [rIdx, ry] of [[1, L.cheekHalfH * 0.62], [2, -L.cheekHalfH * 0.62]]) {
      for (const [rzIdx, rz] of [[1, L.strapW * 0.24], [2, -L.strapW * 0.24]]) {
        const rivet = makeMesh(`pulley_rivet_${sideTag}_${rIdx}_${rzIdx}`, rivetGeo, matBrass);
        rivet.position.set(sgn * (L.outerStrapX + L.strapThick * 0.48), L.axleY + ry, rz);
        animGroup.add(rivet);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();
  bushingGeo.dispose();

  const crownYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpanX + 0.012 * S, 0.068 * S, L.strapW + 0.018 * S, 0.012 * S, 2, 2.45));
  const crownYoke = markNamedPart(makeMesh('pulley_crown_yoke', crownYokeGeo, matIron));
  crownYoke.position.set(0, L.crownY, 0);
  animGroup.add(crownYoke);
  crownYokeGeo.dispose();

  const baseYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpanX + 0.012 * S, 0.056 * S, L.strapW + 0.016 * S, 0.011 * S, 2, 2.45));
  const baseYoke = markNamedPart(makeMesh('pulley_base_yoke', baseYokeGeo, matIron));
  baseYoke.position.set(0, L.baseY, 0);
  animGroup.add(baseYoke);
  baseYokeGeo.dispose();

  // Brass load-rating nameplate decal on front face of crown yoke
  const plateLabel = sheaveCount === 2 ? '4T TWIN' : '2T LOAD';
  const matPlateDecal = makeCanvasDecal('mat_pulley_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(plateLabel, w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('pulley_load_plate', crownYoke, matPlateDecal, [Math.min(L.totalSpanX * 0.72, 0.16 * S), 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized night-mode inspection marker stud on rear/top shoulder of crown yoke
  const beaconBezelGeo = makeLatheProfile([[0.022 * S, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const beaconBezel = makeMesh('pulley_marker_bezel', beaconBezelGeo, matBrass);
  beaconBezel.rotation.x = -Math.PI * 0.5;
  beaconBezel.position.set(0, L.crownY, -(L.strapW + 0.018 * S) * 0.5 - 0.002 * S);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLens = markNamedPart(makeMesh('pulley_marker_lens', new THREE.SphereGeometry(0.014 * S, 10, 8), matBeacon, false));
  beaconLens.position.set(0, L.crownY, -(L.strapW + 0.018 * S) * 0.5 - 0.016 * S);
  animGroup.add(beaconLens);

  // 3. Through-Axle Pin, Hex Bolt Head, Castle Nut & Asymmetric Cotter Key
  const axleLen = L.totalSpanX + 0.064 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [L.rAxle, -axleLen * 0.5], [L.rAxle, axleLen * 0.5], [0, axleLen * 0.5]
  ], 14);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axleShaft = markNamedPart(makeMesh('pulley_axle_shaft', axleGeo, matIron));
  axleShaft.position.set(0, L.axleY, 0);
  animGroup.add(axleShaft);
  axleGeo.dispose();

  const hexPts = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * 0.038 * S, Math.sin(a) * 0.038 * S];
  });
  const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const boltHead = makeMesh('pulley_axle_bolt_r', hexGeo, matIron);
  boltHead.position.set(-L.totalSpanX * 0.5 - 0.022 * S, L.axleY, 0);
  animGroup.add(boltHead);
  const castleNut = makeMesh('pulley_axle_nut_l', hexGeo, matBrass);
  castleNut.position.set(L.totalSpanX * 0.5 + 0.022 * S, L.axleY, 0);
  animGroup.add(castleNut);
  hexGeo.dispose();

  const cotterGeo = makeTaperedTube([
    [0, -0.042 * S, 0], [0, 0.036 * S, 0], [0.006 * S, 0.048 * S, 0.014 * S]
  ], 0.0055 * S, 10, 8);
  const cotterPin = makeMesh('pulley_cotter_pin', cotterGeo, matBrass);
  cotterPin.position.set(L.totalSpanX * 0.5 + 0.036 * S, L.axleY, 0);
  animGroup.add(cotterPin);
  cotterGeo.dispose();

  // 4. Rotary Sheave Wheel(s) on Centered rotor_pivot (X-axis spin, radial_x AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pulley_sheave',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const halfW = L.sheaveThick * 0.5;
  const webW = halfW * 0.55;
  const rimEdge = halfW * 0.72;
  const grooveHalf = halfW * 0.34;
  const sheaveGeo = makeLatheProfile([
    [0, -halfW],
    [L.rHub, -halfW],
    [L.rHub, -webW],
    [L.rGroove * 0.94, -webW],
    [L.rSheave, -halfW],
    [L.rSheave, -rimEdge],
    [L.rGroove, -grooveHalf],
    [L.rGroove,  grooveHalf],
    [L.rSheave,  rimEdge],
    [L.rSheave,  halfW],
    [L.rGroove * 0.94, webW],
    [L.rHub, webW],
    [L.rHub, halfW],
    [0, halfW]
  ], 24);
  sheaveGeo.rotateZ(Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(L.sheaveThick * 0.72, (L.rGroove - L.rHub * 0.7) * 0.95, 0.018 * S, 0.004 * S, 1, 2.5);
  const sheaveXs = sheaveCount === 2 ? [-L.sheaveOffsetX, L.sheaveOffsetX] : [0];
  for (const [sIdx, sx] of sheaveXs.entries()) {
    const tag = sheaveCount === 2 ? (sx > 0 ? 'l' : 'r') : 'main';
    const sheaveMesh = markNamedPart(makeMesh(`pulley_sheave_${tag}`, sheaveGeo, matSheave));
    sheaveMesh.position.set(sx, 0, 0);
    rotorPivot.add(sheaveMesh);

    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const rMid = (L.rHub + L.rGroove) * 0.5;
      const spoke = makeMesh(`pulley_spoke_${sIdx + 1}_${k + 1}`, spokeGeo, matIron);
      spoke.position.set(sx, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.x = ang;
      rotorPivot.add(spoke);
    }
  }
  sheaveGeo.dispose();
  spokeGeo.dispose();

  // 5. Top Swivel Collar & Forged Lifting Hook (swivel_pivot around Y)
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.topSwivelY, 0], {
    role: 'hook_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const collarGeo = makeLatheProfile([
    [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.048 * S, 0.008 * S],
    [0.036 * S, 0.024 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const swivelCollar = markNamedPart(makeMesh('pulley_swivel_collar', collarGeo, matBrass));
  swivelPivot.add(swivelCollar);
  collarGeo.dispose();

  const hookPts = [
    [0, 0.024 * S, 0],
    [0, 0.072 * S, 0.004 * S],
    [0, 0.112 * S, -0.048 * S],
    [0, 0.175 * S, -0.068 * S],
    [0, 0.236 * S, -0.022 * S],
    [0, 0.244 * S, 0.044 * S],
    [0, 0.198 * S, 0.078 * S],
    [0, 0.156 * S, 0.068 * S]
  ];
  const hookRadii = [0.022 * S, 0.021 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.019 * S, 0.015 * S, 0.011 * S];
  const hookGeo = makeTaperedTube(hookPts, hookRadii, 22, 12, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('pulley_lifting_hook', hookGeo, matIron));
  swivelPivot.add(hookMesh);
  hookGeo.dispose();

  const latchStrut = makeStrutBetween(
    'pulley_hook_latch',
    [0, 0.078 * S, 0.006 * S],
    [0, 0.162 * S, 0.064 * S],
    [0.009 * S, 0.006 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: swivelPivot }
  );
  markNamedPart(latchStrut);

  // 6. Bottom Forged Becket Clevis Eye (rests cleanly on y = 0 via bottom-only)
  const becketPts = [
    [-0.046 * S, L.baseY + 0.012 * S, 0],
    [-0.052 * S, 0.062 * S, 0],
    [-0.034 * S, 0.020 * S, 0],
    [ 0,         0.014 * S, 0],
    [ 0.034 * S, 0.020 * S, 0],
    [ 0.052 * S, 0.062 * S, 0],
    [ 0.046 * S, L.baseY + 0.012 * S, 0]
  ];
  const becketGeo = makeTaperedTube(becketPts, 0.016 * S, 18, 10, { capEnds: true });
  const becketEye = markNamedPart(makeMesh('pulley_becket_eye', becketGeo, matIron));
  animGroup.add(becketEye);
  becketGeo.dispose();

  const becketPin = makeStrutBetween(
    'pulley_becket_pin',
    [-0.064 * S, 0.062 * S, 0],
    [ 0.064 * S, 0.062 * S, 0],
    0.011 * S,
    matBrass,
    { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(becketPin);

  // 7. Braided Hemp Rope Wrap & Brass Whipping Ferrules (Structure Knob)
  if (hasRope) {
    const rTrack = L.rGroove + L.rRope * 0.80;
    const ferruleGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rRope * 1.18, -0.022 * S], [L.rRope * 1.24, 0], [L.rRope * 1.18, 0.022 * S], [0, 0.022 * S]
    ], 12);
    for (const [rIdx, rx] of sheaveXs.entries()) {
      const ropePts = [];
      ropePts.push([rx, 0.065 * S, rTrack]);
      ropePts.push([rx, L.axleY - 0.05 * S, rTrack]);
      const arcSteps = 10;
      for (let i = 0; i <= arcSteps; i++) {
        const a = (i / arcSteps) * Math.PI;
        ropePts.push([rx, L.axleY + Math.sin(a) * rTrack, Math.cos(a) * rTrack]);
      }
      ropePts.push([rx, L.axleY - 0.05 * S, -rTrack]);
      ropePts.push([rx, 0.085 * S, -rTrack]);

      const ropeGeo = makeTaperedTube(ropePts, L.rRope, 32, 10, { capEnds: true });
      const ropeMesh = markNamedPart(makeMesh(`pulley_hemp_rope_${rIdx + 1}`, ropeGeo, matRope));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();

      const ferFront = makeMesh(`pulley_rope_ferrule_f_${rIdx + 1}`, ferruleGeo, matBrass);
      ferFront.position.set(rx, 0.082 * S, rTrack);
      animGroup.add(ferFront);

      const ferBack = makeMesh(`pulley_rope_ferrule_b_${rIdx + 1}`, ferruleGeo, matBrass);
      ferBack.position.set(rx, 0.102 * S, -rTrack);
      animGroup.add(ferBack);
    }
    ferruleGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('port_a', swivelPivot, [0, L.hookSaddleY - L.topSwivelY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('port_b', animGroup, [0, L.becketEyeY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_pulley_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}