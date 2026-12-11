// Asset: brass_wax_seal_stamp | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Vinyl-Chibi brass wax seal stamp with turned handle, finial jewel, and optional wax desk set.

export const meta = {
  id: 'brass_wax_seal_stamp',
  name: 'Brass Wax Seal Stamp',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'desk_evidence_prop', 'customizable_colorway'],
  sceneTags: ['wax_seal', 'stamp', 'brass', 'detective', 'mystery', 'victorian', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the center of the brass wax seal stamp'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'emerald_archive', 'obsidian_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasWaxDeskSet: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Desk Stamp',
      values: { colorway: 'royal_crimson', accentColor: '', handleHeight: 0.30, hasWaxDeskSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Brass Stamp',
      values: { colorway: 'emerald_archive', accentColor: '', handleHeight: 0.24, hasWaxDeskSet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Archivist Seal Set',
      values: { colorway: 'royal_crimson', accentColor: '', handleHeight: 0.38, hasWaxDeskSet: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Midnight Guild Signet',
      values: { colorway: 'obsidian_guild', accentColor: '#00E5FF', handleHeight: 0.32, hasWaxDeskSet: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Solo Obsidian Stamp',
      values: { colorway: 'obsidian_guild', accentColor: '#FF9E2C', handleHeight: 0.34, hasWaxDeskSet: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'sealed_parchment_envelope',
    'antique_fountain_pen_stand',
    'detective_evidence_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeRecessedPanel, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'emerald_archive', 'obsidian_guild'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.24, 0.38, 0.30);
  const hasWaxDeskSet = options.hasWaxDeskSet !== undefined ? Boolean(options.hasWaxDeskSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasWaxDeskSet, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    royal_crimson: {
      wood: '#7A3E26',
      brass: '#D9A74A',
      bronze: '#6B4E2E',
      wax: '#B8293D',
      velvet: '#2C4257',
      parchment: '#F3E5C8',
      gem: '#FF3B6B'
    },
    emerald_archive: {
      wood: '#8C5B32',
      brass: '#E0B454',
      bronze: '#5A4730',
      wax: '#2B7A4B',
      velvet: '#233B34',
      parchment: '#EFE3C6',
      gem: '#3FB950'
    },
    obsidian_guild: {
      wood: '#3E363B',
      brass: '#CCA04E',
      bronze: '#3C424D',
      wax: '#6E2B7A',
      velvet: '#2B2438',
      parchment: '#EAE0CE',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.014 * S;
  const trayW = 0.48 * S;
  const trayD = 0.38 * S;
  const trayH = 0.036 * S;
  const trayBorder = 0.028 * S;
  const recessDepth = 0.018 * S;
  const innerW = trayW - 2 * trayBorder;
  const innerD = trayD - 2 * trayBorder;
  const bedY = footH + (trayH - recessDepth) + 0.005 * S;

  const stampX = hasWaxDeskSet ? -0.075 * S : 0;
  const stampZ = hasWaxDeskSet ? -0.025 * S : 0;
  const stampBaseY = hasWaxDeskSet ? bedY - 0.002 * S : 0;

  const rDie = 0.086 * S;
  const dieH = 0.068 * S;
  const rFerrule = 0.044 * S;
  const ferruleH = 0.044 * S;
  const handleH = handleHeight * S;
  const rHandleBelly = 0.056 * S;
  const rHandleNeck = 0.032 * S;
  const rCrown = 0.040 * S;
  const crownH = 0.024 * S;
  const rGem = 0.026 * S;
  const rCartouche = 0.022 * S;

  const ferruleStartY = dieH;
  const handleStartY = dieH + ferruleH;
  const crownStartY = handleStartY + handleH;
  const finialY = crownStartY + crownH + rGem * 0.75;

  const waxX = 0.095 * S;
  const waxZ = 0.055 * S;
  const rWax = 0.062 * S;
  const cardW = 0.155 * S;
  const cardD = 0.125 * S;
  const cardH = 0.006 * S;

  const stickX = 0.092 * S;
  const stickZ = -0.082 * S;
  const stickLen = 0.165 * S;
  const stickW = 0.024 * S;
  const stickH = 0.020 * S;
  const stickYaw = 0.14;

  const L = strictLayout({
    S, footH, trayW, trayD, trayH, trayBorder, recessDepth, innerW, innerD, bedY,
    stampX, stampZ, stampBaseY, rDie, dieH, rFerrule, ferruleH, handleH,
    rHandleBelly, rHandleNeck, rCrown, crownH, rGem, rCartouche,
    ferruleStartY, handleStartY, crownStartY, finialY,
    waxX, waxZ, rWax, cardW, cardD, cardH,
    stickX, stickZ, stickLen, stickW, stickH, stickYaw
  });

  const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_stamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_stamp_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
  });
  const matWax = makeMat('mat_stamp_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.20, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_desk_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matWick = makeMat('mat_wax_wick', 'cloth_accent', {
    color: '#3A322C', roughness: 0.90, metalness: 0.0
  });
  const matGem = makeMat('mat_finial_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.wood);
    if (matByName.mat_stamp_brass) matByName.mat_stamp_brass.color.set(p.brass);
    if (matByName.mat_stamp_bronze) matByName.mat_stamp_bronze.color.set(p.bronze);
    if (matByName.mat_stamp_wax) matByName.mat_stamp_wax.color.set(p.wax);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_desk_parchment) matByName.mat_desk_parchment.color.set(p.parchment);
    if (matByName.mat_finial_gem) {
      matByName.mat_finial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_finial_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_finial_gem, gHex, 1.35);
    }
  });

  const matCartoucheDecal = makeCanvasDecal('mat_stamp_cartouche_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5E421B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF2C6';
    ctx2d.font = 'bold 116px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M', cx, cy + 6, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.42 });

  const matSealDecal = makeCanvasDecal('mat_wax_seal_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#8F1D2C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E87382';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F4C97A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7D89C';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#6E1320';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.14 });

  // 1. Primary Hero Brass Wax Seal Stamp
  const dieGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDie * 0.94, 0],
    [L.rDie, 0.008 * S],
    [L.rDie, 0.022 * S],
    [L.rDie * 0.90, 0.032 * S],
    [L.rDie * 0.72, 0.044 * S],
    [L.rDie * 0.56, 0.058 * S],
    [L.rFerrule * 0.96, L.dieH],
    [0, L.dieH]
  ], 22));
  const dieMesh = markNamedPart(makeMesh('stamp_brass_die', dieGeo, matBrass));
  dieMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(dieMesh);
  dieGeo.dispose();

  const dieRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDie * 0.88, 0.024 * S],
    [L.rDie * 1.03, 0.026 * S],
    [L.rDie * 1.03, 0.034 * S],
    [L.rDie * 0.88, 0.036 * S]
  ], 20));
  const dieRing = makeMesh('stamp_die_bevel_ring', dieRingGeo, matBronze);
  dieRing.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(dieRing);
  dieRingGeo.dispose();

  const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const hallmarkMesh = makeMesh('stamp_die_hallmark_plate', hallmarkGeo, matBronze);
  hallmarkMesh.position.set(L.stampX, L.stampBaseY + 0.015 * S, L.stampZ - L.rDie * 0.96);
  animGroup.add(hallmarkMesh);
  hallmarkGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleStartY - 0.004 * S],
    [L.rFerrule * 1.12, L.ferruleStartY],
    [L.rFerrule * 1.16, L.ferruleStartY + L.ferruleH * 0.28],
    [L.rFerrule * 0.94, L.ferruleStartY + L.ferruleH * 0.55],
    [L.rFerrule * 1.08, L.ferruleStartY + L.ferruleH * 0.85],
    [L.rFerrule * 0.96, L.handleStartY + 0.006 * S],
    [0, L.handleStartY + 0.006 * S]
  ], 20));
  const ferruleMesh = markNamedPart(makeMesh('stamp_ferrule_collar', ferruleGeo, matBrass));
  ferruleMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerrule * 0.92, L.ferruleStartY + L.ferruleH * 0.42],
    [L.rFerrule * 1.12, L.ferruleStartY + L.ferruleH * 0.46],
    [L.rFerrule * 1.12, L.ferruleStartY + L.ferruleH * 0.64],
    [L.rFerrule * 0.92, L.ferruleStartY + L.ferruleH * 0.68]
  ], 18));
  const knurlMesh = makeMesh('stamp_ferrule_knurl_band', knurlGeo, matBronze);
  knurlMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(knurlMesh);
  knurlGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    const stud = makeMesh(`stamp_ferrule_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      L.stampX + Math.cos(a) * L.rFerrule * 1.10,
      L.stampBaseY + L.ferruleStartY + L.ferruleH * 0.55,
      L.stampZ + Math.sin(a) * L.rFerrule * 1.10
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, L.handleStartY - 0.006 * S],
    [L.rHandleNeck * 1.12, L.handleStartY],
    [L.rHandleNeck * 0.92, L.handleStartY + L.handleH * 0.14],
    [L.rHandleBelly * 0.88, L.handleStartY + L.handleH * 0.34],
    [L.rHandleBelly * 0.78, L.handleStartY + L.handleH * 0.50],
    [L.rHandleBelly * 1.04, L.handleStartY + L.handleH * 0.72],
    [L.rHandleBelly * 0.96, L.handleStartY + L.handleH * 0.88],
    [L.rCrown * 0.88, L.crownStartY + 0.004 * S],
    [0, L.crownStartY + 0.004 * S]
  ], 22);
  const handleMesh = markNamedPart(makeMesh('stamp_handle_body', handleGeo, matWood));
  handleMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandleBelly * 0.74, L.handleStartY + L.handleH * 0.45],
    [L.rHandleBelly * 0.92, L.handleStartY + L.handleH * 0.48],
    [L.rHandleBelly * 0.92, L.handleStartY + L.handleH * 0.54],
    [L.rHandleBelly * 0.74, L.handleStartY + L.handleH * 0.57]
  ], 18));
  const midRing = makeMesh('stamp_handle_mid_ring', midRingGeo, matBrass);
  midRing.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const cartoucheGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rCartouche, L.rCartouche * 1.06, 0.012 * S, 16));
  cartoucheGeo.rotateX(Math.PI * 0.5);
  const cartoucheMesh = markNamedPart(makeMesh('stamp_cartouche_base', cartoucheGeo, matBrass));
  cartoucheMesh.position.set(L.stampX, L.stampBaseY + L.handleStartY + L.handleH * 0.72, L.stampZ + L.rHandleBelly * 0.98);
  animGroup.add(cartoucheMesh);
  cartoucheGeo.dispose();

  mountSurfaceDecal('stamp_cartouche_crest', cartoucheMesh, matCartoucheDecal, [L.rCartouche * 1.65, L.rCartouche * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });

  // Back-3/4 detail: sculpted brass lug & lanyard ring on rear upper handle
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const rearLug = makeMesh('stamp_rear_lug', lugGeo, matBrass);
  rearLug.position.set(L.stampX, L.stampBaseY + L.handleStartY + L.handleH * 0.78, L.stampZ - L.rHandleBelly * 0.96);
  animGroup.add(rearLug);
  lugGeo.dispose();

  const lanyardGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);
  const lanyardRing = markNamedPart(makeMesh('stamp_lanyard_ring', lanyardGeo, matBronze));
  lanyardRing.rotation.y = Math.PI * 0.5;
  lanyardRing.position.set(L.stampX, L.stampBaseY + L.handleStartY + L.handleH * 0.74, L.stampZ - L.rHandleBelly * 1.08 - 0.012 * S);
  animGroup.add(lanyardRing);
  lanyardGeo.dispose();

  // Top Crown & Finial Gem (core_pivot)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownStartY - 0.004 * S],
    [L.rCrown * 1.04, L.crownStartY],
    [L.rCrown * 1.12, L.crownStartY + L.crownH * 0.45],
    [L.rCrown * 0.86, L.crownStartY + L.crownH],
    [0, L.crownStartY + L.crownH]
  ], 18));
  const crownMesh = markNamedPart(makeMesh('stamp_crown_cap', crownGeo, matBrass));
  crownMesh.position.set(L.stampX, L.stampBaseY, L.stampZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.026 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const prong = makeMesh(`stamp_prong_${i + 1}`, prongGeo, matBrass);
    prong.position.set(
      L.stampX + Math.cos(a) * L.rGem * 0.84,
      L.stampBaseY + L.crownStartY + L.crownH + 0.010 * S,
      L.stampZ + Math.sin(a) * L.rGem * 0.84
    );
    prong.rotation.set(Math.sin(a) * 0.22, -a, -Math.cos(a) * 0.22);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.stampX, L.stampBaseY + L.finialY, L.stampZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('stamp_finial_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.0, 1.15, 1.0);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // 2. Optional Desk Presentation Tray, Freshly Stamped Wax Seal & Sealing Wax Stick
  if (hasWaxDeskSet) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.recessDepth, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('desk_tray_body', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const velvetGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.006 * S, L.innerD - 0.006 * S, 0.002 * S, 1, 2.5);
    const velvetMesh = markNamedPart(makeMesh('desk_tray_velvet', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.bedY - 0.003 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.006 * S, 1, 2.8));
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`desk_tray_foot_${tag}`, trayFootGeo, matBronze);
        foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.038 * S));
        animGroup.add(foot);

        const corner = makeMesh(`desk_tray_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(corner);
      }

      const handleGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 12, Math.PI);
      const sideHandle = makeMesh(`desk_tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
      sideHandle.rotation.set(0, Math.PI * 0.5, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
      sideHandle.position.set(sx * (L.trayW * 0.5 + 0.003 * S), L.footH + L.trayH * 0.54, 0);
      animGroup.add(sideHandle);
      handleGeo.dispose();
    }
    trayFootGeo.dispose();
    cornerGeo.dispose();

    // Parchment letter card & ribbon band beneath the freshly pressed wax seal
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.0025 * S, 1, 2.4);
    const cardMesh = markNamedPart(makeMesh('parchment_card', cardGeo, matParchment));
    cardMesh.position.set(L.waxX, L.bedY + L.cardH * 0.5 - 0.001 * S, L.waxZ);
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const ribbonGeo = makeRoundedBox(L.cardW + 0.004 * S, 0.003 * S, 0.024 * S, 0.001 * S, 1, 2.4);
    const ribbonMesh = makeMesh('parchment_ribbon_band', ribbonGeo, matVelvet);
    ribbonMesh.position.set(L.waxX, L.bedY + L.cardH + 0.0008 * S, L.waxZ);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    // Freshly stamped organic crimson wax seal puddle + pressed flat inner disc + crest decal
    const waxBaseY = L.bedY + L.cardH + 0.001 * S;
    const puddleGeo = makeSmoothBlob(L.rWax, {
      wSeg: 16, hSeg: 10, amp: 0.075, freq: 4.2, scaleX: 1.04, scaleY: 0.22, scaleZ: 0.98, seed: 19
    });
    const puddleMesh = markNamedPart(makeMesh('wax_seal_puddle', puddleGeo, matWax));
    puddleMesh.position.set(L.waxX, waxBaseY + 0.008 * S, L.waxZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const innerDiscGeo = new THREE.CylinderGeometry(L.rWax * 0.82, L.rWax * 0.86, 0.012 * S, 20);
    const innerDiscMesh = markNamedPart(makeMesh('wax_seal_inner_disc', innerDiscGeo, matWax));
    innerDiscMesh.position.set(L.waxX, waxBaseY + 0.011 * S, L.waxZ);
    animGroup.add(innerDiscMesh);
    innerDiscGeo.dispose();

    mountSurfaceDecal('wax_seal_emblem', innerDiscMesh, matSealDecal, [L.rWax * 1.48, L.rWax * 1.48], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0032 * S,
      parent: animGroup
    });

    // Sealing wax stick with gold belly band & burnt wick tip (strictly inside tray walls)
    const stickCenterY = L.bedY + L.stickH * 0.5 - 0.001 * S;
    const stickBodyGeo = makeRoundedBox(L.stickLen, L.stickH, L.stickW, 0.0045 * S, 1, 2.5);
    const stickBody = markNamedPart(makeMesh('wax_stick_body', stickBodyGeo, matWax));
    stickBody.position.set(L.stickX, stickCenterY, L.stickZ);
    stickBody.rotation.y = L.stickYaw;
    animGroup.add(stickBody);
    stickBodyGeo.dispose();

    const stickBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.stickH + 0.003 * S, L.stickW + 0.003 * S, 0.002 * S, 1, 2.5));
    const stickBand = makeMesh('wax_stick_band', stickBandGeo, matBrass);
    stickBand.position.set(L.stickX - Math.cos(L.stickYaw) * 0.018 * S, stickCenterY, L.stickZ + Math.sin(L.stickYaw) * 0.018 * S);
    stickBand.rotation.y = L.stickYaw;
    animGroup.add(stickBand);
    stickBandGeo.dispose();

    const tipDist = L.stickLen * 0.5;
    const tipX = L.stickX + Math.cos(L.stickYaw) * tipDist;
    const tipZ = L.stickZ - Math.sin(L.stickYaw) * tipDist;
    const wickGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0028 * S, 0.016 * S, 6);
    wickGeo.rotateZ(-Math.PI * 0.5);
    const wickMesh = makeMesh('wax_stick_wick', wickGeo, matWick);
    wickMesh.position.set(tipX + Math.cos(L.stickYaw) * 0.006 * S, stickCenterY, tipZ - Math.sin(L.stickYaw) * 0.006 * S);
    wickMesh.rotation.y = L.stickYaw;
    animGroup.add(wickMesh);
    wickGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.stampX, L.stampBaseY + L.handleStartY + L.handleH * 0.35, L.stampZ], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_wax_seal_stamp',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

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