// Asset: scaffolding_safety_netting | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular tubular steel scaffolding bay with woven HDPE debris safety netting, toeboards, and strobe beacon.

export const meta = {
  id: 'scaffolding_safety_netting',
  name: 'Scaffolding Safety Netting',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'safety_barrier', 'stackable_bay', 'customizable_colorway'],
  sceneTags: ['construction', 'scaffolding', 'safety', 'netting', 'fence', 'barrier', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap joint for chaining adjacent scaffolding bays',
    snap_right: 'Right 2.0m modular snap joint for chaining adjacent scaffolding bays',
    top_stack: 'Top center mount for stacking upper scaffolding tiers or site lights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'high_vis_green',
      options: ['high_vis_green', 'safety_orange', 'urban_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    deckLevels: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasWarningSignAndBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Green Safety Bay',
      values: { colorway: 'high_vis_green', accentColor: '', bayHeight: 2.8, deckLevels: 1, hasWarningSignAndBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Netting Screen',
      values: { colorway: 'urban_cobalt', accentColor: '', bayHeight: 2.2, deckLevels: 1, hasWarningSignAndBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Double-Deck High-Vis Tower',
      values: { colorway: 'safety_orange', accentColor: '', bayHeight: 3.4, deckLevels: 2, hasWarningSignAndBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Hazard Strobe Bay',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', bayHeight: 2.8, deckLevels: 2, hasWarningSignAndBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Minimal Urban Mesh',
      values: { colorway: 'urban_cobalt', accentColor: '#00E5FF', bayHeight: 3.2, deckLevels: 2, hasWarningSignAndBeacon: false, nightMode: false }
    }
  },
  relatedAssets: [
    'construction_hazard_barrier',
    'site_generator_trailer',
    'modular_steel_catwalk',
    'portable_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['high_vis_green', 'safety_orange', 'urban_cobalt'], 'high_vis_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayHeight = clamp(options.bayHeight, 2.2, 3.4, 2.8);
  const deckLevels = clampInt(options.deckLevels, 1, 2, 1);
  const hasWarningSignAndBeacon = options.hasWarningSignAndBeacon !== undefined ? Boolean(options.hasWarningSignAndBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bayHeight, deckLevels, hasWarningSignAndBeacon, nightMode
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
    high_vis_green: {
      steel: '#B2BECB', clamp: '#3D444E', deck: '#7C8794', toeboard: '#D8A334',
      net: '#2B8E56', hem: '#1E663D', cap: '#F0B429', beacon: '#FF9E2C', rope: '#D9B982'
    },
    safety_orange: {
      steel: '#9AA4B0', clamp: '#2F353E', deck: '#66707C', toeboard: '#E07A28',
      net: '#E85D24', hem: '#B84214', cap: '#F4C430', beacon: '#FF9E2C', rope: '#E2C99A'
    },
    urban_cobalt: {
      steel: '#C0CAD4', clamp: '#38404B', deck: '#727D8A', toeboard: '#C9963B',
      net: '#2968B8', hem: '#1C4B88', cap: '#38A3E8', beacon: '#00E5FF', rope: '#C8B89A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.high_vis_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const L = strictLayout({
    bayW: 2.0,
    bayH: bayHeight,
    halfD: 0.24,
    postX: 0.90,
    rTube: 0.026,
    basePlateW: 0.145,
    basePlateH: 0.022,
    jackH: 0.11,
    botLedgerY: 0.19,
    midLedgerY: bayHeight * 0.52,
    topLedgerY: bayHeight - 0.12,
    deckThick: 0.042,
    toeH: 0.16,
    netZ: 0.278,
    deckLevels,
    hasWarningSignAndBeacon
  });

  const matSteel = makeMat('mat_scaff_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset, aoYRange: [0, L.bayH]
  });
  const matClamp = makeMat('mat_scaff_clamp', 'metal_hardware', {
    color: pal.clamp, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
    aoYRange: [0, L.bayH]
  });
  const matDeck = makeMat('mat_scaff_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.62, metalness: 0.28,
    microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.bayH]
  });
  const matToeboard = makeMat('mat_scaff_toeboard', 'wood_natural', {
    color: pal.toeboard, roughness: 0.78, metalness: 0.02,
    aoYRange: [0, L.bayH]
  });
  const matHem = makeMat('mat_scaff_hem', 'cloth_accent', {
    color: pal.hem, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCap = makeMat('mat_scaff_cap', 'primary_surface', {
    color: pal.cap, roughness: 0.44, metalness: 0.04
  });
  const matRope = makeMat('mat_scaff_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matSolar = makeMat('mat_scaff_solar', 'glass_clear', {
    color: '#1C3557', roughness: 0.14, metalness: 0.35
  });
  const matBeacon = makeMat('mat_scaff_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matReflective = makeMat('mat_scaff_reflective', 'emissive_core', {
    color: '#F5E663', roughness: 0.24, metalness: 0.18,
    emissive: '#F5E663', emissiveIntensity: nightMode ? 0.95 : 0.05,
    dayEmissive: '#F5E663', dayEmissiveIntensity: 0.05,
    nightEmissive: '#F5E663', nightEmissiveIntensity: 0.95
  });

  const matNet = makeCanvasDecal('mat_safety_net', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const step = 16;
    ctx2d.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx2d.lineWidth = 3.2;
    for (let x = 0; x <= w; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(235,240,245,0.55)';
    ctx2d.lineWidth = 1.6;
    for (let d = -h; d <= w + h; d += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(d, 0);
      ctx2d.lineTo(d + h, h);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(255,255,255,0.96)';
    ctx2d.fillRect(0, 0, w, 12);
    ctx2d.fillRect(0, h - 12, w, 12);
    ctx2d.fillRect(0, 0, 12, h);
    ctx2d.fillRect(w - 12, 0, 12, h);
    ctx2d.fillRect(0, h * 0.5 - 5, w, 10);
  }, {
    width: 256, height: 256, tint: pal.net, roughness: 0.74, metalness: 0.02,
    alphaTest: 0.35, transparent: false, doubleSide: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.high_vis_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_scaff_steel) matByName.mat_scaff_steel.color.set(p.steel);
    if (matByName.mat_scaff_clamp) matByName.mat_scaff_clamp.color.set(p.clamp);
    if (matByName.mat_scaff_deck) matByName.mat_scaff_deck.color.set(p.deck);
    if (matByName.mat_scaff_toeboard) matByName.mat_scaff_toeboard.color.set(p.toeboard);
    if (matByName.mat_scaff_hem) matByName.mat_scaff_hem.color.set(p.hem);
    if (matByName.mat_scaff_cap) matByName.mat_scaff_cap.color.set(p.cap);
    if (matByName.mat_safety_net) matByName.mat_safety_net.color.set(p.net);
    if (matByName.mat_scaff_beacon) {
      matByName.mat_scaff_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_scaff_beacon, bHex, 0.25);
      setNightEmissive(matByName.mat_scaff_beacon, bHex, 1.85);
    }
    if (matByName.mat_scaff_reflective) {
      setDayEmissive(matByName.mat_scaff_reflective, '#F5E663', 0.05);
      setNightEmissive(matByName.mat_scaff_reflective, '#F5E663', 0.95);
    }
  });

  // 1. Base Jack Plates, Screw Jacks & 4 Vertical Steel Standards
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.006, 1, 2.8));
  const jackGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.036, 0.022], [0.020, 0.028],
    [0.020, L.jackH * 0.55], [0.038, L.jackH * 0.62], [0.038, L.jackH * 0.78],
    [0.022, L.jackH * 0.84], [0.022, L.jackH], [0, L.jackH]
  ], 10);
  const standardGeo = makeLatheProfile([
    [0, 0], [L.rTube, 0], [L.rTube, L.bayH - L.jackH], [0, L.bayH - L.jackH]
  ], 10);
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.044, 0.016], [0.032, 0.022], [0, 0.022]
  ], 10);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rTube + 0.006, 0], [L.rTube + 0.006, 0.024], [L.rTube * 0.75, 0.040], [0, 0.044]
  ], 10);
  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.014, 0.018, 0.004, 1, 2.6));
  const reflCollarGeo = makeLatheProfile([
    [0, 0], [L.rTube + 0.005, 0], [L.rTube + 0.005, 0.16], [0, 0.16]
  ], 10);

  const rosetteYs = [L.botLedgerY, L.midLedgerY, L.topLedgerY];

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postX;
      const pz = sz * L.halfD;

      const plate = makeMesh(`scaff_base_plate_${tag}`, basePlateGeo, matClamp);
      plate.position.set(px, L.basePlateH * 0.5, pz);
      animGroup.add(plate);

      const jack = makeMesh(`scaff_screw_jack_${tag}`, jackGeo, matClamp);
      jack.position.set(px, L.basePlateH - 0.004, pz);
      animGroup.add(jack);

      const wing = makeMesh(`scaff_jack_wing_${tag}`, wingGeo, matClamp);
      wing.position.set(px, L.basePlateH + L.jackH * 0.70, pz);
      wing.rotation.y = sx * sz * 0.45;
      animGroup.add(wing);

      const post = markNamedPart(makeMesh(`scaff_standard_${tag}`, standardGeo, matSteel));
      post.position.set(px, L.jackH, pz);
      animGroup.add(post);

      for (let ri = 0; ri < rosetteYs.length; ri++) {
        const ros = makeMesh(`scaff_rosette_${tag}_${ri + 1}`, rosetteGeo, matClamp);
        ros.position.set(px, rosetteYs[ri] - 0.011, pz);
        animGroup.add(ros);
      }

      if (!(hasWarningSignAndBeacon && sx > 0 && sz > 0)) {
        const cap = makeMesh(`scaff_top_cap_${tag}`, capGeo, matCap);
        cap.position.set(px, L.bayH - 0.006, pz);
        animGroup.add(cap);
      }

      if (sz > 0) {
        const refl = makeMesh(`scaff_reflective_sleeve_${sx > 0 ? 'l' : 'r'}`, reflCollarGeo, matReflective, false);
        refl.position.set(px, Math.min(L.bayH * 0.48, 1.32), pz);
        animGroup.add(refl);
      }
    }
  }
  basePlateGeo.dispose(); jackGeo.dispose(); standardGeo.dispose();
  rosetteGeo.dispose(); capGeo.dispose(); wingGeo.dispose(); reflCollarGeo.dispose();

  // 2. Seamless 2.0m Horizontal Ledgers, Side Transoms & Rear X-Brace
  const ledgerGeo = makeRoundedBox(L.bayW, 0.042, 0.042, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.068, 0.072, 0.010, 1, 2.8));

  for (let li = 0; li < rosetteYs.length; li++) {
    const ly = rosetteYs[li];
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const ledger = markNamedPart(makeMesh(`scaff_ledger_${fTag}_${li + 1}`, ledgerGeo, matSteel));
      ledger.position.set(0, ly, sz * L.halfD);
      animGroup.add(ledger);

      for (const sx of [-1, 1]) {
        const coupler = makeMesh(`scaff_coupler_${sx > 0 ? 'l' : 'r'}_${fTag}_${li + 1}`, clampGeo, matClamp);
        coupler.position.set(sx * L.postX, ly, sz * L.halfD);
        animGroup.add(coupler);
      }
    }

    for (const sx of [-1, 1]) {
      const transom = makeStrutBetween(
        `scaff_transom_${sx > 0 ? 'l' : 'r'}_${li + 1}`,
        [sx * L.postX, ly, -L.halfD],
        [sx * L.postX, ly, L.halfD],
        0.020,
        matSteel,
        { embed: 0.016, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(transom);
    }
  }
  ledgerGeo.dispose(); clampGeo.dispose();

  // Rear Diagonal X-Bracing (Z-offset by 0.036m to guarantee zero coplanar crossing)
  const braceZ1 = -L.halfD - 0.028;
  const braceZ2 = -L.halfD - 0.064;
  makeStrutBetween('scaff_rear_brace_1', [-L.postX, L.botLedgerY, braceZ1], [L.postX, L.topLedgerY, braceZ1], 0.017, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
  makeStrutBetween('scaff_rear_brace_2', [L.postX, L.botLedgerY, braceZ2], [-L.postX, L.topLedgerY, braceZ2], 0.017, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });

  const braceHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, 0.062, 0.010, 1, 2.6));
  const braceHub = makeMesh('scaff_brace_center_clamp', braceHubGeo, matClamp);
  braceHub.position.set(0, (L.botLedgerY + L.topLedgerY) * 0.5, (braceZ1 + braceZ2) * 0.5);
  animGroup.add(braceHub);
  braceHubGeo.dispose();

  // 3. Catwalk Deck Planks & Hazard Chevron Toeboards (1 or 2 Levels)
  const deckYs = deckLevels === 2 ? [L.botLedgerY + 0.038, L.midLedgerY + 0.038] : [L.botLedgerY + 0.038];
  const plankGeo = makeRoundedBox(L.bayW, L.deckThick, 0.19, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const treadRibGeo = makeRoundedBox(L.bayW - 0.04, 0.008, 0.022, 0.003, 1, 2.6);
  const toeGeo = makeRoundedBox(L.bayW, L.toeH, 0.024, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });

  const matHazardStripe = makeCanvasDecal('mat_toeboard_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5B022';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.8, 0);
      ctx2d.lineTo(x + h * 0.8, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1C1F24';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  }, { width: 256, height: 64, roughness: 0.68, metalness: 0.04, transparent: false });

  for (let di = 0; di < deckYs.length; di++) {
    const dy = deckYs[di];
    for (const [pi, pz] of [[1, -0.105], [2, 0.105]]) {
      const plank = markNamedPart(makeMesh(`scaff_deck_plank_${di + 1}_${pi}`, plankGeo, matDeck));
      plank.position.set(0, dy, pz);
      animGroup.add(plank);

      const rib = makeMesh(`scaff_deck_tread_${di + 1}_${pi}`, treadRibGeo, matClamp);
      rib.position.set(0, dy + L.deckThick * 0.5 + 0.003, pz);
      animGroup.add(rib);
    }

    const frontToe = markNamedPart(makeMesh(`scaff_toeboard_f_${di + 1}`, toeGeo, matToeboard));
    frontToe.position.set(0, dy + L.deckThick * 0.5 + L.toeH * 0.5, L.halfD - 0.022);
    animGroup.add(frontToe);

    mountSurfaceDecal(`scaff_toe_decal_f_${di + 1}`, frontToe, matHazardStripe, [1.68, L.toeH * 0.78], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const rearToe = makeMesh(`scaff_toeboard_b_${di + 1}`, toeGeo, matToeboard);
    rearToe.position.set(0, dy + L.deckThick * 0.5 + L.toeH * 0.5, -L.halfD + 0.022);
    animGroup.add(rearToe);
  }
  plankGeo.dispose(); treadRibGeo.dispose(); toeGeo.dispose();

  // 4. Woven Safety Debris Netting Curtain + Reinforced Hem Straps + Fastener Toggles
  const netBotY = L.botLedgerY + 0.04;
  const netTopY = L.topLedgerY + 0.02;
  const netH = netTopY - netBotY;
  const netW = 1.84;
  const netGeo = makeSubdividedSheet(netW, netH, 0.006, {
    segX: 12, segY: 14, curveZ: 0.022, pleatAmp: 0.012, pleatCount: 4, centered: true
  });
  const netMesh = markNamedPart(makeMesh('scaff_safety_net_curtain', netGeo, matNet));
  netMesh.position.set(0, netBotY + netH * 0.5, L.netZ);
  netMesh.receiveShadow = false;
  animGroup.add(netMesh);
  netGeo.dispose();

  const hHemGeo = makeRoundedBox(netW + 0.02, 0.046, 0.018, 0.005, 1, 2.5);
  for (const [hi, hy] of [[1, netBotY + 0.016], [2, netTopY - 0.016], [3, L.midLedgerY]]) {
    const hem = makeMesh(`scaff_net_hem_h_${hi}`, hHemGeo, matHem);
    hem.position.set(0, hy, L.netZ + 0.004);
    animGroup.add(hem);
  }
  hHemGeo.dispose();

  const vHemGeo = makeRoundedBox(0.042, netH, 0.018, 0.005, 1, 2.5);
  for (const sx of [-1, 1]) {
    const vHem = makeMesh(`scaff_net_hem_v_${sx > 0 ? 'l' : 'r'}`, vHemGeo, matHem);
    vHem.position.set(sx * (netW * 0.5 - 0.012), netBotY + netH * 0.5, L.netZ + 0.004);
    animGroup.add(vHem);
  }
  vHemGeo.dispose();

  // Chunky Tie-Down Clasp Loops bridging netting hem to front standards & ledgers
  const tieGeo = new THREE.TorusGeometry(0.028, 0.007, 6, 10);
  const tieYs = [netBotY + 0.06, (netBotY + L.midLedgerY) * 0.5, L.midLedgerY, (L.midLedgerY + netTopY) * 0.5, netTopY - 0.05];
  for (const sx of [-1, 1]) {
    for (let ti = 0; ti < tieYs.length; ti++) {
      const tie = makeMesh(`scaff_net_tie_${sx > 0 ? 'l' : 'r'}_${ti + 1}`, tieGeo, matCap);
      tie.position.set(sx * L.postX, tieYs[ti], L.halfD + 0.022);
      tie.rotation.x = Math.PI * 0.5;
      animGroup.add(tie);
    }
  }
  for (const tx of [-0.52, 0, 0.52]) {
    const topTie = makeMesh(`scaff_top_tie_${Math.round((tx + 1) * 10)}`, tieGeo, matCap);
    topTie.position.set(tx, L.topLedgerY, L.halfD + 0.022);
    topTie.rotation.y = Math.PI * 0.5;
    animGroup.add(topTie);
  }
  tieGeo.dispose();

  // Lower Debris Deflector Apron & Gusset Brackets (Front-Bottom)
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.016, 0.14, 0.004, 1, 2.6));
  const apron = markNamedPart(makeMesh('scaff_debris_apron', apronGeo, matDeck));
  apron.position.set(0, L.botLedgerY + 0.02, L.halfD + 0.075);
  apron.rotation.x = -0.38;
  animGroup.add(apron);
  apronGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.12, 0.04], [0.12, 0.01], [0, -0.05]],
    0.024, 0.004, { axis: 'x', cornerRadius: 0.004 }
  ));
  for (const gx of [-0.66, 0.66]) {
    const gusset = makeMesh(`scaff_apron_gusset_${gx > 0 ? 'l' : 'r'}`, gussetGeo, matClamp);
    gusset.position.set(gx, L.botLedgerY, L.halfD + 0.012);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Rear-Left Story Detail: Steel J-Hook & Coiled Safety Lanyard
  const hookGeo = makeTaperedTube([[0, 0, 0], [0, 0, -0.055], [0, -0.045, -0.070], [0, -0.015, -0.095]], 0.008, 10, 6);
  const hook = makeMesh('scaff_rear_tool_hook', hookGeo, matClamp);
  hook.position.set(L.postX, L.midLedgerY - 0.14, -L.halfD - 0.018);
  animGroup.add(hook);
  hookGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.068, 0.013, 8, 16);
  const coil = markNamedPart(makeMesh('scaff_safety_lanyard_coil', coilGeo, matRope));
  coil.position.set(L.postX, L.midLedgerY - 0.23, -L.halfD - 0.088);
  animGroup.add(coil);
  coilGeo.dispose();

  // 5. Optional Asymmetric Warning Signboard + Top Solar Hazard Strobe Beacon
  if (hasWarningSignAndBeacon) {
    const signX = -0.34;
    const signY = Math.min(L.topLedgerY - 0.36, L.midLedgerY + 0.42);
    const signZ = L.netZ + 0.044;
    const signW = 0.56;
    const signH = 0.36;

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022, 0.008, 1, 2.8));
    const signPlate = markNamedPart(makeMesh('scaff_warning_sign_plate', signPlateGeo, matSteel));
    signPlate.position.set(signX, signY, signZ);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_scaff_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(14, 14, w - 28, 44);
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, 37, w - 44);
      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('OVERHEAD WORK', w * 0.5, 92, w - 36);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('HARD HAT REQUIRED', w * 0.5, 128, w - 36);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.06, transparent: false });

    mountSurfaceDecal('scaff_warning_sign_graphic', signPlate, matSignDecal, [signW * 0.92, signH * 0.90], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Twin Steel Mounting Struts bridging signboard back to the front ledger
    for (const sxOff of [-0.18, 0.18]) {
      makeStrutBetween(
        `scaff_sign_strut_${sxOff > 0 ? 'l' : 'r'}`,
        [signX + sxOff, signY, signZ - 0.008],
        [signX + sxOff, L.midLedgerY, L.halfD],
        0.011,
        matClamp,
        { embed: 0.012, radialSeg: 6, parent: animGroup }
      );
    }

    // Top Left-Front Solar Hazard Strobe Beacon
    const bX = L.postX;
    const bY = L.bayH;
    const bZ = L.halfD;

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.044, 0], [0.044, 0.045], [0.056, 0.052], [0.056, 0.088], [0, 0.088]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('scaff_beacon_housing', beaconBaseGeo, matClamp));
    beaconBase.position.set(bX, bY - 0.012, bZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [0.046, 0], [0.046, 0.065], [0.036, 0.105], [0.016, 0.122], [0, 0.126]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('scaff_beacon_dome', domeGeo, matBeacon, false));
    beaconDome.position.set(bX, bY + 0.072, bZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    // Protective Wire Guard Hoops around Beacon Dome
    const guardArchGeo = makeTaperedTube([
      [-0.052, 0, 0], [-0.054, 0.075, 0], [-0.032, 0.132, 0],
      [0, 0.146, 0], [0.032, 0.132, 0], [0.054, 0.075, 0], [0.052, 0, 0]
    ], 0.0055, 14, 6);
    for (const [gi, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const guard = makeMesh(`scaff_beacon_guard_${gi}`, guardArchGeo, matSteel);
      guard.position.set(bX, bY + 0.072, bZ);
      guard.rotation.y = rotY;
      animGroup.add(guard);
    }
    guardArchGeo.dispose();

    // Mini Side-Mounted Solar Charger Panel
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.014, 0.085, 0.003, 1, 2.8));
    const solarFrame = makeMesh('scaff_beacon_solar_frame', solarFrameGeo, matClamp);
    solarFrame.position.set(bX - 0.085, bY + 0.055, bZ);
    solarFrame.rotation.z = 0.28;
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarCellGeo = makeRoundedBox(0.084, 0.006, 0.070, 0.002, 1, 2.8);
    const solarCell = makeMesh('scaff_beacon_solar_cell', solarCellGeo, matSolar);
    solarCell.position.set(bX - 0.087, bY + 0.064, bZ);
    solarCell.rotation.z = 0.28;
    animGroup.add(solarCell);
    solarCellGeo.dispose();

    makeStrutBetween('scaff_solar_arm', [bX - 0.036, bY + 0.042, bZ], [bX - 0.085, bY + 0.052, bZ], 0.009, matClamp, { embed: 0.01, radialSeg: 6, parent: animGroup });
  }

  // 6. Standard Modular 2m Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.bayH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

  addAutoCollider(animGroup, {
    name: 'col_scaffolding_bay',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}