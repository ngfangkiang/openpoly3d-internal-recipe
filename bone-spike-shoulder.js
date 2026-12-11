// Asset: bone_spike_shoulder | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted bone-spike pauldrons on a leather-iron collar yoke with articulated Z-roll hinges and skinned war-pelt mantle.

export const meta = {
    id: 'bone_spike_shoulder',
    name: 'Bone Spike Shoulder',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_pauldrons', 'flowing_mantle'],
    sceneTags: ['shoulder', 'pauldron', 'bone', 'spike', 'orc', 'barbarian', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bleached_warchief', options: ['bleached_warchief', 'obsidian_dread', 'frost_mammoth'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spikeCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTrophySkull: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Warchief Bone Mantle',
            values: { colorway: 'bleached_warchief', pauldronsTier: 2, spikeCount: 3, hasTrophySkull: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Spiked Guard',
            values: { colorway: 'bleached_warchief', pauldronsTier: 1, spikeCount: 2, hasTrophySkull: false, openAmount: 0.25, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titan Mammoth Pauldrons',
            values: { colorway: 'frost_mammoth', pauldronsTier: 3, spikeCount: 4, hasTrophySkull: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Dread Rune Fury',
            values: { colorway: 'obsidian_dread', pauldronsTier: 2, spikeCount: 4, hasTrophySkull: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flared Battle Stance',
            values: { colorway: 'frost_mammoth', pauldronsTier: 3, spikeCount: 2, hasTrophySkull: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orc_warchief_helm', 'bone_cleaver_axe', 'tribal_war_banner', 'fang_totem_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bleached_warchief', 'obsidian_dread', 'frost_mammoth'], 'bleached_warchief');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spikeCount = clampInt(options.spikeCount, 2, 4, 3);
    const hasTrophySkull = options.hasTrophySkull !== undefined ? Boolean(options.hasTrophySkull) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spikeCount, hasTrophySkull, openAmount, nightMode, scale: S });

    const PALETTES = {
        bleached_warchief: {
            bone: '#EAE0C8', leather: '#5A3A22', pelt: '#7C3238',
            iron: '#3A414A', brass: '#D4A24C', rune: '#FF9E2C'
        },
        obsidian_dread: {
            bone: '#C8BFB2', leather: '#2E2A33', pelt: '#4A1F2C',
            iron: '#282E36', brass: '#9E7442', rune: '#FF3B6B'
        },
        frost_mammoth: {
            bone: '#EEF2F5', leather: '#495360', pelt: '#3A5872',
            iron: '#5A6674', brass: '#C6B07B', rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bleached_warchief;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfW = Math.max(0.18, clr.collarHalfW || 0.21) * S;
    const archLiftY = Math.max(0.042, clr.shoulderArchLiftY || 0.055) * S;
    const collarY = (clr.pauldronClearY || 0.06) * S;
    const backClearZ = Math.max(0.048, clr.backClearZ || 0.058) * S;

    const L = strictLayout({
        S,
        collarHalfW,
        archLiftY,
        collarY,
        backClearZ,
        pauldronX: collarHalfW + 0.032 * S,
        pauldronY: archLiftY * 0.55,
        pauldronZ: -0.015 * S,
        plateW: (0.21 + (pauldronsTier - 1) * 0.032) * S,
        plateH: (0.18 + (pauldronsTier - 1) * 0.026) * S,
        plateThick: 0.024 * S,
        spikeBaseLen: (0.165 + (pauldronsTier - 1) * 0.032) * S,
        capeW: collarHalfW * 1.62,
        capeH: (0.36 + (pauldronsTier - 1) * 0.04) * S,
        hubW: 0.16 * S,
        hubH: 0.17 * S,
        hubD: 0.044 * S
    });

    const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
        color: pal.bone, roughness: 0.44, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_hide_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matPelt = makeMat('mat_fur_pelt', 'cloth_accent', {
        color: pal.pelt, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide, aoMode: 'warm'
    });
    const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56,
        hdrMetalness: 0.88, microKind: 'metal', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.brass, roughness: 0.25, metalness: 0.58,
        hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matRune = makeMat('mat_rune_glow', 'emissive_core', {
        color: pal.rune, roughness: 0.14, metalness: 0.12,
        emissive: pal.rune, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.rune, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tribal_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.18, cy - h * 0.16);
        ctx.lineTo(cx, cy + h * 0.20);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.16);
        ctx.moveTo(cx - w * 0.14, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.02);
        ctx.stroke();
        ctx.fillStyle = pal.rune;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.14, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.rune, nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bleached_warchief;
        if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.bone);
        if (matByName.mat_hide_leather) matByName.mat_hide_leather.color.set(p.leather);
        if (matByName.mat_fur_pelt) matByName.mat_fur_pelt.color.set(p.pelt);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(p.rune);
            setDayEmissive(matByName.mat_rune_glow, p.rune, 0.18);
            setNightEmissive(matByName.mat_rune_glow, p.rune, 1.55);
        }
    });

    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_yoke', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh(
        'collar_spine_plate',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.014 * S, 2, 2.4, 1.12),
        matLeather
    ));
    hubPlate.position.set(0, 0, L.backClearZ * 0.72);
    collarPivot.add(hubPlate);

    const mountPad = makeMesh(
        'collar_mount_pad',
        makeRoundedBox(L.hubW * 0.82, L.hubH * 0.76, 0.026 * S, 0.008 * S, 2, 2.3),
        matIron
    );
    mountPad.position.set(0, 0, L.backClearZ * 0.34);
    collarPivot.add(mountPad);

    const hubBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0.002 * S],
        [0.048 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    hubBezelGeo.rotateX(Math.PI * 0.5);
    const hubBezel = makeMesh('collar_crest_medallion', hubBezelGeo, matIron);
    hubBezel.position.set(0, 0.008 * S, L.backClearZ * 0.72 + L.hubD * 0.48);
    collarPivot.add(hubBezel);

    mountSurfaceDecal('collar_crest_rune', hubBezel, matCrestDecal, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: collarPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarPivot, [0, -0.056 * S, L.backClearZ * 0.72 + L.hubD * 0.54], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreSocket = makeMesh('core_bezel_ring', makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4), matBrass);
    const coreGem = makeMesh('core_rune_crystal', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matRune, false);
    coreGem.position.set(0, 0, 0.012 * S);
    corePivot.add(coreSocket, coreGem);

    for (let v = 0; v < 3; v++) {
        const vy = (0.068 - v * 0.032) * S;
        const vScale = 1.0 - v * 0.14;
        const vertebra = makeMesh(
            `spine_vertebra_${v + 1}`,
            makeTaperedTube(
                [[0, vy, L.backClearZ * 0.72], [0, vy + 0.012 * S, L.backClearZ * 0.72 + 0.052 * S * vScale]],
                [0.016 * S * vScale, 0.005 * S],
                8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
            ),
            matBone
        );
        collarPivot.add(vertebra);
    }

    const collarHemBar = makeMesh(
        'collar_hem_bone_bar',
        makeTaperedTube(
            [[-L.collarHalfW * 0.58, -0.055 * S, L.backClearZ * 0.92], [0, -0.045 * S, L.backClearZ * 1.02], [L.collarHalfW * 0.58, -0.055 * S, L.backClearZ * 0.92]],
            [0.014 * S, 0.018 * S, 0.014 * S],
            12, 8
        ),
        matBone
    );
    collarPivot.add(collarHemBar);

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarPivot, [0, -0.036 * S, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 65], z: [-18, 18] }
    }));
    const mantleGeo = makeSubdividedSheet(L.capeW, L.capeH, 0.012 * S, {
        segX: 8, segY: 8,
        topWidthRatio: 0.84, bottomWidthRatio: 1.12,
        curveZ: 0.055 * S, wrapCurvX: 1.1,
        pleatAmp: 0.014 * S, pleatCount: 3,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('mantle_pelt_drape', mantleGeo, matPelt, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
    });
    if (capeRig && capeRig.mesh) {
        capeRig.mesh.receiveShadow = false;
        for (const bone of capeRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
            });
        }
    }

    const rCollarBase = 0.022 * S;
    const rCollarRim = 0.026 * S;
    const spikeCollarGeo = makeLatheProfile([
        [0, -0.018 * S], [rCollarBase, -0.018 * S], [rCollarRim, -0.004 * S],
        [rCollarRim * 0.92, 0.016 * S], [rCollarBase * 0.72, 0.024 * S], [0, 0.024 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;

        const archPts = [
            [sgn * 0.045 * S, 0.024 * S, L.backClearZ * 0.70],
            [sgn * L.collarHalfW * 0.56, L.archLiftY * 1.05, L.backClearZ * 0.30],
            [sgn * L.pauldronX * 0.96, L.pauldronY + 0.012 * S, L.pauldronZ],
            [sgn * L.collarHalfW * 0.76, L.archLiftY * 0.32, -0.095 * S]
        ];
        const collarArch = markNamedPart(makeMesh(
            `collar_arch_${side}`,
            makeTaperedTube(archPts, [0.026 * S, 0.028 * S, 0.026 * S, 0.020 * S], 14, 8, {
                profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
            }),
            matLeather
        ));
        collarPivot.add(collarArch);

        const frontClasp = makeMesh(
            `collar_front_clasp_${side}`,
            makeRoundedBox(0.042 * S, 0.046 * S, 0.028 * S, 0.010 * S, 2, 2.5),
            matBrass
        );
        frontClasp.position.set(sgn * L.collarHalfW * 0.76, L.archLiftY * 0.30, -0.10 * S);
        collarPivot.add(frontClasp);

        const claspFang = makeMesh(
            `collar_clasp_fang_${side}`,
            makeTaperedTube([[0, 0, 0], [sgn * 0.012 * S, -0.048 * S, -0.018 * S]], [0.010 * S, 0.003 * S], 8, 6),
            matBone
        );
        claspFang.position.set(sgn * L.collarHalfW * 0.76, L.archLiftY * 0.24, -0.105 * S);
        collarPivot.add(claspFang);

        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${side}_pivot`,
            collarPivot,
            [sgn * L.pauldronX, L.pauldronY, L.pauldronZ],
            {
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-45, 10] } : { z: [-10, 45] }
            }
        ));

        const pOffset = makeOffsetGroup(pPivot, `pauldron_offset_${side}`, {
            rot: [0, 0, sgn * openAmount * 0.42]
        });

        const hingeBracket = makeMesh(
            `pauldron_hinge_${side}`,
            makeRoundedBox(0.056 * S, 0.046 * S, 0.068 * S, 0.012 * S, 2, 2.4),
            matIron
        );
        hingeBracket.position.set(-sgn * 0.008 * S, 0.004 * S, 0);
        pOffset.add(hingeBracket);

        const hingePin = makeMesh(
            `pauldron_hinge_pin_${side}`,
            makeRoundedBox(0.022 * S, 0.022 * S, 0.082 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        hingePin.position.set(-sgn * 0.004 * S, 0.008 * S, 0);
        pOffset.add(hingePin);

        const upperDome = markNamedPart(makeMesh(
            `pauldron_shell_upper_${side}`,
            makeCurvedPatch(L.plateW, L.plateH, L.plateThick, 2.9, 2.3, { segX: 10, segY: 8, oval: 0.74 }),
            matLeather
        ));
        upperDome.position.set(sgn * 0.068 * S, -0.028 * S, 0);
        upperDome.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.46);
        pOffset.add(upperDome);

        const ironPlate = makeMesh(
            `pauldron_iron_band_${side}`,
            makeCurvedPatch(L.plateW * 0.88, L.plateH * 0.52, 0.016 * S, 2.7, 2.0, { segX: 8, segY: 6, oval: 0.62 }),
            matIron
        );
        ironPlate.position.set(sgn * 0.080 * S, -0.018 * S, 0);
        ironPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.46);
        pOffset.add(ironPlate);

        const lowerFauld = markNamedPart(makeMesh(
            `pauldron_shell_lower_${side}`,
            makeCurvedPatch(L.plateW * 0.90, L.plateH * 0.54, 0.018 * S, 2.4, 1.5, { segX: 8, segY: 6, oval: 0.55 }),
            matLeather
        ));
        lowerFauld.position.set(sgn * 0.118 * S, -0.105 * S, 0);
        lowerFauld.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.22);
        pOffset.add(lowerFauld);

        const rimPts = [
            [sgn * 0.098 * S, -0.088 * S, -L.plateW * 0.40],
            [sgn * 0.128 * S, -0.082 * S, 0],
            [sgn * 0.098 * S, -0.088 * S, L.plateW * 0.40]
        ];
        const rimTrim = makeMesh(
            `pauldron_rim_${side}`,
            makeTaperedTube(rimPts, [0.012 * S, 0.016 * S, 0.012 * S], 12, 8),
            matIron
        );
        pOffset.add(rimTrim);

        for (let r = 0; r < 3; r++) {
            const rz = (r - 1) * L.plateW * 0.28;
            const rivet = makeMesh(
                `pauldron_rivet_${side}_${r + 1}`,
                makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4),
                matBrass
            );
            rivet.position.set(sgn * (0.124 - Math.abs(r - 1) * 0.018) * S, -0.080 * S, rz);
            pOffset.add(rivet);
        }

        const asymBoost = side === 'l' ? 1.12 : 0.96;
        for (let i = 0; i < spikeCount; i++) {
            const frac = spikeCount === 1 ? 0.5 : i / (spikeCount - 1);
            const zSpan = (frac - 0.5) * L.plateW * 0.64;
            const centerWeight = 1.0 - Math.abs(frac - 0.5) * 0.52;
            const spikeLen = L.spikeBaseLen * asymBoost * centerWeight;
            const jitterX = (rand() - 0.5) * 0.014 * S;
            const jitterZ = (rand() - 0.5) * 0.016 * S;

            const baseX = sgn * (0.068 + (1.0 - Math.abs(frac - 0.5)) * 0.022) * S;
            const baseY = (0.018 - Math.abs(frac - 0.5) * 0.036) * S;
            const baseZ = zSpan;

            const spikeGrp = makeGroup(`bone_spike_unit_${side}_${i + 1}`);
            spikeGrp.position.set(baseX, baseY, baseZ);
            spikeGrp.rotation.set(
                (frac - 0.5) * 0.34,
                0,
                -sgn * (0.42 + Math.abs(frac - 0.5) * 0.18)
            );
            pOffset.add(spikeGrp);

            const collarMesh = makeMesh(`spike_collar_${side}_${i + 1}`, spikeCollarGeo, matIron);
            spikeGrp.add(collarMesh);

            const spikePts = [
                [0, -0.010 * S, 0],
                [sgn * 0.012 * S + jitterX * 0.4, spikeLen * 0.36, jitterZ * 0.4],
                [sgn * 0.036 * S + jitterX, spikeLen * 0.72, jitterZ],
                [sgn * 0.018 * S + jitterX * 1.2, spikeLen, jitterZ * 1.2]
            ];
            const rSpikeBase = (0.021 + (pauldronsTier - 1) * 0.003) * S * centerWeight;
            const spikeMesh = markNamedPart(makeMesh(
                `bone_spike_${side}_${i + 1}`,
                makeTaperedTube(spikePts, [rSpikeBase, rSpikeBase * 0.76, rSpikeBase * 0.40, 0.004 * S], 12, 8),
                matBone
            ));
            spikeGrp.add(spikeMesh);

            const wrapRing = makeMesh(
                `spike_wrap_ring_${side}_${i + 1}`,
                makeTaperedTube(
                    [[-rSpikeBase * 0.9, 0.028 * S, 0], [0, 0.032 * S, rSpikeBase * 0.95], [rSpikeBase * 0.9, 0.028 * S, 0], [0, 0.026 * S, -rSpikeBase * 0.95]],
                    0.006 * S, 10, 6, { closed: true }
                ),
                matBrass
            );
            spikeGrp.add(wrapRing);

            if (i === Math.floor(spikeCount * 0.5)) {
                const runeBand = makeMesh(
                    `spike_rune_band_${side}`,
                    makeTaperedTube(
                        [[0, spikeLen * 0.24, 0], [sgn * 0.014 * S, spikeLen * 0.38, 0]],
                        [rSpikeBase * 0.86, rSpikeBase * 0.74], 8, 8
                    ),
                    matRune,
                    false
                );
                spikeGrp.add(runeBand);
            }
        }

        if (side === 'l' && hasTrophySkull) {
            const skullGrp = markNamedPart(makeGroup('trophy_skull_crest'));
            skullGrp.position.set(sgn * 0.118 * S, -0.034 * S, -0.026 * S);
            skullGrp.rotation.set(0.18, sgn * 1.32, -sgn * 0.22);
            pOffset.add(skullGrp);

            const cranium = makeMesh(
                'trophy_skull_cranium',
                makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.15, seed: 17 }),
                matBone
            );
            const snout = makeMesh(
                'trophy_skull_snout',
                makeRoundedBox(0.056 * S, 0.044 * S, 0.058 * S, 0.014 * S, 2, 2.3, 0.78),
                matBone
            );
            snout.position.set(0, -0.022 * S, 0.038 * S);
            skullGrp.add(cranium, snout);

            for (const hs of [-1, 1]) {
                const eyeEmber = makeMesh(
                    `trophy_skull_eye_${hs < 0 ? 'l' : 'r'}`,
                    makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)),
                    matRune,
                    false
                );
                eyeEmber.position.set(hs * 0.022 * S, 0.004 * S, 0.046 * S);

                const browHorn = makeMesh(
                    `trophy_skull_horn_${hs < 0 ? 'l' : 'r'}`,
                    makeTaperedTube(
                        [[hs * 0.032 * S, 0.024 * S, 0.008 * S], [hs * 0.068 * S, 0.058 * S, 0.022 * S], [hs * 0.056 * S, 0.105 * S, 0.042 * S]],
                        [0.014 * S, 0.009 * S, 0.003 * S], 10, 6
                    ),
                    matBone
                );
                skullGrp.add(eyeEmber, browHorn);
            }

            const skullStrap = makeMesh(
                'trophy_skull_strap',
                makeTaperedTube(
                    [[-0.056 * S, 0.018 * S, -0.022 * S], [0, 0.044 * S, 0.028 * S], [0.056 * S, 0.018 * S, -0.022 * S]],
                    0.009 * S, 10, 6, { profile: 'strap', aspect: 1.8 }
                ),
                matLeather
            );
            skullGrp.add(skullStrap);
        }

        if (side === 'r') {
            const charmGrp = makeGroup('war_talisman_chain');
            charmGrp.position.set(sgn * 0.128 * S, -0.145 * S, 0.032 * S);
            pOffset.add(charmGrp);

            for (let c = 0; c < 3; c++) {
                const link = makeMesh(
                    `talisman_link_${c + 1}`,
                    makeRoundedBox(0.016 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.3),
                    matIron
                );
                link.position.set(0, -c * 0.018 * S, 0);
                link.rotation.y = (c % 2) * Math.PI * 0.5;
                charmGrp.add(link);
            }

            const charmFang = makeMesh(
                'talisman_bone_fang',
                makeTaperedTube([[0, -0.044 * S, 0], [0.010 * S, -0.095 * S, 0.012 * S]], [0.011 * S, 0.003 * S], 8, 6),
                matBone
            );
            charmGrp.add(charmFang);
        }

        addCollider({
            name: `col_pauldron_${side}`,
            type: 'box',
            parentNode: pPivot,
            center: [sgn * 0.10 * S, 0.02 * S, 0],
            halfExtents: [0.13 * S, 0.16 * S, L.plateW * 0.56],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('trophy_vfx', collarPivot, [0, L.archLiftY + 0.04 * S, L.backClearZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addCollider({
        name: 'col_collar_hub',
        type: 'box',
        parentNode: collarPivot,
        center: [0, 0.01 * S, L.backClearZ * 0.5],
        halfExtents: [L.collarHalfW * 0.95, 0.11 * S, 0.10 * S],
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