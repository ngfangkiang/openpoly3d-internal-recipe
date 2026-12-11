// Asset: airdrop_parachute_crate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical supply drop crate with hollow interior, hinged lid, signal beacon & 8-gore parachute.

export const meta = {
  id: 'airdrop_parachute_crate',
  name: 'Airdrop Parachute Crate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'beacon_signifier', 'customizable_colorway'],
  sceneTags: ['airdrop', 'supply', 'crate', 'parachute', 'tactical', 'loot', 'trigger', 'drop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate bay for supply packs, weapons, or rare loot drops',
    slot_1: 'Left interior compartment slot for tactical medkits or ammo boxes',
    slot_2: 'Right interior compartment slot for power cells or field gear',
    top_stack: 'Top center of hinged crate lid for stacking flares or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_red',
      options: ['tactical_red', 'olive_mil', 'rescue_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasParachute: {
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
      label: 'Tactical Red Airdrop',
      values: { colorway: 'tactical_red', accentColor: '', crateWidth: 1.05, hasParachute: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Detached Field Crate',
      values: { colorway: 'olive_mil', accentColor: '', crateWidth: 0.85, hasParachute: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rescue Drop',
      values: { colorway: 'rescue_amber', accentColor: '', crateWidth: 1.30, hasParachute: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Drop',
      values: { colorway: 'tactical_red', accentColor: '#00E5FF', crateWidth: 1.05, hasParachute: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Supply Cache',
      values: { colorway: 'olive_mil', accentColor: '#FF9E2C', crateWidth: 1.20, hasParachute: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'supply_flare_gun',
    'tactical_medkit_pack',
    'ammo_resupply_case',
    'emergency_signal_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_red', 'olive_mil', 'rescue_amber'], 'tactical_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.85, 1.30, 1.05);
  const hasParachute = options.hasParachute !== undefined ? Boolean(options.hasParachute) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasParachute, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tactical_red: {
      body: '#C93B4B', frame: '#3A414A', rubber: '#262B33', hardware: '#D4A24C',
      chuteMain: '#F2EDE4', chuteAlt: '#C93B4B', rope: '#C8B99B',
      medkit: '#EEF5FB', canister: '#4B6344', beacon: '#FF3B6B', stencilBg: '#232830'
    },
    olive_mil: {
      body: '#4B6344', frame: '#323840', rubber: '#23272E', hardware: '#C89B42',
      chuteMain: '#DDD1B8', chuteAlt: '#4B6344', rope: '#A89B82',
      medkit: '#E8EFEA', canister: '#6E5A3A', beacon: '#FF9E2C', stencilBg: '#222B20'
    },
    rescue_amber: {
      body: '#E07A2B', frame: '#2E343E', rubber: '#22262C', hardware: '#B8C4D0',
      chuteMain: '#F4F7FA', chuteAlt: '#E07A2B', rope: '#D0D6DE',
      medkit: '#FFF6E5', canister: '#2F6FD6', beacon: '#00E5FF', stencilBg: '#2A231E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.50 * S;
  const baseD = 0.70 * S;
  const footH = 0.068 * S;
  const lidH = 0.105 * S;
  const archH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rigAnchorY = lidHingeY - 0.045 * S;
  const canopyBaseY = lidHingeY + baseD * 1.24;
  const rCanopy = Math.max(baseW, baseD) * 0.94;
  const canopyH = rCanopy * 0.62;
  const rVent = rCanopy * 0.16;
  const rShroud = 0.0085 * S;
  const rBeacon = 0.046 * S;
  const rRivet = 0.011 * S;
  const rCanister = 0.052 * S;
  const smoothK = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, lidHingeY, lidHingeZ,
    rigAnchorY, canopyBaseY, rCanopy, canopyH, rVent, rShroud, rBeacon, rRivet, rCanister, smoothK
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_crate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matChuteMain = makeMat('mat_chute_main', 'cloth_accent', {
    color: pal.chuteMain, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matChuteAlt = makeMat('mat_chute_alt', 'cloth_accent', {
    color: pal.chuteAlt, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_chute_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matMedkit = makeMat('mat_supply_medkit', 'primary_surface', {
    color: pal.medkit, roughness: 0.44, metalness: 0.06
  });
  const matCanister = makeMat('mat_supply_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.62
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_chute_main) matByName.mat_chute_main.color.set(p.chuteMain);
    if (matByName.mat_chute_alt) matByName.mat_chute_alt.color.set(p.chuteAlt);
    if (matByName.mat_chute_rope) matByName.mat_chute_rope.color.set(p.rope);
    if (matByName.mat_supply_medkit) matByName.mat_supply_medkit.color.set(p.medkit);
    if (matByName.mat_supply_canister) matByName.mat_supply_canister.color.set(p.canister);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.55);
    }
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(bHex);
      setDayEmissive(matByName.mat_crate_led, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, bHex, 1.25);
    }
  });

  // ---- 1. Hollow Crate Base & Shock-Absorbing Skids ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.062 * S, L.baseH * 0.78, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, L.baseD + 0.04 * S, 0.016 * S, 2, L.smoothK));
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matRubber));
    skid.position.set(sx * (L.baseW * 0.5 - 0.08 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const skidCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.footH * 0.62, 0.08 * S, 0.012 * S, 1, 2.8));
  for (const [ci, sz] of [-1, 1].entries()) {
    const cross = makeMesh(`crate_skid_cross_${ci === 0 ? 'b' : 'f'}`, skidCrossGeo, matFrame);
    cross.position.set(0, L.footH * 0.65, sz * (L.baseD * 0.5 - 0.08 * S));
    animGroup.add(cross);
  }
  skidCrossGeo.dispose();

  // ---- 2. Exoskeleton Corner Bumpers, Perimeter Ribs & Rigging D-Rings ----
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.018 * S, 0.068 * S, 0.014 * S, 2, L.smoothK));
  const dRingBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const dRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 12);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`crate_corner_${tag}`, cornerPostGeo, matFrame);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      const bracket = makeMesh(`crate_rig_bracket_${tag}`, dRingBracketGeo, matHardware);
      bracket.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.rigAnchorY, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(bracket);

      const ring = makeMesh(`crate_rig_ring_${tag}`, dRingGeo, matFrame);
      ring.position.set(sx * (L.baseW * 0.5 + 0.036 * S), L.rigAnchorY, sz * (L.baseD * 0.5 + 0.022 * S));
      ring.rotation.y = sx * sz * (Math.PI * 0.25);
      animGroup.add(ring);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(rivet);
      }
    }

    // Side recessed carry handles
    const handleBar = makeStrutBetween(
      `crate_handle_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.52, -0.11 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.52, 0.11 * S],
      0.013 * S, matHardware, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(handleBar);
    for (const hz of [-0.11 * S, 0.11 * S]) {
      makeStrutBetween(
        `crate_handle_arm_${sx > 0 ? 'l' : 'r'}_${hz > 0 ? 'f' : 'b'}`,
        [sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.52, hz],
        [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.52, hz],
        0.012 * S, matFrame, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  cornerPostGeo.dispose(); dRingBracketGeo.dispose(); dRingGeo.dispose(); rivetGeo.dispose();

  // Horizontal bumper belts on front & rear
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const belt = makeMesh(`crate_belt_${sz > 0 ? 'f' : 'b'}`, beltGeo, matFrame);
    belt.position.set(0, L.footH + 0.055 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(belt);
  }
  beltGeo.dispose();

  // Front draw-latch & status LED strip
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.065 * S], [0.085 * S, 0.065 * S], [0.070 * S, -0.075 * S], [-0.070 * S, -0.075 * S]],
    0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_front_latch', latchGeo, matFrame));
  latchPlate.position.set(0, L.lidHingeY - 0.065 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(latchPlate);
  latchGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('crate_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // ---- 3. Front, Rear & Top Military Stencil Decals ----
  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18); ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2EDE4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 26, w - 20, h - 36);
    ctx2d.fillStyle = '#F2EDE4';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY DROP', w * 0.5, h * 0.54, w - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AIRBORNE // UNIT-01', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontDecal, [L.baseW * 0.52, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_crate_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EDE4';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIRDROP CARGO', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('GROSS WT: 140 KG', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.10 });

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearDecal, [L.baseW * 0.50, L.baseH * 0.40], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 4. Interior Shock Foam & Tactical Supply Cargo ----
  const foamY = L.footH + L.baseH * 0.25;
  const foamGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, L.baseD - 0.14 * S, 0.012 * S, 1, 2.6);
  const foamTray = makeMesh('crate_interior_foam', foamGeo, matRubber);
  foamTray.position.set(0, foamY, 0);
  animGroup.add(foamTray);
  foamGeo.dispose();

  const cargoBaseY = foamY + 0.022 * S;
  const medkitH = 0.17 * S;
  const medkitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, medkitH, L.baseD * 0.54, 0.018 * S, 2, L.smoothK));
  const medkit = markNamedPart(makeMesh('supply_medkit_case', medkitGeo, matMedkit));
  medkit.position.set(-L.baseW * 0.20, cargoBaseY + medkitH * 0.5, 0.02 * S);
  medkit.rotation.y = 0.08;
  animGroup.add(medkit);
  medkitGeo.dispose();

  const crossHGeo = makeRoundedBox(0.095 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5);
  const crossVGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 2.5);
  const crossH = makeMesh('supply_medkit_cross_h', crossHGeo, matBody);
  const crossV = makeMesh('supply_medkit_cross_v', crossVGeo, matBody);
  crossH.position.set(-L.baseW * 0.20, cargoBaseY + medkitH + 0.005 * S, 0.02 * S);
  crossV.position.set(-L.baseW * 0.20, cargoBaseY + medkitH + 0.005 * S, 0.02 * S);
  crossH.rotation.y = 0.08; crossV.rotation.y = 0.08;
  animGroup.add(crossH, crossV);
  crossHGeo.dispose(); crossVGeo.dispose();

  // Watertight tactical supply canisters
  const canH = 0.22 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.92, 0], [L.rCanister, 0.018 * S],
    [L.rCanister, canH * 0.78], [L.rCanister * 0.76, canH * 0.90],
    [L.rCanister * 0.76, canH], [0, canH]
  ], 14);
  for (const [ci, cx, cz] of [[1, L.baseW * 0.14, -0.09 * S], [2, L.baseW * 0.26, 0.08 * S]]) {
    const can = makeMesh(`supply_canister_${ci}`, canGeo, matCanister);
    can.position.set(cx, cargoBaseY, cz);
    animGroup.add(can);
  }
  canGeo.dispose();

  const cellH = 0.14 * S;
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.22, cellH, L.baseD * 0.26, 0.014 * S, 1, 2.8));
  const powerCell = markNamedPart(makeMesh('supply_power_cell', cellGeo, matFrame));
  powerCell.position.set(L.baseW * 0.11, cargoBaseY + cellH * 0.5, 0.12 * S);
  powerCell.rotation.y = -0.14;
  animGroup.add(powerCell);
  cellGeo.dispose();

  const cellGlowGeo = makeRoundedBox(L.baseW * 0.14, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  const cellGlow = makeMesh('supply_power_cell_glow', cellGlowGeo, matLed, false);
  cellGlow.position.set(L.baseW * 0.11, cargoBaseY + cellH + 0.005 * S, 0.12 * S);
  cellGlow.rotation.y = -0.14;
  animGroup.add(cellGlow);
  cellGlowGeo.dispose();

  // ---- 5. Hinged Hollow Lid, Barrel Hinges, Beacon & Antenna ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.30, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.02, L.baseW * 0.94, L.lidH, L.baseD * 1.02, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.070 * S, L.lidH + 0.016 * S, L.baseD * 1.04, L.baseD * 0.96, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`crate_lid_band_${bi + 1}`, bandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Rear heavy barrel hinges
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.11 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, 0, -0.008 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Front lid hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matHardware);
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Asymmetric Hero Focal Accent: Signal Beacon Strobe on Top-Right of Lid
  const beaconX = -L.baseW * 0.25;
  const beaconZ = L.baseD * 0.56;
  const beaconBaseY = L.lidH + L.archH * 0.72;

  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.28, 0], [L.rBeacon * 1.22, 0.032 * S],
    [L.rBeacon * 0.96, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const beaconCollar = markNamedPart(makeMesh('crate_beacon_collar', beaconCollarGeo, matFrame));
  beaconCollar.position.set(beaconX, beaconBaseY - 0.014 * S, beaconZ);
  lidOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.62, 0.055 * S],
    [L.rBeacon * 0.34, 0.088 * S], [0, 0.096 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('crate_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.024 * S, beaconZ);
  lidOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.96, 0.065 * S],
    [L.rBeacon * 0.78, 0.105 * S], [L.rBeacon * 0.40, 0.125 * S], [0, 0.130 * S]
  ], 14);
  const beaconDome = makeMesh('crate_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, beaconBaseY + 0.022 * S, beaconZ);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  // Short whip radio antenna on Top-Left Rear of Lid
  const antBaseX = L.baseW * 0.28;
  const antBaseZ = L.baseD * 0.26;
  const antBaseY = L.lidH + L.archH * 0.68;
  const antMountGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.046 * S, 0.008 * S, 1, 2.6);
  const antMount = makeMesh('crate_antenna_mount', antMountGeo, matFrame);
  antMount.position.set(antBaseX, antBaseY, antBaseZ);
  lidOffset.add(antMount);
  antMountGeo.dispose();

  makeStrutBetween(
    'crate_antenna_whip',
    [antBaseX, antBaseY + 0.008 * S, antBaseZ],
    [antBaseX + 0.04 * S, antBaseY + 0.26 * S, antBaseZ - 0.03 * S],
    [0.009 * S, 0.004 * S], matFrame, { embed: 0.008 * S, radialSeg: 8, parent: lidOffset }
  );
  const antTipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const antTip = makeMesh('crate_antenna_tip', antTipGeo, matBeacon, false);
  antTip.position.set(antBaseX + 0.04 * S, antBaseY + 0.26 * S, antBaseZ - 0.03 * S);
  lidOffset.add(antTip);
  antTipGeo.dispose();

  // Top-down emblem decal on lid
  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2EDE4';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.28, Math.PI, 0);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.44); ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.78, h * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(w * 0.40, h * 0.74, w * 0.20, h * 0.14);
  }, { width: 128, height: 128, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('crate_lid_emblem', lidMesh, matTopDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // ---- 6. Parachute Canopy & 8-Line Outward Suspension Rigging ----
  let canopyPivot = null;
  if (hasParachute) {
    canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.rigAnchorY, 0], {
      role: 'canopy_sway',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-8, 8], z: [-8, 8] },
      idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
    }));

    const yDomeLocal = L.canopyBaseY - L.rigAnchorY;
    const chuteThick = 0.026 * S;
    const steps = 10;
    const domePairs = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * Math.PI * 0.5;
      const r = L.rVent + (L.rCanopy - L.rVent) * Math.cos(ang);
      const y = yDomeLocal + L.canopyH * Math.sin(ang);
      domePairs.push([r, y]);
    }
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const ang = t * Math.PI * 0.5;
      const r = Math.max(0.02 * S, L.rVent + (L.rCanopy - L.rVent) * Math.cos(ang) - chuteThick * Math.cos(ang));
      const y = yDomeLocal + L.canopyH * Math.sin(ang) - chuteThick * Math.sin(ang);
      domePairs.push([r, y]);
    }
    domePairs.push(domePairs[0]);

    const canopyGeo = makeLatheProfile(domePairs, 24);
    const canopyMesh = markNamedPart(makeMesh('parachute_canopy_dome', canopyGeo, matChuteMain));
    canopyPivot.add(canopyMesh);
    canopyGeo.dispose();

    // 4 alternating colored accent gore panels (0, 90, 180, 270 deg)
    for (let gIdx = 0; gIdx < 4; gIdx++) {
      const phi = gIdx * (Math.PI * 0.5);
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const gorePath = [];
      const goreStations = [];
      for (let s = 0; s <= 6; s++) {
        const t = 0.03 + (s / 6) * 0.93;
        const ang = t * Math.PI * 0.5;
        const r = L.rVent + (L.rCanopy - L.rVent) * Math.cos(ang) + 0.008 * S * Math.cos(ang);
        const y = yDomeLocal + L.canopyH * Math.sin(ang) + 0.008 * S * Math.sin(ang);
        gorePath.push([r * cosP, y, r * sinP]);
        goreStations.push({
          t: s / 6,
          profile: 'd_trim',
          scaleX: 0.012 * S,
          scaleY: Math.max(0.03 * S, r * Math.sin(Math.PI / 8) * 0.92)
        });
      }
      const goreGeo = makeLoftSurface(gorePath, goreStations, {
        tubularSeg: 10, radialSeg: 6,
        binormalHint: [-sinP, 0, cosP],
        smoothStep: true
      });
      const goreMesh = makeMesh(`parachute_gore_alt_${gIdx + 1}`, goreGeo, matChuteAlt);
      canopyPivot.add(goreMesh);
      goreGeo.dispose();
    }

    // 8 radial seam ribs + hem tabs + 8 outward-flared shroud lines
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const cornerAnchors = [
      [+(L.baseW * 0.5 + 0.036 * S), 0, +(L.baseD * 0.5 + 0.022 * S)],
      [-(L.baseW * 0.5 + 0.036 * S), 0, +(L.baseD * 0.5 + 0.022 * S)],
      [-(L.baseW * 0.5 + 0.036 * S), 0, -(L.baseD * 0.5 + 0.022 * S)],
      [+(L.baseW * 0.5 + 0.036 * S), 0, -(L.baseD * 0.5 + 0.022 * S)]
    ];

    for (let k = 0; k < 8; k++) {
      const phi = (k + 0.5) * (Math.PI * 0.25);
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const seamPts = [];
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        const ang = t * Math.PI * 0.5;
        const r = L.rVent + (L.rCanopy - L.rVent) * Math.cos(ang) + 0.007 * S * Math.cos(ang);
        const y = yDomeLocal + L.canopyH * Math.sin(ang) + 0.007 * S * Math.sin(ang);
        seamPts.push([r * cosP, y, r * sinP]);
      }
      const seamGeo = makeTaperedTube(seamPts, [0.012 * S, 0.009 * S], 8, 5);
      const seamMesh = makeMesh(`parachute_seam_rib_${k + 1}`, seamGeo, matFrame);
      canopyPivot.add(seamMesh);
      seamGeo.dispose();

      const tabPos = [L.rCanopy * 0.99 * cosP, yDomeLocal - 0.010 * S, L.rCanopy * 0.99 * sinP];
      const tab = makeMesh(`parachute_hem_tab_${k + 1}`, tabGeo, matFrame);
      tab.position.set(tabPos[0], tabPos[1], tabPos[2]);
      tab.rotation.y = -phi + Math.PI * 0.5;
      canopyPivot.add(tab);

      const anchor = cornerAnchors[Math.floor(k / 2)];
      makeStrutBetween(
        `parachute_shroud_${k + 1}`,
        anchor,
        [tabPos[0], tabPos[1] + 0.008 * S, tabPos[2]],
        L.rShroud, matRope, { embed: 0.016 * S, radialSeg: 6, parent: canopyPivot }
      );
    }
    tabGeo.dispose();

    // Apex spill-vent collar & raised vent cap
    const ventRingGeo = new THREE.TorusGeometry(L.rVent, 0.018 * S, 8, 16);
    ventRingGeo.rotateX(Math.PI * 0.5);
    const ventRing = makeMesh('parachute_vent_collar', ventRingGeo, matFrame);
    ventRing.position.set(0, yDomeLocal + L.canopyH - 0.004 * S, 0);
    canopyPivot.add(ventRing);
    ventRingGeo.dispose();

    const ventCapGeo = makeLatheProfile([
      [0, 0], [L.rVent * 1.12, 0], [L.rVent * 1.05, 0.028 * S],
      [L.rVent * 0.55, 0.056 * S], [0, 0.068 * S]
    ], 16);
    const ventCap = markNamedPart(makeMesh('parachute_vent_cap', ventCapGeo, matChuteAlt));
    ventCap.position.set(0, yDomeLocal + L.canopyH + 0.042 * S, 0);
    canopyPivot.add(ventCap);
    ventCapGeo.dispose();

    for (let v = 0; v < 4; v++) {
      const va = v * (Math.PI * 0.5);
      makeStrutBetween(
        `parachute_vent_strut_${v + 1}`,
        [L.rVent * 0.95 * Math.cos(va), yDomeLocal + L.canopyH - 0.008 * S, L.rVent * 0.95 * Math.sin(va)],
        [L.rVent * 0.88 * Math.cos(va), yDomeLocal + L.canopyH + 0.050 * S, L.rVent * 0.88 * Math.sin(va)],
        0.009 * S, matRope, { embed: 0.010 * S, radialSeg: 5, parent: canopyPivot }
      );
    }
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.footH + L.baseH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.footH + L.baseH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, lidMesh], {
    name: 'col_crate_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyPivot) {
    addAutoCollider(canopyPivot, {
      name: 'col_parachute_canopy',
      type: 'box',
      parentNode: canopyPivot,
      layer: 'prop'
    });
  }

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