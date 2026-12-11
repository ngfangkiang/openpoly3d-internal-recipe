// Asset: warhorse_chanfron_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted Gothic warhorse chanfron armor with hinged brow visor, articulated cheek plates,
// tubular ear guards, leather saddlery straps, heraldic medallion, and optional jousting spike & plume.

export const meta = {
    id: 'warhorse_chanfron_armor',
    name: 'Warhorse Chanfron Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'articulated_cheeks'],
    sceneTags: ['chanfron', 'warhorse', 'armor', 'helmet', 'medieval', 'knight', 'barding', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'gilded_paladin',
            options: ['gilded_paladin', 'blackened_gothic', 'royal_tournament']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasForeheadSpike: { type: 'boolean', group: 'structure', default: true },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Paladin',
            values: { colorway: 'gilded_paladin', fitClearance: 1.0, openAmount: 0.0, hasForeheadSpike: true, hasPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Campaign',
            values: { colorway: 'blackened_gothic', fitClearance: 0.9, openAmount: 0.0, hasForeheadSpike: false, hasPlume: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tournament',
            values: { colorway: 'royal_tournament', fitClearance: 1.15, openAmount: 0.2, hasForeheadSpike: true, hasPlume: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Guard Open',
            values: { colorway: 'blackened_gothic', fitClearance: 1.05, openAmount: 0.6, hasForeheadSpike: true, hasPlume: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Parade Plumed',
            values: { colorway: 'royal_tournament', fitClearance: 1.0, openAmount: 0.8, hasForeheadSpike: false, hasPlume: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['armored_destrier_mount', 'paladin_helm', 'medieval_lance', 'heraldic_caparison'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, makeConformedHeadArmor, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_paladin', 'blackened_gothic', 'royal_tournament'], 'gilded_paladin');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasForeheadSpike = options.hasForeheadSpike !== undefined ? Boolean(options.hasForeheadSpike) : true;
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasForeheadSpike, hasPlume, nightMode, scale: S });

    const PALETTES = {
        gilded_paladin: {
            steel: '#B8C4D0',
            brass: '#D4A24C',
            iron: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            gem: '#FF9E2C'
        },
        blackened_gothic: {
            steel: '#464E59',
            brass: '#B8893E',
            iron: '#2A2F36',
            leather: '#3E2718',
            plume: '#3A232B',
            gem: '#FF3B6B'
        },
        royal_tournament: {
            steel: '#C4D0DC',
            brass: '#DFB054',
            iron: '#2F466B',
            leather: '#6A4428',
            plume: '#2F6FD6',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_paladin;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('helmet', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headLen = 0.56 * S;
    const craniumW = Math.max(0.25 * S * fitClearance, (clr.innerRx || 0.12) * 2.04 * S);
    const craniumH = Math.max(0.26 * S * fitClearance, (clr.innerRz || 0.12) * 2.08 * S);
    const snoutW = 0.135 * S * fitClearance;
    const snoutH = 0.145 * S * fitClearance;
    const snoutDrop = 0.085 * S;

    const L = strictLayout({
        S,
        fitClearance,
        openAmount,
        headLen,
        craniumW,
        craniumH,
        snoutW,
        snoutH,
        snoutDrop,
        shellOffsetY: 0.02 * S,
        shellOffsetZ: -0.10 * S,
        earX: craniumW * 0.34,
        earY: craniumH * 0.44 + 0.02 * S,
        earZ: -0.07 * S,
        earH: 0.155 * S,
        rEarBase: 0.036 * S,
        rEarTip: 0.015 * S,
        browY: craniumH * 0.41 + 0.015 * S,
        browZ: 0.08 * S,
        visorPivotY: craniumH * 0.25 + 0.02 * S,
        visorPivotZ: 0.045 * S,
        cheekHingeX: craniumW * 0.48,
        cheekHingeY: craniumH * 0.08 + 0.02 * S,
        cheekHingeZ: 0.085 * S,
        plumeBaseY: craniumH * 0.52 + 0.025 * S,
        plumeBaseZ: -0.115 * S,
        muzzleY: snoutH * 0.42 - snoutDrop * 0.85 + 0.02 * S,
        muzzleZ: 0.70 * headLen - 0.10 * S,
        rRivet: 0.0085 * S,
        rBoss: 0.052 * S
    });

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.022 * S,
        orbitIndent: 0.014 * S,
        cheekboneFlare: 0.016 * S
    };

    const matSteel = makeMat('mat_chanfron_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matBrass = makeMat('mat_chanfron_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matIron = makeMat('mat_chanfron_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.50,
        hdrMetalness: 0.82,
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matLeather = makeMat('mat_chanfron_leather', 'wood_natural', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matPlume = makeMat('mat_chanfron_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_chanfron_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.4 : 0.18,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_chanfron_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#2B3340',
            primaryColor: '#D4A24C',
            accentColor: '#C93B4B',
            transparentBg: false
        });
        ctx.strokeStyle = '#E8C56E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512,
        roughness: 0.34,
        metalness: 0.35,
        clipCircle: true,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_paladin;
        if (matByName.mat_chanfron_steel) matByName.mat_chanfron_steel.color.set(p.steel);
        if (matByName.mat_chanfron_brass) matByName.mat_chanfron_brass.color.set(p.brass);
        if (matByName.mat_chanfron_iron) matByName.mat_chanfron_iron.color.set(p.iron);
        if (matByName.mat_chanfron_leather) matByName.mat_chanfron_leather.color.set(p.leather);
        if (matByName.mat_chanfron_plume) matByName.mat_chanfron_plume.color.set(p.plume);
        if (matByName.mat_chanfron_gem) {
            matByName.mat_chanfron_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_chanfron_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_chanfron_gem, p.gem, 1.4);
        }
    });

    const bodyGroup = markNamedPart(makeGroup('chanfron_body_group'));
    animGroup.add(bodyGroup);

    // Primary conformed equine chanfron faceplate + inner padded leather liner
    const mainPlateGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.08,
        tEnd: 0.88,
        segZ: 18,
        segA: 18,
        spanAngleDeg: 112,
        thickness: 0.015 * S,
        clearance: 0.014 * S,
        crestHeight: 0.024 * S
    });
    const mainPlate = markNamedPart(makeMesh('chanfron_main_plate', mainPlateGeo, matSteel));
    mainPlate.position.set(0, L.shellOffsetY, L.shellOffsetZ);
    bodyGroup.add(mainPlate);

    const innerLinerGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.10,
        tEnd: 0.84,
        segZ: 14,
        segA: 14,
        spanAngleDeg: 102,
        thickness: 0.008 * S,
        clearance: 0.002 * S,
        crestHeight: 0.004 * S
    });
    const innerLiner = makeMesh('chanfron_leather_liner', innerLinerGeo, matLeather);
    innerLiner.position.set(0, L.shellOffsetY, L.shellOffsetZ);
    bodyGroup.add(innerLiner);

    // Poll crown cap & raised central Gothic nasal ridge
    const pollCap = markNamedPart(makeMesh(
        'chanfron_poll_cap',
        makeRoundedBox(L.craniumW * 0.72, 0.042 * S, 0.11 * S, 0.014 * S, 2, 2.5, 0.88),
        matSteel
    ));
    pollCap.position.set(0, L.craniumH * 0.48 + L.shellOffsetY, L.shellOffsetZ - 0.01 * S);
    pollCap.rotation.x = -0.18;
    bodyGroup.add(pollCap);

    const nasalRidgePts = [
        [0, L.craniumH * 0.50 + L.shellOffsetY, L.shellOffsetZ + 0.02 * S],
        [0, L.browY + 0.016 * S, L.browZ + 0.02 * S],
        [0, L.muzzleY + 0.048 * S, L.muzzleZ - 0.12 * S],
        [0, L.muzzleY + 0.018 * S, L.muzzleZ + 0.02 * S]
    ];
    const nasalRidge = markNamedPart(makeMesh(
        'chanfron_nasal_ridge',
        makeTaperedTube(nasalRidgePts, [0.015 * S, 0.018 * S, 0.014 * S, 0.010 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matBrass
    ));
    bodyGroup.add(nasalRidge);

    // Flanking Gothic fluted ribs on nose bridge
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const flutePts = [
            [sgn * L.craniumW * 0.24, L.browY - 0.008 * S, L.browZ + 0.01 * S],
            [sgn * L.snoutW * 0.42, L.muzzleY + 0.036 * S, L.muzzleZ - 0.12 * S],
            [sgn * L.snoutW * 0.34, L.muzzleY + 0.010 * S, L.muzzleZ + 0.005 * S]
        ];
        bodyGroup.add(makeMesh(
            `chanfron_flute_${tag}`,
            makeTaperedTube(flutePts, [0.009 * S, 0.008 * S, 0.006 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
            matIron
        ));
    }

    // Rolled brass muzzle lip guard
    const muzzleRimPts = [
        [-L.snoutW * 0.56, L.muzzleY - 0.022 * S, L.muzzleZ - 0.025 * S],
        [-L.snoutW * 0.36, L.muzzleY + 0.006 * S, L.muzzleZ + 0.015 * S],
        [0, L.muzzleY + 0.018 * S, L.muzzleZ + 0.030 * S],
        [L.snoutW * 0.36, L.muzzleY + 0.006 * S, L.muzzleZ + 0.015 * S],
        [L.snoutW * 0.56, L.muzzleY - 0.022 * S, L.muzzleZ - 0.025 * S]
    ];
    bodyGroup.add(markNamedPart(makeMesh(
        'chanfron_muzzle_lip',
        makeTaperedTube(muzzleRimPts, [0.009 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.009 * S], 14, 8),
        matBrass
    )));

    // Twin tubular ear guards (watertight double-walled lathe profile) + brass base collars
    const earTubeProfile = [
        [0, 0],
        [L.rEarBase, 0.006 * S],
        [L.rEarBase * 0.92, L.earH * 0.42],
        [L.rEarTip * 1.18, L.earH * 0.88],
        [L.rEarTip * 1.32, L.earH],
        [L.rEarTip * 0.90, L.earH],
        [L.rEarTip * 0.72, L.earH * 0.84],
        [L.rEarBase * 0.62, L.earH * 0.30],
        [0, 0.018 * S]
    ];
    const earRimProfile = [
        [0, 0],
        [L.rEarBase * 1.18, 0.004 * S],
        [L.rEarBase * 1.14, 0.024 * S],
        [0, 0.026 * S]
    ];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const earGroup = makeGroup(`ear_guard_${tag}_grp`);
        earGroup.position.set(sgn * L.earX, L.earY, L.earZ);
        earGroup.rotation.set(0.22, sgn * 0.14, -sgn * 0.24);
        earGroup.add(markNamedPart(makeMesh(`ear_guard_tube_${tag}`, makeLatheProfile(earTubeProfile, 14), matSteel)));
        earGroup.add(makeMesh(`ear_guard_collar_${tag}`, makeLatheProfile(earRimProfile, 12), matBrass));
        bodyGroup.add(earGroup);
    }

    // Orbital protective eye-guard arches & forged grille bars
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const eyeArchPts = [
            [sgn * L.craniumW * 0.44, L.browY - 0.048 * S, L.browZ - 0.048 * S],
            [sgn * L.craniumW * 0.56, L.browY - 0.020 * S, L.browZ + 0.005 * S],
            [sgn * L.craniumW * 0.44, L.browY - 0.068 * S, L.browZ + 0.065 * S]
        ];
        bodyGroup.add(markNamedPart(makeMesh(
            `eye_guard_arch_${tag}`,
            makeTaperedTube(eyeArchPts, [0.009 * S, 0.012 * S, 0.009 * S], 10, 8),
            matBrass
        )));

        // Protective vertical eye-grille bars spanning the orbital recess
        for (const [bIdx, dz] of [-0.018 * S, 0.018 * S].entries()) {
            const barPts = [
                [sgn * L.craniumW * 0.52, L.browY - 0.026 * S, L.browZ + dz],
                [sgn * L.craniumW * 0.53, L.browY - 0.072 * S, L.browZ + dz + 0.008 * S]
            ];
            bodyGroup.add(makeMesh(
                `eye_grille_bar_${tag}_${bIdx + 1}`,
                makeTaperedTube(barPts, [0.0045 * S, 0.0045 * S], 6, 6),
                matIron
            ));
        }
    }

    // Forehead escutcheon medallion + 512px heraldic decal + localized rune gem
    const bossProfile = [
        [0, 0],
        [L.rBoss, 0.004 * S],
        [L.rBoss * 0.96, 0.018 * S],
        [L.rBoss * 0.80, 0.026 * S],
        [0, 0.028 * S]
    ];
    const escutcheon = markNamedPart(makeMesh('forehead_escutcheon', makeLatheProfile(bossProfile, 16), matBrass));
    escutcheon.position.set(0, L.browY + 0.014 * S, L.browZ + 0.018 * S);
    escutcheon.rotation.x = 0.46;
    bodyGroup.add(escutcheon);

    mountSurfaceDecal('forehead_heraldry_decal', escutcheon, matHeraldry, [L.rBoss * 1.48, L.rBoss * 1.48], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: escutcheon
    });

    const gemMesh = makeMesh('forehead_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGem, false);
    gemMesh.position.set(0, 0.032 * S, -0.024 * S);
    gemMesh.scale.set(1.0, 0.65, 1.0);
    escutcheon.add(gemMesh);

    // Optional forged Gothic jousting spike (structure knob)
    if (hasForeheadSpike) {
        const spikeCollarProfile = [
            [0, 0],
            [0.024 * S, 0.003 * S],
            [0.020 * S, 0.016 * S],
            [0, 0.018 * S]
        ];
        const spikeProfile = [
            [0, 0],
            [0.015 * S, 0.006 * S],
            [0.009 * S, 0.068 * S],
            [0.002 * S, 0.118 * S],
            [0, 0.124 * S]
        ];
        const spikeCollar = markNamedPart(makeMesh('jousting_spike_collar', makeLatheProfile(spikeCollarProfile, 12), matIron));
        spikeCollar.position.set(0, 0.024 * S, 0.006 * S);
        escutcheon.add(spikeCollar);

        const spikeMesh = markNamedPart(makeMesh('jousting_spike_blade', makeFaceted(makeLatheProfile(spikeProfile, 6)), matSteel));
        spikeMesh.position.set(0, 0.036 * S, 0.006 * S);
        escutcheon.add(spikeMesh);
    }

    // Temple trunnion bosses + asymmetric tournament favor clasp on left temple (+X)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const trunnion = makeMesh(`temple_trunnion_${tag}`, makeRoundedBox(0.028 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, 2.4), matBrass);
        trunnion.position.set(sgn * (L.craniumW * 0.50), L.visorPivotY, L.visorPivotZ);
        bodyGroup.add(trunnion);

        const trunnionGem = makeMesh(`temple_gem_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matGem, false);
        trunnionGem.position.set(sgn * (L.craniumW * 0.50 + 0.015 * S), L.visorPivotY, L.visorPivotZ);
        bodyGroup.add(trunnionGem);
    }

    const favorClasp = markNamedPart(makeMesh('tournament_favor_clasp', makeRoundedBox(0.018 * S, 0.042 * S, 0.028 * S, 0.006 * S, 2, 2.4), matBrass));
    favorClasp.position.set(L.craniumW * 0.51, L.visorPivotY - 0.042 * S, L.visorPivotZ - 0.032 * S);
    favorClasp.rotation.z = 0.18;
    bodyGroup.add(favorClasp);

    const favorRibbonPts = [
        [L.craniumW * 0.51, L.visorPivotY - 0.056 * S, L.visorPivotZ - 0.034 * S],
        [L.craniumW * 0.54, L.visorPivotY - 0.115 * S, L.visorPivotZ - 0.055 * S],
        [L.craniumW * 0.52, L.visorPivotY - 0.175 * S, L.visorPivotZ - 0.072 * S]
    ];
    bodyGroup.add(makeMesh(
        'tournament_favor_ribbon',
        makeTaperedTube(favorRibbonPts, [0.014 * S, 0.017 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [1, 0, 0] }),
        matPlume
    ));

    // Chunky 1.5x border rivets along chanfron perimeter
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [0.44, 0.34, 0.02], [-0.44, 0.34, 0.02],
        [0.40, 0.18, 0.14], [-0.40, 0.18, 0.14],
        [0.34, 0.04, 0.24], [-0.34, 0.04, 0.24],
        [0.28, -0.06, 0.32], [-0.28, -0.06, 0.32]
    ];
    for (const [idx, [fx, fy, dz]] of rivetCoords.entries()) {
        const rv = makeMesh(`chanfron_rivet_${idx + 1}`, rivetGeo, matBrass, false);
        rv.position.set(fx * L.craniumW, fy * L.craniumH + L.shellOffsetY, dz * S + L.shellOffsetZ + 0.05 * S);
        bodyGroup.add(rv);
    }

    // Rear leather saddlery straps (poll strap, throatlatch, noseband) & brass roller buckles for rich back-3/4 detail
    const pollStrapPts = [
        [-L.craniumW * 0.46, L.visorPivotY + 0.015 * S, L.visorPivotZ - 0.05 * S],
        [-L.craniumW * 0.36, L.craniumH * 0.34 + L.shellOffsetY, L.shellOffsetZ - 0.08 * S],
        [0, L.craniumH * 0.38 + L.shellOffsetY, L.shellOffsetZ - 0.105 * S],
        [L.craniumW * 0.36, L.craniumH * 0.34 + L.shellOffsetY, L.shellOffsetZ - 0.08 * S],
        [L.craniumW * 0.46, L.visorPivotY + 0.015 * S, L.visorPivotZ - 0.05 * S]
    ];
    bodyGroup.add(markNamedPart(makeMesh(
        'poll_leather_strap',
        makeTaperedTube(pollStrapPts, 0.014 * S, 14, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, -1] }),
        matLeather
    )));

    const throatStrapPts = [
        [-L.craniumW * 0.44, L.cheekHingeY - 0.03 * S, L.cheekHingeZ - 0.06 * S],
        [-L.craniumW * 0.32, -L.craniumH * 0.28 + L.shellOffsetY, L.cheekHingeZ - 0.09 * S],
        [0, -L.craniumH * 0.34 + L.shellOffsetY, L.cheekHingeZ - 0.095 * S],
        [L.craniumW * 0.32, -L.craniumH * 0.28 + L.shellOffsetY, L.cheekHingeZ - 0.09 * S],
        [L.craniumW * 0.44, L.cheekHingeY - 0.03 * S, L.cheekHingeZ - 0.06 * S]
    ];
    bodyGroup.add(markNamedPart(makeMesh(
        'throatlatch_leather_strap',
        makeTaperedTube(throatStrapPts, 0.013 * S, 14, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, -1, 0] }),
        matLeather
    )));

    const noseStrapPts = [
        [-L.snoutW * 0.56, L.muzzleY - 0.025 * S, L.muzzleZ - 0.065 * S],
        [-L.snoutW * 0.36, L.muzzleY - 0.105 * S, L.muzzleZ - 0.075 * S],
        [0, L.muzzleY - 0.120 * S, L.muzzleZ - 0.075 * S],
        [L.snoutW * 0.36, L.muzzleY - 0.105 * S, L.muzzleZ - 0.075 * S],
        [L.snoutW * 0.56, L.muzzleY - 0.025 * S, L.muzzleZ - 0.065 * S]
    ];
    bodyGroup.add(markNamedPart(makeMesh(
        'noseband_leather_strap',
        makeTaperedTube(noseStrapPts, 0.012 * S, 12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, -1, 0] }),
        matLeather
    )));

    const bucklePositions = [
        [0, L.craniumH * 0.38 + L.shellOffsetY, L.shellOffsetZ - 0.112 * S],
        [0, -L.craniumH * 0.34 + L.shellOffsetY, L.cheekHingeZ - 0.102 * S],
        [0, L.muzzleY - 0.122 * S, L.muzzleZ - 0.078 * S]
    ];
    for (const [idx, [bx, by, bz]] of bucklePositions.entries()) {
        const bkl = makeMesh(`strap_brass_buckle_${idx + 1}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
        bkl.position.set(bx, by, bz);
        bodyGroup.add(bkl);
    }

    // Joint 1: Hinged brow visor (visor_pivot, -X flips upward, openAmount sunk into offset group)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const visorArch = markNamedPart(makeMesh(
        'brow_visor_plate',
        makeCurvedPatch(L.craniumW * 0.96, 0.062 * S, 0.012 * S, 1.85, 0.35, { segX: 12, segY: 6 }),
        matSteel
    ));
    visorArch.position.set(0, 0.048 * S, 0.068 * S);
    visorArch.rotation.x = -0.36;
    visorOffset.add(visorArch);

    const visorTrimPts = [
        [-L.craniumW * 0.48, 0.004 * S, 0.0],
        [-L.craniumW * 0.44, 0.038 * S, 0.068 * S],
        [0, 0.056 * S, 0.098 * S],
        [L.craniumW * 0.44, 0.038 * S, 0.068 * S],
        [L.craniumW * 0.48, 0.004 * S, 0.0]
    ];
    visorOffset.add(makeMesh(
        'brow_visor_trim',
        makeTaperedTube(visorTrimPts, [0.009 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8),
        matBrass
    ));

    // Joints 2 & 3: Hinged armored cheek plates (earflap_l_pivot / earflap_r_pivot)
    const cheekPivots = {};
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const cheekPivot = markNamedPart(mountPivotAtLocal(
            `earflap_${tag}_pivot`,
            animGroup,
            [sgn * L.cheekHingeX, L.cheekHingeY, L.cheekHingeZ],
            {
                role: 'cheek_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: tag === 'l' ? [-5, 35] : [-35, 5] },
                defaultOpenRatio: openAmount
            }
        ));
        cheekPivots[tag] = cheekPivot;

        const cheekOffset = makeOffsetGroup(cheekPivot, `earflap_${tag}_open_offset`, {
            rot: [0, 0, sgn * openAmount * 0.42]
        });

        const hingeKnuckle = makeMesh(`cheek_hinge_${tag}`, makeRoundedBox(0.022 * S, 0.020 * S, 0.056 * S, 0.006 * S, 2, 2.4), matBrass);
        cheekOffset.add(hingeKnuckle);

        const cheekPlate = markNamedPart(makeMesh(
            `cheek_plate_${tag}`,
            makeCurvedPatch(0.115 * S, 0.145 * S, 0.012 * S, 0.55, 0.45, { segX: 8, segY: 8, oval: 0.35 }),
            matSteel
        ));
        cheekPlate.position.set(sgn * 0.012 * S, -0.072 * S, 0.012 * S);
        cheekPlate.rotation.set(0.16, sgn * Math.PI * 0.46, sgn * 0.12);
        cheekOffset.add(cheekPlate);

        const cheekBorderPts = [
            [sgn * 0.008 * S, -0.015 * S, -0.040 * S],
            [sgn * 0.022 * S, -0.132 * S, -0.025 * S],
            [sgn * 0.024 * S, -0.140 * S, 0.052 * S],
            [sgn * 0.010 * S, -0.022 * S, 0.062 * S]
        ];
        cheekOffset.add(makeMesh(
            `cheek_border_${tag}`,
            makeTaperedTube(cheekBorderPts, 0.0075 * S, 12, 6),
            matBrass
        ));

        addAutoCollider(cheekOffset, {
            name: `col_cheek_${tag}`,
            type: 'box',
            parentNode: cheekPivot,
            pad: 0.008,
            layer: 'equipment'
        });
    }

    // Optional Joint 4: Flowing horsehair crest plume (crest_plume_pivot -> plume_1..3_bone)
    if (hasPlume) {
        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeBaseY, L.plumeBaseZ], {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));

        const plumeCupProfile = [
            [0, -0.014 * S],
            [0.024 * S, -0.010 * S],
            [0.018 * S, 0.018 * S],
            [0.026 * S, 0.044 * S],
            [0, 0.048 * S]
        ];
        plumePivot.add(markNamedPart(makeMesh('plume_brass_socket', makeLatheProfile(plumeCupProfile, 12), matBrass)));

        const plumePts = [
            [0, 0.036 * S, 0.0],
            [0, 0.135 * S, -0.055 * S],
            [0, 0.115 * S, -0.175 * S],
            [0, 0.025 * S, -0.265 * S],
            [0, -0.085 * S, -0.315 * S]
        ];
        const plumeRadii = [0.018 * S, 0.044 * S, 0.052 * S, 0.036 * S, 0.012 * S];
        makeSkinnedTube('chanfron_crest_plume', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            tubularSeg: 18,
            radialSeg: 10
        });
    }

    // Hardware interface sockets & analytical colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('crest_mount', animGroup, [0, L.plumeBaseY, L.plumeBaseZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(bodyGroup, { name: 'col_chanfron_body', type: 'box', parentNode: animGroup, pad: 0.012, layer: 'equipment' });
    addAutoCollider(visorOffset, { name: 'col_chanfron_visor', type: 'box', parentNode: visorPivot, pad: 0.008, layer: 'equipment' });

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