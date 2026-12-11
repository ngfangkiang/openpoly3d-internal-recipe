// Asset: crab_trap_wire_cage | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coastal galvanized wire crab pot with dual inward entry funnels, hinged top hatch,
// interior bait canister & stylized catch, and a sum-of-radii spaced tethered harbor buoy.

export const meta = {
  id: 'crab_trap_wire_cage',
  name: 'Crab Trap Wire Cage',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_trap', 'customizable_colorway'],
  sceneTags: ['fishing', 'crab', 'trap', 'wire', 'cage', 'coastal', 'harbor', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside trap cavity for bait canisters, caught crabs, or coastal loot',
    top_stack: 'Top center of hinged wire hatch for stacking buckets, ropes, or small props',
    slot_1: 'Side bridle ring anchor for attaching extra buoys or dock lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_coastal',
      options: ['galvanized_coastal', 'vinyl_green_pot', 'weathered_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 1.04,
      step: 0.05
    },
    hasBuoyAndBait: {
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
      label: 'Coastal Galvanized Pot',
      values: { colorway: 'galvanized_coastal', accentColor: '', cageWidth: 0.80, hasBuoyAndBait: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Wire Trap',
      values: { colorway: 'weathered_harbor', accentColor: '', cageWidth: 0.64, hasBuoyAndBait: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vinyl Commercial Pot',
      values: { colorway: 'vinyl_green_pot', accentColor: '', cageWidth: 1.04, hasBuoyAndBait: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Beacon Trap',
      values: { colorway: 'vinyl_green_pot', accentColor: '#FF9E2C', cageWidth: 0.85, hasBuoyAndBait: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Weathered Cage',
      values: { colorway: 'weathered_harbor', accentColor: '#00E5FF', cageWidth: 0.96, hasBuoyAndBait: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_buoy_float',
    'wooden_bait_bucket',
    'coiled_dock_rope',
    'coastal_crab_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_coastal', 'vinyl_green_pot', 'weathered_harbor'], 'galvanized_coastal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 0.64, 1.04, 0.80);
  const hasBuoyAndBait = options.hasBuoyAndBait !== undefined ? Boolean(options.hasBuoyAndBait) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasBuoyAndBait, openAmount, nightMode, scale: scaleVal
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
    galvanized_coastal: { frame: '#8FA0AE', wire: '#A6B5C2', zinc: '#C4CDD4', buoy: '#E85D3F', stripe: '#FFF6E5', rope: '#C8A572', rubber: '#333A42', crab: '#D9483B', glow: '#FF9E2C' },
    vinyl_green_pot:    { frame: '#2E6F56', wire: '#3E8C6E', zinc: '#B8C4D0', buoy: '#F2B83B', stripe: '#2A4359', rope: '#D4B483', rubber: '#2B3038', crab: '#E0533C', glow: '#00E5FF' },
    weathered_harbor:   { frame: '#6E5C50', wire: '#7D6F65', zinc: '#9AA3AB', buoy: '#D64550', stripe: '#E8DEC8', rope: '#9E825B', rubber: '#383432', crab: '#C94035', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_coastal;
  const glowHex = resolveHex(accentColor, pal.glow);
  const buoyHex = resolveHex(accentColor, pal.buoy);

  const S = scaleVal;
  const baseW = cageWidth * S;
  const baseD = 0.58 * S;
  const cageH = 0.36 * S;
  const topW = baseW * 0.92;
  const topD = baseD * 0.92;
  const footH = 0.022 * S;
  const baseY = footH + 0.015 * S;
  const topY = baseY + cageH;
  const rFrame = 0.015 * S;
  const rWire = 0.0052 * S;
  const rRope = 0.012 * S;
  const rBuoy = 0.088 * S;
  const buoyH = 0.25 * S;
  const lidW = topW - 0.032 * S;
  const lidD = topD - 0.032 * S;
  const lidHingeY = topY + rFrame * 0.7;
  const lidHingeZ = -topD * 0.5 + 0.016 * S;
  const rFunnel = 0.105 * S;
  const rThroat = 0.048 * S;
  const funnelDepth = Math.min(baseW * 0.24, 0.19 * S);
  const rBait = 0.052 * S;
  const baitH = 0.145 * S;

  const L = strictLayout({
    S, baseW, baseD, cageH, topW, topD, footH, baseY, topY,
    rFrame, rWire, rRope, rBuoy, buoyH, lidW, lidD, lidHingeY, lidHingeZ,
    rFunnel, rThroat, funnelDepth, rBait, baitH,
    smoothness: roleProfile.smoothness
  });

  const isVinyl = colorway === 'vinyl_green_pot';
  const matFrame = makeMat('mat_cage_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: isVinyl ? 0.38 : 0.30,
    metalness: isVinyl ? 0.28 : 0.54,
    hdrMetalness: isVinyl ? 0.45 : 0.88
  });
  const matWire = makeMat('mat_wire_mesh', 'secondary_trim', {
    color: pal.wire,
    roughness: isVinyl ? 0.42 : 0.34,
    metalness: isVinyl ? 0.24 : 0.52,
    hdrMetalness: isVinyl ? 0.40 : 0.84
  });
  const matZinc = makeMat('mat_zinc_hardware', 'metal_hardware', {
    color: pal.zinc,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBuoy = makeMat('mat_buoy_body', 'primary_surface', {
    color: buoyHex,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cork'
  });
  const matStripe = makeMat('mat_buoy_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.50,
    metalness: 0.02
  });
  const matRubber = makeMat('mat_rubber_latch', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCrab = makeMat('mat_crab_shell', 'organic_skin', {
    color: pal.crab,
    roughness: 0.38,
    metalness: 0.06
  });
  const matEye = makeMat('mat_crab_eye', 'glass_clear', {
    color: '#1A1E24',
    roughness: 0.12,
    metalness: 0.18
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_coastal;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.buoy);
    const vinyl = applied.colorway === 'vinyl_green_pot';
    if (matByName.mat_cage_frame) {
      matByName.mat_cage_frame.color.set(p.frame);
      setBasePbr(matByName.mat_cage_frame, { roughness: vinyl ? 0.38 : 0.30, metalness: vinyl ? 0.28 : 0.54, hdrMetalness: vinyl ? 0.45 : 0.88 });
    }
    if (matByName.mat_wire_mesh) {
      matByName.mat_wire_mesh.color.set(p.wire);
      setBasePbr(matByName.mat_wire_mesh, { roughness: vinyl ? 0.42 : 0.34, metalness: vinyl ? 0.24 : 0.52, hdrMetalness: vinyl ? 0.40 : 0.84 });
    }
    if (matByName.mat_zinc_hardware) matByName.mat_zinc_hardware.color.set(p.zinc);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_buoy_body) matByName.mat_buoy_body.color.set(bHex);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_rubber_latch) matByName.mat_rubber_latch.color.set(p.rubber);
    if (matByName.mat_crab_shell) matByName.mat_crab_shell.color.set(p.crab);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.40);
    }
  });

  const cageGroup = markNamedPart(makeGroup('cage_body_group'));
  animGroup.add(cageGroup);

  const bHW = L.baseW * 0.5;
  const bHD = L.baseD * 0.5;
  const tHW = L.topW * 0.5;
  const tHD = L.topD * 0.5;

  const botCorners = [
    [-bHW, L.baseY, bHD],
    [bHW, L.baseY, bHD],
    [bHW, L.baseY, -bHD],
    [-bHW, L.baseY, -bHD]
  ];
  const topCorners = [
    [-tHW, L.topY, tHD],
    [tHW, L.topY, tHD],
    [tHW, L.topY, -tHD],
    [-tHW, L.topY, -tHD]
  ];

  const edgeNames = ['front', 'left', 'back', 'right'];
  for (let i = 0; i < 4; i++) {
    const nxt = (i + 1) % 4;
    makeStrutBetween(`frame_bot_${edgeNames[i]}`, botCorners[i], botCorners[nxt], L.rFrame, matFrame, {
      embed: 0.008 * S, radialSeg: 8, parent: cageGroup
    });
    makeStrutBetween(`frame_top_${edgeNames[i]}`, topCorners[i], topCorners[nxt], L.rFrame * 0.94, matFrame, {
      embed: 0.008 * S, radialSeg: 8, parent: cageGroup
    });
    makeStrutBetween(`frame_post_${i + 1}`, botCorners[i], topCorners[i], L.rFrame * 0.96, matFrame, {
      embed: 0.008 * S, radialSeg: 8, parent: cageGroup
    });
  }

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.008 * S, 0.064 * S, 0.010 * S, 1, 2.4));
  const cornerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const [bx, , bz] = botCorners[i];
    const [tx, , tz] = topCorners[i];
    const foot = makeMesh(`rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(bx, (L.footH + 0.008 * S) * 0.5, bz);
    cageGroup.add(foot);

    const botCollar = makeMesh(`corner_collar_bot_${i + 1}`, cornerCollarGeo, matZinc);
    botCollar.position.set(bx, L.baseY, bz);
    cageGroup.add(botCollar);

    const topCollar = makeMesh(`corner_collar_top_${i + 1}`, cornerCollarGeo, matZinc);
    topCollar.position.set(tx, L.topY, tz);
    cageGroup.add(topCollar);

    const sgnZ = bz > 0 ? 1 : -1;
    const rivet = makeMesh(`corner_rivet_${i + 1}`, rivetGeo, matZinc);
    rivet.position.set(tx, L.topY, tz + sgnZ * 0.021 * S);
    cageGroup.add(rivet);
  }
  footGeo.dispose(); cornerCollarGeo.dispose(); rivetGeo.dispose();

  const anodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.007 * S, 1, 2.4));
  for (const [aIdx, sz] of [[1, 1], [2, -1]]) {
    const anode = makeMesh(`zinc_anode_${aIdx}`, anodeGeo, matZinc);
    anode.position.set(0, L.baseY + 0.002 * S, sz * (bHD - 0.028 * S));
    cageGroup.add(anode);
  }
  anodeGeo.dispose();

  const wireZOffset = 0.0065 * S;
  const hBarCount = 3;
  const vFrontCount = Math.max(4, Math.round(L.baseW / (0.145 * S)));
  for (const [faceIdx, sz] of [[0, 1], [1, -1]]) {
    const fTag = sz > 0 ? 'front' : 'back';
    for (let h = 1; h <= hBarCount; h++) {
      const t = h / (hBarCount + 1);
      const y = L.baseY + L.cageH * t;
      const hw = bHW + (tHW - bHW) * t - 0.006 * S;
      const z = sz * (bHD + (tHD - bHD) * t - 0.003 * S);
      makeStrutBetween(`wire_${fTag}_h_${h}`, [-hw, y, z], [hw, y, z], L.rWire, matWire, {
        embed: 0.008 * S, radialSeg: 6, parent: cageGroup
      });
    }
    for (let v = 1; v <= vFrontCount; v++) {
      const u = -1 + (2 * v) / (vFrontCount + 1);
      const x0 = u * (bHW - 0.015 * S);
      const x1 = u * (tHW - 0.015 * S);
      const z0 = sz * (bHD - 0.003 * S - wireZOffset);
      const z1 = sz * (tHD - 0.003 * S - wireZOffset);
      makeStrutBetween(`wire_${fTag}_v_${v}`, [x0, L.baseY, z0], [x1, L.topY, z1], L.rWire, matWire, {
        embed: 0.008 * S, radialSeg: 6, parent: cageGroup
      });
    }
    if (faceIdx === 0) {
      const cullRing = markNamedPart(makeMesh('escape_cull_ring', new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 16), matBuoy));
      cullRing.position.set(bHW * 0.42, L.baseY + L.cageH * 0.50, bHD * 0.96 + 0.008 * S);
      cullRing.rotation.x = -0.06;
      cageGroup.add(cullRing);
    }
  }

  const floorXCount = Math.max(4, Math.round(L.baseW / (0.145 * S)));
  const floorZCount = 3;
  for (let i = 1; i <= floorXCount; i++) {
    const u = -1 + (2 * i) / (floorXCount + 1);
    const x = u * (bHW - 0.015 * S);
    makeStrutBetween(`wire_floor_z_${i}`, [x, L.baseY - 0.002 * S, -bHD], [x, L.baseY - 0.002 * S, bHD], L.rWire, matWire, {
      embed: 0.008 * S, radialSeg: 6, parent: cageGroup
    });
  }
  for (let j = 1; j <= floorZCount; j++) {
    const u = -1 + (2 * j) / (floorZCount + 1);
    const z = u * (bHD - 0.015 * S);
    makeStrutBetween(`wire_floor_x_${j}`, [-bHW, L.baseY + 0.005 * S, z], [bHW, L.baseY + 0.005 * S, z], L.rWire, matWire, {
      embed: 0.008 * S, radialSeg: 6, parent: cageGroup
    });
  }

  const outerRingGeo = new THREE.TorusGeometry(L.rFunnel, 0.010 * S, 8, 16);
  const innerRingGeo = new THREE.TorusGeometry(L.rThroat, 0.0075 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const midY = L.baseY + L.cageH * 0.48;
    const outerX = sx * ((bHW + tHW) * 0.5 - 0.004 * S);
    const innerX = outerX - sx * L.funnelDepth;

    const outerRing = markNamedPart(makeMesh(`funnel_outer_${sideTag}`, outerRingGeo, matFrame));
    outerRing.rotation.y = Math.PI * 0.5;
    outerRing.position.set(outerX, midY, 0);
    cageGroup.add(outerRing);

    const innerRing = makeMesh(`funnel_throat_${sideTag}`, innerRingGeo, matZinc);
    innerRing.rotation.y = Math.PI * 0.5;
    innerRing.position.set(innerX, midY + 0.012 * S, 0);
    cageGroup.add(innerRing);

    const guideCount = 6;
    for (let g = 0; g < guideCount; g++) {
      const ang = (g / guideCount) * Math.PI * 2;
      const pOuter = [outerX, midY + Math.sin(ang) * L.rFunnel, Math.cos(ang) * L.rFunnel];
      const pInner = [innerX, midY + 0.012 * S + Math.sin(ang) * L.rThroat, Math.cos(ang) * L.rThroat];
      makeStrutBetween(`funnel_guide_${sideTag}_${g + 1}`, pOuter, pInner, L.rWire * 0.95, matWire, {
        embed: 0.008 * S, radialSeg: 6, parent: cageGroup
      });
    }

    for (const sz of [-1, 1]) {
      const zPost = sz * (bHD * 0.62);
      makeStrutBetween(`wire_side_${sideTag}_v_${sz > 0 ? 'f' : 'b'}`,
        [sx * (bHW - 0.005 * S), L.baseY, zPost],
        [sx * (tHW - 0.005 * S), L.topY, zPost * 0.92],
        L.rWire, matWire, { embed: 0.008 * S, radialSeg: 6, parent: cageGroup });
      const yCross = midY + sz * (L.cageH * 0.28);
      const tCross = (yCross - L.baseY) / L.cageH;
      const xCross = sx * (bHW + (tHW - bHW) * tCross - 0.012 * S);
      const zCross = bHD + (tHD - bHD) * tCross;
      makeStrutBetween(`wire_side_${sideTag}_h_${sz > 0 ? 't' : 'b'}`,
        [xCross, yCross, -zCross], [xCross, yCross, zCross],
        L.rWire, matWire, { embed: 0.008 * S, radialSeg: 6, parent: cageGroup });
    }
  }
  outerRingGeo.dispose(); innerRingGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const tagPlate = markNamedPart(makeMesh('license_tag_plate', tagPlateGeo, matZinc));
  tagPlate.position.set(-bHW * 0.44, L.baseY + L.cageH * 0.26, bHD * 0.98 + 0.006 * S);
  tagPlate.rotation.x = -0.06;
  cageGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6DFCE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3E50';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 18, w - 36, 30);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HARBOR PERMIT', w * 0.5, 40, w - 48);
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('POT #042', w * 0.5, 92, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('license_tag_decal', tagPlate, matTagDecal, [0.135 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cageGroup
  });

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const rearTag = makeMesh('rear_spec_plate', rearTagGeo, matZinc);
  rearTag.position.set(bHW * 0.34, L.baseY + L.cageH * 0.32, -bHD * 0.98 - 0.005 * S);
  rearTag.rotation.x = 0.06;
  cageGroup.add(rearTag);
  rearTagGeo.dispose();

  const bridleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
  const bridleRing = markNamedPart(makeMesh('bridle_eye_ring', bridleRingGeo, matZinc));
  bridleRing.position.set(tHW + 0.018 * S, L.topY - 0.010 * S, tHD * 0.36);
  bridleRing.rotation.y = Math.PI * 0.5;
  cageGroup.add(bridleRing);
  bridleRingGeo.dispose();

  const baitBarY = L.topY - 0.048 * S;
  const baitBarZ = -tHD * 0.24;
  makeStrutBetween('bait_support_bar', [-tHW + 0.012 * S, baitBarY, baitBarZ], [tHW - 0.012 * S, baitBarY, baitBarZ], L.rWire * 1.25, matFrame, {
    embed: 0.010 * S, radialSeg: 6, parent: cageGroup
  });

  if (hasBuoyAndBait) {
    const baitGroup = markNamedPart(makeGroup('bait_canister_group'));
    baitGroup.position.set(0, baitBarY - L.baitH * 0.54, baitBarZ);
    cageGroup.add(baitGroup);

    const baitProfile = [
      [0, -L.baitH * 0.5],
      [L.rBait * 0.85, -L.baitH * 0.5],
      [L.rBait, -L.baitH * 0.42],
      [L.rBait, L.baitH * 0.38],
      [L.rBait * 1.08, L.baitH * 0.42],
      [L.rBait * 1.08, L.baitH * 0.5],
      [0, L.baitH * 0.5]
    ];
    const baitBodyGeo = makeLatheProfile(baitProfile, 14);
    const baitBody = makeMesh('bait_canister_body', baitBodyGeo, matBuoy);
    baitGroup.add(baitBody);
    baitBodyGeo.dispose();

    const baitBandGeo = new THREE.TorusGeometry(L.rBait * 1.02, 0.006 * S, 6, 14);
    for (const [bIdx, by] of [[1, -0.025 * S], [2, 0.022 * S]]) {
      const band = makeMesh(`bait_band_${bIdx}`, baitBandGeo, matZinc);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = by;
      baitGroup.add(band);
    }
    baitBandGeo.dispose();

    const crabGroup = markNamedPart(makeGroup('caught_crab_group'));
    crabGroup.position.set(-0.04 * S, L.baseY + 0.036 * S, 0.065 * S);
    crabGroup.rotation.y = 0.38;
    cageGroup.add(crabGroup);

    const carapaceGeo = makeSmoothBlob(0.062 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.28, scaleY: 0.58, scaleZ: 0.96, seed: 11
    });
    const carapace = makeMesh('crab_carapace', carapaceGeo, matCrab);
    crabGroup.add(carapace);
    carapaceGeo.dispose();

    const clawGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 0.92, scaleY: 0.72, scaleZ: 1.38, seed: 5
    });
    const eyeBallGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const claw = makeMesh(`crab_claw_${side}`, clawGeo, matCrab);
      claw.position.set(sx * 0.066 * S, -0.004 * S, 0.056 * S);
      claw.rotation.y = -sx * 0.42;
      crabGroup.add(claw);

      const eye = makeMesh(`crab_eye_${side}`, eyeBallGeo, matEye, false);
      eye.position.set(sx * 0.024 * S, 0.024 * S, 0.048 * S);
      crabGroup.add(eye);

      for (let leg = 0; leg < 3; leg++) {
        const zLeg = (0.018 - leg * 0.022) * S;
        makeStrutBetween(`crab_leg_${side}_${leg + 1}`,
          [sx * 0.054 * S, -0.006 * S, zLeg],
          [sx * 0.104 * S, -0.032 * S, zLeg - 0.010 * S],
          [0.007 * S, 0.0045 * S], matCrab, { embed: 0.006 * S, radialSeg: 6, parent: crabGroup });
      }
    }
    clawGeo.dispose(); eyeBallGeo.dispose();

    const buoyX = bHW + L.rBuoy + 0.058 * S;
    const buoyZ = bHD * 0.24;
    const buoyGroup = markNamedPart(makeGroup('harbor_buoy_group'));
    buoyGroup.position.set(buoyX, 0, buoyZ);
    animGroup.add(buoyGroup);

    const buoyProfile = [
      [0, 0],
      [L.rBuoy * 0.56, 0],
      [L.rBuoy * 0.88, L.buoyH * 0.16],
      [L.rBuoy, L.buoyH * 0.44],
      [L.rBuoy * 0.92, L.buoyH * 0.72],
      [L.rBuoy * 0.54, L.buoyH * 0.94],
      [L.rBuoy * 0.42, L.buoyH],
      [0, L.buoyH]
    ];
    const buoyGeo = makeLatheProfile(buoyProfile, 16);
    const buoyMesh = makeMesh('harbor_buoy_body', buoyGeo, matBuoy);
    buoyGroup.add(buoyMesh);
    buoyGeo.dispose();

    const stripeGeo = new THREE.CylinderGeometry(L.rBuoy * 1.015, L.rBuoy * 1.015, L.buoyH * 0.22, 16);
    const stripeMesh = makeMesh('harbor_buoy_stripe', stripeGeo, matStripe);
    stripeMesh.position.y = L.buoyH * 0.48;
    buoyGroup.add(stripeMesh);
    stripeGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBuoy * 0.36, 0],
      [L.rBuoy * 0.36, 0.026 * S],
      [L.rBuoy * 0.24, 0.046 * S],
      [0, 0.050 * S]
    ], 12);
    const beaconCap = markNamedPart(makeMesh('buoy_night_beacon', beaconCapGeo, matBeacon, false));
    beaconCap.position.y = L.buoyH - 0.004 * S;
    buoyGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const buoyEyeGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const buoyEye = makeMesh('buoy_rope_eye', buoyEyeGeo, matZinc);
    buoyEye.position.set(-L.rBuoy * 0.62, L.buoyH * 0.78, 0);
    buoyEye.rotation.y = Math.PI * 0.5;
    buoyGroup.add(buoyEye);
    buoyEyeGeo.dispose();

    const ropePts = [
      [tHW + 0.018 * S, L.topY - 0.010 * S, tHD * 0.36],
      [bHW + 0.052 * S, L.baseY + L.cageH * 0.58, bHD * 0.42],
      [bHW + 0.036 * S, L.rRope * 1.4, bHD * 0.54],
      [buoyX - L.rBuoy * 0.45, L.rRope * 1.3, buoyZ + L.rBuoy * 0.82],
      [buoyX - L.rBuoy * 0.92, L.buoyH * 0.38, buoyZ + L.rBuoy * 0.36],
      [buoyX - L.rBuoy * 0.62, L.buoyH * 0.78, buoyZ]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 7);
    const ropeMesh = markNamedPart(makeMesh('buoy_tether_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    addAutoCollider(buoyGroup, {
      name: 'col_buoy_float',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 8);
  for (const [hIdx, hx] of [[1, -L.lidW * 0.32], [2, L.lidW * 0.32]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matZinc);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    cageGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lHW = L.lidW * 0.5;
  const lidCorners = [
    [-lHW, 0, 0],
    [lHW, 0, 0],
    [lHW, 0, L.lidD],
    [-lHW, 0, L.lidD]
  ];
  const lidEdgeNames = ['rear', 'left', 'front', 'right'];
  for (let i = 0; i < 4; i++) {
    const nxt = (i + 1) % 4;
    makeStrutBetween(`lid_frame_${lidEdgeNames[i]}`, lidCorners[i], lidCorners[nxt], L.rFrame * 0.84, matFrame, {
      embed: 0.008 * S, radialSeg: 8, parent: lidOffset
    });
  }

  const lidXCount = Math.max(3, Math.round(L.lidW / (0.155 * S)));
  const lidZCount = 3;
  for (let i = 1; i <= lidXCount; i++) {
    const u = -1 + (2 * i) / (lidXCount + 1);
    const x = u * (lHW - 0.012 * S);
    makeStrutBetween(`lid_wire_z_${i}`, [x, -0.0035 * S, 0], [x, -0.0035 * S, L.lidD], L.rWire, matWire, {
      embed: 0.008 * S, radialSeg: 6, parent: lidOffset
    });
  }
  for (let j = 1; j <= lidZCount; j++) {
    const z = (j / (lidZCount + 1)) * L.lidD;
    makeStrutBetween(`lid_wire_x_${j}`, [-lHW, 0.0035 * S, z], [lHW, 0.0035 * S, z], L.rWire, matWire, {
      embed: 0.008 * S, radialSeg: 6, parent: lidOffset
    });
  }

  const latchStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.095 * S, 0.007 * S, 1, 2.4));
  const latchStrap = markNamedPart(makeMesh('lid_bungee_latch', latchStrapGeo, matRubber));
  latchStrap.position.set(0, 0.006 * S, L.lidD - 0.024 * S);
  lidOffset.add(latchStrap);
  latchStrapGeo.dispose();

  const latchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const latchClasp = markNamedPart(makeMesh('lid_latch_clasp', latchClaspGeo, matBeacon, false));
  latchClasp.position.set(0, -0.008 * S, L.lidD + 0.012 * S);
  lidOffset.add(latchClasp);
  latchClaspGeo.dispose();

  const handlePts = [
    [-0.085 * S, 0.006 * S, L.lidD * 0.52],
    [-0.068 * S, 0.058 * S, L.lidD * 0.52],
    [0.068 * S, 0.058 * S, L.lidD * 0.52],
    [0.085 * S, 0.006 * S, L.lidD * 0.52]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 7);
  const handleMesh = markNamedPart(makeMesh('lid_carry_handle', handleGeo, matRope));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.baseY + 0.08 * S, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.014 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [tHW + 0.036 * S, L.topY - 0.010 * S, tHD * 0.36], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cageGroup, {
    name: 'col_cage_body',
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