// Asset: hooded_mantle | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Pivot: attach-point

export const meta = {
    id: 'hooded_mantle',
    name: 'Hooded Mantle',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.56,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_back', 'flowing_cape', 'foldable_hood'],
    sceneTags: ['cape', 'mantle', 'hood', 'cloak', 'wearable', 'fantasy', 'ranger', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_moss',
            options: ['ranger_moss', 'crimson_warden', 'twilight_arcanist']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        capeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Moss Hero',
            values: { colorway: 'ranger_moss', pauldronsTier: 1, capeLength: 1.0, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Hood Down',
            values: { colorway: 'ranger_moss', pauldronsTier: 1, capeLength: 0.75, foldAmount: 0.75, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Warden Mantle',
            values: { colorway: 'crimson_warden', pauldronsTier: 3, capeLength: 1.25, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Arcanist Night',
            values: { colorway: 'twilight_arcanist', pauldronsTier: 2, capeLength: 1.1, foldAmount: 0.25, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Traveler Half-Cowl',
            values: { colorway: 'twilight_arcanist', pauldronsTier: 2, capeLength: 0.85, foldAmount: 0.5, hasRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_vinyl_ranger', 'ranger_quiver', 'elven_hooded_lantern', 'warden_pauldron_guard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        makeHoodShell, makeFaceted, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_moss', 'crimson_warden', 'twilight_arcanist'], 'ranger_moss');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const capeLength = clamp(options.capeLength, 0.75, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, capeLength, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        ranger_moss: {
            cloth: '#3B6E4C',
            lining: '#274734',
            leather: '#5A3A22',
            metal: '#D4A24C',
            gem: '#FF9E2C',
            motifBg: '#2A4E36'
        },
        crimson_warden: {
            cloth: '#A83242',
            lining: '#5C1C26',
            leather: '#4B2E1E',
            metal: '#D9AE59',
            gem: '#FF3B6B',
            motifBg: '#6E1E2A'
        },
        twilight_arcanist: {
            cloth: '#354878',
            lining: '#212C4A',
            leather: '#3E3347',
            metal: '#B8C4D0',
            gem: '#00E5FF',
            motifBg: '#233157'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_moss;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        headH: 0.42,
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfW = Math.max(0.22, clr.collarHalfW || 0.24) * S;
    const shoulderArchLiftY = Math.max(0.035, clr.shoulderArchLiftY || 0.045) * S;
    const backClearZ = Math.max(0.055, clr.backClearZ || 0.062) * S;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        collarHalfW,
        shoulderArchLiftY,
        backClearZ,
        collarY: 0.06 * S + shoulderArchLiftY * 0.5,
        yokeSpanW: collarHalfW * 2.22,
        yokeDropH: 0.23 * S + (pauldronsTier - 1) * 0.025 * S,
        capeTopW: collarHalfW * 1.92,
        capeH: 0.88 * S * capeLength,
        hoodFoldRad: foldAmount * 0.92,
        claspZ: -0.11 * S - (pauldronsTier - 1) * 0.015 * S,
        rRivet: 0.010 * S,
        rBead: 0.014 * S,
        rGem: 0.028 * S
    });

    const matCloth = makeMat('mat_mantle_cloth', 'primary_surface', {
        color: pal.cloth,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide,
        weathering: roleProfile.weatheringPreset
    });
    const matLining = makeMat('mat_mantle_lining', 'cloth_accent', {
        color: pal.lining,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_mantle_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.70,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_mantle_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_mantle_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_mantle_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg,
            primaryColor: pal.metal,
            accentColor: pal.gem,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.28,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.05,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_moss;
        if (matByName.mat_mantle_cloth) matByName.mat_mantle_cloth.color.set(p.cloth);
        if (matByName.mat_mantle_lining) matByName.mat_mantle_lining.color.set(p.lining);
        if (matByName.mat_mantle_leather) matByName.mat_mantle_leather.color.set(p.leather);
        if (matByName.mat_mantle_brass) matByName.mat_mantle_brass.color.set(p.metal);
        if (matByName.mat_mantle_gem) {
            matByName.mat_mantle_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_mantle_gem, p.gem, 0.25);
            setNightEmissive(matByName.mat_mantle_gem, p.gem, 1.45);
        }
        if (matByName.mat_mantle_crest) {
            setDayEmissive(matByName.mat_mantle_crest, p.gem, 0.05);
            setNightEmissive(matByName.mat_mantle_crest, p.gem, 0.85);
        }
    });

    // 1. Rigid Mounting Pad at z = 0 (-Z mounting face) & Collar Clasp Pivot
    const mountPad = markNamedPart(makeMesh(
        'mantle_mount_pad',
        makeRoundedBox(0.18 * S, 0.14 * S, 0.032 * S, 0.010 * S, 2, 2.4),
        matLeather
    ));
    mountPad.position.set(0, L.collarY - 0.04 * S, 0.016 * S);
    animGroup.add(mountPad);

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ * 0.55], {
        role: 'collar_clasp',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-5, 10] }
    }));

    // 2. Sculpted Shoulder Mantle Yoke & Turned Collar Roll
    const yokeMain = markNamedPart(makeMesh(
        'mantle_shoulder_yoke',
        makeCurvedPatch(L.yokeSpanW, L.yokeDropH, 0.024 * S, 0.14 * S, 0.035 * S, { segX: 16, segY: 8, oval: 0.55 }),
        matCloth
    ));
    yokeMain.position.set(0, -L.yokeDropH * 0.36 + L.shoulderArchLiftY * 0.25, L.backClearZ * 0.52);
    yokeMain.rotation.x = -0.14;
    collarClaspPivot.add(yokeMain);

    const yokeUnderLayer = makeMesh(
        'mantle_yoke_lining',
        makeCurvedPatch(L.yokeSpanW * 0.94, L.yokeDropH * 0.88, 0.016 * S, 0.13 * S, 0.030 * S, { segX: 14, segY: 6, oval: 0.55 }),
        matLining
    );
    yokeUnderLayer.position.set(0, -L.yokeDropH * 0.40 + L.shoulderArchLiftY * 0.22, L.backClearZ * 0.32);
    yokeUnderLayer.rotation.x = -0.14;
    collarClaspPivot.add(yokeUnderLayer);

    const collarArcPts = [];
    const collarArcSegs = 12;
    for (let i = 0; i <= collarArcSegs; i++) {
        const u = i / collarArcSegs;
        const ang = -Math.PI * 0.72 + u * Math.PI * 1.44;
        const cx = Math.sin(ang) * L.collarHalfW * 0.86;
        const cz = Math.cos(ang) * (L.backClearZ * 0.92 + 0.06 * S) - 0.02 * S;
        const cy = L.shoulderArchLiftY * 0.45 + Math.cos(ang) * 0.025 * S;
        collarArcPts.push([cx, cy, cz]);
    }
    const collarRoll = markNamedPart(makeMesh(
        'mantle_collar_roll',
        makeTaperedTube(collarArcPts, [0.026 * S, 0.038 * S, 0.042 * S, 0.038 * S, 0.026 * S], 20, 10, { profile: 'round' }),
        matLeather
    ));
    collarClaspPivot.add(collarRoll);

    const yokeTrimPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = -1 + (2 * i) / 10;
        const tx = t * L.yokeSpanW * 0.46;
        const tz = L.backClearZ * 0.66 - t * t * 0.13 * S;
        const ty = -L.yokeDropH * 0.82 + t * t * 0.075 * S;
        yokeTrimPts.push([tx, ty, tz]);
    }
    const yokeHemTrim = makeMesh(
        'mantle_yoke_trim',
        makeTaperedTube(yokeTrimPts, 0.015 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }),
        matLeather
    );
    collarClaspPivot.add(yokeHemTrim);

    // Shoulder reinforcement flaps (anatomical Left = -X, Right = +X)
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const flap = markNamedPart(makeMesh(
            `mantle_shoulder_flap_${side}`,
            makeRoundedBox(0.14 * S + (pauldronsTier - 1) * 0.02 * S, 0.095 * S, 0.022 * S, 0.012 * S, 2, 2.5),
            matLeather
        ));
        flap.position.set(sgn * L.collarHalfW * 0.86, -0.02 * S + L.shoulderArchLiftY * 0.25, -0.01 * S);
        flap.rotation.set(0.08, sgn * 0.58, -sgn * 0.34);
        collarClaspPivot.add(flap);

        const strap = makeMesh(
            `mantle_shoulder_strap_${side}`,
            makeRoundedBox(0.036 * S, 0.11 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        strap.position.set(sgn * L.collarHalfW * 0.72, 0.015 * S + L.shoulderArchLiftY * 0.25, 0.018 * S);
        strap.rotation.set(-0.18, sgn * 0.38, -sgn * 0.24);
        collarClaspPivot.add(strap);

        const rivet = makeMesh(
            `mantle_shoulder_rivet_${side}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0.002 * S], [L.rRivet * 0.7, 0.010 * S], [0, 0.012 * S]], 8),
            matBrass
        );
        rivet.position.set(sgn * L.collarHalfW * 0.88, -0.01 * S + L.shoulderArchLiftY * 0.28, 0.004 * S);
        rivet.rotation.set(Math.PI * 0.5, 0, -sgn * 0.52);
        collarClaspPivot.add(rivet);
    }

    // Back-3/4 Heraldic Medallion Boss + 512px Canvas Crest Decal
    const backMedallion = markNamedPart(makeMesh(
        'mantle_back_medallion',
        makeLatheProfile([
            [0, -0.014 * S],
            [0.072 * S, -0.014 * S],
            [0.078 * S, 0.0],
            [0.068 * S, 0.016 * S],
            [0, 0.018 * S]
        ], 18),
        matBrass
    ));
    backMedallion.rotation.x = Math.PI * 0.5;
    backMedallion.position.set(0, -0.065 * S, L.backClearZ * 0.82);
    collarClaspPivot.add(backMedallion);

    mountSurfaceDecal('mantle_heraldry_decal', backMedallion, matCrestDecal, [0.118 * S, 0.118 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: collarClaspPivot
    });

    // Front Clasp Brooches, Chain & Central Runic Gem (facing -Z toward chest)
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const brooch = makeMesh(
            `mantle_clasp_brooch_${side}`,
            makeLatheProfile([
                [0, -0.010 * S],
                [0.030 * S, -0.008 * S],
                [0.034 * S, 0.004 * S],
                [0.024 * S, 0.014 * S],
                [0, 0.016 * S]
            ], 12),
            matBrass
        );
        brooch.rotation.x = -Math.PI * 0.5;
        brooch.position.set(sgn * L.collarHalfW * 0.44, -0.01 * S + L.shoulderArchLiftY * 0.18, L.claspZ);
        collarClaspPivot.add(brooch);
    }

    const claspChainPts = [
        [-L.collarHalfW * 0.44, -0.01 * S + L.shoulderArchLiftY * 0.18, L.claspZ - 0.005 * S],
        [-L.collarHalfW * 0.22, -0.035 * S + L.shoulderArchLiftY * 0.14, L.claspZ - 0.022 * S],
        [0, -0.044 * S + L.shoulderArchLiftY * 0.12, L.claspZ - 0.028 * S],
        [L.collarHalfW * 0.22, -0.035 * S + L.shoulderArchLiftY * 0.14, L.claspZ - 0.022 * S],
        [L.collarHalfW * 0.44, -0.01 * S + L.shoulderArchLiftY * 0.18, L.claspZ - 0.005 * S]
    ];
    const claspChain = markNamedPart(makeMesh(
        'mantle_clasp_chain',
        makeTaperedTube(claspChainPts, 0.009 * S, 16, 8, { profile: 'round' }),
        matBrass
    ));
    collarClaspPivot.add(claspChain);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [0, -0.044 * S + L.shoulderArchLiftY * 0.12, L.claspZ - 0.034 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const claspGemBezel = makeMesh('mantle_clasp_bezel', makeRoundedBox(0.056 * S, 0.064 * S, 0.022 * S, 0.010 * S, 2, 2.5), matBrass);
    const claspGem = makeMesh('mantle_clasp_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
    claspGem.position.set(0, 0, -0.008 * S);
    claspGem.scale.set(0.85, 1.15, 0.62);
    corePivot.add(claspGemBezel, claspGem);

    // 3. Articulated Double-Walled Hood (`hood_pivot` -> `hood_offset`)
    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', collarClaspPivot, [0, L.shoulderArchLiftY * 0.55 + 0.02 * S, 0.035 * S], {
        role: 'hood_hinge',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-5, 65], y: [-15, 15] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [L.hoodFoldRad, Math.PI, 0], pos: [0, 0, 0] });

    const hoodGeo = makeHoodShell(L.headH, {
        style: 'ranger_pointed',
        expand: 1.18,
        crownExpand: 1.24,
        sideExpand: 1.20,
        backExpand: 1.28,
        wallThick: 0.020 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 38,
        faceBotElevDeg: -34,
        browPeak: 0.044 * S,
        browOverhang: 0.038 * S,
        tailLength: 0.16 * S,
        tailDroop: 0.065 * S,
        tailPinch: 0.64,
        neckDrapeDrop: 0.085 * S,
        shoulderFlare: 0.060 * S,
        foldAmp: 0.011 * S,
        foldFreq: 3
    });
    const hoodShellMesh = markNamedPart(makeMesh('mantle_hood_shell', hoodGeo, matCloth));
    hoodShellMesh.position.set(0, L.headH * 0.44, 0.055 * S);
    hoodOffset.add(hoodShellMesh);

    const browTrimPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const ang = -Math.PI * 0.44 + u * Math.PI * 0.88;
        const bx = Math.sin(ang) * L.headH * 0.50;
        const by = L.headH * 0.44 + Math.cos(ang) * L.headH * 0.49 + Math.cos(ang * 2) * 0.012 * S;
        const bz = 0.055 * S + L.headH * 0.46 + (1 - Math.abs(Math.sin(ang))) * 0.036 * S;
        browTrimPts.push([bx, by, bz]);
    }
    const hoodBrowTrim = makeMesh(
        'mantle_hood_brow_trim',
        makeTaperedTube(browTrimPts, 0.012 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }),
        matLeather
    );
    hoodOffset.add(hoodBrowTrim);

    const hoodSeamPts = [
        [0, L.headH * 0.92, 0.055 * S + L.headH * 0.34],
        [0, L.headH * 1.00, 0.055 * S + 0.01 * S],
        [0, L.headH * 0.88, 0.055 * S - L.headH * 0.44],
        [0, L.headH * 0.68, 0.055 * S - L.headH * 0.72]
    ];
    const hoodCrownSeam = makeMesh(
        'mantle_hood_crown_seam',
        makeTaperedTube(hoodSeamPts, [0.008 * S, 0.011 * S, 0.010 * S, 0.007 * S], 14, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matBrass
    );
    hoodOffset.add(hoodCrownSeam);

    const hoodTipBead = makeMesh(
        'mantle_hood_tip_bead',
        makeLatheProfile([[0, -0.024 * S], [L.rBead * 0.6, -0.016 * S], [L.rBead, 0], [L.rBead * 0.5, 0.018 * S], [0, 0.024 * S]], 10),
        matBrass
    );
    hoodTipBead.position.set(0, L.headH * 0.65, 0.055 * S - L.headH * 0.75);
    hoodTipBead.rotation.x = 0.55;
    hoodOffset.add(hoodTipBead);

    // 4. Skinned Flowing Mantle Cape (`cape_pivot` -> `cape_1..3_bone` + `cape_hem_l/r_bone`)
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -0.02 * S, L.backClearZ * 0.68], {
        role: 'cape_root',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeH, 0.018 * S, {
        segX: 12,
        segY: 16,
        topWidthRatio: 1.0,
        bottomWidthRatio: 1.46,
        curveZ: 0.075 * S + foldAmount * 0.035 * S,
        slopeZ: 0.055 * S,
        wrapCurvX: 0.90 / S,
        pleatAmp: 0.016 * S,
        pleatCount: 5,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('mantle_cape_sheet', capeGeo, matCloth, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capePivot
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Bifurcated hem corner bones (`cape_hem_l_bone` on -X, `cape_hem_r_bone` on +X)
    const midCapeBone = capeRig.bones[1] || capeRig.bones[0];
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hemBone = makeBonePivot(`cape_hem_${side}_bone`, midCapeBone, [
            sgn * L.capeTopW * 0.56,
            -L.capeH * 0.44,
            0.038 * S
        ], {
            role: 'cloth_hem',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 45], z: [-25, 25] }
        });
        const hemWeight = makeMesh(
            `mantle_hem_weight_${side}`,
            makeRoundedBox(0.038 * S, 0.052 * S, 0.018 * S, 0.008 * S, 2, 2.5),
            matBrass
        );
        hemWeight.position.set(0, -0.020 * S, 0);
        hemWeight.rotation.z = sgn * 0.14;
        hemBone.add(hemWeight);
    }

    // 5. Optional Asymmetric Accents (`hasRibbon`: Left Skinned Ribbon + Right Leather Scroll Case)
    if (hasRibbon) {
        const ribbonLPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [
            -L.collarHalfW * 0.74,
            -0.015 * S,
            L.backClearZ * 0.72
        ], {
            role: 'cloth_ribbon',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-10, 65], z: [-35, 25] }
        }));

        const ribbonPts = [
            [0, 0, 0],
            [-0.035 * S, -0.16 * S, 0.055 * S],
            [-0.068 * S, -0.34 * S, 0.095 * S],
            [-0.085 * S, -0.52 * S, 0.115 * S]
        ];
        const ribbonRig = makeSkinnedTube('mantle_ribbon_l', ribbonPts, [0.032 * S, 0.038 * S, 0.042 * S, 0.024 * S], matLining, {
            boneCount: 3,
            bonePrefix: 'ribbon_l',
            pinRoot: true,
            parent: ribbonLPivot,
            profile: 'ribbon',
            aspect: 0.24,
            normalHint: [0, 0, 1]
        });
        ribbonRig.mesh.receiveShadow = false;
        for (let i = 0; i < ribbonRig.bones.length; i++) {
            registerJoint(ribbonRig.bones[i], {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-10, 60], z: [-30, 30] }
            });
        }

        const ribbonAglet = makeMesh(
            'mantle_ribbon_aglet_l',
            makeLatheProfile([[0, -0.028 * S], [0.014 * S, -0.010 * S], [0.012 * S, 0.016 * S], [0, 0.020 * S]], 8),
            matBrass
        );
        ribbonAglet.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(ribbonAglet);

        // Asymmetric Right Shoulder Scroll Case (+X = anatomical Right)
        const scrollCase = markNamedPart(makeMesh(
            'mantle_scroll_case_r',
            makeLatheProfile([
                [0, -0.075 * S],
                [0.028 * S, -0.072 * S],
                [0.032 * S, -0.055 * S],
                [0.028 * S, 0.055 * S],
                [0.034 * S, 0.068 * S],
                [0, 0.076 * S]
            ], 12),
            matLeather
        ));
        scrollCase.position.set(L.collarHalfW * 0.78, -0.095 * S, L.backClearZ * 0.85);
        scrollCase.rotation.set(0.22 + (rand() - 0.5) * 0.06, -0.18, 0.72);
        collarClaspPivot.add(scrollCase);

        const scrollBand = makeMesh(
            'mantle_scroll_band_r',
            makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        scrollBand.position.set(L.collarHalfW * 0.78, -0.095 * S, L.backClearZ * 0.85);
        scrollBand.rotation.copy(scrollCase.rotation);
        collarClaspPivot.add(scrollBand);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'cape_gear',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('cloak_charm_l', collarClaspPivot, [-L.collarHalfW * 0.74, -0.015 * S, L.backClearZ * 0.76], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_mantle_collar',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, -0.04 * S, L.backClearZ * 0.45],
        halfExtents: [L.yokeSpanW * 0.48, L.yokeDropH * 0.52, 0.14 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mantle_hood',
        type: 'sphere',
        parentNode: hoodPivot,
        center: [0, L.headH * 0.44, -0.02 * S],
        radius: L.headH * 0.56,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mantle_cape',
        type: 'box',
        parentNode: midCapeBone,
        center: [0, -L.capeH * 0.12, 0.03 * S],
        halfExtents: [L.capeTopW * 0.62, L.capeH * 0.42, 0.08 * S],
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