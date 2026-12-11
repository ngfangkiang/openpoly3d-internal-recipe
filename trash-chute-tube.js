// Asset: trash_chute_tube | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy-duty construction trash chute tube with interlocking ribbed hopper segments, side chains, rear scaffold spine, hinged top lid, and night safety beacon.

export const meta = {
  id: 'trash_chute_tube',
  name: 'Trash Chute Tube',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['construction', 'industrial', 'trash', 'chute', 'tube', 'debris', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper chute hopper cavity for tossed debris or pickup items',
    top_stack: 'Top center of closed hopper lid for stacking small props or additional chutes',
    slot_1: 'Side rail clamp mount on left flank for attaching work lights, signs, or tool hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'galvanized_steel', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    segmentCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHopperGuard: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow 3-Stack',
      values: { colorway: 'safety_yellow', accentColor: '', segmentCount: 3, hasHopperGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel 2-Stack',
      values: { colorway: 'galvanized_steel', accentColor: '', segmentCount: 2, hasHopperGuard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Hazard 4-Stack',
      values: { colorway: 'hazard_orange', accentColor: '', segmentCount: 4, hasHopperGuard: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Shift Beacon Chute',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', segmentCount: 3, hasHopperGuard: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Galvanized 4-Stack',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', segmentCount: 4, hasHopperGuard: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'construction_debris_skip',
    'warning_traffic_cone',
    'portable_work_light',
    'steel_scaffold_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'hazard_orange'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const segmentCount = clampInt(options.segmentCount, 2, 4, 3);
  const hasHopperGuard = options.hasHopperGuard !== undefined ? Boolean(options.hasHopperGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, segmentCount, hasHopperGuard, openAmount, nightMode, scale: scaleVal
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
    safety_yellow:    { primary: '#E6B325', dark: '#343A44', steel: '#B8C4D0', rubber: '#262B33', beacon: '#FF9E2C', stripe: '#1E2228' },
    galvanized_steel: { primary: '#8B98A6', dark: '#2F3540', steel: '#D0DAE4', rubber: '#242930', beacon: '#00E5FF', stripe: '#D4A24C' },
    hazard_orange:    { primary: '#E05A2B', dark: '#323842', steel: '#B8C4D0', rubber: '#252A32', beacon: '#FF9E2C', stripe: '#1F2329' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseH = 0.24 * S;
  const segH = 0.56 * S;
  const segStep = 0.48 * S;
  const rBaseOuter = 0.36 * S;
  const rSegTop = 0.33 * S;
  const rSegMid = 0.275 * S;
  const rSegBot = 0.235 * S;
  const wallT = 0.026 * S;
  const firstSegY = baseH - 0.04 * S;
  const topRimY = firstSegY + (segmentCount - 1) * segStep + segH;
  const lidThick = 0.052 * S;
  const rLid = rSegTop + 0.018 * S;
  const lidHingeZ = -rSegTop * 0.88;
  const smoothK = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, segmentCount, hasHopperGuard, baseH, segH, segStep,
    rBaseOuter, rSegTop, rSegMid, rSegBot, wallT,
    firstSegY, topRimY, lidThick, rLid, lidHingeZ, smoothK
  });

  const matChute = makeMat('mat_chute_body', 'primary_surface', {
    color: pal.primary,
    roughness: colorway === 'galvanized_steel' ? 0.34 : 0.46,
    metalness: colorway === 'galvanized_steel' ? 0.52 : 0.06,
    hdrMetalness: colorway === 'galvanized_steel' ? 0.82 : 0.10,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_chute_iron', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_chute_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_chute_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFE5B8',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_chute_body) {
      matByName.mat_chute_body.color.set(p.primary);
      const isMetal = applied.colorway === 'galvanized_steel';
      setBasePbr(matByName.mat_chute_body, {
        roughness: isMetal ? 0.34 : 0.46,
        metalness: isMetal ? 0.52 : 0.06,
        hdrMetalness: isMetal ? 0.82 : 0.10
      });
    }
    if (matByName.mat_chute_iron) matByName.mat_chute_iron.color.set(p.dark);
    if (matByName.mat_chute_steel) matByName.mat_chute_steel.color.set(p.steel);
    if (matByName.mat_chute_rubber) matByName.mat_chute_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  const radialSeg = lodSeg(22, 12);

  // 1. Heavy Rubber Discharge Plinth & Anchor Feet
  const baseProfile = [
    [0, 0],
    [L.rBaseOuter, 0],
    [L.rBaseOuter, 0.045 * S],
    [L.rBaseOuter * 0.92, 0.065 * S],
    [L.rBaseOuter * 0.86, L.baseH * 0.72],
    [L.rSegBot + 0.048 * S, L.baseH],
    [L.rSegBot - 0.01 * S, L.baseH],
    [L.rSegBot - 0.01 * S, 0.04 * S],
    [0, 0.04 * S]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, radialSeg));
  const baseMesh = markNamedPart(makeMesh('chute_base_plinth', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.12 * S, 0.012 * S, 1, L.smoothK));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const dist = L.rBaseOuter - 0.025 * S;
    const sx = Math.cos(ang) * dist;
    const sz = Math.sin(ang) * dist;
    const shoe = makeMesh(`base_anchor_shoe_${i + 1}`, shoeGeo, matIron);
    shoe.position.set(sx, 0.028 * S, sz);
    shoe.rotation.y = -ang;
    animGroup.add(shoe);

    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(sx, 0.062 * S, sz);
    animGroup.add(bolt);
  }
  shoeGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.13 * S, 0.016 * S, 1, L.smoothK, 0.92));
  const apron = markNamedPart(makeMesh('discharge_deflector_apron', apronGeo, matIron));
  apron.position.set(0, 0.125 * S, L.rBaseOuter * 0.78);
  apron.rotation.x = 0.22;
  animGroup.add(apron);
  apronGeo.dispose();

  // 2. Stacked Hollow Ribbed Tapered Trash Chute Segments
  const segProfile = [
    [L.rSegBot - L.wallT, 0],
    [L.rSegBot, 0],
    [L.rSegBot + 0.012 * S, 0.04 * S],
    [L.rSegMid, L.segH * 0.28],
    [L.rSegMid + 0.018 * S, L.segH * 0.34],
    [L.rSegMid + 0.018 * S, L.segH * 0.42],
    [L.rSegMid + 0.008 * S, L.segH * 0.47],
    [L.rSegMid + 0.022 * S, L.segH * 0.64],
    [L.rSegMid + 0.022 * S, L.segH * 0.72],
    [L.rSegTop - 0.015 * S, L.segH * 0.84],
    [L.rSegTop + 0.016 * S, L.segH * 0.93],
    [L.rSegTop + 0.016 * S, L.segH],
    [L.rSegTop - L.wallT, L.segH],
    [L.rSegTop - L.wallT - 0.012 * S, L.segH * 0.85],
    [L.rSegMid - L.wallT, L.segH * 0.40],
    [L.rSegBot - L.wallT, 0]
  ];
  const segGeo = bakeConvexEdgeHighlight(makeLatheProfile(segProfile, radialSeg));
  const collarRingGeo = new THREE.TorusGeometry(L.rSegTop + 0.012 * S, 0.015 * S, 8, radialSeg);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.056 * S, 0.010 * S, 1, L.smoothK));
  const chainLinkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);

  let topSegMesh = null;
  for (let i = 0; i < L.segmentCount; i++) {
    const segY = L.firstSegY + i * L.segStep;
    const segMesh = markNamedPart(makeMesh(`chute_segment_${i + 1}`, segGeo, matChute));
    segMesh.position.set(0, segY, 0);
    animGroup.add(segMesh);
    if (i === L.segmentCount - 1) topSegMesh = segMesh;

    const ring = makeMesh(`chute_collar_ring_${i + 1}`, collarRingGeo, matIron);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, segY + L.segH * 0.91, 0);
    animGroup.add(ring);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lugX = sx * (L.rSegTop + 0.016 * S);
      const lugY = segY + L.segH * 0.86;
      const lug = makeMesh(`chute_lug_${i + 1}_${sideTag}`, lugGeo, matSteel);
      lug.position.set(lugX, lugY, 0);
      animGroup.add(lug);

      if (i > 0) {
        const prevLugY = L.firstSegY + (i - 1) * L.segStep + L.segH * 0.86;
        const chainX = sx * (L.rSegTop + 0.036 * S);
        makeStrutBetween(
          `suspension_rod_${i}_${sideTag}`,
          [chainX, prevLugY, 0],
          [chainX, lugY, 0],
          0.010 * S,
          matSteel,
          { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
        for (let k = 1; k <= 3; k++) {
          const ly = prevLugY + ((lugY - prevLugY) * k) / 4;
          const link = makeMesh(`chain_link_${i}_${k}_${sideTag}`, chainLinkGeo, matSteel);
          link.position.set(chainX, ly, 0);
          link.rotation.y = k % 2 === 0 ? 0 : Math.PI / 2;
          animGroup.add(link);
        }
      }
    }
  }
  segGeo.dispose();
  collarRingGeo.dispose();
  lugGeo.dispose();
  chainLinkGeo.dispose();

  // 3. Front Stencil Nameplate Plate + Recessed Intake Rib Accent on Top Segment
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.16 * S, 0.036 * S, 0.010 * S, 1, L.smoothK));
  const badgePlate = markNamedPart(makeMesh('chute_front_nameplate', badgePlateGeo, matIron));
  const topSegY = L.firstSegY + (L.segmentCount - 1) * L.segStep;
  badgePlate.position.set(0, topSegY + L.segH * 0.56, L.rSegMid + 0.022 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  for (const [bi, bx, by] of [[1, -0.125, 0.056], [2, 0.125, 0.056], [3, -0.125, -0.056], [4, 0.125, -0.056]]) {
    const b = makeMesh(`nameplate_bolt_${bi}`, boltGeo, matSteel);
    b.rotation.x = Math.PI / 2;
    b.position.set(bx * S, topSegY + L.segH * 0.56 + by * S, L.rSegMid + 0.042 * S);
    animGroup.add(b);
  }

  const matHazardDecal = makeCanvasDecal('mat_chute_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C12E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 22);
      ctx2d.lineTo(x - 12, 22);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 14, h - 22);
      ctx2d.lineTo(x + 2, h);
      ctx2d.lineTo(x - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHUTE 04', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DEBRIS ONLY', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('chute_hazard_stencil', badgePlate, matHazardDecal, [0.25 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Scaffold Mounting Spine & Optional Hopper Guard + Asymmetric Beacon
  const spineZ = -(L.rSegTop + 0.055 * S);
  const spineBotY = L.baseH * 0.85;
  const spineTopY = L.topRimY - 0.09 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rear_spine_rail_${tag}`,
      [sx * 0.14 * S, spineBotY, spineZ],
      [sx * 0.14 * S, spineTopY, spineZ],
      0.018 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.058 * S, 0.095 * S, 0.010 * S, 1, L.smoothK));
  for (let i = 0; i < L.segmentCount; i++) {
    const cy = L.firstSegY + i * L.segStep + L.segH * 0.52;
    if (cy > spineTopY - 0.02 * S) continue;
    const clampBar = makeMesh(`rear_spine_clamp_${i + 1}`, clampGeo, matSteel);
    clampBar.position.set(0, cy, spineZ + 0.03 * S);
    animGroup.add(clampBar);
  }
  clampGeo.dispose();

  if (L.hasHopperGuard) {
    const guardY = L.topRimY - 0.12 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.04 * S, -0.09 * S], [0.04 * S, -0.09 * S], [0.05 * S, 0.06 * S], [-0.05 * S, 0.06 * S]],
      0.16 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`scaffold_outrigger_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      brk.position.set(sx * 0.15 * S, guardY, spineZ - 0.06 * S);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const rearCrossbar = makeMesh(
      'scaffold_rear_crossbar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, L.smoothK)),
      matSteel
    );
    rearCrossbar.position.set(0, guardY, spineZ - 0.12 * S);
    animGroup.add(rearCrossbar);

    // Asymmetric +X side warning beacon arm (clear of lid sweep arc)
    const armX = L.rSegTop + 0.105 * S;
    makeStrutBetween(
      'beacon_mount_arm',
      [L.rSegTop - 0.02 * S, guardY, 0],
      [armX, guardY + 0.05 * S, 0],
      0.016 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const beaconBase = markNamedPart(makeMesh(
      'safety_beacon_base',
      bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.055 * S, 0], [0.050 * S, 0.036 * S], [0, 0.036 * S]], 14)),
      matIron
    ));
    beaconBase.position.set(armX, guardY + 0.045 * S, 0);
    animGroup.add(beaconBase);

    const beaconCore = markNamedPart(makeMesh(
      'safety_beacon_core',
      makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.055 * S], [0.018 * S, 0.082 * S], [0, 0.088 * S]], 12),
      matBeacon,
      false
    ));
    beaconCore.position.set(armX, guardY + 0.075 * S, 0);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh(
      'safety_beacon_dome',
      makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.068 * S], [0.036 * S, 0.098 * S], [0.018 * S, 0.112 * S], [0, 0.116 * S]], 14),
      matGlass,
      false
    );
    beaconDome.position.set(armX, guardY + 0.075 * S, 0);
    animGroup.add(beaconDome);

    // Asymmetric -X side tool clamp plate
    const clampPlate = makeMesh(
      'side_rail_clamp_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.12 * S, 0.12 * S, 0.008 * S, 1, L.smoothK)),
      matIron
    );
    clampPlate.position.set(-(L.rSegTop + 0.018 * S), guardY - 0.04 * S, 0);
    animGroup.add(clampPlate);
  }

  // 5. Hinged Top Hopper Lid (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topRimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.052 * S, 0.010 * S, 1, L.smoothK));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matSteel);
  hingeKnuckle.position.set(0, 0.008 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidProfile = [
    [0, 0],
    [L.rLid, 0],
    [L.rLid, L.lidThick * 0.55],
    [L.rLid * 0.92, L.lidThick],
    [0, L.lidThick]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, radialSeg));
  const lidMesh = markNamedPart(makeMesh('chute_hopper_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0.004 * S, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.38, 0.018 * S, 0.044 * S, 0.006 * S, 1, L.smoothK));
  const lidRib = makeMesh('lid_reinforce_rib', lidRibGeo, matChute);
  lidRib.position.set(0, L.lidThick + 0.008 * S, -L.lidHingeZ);
  lidOffset.add(lidRib);
  lidRibGeo.dispose();

  const handlePts = [
    [-0.085 * S, L.lidThick * 0.7, -L.lidHingeZ + L.rLid * 0.68],
    [-0.085 * S, L.lidThick + 0.055 * S, -L.lidHingeZ + L.rLid * 0.78],
    [0.085 * S, L.lidThick + 0.055 * S, -L.lidHingeZ + L.rLid * 0.78],
    [0.085 * S, L.lidThick * 0.7, -L.lidHingeZ + L.rLid * 0.68]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 8, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('lid_grab_handle', handleGeo, matSteel));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const matLidIcon = makeCanvasDecal('mat_lid_drop_icon', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C12E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(w * 0.42, h * 0.24, w * 0.16, h * 0.28);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.50);
    ctx2d.lineTo(w * 0.72, h * 0.50);
    ctx2d.lineTo(w * 0.50, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('lid_top_icon', lidMesh, matLidIcon, [L.rLid * 1.15, L.rLid * 1.15], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Night indicator strip recessed on front of top rim (ensures night_or_state glow even without guard)
  const rimLedGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const rimLed = makeMesh('hopper_rim_led', rimLedGeo, matBeacon, false);
  rimLed.position.set(0, L.topRimY - 0.045 * S, L.rSegTop + 0.014 * S);
  animGroup.add(rimLed);
  rimLedGeo.dispose();
  boltGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.topRimY - 0.15 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.016 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rSegTop + 0.04 * S), L.topRimY - 0.16 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, topSegMesh], {
    name: 'col_chute_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_hopper_lid',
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