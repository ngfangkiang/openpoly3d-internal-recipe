// Asset: ornate_incense_burner | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tripod temple incense burner with hollow ash cavity, glowing embers, hinged openwork dome lid, and optional rosewood stand & incense wisps.

export const meta = {
  id: 'ornate_incense_burner',
  name: 'Ornate Incense Burner',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['temple', 'incense', 'censer', 'brazier', 'lamp', 'altar', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow ash bed for incense cones, glowing embers, or status VFX',
    top_stack: 'Crown finial apex of the hinged dome lid for smoke VFX or small ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_bronze',
      options: ['antique_bronze', 'celadon_jade', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.28,
      max: 0.56,
      step: 0.04
    },
    hasCarvedStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIncenseSticks: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Bronze Censer',
      values: { colorway: 'antique_bronze', accentColor: '', bowlWidth: 0.42, hasCarvedStand: true, hasIncenseSticks: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Celadon Vessel',
      values: { colorway: 'celadon_jade', accentColor: '', bowlWidth: 0.28, hasCarvedStand: false, hasIncenseSticks: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Altar Burner',
      values: { colorway: 'obsidian_gold', accentColor: '', bowlWidth: 0.56, hasCarvedStand: true, hasIncenseSticks: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Night Ritual Censer',
      values: { colorway: 'antique_bronze', accentColor: '#FF6B1A', bowlWidth: 0.44, hasCarvedStand: true, hasIncenseSticks: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Jade Tripod with Incense',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', bowlWidth: 0.36, hasCarvedStand: false, hasIncenseSticks: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'ceramic_incense_stick_box',
    'bronze_altar_candelabra',
    'hanging_temple_lantern',
    'carved_stone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_bronze', 'celadon_jade', 'obsidian_gold'], 'antique_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.28, 0.56, 0.42);
  const hasCarvedStand = options.hasCarvedStand !== undefined ? Boolean(options.hasCarvedStand) : true;
  const hasIncenseSticks = options.hasIncenseSticks !== undefined ? Boolean(options.hasIncenseSticks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, hasCarvedStand, hasIncenseSticks, openAmount, nightMode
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
    antique_bronze: { body: '#5E4A36', trim: '#D4A24C', stand: '#5C3322', ash: '#CEC8BE', ember: '#FF6B1A', bodyRough: 0.42, bodyMetal: 0.48 },
    celadon_jade:   { body: '#6D9E8F', trim: '#DFB658', stand: '#6E4726', ash: '#D8D4CC', ember: '#FF9E2C', bodyRough: 0.26, bodyMetal: 0.10 },
    obsidian_gold:  { body: '#32363F', trim: '#E6B84C', stand: '#3A261E', ash: '#B8B4AE', ember: '#FF3B6B', bodyRough: 0.34, bodyMetal: 0.42 }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = bowlWidth / 0.42;
  const rBelly = bowlWidth * 0.5;
  const rRim = rBelly * 0.84;
  const plinthBotH = hasCarvedStand ? 0.036 * S : 0;
  const plinthTopH = hasCarvedStand ? 0.032 * S : 0;
  const plinthTopY = plinthBotH + plinthTopH;
  const legH = 0.145 * S;
  const bowlBotY = plinthTopY + legH * 0.82;
  const bowlH = 0.22 * S;
  const lidHingeY = bowlBotY + bowlH;
  const lidHingeZ = -rRim * 0.96;
  const domeH = 0.155 * S;
  const finialH = 0.072 * S;
  const lidFinialTopY = domeH + finialH;
  const ashTopY = bowlBotY + bowlH * 0.62;
  const rLeg = 0.028 * S;
  const rFoot = 0.034 * S;

  const L = strictLayout({
    S, bowlWidth, rBelly, rRim, plinthBotH, plinthTopH, plinthTopY,
    legH, bowlBotY, bowlH, lidHingeY, lidHingeZ, domeH, finialH,
    lidFinialTopY, ashTopY, rLeg, rFoot
  });

  const matBody = makeMat('mat_censer_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'celadon_jade' ? 0.14 : 0.84,
    microTexture: colorway !== 'celadon_jade',
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_censer_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matStand = makeMat('mat_censer_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matAsh = makeMat('mat_censer_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIncense = makeMat('mat_censer_incense', 'wood_natural', {
    color: '#8E5B34',
    roughness: 0.78,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_censer_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.20,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSmoke = makeMat('mat_censer_smoke', 'glass_clear', {
    color: '#EEF5FB',
    roughness: 0.46,
    metalness: 0.0,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_censer_body) {
      matByName.mat_censer_body.color.set(p.body);
      setBasePbr(matByName.mat_censer_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'celadon_jade' ? 0.14 : 0.84
      });
    }
    if (matByName.mat_censer_trim) matByName.mat_censer_trim.color.set(p.trim);
    if (matByName.mat_censer_stand) matByName.mat_censer_stand.color.set(p.stand);
    if (matByName.mat_censer_ash) matByName.mat_censer_ash.color.set(p.ash);
    if (matByName.mat_censer_ember) {
      matByName.mat_censer_ember.color.set(eHex);
      setDayEmissive(matByName.mat_censer_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_censer_ember, eHex, 1.65);
    }
  });

  if (hasCarvedStand) {
    const standBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bowlWidth * 1.16, L.plinthBotH, L.bowlWidth * 1.16, 0.012 * S, 2, 2.35));
    const standBot = markNamedPart(makeMesh('censer_stand_base', standBotGeo, matStand));
    standBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(standBot);
    standBotGeo.dispose();

    const standTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bowlWidth * 0.96, L.plinthTopH + 0.004 * S, L.bowlWidth * 0.96, 0.010 * S, 2, 2.35));
    const standTop = markNamedPart(makeMesh('censer_stand_tier', standTopGeo, matStand));
    standTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.002 * S, 0);
    animGroup.add(standTop);
    standTopGeo.dispose();

    const standRingGeo = new THREE.TorusGeometry(L.rBelly * 0.80, 0.006 * S, 8, 28);
    const standRing = makeMesh('censer_stand_inlay', standRingGeo, matTrim);
    standRing.rotation.x = Math.PI / 2;
    standRing.position.set(0, L.plinthTopY - 0.001 * S, 0);
    animGroup.add(standRing);
    standRingGeo.dispose();

    const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthBotH + 0.006 * S, 0.052 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`stand_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerFootGeo, matTrim);
        cf.position.set(sx * (L.bowlWidth * 0.56), (L.plinthBotH + 0.006 * S) * 0.5, sz * (L.bowlWidth * 0.56));
        animGroup.add(cf);
      }
    }
    cornerFootGeo.dispose();
  }

  const footLatheGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0.003 * S],
    [L.rFoot * 1.04, 0.016 * S],
    [L.rLeg * 0.92, 0.032 * S],
    [0, 0.034 * S]
  ], 14);
  const kneeRingGeo = new THREE.TorusGeometry(L.rLeg * 1.08, 0.008 * S, 8, 14);
  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];

  for (const [idx, ang] of legAngles.entries()) {
    const ux = Math.sin(ang);
    const uz = Math.cos(ang);
    const rFootOrbit = L.rBelly * 0.66;
    const rHipOrbit = L.rBelly * 0.62;
    const footY = hasCarvedStand ? L.plinthTopY - 0.004 * S : 0;

    const footMesh = makeMesh(`censer_foot_${idx + 1}`, footLatheGeo, matTrim);
    footMesh.position.set(ux * rFootOrbit, footY, uz * rFootOrbit);
    animGroup.add(footMesh);

    const legPts = [
      [ux * rFootOrbit, footY + 0.018 * S, uz * rFootOrbit],
      [ux * (rFootOrbit + 0.022 * S), footY + L.legH * 0.44, uz * (rFootOrbit + 0.022 * S)],
      [ux * (rHipOrbit + 0.014 * S), footY + L.legH * 0.80, uz * (rHipOrbit + 0.014 * S)],
      [ux * (rHipOrbit - 0.018 * S), L.bowlBotY + L.bowlH * 0.24, uz * (rHipOrbit - 0.018 * S)]
    ];
    const legGeo = makeTaperedTube(legPts, [L.rLeg * 0.78, L.rLeg * 0.96, L.rLeg * 1.18, L.rLeg * 1.12], 14, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`censer_leg_${idx + 1}`, legGeo, matBody));
    animGroup.add(legMesh);
    legGeo.dispose();

    const kneeRing = makeMesh(`censer_leg_collar_${idx + 1}`, kneeRingGeo, matTrim);
    kneeRing.position.set(ux * (rHipOrbit + 0.014 * S), footY + L.legH * 0.78, uz * (rHipOrbit + 0.014 * S));
    kneeRing.rotation.x = Math.PI / 2;
    animGroup.add(kneeRing);
  }
  footLatheGeo.dispose();
  kneeRingGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.54, 0.010 * S],
    [L.rBelly * 0.88, L.bowlH * 0.22],
    [L.rBelly * 1.00, L.bowlH * 0.48],
    [L.rBelly * 0.92, L.bowlH * 0.74],
    [L.rRim * 1.03, L.bowlH * 0.90],
    [L.rRim * 1.06, L.bowlH * 0.97],
    [L.rRim * 0.97, L.bowlH],
    [L.rRim * 0.86, L.bowlH * 0.96],
    [L.rRim * 0.82, L.bowlH * 0.60],
    [L.rRim * 0.66, L.bowlH * 0.36],
    [0, L.bowlH * 0.34]
  ], 28);
  const bowlMesh = markNamedPart(makeMesh('censer_bowl', bowlGeo, matBody));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rBelly * 0.99, 0.012 * S, 10, 32);
  const waistBand = markNamedPart(makeMesh('censer_waist_band', waistBandGeo, matTrim));
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.set(0, L.bowlBotY + L.bowlH * 0.48, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let ri = 0; ri < 8; ri++) {
    const a = (ri * Math.PI) / 4 + Math.PI / 8;
    const rv = makeMesh(`censer_rivet_${ri + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(a) * (L.rBelly * 1.005), L.bowlBotY + L.bowlH * 0.48, Math.cos(a) * (L.rBelly * 1.005));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const plaqueR = 0.052 * S;
  const plaquePts = [];
  for (let pi = 0; pi < 8; pi++) {
    const a = (pi * Math.PI) / 4 + Math.PI / 8;
    plaquePts.push([Math.cos(a) * plaqueR, Math.sin(a) * plaqueR]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const frontPlaque = markNamedPart(makeMesh('censer_front_medallion', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.bowlBotY + L.bowlH * 0.48, L.rBelly * 0.99);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_censer_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3D2C1C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16, w * 0.11, h * 0.055, a, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('censer_medallion_seal', frontPlaque, matSealDecal, [plaqueR * 1.56, plaqueR * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingePlate = makeMesh('censer_rear_hinge_plate', hingePlateGeo, matTrim);
  hingePlate.position.set(0, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingePlate);
  hingePlateGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.076 * S, 8);
  const hingePin = makeMesh('censer_rear_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const handleRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 16);
  const handleBeadGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hPts = [
      [sx * (L.rBelly * 0.88), L.bowlBotY + L.bowlH * 0.42, 0],
      [sx * (L.rBelly * 1.24), L.bowlBotY + L.bowlH * 0.56, 0],
      [sx * (L.rBelly * 1.28), L.bowlBotY + L.bowlH * 0.86, 0],
      [sx * (L.rBelly * 1.06), L.bowlBotY + L.bowlH * 1.04, 0],
      [sx * (L.rRim * 0.92), L.bowlBotY + L.bowlH * 0.86, 0]
    ];
    const hGeo = makeTaperedTube(hPts, [0.014 * S, 0.018 * S, 0.017 * S, 0.015 * S, 0.013 * S], 18, 10, { capEnds: true });
    const hMesh = markNamedPart(makeMesh(`censer_handle_${tag}`, hGeo, matTrim));
    animGroup.add(hMesh);
    hGeo.dispose();

    const hRing = makeMesh(`censer_handle_ring_${tag}`, handleRingGeo, matTrim);
    hRing.rotation.y = Math.PI / 2;
    hRing.position.set(sx * (L.rBelly * 1.26), L.bowlBotY + L.bowlH * 0.38, 0);
    animGroup.add(hRing);

    const hBead = makeMesh(`censer_handle_finial_${tag}`, handleBeadGeo, matBody);
    hBead.position.set(sx * (L.rBelly * 1.16), L.bowlBotY + L.bowlH * 1.02, 0);
    animGroup.add(hBead);
  }
  handleRingGeo.dispose();
  handleBeadGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rRim * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 19
  });
  const ashMesh = markNamedPart(makeMesh('censer_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.bowlBotY + L.bowlH * 0.56, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
  const emberOffsets = [
    [0.0, 0.008, 0.0],
    [-0.044, 0.002, 0.028],
    [0.046, 0.003, 0.022],
    [-0.026, 0.001, -0.042],
    [0.032, 0.002, -0.036]
  ];
  for (const [ei, [ex, ey, ez]] of emberOffsets.entries()) {
    const emb = makeMesh(`censer_ember_${ei + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * S, L.ashTopY + ey * S, ez * S);
    emb.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
    emb.scale.set(1.15, 0.65, 0.95);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  if (hasIncenseSticks) {
    const coilPts = [];
    const coilTurns = 2.4;
    const coilSegs = 28;
    for (let ci = 0; ci <= coilSegs; ci++) {
      const t = ci / coilSegs;
      const a = t * coilTurns * Math.PI * 2;
      const rC = (0.018 + t * 0.072) * S;
      coilPts.push([Math.cos(a) * rC, L.ashTopY + (0.018 + (1 - t) * 0.032) * S, Math.sin(a) * rC]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0065 * S, 28, 6, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('censer_incense_coil', coilGeo, matIncense));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const coneGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.002 * S],
      [0.011 * S, 0.026 * S],
      [0.004 * S, 0.048 * S],
      [0, 0.052 * S]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const coneCoords = [
      [-0.058 * S, 0.046 * S, -0.08],
      [0.062 * S, 0.040 * S, 0.07],
      [0.004 * S, -0.066 * S, 0.05]
    ];
    for (const [ki, [kx, kz, tilt]] of coneCoords.entries()) {
      const cone = makeMesh(`censer_incense_cone_${ki + 1}`, coneGeo, matIncense);
      cone.position.set(kx, L.ashTopY - 0.006 * S, kz);
      cone.rotation.set(tilt * 0.6, ki * 1.1, tilt);
      animGroup.add(cone);

      const tip = makeMesh(`censer_incense_tip_${ki + 1}`, tipGeo, matEmber, false);
      tip.position.set(kx - Math.sin(tilt) * 0.046 * S, L.ashTopY + 0.044 * S, kz);
      animGroup.add(tip);
    }
    coneGeo.dispose();
    tipGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidRimGeo = makeLatheProfile([
    [L.rRim * 0.84, 0],
    [L.rRim * 1.00, 0],
    [L.rRim * 1.02, 0.022 * S],
    [L.rRim * 0.90, 0.036 * S],
    [L.rRim * 0.80, 0.028 * S],
    [L.rRim * 0.84, 0]
  ], 28);
  const lidRim = markNamedPart(makeMesh('censer_lid_rim', lidRimGeo, matTrim));
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0], [0.028 * S, 0], [0.018 * S, 0.036 * S], [-0.018 * S, 0.036 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const thumbTab = markNamedPart(makeMesh('censer_lid_tab', tabGeo, matTrim));
  thumbTab.position.set(0, 0.004 * S, lidCenterZ + L.rRim * 1.02);
  thumbTab.rotation.x = 0.28;
  lidOffset.add(thumbTab);
  tabGeo.dispose();

  const rCrown = L.rRim * 0.34;
  for (let rib = 0; rib < 6; rib++) {
    const a = (rib * Math.PI) / 3;
    const ux = Math.sin(a);
    const uz = Math.cos(a);
    const ribPts = [
      [ux * L.rRim * 0.91, 0.018 * S, lidCenterZ + uz * L.rRim * 0.91],
      [ux * L.rRim * 0.78, L.domeH * 0.56, lidCenterZ + uz * L.rRim * 0.78],
      [ux * L.rRim * 0.52, L.domeH * 0.90, lidCenterZ + uz * L.rRim * 0.52],
      [ux * rCrown * 0.85, L.domeH, lidCenterZ + uz * rCrown * 0.85]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 8, { capEnds: true });
    const ribMesh = makeMesh(`censer_dome_rib_${rib + 1}`, ribGeo, matBody);
    lidOffset.add(ribMesh);
    ribGeo.dispose();
  }

  const midLatticeGeo = new THREE.TorusGeometry(L.rRim * 0.73, 0.010 * S, 8, 28);
  const midLattice = makeMesh('censer_dome_mid_ring', midLatticeGeo, matTrim);
  midLattice.rotation.x = Math.PI / 2;
  midLattice.position.set(0, L.domeH * 0.58, lidCenterZ);
  lidOffset.add(midLattice);
  midLatticeGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, L.domeH - 0.014 * S],
    [rCrown * 1.06, L.domeH - 0.008 * S],
    [rCrown * 1.12, L.domeH + 0.008 * S],
    [rCrown * 0.76, L.domeH + 0.022 * S],
    [rCrown * 0.38, L.domeH + 0.032 * S],
    [rCrown * 0.64, L.domeH + 0.052 * S],
    [rCrown * 0.34, L.domeH + L.finialH - 0.008 * S],
    [0, L.domeH + L.finialH]
  ], 18);
  const finialMesh = markNamedPart(makeMesh('censer_lid_finial', crownCapGeo, matTrim));
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  crownCapGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.010 * S, 0.034 * S], [0, 0.044 * S], [-0.010 * S, 0.034 * S]],
    0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let lp = 0; lp < 4; lp++) {
    const a = (lp * Math.PI) / 2 + Math.PI / 4;
    const pet = makeMesh(`censer_lotus_petal_${lp + 1}`, petalGeo, matBody);
    pet.position.set(Math.sin(a) * rCrown * 0.92, L.domeH + 0.004 * S, lidCenterZ + Math.cos(a) * rCrown * 0.92);
    pet.rotation.y = a;
    pet.rotation.x = 0.36;
    lidOffset.add(pet);
  }
  petalGeo.dispose();

  if (hasIncenseSticks) {
    const smokeStartY = L.lidHingeY + (openAmount > 0.15 ? 0.04 * S : L.domeH * 0.85);
    const wisp1Pts = [
      [0.012 * S, smokeStartY, 0.008 * S],
      [-0.028 * S, smokeStartY + 0.075 * S, 0.022 * S],
      [0.032 * S, smokeStartY + 0.155 * S, -0.018 * S],
      [-0.018 * S, smokeStartY + 0.235 * S, 0.014 * S],
      [0.014 * S, smokeStartY + 0.305 * S, -0.008 * S]
    ];
    const wisp1Geo = makeTaperedTube(wisp1Pts, [0.008 * S, 0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S], 20, 8, {
      profile: 'ribbon', aspect: 0.45, capEnds: true
    });
    const wisp1 = markNamedPart(makeMesh('censer_smoke_wisp_1', wisp1Geo, matSmoke, false));
    wisp1.userData.allowFloat = true;
    animGroup.add(wisp1);
    wisp1Geo.dispose();

    const wisp2Pts = [
      [-0.018 * S, smokeStartY + 0.02 * S, -0.014 * S],
      [0.026 * S, smokeStartY + 0.095 * S, -0.026 * S],
      [-0.022 * S, smokeStartY + 0.170 * S, 0.020 * S],
      [0.012 * S, smokeStartY + 0.235 * S, -0.010 * S]
    ];
    const wisp2Geo = makeTaperedTube(wisp2Pts, [0.006 * S, 0.014 * S, 0.015 * S, 0.003 * S], 16, 8, {
      profile: 'ribbon', aspect: 0.45, capEnds: true
    });
    const wisp2 = makeMesh('censer_smoke_wisp_2', wisp2Geo, matSmoke, false);
    wisp2.userData.allowFloat = true;
    animGroup.add(wisp2);
    wisp2Geo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.ashTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidFinialTopY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_incense_burner',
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