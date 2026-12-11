// Asset: chanfron_horse_headplate | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Conformal equine warhorse headplate with hinged cheek/ear guards, heraldic rondel, spike, and skinned poll plume.

export const meta = {
    id: 'chanfron_horse_headplate',
    name: 'Chanfron Horse Headplate',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_cheek_guards', 'hinged_ear_guards'],
    sceneTags: ['chanfron', 'horse_armor', 'barding', 'medieval', 'helmet', 'wearable'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_joust', 'obsidian_war'] },
        crestStyle: { type: 'select', group: 'structure', default: 'spike_and_plume', options: ['spike_and_plume', 'spike_only', 'plume_only', 'plain'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        plateLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Tournament',
            values: { colorway: 'royal_steel', crestStyle: 'spike_and_plume', fitClearance: 1.0, plateLength: 1.0, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Half-Chanfron',
            values: { colorway: 'royal_steel', crestStyle: 'plain', fitClearance: 0.9, plateLength: 0.85, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Jousting',
            values: { colorway: 'gilded_joust', crestStyle: 'spike_and_plume', fitClearance: 1.15, plateLength: 1.15, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Warhorse',
            values: { colorway: 'obsidian_war', crestStyle: 'spike_only', fitClearance: 1.05, plateLength: 1.05, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Parade Plumed',
            values: { colorway: 'gilded_joust', crestStyle: 'plume_only', fitClearance: 1.0, plateLength: 0.95, openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['warhorse_crinet_neckguard', 'knight_barding_saddle', 'paladin_jousting_lance', 'royal_warhorse_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeConformedHeadArmor, evalCreatureHeadPoint, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_joust', 'obsidian_war'], 'royal_steel');
    const crestStyle = pick(options.crestStyle, ['spike_and_plume', 'spike_only', 'plume_only', 'plain'], 'spike_and_plume');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const plateLength = clamp(options.plateLength, 0.85, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasSpike = crestStyle === 'spike_and_plume' || crestStyle === 'spike_only';
    const hasPlume = crestStyle === 'spike_and_plume' || crestStyle === 'plume_only';

    setAppliedOptions({ colorway, crestStyle, fitClearance, plateLength, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { plate: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', plume: '#C93B4B', gem: '#2F6FD6', decalBg: '#243B6B' },
        gilded_joust: { plate: '#D8B362', trim: '#F0D48A', leather: '#6E4726', plume: '#2F6FD6', gem: '#FF9E2C', decalBg: '#8A2432' },
        obsidian_war: { plate: '#3A414A', trim: '#B88940', leather: '#2E231D', plume: '#9E2A3B', gem: '#00E5FF', decalBg: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        headLen: 0.58 * S * plateLength,
        craniumW: 0.25 * S * fitClearance,
        craniumH: 0.26 * S * fitClearance,
        snoutW: 0.145 * S * fitClearance,
        snoutH: 0.155 * S * fitClearance,
        snoutDrop: 0.085 * S * plateLength,
        plateClear: Math.max(0.014 * S, (clr.innerRx ? 0.016 * S * fitClearance : 0.016 * S)),
        plateThick: 0.016 * S,
        linerThick: 0.010 * S,
        tEndMain: plateLength < 0.92 ? 0.78 : 0.94,
        zShift: -0.22 * S * plateLength,
        yShift: -0.02 * S,
        rRondel: 0.056 * S,
        rSpike: 0.018 * S,
        spikeLen: 0.115 * S,
        rGem: 0.017 * S,
        rRivet: 0.0075 * S,
        earLen: 0.135 * S,
        rEarBase: 0.032 * S,
        cheekW: 0.165 * S * plateLength,
        cheekH: 0.105 * S
    });

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.018 * S,
        orbitIndent: 0.014 * S,
        cheekboneFlare: 0.016 * S
    };

    const evalPt = (u, thetaDeg, off = 0) => {
        const p = evalCreatureHeadPoint(headSpec, u, thetaDeg, off);
        return [p[0], p[1] + L.yShift, p[2] + L.zShift];
    };

    const matPlate = makeMat('mat_chanfron_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chanfron_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_chanfron_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'leather'
    });
    const matPlume = makeMat('mat_chanfron_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_chanfron_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.14,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_chanfron_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.decalBg, primaryColor: pal.trim, accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_chanfron_plate) matByName.mat_chanfron_plate.color.set(p.plate);
        if (matByName.mat_chanfron_trim) matByName.mat_chanfron_trim.color.set(p.trim);
        if (matByName.mat_chanfron_leather) matByName.mat_chanfron_leather.color.set(p.leather);
        if (matByName.mat_chanfron_plume) matByName.mat_chanfron_plume.color.set(p.plume);
        if (matByName.mat_chanfron_gem) {
            matByName.mat_chanfron_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_chanfron_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_chanfron_gem, p.gem, 1.55);
        }
    });

    // Primary conformed armor shell + quilted inner liner (mounted at frameShift)
    const frameGroup = makeGroup('chanfron_frame_group');
    frameGroup.position.set(0, L.yShift, L.zShift);
    animGroup.add(frameGroup);

    const mainPlate = markNamedPart(makeMesh(
        'chanfron_main_plate',
        makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: L.tEndMain, segZ: 16, segA: 20,
            spanAngleDeg: 146, thickness: L.plateThick, clearance: L.plateClear, crestHeight: 0.020 * S
        }),
        matPlate
    ));
    frameGroup.add(mainPlate);

    const innerLiner = markNamedPart(makeMesh(
        'chanfron_inner_liner',
        makeConformedHeadArmor(headSpec, {
            tStart: 0.10, tEnd: L.tEndMain - 0.04, segZ: 12, segA: 14,
            spanAngleDeg: 138, thickness: L.linerThick, clearance: L.plateClear - L.linerThick - 0.002 * S, crestHeight: 0.004 * S
        }),
        matLeather
    ));
    frameGroup.add(innerLiner);

    const pollPlate = markNamedPart(makeMesh(
        'chanfron_poll_plate',
        makeConformedHeadArmor(headSpec, {
            tStart: 0.01, tEnd: 0.17, segZ: 8, segA: 16,
            spanAngleDeg: 158, thickness: 0.014 * S, clearance: L.plateClear + 0.007 * S, crestHeight: 0.010 * S
        }),
        matPlate
    ));
    frameGroup.add(pollPlate);

    const muzzleGuard = markNamedPart(makeMesh(
        'chanfron_muzzle_guard',
        makeConformedHeadArmor(headSpec, {
            tStart: L.tEndMain - 0.12, tEnd: Math.min(0.98, L.tEndMain + 0.04), segZ: 8, segA: 16,
            spanAngleDeg: 126, thickness: 0.014 * S, clearance: L.plateClear + 0.007 * S, crestHeight: 0.012 * S
        }),
        matTrim
    ));
    frameGroup.add(muzzleGuard);

    // Fluted gothic dorsal ridge, flanking flutes, and rolled brass borders
    const ridgePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = 0.05 + (L.tEndMain - 0.06) * (i / 8);
        ridgePts.push(evalPt(u, 0, L.plateClear + L.plateThick + 0.008 * S));
    }
    animGroup.add(markNamedPart(makeMesh(
        'chanfron_nasal_ridge',
        makeTaperedTube(ridgePts, [0.010 * S, 0.013 * S, 0.011 * S, 0.008 * S], 14, 6, { profile: 'd_trim' }),
        matTrim
    )));

    const pollRimPts = [];
    for (let i = 0; i <= 10; i++) {
        const th = -76 + 152 * (i / 10);
        pollRimPts.push(evalPt(0.03, th, L.plateClear + L.plateThick + 0.006 * S));
    }
    animGroup.add(makeMesh('chanfron_poll_rim', makeTaperedTube(pollRimPts, 0.009 * S, 14, 6), matTrim));

    const muzzleRimPts = [];
    for (let i = 0; i <= 8; i++) {
        const th = -62 + 124 * (i / 8);
        muzzleRimPts.push(evalPt(Math.min(0.97, L.tEndMain + 0.03), th, L.plateClear + L.plateThick + 0.006 * S));
    }
    animGroup.add(makeMesh('chanfron_muzzle_rim', makeTaperedTube(muzzleRimPts, 0.008 * S, 12, 6), matTrim));

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const flutePts = [];
        for (let i = 0; i <= 6; i++) {
            const u = 0.22 + (L.tEndMain - 0.28) * (i / 6);
            flutePts.push(evalPt(u, sgn * (22 + 10 * (1 - i / 6)), L.plateClear + L.plateThick + 0.004 * S));
        }
        animGroup.add(makeMesh(`chanfron_flute_${side}`, makeTaperedTube(flutePts, [0.007 * S, 0.006 * S, 0.004 * S], 10, 6), matTrim));

        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const uRiv = 0.20 + rIdx * 0.24;
            const pRiv = evalPt(uRiv, sgn * 56, L.plateClear + L.plateThick + 0.002 * S);
            const rivet = makeMesh(`chanfron_rivet_${rIdx + 1}_${side}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
            rivet.position.set(pRiv[0], pRiv[1], pRiv[2]);
            animGroup.add(rivet);
        }
    }

    // Forehead heraldic rondel boss + circular decal + core_pivot rune gem + optional spike
    const pBrowA = evalPt(0.21, 0, L.plateClear + L.plateThick);
    const pBrowB = evalPt(0.35, 0, L.plateClear + L.plateThick);
    const pRondel = evalPt(0.28, 0, L.plateClear + L.plateThick + 0.003 * S);
    const browPitch = Math.atan2(pBrowA[1] - pBrowB[1], pBrowB[2] - pBrowA[2]);

    const rondelGroup = makeGroup('chanfron_rondel_group');
    rondelGroup.position.set(pRondel[0], pRondel[1], pRondel[2]);
    rondelGroup.rotation.set(browPitch, 0, 0);
    animGroup.add(rondelGroup);

    const rondelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rRondel * 1.06, -0.012 * S], [L.rRondel * 1.08, 0.004 * S],
        [L.rRondel * 0.96, 0.014 * S], [L.rRondel * 0.84, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const rondelBase = markNamedPart(makeMesh('chanfron_rondel_boss', rondelGeo, matTrim));
    rondelGroup.add(rondelBase);

    mountSurfaceDecal('chanfron_heraldry_decal', rondelBase, matCrestDecal, [L.rRondel * 1.56, L.rRondel * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: rondelGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pRondel[0], pRondel[1] + 0.018 * S * Math.cos(browPitch), pRondel[2] + 0.018 * S * Math.sin(browPitch)], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_pitch_offset', { rot: [browPitch, 0, 0] });
    const runeGem = makeMesh('chanfron_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
    runeGem.scale.set(1.0, 0.55, 1.0);
    coreOffset.add(runeGem);

    if (hasSpike) {
        const spikeCollar = makeMesh('chanfron_spike_collar', makeLatheProfile([
            [0, 0], [L.rSpike * 1.35, 0], [L.rSpike * 1.25, 0.014 * S], [L.rSpike * 0.95, 0.020 * S], [0, 0.020 * S]
        ], 12), matTrim);
        spikeCollar.position.set(0, 0.012 * S, 0);
        const spikeBlade = markNamedPart(makeMesh('chanfron_war_spike', makeFaceted(makeLatheProfile([
            [0, 0], [L.rSpike, 0], [L.rSpike * 0.62, L.spikeLen * 0.48], [L.rSpike * 0.22, L.spikeLen * 0.85], [0, L.spikeLen]
        ], 6)), matPlate));
        spikeBlade.position.set(0, 0.024 * S, 0);
        rondelGroup.add(spikeCollar, spikeBlade);
    }

    // Optional poll crest plume (3-bone skinned tube in brass socket)
    if (hasPlume) {
        const pPlume = evalPt(0.08, 0, L.plateClear + L.plateThick + 0.002 * S);
        const plumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, pPlume, {
            role: 'crest_plume', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        const plumeSocket = makeMesh('chanfron_plume_socket', makeLatheProfile([
            [0, -0.014 * S], [0.024 * S, -0.014 * S], [0.022 * S, 0.018 * S], [0.026 * S, 0.036 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
        ], 12), matTrim);
        plumeSocket.rotation.x = -0.32;
        plumePivot.add(plumeSocket);

        const plumePts = [
            [0, 0.026 * S, -0.008 * S],
            [0, 0.095 * S, -0.048 * S],
            [0, 0.135 * S, -0.145 * S],
            [0, 0.092 * S, -0.265 * S],
            [0, 0.015 * S, -0.355 * S]
        ];
        const plumeRig = makeSkinnedTube('chanfron_crest_plume', plumePts, [0.018 * S, 0.034 * S, 0.040 * S, 0.028 * S, 0.010 * S], matPlume, {
            boneCount: 3, bonePrefix: 'plume', parent: plumePivot, pinRoot: true,
            profile: 'ribbon', aspect: 1.85, normalHint: [0, 1, 0], tubularSeg: 14, radialSeg: 8
        });
        plumeRig.mesh.receiveShadow = false;
    }

    // Hinged cheek/eye-cup guards + hinged tubular ear guards
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pCheekHinge = evalPt(0.36, sgn * 66, L.plateClear + 0.004 * S);
        const cheekPivot = markNamedPart(mountPivotAtLocal(`cheek_guard_${side}_pivot`, animGroup, pCheekHinge, {
            role: 'cheek_guard_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 34] : [-34, 8] }, defaultOpenRatio: openAmount
        }));
        const cheekOffset = makeOffsetGroup(cheekPivot, `cheek_guard_${side}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.45]
        });

        const cheekPlate = makeMesh(`cheek_plate_${side}`, makeCurvedPatch(L.cheekW, L.cheekH, 0.013 * S, 0.018 * S, 0.014 * S, { segX: 8, segY: 6, oval: 0.42 }), matPlate);
        cheekPlate.position.set(sgn * 0.012 * S, -L.cheekH * 0.44, 0.018 * S);
        cheekPlate.rotation.set(0.22, sgn * Math.PI * 0.5, -sgn * 0.18);
        cheekOffset.add(cheekPlate);

        const cheekTrim = makeMesh(`cheek_trim_${side}`, makeTaperedTube([
            [sgn * 0.004 * S, -0.010 * S, -L.cheekW * 0.42],
            [sgn * 0.022 * S, -L.cheekH * 0.82, 0.016 * S],
            [sgn * 0.006 * S, -0.022 * S, L.cheekW * 0.46]
        ], 0.007 * S, 10, 6), matTrim);
        cheekOffset.add(cheekTrim);

        // Protective eye-cup blinker flange above cheek cutout
        const eyeHood = makeMesh(`eye_cup_hood_${side}`, makeTaperedTube([
            [sgn * 0.002 * S, 0.004 * S, -0.048 * S],
            [sgn * 0.036 * S, 0.018 * S, 0.0],
            [sgn * 0.004 * S, -0.002 * S, 0.052 * S]
        ], [0.010 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'd_trim' }), matTrim);
        cheekOffset.add(eyeHood);

        // Hinged tubular armored ear guard at poll
        const pEarHinge = evalPt(0.11, sgn * 48, L.plateClear + 0.004 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`earflap_${side}_pivot`, animGroup, pEarHinge, {
            role: 'ear_guard_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-5, 35] : [-35, 5] }, defaultOpenRatio: openAmount
        }));
        const earOffset = makeOffsetGroup(earPivot, `earflap_${side}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.35]
        });

        const earCollar = makeMesh(`ear_collar_${side}`, makeLatheProfile([
            [0, -0.010 * S], [L.rEarBase * 1.15, -0.010 * S], [L.rEarBase * 1.18, 0.012 * S], [L.rEarBase * 0.92, 0.018 * S], [0, 0.018 * S]
        ], 12), matTrim);
        earCollar.rotation.set(-0.22, 0, -sgn * 0.28);
        earOffset.add(earCollar);

        const earFunnel = markNamedPart(makeMesh(`ear_guard_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.024 * S, L.earLen * 0.48, -0.012 * S],
            [sgn * 0.038 * S, L.earLen, -0.022 * S]
        ], [L.rEarBase, L.rEarBase * 0.78, L.rEarBase * 0.28], 10, 8, { profile: 'd_trim' }), matPlate));
        earOffset.add(earFunnel);

        addCollider({
            name: `col_cheek_${side}`, type: 'box', parentNode: cheekPivot,
            center: [sgn * 0.016 * S, -L.cheekH * 0.42, 0.015 * S],
            halfExtents: [0.026 * S, L.cheekH * 0.52, L.cheekW * 0.50],
            layer: 'equipment'
        });
    }

    // Back-3/4 leather rigging straps, throat-latch buckle, chin D-ring, and asymmetric right favor ribbon
    const throatPts = [];
    for (let i = 0; i <= 10; i++) {
        const th = 72 + 216 * (i / 10);
        const normTh = th > 180 ? th - 360 : th;
        throatPts.push(evalPt(0.16, normTh, 0.008 * S));
    }
    animGroup.add(markNamedPart(makeMesh('chanfron_throat_strap', makeTaperedTube(throatPts, 0.011 * S, 16, 6, { profile: 'strap', aspect: 0.42 }), matLeather)));

    const pThroatBuckle = evalPt(0.16, -112, 0.014 * S);
    const throatBuckle = makeMesh('chanfron_throat_buckle', makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
    throatBuckle.position.set(pThroatBuckle[0], pThroatBuckle[1], pThroatBuckle[2]);
    animGroup.add(throatBuckle);

    const chinPts = [];
    for (let i = 0; i <= 10; i++) {
        const th = 68 + 224 * (i / 10);
        const normTh = th > 180 ? th - 360 : th;
        chinPts.push(evalPt(Math.min(0.84, L.tEndMain - 0.08), normTh, 0.006 * S));
    }
    animGroup.add(markNamedPart(makeMesh('chanfron_chin_strap', makeTaperedTube(chinPts, 0.010 * S, 14, 6, { profile: 'strap', aspect: 0.42 }), matLeather)));

    const pChinRing = evalPt(Math.min(0.84, L.tEndMain - 0.08), 180, 0.016 * S);
    const chinRing = makeMesh('chanfron_chin_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matTrim);
    chinRing.position.set(pChinRing[0], pChinRing[1] - 0.010 * S, pChinRing[2]);
    chinRing.rotation.x = Math.PI * 0.5;
    animGroup.add(chinRing);

    // Asymmetric tournament favor ribbon & clasp on right cheek (-X)
    const pFavor = evalPt(0.24, -68, L.plateClear + L.plateThick + 0.004 * S);
    const favorClasp = makeMesh('chanfron_favor_clasp_r', makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim);
    favorClasp.position.set(pFavor[0], pFavor[1], pFavor[2]);
    const favorRibbon = makeMesh('chanfron_favor_ribbon_r', makeTaperedTube([
        pFavor,
        [pFavor[0] - 0.016 * S, pFavor[1] - 0.055 * S, pFavor[2] - 0.024 * S],
        [pFavor[0] - 0.024 * S, pFavor[1] - 0.115 * S, pFavor[2] - 0.048 * S]
    ], [0.012 * S, 0.015 * S, 0.010 * S], 10, 6, { profile: 'ribbon', aspect: 0.28 }), matPlume);
    animGroup.add(favorClasp, favorRibbon);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_chanfron_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.02 * S, 0.06 * S * plateLength],
        halfExtents: [L.craniumW * 0.62, L.craniumH * 0.66, L.headLen * 0.52],
        layer: 'equipment'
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