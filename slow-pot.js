// Asset: slow_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop oval electric slow cooker with hollow stoneware crock, hinged glass lid, rotary dial & optional simmering stew.

export const meta = {
  id: 'slow_pot',
  name: 'Electric Slow Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'slow_pot', 'cooker', 'cooking', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the ceramic crock cavity for simmering stew, soup, or food pickups',
    top_stack: 'Top center of the closed glass lid handle for stacking utensils or small props',
    slot_1: 'Countertop side anchor beside the pot for resting a ladle or spice jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_cream',
      options: ['vintage_cream', 'brushed_steel', 'terracotta_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasSimmeringStew: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Cream Slow Pot',
      values: { colorway: 'vintage_cream', accentColor: '', potWidth: 0.38, hasSimmeringStew: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Steel Pot',
      values: { colorway: 'brushed_steel', accentColor: '', potWidth: 0.28, hasSimmeringStew: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family Terracotta Feast',
      values: { colorway: 'terracotta_red', accentColor: '', potWidth: 0.48, hasSimmeringStew: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Simmer Mode',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', potWidth: 0.40, hasSimmeringStew: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Wide Ceramic Crock',
      values: { colorway: 'terracotta_red', accentColor: '#00E5FF', potWidth: 0.44, hasSimmeringStew: false, openAmount: 0.5, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'ceramic_serving_bowl',
    'retro_countertop_toaster',
    'spice_jar_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_cream', 'brushed_steel', 'terracotta_red'], 'vintage_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.28, 0.48, 0.38);
  const hasSimmeringStew = options.hasSimmeringStew !== undefined ? Boolean(options.hasSimmeringStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasSimmeringStew, openAmount, nightMode, scale: scaleVal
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
    vintage_cream:  { body: '#EFE5D1', base: '#36302C', crock: '#45352C', metal: '#D4A24C', led: '#FF6B2B', isSteel: false },
    brushed_steel:  { body: '#B6C1CC', base: '#2B3038', crock: '#3A3432', metal: '#CFD9E3', led: '#FF9E2C', isSteel: true },
    terracotta_red: { body: '#C44A3A', base: '#332C2A', crock: '#4A3830', metal: '#D8A852', led: '#FF9E2C', isSteel: false }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const ovalRatio = 0.78;
  const rPotX = potWidth * 0.5 * S;
  const rPotZ = rPotX * ovalRatio;
  const footH = 0.018 * S;
  const skirtH = 0.044 * S;
  const bodyH = 0.156 * S;
  const rimH = 0.016 * S;
  const bodyBaseY = footH + skirtH;
  const bodyTopY = bodyBaseY + bodyH;
  const crockTopY = bodyTopY + rimH;
  const lidDomeH = 0.056 * S;
  const lidHingeY = crockTopY + 0.004 * S;
  const lidHingeZ = -rPotZ * 0.96;
  const panelW = Math.min(rPotX * 0.92, 0.148 * S);
  const panelH = skirtH * 0.86;
  const panelD = 0.026 * S;
  const rDial = panelH * 0.36;
  const rLed = 0.0065 * S;
  const rVent = 0.009 * S;

  const L = strictLayout({
    S, ovalRatio, rPotX, rPotZ, footH, skirtH, bodyH, rimH,
    bodyBaseY, bodyTopY, crockTopY, lidDomeH, lidHingeY, lidHingeZ,
    panelW, panelH, panelD, rDial, rLed, rVent
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.isSteel ? 0.30 : 0.42,
    metalness: pal.isSteel ? 0.52 : 0.08,
    hdrMetalness: pal.isSteel ? 0.86 : 0.14,
    aoAxis: 'y',
    weathering: 'subtle'
  });
  const matBase = makeMat('mat_pot_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCrock = makeMat('mat_pot_crock', 'stone_mineral', {
    color: pal.crock,
    roughness: 0.46,
    metalness: 0.04,
    aoAxis: 'y'
  });
  const matMetal = makeMat('mat_pot_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pot_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_pot_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_stew_broth', 'organic_skin', {
    color: '#A64E1E',
    roughness: 0.16,
    metalness: 0.04
  });
  const matVeg = makeMat('mat_stew_veg', 'cloth_accent', {
    color: '#E68A2E',
    roughness: 0.74,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'wood_natural', {
    color: '#4B8A42',
    roughness: 0.78,
    metalness: 0.02
  });
  const matMeat = makeMat('mat_stew_meat', 'wood_natural', {
    color: '#6E3F24',
    roughness: 0.72,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_cream;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pot_body) {
      matByName.mat_pot_body.color.set(p.body);
      setBasePbr(matByName.mat_pot_body, {
        roughness: p.isSteel ? 0.30 : 0.42,
        metalness: p.isSteel ? 0.52 : 0.08,
        hdrMetalness: p.isSteel ? 0.86 : 0.14
      });
    }
    if (matByName.mat_pot_base) matByName.mat_pot_base.color.set(p.base);
    if (matByName.mat_pot_crock) matByName.mat_pot_crock.color.set(p.crock);
    if (matByName.mat_pot_metal) matByName.mat_pot_metal.color.set(p.metal);
    if (matByName.mat_pot_led) {
      matByName.mat_pot_led.color.set(lHex);
      setDayEmissive(matByName.mat_pot_led, lHex, 0.24);
      setNightEmissive(matByName.mat_pot_led, lHex, 1.50);
    }
  });

  const radialSeg = lodSeg(32, 20);

  // 1. Lower Phenolic Skirt Plinth (Watertight Oval Lathe)
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rPotX * 0.84, 0],
    [L.rPotX * 0.93, L.skirtH * 0.16],
    [L.rPotX * 0.97, L.skirtH * 0.78],
    [L.rPotX * 0.94, L.skirtH + 0.008 * S],
    [0, L.skirtH + 0.008 * S]
  ], radialSeg, [1, 1, L.ovalRatio], 35);
  const skirtMesh = markNamedPart(makeMesh('pot_base_skirt', skirtGeo, matBase));
  skirtMesh.position.set(0, L.footH, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Four Anti-Slip Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.021 * S, L.footH * 0.55],
    [0.023 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8), null, 35);
  for (const [fx, fz, tag] of [
    [-0.64, 0.62, 'fl'], [0.64, 0.62, 'fr'],
    [-0.64, -0.62, 'bl'], [0.64, -0.62, 'br']
  ]) {
    const foot = makeMesh(`pot_foot_${tag}`, footGeo, matBase);
    foot.position.set(fx * L.rPotX, 0, fz * L.rPotZ);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Outer Enamel / Steel Vessel Body (Hollow-Top Manifold Oval)
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rPotX * 0.92, 0],
    [L.rPotX * 0.99, L.bodyH * 0.18],
    [L.rPotX * 1.02, L.bodyH * 0.55],
    [L.rPotX * 0.99, L.bodyH * 0.90],
    [L.rPotX * 0.95, L.bodyH],
    [L.rPotX * 0.89, L.bodyH],
    [L.rPotX * 0.87, L.bodyH * 0.16],
    [0, L.bodyH * 0.16]
  ], radialSeg, [1, 1, L.ovalRatio], 38);
  const bodyMesh = markNamedPart(makeMesh('pot_outer_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4. Lower Metallic Accent Belly Trim Ring
  const trimPts = [];
  const trimCount = lodSeg(28, 18);
  for (let i = 0; i < trimCount; i++) {
    const a = (i / trimCount) * Math.PI * 2;
    trimPts.push([Math.cos(a) * L.rPotX * 0.968, 0, Math.sin(a) * L.rPotZ * 0.968]);
  }
  const bellyTrimGeo = makeTaperedTube(trimPts, 0.0065 * S, trimCount, 8, {
    closed: true, profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.4
  });
  const bellyTrim = makeMesh('pot_belly_trim', bellyTrimGeo, matMetal);
  bellyTrim.position.set(0, L.bodyBaseY + 0.008 * S, 0);
  animGroup.add(bellyTrim);
  bellyTrimGeo.dispose();

  // 5. Removable Stoneware Ceramic Inner Crock (True Hollow Cavity)
  const crockH = L.bodyH * 0.88 + L.rimH;
  const crockGeo = makeLatheProfile([
    [0, 0],
    [L.rPotX * 0.80, 0],
    [L.rPotX * 0.85, crockH * 0.84],
    [L.rPotX * 0.94, crockH * 0.94],
    [L.rPotX * 0.94, crockH],
    [L.rPotX * 0.86, crockH],
    [L.rPotX * 0.83, crockH * 0.92],
    [L.rPotX * 0.78, crockH * 0.14],
    [0, crockH * 0.14]
  ], radialSeg, [1, 1, L.ovalRatio], 38);
  const crockMesh = markNamedPart(makeMesh('pot_inner_crock', crockGeo, matCrock));
  crockMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.12, 0);
  animGroup.add(crockMesh);
  crockGeo.dispose();

  // 6. Front Control Panel Escutcheon & Graphic Decal
  const panelRecessGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.006 * S, 0.005 * S, 0.004 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('pot_control_panel', panelRecessGeo, matMetal));
  panelMesh.position.set(0, L.footH + L.skirtH * 0.54, L.rPotZ * 0.94);
  animGroup.add(panelMesh);
  panelRecessGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_pot_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24272D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OFF', 24, 50, 74);
    ctx2d.fillText('WARM', 24, 108, 86);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LOW', w - 24, 50, 74);
    ctx2d.fillText('HIGH', w - 24, 108, 80);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SLOW POT', w * 0.5, h - 20, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

  mountSurfaceDecal('pot_control_decal', panelMesh, matPanelDecal, [L.panelW * 0.86, L.panelH * 0.78], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 7. Articulated Rotary Temperature Dial (Zeroed Rest Pose Pivot)
  const dialZ = L.rPotZ * 0.94 + L.panelD * 0.5 - 0.002 * S;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.footH + L.skirtH * 0.56, dialZ], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialAngle = nightMode ? -0.85 : (hasSimmeringStew ? -0.45 : 0.75);
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [0, 0, dialAngle] });

  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.05, 0],
    [L.rDial * 0.96, 0.015 * S],
    [L.rDial * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 12), null, 32);
  const dialKnob = makeMesh('pot_dial_knob', dialKnobGeo, matBase);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialOffset.add(dialKnob);
  dialKnobGeo.dispose();

  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, L.rDial * 1.65, 0.014 * S, 0.0018 * S, 1, smoothVal));
  const dialFin = makeMesh('pot_dial_pointer', dialFinGeo, matMetal);
  dialFin.position.set(0, 0, 0.015 * S);
  dialOffset.add(dialFin);
  dialFinGeo.dispose();

  // 8. Front Power / Heat Status LED + Bezel
  const ledX = L.panelW * 0.34;
  const ledY = L.footH + L.skirtH * 0.56;
  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.55, 0],
    [L.rLed * 1.35, 0.006 * S],
    [L.rLed * 0.92, 0.006 * S],
    [0, 0.003 * S]
  ], 12, null, 30);
  const ledBezel = makeMesh('pot_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(ledX, ledY, dialZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = markNamedPart(makeMesh('pot_power_led', new THREE.SphereGeometry(L.rLed, 10, 8), matLed, false));
  ledLens.position.set(ledX, ledY, dialZ + 0.004 * S);
  animGroup.add(ledLens);

  // 9. Twin Cool-Touch Side Handles + Bolsters + Rivets
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.088 * S, 0.007 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.rPotX * 0.99);
    const hy = L.bodyBaseY + L.bodyH * 0.68;

    const bolster = makeMesh(`pot_handle_bolster_${tag}`, bolsterGeo, matMetal);
    bolster.position.set(hx, hy, 0);
    animGroup.add(bolster);

    const handlePts = [
      [hx - sx * 0.006 * S, hy - 0.004 * S, -0.030 * S],
      [hx + sx * 0.038 * S, hy + 0.004 * S, -0.028 * S],
      [hx + sx * 0.046 * S, hy + 0.006 * S, 0],
      [hx + sx * 0.038 * S, hy + 0.004 * S, 0.028 * S],
      [hx - sx * 0.006 * S, hy - 0.004 * S, 0.030 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 10, {
      profile: 'strap', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matBase));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    for (const [rzIdx, rz] of [[-0.034 * S], [0.034 * S]].map((v, i) => [i + 1, v[0]])) {
      const rv = makeMesh(`pot_handle_rivet_${tag}_${rzIdx}`, rivetGeo, matMetal);
      rv.position.set(hx + sx * 0.010 * S, hy, rz);
      animGroup.add(rv);
    }
  }
  bolsterGeo.dispose();
  rivetGeo.dispose();

  // 10. Back-3/4 Details: Rear Power Inlet, Cord-Wrap Cleats, Spec Plate & Hinge Base
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
  const rearPlate = markNamedPart(makeMesh('pot_rear_spec_plate', rearPlateGeo, matMetal));
  rearPlate.position.set(0, L.bodyBaseY + L.bodyH * 0.44, -L.rPotZ * 0.99);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pot_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#31363E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DDE5EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240W · 50/60Hz', w * 0.5, 44, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('THERMAL SAFE', w * 0.5, 76, w - 24);
    ctx2d.fillStyle = '#8E99A8';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(28 + i * 34, 92, 22, 10);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });
  mountSurfaceDecal('pot_rear_spec_decal', rearPlate, matRearDecal, [0.072 * S, 0.040 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const cordBootGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.011 * S, 0.018 * S],
    [0.007 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10, null, 30);
  const cordBoot = makeMesh('pot_cord_inlet', cordBootGeo, matBase);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(-L.rPotX * 0.26, L.footH + L.skirtH * 0.52, -L.rPotZ * 0.90);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordTailGeo = makeTaperedTube([
    [-L.rPotX * 0.26, L.footH + L.skirtH * 0.52, -L.rPotZ * 0.96],
    [-L.rPotX * 0.20, L.footH + L.skirtH * 0.42, -L.rPotZ * 1.10],
    [0, L.footH + L.skirtH * 0.34, -L.rPotZ * 1.12],
    [L.rPotX * 0.22, L.footH + L.skirtH * 0.44, -L.rPotZ * 1.04]
  ], 0.0052 * S, 14, 8, { capEnds: true });
  const cordTail = makeMesh('pot_power_cord_stub', cordTailGeo, matBase);
  animGroup.add(cordTail);
  cordTailGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.020 * S, 0.003 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`pot_cord_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matBase);
    cleat.position.set(sx * L.rPotX * 0.32, L.footH + L.skirtH * 0.52, -L.rPotZ * 0.95);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, smoothVal));
  const hingeBase = markNamedPart(makeMesh('pot_hinge_knuckle', hingeBaseGeo, matMetal));
  hingeBase.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // 11. Optional Simmering Stew Interior (Structure Knob)
  if (hasSimmeringStew) {
    const stewY = L.bodyBaseY + L.bodyH * 0.72;
    const brothGeo = makeSmoothBlob(1.0, {
      wSeg: 18, hSeg: 10, amp: 0.04, freq: 3.6,
      scaleX: L.rPotX * 0.80, scaleY: 0.014 * S, scaleZ: L.rPotZ * 0.78, seed: 11
    });
    const brothMesh = markNamedPart(makeMesh('pot_stew_broth', brothGeo, matBroth));
    brothMesh.position.set(0, stewY, 0);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const vegGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.017 * S, 0)));
    const meatGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.95, seed: 5 });
    const herbGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.2);

    const stewItems = [
      [-0.36, 0.16, vegGeo, matVeg, 'pot_stew_carrot_1'],
      [0.30, -0.22, vegGeo, matVeg, 'pot_stew_carrot_2'],
      [0.06, 0.34, vegGeo, matVeg, 'pot_stew_carrot_3'],
      [-0.14, -0.26, meatGeo, matMeat, 'pot_stew_chunk_1'],
      [0.22, 0.12, meatGeo, matMeat, 'pot_stew_chunk_2'],
      [-0.28, -0.06, meatGeo, matMeat, 'pot_stew_chunk_3'],
      [0.02, -0.02, herbGeo, matHerb, 'pot_stew_herb_1'],
      [-0.18, 0.24, herbGeo, matHerb, 'pot_stew_herb_2'],
      [0.24, -0.04, herbGeo, matHerb, 'pot_stew_herb_3']
    ];
    for (const [ux, uz, g, m, nm] of stewItems) {
      const piece = makeMesh(nm, g, m);
      piece.position.set(ux * L.rPotX, stewY + 0.008 * S, uz * L.rPotZ);
      piece.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
      animGroup.add(piece);
    }
    vegGeo.dispose();
    meatGeo.dispose();
    herbGeo.dispose();
  }

  // 12. Hinged Tempered Glass Lid Assembly (Zeroed Rest Pose Pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hinge strap connecting lid_pivot seamlessly into the lid rim
  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, smoothVal));
  const hingeArm = makeMesh('pot_lid_hinge_arm', hingeArmGeo, matMetal);
  hingeArm.position.set(0, 0.003 * S, 0.012 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  // Metal perimeter rim of lid
  const lidRimGeo = makeLatheProfile([
    [L.rPotX * 0.84, -0.004 * S],
    [L.rPotX * 0.955, -0.004 * S],
    [L.rPotX * 0.965, 0.008 * S],
    [L.rPotX * 0.915, 0.014 * S],
    [L.rPotX * 0.855, 0.010 * S],
    [L.rPotX * 0.84, -0.004 * S]
  ], radialSeg, [1, 1, L.ovalRatio], 35);
  const lidRim = markNamedPart(makeMesh('pot_lid_rim', lidRimGeo, matMetal));
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Domed Tempered Glass Shell
  const lidGlassGeo = makeLatheProfile([
    [L.rPotX * 0.89, 0.006 * S],
    [L.rPotX * 0.82, L.lidDomeH * 0.42],
    [L.rPotX * 0.62, L.lidDomeH * 0.78],
    [L.rPotX * 0.34, L.lidDomeH * 0.95],
    [0, L.lidDomeH]
  ], radialSeg, [1, 1, L.ovalRatio], 45);
  const lidGlass = markNamedPart(makeMesh('pot_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  // Top Lid Arch Handle + Mounting Escutcheons
  const lidHandlePts = [
    [-0.048 * S, L.lidDomeH * 0.90, lidCenterZ],
    [-0.044 * S, L.lidDomeH + 0.030 * S, lidCenterZ],
    [0, L.lidDomeH + 0.036 * S, lidCenterZ],
    [0.044 * S, L.lidDomeH + 0.030 * S, lidCenterZ],
    [0.048 * S, L.lidDomeH * 0.90, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.0095 * S, 16, 10, {
    profile: 'strap', aspect: 0.68, normalHint: [0, 0, 1], capEnds: true
  });
  const lidHandle = markNamedPart(makeMesh('pot_lid_handle', lidHandleGeo, matBase));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const escGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.013 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12, null, 30);
  for (const sx of [-1, 1]) {
    const esc = makeMesh(`pot_lid_handle_cap_${sx > 0 ? 'l' : 'r'}`, escGeo, matMetal);
    esc.position.set(sx * 0.048 * S, L.lidDomeH * 0.90, lidCenterZ);
    lidOffset.add(esc);
  }
  escGeo.dispose();

  // Asymmetric Steam Vent Eyelet on Front-Right Dome Quadrant
  const ventGeo = makeLatheProfile([
    [L.rVent * 0.45, -0.003 * S],
    [L.rVent, -0.003 * S],
    [L.rVent * 1.15, 0.004 * S],
    [L.rVent * 0.52, 0.005 * S],
    [L.rVent * 0.45, -0.003 * S]
  ], 12, null, 30);
  const steamVent = markNamedPart(makeMesh('pot_steam_vent', ventGeo, matMetal));
  steamVent.position.set(-L.rPotX * 0.36, L.lidDomeH * 0.78, lidCenterZ + L.rPotZ * 0.34);
  steamVent.rotation.set(0.24, 0, 0.22);
  lidOffset.add(steamVent);
  ventGeo.dispose();

  // 13. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.bodyH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.044 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPotX + 0.075 * S, 0, 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_slow_pot_body',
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