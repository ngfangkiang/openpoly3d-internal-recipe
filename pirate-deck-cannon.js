// Asset: pirate_deck_cannon | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Naval deck cannon on stepped oak truck carriage with trunnion elevation, recoil slide, and maritime side gear.
export const meta = {
    id: 'pirate_deck_cannon',
    name: 'Deck Cannon on Carriage',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'barrel_elevation', 'recoil_slide', 'night_lantern'],
    sceneTags: ['cannon', 'pirate', 'naval', 'artillery', 'carriage', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_navy', options: ['royal_navy', 'blackbeard_iron', 'gilded_galleon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasAmmoAndBreeching: { type: 'boolean', group: 'structure', default: true },
        elevationDeg: { type: 'number', group: 'state', default: 6, min: -6, max: 24, step: 3 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Navy 12-Pounder', values: { colorway: 'royal_navy', accentColor: '', barrelLength: 1.55, hasAmmoAndBreeching: true, elevationDeg: 6, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Deck Carronade', values: { colorway: 'blackbeard_iron', accentColor: '', barrelLength: 1.25, hasAmmoAndBreeching: false, elevationDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Galleon Long Culverin', values: { colorway: 'gilded_galleon', accentColor: '', barrelLength: 1.85, hasAmmoAndBreeching: true, elevationDeg: 15, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Broadside Ready', values: { colorway: 'blackbeard_iron', accentColor: '#FF6B1A', barrelLength: 1.55, hasAmmoAndBreeching: true, elevationDeg: 12, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'High-Arc Bare Bronze', values: { colorway: 'gilded_galleon', accentColor: '#FF9E2C', barrelLength: 1.70, hasAmmoAndBreeching: false, elevationDeg: 21, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_powder_keg_cluster', 'harbor_timber_pier', 'galleon_ship_wheel', 'pirate_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_navy', 'blackbeard_iron', 'gilded_galleon'], 'royal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.25, 1.85, 1.55);
    const hasAmmoAndBreeching = options.hasAmmoAndBreeching !== undefined ? Boolean(options.hasAmmoAndBreeching) : true;
    const elevationDeg = clamp(options.elevationDeg, -6, 24, 6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasAmmoAndBreeching, elevationDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_navy: {
            wood: '#8D492D', woodDark: '#5A3420', iron: '#353C46', brass: '#D6A34A',
            rope: '#C9B083', glow: '#FF9E2C', plaqueBg: '#4A2B18'
        },
        blackbeard_iron: {
            wood: '#68452C', woodDark: '#3E291B', iron: '#2A3038', brass: '#B68A48',
            rope: '#B89E72', glow: '#FF6B1A', plaqueBg: '#2A1D15'
        },
        gilded_galleon: {
            wood: '#9A5B32', woodDark: '#5D361C', iron: '#6E5A3C', brass: '#E4B554',
            rope: '#D7C094', glow: '#FFB84D', plaqueBg: '#5C331A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.165 * S,
        wheelW: 0.095 * S,
        wheelX: 0.385 * S,
        axleFrontZ: 0.41 * S,
        axleRearZ: -0.43 * S,
        axleH: 0.15 * S,
        axleD: 0.16 * S,
        axleSpan: 0.92 * S,
        cheekInnerHalfX: 0.195 * S,
        cheekThick: 0.105 * S,
        cheekCenterX: 0.2475 * S,
        trunnionY: 0.73 * S,
        trunnionZ: 0.22 * S,
        rTrunnion: 0.046 * S,
        barrelLen: barrelLength * S,
        breechBack: barrelLength * 0.37 * S,
        muzzleFwd: barrelLength * 0.63 * S,
        rBreech: 0.164 * S,
        rBore: 0.070 * S,
        stoolY: 0.23 * S,
        stoolH: 0.10 * S,
        transomY: 0.39 * S,
        transomZ: 0.43 * S,
        recoilStroke: 0.28 * S,
        rBall: 0.072 * S,
        rRope: 0.022 * S,
        rLantern: 0.068 * S,
        elevRad: (elevationDeg * Math.PI) / 180,
        hasAmmoAndBreeching: hasAmmoAndBreeching ? 1 : 0
    });

    const matWood = makeMat('mat_cannon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.75, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_cannon_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWheelWood = makeMat('mat_cannon_wheel_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, aoAxis: 'radial_y'
    });
    const matWheelIron = makeMat('mat_cannon_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_cannon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cannon_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_cannon_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_cannon_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cannon_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.plaqueBg, primaryColor: pal.brass, accentColor: '#F3DFB0'
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_wood_dark) matByName.mat_cannon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cannon_wheel_wood) matByName.mat_cannon_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_cannon_wheel_iron) matByName.mat_cannon_wheel_iron.color.set(p.iron);
        if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_rope) matByName.mat_cannon_rope.color.set(p.rope);
        if (matByName.mat_cannon_ember) {
            matByName.mat_cannon_ember.color.set(g);
            setDayEmissive(matByName.mat_cannon_ember, g, 0.35);
            setNightEmissive(matByName.mat_cannon_ember, g, 1.85);
        }
    });

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, 0, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const cheekPts = [
        [-0.62 * S, 0.18 * S],
        [0.57 * S, 0.18 * S],
        [0.55 * S, 0.72 * S],
        [0.08 * S, 0.72 * S],
        [0.02 * S, 0.59 * S],
        [-0.21 * S, 0.59 * S],
        [-0.27 * S, 0.48 * S],
        [-0.45 * S, 0.48 * S],
        [-0.51 * S, 0.37 * S],
        [-0.62 * S, 0.37 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.015 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekCenterX, 0, 0);
        yawPivot.add(cheek);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.016 * S, 0.055 * S, 0.155 * S, 0.014 * S, 2, 2.4));
        const cap = makeMesh(`trunnion_capsquare_${tag}`, capGeo, matBrass);
        cap.position.set(sgn * L.cheekCenterX, L.trunnionY + L.rTrunnion * 0.78, L.trunnionZ);
        yawPivot.add(cap);
        capGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.028 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
        ], lodSeg(10, 8));
        for (const [bi, bz] of [[1, L.trunnionZ - 0.055 * S], [2, L.trunnionZ + 0.055 * S]]) {
            const bolt = makeMesh(`capsquare_bolt_${tag}_${bi}`, boltGeo, matIron);
            bolt.position.set(sgn * L.cheekCenterX, L.trunnionY + L.rTrunnion * 1.15, bz);
            yawPivot.add(bolt);
        }
        boltGeo.dispose();

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.38 * S, 0.048 * S, 0.006 * S, 1, 2.5));
        const strap = makeMesh(`cheek_iron_strap_${tag}`, strapGeo, matIron);
        strap.position.set(sgn * (L.cheekCenterX + L.cheekThick * 0.5 + 0.006 * S), 0.44 * S, L.trunnionZ);
        yawPivot.add(strap);
        strapGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, lodSeg(8, 6), lodSeg(16, 12));
        for (const [ri, rz, ry] of [[1, 0.12 * S, 0.42 * S], [2, -0.34 * S, 0.34 * S]]) {
            const ring = makeMesh(`breeching_ring_${tag}_${ri}`, ringGeo, matIron);
            ring.position.set(sgn * (L.cheekCenterX + L.cheekThick * 0.5 + 0.026 * S), ry, rz);
            ring.rotation.y = Math.PI * 0.5;
            ring.rotation.x = 0.22 * sgn;
            yawPivot.add(ring);
        }
        ringGeo.dispose();
    }
    cheekGeo.dispose();

    const frontTransom = markNamedPart(makeMesh('carriage_front_transom', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cheekInnerHalfX * 2 + 0.04 * S, 0.34 * S, 0.14 * S, 0.018 * S, 2, 2.4)
    ), matWood));
    frontTransom.position.set(0, L.transomY, L.transomZ);
    yawPivot.add(frontTransom);

    mountSurfaceDecal('carriage_front_crest', frontTransom, matPlaque, [0.24 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: yawPivot
    });

    const stoolBed = markNamedPart(makeMesh('carriage_stool_bed', makeRoundedBox(
        L.cheekInnerHalfX * 2 + 0.04 * S, L.stoolH, 0.64 * S, 0.016 * S, 2, 2.4
    ), matWoodDark));
    stoolBed.position.set(0, L.stoolY, -0.22 * S);
    yawPivot.add(stoolBed);

    const rearTrainRing = makeMesh('rear_train_ring', new THREE.TorusGeometry(0.044 * S, 0.012 * S, lodSeg(8, 6), lodSeg(16, 12)), matIron);
    rearTrainRing.position.set(0, L.stoolY, -0.56 * S);
    rearTrainRing.rotation.x = Math.PI * 0.5;
    yawPivot.add(rearTrainRing);

    const quoinZ = -0.24 * S - ((elevationDeg + 6) / 30) * 0.14 * S;
    const quoinPts = [[-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.115 * S], [-0.14 * S, 0.036 * S]];
    const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quoinPts, 0.19 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S }));
    const quoin = markNamedPart(makeMesh('elevation_quoin_wedge', quoinGeo, matWoodDark));
    quoin.position.set(0, L.stoolY + L.stoolH * 0.5 - 0.006 * S, quoinZ);
    yawPivot.add(quoin);
    quoinGeo.dispose();

    const quoinKnob = makeMesh('quoin_brass_handle', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.036 * S], [0.024 * S, 0.052 * S], [0.018 * S, 0.068 * S], [0, 0.072 * S]
    ], lodSeg(12, 8)), matBrass);
    quoinKnob.position.set(0, L.stoolY + L.stoolH * 0.5 + 0.042 * S, quoinZ - 0.135 * S);
    quoinKnob.rotation.x = -Math.PI * 0.5;
    yawPivot.add(quoinKnob);

    const axleBeamGeo = makeRoundedBox(L.cheekCenterX * 2 + L.cheekThick + 0.04 * S, L.axleH, L.axleD, 0.016 * S, 2, 2.4);
    const spindleGeo = makeLatheProfile([
        [0, -L.axleSpan * 0.5], [0.046 * S, -L.axleSpan * 0.5], [0.050 * S, -0.30 * S],
        [0.050 * S, 0.30 * S], [0.046 * S, L.axleSpan * 0.5], [0, L.axleSpan * 0.5]
    ], lodSeg(14, 10));
    spindleGeo.rotateZ(-Math.PI * 0.5);

    const wheelWoodGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5], [L.rWheel * 0.92, -L.wheelW * 0.42],
        [L.rWheel * 0.92, L.wheelW * 0.42], [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], lodSeg(20, 14));
    const wheelTireGeo = makeLatheProfile([
        [L.rWheel * 0.89, -L.wheelW * 0.44], [L.rWheel, -L.wheelW * 0.40],
        [L.rWheel, L.wheelW * 0.40], [L.rWheel * 0.89, L.wheelW * 0.44], [L.rWheel * 0.89, -L.wheelW * 0.44]
    ], lodSeg(20, 14));
    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [0.068 * S, -L.wheelW * 0.56], [0.074 * S, -L.wheelW * 0.48],
        [0.074 * S, L.wheelW * 0.48], [0.068 * S, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], lodSeg(16, 12));
    const linchGeo = makeRoundedBox(0.016 * S, 0.115 * S, 0.020 * S, 0.004 * S, 1, 2.5);

    for (const [axleTag, az] of [['front', L.axleFrontZ], ['rear', L.axleRearZ]]) {
        const beam = makeMesh(`axletree_${axleTag}`, axleBeamGeo, matWoodDark);
        beam.position.set(0, L.rWheel + 0.01 * S, az);
        const spindle = makeMesh(`axle_spindle_${axleTag}`, spindleGeo, matWoodDark);
        spindle.position.set(0, L.rWheel, az);
        yawPivot.add(beam, spindle);

        for (const sgn of [-1, 1]) {
            const wTag = `${axleTag === 'front' ? 'f' : 'r'}${sgn > 0 ? 'l' : 'r'}`;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${wTag}_pivot`, yawPivot, [sgn * L.wheelX, L.rWheel, az], {
                role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const wWood = makeMesh(`truck_wheel_wood_${wTag}`, wheelWoodGeo, matWheelWood);
            wWood.rotation.z = Math.PI * 0.5;
            const wTire = makeMesh(`truck_wheel_tire_${wTag}`, wheelTireGeo, matWheelIron);
            wTire.rotation.z = Math.PI * 0.5;
            const wHub = makeMesh(`truck_wheel_hub_${wTag}`, wheelHubGeo, matWheelIron);
            wHub.rotation.z = Math.PI * 0.5;
            wPivot.add(wWood, wTire, wHub);

            const pin = makeMesh(`axle_linchpin_${wTag}`, linchGeo, matIron);
            pin.position.set(sgn * (L.wheelX + L.wheelW * 0.5 + 0.022 * S), L.rWheel + 0.01 * S, az);
            pin.rotation.z = sgn * 0.08;
            yawPivot.add(pin);
        }
    }
    axleBeamGeo.dispose(); spindleGeo.dispose(); wheelWoodGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); linchGeo.dispose();

    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));
    const barrelElevOffset = makeOffsetGroup(pitchPivot, 'barrel_elev_offset', [-L.elevRad, 0, 0]);
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelElevOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const zRear = -L.breechBack;
    const zFront = L.muzzleFwd;
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, zRear - 0.145 * S],
        [0.048 * S, zRear - 0.135 * S],
        [0.062 * S, zRear - 0.105 * S],
        [0.044 * S, zRear - 0.068 * S],
        [0.036 * S, zRear - 0.042 * S],
        [0.108 * S, zRear - 0.018 * S],
        [L.rBreech, zRear + 0.012 * S],
        [L.rBreech + 0.012 * S, zRear + 0.038 * S],
        [L.rBreech - 0.004 * S, zRear + 0.062 * S],
        [L.rBreech - 0.010 * S, zRear + bLen * 0.28],
        [L.rBreech - 0.018 * S, zRear + bLen * 0.30],
        [L.rBreech - 0.026 * S, zRear + bLen * 0.56],
        [L.rBreech - 0.036 * S, zRear + bLen * 0.58],
        [0.112 * S, zFront - 0.16 * S],
        [0.122 * S, zFront - 0.12 * S],
        [0.146 * S, zFront - 0.055 * S],
        [0.142 * S, zFront - 0.018 * S],
        [0.118 * S, zFront],
        [L.rBore, zFront],
        [L.rBore, zFront - 0.30 * S],
        [0, zFront - 0.30 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(26, 18), null, 34);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel_main', barrelGeo, matIron));
    recoilPivot.add(barrelMesh);

    const trunnionBarGeo = makeLatheProfile([
        [0, -0.32 * S], [L.rTrunnion, -0.32 * S], [L.rTrunnion, 0.32 * S], [0, 0.32 * S]
    ], lodSeg(14, 10));
    trunnionBarGeo.rotateZ(-Math.PI * 0.5);
    const trunnionBar = makeMesh('cannon_trunnions', trunnionBarGeo, matIron);
    recoilPivot.add(trunnionBar);

    for (const [ri, rz, rad] of [
        [1, zRear + 0.042 * S, L.rBreech + 0.015 * S],
        [2, zRear + bLen * 0.29, L.rBreech - 0.008 * S],
        [3, zRear + bLen * 0.57, L.rBreech - 0.024 * S],
        [4, zFront - 0.125 * S, 0.128 * S]
    ]) {
        const bandGeo = new THREE.TorusGeometry(rad, 0.011 * S, lodSeg(8, 6), lodSeg(24, 16));
        const band = makeMesh(`barrel_brass_astragal_${ri}`, bandGeo, matBrass);
        band.position.set(0, 0, rz);
        recoilPivot.add(band);
        bandGeo.dispose();
    }

    const ventApron = makeMesh('barrel_vent_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.115 * S, 0.008 * S, 2, 2.4)), matBrass);
    ventApron.position.set(0, L.rBreech - 0.002 * S, zRear + 0.115 * S);
    recoilPivot.add(ventApron);

    const ventSpark = makeMesh('barrel_touchhole_ember', makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matEmber, false);
    ventSpark.position.set(0, L.rBreech + 0.014 * S, zRear + 0.115 * S);
    recoilPivot.add(ventSpark);

    const sightBead = makeMesh('barrel_muzzle_sight', makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.011 * S, 0.028 * S], [0.006 * S, 0.040 * S], [0, 0.044 * S]
    ], lodSeg(10, 8)), matBrass);
    sightBead.position.set(0, 0.138 * S, zFront - 0.055 * S);
    recoilPivot.add(sightBead);

    const ammoGroup = new THREE.Group();
    if (hasAmmoAndBreeching) {
        const rackX = L.cheekCenterX + L.cheekThick * 0.5 + 0.115 * S;
        const rackY = 0.36 * S;
        const rackZ = -0.02 * S;
        const rackTray = markNamedPart(makeMesh('side_shot_garland', bakeConvexEdgeHighlight(
            makeRoundedBox(0.18 * S, 0.052 * S, 0.52 * S, 0.014 * S, 2, 2.4)
        ), matWood));
        rackTray.position.set(rackX, rackY, rackZ);
        ammoGroup.add(rackTray);

        for (const bz of [-0.17 * S, 0.17 * S]) {
            makeStrutBetween(`shot_garland_brace_${bz > 0 ? 'f' : 'b'}`,
                [L.cheekCenterX + L.cheekThick * 0.45, 0.25 * S, rackZ + bz],
                [rackX + 0.04 * S, rackY - 0.015 * S, rackZ + bz],
                0.016 * S, matIron, { parent: ammoGroup, embed: 0.02 * S }
            );
        }

        const ballGeo = makeSmoothBlob(L.rBall, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.02 });
        for (const [bi, bz] of [[1, -0.155 * S], [2, 0], [3, 0.155 * S]]) {
            const ball = makeMesh(`iron_cannonball_${bi}`, ballGeo, matIron);
            ball.position.set(rackX + (rand() - 0.5) * 0.006 * S, rackY + 0.026 * S + L.rBall * 0.88, rackZ + bz);
            ammoGroup.add(ball);
        }
        ballGeo.dispose();

        const staffX = -(L.cheekCenterX + L.cheekThick * 0.5 + 0.068 * S);
        const staffY = 0.46 * S;
        const staffGeo = makeLatheProfile([
            [0, -0.66 * S], [0.016 * S, -0.66 * S], [0.018 * S, 0.62 * S], [0, 0.62 * S]
        ], lodSeg(10, 8));
        staffGeo.rotateX(Math.PI * 0.5);
        const rammerStaff = markNamedPart(makeMesh('rammer_sponge_staff', staffGeo, matWood));
        rammerStaff.position.set(staffX, staffY, -0.02 * S);
        rammerStaff.rotation.x = -0.04;
        ammoGroup.add(rammerStaff);
        staffGeo.dispose();

        const ramHeadGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.03 * S], [0.046 * S, 0.11 * S], [0, 0.11 * S]
        ], lodSeg(12, 8));
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramHead = makeMesh('rammer_head_wood', ramHeadGeo, matWoodDark);
        ramHead.position.set(staffX, staffY + 0.024 * S, 0.56 * S);
        ammoGroup.add(ramHead);
        ramHeadGeo.dispose();

        const spongeHead = makeMesh('sponge_head_wool', makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.45 }), matRope);
        spongeHead.position.set(staffX, staffY - 0.026 * S, -0.68 * S);
        ammoGroup.add(spongeHead);

        for (const [ci, cz, cy] of [[1, 0.24 * S, staffY + 0.01 * S], [2, -0.26 * S, staffY - 0.01 * S]]) {
            makeStrutBetween(`rammer_clip_${ci}`,
                [-(L.cheekCenterX + L.cheekThick * 0.45), cy, cz],
                [staffX, cy, cz],
                0.014 * S, matBrass, { parent: ammoGroup, embed: 0.018 * S }
            );
        }

        const ropePts = [
            [L.cheekCenterX + L.cheekThick * 0.5 + 0.026 * S, 0.41 * S, 0.12 * S],
            [L.cheekCenterX + L.cheekThick * 0.5 + 0.055 * S, 0.34 * S, -0.28 * S],
            [0.24 * S, 0.28 * S, -0.56 * S],
            [0, 0.25 * S, -0.62 * S],
            [-0.24 * S, 0.28 * S, -0.56 * S],
            [-(L.cheekCenterX + L.cheekThick * 0.5 + 0.055 * S), 0.34 * S, -0.28 * S],
            [-(L.cheekCenterX + L.cheekThick * 0.5 + 0.026 * S), 0.41 * S, 0.12 * S]
        ];
        const hawser = markNamedPart(makeMesh('breeching_hawser_rope', makeTaperedTube(ropePts, L.rRope, lodSeg(26, 18), lodSeg(8, 6)), matRope));
        ammoGroup.add(hawser);

        const lanX = L.cheekCenterX + L.cheekThick * 0.5 + 0.075 * S;
        const lanY = 0.52 * S;
        const lanZ = -0.46 * S;
        makeStrutBetween('lantern_bracket_arm',
            [L.cheekCenterX + L.cheekThick * 0.42, 0.44 * S, lanZ],
            [lanX, lanY + 0.13 * S, lanZ],
            0.013 * S, matBrass, { parent: ammoGroup, embed: 0.018 * S }
        );
        const lanBase = makeMesh('deck_lantern_base', makeLatheProfile([
            [0, 0], [L.rLantern * 0.92, 0], [L.rLantern, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(12, 8)), matBrass);
        lanBase.position.set(lanX, lanY - 0.08 * S, lanZ);
        const lanGlass = makeMesh('deck_lantern_glass', makeLatheProfile([
            [L.rLantern * 0.76, 0], [L.rLantern * 0.84, 0.11 * S], [L.rLantern * 0.72, 0.13 * S]
        ], lodSeg(12, 8)), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.055 * S, lanZ);
        const lanCap = makeMesh('deck_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.06, 0], [L.rLantern * 0.58, 0.048 * S], [0.018 * S, 0.072 * S], [0, 0.078 * S]
        ], lodSeg(12, 8)), matBrass);
        lanCap.position.set(lanX, lanY + 0.065 * S, lanZ);
        const lanFlame = makeMesh('deck_lantern_flame', makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.8, scaleY: 1.45, scaleZ: 0.8 }), matEmber, false);
        lanFlame.position.set(lanX, lanY + 0.005 * S, lanZ);
        ammoGroup.add(lanBase, lanGlass, lanCap, lanFlame);

        yawPivot.add(ammoGroup);
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, zFront + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('ammo_slot', yawPivot, [0, L.stoolY + L.stoolH * 0.5 + 0.01 * S, -0.44 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([frontTransom, stoolBed], { name: 'col_carriage_base', type: 'box', parentNode: yawPivot, pad: 0.12 * S, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_cannon_barrel', type: 'capsule', parentNode: recoilPivot, axis: 'z', layer: 'mechanism' });
    if (hasAmmoAndBreeching) {
        addAutoCollider(ammoGroup, { name: 'col_side_gear', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}