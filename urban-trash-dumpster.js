// Asset: urban_trash_dumpster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Commercial 2-yard wheeled steel trash dumpster with hollow cavity, split hinged lids, forklift pockets & trash load
export const meta = {
  id: 'urban_trash_dumpster',
  name: 'Urban Trash Dumpster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'alley', 'dumpster', 'trash', 'industrial', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow dumpster bin cavity for trash props, loot stashes, or stench VFX',
    top_stack: 'Top surface of primary left lid for stacking crates, pigeons, or small urban props',
    slot_1: 'Top surface of secondary right lid for asymmetric prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_green',
      options: ['municipal_green', 'industrial_blue', 'rust_alley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.10,
      max: 1.75,
      step: 0.05
    },
    hasTrashLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Green Dumpster',
      values: { colorway: 'municipal_green', accentColor: '', binWidth: 1.42, hasTrashLoad: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Alley Bin',
      values: { colorway: 'industrial_blue', accentColor: '', binWidth: 1.10, hasTrashLoad: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Overloaded Dumpster',
      values: { colorway: 'rust_alley', accentColor: '', binWidth: 1.75, hasTrashLoad: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Alley Safety Dumpster',
      values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', binWidth: 1.45, hasTrashLoad: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Industrial Bin',
      values: { colorway: 'rust_alley', accentColor: '#00E5FF', binWidth: 1.60, hasTrashLoad: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alley_trash_bag_cluster',
    'wooden_shipping_pallet',
    'industrial_oil_drum',
    'metal_alley_streetlamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_green', 'industrial_blue', 'rust_alley'], 'municipal_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 1.10, 1.75, 1.42);
  const hasTrashLoad = options.hasTrashLoad !== undefined ? Boolean(options.hasTrashLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrashLoad, openAmount, nightMode, scale: scaleVal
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
    municipal_green: { body: '#2E6B47', lid: '#2B3038', steel: '#8B95A2', rubber: '#1F2329', bag: '#2D343E', bagAlt: '#3B5C4A', hazard: '#FFB32C' },
    industrial_blue: { body: '#2B5B8C', lid: '#252A32', steel: '#9AA4B0', rubber: '#1D2127', bag: '#29303A', bagAlt: '#4A5564', hazard: '#FF9E2C' },
    rust_alley:      { body: '#7C4B34', lid: '#312E2C', steel: '#6D6762', rubber: '#22201E', bag: '#31353B', bagAlt: '#56473B', hazard: '#F59E0B' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_green;
  const hazardHex = resolveHex(accentColor, pal.hazard);

  const S = scaleVal;
  const rWheel = 0.072 * S;
  const wheelW = 0.048 * S;
  const casterMountY = rWheel * 2 + 0.032 * S;
  const binW = binWidth * S;
  const binH = 0.92 * S;
  const binD = 0.96 * S;
  const wallT = 0.052 * S;
  const cavityDepth = 0.78 * S;
  const binBotY = casterMountY - 0.008 * S;
  const binTopY = binBotY + binH;
  const cavityFloorY = binTopY - cavityDepth;
  const rimH = 0.056 * S;
  const rimOut = 0.026 * S;
  const pocketDepth = 0.092 * S;
  const pocketH = 0.145 * S;
  const pocketLen = 0.34 * S;
  const lidThick = 0.046 * S;
  const lidGap = 0.018 * S;
  const lidW = binW * 0.5 - lidGap * 0.5;
  const lidD = binD + 0.046 * S;
  const lidHingeY = binTopY + 0.012 * S;
  const lidHingeZ = -binD * 0.5 - 0.018 * S;
  const rHinge = 0.016 * S;

  const L = strictLayout({
    S, rWheel, wheelW, casterMountY, binW, binH, binD, wallT, cavityDepth,
    binBotY, binTopY, cavityFloorY, rimH, rimOut, pocketDepth, pocketH, pocketLen,
    lidThick, lidGap, lidW, lidD, lidHingeY, lidHingeZ, rHinge,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_dumpster_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_dumpster_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_dumpster_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBag = makeMat('mat_dumpster_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBagAlt = makeMat('mat_dumpster_bag_alt', 'cloth_accent', {
    color: pal.bagAlt, roughness: 0.46, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCardboard = makeMat('mat_dumpster_cardboard', 'wood_natural', {
    color: '#A9825A', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matHazard = makeMat('mat_dumpster_hazard', 'emissive_core', {
    color: hazardHex, roughness: 0.16, metalness: 0.14,
    emissive: hazardHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: hazardHex, dayEmissiveIntensity: 0.14,
    nightEmissive: hazardHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
    const hHex = rHex(applied.accentColor, p.hazard);
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_dumpster_lid) matByName.mat_dumpster_lid.color.set(p.lid);
    if (matByName.mat_dumpster_steel) matByName.mat_dumpster_steel.color.set(p.steel);
    if (matByName.mat_dumpster_rubber) matByName.mat_dumpster_rubber.color.set(p.rubber);
    if (matByName.mat_dumpster_bag) matByName.mat_dumpster_bag.color.set(p.bag);
    if (matByName.mat_dumpster_bag_alt) matByName.mat_dumpster_bag_alt.color.set(p.bagAlt);
    if (matByName.mat_dumpster_hazard) {
      matByName.mat_dumpster_hazard.color.set(hHex);
      setDayEmissive(matByName.mat_dumpster_hazard, hHex, 0.14);
      setNightEmissive(matByName.mat_dumpster_hazard, hHex, 1.35);
    }
  });

  // 1. Hollow steel dumpster tub (upward-opening recessed cavity)
  const bodyGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('dumpster_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.binBotY + L.binH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Top rolled steel perimeter rim bumper (non-overlapping 4-bar frame)
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.binW + L.rimOut * 2, L.rimH, L.wallT + L.rimOut, 0.012 * S, 2, L.smoothness
  ));
  const rimSideLen = L.binD - L.wallT * 2 - 0.008 * S;
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.wallT + L.rimOut, L.rimH, rimSideLen, 0.012 * S, 2, L.smoothness
  ));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`dumpster_rim_${sz > 0 ? 'front' : 'back'}`, rimFrontBackGeo, matBody);
    rimFB.position.set(0, L.binTopY - L.rimH * 0.45, sz * (L.binD * 0.5 - L.wallT * 0.5 + L.rimOut * 0.5));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimS = makeMesh(`dumpster_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matBody);
    rimS.position.set(sx * (L.binW * 0.5 - L.wallT * 0.5 + L.rimOut * 0.5), L.binTopY - L.rimH * 0.45, 0);
    animGroup.add(rimS);
  }
  rimFrontBackGeo.dispose();
  rimSideGeo.dispose();

  // 3. Structural vertical ribs (front outer pair flanking decal + 3 rear ribs)
  const ribH = L.binH - L.rimH - 0.09 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, ribH, 0.036 * S, 0.009 * S, 1, 2.8));
  const frontRibX = Math.max(L.binW * 0.34, 0.28 * S);
  for (const [idx, rx] of [[1, -frontRibX], [2, frontRibX]]) {
    const ribF = makeMesh(`dumpster_front_rib_${idx}`, ribGeo, matBody);
    ribF.position.set(rx, L.binBotY + L.binH * 0.48, L.binD * 0.5 + 0.008 * S);
    animGroup.add(ribF);
  }
  for (const [idx, rx] of [[1, -L.binW * 0.32], [2, 0], [3, L.binW * 0.32]]) {
    const ribB = makeMesh(`dumpster_back_rib_${idx}`, ribGeo, matBody);
    ribB.position.set(rx, L.binBotY + L.binH * 0.48, -L.binD * 0.5 - 0.008 * S);
    animGroup.add(ribB);
  }
  ribGeo.dispose();

  // 4. Lower steel skid rails & corner bumper guards with chunky rivets
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, L.binD - 0.06 * S, 0.009 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`dumpster_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSteel);
    skid.position.set(sx * (L.binW * 0.5 - 0.11 * S), L.binBotY - 0.008 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`dumpster_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matSteel);
      bumper.position.set(sx * (L.binW * 0.5 - 0.016 * S), L.binBotY + 0.082 * S, sz * (L.binD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`dumpster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.binW * 0.5 - 0.012 * S), L.binBotY + 0.12 * S, sz * (L.binD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  skidGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 5. Side forklift channel pockets (native +x / -x recessed bays)
  for (const sx of [-1, 1]) {
    const faceDir = sx > 0 ? '+x' : '-x';
    const pocketGeo = makeRecessedPanel(
      L.pocketDepth, L.pocketH, L.pocketLen, 0.022 * S, L.pocketDepth * 0.74, 0.009 * S, { upAxis: faceDir }
    );
    const pocket = markNamedPart(makeMesh(`dumpster_fork_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matSteel));
    pocket.position.set(sx * (L.binW * 0.5 + L.pocketDepth * 0.5 - 0.014 * S), L.binBotY + L.binH * 0.44, 0);
    animGroup.add(pocket);
    pocketGeo.dispose();
  }

  // 6. Rear drain plug & side grab handles (back_34 detail)
  const drainPlugGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.028 * S, 10);
  const drainPlug = makeMesh('dumpster_drain_plug', drainPlugGeo, matSteel);
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(L.binW * 0.22, L.binBotY + 0.095 * S, -L.binD * 0.5 - 0.008 * S);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 7. Four heavy-duty swivel caster wheels grounded cleanly at y = 0
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.8));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rWheel + 0.046 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const tireGeo = new THREE.CylinderGeometry(L.rWheel, L.rWheel, L.wheelW, 14);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.44, L.rWheel * 0.44, L.wheelW + 0.014 * S, 10);
  const casterX = L.binW * 0.5 - 0.13 * S;
  const casterZ = L.binD * 0.5 - 0.14 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterX;
      const cz = sz * casterZ;

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.casterMountY - 0.011 * S, cz);
      animGroup.add(plate);

      for (const fs of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fs > 0 ? 'o' : 'i'}`, forkGeo, matSteel);
        fork.position.set(cx + fs * (L.wheelW * 0.5 + 0.011 * S), L.rWheel + 0.025 * S, cz);
        animGroup.add(fork);
      }

      const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rWheel, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);
    }
  }
  plateGeo.dispose();
  forkGeo.dispose();
  tireGeo.dispose();
  hubGeo.dispose();

  // 8. Front center locking clasp + retro-reflective safety strips (day/night focal affordance)
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.038 * S, -0.056 * S], [-0.038 * S, -0.056 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontClasp = markNamedPart(makeMesh('dumpster_front_clasp', claspGeo, matSteel));
  frontClasp.position.set(0, L.binTopY - 0.092 * S, L.binD * 0.5 + 0.012 * S);
  animGroup.add(frontClasp);
  claspGeo.dispose();

  const claspTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const claspTag = makeMesh('dumpster_clasp_indicator', claspTagGeo, matHazard, false);
  claspTag.position.set(0, L.binTopY - 0.094 * S, L.binD * 0.5 + 0.028 * S);
  animGroup.add(claspTag);
  claspTagGeo.dispose();

  const reflectorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const reflectorLensGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rFrame = makeMesh(`safety_reflector_frame_${rTag}`, reflectorFrameGeo, matSteel);
      rFrame.position.set(sx * (L.binW * 0.5 - 0.115 * S), L.binTopY - 0.135 * S, sz * (L.binD * 0.5 + 0.008 * S));
      animGroup.add(rFrame);

      const rLens = makeMesh(`safety_reflector_lens_${rTag}`, reflectorLensGeo, matHazard, false);
      rLens.position.set(sx * (L.binW * 0.5 - 0.115 * S), L.binTopY - 0.135 * S, sz * (L.binD * 0.5 + 0.017 * S));
      animGroup.add(rLens);
    }
  }
  reflectorFrameGeo.dispose();
  reflectorLensGeo.dispose();

  // 9. Front sanitation / hazard warning stencil decal (512x256 with explicit maxWidth)
  const matStencilDecal = makeCanvasDecal('mat_dumpster_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom hazard stripe borders
    const stripeH = 26;
    ctx2d.fillStyle = '#F5B027';
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#181C22';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 6, stripeH);
      ctx2d.lineTo(x - 14, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH);
      ctx2d.lineTo(x + 20, h - stripeH);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 14, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#E5E7EB';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, stripeH + 10, w - 28, h - stripeH * 2 - 20);

    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE ONLY', w * 0.5, h * 0.43, w - 56);

    ctx2d.fillStyle = '#F5B027';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('KEEP LIDS CLOSED • DO NOT BLOCK', w * 0.5, h * 0.68, w - 56);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

  const decalW = Math.min(0.46 * S, frontRibX * 1.55);
  mountSurfaceDecal('dumpster_front_stencil', bodyMesh, matStencilDecal, [decalW, decalW * 0.5], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 10. Rear steel hinge bar & mounting brackets
  const hingeBarGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, L.binW + 0.06 * S, 10);
  const hingeBar = markNamedPart(makeMesh('dumpster_hinge_bar', hingeBarGeo, matSteel));
  hingeBar.rotation.z = Math.PI * 0.5;
  hingeBar.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeBar);
  hingeBarGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  for (const [bIdx, bx] of [[1, -L.binW * 0.44], [2, -0.04 * S], [3, 0.04 * S], [4, L.binW * 0.44]]) {
    const bracket = makeMesh(`dumpster_hinge_bracket_${bIdx}`, hingeBracketGeo, matSteel);
    bracket.position.set(bx, L.lidHingeY - 0.012 * S, L.lidHingeZ + 0.022 * S);
    animGroup.add(bracket);
  }
  hingeBracketGeo.dispose();

  // 11. Split hinged HDPE plastic lids (zeroed rest pose on lid_pivot & lid_r_pivot)
  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.014 * S, 2, L.smoothness));
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, L.lidD - 0.14 * S, 0.008 * S, 1, 2.8));
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.02 * S, 0.062 * S, 0.032 * S, 0.009 * S, 1, 2.8));
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const sleeveGeo = new THREE.CylinderGeometry(L.rHinge + 0.012 * S, L.rHinge + 0.012 * S, 0.058 * S, 10);

  const buildSplitLid = (pivotName, offsetName, sideSign, openAngleRad, label) => {
    const px = sideSign * (L.lidW * 0.5 + L.lidGap * 0.5);
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [px, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const offsetGrp = makeOffsetGroup(pivot, offsetName, { rot: [-openAngleRad, 0, 0] });

    const lidSlab = markNamedPart(makeMesh(`dumpster_lid_${label}`, lidMainGeo, matLid));
    lidSlab.position.set(0, L.lidThick * 0.5 + 0.008 * S, L.lidD * 0.5 + 0.008 * S);
    offsetGrp.add(lidSlab);

    for (const [rIdx, rxFrac] of [[1, -0.32], [2, 0.0], [3, 0.32]]) {
      const lRib = makeMesh(`dumpster_lid_${label}_rib_${rIdx}`, lidRibGeo, matLid);
      lRib.position.set(rxFrac * L.lidW, L.lidThick + 0.014 * S, L.lidD * 0.5 + 0.008 * S);
      offsetGrp.add(lRib);
    }

    const frontLip = makeMesh(`dumpster_lid_${label}_lip`, lidLipGeo, matLid);
    frontLip.position.set(0, 0.002 * S, L.lidD + 0.014 * S);
    offsetGrp.add(frontLip);

    const handle = makeMesh(`dumpster_lid_${label}_handle`, lidHandleGeo, matSteel);
    handle.position.set(0, -0.008 * S, L.lidD + 0.036 * S);
    offsetGrp.add(handle);

    for (const [sIdx, sxOff] of [[1, -L.lidW * 0.30], [2, L.lidW * 0.30]]) {
      const sleeve = makeMesh(`dumpster_lid_${label}_sleeve_${sIdx}`, sleeveGeo, matLid);
      sleeve.rotation.z = Math.PI * 0.5;
      sleeve.position.set(sxOff, 0, 0);
      offsetGrp.add(sleeve);
    }
    return { pivot, offsetGrp };
  };

  const leftLid = buildSplitLid('lid_pivot', 'lid_open_offset', 1, openAmount * 1.45, 'l');
  const rightLid = buildSplitLid('lid_r_pivot', 'lid_r_open_offset', -1, openAmount * 1.12, 'r');
  lidMainGeo.dispose();
  lidRibGeo.dispose();
  lidLipGeo.dispose();
  lidHandleGeo.dispose();
  sleeveGeo.dispose();

  // 12. Optional trash load (interior tied bags + cardboard + grounded side bag)
  if (hasTrashLoad) {
    const innerHalfW = L.binW * 0.5 - L.wallT - 0.025 * S;
    const innerHalfD = L.binD * 0.5 - L.wallT - 0.025 * S;
    const knotRingGeo = new THREE.TorusGeometry(0.038 * S, 0.011 * S, 6, 10);
    const knotTopGeo = new THREE.ConeGeometry(0.052 * S, 0.068 * S, 7);

    const bagSpecs = [
      { id: 'in_1', x: -innerHalfW * 0.46, z: 0.06 * S, r: 0.21 * S, sy: 1.18, seed: 11, mat: matBag },
      { id: 'in_2', x: innerHalfW * 0.44, z: -0.05 * S, r: 0.20 * S, sy: 1.12, seed: 23, mat: matBagAlt },
      { id: 'in_3', x: 0.02 * S, z: -innerHalfD * 0.34, r: 0.19 * S, sy: 1.06, seed: 37, mat: matBag }
    ];

    for (const b of bagSpecs) {
      const bagH = b.r * 2 * b.sy;
      const maxTopY = L.binTopY - 0.032 * S;
      const bagCy = Math.min(L.cavityFloorY + bagH * 0.48, maxTopY - bagH * 0.5);
      const bGeo = makeSmoothBlob(b.r, {
        wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.6, scaleX: 1.05, scaleY: b.sy, scaleZ: 0.96, seed: b.seed
      });
      const bMesh = makeMesh(`trash_bag_${b.id}`, bGeo, b.mat);
      bMesh.position.set(b.x, bagCy, b.z);
      animGroup.add(bMesh);
      bGeo.dispose();

      const knotRing = makeMesh(`trash_bag_tie_${b.id}`, knotRingGeo, matHazard);
      knotRing.rotation.x = Math.PI * 0.5;
      knotRing.position.set(b.x, bagCy + bagH * 0.46, b.z);
      animGroup.add(knotRing);

      const knotTop = makeMesh(`trash_bag_top_${b.id}`, knotTopGeo, b.mat);
      knotTop.position.set(b.x, bagCy + bagH * 0.49 + 0.024 * S, b.z);
      animGroup.add(knotTop);
    }

    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.24 * S, 0.012 * S, 1, 2.8));
    const cardboardBox = markNamedPart(makeMesh('trash_cardboard_box', boxGeo, matCardboard));
    cardboardBox.position.set(innerHalfW * 0.32, L.cavityFloorY + 0.28 * S, innerHalfD * 0.38);
    cardboardBox.rotation.set(0.14, 0.38, -0.12);
    animGroup.add(cardboardBox);
    boxGeo.dispose();

    // Grounded alley bag placed beside the right side (sum-of-radii clear of fork pocket, y >= 0)
    const rSideBag = 0.20 * S;
    const sideBagSy = 1.08;
    const sideBagX = -(L.binW * 0.5 + L.pocketDepth + rSideBag + 0.045 * S);
    const sideBagZ = 0.16 * S;
    const sideBagGeo = makeSmoothBlob(rSideBag, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.06, scaleY: sideBagSy, scaleZ: 0.98, seed: 53
    });
    const sideBag = markNamedPart(makeMesh('trash_bag_ground_side', sideBagGeo, matBag));
    sideBag.position.set(sideBagX, rSideBag * sideBagSy * 0.92, sideBagZ);
    animGroup.add(sideBag);
    sideBagGeo.dispose();

    const sideTie = makeMesh('trash_bag_ground_tie', knotRingGeo, matHazard);
    sideTie.rotation.x = Math.PI * 0.5;
    sideTie.position.set(sideBagX, rSideBag * sideBagSy * 1.82, sideBagZ);
    animGroup.add(sideTie);

    const sideTop = makeMesh('trash_bag_ground_top', knotTopGeo, matBag);
    sideTop.position.set(sideBagX, rSideBag * sideBagSy * 1.86 + 0.024 * S, sideBagZ);
    animGroup.add(sideTop);

    knotRingGeo.dispose();
    knotTopGeo.dispose();
  }

  // 13. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leftLid.offsetGrp, [0, L.lidThick + 0.026 * S, L.lidD * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rightLid.offsetGrp, [0, L.lidThick + 0.026 * S, L.lidD * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumpster_body',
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