// Asset: rubber_grip_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'rubber_grip_pad',
  name: 'Heavy-Duty Rubber Grip Pad',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'anti_slip_surface', 'customizable_colorway'],
  sceneTags: ['rubber', 'grip', 'pad', 'mat', 'hardware', 'product', 'industrial', 'ergonomic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout anchor above the grip pad center',
    top_stack: 'Top center of the vulcanized traction deck for resting tools, weights, or hardware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'hazard_amber', 'arctic_silicone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.16,
      step: 0.02
    },
    treadRows: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasBumperFrame: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Pro Grip Pad',
      values: { colorway: 'obsidian_pro', accentColor: '', padThickness: 0.11, treadRows: 4, hasBumperFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Arctic Desk Pad',
      values: { colorway: 'arctic_silicone', accentColor: '', padThickness: 0.08, treadRows: 3, hasBumperFrame: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Workshop Bumper Pad',
      values: { colorway: 'hazard_amber', accentColor: '', padThickness: 0.16, treadRows: 5, hasBumperFrame: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Studio Night Guide Pad',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', padThickness: 0.12, treadRows: 4, hasBumperFrame: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Frameless Deep-Tread Mat',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', padThickness: 0.14, treadRows: 5, hasBumperFrame: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_wrist_rest',
    'anti_vibration_leveling_foot',
    'magnetic_tool_tray',
    'aluminum_clamp_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'hazard_amber', 'arctic_silicone'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padThickness = clamp(options.padThickness, 0.08, 0.16, 0.11);
  const treadRows = clampInt(options.treadRows, 3, 5, 4);
  const hasBumperFrame = options.hasBumperFrame !== undefined ? Boolean(options.hasBumperFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padThickness, treadRows, hasBumperFrame, nightMode, scale: scaleVal
  });

  const PALETTES = {
    obsidian_pro:    { rubber: '#2C313A', tread: '#3C434F', metal: '#B8C4D0', trim: '#1F232A', led: '#00E5FF' },
    hazard_amber:    { rubber: '#33363C', tread: '#D98A2B', metal: '#9AA6B4', trim: '#23262C', led: '#FF9E2C' },
    arctic_silicone: { rubber: '#C8D2DC', tread: '#8D9AA8', metal: '#4B5563', trim: '#707C8A', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const padW = 0.96 * S;
  const padD = 0.72 * S;
  const padH = padThickness * S;
  const footH = 0.022 * S;
  const baseCenterY = footH + padH * 0.5 - 0.008 * S;
  const baseTopY = baseCenterY + padH * 0.5;
  const deckW = 0.74 * S;
  const deckD = 0.52 * S;
  const deckH = 0.032 * S;
  const deckRecessD = 0.018 * S;
  const deckCenterY = baseTopY + deckH * 0.5 - 0.014 * S;
  const deckTopY = deckCenterY + deckH * 0.5;
  const deckFloorY = deckTopY - deckRecessD;
  const ribH = 0.026 * S;
  const rGrommet = 0.028 * S;
  const rBolt = 0.014 * S;
  const rRing = 0.034 * S;

  const L = strictLayout({
    S, padW, padD, padH, footH, baseCenterY, baseTopY,
    deckW, deckD, deckH, deckRecessD, deckCenterY, deckTopY, deckFloorY,
    ribH, rGrommet, rBolt, rRing, treadRows, hasBumperFrame
  });

  const matRubber = makeMat('mat_grip_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber', aoMode: 'cool'
  });
  const matTread = makeMat('mat_grip_tread', 'secondary_trim', {
    color: pal.tread, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_grip_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrimDark = makeMat('mat_grip_trim_dark', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.16, microKind: 'rubber'
  });
  const matLed = makeMat('mat_grip_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_grip_tread) matByName.mat_grip_tread.color.set(p.tread);
    if (matByName.mat_grip_metal) matByName.mat_grip_metal.color.set(p.metal);
    if (matByName.mat_grip_trim_dark) matByName.mat_grip_trim_dark.color.set(p.trim);
    if (matByName.mat_grip_led) {
      matByName.mat_grip_led.color.set(lHex);
      setDayEmissive(matByName.mat_grip_led, lHex, 0.22);
      setNightEmissive(matByName.mat_grip_led, lHex, 1.45);
    }
  });

  const baseGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.044 * S, 3, 2.6, 0.96);
  const baseMesh = markNamedPart(makeMesh('grip_pad_base', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.036 * S, L.deckRecessD, 0.008 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('grip_pad_deck', deckGeo, matTrimDark));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
  const grommetGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rGrommet, L.rGrommet * 1.08, 0.020 * S, 12));
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`grip_foot_${tag}`, footGeo, matTrimDark);
      foot.position.set(sx * (L.padW * 0.37), L.footH * 0.5, sz * (L.padD * 0.35));
      animGroup.add(foot);

      const grommet = makeMesh(`grip_grommet_${tag}`, grommetGeo, matMetal);
      grommet.position.set(sx * (L.padW * 0.43), L.baseTopY + 0.002 * S, sz * (L.padD * 0.41));
      animGroup.add(grommet);

      const bolt = makeMesh(`grip_bolt_${tag}`, boltGeo, matTrimDark);
      bolt.position.set(sx * (L.padW * 0.43), L.baseTopY + 0.011 * S, sz * (L.padD * 0.41));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  grommetGeo.dispose();
  boltGeo.dispose();

  const innerW = L.deckW - 0.10 * S;
  const innerD = L.deckD - 0.10 * S;
  const spineW = 0.044 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, L.ribH * 0.92, innerD * 0.94, 0.008 * S, 2, 2.4, 0.88));
  const spineMesh = markNamedPart(makeMesh('grip_center_spine', spineGeo, matTread));
  spineMesh.position.set(0, L.deckFloorY + L.ribH * 0.46 - 0.006 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribW = (innerW - spineW - 0.056 * S) * 0.5;
  const ribPitchZ = innerD / L.treadRows;
  const ribD = Math.min(0.052 * S, ribPitchZ * 0.58);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, L.ribH, ribD, 0.009 * S, 2, 2.4, 0.86));
  const ribX = spineW * 0.5 + 0.022 * S + ribW * 0.5;
  const ribY = L.deckFloorY + L.ribH * 0.5 - 0.006 * S;

  for (let row = 0; row < L.treadRows; row++) {
    const zPos = -innerD * 0.5 + ribPitchZ * (row + 0.5);
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`grip_tread_r${row + 1}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTread);
      rib.position.set(sx * ribX, ribY, zPos);
      rib.rotation.y = sx * 0.08;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const specBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, 2.6));
  const specBezel = markNamedPart(makeMesh('grip_spec_bezel', specBezelGeo, matMetal));
  mountOnBounds(specBezel, baseMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  specBezelGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_grip_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRIP-70A PRO', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ANTI-SLIP ELASTOMER', w * 0.5, h * 0.72, w - 56);
  }, {
    width: 512, height: 144, roughness: 0.28, metalness: 0.15,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('grip_spec_plaque', specBezel, matSpecDecal, [0.24 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledHousingGeo = makeRoundedBox(0.085 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.5);
  const ledStripGeo = makeRoundedBox(0.064 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const ledHousing = makeMesh(`grip_led_housing_${side}`, ledHousingGeo, matTrimDark);
    mountOnBounds(ledHousing, baseMesh, '+z', 0.008 * S, [sx * 0.28 * S, 0, 0], animGroup);

    const ledStrip = makeMesh(`grip_led_strip_${side}`, ledStripGeo, matLed, false);
    mountOnBounds(ledStrip, ledHousing, '+z', 0.004 * S, [0, 0, 0], animGroup);
  }
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  const rearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.padH * 0.72, 0.044 * S, 0.010 * S, 2, 2.5));
  const rearHousing = markNamedPart(makeMesh('grip_rear_handle_housing', rearHousingGeo, matTrimDark));
  mountOnBounds(rearHousing, baseMesh, '-z', 0.012 * S, [0, 0, 0], animGroup);
  rearHousingGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const rearBar = markNamedPart(makeMesh('grip_rear_hang_bar', rearBarGeo, matMetal));
  mountOnBounds(rearBar, rearHousing, '-z', 0.008 * S, [0, 0, 0], animGroup);
  rearBarGeo.dispose();

  if (L.hasBumperFrame) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.padH * 0.68, L.padD * 0.80, 0.011 * S, 2, 2.6));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.padH * 0.86, 0.068 * S, 0.009 * S, 2, 2.5));
    const dringGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const rail = markNamedPart(makeMesh(`grip_bumper_rail_${side}`, railGeo, matMetal));
      rail.position.set(sx * (L.padW * 0.5 + 0.010 * S), L.baseCenterY, 0);
      animGroup.add(rail);

      for (const sz of [-1, 1]) {
        const clampMesh = makeMesh(`grip_rail_clamp_${side}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrimDark);
        clampMesh.position.set(sx * (L.padW * 0.5 - 0.006 * S), L.baseCenterY, sz * (L.padD * 0.28));
        animGroup.add(clampMesh);
      }

      const dring = makeMesh(`grip_tie_dring_${side}`, dringGeo, matMetal);
      dring.rotation.y = Math.PI * 0.5;
      dring.position.set(sx * (L.padW * 0.5 + 0.026 * S), L.baseCenterY, 0);
      animGroup.add(dring);
    }
    railGeo.dispose();
    clampGeo.dispose();
    dringGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.deckTopY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckFloorY + L.ribH - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rubber_grip_pad',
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