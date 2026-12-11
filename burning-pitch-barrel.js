// Asset: burning_pitch_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow-top oak stave cask with forged iron hoops, optional tripod fire-cradle,
// viscous molten pitch pool, asymmetric overflowing tar drips, and sculpted multi-tongue flames.

export const meta = {
  id: 'burning_pitch_barrel',
  name: 'Burning Pitch Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'barrel', 'pitch', 'fire', 'hazard', 'medieval', 'siege', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim center of the barrel for rising smoke, fire, or status VFX emitters',
    interior_socket: 'Molten pitch pool surface inside the open barrel cavity for bubbling VFX',
    slot_1: 'Front iron hoop mount point for dungeon warning tags or hanging gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charred_oak',
      options: ['charred_oak', 'alchemical_green', 'ironbound_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasIronStand: {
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
      label: 'Siege Pitch Barrel',
      values: {
        colorway: 'charred_oak',
        accentColor: '',
        barrelHeight: 0.94,
        hoopCount: 3,
        hasIronStand: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Floor Keg Hazard',
      values: {
        colorway: 'ironbound_siege',
        accentColor: '',
        barrelHeight: 0.74,
        hoopCount: 2,
        hasIronStand: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Rampart Cauldron',
      values: {
        colorway: 'charred_oak',
        accentColor: '#FF6B1A',
        barrelHeight: 1.14,
        hoopCount: 4,
        hasIronStand: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Wildfire Alchemist Vat',
      values: {
        colorway: 'alchemical_green',
        accentColor: '#39FF14',
        barrelHeight: 0.98,
        hoopCount: 3,
        hasIronStand: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Ironbound Cask',
      values: {
        colorway: 'ironbound_siege',
        accentColor: '#FF3B6B',
        barrelHeight: 1.06,
        hoopCount: 4,
        hasIronStand: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'wall_mounted_torch',
    'iron_brazier_stand',
    'explosive_powder_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charred_oak', 'alchemical_green', 'ironbound_siege'], 'charred_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.74, 1.18, 0.94);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasIronStand = options.hasIronStand !== undefined ? Boolean(options.hasIronStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasIronStand, nightMode, scale: scaleVal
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
    charred_oak: {
      wood: '#85532E',
      charred: '#3A281E',
      iron: '#3A404A',
      brass: '#D4A24C',
      pitch: '#1C1B22',
      flameCore: '#FFE066',
      flameOuter: '#FF7A1A',
      pitchGlow: '#B83A0E'
    },
    alchemical_green: {
      wood: '#5E4A36',
      charred: '#2A2D26',
      iron: '#364148',
      brass: '#C5B05A',
      pitch: '#14241A',
      flameCore: '#C8FF5A',
      flameOuter: '#32D94E',
      pitchGlow: '#1B8C36'
    },
    ironbound_siege: {
      wood: '#694228',
      charred: '#2E231D',
      iron: '#2E343E',
      brass: '#B88940',
      pitch: '#18181E',
      flameCore: '#FFD25A',
      flameOuter: '#FF5420',
      pitchGlow: '#9E2B14'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charred_oak;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = pal.flameCore;
  const pitchGlowHex = resolveHex(accentColor, pal.pitchGlow);

  const S = scaleVal;
  const standH = hasIronStand ? 0.115 * S : 0;
  const barrelH = barrelHeight * S;
  const rBase = 0.255 * S;
  const rBelly = 0.325 * S;
  const rRim = 0.275 * S;
  const wallThick = 0.034 * S;
  const pitchY = standH + barrelH - 0.095 * S;
  const hoopThick = 0.015 * S;
  const hoopH = 0.046 * S;

  const L = strictLayout({
    S, standH, barrelH, rBase, rBelly, rRim, wallThick, pitchY, hoopThick, hoopH,
    hoopCount, hasIronStand
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const endR = L.rBase * (1 - t) + L.rRim * t;
    const bulge = Math.sin(t * Math.PI);
    return endR + (L.rBelly - (L.rBase + L.rRim) * 0.5) * Math.pow(bulge, 0.85);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCharred = makeMat('mat_barrel_charred', 'wood_natural', {
    color: pal.charred,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPitch = makeMat('mat_molten_pitch', 'primary_surface', {
    color: pal.pitch,
    roughness: 0.14,
    metalness: 0.10,
    surfaceFinish: 'glossy',
    emissive: pitchGlowHex,
    emissiveIntensity: nightMode ? 0.52 : 0.12,
    dayEmissive: pitchGlowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pitchGlowHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.26,
    metalness: 0.02,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.45 : 0.52,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.52,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 1.75 : 0.72,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.72,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charred_oak;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const pGlow = rHex(applied.accentColor, p.pitchGlow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_charred) matByName.mat_barrel_charred.color.set(p.charred);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_molten_pitch) {
      matByName.mat_molten_pitch.color.set(p.pitch);
      setDayEmissive(matByName.mat_molten_pitch, pGlow, 0.12);
      setNightEmissive(matByName.mat_molten_pitch, pGlow, 0.52);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_flame_outer, fOuter, 0.52);
      setNightEmissive(matByName.mat_flame_outer, fOuter, 1.45);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.72);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.75);
    }
  });

  const barrelBodyGroup = makeGroup('barrel_body_group');
  animGroup.add(barrelBodyGroup);

  const profilePts = [[0, L.standH]];
  const outerSteps = 10;
  for (let i = 0; i <= outerSteps; i++) {
    const u = i / outerSteps;
    const r = evalBarrelR(u);
    const y = L.standH + u * L.barrelH;
    profilePts.push([r, y]);
  }
  profilePts.push([L.rRim - L.wallThick * 0.28, L.standH + L.barrelH + 0.008 * S]);
  profilePts.push([L.rRim - L.wallThick, L.standH + L.barrelH - 0.004 * S]);
  profilePts.push([L.rRim - L.wallThick * 1.04, L.pitchY - 0.045 * S]);
  profilePts.push([0, L.pitchY - 0.045 * S]);

  const caskGeo = makeLatheProfile(profilePts, lodSeg(22, 14), null, 38);
  const caskMesh = markNamedPart(makeMesh('barrel_cask_body', caskGeo, matWood));
  barrelBodyGroup.add(caskMesh);
  caskGeo.dispose();

  const staveCount = 10;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + (rand() - 0.5) * 0.03;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = 0.04 + (k / 6) * 0.91;
      const r = evalBarrelR(u) + 0.003 * S;
      pts.push([cosA * r, L.standH + u * L.barrelH, sinA * r]);
    }
    const staveGeo = makeTaperedTube(pts, 0.011 * S, lodSeg(8, 5), lodSeg(6, 5), {
      profile: 'd_trim',
      aspect: 1.9,
      normalHint: [cosA, 0, sinA]
    });
    const staveMesh = makeMesh(`barrel_stave_rib_${i + 1}`, staveGeo, i % 3 === 0 ? matCharred : matWood);
    barrelBodyGroup.add(staveMesh);
    staveGeo.dispose();
  }

  const charRimGeo = makeLatheProfile([
    [L.rRim - L.wallThick - 0.003 * S, L.standH + L.barrelH - 0.032 * S],
    [L.rRim + 0.005 * S, L.standH + L.barrelH - 0.032 * S],
    [L.rRim + 0.007 * S, L.standH + L.barrelH - 0.002 * S],
    [L.rRim - L.wallThick * 0.25, L.standH + L.barrelH + 0.013 * S],
    [L.rRim - L.wallThick - 0.003 * S, L.standH + L.barrelH - 0.002 * S],
    [L.rRim - L.wallThick - 0.003 * S, L.standH + L.barrelH - 0.032 * S]
  ], lodSeg(22, 14), null, 34);
  const charRimMesh = markNamedPart(makeMesh('barrel_charred_rim', charRimGeo, matCharred));
  barrelBodyGroup.add(charRimMesh);
  charRimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hoopH * 1.18, 0.024 * S, 0.006 * S, 1, 2.8));

  for (let h = 0; h < L.hoopCount; h++) {
    const u = L.hoopCount === 2
      ? (h === 0 ? 0.20 : 0.80)
      : 0.14 + (h / (L.hoopCount - 1)) * 0.72;
    const yMid = L.standH + u * L.barrelH;
    const rInner = evalBarrelR(u) - 0.006 * S;
    const rOuter = evalBarrelR(u) + L.hoopThick;
    const halfH = L.hoopH * 0.5;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rInner, yMid - halfH],
      [rOuter - 0.003 * S, yMid - halfH],
      [rOuter, yMid - halfH * 0.65],
      [rOuter, yMid + halfH * 0.65],
      [rOuter - 0.003 * S, yMid + halfH],
      [rInner, yMid + halfH],
      [rInner, yMid - halfH]
    ], lodSeg(24, 16), null, 35));
    const hoopMesh = markNamedPart(makeMesh(`barrel_iron_hoop_${h + 1}`, hoopGeo, matIron));
    barrelBodyGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetsPerHoop = 6;
    for (let rv = 0; rv < rivetsPerHoop; rv++) {
      const ang = (rv / rivetsPerHoop) * Math.PI * 2 + h * 0.52;
      const riv = makeMesh(`hoop_${h + 1}_rivet_${rv + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(ang) * (rOuter + 0.002 * S), yMid, Math.sin(ang) * (rOuter + 0.002 * S));
      barrelBodyGroup.add(riv);
    }

    const claspAng = -Math.PI * 0.72 + h * 0.42;
    const clasp = makeMesh(`hoop_${h + 1}_clasp`, claspGeo, matIron);
    clasp.position.set(Math.cos(claspAng) * (rOuter + 0.003 * S), yMid, Math.sin(claspAng) * (rOuter + 0.003 * S));
    clasp.rotation.y = Math.atan2(Math.cos(claspAng), Math.sin(claspAng));
    barrelBodyGroup.add(clasp);
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  if (L.hasIronStand) {
    const standGroup = markNamedPart(makeGroup('barrel_iron_stand'));
    animGroup.add(standGroup);

    const cradleY = L.standH + 0.024 * S;
    const rCradleIn = L.rBase - 0.012 * S;
    const rCradleOut = L.rBase + 0.032 * S;
    const cradleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCradleIn, cradleY - 0.024 * S],
      [rCradleOut, cradleY - 0.024 * S],
      [rCradleOut + 0.004 * S, cradleY],
      [rCradleOut, cradleY + 0.024 * S],
      [rCradleIn, cradleY + 0.024 * S],
      [rCradleIn, cradleY - 0.024 * S]
    ], lodSeg(24, 16), null, 35));
    const cradleRing = makeMesh('stand_cradle_ring', cradleRingGeo, matIron);
    standGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.8));
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const footCoords = [];

    for (let li = 0; li < legAngles.length; li++) {
      const ang = legAngles[li];
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const rTop = rCradleOut - 0.008 * S;
      const rBot = rCradleOut + 0.068 * S;
      const legGeo = makeTaperedTube([
        [cosA * rTop, cradleY + 0.018 * S, sinA * rTop],
        [cosA * (rTop + 0.035 * S), cradleY * 0.55, sinA * (rTop + 0.035 * S)],
        [cosA * rBot, 0.016 * S, sinA * rBot]
      ], [0.022 * S, 0.020 * S, 0.018 * S], lodSeg(8, 6), lodSeg(6, 5), {
        profile: 'rect',
        normalHint: [cosA, 0, sinA]
      });
      const legMesh = makeMesh(`stand_leg_${li + 1}`, legGeo, matIron);
      standGroup.add(legMesh);
      legGeo.dispose();

      const footPad = makeMesh(`stand_foot_${li + 1}`, footPadGeo, matIron);
      footPad.position.set(cosA * rBot, 0.012 * S, sinA * rBot);
      footPad.rotation.y = -ang;
      standGroup.add(footPad);
      footCoords.push([cosA * (rTop + 0.03 * S), cradleY * 0.42, sinA * (rTop + 0.03 * S)]);
    }
    footPadGeo.dispose();

    for (let bi = 0; bi < 4; bi++) {
      const pA = footCoords[bi];
      const pB = footCoords[(bi + 1) % 4];
      makeStrutBetween(`stand_brace_${bi + 1}`, pA, pB, 0.011 * S, matIron, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: standGroup
      });
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.068 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
    const handleY = L.standH + L.barrelH * 0.58;
    const rHandle = evalBarrelR(0.58);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const brk = makeMesh(`barrel_handle_bracket_${sideTag}`, bracketGeo, matIron);
      brk.position.set(sx * (rHandle + 0.008 * S), handleY, 0);
      barrelBodyGroup.add(brk);

      const ring = makeMesh(`barrel_carry_ring_${sideTag}`, handleRingGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = sx * 0.18;
      ring.position.set(sx * (rHandle + 0.032 * S), handleY - 0.032 * S, 0);
      barrelBodyGroup.add(ring);
    }
    bracketGeo.dispose();
    handleRingGeo.dispose();
  }

  const pitchPoolGeo = makeSmoothBlob(L.rRim - L.wallThick + 0.012 * S, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.055,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.16,
    scaleZ: 1.0,
    seed: 19
  });
  const pitchPool = markNamedPart(makeMesh('pitch_molten_pool', pitchPoolGeo, matPitch));
  pitchPool.position.set(0, L.pitchY, 0);
  barrelBodyGroup.add(pitchPool);
  pitchPoolGeo.dispose();

  const bubbleSpecs = [
    [-0.085, 0.026, 0.065, 0.038],
    [0.105, 0.020, -0.045, 0.032],
    [-0.025, 0.022, -0.105, 0.028],
    [0.055, 0.018, 0.095, 0.025]
  ];
  for (let bi = 0; bi < bubbleSpecs.length; bi++) {
    const [bx, by, bz, rBub] = bubbleSpecs[bi];
    const bubGeo = makeSmoothBlob(rBub * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleY: 0.72, seed: 31 + bi });
    const bub = makeMesh(`pitch_bubble_${bi + 1}`, bubGeo, matPitch);
    bub.position.set(bx * S, L.pitchY + by * S, bz * S);
    barrelBodyGroup.add(bub);
    bubGeo.dispose();
  }

  const dripSpecs = [
    { ang: 0.55, dropU: 0.52, rMax: 0.024 },
    { ang: 0.92, dropU: 0.68, rMax: 0.018 },
    { ang: -2.18, dropU: 0.58, rMax: 0.022 }
  ];
  for (let di = 0; di < dripSpecs.length; di++) {
    const ds = dripSpecs[di];
    const cosA = Math.cos(ds.ang);
    const sinA = Math.sin(ds.ang);
    const rTopIn = L.rRim - L.wallThick * 0.7;
    const rTopOut = L.rRim + 0.008 * S;
    const uMid = (1.0 + ds.dropU) * 0.5;
    const rMid = evalBarrelR(uMid) + 0.009 * S;
    const rBot = evalBarrelR(ds.dropU) + 0.011 * S;
    const dripPts = [
      [cosA * rTopIn, L.pitchY + 0.015 * S, sinA * rTopIn],
      [cosA * (L.rRim - L.wallThick * 0.2), L.standH + L.barrelH + 0.016 * S, sinA * (L.rRim - L.wallThick * 0.2)],
      [cosA * rTopOut, L.standH + L.barrelH - 0.018 * S, sinA * rTopOut],
      [cosA * rMid, L.standH + uMid * L.barrelH, sinA * rMid],
      [cosA * rBot, L.standH + ds.dropU * L.barrelH, sinA * rBot]
    ];
    const dripGeo = makeTaperedTube(
      dripPts,
      [ds.rMax * 0.7 * S, ds.rMax * 0.95 * S, ds.rMax * 0.75 * S, ds.rMax * 0.68 * S, ds.rMax * 1.15 * S],
      lodSeg(12, 8),
      lodSeg(8, 6)
    );
    const dripMesh = markNamedPart(makeMesh(`pitch_overflow_drip_${di + 1}`, dripGeo, matPitch));
    barrelBodyGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  const emberCoords = [
    [-0.11, 0.014, -0.02],
    [0.09, 0.016, 0.06],
    [0.02, 0.018, -0.09],
    [-0.05, 0.014, 0.11],
    [0.12, 0.012, -0.07]
  ];
  for (let ei = 0; ei < emberCoords.length; ei++) {
    const [ex, ey, ez] = emberCoords[ei];
    const em = makeMesh(`pitch_ember_coal_${ei + 1}`, emberChunkGeo, matEmber, false);
    em.position.set(ex * S, L.pitchY + ey * S, ez * S);
    em.rotation.set(ei * 0.6, ei * 1.1, ei * 0.4);
    em.scale.set(1.15, 0.62, 0.95);
    barrelBodyGroup.add(em);
  }
  emberChunkGeo.dispose();

  const fireGroup = markNamedPart(makeGroup('burning_flame_cluster'));
  fireGroup.position.set(0, L.pitchY - 0.012 * S, 0);
  animGroup.add(fireGroup);

  const heroFlameGeo = makeTaperedTube([
    [0, 0, 0],
    [0.025 * S, 0.14 * S, 0.018 * S],
    [-0.022 * S, 0.29 * S, -0.014 * S],
    [0.016 * S, 0.44 * S, 0.010 * S],
    [0.004 * S, 0.56 * S, -0.006 * S]
  ], [0.145 * S, 0.128 * S, 0.088 * S, 0.042 * S, 0.006 * S], lodSeg(14, 10), lodSeg(10, 8));
  const heroFlame = markNamedPart(makeMesh('flame_spire_outer', heroFlameGeo, matFlameOuter, false));
  fireGroup.add(heroFlame);
  heroFlameGeo.dispose();

  const innerCoreGeo = makeTaperedTube([
    [0, 0.01 * S, 0],
    [-0.012 * S, 0.11 * S, 0.012 * S],
    [0.014 * S, 0.23 * S, -0.008 * S],
    [0, 0.34 * S, 0.004 * S]
  ], [0.095 * S, 0.078 * S, 0.046 * S, 0.005 * S], lodSeg(10, 8), lodSeg(8, 6));
  const innerCore = markNamedPart(makeMesh('flame_spire_core', innerCoreGeo, matEmber, false));
  fireGroup.add(innerCore);
  innerCoreGeo.dispose();

  const lickSpecs = [
    { ang: 0.35, rOff: 0.085, h: 0.36, lean: 0.065, rBaseF: 0.062 },
    { ang: 1.65, rOff: 0.095, h: 0.31, lean: 0.072, rBaseF: 0.056 },
    { ang: 2.95, rOff: 0.088, h: 0.38, lean: 0.060, rBaseF: 0.064 },
    { ang: 4.35, rOff: 0.092, h: 0.29, lean: 0.070, rBaseF: 0.052 },
    { ang: 5.45, rOff: 0.075, h: 0.33, lean: 0.055, rBaseF: 0.054 }
  ];
  for (let fi = 0; fi < lickSpecs.length; fi++) {
    const ls = lickSpecs[fi];
    const cosA = Math.cos(ls.ang);
    const sinA = Math.sin(ls.ang);
    const lickGeo = makeTaperedTube([
      [cosA * ls.rOff * S, 0, sinA * ls.rOff * S],
      [cosA * (ls.rOff + ls.lean * 0.85) * S, ls.h * 0.38 * S, sinA * (ls.rOff + ls.lean * 0.85) * S],
      [cosA * (ls.rOff + ls.lean * 0.45) * S, ls.h * 0.74 * S, sinA * (ls.rOff + ls.lean * 0.45) * S],
      [cosA * (ls.rOff + ls.lean * 0.12) * S, ls.h * S, sinA * (ls.rOff + ls.lean * 0.12) * S]
    ], [ls.rBaseF * S, ls.rBaseF * 0.82 * S, ls.rBaseF * 0.42 * S, 0.005 * S], lodSeg(10, 7), lodSeg(8, 6));
    const lickMesh = makeMesh(`flame_tongue_${fi + 1}`, lickGeo, fi % 2 === 0 ? matFlameOuter : matEmber, false);
    fireGroup.add(lickMesh);
    lickGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
  const sparkCoords = [
    [0.095, 0.52, 0.065],
    [-0.088, 0.61, -0.042],
    [0.028, 0.68, -0.075]
  ];
  for (let si = 0; si < sparkCoords.length; si++) {
    const [sx, sy, sz] = sparkCoords[si];
    const spark = makeMesh(`flame_ember_spark_${si + 1}`, sparkGeo, matEmber, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.rotation.set(si * 0.7, si * 0.9, si * 0.5);
    spark.userData.allowFloat = true;
    fireGroup.add(spark);
  }
  sparkGeo.dispose();

  const placardU = 0.50;
  const placardY = L.standH + placardU * L.barrelH;
  const rPlacard = evalBarrelR(placardU);
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.135 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const placardMesh = markNamedPart(makeMesh('barrel_warning_placard', placardGeo, matIron));
  placardMesh.position.set(0, placardY, rPlacard + 0.006 * S);
  barrelBodyGroup.add(placardMesh);
  placardGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_pitch_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF7A1A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.42, w * 0.58, h * 0.58);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.42, h * 0.58);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.42, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE066';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6E8CC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PITCH', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 192, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('barrel_front_hazard_decal', placardMesh, matHazardDecal, [0.155 * S, 0.108 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: barrelBodyGroup
  });

  const rearU = 0.54;
  const rearY = L.standH + rearU * L.barrelH;
  const rRear = evalBarrelR(rearU);
  const bungBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.048 * S, -0.012 * S],
    [0.044 * S, 0.014 * S],
    [0.026 * S, 0.016 * S],
    [0.022 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14, null, 35));
  const bungBoss = markNamedPart(makeMesh('barrel_rear_bung_plug', bungBossGeo, matCharred));
  bungBoss.rotation.x = -Math.PI * 0.5;
  bungBoss.position.set(0.025 * S, rearY, -(rRear - 0.004 * S));
  barrelBodyGroup.add(bungBoss);
  bungBossGeo.dispose();

  const bungCollar = makeMesh('barrel_rear_bung_collar', new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14), matIron);
  bungCollar.position.set(0.025 * S, rearY, -(rRear + 0.005 * S));
  barrelBodyGroup.add(bungCollar);

  addSocket('top_stack', animGroup, [0, L.standH + L.barrelH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('interior_socket', animGroup, [0, L.pitchY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, placardY, rPlacard + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelBodyGroup, {
    name: 'col_barrel_cask',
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