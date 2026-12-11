// Asset: glass_pane_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// A-frame glazier transport rack with layered tempered glass panes, cork spacers, corner guards & ratchet straps.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'glass_pane_stack',
  name: 'Glass Pane Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'fragile_prop', 'customizable_colorway'],
  sceneTags: ['glass', 'pane', 'stack', 'crafting', 'resource', 'glazier', 'rack', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ridge spine mount for safety beacons, tags, or crane hooks',
    slot_1: 'Rear timber deck tray for glazier tools or small resource pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glazier_oak',
      options: ['glazier_oak', 'industrial_steel', 'tempered_tint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.86,
      max: 1.46,
      step: 0.05
    },
    paneCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasStraps: {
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
      label: 'Glazier Oak Stack',
      values: { colorway: 'glazier_oak', accentColor: '', rackWidth: 1.16, paneCount: 5, hasStraps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrapped Trio',
      values: { colorway: 'industrial_steel', accentColor: '', rackWidth: 0.86, paneCount: 3, hasStraps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 7-Pane Freight Rack',
      values: { colorway: 'tempered_tint', accentColor: '#FF9E2C', rackWidth: 1.46, paneCount: 7, hasStraps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Yard Beacon Stack',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', rackWidth: 1.20, paneCount: 6, hasStraps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Workshop Rack',
      values: { colorway: 'glazier_oak', accentColor: '#C93B4B', rackWidth: 1.36, paneCount: 4, hasStraps: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'timber_plank_bundle',
    'glazier_workbench',
    'steel_rebar_pallet',
    'wooden_shipping_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glazier_oak', 'industrial_steel', 'tempered_tint'], 'glazier_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.86, 1.46, 1.16);
  const paneCount = clampInt(options.paneCount, 3, 7, 5);
  const hasStraps = options.hasStraps !== undefined ? Boolean(options.hasStraps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, paneCount, hasStraps, nightMode, scale: scaleVal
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
    glazier_oak: {
      wood: '#9C6B3F',
      frame: '#525964',
      steel: '#B8C4D0',
      glass: '#8FD3F4',
      cork: '#D4B07A',
      rubber: '#2E333B',
      strap: '#E07A2F',
      beacon: '#FF9E2C'
    },
    industrial_steel: {
      wood: '#6E4726',
      frame: '#3A414A',
      steel: '#9EAAB8',
      glass: '#A4E2F8',
      cork: '#C8A46E',
      rubber: '#252A30',
      strap: '#D9A438',
      beacon: '#00E5FF'
    },
    tempered_tint: {
      wood: '#7D5430',
      frame: '#2E4052',
      steel: '#C4D0DC',
      glass: '#5BB8B0',
      cork: '#D8B986',
      rubber: '#262C34',
      strap: '#C93B4B',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.glazier_oak;
  const strapHex = resolveHex(accentColor, pal.strap);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = rackWidth * S;
  const baseD = 0.78 * S;
  const footH = 0.032 * S;
  const skidH = 0.068 * S;
  const deckH = 0.030 * S;
  const deckTopY = footH + skidH + deckH;

  const frameH = 1.06 * S;
  const ridgeY = deckTopY + frameH;
  const ridgeZ = -0.06 * S;
  const frontLegZ = baseD * 0.34;
  const rearLegZ = -baseD * 0.38;
  const tiltRad = Math.atan2(frontLegZ - ridgeZ, frameH);
  const sinTilt = Math.sin(tiltRad);
  const cosTilt = Math.cos(tiltRad);

  const paneW = baseW * 0.86;
  const paneH = 0.94 * S;
  const paneThick = 0.020 * S;
  const spacerThick = 0.010 * S;
  const panePitch = paneThick + spacerThick + 0.004 * S;
  const legInsetX = baseW * 0.34;

  const L = strictLayout({
    S, baseW, baseD, footH, skidH, deckH, deckTopY,
    frameH, ridgeY, ridgeZ, frontLegZ, rearLegZ,
    tiltRad, sinTilt, cosTilt,
    paneW, paneH, paneThick, spacerThick, panePitch, legInsetX,
    paneCount
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCork = makeMat('mat_pane_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matStrap = makeMat('mat_ratchet_strap', 'cloth_accent', {
    color: strapHex, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_glass_pane', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glazier_oak;
    const sHex = rHex(applied.accentColor, p.strap);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_pane_cork) matByName.mat_pane_cork.color.set(p.cork);
    if (matByName.mat_ratchet_strap) matByName.mat_ratchet_strap.color.set(sHex);
    if (matByName.mat_glass_pane) matByName.mat_glass_pane.color.set(p.glass);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.35);
    }
  });

  // ---- 1. Pallet Skid Base & Foot Pads ----
  const baseGroup = markNamedPart(makeGroup('pallet_base'));
  animGroup.add(baseGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const skidGeo = makeRoundedBox(0.085 * S, L.skidH, L.baseD * 0.96, 0.012 * S, { segments: 2, smoothness: smooth });
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [si, sx] of [-L.baseW * 0.42, 0, L.baseW * 0.42].entries()) {
    const skid = makeMesh(`pallet_skid_${si + 1}`, skidGeo, matWood);
    skid.position.set(sx, L.footH + L.skidH * 0.5, 0);
    baseGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pallet_foot_${si + 1}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx, L.footH * 0.5, sz * (L.baseD * 0.40));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();

  const slatCount = 5;
  const slatD = (L.baseD * 0.84) / slatCount;
  const slatGeo = makeRoundedBox(L.baseW, L.deckH, slatD, 0.008 * S, { segments: 2, smoothness: smooth });
  for (let i = 0; i < slatCount; i++) {
    const frac = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.footH + L.skidH + L.deckH * 0.5, frac * (L.baseD - slatD - 0.03 * S));
    slat.rotation.y = (rand() - 0.5) * 0.012;
    baseGroup.add(slat);
  }
  slatGeo.dispose();

  // Front fascia beam for hazard decal & steel corner bumpers
  const frontBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.98, L.skidH + L.deckH * 0.85, 0.044 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const frontBeam = markNamedPart(makeMesh('pallet_front_beam', frontBeamGeo, matFrame));
  frontBeam.position.set(0, L.footH + (L.skidH + L.deckH * 0.85) * 0.5, L.baseD * 0.5 - 0.012 * S);
  baseGroup.add(frontBeam);
  frontBeamGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH + L.deckH + 0.014 * S, 0.068 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`pallet_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + (L.skidH + L.deckH) * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      baseGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Fragile Glass hazard stencil on front fascia beam
  const matFragileDecal = makeCanvasDecal('mat_fragile_glass_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C13A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h * 0.35, 14);
      ctx2d.lineTo(x - h * 0.35, 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(10, 18, w - 20, h - 28);
    ctx2d.strokeStyle = '#F2C13A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 22, w - 28, h - 36);
    ctx2d.fillStyle = '#F2C13A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRAGILE • GLASS', w * 0.5, h * 0.56, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('fragile_glass_stencil', frontBeam, matFragileDecal, [0.34 * S, 0.078 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // ---- 2. A-Frame Trestle Rack Structure ----
  const rackGroup = markNamedPart(makeGroup('aframe_rack'));
  animGroup.add(rackGroup);

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.14 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const rBeam = 0.028 * S;
  const rBrace = 0.020 * S;

  for (const [sideIdx, sx] of [-L.legInsetX, L.legInsetX].entries()) {
    const tag = sideIdx === 0 ? 'r' : 'l';
    makeStrutBetween(`aframe_front_leg_${tag}`, [sx, L.deckTopY - 0.01 * S, L.frontLegZ], [sx, L.ridgeY, L.ridgeZ + 0.022 * S], rBeam, matFrame, { embed: 0.018 * S, radialSeg: 10, parent: rackGroup });
    makeStrutBetween(`aframe_rear_leg_${tag}`, [sx, L.deckTopY - 0.01 * S, L.rearLegZ], [sx, L.ridgeY, L.ridgeZ - 0.022 * S], rBeam, matFrame, { embed: 0.018 * S, radialSeg: 10, parent: rackGroup });
    makeStrutBetween(`aframe_mid_tie_${tag}`, [sx, L.deckTopY + L.frameH * 0.46, L.frontLegZ * 0.54 + L.ridgeZ * 0.46], [sx, L.deckTopY + L.frameH * 0.46, L.rearLegZ * 0.54 + L.ridgeZ * 0.46], rBrace, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: rackGroup });

    // Peak gusset plate & rivets
    const gusset = makeMesh(`aframe_gusset_${tag}`, gussetGeo, matSteel);
    gusset.position.set(sx, L.ridgeY - 0.04 * S, L.ridgeZ);
    rackGroup.add(gusset);

    for (const rz of [-0.036 * S, 0.036 * S]) {
      const rv = makeMesh(`aframe_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matFrame);
      rv.position.set(sx + (sx > 0 ? 0.028 * S : -0.028 * S), L.ridgeY - 0.045 * S, L.ridgeZ + rz);
      rackGroup.add(rv);
    }

    // Rubber backrest strip on front leg face
    const padLen = Math.hypot(L.frameH, L.frontLegZ - L.ridgeZ) * 0.88;
    const padGeo = makeRoundedBox(0.056 * S, padLen, 0.022 * S, 0.006 * S, { segments: 2, smoothness: smooth });
    const pad = makeMesh(`aframe_rubber_pad_${tag}`, padGeo, matRubber);
    pad.position.set(sx, L.deckTopY + L.frameH * 0.50, (L.frontLegZ + L.ridgeZ) * 0.5 + 0.026 * S);
    pad.rotation.x = -L.tiltRad;
    rackGroup.add(pad);
    padGeo.dispose();
  }
  gussetGeo.dispose();

  // Top ridge spine beam & longitudinal cross-rails
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, 0.068 * S, 0.088 * S, 0.014 * S, { segments: 2, smoothness: smooth }));
  const ridgeBeam = markNamedPart(makeMesh('aframe_ridge_beam', ridgeGeo, matFrame));
  ridgeBeam.position.set(0, L.ridgeY + 0.016 * S, L.ridgeZ);
  rackGroup.add(ridgeBeam);
  ridgeGeo.dispose();

  // Safety beacon end-caps on top ridge (day/night decoupled)
  const capHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.078 * S, 0.098 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const beaconLensGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.054 * S, 0.008 * S, { segments: 2, smoothness: 2.2 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`ridge_endcap_${tag}`, capHousingGeo, matSteel);
    cap.position.set(sx * (L.baseW * 0.46), L.ridgeY + 0.016 * S, L.ridgeZ);
    rackGroup.add(cap);

    const lens = markNamedPart(makeMesh(`safety_beacon_${tag}`, beaconLensGeo, matBeacon, false));
    lens.position.set(sx * (L.baseW * 0.486), L.ridgeY + 0.024 * S, L.ridgeZ);
    rackGroup.add(lens);
  }
  capHousingGeo.dispose();
  beaconLensGeo.dispose();

  // Horizontal mid backrest slats (front & rear)
  const midRailGeo = makeRoundedBox(L.baseW * 0.84, 0.052 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: smooth });
  for (const [ri, frac] of [0.32, 0.68].entries()) {
    const railY = L.deckTopY + L.frameH * frac;
    const frontZ = L.frontLegZ * (1 - frac) + L.ridgeZ * frac + 0.014 * S;
    const rearZ = L.rearLegZ * (1 - frac) + L.ridgeZ * frac - 0.014 * S;

    const fRail = makeMesh(`aframe_front_rail_${ri + 1}`, midRailGeo, matWood);
    fRail.position.set(0, railY, frontZ);
    fRail.rotation.x = -L.tiltRad;
    rackGroup.add(fRail);

    const rRail = makeMesh(`aframe_rear_rail_${ri + 1}`, midRailGeo, matWood);
    rRail.position.set(0, railY, rearZ);
    rRail.rotation.x = L.tiltRad;
    rackGroup.add(rRail);
  }
  midRailGeo.dispose();

  // Rubber cushioned bottom ledger sill where all glass panes rest
  const ledgerD = L.paneCount * L.panePitch + 0.048 * S;
  const ledgerBaseZ = L.frontLegZ + 0.042 * S + ledgerD * 0.5;
  const ledgerGeo = makeRoundedBox(L.baseW * 0.90, 0.036 * S, ledgerD, 0.008 * S, { segments: 2, smoothness: smooth });
  const ledger = markNamedPart(makeMesh('glass_bottom_ledger', ledgerGeo, matRubber));
  ledger.position.set(0, L.deckTopY + 0.016 * S, ledgerBaseZ - 0.032 * S);
  rackGroup.add(ledger);
  ledgerGeo.dispose();

  // Front lip stop bar keeping outer glass pane from sliding forward
  const stopBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.90, 0.052 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: smooth }));
  const stopBarZ = L.frontLegZ + 0.042 * S + L.paneCount * L.panePitch + 0.022 * S;
  const stopBar = makeMesh('glass_front_stop_bar', stopBarGeo, matSteel);
  stopBar.position.set(0, L.deckTopY + 0.028 * S, stopBarZ);
  rackGroup.add(stopBar);
  stopBarGeo.dispose();

  // ---- 3. Layered Tempered Glass Pane Stack & Cork Spacers ----
  const stackGroup = markNamedPart(makeGroup('glass_pane_stack_group'));
  animGroup.add(stackGroup);

  // Tilt origin at bottom-back of first pane resting on ledger
  const stackOriginY = L.deckTopY + 0.032 * S;
  const stackOriginZ = L.frontLegZ + 0.048 * S;
  const stackTiltHost = makeGroup('glass_stack_tilt_host');
  stackTiltHost.position.set(0, stackOriginY, stackOriginZ);
  stackTiltHost.rotation.x = -L.tiltRad;
  stackGroup.add(stackTiltHost);

  const corkPadGeo = makeRoundedBox(0.054 * S, 0.054 * S, L.spacerThick, 0.006 * S, { segments: 1, smoothness: 2.2 });

  for (let i = 0; i < L.paneCount; i++) {
    const jitterW = (rand() - 0.5) * 0.012 * S;
    const jitterH = (rand() - 0.5) * 0.014 * S;
    const curW = L.paneW + jitterW;
    const curH = L.paneH + jitterH;
    const localZ = L.paneThick * 0.5 + i * L.panePitch;

    const paneGeo = makeRoundedBox(curW, curH, L.paneThick, 0.006 * S, { segments: 2, smoothness: 2.35 });
    const pane = markNamedPart(makeMesh(`glass_pane_${i + 1}`, paneGeo, matGlass, false));
    pane.position.set(0, curH * 0.5, localZ);
    stackTiltHost.add(pane);
    paneGeo.dispose();

    // Cork spacer pads between adjacent panes (prevents glass-on-glass contact & Z-fighting)
    if (i < L.paneCount - 1) {
      const gapZ = localZ + L.paneThick * 0.5 + (L.panePitch - L.paneThick) * 0.5;
      for (const sx of [-1, 1]) {
        for (const sy of [0.22, 0.78]) {
          const pad = makeMesh(`cork_spacer_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sy > 0.5 ? 't' : 'b'}`, corkPadGeo, matCork);
          pad.position.set(sx * (L.paneW * 0.36), L.paneH * sy, gapZ);
          stackTiltHost.add(pad);
        }
      }
    }
  }
  corkPadGeo.dispose();

  // Chunky rubber/amber corner guards on outermost glass pane
  const outerPaneZ = L.paneThick * 0.5 + (L.paneCount - 1) * L.panePitch;
  const guardThick = L.paneThick + 0.016 * S;
  const guardArmGeoH = makeRoundedBox(0.085 * S, 0.028 * S, guardThick, 0.007 * S, { segments: 2, smoothness: smooth });
  const guardArmGeoV = makeRoundedBox(0.028 * S, 0.085 * S, guardThick, 0.007 * S, { segments: 2, smoothness: smooth });
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const gx = sx * (L.paneW * 0.5 - 0.036 * S);
      const gy = sy > 0 ? L.paneH - 0.008 * S : 0.008 * S;
      const gH = makeMesh(`corner_guard_h_${tag}`, guardArmGeoH, matStrap);
      gH.position.set(gx, gy, outerPaneZ);
      stackTiltHost.add(gH);

      const gV = makeMesh(`corner_guard_v_${tag}`, guardArmGeoV, matStrap);
      gV.position.set(sx * (L.paneW * 0.5 - 0.008 * S), sy > 0 ? L.paneH - 0.036 * S : 0.036 * S, outerPaneZ);
      stackTiltHost.add(gV);
    }
  }
  guardArmGeoH.dispose();
  guardArmGeoV.dispose();

  // ---- 4. Optional Ratchet Tie-Down Straps & Glazier Suction Lifter ----
  if (hasStraps) {
    const strapGroup = markNamedPart(makeGroup('ratchet_straps_group'));
    animGroup.add(strapGroup);

    const outerFrontDist = L.paneCount * L.panePitch + 0.014 * S;
    const strapTopY = stackOriginY + L.paneH * L.cosTilt + outerFrontDist * L.sinTilt + 0.024 * S;
    const strapTopZ = stackOriginZ - L.paneH * L.sinTilt + outerFrontDist * L.cosTilt;
    const strapMidY = stackOriginY + L.paneH * 0.48 * L.cosTilt + outerFrontDist * L.sinTilt;
    const strapMidZ = stackOriginZ - L.paneH * 0.48 * L.sinTilt + outerFrontDist * L.cosTilt;
    const strapBotY = L.deckTopY + 0.02 * S;
    const strapBotZ = stopBarZ + 0.012 * S;

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.036 * S, 0.008 * S, { segments: 2, smoothness: smooth }));
    const hookRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);

    for (const [si, sx] of [-L.paneW * 0.28, L.paneW * 0.28].entries()) {
      const tag = si === 0 ? 'r' : 'l';
      const strapPts = [
        [sx, L.deckTopY + 0.02 * S, L.rearLegZ - 0.02 * S],
        [sx, L.ridgeY + 0.056 * S, L.ridgeZ - 0.02 * S],
        [sx, strapTopY, strapTopZ],
        [sx, strapMidY, strapMidZ],
        [sx, strapBotY, strapBotZ]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.024 * S, 24, 8, {
        profile: 'strap',
        aspect: 0.26,
        normalHint: [0, 0, 1]
      });
      const strapMesh = makeMesh(`tie_down_strap_${tag}`, strapGeo, matStrap);
      strapGroup.add(strapMesh);
      strapGeo.dispose();

      // Ratchet buckle on front strap face
      const buckle = markNamedPart(makeMesh(`ratchet_buckle_${tag}`, buckleGeo, matSteel));
      buckle.position.set(sx, strapMidY - 0.14 * S, strapMidZ + 0.018 * S);
      buckle.rotation.x = -L.tiltRad;
      strapGroup.add(buckle);

      // Anchor D-ring on front pallet beam
      const ring = makeMesh(`strap_anchor_ring_${tag}`, hookRingGeo, matSteel);
      ring.position.set(sx, L.deckTopY - 0.018 * S, L.baseD * 0.5 + 0.016 * S);
      strapGroup.add(ring);
    }
    buckleGeo.dispose();
    hookRingGeo.dispose();

    // Asymmetric hero detail: Double-cup glazier suction lifter mounted on front-right outer glass pane
    const lifterGroup = markNamedPart(makeGroup('suction_lifter'));
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.062 * S, 0.008 * S],
      [0.042 * S, 0.026 * S],
      [0.024 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 14);
    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.030 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: smooth }));
    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.004 * S, { segments: 1, smoothness: 2.2 }));

    for (const [ci, cx] of [-0.088 * S, 0.088 * S].entries()) {
      const cup = makeMesh(`suction_cup_${ci + 1}`, cupGeo, matRubber);
      cup.rotation.x = Math.PI * 0.5;
      cup.position.set(cx, 0, 0);
      lifterGroup.add(cup);

      const lever = makeMesh(`suction_lever_${ci + 1}`, leverGeo, matSteel);
      lever.position.set(cx, 0.026 * S, 0.034 * S);
      lifterGroup.add(lever);
    }
    const bar = makeMesh('suction_lifter_handle', handleBarGeo, matStrap);
    bar.position.set(0, 0, 0.046 * S);
    lifterGroup.add(bar);

    lifterGroup.position.set(-L.paneW * 0.20, L.paneH * 0.62, outerPaneZ + L.paneThick * 0.5 + 0.002 * S);
    lifterGroup.rotation.z = 0.14;
    stackTiltHost.add(lifterGroup);
    cupGeo.dispose();
    handleBarGeo.dispose();
    leverGeo.dispose();
  }

  // ---- 5. Rear Deck Tool Tray & Spare Spacer Box (Back 3/4 Polish) ----
  const trayW = L.baseW * 0.44;
  const trayH = 0.095 * S;
  const trayD = 0.20 * S;
  const trayX = L.baseW * 0.16;
  const trayZ = L.rearLegZ + 0.09 * S;

  const trayGeo = makeRoundedBox(trayW, trayH, trayD, 0.012 * S, { segments: 2, smoothness: smooth });
  const trayMesh = markNamedPart(makeMesh('rear_spacer_box', trayGeo, matWood));
  trayMesh.position.set(trayX, L.deckTopY + trayH * 0.5, trayZ);
  trayMesh.rotation.y = -0.06;
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.014 * S, 0.020 * S, trayD + 0.014 * S, 0.006 * S, { segments: 1, smoothness: smooth }));
  const trayBand = makeMesh('rear_spacer_box_band', trayBandGeo, matSteel);
  trayBand.position.set(trayX, L.deckTopY + trayH * 0.72, trayZ);
  trayBand.rotation.y = -0.06;
  animGroup.add(trayBand);
  trayBandGeo.dispose();

  // Spare rolled cork strip resting beside the rear tray
  const rRoll = 0.038 * S;
  const rollGeo = makeLatheProfile([
    [0, -0.08 * S],
    [rRoll, -0.08 * S],
    [rRoll, 0.08 * S],
    [0, 0.08 * S]
  ], 14);
  const corkRoll = makeMesh('rear_cork_roll', rollGeo, matCork);
  corkRoll.rotation.z = Math.PI * 0.5;
  corkRoll.rotation.y = 0.18;
  corkRoll.position.set(-L.baseW * 0.18, L.deckTopY + rRoll, trayZ + 0.01 * S);
  animGroup.add(corkRoll);
  rollGeo.dispose();

  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.ridgeY + 0.052 * S, L.ridgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [trayX, L.deckTopY + trayH, trayZ], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([rackGroup, stackGroup], {
    name: 'col_glass_stack',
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