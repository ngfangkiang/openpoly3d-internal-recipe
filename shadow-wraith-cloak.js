// Asset: shadow_wraith_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (collar_clasp_pivot -> cape_pivot -> cape_1..3_bone + cape_hem_l/r_bone + core_pivot)
// Host-envelope-aware back-mount cloak (-X = anatomical Left, +X = anatomical Right, +Z = outward drape)

export const meta = {
    id: 'shadow_wraith_cloak',
    name: 'Shadow Wraith Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'flowing_cape'],
    sceneTags: ['cloak', 'cape', 'wraith', 'shadow', 'fantasy', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_wraith',
            options: ['abyssal_wraith', 'crimson_phantom', 'frost_specter']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Wraith Drape',
            values: {
                colorway: 'abyssal_wraith',
                pauldronsTier: 2,
                spanRatio: 1.0,
                foldAmount: 0.0,
                hasRibbon: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Shrouded Stealth Wrap',
            values: {
                colorway: 'abyssal_wraith',
                pauldronsTier: 1,
                spanRatio: 0.85,
                foldAmount: 0.8,
                hasRibbon: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Crimson Sovereign',
            values: {
                colorway: 'crimson_phantom',
                pauldronsTier: 3,
                spanRatio: 1.25,
                foldAmount: 0.0,
                hasRibbon: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Frost Specter',
            values: {
                colorway: 'frost_specter',
                pauldronsTier: 2,
                spanRatio: 1.15,
                foldAmount: 0.2,
                hasRibbon: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Tucked Phantom Mantle',
            values: {
                colorway: 'crimson_phantom',
                pauldronsTier: 1,
                spanRatio: 1.15,
                foldAmount: 0.4,
                hasRibbon: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['shadow_wraith_hood', 'phantom_scythe', 'soul_lantern_prop', 'cursed_signet_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_wraith', 'crimson_phantom', 'frost_specter'], 'abyssal_wraith');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        abyssal_wraith: {
            cloth: '#201C32',
            lining: '#3B2B58',
            leather: '#2E2638',
            metal: '#4E5664',
            silver: '#B8C4D0',
            core: '#00E5FF'
        },
        crimson_phantom: {
            cloth: '#2B1822',
            lining: '#742236',
            leather: '#3E2228',
            metal: '#3A414A',
            silver: '#D4A24C',
            core: '#FF3B6B'
        },
        frost_specter: {
            cloth: '#1B2B3C',
            lining: '#2F6FD6',
            leather: '#28384A',
            metal: '#5E6C7C',
            silver: '#D8E6F2',
            core: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_wraith;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.21, clr.collarHalfW || 0.22) * S,
        shoulderArchLiftY: Math.max(0.032, clr.shoulderArchLiftY || 0.042) * S,
        backClearZ: Math.max(0.048, clr.backClearZ || 0.056) * S,
        capeW: (0.44 + (pauldronsTier - 1) * 0.04) * S * (0.94 + 0.06 * spanRatio),
        capeLen: 0.94 * S * spanRatio,
        capeThick: 0.011 * S,
        capeCurveZ: (0.068 - foldAmount * 0.024) * S,
        capeSlopeZ: (0.058 - foldAmount * 0.022) * S,
        capeBottomRatio: 1.56 - foldAmount * 0.34,
        capeWrapCurvX: (0.36 + foldAmount * 0.42) / S,
        collarH: 0.165 * S,
        rPlaque: 0.062 * S,
        rGem: 0.034 * S,
        rRivet: 0.011 * S
    });

    const matCloth = makeMat('mat_wraith_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_wraith_lining', 'cloth_accent', {
        color: pal.lining,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_wraith_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.05,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_wraith_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSilver = makeMat('mat_wraith_silver', 'primary_surface', {
        color: pal.silver,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wraith_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.3,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_wraith_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181424';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.silver;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, Math.PI * 0.15, Math.PI * 1.85);
        ctx.stroke();

        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx + w * 0.14, cy);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.lineTo(cx - w * 0.14, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#181424';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        transparent: true,
        roughness: 0.32,
        metalness: 0.18,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.2,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_wraith;
        if (matByName.mat_wraith_cloth) matByName.mat_wraith_cloth.color.set(p.cloth);
        if (matByName.mat_wraith_lining) matByName.mat_wraith_lining.color.set(p.lining);
        if (matByName.mat_wraith_leather) matByName.mat_wraith_leather.color.set(p.leather);
        if (matByName.mat_wraith_metal) matByName.mat_wraith_metal.color.set(p.metal);
        if (matByName.mat_wraith_silver) matByName.mat_wraith_silver.color.set(p.silver);
        if (matByName.mat_wraith_core) {
            matByName.mat_wraith_core.color.set(p.core);
            setDayEmissive(matByName.mat_wraith_core, p.core, 0.3);
            setNightEmissive(matByName.mat_wraith_core, p.core, 1.5);
        }
        if (matByName.mat_wraith_sigil_decal) {
            setDayEmissive(matByName.mat_wraith_sigil_decal, p.core, 0.2);
            setNightEmissive(matByName.mat_wraith_sigil_decal, p.core, 1.15);
        }
    });

    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.shoulderArchLiftY, L.backClearZ], {
        role: 'cape_collar',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = makeMesh(
        'cloak_mount_pad',
        makeRoundedBox(0.18 * S, 0.11 * S, L.backClearZ + 0.02 * S, 0.015 * S, 2, 2.4),
        matLeather
    );
    mountPad.position.set(0, -0.022 * S, -L.backClearZ * 0.48);
    collarClaspPivot.add(mountPad);

    const archPts = [
        [-L.collarHalfW * 0.96, -0.032 * S, -0.055 * S],
        [-L.collarHalfW * 0.72, 0.028 * S, -0.010 * S],
        [-L.collarHalfW * 0.35, 0.044 * S, 0.020 * S],
        [0, 0.046 * S, 0.028 * S],
        [L.collarHalfW * 0.35, 0.044 * S, 0.020 * S],
        [L.collarHalfW * 0.72, 0.028 * S, -0.010 * S],
        [L.collarHalfW * 0.96, -0.032 * S, -0.055 * S]
    ];
    const collarArch = markNamedPart(makeMesh(
        'collar_arch_bar',
        makeTaperedTube(archPts, [0.018 * S, 0.024 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.018 * S], 22, 10, { profile: 'd_trim' }),
        matLeather
    ));
    collarClaspPivot.add(collarArch);

    const collarBackGeo = makeCurvedPatch(0.24 * S, L.collarH, 0.016 * S, 0.045 * S, -0.032 * S, { segX: 10, segY: 8, oval: 0.18 });
    const collarBackCrest = markNamedPart(makeMesh('collar_back_crest', collarBackGeo, matLining));
    collarBackCrest.position.set(0, L.collarH * 0.44 + 0.02 * S, 0.042 * S);
    collarBackCrest.rotation.x = 0.24;
    collarClaspPivot.add(collarBackCrest);

    const centerRib = makeMesh(
        'collar_rib_c',
        makeTaperedTube([
            [0, 0.025 * S, 0.036 * S],
            [0, L.collarH * 0.55 + 0.02 * S, 0.060 * S],
            [0, L.collarH * 1.04 + 0.02 * S, 0.095 * S]
        ], [0.014 * S, 0.011 * S, 0.005 * S], 10, 8),
        matSilver
    );
    collarClaspPivot.add(centerRib);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;

        const wingGeo = makeCurvedPatch(0.145 * S, L.collarH * 0.92, 0.014 * S, 0.028 * S, -0.022 * S, { segX: 8, segY: 6, oval: 0.24 });
        const collarWing = makeMesh(`collar_wing_${side}`, wingGeo, matCloth);
        collarWing.position.set(sgn * 0.135 * S, L.collarH * 0.42 + 0.018 * S, 0.018 * S);
        collarWing.rotation.set(0.18, sgn * 0.58, -sgn * 0.24);
        collarClaspPivot.add(collarWing);

        const sideRib = makeMesh(
            `collar_rib_${side}`,
            makeTaperedTube([
                [sgn * 0.105 * S, 0.022 * S, 0.022 * S],
                [sgn * 0.165 * S, L.collarH * 0.52 + 0.018 * S, 0.028 * S],
                [sgn * 0.215 * S, L.collarH * 0.98 + 0.015 * S, 0.044 * S]
            ], [0.012 * S, 0.009 * S, 0.004 * S], 10, 8),
            matMetal
        );
        collarClaspPivot.add(sideRib);

        const mantleGeo = makeCurvedPatch(L.collarHalfW * 0.96, 0.15 * S, 0.016 * S, 0.036 * S, 0.024 * S, { segX: 10, segY: 8, oval: 0.22 });
        const mantlePlate = markNamedPart(makeMesh(`mantle_plate_${side}`, mantleGeo, matLeather));
        mantlePlate.position.set(sgn * L.collarHalfW * 0.62, -0.004 * S, 0.016 * S);
        mantlePlate.rotation.set(0.42, sgn * 0.32, -sgn * 0.28);
        collarClaspPivot.add(mantlePlate);

        const mantleTrim = makeMesh(
            `mantle_trim_${side}`,
            makeTaperedTube([
                [sgn * 0.065 * S, 0.018 * S, 0.036 * S],
                [sgn * L.collarHalfW * 0.62, 0.012 * S, 0.026 * S],
                [sgn * L.collarHalfW * 1.04, -0.056 * S, -0.032 * S]
            ], [0.013 * S, 0.015 * S, 0.008 * S], 12, 8),
            matMetal
        );
        collarClaspPivot.add(mantleTrim);

        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const rivet = makeMesh(
                `mantle_rivet_${side}${rIdx + 1}`,
                makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 1.4, L.rRivet * 0.45, 2, 2.3),
                matSilver
            );
            rivet.position.set(
                sgn * (L.collarHalfW * (0.44 + rIdx * 0.30)),
                0.012 * S - rIdx * 0.022 * S,
                0.036 * S - rIdx * 0.018 * S
            );
            collarClaspPivot.add(rivet);
        }
    }

    const plaqueProfile = [
        [0, 0],
        [L.rPlaque * 0.92, 0],
        [L.rPlaque, 0.008 * S],
        [L.rPlaque * 0.96, 0.020 * S],
        [L.rPlaque * 0.84, 0.026 * S],
        [0, 0.026 * S]
    ];
    const plaqueMesh = markNamedPart(makeMesh(
        'mantle_medallion_plaque',
        makeLatheProfile(plaqueProfile, 20),
        matMetal
    ));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, -0.025 * S, 0.026 * S);
    collarClaspPivot.add(plaqueMesh);

    mountSurfaceDecal('decal_wraith_sigil', plaqueMesh, matSigilDecal, [L.rPlaque * 1.56, L.rPlaque * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: collarClaspPivot
    });

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarClaspPivot, [0, 0.032 * S, 0.062 * S], {
        role: 'energy_core',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const soulGem = makeMesh('wraith_soul_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    soulGem.scale.set(0.85, 1.32, 0.72);
    corePivot.add(soulGem);

    for (let pIdx = 0; pIdx < 4; pIdx++) {
        const ang = (pIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(
            `core_prong_${pIdx + 1}`,
            makeTaperedTube([
                [Math.cos(ang) * L.rGem * 0.88, Math.sin(ang) * L.rGem * 1.05, -0.018 * S],
                [Math.cos(ang) * L.rGem * 1.05, Math.sin(ang) * L.rGem * 1.18, 0.005 * S],
                [Math.cos(ang) * L.rGem * 0.62, Math.sin(ang) * L.rGem * 0.74, 0.024 * S]
            ], [0.008 * S, 0.006 * S, 0.003 * S], 8, 6),
            matSilver
        );
        collarClaspPivot.add(prong);
        prong.position.set(0, 0.032 * S, 0.056 * S);
    }

    const claspFrameL = markNamedPart(makeMesh(
        'clasp_frame_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.032 * S, 0.012 * S, 2, 2.4)),
        matSilver
    ));
    claspFrameL.position.set(-L.collarHalfW * 0.86, -0.015 * S, 0.014 * S);
    claspFrameL.rotation.set(0.18, -0.45, 0.22);
    collarClaspPivot.add(claspFrameL);

    const claspGemL = makeMesh(
        'clasp_gem_l',
        makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)),
        matCore,
        false
    );
    claspGemL.position.set(-L.collarHalfW * 0.88, -0.015 * S, 0.030 * S);
    collarClaspPivot.add(claspGemL);

    const claspSpurR = markNamedPart(makeMesh(
        'clasp_spur_r',
        makeTaperedTube([
            [L.collarHalfW * 0.78, -0.005 * S, 0.008 * S],
            [L.collarHalfW * 1.02, 0.038 * S, 0.014 * S],
            [L.collarHalfW * 1.18, 0.082 * S, 0.028 * S]
        ], [0.020 * S, 0.014 * S, 0.004 * S], 10, 8),
        matMetal
    ));
    collarClaspPivot.add(claspSpurR);

    const claspRingR = makeMesh(
        'clasp_ring_r',
        makeLatheProfile([
            [0, -0.006 * S],
            [0.026 * S, -0.006 * S],
            [0.028 * S, 0.0],
            [0.026 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 14),
        matSilver
    );
    claspRingR.rotation.x = Math.PI * 0.5;
    claspRingR.position.set(L.collarHalfW * 0.84, -0.032 * S, 0.016 * S);
    collarClaspPivot.add(claspRingR);

    const chainDrape = makeMesh(
        'chain_drape_front',
        makeTaperedTube([
            [-L.collarHalfW * 0.80, -0.026 * S, 0.024 * S],
            [-L.collarHalfW * 0.42, -0.078 * S, 0.044 * S],
            [0, -0.068 * S, 0.052 * S],
            [L.collarHalfW * 0.42, -0.072 * S, 0.040 * S],
            [L.collarHalfW * 0.80, -0.034 * S, 0.020 * S]
        ], [0.007 * S, 0.007 * S, 0.008 * S, 0.007 * S, 0.007 * S], 18, 6),
        matSilver
    );
    collarClaspPivot.add(chainDrape);

    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarClaspPivot, [0, -0.015 * S, 0.018 * S], {
        role: 'cape_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-10, 65], z: [-18, 18] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeW, L.capeLen, L.capeThick, {
        segX: 16,
        segY: 18,
        topWidthRatio: 1.0,
        bottomWidthRatio: L.capeBottomRatio,
        curveZ: L.capeCurveZ,
        slopeZ: L.capeSlopeZ,
        wrapCurvX: L.capeWrapCurvX,
        pleatAmp: (0.016 + foldAmount * 0.010) * S,
        pleatCount: 5,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('cloak_main_cape', capeGeo, matCloth, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capePivot,
        shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (let bIdx = 0; bIdx < capeRig.bones.length; bIdx++) {
        registerJoint(capeRig.bones[bIdx], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const overMantleGeo = makeSubdividedSheet(L.capeW * 1.04, L.capeLen * 0.34, L.capeThick * 0.9, {
        segX: 14,
        segY: 8,
        topWidthRatio: 1.0,
        bottomWidthRatio: 1.24 - foldAmount * 0.16,
        curveZ: L.capeCurveZ * 0.55 + 0.014 * S,
        slopeZ: L.capeSlopeZ * 0.45 + 0.012 * S,
        wrapCurvX: L.capeWrapCurvX * 0.9,
        pleatAmp: 0.012 * S,
        pleatCount: 4,
        centered: false
    });
    const overMantleMesh = markNamedPart(makeMesh('cloak_overmantle_capelet', overMantleGeo, matLining));
    overMantleMesh.receiveShadow = false;
    overMantleMesh.position.set(0, 0.004 * S, 0.012 * S);
    capeRig.bones[0].add(overMantleMesh);

    const hemParentBone = capeRig.bones[1] || capeRig.tipBone;
    const hemHalfW = L.capeW * L.capeBottomRatio * 0.44;
    const hemDropY = -L.capeLen * 0.56;
    const hemZ = L.capeCurveZ + L.capeSlopeZ * 0.88;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, hemParentBone, [sgn * hemHalfW, hemDropY, hemZ], {
            role: 'cape_hem_whip',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 55], z: [-25, 25] }
        }));

        const finMesh = makeMesh(
            `hem_tip_fin_${side}`,
            makeTaperedTube([
                [-sgn * 0.032 * S, 0.065 * S, -0.006 * S],
                [0, -0.035 * S, 0.012 * S],
                [sgn * 0.045 * S, -0.155 * S, 0.038 * S]
            ], [0.038 * S, 0.028 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 0.28 }),
            matLining
        );
        finMesh.receiveShadow = false;
        hemBone.add(finMesh);

        const runeCharm = makeMesh(
            `hem_rune_charm_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)),
            matCore,
            false
        );
        runeCharm.scale.set(0.8, 1.5, 0.65);
        runeCharm.position.set(sgn * 0.018 * S, -0.075 * S, 0.022 * S);
        hemBone.add(runeCharm);
    }

    if (hasRibbon) {
        const ribbonPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarClaspPivot, [-L.collarHalfW * 0.86, -0.032 * S, 0.024 * S], {
            role: 'cloth_ribbon',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-15, 65], z: [-28, 28] }
        }));
        const ribbonClasp = makeMesh(
            'ribbon_clasp_l',
            makeRoundedBox(0.030 * S, 0.028 * S, 0.022 * S, 0.007 * S, 2, 2.3),
            matMetal
        );
        ribbonPivot.add(ribbonClasp);

        const ribbonPts = [
            [0, 0, 0],
            [-0.035 * S, -0.18 * S, 0.038 * S],
            [-0.065 * S, -0.40 * S, 0.065 * S],
            [-0.095 * S, -0.62 * S, 0.092 * S]
        ];
        const ribbonRig = makeSkinnedTube('wraith_ribbon_l', ribbonPts, [0.026 * S, 0.024 * S, 0.020 * S, 0.012 * S], matLining, {
            boneCount: 3,
            bonePrefix: 'ribbon',
            parent: ribbonPivot,
            pinRoot: true,
            shadow: true,
            tubularSeg: 14,
            radialSeg: 6,
            profile: 'ribbon',
            aspect: 0.24
        });
        ribbonRig.mesh.receiveShadow = false;
        for (let i = 0; i < ribbonRig.bones.length; i++) {
            registerJoint(ribbonRig.bones[i], {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-15, 65], z: [-28, 28] }
            });
        }
        const ribbonCharm = makeMesh(
            'ribbon_charm_l',
            makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)),
            matCore,
            false
        );
        ribbonCharm.scale.set(0.85, 1.45, 0.85);
        ribbonCharm.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(ribbonCharm);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_hub',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, 0.02 * S, 0.01 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.11 * S, 0.085 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_drape',
        type: 'box',
        parentNode: hemParentBone,
        center: [0, -L.capeLen * 0.22, L.capeCurveZ * 0.75],
        halfExtents: [L.capeW * 0.62, L.capeLen * 0.45, 0.065 * S],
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
        rigMetrics: {
            capeLength: Number(L.capeLen.toFixed(4)),
            collarWidth: Number((L.collarHalfW * 2).toFixed(4)),
            shoulderClearance: Number(L.shoulderArchLiftY.toFixed(4))
        }
    });
}