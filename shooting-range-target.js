// Asset: shooting_range_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Armored floor-mounted shooting range target with spring-loaded hinge_mechanism knockdown,
// selectable silhouette/bullseye/armored_popper plates, optional front ricochet deflector + hit beacon.

export const meta = {
  id: 'shooting_range_target',
  name: 'Shooting Range Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'hinge_knockdown', 'hit_indicator', 'customizable_colorway'],
  sceneTags: ['shooting_range', 'target', 'tactical', 'training', 'trigger', 'kinetic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bullseye_center: 'Front center impact zone on the target plate for hit-spark or scoring VFX',
    top_stack: 'Top crest of the target assembly for range flags or status markers',
    slot_1: 'Front-left deck pad for ammo boxes, range timers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_range',
      options: ['tactical_range', 'arcade_carnival', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetShape: {
      type: 'select',
      group: 'structure',
      default: 'silhouette',
      options: ['silhouette', 'bullseye', 'armored_popper']
    },
    hasDeflectorShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      label: 'Tactical Silhouette Target',
      values: {
        colorway: 'tactical_range',
        accentColor: '',
        targetShape: 'silhouette',
        hasDeflectorShield: true,
        knockdownAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bullseye Stand',
      values: {
        colorway: 'arcade_carnival',
        accentColor: '',
        targetShape: 'bullseye',
        hasDeflectorShield: false,
        knockdownAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Armored Popper',
      values: {
        colorway: 'hazard_steel',
        accentColor: '',
        targetShape: 'armored_popper',
        hasDeflectorShield: true,
        knockdownAmount: 0.0,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night Range Knockdown',
      values: {
        colorway: 'tactical_range',
        accentColor: '#00E5FF',
        targetShape: 'silhouette',
        hasDeflectorShield: true,
        knockdownAmount: 0.85,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Carnival Shielded Bullseye',
      values: {
        colorway: 'arcade_carnival',
        accentColor: '#FF9E2C',
        targetShape: 'bullseye',
        hasDeflectorShield: true,
        knockdownAmount: 0.35,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'range_ammo_crate',
    'tactical_sandbag_barricade',
    'range_shooting_bench',
    'electronic_shot_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_range', 'arcade_carnival', 'hazard_steel'], 'tactical_range');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetShape = pick(options.targetShape, ['silhouette', 'bullseye', 'armored_popper'], 'silhouette');
  const hasDeflectorShield = options.hasDeflectorShield !== undefined ? Boolean(options.hasDeflectorShield) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetShape, hasDeflectorShield, knockdownAmount, nightMode, scale: scaleVal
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
    tactical_range:  { armor: '#3D4842', face: '#EAE3D2', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038', beacon: '#3FB950', ringA: '#C93B4B', ringB: '#2E333B' },
    arcade_carnival: { armor: '#2F6FD6', face: '#FFF6E5', steel: '#C2CDD8', brass: '#E6B84C', rubber: '#333945', beacon: '#FF9E2C', ringA: '#D93848', ringB: '#2F6FD6' },
    hazard_steel:    { armor: '#464D57', face: '#F0ECE1', steel: '#AEB9C5', brass: '#E8A828', rubber: '#262A30', beacon: '#FF3B6B', ringA: '#E8A828', ringB: '#262A30' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_range;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.032 * S;
  const baseW = 0.86 * S;
  const baseH = 0.088 * S;
  const baseD = 0.78 * S;
  const deckH = 0.036 * S;
  const deckTopY = footH + baseH + deckH;
  const hingeY = deckTopY + 0.088 * S;
  const hingeZ = -0.04 * S;
  const mastH = 0.44 * S;
  const plateW = targetShape === 'bullseye' ? 0.58 * S : (targetShape === 'armored_popper' ? 0.48 * S : 0.54 * S);
  const plateH = targetShape === 'bullseye' ? 0.58 * S : (targetShape === 'armored_popper' ? 0.76 * S : 0.78 * S);
  const plateThick = 0.034 * S;
  const plateCenterY = mastH + plateH * 0.44;
  const plateTopY = plateCenterY + plateH * 0.5;
  const plateFrontZ = plateThick * 0.5;
  const rAxle = 0.026 * S;
  const rPlate = plateW * 0.5;
  const rGong = 0.145 * S;
  const rBeacon = 0.042 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.45);
  const weather = roleProfile?.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, deckH, deckTopY, hingeY, hingeZ,
    mastH, plateW, plateH, plateThick, plateCenterY, plateTopY, plateFrontZ,
    rAxle, rPlate, rGong, rBeacon, smooth
  });

  const matArmor = makeMat('mat_target_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matFace = makeMat('mat_target_face', 'primary_surface', {
    color: pal.face, roughness: 0.58, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_target_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLensGlass = makeMat('mat_target_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_range;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_target_armor) matByName.mat_target_armor.color.set(p.armor);
    if (matByName.mat_target_face) matByName.mat_target_face.color.set(p.face);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_beacon) {
      matByName.mat_target_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_target_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_target_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Floor Base & Corner Anchor Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, L.smooth, 0.96));
  const baseMesh = markNamedPart(makeMesh('range_base_chassis', baseGeo, matArmor));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.deckH, L.baseD - 0.06 * S, 0.012 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('range_base_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.footH + L.baseH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.010 * S, 1, 2.6);
  const anchorBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`base_rubber_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`base_anchor_bolt_${tag}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.deckTopY + 0.006 * S, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  anchorBoltGeo.dispose();

  // Rear Recoil Stop Pads & Back-3/4 Mechanical Detail
  const stopPadGeo = makeRoundedBox(0.12 * S, 0.052 * S, 0.08 * S, 0.014 * S, 2, 2.4);
  for (const [idx, sx] of [-1, 1].entries()) {
    const pad = makeMesh(`recoil_stop_pad_${idx + 1}`, stopPadGeo, matRubber);
    pad.position.set(sx * 0.16 * S, L.deckTopY + 0.022 * S, -L.baseD * 0.36);
    animGroup.add(pad);
  }
  stopPadGeo.dispose();

  const rearBoxGeo = makeRecessedPanel(0.24 * S, 0.082 * S, 0.064 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const rearBox = markNamedPart(makeMesh('rear_sensor_box', rearBoxGeo, matRubber));
  rearBox.position.set(0, L.footH + L.baseH * 0.62, -L.baseD * 0.5 - 0.018 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const rearHandleGeo = makeTaperedTube(
    [[-0.14 * S, L.deckTopY + 0.01 * S, -L.baseD * 0.44], [-0.14 * S, L.deckTopY + 0.05 * S, -L.baseD * 0.48], [0.14 * S, L.deckTopY + 0.05 * S, -L.baseD * 0.48], [0.14 * S, L.deckTopY + 0.01 * S, -L.baseD * 0.44]],
    0.014 * S, 12, 8
  );
  const rearHandle = makeMesh('rear_carry_handle', rearHandleGeo, matSteel);
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  // 2. Twin Hinge Trunnion Yokes & Torsion Axle
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.10 * S, 0], [0.10 * S, 0], [0.065 * S, 0.115 * S], [-0.065 * S, 0.115 * S]],
    0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const yoke = markNamedPart(makeMesh(`hinge_trunnion_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matArmor));
    yoke.position.set(sx * 0.165 * S, L.deckTopY - 0.008 * S, L.hingeZ);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.22 * S], [L.rAxle * 0.85, -0.22 * S], [L.rAxle * 1.15, -0.20 * S],
    [L.rAxle * 1.15, -0.185 * S], [L.rAxle, -0.18 * S], [L.rAxle, 0.18 * S],
    [L.rAxle * 1.15, 0.185 * S], [L.rAxle * 1.15, 0.20 * S], [L.rAxle * 0.85, 0.22 * S], [0, 0.22 * S]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_shaft', axleGeo, matBrass));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Twin Torsion Return Springs
  const springCoilGeo = new THREE.TorusGeometry(L.rAxle * 1.48, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    for (let c = 0; c < 3; c++) {
      const coil = makeMesh(`torsion_spring_${sx > 0 ? 'l' : 'r'}_${c + 1}`, springCoilGeo, matSteel);
      coil.rotation.y = Math.PI * 0.5;
      coil.position.set(sx * (0.072 * S + c * 0.022 * S), L.hingeY, L.hingeZ);
      animGroup.add(coil);
    }
  }
  springCoilGeo.dispose();

  // 3. Optional Front Ricochet Deflector Shield & Side Hit Beacon
  if (hasDeflectorShield) {
    const shieldW = L.baseW - 0.08 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0], [0.14 * S, 0], [0.02 * S, 0.24 * S], [-0.05 * S, 0.24 * S]],
      shieldW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const shieldMesh = markNamedPart(makeMesh('front_deflector_shield', shieldGeo, matArmor));
    shieldMesh.position.set(0, L.deckTopY - 0.012 * S, L.baseD * 0.26);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [ri, rx] of [-shieldW * 0.38, -shieldW * 0.14, shieldW * 0.14, shieldW * 0.38].entries()) {
      const riv = makeMesh(`deflector_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(rx, L.deckTopY + 0.165 * S, L.baseD * 0.315);
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_deflector_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252A32';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8A828';
      for (let x = -h; x < w + h; x += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x + 22, h);
        ctx2d.lineTo(x + 22 + h, 0);
        ctx2d.lineTo(x + h, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1C2026';
      ctx2d.fillRect(w * 0.28, h * 0.18, w * 0.44, h * 0.64);
      ctx2d.strokeStyle = '#E8A828';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(w * 0.28 + 3, h * 0.18 + 3, w * 0.44 - 6, h * 0.64 - 6);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LANE 01', w * 0.5, h * 0.52, w * 0.38);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('deflector_hazard_strip', shieldMesh, matHazardDecal, [shieldW * 0.74, 0.088 * S], {
      face: '+z',
      shape: 'rect',
      offsetUV: [0, -0.025 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Side Hit-Indicator Beacon Post (strictly outside target sweep width)
    const beaconX = L.baseW * 0.5 - 0.068 * S;
    const beaconZ = L.baseD * 0.22;
    const beaconBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.11 * S, 0.014 * S, 2, L.smooth));
    const beaconBox = markNamedPart(makeMesh('hit_beacon_housing', beaconBoxGeo, matRubber));
    beaconBox.position.set(beaconX, L.deckTopY + 0.105 * S, beaconZ);
    animGroup.add(beaconBox);
    beaconBoxGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 1)));
    const beaconCore = markNamedPart(makeMesh('hit_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(beaconX, L.deckTopY + 0.252 * S, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.24, 0], [L.rBeacon * 1.24, 0.048 * S],
      [L.rBeacon * 0.96, 0.082 * S], [0, 0.094 * S]
    ], 14);
    const beaconDome = makeMesh('hit_beacon_dome', beaconDomeGeo, matLensGlass, false);
    beaconDome.position.set(beaconX, L.deckTopY + 0.212 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_beacon_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E171D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#7CE896';
      ctx2d.font = 'bold 40px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('READY', w * 0.5, h * 0.36, w - 28);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 48px monospace';
      ctx2d.fillText('100', w * 0.5, h * 0.72, w - 28);
    }, {
      width: 256, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
      dayEmissive: '#3FB950', dayEmissiveIntensity: 0.14,
      nightEmissive: '#3FB950', nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('hit_beacon_screen', beaconBox, matScreenDecal, [0.074 * S, 0.11 * S], {
      face: '+z',
      shape: 'rect',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const cableGeo = makeTaperedTube(
      [[beaconX - 0.03 * S, L.deckTopY + 0.03 * S, beaconZ - 0.04 * S],
       [beaconX - 0.08 * S, L.deckTopY + 0.015 * S, -0.10 * S],
       [0.06 * S, L.footH + L.baseH * 0.65, -L.baseD * 0.48]],
      0.011 * S, 12, 8
    );
    const cableMesh = makeMesh('sensor_conduit_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 4. Hinged Knockdown Target Mechanism (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  // Keep offset at [0,0,0] while mounting decals so surface normals & bounds evaluate cleanly
  const targetOffset = makeOffsetGroup(leverPivot, 'target_knockdown_offset', { rot: [0, 0, 0] });

  const hubCollarGeo = makeLatheProfile([
    [0, -0.058 * S], [L.rAxle * 1.85, -0.058 * S], [L.rAxle * 1.85, 0.058 * S], [0, 0.058 * S]
  ], 14);
  const hubCollar = markNamedPart(makeMesh('target_hinge_collar', hubCollarGeo, matSteel));
  hubCollar.rotation.z = -Math.PI * 0.5;
  targetOffset.add(hubCollar);
  hubCollarGeo.dispose();

  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.mastH + 0.06 * S, 0.046 * S, 0.010 * S, 2, L.smooth, 0.90));
  const mastMesh = markNamedPart(makeMesh('target_spine_mast', mastGeo, matSteel));
  mastMesh.position.set(0, (L.mastH + 0.02 * S) * 0.5, 0);
  targetOffset.add(mastMesh);
  mastGeo.dispose();

  // Rear Reinforcement Rib & Strut Braces (Back-3/4 Structural Detail)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.plateH * 0.62, 0.032 * S, 0.008 * S, 1, 2.6));
  const rearRib = makeMesh('target_rear_rib', rearRibGeo, matArmor);
  rearRib.position.set(0, L.plateCenterY - 0.04 * S, -L.plateThick * 0.5 - 0.012 * S);
  targetOffset.add(rearRib);
  rearRibGeo.dispose();

  for (const [si, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `target_rear_brace_${si + 1}`,
      [sx * 0.025 * S, L.mastH * 0.45, -0.015 * S],
      [sx * L.plateW * 0.28, L.plateCenterY - 0.02 * S, -L.plateThick * 0.5 - 0.006 * S],
      0.013 * S,
      matSteel,
      { embed: 0.015 * S, parent: targetOffset }
    );
  }

  // 5. Selectable Target Plate Geometry + High-Contrast Scoring Decal
  let targetPlateMesh;
  if (targetShape === 'bullseye') {
    const discGeo = makeLatheProfile([
      [0, -L.plateThick * 0.5],
      [L.rPlate * 0.94, -L.plateThick * 0.5],
      [L.rPlate, -L.plateThick * 0.25],
      [L.rPlate, L.plateThick * 0.25],
      [L.rPlate * 0.94, L.plateThick * 0.5],
      [0, L.plateThick * 0.5]
    ], 24);
    targetPlateMesh = markNamedPart(makeMesh('target_bullseye_plate', discGeo, matFace));
    targetPlateMesh.rotation.x = Math.PI * 0.5;
    targetPlateMesh.position.set(0, L.plateCenterY, 0);
    targetOffset.add(targetPlateMesh);
    discGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rPlate * 0.98, 0.018 * S, 10, 28);
    const rimMesh = makeMesh('target_bullseye_rim', rimGeo, matArmor);
    rimMesh.position.set(0, L.plateCenterY, 0);
    targetOffset.add(rimMesh);
    rimGeo.dispose();

    const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rings = [
        [0.48, pal.face],
        [0.42, pal.ringB],
        [0.33, pal.face],
        [0.24, pal.ringA],
        [0.14, pal.face],
        [0.075, pal.ringA]
      ];
      for (const [frac, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.strokeStyle = 'rgba(30,34,40,0.45)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - w * 0.44, cy);
      ctx2d.lineTo(cx + w * 0.44, cy);
      ctx2d.moveTo(cx, cy - h * 0.44);
      ctx2d.lineTo(cx, cy + h * 0.44);
      ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.04, clipCircle: true });

    const decalDiam = L.rPlate * 1.72;
    mountSurfaceDecal('target_bullseye_rings', targetPlateMesh, matBullseyeDecal, [decalDiam, decalDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: targetOffset
    });
  } else if (targetShape === 'armored_popper') {
    const pw = L.plateW * 0.5;
    const ph = L.plateH * 0.5;
    const popperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-pw * 0.58, -ph],
      [pw * 0.58, -ph],
      [pw * 0.72, -ph * 0.05],
      [pw * 0.92, ph * 0.25],
      [pw * 0.88, ph * 0.68],
      [pw * 0.44, ph],
      [-pw * 0.44, ph],
      [-pw * 0.88, ph * 0.68],
      [-pw * 0.92, ph * 0.25],
      [-pw * 0.72, -ph * 0.05]
    ], L.plateThick, 0.009 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    targetPlateMesh = markNamedPart(makeMesh('target_popper_plate', popperGeo, matArmor));
    targetPlateMesh.position.set(0, L.plateCenterY, 0);
    targetOffset.add(targetPlateMesh);
    popperGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.24 * S, 0.028 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`popper_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matSteel);
      wing.position.set(sx * (pw * 0.96), L.plateCenterY + ph * 0.36, -0.004 * S);
      targetOffset.add(wing);
    }
    wingGeo.dispose();

    const gongGeo = makeLatheProfile([
      [0, -0.012 * S], [L.rGong * 0.92, -0.012 * S], [L.rGong, 0],
      [L.rGong * 0.92, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const gongMesh = markNamedPart(makeMesh('popper_center_gong', gongGeo, matFace));
    gongMesh.rotation.x = Math.PI * 0.5;
    gongMesh.position.set(0, L.plateCenterY + ph * 0.38, L.plateFrontZ + 0.008 * S);
    targetOffset.add(gongMesh);
    gongGeo.dispose();

    const matGongDecal = makeCanvasDecal('mat_popper_gong_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.face;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.ringA;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.face;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, clipCircle: true });

    mountSurfaceDecal('popper_gong_bullseye', gongMesh, matGongDecal, [L.rGong * 1.72, L.rGong * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: targetOffset
    });
  } else {
    // Tactical Silhouette (IPSC-style beveled steel torso + head plate)
    const sw = L.plateW * 0.5;
    const sh = L.plateH * 0.5;
    const silGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-sw * 0.84, -sh],
      [sw * 0.84, -sh],
      [sw * 0.96, sh * 0.32],
      [sw * 0.52, sh * 0.54],
      [sw * 0.44, sh * 0.96],
      [-sw * 0.44, sh * 0.96],
      [-sw * 0.52, sh * 0.54],
      [-sw * 0.96, sh * 0.32]
    ], L.plateThick, 0.009 * S, { axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2 }));
    targetPlateMesh = markNamedPart(makeMesh('target_silhouette_plate', silGeo, matFace));
    targetPlateMesh.position.set(0, L.plateCenterY, 0);
    targetOffset.add(targetPlateMesh);
    silGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, L.plateThick + 0.018 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const clampMesh = makeMesh(`silhouette_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matArmor);
      clampMesh.position.set(sx * sw * 0.86, L.plateCenterY - sh * 0.38, 0);
      targetOffset.add(clampMesh);
    }
    clampGeo.dispose();

    const matSilDecal = makeCanvasDecal('mat_silhouette_zone_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.face;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ringB;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(22, 22, w - 44, h - 44);
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(62, 58, w - 124, h - 116);
      ctx2d.fillStyle = pal.ringA;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.48, w * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.face;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.48, w * 0.065, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.ringB;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ZONE A', w * 0.5, h * 0.82, w - 96);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.04 });

    mountSurfaceDecal('silhouette_scoring_zones', targetPlateMesh, matSilDecal, [L.plateW * 0.72, L.plateH * 0.56], {
      face: '+z',
      shape: 'rect',
      offsetUV: [0, -0.07 * S],
      surfaceOffset: 0.0045 * S,
      parent: targetOffset
    });
  }

  // Top Number Tag Bracket + Mounting Bolts
  const tagBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const tagBracket = makeMesh('target_top_tag', tagBracketGeo, matBrass);
  tagBracket.position.set(0, L.plateTopY + 0.016 * S, 0);
  targetOffset.add(tagBracket);
  tagBracketGeo.dispose();

  const plateBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const [bi, bx, by] of [[1, -0.045 * S, -0.05 * S], [2, 0.045 * S, -0.05 * S], [3, -0.045 * S, 0.05 * S], [4, 0.045 * S, 0.05 * S]]) {
    const pb = makeMesh(`target_rear_bolt_${bi}`, plateBoltGeo, matBrass);
    pb.rotation.x = Math.PI * 0.5;
    pb.position.set(bx, L.plateCenterY + by, -L.plateThick * 0.5 - 0.026 * S);
    targetOffset.add(pb);
  }
  plateBoltGeo.dispose();

  // Apply preview knockdown tilt to targetOffset (leverPivot stays strictly [0,0,0])
  targetOffset.rotation.set(-knockdownAmount * (80 * Math.PI / 180), 0, 0);

  // 6. Standard Sockets & Colliders
  addSocket('bullseye_center', targetOffset, [0, L.plateCenterY, L.plateFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', targetOffset, [0, L.plateTopY + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.30, L.deckTopY, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, deckMesh], {
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(targetPlateMesh, {
    name: 'col_target_plate',
    type: 'box',
    parentNode: targetOffset,
    layer: 'mechanism'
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