// Asset: feathered_crest_plume | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Ceremonial headgear crest saddle + recessed heraldic medallion + lathe plume cup + articulated multi-tier feathered plume & asymmetric silk ribbons.

export const meta = {
    id: 'feathered_crest_plume',
    name: 'Feathered Crest Plume',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'articulated_plume'],
    sceneTags: ['crest', 'plume', 'feather', 'headgear', 'wearable', 'ceremonial', 'knight'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_crimson',
            options: ['imperial_crimson', 'royal_azure', 'phoenix_gold', 'obsidian_jade']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        featherPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Crimson Crest',
            values: { colorway: 'imperial_crimson', fitClearance: 1.0, featherPairs: 4, hasRibbon: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Swept Scout Plume',
            values: { colorway: 'imperial_crimson', fitClearance: 0.9, featherPairs: 3, hasRibbon: false, foldAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Phoenix Fan',
            values: { colorway: 'phoenix_gold', fitClearance: 1.15, featherPairs: 6, hasRibbon: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Obsidian Jade',
            values: { colorway: 'obsidian_jade', fitClearance: 1.05, featherPairs: 5, hasRibbon: true, foldAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Royal Azure Parade',
            values: { colorway: 'royal_azure', fitClearance: 1.0, featherPairs: 5, hasRibbon: false, foldAmount: 0.4, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['paladin_visored_helm', 'heraldic_shoulder_cape', 'golden_aegis_wings', 'ceremonial_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeFeatherGeo, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'royal_azure', 'phoenix_gold', 'obsidian_jade'], 'imperial_crimson');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const featherPairs = clampInt(options.featherPairs, 3, 6, 4);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, featherPairs, hasRibbon, foldAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: { primary: '#C93B4B', covert: '#FFF6E5', metal: '#D4A24C', trimDark: '#3A414A', gem: '#FF9E2C' },
        royal_azure: { primary: '#2F6FD6', covert: '#E8F2FF', metal: '#B8C4D0', trimDark: '#2E333B', gem: '#00E5FF' },
        phoenix_gold: { primary: '#E88A2E', covert: '#C93B4B', metal: '#E0B454', trimDark: '#4D3220', gem: '#FF3B6B' },
        obsidian_jade: { primary: '#2E8B6E', covert: '#1F2A30', metal: '#9AA8B5', trimDark: '#232830', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        featherPairs,
        hasRibbon,
        innerRx: (clr.innerRx || 0.185) * S,
        innerRz: (clr.innerRz || 0.195) * S,
        crownY: Math.max(0.014 * S, (clr.crownClearY || 0.024) * S),
        saddleFrontZ: 0.125 * S * fitClearance,
        saddleRearZ: -0.145 * S * fitClearance,
        cupZ: 0.015 * S,
        cupBaseY: Math.max(0.014 * S, (clr.crownClearY || 0.024) * S) + 0.038 * S,
        cupH: 0.092 * S,
        rCupBase: 0.036 * S,
        rCupMouth: 0.044 * S,
        plumeLen: 0.28 * S,
        rRivet: 0.0085 * S,
        rGem: 0.024 * S
    });

    const matPlumePrimary = makeMat('mat_plume_primary', 'cloth_accent', {
        color: pal.primary,
        roughness: 0.66,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matPlumeCovert = makeMat('mat_plume_covert', 'secondary_trim', {
        color: pal.covert,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_crest_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrimDark = makeMat('mat_crest_trim_dark', 'primary_surface', {
        color: pal.trimDark,
        roughness: 0.52,
        metalness: 0.24,
        hdrMetalness: 0.45
    });
    const matGem = makeMat('mat_crest_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_emblem_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trimDark,
            primaryColor: pal.metal,
            accentColor: pal.primary,
            transparentBg: false
        });
        ctx.strokeStyle = pal.covert;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.28,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_plume_primary) matByName.mat_plume_primary.color.set(p.primary);
        if (matByName.mat_plume_covert) matByName.mat_plume_covert.color.set(p.covert);
        if (matByName.mat_crest_metal) matByName.mat_crest_metal.color.set(p.metal);
        if (matByName.mat_crest_trim_dark) matByName.mat_crest_trim_dark.color.set(p.trimDark);
        if (matByName.mat_crest_gem) {
            matByName.mat_crest_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_crest_gem, p.gem, 0.25);
            setNightEmissive(matByName.mat_crest_gem, p.gem, 1.45);
        }
    });

    // 1. Primary Crown Saddle Arch & Forehead Brow-Band
    const saddleArchGeo = makeTaperedTube([
        [0, L.crownY + 0.012 * S, L.saddleFrontZ],
        [0, L.crownY + 0.044 * S, L.saddleFrontZ * 0.48],
        [0, L.crownY + 0.052 * S, 0],
        [0, L.crownY + 0.042 * S, L.saddleRearZ * 0.52],
        [0, L.crownY + 0.012 * S, L.saddleRearZ]
    ], [0.022 * S, 0.032 * S, 0.036 * S, 0.030 * S, 0.020 * S], 18, 10, {
        profile: 'd_trim',
        aspect: 0.72,
        normalHint: [0, 1, 0]
    });
    const saddleArch = markNamedPart(makeMesh('crest_saddle_arch', saddleArchGeo, matMetal));
    animGroup.add(saddleArch);

    const browBandGeo = makeTaperedTube([
        [-L.innerRx * 0.72, L.crownY + 0.008 * S, L.saddleFrontZ * 0.22],
        [-L.innerRx * 0.46, L.crownY + 0.016 * S, L.saddleFrontZ * 0.82],
        [0, L.crownY + 0.020 * S, L.saddleFrontZ * 1.04],
        [L.innerRx * 0.46, L.crownY + 0.016 * S, L.saddleFrontZ * 0.82],
        [L.innerRx * 0.72, L.crownY + 0.008 * S, L.saddleFrontZ * 0.22]
    ], [0.012 * S, 0.016 * S, 0.020 * S, 0.016 * S, 0.012 * S], 18, 8, {
        profile: 'd_trim',
        aspect: 0.65,
        normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('crest_brow_band', browBandGeo, matTrimDark)));

    const rearAnchor = markNamedPart(makeMesh(
        'crest_rear_anchor',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.5),
        matMetal
    ));
    rearAnchor.position.set(0, L.crownY + 0.020 * S, L.saddleRearZ + 0.012 * S);
    animGroup.add(rearAnchor);

    // Sculpted Side Wing Guards flanking the saddle
    const wingShape = [
        [0, 0],
        [0.068 * S, 0.012 * S],
        [0.095 * S, 0.042 * S],
        [0.058 * S, 0.056 * S],
        [0.014 * S, 0.036 * S]
    ];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wingGeo = makeBeveledExtrude(wingShape, 0.014 * S, 0.004 * S, {
            axis: 'x',
            cornerRadius: 0.005 * S,
            bevelSegments: 2
        });
        const wingMesh = markNamedPart(makeMesh(`crest_wing_${side}`, wingGeo, matMetal));
        wingMesh.position.set(sgn * 0.034 * S, L.crownY + 0.028 * S, 0.025 * S);
        wingMesh.rotation.set(0.14, sgn * (Math.PI - 0.34), -sgn * 0.26);
        animGroup.add(wingMesh);

        const scrollGeo = makeTaperedTube([
            [sgn * 0.030 * S, L.crownY + 0.046 * S, L.cupZ + 0.028 * S],
            [sgn * 0.054 * S, L.crownY + 0.072 * S, L.cupZ + 0.010 * S],
            [sgn * 0.048 * S, L.crownY + 0.096 * S, L.cupZ - 0.016 * S],
            [sgn * 0.032 * S, L.crownY + 0.084 * S, L.cupZ - 0.028 * S]
        ], [0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 12, 8);
        animGroup.add(makeMesh(`crest_scroll_${side}`, scrollGeo, matMetal));
    }

    // Front Recessed Heraldic Medallion + Circular Decal
    const emblemBezel = markNamedPart(makeMesh(
        'crest_emblem_bezel',
        makeRecessedPanel(0.068 * S, 0.068 * S, 0.022 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '+z' }),
        matMetal
    ));
    emblemBezel.position.set(0, L.crownY + 0.034 * S, L.saddleFrontZ + 0.006 * S);
    emblemBezel.rotation.x = -0.18;
    animGroup.add(emblemBezel);

    mountSurfaceDecal('crest_emblem_decal', emblemBezel, matEmblemDecal, [0.044 * S, 0.044 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        insideRecess: true,
        recessDepth: 0.006 * S,
        conformToSurface: 'auto',
        parent: emblemBezel
    });

    // Chunky Brass Rivets on Brow Band & Rear Anchor
    const rivetCoords = [
        ['fl', 0.072 * S, L.crownY + 0.022 * S, L.saddleFrontZ * 0.84],
        ['fr', -0.072 * S, L.crownY + 0.022 * S, L.saddleFrontZ * 0.84],
        ['rl', 0.032 * S, L.crownY + 0.032 * S, L.saddleRearZ + 0.016 * S],
        ['rr', -0.032 * S, L.crownY + 0.032 * S, L.saddleRearZ + 0.016 * S]
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [tag, rx, ry, rz] of rivetCoords) {
        const rv = makeMesh(`crest_rivet_${tag}`, rivetGeo, matMetal, false);
        rv.position.set(rx, ry, rz);
        animGroup.add(rv);
    }

    // 2. Lathe-Turned Ceremonial Plume Socket Cup & Core Gem
    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCupBase * 1.15, 0],
        [L.rCupBase * 1.05, L.cupH * 0.16],
        [L.rCupBase * 0.72, L.cupH * 0.42],
        [L.rCupBase * 0.92, L.cupH * 0.68],
        [L.rCupMouth * 1.08, L.cupH * 0.88],
        [L.rCupMouth, L.cupH],
        [0, L.cupH]
    ], 16, [0.82, 1.0, 1.28]);
    const holderCup = markNamedPart(makeMesh('crest_holder_cup', cupGeo, matMetal));
    holderCup.position.set(0, L.cupBaseY, L.cupZ);
    animGroup.add(holderCup);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCupMouth * 1.16, 0],
        [L.rCupMouth * 1.22, 0.011 * S],
        [L.rCupMouth * 1.12, 0.022 * S],
        [0, 0.022 * S]
    ], 16, [0.85, 1.0, 1.32]);
    const holderCollar = makeMesh('crest_holder_collar', collarGeo, matTrimDark);
    holderCollar.position.set(0, L.cupBaseY + L.cupH * 0.72, L.cupZ);
    animGroup.add(holderCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cupBaseY + L.cupH * 0.48, L.cupZ + L.rCupBase * 1.25], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemMesh = markNamedPart(makeMesh(
        'crest_core_gem',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matGem,
        false
    ));
    gemMesh.scale.set(0.85, 1.18, 0.65);
    corePivot.add(gemMesh);

    // 3. Articulated Multi-Tier Feathered Plume (Zeroed Rest Pose + foldAmount Offset)
    const plumePivotY = L.cupBaseY + L.cupH * 0.86;
    const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, plumePivotY, L.cupZ], {
        role: 'crest_plume',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 36], z: [-24, 24] },
        idleMotion: { swayAmpDeg: 5, swayHz: 1.4 }
    }));
    const plumeOffset = makeOffsetGroup(crestPlumePivot, 'crest_plume_offset', {
        rot: [foldAmount * 0.42, 0, 0]
    });

    // Central Skinned Plume Spine (3-Bone Chain for Wind Whip)
    makeSkinnedTube('plume_core_spine', [
        [0, -0.020 * S, 0],
        [0, 0.085 * S, 0.010 * S],
        [0, 0.175 * S, -0.065 * S],
        [0, 0.160 * S, -0.185 * S],
        [0, 0.085 * S, -0.285 * S]
    ], [0.024 * S, 0.028 * S, 0.026 * S, 0.018 * S, 0.008 * S], matPlumePrimary, {
        boneCount: 3,
        bonePrefix: 'plume',
        parent: plumeOffset,
        pinRoot: true,
        profile: 'ribbon',
        aspect: 1.4,
        normalHint: [0, 1, 0]
    });

    // Central Hero Crown Feather
    const crownFeatherGeo = makeFeatherGeo(L.plumeLen * 1.06, 0.068 * S, 0.014 * S, {
        segL: 6,
        ringPts: 6,
        droop: 0.24,
        curveX: 0.02,
        side: 'l',
        style: 'plume_phoenix'
    });
    const crownFeather = markNamedPart(makeMesh('plume_crown_center', crownFeatherGeo, matPlumePrimary));
    crownFeather.position.set(0, -0.014 * S, 0.006 * S);
    crownFeather.rotation.order = 'YXZ';
    crownFeather.rotation.set(-Math.PI * 0.56, 0, 0);
    plumeOffset.add(crownFeather);

    // Asymmetric Sentinel Accent Feather (Hero Focal Asymmetry)
    const sentinelGeo = makeFeatherGeo(L.plumeLen * 1.18, 0.052 * S, 0.012 * S, {
        segL: 6,
        ringPts: 6,
        droop: 0.30,
        curveX: 0.14,
        side: 'l',
        style: 'plume_phoenix'
    });
    const sentinelFeather = markNamedPart(makeMesh('plume_sentinel_asym', sentinelGeo, matPlumeCovert));
    sentinelFeather.position.set(0.018 * S, 0.004 * S, -0.016 * S);
    sentinelFeather.rotation.order = 'YXZ';
    sentinelFeather.rotation.set(-Math.PI * 0.68, 0.22, -0.16);
    plumeOffset.add(sentinelFeather);

    // Fanning Tiered Primary & Covert Feathers (Controlled by featherPairs)
    for (let i = 0; i < L.featherPairs; i++) {
        const u = L.featherPairs > 1 ? i / (L.featherPairs - 1) : 0.5;
        const archPitch = -Math.PI * (0.38 + u * 0.54);
        const primaryLen = L.plumeLen * (0.86 + Math.sin(u * Math.PI) * 0.24 - u * 0.06);
        const primaryW = (0.056 + (1 - Math.abs(u - 0.45)) * 0.014) * S;
        const covertLen = primaryLen * 0.56;
        const covertW = primaryW * 0.84;
        const anchorZ = (0.022 - u * 0.058) * S;
        const anchorY = (-0.012 + Math.sin(u * Math.PI) * 0.016) * S;

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const jitterYaw = (rand() - 0.5) * 0.05;
            const jitterPitch = (rand() - 0.5) * 0.04;

            const pGeo = makeFeatherGeo(primaryLen, primaryW, 0.012 * S, {
                segL: 5,
                ringPts: 6,
                droop: 0.18 + u * 0.16,
                curveX: sgn * (0.08 + u * 0.06),
                side,
                style: 'plume_phoenix'
            });
            const pMesh = makeMesh(`plume_primary_${side}_${i + 1}`, pGeo, matPlumePrimary);
            pMesh.position.set(sgn * (0.014 + i * 0.0025) * S, anchorY, anchorZ);
            pMesh.rotation.order = 'YXZ';
            pMesh.rotation.set(archPitch + jitterPitch, sgn * (0.14 + u * 0.16) + jitterYaw, -sgn * (0.10 + u * 0.08));
            plumeOffset.add(pMesh);

            const cGeo = makeFeatherGeo(covertLen, covertW, 0.010 * S, {
                segL: 5,
                ringPts: 6,
                droop: 0.14 + u * 0.12,
                curveX: sgn * 0.10,
                side,
                style: 'avian_organic'
            });
            const cMesh = makeMesh(`plume_covert_${side}_${i + 1}`, cGeo, matPlumeCovert);
            cMesh.position.set(sgn * (0.026 + i * 0.002) * S, anchorY - 0.006 * S, anchorZ + 0.006 * S);
            cMesh.rotation.order = 'YXZ';
            cMesh.rotation.set(archPitch + 0.12 + jitterPitch, sgn * (0.28 + u * 0.18) + jitterYaw, -sgn * (0.20 + u * 0.10));
            plumeOffset.add(cMesh);
        }
    }

    // 4. Optional Asymmetric Silk Streamer Ribbons (Controlled by hasRibbon)
    if (L.hasRibbon) {
        for (const [side, sgn, lenMul] of [['l', 1, 1.0], ['r', -1, 0.80]]) {
            const claspMesh = makeMesh(
                `ribbon_clasp_${side}`,
                makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4),
                matMetal
            );
            claspMesh.position.set(sgn * 0.032 * S, L.crownY + 0.018 * S, L.saddleRearZ - 0.006 * S);
            animGroup.add(claspMesh);

            const rPivot = markNamedPart(mountPivotAtLocal(
                `ribbon_${side}_pivot`,
                animGroup,
                [sgn * 0.032 * S, L.crownY + 0.016 * S, L.saddleRearZ - 0.012 * S],
                {
                    role: 'cloth_ribbon',
                    kind: 'rigid_pivot',
                    axes: ['x', 'z'],
                    limitsDeg: { x: [-15, 60], z: [-25, 25] }
                }
            ));
            const rLen = 0.24 * S * lenMul;
            makeSkinnedTube(`ribbon_tail_${side}`, [
                [0, 0, 0.008 * S],
                [sgn * 0.024 * S, -0.022 * S, -rLen * 0.34],
                [sgn * 0.048 * S, -0.068 * S, -rLen * 0.72],
                [sgn * 0.036 * S, -0.115 * S, -rLen]
            ], [0.016 * S, 0.020 * S, 0.022 * S, 0.012 * S], matPlumeCovert, {
                boneCount: 3,
                bonePrefix: `ribbon_${side}`,
                parent: rPivot,
                pinRoot: true,
                profile: 'ribbon',
                aspect: 0.22,
                normalHint: [0, 1, 0]
            });
        }
    }

    // 5. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_crest_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownY + 0.055 * S, -0.01 * S],
        halfExtents: [0.09 * S, 0.06 * S, 0.145 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_crest_plume',
        type: 'box',
        parentNode: crestPlumePivot,
        center: [0, 0.13 * S, -0.11 * S],
        halfExtents: [0.085 * S, 0.14 * S, 0.19 * S],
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