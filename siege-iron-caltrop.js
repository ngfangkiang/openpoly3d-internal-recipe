// Asset: siege_iron_caltrop | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Tetrahedral forged siege caltrop with barbed fins, iron collars, rune seal & optional chained anchor stake.

export const meta = {
  id: 'siege_iron_caltrop',
  name: 'Siege Iron Caltrop',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'area_denial_trap', 'damage_hazard', 'customizable_colorway'],
  sceneTags: ['siege', 'caltrop', 'trap', 'iron', 'medieval', 'battlefield', 'hazard', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_impact: 'Apex of the upright forged spike for poison, flame, or impact spark VFX',
    vfx_status: 'Central forged hub for active trap aura or warning status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_siege', 'ember_oil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spikeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasBarbedFins: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAnchorChain: {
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
      label: 'Forged Siege Caltrop',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        spikeLength: 0.44,
        hasBarbedFins: true,
        hasAnchorChain: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Light Field Caltrop',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        spikeLength: 0.34,
        hasBarbedFins: false,
        hasAnchorChain: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Gilded Anti-Cavalry',
      values: {
        colorway: 'gilded_siege',
        accentColor: '',
        spikeLength: 0.54,
        hasBarbedFins: true,
        hasAnchorChain: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Ember-Oil Night Trap',
      values: {
        colorway: 'ember_oil',
        accentColor: '#FF5A1F',
        spikeLength: 0.46,
        hasBarbedFins: true,
        hasAnchorChain: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tethered Smooth Spike',
      values: {
        colorway: 'gilded_siege',
        accentColor: '#00E5FF',
        spikeLength: 0.48,
        hasBarbedFins: false,
        hasAnchorChain: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_cheval_de_frise',
    'iron_bear_trap',
    'siege_oil_brazier',
    'spiked_barricade_stake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_siege', 'ember_oil'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spikeLength = clamp(options.spikeLength, 0.34, 0.54, 0.44);
  const hasBarbedFins = options.hasBarbedFins !== undefined ? Boolean(options.hasBarbedFins) : true;
  const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    spikeLength,
    hasBarbedFins,
    hasAnchorChain,
    nightMode,
    scale: scaleVal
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
    forged_iron: {
      iron: '#3A414A',
      brass: '#C89844',
      steel: '#B8C4D0',
      wrap: '#5A3A22',
      stone: '#6B727E',
      ember: '#FF9E2C'
    },
    gilded_siege: {
      iron: '#4C5460',
      brass: '#D8A94E',
      steel: '#CBD6E2',
      wrap: '#7C2B36',
      stone: '#7A828E',
      ember: '#00E5FF'
    },
    ember_oil: {
      iron: '#2E333B',
      brass: '#B86E3C',
      steel: '#9AA6B4',
      wrap: '#3D2A22',
      stone: '#525964',
      ember: '#FF5A1F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const spikeLen = spikeLength * S;
  const hubY = spikeLen / 3;
  const rHub = 0.095 * S;
  const rSpikeBase = 0.056 * S;
  const rCollar = 0.072 * S;
  const rRivet = 0.013 * S;
  const topTipY = hubY + spikeLen;
  const sinTet = Math.sqrt(8 / 9);
  const stakeDist = spikeLen * sinTet * 0.92 + 0.14 * S;
  const stakeAng = Math.PI / 3;
  const stakeX = Math.sin(stakeAng) * stakeDist;
  const stakeZ = Math.cos(stakeAng) * stakeDist;
  const stakeH = 0.25 * S;
  const rStake = 0.036 * S;

  const L = strictLayout({
    S,
    spikeLen,
    hubY,
    rHub,
    rSpikeBase,
    rCollar,
    rRivet,
    topTipY,
    sinTet,
    stakeDist,
    stakeX,
    stakeZ,
    stakeH,
    rStake,
    hasBarbedFins,
    hasAnchorChain
  });

  const matIron = makeMat('mat_caltrop_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_caltrop_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_caltrop_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWrap = makeMat('mat_caltrop_wrap', 'cloth_accent', {
    color: pal.wrap,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matStone = makeMat('mat_caltrop_earth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_caltrop_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_caltrop_iron) matByName.mat_caltrop_iron.color.set(p.iron);
    if (matByName.mat_caltrop_brass) matByName.mat_caltrop_brass.color.set(p.brass);
    if (matByName.mat_caltrop_steel) matByName.mat_caltrop_steel.color.set(p.steel);
    if (matByName.mat_caltrop_wrap) matByName.mat_caltrop_wrap.color.set(p.wrap);
    if (matByName.mat_caltrop_earth) matByName.mat_caltrop_earth.color.set(p.stone);
    if (matByName.mat_caltrop_ember) {
      matByName.mat_caltrop_ember.color.set(eHex);
      setDayEmissive(matByName.mat_caltrop_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_caltrop_ember, eHex, 1.4);
    }
  });

  const hubGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeSmoothBlob(L.rHub, {
        wSeg: 10,
        hSeg: 8,
        amp: 0.045,
        freq: 2.2,
        scaleX: 1.06,
        scaleY: 0.98,
        scaleZ: 1.06,
        seed: 19
      })
    )
  );
  const hubMesh = markNamedPart(makeMesh('caltrop_core_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, -0.024 * S],
        [L.rHub * 1.05, -0.024 * S],
        [L.rHub * 1.13, -0.014 * S],
        [L.rHub * 1.13, 0.014 * S],
        [L.rHub * 1.05, 0.024 * S],
        [0, 0.024 * S]
      ],
      12
    )
  );
  const hubBand = markNamedPart(makeMesh('caltrop_hub_band', bandGeo, matBrass));
  hubBand.position.set(0, L.hubY, 0);
  animGroup.add(hubBand);
  bandGeo.dispose();

  const wrapGeo = makeLatheProfile(
    [
      [0, -0.042 * S],
      [L.rHub * 0.92, -0.042 * S],
      [L.rHub * 1.02, -0.032 * S],
      [L.rHub * 1.02, -0.020 * S],
      [L.rHub * 0.90, -0.020 * S],
      [0, -0.020 * S]
    ],
    12
  );
  const wrapRing = makeMesh('caltrop_wrap_ring', wrapGeo, matWrap);
  wrapRing.position.set(0, L.hubY, 0);
  animGroup.add(wrapRing);
  wrapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let rIdx = 0; rIdx < 6; rIdx++) {
    const ang = (rIdx / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`caltrop_hub_rivet_${rIdx}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.sin(ang) * (L.rHub * 1.11),
      L.hubY,
      Math.cos(ang) * (L.rHub * 1.11)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const corePivot = markNamedPart(
    mountPivotAtLocal('core_pivot', animGroup, [0, L.hubY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    })
  );

  const badgeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.064 * S, 0.064 * S, 0.026 * S, 0.012 * S, 2, 2.4)
  );
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
    const badge = makeMesh(`caltrop_seal_plate_${tag}`, badgeGeo, matBrass);
    badge.position.set(0, 0, zSign * (L.rHub * 0.96));
    corePivot.add(badge);

    const gem = makeMesh(`caltrop_rune_gem_${tag}`, gemGeo, matEmber, false);
    gem.position.set(0, 0, zSign * (L.rHub * 1.08 + 0.008 * S));
    gem.rotation.set(0, Math.PI * 0.25, 0);
    corePivot.add(gem);
  }
  badgeGeo.dispose();
  gemGeo.dispose();

  const matSealDecal = makeCanvasDecal(
    'mat_caltrop_seal_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D8A94E';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.78, h * 0.74);
      ctx2d.lineTo(w * 0.22, h * 0.74);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6EEF7';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('IV', w * 0.5, h * 0.54, w * 0.45);
    },
    { width: 256, height: 256, roughness: 0.36, metalness: 0.28, clipCircle: true }
  );

  const sealPlateF = corePivot.getObjectByName('caltrop_seal_plate_f');
  const sealPlateB = corePivot.getObjectByName('caltrop_seal_plate_b');
  if (sealPlateF) {
    mountSurfaceDecal('caltrop_emblem_f', sealPlateF, matSealDecal, [0.052 * S, 0.052 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: corePivot
    });
  }
  if (sealPlateB) {
    mountSurfaceDecal('caltrop_emblem_b', sealPlateB, matSealDecal, [0.052 * S, 0.052 * S], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: corePivot
    });
  }

  const spikeBodyLen = L.spikeLen * 0.74;
  const spikeBodyGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0.0],
          [L.rSpikeBase * 1.06, 0.02 * S],
          [L.rSpikeBase * 0.96, L.spikeLen * 0.16],
          [L.rSpikeBase * 0.68, L.spikeLen * 0.44],
          [L.rSpikeBase * 0.44, spikeBodyLen],
          [0, spikeBodyLen + 0.015 * S]
        ],
        8
      )
    )
  );

  const tipCapGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, spikeBodyLen - 0.022 * S],
          [L.rSpikeBase * 0.49, spikeBodyLen - 0.012 * S],
          [L.rSpikeBase * 0.34, L.spikeLen * 0.85],
          [L.rSpikeBase * 0.12, L.spikeLen * 0.96],
          [0, L.spikeLen]
        ],
        8
      )
    )
  );

  const collarGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, L.rHub * 0.68],
        [L.rCollar * 0.92, L.rHub * 0.70],
        [L.rCollar * 1.06, L.rHub * 0.86],
        [L.rCollar * 1.02, L.rHub * 1.14],
        [L.rCollar * 0.84, L.rHub * 1.24],
        [0, L.rHub * 1.24]
      ],
      10
    )
  );

  const barbGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [0, 0],
        [0.052 * S, -0.056 * S],
        [0.036 * S, -0.012 * S],
        [0.008 * S, 0.056 * S]
      ],
      0.014 * S,
      0.003 * S,
      { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    )
  );

  const spikeDirs = [
    [0, 1, 0],
    [0, -1 / 3, L.sinTet],
    [L.sinTet * Math.sin((2 * Math.PI) / 3), -1 / 3, L.sinTet * Math.cos((2 * Math.PI) / 3)],
    [L.sinTet * Math.sin((4 * Math.PI) / 3), -1 / 3, L.sinTet * Math.cos((4 * Math.PI) / 3)]
  ];

  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();

  for (let i = 0; i < spikeDirs.length; i++) {
    const [dx, dy, dz] = spikeDirs[i];
    const spikeGrp = makeGroup(`caltrop_spike_grp_${i}`);
    spikeGrp.position.set(0, L.hubY, 0);
    dirVec.set(dx, dy, dz).normalize();
    spikeGrp.quaternion.setFromUnitVectors(upVec, dirVec);
    animGroup.add(spikeGrp);

    const spikeMesh = markNamedPart(makeMesh(`caltrop_spike_${i}`, spikeBodyGeo, matIron));
    spikeGrp.add(spikeMesh);

    const tipMesh = makeMesh(`caltrop_tip_cap_${i}`, tipCapGeo, matSteel);
    spikeGrp.add(tipMesh);

    const collarMesh = makeMesh(`caltrop_collar_${i}`, collarGeo, matBrass);
    spikeGrp.add(collarMesh);

    if (L.hasBarbedFins) {
      for (const [bTag, sideSign] of [['l', 1], ['r', -1]]) {
        const barb = makeMesh(`caltrop_barb_${i}_${bTag}`, barbGeo, matSteel);
        barb.position.set(sideSign * (L.rSpikeBase * 0.34), L.spikeLen * 0.68, 0);
        if (sideSign < 0) barb.rotation.y = Math.PI;
        spikeGrp.add(barb);
      }
    }
  }

  spikeBodyGeo.dispose();
  tipCapGeo.dispose();
  collarGeo.dispose();
  barbGeo.dispose();

  if (L.hasAnchorChain) {
    const shackleAng = Math.atan2(L.stakeX, L.stakeZ);
    const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.0095 * S, 8, 14);
    const shackle = markNamedPart(makeMesh('caltrop_chain_shackle', shackleGeo, matBrass));
    shackle.position.set(
      Math.sin(shackleAng) * (L.rHub * 1.12),
      L.hubY - 0.008 * S,
      Math.cos(shackleAng) * (L.rHub * 1.12)
    );
    shackle.rotation.y = shackleAng + Math.PI * 0.5;
    animGroup.add(shackle);

    const moundGeo = bakeConvexEdgeHighlight(
      makeFaceted(
        makeLatheProfile(
          [
            [0, 0],
            [L.rStake * 2.1, 0],
            [L.rStake * 1.75, 0.022 * S],
            [L.rStake * 1.25, 0.038 * S],
            [0, 0.042 * S]
          ],
          10
        )
      )
    );
    const mound = makeMesh('caltrop_stake_earth_mound', moundGeo, matStone);
    mound.position.set(L.stakeX, 0, L.stakeZ);
    animGroup.add(mound);
    moundGeo.dispose();

    const stakeGeo = bakeConvexEdgeHighlight(
      makeFaceted(
        makeLatheProfile(
          [
            [0, 0.004 * S],
            [L.rStake * 0.72, 0.012 * S],
            [L.rStake * 0.88, L.stakeH * 0.52],
            [L.rStake * 1.02, L.stakeH * 0.84],
            [L.rStake * 1.26, L.stakeH * 0.90],
            [L.rStake * 1.26, L.stakeH],
            [0, L.stakeH + 0.012 * S]
          ],
          8
        )
      )
    );
    const stakeMesh = markNamedPart(makeMesh('caltrop_anchor_stake', stakeGeo, matIron));
    stakeMesh.position.set(L.stakeX, 0, L.stakeZ);
    stakeMesh.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const stakeCollarGeo = bakeConvexEdgeHighlight(
      makeLatheProfile(
        [
          [0, L.stakeH * 0.64],
          [L.rStake * 1.22, L.stakeH * 0.64],
          [L.rStake * 1.32, L.stakeH * 0.70],
          [L.rStake * 1.32, L.stakeH * 0.78],
          [L.rStake * 1.22, L.stakeH * 0.80],
          [0, L.stakeH * 0.80]
        ],
        10
      )
    );
    const stakeCollar = makeMesh('caltrop_stake_collar', stakeCollarGeo, matBrass);
    stakeCollar.position.set(L.stakeX, 0, L.stakeZ);
    animGroup.add(stakeCollar);
    stakeCollarGeo.dispose();

    const stakeRing = makeMesh('caltrop_stake_ring', shackleGeo, matBrass);
    stakeRing.position.set(
      L.stakeX - Math.sin(shackleAng) * (L.rStake * 1.28),
      L.stakeH * 0.72,
      L.stakeZ - Math.cos(shackleAng) * (L.rStake * 1.28)
    );
    stakeRing.rotation.y = shackleAng + Math.PI * 0.5;
    animGroup.add(stakeRing);
    shackleGeo.dispose();

    const pStart = new THREE.Vector3(
      Math.sin(shackleAng) * (L.rHub * 1.18 + 0.02 * S),
      L.hubY - 0.008 * S,
      Math.cos(shackleAng) * (L.rHub * 1.18 + 0.02 * S)
    );
    const pEnd = new THREE.Vector3(
      L.stakeX - Math.sin(shackleAng) * (L.rStake * 1.38 + 0.02 * S),
      L.stakeH * 0.72,
      L.stakeZ - Math.cos(shackleAng) * (L.rStake * 1.38 + 0.02 * S)
    );
    const chainSpan = pStart.distanceTo(pEnd);
    const linkCount = 6;
    const rLink = Math.max(0.022 * S, (chainSpan / linkCount) * 0.64);
    const rWire = Math.max(0.0075 * S, rLink * 0.28);
    const linkGeo = new THREE.TorusGeometry(rLink, rWire, 8, 14);
    const tmpPos = new THREE.Vector3();
    const tmpNext = new THREE.Vector3();
    const linkDir = new THREE.Vector3();
    const xAxis = new THREE.Vector3(1, 0, 0);

    for (let cIdx = 0; cIdx < linkCount; cIdx++) {
      const t0 = (cIdx + 0.5) / linkCount;
      const t1 = Math.min(1, t0 + 0.08);
      const sag0 = Math.sin(t0 * Math.PI) * 0.068 * S;
      const sag1 = Math.sin(t1 * Math.PI) * 0.068 * S;
      tmpPos.lerpVectors(pStart, pEnd, t0);
      tmpPos.y = Math.max(rLink + 0.004 * S, tmpPos.y - sag0);
      tmpNext.lerpVectors(pStart, pEnd, t1);
      tmpNext.y = Math.max(rLink + 0.004 * S, tmpNext.y - sag1);
      linkDir.subVectors(tmpNext, tmpPos).normalize();

      const linkMesh = makeMesh(`caltrop_chain_link_${cIdx}`, linkGeo, matIron);
      linkMesh.position.copy(tmpPos);
      linkMesh.quaternion.setFromUnitVectors(xAxis, linkDir);
      if (cIdx % 2 === 1) {
        linkMesh.rotateX(Math.PI * 0.5);
      }
      animGroup.add(linkMesh);
    }
    linkGeo.dispose();
  }

  addSocket('vfx_impact', animGroup, [0, L.topTipY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('vfx_status', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_caltrop_body',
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