// Asset: stylized_soap_dish | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted ceramic bathroom soap dish with removable-look slatted teak drainage rack, brass hardware, and artisan soap bar.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
  id: 'stylized_soap_dish',
  name: 'Stylized Artisan Soap Dish',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.14,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'bathroom_prop', 'customizable_colorway'],
  sceneTags: ['interior', 'bathroom', 'soap', 'dish', 'ceramic', 'spa', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the wooden drainage slats for placing soap bars or small bath sponges',
    interior_socket: 'Inner ceramic drip basin floor beneath the slatted rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_cream',
      options: ['ceramic_cream', 'terracotta_spa', 'slate_zen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.15,
      max: 0.24,
      step: 0.015
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSoapBar: {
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
      min: 0.8,
      max: 1.4,
      step: 0.1
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Cream Spa Dish',
      values: { colorway: 'ceramic_cream', accentColor: '', dishWidth: 0.18, slatCount: 5, hasSoapBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Slate Dish',
      values: { colorway: 'slate_zen', accentColor: '', dishWidth: 0.15, slatCount: 3, hasSoapBar: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Terracotta Bath Tray',
      values: { colorway: 'terracotta_spa', accentColor: '', dishWidth: 0.24, slatCount: 7, hasSoapBar: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Evening Zen Spa Dish',
      values: { colorway: 'slate_zen', accentColor: '#FF9E2C', dishWidth: 0.195, slatCount: 5, hasSoapBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Slatted Terracotta Rack',
      values: { colorway: 'terracotta_spa', accentColor: '#3FB950', dishWidth: 0.21, slatCount: 6, hasSoapBar: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'folded_bath_towels',
    'wooden_bath_caddy',
    'reed_aroma_diffuser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    mountOnBounds, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_cream', 'terracotta_spa', 'slate_zen'], 'ceramic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishWidth = clamp(options.dishWidth, 0.15, 0.24, 0.18);
  const slatCount = clampInt(options.slatCount, 3, 7, 5);
  const hasSoapBar = options.hasSoapBar !== undefined ? Boolean(options.hasSoapBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishWidth, slatCount, hasSoapBar, nightMode, scale: scaleVal
  });

  const PALETTES = {
    ceramic_cream:  { ceramic: '#F2ECE1', wood: '#B48352', rubber: '#4E545C', metal: '#D4A24C', soap: '#F4C6A8', stripe: '#FFF6E5', bubble: '#CFEFFF', glow: '#FF9E2C' },
    terracotta_spa: { ceramic: '#C8785A', wood: '#8B5A32', rubber: '#3E3632', metal: '#E0B25A', soap: '#E8DFC8', stripe: '#94B88A', bubble: '#E2F5FF', glow: '#FFB84D' },
    slate_zen:      { ceramic: '#464E59', wood: '#9C6B3F', rubber: '#262B33', metal: '#B8C4D0', soap: '#8AB8A8', stripe: '#E4F0EC', bubble: '#B8E8FF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_cream;
  const soapHex = resolveHex(accentColor, pal.soap);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.007 * S;
  const plinthH = 0.010 * S;
  const dishW = dishWidth * S;
  const dishD = 0.128 * S;
  const dishH = 0.032 * S;
  const wallT = 0.014 * S;
  const recessD = 0.021 * S;
  const dishCenterY = footH + plinthH + dishH * 0.5 - 0.002 * S;
  const dishTopY = dishCenterY + dishH * 0.5;
  const cavityFloorY = dishTopY - recessD;
  const bearerH = 0.009 * S;
  const slatH = 0.008 * S;
  const slatTopY = cavityFloorY + bearerH + slatH - 0.002 * S;
  const soapW = Math.min(dishW - wallT * 2.5, 0.116 * S);
  const soapD = 0.072 * S;
  const soapH = 0.034 * S;

  const L = strictLayout({
    S, footH, plinthH, dishW, dishD, dishH, wallT, recessD,
    dishCenterY, dishTopY, cavityFloorY, bearerH, slatH, slatTopY,
    soapW, soapD, soapH, slatCount
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matCeramic = makeMat('mat_dish_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04,
    hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matWood = makeMat('mat_dish_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_dish_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoap = makeMat('mat_soap_bar', 'organic_skin', {
    color: soapHex, roughness: 0.44, metalness: 0.02
  });
  const matSoapStripe = makeMat('mat_soap_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.54, metalness: 0.02
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_dish_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_cream;
    const sHex = rHex(applied.accentColor, p.soap);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dish_ceramic) matByName.mat_dish_ceramic.color.set(p.ceramic);
    if (matByName.mat_dish_wood) matByName.mat_dish_wood.color.set(p.wood);
    if (matByName.mat_dish_rubber) matByName.mat_dish_rubber.color.set(p.rubber);
    if (matByName.mat_dish_metal) matByName.mat_dish_metal.color.set(p.metal);
    if (matByName.mat_soap_bar) matByName.mat_soap_bar.color.set(sHex);
    if (matByName.mat_soap_stripe) matByName.mat_soap_stripe.color.set(p.stripe);
    if (matByName.mat_soap_bubble) matByName.mat_soap_bubble.color.set(p.bubble);
    if (matByName.mat_dish_glow) {
      matByName.mat_dish_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dish_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_dish_glow, gHex, 1.35);
    }
  });

  // Primary ceramic basin with true upward-opening hollow cavity
  const trayGeo = makeRecessedPanel(L.dishW, L.dishH, L.dishD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('dish_outer_tray', trayGeo, matCeramic));
  trayMesh.position.set(0, L.dishCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Stepped ceramic foot plinth inset from outer walls
  const plinthGeo = makeRoundedBox(L.dishW - 0.018 * S, L.plinthH, L.dishD - 0.016 * S, 0.004 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('dish_lower_plinth', plinthGeo, matCeramic));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.001 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Four anti-slip silicone feet
  const rFoot = 0.011 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.85, 0], [rFoot, L.footH * 0.45],
    [rFoot * 0.92, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
  ], 10);
  const footOffX = L.dishW * 0.5 - 0.026 * S;
  const footOffZ = L.dishD * 0.5 - 0.024 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dish_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side brass grip trims + 4 chunky domed rivets
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.010 * S, L.dishD * 0.56, 0.004 * S, 2, 2.5));
  const rRivet = 0.0045 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`dish_rim_rail_${sideTag}`, railGeo, matMetal));
    rail.position.set(sx * (L.dishW * 0.5 + 0.002 * S), L.dishCenterY + 0.004 * S, 0);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`dish_rim_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.dishW * 0.5 + 0.006 * S), L.dishCenterY + 0.004 * S, sz * L.dishD * 0.21);
      animGroup.add(rivet);
    }
  }
  railGeo.dispose();
  rivetGeo.dispose();

  // Front overflow drain spout & recessed grate (+Z)
  const spoutPts = [
    [-0.019 * S, -0.006 * S], [0.019 * S, -0.006 * S],
    [0.014 * S, 0.008 * S], [-0.014 * S, 0.008 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.016 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const spoutMesh = markNamedPart(makeMesh('dish_drain_spout', spoutGeo, matMetal));
  spoutMesh.position.set(0, L.dishCenterY + 0.002 * S, L.dishD * 0.5 + 0.004 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const drainGrateGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  const drainGrate = makeMesh('dish_drain_channel', drainGrateGeo, matRubber);
  drainGrate.position.set(0, L.dishCenterY + 0.006 * S, L.dishD * 0.5 + 0.006 * S);
  animGroup.add(drainGrate);
  drainGrateGeo.dispose();

  // Localized front-right spa aroma indicator bead (controlled nightEmissive focal accent)
  const bezelGeo = makeRoundedBox(0.016 * S, 0.007 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const aromaBezel = makeMesh('dish_aroma_bezel', bezelGeo, matMetal);
  aromaBezel.position.set(L.dishW * 0.5 - 0.014 * S, L.dishTopY + 0.001 * S, L.dishD * 0.5 - 0.014 * S);
  animGroup.add(aromaBezel);
  bezelGeo.dispose();

  const rBead = 0.0045 * S;
  const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
  const aromaBead = makeMesh('dish_aroma_bead', beadGeo, matGlow, false);
  aromaBead.position.set(L.dishW * 0.5 - 0.014 * S, L.dishTopY + 0.0045 * S, L.dishD * 0.5 - 0.014 * S);
  animGroup.add(aromaBead);
  beadGeo.dispose();

  // Rear brass studio medallion + ceramic maker stamp (-Z for BACK 3/4 polish)
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.5));
  const rearPlaque = markNamedPart(makeMesh('dish_rear_plaque', rearPlaqueGeo, matMetal));
  mountOnBounds(rearPlaque, trayMesh, '-z', 0.003 * S, [0, 0, 0], animGroup);
  rearPlaqueGeo.dispose();

  const matRearStamp = makeCanvasDecal('mat_dish_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2ECE1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPA STUDIO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('dish_rear_stamp', rearPlaque, matRearStamp, [0.044 * S, 0.011 * S], {
    face: '-z', surfaceOffset: 0.0018 * S, parent: animGroup
  });

  // Interior wooden cross-bearers + parametric drainage slats
  const innerW = L.dishW - L.wallT * 2.25;
  const innerD = L.dishD - L.wallT * 2.25;
  const bearerGeo = makeRoundedBox(innerW * 0.94, L.bearerH, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const bearer = makeMesh(`dish_slat_bearer_${sz > 0 ? 'f' : 'b'}`, bearerGeo, matWood);
    bearer.position.set(0, L.cavityFloorY + L.bearerH * 0.5 - 0.001 * S, sz * innerD * 0.32);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  const usableW = innerW * 0.92;
  const slatGap = 0.007 * S;
  const slatW = Math.max(0.010 * S, (usableW - slatGap * (L.slatCount - 1)) / L.slatCount);
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.slatH, innerD * 0.92, 0.003 * S, 2, 2.4));
  const startX = -((L.slatCount - 1) * (slatW + slatGap)) * 0.5;
  for (let i = 0; i < L.slatCount; i++) {
    const slat = markNamedPart(makeMesh(`dish_slat_${i + 1}`, slatGeo, matWood));
    slat.position.set(startX + i * (slatW + slatGap), L.cavityFloorY + L.bearerH + L.slatH * 0.5 - 0.002 * S, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Optional sculpted artisan soap bar + botanical crest + glossy bubbles
  if (hasSoapBar) {
    const soapYaw = (rand() - 0.5) * 0.09;
    const soapCenterY = L.slatTopY + L.soapH * 0.5 - 0.002 * S;
    const soapGeo = makeRoundedBox(L.soapW, L.soapH, L.soapD, 0.012 * S, 3, 2.3);
    const soapMesh = markNamedPart(makeMesh('soap_bar_body', soapGeo, matSoap));
    soapMesh.position.set(0, soapCenterY, 0);
    soapMesh.rotation.y = soapYaw;
    animGroup.add(soapMesh);
    soapGeo.dispose();

    const stripeGeo = makeRoundedBox(L.soapW * 0.95, 0.008 * S, L.soapD * 0.94, 0.003 * S, 2, 2.3);
    const stripeMesh = makeMesh('soap_bar_waist_band', stripeGeo, matSoapStripe);
    stripeMesh.position.set(0, soapCenterY + 0.004 * S, 0);
    stripeMesh.rotation.y = soapYaw;
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const matSoapCrest = makeCanvasDecal('mat_soap_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(110, 74, 48, 0.55)';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(110, 74, 48, 0.55)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.14, h * 0.24, -0.35, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = 'rgba(255, 248, 236, 0.85)';
      ctx2d.fillRect(w * 0.49, h * 0.30, w * 0.025, h * 0.36);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.02 });
    mountSurfaceDecal('soap_bar_crest_decal', soapMesh, matSoapCrest, [0.036 * S, 0.036 * S], {
      face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: animGroup
    });

    const bubbles = [
      [1, -L.soapW * 0.42, L.slatTopY + 0.006 * S, L.soapD * 0.36, 0.009 * S],
      [2, -L.soapW * 0.35, L.slatTopY + 0.011 * S, L.soapD * 0.42, 0.006 * S],
      [3,  L.soapW * 0.40, L.slatTopY + 0.007 * S, -L.soapD * 0.32, 0.008 * S],
      [4,  L.soapW * 0.34, L.slatTopY + 0.013 * S, -L.soapD * 0.37, 0.005 * S]
    ];
    for (const [bIdx, bx, by, bz, rBubble] of bubbles) {
      const bGeo = new THREE.SphereGeometry(rBubble, 10, 8);
      const bMesh = makeMesh(`soap_bubble_${bIdx}`, bGeo, matBubble, false);
      bMesh.position.set(bx, by, bz);
      animGroup.add(bMesh);
      bGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.slatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_soap_dish_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}