// Asset: feathered_crest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Wearable headgear diadem with articulated lateral feather wings, sagittal comb, and skinned plume/ribbons.
export const meta = {
    id: 'feathered_crest',
    name: 'Feathered Crest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'swaying_plume', 'articulated_crest'],
    sceneTags: ['hat', 'crown', 'crest', 'feathered', 'wearable', 'fantasy', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'jade_phoenix', 'valkyrie_azure'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        featherPairs: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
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
            label: 'Compact Scout Circlet',
            values: { colorway: 'imperial_crimson', fitClearance: 0.92, featherPairs: 2, hasRibbon: false, foldAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Phoenix',
            values: { colorway: 'jade_phoenix', fitClearance: 1.1, featherPairs: 6, hasRibbon: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Valkyrie Glow',
            values: { colorway: 'valkyrie_azure', fitClearance: 1.0, featherPairs: 5, hasRibbon: true, foldAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Swept Phoenix Diadem',
            values: { colorway: 'jade_phoenix', fitClearance: 1.05, featherPairs: 3, hasRibbon: false, foldAmount: 0.4, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_aegis_wings', 'golden_vinyl_ranger', 'paladin_helm', 'royal_herald_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeFaceted, makeFeatherGeo,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'jade_phoenix', 'valkyrie_azure'], 'imperial_crimson');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const featherPairs = clampInt(options.featherPairs, 2, 6, 4);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, featherPairs, hasRibbon, foldAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: { metal: '#D4A24C', trim: '#525964', leather: '#5A3A22', primary: '#C93B4B', tip: '#FFF6E5', ribbon: '#A82838', core: '#FF9E2C' },
        jade_phoenix: { metal: '#D4A24C', trim: '#3A414A', leather: '#4B321E', primary: '#3B8C5A', tip: '#E2C285', ribbon: '#2E6F40', core: '#00E5FF' },
        valkyrie_azure: { metal: '#B8C4D0', trim: '#3A414A', leather: '#3D3542', primary: '#2F6FD6', tip: '#EEF5FB', ribbon: '#2452A3', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRx = (clr.innerRx || 0.165) * S;
    const innerRz = (clr.innerRz || 0.175) * S;
    const L = strictLayout({
        S,
        innerRx,
        innerRz,
        linerRx: innerRx + 0.005 * S,
        linerRz: innerRz + 0.005 * S,
        bandRx: innerRx + 0.017 * S,
        bandRz: innerRz + 0.017 * S,
        bandY: 0.022 * S,
        crownClearY: Math.max(0.115 * S, (clr.crownClearY || 0.115) * S),
        crestArchH: Math.max(0.155 * S, (clr.crownClearY || 0.115) * S + 0.042 * S),
        rBandTube: 0.0085 * S,
        rLinerTube: 0.0065 * S,
        rRimTube: 0.0042 * S,
        rRivet: 0.0062 * S,
        rGem: 0.024 * S,
        rRosette: 0.022 * S,
        wingBaseLen: 0.17 * S,
        crestFeatherLen: 0.135 * S
    });

    const matMetal = makeMat('mat_crest_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_crest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_crest_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matFeatherMain = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.52, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_crest_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_crest_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_crest_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            primaryColor: pal.metal,
            accentColor: pal.core,
            transparentBg: true
        });
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_crest_metal) matByName.mat_crest_metal.color.set(p.metal);
        if (matByName.mat_crest_trim) matByName.mat_crest_trim.color.set(p.trim);
        if (matByName.mat_crest_leather) matByName.mat_crest_leather.color.set(p.leather);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.primary);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.tip);
        if (matByName.mat_crest_ribbon) matByName.mat_crest_ribbon.color.set(p.ribbon);
        if (matByName.mat_crest_core) {
            matByName.mat_crest_core.color.set(p.core);
            setDayEmissive(matByName.mat_crest_core, p.core, 0.24);
            setNightEmissive(matByName.mat_crest_core, p.core, 1.45);
        }
    });

    const ringCount = 32;
    const bandPts = [];
    const linerPts = [];
    const topRimPts = [];
    const botRimPts = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const browLift = Math.pow(Math.max(0, cosA), 2.5) * 0.022 * S;
        const napeDrop = -Math.pow(Math.max(0, -cosA), 2.0) * 0.008 * S;
        const yRing = L.bandY + browLift + napeDrop;
        bandPts.push([sinA * L.bandRx, yRing, cosA * L.bandRz]);
        linerPts.push([sinA * L.linerRx, yRing, cosA * L.linerRz]);
        topRimPts.push([sinA * (L.bandRx + 0.005 * S), yRing + 0.018 * S, cosA * (L.bandRz + 0.005 * S)]);
        botRimPts.push([sinA * (L.bandRx + 0.004 * S), yRing - 0.018 * S, cosA * (L.bandRz + 0.004 * S)]);
    }

    const circletBand = markNamedPart(makeMesh(
        'circlet_band',
        makeTaperedTube(bandPts, L.rBandTube, 40, 8, { closed: true, profile: 'rect', aspect: 2.3, normalHint: [0, 1, 0] }),
        matMetal
    ));
    const circletLiner = makeMesh(
        'circlet_inner_liner',
        makeTaperedTube(linerPts, L.rLinerTube, 36, 8, { closed: true, profile: 'round', aspect: 2.5, normalHint: [0, 1, 0] }),
        matLeather
    );
    const circletRimTop = makeMesh(
        'circlet_rim_top',
        makeTaperedTube(topRimPts, L.rRimTube, 40, 6, { closed: true, profile: 'round', normalHint: [0, 1, 0] }),
        matTrim
    );
    const circletRimBot = makeMesh(
        'circlet_rim_bot',
        makeTaperedTube(botRimPts, L.rRimTube, 40, 6, { closed: true, profile: 'round', normalHint: [0, 1, 0] }),
        matTrim
    );
    animGroup.add(circletBand, circletLiner, circletRimTop, circletRimBot);

    const rivetAngles = [-140, -105, -55, 55, 105, 140];
    for (const [idx, deg] of rivetAngles.entries()) {
        const rad = (deg * Math.PI) / 180;
        const cosA = Math.cos(rad);
        const sinA = Math.sin(rad);
        const yRiv = L.bandY + Math.pow(Math.max(0, cosA), 2.5) * 0.022 * S - Math.pow(Math.max(0, -cosA), 2.0) * 0.008 * S;
        const riv = makeMesh(`circlet_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
        riv.position.set(sinA * (L.bandRx + 0.007 * S), yRiv, cosA * (L.bandRz + 0.007 * S));
        animGroup.add(riv);
    }

    const browY = L.bandY + 0.028 * S;
    const browZ = L.bandRz + 0.006 * S;
    const browPlate = markNamedPart(makeMesh(
        'brow_diadem_plate',
        makeRoundedBox(0.088 * S, 0.078 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.4, taper: 0.78 }),
        matMetal
    ));
    browPlate.position.set(0, browY + 0.012 * S, browZ);
    const browBezel = makeMesh(
        'brow_gem_bezel',
        makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
        ], 12),
        matTrim
    );
    browBezel.rotation.x = Math.PI * 0.5;
    browBezel.position.set(0, browY + 0.014 * S, browZ + 0.006 * S);
    animGroup.add(browPlate, browBezel);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browWingPts = [
            [sgn * 0.024 * S, browY + 0.006 * S, browZ + 0.004 * S],
            [sgn * 0.068 * S, browY + 0.024 * S, browZ - 0.014 * S],
            [sgn * 0.112 * S, browY + 0.032 * S, browZ - 0.044 * S]
        ];
        const browWing = makeMesh(
            `brow_filigree_wing_${side}`,
            makeTaperedTube(browWingPts, [0.0085 * S, 0.0065 * S, 0.0032 * S], 10, 6, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0] }),
            matMetal
        );
        animGroup.add(browWing);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, browY + 0.014 * S, browZ + 0.024 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('crest_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    coreGem.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreGem);

    const laurelCharm = makeMesh(
        'brow_laurel_charm_l',
        makeFeatherGeo(0.062 * S, 0.022 * S, 0.006 * S, { side: 'l', droop: 0.006 * S, style: 'avian_organic' }),
        matMetal
    );
    laurelCharm.position.set(0.056 * S, browY + 0.022 * S, browZ - 0.012 * S);
    laurelCharm.rotation.set(-0.55, 0.65, -0.35);
    const laurelBead = makeMesh('brow_laurel_bead_l', new THREE.SphereGeometry(0.009 * S, 8, 6), matCore, false);
    laurelBead.position.set(0.052 * S, browY + 0.020 * S, browZ - 0.006 * S);
    animGroup.add(laurelCharm, laurelBead);

    const spinePts = [
        [0, browY + 0.030 * S, L.bandRz * 0.96],
        [0, L.crestArchH * 0.92, L.bandRz * 0.45],
        [0, L.crestArchH, -0.02 * S],
        [0, L.crestArchH * 0.84, -L.bandRz * 0.62],
        [0, L.bandY + 0.004 * S, -L.bandRz * 0.98]
    ];
    const spineArch = markNamedPart(makeMesh(
        'crest_spine_arch',
        makeTaperedTube(spinePts, [0.013 * S, 0.017 * S, 0.018 * S, 0.015 * S, 0.012 * S], 24, 8, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] }),
        matMetal
    ));
    const cradlePts = [
        [0, browY + 0.044 * S, L.bandRz * 0.72],
        [0, L.crestArchH + 0.018 * S, 0.02 * S],
        [0, L.crestArchH * 0.94, -L.bandRz * 0.56]
    ];
    const crestCradle = makeMesh(
        'crest_feather_cradle',
        makeTaperedTube(cradlePts, [0.010 * S, 0.014 * S, 0.011 * S], 16, 8, { profile: 'rect', aspect: 1.7, normalHint: [0, 1, 0] }),
        matTrim
    );
    animGroup.add(spineArch, crestCradle);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const crossPts = [
            [sgn * L.bandRx * 0.96, L.bandY + 0.012 * S, -0.01 * S],
            [sgn * L.bandRx * 0.66, L.crestArchH * 0.84, -0.01 * S],
            [0, L.crestArchH - 0.004 * S, -0.01 * S]
        ];
        const crossStrap = makeMesh(
            `crown_arch_strap_${side}`,
            makeTaperedTube(crossPts, [0.007 * S, 0.008 * S, 0.008 * S], 14, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1] }),
            matMetal
        );
        animGroup.add(crossStrap);
    }

    const combCount = featherPairs + 2;
    for (let i = 0; i < combCount; i++) {
        const t = combCount > 1 ? i / (combCount - 1) : 0.5;
        const zPos = (L.bandRz * 0.62) * (1 - t) + (-L.bandRz * 0.52) * t;
        const archLift = Math.sin(t * Math.PI) * 0.026 * S;
        const yPos = L.crestArchH - 0.012 * S + archLift;
        const fLen = L.crestFeatherLen * (0.86 + 0.28 * Math.sin(t * Math.PI));
        const fMat = i % 2 === 0 ? matFeatherMain : matFeatherTip;
        const fMesh = makeMesh(
            `crest_comb_feather_${i + 1}`,
            makeFeatherGeo(fLen, 0.036 * S, 0.008 * S, { droop: 0.014 * S, style: 'plume_phoenix' }),
            fMat
        );
        fMesh.position.set((i % 2 === 0 ? 1 : -1) * 0.0045 * S, yPos, zPos);
        const pitchX = -Math.PI * (0.56 + t * 0.24 + foldAmount * 0.08);
        fMesh.rotation.set(pitchX, 0, (i % 2 === 0 ? 1 : -1) * 0.06);
        animGroup.add(fMesh);
    }

    const plumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, L.crestArchH - 0.004 * S, -L.bandRz * 0.42], {
        role: 'crest_plume', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] }
    }));
    const plumeOffset = makeOffsetGroup(plumePivot, 'crest_plume_offset', { rot: [foldAmount * 0.24, 0, 0] });
    const plumePts = [
        [0, 0, 0.015 * S],
        [0, 0.048 * S, -0.075 * S],
        [0, 0.018 * S, -0.185 * S],
        [0, -0.068 * S, -0.265 * S],
        [0, -0.175 * S, -0.295 * S]
    ];
    makeSkinnedTube('crest_plume_tail', plumePts, [0.020 * S, 0.028 * S, 0.024 * S, 0.016 * S, 0.006 * S], matFeatherMain, {
        boneCount: 3, bonePrefix: 'plume', parent: plumeOffset, pinRoot: true,
        profile: 'ribbon', aspect: 1.65, normalHint: [0, 1, 0], tubularSeg: 18, radialSeg: 8
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`crest_wing_${side}_pivot`, animGroup, [sgn * (L.bandRx + 0.004 * S), L.bandY + 0.012 * S, 0.018 * S], {
            role: 'crest_wing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-45, 20], z: [-18, 30] } : { y: [-20, 45], z: [-30, 18] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `crest_wing_${side}_offset`, {
            rot: [0, -sgn * foldAmount * 0.55, -sgn * foldAmount * 0.16]
        });

        const rosette = makeMesh(
            `wing_rosette_${side}`,
            makeLatheProfile([
                [0, 0], [L.rRosette, 0], [L.rRosette * 1.08, 0.008 * S], [L.rRosette * 0.72, 0.016 * S], [0, 0.016 * S]
            ], 12),
            matMetal
        );
        rosette.rotation.z = -sgn * Math.PI * 0.5;
        rosette.position.set(-sgn * 0.004 * S, 0, 0);
        const claspBar = makeMesh(
            `wing_clasp_bar_${side}`,
            makeRoundedBox(0.018 * S, 0.052 * S, 0.044 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        claspBar.position.set(sgn * 0.010 * S, 0.010 * S, -0.010 * S);
        wingOffset.add(rosette, claspBar);

        for (let i = 0; i < featherPairs; i++) {
            const t = featherPairs > 1 ? i / (featherPairs - 1) : 0.5;
            const fLen = L.wingBaseLen * (1.12 - 0.30 * t);
            const fMesh = makeMesh(
                `wing_primary_${side}_${i + 1}`,
                makeFeatherGeo(fLen, 0.038 * S, 0.007 * S, { side, droop: 0.016 * S, curveX: sgn * 0.018 * S, style: 'avian_organic' }),
                i === 0 ? matFeatherTip : matFeatherMain
            );
            fMesh.position.set(sgn * (0.010 * S + i * 0.0045 * S), 0.012 * S - i * 0.007 * S, -0.006 * S - i * 0.006 * S);
            fMesh.rotation.set(-0.56 + t * 0.42, sgn * (Math.PI - 0.52 - t * 0.18), -sgn * (0.28 + t * 0.14));
            wingOffset.add(fMesh);
        }

        const covertCount = Math.max(2, featherPairs - 1);
        for (let j = 0; j < covertCount; j++) {
            const t = covertCount > 1 ? j / (covertCount - 1) : 0.5;
            const cLen = L.wingBaseLen * (0.62 - 0.14 * t);
            const cMesh = makeMesh(
                `wing_covert_${side}_${j + 1}`,
                makeFeatherGeo(cLen, 0.028 * S, 0.006 * S, { side, droop: 0.010 * S, style: 'avian_organic' }),
                matMetal
            );
            cMesh.position.set(sgn * (0.018 * S + j * 0.004 * S), 0.010 * S - j * 0.006 * S, 0.002 * S - j * 0.005 * S);
            cMesh.rotation.set(-0.48 + t * 0.36, sgn * (Math.PI - 0.46 - t * 0.16), -sgn * (0.24 + t * 0.12));
            wingOffset.add(cMesh);
        }

        addCollider({
            name: `col_crest_wing_${side}`,
            type: 'box',
            parentNode: wingPivot,
            center: [sgn * 0.045 * S, 0.055 * S, -0.075 * S],
            rot: [0.35, -sgn * 0.35, 0],
            halfExtents: [0.04 * S, 0.08 * S, 0.11 * S],
            layer: 'equipment'
        });
    }

    const napeY = L.bandY - 0.004 * S;
    const napeZ = -L.bandRz - 0.006 * S;
    const napeMedallion = markNamedPart(makeMesh(
        'nape_emblem_medallion',
        makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matMetal
    ));
    napeMedallion.position.set(0, napeY, napeZ);
    animGroup.add(napeMedallion);

    mountSurfaceDecal('nape_emblem_decal', napeMedallion, matEmblem, [0.054 * S, 0.054 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    if (hasRibbon) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lenMul = side === 'l' ? 1.0 : 0.78;
            const ribPivot = markNamedPart(mountPivotAtLocal(`ribbon_${side}_pivot`, animGroup, [sgn * 0.022 * S, napeY - 0.016 * S, napeZ - 0.004 * S], {
                role: 'ribbon_streamer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 45], z: [-25, 25] }
            }));
            const ribPts = [
                [0, 0.008 * S, 0.004 * S],
                [sgn * 0.016 * S, -0.08 * S * lenMul, -0.028 * S],
                [sgn * 0.036 * S, -0.18 * S * lenMul, -0.052 * S],
                [sgn * 0.022 * S, -0.28 * S * lenMul, -0.068 * S]
            ];
            const ribRig = makeSkinnedTube(`crest_ribbon_${side}`, ribPts, [0.012 * S, 0.016 * S, 0.019 * S, 0.014 * S], matRibbon, {
                boneCount: 3, bonePrefix: `ribbon_${side}`, parent: ribPivot, pinRoot: true,
                profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 6
            });
            const finial = makeMesh(`ribbon_finial_${side}`, makeRoundedBox(0.026 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.3), matMetal);
            finial.position.set(ribRig.tipLocalPos[0], ribRig.tipLocalPos[1], ribRig.tipLocalPos[2]);
            ribRig.tipBone.add(finial);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('crest_fx', corePivot, [0, 0, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_feathered_crest_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crestArchH * 0.55, -0.02 * S],
        halfExtents: [L.bandRx + 0.03 * S, L.crestArchH * 0.72, L.bandRz + 0.08 * S],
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