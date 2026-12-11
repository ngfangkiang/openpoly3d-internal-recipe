// Asset: tactical_duffel_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_duffel_bag',
  name: 'Tactical Duffel Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'duffel', 'bag', 'camping', 'outdoor', 'supply', 'loot', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside padded duffel cavity for tactical gear, medkits, or supply pickups',
    top_stack: 'Top center of the duffel lid for stacking bedrolls, pouches, or small props',
    slot_1: 'Front MOLLE webbing anchor for modular pouches, radios, or chem-lights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'coyote_tan', 'night_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.04
    },
    kitConfig: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'stripped_shell', 'recon_sling']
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Duffel',
      values: { colorway: 'olive_drab', accentColor: '', bagLength: 0.86, kitConfig: 'full_kit', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Go-Bag',
      values: { colorway: 'coyote_tan', accentColor: '', bagLength: 0.68, kitConfig: 'stripped_shell', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Coyote Loadout',
      values: { colorway: 'coyote_tan', accentColor: '', bagLength: 1.10, kitConfig: 'full_kit', openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Strobe Kit',
      values: { colorway: 'night_ops', accentColor: '#00E5FF', bagLength: 0.90, kitConfig: 'full_kit', openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Recon Asymmetric Sling',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', bagLength: 0.98, kitConfig: 'recon_sling', openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'field_medkit_case',
    'tactical_ammo_crate',
    'camping_canteen_pouch',
    'portable_field_radio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'night_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 0.68, 1.10, 0.86);
  const kitConfig = pick(options.kitConfig, ['full_kit', 'stripped_shell', 'recon_sling'], 'full_kit');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, kitConfig, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      fabric: '#4A5D3F',
      webbing: '#35402E',
      rubber: '#2B3036',
      lining: '#C87D32',
      hardware: '#3D444D',
      brass: '#C99B48',
      tarp: '#6C7D5A',
      beacon: '#FF9E2C'
    },
    coyote_tan: {
      fabric: '#9C8259',
      webbing: '#6E5A3C',
      rubber: '#342F2B',
      lining: '#D48A3B',
      hardware: '#3E4248',
      brass: '#D4A24C',
      tarp: '#7A8C64',
      beacon: '#3FB950'
    },
    night_ops: {
      fabric: '#363D47',
      webbing: '#232830',
      rubber: '#1C2026',
      lining: '#2D6C8A',
      hardware: '#4B5563',
      brass: '#9AA6B4',
      tarp: '#485260',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bagW = bagLength * S;
  const bagH = 0.34 * S;
  const bagD = 0.44 * S;
  const skidH = 0.028 * S;
  const wallT = 0.044 * S;
  const lidH = 0.092 * S;
  const archH = 0.072 * S;
  const lidHingeY = skidH + bagH;
  const lidHingeZ = -bagD * 0.5;
  const strapX = bagW * 0.27;
  const pouchW = 0.095 * S;
  const pouchH = bagH * 0.72;
  const pouchD = bagD * 0.72;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.30);

  const L = strictLayout({
    S, bagW, bagH, bagD, skidH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, strapX, pouchW, pouchH, pouchD, smooth
  });

  const matFabric = makeMat('mat_duffel_fabric', 'primary_surface', {
    color: pal.fabric, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    weathering: 'subtle'
  });
  const matWebbing = makeMat('mat_duffel_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matRubber = makeMat('mat_duffel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matLining = makeMat('mat_duffel_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.78, metalness: 0.02
  });
  const matHardware = makeMat('mat_duffel_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_duffel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTarp = makeMat('mat_duffel_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matMedkit = makeMat('mat_duffel_medkit', 'primary_surface', {
    color: '#EAECEF', roughness: 0.42, metalness: 0.05
  });
  const matBeacon = makeMat('mat_duffel_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_duffel_fabric) matByName.mat_duffel_fabric.color.set(p.fabric);
    if (matByName.mat_duffel_webbing) matByName.mat_duffel_webbing.color.set(p.webbing);
    if (matByName.mat_duffel_rubber) matByName.mat_duffel_rubber.color.set(p.rubber);
    if (matByName.mat_duffel_lining) matByName.mat_duffel_lining.color.set(p.lining);
    if (matByName.mat_duffel_hardware) matByName.mat_duffel_hardware.color.set(p.hardware);
    if (matByName.mat_duffel_brass) matByName.mat_duffel_brass.color.set(p.brass);
    if (matByName.mat_duffel_tarp) matByName.mat_duffel_tarp.color.set(p.tarp);
    if (matByName.mat_duffel_beacon) {
      matByName.mat_duffel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_duffel_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_duffel_beacon, bHex, 1.40);
    }
  });

  // 1. Primary Massing: Molded rubber base pan, skid rails & hollow Cordura hull
  const basePanGeo = makeRoundedBox(L.bagW * 0.96, L.skidH * 0.68, L.bagD * 0.94, 0.012 * S, 2, L.smooth);
  const basePan = markNamedPart(makeMesh('duffel_rubber_pan', basePanGeo, matRubber));
  basePan.position.set(0, L.skidH * 0.66, 0);
  animGroup.add(basePan);
  basePanGeo.dispose();

  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.skidH * 0.72, L.bagD * 0.86, 0.009 * S, 1, 2.5));
  for (const [si, sx] of [-0.36, -0.12, 0.12, 0.36].entries()) {
    const skid = makeMesh(`duffel_skid_rail_${si + 1}`, skidRailGeo, matRubber);
    skid.position.set(sx * L.bagW, L.skidH * 0.36, 0);
    animGroup.add(skid);
  }
  skidRailGeo.dispose();

  const hullGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, L.wallT, L.bagH * 0.78, 0.042 * S, { upAxis: '+y' });
  const hullMesh = markNamedPart(makeMesh('duffel_main_hull', hullGeo, matFabric));
  hullMesh.position.set(0, L.skidH + L.bagH * 0.5, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const endBulgeGeo = makeRoundedBox(0.036 * S, L.bagH * 0.84, L.bagD * 0.84, 0.016 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const bulge = makeMesh(`duffel_end_gusset_${sx > 0 ? 'l' : 'r'}`, endBulgeGeo, matFabric);
    bulge.position.set(sx * (L.bagW * 0.5 + 0.004 * S), L.skidH + L.bagH * 0.50, 0);
    animGroup.add(bulge);
  }
  endBulgeGeo.dispose();

  const linerGeo = makeRoundedBox(L.bagW - L.wallT * 2.0 - 0.014 * S, 0.018 * S, L.bagD - L.wallT * 2.0 - 0.014 * S, 0.006 * S, 1, 2.4);
  const linerMesh = makeMesh('duffel_interior_liner', linerGeo, matLining);
  linerMesh.position.set(0, L.skidH + L.bagH * 0.24, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Secondary Massing: Compression Straps, Buckles, MOLLE Webbing & Carry Handles
  const vertStrapGeo = makeRoundedBox(0.046 * S, L.bagH * 0.94, 0.014 * S, 0.004 * S, 1, 2.4);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const buckleClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const strap = makeMesh(`duffel_comp_strap_${tag}`, vertStrapGeo, matWebbing);
      strap.position.set(sx * L.strapX, L.skidH + L.bagH * 0.49, sz * (L.bagD * 0.5 + 0.005 * S));
      animGroup.add(strap);

      const buckle = makeMesh(`duffel_buckle_${tag}`, buckleGeo, matHardware);
      buckle.position.set(sx * L.strapX, L.skidH + L.bagH * 0.56, sz * (L.bagD * 0.5 + 0.012 * S));
      animGroup.add(buckle);

      const clip = makeMesh(`duffel_buckle_latch_${tag}`, buckleClipGeo, matBrass);
      clip.position.set(sx * L.strapX, L.skidH + L.bagH * 0.58, sz * (L.bagD * 0.5 + 0.015 * S));
      animGroup.add(clip);
    }
  }
  vertStrapGeo.dispose();
  buckleGeo.dispose();
  buckleClipGeo.dispose();

  // Front & Rear MOLLE PALS webbing rows
  const molleW = L.strapX * 1.66;
  const molleRowGeo = makeRoundedBox(molleW, 0.024 * S, 0.011 * S, 0.003 * S, 1, 2.4);
  const molleBarGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.014 * S, 0.002 * S, 1, 2.4);

  for (const [ri, yFrac] of [0.24, 0.44, 0.64].entries()) {
    const rowF = makeMesh(`duffel_molle_front_${ri + 1}`, molleRowGeo, matWebbing);
    rowF.position.set(0, L.skidH + L.bagH * yFrac, L.bagD * 0.5 + 0.004 * S);
    animGroup.add(rowF);
  }
  for (const [bi, bx] of [-0.36, -0.18, 0, 0.18, 0.36].entries()) {
    const barF = makeMesh(`duffel_molle_stitch_f_${bi + 1}`, molleBarGeo, matHardware);
    barF.position.set(bx * molleW, L.skidH + L.bagH * 0.44, L.bagD * 0.5 + 0.006 * S);
    animGroup.add(barF);
  }
  for (const [ri, yFrac] of [0.28, 0.52].entries()) {
    const rowB = makeMesh(`duffel_molle_rear_${ri + 1}`, molleRowGeo, matWebbing);
    rowB.position.set(0, L.skidH + L.bagH * yFrac, -L.bagD * 0.5 - 0.004 * S);
    animGroup.add(rowB);
  }
  molleRowGeo.dispose();
  molleBarGeo.dispose();

  // Front Velcro morale patch panel + decal
  const velcroGeo = makeRoundedBox(0.18 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const velcroPanel = markNamedPart(makeMesh('duffel_velcro_panel', velcroGeo, matRubber));
  velcroPanel.position.set(0, L.skidH + L.bagH * 0.80, L.bagD * 0.5 + 0.005 * S);
  animGroup.add(velcroPanel);
  velcroGeo.dispose();

  const matPatchDecal = makeCanvasDecal('mat_duffel_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.72);
    ctx2d.lineTo(62, h * 0.28);
    ctx2d.lineTo(82, h * 0.72);
    ctx2d.lineTo(62, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPS-01', 98, h * 0.52, w - 118);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.05 });

  mountSurfaceDecal('duffel_morale_patch', velcroPanel, matPatchDecal, [0.162 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tactical chem-light / IR strobe beacon clipped to front-left MOLLE loop
  const beaconClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const beaconClip = makeMesh('duffel_beacon_clip', beaconClipGeo, matHardware);
  beaconClip.position.set(L.strapX * 0.56, L.skidH + L.bagH * 0.44, L.bagD * 0.5 + 0.015 * S);
  animGroup.add(beaconClip);
  beaconClipGeo.dispose();

  const beaconTubeGeo = makeLatheProfile([
    [0, -0.055 * S], [0.011 * S, -0.052 * S], [0.013 * S, -0.038 * S],
    [0.013 * S, 0.038 * S], [0.011 * S, 0.052 * S], [0, 0.055 * S]
  ], 10);
  const beaconMesh = markNamedPart(makeMesh('duffel_tactical_beacon', beaconTubeGeo, matBeacon, false));
  beaconMesh.position.set(L.strapX * 0.56, L.skidH + L.bagH * 0.44, L.bagD * 0.5 + 0.028 * S);
  beaconMesh.rotation.z = -0.14;
  animGroup.add(beaconMesh);
  beaconTubeGeo.dispose();

  // Sculpted Front & Rear Carry Handles (anchored below hinge line for 100% open-lid clearance)
  const handleSpanX = L.strapX * 0.88;
  for (const sz of [-1, 1]) {
    const zBase = sz * (L.bagD * 0.5 - 0.008 * S);
    const zOut = sz * (L.bagD * 0.5 + 0.055 * S);
    const yAnc = L.skidH + L.bagH * 0.68;
    const yPeak = sz > 0 ? (L.lidHingeY - 0.018 * S) : (L.lidHingeY - 0.038 * S);
    const handlePts = [
      [-handleSpanX, yAnc, zBase],
      [-handleSpanX * 0.82, yAnc + 0.025 * S, zOut * 0.96],
      [-handleSpanX * 0.35, yPeak, zOut],
      [handleSpanX * 0.35, yPeak, zOut],
      [handleSpanX * 0.82, yAnc + 0.025 * S, zOut * 0.96],
      [handleSpanX, yAnc, zBase]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.015 * S, 18, 8, { profile: 'strap', aspect: 0.48 });
    const handle = markNamedPart(makeMesh(`duffel_carry_handle_${sz > 0 ? 'f' : 'b'}`, hGeo, matWebbing));
    animGroup.add(handle);
    hGeo.dispose();

    const wrapGeo = makeRoundedBox(0.11 * S, 0.034 * S, 0.032 * S, 0.011 * S, 2, 2.2);
    const wrap = makeMesh(`duffel_handle_wrap_${sz > 0 ? 'f' : 'b'}`, wrapGeo, matRubber);
    wrap.position.set(0, yPeak, zOut);
    animGroup.add(wrap);
    wrapGeo.dispose();
  }

  // Heavy-duty D-rings on both ends
  const rRing = 0.028 * S;
  const dRingGeo = new THREE.TorusGeometry(rRing, 0.007 * S, 8, 14);
  const dTabGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.046 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`duffel_dring_tab_${sx > 0 ? 'l' : 'r'}`, dTabGeo, matWebbing);
    tab.position.set(sx * (L.bagW * 0.5 + 0.014 * S), L.skidH + L.bagH * 0.82, 0);
    animGroup.add(tab);

    const ring = makeMesh(`duffel_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matHardware);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.bagW * 0.5 + 0.030 * S), L.skidH + L.bagH * 0.78, 0);
    animGroup.add(ring);
  }
  dRingGeo.dispose();
  dTabGeo.dispose();

  // 3. Structure Knob (`kitConfig`): End-Cap Pouches, Recon Bedroll/Sling & Interior Loadout
  const addEndPouch = (sx) => {
    const side = sx > 0 ? 'l' : 'r';
    const pX = sx * (L.bagW * 0.5 + L.pouchW * 0.44);
    const pGeo = makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.026 * S, 2, 2.25);
    const pouch = markNamedPart(makeMesh(`duffel_end_pouch_${side}`, pGeo, matFabric));
    pouch.position.set(pX, L.skidH + L.bagH * 0.46, 0);
    animGroup.add(pouch);
    pGeo.dispose();

    const zipGeo = makeRoundedBox(0.014 * S, L.pouchH * 0.76, L.pouchD * 0.86, 0.005 * S, 1, 2.6);
    const zip = makeMesh(`duffel_pouch_zip_${side}`, zipGeo, matBrass);
    zip.position.set(pX - sx * (L.pouchW * 0.16), L.skidH + L.bagH * 0.50, 0);
    animGroup.add(zip);
    zipGeo.dispose();

    const pStrapGeo = makeRoundedBox(L.pouchW * 0.24, L.pouchH * 0.65, 0.032 * S, 0.005 * S, 1, 2.4);
    const pStrap = makeMesh(`duffel_pouch_strap_${side}`, pStrapGeo, matWebbing);
    pStrap.position.set(pX + sx * (L.pouchW * 0.46), L.skidH + L.bagH * 0.46, 0);
    animGroup.add(pStrap);
    pStrapGeo.dispose();
  };

  if (kitConfig === 'full_kit') {
    addEndPouch(-1);
    addEndPouch(1);
  } else if (kitConfig === 'recon_sling') {
    addEndPouch(1);

    // Asymmetric rolled tactical bedroll strapped to the -X end-cap
    const rRoll = 0.068 * S;
    const rollGeo = makeLatheProfile([
      [0, -L.bagD * 0.38], [rRoll * 0.88, -L.bagD * 0.37], [rRoll, -L.bagD * 0.30],
      [rRoll * 0.96, 0], [rRoll, L.bagD * 0.30], [rRoll * 0.88, L.bagD * 0.37], [0, L.bagD * 0.38]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('duffel_recon_bedroll', rollGeo, matTarp));
    rollMesh.rotation.x = Math.PI * 0.5;
    rollMesh.position.set(-(L.bagW * 0.5 + rRoll * 0.76), L.skidH + L.bagH * 0.46, 0);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(rRoll + 0.006 * S, 0.009 * S, 8, 16);
    for (const [ci, cz] of [-0.10 * S, 0.10 * S].entries()) {
      const cinch = makeMesh(`duffel_bedroll_cinch_${ci + 1}`, cinchGeo, matWebbing);
      cinch.position.set(-(L.bagW * 0.5 + rRoll * 0.76), L.skidH + L.bagH * 0.46, cz);
      animGroup.add(cinch);
    }
    cinchGeo.dispose();

    // Draped shoulder sling strap along front-right side
    const slingPts = [
      [L.bagW * 0.5 + 0.025 * S, L.skidH + L.bagH * 0.78, 0.015 * S],
      [L.bagW * 0.46, L.skidH + L.bagH * 0.40, L.bagD * 0.5 + 0.055 * S],
      [L.bagW * 0.16, L.skidH + 0.042 * S, L.bagD * 0.5 + 0.088 * S],
      [-L.bagW * 0.18, L.skidH + 0.038 * S, L.bagD * 0.5 + 0.095 * S],
      [-L.bagW * 0.48, L.skidH + L.bagH * 0.36, L.bagD * 0.5 + 0.048 * S],
      [-L.bagW * 0.5 - 0.025 * S, L.skidH + L.bagH * 0.78, 0.015 * S]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.020 * S, 24, 8, { profile: 'strap', aspect: 0.34 });
    const slingMesh = markNamedPart(makeMesh('duffel_shoulder_sling', slingGeo, matWebbing));
    animGroup.add(slingMesh);
    slingGeo.dispose();
  }

  // Interior Tactical Loadout (strictly below hollow vaulted lid ceiling)
  if (kitConfig === 'full_kit' || kitConfig === 'recon_sling') {
    const cavityFloorY = L.skidH + L.bagH * 0.26;
    const medW = Math.min(0.22 * S, L.bagW * 0.28);
    const medH = 0.11 * S;
    const medD = 0.18 * S;
    const medGeo = makeRoundedBox(medW, medH, medD, 0.016 * S, 2, 2.3);
    const medMesh = markNamedPart(makeMesh('duffel_interior_medkit', medGeo, matMedkit));
    medMesh.position.set(-L.bagW * 0.19, cavityFloorY + medH * 0.5, 0.02 * S);
    medMesh.rotation.y = 0.08;
    animGroup.add(medMesh);
    medGeo.dispose();

    const matMedDecal = makeCanvasDecal('mat_duffel_medkit_cross', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EAECEF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.38, h * 0.16, w * 0.24, h * 0.68);
      ctx2d.fillRect(w * 0.16, h * 0.38, w * 0.68, h * 0.24);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.04 });

    mountSurfaceDecal('duffel_medkit_emblem', medMesh, matMedDecal, [medW * 0.56, medW * 0.56], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const ammoW = Math.min(0.24 * S, L.bagW * 0.30);
    const ammoH = 0.13 * S;
    const ammoD = 0.16 * S;
    const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW, ammoH, ammoD, 0.012 * S, 1, 2.8));
    const ammoMesh = markNamedPart(makeMesh('duffel_interior_ammo_tin', ammoGeo, matHardware));
    ammoMesh.position.set(L.bagW * 0.18, cavityFloorY + ammoH * 0.5, -0.02 * S);
    ammoMesh.rotation.y = -0.06;
    animGroup.add(ammoMesh);
    ammoGeo.dispose();

    const rTarp = 0.048 * S;
    const tarpGeo = makeLatheProfile([
      [0, -0.14 * S], [rTarp * 0.9, -0.13 * S], [rTarp, -0.09 * S],
      [rTarp, 0.09 * S], [rTarp * 0.9, 0.13 * S], [0, 0.14 * S]
    ], 12);
    const tarpMesh = makeMesh('duffel_interior_tarp_roll', tarpGeo, matTarp);
    tarpMesh.rotation.z = Math.PI * 0.5;
    tarpMesh.position.set(0.02 * S, cavityFloorY + rTarp, 0.10 * S);
    animGroup.add(tarpMesh);
    tarpGeo.dispose();
  }

  // 4. Hinged U-Zip Top Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bagW * 0.99, L.bagW * 0.94, L.lidH, L.bagD * 0.99, L.bagD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('duffel_top_lid', lidGeo, matFabric));
  lidMesh.position.set(0, L.lidH * 0.5, L.bagD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = makeVaultedChestBox(
    0.048 * S, 0.050 * S, L.lidH + 0.012 * S, L.bagD + 0.016 * S, L.bagD * 0.96 + 0.016 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  );
  for (const [bi, sx] of [-1, 1].entries()) {
    const band = makeMesh(`duffel_lid_strap_${bi + 1}`, lidBandGeo, matWebbing);
    band.position.set(sx * L.strapX, L.lidH * 0.5, L.bagD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Heavy-duty brass zipper track & twin knotted zipper pulls along front rim
  const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.92, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const zipTrack = makeMesh('duffel_lid_zipper_track', zipTrackGeo, matBrass);
  zipTrack.position.set(0, 0.012 * S, L.bagD + 0.003 * S);
  lidOffset.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const zipBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  for (const [zi, zx] of [-0.032 * S, 0.032 * S].entries()) {
    const pull = makeMesh(`duffel_zip_pull_${zi + 1}`, zipPullGeo, matHardware);
    pull.position.set(zx, -0.006 * S, L.bagD + 0.014 * S);
    pull.rotation.z = zi === 0 ? 0.16 : -0.16;
    lidOffset.add(pull);

    const bead = makeMesh(`duffel_zip_glow_${zi + 1}`, zipBeadGeo, matBeacon, false);
    bead.position.set(zx * 1.18, -0.028 * S, L.bagD + 0.016 * S);
    lidOffset.add(bead);
  }
  zipPullGeo.dispose();
  zipBeadGeo.dispose();

  // Top-Down Detail: Lid ID Stencil Panel & Criss-Cross Shock Cord Bungee
  const idFrameGeo = makeRoundedBox(0.22 * S, 0.016 * S, 0.13 * S, 0.006 * S, 1, 2.5);
  const idFrame = markNamedPart(makeMesh('duffel_lid_id_frame', idFrameGeo, matRubber));
  idFrame.position.set(0, L.lidH + L.archH + 0.002 * S, L.bagD * 0.5);
  lidOffset.add(idFrame);
  idFrameGeo.dispose();

  const matTopIdDecal = makeCanvasDecal('mat_duffel_top_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E2D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3036';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAC-65L', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FIELD SUPPLY', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('duffel_lid_id_card', idFrame, matTopIdDecal, [0.195 * S, 0.105 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Top-lid shock-cord bungee grommets & criss-cross cords (zero Z-fighting via stepped Y)
  const rGrommet = 0.014 * S;
  const gromGeo = new THREE.CylinderGeometry(rGrommet, rGrommet, 0.016 * S, 8);
  const bungeeY = L.lidH + L.archH * 0.88;
  const bxIn = L.strapX * 0.86;
  const bzFront = L.bagD * 0.5 + L.bagD * 0.24;
  const bzRear = L.bagD * 0.5 - L.bagD * 0.24;
  for (const sx of [-1, 1]) {
    for (const [gi, gz] of [bzRear, bzFront].entries()) {
      const grom = makeMesh(`duffel_bungee_grom_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, gromGeo, matBrass);
      grom.position.set(sx * bxIn, bungeeY, gz);
      lidOffset.add(grom);
    }
  }
  gromGeo.dispose();

  const rCord = 0.006 * S;
  makeStrutBetween('duffel_bungee_cord_1', [-bxIn, bungeeY + 0.008 * S, bzRear], [bxIn, bungeeY + 0.008 * S, bzFront], rCord, matWebbing, { embed: 0.006 * S, parent: lidOffset });
  makeStrutBetween('duffel_bungee_cord_2', [bxIn, bungeeY + 0.016 * S, bzRear], [-bxIn, bungeeY + 0.016 * S, bzFront], rCord, matWebbing, { embed: 0.006 * S, parent: lidOffset });

  // 5. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.bagH * 0.46, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.bagD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.strapX * 0.56, L.skidH + L.bagH * 0.44, L.bagD * 0.5 + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tactical_duffel',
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