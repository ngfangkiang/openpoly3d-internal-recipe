// Asset: pirate_rum_cask | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Grounded horizontal cask with articulated brass spigot lever

export const meta = {
  id: 'pirate_rum_cask',
  name: 'Pirate Rum Cask',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'beverage_dispenser', 'customizable_colorway'],
  sceneTags: ['pirate', 'tavern', 'rum', 'cask', 'barrel', 'prop', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cask belly for stacking lanterns, bottles, or compasses',
    slot_1: 'Front drip tray beneath the brass spigot for placing tankards or mugs',
    interior_socket: 'Center of cask volume for liquid VFX or hidden contraband pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'blackbeard_char', 'royal_rum']
    },
    caskLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasCradleAndMug: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Rum Cask',
      values: { colorway: 'aged_oak', caskLength: 0.88, hoopCount: 4, hasCradleAndMug: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ship Keg',
      values: { colorway: 'blackbeard_char', caskLength: 0.68, hoopCount: 2, hasCradleAndMug: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Captain Reserve Tun',
      values: { colorway: 'royal_rum', caskLength: 1.12, hoopCount: 6, hasCradleAndMug: true, openAmount: 0.8, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Tavern Night Tap',
      values: { colorway: 'blackbeard_char', caskLength: 0.92, hoopCount: 4, hasCradleAndMug: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unmounted Cargo Cask',
      values: { colorway: 'royal_rum', caskLength: 1.04, hoopCount: 6, hasCradleAndMug: false, openAmount: 0.3, nightMode: false, scale: 0.96 }
    }
  },
  relatedAssets: [
    'wooden_tavern_tankard',
    'pirate_lantern_post',
    'stacked_cargo_crates',
    'smuggler_rum_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, sat, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'blackbeard_char', 'royal_rum'], 'aged_oak');
  const caskLength = clamp(options.caskLength, 0.68, 1.12, 0.88);
  const rawHoops = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoops <= 2 ? 2 : (rawHoops >= 6 ? 6 : 4);
  const hasCradleAndMug = options.hasCradleAndMug !== undefined ? Boolean(options.hasCradleAndMug) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, caskLength, hoopCount, hasCradleAndMug, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aged_oak:        { wood: '#8D5B34', woodDark: '#5C381E', iron: '#3B424D', brass: '#D8A54B', wax: '#B8323A', rum: '#FF9E2C', rope: '#C9AE7E', cork: '#B88A56' },
    blackbeard_char: { wood: '#4D3628', woodDark: '#2F2018', iron: '#2A3038', brass: '#C99642', wax: '#9E2B4E', rum: '#FF7B24', rope: '#A68E68', cork: '#9E7448' },
    royal_rum:       { wood: '#7A4326', woodDark: '#4D2816', iron: '#434C59', brass: '#E8BC52', wax: '#C93B4B', rum: '#FFB636', rope: '#D6BE90', cork: '#C49660' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;

  const S = scaleVal;
  const halfLen = caskLength * 0.5 * S;
  const rBelly = 0.33 * S;
  const rEnd = 0.255 * S;
  const rHeadFlat = 0.226 * S;
  const chimeDepth = 0.032 * S;
  const skidH = 0.052 * S;
  const cradleLift = hasCradleAndMug ? 0.215 * S : 0.030 * S;
  const caskCenterY = rBelly + cradleLift;
  const zFrontFace = halfLen - chimeDepth;
  const zRearFace = -halfLen + chimeDepth;
  const spigotY = caskCenterY - rHeadFlat * 0.48;
  const zSpigotValve = zFrontFace + 0.095 * S;
  const zSpigotNozzle = zFrontFace + 0.155 * S;
  const trayW = 0.28 * S;
  const trayH = 0.032 * S;
  const trayD = 0.20 * S;
  const hoopThick = 0.011 * S;
  const hoopW = 0.044 * S;

  const L = strictLayout({
    S, halfLen, rBelly, rEnd, rHeadFlat, chimeDepth, skidH, cradleLift,
    caskCenterY, zFrontFace, zRearFace, spigotY, zSpigotValve, zSpigotNozzle,
    trayW, trayH, trayD, hoopThick, hoopW, hoopCount, hasCradleAndMug
  });

  const evalCaskR = (z) => {
    const t = sat((z + L.halfLen) / (2 * L.halfLen));
    return L.rEnd + (L.rBelly - L.rEnd) * Math.pow(Math.sin(t * Math.PI), 0.82);
  };

  const matWood = makeMat('mat_cask_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cask_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cask_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cask_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_cask_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });
  const matRope = makeMat('mat_cask_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_cask_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_cask_glass', 'glass_clear', {
    color: '#D8EFEA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matFoam = makeMat('mat_cask_foam', 'organic_skin', {
    color: '#FFF4DC', roughness: 0.58, metalness: 0.0
  });
  const matRum = makeMat('mat_cask_rum', 'emissive_core', {
    color: pal.rum, roughness: 0.14, metalness: 0.08,
    emissive: pal.rum, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.rum, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.rum, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    if (matByName.mat_cask_wood) matByName.mat_cask_wood.color.set(p.wood);
    if (matByName.mat_cask_wood_dark) matByName.mat_cask_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cask_iron) matByName.mat_cask_iron.color.set(p.iron);
    if (matByName.mat_cask_brass) matByName.mat_cask_brass.color.set(p.brass);
    if (matByName.mat_cask_wax) matByName.mat_cask_wax.color.set(p.wax);
    if (matByName.mat_cask_rope) matByName.mat_cask_rope.color.set(p.rope);
    if (matByName.mat_cask_cork) matByName.mat_cask_cork.color.set(p.cork);
    if (matByName.mat_cask_rum) {
      matByName.mat_cask_rum.color.set(p.rum);
      setDayEmissive(matByName.mat_cask_rum, p.rum, 0.18);
      setNightEmissive(matByName.mat_cask_rum, p.rum, 1.35);
    }
  });

  // 1. Primary Cask Body (watertight lathe revolved around Y, rotated +90° X so +Y -> +Z)
  const caskPairs = [
    [0, -L.halfLen + L.chimeDepth],
    [L.rHeadFlat, -L.halfLen + L.chimeDepth],
    [L.rHeadFlat + 0.008 * S, -L.halfLen + L.chimeDepth * 0.35],
    [L.rHeadFlat + 0.014 * S, -L.halfLen],
    [L.rEnd, -L.halfLen]
  ];
  const bilgeSteps = 12;
  for (let i = 1; i < bilgeSteps; i++) {
    const u = i / bilgeSteps;
    const zVal = -L.halfLen + u * (2 * L.halfLen);
    caskPairs.push([evalCaskR(zVal), zVal]);
  }
  caskPairs.push(
    [L.rEnd, L.halfLen],
    [L.rHeadFlat + 0.014 * S, L.halfLen],
    [L.rHeadFlat + 0.008 * S, L.halfLen - L.chimeDepth * 0.35],
    [L.rHeadFlat, L.halfLen - L.chimeDepth],
    [0, L.halfLen - L.chimeDepth]
  );
  const caskGeo = makeLatheProfile(caskPairs, 28, null, 38);
  const caskMesh = markNamedPart(makeMesh('cask_body', caskGeo, matWood));
  caskMesh.rotation.x = Math.PI * 0.5;
  caskMesh.position.set(0, L.caskCenterY, 0);
  animGroup.add(caskMesh);
  caskGeo.dispose();

  // 2. Iron Hoops & Domed Brass Rivets
  const hoopFracs = L.hoopCount === 2
    ? [-0.76, 0.76]
    : (L.hoopCount === 6 ? [-0.85, -0.52, -0.19, 0.19, 0.52, 0.85] : [-0.82, -0.34, 0.34, 0.82]);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const rivetAngles = [0.35, 1.15, 2.0, 2.8, -2.8, -2.0, -1.15, -0.35];

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const zH = frac * L.halfLen;
    const rA = evalCaskR(zH - L.hoopW * 0.5);
    const rB = evalCaskR(zH + L.hoopW * 0.5);
    const rIn = Math.min(rA, rB) - 0.009 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, -L.hoopW * 0.5],
      [rA + L.hoopThick, -L.hoopW * 0.44],
      [rA + L.hoopThick + 0.003 * S, -L.hoopW * 0.25],
      [rB + L.hoopThick + 0.003 * S, L.hoopW * 0.25],
      [rB + L.hoopThick, L.hoopW * 0.44],
      [rIn, L.hoopW * 0.5],
      [rIn, -L.hoopW * 0.5]
    ], 28, null, 34));
    const hoopMesh = markNamedPart(makeMesh(`cask_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.caskCenterY, zH);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMid = (rA + rB) * 0.5 + L.hoopThick + 0.004 * S;
    for (const [rIdx, ang] of rivetAngles.entries()) {
      if (hIdx % 2 === 1 && rIdx % 2 === 1) continue;
      const rv = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * rMid, L.caskCenterY + Math.sin(ang) * rMid, zH);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 3. Side Forged Lifting Rings (left & right belly)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`side_lug_${tag}`, lugGeo, matIron);
    lug.position.set(sx * (L.rBelly + 0.004 * S), L.caskCenterY + 0.01 * S, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`side_ring_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.rBelly + 0.026 * S), L.caskCenterY - 0.026 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Front Head Distillery Medallion Plaque & Decal (+Z)
  const rPlaque = L.rHeadFlat * 0.54;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [rPlaque, -0.008 * S],
    [rPlaque, 0.005 * S],
    [rPlaque * 0.94, 0.010 * S],
    [0, 0.010 * S]
  ], 22, null, 35));
  const frontPlaque = markNamedPart(makeMesh('front_brand_plaque', plaqueGeo, matWoodDark));
  frontPlaque.rotation.x = Math.PI * 0.5;
  frontPlaque.position.set(0, L.caskCenterY + L.rHeadFlat * 0.28, L.zFrontFace + 0.002 * S);
  animGroup.add(frontPlaque);

  const matRumCrest = makeCanvasDecal('mat_rum_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized anchor icon
    ctx2d.strokeStyle = '#F5D076';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx, cy + 36);
    ctx2d.moveTo(cx - 26, cy - 20);
    ctx2d.lineTo(cx + 26, cy - 20);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 12, 34, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx2d.stroke();
    // Crisp banner text with explicit maxWidth
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OLD RUM', cx, cy + 66, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillText('XXX', cx, cy - 66, w * 0.45);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.10, clipCircle: true });

  mountSurfaceDecal('front_rum_emblem', frontPlaque, matRumCrest, [rPlaque * 1.72, rPlaque * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Head Cross-Batten & Wax Inspection Seal (-Z for back_34 polish)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeadFlat * 1.62, 0.064 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const rearBatten = markNamedPart(makeMesh('rear_head_batten', battenGeo, matWoodDark));
  rearBatten.position.set(0, L.caskCenterY - L.rHeadFlat * 0.22, L.zRearFace - 0.006 * S);
  animGroup.add(rearBatten);
  battenGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    const rb = makeMesh(`rear_bolt_${sx > 0 ? 'l' : 'r'}`, rearBoltGeo, matIron);
    rb.rotation.x = Math.PI * 0.5;
    rb.position.set(sx * L.rHeadFlat * 0.60, L.caskCenterY - L.rHeadFlat * 0.22, L.zRearFace - 0.020 * S);
    animGroup.add(rb);
  }
  rearBoltGeo.dispose();

  const rearSeal = markNamedPart(makeMesh('rear_seal_plaque', plaqueGeo, matWax));
  rearSeal.rotation.x = -Math.PI * 0.5;
  rearSeal.scale.set(0.68, 1.0, 0.68);
  rearSeal.position.set(0, L.caskCenterY + L.rHeadFlat * 0.30, L.zRearFace - 0.002 * S);
  animGroup.add(rearSeal);
  plaqueGeo.dispose();

  const matRearStamp = makeCanvasDecal('mat_rear_stamp_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#8F232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C166';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE8B0';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1715', cx, cy, w * 0.62);
  }, { width: 128, height: 128, roughness: 0.44, metalness: 0.08, clipCircle: true });

  mountSurfaceDecal('rear_wax_stamp', rearSeal, matRearStamp, [rPlaque * 1.12, rPlaque * 1.12], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Bung Plug & Wax Seal Collar (+Y)
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S],
    [0.056 * S, -0.015 * S],
    [0.058 * S, 0.008 * S],
    [0.044 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18, null, 34));
  const bungCollar = makeMesh('top_bung_collar', bungCollarGeo, matBrass);
  bungCollar.position.set(0, L.caskCenterY + L.rBelly - 0.004 * S, 0.02 * S);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.036 * S, -0.012 * S],
    [0.042 * S, 0.034 * S],
    [0.032 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 16, null, 30);
  const bungPlug = markNamedPart(makeMesh('top_bung_plug', bungPlugGeo, matCork));
  bungPlug.position.set(0, L.caskCenterY + L.rBelly + 0.004 * S, 0.02 * S);
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  const waxBlobGeo = makeSmoothBlob(0.054 * S, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.12, seed: 19
  });
  const bungWax = makeMesh('top_bung_wax', waxBlobGeo, matWax);
  bungWax.position.set(0.004 * S, L.caskCenterY + L.rBelly + 0.008 * S, 0.024 * S);
  animGroup.add(bungWax);
  waxBlobGeo.dispose();

  // 7. Brass Spigot Assembly & Articulated Tap Lever (hinge_mechanism: lever_pivot)
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [0.058 * S, -0.024 * S],
    [0.062 * S, 0.006 * S],
    [0.048 * S, 0.018 * S],
    [0.032 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 18, null, 34));
  const spigotFlange = markNamedPart(makeMesh('spigot_flange', flangeGeo, matBrass));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(0, L.spigotY, L.zFrontFace + 0.004 * S);
  animGroup.add(spigotFlange);
  flangeGeo.dispose();

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.026 * S, 0.065 * S],
    [0.031 * S, 0.095 * S],
    [0.022 * S, 0.125 * S],
    [0, 0.125 * S]
  ], 16, null, 34));
  const spigotBarrel = markNamedPart(makeMesh('spigot_barrel', barrelGeo, matBrass));
  spigotBarrel.rotation.x = Math.PI * 0.5;
  spigotBarrel.position.set(0, L.spigotY, L.zFrontFace + 0.012 * S);
  animGroup.add(spigotBarrel);
  barrelGeo.dispose();

  const nozzleGeo = makeTaperedTube([
    [0, L.spigotY, L.zFrontFace + 0.105 * S],
    [0, L.spigotY - 0.008 * S, L.zSpigotNozzle - 0.012 * S],
    [0, L.spigotY - 0.038 * S, L.zSpigotNozzle],
    [0, L.spigotY - 0.066 * S, L.zSpigotNozzle + 0.004 * S]
  ], [0.022 * S, 0.019 * S, 0.016 * S, 0.013 * S], 12, 12, { capEnds: true });
  const spigotNozzle = markNamedPart(makeMesh('spigot_nozzle', nozzleGeo, matBrass));
  animGroup.add(spigotNozzle);
  nozzleGeo.dispose();

  const valveCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.022 * S, -0.014 * S],
    [0.024 * S, 0.026 * S],
    [0.016 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14, null, 32));
  const valveCollar = makeMesh('spigot_valve_collar', valveCollarGeo, matIron);
  valveCollar.position.set(0, L.spigotY + 0.014 * S, L.zSpigotValve);
  animGroup.add(valveCollar);
  valveCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.044 * S, L.zSpigotValve], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -openAmount * Math.PI * 0.5, 0] });

  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.011 * S, -0.016 * S],
    [0.013 * S, 0.028 * S],
    [0.018 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12, null, 30));
  const leverStem = makeMesh('spigot_lever_stem', stemGeo, matBrass);
  leverOffset.add(leverStem);
  stemGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const leverBar = markNamedPart(makeMesh('spigot_lever_bar', handleBarGeo, matBrass));
  leverBar.position.set(0, 0.028 * S, 0);
  leverOffset.add(leverBar);
  handleBarGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`lever_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
    fin.position.set(sx * 0.062 * S, 0.028 * S, 0);
    leverOffset.add(fin);
  }
  finialGeo.dispose();

  const valveGem = makeMesh('spigot_valve_gem', new THREE.OctahedronGeometry(0.015 * S, 0), matRum, false);
  valveGem.position.set(0, 0.046 * S, 0);
  leverOffset.add(valveGem);

  // Pouring amber rum stream when spigot lever is open
  if (openAmount > 0.15) {
    const pourBottomY = L.hasCradleAndMug ? (L.skidH + L.trayH + 0.125 * S) : (0.012 * S);
    const streamR = (0.006 + openAmount * 0.005) * S;
    const streamGeo = makeTaperedTube([
      [0, L.spigotY - 0.060 * S, L.zSpigotNozzle + 0.004 * S],
      [0, (L.spigotY - 0.060 * S + pourBottomY) * 0.5, L.zSpigotNozzle + 0.008 * S],
      [0, pourBottomY, L.zSpigotNozzle + 0.010 * S]
    ], [streamR, streamR * 0.85, streamR * 1.15], 10, 10, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('rum_pour_stream', streamGeo, matRum, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  // 8. Timber Cradle Stand, Drip Tray, Tankard Mug & Top Rum Bottle (or Low Floor Chocks)
  if (L.hasCradleAndMug) {
    const cradleGroup = makeGroup('cradle_assembly');
    animGroup.add(cradleGroup);

    const skidLen = L.halfLen * 1.72 + 0.24 * S;
    const skidZCenter = 0.09 * S;
    const skidX = L.rBelly * 0.78;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.skidH, skidLen, 0.012 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const skid = markNamedPart(makeMesh(`cradle_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
      skid.position.set(sx * skidX, L.skidH * 0.5, skidZCenter);
      cradleGroup.add(skid);
    }
    skidGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidX * 2 + 0.05 * S, 0.056 * S, 0.068 * S, 0.010 * S, 1, 2.8));
    for (const [bIdx, bz] of [[1, -L.halfLen * 0.54], [2, L.halfLen * 0.54]]) {
      const beam = makeMesh(`cradle_tie_${bIdx}`, tieBeamGeo, matWoodDark);
      beam.position.set(0, L.skidH + 0.022 * S, bz);
      cradleGroup.add(beam);
    }
    tieBeamGeo.dispose();

    // Sculpted concave cradle saddles cradling the barrel belly
    const zSaddle = L.halfLen * 0.54;
    const rAtSad = evalCaskR(zSaddle);
    const sadHalfW = skidX + 0.048 * S;
    const sadBotY = L.skidH - 0.008 * S;
    const sadTopY = L.caskCenterY - rAtSad * 0.26;
    const saddlePts = [[-sadHalfW, sadBotY], [sadHalfW, sadBotY], [sadHalfW * 0.94, sadTopY]];
    const arcSteps = 10;
    for (let i = 0; i <= arcSteps; i++) {
      const a = -0.35 + (i / arcSteps) * (-Math.PI + 0.70);
      const px = Math.cos(a) * (rAtSad - 0.010 * S);
      const py = L.caskCenterY + Math.sin(a) * (rAtSad - 0.010 * S);
      saddlePts.push([px, Math.max(sadBotY + 0.06 * S, py)]);
    }
    saddlePts.push([-sadHalfW * 0.94, sadTopY]);

    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.072 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.088 * S, 0.006 * S, 1, 2.8));
    for (const [sIdx, sz] of [[1, -zSaddle], [2, zSaddle]]) {
      const sad = markNamedPart(makeMesh(`cradle_saddle_${sIdx}`, saddleGeo, matWood));
      sad.position.set(0, 0, sz);
      cradleGroup.add(sad);

      for (const sx of [-1, 1]) {
        const brk = makeMesh(`cradle_bracket_${sIdx}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
        brk.position.set(sx * (skidX + 0.036 * S), L.skidH + 0.032 * S, sz);
        cradleGroup.add(brk);
      }
    }
    saddleGeo.dispose();
    bracketGeo.dispose();

    // Front Drip Tray Shelf beneath spigot
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, L.trayH * 0.58, 0.006 * S, { upAxis: '+y' });
    const dripTray = markNamedPart(makeMesh('front_drip_tray', trayGeo, matWoodDark));
    dripTray.position.set(0, L.skidH + L.trayH * 0.5 - 0.004 * S, L.zSpigotNozzle);
    cradleGroup.add(dripTray);
    trayGeo.dispose();

    const trayRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidX * 2 + 0.02 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const trayRail = makeMesh('drip_tray_support', trayRailGeo, matWoodDark);
    trayRail.position.set(0, L.skidH * 0.5, L.zSpigotNozzle);
    cradleGroup.add(trayRail);
    trayRailGeo.dispose();

    // Chunky Wooden & Brass Rum Tankard Mug seated on drip tray
    const mugBaseY = L.skidH + L.trayH * 0.42;
    const mugH = 0.145 * S;
    const rMugBot = 0.056 * S;
    const rMugTop = 0.048 * S;
    const mugGroup = markNamedPart(makeGroup('tavern_rum_mug'));
    mugGroup.position.set(0.004 * S, mugBaseY, L.zSpigotNozzle + 0.006 * S);
    mugGroup.rotation.y = -0.35;
    animGroup.add(mugGroup);

    const mugBodyGeo = makeLatheProfile([
      [0, 0],
      [rMugBot, 0],
      [rMugBot * 1.04, mugH * 0.48],
      [rMugTop, mugH],
      [rMugTop * 0.84, mugH],
      [rMugTop * 0.80, mugH * 0.78],
      [0, mugH * 0.78]
    ], 18, null, 34);
    mugGroup.add(makeMesh('mug_body', mugBodyGeo, matWood));
    mugBodyGeo.dispose();

    const mugBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rMugBot * 0.94, -0.011 * S],
      [rMugBot * 1.07, -0.011 * S],
      [rMugBot * 1.07, 0.011 * S],
      [rMugBot * 0.94, 0.011 * S],
      [rMugBot * 0.94, -0.011 * S]
    ], 18, null, 32));
    for (const [mIdx, my] of [[1, mugH * 0.24], [2, mugH * 0.78]]) {
      const mb = makeMesh(`mug_band_${mIdx}`, mugBandGeo, matBrass);
      mb.position.y = my;
      if (mIdx === 2) mb.scale.set(0.92, 1.0, 0.92);
      mugGroup.add(mb);
    }
    mugBandGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [rMugTop * 0.85, mugH * 0.78, 0],
      [rMugBot + 0.042 * S, mugH * 0.72, 0],
      [rMugBot + 0.046 * S, mugH * 0.36, 0],
      [rMugBot * 0.88, mugH * 0.22, 0]
    ], [0.011 * S, 0.012 * S, 0.012 * S, 0.011 * S], 10, 8, { capEnds: true });
    mugGroup.add(makeMesh('mug_handle', mugHandleGeo, matIron));
    mugHandleGeo.dispose();

    const foamGeo = makeSmoothBlob(rMugTop * 0.82, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 31
    });
    const mugFoam = makeMesh('mug_rum_foam', foamGeo, matFoam);
    mugFoam.position.y = mugH * 0.92;
    mugGroup.add(mugFoam);
    foamGeo.dispose();

    // Corked Spiced-Rum Decanter Bottle on top-rear of cask (asymmetric focal accent)
    const zBot = -L.halfLen * 0.36;
    const botTiltX = -0.08;
    const botTiltZ = -0.07;
    const rAtBot = evalCaskR(zBot);
    const bottleGroup = markNamedPart(makeGroup('spiced_rum_bottle'));
    bottleGroup.position.set(0.032 * S, L.caskCenterY + rAtBot - 0.008 * S, zBot);
    bottleGroup.rotation.set(botTiltX, 0.42, botTiltZ);
    animGroup.add(bottleGroup);

    const botPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [0.068 * S, -0.012 * S],
      [0.064 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 16, null, 30));
    bottleGroup.add(makeMesh('bottle_pad', botPadGeo, matWoodDark));
    botPadGeo.dispose();

    const botGlassGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.056 * S, 0.008 * S],
      [0.066 * S, 0.055 * S],
      [0.058 * S, 0.115 * S],
      [0.024 * S, 0.148 * S],
      [0.022 * S, 0.195 * S],
      [0.028 * S, 0.205 * S],
      [0.018 * S, 0.205 * S],
      [0, 0.195 * S]
    ], 16, null, 34);
    const botGlass = makeMesh('bottle_glass', botGlassGeo, matGlass, false);
    bottleGroup.add(botGlass);
    botGlassGeo.dispose();

    const botLiquidGeo = makeLatheProfile([
      [0, 0.016 * S],
      [0.048 * S, 0.016 * S],
      [0.056 * S, 0.055 * S],
      [0.049 * S, 0.105 * S],
      [0, 0.105 * S]
    ], 14, null, 30);
    bottleGroup.add(makeMesh('bottle_rum_core', botLiquidGeo, matRum, false));
    botLiquidGeo.dispose();

    const botCorkGeo = makeLatheProfile([
      [0, 0.192 * S],
      [0.017 * S, 0.192 * S],
      [0.021 * S, 0.232 * S],
      [0, 0.232 * S]
    ], 12, null, 28);
    bottleGroup.add(makeMesh('bottle_cork', botCorkGeo, matCork));
    botCorkGeo.dispose();

    // Coiled Hemp Rope resting beside the rear-left skid
    const ropePts = [];
    const ropeSteps = 26;
    for (let i = 0; i <= ropeSteps; i++) {
      const t = i / ropeSteps;
      const ang = t * Math.PI * 3.8;
      const rad = (0.045 + t * 0.058) * S;
      ropePts.push([
        -skidX - 0.125 * S + Math.cos(ang) * rad,
        (0.018 + t * 0.016) * S,
        -L.halfLen * 0.34 + Math.sin(ang) * rad
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.016 * S, 24, 8, { capEnds: true });
    const ropeCoil = markNamedPart(makeMesh('hemp_rope_coil', ropeGeo, matRope));
    animGroup.add(ropeCoil);
    ropeGeo.dispose();
  } else {
    // Unmounted Cargo Cask: twin low oak chock rails & angled wedges grounded at y = 0
    const chockX = L.rBelly * 0.56;
    const chockLen = L.halfLen * 1.48;
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, chockLen, 0.010 * S, 1, 2.8));
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.045 * S, 0], [0.045 * S, 0], [0.045 * S, 0.088 * S], [-0.032 * S, 0.036 * S]
    ], 0.056 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rail = markNamedPart(makeMesh(`floor_chock_${tag}`, chockGeo, matWoodDark));
      rail.position.set(sx * chockX, 0.026 * S, 0);
      animGroup.add(rail);

      for (const [wIdx, wz] of [[1, -L.halfLen * 0.46], [2, L.halfLen * 0.46]]) {
        const wd = makeMesh(`chock_wedge_${tag}_${wIdx}`, wedgeGeo, matWood);
        wd.position.set(sx * (chockX + 0.010 * S), 0.012 * S, wz);
        if (sx < 0) wd.rotation.y = Math.PI;
        wd.rotation.z += (rand() - 0.5) * 0.04;
        animGroup.add(wd);
      }
    }
    chockGeo.dispose();
    wedgeGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.caskCenterY + L.rBelly, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasCradleAndMug ? (L.skidH + L.trayH * 0.42) : 0.01 * S, L.zSpigotNozzle], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.caskCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cask_body',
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