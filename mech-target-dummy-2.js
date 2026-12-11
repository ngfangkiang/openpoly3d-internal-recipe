// Asset: mech_target_dummy | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized spring-hinged combat training mech target dummy with recoil damper & pop-out paddles.

export const meta = {
  id: 'mech_target_dummy',
  name: 'Mech Target Dummy',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'combat_target', 'customizable_colorway'],
  sceneTags: ['mech', 'target', 'dummy', 'training', 'sci-fi', 'range', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of mech dummy head crown for status icons, hats, or markers',
    interior_socket: 'Front steel plinth deck for range beacons or pickup drops',
    slot_1: 'Center chest bullseye anchor for hit-impact VFX bursts',
    slot_2: 'Visor head anchor for critical headshot VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_olive', 'cyber_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.50,
      max: 2.10,
      step: 0.05
    },
    hasSidePaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armorTier: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['light', 'heavy']
    },
    hitTilt: {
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
      label: 'Heavy Range Dummy',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        dummyHeight: 1.80,
        hasSidePaddles: true,
        armorTier: 'heavy',
        hitTilt: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Light Compact Target',
      values: {
        colorway: 'tactical_olive',
        accentColor: '',
        dummyHeight: 1.50,
        hasSidePaddles: false,
        armorTier: 'light',
        hitTilt: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Boss Dummy',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        dummyHeight: 2.10,
        hasSidePaddles: true,
        armorTier: 'heavy',
        hitTilt: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Cyber Range',
      values: {
        colorway: 'cyber_white',
        accentColor: '#00E5FF',
        dummyHeight: 1.85,
        hasSidePaddles: true,
        armorTier: 'heavy',
        hitTilt: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Stripped Recoil Frame',
      values: {
        colorway: 'tactical_olive',
        accentColor: '#FF3B6B',
        dummyHeight: 1.70,
        hasSidePaddles: true,
        armorTier: 'light',
        hitTilt: 0.7,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'range_ammo_crate',
    'laser_target_projector',
    'ballistic_cover_barrier',
    'hologram_score_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight,
    buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'cyber_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.50, 2.10, 1.80);
  const hasSidePaddles = options.hasSidePaddles !== undefined ? Boolean(options.hasSidePaddles) : true;
  const armorTier = pick(options.armorTier, ['light', 'heavy'], 'heavy');
  const hitTilt = clamp(options.hitTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasSidePaddles, armorTier, hitTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_yellow: {
      armor: '#E5A924',
      metal: '#3E4652',
      iron: '#2B313B',
      chrome: '#B8C4D0',
      rubber: '#242830',
      target: '#F2EFE6',
      bullseye: '#D9383A',
      emissive: '#00E5FF'
    },
    tactical_olive: {
      armor: '#5C6F4E',
      metal: '#3B424A',
      iron: '#292F36',
      chrome: '#AEB8C4',
      rubber: '#23272B',
      target: '#EDE8DA',
      bullseye: '#E86A24',
      emissive: '#FF9E2C'
    },
    cyber_white: {
      armor: '#DCE3EC',
      metal: '#364256',
      iron: '#252E3D',
      chrome: '#C8D3DF',
      rubber: '#232833',
      target: '#F4F7FA',
      bullseye: '#FF3B6B',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const padH = 0.024 * S;
  const baseH = 0.085 * S;
  const baseW = 0.76 * S;
  const baseD = 0.66 * S;
  const hingeY = padH + baseH + 0.082 * S;
  const hingeZ = -0.02 * S;

  const headH = 0.28 * S;
  const headW = 0.30 * S;
  const headD = 0.28 * S;
  const neckH = 0.095 * S;
  const torsoH = clamp(totalH * 0.31, 0.44 * S, 0.64 * S, 0.54 * S);
  const torsoW = 0.56 * S;
  const torsoD = 0.34 * S;
  const postH = Math.max(0.38 * S, totalH - hingeY - torsoH - neckH - headH - 0.06 * S);

  const torsoCenterY = postH + torsoH * 0.5;
  const headPivotY = postH + torsoH + neckH;
  const paddleX = torsoW * 0.5 + 0.21 * S;
  const paddleY = torsoCenterY + 0.03 * S;
  const damperBaseY = padH + baseH + 0.025 * S;
  const damperBaseZ = -baseD * 0.36;
  const damperTopY = postH * 0.76;
  const damperTopZ = -0.095 * S;

  const L = strictLayout({
    S, totalH, padH, baseH, baseW, baseD, hingeY, hingeZ,
    postH, torsoH, torsoW, torsoD, torsoCenterY,
    neckH, headH, headW, headD, headPivotY,
    paddleX, paddleY, damperBaseY, damperBaseZ, damperTopY, damperTopZ,
    isHeavy: armorTier === 'heavy',
    hasSidePaddles
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matArmor = makeMat('mat_dummy_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_dummy_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matChrome = makeMat('mat_dummy_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_dummy_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTarget = makeMat('mat_dummy_target', 'cloth_accent', {
    color: pal.target,
    roughness: 0.54,
    metalness: 0.02
  });
  const matAccentPlate = makeMat('mat_dummy_bullseye', 'secondary_trim', {
    color: pal.bullseye,
    roughness: 0.42,
    metalness: 0.06
  });
  const matVisorGlass = makeMat('mat_dummy_visor_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.22,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_dummy_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_dummy_armor) matByName.mat_dummy_armor.color.set(p.armor);
    if (matByName.mat_dummy_metal) matByName.mat_dummy_metal.color.set(p.metal);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_chrome) matByName.mat_dummy_chrome.color.set(p.chrome);
    if (matByName.mat_dummy_rubber) matByName.mat_dummy_rubber.color.set(p.rubber);
    if (matByName.mat_dummy_target) matByName.mat_dummy_target.color.set(p.target);
    if (matByName.mat_dummy_bullseye) matByName.mat_dummy_bullseye.color.set(p.bullseye);
    if (matByName.mat_dummy_emissive) {
      matByName.mat_dummy_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_dummy_emissive, gHex, 1.45);
    }
  });

  // ---- 1. Stationary Heavy Steel Plinth & Recoil Hinge Base ----
  const bw = L.baseW * 0.5;
  const bd = L.baseD * 0.5;
  const cham = 0.11 * S;
  const plinthPts = [
    [-bw + cham, -bd], [bw - cham, -bd], [bw, -bd + cham], [bw, bd - cham],
    [bw - cham, bd], [-bw + cham, bd], [-bw, bd - cham], [-bw, -bd + cham]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.baseH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('dummy_base_plinth', plinthGeo, matMetal));
  plinthMesh.position.set(0, L.padH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.032 * S, L.baseD * 0.72, 0.012 * S, 2, smooth));
  const upperDeck = makeMesh('dummy_base_deck', upperDeckGeo, matIron);
  upperDeck.position.set(0, L.padH + L.baseH + 0.010 * S, -0.015 * S);
  animGroup.add(upperDeck);
  upperDeckGeo.dispose();

  const footGeo = makeRoundedBox(0.14 * S, L.padH + 0.008 * S, 0.14 * S, 0.010 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.11 * S);
      const fz = sz * (L.baseD * 0.5 - 0.11 * S);
      const foot = makeMesh(`dummy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, (L.padH + 0.008 * S) * 0.5, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`dummy_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(fx, L.padH + L.baseH + 0.006 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.58, 0.056 * S, 0.065 * S, 0.012 * S, 2, 2.4));
  const frontBumper = markNamedPart(makeMesh('dummy_front_bumper', frontBumperGeo, matArmor));
  frontBumper.position.set(0, L.padH + L.baseH * 0.55, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(frontBumper);
  frontBumperGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_dummy_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.28 + 2, h * 0.14 + 2, w * 0.44 - 4, h * 0.72 - 4);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-07', w * 0.5, h * 0.52, w * 0.38);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('dummy_front_stencil', frontBumper, matHazardDecal, [L.baseW * 0.48, 0.038 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin hinge clevis gussets & axle pin
  const gussetPts = [
    [-0.085 * S, 0], [0.085 * S, 0], [0.052 * S, 0.115 * S], [-0.052 * S, 0.115 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`dummy_hinge_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matMetal);
    gusset.position.set(sx * 0.095 * S, L.padH + L.baseH + 0.004 * S, L.hingeZ);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.145 * S], [0.034 * S, -0.145 * S], [0.034 * S, -0.125 * S],
    [0.026 * S, -0.125 * S], [0.026 * S, 0.125 * S],
    [0.034 * S, 0.125 * S], [0.034 * S, 0.145 * S], [0, 0.145 * S]
  ], lodSeg(14, 10));
  const axleMesh = markNamedPart(makeMesh('dummy_hinge_axle', axleGeo, matChrome));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const damperLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, 0.075 * S, 0.010 * S, 1, 2.5));
  const damperLug = makeMesh('dummy_damper_base_lug', damperLugGeo, matIron);
  damperLug.position.set(0, L.damperBaseY, L.damperBaseZ);
  animGroup.add(damperLug);
  damperLugGeo.dispose();

  // ---- 2. Spring-Hinged Tilting Lever Pivot (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'impact_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 10] },
    defaultOpenRatio: hitTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_recoil_offset', { rot: [-hitTilt * 0.52, 0, 0] });

  // Spine column & ribbed rubber shock boot
  const hubKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.105 * S, 0.125 * S, 0.018 * S, 2, 2.4));
  const hubKnuckle = makeMesh('dummy_spine_knuckle', hubKnuckleGeo, matIron);
  hubKnuckle.position.set(0, 0.015 * S, 0);
  leverOffset.add(hubKnuckle);
  hubKnuckleGeo.dispose();

  const bellowsPts = [[0, 0.055 * S]];
  const bootBotY = 0.055 * S;
  const bootTopY = Math.min(L.postH * 0.52, 0.28 * S);
  const bellowsRings = 4;
  for (let i = 0; i <= bellowsRings * 2; i++) {
    const t = i / (bellowsRings * 2);
    const y = bootBotY + t * (bootTopY - bootBotY);
    const r = (i % 2 === 0 ? 0.068 : 0.092) * S;
    bellowsPts.push([r, y]);
  }
  bellowsPts.push([0, bootTopY]);
  const bellowsGeo = makeLatheProfile(bellowsPts, lodSeg(16, 10));
  const bellowsMesh = markNamedPart(makeMesh('dummy_shock_bellows', bellowsGeo, matRubber));
  leverOffset.add(bellowsMesh);
  bellowsGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.postH + 0.04 * S, 0.135 * S, 0.018 * S, 2, smooth, 1.12));
  const spineMesh = markNamedPart(makeMesh('dummy_spine_post', spineGeo, matMetal));
  spineMesh.position.set(0, L.postH * 0.5 + 0.01 * S, 0);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  // Waist telemetry collar & flanking rubber bumpers
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.105 * S, 0.24 * S, 0.022 * S, 2, smooth));
  const waistMesh = markNamedPart(makeMesh('dummy_waist_collar', waistGeo, matIron));
  waistMesh.position.set(0, L.postH - 0.015 * S, 0);
  leverOffset.add(waistMesh);
  waistGeo.dispose();

  // Rear hydraulic recoil damper piston (coupled look_at_pair)
  buildTelescopingPiston(
    'recoil_damper',
    animGroup,
    [0, L.damperBaseY, L.damperBaseZ],
    leverOffset,
    [0, L.damperTopY, L.damperTopZ],
    [0.032 * S, 0.017 * S],
    { cylinder: matMetal, rod: matChrome },
    { embed: 0.018 * S, maxStrokeRatio: 1.85 }
  );

  // ---- 3. Hero Mech Torso & Recessed Bullseye Target ----
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.044 * S, 2, smooth, 1.14));
  const torsoMesh = markNamedPart(makeMesh('dummy_mech_torso', torsoGeo, matArmor));
  torsoMesh.position.set(0, L.torsoCenterY, 0);
  leverOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Recessed front chest target housing
  const chestBayW = L.torsoW * 0.78;
  const chestBayH = L.torsoH * 0.72;
  const chestBayD = 0.056 * S;
  const chestBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    chestBayW, chestBayH, chestBayD, 0.034 * S, 0.026 * S, 0.010 * S, { face: '+z' }
  ));
  const chestBay = markNamedPart(makeMesh('dummy_chest_target_frame', chestBayGeo, matIron));
  chestBay.position.set(0, L.torsoCenterY - 0.018 * S, L.torsoD * 0.5 + 0.010 * S);
  leverOffset.add(chestBay);
  chestBayGeo.dispose();

  // Circular chest bullseye disc mounted inside recessed chest bay
  const rChestDisc = Math.min(chestBayW, chestBayH) * 0.41;
  const chestDiscGeo = makeLatheProfile([
    [0, -0.012 * S], [rChestDisc, -0.012 * S], [rChestDisc, 0.008 * S],
    [rChestDisc * 0.94, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(24, 14));
  const chestDisc = markNamedPart(makeMesh('dummy_chest_target_disc', chestDiscGeo, matTarget));
  chestDisc.rotation.x = Math.PI * 0.5;
  chestDisc.position.set(0, L.torsoCenterY - 0.018 * S, L.torsoD * 0.5 + 0.016 * S);
  leverOffset.add(chestDisc);
  chestDiscGeo.dispose();

  const matChestTargetDecal = makeCanvasDecal('mat_dummy_chest_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = Math.min(w, h) * 0.48;
    const rings = [
      [1.0, '#F2EFE6'],
      [0.82, '#D9383A'],
      [0.62, '#F2EFE6'],
      [0.42, '#D9383A'],
      [0.20, '#F2EFE6'],
      [0.10, '#232830']
    ];
    for (const [rf, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * rf, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(35,40,48,0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.92, cy);
    ctx2d.lineTo(cx + rMax * 0.92, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.92);
    ctx2d.lineTo(cx, cy + rMax * 0.92);
    ctx2d.stroke();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100', cx, cy - rMax * 0.71, rMax * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.04 });
  mountSurfaceDecal('dummy_chest_bullseye_decal', chestDisc, matChestTargetDecal, [rChestDisc * 1.82, rChestDisc * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // Upper chest hit-counter LED status bezel (3 pips)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const ledBezel = makeMesh('dummy_chest_led_bezel', ledBezelGeo, matIron);
  ledBezel.position.set(0, L.torsoCenterY + L.torsoH * 0.39, L.torsoD * 0.5 + 0.012 * S);
  leverOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledPipGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (const [idx, lx] of [-0.068, 0, 0.068].entries()) {
    const pip = makeMesh(`dummy_hit_led_${idx + 1}`, ledPipGeo, matEmissive, false);
    pip.position.set(lx * S, L.torsoCenterY + L.torsoH * 0.39, L.torsoD * 0.5 + 0.026 * S);
    leverOffset.add(pip);
  }
  ledPipGeo.dispose();

  // Macro Asymmetric Accent 1: Right-side external telemetry box + coiled cable
  const telBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.16 * S, 0.14 * S, 0.014 * S, 2, 2.5));
  const telBox = markNamedPart(makeMesh('dummy_telemetry_box', telBoxGeo, matMetal));
  telBox.position.set(-L.torsoW * 0.5 - 0.026 * S, L.torsoCenterY - 0.11 * S, -0.02 * S);
  leverOffset.add(telBox);
  telBoxGeo.dispose();

  const telCableGeo = makeTaperedTube([
    [-L.torsoW * 0.5 - 0.03 * S, L.torsoCenterY - 0.18 * S, -0.02 * S],
    [-L.torsoW * 0.48, L.postH + 0.04 * S, -0.05 * S],
    [-0.14 * S, L.postH - 0.01 * S, -0.04 * S]
  ], 0.013 * S, 12, 8);
  const telCable = makeMesh('dummy_telemetry_cable', telCableGeo, matRubber);
  leverOffset.add(telCable);
  telCableGeo.dispose();

  // Macro Asymmetric Accent 2: Left-shoulder tactical range antenna + glowing beacon tip
  const antBaseGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.028 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);
  const antBase = makeMesh('dummy_antenna_base', antBaseGeo, matIron);
  antBase.position.set(L.torsoW * 0.38, L.torsoCenterY + L.torsoH * 0.5 - 0.008 * S, -0.075 * S);
  leverOffset.add(antBase);
  antBaseGeo.dispose();

  const antWhipGeo = makeTaperedTube([
    [L.torsoW * 0.38, L.torsoCenterY + L.torsoH * 0.5 + 0.02 * S, -0.075 * S],
    [L.torsoW * 0.42, L.torsoCenterY + L.torsoH * 0.5 + 0.24 * S, -0.095 * S],
    [L.torsoW * 0.44, L.torsoCenterY + L.torsoH * 0.5 + 0.42 * S, -0.11 * S]
  ], [0.011 * S, 0.008 * S, 0.005 * S], 10, 8);
  const antWhip = markNamedPart(makeMesh('dummy_range_antenna', antWhipGeo, matChrome));
  leverOffset.add(antWhip);
  antWhipGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const antTip = makeMesh('dummy_antenna_beacon', antTipGeo, matEmissive, false);
  antTip.position.set(L.torsoW * 0.44, L.torsoCenterY + L.torsoH * 0.5 + 0.425 * S, -0.11 * S);
  leverOffset.add(antTip);
  antTipGeo.dispose();

  // ---- 4. Armor Tier Structural Variation (Heavy vs Light Back & Shoulders) ----
  if (L.isHeavy) {
    // Heavy rear power-pack battery module + cooling fins + twin exhaust stacks
    const packW = L.torsoW * 0.70;
    const packH = L.torsoH * 0.72;
    const packD = 0.16 * S;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.024 * S, 2, smooth));
    const packMesh = markNamedPart(makeMesh('dummy_rear_powerpack', packGeo, matMetal));
    packMesh.position.set(0, L.torsoCenterY + 0.01 * S, -L.torsoD * 0.5 - packD * 0.42);
    leverOffset.add(packMesh);
    packGeo.dispose();

    const ventGeo = makeRoundedBox(packW * 0.76, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`dummy_pack_vent_${vi + 1}`, ventGeo, matIron);
      vent.position.set(0, L.torsoCenterY - 0.08 * S + vi * 0.055 * S, -L.torsoD * 0.5 - packD * 0.88);
      leverOffset.add(vent);
    }
    ventGeo.dispose();

    const chargeBarGeo = makeRoundedBox(packW * 0.46, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.2);
    const chargeBar = makeMesh('dummy_pack_charge_led', chargeBarGeo, matEmissive, false);
    chargeBar.position.set(0, L.torsoCenterY + 0.12 * S, -L.torsoD * 0.5 - packD * 0.89);
    leverOffset.add(chargeBar);
    chargeBarGeo.dispose();

    const pipeGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.15 * S], [0.036 * S, 0.16 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const pipe = makeMesh(`dummy_exhaust_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matChrome);
      pipe.position.set(sx * packW * 0.30, L.torsoCenterY + packH * 0.44, -L.torsoD * 0.5 - packD * 0.45);
      pipe.rotation.x = -0.18;
      leverOffset.add(pipe);
    }
    pipeGeo.dispose();

    // Heavy curved shoulder pauldrons & armored neck gorget
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.22 * S, 0.028 * S, 2.2, 1.4, { segX: 8, segY: 8, oval: 0.35 }));
    for (const sx of [-1, 1]) {
      const pauldron = markNamedPart(makeMesh(`dummy_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matArmor));
      pauldron.position.set(sx * (L.torsoW * 0.5 + 0.038 * S), L.torsoCenterY + L.torsoH * 0.34, 0);
      pauldron.rotation.set(0, sx * Math.PI * 0.5, sx * -0.26);
      leverOffset.add(pauldron);
    }
    pauldronGeo.dispose();

    const gorgetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.26 * S, 0.018 * S, 2, smooth));
    const gorget = makeMesh('dummy_neck_gorget', gorgetGeo, matIron);
    gorget.position.set(0, L.postH + L.torsoH + 0.015 * S, 0);
    leverOffset.add(gorget);
    gorgetGeo.dispose();
  } else {
    // Light tier: exposed rear steel X-truss + compact sensor junction box
    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.085 * S, 0.016 * S, 2, smooth));
    const jbox = markNamedPart(makeMesh('dummy_rear_junction', jboxGeo, matIron));
    jbox.position.set(0, L.torsoCenterY + 0.02 * S, -L.torsoD * 0.5 - 0.028 * S);
    leverOffset.add(jbox);
    jboxGeo.dispose();

    const backZ = -L.torsoD * 0.5 - 0.015 * S;
    makeStrutBetween('dummy_rear_brace_a', [-0.18 * S, L.torsoCenterY - 0.16 * S, backZ], [0.18 * S, L.torsoCenterY + 0.18 * S, backZ], 0.015 * S, matChrome, { parent: leverOffset });
    makeStrutBetween('dummy_rear_brace_b', [0.18 * S, L.torsoCenterY - 0.16 * S, backZ], [-0.18 * S, L.torsoCenterY + 0.18 * S, backZ], 0.015 * S, matChrome, { parent: leverOffset });
  }

  // ---- 5. Articulated Side Target Paddles (Structure Knob) ----
  if (L.hasSidePaddles) {
    const rPaddleDisc = 0.118 * S;
    const matPaddleDecal = makeCanvasDecal('mat_dummy_paddle_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = Math.min(w, h) * 0.48;
      const rings = [
        [1.0, '#F2EFE6'],
        [0.72, '#D9383A'],
        [0.42, '#F2EFE6'],
        [0.18, '#232830']
      ];
      for (const [rf, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * rf, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#F2EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('50', cx, cy - rMax * 0.55, rMax * 0.55);
    }, { width: 192, height: 192, clipCircle: true, roughness: 0.46, metalness: 0.04 });

    const pHalf = 0.145 * S;
    const pCham = 0.045 * S;
    const paddlePts = [
      [-pHalf + pCham, -pHalf], [pHalf - pCham, -pHalf], [pHalf, -pHalf + pCham], [pHalf, pHalf - pCham],
      [pHalf - pCham, pHalf], [-pHalf + pCham, pHalf], [-pHalf, pHalf - pCham], [-pHalf, -pHalf + pCham]
    ];
    const paddlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const paddleDiscGeo = makeLatheProfile([
      [0, -0.006 * S], [rPaddleDisc, -0.006 * S], [rPaddleDisc, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(18, 12));
    const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.088 * S, 10);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const shoulderAnchorX = sgn * (L.torsoW * 0.5 - 0.01 * S);
      const hingeX = sgn * (L.torsoW * 0.5 + 0.105 * S);

      makeStrutBetween(
        `dummy_paddle_arm_${side}`,
        [shoulderAnchorX, L.paddleY, 0],
        [hingeX, L.paddleY, 0],
        0.024 * S,
        matMetal,
        { embed: 0.02 * S, parent: leverOffset }
      );

      const knuckle = makeMesh(`dummy_paddle_knuckle_${side}`, knuckleGeo, matChrome);
      knuckle.position.set(hingeX, L.paddleY, 0);
      leverOffset.add(knuckle);

      const paddlePivot = markNamedPart(mountPivotAtLocal(`paddle_${side}_pivot`, leverOffset, [hingeX, L.paddleY, 0], {
        role: 'target_paddle_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: side === 'l' ? [-15, 75] : [-75, 15] }
      }));
      const paddleOffset = makeOffsetGroup(paddlePivot, `paddle_${side}_offset`, {
        rot: [0, sgn * hitTilt * 0.42, 0]
      });

      const armExt = sgn * 0.135 * S;
      makeStrutBetween(`dummy_paddle_bar_${side}`, [0, 0, 0], [armExt, 0, 0], 0.018 * S, matIron, {
        embed: 0.015 * S, parent: paddleOffset
      });

      const plate = markNamedPart(makeMesh(`dummy_paddle_plate_${side}`, paddlePlateGeo, matAccentPlate));
      plate.position.set(armExt, 0, 0);
      paddleOffset.add(plate);

      const disc = makeMesh(`dummy_paddle_disc_${side}`, paddleDiscGeo, matTarget);
      disc.rotation.x = Math.PI * 0.5;
      disc.position.set(armExt, 0, 0.018 * S);
      paddleOffset.add(disc);

      mountSurfaceDecal(`dummy_paddle_decal_${side}`, disc, matPaddleDecal, [rPaddleDisc * 1.82, rPaddleDisc * 1.82], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: paddleOffset
      });
    }
    paddlePlateGeo.dispose();
    paddleDiscGeo.dispose();
    knuckleGeo.dispose();
  }

  // ---- 6. Spring-Mounted Bobblehead Mech Sensor Pod ----
  const neckPts = [[0, 0]];
  const neckRings = 3;
  for (let i = 0; i <= neckRings * 2; i++) {
    const t = i / (neckRings * 2);
    const r = (i % 2 === 0 ? 0.044 : 0.058) * S;
    neckPts.push([r, t * (L.neckH + 0.02 * S)]);
  }
  neckPts.push([0, L.neckH + 0.02 * S]);
  const neckGeo = makeLatheProfile(neckPts, lodSeg(14, 10));
  const neckMesh = markNamedPart(makeMesh('dummy_neck_spring', neckGeo, matChrome));
  neckMesh.position.set(0, L.postH + L.torsoH - 0.01 * S, 0);
  leverOffset.add(neckMesh);
  neckGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', leverOffset, [0, L.headPivotY, 0], {
    role: 'head_bobble',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 25], y: [-35, 35] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_recoil_offset', { rot: [-hitTilt * 0.22, 0, 0] });

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.042 * S, 2, 2.25, 0.92));
  const headMesh = markNamedPart(makeMesh('dummy_mech_head', headGeo, matArmor));
  headMesh.position.set(0, L.headH * 0.5, 0);
  headOffset.add(headMesh);
  headGeo.dispose();

  // Recessed visor bay + glowing optic bar + protective glass lens
  const visorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.headW * 0.80, L.headH * 0.36, 0.042 * S, 0.020 * S, 0.022 * S, 0.008 * S, { face: '+z' }
  ));
  const visorFrame = markNamedPart(makeMesh('dummy_visor_frame', visorFrameGeo, matIron));
  visorFrame.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.006 * S);
  headOffset.add(visorFrame);
  visorFrameGeo.dispose();

  const opticBarGeo = makeRoundedBox(L.headW * 0.62, L.headH * 0.14, 0.018 * S, 0.005 * S, 1, 2.2);
  const opticBar = makeMesh('dummy_visor_optic', opticBarGeo, matEmissive, false);
  opticBar.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.008 * S);
  headOffset.add(opticBar);
  opticBarGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.headW * 0.72, L.headH * 0.26, 0.012 * S, 0.005 * S, 1, 2.4);
  const visorGlass = makeMesh('dummy_visor_glass', visorGlassGeo, matVisorGlass, false);
  visorGlass.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.024 * S);
  headOffset.add(visorGlass);
  visorGlassGeo.dispose();

  // Side ear sensor pods
  const earGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.062 * S, 0.024 * S], [0.048 * S, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`dummy_ear_pod_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.rotation.z = sx * -Math.PI * 0.5;
    ear.position.set(sx * (L.headW * 0.5 - 0.006 * S), L.headH * 0.52, 0);
    headOffset.add(ear);
  }
  earGeo.dispose();

  // Top crown headshot target fin & rear head heat-sink fins
  const finPts = [
    [-0.075 * S, 0], [0.065 * S, 0], [0.045 * S, 0.075 * S], [-0.055 * S, 0.075 * S]
  ];
  const crownFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.032 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const crownFin = markNamedPart(makeMesh('dummy_head_crest', crownFinGeo, matAccentPlate));
  crownFin.position.set(0, L.headH - 0.006 * S, 0);
  headOffset.add(crownFin);
  crownFinGeo.dispose();

  const sinkGeo = makeRoundedBox(L.headW * 0.54, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.4);
  for (let si = 0; si < 3; si++) {
    const sink = makeMesh(`dummy_head_heatsink_${si + 1}`, sinkGeo, matIron);
    sink.position.set(0, L.headH * 0.30 + si * 0.048 * S, -L.headD * 0.5 - 0.008 * S);
    headOffset.add(sink);
  }
  sinkGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', headOffset, [0, L.headH + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'hat', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.padH + L.baseH, L.baseD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, L.torsoCenterY - 0.018 * S, L.torsoD * 0.5 + 0.042 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', headOffset, [0, L.headH * 0.54, L.headD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spineMesh, torsoMesh], {
    name: 'col_dummy_torso',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  addAutoCollider(headMesh, {
    name: 'col_dummy_head',
    type: 'sphere',
    parentNode: headOffset,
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