// Asset: slow_cooker_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Oval countertop slow cooker with hollow ceramic crock, hinged glass lid, rotary dial & stew
// Rig: hinge_mechanism (lid_pivot, dial_pivot) | Sockets: interior_socket, top_stack

export const meta = {
  id: 'slow_cooker_pot',
  name: 'Slow Cooker Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'slow_cooker', 'pot', 'cooking', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ceramic stoneware crock for stew, roast, or simmering food props',
    top_stack: 'Top center of closed glass lid handle for stacking pot holders or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'cream_enamel', 'sage_retro']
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
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasStewContents: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Slow Cooker',
      values: { colorway: 'brushed_steel', accentColor: '', potWidth: 0.38, hasStewContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Empty Pot',
      values: { colorway: 'cream_enamel', accentColor: '', potWidth: 0.30, hasStewContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family-Size Sage Simmer',
      values: { colorway: 'sage_retro', accentColor: '', potWidth: 0.48, hasStewContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Warm Glow',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', potWidth: 0.40, hasStewContents: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cream Open Crock',
      values: { colorway: 'cream_enamel', accentColor: '#3FB950', potWidth: 0.44, hasStewContents: false, openAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'retro_kitchen_toaster',
    'wooden_cutting_board_set',
    'enamel_soup_ladle',
    'ceramic_spice_jar_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'cream_enamel', 'sage_retro'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.30, 0.48, 0.38);
  const hasStewContents = options.hasStewContents !== undefined ? Boolean(options.hasStewContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasStewContents, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel: {
      body: '#B8C4D0', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88,
      base: '#2E333B', chrome: '#D4DCE6', crock: '#3A302C', rubber: '#22262D',
      led: '#FF9E2C', panelBg: '#1F242B'
    },
    cream_enamel: {
      body: '#F2E8D5', bodyRough: 0.42, bodyMetal: 0.05, bodyHdrMetal: 0.12,
      base: '#3C322B', chrome: '#D8C29D', crock: '#4A372E', rubber: '#2C2520',
      led: '#FF7B29', panelBg: '#2A221D'
    },
    sage_retro: {
      body: '#6E9B82', bodyRough: 0.44, bodyMetal: 0.05, bodyHdrMetal: 0.12,
      base: '#2C3532', chrome: '#CFD8E0', crock: '#3C332F', rubber: '#222826',
      led: '#FF9E2C', panelBg: '#202926'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const ovalRatio = 0.82;
  const bodyRx = potWidth * 0.5 * S;
  const bodyRz = bodyRx * ovalRatio;
  const footH = 0.022 * S;
  const basePlinthH = 0.036 * S;
  const bodyH = 0.205 * S;
  const bodyStartY = footH + basePlinthH;
  const rimY = bodyStartY + bodyH;
  const crockRimH = 0.022 * S;
  const stewY = bodyStartY + bodyH * 0.74;
  const lidBaseY = rimY + crockRimH * 0.82;
  const lidH = 0.068 * S;
  const lidHingeY = lidBaseY + 0.008 * S;
  const lidHingeZ = -(bodyRz + 0.012 * S);
  const panelW = Math.min(bodyRx * 0.92, 0.165 * S);
  const panelH = 0.088 * S;
  const panelD = 0.046 * S;
  const panelY = bodyStartY + bodyH * 0.42;
  const panelCenterZ = bodyRz - 0.006 * S;
  const panelFrontZ = panelCenterZ + panelD * 0.5;

  const L = strictLayout({
    S, ovalRatio, bodyRx, bodyRz, footH, basePlinthH, bodyH, bodyStartY,
    rimY, crockRimH, stewY, lidBaseY, lidH, lidHingeY, lidHingeZ,
    panelW, panelH, panelD, panelY, panelCenterZ, panelFrontZ,
    hasStewContents
  });

  const smooth = roleProfile.smoothness || 2.35;
  const radialSeg = lodSeg(28, 16);

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBase = makeMat('mat_cooker_base', 'secondary_trim', {
    color: pal.base, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_cooker_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrock = makeMat('mat_cooker_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.38, metalness: 0.05
  });
  const matRubber = makeMat('mat_cooker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#C8E6F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cooker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_stew_broth', 'primary_surface', {
    color: '#8C4A1E', roughness: 0.18, metalness: 0.04
  });
  const matCarrot = makeMat('mat_stew_carrot', 'organic_skin', {
    color: '#E86B24', roughness: 0.64, metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
    color: '#E6C47A', roughness: 0.76, metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#3E8C4A', roughness: 0.78, metalness: 0.02
  });

  const matPanelDecal = makeCanvasDecal('mat_cooker_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SLOW COOKER', w * 0.5, 50, w - 48);
    ctx2d.strokeStyle = '#6E7A88';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.64, 62, Math.PI * 0.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#CFD8E2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OFF', w * 0.28, h * 0.84, 72);
    ctx2d.fillText('WARM', w * 0.34, h * 0.46, 72);
    ctx2d.fillText('LOW', w * 0.66, h * 0.46, 72);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('HIGH', w * 0.72, h * 0.84, 72);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PWR', w * 0.16, h * 0.78, 56);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18, transparent: false });

  const matSpecDecal = makeCanvasDecal('mat_cooker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL SC-60', w * 0.5, 42, w - 32);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('240W · 50/60Hz', w * 0.5, 74, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('HOT SURFACE', w * 0.5, 104, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) {
      matByName.mat_cooker_body.color.set(p.body);
      setBasePbr(matByName.mat_cooker_body, {
        roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_cooker_base) matByName.mat_cooker_base.color.set(p.base);
    if (matByName.mat_cooker_chrome) matByName.mat_cooker_chrome.color.set(p.chrome);
    if (matByName.mat_cooker_crock) matByName.mat_cooker_crock.color.set(p.crock);
    if (matByName.mat_cooker_rubber) matByName.mat_cooker_rubber.color.set(p.rubber);
    if (matByName.mat_cooker_led) {
      matByName.mat_cooker_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooker_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cooker_led, lHex, 1.45);
    }
  });

  // 1. Rubber Feet & Lower Thermal Plinth
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.90, 0],
    [rFoot, L.footH * 0.32],
    [rFoot * 0.92, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.bodyRx * 0.58, 0, sz * L.bodyRz * 0.56);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.bodyRx * 0.88, 0],
    [L.bodyRx * 0.94, L.basePlinthH * 0.28],
    [L.bodyRx * 0.96, L.basePlinthH + 0.010 * S],
    [0, L.basePlinthH + 0.010 * S]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const plinthMesh = markNamedPart(makeMesh('cooker_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH * 0.72, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const waistRingGeo = makeLatheProfile([
    [L.bodyRx * 0.955, 0],
    [L.bodyRx * 1.008, 0.004 * S],
    [L.bodyRx * 1.008, 0.014 * S],
    [L.bodyRx * 0.955, 0.018 * S],
    [L.bodyRx * 0.955, 0]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const waistRing = makeMesh('cooker_waist_trim_ring', waistRingGeo, matChrome);
  waistRing.position.set(0, L.bodyStartY - 0.006 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 2. Hollow Outer Heating Vessel Body
  const vesselGeo = makeLatheProfile([
    [0, 0],
    [L.bodyRx * 0.93, 0],
    [L.bodyRx * 0.975, L.bodyH * 0.12],
    [L.bodyRx * 1.00, L.bodyH * 0.48],
    [L.bodyRx * 0.985, L.bodyH * 0.88],
    [L.bodyRx * 0.955, L.bodyH],
    [L.bodyRx * 0.875, L.bodyH],
    [L.bodyRx * 0.855, L.bodyH * 0.88],
    [L.bodyRx * 0.835, L.bodyH * 0.18],
    [0, L.bodyH * 0.16]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const vesselMesh = markNamedPart(makeMesh('cooker_outer_body', vesselGeo, matBody));
  vesselMesh.position.set(0, L.bodyStartY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [L.bodyRx * 0.870, 0],
    [L.bodyRx * 0.968, 0],
    [L.bodyRx * 0.976, 0.010 * S],
    [L.bodyRx * 0.945, 0.016 * S],
    [L.bodyRx * 0.870, 0.014 * S],
    [L.bodyRx * 0.870, 0]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const topCollar = makeMesh('cooker_top_collar', topCollarGeo, matChrome);
  topCollar.position.set(0, L.rimY - 0.008 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // 3. Removable Ceramic Stoneware Crock (Hollow Interior)
  const crockBotY = L.bodyStartY + L.bodyH * 0.17;
  const crockTotalH = (L.rimY + L.crockRimH) - crockBotY;
  const crockGeo = makeLatheProfile([
    [0, 0],
    [L.bodyRx * 0.815, 0],
    [L.bodyRx * 0.848, crockTotalH * 0.84],
    [L.bodyRx * 0.935, crockTotalH * 0.91],
    [L.bodyRx * 0.935, crockTotalH],
    [L.bodyRx * 0.805, crockTotalH],
    [L.bodyRx * 0.785, crockTotalH * 0.86],
    [L.bodyRx * 0.755, crockTotalH * 0.12],
    [0, crockTotalH * 0.08]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const crockMesh = markNamedPart(makeMesh('cooker_stoneware_crock', crockGeo, matCrock));
  crockMesh.position.set(0, crockBotY, 0);
  animGroup.add(crockMesh);
  crockGeo.dispose();

  // 4. Hearty Simmering Stew Contents (Structure Knob)
  if (L.hasStewContents) {
    const brothGeo = makeLatheProfile([
      [0, 0],
      [L.bodyRx * 0.775, 0],
      [L.bodyRx * 0.775, 0.018 * S],
      [L.bodyRx * 0.56, 0.023 * S],
      [L.bodyRx * 0.26, 0.019 * S],
      [0, 0.022 * S]
    ], lodSeg(22, 14), [1, 1, L.ovalRatio]);
    const brothMesh = markNamedPart(makeMesh('stew_broth_surface', brothGeo, matBroth));
    brothMesh.position.set(0, L.stewY - 0.016 * S, 0);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const rCarrot = 0.020 * S;
    const carrotGeo = makeLatheProfile([
      [0, 0],
      [rCarrot * 0.92, 0],
      [rCarrot, 0.004 * S],
      [rCarrot, 0.011 * S],
      [rCarrot * 0.88, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(12, 8));
    const carrotCoords = [
      [-0.36, 0.22], [0.34, -0.18], [-0.10, -0.36], [0.16, 0.34], [-0.42, -0.16]
    ];
    for (const [idx, [fx, fz]] of carrotCoords.entries()) {
      const c = makeMesh(`stew_carrot_${idx + 1}`, carrotGeo, matCarrot);
      c.position.set(fx * L.bodyRx, L.stewY - 0.002 * S, fz * L.bodyRz);
      c.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(c);
    }
    carrotGeo.dispose();

    const rPotato = 0.024 * S;
    const potatoGeo = makeSmoothBlob(rPotato, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.18, scaleY: 0.68, scaleZ: 0.96, seed: 19
    });
    const potatoCoords = [
      [0.02, 0.04], [-0.26, -0.10], [0.30, 0.14], [-0.08, 0.30]
    ];
    for (const [idx, [fx, fz]] of potatoCoords.entries()) {
      const p = makeMesh(`stew_potato_${idx + 1}`, potatoGeo, matPotato);
      p.position.set(fx * L.bodyRx, L.stewY + 0.001 * S, fz * L.bodyRz);
      p.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
      animGroup.add(p);
    }
    potatoGeo.dispose();

    const herbGeo = makeBeveledExtrude([
      [0, 0.018 * S], [0.008 * S, 0.006 * S], [0.006 * S, -0.014 * S],
      [0, -0.018 * S], [-0.006 * S, -0.014 * S], [-0.008 * S, 0.006 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const herbCoords = [[0.14, -0.06], [-0.18, 0.16], [0.06, -0.24]];
    for (const [idx, [fx, fz]] of herbCoords.entries()) {
      const h = makeMesh(`stew_herb_${idx + 1}`, herbGeo, matHerb);
      h.position.set(fx * L.bodyRx, L.stewY + 0.006 * S, fz * L.bodyRz);
      h.rotation.set(0.08, idx * 1.1 + 0.4, -0.06);
      animGroup.add(h);
    }
    herbGeo.dispose();
  }

  // 5. Side Cool-Touch Handles (Left +X & Right -X)
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.086 * S, 0.006 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const handleY = L.bodyStartY + L.bodyH * 0.72;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`cooker_handle_plate_${tag}`, mountPlateGeo, matChrome);
    plate.position.set(sx * (L.bodyRx - 0.004 * S), handleY, 0);
    animGroup.add(plate);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`cooker_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      rv.position.set(sx * (L.bodyRx + 0.007 * S), handleY, sz * 0.028 * S);
      animGroup.add(rv);
    }

    const handlePts = [
      [sx * (L.bodyRx - 0.004 * S), handleY + 0.008 * S, -0.032 * S],
      [sx * (L.bodyRx + 0.036 * S), handleY + 0.014 * S, -0.028 * S],
      [sx * (L.bodyRx + 0.044 * S), handleY + 0.012 * S, 0],
      [sx * (L.bodyRx + 0.036 * S), handleY + 0.014 * S, 0.028 * S],
      [sx * (L.bodyRx - 0.004 * S), handleY + 0.008 * S, 0.032 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, {
      profile: 'strap', aspect: 1.45, tubularSeg: lodSeg(18, 12), radialSeg: 10, normalHint: [0, 1, 0]
    });
    const handleMesh = markNamedPart(makeMesh(`cooker_side_handle_${tag}`, handleGeo, matRubber));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  mountPlateGeo.dispose();
  rivetGeo.dispose();

  // 6. Front Control Console, Rotary Dial (dial_pivot) & Status LED
  const panelBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.010 * S, 2, smooth));
  const panelMesh = markNamedPart(makeMesh('cooker_control_console', panelBoxGeo, matBase));
  panelMesh.position.set(0, L.panelY, L.panelCenterZ);
  animGroup.add(panelMesh);
  panelBoxGeo.dispose();

  const panelBezelGeo = makeRecessedPanel(
    L.panelW * 0.90, L.panelH * 0.82, 0.014 * S, 0.009 * S, 0.007 * S, 0.0025 * S, { upAxis: '+z' }
  );
  const panelBezel = makeMesh('cooker_control_bezel', panelBezelGeo, matChrome);
  panelBezel.position.set(0, L.panelY, L.panelFrontZ + 0.001 * S);
  animGroup.add(panelBezel);
  panelBezelGeo.dispose();

  mountSurfaceDecal('cooker_control_faceplate', panelMesh, matPanelDecal, [L.panelW * 0.78, L.panelH * 0.68], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.panelY - 0.008 * S, L.panelFrontZ + 0.006 * S], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-120, 120] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_offset', { rot: [0, 0, nightMode ? -0.95 : -0.35] });

  const rKnob = 0.020 * S;
  const knobGeo = makeLatheProfile([
    [0, 0],
    [rKnob * 1.06, 0],
    [rKnob * 1.02, 0.006 * S],
    [rKnob * 0.90, 0.018 * S],
    [rKnob * 0.82, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  const knobMesh = makeMesh('cooker_dial_knob', knobGeo, matRubber);
  knobMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.68, 0], [rKnob * 0.64, 0.004 * S], [0, 0.004 * S]
  ], lodSeg(14, 10));
  const knobCap = makeMesh('cooker_dial_cap', knobCapGeo, matChrome);
  knobCap.rotation.x = Math.PI * 0.5;
  knobCap.position.set(0, 0, 0.020 * S);
  dialOffset.add(knobCap);
  knobCapGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, rKnob * 1.35, 0.010 * S, 0.002 * S, 1, 2.5));
  const pointer = makeMesh('cooker_dial_pointer', pointerGeo, matChrome);
  pointer.position.set(0, rKnob * 0.25, 0.022 * S);
  dialOffset.add(pointer);
  pointerGeo.dispose();

  const rLed = 0.0085 * S;
  const ledBezelGeo = makeLatheProfile([
    [rLed * 0.78, 0], [rLed * 1.32, 0], [rLed * 1.24, 0.006 * S], [rLed * 0.78, 0.006 * S], [rLed * 0.78, 0]
  ], 12);
  const ledBezel = makeMesh('cooker_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(-L.panelW * 0.30, L.panelY + 0.004 * S, L.panelFrontZ + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(rLed * 0.88, 12, 8);
  const ledLens = markNamedPart(makeMesh('cooker_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(-L.panelW * 0.30, L.panelY + 0.004 * S, L.panelFrontZ + 0.008 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 7. Back-3/4 Detail: Hinge Block, Vent Louvers, Spec Plate & Power Cord Stub
  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, smooth));
  const hingeBlock = makeMesh('cooker_rear_hinge_block', hingeBlockGeo, matChrome);
  hingeBlock.position.set(0, L.lidHingeY - 0.014 * S, L.lidHingeZ + 0.012 * S);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.032 * S], [0.009 * S, -0.032 * S], [0.009 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const hingePin = makeMesh('cooker_hinge_pin', hingePinGeo, matRubber);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.082 * S, 0.007 * S, 0.016 * S, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const fin = makeMesh(`cooker_rear_vent_${vi + 1}`, ventFinGeo, matBase);
    fin.position.set(0, L.bodyStartY + L.bodyH * (0.24 + vi * 0.09), -(L.bodyRz - 0.002 * S));
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.086 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const specPlate = makeMesh('cooker_rear_spec_plate', specPlateGeo, matChrome);
  specPlate.position.set(0, L.bodyStartY + L.bodyH * 0.64, -(L.bodyRz - 0.004 * S));
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('cooker_rear_spec_decal', specPlate, matSpecDecal, [0.076 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const cordBootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const cordBoot = makeMesh('cooker_cord_grommet', cordBootGeo, matRubber);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(-L.bodyRx * 0.34, L.bodyStartY + 0.016 * S, -(L.bodyRz * 0.88));
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordPts = [
    [-L.bodyRx * 0.34, L.bodyStartY + 0.016 * S, -(L.bodyRz * 0.96)],
    [-L.bodyRx * 0.36, L.footH + 0.026 * S, -(L.bodyRz + 0.036 * S)],
    [-L.bodyRx * 0.16, L.footH + 0.014 * S, -(L.bodyRz + 0.048 * S)],
    [L.bodyRx * 0.08, L.footH + 0.014 * S, -(L.bodyRz + 0.038 * S)]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, {
    profile: 'round', tubularSeg: 16, radialSeg: 8, capEnds: true
  });
  const cordMesh = makeMesh('cooker_power_cord_tail', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 8. Articulated Hinged Domed Glass Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidRimGeo = makeLatheProfile([
    [L.bodyRx * 0.855, -0.006 * S],
    [L.bodyRx * 0.945, -0.006 * S],
    [L.bodyRx * 0.952, 0.008 * S],
    [L.bodyRx * 0.922, 0.016 * S],
    [L.bodyRx * 0.855, 0.014 * S],
    [L.bodyRx * 0.855, -0.006 * S]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const lidRim = markNamedPart(makeMesh('cooker_lid_rim', lidRimGeo, matChrome));
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const hingeArmLen = Math.max(0.024 * S, lidCenterZ - L.bodyRz * 0.88);
  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.014 * S, hingeArmLen + 0.020 * S, 0.004 * S, 1, smooth));
  const hingeArm = makeMesh('cooker_lid_hinge_strap', hingeArmGeo, matChrome);
  hingeArm.position.set(0, 0.004 * S, hingeArmLen * 0.5);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.lidH],
    [L.bodyRx * 0.30, L.lidH * 0.96],
    [L.bodyRx * 0.58, L.lidH * 0.80],
    [L.bodyRx * 0.78, L.lidH * 0.50],
    [L.bodyRx * 0.88, 0.012 * S],
    [L.bodyRx * 0.86, 0.004 * S],
    [L.bodyRx * 0.76, L.lidH * 0.44],
    [L.bodyRx * 0.56, L.lidH * 0.72],
    [L.bodyRx * 0.28, L.lidH * 0.88],
    [0, L.lidH - 0.008 * S]
  ], radialSeg, [1, 1, L.ovalRatio]);
  const domeMesh = markNamedPart(makeMesh('cooker_lid_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const rVent = 0.009 * S;
  const ventGeo = makeLatheProfile([
    [rVent * 0.45, 0], [rVent, 0], [rVent, 0.007 * S], [rVent * 0.45, 0.007 * S], [rVent * 0.45, 0]
  ], 10);
  const ventMesh = makeMesh('cooker_lid_steam_vent', ventGeo, matChrome);
  ventMesh.position.set(L.bodyRx * 0.34, L.lidH * 0.84, lidCenterZ - L.bodyRz * 0.24);
  ventMesh.rotation.set(-0.22, 0, -0.26);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const frontTab = makeMesh('cooker_lid_front_tab', frontTabGeo, matChrome);
  frontTab.position.set(0, 0.004 * S, lidCenterZ + L.bodyRz * 0.96);
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]
  ], 16, [1.55, 1, 0.85]);
  const medallion = makeMesh('cooker_lid_handle_base', medallionGeo, matChrome);
  medallion.position.set(0, L.lidH - 0.004 * S, lidCenterZ);
  lidOffset.add(medallion);
  medallionGeo.dispose();

  const lidHandlePts = [
    [-0.036 * S, L.lidH - 0.002 * S, lidCenterZ],
    [-0.038 * S, L.lidH + 0.036 * S, lidCenterZ],
    [0, L.lidH + 0.044 * S, lidCenterZ],
    [0.038 * S, L.lidH + 0.036 * S, lidCenterZ],
    [0.036 * S, L.lidH - 0.002 * S, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.0105 * S, {
    profile: 'strap', aspect: 1.5, tubularSeg: lodSeg(18, 12), radialSeg: 10, normalHint: [0, 0, 1]
  });
  const lidHandle = markNamedPart(makeMesh('cooker_lid_top_handle', lidHandleGeo, matRubber));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.stewY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.054 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_slow_cooker_body',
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