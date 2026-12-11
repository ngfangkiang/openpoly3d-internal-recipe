// Asset: artisan_soap_tray | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Two-tier self-draining ceramic & slatted bamboo soap tray with liftable rack and botanical soap bar.
export const meta = {
  id: 'artisan_soap_tray',
  name: 'Artisan Draining Soap Tray',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_countertop', 'liftable_drain_rack', 'customizable_colorway'],
  sceneTags: ['bathroom', 'soap', 'tray', 'dish', 'ceramic', 'bamboo', 'spa', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above tray center for floating product callout or status tag',
    top_stack: 'Top center of the slatted drain rack for placing a soap bar, sponge, or small bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_ceramic',
      options: ['nordic_ceramic', 'spa_bamboo', 'obsidian_marble']
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.14,
      step: 0.04
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 5,
      max: 8,
      step: 1
    },
    hasSoapBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rackLift: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Ceramic Hero',
      values: { colorway: 'nordic_ceramic', trayWidth: 0.94, slatCount: 6, hasSoapBar: true, rackLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bamboo Tray',
      values: { colorway: 'spa_bamboo', trayWidth: 0.78, slatCount: 5, hasSoapBar: false, rackLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Double Tray',
      values: { colorway: 'obsidian_marble', trayWidth: 1.14, slatCount: 8, hasSoapBar: true, rackLift: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Spa Vanity Inspect',
      values: { colorway: 'obsidian_marble', trayWidth: 0.98, slatCount: 7, hasSoapBar: true, rackLift: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bamboo Rack',
      values: { colorway: 'spa_bamboo', trayWidth: 1.06, slatCount: 6, hasSoapBar: false, rackLift: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bamboo_toothbrush_cup',
    'folded_spa_hand_towel',
    'frosted_bath_salt_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_ceramic', 'spa_bamboo', 'obsidian_marble'], 'nordic_ceramic');
  const trayWidth = clamp(options.trayWidth, 0.78, 1.14, 0.94);
  const slatCount = clampInt(options.slatCount, 5, 8, 6);
  const hasSoapBar = options.hasSoapBar !== undefined ? Boolean(options.hasSoapBar) : true;
  const rackLift = clamp(options.rackLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, trayWidth, slatCount, hasSoapBar, rackLift, nightMode, scale: S });

  const PALETTES = {
    nordic_ceramic: {
      ceramic: '#F0ECE4',
      baseRim: '#D8D1C5',
      wood: '#C2955E',
      metal: '#D4A24C',
      rubber: '#4A5059',
      soap: '#F6E1D3',
      glow: '#FF9E2C',
      badgeBg: '#2A2F38',
      badgeInk: '#F0ECE4'
    },
    spa_bamboo: {
      ceramic: '#DCE6DC',
      baseRim: '#B9C9BA',
      wood: '#A97642',
      metal: '#B8C4D0',
      rubber: '#3F4A42',
      soap: '#E8F0DC',
      glow: '#3FB950',
      badgeBg: '#26362B',
      badgeInk: '#E8F0DC'
    },
    obsidian_marble: {
      ceramic: '#353B45',
      baseRim: '#252A32',
      wood: '#7E5434',
      metal: '#E2B45A',
      rubber: '#1E2228',
      soap: '#F4EAE0',
      glow: '#00E5FF',
      badgeBg: '#151921',
      badgeInk: '#E2B45A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_ceramic;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const trayW = trayWidth * S;
  const trayD = 0.62 * S;
  const footH = 0.026 * S;
  const basinH = 0.142 * S;
  const wallT = 0.056 * S;
  const recessD = basinH * 0.68;
  const basinTopY = footH + basinH;
  const floorY = basinTopY - recessD;
  const ribH = 0.018 * S;
  const ribTopY = floorY + ribH - 0.003 * S;
  const innerW = trayW - wallT * 2 - 0.024 * S;
  const innerD = trayD - wallT * 2 - 0.024 * S;
  const railH = 0.028 * S;
  const railTopY = railH - 0.003 * S;
  const slatH = 0.024 * S;
  const rackTopY = railTopY + slatH - 0.004 * S;
  const soapW = Math.min(innerW * 0.72, 0.56 * S);
  const soapD = innerD * 0.72;
  const soapH = 0.118 * S;
  const rFoot = 0.044 * S;
  const rPin = 0.012 * S;
  const rDrop = 0.016 * S;

  const L = strictLayout({
    S, trayW, trayD, footH, basinH, wallT, recessD, basinTopY, floorY,
    ribH, ribTopY, innerW, innerD, railH, railTopY, slatH, rackTopY,
    soapW, soapD, soapH, rFoot, rPin, rDrop, slatCount
  });

  const matCeramic = makeMat('mat_tray_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.24, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
  });
  const matBaseRim = makeMat('mat_tray_base_rim', 'secondary_trim', {
    color: pal.baseRim, roughness: 0.42, metalness: 0.04
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tray_feet', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSoap = makeMat('mat_soap_bar', 'organic_skin', {
    color: pal.soap, roughness: 0.44, metalness: 0.02
  });
  const matWater = makeMat('mat_water_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_ceramic;
    if (matByName.mat_tray_ceramic) matByName.mat_tray_ceramic.color.set(p.ceramic);
    if (matByName.mat_tray_base_rim) matByName.mat_tray_base_rim.color.set(p.baseRim);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_tray_feet) matByName.mat_tray_feet.color.set(p.rubber);
    if (matByName.mat_soap_bar) matByName.mat_soap_bar.color.set(p.soap);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_tray_glow, p.glow, 0.12);
      setNightEmissive(matByName.mat_tray_glow, p.glow, 1.35);
    }
  });

  const basinGeo = makeRecessedPanel(L.trayW, L.basinH, L.trayD, L.wallT, L.recessD, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('soap_tray_basin', basinGeo, matCeramic));
  basinMesh.position.set(0, L.footH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimGeo = makeRoundedBox(L.trayW - 0.052 * S, 0.028 * S, L.trayD - 0.052 * S, 0.010 * S, 2, roleProfile.smoothness);
  const baseRim = markNamedPart(makeMesh('soap_tray_base_rim', rimGeo, matBaseRim));
  baseRim.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(baseRim);
  rimGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(L.rFoot * 0.88, L.rFoot, L.footH, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`soap_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.022 * S], [0.088 * S, 0.022 * S], [0.052 * S, -0.042 * S], [-0.052 * S, -0.042 * S]],
    0.026 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const spoutMesh = markNamedPart(makeMesh('soap_tray_spout', spoutGeo, matCeramic));
  spoutMesh.position.set(0, L.basinTopY - 0.018 * S, L.trayD * 0.5 + 0.014 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.014 * S, 0.048 * S, 0.005 * S, 2, 2.6));
  const spoutTrim = makeMesh('soap_tray_spout_trim', spoutTrimGeo, matMetal);
  spoutTrim.position.set(0, L.basinTopY - 0.004 * S, L.trayD * 0.5 + 0.008 * S);
  animGroup.add(spoutTrim);
  spoutTrimGeo.dispose();

  const rearTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const rearTab = markNamedPart(makeMesh('soap_tray_rear_tab', rearTabGeo, matMetal));
  rearTab.position.set(0, L.basinTopY - 0.022 * S, -L.trayD * 0.5 - 0.006 * S);
  animGroup.add(rearTab);
  rearTabGeo.dispose();

  const rearBadgeGeo = new THREE.CylinderGeometry(0.038 * S, 0.042 * S, 0.016 * S, 16);
  const rearBadge = makeMesh('soap_tray_rear_badge', rearBadgeGeo, matBaseRim);
  rearBadge.rotation.x = Math.PI / 2;
  rearBadge.position.set(0, L.footH + L.basinH * 0.44, -L.trayD * 0.5 - 0.002 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('soap_tray_front_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, basinMesh, '+z', 0.008 * S, [0, -0.022 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tray_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA • 04', w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('soap_tray_front_decal', plaqueBezel, matBrandDecal, [0.205 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ribGeo = makeRoundedBox(L.innerW * 0.92, L.ribH, 0.022 * S, 0.006 * S, 2, 2.4);
  for (const [ri, rz] of [-L.innerD * 0.28, 0, L.innerD * 0.28].entries()) {
    const rib = makeMesh(`soap_tray_drip_rib_${ri + 1}`, ribGeo, matBaseRim);
    rib.position.set(0, L.floorY + L.ribH * 0.5 - 0.003 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const poolGeo = new THREE.CylinderGeometry(Math.min(L.innerW, L.innerD) * 0.34, Math.min(L.innerW, L.innerD) * 0.36, 0.006 * S, 18);
  const waterPool = makeMesh('soap_tray_water_pool', poolGeo, matWater, false);
  waterPool.position.set(0.03 * S, L.floorY + 0.004 * S, 0.02 * S);
  animGroup.add(waterPool);
  poolGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.trayW * 0.46, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [gi, gz] of [L.trayD * 0.5 - 0.028 * S, -(L.trayD * 0.5 - 0.028 * S)].entries()) {
    const strip = makeMesh(`soap_tray_glow_strip_${gi === 0 ? 'f' : 'b'}`, glowStripGeo, matGlow, false);
    strip.position.set(0, L.footH + 0.006 * S, gz);
    animGroup.add(strip);
  }
  glowStripGeo.dispose();

  const rackPivot = markNamedPart(mountPivotAtLocal('rack_pivot', animGroup, [0, L.ribTopY, 0], {
    role: 'tray_rack_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.16 * S] },
    defaultOpenRatio: rackLift
  }));
  const rackOffset = makeOffsetGroup(rackPivot, 'rack_lift_offset', { rot: [0, 0, 0], pos: [0, rackLift * 0.14 * S, 0] });

  const railGeo = makeRoundedBox(L.innerW * 0.94, L.railH, 0.032 * S, 0.008 * S, 2, 2.4);
  const railOffsetZ = L.innerD * 0.30;
  for (const [rSide, rz] of [['l', -railOffsetZ], ['r', railOffsetZ]]) {
    const rail = markNamedPart(makeMesh(`soap_rack_rail_${rSide}`, railGeo, matWood));
    rail.position.set(0, L.railH * 0.5 - 0.003 * S, rz);
    rackOffset.add(rail);
  }
  railGeo.dispose();

  const usableSpanX = L.innerW * 0.90;
  const slatStepX = usableSpanX / L.slatCount;
  const slatW = slatStepX * 0.64;
  const slatGeo = makeRoundedBox(slatW, L.slatH, L.innerD * 0.94, 0.008 * S, 2, 2.4);
  for (let i = 0; i < L.slatCount; i++) {
    const sx = -usableSpanX * 0.5 + slatStepX * (i + 0.5);
    const slat = makeMesh(`soap_rack_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(sx, L.railTopY + L.slatH * 0.5 - 0.004 * S, 0);
    rackOffset.add(slat);
  }
  slatGeo.dispose();

  const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pin = makeMesh(`soap_rack_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matMetal);
      pin.position.set(sx * (usableSpanX * 0.5 - slatStepX * 0.5), L.rackTopY + 0.002 * S, sz * railOffsetZ);
      rackOffset.add(pin);
    }
  }
  pinGeo.dispose();

  if (hasSoapBar) {
    const soapGeo = makeRoundedBox(L.soapW, L.soapH, L.soapD, 0.042 * S, 3, 2.25, 0.96);
    const soapMesh = markNamedPart(makeMesh('soap_bar_body', soapGeo, matSoap));
    soapMesh.position.set(-0.015 * S, L.rackTopY + L.soapH * 0.5 - 0.005 * S, 0.006 * S);
    soapMesh.rotation.y = 0.08;
    rackOffset.add(soapMesh);
    soapGeo.dispose();

    const matSoapSeal = makeCanvasDecal('mat_soap_seal_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C7E66';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#8B6D56';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PURE', w * 0.5, h * 0.42, w * 0.62);
      ctx2d.font = '24px sans-serif';
      ctx2d.fillText('OAT & SAGE', w * 0.5, h * 0.62, w * 0.66);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.50, metalness: 0.02 });
    const sealSize = Math.min(L.soapW, L.soapD) * 0.56;
    mountSurfaceDecal('soap_bar_crest_decal', soapMesh, matSoapSeal, [sealSize, sealSize], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rackOffset
    });

    const dropGeo = makeSmoothBlob(L.rDrop, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 11
    });
    const dropSpecs = [
      [1, L.soapW * 0.28, L.rackTopY + L.soapH - 0.008 * S, L.soapD * 0.20, 1.0],
      [2, L.soapW * 0.19, L.rackTopY + L.soapH - 0.009 * S, L.soapD * 0.28, 0.72],
      [3, -L.soapW * 0.26, L.rackTopY + L.soapH - 0.008 * S, -L.soapD * 0.18, 0.84]
    ];
    for (const [di, dx, dy, dz, dScale] of dropSpecs) {
      const drop = makeMesh(`soap_droplet_${di}`, dropGeo, matWater, false);
      drop.position.set(dx, dy, dz);
      drop.scale.setScalar(dScale);
      rackOffset.add(drop);
    }
    dropGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.basinTopY + (hasSoapBar ? L.soapH + 0.14 * S : 0.16 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', rackOffset, [0, L.rackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_soap_tray_main',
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