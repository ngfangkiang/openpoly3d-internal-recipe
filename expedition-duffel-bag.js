// Asset: expedition_duffel_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'expedition_duffel_bag',
  name: 'Expedition Duffel Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'duffel', 'bag', 'luggage', 'travel', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside duffel cavity for packed supplies, tools, or pickup items',
    top_stack: 'Top crown of closed duffel flap for resting hats, maps, or small gear',
    slot_1: 'Right-end brass carabiner loop for clipping lanterns, bottles, or keychains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'alpine_navy', 'heritage_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasShoulderStrap: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Expedition Duffel',
      values: { colorway: 'ranger_olive', accentColor: '', bagLength: 0.72, hasShoulderStrap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Daypack Duffel',
      values: { colorway: 'alpine_navy', accentColor: '', bagLength: 0.56, hasShoulderStrap: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overland Cargo Duffel',
      values: { colorway: 'heritage_tan', accentColor: '', bagLength: 0.92, hasShoulderStrap: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Trail Beacon Duffel',
      values: { colorway: 'alpine_navy', accentColor: '#00E5FF', bagLength: 0.76, hasShoulderStrap: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Grab-Handle Camp Duffel',
      values: { colorway: 'heritage_tan', accentColor: '#FF9E2C', bagLength: 0.80, hasShoulderStrap: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_oil_lantern',
    'rolled_sleeping_bag',
    'insulated_trail_canteen',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'alpine_navy', 'heritage_tan'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 0.56, 0.92, 0.72);
  const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasShoulderStrap, openAmount, nightMode, scale: scaleVal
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
    ranger_olive: {
      canvas: '#4A6344', leather: '#6B4226', webbing: '#2E3630',
      lining: '#C9B18B', rubber: '#2C3138', hardware: '#D4A24C',
      blanket: '#B84A39', beacon: '#FF9E2C'
    },
    alpine_navy: {
      canvas: '#2F4D7A', leather: '#5E3B28', webbing: '#232B38',
      lining: '#B8C4D4', rubber: '#262C36', hardware: '#B8C4D0',
      blanket: '#D9822B', beacon: '#00E5FF'
    },
    heritage_tan: {
      canvas: '#B58D5B', leather: '#5A3620', webbing: '#3B3028',
      lining: '#D9C8AE', rubber: '#332C28', hardware: '#D9A74A',
      blanket: '#3B7A57', beacon: '#FF7043'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = bagLength * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.34 * S;
  const footH = 0.022 * S;
  const lidH = 0.082 * S;
  const archH = 0.058 * S;
  const endPocketW = 0.068 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const strapX = bodyW * 0.24;
  const rDring = 0.022 * S;
  const rRivet = 0.0085 * S;
  const rRoll = 0.062 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, lidH, archH,
    endPocketW, lidHingeY, lidHingeZ, strapX,
    rDring, rRivet, rRoll, hasShoulderStrap
  });

  const matCanvas = makeMat('mat_duffel_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_duffel_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matWebbing = makeMat('mat_duffel_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matLining = makeMat('mat_duffel_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.82, metalness: 0.02
  });
  const matRubber = makeMat('mat_duffel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_duffel_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlanket = makeMat('mat_duffel_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_duffel_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_duffel_canvas) matByName.mat_duffel_canvas.color.set(p.canvas);
    if (matByName.mat_duffel_leather) matByName.mat_duffel_leather.color.set(p.leather);
    if (matByName.mat_duffel_webbing) matByName.mat_duffel_webbing.color.set(p.webbing);
    if (matByName.mat_duffel_lining) matByName.mat_duffel_lining.color.set(p.lining);
    if (matByName.mat_duffel_rubber) matByName.mat_duffel_rubber.color.set(p.rubber);
    if (matByName.mat_duffel_hardware) matByName.mat_duffel_hardware.color.set(p.hardware);
    if (matByName.mat_duffel_blanket) matByName.mat_duffel_blanket.color.set(p.blanket);
    if (matByName.mat_duffel_beacon) {
      matByName.mat_duffel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_duffel_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_duffel_beacon, bHex, 1.35);
    }
  });

  // --- Primary Lower Hollow Duffel Tub ---
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.038 * S, L.bodyH * 0.72, 0.024 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('duffel_body', bodyGeo, matCanvas));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Reinforced saddle-leather lower boot (stepped outward to prevent coplanar Z-fighting)
  const bootH = 0.064 * S;
  const bootGeo = makeRoundedBox(L.bodyW + 0.012 * S, bootH, L.bodyD + 0.012 * S, 0.022 * S, 2, 2.35);
  const bootMesh = markNamedPart(makeMesh('duffel_base_boot', bootGeo, matLeather));
  bootMesh.position.set(0, L.footH + bootH * 0.5, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // Molded rubber bottom skid feet
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.062 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const skid = makeMesh(`duffel_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidGeo, matRubber);
      skid.position.set(sx * (L.bodyW * 0.34), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.30));
      animGroup.add(skid);
    }
  }
  skidGeo.dispose();

  // Interior floor liner + packed expedition gear (kept below lidHingeY so zero clip with hollow lid)
  const linerGeo = makeRoundedBox(L.bodyW - 0.095 * S, 0.018 * S, L.bodyD - 0.095 * S, 0.006 * S, 1, 2.5);
  const linerMesh = makeMesh('duffel_interior_liner', linerGeo, matLining);
  linerMesh.position.set(0, L.footH + L.bodyH * 0.30, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const rollPts = [
    [0, -0.14 * S], [L.rRoll * 0.88, -0.135 * S], [L.rRoll, -0.10 * S],
    [L.rRoll * 1.02, 0], [L.rRoll, 0.10 * S], [L.rRoll * 0.88, 0.135 * S], [0, 0.14 * S]
  ];
  const rollGeo = makeLatheProfile(rollPts, 14);
  const rollMesh = markNamedPart(makeMesh('duffel_interior_blanket', rollGeo, matBlanket));
  rollMesh.rotation.z = Math.PI * 0.5;
  rollMesh.position.set(-L.bodyW * 0.16, L.footH + L.bodyH * 0.56, -0.02 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const gearBlobGeo = makeSmoothBlob(0.072 * S, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.45, scaleY: 0.62, scaleZ: 1.05, seed: 19
  });
  const gearBlob = makeMesh('duffel_interior_jacket', gearBlobGeo, matLining);
  gearBlob.position.set(L.bodyW * 0.16, L.footH + L.bodyH * 0.54, 0.015 * S);
  animGroup.add(gearBlob);
  gearBlobGeo.dispose();

  // --- Side End Pockets, End Grab Loops & D-Ring Anchor Tabs ---
  const endPocketGeo = makeRoundedBox(L.endPocketW, L.bodyH * 0.84, L.bodyD * 0.80, 0.024 * S, 2, 2.25);
  const endWeltGeo = makeRoundedBox(0.016 * S, 0.018 * S, L.bodyD * 0.58, 0.006 * S, 1, 2.6);
  const tabGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.048 * S, 0.007 * S, 1, 2.5);
  const dRingGeo = new THREE.TorusGeometry(L.rDring, 0.0045 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pocketX = sx * (L.bodyW * 0.5 + L.endPocketW * 0.5 - 0.018 * S);

    const endPocket = markNamedPart(makeMesh(`duffel_end_pocket_${tag}`, endPocketGeo, matCanvas));
    endPocket.position.set(pocketX, L.footH + L.bodyH * 0.50, 0);
    animGroup.add(endPocket);

    const endWelt = makeMesh(`duffel_end_welt_${tag}`, endWeltGeo, matLeather);
    endWelt.position.set(pocketX + sx * (L.endPocketW * 0.44), L.footH + L.bodyH * 0.68, 0);
    animGroup.add(endWelt);

    const grabPts = [
      [pocketX + sx * (L.endPocketW * 0.36), L.footH + L.bodyH * 0.42, -0.055 * S],
      [pocketX + sx * (L.endPocketW * 0.66), L.footH + L.bodyH * 0.44, -0.032 * S],
      [pocketX + sx * (L.endPocketW * 0.68), L.footH + L.bodyH * 0.44, 0.032 * S],
      [pocketX + sx * (L.endPocketW * 0.36), L.footH + L.bodyH * 0.42, 0.055 * S]
    ];
    const grabGeo = makeTaperedTube(grabPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [sx, 0, 0] });
    const grabLoop = makeMesh(`duffel_end_handle_${tag}`, grabGeo, matWebbing);
    animGroup.add(grabLoop);
    grabGeo.dispose();

    const anchorTab = makeMesh(`duffel_dring_tab_${tag}`, tabGeo, matLeather);
    anchorTab.position.set(sx * (L.bodyW * 0.5 + L.endPocketW - 0.022 * S), L.footH + L.bodyH * 0.78, 0);
    animGroup.add(anchorTab);

    const dRing = makeMesh(`duffel_dring_${tag}`, dRingGeo, matHardware);
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(sx * (L.bodyW * 0.5 + L.endPocketW - 0.002 * S), L.footH + L.bodyH * 0.78, 0);
    animGroup.add(dRing);

    const endRivet = makeMesh(`duffel_end_rivet_${tag}`, rivetGeo, matHardware);
    endRivet.position.set(sx * (L.bodyW * 0.5 + L.endPocketW - 0.011 * S), L.footH + L.bodyH * 0.78, 0);
    animGroup.add(endRivet);
  }
  endPocketGeo.dispose(); endWeltGeo.dispose(); tabGeo.dispose(); dRingGeo.dispose();

  // --- Front Utility Pocket, Brand Patch Decal & Rear Trolley Sleeve ---
  const frontPocketW = L.bodyW * 0.38;
  const frontPocketH = L.bodyH * 0.58;
  const frontPocketD = 0.038 * S;
  const frontPocketGeo = makeRoundedBox(frontPocketW, frontPocketH, frontPocketD, 0.013 * S, 2, 2.3);
  const frontPocket = markNamedPart(makeMesh('duffel_front_pocket', frontPocketGeo, matCanvas));
  frontPocket.position.set(0, L.footH + L.bodyH * 0.48, L.bodyD * 0.5 + frontPocketD * 0.5 - 0.014 * S);
  animGroup.add(frontPocket);
  frontPocketGeo.dispose();

  const frontFlapGeo = makeRoundedBox(frontPocketW * 0.94, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const frontFlap = makeMesh('duffel_front_zip_flap', frontFlapGeo, matLeather);
  frontFlap.position.set(0, L.footH + L.bodyH * 0.48 + frontPocketH * 0.34, L.bodyD * 0.5 + frontPocketD - 0.010 * S);
  animGroup.add(frontFlap);
  frontFlapGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const frontPull = makeMesh('duffel_front_zip_pull', zipPullGeo, matHardware);
  frontPull.position.set(frontPocketW * 0.28, L.footH + L.bodyH * 0.48 + frontPocketH * 0.22, L.bodyD * 0.5 + frontPocketD - 0.004 * S);
  animGroup.add(frontPull);

  // Front expedition woven patch decal
  const matPatchDecal = makeCanvasDecal('mat_duffel_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.56);
    ctx2d.lineTo(w * 0.44, h * 0.24);
    ctx2d.lineTo(w * 0.54, h * 0.42);
    ctx2d.lineTo(w * 0.62, h * 0.30);
    ctx2d.lineTo(w * 0.74, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAILBOUND', w * 0.5, h * 0.82, w - 40);
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.05 });

  mountSurfaceDecal('duffel_brand_patch', frontPocket, matPatchDecal, [frontPocketW * 0.64, frontPocketH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 detail: luggage trolley pass-through sleeve + reflective safety strip
  const backSleeveGeo = makeRoundedBox(L.bodyW * 0.42, L.bodyH * 0.46, 0.018 * S, 0.006 * S, 1, 2.5);
  const backSleeve = markNamedPart(makeMesh('duffel_back_sleeve', backSleeveGeo, matWebbing));
  backSleeve.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backSleeve);
  backSleeveGeo.dispose();

  const backReflectGeo = makeRoundedBox(L.bodyW * 0.34, 0.016 * S, 0.009 * S, 0.003 * S, 1, 2.6);
  const backReflect = makeMesh('duffel_back_reflector', backReflectGeo, matBeacon, false);
  backReflect.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(backReflect);
  backReflectGeo.dispose();

  // --- Twin Vertical Webbing Compression Straps & Brass Buckles ---
  const vertStrapGeo = makeRoundedBox(0.036 * S, L.bodyH - 0.014 * S, L.bodyD + 0.022 * S, 0.008 * S, 1, 2.6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`duffel_body_strap_${tag}`, vertStrapGeo, matWebbing);
    strap.position.set(sx * L.strapX, L.footH + L.bodyH * 0.49, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const buckle = makeMesh(`duffel_buckle_${tag}_${sz > 0 ? 'f' : 'b'}`, buckleGeo, matHardware);
      buckle.position.set(sx * L.strapX, L.footH + L.bodyH * 0.72, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(buckle);

      const strapRivet = makeMesh(`duffel_strap_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      strapRivet.position.set(sx * L.strapX, L.footH + L.bodyH * 0.34, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(strapRivet);
    }
  }
  vertStrapGeo.dispose(); buckleGeo.dispose();

  // --- Hero Asymmetry: Right-End Leather Luggage Tag + Clip-On Night Trail Beacon ---
  const tagX = L.bodyW * 0.5 + L.endPocketW + 0.006 * S;
  const luggageTagGeo = makeRoundedBox(0.012 * S, 0.072 * S, 0.044 * S, 0.005 * S, 1, 2.4);
  const luggageTag = markNamedPart(makeMesh('duffel_luggage_tag', luggageTagGeo, matLeather));
  luggageTag.position.set(tagX, L.footH + L.bodyH * 0.56, 0.032 * S);
  luggageTag.rotation.set(0.08, 0.14, -0.09);
  animGroup.add(luggageTag);
  luggageTagGeo.dispose();

  const beaconBodyGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('duffel_trail_beacon', beaconBodyGeo, matBeacon, false));
  beaconMesh.position.set(tagX + 0.004 * S, L.footH + L.bodyH * 0.65, -0.024 * S);
  animGroup.add(beaconMesh);
  beaconBodyGeo.dispose();

  // --- Conditional Structure Knob: Draped Padded Shoulder Strap ---
  if (L.hasShoulderStrap) {
    const endX = L.bodyW * 0.5 + L.endPocketW - 0.002 * S;
    const endY = L.footH + L.bodyH * 0.78;
    const strapPts = [
      [-endX, endY, 0],
      [-endX - 0.022 * S, L.footH + L.bodyH * 0.42, L.bodyD * 0.28],
      [-L.bodyW * 0.34, L.footH + 0.042 * S, L.bodyD * 0.5 + 0.056 * S],
      [0, L.footH + 0.028 * S, L.bodyD * 0.5 + 0.072 * S],
      [L.bodyW * 0.34, L.footH + 0.042 * S, L.bodyD * 0.5 + 0.056 * S],
      [endX + 0.022 * S, L.footH + L.bodyH * 0.42, L.bodyD * 0.28],
      [endX, endY, 0]
    ];
    const shoulderGeo = makeTaperedTube(strapPts, 0.017 * S, 24, 6, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    });
    const shoulderStrap = markNamedPart(makeMesh('duffel_shoulder_strap', shoulderGeo, matWebbing));
    animGroup.add(shoulderStrap);
    shoulderGeo.dispose();

    const padGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.048 * S, 0.010 * S, 2, 2.3);
    const shoulderPad = markNamedPart(makeMesh('duffel_shoulder_pad', padGeo, matLeather));
    shoulderPad.position.set(0, L.footH + 0.032 * S, L.bodyD * 0.5 + 0.072 * S);
    shoulderPad.rotation.x = 0.24;
    animGroup.add(shoulderPad);
    padGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`duffel_strap_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matHardware);
      clasp.position.set(sx * (endX + 0.008 * S), endY - 0.020 * S, 0.010 * S);
      clasp.rotation.z = sx * 0.22;
      animGroup.add(clasp);
    }
    claspGeo.dispose();
  }

  // --- Articulated Hinged Top Flap (`lid_pivot` -> `lid_open_offset`) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW * 0.99, L.bodyW * 0.96, L.lidH, L.bodyD * 0.99, L.bodyD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('duffel_lid', lidGeo, matCanvas));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted webbing ribs across lid crown
  const lidBandGeo = makeVaultedChestBox(0.038 * S, 0.038 * S, L.lidH + 0.010 * S, L.bodyD + 0.014 * S, L.bodyD + 0.014 * S, L.archH + 0.009 * S, {
    hollow: true, wallThickness: 0.018 * S
  });
  for (const sx of [-1, 1]) {
    const lidBand = makeMesh(`duffel_lid_strap_${sx > 0 ? 'l' : 'r'}`, lidBandGeo, matWebbing);
    lidBand.position.set(sx * L.strapX, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(lidBand);
  }
  lidBandGeo.dispose();

  // Top-down daisy-chain webbing rail + reflective piping along crown
  const crownY = L.lidH + L.archH;
  const daisyBaseGeo = makeRoundedBox(L.bodyW * 0.38, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5);
  const daisyBase = makeMesh('duffel_top_daisy_chain', daisyBaseGeo, matLeather);
  daisyBase.position.set(0, crownY - 0.002 * S, L.bodyD * 0.5);
  lidOffset.add(daisyBase);
  daisyBaseGeo.dispose();

  const loopGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  for (const [li, lx] of [[1, -0.08 * S], [2, 0], [3, 0.08 * S]]) {
    const loop = makeMesh(`duffel_daisy_loop_${li}`, loopGeo, matWebbing);
    loop.position.set(lx, crownY + 0.006 * S, L.bodyD * 0.5);
    lidOffset.add(loop);
  }
  loopGeo.dispose();

  // Twin arched carry handles + central stitched leather grip wrap on lidOffset
  for (const [hi, hzOff] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const hPts = [
      [-L.strapX, L.lidH + L.archH * 0.35, L.bodyD * 0.5 + hzOff * 1.45],
      [-L.strapX * 0.62, crownY + 0.095 * S, L.bodyD * 0.5 + hzOff * 0.55],
      [0, crownY + 0.115 * S, L.bodyD * 0.5 + hzOff * 0.25],
      [L.strapX * 0.62, crownY + 0.095 * S, L.bodyD * 0.5 + hzOff * 0.55],
      [L.strapX, L.lidH + L.archH * 0.35, L.bodyD * 0.5 + hzOff * 1.45]
    ];
    const handleGeo = makeTaperedTube(hPts, 0.012 * S, 16, 6, { profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0] });
    const handleMesh = markNamedPart(makeMesh(`duffel_carry_handle_${hi}`, handleGeo, matWebbing));
    lidOffset.add(handleMesh);
    handleGeo.dispose();
  }

  const gripWrapGeo = makeRoundedBox(0.115 * S, 0.036 * S, 0.048 * S, 0.014 * S, 2, 2.2);
  const gripWrap = markNamedPart(makeMesh('duffel_handle_grip_wrap', gripWrapGeo, matLeather));
  gripWrap.position.set(0, crownY + 0.114 * S, L.bodyD * 0.5);
  lidOffset.add(gripWrap);
  gripWrapGeo.dispose();

  for (const sx of [-1, 1]) {
    const snap = makeMesh(`duffel_grip_snap_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    snap.position.set(sx * 0.032 * S, crownY + 0.114 * S, L.bodyD * 0.5 + 0.023 * S);
    lidOffset.add(snap);
  }

  // Front storm-flap & dual zipper pulls on lid lip
  const lidLipGeo = makeRoundedBox(L.bodyW * 0.86, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const lidLip = makeMesh('duffel_lid_zip_welt', lidLipGeo, matLeather);
  lidLip.position.set(0, 0.008 * S, L.bodyD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  for (const sx of [-1, 1]) {
    const pull = makeMesh(`duffel_lid_zip_pull_${sx > 0 ? 'l' : 'r'}`, zipPullGeo, matHardware);
    pull.position.set(sx * 0.026 * S, -0.006 * S, L.bodyD + 0.014 * S);
    lidOffset.add(pull);
  }
  zipPullGeo.dispose();
  rivetGeo.dispose();

  // --- Sockets & Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, crownY + 0.014 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + L.endPocketW + 0.012 * S, L.footH + L.bodyH * 0.78, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_duffel_body',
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