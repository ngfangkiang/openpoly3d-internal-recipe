// Asset: mandible_pincer_jaws | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated lower-face chitin & cybernetic mandible pincer jaws with foldable temple arms.

export const meta = {
    id: 'mandible_pincer_jaws',
    name: 'Mandible Pincer Jaws',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'articulated_mandibles', 'foldable_temples'],
    sceneTags: ['mandible', 'pincer', 'jaws', 'face_wear', 'mask', 'wearable', 'insectoid', 'orc_monster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chitin_obsidian', options: ['chitin_obsidian', 'amber_beetle', 'cyber_mantis'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        pincerSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        serrationTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pincer Guard',
            values: { colorway: 'chitin_obsidian', fitClearance: 1.0, pincerSpan: 1.0, openAmount: 0.0, serrationTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sleek Scout Mandibles',
            values: { colorway: 'chitin_obsidian', fitClearance: 0.95, pincerSpan: 0.8, openAmount: 0.0, serrationTier: 1, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Royal Stag Jaws',
            values: { colorway: 'amber_beetle', fitClearance: 1.15, pincerSpan: 1.3, openAmount: 0.4, serrationTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Cyber Mantis Threat',
            values: { colorway: 'cyber_mantis', fitClearance: 1.05, pincerSpan: 1.1, openAmount: 0.8, serrationTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Beetle Snap',
            values: { colorway: 'amber_beetle', fitClearance: 1.0, pincerSpan: 1.2, openAmount: 0.6, serrationTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chitin_carapace_helm', 'mantis_scythe_blades', 'venom_spore_backpack', 'compound_optic_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeFaceted,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_obsidian', 'amber_beetle', 'cyber_mantis'], 'chitin_obsidian');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const pincerSpan = clamp(options.pincerSpan, 0.8, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const serrationTier = clampInt(options.serrationTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, pincerSpan, openAmount, serrationTier, nightMode, scale: S });

    const PALETTES = {
        chitin_obsidian: { primary: '#2D3440', trim: '#1D2129', metal: '#D4A24C', fang: '#EDE3CF', core: '#00E5FF', glass: '#8FD3F4' },
        amber_beetle: { primary: '#8F4622', trim: '#472B1C', metal: '#D69A3F', fang: '#F5ECD8', core: '#FF9E2C', glass: '#A7E0F8' },
        cyber_mantis: { primary: '#2E7D58', trim: '#252E37', metal: '#B8C4D0', fang: '#DCE5EE', core: '#FF3B6B', glass: '#7CF2D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        fitClearance,
        pincerSpan,
        serrationTier,
        templeHalfW: Math.max(0.145, clr.templeHalfW || 0.155) * S,
        templeLen: Math.max(0.155, clr.templeLen || 0.168) * S,
        bridgeZ: 0.022 * S * fitClearance,
        cheekHalfW: Math.max(0.118, (clr.templeHalfW || 0.155) * 0.80) * S,
        hingeX: Math.max(0.098, (clr.templeHalfW || 0.155) * 0.68) * S,
        hingeY: -0.066 * S,
        hingeZ: 0.032 * S * fitClearance,
        jawY: -0.092 * S,
        jawZ: 0.024 * S * fitClearance,
        pincerLen: 0.145 * S * pincerSpan,
        pincerOutX: 0.048 * S * pincerSpan,
        rKnuckle: 0.024 * S,
        rCanister: 0.020 * S,
        rCore: 0.017 * S
    });

    const matPrimary = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'scales',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_trim_dark', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matFang = makeMat('mat_fang_bone', 'organic_skin', {
        color: pal.fang,
        roughness: 0.54,
        metalness: 0.04,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.66,
        depthWrite: false
    });
    const matCore = makeMat('mat_bio_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.82, h * 0.42);
        ctx.lineTo(w * 0.64, h * 0.86);
        ctx.lineTo(w * 0.5, h * 0.70);
        ctx.lineTo(w * 0.36, h * 0.86);
        ctx.lineTo(w * 0.18, h * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.28);
        ctx.lineTo(w * 0.62, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.38, h * 0.48);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256,
        roughness: 0.32,
        metalness: 0.35,
        emissive: pal.core,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.8, Math.PI * 1.9);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.18,
        emissive: pal.core,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.10,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_obsidian;
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_trim_dark) matByName.mat_trim_dark.color.set(p.trim);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_fang_bone) matByName.mat_fang_bone.color.set(p.fang);
        if (matByName.mat_optic_glass) matByName.mat_optic_glass.color.set(p.glass);
        if (matByName.mat_bio_core) {
            matByName.mat_bio_core.color.set(p.core);
            setDayEmissive(matByName.mat_bio_core, p.core, 0.28);
            setNightEmissive(matByName.mat_bio_core, p.core, 1.55);
        }
    });

    // Primary upper muzzle & cheek carapace arch (horseshoe hugging face envelope)
    const archPath = [
        [-L.templeHalfW, -0.018 * S, -0.026 * S],
        [-L.cheekHalfW, -0.044 * S, 0.018 * S],
        [-0.056 * S, -0.020 * S, L.bridgeZ + 0.024 * S],
        [0, 0.004 * S, L.bridgeZ + 0.032 * S],
        [0.056 * S, -0.020 * S, L.bridgeZ + 0.024 * S],
        [L.cheekHalfW, -0.044 * S, 0.018 * S],
        [L.templeHalfW, -0.018 * S, -0.026 * S]
    ];
    const archStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.016 * S },
        { t: 0.22, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.024 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.026 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.024 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.016 * S }
    ];
    const upperCarapace = markNamedPart(makeMesh(
        'mask_upper_carapace',
        makeLoftSurface(archPath, archStations, { tubularSeg: 24, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }),
        matPrimary
    ));
    animGroup.add(upperCarapace);

    // Sculpted nose-bridge crest plate + heraldic chitin decal
    const nosePlate = markNamedPart(makeMesh(
        'mask_nose_crest_plate',
        makeRoundedBox(0.052 * S, 0.062 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.82),
        matPrimary
    ));
    nosePlate.position.set(0, -0.006 * S, L.bridgeZ + 0.036 * S);
    nosePlate.rotation.x = -0.18;
    animGroup.add(nosePlate);

    mountSurfaceDecal('mask_nose_emblem', nosePlate, matCrestDecal, [0.034 * S, 0.042 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const noseLiner = makeMesh(
        'mask_nose_cushion',
        makeRoundedBox(0.044 * S, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matTrim
    );
    noseLiner.position.set(0, -0.006 * S, L.bridgeZ + 0.022 * S);
    noseLiner.rotation.x = -0.18;
    animGroup.add(noseLiner);

    // Twin cheek mandible socket housings + bridge struts
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const housing = markNamedPart(makeMesh(
            `cheek_mandible_housing_${tag}`,
            makeRoundedBox(0.046 * S, 0.052 * S, 0.054 * S, 0.012 * S, 2, 2.5),
            matPrimary
        ));
        housing.position.set(sgn * L.hingeX, L.hingeY + 0.008 * S, L.hingeZ - 0.008 * S);
        housing.rotation.y = sgn * 0.24;
        animGroup.add(housing);

        const capGeo = makeLatheProfile([
            [0, -0.006 * S],
            [L.rKnuckle * 0.95, -0.006 * S],
            [L.rKnuckle, 0.004 * S],
            [L.rKnuckle * 0.72, 0.016 * S],
            [0, 0.016 * S]
        ], 14);
        const pivotCap = makeMesh(`cheek_pivot_cap_${tag}`, capGeo, matMetal);
        pivotCap.position.set(sgn * (L.hingeX + 0.018 * S), L.hingeY + 0.008 * S, L.hingeZ - 0.006 * S);
        pivotCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(pivotCap);

        const bridgeStrut = makeStrutBetween(
            `cheek_frame_strut_${tag}`,
            [sgn * L.cheekHalfW, -0.036 * S, 0.012 * S],
            [sgn * L.hingeX, L.hingeY + 0.010 * S, L.hingeZ - 0.008 * S],
            [0.014 * S, 0.012 * S],
            matMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
        if (bridgeStrut) bridgeStrut.userData.idx = idx;

        if (serrationTier >= 2) {
            const canGeo = makeLatheProfile([
                [0, -0.022 * S],
                [L.rCanister * 0.88, -0.022 * S],
                [L.rCanister, -0.014 * S],
                [L.rCanister, 0.016 * S],
                [L.rCanister * 0.82, 0.024 * S],
                [0, 0.024 * S]
            ], 14);
            const canister = makeMesh(`cheek_vent_canister_${tag}`, canGeo, matTrim);
            canister.position.set(sgn * (L.cheekHalfW + 0.010 * S), -0.056 * S, 0.002 * S);
            canister.rotation.z = sgn * -1.12;
            canister.rotation.y = sgn * 0.28;
            animGroup.add(canister);

            const canRing = makeMesh(
                `cheek_vent_ring_${tag}`,
                new THREE.TorusGeometry(L.rCanister * 0.96, 0.0038 * S, 6, 14),
                matMetal
            );
            canRing.position.set(sgn * (L.cheekHalfW + 0.016 * S), -0.060 * S, 0.005 * S);
            canRing.rotation.y = sgn * 0.85;
            animGroup.add(canRing);
        }
    }

    // Asymmetric focal accents: Left cheek tactical optic pod, Right cheek pressure gauge dial
    const opticHousing = markNamedPart(makeMesh(
        'cheek_optic_pod_l',
        makeRoundedBox(0.032 * S, 0.030 * S, 0.044 * S, 0.008 * S, 2, 2.4),
        matMetal
    ));
    opticHousing.position.set(L.cheekHalfW + 0.012 * S, -0.024 * S, 0.008 * S);
    opticHousing.rotation.y = 0.22;
    animGroup.add(opticHousing);

    const opticLens = makeMesh(
        'cheek_optic_lens_l',
        new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 12),
        matGlass
    );
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(L.cheekHalfW + 0.016 * S, -0.024 * S, 0.030 * S);
    animGroup.add(opticLens);

    const opticAnt = makeMesh(
        'cheek_sensor_antenna_l',
        makeTaperedTube([[0, 0, 0], [0.014 * S, 0.048 * S, -0.018 * S]], [0.004 * S, 0.0016 * S], 6, 6),
        matMetal
    );
    opticAnt.position.set(L.cheekHalfW + 0.014 * S, -0.010 * S, -0.004 * S);
    animGroup.add(opticAnt);

    const gaugePodGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.019 * S, -0.012 * S],
        [0.020 * S, 0.010 * S],
        [0.017 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const gaugePod = markNamedPart(makeMesh('cheek_pressure_dial_r', gaugePodGeo, matMetal));
    gaugePod.position.set(-(L.cheekHalfW + 0.012 * S), -0.024 * S, 0.004 * S);
    gaugePod.rotation.z = Math.PI * 0.5;
    animGroup.add(gaugePod);

    mountSurfaceDecal('cheek_pressure_gauge_decal', gaugePod, matGaugeDecal, [0.028 * S, 0.028 * S], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Articulated Lower Chin Guard (mask_jaw_pivot -> mask_jaw_offset)
    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawY, L.jawZ], {
        role: 'mask_jaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const maskJawOffset = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', { rot: [openAmount * 0.34, 0, 0] });

    const chinCarapace = markNamedPart(makeMesh(
        'mask_chin_carapace',
        makeRoundedBox(0.118 * S, 0.072 * S, 0.074 * S, 0.018 * S, 2, 2.5, 1.18),
        matPrimary
    ));
    chinCarapace.position.set(0, -0.018 * S, 0.022 * S);
    maskJawOffset.add(chinCarapace);

    const breatherBay = makeMesh(
        'mask_breather_recess',
        makeRecessedPanel(0.076 * S, 0.044 * S, 0.020 * S, 0.008 * S, 0.011 * S, 0.003 * S, { face: '+z' }),
        matTrim
    );
    breatherBay.position.set(0, -0.014 * S, 0.058 * S);
    maskJawOffset.add(breatherBay);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `mask_breather_louver_${i + 1}`,
            makeRoundedBox(0.056 * S, 0.006 * S, 0.010 * S, 0.002 * S, 2, 2.2),
            matMetal
        );
        louver.position.set(0, (-0.002 - i * 0.012) * S, 0.062 * S);
        louver.rotation.x = 0.25;
        maskJawOffset.add(louver);
    }

    const chinKeel = makeMesh(
        'mask_chin_keel',
        makeRoundedBox(0.054 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.4, 0.72),
        matMetal
    );
    chinKeel.position.set(0, -0.052 * S, 0.032 * S);
    maskJawOffset.add(chinKeel);

    const coreBezel = makeMesh(
        'mask_core_bezel',
        new THREE.TorusGeometry(L.rCore * 1.15, 0.004 * S, 6, 14),
        matMetal
    );
    coreBezel.position.set(0, -0.044 * S, 0.056 * S);
    maskJawOffset.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', maskJawOffset, [0, -0.044 * S, 0.060 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('mask_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false));

    // Hero Articulated Mandible Pincers (mandible_l_pivot / mandible_r_pivot)
    const mandiblePivots = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mPivot = markNamedPart(mountPivotAtLocal(
            `mandible_${tag}_pivot`,
            animGroup,
            [sgn * L.hingeX, L.hingeY, L.hingeZ],
            {
                role: 'mandible_pincer',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y', 'z'],
                limitsDeg: sgn > 0 ? { y: [-8, 42], z: [-10, 12] } : { y: [-42, 8], z: [-12, 10] },
                defaultOpenRatio: openAmount
            }
        ));
        mandiblePivots[tag] = mPivot;

        const mOffset = makeOffsetGroup(mPivot, `mandible_${tag}_offset`, {
            rot: [0, sgn * openAmount * 0.56, 0]
        });

        // Curved scythe-like pincer jaw path from hinge origin out and hooking inward
        const pPts = [
            [-sgn * 0.010 * S, 0, -0.010 * S],
            [sgn * (L.pincerOutX * 0.65), -0.008 * S, L.pincerLen * 0.28],
            [sgn * L.pincerOutX, -0.016 * S, L.pincerLen * 0.62],
            [sgn * (L.pincerOutX * 0.35), -0.020 * S, L.pincerLen * 0.88],
            [-sgn * (L.hingeX * 0.66), -0.022 * S, L.pincerLen * 1.02]
        ];
        const pRadii = [0.024 * S, 0.023 * S, 0.019 * S, 0.012 * S, 0.004 * S];
        const pincerBody = markNamedPart(makeMesh(
            `mandible_pincer_body_${tag}`,
            makeTaperedTube(pPts, pRadii, 20, 10, { profile: 'blade_lock', aspect: 1.35, normalHint: [0, 1, 0] }),
            matPrimary
        ));
        mOffset.add(pincerBody);

        // Chitin armor collar at mandible base
        const baseGuard = makeMesh(
            `mandible_base_plate_${tag}`,
            makeRoundedBox(0.036 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.5),
            matMetal
        );
        baseGuard.position.set(sgn * 0.010 * S, 0, 0.014 * S);
        baseGuard.rotation.y = sgn * 0.30;
        mOffset.add(baseGuard);

        // Dorsal outer chitinous spine ridge
        const ridgePts = [
            [sgn * 0.016 * S, 0.014 * S, 0.010 * S],
            [sgn * (L.pincerOutX * 0.92), 0.004 * S, L.pincerLen * 0.45],
            [sgn * (L.pincerOutX * 0.72), -0.004 * S, L.pincerLen * 0.76]
        ];
        const ridgeMesh = makeMesh(
            `mandible_dorsal_ridge_${tag}`,
            makeTaperedTube(ridgePts, [0.010 * S, 0.008 * S, 0.003 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
            matMetal
        );
        mOffset.add(ridgeMesh);

        // Hydraulic tendon strut bridging base housing to mid-mandible
        makeStrutBetween(
            `mandible_actuator_${tag}`,
            [sgn * 0.002 * S, -0.016 * S, 0.002 * S],
            [sgn * (L.pincerOutX * 0.72), -0.018 * S, L.pincerLen * 0.48],
            [0.007 * S, 0.005 * S],
            matMetal,
            { embed: 0.008 * S, radialSeg: 8, parent: mOffset }
        );

        // Inner serrated fangs (tier 1: 2, tier 2: 4, tier 3: 5)
        const fangCount = serrationTier === 1 ? 2 : (serrationTier === 2 ? 4 : 5);
        for (let f = 0; f < fangCount; f++) {
            const u = 0.28 + (f / Math.max(1, fangCount - 1)) * 0.54;
            const fx = sgn * L.pincerOutX * Math.sin(u * Math.PI * 0.92);
            const fy = -0.014 * S - u * 0.008 * S;
            const fz = L.pincerLen * u;
            const fangLen = (0.022 + (1 - Math.abs(u - 0.55)) * 0.016) * S * pincerSpan;
            const rFang = 0.0068 * S;
            const fangGeo = makeLatheProfile([
                [0, 0],
                [rFang, 0],
                [rFang * 0.78, fangLen * 0.45],
                [rFang * 0.34, fangLen * 0.82],
                [0, fangLen]
            ], 8);
            const fang = makeMesh(`mandible_fang_${f + 1}_${tag}`, fangGeo, matFang);
            fang.position.set(fx - sgn * 0.010 * S, fy, fz);
            fang.rotation.z = sgn * (Math.PI * 0.48);
            fang.rotation.y = sgn * (0.28 - u * 0.52);
            mOffset.add(fang);
        }

        // Tier 2+: outer chitinous battle spur hook
        if (serrationTier >= 2) {
            const spur = makeMesh(
                `mandible_outer_spur_${tag}`,
                makeTaperedTube([
                    [sgn * (L.pincerOutX * 0.88), -0.010 * S, L.pincerLen * 0.46],
                    [sgn * (L.pincerOutX * 1.28), -0.002 * S, L.pincerLen * 0.34]
                ], [0.009 * S, 0.0025 * S], 8, 6),
                matFang
            );
            mOffset.add(spur);
        }

        // Tier 3: lower tactile feeler palp + localized bioluminescent vein pip
        if (serrationTier >= 3) {
            const palp = makeMesh(
                `mandible_feeler_palp_${tag}`,
                makeTaperedTube([
                    [sgn * 0.008 * S, -0.020 * S, 0.012 * S],
                    [sgn * (L.pincerOutX * 0.50), -0.044 * S, L.pincerLen * 0.36],
                    [sgn * (L.pincerOutX * 0.16), -0.048 * S, L.pincerLen * 0.62]
                ], [0.007 * S, 0.005 * S, 0.002 * S], 10, 6),
                matTrim
            );
            mOffset.add(palp);

            const veinGlow = makeMesh(
                `mandible_bio_vein_${tag}`,
                makeTaperedTube([
                    [sgn * (L.pincerOutX * 0.74), -0.008 * S, L.pincerLen * 0.30],
                    [sgn * (L.pincerOutX * 1.02), -0.014 * S, L.pincerLen * 0.58]
                ], [0.0038 * S, 0.0024 * S], 8, 6),
                matCore,
                false
            );
            mOffset.add(veinGlow);
        }

        addCollider({
            name: `col_mandible_${tag}`,
            type: 'box',
            parentNode: mPivot,
            center: [sgn * L.pincerOutX * 0.45, -0.014 * S, L.pincerLen * 0.52],
            halfExtents: [L.pincerOutX * 0.68, 0.028 * S, L.pincerLen * 0.52],
            layer: 'equipment'
        });
    }

    // Foldable Temple Arms & Rear Ear Hooks (temple_l_pivot / temple_r_pivot)
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, -0.016 * S, -0.024 * S],
            {
                role: 'temple_fold',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [0, 90] } : { y: [-90, 0] }
            }
        ));

        const tHinge = makeMesh(
            `temple_hinge_knuckle_${tag}`,
            makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        tPivot.add(tHinge);

        const armPts = [
            [0, 0, 0],
            [sgn * 0.004 * S, 0.006 * S, -L.templeLen * 0.48],
            [-sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.84],
            [-sgn * 0.016 * S, -0.030 * S, -L.templeLen]
        ];
        const templeArm = markNamedPart(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.0085 * S, 0.008 * S, 0.0075 * S, 0.006 * S], 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }),
            matPrimary
        ));
        tPivot.add(templeArm);

        const ratchetClip = makeMesh(
            `temple_ratchet_clip_${tag}`,
            makeRoundedBox(0.016 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.3),
            matMetal
        );
        ratchetClip.position.set(sgn * 0.004 * S, 0.006 * S, -L.templeLen * 0.45);
        tPivot.add(ratchetClip);

        const earCushion = makeMesh(
            `temple_ear_cushion_${tag}`,
            makeRoundedBox(0.014 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matTrim
        );
        earCushion.position.set(-sgn * 0.014 * S, -0.024 * S, -L.templeLen * 0.96);
        earCushion.rotation.x = 0.45;
        tPivot.add(earCushion);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });
    addSocket('mouth_fx', maskJawOffset, [0, -0.024 * S, 0.088 * S], [0, 0, 0], {
        accepts: ['vfx_breath', 'vfx_status']
    });

    addCollider({
        name: 'col_mask_chassis',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.050 * S, 0.026 * S],
        halfExtents: [L.templeHalfW * 0.95, 0.075 * S, 0.068 * S],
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