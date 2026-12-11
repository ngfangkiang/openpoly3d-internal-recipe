// Asset: steel_bollard_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'steel_bollard_barrier',
  name: 'Steel Bollard Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'customizable_colorway'],
  sceneTags: ['urban', 'barrier', 'bollard', 'steel', 'fence', 'security', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular boundary mating face at X = -1.0m',
    snap_right: 'Right 2.0m modular boundary mating face at X = +1.0m'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'civic_steel', 'tactical_dark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.15,
      step: 0.10
    },
    bollardCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    barrierStyle: {
      type: 'select',
      group: 'structure',
      default: 'chain_linked',
      options: ['chain_linked', 'guard_rail', 'standalone']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Chain Bollards',
      values: { colorway: 'hazard_yellow', accentColor: '', bollardHeight: 0.95, bollardCount: 3, barrierStyle: 'chain_linked', nightMode: false }
    },
    compact_min: {
      label: 'Low Civic Twin Posts',
      values: { colorway: 'civic_steel', accentColor: '', bollardHeight: 0.75, bollardCount: 2, barrierStyle: 'standalone', nightMode: false }
    },
    grand_max: {
      label: 'Tall Guard-Rail Barrier',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bollardHeight: 1.15, bollardCount: 3, barrierStyle: 'guard_rail', nightMode: false }
    },
    night_or_state: {
      label: 'Night Tactical Perimeter',
      values: { colorway: 'tactical_dark', accentColor: '#00E5FF', bollardHeight: 1.05, bollardCount: 3, barrierStyle: 'chain_linked', nightMode: true }
    },
    alt_silhouette: {
      label: 'Twin Rail Security Gate',
      values: { colorway: 'civic_steel', accentColor: '#FF3B6B', bollardHeight: 0.85, bollardCount: 2, barrierStyle: 'guard_rail', nightMode: false }
    }
  },
  relatedAssets: [
    'modular_chainlink_fence',
    'concrete_jersey_barrier',
    'security_checkpoint_gate',
    'street_traffic_cone_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'civic_steel', 'tactical_dark'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.75, 1.15, 0.95);
  const bollardCount = clampInt(options.bollardCount, 2, 3, 3);
  const barrierStyle = pick(options.barrierStyle, ['chain_linked', 'guard_rail', 'standalone'], 'chain_linked');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, bollardCount, barrierStyle, nightMode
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
    hazard_yellow: {
      body: '#E8A825',
      steel: '#B4C0CC',
      darkMetal: '#373F4A',
      concrete: '#7B828C',
      stripe: '#262B33',
      rubber: '#2B3038',
      led: '#FF9E2C'
    },
    civic_steel: {
      body: '#9AA8B8',
      steel: '#C5D0DC',
      darkMetal: '#3B4450',
      concrete: '#848B94',
      stripe: '#D9433B',
      rubber: '#2E343D',
      led: '#00E5FF'
    },
    tactical_dark: {
      body: '#3C4452',
      steel: '#8C99A8',
      darkMetal: '#262C35',
      concrete: '#626873',
      stripe: '#E8A825',
      rubber: '#232830',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const L = strictLayout({
    tileW: 2.0,
    curbH: 0.14,
    curbD: 0.44,
    deckH: 0.018,
    flangeH: 0.028,
    rFlange: 0.132,
    rShaft: 0.082,
    rCollar: 0.098,
    rBolt: 0.013,
    rChain: 0.014,
    rRail: 0.024,
    totalH: bollardHeight,
    postBaseY: 0.158,
    postH: bollardHeight - 0.158,
    bollardCount,
    spanX: bollardCount === 3 ? 0.68 : 0.56
  });

  const bollardXs = L.bollardCount === 3 ? [-L.spanX, 0, L.spanX] : [-L.spanX, L.spanX];

  const matConcrete = makeMat('mat_bollard_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.curbH]
  });
  const matRubber = makeMat('mat_bollard_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'panel_lines',
    aoYRange: [0, L.totalH]
  });
  const matSteel = makeMat('mat_bollard_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoYRange: [0, L.totalH]
  });
  const matDarkMetal = makeMat('mat_bollard_iron', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    aoYRange: [0, L.totalH]
  });
  const matStripe = makeMat('mat_bollard_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.44,
    metalness: 0.08
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const glow = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_concrete) matByName.mat_bollard_concrete.color.set(p.concrete);
    if (matByName.mat_bollard_rubber) matByName.mat_bollard_rubber.color.set(p.rubber);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_steel) matByName.mat_bollard_steel.color.set(p.steel);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.darkMetal);
    if (matByName.mat_bollard_stripe) matByName.mat_bollard_stripe.color.set(p.stripe);
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(glow);
      setDayEmissive(matByName.mat_bollard_led, glow, 0.22);
      setNightEmissive(matByName.mat_bollard_led, glow, 1.45);
    }
  });

  // 1. Primary 2.000m grid-locked curb base (flat x = +-1.000m mating faces)
  const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.016, {
    segments: 2,
    smoothness: roleProfile.smoothness || 2.5,
    flatAxes: ['x']
  });
  const curbBase = markNamedPart(makeMesh('curb_base', curbGeo, matConcrete));
  curbBase.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbBase);
  curbGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.024, L.deckH, L.curbD - 0.044, 0.008, 1, 2.6));
  const curbDeck = markNamedPart(makeMesh('curb_top_plate', deckGeo, matDarkMetal));
  curbDeck.position.set(0, L.curbH + L.deckH * 0.5, 0);
  animGroup.add(curbDeck);
  deckGeo.dispose();

  // Split front & rear impact bumpers leaving center bay clear for hazard stencil decals
  const bumperGeo = makeRoundedBox(0.64, 0.062, 0.032, 0.010, 1, 2.5);
  const reflectorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.038, 0.022, 0.006, 1, 2.6));
  const reflectorLensGeo = makeRoundedBox(0.064, 0.020, 0.014, 0.004, 1, 2.4);

  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bumper = makeMesh(`curb_bumper_${faceTag}_${sideTag}`, bumperGeo, matRubber);
      bumper.position.set(sx * 0.62, L.curbH * 0.52, sz * (L.curbD * 0.5 + 0.004));
      animGroup.add(bumper);

      const housing = makeMesh(`curb_reflector_housing_${faceTag}_${sideTag}`, reflectorHousingGeo, matDarkMetal);
      housing.position.set(sx * 0.62, L.curbH * 0.52, sz * (L.curbD * 0.5 + 0.018));
      animGroup.add(housing);

      const lens = makeMesh(`curb_reflector_lens_${faceTag}_${sideTag}`, reflectorLensGeo, matLed, false);
      lens.position.set(sx * 0.62, L.curbH * 0.52, sz * (L.curbD * 0.5 + 0.026));
      animGroup.add(lens);
    }
  }
  bumperGeo.dispose();
  reflectorHousingGeo.dispose();
  reflectorLensGeo.dispose();

  // Curb drainage recesses and deck anchor bolts
  const drainGeo = makeRecessedPanel(0.18, 0.024, 0.14, 0.022, 0.014, 0.004, { upAxis: '+y' });
  const deckBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.85, L.rBolt * 0.85, 0.016, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const drain = makeMesh(`curb_drain_${tag}`, drainGeo, matSteel);
    drain.position.set(sx * 0.88, L.curbH + L.deckH + 0.002, 0);
    animGroup.add(drain);

    for (const sz of [-1, 1]) {
      const dBolt = makeMesh(`curb_deck_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, deckBoltGeo, matSteel);
      dBolt.position.set(sx * 0.94, L.curbH + L.deckH + 0.004, sz * 0.155);
      animGroup.add(dBolt);
    }
  }
  drainGeo.dispose();
  deckBoltGeo.dispose();

  // Front and rear curb hazard stencil decals
  const matCurbDecal = makeCanvasDecal('mat_curb_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24 + 2, h * 0.18 + 2, w * 0.52 - 4, h * 0.64 - 4);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE 04', w * 0.5, h * 0.52, w * 0.44);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.12 });

  mountSurfaceDecal('curb_stencil_front', curbBase, matCurbDecal, [0.42, 0.072], {
    face: '+z',
    offsetUV: [0, 0.002],
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('curb_stencil_back', curbBase, matCurbDecal, [0.42, 0.072], {
    face: '-z',
    offsetUV: [0, 0.002],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Sculpted Steel Bollards (Primary -> Secondary -> Tertiary)
  const latheSeg = lodSeg(18, 12);
  const hPost = L.postH;
  const ledY0 = hPost * 0.77;
  const ledY1 = hPost * 0.83;
  const stripeY0 = hPost * 0.56;
  const stripeY1 = hPost * 0.68;

  // Watertight sculpted bollard shaft with recessed LED groove and domed crown
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft + 0.010, 0],
    [L.rShaft + 0.010, 0.032],
    [L.rShaft, 0.052],
    [L.rShaft, ledY0 - 0.008],
    [L.rShaft - 0.009, ledY0],
    [L.rShaft - 0.009, ledY1],
    [L.rShaft, ledY1 + 0.008],
    [L.rShaft, hPost - 0.068],
    [L.rShaft - 0.008, hPost - 0.048],
    [L.rShaft - 0.024, hPost - 0.024],
    [L.rShaft * 0.42, hPost - 0.006],
    [0, hPost]
  ], latheSeg, null, 34);

  // Heavy lower impact collar
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar, 0.058],
    [L.rCollar - 0.008, 0.078],
    [L.rShaft - 0.002, 0.088],
    [0, 0.088]
  ], latheSeg, null, 30));

  // Stepped high-visibility reflective safety band
  const stripeGeo = makeLatheProfile([
    [0, stripeY0],
    [L.rShaft + 0.003, stripeY0],
    [L.rShaft + 0.006, stripeY0 + 0.008],
    [L.rShaft + 0.006, stripeY1 - 0.008],
    [L.rShaft + 0.003, stripeY1],
    [0, stripeY1]
  ], latheSeg, null, 28);

  // Recessed glowing LED status ring nestled inside shaft groove
  const ledRingGeo = makeLatheProfile([
    [0, ledY0 + 0.004],
    [L.rShaft - 0.001, ledY0 + 0.004],
    [L.rShaft + 0.002, (ledY0 + ledY1) * 0.5],
    [L.rShaft - 0.001, ledY1 - 0.004],
    [0, ledY1 - 0.004]
  ], latheSeg, null, 35);

  // Brushed stainless crown cap bezel
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, hPost - 0.062],
    [L.rShaft + 0.005, hPost - 0.062],
    [L.rShaft + 0.005, hPost - 0.046],
    [L.rShaft - 0.012, hPost - 0.022],
    [L.rShaft * 0.46, hPost - 0.004],
    [0, hPost + 0.002]
  ], latheSeg, null, 32));

  // Octagonal beveled steel base flange
  const octPts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rFlange, Math.sin(a) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.flangeH, 0.006, {
    axis: 'y',
    cornerRadius: 0.010,
    bevelSegments: 2
  }));

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
  const eyeletGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 12);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.048, 0], [0.006, 0.082], [0, 0.082]
  ], 0.018, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  const liftRingGeo = new THREE.TorusGeometry(0.026, 0.0065, 6, 12);

  for (let i = 0; i < bollardXs.length; i++) {
    const bx = bollardXs[i];
    const idx = i + 1;

    const flange = markNamedPart(makeMesh(`bollard_flange_${idx}`, flangeGeo, matDarkMetal));
    flange.position.set(bx, L.postBaseY + L.flangeH * 0.5 - 0.006, 0);
    animGroup.add(flange);

    const collar = makeMesh(`bollard_collar_${idx}`, collarGeo, matDarkMetal);
    collar.position.set(bx, L.postBaseY + L.flangeH - 0.010, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`bollard_post_${idx}`, shaftGeo, matBody));
    post.position.set(bx, L.postBaseY, 0);
    animGroup.add(post);

    const stripe = makeMesh(`bollard_stripe_${idx}`, stripeGeo, matStripe);
    stripe.position.set(bx, L.postBaseY, 0);
    animGroup.add(stripe);

    const ledRing = makeMesh(`bollard_led_ring_${idx}`, ledRingGeo, matLed, false);
    ledRing.position.set(bx, L.postBaseY, 0);
    animGroup.add(ledRing);

    const cap = makeMesh(`bollard_cap_${idx}`, capGeo, matSteel);
    cap.position.set(bx, L.postBaseY, 0);
    animGroup.add(cap);

    // 4 chunky hex anchor bolts per base flange
    for (let b = 0; b < 4; b++) {
      const ba = (b * Math.PI * 0.5) + Math.PI * 0.25;
      const rBoltRing = L.rFlange - 0.026;
      const bolt = makeMesh(`bollard_bolt_${idx}_${b + 1}`, boltGeo, matSteel);
      bolt.position.set(bx + Math.cos(ba) * rBoltRing, L.postBaseY + L.flangeH + 0.004, Math.sin(ba) * rBoltRing);
      animGroup.add(bolt);
    }

    if (barrierStyle === 'standalone') {
      // Heavy anti-ram base reinforcement gussets and top lifting ring
      for (const gsgn of [-1, 1]) {
        const gusset = makeMesh(`bollard_gusset_${idx}_${gsgn > 0 ? 'l' : 'r'}`, gussetGeo, matSteel);
        gusset.position.set(bx + gsgn * (L.rShaft - 0.004), L.postBaseY + L.flangeH - 0.006, 0);
        if (gsgn < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
      }
      const liftRing = makeMesh(`bollard_lift_ring_${idx}`, liftRingGeo, matSteel);
      liftRing.position.set(bx, L.totalH + 0.014, 0);
      animGroup.add(liftRing);
    }
  }

  // 3. Barrier Interconnects (Chain-Linked vs Dual Guard Rail)
  if (barrierStyle === 'chain_linked') {
    const chainY = L.postBaseY + hPost * 0.69;
    const sagDrop = 0.14;
    const shackleGeo = new THREE.TorusGeometry(0.018, 0.006, 6, 10);

    for (let i = 0; i < bollardXs.length - 1; i++) {
      const xA = bollardXs[i] + L.rShaft + 0.016;
      const xB = bollardXs[i + 1] - L.rShaft - 0.016;
      const xMid = (xA + xB) * 0.5;
      const span = xB - xA;

      const eyeA = makeMesh(`bollard_eyelet_${i + 1}_r`, eyeletGeo, matSteel);
      eyeA.position.set(bollardXs[i] + L.rShaft + 0.006, chainY, 0);
      const eyeB = makeMesh(`bollard_eyelet_${i + 2}_l`, eyeletGeo, matSteel);
      eyeB.position.set(bollardXs[i + 1] - L.rShaft - 0.006, chainY, 0);
      animGroup.add(eyeA, eyeB);

      const pts = [
        [xA, chainY, 0],
        [xA + span * 0.25, chainY - sagDrop * 0.72, 0],
        [xMid, chainY - sagDrop, 0],
        [xA + span * 0.75, chainY - sagDrop * 0.72, 0],
        [xB, chainY, 0]
      ];
      const chainGeo = makeTaperedTube(pts, L.rChain, {
        tubularSeg: lodSeg(16, 10),
        radialSeg: 8,
        profile: 'round'
      });
      const chainMesh = markNamedPart(makeMesh(`barrier_chain_${i + 1}`, chainGeo, matSteel));
      animGroup.add(chainMesh);
      chainGeo.dispose();

      // Chunky periodic link collars along the catenary chain
      const linkCollarGeo = new THREE.TorusGeometry(L.rChain * 1.15, 0.0065, 6, 10);
      for (const [li, frac] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
        const lx = xA + span * frac;
        const dy = 4 * frac * (1 - frac) * sagDrop;
        const linkRing = makeMesh(`barrier_chain_link_${i + 1}_${li}`, linkCollarGeo, matDarkMetal);
        linkRing.position.set(lx, chainY - dy, 0);
        linkRing.rotation.y = Math.PI * 0.5;
        animGroup.add(linkRing);
      }
      linkCollarGeo.dispose();

      const shackleA = makeMesh(`barrier_shackle_${i + 1}_a`, shackleGeo, matDarkMetal);
      shackleA.position.set(xA + 0.006, chainY - 0.008, 0);
      const shackleB = makeMesh(`barrier_shackle_${i + 1}_b`, shackleGeo, matDarkMetal);
      shackleB.position.set(xB - 0.006, chainY - 0.008, 0);
      animGroup.add(shackleA, shackleB);
    }
    shackleGeo.dispose();
  } else if (barrierStyle === 'guard_rail') {
    const railTopY = L.postBaseY + hPost * 0.70;
    const railBotY = L.postBaseY + hPost * 0.34;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.068, 0.072, 0.008, 1, 2.5));

    for (let i = 0; i < bollardXs.length - 1; i++) {
      const xA = bollardXs[i] + L.rShaft - 0.010;
      const xB = bollardXs[i + 1] - L.rShaft + 0.010;

      for (const [rTag, ry] of [['top', railTopY], ['bot', railBotY]]) {
        const railGeo = makeTaperedTube([[xA, ry, 0], [xB, ry, 0]], L.rRail, {
          tubularSeg: 6,
          radialSeg: lodSeg(12, 8),
          profile: 'round'
        });
        const railMesh = markNamedPart(makeMesh(`barrier_rail_${rTag}_${i + 1}`, railGeo, matSteel));
        animGroup.add(railMesh);
        railGeo.dispose();

        const clampA = makeMesh(`barrier_clamp_${rTag}_${i + 1}_a`, clampGeo, matDarkMetal);
        clampA.position.set(bollardXs[i] + L.rShaft + 0.014, ry, 0);
        const clampB = makeMesh(`barrier_clamp_${rTag}_${i + 1}_b`, clampGeo, matDarkMetal);
        clampB.position.set(bollardXs[i + 1] - L.rShaft - 0.014, ry, 0);
        animGroup.add(clampA, clampB);
      }
    }
    clampGeo.dispose();

    // Central welded warning sign plate mounted on the guard rail span
    const signX = bollardCount === 3 ? -L.spanX * 0.5 : 0;
    const signY = (railTopY + railBotY) * 0.5;
    const signW = bollardCount === 3 ? 0.34 : 0.48;
    const signH = Math.max(0.18, (railTopY - railBotY) * 0.72);
    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022, 0.008, 1, 2.6));
    const signPlate = markNamedPart(makeMesh('barrier_sign_plate', signPlateGeo, matDarkMetal));
    signPlate.position.set(signX, signY, 0);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8A825';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(24, 24, w - 48, h * 0.36);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, 24 + h * 0.18, w - 72);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('NO VEHICLES', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

    mountSurfaceDecal('barrier_sign_front', signPlate, matSignDecal, [signW - 0.028, signH - 0.028], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('barrier_sign_back', signPlate, matSignDecal, [signW - 0.028, signH - 0.028], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  shaftGeo.dispose();
  collarGeo.dispose();
  stripeGeo.dispose();
  ledRingGeo.dispose();
  capGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();
  eyeletGeo.dispose();
  gussetGeo.dispose();
  liftRingGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addAutoCollider(animGroup, {
    name: 'col_bollard_barrier',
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