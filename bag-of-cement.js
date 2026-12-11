// Asset: bag_of_cement | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized 50kg Portland cement sack stack with wooden mini-pallet, forged masonry trowel, and site safety beacon.
// Zero raw hero primitives · V1.1 spatial prop role inference · 4-view decal & PBR roughness ladder.

export const meta = {
  id: 'bag_of_cement',
  name: 'Bag of Cement',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['construction', 'cement', 'masonry', 'craft', 'resource', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the highest cement sack for stacking tools, blueprints, or extra bags',
    slot_1: 'Side deck anchor for placing a trowel, bucket, or small construction prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'portland_kraft',
      options: ['portland_kraft', 'rapid_set_orange', 'marine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagStackCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPalletAndTrowel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bagPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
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
      label: 'Portland Pallet Stack',
      values: {
        colorway: 'portland_kraft',
        accentColor: '',
        bagStackCount: 2,
        hasPalletAndTrowel: true,
        bagPlumpness: 1.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Single Loose Sack',
      values: {
        colorway: 'portland_kraft',
        accentColor: '',
        bagStackCount: 1,
        hasPalletAndTrowel: false,
        bagPlumpness: 0.85,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Rapid-Set Depot',
      values: {
        colorway: 'rapid_set_orange',
        accentColor: '',
        bagStackCount: 3,
        hasPalletAndTrowel: true,
        bagPlumpness: 1.2,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Site Marine Mix',
      values: {
        colorway: 'marine_slate',
        accentColor: '#FF9E2C',
        bagStackCount: 2,
        hasPalletAndTrowel: true,
        bagPlumpness: 1.05,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Triple Floor Stack',
      values: {
        colorway: 'rapid_set_orange',
        accentColor: '#00E5FF',
        bagStackCount: 3,
        hasPalletAndTrowel: false,
        bagPlumpness: 1.1,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'concrete_mixer_drum',
    'wooden_cargo_pallet',
    'masonry_brick_stack',
    'construction_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeLoftSurface, makeTaperedTube, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['portland_kraft', 'rapid_set_orange', 'marine_slate'], 'portland_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagStackCount = clampInt(options.bagStackCount, 1, 3, 2);
  const hasPalletAndTrowel = options.hasPalletAndTrowel !== undefined ? Boolean(options.hasPalletAndTrowel) : true;
  const bagPlumpness = clamp(options.bagPlumpness, 0.85, 1.25, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagStackCount, hasPalletAndTrowel, bagPlumpness, nightMode, scale: scaleVal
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
    portland_kraft: {
      kraft: '#C79F6E',
      kraftDark: '#9E774A',
      band: '#C93B4B',
      tape: '#E5CFA8',
      powder: '#9AA1A8',
      wood: '#9C6B3F',
      steel: '#B8C4D0',
      grip: '#5A3A22',
      beacon: '#FF9E2C',
      ink: '#2B2622',
      labelTitle: 'PORTLAND',
      labelGrade: '50 KG · 42.5N'
    },
    rapid_set_orange: {
      kraft: '#D4A874',
      kraftDark: '#A87D4E',
      band: '#D96426',
      tape: '#F0DEC0',
      powder: '#A4ABB2',
      wood: '#8C5E35',
      steel: '#BCC8D4',
      grip: '#3A414A',
      beacon: '#FF9E2C',
      ink: '#2A1D15',
      labelTitle: 'RAPID SET',
      labelGrade: '50 KG · 52.5R'
    },
    marine_slate: {
      kraft: '#B9A388',
      kraftDark: '#8F7B64',
      band: '#2F6FD6',
      tape: '#DDD5C7',
      powder: '#8C96A2',
      wood: '#7D5836',
      steel: '#B0BCC8',
      grip: '#343D48',
      beacon: '#00E5FF',
      ink: '#1E2A3A',
      labelTitle: 'MARINE MIX',
      labelGrade: '50 KG · SULFATE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.portland_kraft;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bagW = 0.48 * S * (0.94 + 0.06 * bagPlumpness);
  const bagH = 0.165 * S * bagPlumpness;
  const bagD = 0.74 * S;
  const palletW = 0.94 * S;
  const palletD = 0.98 * S;
  const runnerH = 0.024 * S;
  const blockH = 0.068 * S;
  const slatH = 0.024 * S;
  const palletH = hasPalletAndTrowel ? (runnerH + blockH + slatH) : 0;
  const seamThick = 0.028 * S;
  const seamDepth = 0.036 * S;
  const rTwine = 0.0065 * S;
  const rNail = 0.0085 * S;
  const L = strictLayout({
    S, bagW, bagH, bagD,
    palletW, palletD, runnerH, blockH, slatH, palletH,
    seamThick, seamDepth, rTwine, rNail,
    bagStackCount, hasPalletAndTrowel
  });

  const matKraft = makeMat('mat_cement_kraft', 'primary_surface', {
    color: pal.kraft,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matTape = makeMat('mat_cement_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.80,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBand = makeMat('mat_cement_band', 'cloth_accent', {
    color: pal.band,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matPowder = makeMat('mat_cement_powder', 'stone_mineral', {
    color: pal.powder,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_trowel_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matGrip = makeMat('mat_trowel_grip', 'organic_skin', {
    color: pal.grip,
    roughness: 0.58,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBeacon = makeMat('mat_site_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.portland_kraft;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cement_kraft) matByName.mat_cement_kraft.color.set(p.kraft);
    if (matByName.mat_cement_tape) matByName.mat_cement_tape.color.set(p.tape);
    if (matByName.mat_cement_band) matByName.mat_cement_band.color.set(p.band);
    if (matByName.mat_cement_powder) matByName.mat_cement_powder.color.set(p.powder);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_trowel_steel) matByName.mat_trowel_steel.color.set(p.steel);
    if (matByName.mat_trowel_grip) matByName.mat_trowel_grip.color.set(p.grip);
    if (matByName.mat_site_beacon) {
      matByName.mat_site_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_site_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_site_beacon, bHex, 1.45);
    }
  });

  const matFrontDecal = makeCanvasDecal('mat_cement_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(36, 40, w - 72, 92);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, 88, w - 104);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.fillText('CEMENT', w * 0.5, 204, w - 96);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = 304;
    const rHex = 48;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * rHex;
      const py = cy + Math.sin(a) * rHex;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fillStyle = pal.band;
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('50', cx, cy + 2, 68);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText(pal.labelGrade, w * 0.5, 412, w - 96);

    ctx2d.fillStyle = pal.band;
    for (let sx = 44; sx < w - 56; sx += 36) {
      ctx2d.fillRect(sx, h - 66, 20, 18);
    }
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  const matBackDecal = makeCanvasDecal('mat_cement_back_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MIX RATIO 1 : 2 : 3', w * 0.5, 96, w - 96);

    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(52, 146, w - 104, 12);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STORE IN DRY PLACE', w * 0.5, 224, w - 96);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HEAVY LIFT · 50 KG NET', w * 0.5, 290, w - 96);

    for (let bx = 76; bx < w - 84; bx += 16) {
      const bw = (bx % 32 === 0) ? 9 : 4;
      ctx2d.fillRect(bx, 344, bw, 88);
    }
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

  const matSideDecal = makeCanvasDecal('mat_cement_side_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(8, 10, w - 16, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CEMENT 50KG', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 96, roughness: 0.80, metalness: 0.0 });

  // Superellipse cross-section for plump, pillowy kraft paper sack
  const radialCount = lodSeg(16, 12);
  const sackProfile = [];
  for (let i = 0; i < radialCount; i++) {
    const a = (i / radialCount) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
    const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78);
    sackProfile.push([sx, sy]);
  }

  function buildCementSack(idx, posXYZ, yawRad, includeBeaconTag) {
    const sackGroup = markNamedPart(makeGroup(`cement_sack_${idx}`));
    sackGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    sackGroup.rotation.y = yawRad;
    animGroup.add(sackGroup);

    const halfW = L.bagW * 0.5;
    const halfH = L.bagH * 0.5;
    const halfD = L.bagD * 0.5;

    const bodyGeo = makeLoftSurface(
      [
        [0, 0, -halfD],
        [0, 0, -halfD * 0.68],
        [0, 0, 0],
        [0, 0, halfD * 0.68],
        [0, 0, halfD]
      ],
      [
        { t: 0.0, profile: sackProfile, scaleX: halfW * 0.96, scaleY: halfH * 0.24 },
        { t: 0.16, profile: sackProfile, scaleX: halfW * 1.03, scaleY: halfH * 0.90 },
        { t: 0.5, profile: sackProfile, scaleX: halfW * 1.0, scaleY: halfH * 1.0 },
        { t: 0.84, profile: sackProfile, scaleX: halfW * 1.03, scaleY: halfH * 0.90 },
        { t: 1.0, profile: sackProfile, scaleX: halfW * 0.96, scaleY: halfH * 0.24 }
      ],
      {
        tubularSeg: lodSeg(14, 10),
        radialSeg: radialCount,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
      }
    );
    const bodyMesh = markNamedPart(makeMesh(`sack_${idx}_body`, bodyGeo, matKraft));
    sackGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 4 pinched folded corner gusset "ears" characteristic of 50kg kraft sacks
    const earGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.095 * S, 0.012 * S, {
      segments: 2, smoothness: 2.3, taper: 0.68
    });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ear = makeMesh(`sack_${idx}_ear_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, earGeo, matKraft);
        ear.position.set(sx * (halfW * 0.86), 0, sz * (halfD * 0.92));
        ear.rotation.set(sz * 0.14, sx * sz * -0.42, -sx * 0.12);
        sackGroup.add(ear);
      }
    }
    earGeo.dispose();

    // Front & rear crimped end-sealing tape strips
    const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.96, L.seamThick, L.seamDepth, 0.008 * S, 1, 2.4));
    for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
      const seam = makeMesh(`sack_${idx}_seam_${sTag}`, seamGeo, matTape);
      seam.position.set(0, 0, sz * (halfD - 0.006 * S));
      sackGroup.add(seam);

      const stitchPts = [
        [-halfW * 0.92, L.seamThick * 0.42, sz * (halfD + 0.004 * S)],
        [-halfW * 0.32, L.seamThick * 0.46, sz * (halfD + 0.006 * S)],
        [halfW * 0.32, L.seamThick * 0.46, sz * (halfD + 0.006 * S)],
        [halfW * 0.92, L.seamThick * 0.42, sz * (halfD + 0.004 * S)]
      ];
      const stitchGeo = makeTaperedTube(stitchPts, L.rTwine, lodSeg(10, 6), 6, { profile: 'round', capEnds: true });
      const stitch = makeMesh(`sack_${idx}_stitch_${sTag}`, stitchGeo, matBand);
      sackGroup.add(stitch);
      stitchGeo.dispose();
    }
    seamGeo.dispose();

    // Wrap-around mid-belly color-coded strength band
    const bandPts = [];
    for (let i = 0; i < radialCount; i++) {
      const p = sackProfile[i];
      bandPts.push([p[0] * (halfW * 1.028), p[1] * (halfH * 1.032), 0]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.011 * S, lodSeg(20, 12), 6, {
      closed: true,
      profile: 'strap',
      aspect: 2.8,
      normalHint: [0, 0, 1]
    });
    const bandMesh = makeMesh(`sack_${idx}_band_mid`, bandGeo, matBand);
    sackGroup.add(bandMesh);
    bandGeo.dispose();

    // Asymmetric self-sealing paper fill valve tucked into front-left shoulder
    const valveGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.095 * S, 0.009 * S, 1, 2.3);
    const valve = makeMesh(`sack_${idx}_fill_valve`, valveGeo, matTape);
    valve.position.set(halfW * 0.78, halfH * 0.22, halfD * 0.56);
    valve.rotation.set(0.08, 0.22, -0.18);
    sackGroup.add(valve);
    valveGeo.dispose();

    // Sculpted cement dust clumps near valve & lower seam
    const dustGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.4, scaleY: 0.42, scaleZ: 1.1, seed: 11 + idx * 7
    });
    const dustA = makeMesh(`sack_${idx}_dust_valve`, dustGeo, matPowder);
    dustA.position.set(halfW * 0.72, halfH * 0.68, halfD * 0.44);
    sackGroup.add(dustA);
    const dustB = makeMesh(`sack_${idx}_dust_seam`, dustGeo, matPowder);
    dustB.position.set(-halfW * 0.42, halfH * 0.58, -halfD * 0.62);
    dustB.rotation.y = 0.85;
    sackGroup.add(dustB);
    dustGeo.dispose();

    // Conformed top (+Y), underside (-Y), and side (+X) printed packaging decals
    mountSurfaceDecal(`sack_${idx}_label_top`, bodyMesh, matFrontDecal, [L.bagW * 0.72, L.bagD * 0.62], {
      face: '+y',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: sackGroup
    });
    mountSurfaceDecal(`sack_${idx}_label_bottom`, bodyMesh, matBackDecal, [L.bagW * 0.66, L.bagD * 0.54], {
      face: '-y',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: sackGroup
    });
    mountSurfaceDecal(`sack_${idx}_label_side`, bodyMesh, matSideDecal, [L.bagD * 0.44, L.bagH * 0.46], {
      face: '+x',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: sackGroup
    });

    // Clip-on batch tag & localized reflector/beacon on hero top sack
    if (includeBeaconTag) {
      const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5));
      const clip = makeMesh(`sack_${idx}_batch_clip`, clipGeo, matSteel);
      clip.position.set(-halfW * 0.52, L.seamThick * 0.25, halfD + 0.006 * S);
      sackGroup.add(clip);
      clipGeo.dispose();

      const lensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.2));
      const lens = makeMesh(`sack_${idx}_tag_reflector`, lensGeo, matBeacon, false);
      lens.position.set(-halfW * 0.52, L.seamThick * 0.25, halfD + 0.032 * S);
      sackGroup.add(lens);
      lensGeo.dispose();

      const cordGeo = makeTaperedTube(
        [
          [-halfW * 0.52, L.seamThick * 0.35, halfD + 0.004 * S],
          [-halfW * 0.38, L.seamThick * 0.72, halfD - 0.025 * S],
          [-halfW * 0.26, halfH * 0.55, halfD * 0.78]
        ],
        L.rTwine * 0.85,
        8,
        6,
        { profile: 'round', capEnds: true }
      );
      const cord = makeMesh(`sack_${idx}_tag_cord`, cordGeo, matGrip);
      sackGroup.add(cord);
      cordGeo.dispose();
    }

    return sackGroup;
  }

  // Wooden mini-pallet + masonry trowel + spilled cement mound
  if (L.hasPalletAndTrowel) {
    const palletGroup = markNamedPart(makeGroup('wooden_mini_pallet'));
    animGroup.add(palletGroup);

    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.runnerH, L.palletD, 0.008 * S, 1, 2.5));
    const runnerXs = [-L.palletW * 0.42, 0, L.palletW * 0.42];
    for (const [ri, rx] of runnerXs.entries()) {
      const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWood);
      runner.position.set(rx, L.runnerH * 0.5, 0);
      palletGroup.add(runner);
    }
    runnerGeo.dispose();

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.blockH + 0.008 * S, 0.12 * S, 0.009 * S, 1, 2.5));
    const blockZs = [-L.palletD * 0.40, 0, L.palletD * 0.40];
    let bIdx = 0;
    for (const rx of runnerXs) {
      for (const bz of blockZs) {
        bIdx++;
        const block = makeMesh(`pallet_block_${bIdx}`, blockGeo, matWood);
        block.position.set(rx, L.runnerH + L.blockH * 0.5, bz);
        palletGroup.add(block);
      }
    }
    blockGeo.dispose();

    const slatCount = 5;
    const slatD = 0.145 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, slatD, 0.008 * S, 1, 2.4));
    const nailGeo = new THREE.SphereGeometry(L.rNail, 7, 5);
    for (let si = 0; si < slatCount; si++) {
      const t = slatCount > 1 ? (si / (slatCount - 1)) - 0.5 : 0;
      const sz = t * (L.palletD - slatD);
      const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, L.runnerH + L.blockH + L.slatH * 0.5, sz);
      palletGroup.add(slat);

      for (const nx of [-L.palletW * 0.42, L.palletW * 0.42]) {
        const nail = makeMesh(`pallet_nail_${si + 1}_${nx > 0 ? 'l' : 'r'}`, nailGeo, matSteel);
        nail.position.set(nx, L.palletH + 0.001 * S, sz);
        nail.scale.set(1, 0.45, 1);
        palletGroup.add(nail);
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();

    // Corner site safety beacon clipped onto front-right pallet corner (-X, +Z)
    const beaconX = -L.palletW * 0.42;
    const beaconZ = L.palletD * 0.42;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const beaconBase = makeMesh('pallet_beacon_base', beaconBaseGeo, matGrip);
    beaconBase.position.set(beaconX, L.palletH + 0.018 * S, beaconZ);
    palletGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const domeGeo = makeLatheProfile(
      [
        [0, 0],
        [0.032 * S, 0],
        [0.034 * S, 0.018 * S],
        [0.028 * S, 0.044 * S],
        [0.015 * S, 0.058 * S],
        [0, 0.062 * S]
      ],
      lodSeg(14, 10)
    );
    const dome = markNamedPart(makeMesh('pallet_beacon_lens', domeGeo, matBeacon, false));
    dome.position.set(beaconX, L.palletH + 0.036 * S, beaconZ);
    palletGroup.add(dome);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.038 * S, 0.0055 * S, 6, 12);
    const cageRing = makeMesh('pallet_beacon_cage', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI / 2;
    cageRing.position.set(beaconX, L.palletH + 0.064 * S, beaconZ);
    palletGroup.add(cageRing);
    cageRingGeo.dispose();

    // Forged masonry trowel resting on the front-left pallet deck (+X, +Z) clear of the sacks
    const trowelGroup = markNamedPart(makeGroup('masonry_trowel'));
    trowelGroup.position.set(L.palletW * 0.34, L.palletH + 0.002 * S, L.palletD * 0.16);
    trowelGroup.rotation.y = -0.34;
    animGroup.add(trowelGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, -0.095 * S],
        [0.056 * S, -0.024 * S],
        [0.046 * S, 0.048 * S],
        [0, 0.098 * S],
        [-0.046 * S, 0.048 * S],
        [-0.056 * S, -0.024 * S]
      ],
      0.007 * S,
      0.002 * S,
      { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const blade = makeMesh('trowel_blade', bladeGeo, matSteel);
    blade.position.set(0, 0.004 * S, 0);
    trowelGroup.add(blade);
    bladeGeo.dispose();

    const tangGeo = makeTaperedTube(
      [
        [0, 0.007 * S, -0.068 * S],
        [0, 0.042 * S, -0.096 * S],
        [0, 0.052 * S, -0.145 * S]
      ],
      [0.008 * S, 0.0075 * S, 0.0085 * S],
      10,
      8,
      { profile: 'round', capEnds: true }
    );
    const tang = makeMesh('trowel_tang', tangGeo, matSteel);
    trowelGroup.add(tang);
    tangGeo.dispose();

    const ferruleGeo = makeLatheProfile(
      [
        [0, 0],
        [0.014 * S, 0],
        [0.015 * S, 0.024 * S],
        [0, 0.024 * S]
      ],
      10
    );
    const ferrule = makeMesh('trowel_ferrule', ferruleGeo, matSteel);
    ferrule.rotation.x = -Math.PI / 2;
    ferrule.position.set(0, 0.052 * S, -0.138 * S);
    trowelGroup.add(ferrule);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile(
      [
        [0, 0],
        [0.014 * S, 0],
        [0.020 * S, 0.036 * S],
        [0.018 * S, 0.095 * S],
        [0.013 * S, 0.126 * S],
        [0, 0.132 * S]
      ],
      12
    );
    const handle = makeMesh('trowel_handle', handleGeo, matGrip);
    handle.rotation.x = -Math.PI / 2;
    handle.position.set(0, 0.052 * S, -0.158 * S);
    trowelGroup.add(handle);
    handleGeo.dispose();

    // Spilled cement powder mound + tiny aggregate pebbles on front pallet edge
    const spillGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 12, hSeg: 8, amp: 0.15, freq: 3.2, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05, seed: 29
    });
    const spill = markNamedPart(makeMesh('cement_powder_spill', spillGeo, matPowder));
    spill.position.set(L.palletW * 0.24, L.palletH + 0.012 * S, L.palletD * 0.38);
    animGroup.add(spill);
    spillGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.016 * S, 0)));
    for (const [pi, px, pz] of [[1, 0.14, 0.42], [2, 0.32, 0.36], [3, 0.22, 0.45]]) {
      const peb = makeMesh(`cement_aggregate_${pi}`, pebbleGeo, matPowder);
      peb.position.set(L.palletW * px, L.palletH + 0.008 * S, L.palletD * pz);
      peb.rotation.set(0.4 * pi, 0.9 * pi, 0.2 * pi);
      animGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  // Stack 1..3 sculpted cement sacks cleanly above floor or pallet deck
  const stackBaseX = L.hasPalletAndTrowel ? -0.09 * S : 0;
  const stackBaseZ = L.hasPalletAndTrowel ? -0.02 * S : 0;
  const layerStepY = L.bagH * 0.91;

  const sack1Y = L.palletH + L.bagH * 0.48;
  buildCementSack(1, [stackBaseX, sack1Y, stackBaseZ], 0.05, L.bagStackCount === 1);

  let topSurfaceY = L.palletH + L.bagH * 0.96;

  if (L.bagStackCount >= 2) {
    const sack2Y = sack1Y + layerStepY;
    buildCementSack(2, [stackBaseX + 0.025 * S, sack2Y, stackBaseZ + 0.018 * S], -0.22, L.bagStackCount === 2);
    topSurfaceY = sack2Y + L.bagH * 0.48;
  }

  if (L.bagStackCount >= 3) {
    const sack3Y = sack1Y + layerStepY * 2;
    buildCementSack(3, [stackBaseX - 0.015 * S, sack3Y, stackBaseZ - 0.015 * S], 0.34, true);
    topSurfaceY = sack3Y + L.bagH * 0.48;
  }

  addSocket('top_stack', animGroup, [stackBaseX, topSurfaceY, stackBaseZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket(
    'slot_1',
    animGroup,
    [L.hasPalletAndTrowel ? L.palletW * 0.32 : L.bagW * 0.56, L.palletH, L.hasPalletAndTrowel ? -L.palletD * 0.22 : 0],
    [0, 0, 0],
    { accepts: ['tool', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_cement_bag_stack',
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