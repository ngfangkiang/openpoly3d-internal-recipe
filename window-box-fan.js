// Asset: window_box_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'window_box_fan',
  name: 'Window Box Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'window_mountable', 'spinning_rotor', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'fan', 'box_fan', 'window', 'appliance', 'cooling', 'prop', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top housing deck for small desk items or scent diffuser clips',
    airflow_front: 'Front +Z grille center for airflow streaks or breeze VFX trails',
    power_port: 'Rear-lower power cord inlet port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'classic_cream', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanSize: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasWindowExtenders: {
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
      label: 'Retro Mint Window Fan',
      values: { colorway: 'mint_retro', accentColor: '', fanSize: 0.56, bladeCount: 5, hasWindowExtenders: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Box Fan',
      values: { colorway: 'classic_cream', accentColor: '', fanSize: 0.44, bladeCount: 3, hasWindowExtenders: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Blower',
      values: { colorway: 'industrial_slate', accentColor: '', fanSize: 0.72, bladeCount: 6, hasWindowExtenders: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Breeze Fan',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', fanSize: 0.58, bladeCount: 5, hasWindowExtenders: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Freestanding Classic',
      values: { colorway: 'classic_cream', accentColor: '#FF9E2C', fanSize: 0.64, bladeCount: 4, hasWindowExtenders: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'retro_table_radio',
    'portable_air_cooler',
    'window_sill_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'classic_cream', 'industrial_slate'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanSize = clamp(options.fanSize, 0.44, 0.72, 0.56);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 5);
  const hasWindowExtenders = options.hasWindowExtenders !== undefined ? Boolean(options.hasWindowExtenders) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fanSize, bladeCount, hasWindowExtenders, nightMode, scale: scaleVal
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
    mint_retro: {
      body: '#6EC4B4',
      trim: '#F5EFE2',
      blade: '#2D7A78',
      metal: '#C4CFD9',
      dark: '#363C45',
      led: '#FF7043',
      badgeBg: '#1F4F4E'
    },
    classic_cream: {
      body: '#EFE6D5',
      trim: '#FAF6EE',
      blade: '#C94A3D',
      metal: '#D4A24C',
      dark: '#423831',
      led: '#FF9E2C',
      badgeBg: '#6E2620'
    },
    industrial_slate: {
      body: '#4B5868',
      trim: '#C2CCD6',
      blade: '#E8B030',
      metal: '#8A96A3',
      dark: '#2A2E35',
      led: '#00E5FF',
      badgeBg: '#232B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = fanSize * S;
  const boxH = fanSize * S;
  const boxD = Math.max(0.145 * S, fanSize * 0.28 * S);
  const shroudBevel = 0.014 * S;
  const footH = 0.032 * S;
  const footD = boxD * 1.48;
  const centerY = footH + boxH * 0.5;
  const rVenturi = boxW * 0.405;
  const rHub = rVenturi * 0.25;
  const rBladeTip = rVenturi - 0.022 * S;
  const rMotor = rVenturi * 0.28;
  const frontFaceZ = boxD * 0.5 + shroudBevel;
  const rearFaceZ = -(boxD * 0.5 + shroudBevel);
  const ctrlW = boxW * 0.46;
  const ctrlH = 0.034 * S;
  const ctrlD = boxD * 0.72;
  const extW = hasWindowExtenders ? boxW * 0.24 : 0;
  const extH = boxH * 0.86;
  const extD = 0.036 * S;
  const L = strictLayout({
    S, boxW, boxH, boxD, shroudBevel, footH, footD, centerY,
    rVenturi, rHub, rBladeTip, rMotor, frontFaceZ, rearFaceZ,
    ctrlW, ctrlH, ctrlD, extW, extH, extD, bladeCount, hasWindowExtenders
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.14,
    hdrMetalness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matBlade = makeMat('mat_fan_blade', 'cloth_accent', {
    color: pal.blade,
    roughness: 0.28,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fan_rubber', 'stone_mineral', {
    color: pal.dark,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.dark);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(gHex);
      setDayEmissive(matByName.mat_fan_led, gHex, 0.22);
      setNightEmissive(matByName.mat_fan_led, gHex, 1.45);
    }
  });

  // 1. Primary Massing: Open-through Venturi Box Shroud
  const halfW = L.boxW * 0.5;
  const halfH = L.boxH * 0.5;
  const outerContour = [
    [-halfW, -halfH],
    [halfW, -halfH],
    [halfW, halfH],
    [-halfW, halfH]
  ];
  const venturiSegs = lodSeg(28, 16);
  const venturiHole = [];
  for (let i = 0; i < venturiSegs; i++) {
    const ang = -(i / venturiSegs) * Math.PI * 2;
    venturiHole.push([Math.cos(ang) * L.rVenturi, Math.sin(ang) * L.rVenturi]);
  }
  const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerContour, L.boxD, L.shroudBevel, {
    axis: 'z',
    cornerRadius: 0.055 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    holes: [venturiHole]
  }));
  const shroudMesh = markNamedPart(makeMesh('fan_shroud_body', shroudGeo, matBody));
  shroudMesh.position.set(0, L.centerY, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Front & rear stepped contrast trim bezels
  const bezelOuterW = halfW - 0.018 * S;
  const bezelOuterH = halfH - 0.018 * S;
  const bezelOuterPts = [
    [-bezelOuterW, -bezelOuterH],
    [bezelOuterW, -bezelOuterH],
    [bezelOuterW, bezelOuterH],
    [-bezelOuterW, bezelOuterH]
  ];
  const bezelHole = [];
  const rBezelInner = L.rVenturi + 0.008 * S;
  for (let i = 0; i < venturiSegs; i++) {
    const ang = -(i / venturiSegs) * Math.PI * 2;
    bezelHole.push([Math.cos(ang) * rBezelInner, Math.sin(ang) * rBezelInner]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.014 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.044 * S,
    cornerSegments: 3,
    bevelSegments: 1,
    holes: [bezelHole]
  }));
  const frontBezel = markNamedPart(makeMesh('fan_front_bezel', bezelGeo, matTrim));
  frontBezel.position.set(0, L.centerY, L.frontFaceZ + 0.006 * S);
  animGroup.add(frontBezel);
  const rearBezel = markNamedPart(makeMesh('fan_rear_bezel', bezelGeo, matTrim));
  rearBezel.position.set(0, L.centerY, L.rearFaceZ - 0.006 * S);
  animGroup.add(rearBezel);
  bezelGeo.dispose();

  // 2. Stabilizer Feet & Corner Bumpers + Chunky Vinyl Hardware Screws
  const footGeo = makeRoundedBox(0.056 * S, L.footH, L.footD, 0.010 * S, 2, 2.35);
  const footPadGeo = makeRoundedBox(0.062 * S, 0.010 * S, L.footD * 0.94, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (halfW - 0.095 * S);
    const foot = markNamedPart(makeMesh(`fan_foot_${tag}`, footGeo, matRubber));
    foot.position.set(fx, L.footH * 0.5 + 0.004 * S, 0);
    animGroup.add(foot);

    const pad = makeMesh(`fan_foot_pad_${tag}`, footPadGeo, matMetal);
    pad.position.set(fx, L.footH + 0.006 * S, 0);
    animGroup.add(pad);
  }
  footGeo.dispose();
  footPadGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.009 * S, 8);
  screwGeo.rotateX(Math.PI * 0.5);
  const bumperGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (halfW - 0.056 * S);
      const cy = L.centerY + sy * (halfH - 0.056 * S);
      for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        const screwZ = sz > 0 ? L.frontFaceZ + 0.018 * S : L.rearFaceZ - 0.018 * S;
        const screw = makeMesh(`fan_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${faceTag}`, screwGeo, matMetal);
        screw.position.set(cx, cy, screwZ);
        animGroup.add(screw);
      }
      const bumper = makeMesh(`fan_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (halfW - 0.010 * S), L.centerY + sy * (halfH - 0.010 * S), 0);
      animGroup.add(bumper);
    }
  }
  screwGeo.dispose();
  bumperGeo.dispose();

  // 3. Protective Front Louver Grille & Center Badge Medallion
  const frontGrilleZ = L.frontFaceZ + 0.020 * S;
  const frontRingGeo = new THREE.TorusGeometry(L.rVenturi + 0.004 * S, 0.010 * S, 8, lodSeg(28, 16));
  const frontRing = markNamedPart(makeMesh('fan_front_grille_ring', frontRingGeo, matTrim));
  frontRing.position.set(0, L.centerY, frontGrilleZ);
  animGroup.add(frontRing);
  frontRingGeo.dispose();

  const louverCount = 9;
  for (let i = 0; i < louverCount; i++) {
    const frac = (i / (louverCount - 1)) * 2 - 1;
    const ly = frac * (L.rVenturi * 0.86);
    const chordHalf = Math.sqrt(Math.max(0.001, L.rVenturi * L.rVenturi - ly * ly)) + 0.008 * S;
    const slatGeo = makeRoundedBox(chordHalf * 2, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const slat = makeMesh(`fan_front_louver_h_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.centerY + ly, frontGrilleZ);
    animGroup.add(slat);
    slatGeo.dispose();
  }
  for (const [vIdx, vFrac] of [[-0.55, 1], [0, 2], [0.55, 3]].map(([f, idx]) => [idx, f])) {
    const lx = vFrac * L.rVenturi;
    const chordHalf = Math.sqrt(Math.max(0.001, L.rVenturi * L.rVenturi - lx * lx)) + 0.008 * S;
    const vBarGeo = makeRoundedBox(0.009 * S, chordHalf * 2, 0.009 * S, 0.003 * S, 1, 2.4);
    const vBar = makeMesh(`fan_front_louver_v_${vIdx}`, vBarGeo, matTrim);
    vBar.position.set(lx, L.centerY, frontGrilleZ - 0.010 * S);
    animGroup.add(vBar);
    vBarGeo.dispose();
  }

  // Center front medallion with circular retro logo decal
  const rBadge = L.rHub * 1.15;
  const badgeProfile = [
    [0, -0.008 * S],
    [rBadge * 0.96, -0.008 * S],
    [rBadge, -0.002 * S],
    [rBadge, 0.007 * S],
    [rBadge * 0.88, 0.011 * S],
    [0, 0.011 * S]
  ];
  const badgeGeo = makeLatheProfile(badgeProfile, lodSeg(20, 12));
  badgeGeo.rotateX(Math.PI * 0.5);
  const badgeMesh = markNamedPart(makeMesh('fan_center_badge', badgeGeo, matMetal));
  badgeMesh.position.set(0, L.centerY, frontGrilleZ + 0.006 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5EFE2';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREEZE', cx, cy - 14, w * 0.72);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SERIES 20', cx, cy + 24, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.20, clipCircle: true });
  mountSurfaceDecal('fan_badge_logo', badgeMesh, matBadgeDecal, [rBadge * 1.56, rBadge * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Rear Safety Guard, Motor Pod, Spider Struts & Power Cord (back_34 detail)
  const rearGrilleZ = L.rearFaceZ - 0.020 * S;
  const rearMotorPodProfile = [
    [0, -0.056 * S],
    [L.rMotor * 0.78, -0.056 * S],
    [L.rMotor * 0.96, -0.044 * S],
    [L.rMotor, -0.015 * S],
    [L.rMotor, 0.032 * S],
    [L.rMotor * 0.85, 0.044 * S],
    [0, 0.044 * S]
  ];
  const motorPodGeo = makeLatheProfile(rearMotorPodProfile, lodSeg(20, 12));
  motorPodGeo.rotateX(Math.PI * 0.5);
  const motorPod = markNamedPart(makeMesh('fan_motor_housing', motorPodGeo, matMetal));
  motorPod.position.set(0, L.centerY, rearGrilleZ + 0.024 * S);
  animGroup.add(motorPod);
  motorPodGeo.dispose();

  for (const [rIdx, rFrac] of [[1, 0.50], [2, 0.76], [3, 1.01]]) {
    const rGuard = L.rVenturi * rFrac;
    const guardRingGeo = new THREE.TorusGeometry(rGuard, 0.0075 * S, 6, lodSeg(24, 14));
    const guardRing = makeMesh(`fan_rear_guard_ring_${rIdx}`, guardRingGeo, matTrim);
    guardRing.position.set(0, L.centerY, rearGrilleZ);
    animGroup.add(guardRing);
    guardRingGeo.dispose();
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pA = [Math.cos(ang) * (L.rMotor * 0.72), L.centerY + Math.sin(ang) * (L.rMotor * 0.72), rearGrilleZ + 0.008 * S];
    const pB = [Math.cos(ang) * (L.rVenturi + 0.012 * S), L.centerY + Math.sin(ang) * (L.rVenturi + 0.012 * S), rearGrilleZ + 0.008 * S];
    makeStrutBetween(`fan_rear_spider_strut_${i + 1}`, pA, pB, 0.0085 * S, matMetal, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }

  // Asymmetric rear power cord strain-relief & coiled stub
  const cordGrommetGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.026 * S, 0.007 * S, 1, 2.4);
  const cordGrommet = markNamedPart(makeMesh('fan_cord_grommet', cordGrommetGeo, matRubber));
  const cordX = -halfW + 0.085 * S;
  const cordY = L.footH + 0.068 * S;
  cordGrommet.position.set(cordX, cordY, L.rearFaceZ - 0.010 * S);
  animGroup.add(cordGrommet);
  cordGrommetGeo.dispose();

  const cordPts = [
    [cordX, cordY, L.rearFaceZ - 0.012 * S],
    [cordX - 0.015 * S, cordY - 0.018 * S, L.rearFaceZ - 0.052 * S],
    [cordX + 0.022 * S, cordY - 0.034 * S, L.rearFaceZ - 0.072 * S],
    [cordX + 0.058 * S, cordY - 0.026 * S, L.rearFaceZ - 0.050 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 14, 8, { capEnds: true });
  const cordMesh = makeMesh('fan_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Rear spec plate decal on lower rear shroud frame
  const matSpecDecal = makeCanvasDecal('mat_fan_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CFD9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL BF-20 · AC', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#A8B6C4';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('3-SPEED WINDOW FAN', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.25 });
  const specPlateGeo = makeRoundedBox(0.115 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const specPlate = makeMesh('fan_rear_spec_plate', specPlateGeo, matMetal);
  specPlate.position.set(halfW - 0.115 * S, L.footH + 0.052 * S, L.rearFaceZ - 0.012 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();
  mountSurfaceDecal('fan_rear_spec_decal', specPlate, matSpecDecal, [0.102 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Spinning Impeller Rotor Hierarchy (rotor_pivot -> hub + pitched blades)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 165, spinAxis: 'z' }
  }));

  const hubProfile = [
    [0, -0.026 * S],
    [L.rHub * 0.96, -0.026 * S],
    [L.rHub, -0.010 * S],
    [L.rHub * 0.94, 0.022 * S],
    [L.rHub * 0.58, 0.040 * S],
    [0, 0.044 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(20, 12));
  hubGeo.rotateX(Math.PI * 0.5);
  const hubMesh = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matBlade));
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeInnerR = L.rHub * 0.72;
  const bladeLen = L.rBladeTip - bladeInnerR;
  const bladeWRoot = 0.042 * S;
  const bladeWTip = Math.min(0.115 * S, (2 * Math.PI * L.rBladeTip / L.bladeCount) * 0.42);
  const bladeContour = [
    [-bladeWRoot * 0.45, 0],
    [bladeWRoot * 0.55, 0],
    [bladeWTip * 0.62, bladeLen * 0.58],
    [bladeWTip * 0.46, bladeLen],
    [-bladeWTip * 0.34, bladeLen * 0.96],
    [-bladeWTip * 0.54, bladeLen * 0.45]
  ];
  const bladeGeo = makeBeveledExtrude(bladeContour, 0.008 * S, 0.0025 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    cornerSegments: 3,
    bevelSegments: 1
  });
  for (let i = 0; i < L.bladeCount; i++) {
    const ang = (i / L.bladeCount) * Math.PI * 2;
    const holder = makeOffsetGroup(rotorPivot, `fan_blade_arm_${i + 1}`, { rot: [0, 0, ang] });
    const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade);
    blade.position.set(0, bladeInnerR, 0.002 * S);
    blade.rotation.y = 0.42;
    holder.add(blade);
  }
  bladeGeo.dispose();

  // 6. Top Control Deck, Rotary Speed Dial (dial_pivot), LED & Carry Handle
  const topDeckY = L.footH + L.boxH;
  const ctrlBayGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.016 * S, L.ctrlH * 0.45, 0.005 * S, { upAxis: '+y' });
  const ctrlBay = markNamedPart(makeMesh('fan_control_deck', ctrlBayGeo, matTrim));
  ctrlBay.position.set(-L.boxW * 0.14, topDeckY + L.ctrlH * 0.42, 0);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  const dialX = -L.boxW * 0.14 - L.ctrlW * 0.22;
  const dialY = topDeckY + L.ctrlH * 0.72;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialX, dialY, 0], {
    role: 'speed_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-120, 120] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_rest_offset', { rot: [0, 0.55, 0] });

  const rDial = 0.026 * S;
  const dialKnobGeo = makeLatheProfile([
    [0, -0.006 * S],
    [rDial, -0.006 * S],
    [rDial * 0.94, 0.018 * S],
    [rDial * 0.80, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const dialKnob = makeMesh('fan_speed_dial_knob', dialKnobGeo, matBody);
  dialOffset.add(dialKnob);
  dialKnobGeo.dispose();

  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.016 * S, rDial * 1.65, 0.003 * S, 1, 2.5));
  const dialFin = makeMesh('fan_speed_dial_fin', dialFinGeo, matTrim);
  dialFin.position.set(0, 0.022 * S, 0);
  dialOffset.add(dialFin);
  dialFinGeo.dispose();

  const rockerGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const rocker = markNamedPart(makeMesh('fan_exhaust_switch', rockerGeo, matRubber));
  rocker.position.set(-L.boxW * 0.14 + L.ctrlW * 0.14, dialY + 0.006 * S, 0);
  rocker.rotation.z = -0.18;
  animGroup.add(rocker);
  rockerGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.010 * S, 10);
  const ledBezel = makeMesh('fan_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(-L.boxW * 0.14 + L.ctrlW * 0.34, dialY + 0.004 * S, 0);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('fan_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(-L.boxW * 0.14 + L.ctrlW * 0.34, dialY + 0.010 * S, 0);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Molded arched carry handle offset on right half of top deck
  const handleBaseX = L.boxW * 0.22;
  const handleSpan = L.boxW * 0.15;
  const handlePts = [
    [handleBaseX - handleSpan, topDeckY - 0.010 * S, 0],
    [handleBaseX - handleSpan * 0.85, topDeckY + 0.048 * S, 0],
    [handleBaseX + handleSpan * 0.85, topDeckY + 0.048 * S, 0],
    [handleBaseX + handleSpan, topDeckY - 0.010 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 10, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripSleeveGeo = makeRoundedBox(handleSpan * 1.15, 0.030 * S, 0.032 * S, 0.010 * S, 1, 2.3);
  const gripSleeve = makeMesh('fan_handle_grip', gripSleeveGeo, matRubber);
  gripSleeve.position.set(handleBaseX, topDeckY + 0.048 * S, 0);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // 7. Expandable Window-Seal Accordion Extenders (Structure Knob)
  let extLeftPivot = null;
  let extRightPivot = null;
  if (L.hasWindowExtenders) {
    const extRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.extH, L.extD, 0.005 * S, 1, 2.5));
    const extTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.extW, 0.022 * S, L.extD, 0.005 * S, 1, 2.5));
    const pleatGeo = makeRoundedBox(0.016 * S, L.extH - 0.038 * S, L.extD * 0.62, 0.003 * S, 1, 2.5);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, L.extD + 0.012 * S, 0.005 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const pivotX = sx * (halfW - 0.012 * S);
      const slideLimit = sx > 0 ? [0, 0.14 * S] : [-0.14 * S, 0];
      const extPivot = markNamedPart(mountPivotAtLocal(`extender_${sideTag}_pivot`, animGroup, [pivotX, L.centerY, 0], {
        role: 'window_extender_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: slideLimit }
      }));
      if (sx > 0) extLeftPivot = extPivot;
      else extRightPivot = extPivot;

      const outerEdgeX = sx * L.extW;
      const outerRail = makeMesh(`fan_extender_rail_${sideTag}`, extRailGeo, matTrim);
      outerRail.position.set(outerEdgeX, 0, 0);
      extPivot.add(outerRail);

      for (const [tbTag, sy] of [['top', 1], ['bot', -1]]) {
        const capRail = makeMesh(`fan_extender_${tbTag}_${sideTag}`, extTopBotGeo, matTrim);
        capRail.position.set(sx * L.extW * 0.5, sy * (L.extH * 0.5 - 0.011 * S), 0);
        extPivot.add(capRail);
      }

      const pleatCount = 4;
      for (let p = 0; p < pleatCount; p++) {
        const px = sx * ((p + 0.5) / pleatCount) * (L.extW - 0.014 * S);
        const pleat = makeMesh(`fan_extender_pleat_${sideTag}_${p + 1}`, pleatGeo, matBody);
        pleat.position.set(px, 0, (p % 2 === 0 ? 0.004 : -0.004) * S);
        pleat.rotation.y = (p % 2 === 0 ? 0.24 : -0.24) * sx;
        extPivot.add(pleat);
      }

      const lockClip = makeMesh(`fan_extender_clip_${sideTag}`, clipGeo, matMetal);
      lockClip.position.set(sx * 0.020 * S, L.extH * 0.5 + 0.006 * S, 0);
      extPivot.add(lockClip);
    }

    extRailGeo.dispose();
    extTopBotGeo.dispose();
    pleatGeo.dispose();
    clipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topDeckY + L.ctrlH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('airflow_front', animGroup, [0, L.centerY, frontGrilleZ + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('power_port', animGroup, [cordX, cordY, L.rearFaceZ - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([shroudMesh, frontBezel, rearBezel], {
    name: 'col_fan_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (extLeftPivot && extRightPivot) {
    addAutoCollider(extLeftPivot, {
      name: 'col_extender_l',
      type: 'box',
      parentNode: extLeftPivot,
      layer: 'prop'
    });
    addAutoCollider(extRightPivot, {
      name: 'col_extender_r',
      type: 'box',
      parentNode: extRightPivot,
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}