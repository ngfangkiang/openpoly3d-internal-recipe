// Asset: excavation_shoring_box | Pack: construction | OpenPoly3D V1.0 Recipe
// Heavy-duty steel excavation trench shoring box with telescopic pinned spreaders,
// hydraulic pressure-lock handwheel (rotor_pivot), strobe beacon, ladder, and end shield.

export const meta = {
  id: 'excavation_shoring_box',
  name: 'Excavation Shoring Box',
  pack: 'construction',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'walkable_trench'],
  sceneTags: ['construction', 'excavation', 'shoring', 'trench', 'shield', 'civil', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Front trench opening (+Z) for chaining adjacent shoring boxes or utility pipes',
    port_b: 'Rear trench opening (-Z) for chaining adjacent shoring boxes or utility pipes',
    top_stack: 'Top center rigging envelope for stacking upper extension boxes or site beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cat_yellow',
      options: ['cat_yellow', 'safety_orange', 'heavy_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trenchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.35,
      step: 0.10
    },
    hasAccessLadder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEndShield: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Standard Yellow Trench Box',
      values: { colorway: 'cat_yellow', accentColor: '', trenchWidth: 1.65, hasAccessLadder: true, hasEndShield: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Utility Shield',
      values: { colorway: 'safety_orange', accentColor: '', trenchWidth: 1.25, hasAccessLadder: false, hasEndShield: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Deep-Pit Shoring Box',
      values: { colorway: 'heavy_cobalt', accentColor: '', trenchWidth: 2.25, hasAccessLadder: true, hasEndShield: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Active Trench',
      values: { colorway: 'cat_yellow', accentColor: '#FF9E2C', trenchWidth: 1.75, hasAccessLadder: true, hasEndShield: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dead-End Orange Pit Shield',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', trenchWidth: 1.95, hasAccessLadder: false, hasEndShield: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'excavator_hydraulic_bucket',
    'trench_plate_crossing',
    'construction_site_generator',
    'mobile_light_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cat_yellow', 'safety_orange', 'heavy_cobalt'], 'cat_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trenchWidth = clamp(options.trenchWidth, 1.25, 2.35, 1.65);
  const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
  const hasEndShield = Boolean(options.hasEndShield);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trenchWidth, hasAccessLadder, hasEndShield, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cat_yellow:    { panel: '#E5A924', frame: '#343B44', shoe: '#252930', chrome: '#C8D3DF', pin: '#D4A24C', glow: '#FF9E2C' },
    safety_orange: { panel: '#D95B26', frame: '#2E343D', shoe: '#22262C', chrome: '#BCC8D4', pin: '#E5B84B', glow: '#00E5FF' },
    heavy_cobalt:  { panel: '#2B62A8', frame: '#3A414A', shoe: '#242930', chrome: '#CFD9E4', pin: '#F2B83B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cat_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxL = 2.60 * S;
  const boxH = 1.92 * S;
  const trenchW = trenchWidth * S;
  const wallT = 0.14 * S;
  const wallCenterX = trenchW * 0.5 + wallT * 0.5;
  const shoeH = 0.16 * S;
  const capH = 0.10 * S;
  const panelH = boxH - shoeH - capH + 0.02 * S;
  const panelCenterY = shoeH + (boxH - shoeH - capH) * 0.5;
  const spreaderZ = boxL * 0.38;
  const spreaderYBot = shoeH + 0.34 * S;
  const spreaderYTop = boxH - capH - 0.30 * S;
  const rSleeve = 0.095 * S;
  const rSpreader = 0.068 * S;
  const rPin = 0.020 * S;
  const rWheel = 0.135 * S;
  const rGauge = 0.078 * S;
  const rBeacon = 0.068 * S;
  const rShackle = 0.056 * S;
  const rRung = 0.017 * S;

  const L = strictLayout({
    S, boxL, boxH, trenchW, wallT, wallCenterX, shoeH, capH, panelH, panelCenterY,
    spreaderZ, spreaderYBot, spreaderYTop,
    rSleeve, rSpreader, rPin, rWheel, rGauge, rBeacon, rShackle, rRung,
    smooth: roleProfile.smoothness || 2.5
  });

  const matPanel = makeMat('mat_shoring_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.65,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_shoring_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matShoe = makeMat('mat_shoring_shoe', 'stone_mineral', {
    color: pal.shoe, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_shoring_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPin = makeMat('mat_shoring_pin', 'metal_hardware', {
    color: pal.pin, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheel = makeMat('mat_shoring_wheel', 'metal_hardware', {
    color: pal.pin, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matBeacon = makeMat('mat_shoring_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_shoring_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2026';
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.75, 0);
      ctx2d.lineTo(x + h * 0.75, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.22 + 3, h * 0.22 + 3, w * 0.56 - 6, h * 0.56 - 6);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHORING SHIELD', w * 0.5, h * 0.5, w * 0.50);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

  const matSpecDecal = makeCanvasDecal('mat_shoring_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX DEPTH 6.0M', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SWL 45 kPa • OSHA', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  const matGaugeDecal = makeCanvasDecal('mat_shoring_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, Math.PI * 0.80, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, Math.PI * 1.75, Math.PI * 2.20);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.20, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cat_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shoring_panel) matByName.mat_shoring_panel.color.set(p.panel);
    if (matByName.mat_shoring_frame) matByName.mat_shoring_frame.color.set(p.frame);
    if (matByName.mat_shoring_shoe) matByName.mat_shoring_shoe.color.set(p.shoe);
    if (matByName.mat_shoring_chrome) matByName.mat_shoring_chrome.color.set(p.chrome);
    if (matByName.mat_shoring_pin) matByName.mat_shoring_pin.color.set(p.pin);
    if (matByName.mat_shoring_wheel) matByName.mat_shoring_wheel.color.set(p.pin);
    if (matByName.mat_shoring_beacon) {
      matByName.mat_shoring_beacon.color.set(g);
      setDayEmissive(matByName.mat_shoring_beacon, g, 0.32);
      setNightEmissive(matByName.mat_shoring_beacon, g, 1.65);
    }
    if (matByName.mat_shoring_gauge_decal) {
      setDayEmissive(matByName.mat_shoring_gauge_decal, g, 0.22);
      setNightEmissive(matByName.mat_shoring_gauge_decal, g, 1.15);
    }
  });

  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.panelH, L.boxL - 0.04 * S, 0.018 * S, 2, L.smooth));
  const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.wallT * 0.56, L.shoeH], [L.wallT * 0.56, L.shoeH], [L.wallT * 0.42, 0.04 * S], [L.wallT * 0.16, 0], [-L.wallT * 0.16, 0], [-L.wallT * 0.42, 0.04 * S]],
    L.boxL + 0.02 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.036 * S, L.capH, L.boxL + 0.03 * S, 0.016 * S, 2, L.smooth));
  const endPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.024 * S, L.panelH - 0.01 * S, 0.088 * S, 0.014 * S, 1, L.smooth));
  const hRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.044 * S, 0.072 * S, L.boxL - 0.14 * S, 0.012 * S, 1, L.smooth));
  const vRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.032 * S, L.panelH - 0.06 * S, 0.064 * S, 0.010 * S, 1, L.smooth));
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.056 * S, 0.13 * S], [0, 0.165 * S], [-0.056 * S, 0.13 * S]],
    0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.016 * S, 8, 16);
  const boltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.6);

  const wallLeftGroup = makeGroup('shoring_wall_l_group');
  const wallRightGroup = makeGroup('shoring_wall_r_group');
  animGroup.add(wallLeftGroup, wallRightGroup);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hostGroup = sgn > 0 ? wallLeftGroup : wallRightGroup;
    const wx = sgn * L.wallCenterX;

    const panel = markNamedPart(makeMesh(`shoring_panel_${tag}`, panelGeo, matPanel));
    panel.position.set(wx, L.panelCenterY, 0);
    hostGroup.add(panel);

    const shoe = markNamedPart(makeMesh(`shoring_shoe_${tag}`, shoeGeo, matShoe));
    shoe.position.set(wx, 0, 0);
    hostGroup.add(shoe);

    const cap = markNamedPart(makeMesh(`shoring_cap_${tag}`, capGeo, matFrame));
    cap.position.set(wx, L.boxH - L.capH * 0.5, 0);
    hostGroup.add(cap);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = makeMesh(`shoring_post_${tag}_${zTag}`, endPostGeo, matFrame);
      post.position.set(wx, L.panelCenterY, sz * (L.boxL * 0.5 - 0.044 * S));
      hostGroup.add(post);

      const lug = makeMesh(`shoring_lug_${tag}_${zTag}`, lugGeo, matFrame);
      lug.position.set(wx, L.boxH - 0.015 * S, sz * (L.boxL * 0.5 - 0.18 * S));
      hostGroup.add(lug);

      const shackle = makeMesh(`shoring_shackle_${tag}_${zTag}`, shackleGeo, matChrome);
      shackle.rotation.y = Math.PI * 0.5;
      shackle.position.set(wx, L.boxH + 0.145 * S, sz * (L.boxL * 0.5 - 0.18 * S));
      hostGroup.add(shackle);

      const capBolt = makeMesh(`shoring_cap_bolt_${tag}_${zTag}`, boltGeo, matPin);
      capBolt.position.set(wx, L.boxH + 0.008 * S, sz * (L.boxL * 0.5 - 0.06 * S));
      hostGroup.add(capBolt);
    }

    for (const [rIdx, ry] of [[1, L.shoeH + 0.12 * S], [2, L.boxH - L.capH - 0.10 * S]]) {
      const hRib = makeMesh(`shoring_hrib_${tag}_${rIdx}`, hRibGeo, matFrame);
      hRib.position.set(wx, ry, 0);
      hostGroup.add(hRib);
    }
    for (const [vIdx, vz] of [[1, -L.boxL * 0.24], [2, L.boxL * 0.24]]) {
      const vRib = makeMesh(`shoring_vrib_${tag}_${vIdx}`, vRibGeo, matFrame);
      vRib.position.set(wx, L.panelCenterY, vz);
      hostGroup.add(vRib);
    }

    mountSurfaceDecal(`shoring_hazard_${tag}`, panel, matHazardDecal, [0.96 * S, 0.22 * S], {
      face: sgn > 0 ? '+x' : '-x',
      offsetUV: [0, L.panelH * 0.26],
      surfaceOffset: 0.005 * S,
      parent: hostGroup
    });
    mountSurfaceDecal(`shoring_spec_${tag}`, panel, matSpecDecal, [0.54 * S, 0.26 * S], {
      face: sgn > 0 ? '+x' : '-x',
      offsetUV: [0, -0.04 * S],
      surfaceOffset: 0.005 * S,
      parent: hostGroup
    });
  }
  panelGeo.dispose(); shoeGeo.dispose(); capGeo.dispose(); endPostGeo.dispose();
  hRibGeo.dispose(); vRibGeo.dispose(); lugGeo.dispose(); shackleGeo.dispose(); boltGeo.dispose();

  const sleeveLen = 0.26 * S;
  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rSleeve * 1.24, 0], [L.rSleeve * 1.24, 0.045 * S],
    [L.rSleeve, 0.055 * S], [L.rSleeve, sleeveLen], [L.rSleeve * 0.82, sleeveLen], [0, sleeveLen]
  ], 14);
  const innerSpan = L.trenchW - 0.14 * S;
  const pipeGeo = makeLatheProfile([
    [0, -innerSpan * 0.5], [L.rSpreader, -innerSpan * 0.5],
    [L.rSpreader, innerSpan * 0.5], [0, innerSpan * 0.5]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rSleeve * 1.12, -0.036 * S],
    [L.rSleeve * 1.12, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const pinGeo = makeLatheProfile([
    [0, -L.rSleeve * 1.38], [L.rPin, -L.rSleeve * 1.38],
    [L.rPin, L.rSleeve * 1.28], [L.rPin * 1.65, L.rSleeve * 1.32],
    [L.rPin * 1.65, L.rSleeve * 1.56], [0, L.rSleeve * 1.56]
  ], 10);

  let spIdx = 0;
  for (const sz of [-1, 1]) {
    for (const [tier, sy] of [['bot', L.spreaderYBot], ['top', L.spreaderYTop]]) {
      spIdx += 1;
      const pz = sz * L.spreaderZ;
      const pipe = markNamedPart(makeMesh(`shoring_spreader_pipe_${spIdx}_${tier}`, pipeGeo, matChrome));
      pipe.rotation.z = -Math.PI * 0.5;
      pipe.position.set(0, sy, pz);
      animGroup.add(pipe);

      for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const innerFaceX = sgn * (L.trenchW * 0.5 + 0.02 * S);

        const sleeve = makeMesh(`shoring_sleeve_${spIdx}_${sTag}`, sleeveGeo, matFrame);
        sleeve.rotation.z = sgn * Math.PI * 0.5;
        sleeve.position.set(innerFaceX, sy, pz);
        animGroup.add(sleeve);

        const collarX = sgn * (L.trenchW * 0.5 - sleeveLen * 0.72);
        const collar = makeMesh(`shoring_collar_${spIdx}_${sTag}`, collarGeo, matFrame);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(collarX, sy, pz);
        animGroup.add(collar);

        const pin = makeMesh(`shoring_lock_pin_${spIdx}_${sTag}`, pinGeo, matPin);
        pin.position.set(collarX, sy, pz);
        animGroup.add(pin);
      }
    }
  }
  sleeveGeo.dispose(); pipeGeo.dispose(); collarGeo.dispose(); pinGeo.dispose();

  const manifoldX = -(L.wallCenterX + L.wallT * 0.5 + 0.07 * S);
  const manifoldY = L.spreaderYTop - 0.14 * S;
  const manifoldZ = L.spreaderZ + 0.18 * S;
  const manifoldBox = markNamedPart(makeMesh(
    'shoring_hydraulic_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.018 * S, 2, L.smooth)),
    matFrame
  ));
  manifoldBox.position.set(manifoldX, manifoldY, manifoldZ);
  animGroup.add(manifoldBox);

  const hoseGeo = makeTaperedTube(
    [
      [manifoldX + 0.04 * S, manifoldY + 0.08 * S, manifoldZ - 0.04 * S],
      [manifoldX - 0.04 * S, L.spreaderYTop + 0.06 * S, L.spreaderZ + 0.06 * S],
      [-(L.wallCenterX - 0.02 * S), L.spreaderYTop, L.spreaderZ]
    ],
    0.018 * S, 12, 8
  );
  animGroup.add(makeMesh('shoring_hydraulic_hose', hoseGeo, matShoe));
  hoseGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rGauge, -0.02 * S], [L.rGauge, 0.055 * S], [0, 0.055 * S]
  ], 16);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('shoring_pressure_gauge', gaugeBodyGeo, matChrome));
  gaugeBody.position.set(manifoldX, manifoldY + 0.14 * S, manifoldZ + 0.06 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('shoring_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [manifoldX, manifoldY - 0.02 * S, manifoldZ + 0.155 * S], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.019 * S, 8, 18);
  rotorPivot.add(markNamedPart(makeMesh('shoring_handwheel_rim', wheelRimGeo, matWheel)));
  wheelRimGeo.dispose();
  const spokeGeo = makeRoundedBox(L.rWheel * 1.90, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.6);
  const spokeA = makeMesh('shoring_handwheel_spoke_a', spokeGeo, matWheel);
  const spokeB = makeMesh('shoring_handwheel_spoke_b', spokeGeo, matWheel);
  spokeB.rotation.z = Math.PI * 0.5;
  rotorPivot.add(spokeA, spokeB);
  spokeGeo.dispose();
  const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.036 * S, -0.055 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 10);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('shoring_handwheel_hub', hubGeo, matFrame));
  hubGeo.dispose();

  const beaconX = L.wallCenterX;
  const beaconZ = L.boxL * 0.5 - 0.44 * S;
  const mastGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0.032 * S, 0.05 * S],
    [0.032 * S, 0.24 * S], [0.072 * S, 0.26 * S], [0.072 * S, 0.30 * S], [0, 0.30 * S]
  ], 12);
  const beaconMast = markNamedPart(makeMesh('shoring_beacon_mast', mastGeo, matFrame));
  beaconMast.position.set(beaconX, L.boxH - 0.015 * S, beaconZ);
  animGroup.add(beaconMast);
  mastGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('shoring_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
  beaconDome.position.set(beaconX, L.boxH + 0.33 * S, beaconZ);
  animGroup.add(beaconDome);

  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.24, 0.009 * S, 6, 14);
  cageRingGeo.rotateX(Math.PI * 0.5);
  const cageRing = makeMesh('shoring_beacon_cage', cageRingGeo, matChrome);
  cageRing.position.set(beaconX, L.boxH + 0.34 * S, beaconZ);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  if (hasAccessLadder) {
    const ladX = L.trenchW * 0.5 - 0.075 * S;
    const ladW = 0.44 * S;
    const ladH = L.boxH + 0.28 * S;
    const railGeo = makeRoundedBox(0.036 * S, ladH, 0.036 * S, 0.008 * S, 1, 2.5);
    const rungGeo = makeLatheProfile([
      [0, -ladW * 0.5], [L.rRung, -ladW * 0.5], [L.rRung, ladW * 0.5], [0, ladW * 0.5]
    ], 10);
    rungGeo.rotateX(Math.PI * 0.5);
    const brkGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
      const rail = markNamedPart(makeMesh(`shoring_ladder_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matPin));
      rail.position.set(ladX, ladH * 0.5 + 0.04 * S, sz * ladW * 0.5);
      animGroup.add(rail);

      for (const [bIdx, by] of [[1, 0.42 * S], [2, L.boxH - 0.26 * S]]) {
        const brk = makeMesh(`shoring_ladder_brk_${sz > 0 ? 'f' : 'b'}_${bIdx}`, brkGeo, matFrame);
        brk.position.set(ladX + 0.055 * S, by, sz * ladW * 0.5);
        animGroup.add(brk);
      }
    }
    for (let r = 0; r < 6; r++) {
      const rung = makeMesh(`shoring_ladder_rung_${r + 1}`, rungGeo, matChrome);
      rung.position.set(ladX, 0.26 * S + r * 0.30 * S, 0);
      animGroup.add(rung);
    }
    const grabArchGeo = makeTaperedTube([
      [ladX, ladH + 0.02 * S, -ladW * 0.5],
      [ladX + 0.02 * S, ladH + 0.20 * S, -ladW * 0.34],
      [ladX + 0.02 * S, ladH + 0.20 * S, ladW * 0.34],
      [ladX, ladH + 0.02 * S, ladW * 0.5]
    ], 0.020 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh('shoring_ladder_grab_arch', grabArchGeo, matPin)));
    railGeo.dispose(); rungGeo.dispose(); brkGeo.dispose(); grabArchGeo.dispose();
  }

  let endShieldGroup = null;
  if (hasEndShield) {
    endShieldGroup = makeGroup('shoring_end_shield_group');
    animGroup.add(endShieldGroup);
    const endZ = -(L.boxL * 0.5 + 0.06 * S);
    const endW = L.trenchW + L.wallT * 1.4;
    const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(endW, L.boxH - 0.14 * S, 0.10 * S, 0.016 * S, 2, L.smooth));
    const endPlate = markNamedPart(makeMesh('shoring_end_shield_plate', endPlateGeo, matPanel));
    endPlate.position.set(0, L.boxH * 0.5 + 0.02 * S, endZ);
    endShieldGroup.add(endPlate);
    endPlateGeo.dispose();

    const endRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(endW - 0.08 * S, 0.072 * S, 0.135 * S, 0.012 * S, 1, L.smooth));
    for (const [eIdx, ey] of [[1, L.spreaderYBot], [2, L.spreaderYTop]]) {
      const eRib = makeMesh(`shoring_end_rib_${eIdx}`, endRibGeo, matFrame);
      eRib.position.set(0, ey, endZ);
      endShieldGroup.add(eRib);
    }
    endRibGeo.dispose();

    const clevisGeo = makeRoundedBox(0.09 * S, 0.12 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      for (const [cIdx, cy] of [[1, L.spreaderYBot], [2, L.spreaderYTop]]) {
        const clevis = makeMesh(`shoring_end_clevis_${sgn > 0 ? 'l' : 'r'}_${cIdx}`, clevisGeo, matPin);
        clevis.position.set(sgn * (L.wallCenterX - 0.02 * S), cy, endZ + 0.07 * S);
        endShieldGroup.add(clevis);
      }
    }
    clevisGeo.dispose();
  }

  addSocket('port_a', animGroup, [0, L.boxH * 0.45, L.boxL * 0.5], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.boxH * 0.45, -L.boxL * 0.5], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.boxH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(wallLeftGroup, { name: 'col_shoring_wall_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(wallRightGroup, { name: 'col_shoring_wall_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  if (endShieldGroup) {
    addAutoCollider(endShieldGroup, { name: 'col_shoring_end_shield', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}