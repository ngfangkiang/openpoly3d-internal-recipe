// Asset: window_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Twin/Single-Blade Stylized Window Fan with Rotary Blades, Expandable Accordion Wings & Top Control Console

export const meta = {
  id: 'window_fan',
  name: 'Retro Twin Window Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'window_mountable', 'rotary_blades', 'expandable_wings', 'customizable_colorway'],
  sceneTags: ['retro', 'window', 'fan', 'appliance', 'ventilation', 'cooling', 'prop', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top housing deck for placing small desk props or thermometers',
    window_sill: 'Rear frame plane for snapping into a window sill or wall opening',
    vfx_exhaust: 'Front airflow center for wind, breeze, or mist particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'cream_classic', 'slate_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanLayout: {
      type: 'select',
      group: 'structure',
      default: 'twin',
      options: ['twin', 'single']
    },
    hasExtenderWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extenderOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Retro Twin Fan',
      values: { colorway: 'mint_retro', accentColor: '', fanLayout: 'twin', hasExtenderWings: true, extenderOpen: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Box Fan',
      values: { colorway: 'cream_classic', accentColor: '', fanLayout: 'single', hasExtenderWings: false, extenderOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Studio Twin Extended',
      values: { colorway: 'slate_studio', accentColor: '', fanLayout: 'twin', hasExtenderWings: true, extenderOpen: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Mode Cooling Unit',
      values: { colorway: 'slate_studio', accentColor: '#00E5FF', fanLayout: 'twin', hasExtenderWings: true, extenderOpen: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cream Single with Wings',
      values: { colorway: 'cream_classic', accentColor: '#FF9E2C', fanLayout: 'single', hasExtenderWings: true, extenderOpen: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_desk_fan',
    'analog_wall_thermostat',
    'wooden_window_frame',
    'power_strip_cord'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'cream_classic', 'slate_studio'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanLayout = pick(options.fanLayout, ['twin', 'single'], 'twin');
  const hasExtenderWings = options.hasExtenderWings !== undefined ? Boolean(options.hasExtenderWings) : true;
  const extenderOpen = clamp(options.extenderOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fanLayout, hasExtenderWings, extenderOpen, nightMode, scale: scaleVal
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
    mint_retro:    { body: '#89C4B8', trim: '#EBF2EE', blade: '#2F6F7E', metal: '#C2CDD6', rubber: '#333A42', led: '#00E5FF' },
    cream_classic: { body: '#EDE3CE', trim: '#C8B89A', blade: '#C94E3E', metal: '#D4A857', rubber: '#403832', led: '#FF9E2C' },
    slate_studio:  { body: '#454E59', trim: '#7A8594', blade: '#2F6FD6', metal: '#B8C4D0', rubber: '#262B32', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);
  const isTwin = fanLayout === 'twin';

  const S = scaleVal;
  const footH = 0.024 * S;
  const bodyW = (isTwin ? 0.64 : 0.38) * S;
  const bodyH = (isTwin ? 0.34 : 0.36) * S;
  const bodyD = 0.145 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const fanOffsetX = isTwin ? 0.152 * S : 0;
  const rAperture = (isTwin ? 0.116 : 0.126) * S;
  const rHub = rAperture * 0.24;
  const rBadge = rAperture * 0.26;
  const rMotor = rAperture * 0.30;
  const consoleW = (isTwin ? 0.21 : 0.17) * S;
  const consoleH = 0.036 * S;
  const consoleD = bodyD * 0.72;
  const consoleX = isTwin ? bodyW * 0.16 : 0;
  const consoleTopY = footH + bodyH + consoleH;
  const extPanelW = 0.125 * S;
  const extPanelH = bodyH * 0.84;
  const extPanelD = 0.032 * S;
  const extSlideMax = 0.095 * S;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.35) : 2.35;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, bodyCenterY,
    fanOffsetX, rAperture, rHub, rBadge, rMotor,
    consoleW, consoleH, consoleD, consoleX, consoleTopY,
    extPanelW, extPanelH, extPanelD, extSlideMax, smoothness
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBlade = makeMat('mat_fan_blade', 'cloth_accent', {
    color: pal.blade, roughness: 0.36, metalness: 0.06
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.24);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.45);
    }
  });

  // 1. Main Housing Shell with True Circular Through-Holes
  const fanCentersX = isTwin ? [-L.fanOffsetX, L.fanOffsetX] : [0];
  const halfW = L.bodyW * 0.5;
  const halfH = L.bodyH * 0.5;
  const outerPts = [
    [-halfW, -halfH],
    [halfW, -halfH],
    [halfW, halfH],
    [-halfW, halfH]
  ];
  const holeSeg = lodSeg(20, 12);
  const holes = fanCentersX.map((cx) => {
    const pts = [];
    for (let i = 0; i < holeSeg; i++) {
      const a = -(i / holeSeg) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * L.rAperture, Math.sin(a) * L.rAperture]);
    }
    return pts;
  });

  const housingGeo = makeBeveledExtrude(outerPts, L.bodyD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.036 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    holes
  });
  const housingMesh = markNamedPart(makeMesh('fan_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Front and rear trim lip bands (stepped cleanly in Z and width to prevent Z-fighting)
  const trimLipGeo = makeRoundedBox(L.bodyW + 0.010 * S, 0.016 * S, L.bodyD - 0.018 * S, 0.005 * S, 2, L.smoothness);
  const topTrimLip = makeMesh('fan_top_trim_band', trimLipGeo, matTrim);
  topTrimLip.position.set(0, L.footH + L.bodyH - 0.006 * S, 0);
  animGroup.add(topTrimLip);
  const botTrimLip = makeMesh('fan_bot_trim_band', trimLipGeo, matTrim);
  botTrimLip.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(botTrimLip);
  trimLipGeo.dispose();

  // 2. Rubber Anti-Vibration Feet (4 corners)
  const rFoot = 0.022 * S;
  const footProfile = [
    [0, 0],
    [rFoot, 0],
    [rFoot * 0.96, L.footH * 0.45],
    [rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fan_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (halfW - 0.058 * S), 0, sz * (L.bodyD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Fan Assemblies (Shrouds, Spinning Rotors, Blades, Front/Rear Safety Grilles, Rear Motor Pods)
  const bladePts = [
    [0, -0.008 * S],
    [L.rAperture * 0.24, -0.014 * S],
    [L.rAperture * 0.68, -0.026 * S],
    [L.rAperture * 0.88, -0.010 * S],
    [L.rAperture * 0.86, 0.024 * S],
    [L.rAperture * 0.52, 0.034 * S],
    [L.rAperture * 0.18, 0.018 * S],
    [0, 0.008 * S]
  ];
  const bladeGeo = makeBeveledExtrude(bladePts, 0.005 * S, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const hubProfile = [
    [0, -0.022 * S],
    [L.rHub, -0.022 * S],
    [L.rHub * 0.94, 0.008 * S],
    [L.rHub * 0.62, 0.024 * S],
    [0, 0.028 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(14, 10));
  const shroudRingGeo = new THREE.TorusGeometry(L.rAperture + 0.003 * S, 0.009 * S, 8, lodSeg(24, 14));
  const badgeDiscGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rBadge, -0.006 * S],
    [L.rBadge * 0.95, 0.006 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10));
  const motorPodGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rMotor * 0.72, -0.024 * S],
    [L.rMotor, -0.012 * S],
    [L.rMotor, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#232B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A857';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR', cx, cy - 12, w * 0.62);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TURBO', cx, cy + 28, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  const bladeCount = 5;
  const frontGrilleZ = L.bodyD * 0.5 + 0.012 * S;
  const rearGrilleZ = -L.bodyD * 0.5 - 0.012 * S;

  for (const [fIdx, cx] of fanCentersX.entries()) {
    const tag = isTwin ? (fIdx === 0 ? 'l' : 'r') : 'main';
    const pivotName = fIdx === 0 ? 'rotor_pivot' : 'rotor_secondary_pivot';

    // Front & rear aperture shrouds
    const frontShroud = makeMesh(`fan_shroud_f_${tag}`, shroudRingGeo, matTrim);
    frontShroud.position.set(cx, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontShroud);

    const rearShroud = makeMesh(`fan_shroud_b_${tag}`, shroudRingGeo, matTrim);
    rearShroud.position.set(cx, L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearShroud);

    // Rotary Blade Pivot
    const rotorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [cx, L.bodyCenterY, 0], {
      role: 'rotor_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: fIdx === 0 ? 240 : -240, spinAxis: 'z' }
    }));

    const hubMesh = makeMesh(`fan_hub_${tag}`, hubGeo, matMetal);
    hubMesh.rotation.x = Math.PI * 0.5;
    rotorPivot.add(hubMesh);

    for (let b = 0; b < bladeCount; b++) {
      const ang = (b / bladeCount) * Math.PI * 2;
      const bladeWrap = makeOffsetGroup(rotorPivot, `blade_wrap_${tag}_${b}`, { rot: [0, 0, ang] });
      const bladeMesh = makeMesh(`fan_blade_${tag}_${b}`, bladeGeo, matBlade);
      bladeMesh.rotation.x = 0.44;
      bladeMesh.position.set(L.rHub * 0.72, 0, 0);
      bladeWrap.add(bladeMesh);
    }

    // Front Safety Grille (3 concentric rings + 4 radial struts + center badge disc)
    for (const [rIdx, frac] of [0.46, 0.70, 0.92].entries()) {
      const rRing = L.rAperture * frac;
      const ringGeo = new THREE.TorusGeometry(rRing, 0.0026 * S, 6, lodSeg(22, 12));
      const ringMesh = makeMesh(`grille_f_ring_${tag}_${rIdx}`, ringGeo, matMetal);
      ringMesh.position.set(cx, L.bodyCenterY, frontGrilleZ);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }
    for (let s = 0; s < 4; s++) {
      const a = (s * Math.PI) * 0.5 + Math.PI * 0.25;
      const pA = [cx + Math.cos(a) * L.rBadge * 0.85, L.bodyCenterY + Math.sin(a) * L.rBadge * 0.85, frontGrilleZ - 0.002 * S];
      const pB = [cx + Math.cos(a) * (L.rAperture + 0.004 * S), L.bodyCenterY + Math.sin(a) * (L.rAperture + 0.004 * S), L.bodyD * 0.5 + 0.004 * S];
      makeStrutBetween(`grille_f_spoke_${tag}_${s}`, pA, pB, 0.0028 * S, matMetal, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });
    }

    const badgeDisc = markNamedPart(makeMesh(`grille_f_badge_${tag}`, badgeDiscGeo, matMetal));
    badgeDisc.rotation.x = Math.PI * 0.5;
    badgeDisc.position.set(cx, L.bodyCenterY, frontGrilleZ + 0.002 * S);
    animGroup.add(badgeDisc);

    mountSurfaceDecal(`fan_badge_decal_${tag}`, badgeDisc, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Rear Safety Grille + Motor Housing Pod (Back 3/4 Detail)
    for (const [rIdx, frac] of [0.58, 0.86].entries()) {
      const rRing = L.rAperture * frac;
      const ringGeo = new THREE.TorusGeometry(rRing, 0.0026 * S, 6, lodSeg(20, 12));
      const ringMesh = makeMesh(`grille_b_ring_${tag}_${rIdx}`, ringGeo, matMetal);
      ringMesh.position.set(cx, L.bodyCenterY, rearGrilleZ);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }
    for (let s = 0; s < 4; s++) {
      const a = (s * Math.PI) * 0.5;
      const pA = [cx + Math.cos(a) * L.rMotor * 0.85, L.bodyCenterY + Math.sin(a) * L.rMotor * 0.85, rearGrilleZ + 0.002 * S];
      const pB = [cx + Math.cos(a) * (L.rAperture + 0.004 * S), L.bodyCenterY + Math.sin(a) * (L.rAperture + 0.004 * S), -L.bodyD * 0.5 - 0.004 * S];
      makeStrutBetween(`grille_b_spoke_${tag}_${s}`, pA, pB, 0.0032 * S, matMetal, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });
    }
    const motorPod = markNamedPart(makeMesh(`fan_motor_pod_${tag}`, motorPodGeo, matTrim));
    motorPod.rotation.x = Math.PI * 0.5;
    motorPod.position.set(cx, L.bodyCenterY, -L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(motorPod);
  }
  bladeGeo.dispose(); hubGeo.dispose(); shroudRingGeo.dispose(); badgeDiscGeo.dispose(); motorPodGeo.dispose();

  // Rear Service Spec Plate & Power Cord Grommet (Back 3/4 Polish)
  const cordGrommetGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.014 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const cordGrommet = makeMesh('rear_cord_grommet', cordGrommetGeo, matRubber);
  cordGrommet.rotation.x = -Math.PI * 0.5;
  cordGrommet.position.set(-halfW + 0.055 * S, L.footH + 0.042 * S, -L.bodyD * 0.5);
  animGroup.add(cordGrommet);
  cordGrommetGeo.dispose();

  const cordPts = [
    [-halfW + 0.055 * S, L.footH + 0.042 * S, -L.bodyD * 0.5 - 0.012 * S],
    [-halfW + 0.055 * S, L.footH + 0.024 * S, -L.bodyD * 0.5 - 0.048 * S],
    [-halfW + 0.015 * S, L.footH + 0.008 * S, -L.bodyD * 0.5 - 0.068 * S],
    [-halfW + 0.075 * S, L.footH + 0.008 * S, -L.bodyD * 0.5 - 0.092 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0048 * S, 12, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Top Control Console, Rotary Speed Dial, Push Buttons, LED Bar & Asymmetric Carry Handle
  const consoleGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.012 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const consoleMesh = markNamedPart(makeMesh('top_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(L.consoleX, L.footH + L.bodyH + L.consoleH * 0.5 - 0.006 * S, 0);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [
    L.consoleX - L.consoleW * 0.24,
    L.consoleTopY - 0.012 * S,
    0
  ], {
    role: 'speed_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-120, 120] }
  }));

  const rDial = 0.019 * S;
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial * 0.94, 0.016 * S],
    [rDial * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const dialMesh = makeMesh('speed_dial_knob', dialGeo, matMetal);
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, 0.006 * S, rDial * 0.72, 0.0012 * S, 1, 2.8));
  const dialPointer = makeMesh('speed_dial_pointer', dialPointerGeo, matBlade);
  dialPointer.position.set(0, 0.022 * S, rDial * 0.34);
  dialPivot.add(dialPointer);
  dialPointerGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.003 * S, 1, 2.8));
  for (const [kIdx, kx] of [0.06, 0.20, 0.34].entries()) {
    const kMat = kIdx === 0 ? matBlade : matBody;
    const keyMesh = makeMesh(`control_button_${kIdx + 1}`, keyGeo, kMat);
    keyMesh.position.set(L.consoleX + L.consoleW * kx, L.consoleTopY - 0.006 * S, 0.008 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const ledGeo = makeRoundedBox(L.consoleW * 0.38, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('status_led_bar', ledGeo, matLed, false));
  ledMesh.position.set(L.consoleX + L.consoleW * 0.20, L.consoleTopY - 0.008 * S, -L.consoleD * 0.26);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Carry Handle (offset to left on twin layout for subtle functional asymmetry, centered-rear on single)
  const handleCenterX = isTwin ? -L.bodyW * 0.18 : 0;
  const handleHalfW = 0.068 * S;
  const handleBaseY = L.footH + L.bodyH - 0.008 * S;
  const handleTopY = L.footH + L.bodyH + 0.044 * S;
  const handleZ = isTwin ? 0 : -L.bodyD * 0.22;
  const handlePts = [
    [handleCenterX - handleHalfW, handleBaseY, handleZ],
    [handleCenterX - handleHalfW, handleTopY - 0.008 * S, handleZ],
    [handleCenterX - handleHalfW * 0.72, handleTopY, handleZ],
    [handleCenterX + handleHalfW * 0.72, handleTopY, handleZ],
    [handleCenterX + handleHalfW, handleTopY - 0.008 * S, handleZ],
    [handleCenterX + handleHalfW, handleBaseY, handleZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 16, 10, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('top_carry_handle', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Front Control Nameplate Decal on Center Bridge (Twin) or Bottom Rail (Single)
  const matNameplate = makeCanvasDecal('mat_fan_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B333C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREEZE-MATIC', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });

  const plateFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const plateFrame = makeMesh('front_nameplate_frame', plateFrameGeo, matMetal);
  plateFrame.position.set(0, isTwin ? L.footH + 0.028 * S : L.footH + 0.024 * S, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(plateFrame);
  plateFrameGeo.dispose();

  mountSurfaceDecal('front_nameplate_decal', plateFrame, matNameplate, [0.078 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 5. Expandable Accordion Window-Sill Extender Wings (Prismatic Slide Joints)
  if (hasExtenderWings) {
    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.extPanelW, 0.018 * S, L.extPanelD, 0.004 * S, 1, 2.6));
    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.extPanelH, L.extPanelD, 0.004 * S, 1, 2.6));
    const slatGeo = makeRoundedBox(0.010 * S, L.extPanelH - 0.024 * S, L.extPanelD * 0.58, 0.002 * S, 1, 2.4);
    const lockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, L.extPanelD + 0.012 * S, 0.003 * S, 1, 2.8));
    const trackGeo = makeRoundedBox(0.018 * S, L.extPanelH + 0.024 * S, L.extPanelD + 0.016 * S, 0.004 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const trackMesh = makeMesh(`side_guide_track_${sideTag}`, trackGeo, matRubber);
      trackMesh.position.set(sx * (halfW + 0.004 * S), L.bodyCenterY, 0);
      animGroup.add(trackMesh);

      const extPivot = markNamedPart(mountPivotAtLocal(`extender_${sideTag}_pivot`, animGroup, [
        sx * (halfW - 0.010 * S),
        L.bodyCenterY,
        0
      ], {
        role: 'window_extender_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: sx > 0 ? [0, L.extSlideMax] : [-L.extSlideMax, 0] },
        defaultOpenRatio: extenderOpen
      }));

      const extOffset = makeOffsetGroup(extPivot, `extender_${sideTag}_offset`, {
        pos: [sx * L.extSlideMax * extenderOpen, 0, 0]
      });

      const wingCenterX = sx * (L.extPanelW * 0.5 - 0.016 * S);
      const topRail = makeMesh(`ext_top_rail_${sideTag}`, railHGeo, matTrim);
      topRail.position.set(wingCenterX, L.extPanelH * 0.5 - 0.009 * S, 0);
      extOffset.add(topRail);

      const botRail = makeMesh(`ext_bot_rail_${sideTag}`, railHGeo, matTrim);
      botRail.position.set(wingCenterX, -L.extPanelH * 0.5 + 0.009 * S, 0);
      extOffset.add(botRail);

      const endRail = makeMesh(`ext_end_rail_${sideTag}`, railVGeo, matTrim);
      endRail.position.set(sx * (L.extPanelW - 0.025 * S), 0, 0);
      extOffset.add(endRail);

      const slatCount = 5;
      for (let i = 0; i < slatCount; i++) {
        const t = (i + 0.5) / slatCount;
        const slatX = sx * (0.004 * S + t * (L.extPanelW - 0.036 * S));
        const slat = makeMesh(`ext_slat_${sideTag}_${i}`, slatGeo, matBody);
        slat.position.set(slatX, 0, 0);
        slat.rotation.y = sx * 0.32;
        extOffset.add(slat);
      }

      const lockClip = makeMesh(`ext_lock_clip_${sideTag}`, lockGeo, matMetal);
      lockClip.position.set(sx * 0.018 * S, L.extPanelH * 0.34, 0);
      extOffset.add(lockClip);

      addAutoCollider(extOffset, {
        name: `col_extender_${sideTag}`,
        type: 'box',
        parentNode: extOffset,
        layer: 'prop'
      });
    }
    railHGeo.dispose(); railVGeo.dispose(); slatGeo.dispose(); lockGeo.dispose(); trackGeo.dispose();
  }

  // 6. Standard Sockets & Primary Collider
  addSocket('top_stack', animGroup, [isTwin ? -L.bodyW * 0.18 : 0, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('window_sill', animGroup, [0, L.bodyCenterY, -L.bodyD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.bodyCenterY, frontGrilleZ + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(housingMesh, {
    name: 'col_fan_housing',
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