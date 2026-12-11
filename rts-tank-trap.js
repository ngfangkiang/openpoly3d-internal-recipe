// Asset: rts_tank_trap | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi RTS anti-tank Czech hedgehog barricade with reinforced concrete plinth,
// flanking dragon's teeth, sandbag breastwork, razor-wire coil, and night warning beacon.

export const meta = {
  id: 'rts_tank_trap',
  name: 'RTS Tank Trap',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'tactical_cover',
    'anti_vehicle_barrier',
    'night_beacon',
    'customizable_colorway'
  ],
  sceneTags: [
    'rts',
    'tank_trap',
    'hedgehog',
    'barricade',
    'defense',
    'military',
    'fortification',
    'vinyl_chibi'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front tactical approach edge facing incoming armored units (+Z)',
    roof_mount: 'Central hedgehog apex anchor for status flags, beacons, or tactical markers',
    snap_left: 'Left perimeter chaining anchor (-X) for linking adjacent tank traps',
    snap_right: 'Right perimeter chaining anchor (+X) for linking adjacent tank traps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'allied_olive',
      options: ['allied_olive', 'desert_sand', 'arctic_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.30,
      step: 0.05
    },
    hasSandbagsAndWire: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Allied Olive Hedgehog',
      values: {
        colorway: 'allied_olive',
        accentColor: '',
        trapSpan: 1.85,
        hasSandbagsAndWire: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Light Rapid Barricade',
      values: {
        colorway: 'arctic_steel',
        accentColor: '',
        trapSpan: 1.45,
        hasSandbagsAndWire: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Heavy Desert Chokepoint',
      values: {
        colorway: 'desert_sand',
        accentColor: '',
        trapSpan: 2.30,
        hasSandbagsAndWire: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Perimeter Alert',
      values: {
        colorway: 'arctic_steel',
        accentColor: '#FF3B6B',
        trapSpan: 1.95,
        hasSandbagsAndWire: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Bare Steel Trap',
      values: {
        colorway: 'desert_sand',
        accentColor: '#FF9E2C',
        trapSpan: 2.10,
        hasSandbagsAndWire: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'rts_sandbag_bunker',
    'rts_watchtower_turret',
    'rts_razor_wire_fence',
    'rts_supply_ammo_depot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['allied_olive', 'desert_sand', 'arctic_steel'], 'allied_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapSpan = clamp(options.trapSpan, 1.45, 2.30, 1.85);
  const hasSandbagsAndWire = options.hasSandbagsAndWire !== undefined ? Boolean(options.hasSandbagsAndWire) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    trapSpan,
    hasSandbagsAndWire,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    allied_olive: {
      concrete: '#7A8087',
      steel: '#4B5848',
      iron: '#343A42',
      hazard: '#E5A92A',
      sandbag: '#9C8767',
      beacon: '#FF9E2C'
    },
    desert_sand: {
      concrete: '#AA9C85',
      steel: '#8A7656',
      iron: '#3F3A36',
      hazard: '#D97A28',
      sandbag: '#C4AE84',
      beacon: '#FF9E2C'
    },
    arctic_steel: {
      concrete: '#8D9AA6',
      steel: '#5A6B7C',
      iron: '#2F3842',
      hazard: '#E6B83A',
      sandbag: '#7E8B96',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.allied_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const span = trapSpan * S;
  const curbH = 0.09 * S;
  const plinthH = 0.15 * S;
  const plinthTopY = curbH + plinthH;
  const plinthW = span * 1.18;
  const plinthD = span * 1.04;
  const rFoot = span * 0.34;
  const beamRise = span * 0.72;
  const hubY = plinthTopY + beamRise * 0.48;
  const topY = plinthTopY + beamRise;
  const rTop = rFoot * ((topY - hubY) / (hubY - plinthTopY));
  const rCoil = rFoot * 0.88;
  const beamHalfW = 0.072 * S;
  const beamHalfH = 0.082 * S;

  const L = strictLayout({
    S,
    span,
    curbH,
    plinthH,
    plinthTopY,
    plinthW,
    plinthD,
    rFoot,
    rTop,
    rCoil,
    beamRise,
    hubY,
    topY,
    beamHalfW,
    beamHalfH,
    hasSandbagsAndWire
  });

  const matConcrete = makeMat('mat_trap_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_trap_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_trap_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.42,
    metalness: 0.08
  });
  const matSandbag = makeMat('mat_trap_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_trap_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matBeacon, { pulseHz: 1.2, pulseAmpRange: [0.65, 1.45] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_trap_concrete) matByName.mat_trap_concrete.color.set(p.concrete);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_hazard) matByName.mat_trap_hazard.color.set(p.hazard);
    if (matByName.mat_trap_sandbag) matByName.mat_trap_sandbag.color.set(p.sandbag);
    if (matByName.mat_trap_beacon) {
      matByName.mat_trap_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_trap_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_trap_beacon, bHex, 1.45);
    }
  });

  // 1. Stepped Reinforced Concrete Base Plinth (Zero coplanar Z-fighting via stepped widths)
  const curbGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW + 0.08 * S, L.curbH, L.plinthD + 0.08 * S, 0.03 * S, 2, 2.45, 0.96)
  );
  const curbMesh = markNamedPart(makeMesh('trap_plinth_curb', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH + 0.015 * S, L.plinthD, 0.04 * S, 2, 2.45, 0.93)
  );
  const plinthMesh = markNamedPart(makeMesh('trap_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.curbH + L.plinthH * 0.5 - 0.007 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Front Recessed Tactical ID Plaque + 512px Hazard Stencil Decal
  const frontPlaqueGeo = makeRecessedPanel(
    0.58 * S, 0.14 * S, 0.06 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }
  );
  const frontPlaque = markNamedPart(makeMesh('trap_front_plaque', frontPlaqueGeo, matIron));
  frontPlaque.position.set(0, L.curbH + L.plinthH * 0.52, L.plinthD * 0.48 + 0.015 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_trap_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B31';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A92A';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2328';
    ctx2d.fillRect(48, 22, w - 96, h - 44);
    ctx2d.strokeStyle = '#E5A92A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(48, 22, w - 96, h - 44);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTI-TANK // 04', w * 0.5, h * 0.5 + 2, w - 120);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('trap_front_stencil', frontPlaque, matStencilDecal, [0.51 * S, 0.095 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Tow Shackle & Anchor Bracket (back_34 hardware detail)
  const rearBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.32 * S, 0.12 * S, 0.08 * S, 0.014 * S, 1, 2.6)
  );
  const rearBracket = markNamedPart(makeMesh('trap_rear_tow_bracket', rearBracketGeo, matIron));
  rearBracket.position.set(0, L.curbH + L.plinthH * 0.52, -(L.plinthD * 0.48 + 0.018 * S));
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.055 * S, 0.015 * S, 8, 14);
  const rearRing = makeMesh('trap_rear_tow_ring', rearRingGeo, matIron);
  rearRing.position.set(0, L.curbH + L.plinthH * 0.46, -(L.plinthD * 0.48 + 0.068 * S));
  rearRing.rotation.x = 0.35;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 2. Heavy Crossed Steel Czech Hedgehog (3 Sculpted I-Beams + Anchor Pads + Central Hub)
  const wF = L.beamHalfW;
  const hF = L.beamHalfH;
  const webW = wF * 0.36;
  const flgH = hF * 0.34;
  const iBeamProfile = [
    [-wF, -hF], [wF, -hF], [wF, -hF + flgH], [webW, -hF + flgH],
    [webW, hF - flgH], [wF, hF - flgH], [wF, hF], [-wF, hF],
    [-wF, hF - flgH], [-webW, hF - flgH], [-webW, -hF + flgH], [-wF, -hF + flgH]
  ];

  const anchorPadGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.28 * S, 0.055 * S, 0.28 * S, 0.014 * S, 1, 2.6)
  );
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const tipCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(wF * 2.26, hF * 2.22, 0.14 * S, 0.018 * S, 2, 2.5)
  );
  const zAxis = new THREE.Vector3(0, 0, 1);

  for (let k = 0; k < 3; k++) {
    const ang = k * ((Math.PI * 2) / 3) + Math.PI / 6;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const pBot = new THREE.Vector3(cosA * L.rFoot, L.plinthTopY - 0.015 * S, sinA * L.rFoot);
    const pTop = new THREE.Vector3(-cosA * L.rTop, L.topY, -sinA * L.rTop);
    const beamVec = new THREE.Vector3().subVectors(pTop, pBot);
    const beamLen = beamVec.length();
    const beamDir = beamVec.clone().normalize();
    const beamMid = new THREE.Vector3().addVectors(pBot, pTop).multiplyScalar(0.5);
    const beamQuat = new THREE.Quaternion().setFromUnitVectors(zAxis, beamDir);

    // Anchor footing pad bolted onto concrete plinth
    const pad = markNamedPart(makeMesh(`trap_anchor_pad_${k + 1}`, anchorPadGeo, matIron));
    pad.position.set(pBot.x, L.plinthTopY + 0.012 * S, pBot.z);
    pad.rotation.y = -ang;
    animGroup.add(pad);

    for (const [rx, rz] of [[-0.095 * S, -0.095 * S], [0.095 * S, -0.095 * S], [-0.095 * S, 0.095 * S], [0.095 * S, 0.095 * S]]) {
      const ca = Math.cos(-ang), sa = Math.sin(-ang);
      const rv = makeMesh(`trap_pad_rivet_${k + 1}_${rx > 0 ? 'a' : 'b'}_${rz > 0 ? 'c' : 'd'}`, rivetGeo, matHazard);
      rv.position.set(pBot.x + rx * ca - rz * sa, L.plinthTopY + 0.042 * S, pBot.z + rx * sa + rz * ca);
      animGroup.add(rv);
    }

    // Sculpted I-beam girder
    const beamGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(iBeamProfile, beamLen, 0.010 * S, {
        axis: 'z',
        cornerRadius: 0.008 * S,
        bevelSegments: 2
      })
    );
    const beamMesh = markNamedPart(makeMesh(`hedgehog_beam_${k + 1}`, beamGeo, matSteel));
    beamMesh.position.copy(beamMid);
    beamMesh.quaternion.copy(beamQuat);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    // High-contrast hazard-painted armored tip cap
    const tipCap = makeMesh(`hedgehog_tip_cap_${k + 1}`, tipCapGeo, matHazard);
    tipCap.position.copy(pTop).addScaledVector(beamDir, -0.045 * S);
    tipCap.quaternion.copy(beamQuat);
    animGroup.add(tipCap);

    // Lower diagonal reinforcement strut bracing each leg to central plinth ring
    const nextAng = ((k + 1) % 3) * ((Math.PI * 2) / 3) + Math.PI / 6;
    const pLegA = [
      pBot.x + beamDir.x * (beamLen * 0.24),
      pBot.y + beamDir.y * (beamLen * 0.24),
      pBot.z + beamDir.z * (beamLen * 0.24)
    ];
    const pLegB = [
      Math.cos(nextAng) * L.rFoot * 0.78,
      L.plinthTopY + 0.03 * S,
      Math.sin(nextAng) * L.rFoot * 0.78
    ];
    makeStrutBetween(`hedgehog_brace_${k + 1}`, pLegA, pLegB, 0.026 * S, matIron, {
      parent: animGroup,
      embed: 0.03 * S,
      radialSeg: 8
    });
  }
  anchorPadGeo.dispose();
  tipCapGeo.dispose();

  // Bolted Central Gusset Hub cleanly enclosing the 3-beam intersection
  const hubGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.045 * S, 2, 2.4)
  );
  const hubMesh = markNamedPart(makeMesh('hedgehog_central_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hubY, 0);
  hubMesh.rotation.y = Math.PI / 4;
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.35 * S, 0.08 * S, 0.35 * S, 0.02 * S, 2, 2.5)
  );
  const hubCollar = makeMesh('hedgehog_hub_collar', hubCollarGeo, matHazard);
  hubCollar.position.set(0, L.hubY, 0);
  hubCollar.rotation.y = Math.PI / 4;
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  for (let b = 0; b < 6; b++) {
    const ba = (b / 6) * Math.PI * 2;
    const bolt = makeMesh(`hedgehog_hub_bolt_${b + 1}`, rivetGeo, matSteel);
    bolt.position.set(Math.cos(ba) * 0.165 * S, L.hubY + 0.11 * S, Math.sin(ba) * 0.165 * S);
    animGroup.add(bolt);
  }
  rivetGeo.dispose();

  // 3. Flanking Concrete Dragon's Teeth (Clamped strictly inside plinth bounds)
  const toothW = 0.28 * S;
  const toothH = 0.42 * S;
  const toothD = 0.28 * S;
  const toothGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(toothW, toothH, toothD, 0.028 * S, 2, 2.5, 0.42)
  );
  const toothX = Math.min(L.plinthW * 0.5 - toothW * 0.58, L.span * 0.44);
  const toothZ = Math.min(L.plinthD * 0.5 - toothD * 0.58, L.span * 0.34);
  for (const sgn of [-1, 1]) {
    const tooth = markNamedPart(makeMesh(`dragon_tooth_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matConcrete));
    tooth.position.set(sgn * toothX, L.plinthTopY + toothH * 0.5 - 0.015 * S, toothZ);
    tooth.rotation.y = sgn * 0.14;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // 4. Optional Structure: Sandbag Breastwork, Razor-Wire Coil & Asymmetric Hazard Beacon Mast
  if (L.hasSandbagsAndWire) {
    // Stacked organic vinyl sandbags along front-left flank (clamped on plinth)
    const bagGeo = makeSmoothBlob(0.16 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.48, scaleY: 0.56, scaleZ: 0.88, seed: 19
    });
    const bagSlots = [
      [-L.plinthW * 0.26, L.plinthTopY + 0.072 * S, L.plinthD * 0.34, 0.16],
      [-L.plinthW * 0.04, L.plinthTopY + 0.072 * S, L.plinthD * 0.37, -0.05],
      [L.plinthW * 0.18, L.plinthTopY + 0.072 * S, L.plinthD * 0.34, -0.18],
      [-L.plinthW * 0.15, L.plinthTopY + 0.185 * S, L.plinthD * 0.35, 0.08],
      [L.plinthW * 0.07, L.plinthTopY + 0.185 * S, L.plinthD * 0.35, -0.10]
    ];
    for (const [bi, [bx, by, bz, rotY]] of bagSlots.entries()) {
      const bag = markNamedPart(makeMesh(`tactical_sandbag_${bi + 1}`, bagGeo, matSandbag));
      bag.position.set(bx, by, bz);
      bag.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Coiled razor/barbed wire wrapping around hedgehog waist
    const wirePts = [];
    const wireSteps = 44;
    const wireTurns = 2.6;
    for (let i = 0; i <= wireSteps; i++) {
      const t = i / wireSteps;
      const theta = t * wireTurns * Math.PI * 2;
      const rWave = L.rCoil * (0.94 + 0.10 * Math.sin(theta * 3));
      const yWave = L.hubY - 0.16 * S + t * 0.34 * S + 0.045 * S * Math.cos(theta * 3);
      wirePts.push([Math.cos(theta) * rWave, yWave, Math.sin(theta) * rWave]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.015 * S, {
      tubularSeg: 44,
      radialSeg: 6,
      profile: 'round'
    });
    const wireMesh = markNamedPart(makeMesh('razor_wire_coil', wireGeo, matIron));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    // Asymmetric Warning Signpost & Tactical Night Beacon (right-rear plinth corner)
    const postX = Math.min(L.plinthW * 0.5 - 0.18 * S, L.span * 0.42);
    const postZ = -Math.min(L.plinthD * 0.5 - 0.18 * S, L.span * 0.34);
    const postTopY = L.topY + 0.22 * S;

    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.18 * S, 0.02 * S, 1, 2.5));
    const postBase = makeMesh('hazard_post_base', postBaseGeo, matIron);
    postBase.position.set(postX, L.plinthTopY + 0.035 * S, postZ);
    animGroup.add(postBase);
    postBaseGeo.dispose();

    makeStrutBetween(
      'hazard_beacon_mast',
      [postX, L.plinthTopY, postZ],
      [postX, postTopY, postZ],
      0.028 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.045 * S, 0.014 * S, 2, 2.5));
    const signMesh = markNamedPart(makeMesh('hazard_sign_board', signGeo, matHazard));
    signMesh.position.set(postX, postTopY - 0.30 * S, postZ + 0.035 * S);
    signMesh.rotation.y = 0.22;
    animGroup.add(signMesh);
    signGeo.dispose();

    const matWarnSignDecal = makeCanvasDecal('mat_warn_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E5A92A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2328';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#1E2328';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 42);
      ctx2d.lineTo(w * 0.68, 138);
      ctx2d.lineTo(w * 0.32, 138);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#E5A92A';
      ctx2d.font = 'bold 72px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('!', w * 0.5, 108, 60);
      ctx2d.fillStyle = '#1E2328';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('TANK TRAP', w * 0.5, 198, w - 64);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.12 });

    mountSurfaceDecal('hazard_sign_face', signMesh, matWarnSignDecal, [0.33 * S, 0.23 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: signMesh
    });

    // Beacon housing + glowing dome
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.07 * S, 0.14 * S, 0.018 * S, 1, 2.6));
    const beaconBase = makeMesh('beacon_housing', beaconBaseGeo, matIron);
    beaconBase.position.set(postX, postTopY + 0.025 * S, postZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.056 * S;
    const beaconDomeGeo = new THREE.SphereGeometry(rBeacon, 12, 8);
    const beaconDome = markNamedPart(makeMesh('beacon_core', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(postX, postTopY + 0.09 * S, postZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.008 * S, 1, 2.5));
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matIron);
    beaconCap.position.set(postX, postTopY + 0.145 * S, postZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.hubY + 0.17 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.plinthW * 0.5, L.plinthTopY * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [L.plinthW * 0.5, L.plinthTopY * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_tank_trap_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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