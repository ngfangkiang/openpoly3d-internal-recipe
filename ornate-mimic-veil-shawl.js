// Asset: ornate_mimic_veil_shawl | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer (rigid collar + skinned shawl & veil)
export const meta = {
    id: 'ornate_mimic_veil_shawl',
    name: 'Ornate Mimic Veil Shawl',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'draped_cape', 'mimic_clasp'],
    sceneTags: ['shawl', 'veil', 'cape', 'mimic', 'ornate', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_mimic', options: ['velvet_mimic', 'ivory_oracle', 'abyssal_veil'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        hasVeilOverlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Velvet Mimic Hero', values: { colorway: 'velvet_mimic', pauldronsTier: 2, openAmount: 0.2, hasRibbon: true, hasVeilOverlay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ivory Compact Mantle', values: { colorway: 'ivory_oracle', pauldronsTier: 1, openAmount: 0.0, hasRibbon: false, hasVeilOverlay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Veil', values: { colorway: 'velvet_mimic', pauldronsTier: 3, openAmount: 0.6, hasRibbon: true, hasVeilOverlay: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Abyssal Maw', values: { colorway: 'abyssal_veil', pauldronsTier: 2, openAmount: 1.0, hasRibbon: true, hasVeilOverlay: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oracle Gossamer Drape', values: { colorway: 'ivory_oracle', pauldronsTier: 1, openAmount: 0.4, hasRibbon: false, hasVeilOverlay: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mimic_filigree_circlet', 'gilded_relic_lantern', 'velvet_oracle_hood', 'arcane_mimic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_mimic', 'ivory_oracle', 'abyssal_veil'], 'velvet_mimic');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const hasVeilOverlay = options.hasVeilOverlay !== undefined ? Boolean(options.hasVeilOverlay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasRibbon, hasVeilOverlay, nightMode, scale: S });

    const PALETTES = {
        velvet_mimic: {
            shawl: '#6E233C', trim: '#3B1728', metal: '#D4A24C',
            veil: '#F0DCE4', ribbon: '#C93B4B', fang: '#FFF6E5', core: '#FF9E2C'
        },
        ivory_oracle: {
            shawl: '#EAE0D0', trim: '#3D4A66', metal: '#DFB656',
            veil: '#E8F2FC', ribbon: '#2F6FD6', fang: '#FFF6E5', core: '#00E5FF'
        },
        abyssal_veil: {
            shawl: '#2E283D', trim: '#1F242C', metal: '#B8C4D0',
            veil: '#C4B4E0', ribbon: '#7B3FA0', fang: '#E8DFCE', core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_mimic;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.04
    });

    const collarHalfW = Math.max(0.20, (clr.collarHalfW || 0.22)) * S;
    const archLiftY = Math.max(0.055, (clr.shoulderArchLiftY || 0.065)) * S;
    const backClearZ = Math.max(0.062, (clr.backClearZ || 0.068)) * S;

    const L = strictLayout({
        S,
        collarHalfW,
        archLiftY,
        backClearZ,
        collarY: 0.02 * S,
        shawlW: collarHalfW * 2.18,
        shawlLen: 0.78 * S,
        veilLen: 0.48 * S,
        broochY: archLiftY * 0.32,
        broochZ: backClearZ + 0.024 * S,
        rBrooch: 0.054 * S,
        rEye: 0.028 * S,
        rFinial: 0.024 * S,
        hemSpanX: collarHalfW * 1.08,
        hasRibbon,
        hasVeilOverlay
    });

    const matShawl = makeMat('mat_shawl_velvet', 'primary_surface', {
        color: pal.shawl, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matTrim = makeMat('mat_shawl_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'leather'
    });
    const matMetal = makeMat('mat_shawl_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRibbon = makeMat('mat_shawl_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.64, metalness: 0.04,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFang = makeMat('mat_mimic_fang', 'organic_skin', {
        color: pal.fang, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matVeil = makeMat('mat_veil_gossamer', 'glass_clear', {
        color: pal.veil, roughness: 0.22, metalness: 0.06,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.DoubleSide
    });
    const matCore = makeMat('mat_mimic_eye', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_shawl_sigil_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: pal.core, transparentBg: false
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.ellipse(0, 0, w * 0.16, h * 0.09, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.ellipse(0, 0, w * 0.045, h * 0.082, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, {
        size: 512, roughness: 0.36, metalness: 0.32, clipCircle: true,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_mimic;
        if (matByName.mat_shawl_velvet) matByName.mat_shawl_velvet.color.set(p.shawl);
        if (matByName.mat_shawl_trim) matByName.mat_shawl_trim.color.set(p.trim);
        if (matByName.mat_shawl_filigree) matByName.mat_shawl_filigree.color.set(p.metal);
        if (matByName.mat_shawl_ribbon) matByName.mat_shawl_ribbon.color.set(p.ribbon);
        if (matByName.mat_mimic_fang) matByName.mat_mimic_fang.color.set(p.fang);
        if (matByName.mat_veil_gossamer) matByName.mat_veil_gossamer.color.set(p.veil);
        if (matByName.mat_mimic_eye) {
            matByName.mat_mimic_eye.color.set(p.core);
            setDayEmissive(matByName.mat_mimic_eye, p.core, 0.28);
            setNightEmissive(matByName.mat_mimic_eye, p.core, 1.55);
        }
    });

    // ---- 1. Rigid Collar Mantle Pivot (Zeroed Rest Pose) ----
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = makeMesh('collar_mount_pad', makeRoundedBox(0.18 * S, 0.095 * S, 0.036 * S, 0.012 * S, 2, 2.4), matTrim);
    mountPad.position.set(0, 0.005 * S, 0.022 * S);
    collarClaspPivot.add(mountPad);

    const archPts = [
        [-L.collarHalfW, -0.022 * S, 0.024 * S],
        [-L.collarHalfW * 0.72, L.archLiftY * 0.68, L.backClearZ * 0.66],
        [-L.collarHalfW * 0.34, L.archLiftY * 0.96, L.backClearZ * 0.96],
        [0, L.archLiftY, L.backClearZ],
        [L.collarHalfW * 0.34, L.archLiftY * 0.96, L.backClearZ * 0.96],
        [L.collarHalfW * 0.72, L.archLiftY * 0.68, L.backClearZ * 0.66],
        [L.collarHalfW, -0.022 * S, 0.024 * S]
    ];
    const archRadii = [0.024 * S, 0.034 * S, 0.040 * S, 0.044 * S, 0.040 * S, 0.034 * S, 0.024 * S];
    const collarArch = markNamedPart(makeMesh('collar_mantle_arch', makeTaperedTube(archPts, archRadii, 22, 10, {
        profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, 1]
    }), matTrim));
    collarClaspPivot.add(collarArch);

    const railPts = archPts.map(([x, y, z]) => [x * 0.97, y + 0.022 * S, z + 0.014 * S]);
    const collarRail = markNamedPart(makeMesh('collar_filigree_rail', makeTaperedTube(railPts, [0.010 * S, 0.013 * S, 0.015 * S, 0.017 * S, 0.015 * S, 0.013 * S, 0.010 * S], 22, 8), matMetal));
    collarClaspPivot.add(collarRail);

    const crestShape = [
        [-0.088 * S, 0.0], [-0.062 * S, 0.048 * S], [-0.028 * S, 0.068 * S],
        [0.0, 0.095 * S], [0.028 * S, 0.068 * S], [0.062 * S, 0.048 * S], [0.088 * S, 0.0]
    ];
    const napeCrest = makeMesh('collar_nape_crest', makeBeveledExtrude(crestShape, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matMetal);
    napeCrest.position.set(0, L.archLiftY + 0.010 * S, L.backClearZ - 0.006 * S);
    collarClaspPivot.add(napeCrest);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const epaulette = makeMesh(`collar_epaulette_${tag}`, makeCurvedPatch(0.145 * S, 0.095 * S, 0.014 * S, 1.4, 0.9, { oval: 0.72 }), matShawl);
        epaulette.position.set(sgn * L.collarHalfW * 0.84, L.archLiftY * 0.24, L.backClearZ * 0.56);
        epaulette.rotation.set(0.22, sgn * 0.42, -sgn * 0.28);
        collarClaspPivot.add(epaulette);

        const finialGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rFinial * 0.55, -0.020 * S], [L.rFinial, -0.004 * S],
            [L.rFinial * 0.92, 0.012 * S], [L.rFinial * 0.42, 0.026 * S], [0, 0.032 * S]
        ], 12);
        const finial = makeMesh(`collar_finial_${tag}`, finialGeo, matMetal);
        finial.position.set(sgn * L.collarHalfW * 0.94, -0.012 * S, 0.036 * S);
        finial.rotation.set(Math.PI * 0.5, 0, -sgn * 0.35);
        collarClaspPivot.add(finial);

        const stud1 = makeMesh(`collar_rivet_${tag}_1`, makeLatheProfile([[0, 0], [0.012 * S, 0.002 * S], [0.010 * S, 0.010 * S], [0, 0.014 * S]], 8), matMetal);
        stud1.position.set(sgn * L.collarHalfW * 0.56, L.archLiftY * 0.84, L.backClearZ * 0.90);
        stud1.rotation.x = Math.PI * 0.5;
        const stud2 = makeMesh(`collar_rivet_${tag}_2`, makeLatheProfile([[0, 0], [0.010 * S, 0.002 * S], [0.008 * S, 0.009 * S], [0, 0.012 * S]], 8), matMetal);
        stud2.position.set(sgn * L.collarHalfW * 0.28, L.archLiftY * 0.98, L.backClearZ * 1.04);
        stud2.rotation.x = Math.PI * 0.5;
        collarClaspPivot.add(stud1, stud2);
    }

    // ---- 2. Ornate Mimic Brooch Clasp (Articulated Jaw + Glowing Arcane Eye) ----
    const broochBack = makeMesh('mimic_brooch_housing', makeLatheProfile([
        [0, -0.018 * S], [L.rBrooch * 0.95, -0.014 * S], [L.rBrooch * 1.06, 0.0],
        [L.rBrooch * 0.96, 0.014 * S], [L.rBrooch * 0.72, 0.018 * S], [0, 0.012 * S]
    ], 16), matMetal);
    broochBack.position.set(0, L.broochY, L.broochZ);
    broochBack.rotation.x = Math.PI * 0.5;
    collarClaspPivot.add(broochBack);

    const mawCavity = makeMesh('mimic_maw_cavity', makeLatheProfile([
        [0, -0.006 * S], [L.rBrooch * 0.70, -0.004 * S], [L.rBrooch * 0.68, 0.008 * S], [0, 0.008 * S]
    ], 14), matTrim);
    mawCavity.position.set(0, L.broochY, L.broochZ + 0.014 * S);
    mawCavity.rotation.x = Math.PI * 0.5;
    collarClaspPivot.add(mawCavity);

    const browPts = [
        [-L.rBrooch * 0.92, 0.004 * S, 0],
        [-L.rBrooch * 0.52, L.rBrooch * 0.58, 0.012 * S],
        [0, L.rBrooch * 0.74, 0.016 * S],
        [L.rBrooch * 0.52, L.rBrooch * 0.58, 0.012 * S],
        [L.rBrooch * 0.92, 0.004 * S, 0]
    ];
    const upperBrow = makeMesh('mimic_upper_brow', makeTaperedTube(browPts, [0.009 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.009 * S], 14, 8), matMetal);
    upperBrow.position.set(0, L.broochY, L.broochZ + 0.016 * S);
    collarClaspPivot.add(upperBrow);

    for (const [i, tx] of [-0.022 * S, 0, 0.022 * S].entries()) {
        const len = i === 1 ? 0.019 * S : 0.015 * S;
        const fang = makeMesh(`mimic_upper_fang_${i + 1}`, makeTaperedTube([[0, 0, 0], [0, -len, 0.005 * S]], [0.0055 * S, 0.0012 * S], 6, 6), matFang);
        fang.position.set(tx, L.broochY + L.rBrooch * 0.44, L.broochZ + 0.024 * S);
        collarClaspPivot.add(fang);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [0, L.broochY, L.broochZ + 0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const eyeOrb = markNamedPart(makeMesh('mimic_eye_core', makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1)), matCore, false));
    eyeOrb.scale.set(1.0, 0.86, 0.68);
    corePivot.add(eyeOrb);

    const mimicJawPivot = markNamedPart(mountPivotAtLocal('mimic_jaw_pivot', collarClaspPivot, [0, L.broochY - L.rBrooch * 0.42, L.broochZ + 0.016 * S], {
        role: 'mimic_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
    }));
    const mimicJawOffset = makeOffsetGroup(mimicJawPivot, 'mimic_jaw_offset', [openAmount * 0.58, 0, 0]);
    const jawPts = [
        [-L.rBrooch * 0.86, L.rBrooch * 0.36, 0],
        [-L.rBrooch * 0.46, -0.006 * S, 0.014 * S],
        [0, -0.016 * S, 0.018 * S],
        [L.rBrooch * 0.46, -0.006 * S, 0.014 * S],
        [L.rBrooch * 0.86, L.rBrooch * 0.36, 0]
    ];
    mimicJawOffset.add(makeMesh('mimic_lower_jaw', makeTaperedTube(jawPts, [0.008 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.008 * S], 14, 8), matMetal));
    for (const [i, tx] of [-0.016 * S, 0.016 * S].entries()) {
        const lFang = makeMesh(`mimic_lower_fang_${i + 1}`, makeTaperedTube([[0, 0, 0], [0, 0.016 * S, -0.003 * S]], [0.005 * S, 0.0012 * S], 6, 6), matFang);
        lFang.position.set(tx, -0.006 * S, 0.012 * S);
        mimicJawOffset.add(lFang);
    }
    const chinDrop = makeMesh('mimic_chin_pendant', makeLatheProfile([
        [0, -0.042 * S], [0.010 * S, -0.024 * S], [0.014 * S, -0.010 * S], [0.007 * S, 0.006 * S], [0, 0.010 * S]
    ], 10), matMetal);
    chinDrop.position.set(0, -0.018 * S, 0.016 * S);
    mimicJawOffset.add(chinDrop);

    // ---- 3. Rigid-Soft Decoupled Skinned Shawl & Veil (cape_pivot -> cape_1..3_bone) ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, L.archLiftY * 0.58, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 35], z: [-15, 15] }
    }));

    const shawlGeo = makeSubdividedSheet(L.shawlW, L.shawlLen, 0.014 * S, {
        centered: false,
        segX: 12,
        segY: 16,
        topWidthRatio: 0.78,
        bottomWidthRatio: 1.24,
        curveZ: (0.055 + openAmount * 0.055) * S,
        slopeZ: (0.062 + openAmount * 0.068) * S,
        wrapCurvX: 0.52,
        pleatAmp: 0.015 * S,
        pleatCount: 5
    });
    const shawlRig = bindAutoSkinByAxis('shawl_main_drape', shawlGeo, matShawl, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
    });
    shawlRig.mesh.receiveShadow = false;
    markNamedPart(shawlRig.mesh);

    for (const bone of shawlRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Ornate Heraldic Sigil Medallion mounted on upper shawl spine (cape_1_bone)
    const sigilPlate = makeMesh('shawl_heraldic_plate', makeLatheProfile([
        [0, -0.008 * S], [0.052 * S, -0.006 * S], [0.056 * S, 0.002 * S], [0.048 * S, 0.010 * S], [0, 0.010 * S]
    ], 16), matMetal);
    sigilPlate.position.set(0, -0.19 * S, 0.042 * S);
    sigilPlate.rotation.x = Math.PI * 0.5;
    shawlRig.bones[0].add(sigilPlate);
    mountSurfaceDecal('shawl_sigil_decal', sigilPlate, matSigilDecal, [0.088 * S, 0.088 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    // Bifurcated Hem Corner Bones (-X = anatomical Left, +X = anatomical Right in back_mount space)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${tag}_bone`, shawlRig.bones[1], [sgn * L.hemSpanX, -L.shawlLen * 0.24, 0.045 * S], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 55], z: [-25, 25] }
        }));
        const weight = makeMesh(`shawl_hem_weight_${tag}`, makeLatheProfile([
            [0, -0.055 * S], [0.012 * S, -0.032 * S], [0.018 * S, -0.012 * S], [0.010 * S, 0.008 * S], [0, 0.014 * S]
        ], 10), matMetal);
        const tassel = makeMesh(`shawl_hem_tassel_${tag}`, makeTaperedTube([[0, -0.048 * S, 0], [0, -0.105 * S, 0.006 * S]], [0.009 * S, 0.003 * S], 6, 6), matRibbon);
        hemBone.add(weight, tassel);
    }

    // ---- 4. Optional Translucent Gossamer Veil Overlay (Structure Knob 1) ----
    if (L.hasVeilOverlay) {
        const veilGeo = makeSubdividedSheet(L.shawlW * 1.06, L.veilLen, 0.006 * S, {
            centered: false,
            segX: 10,
            segY: 12,
            topWidthRatio: 0.80,
            bottomWidthRatio: 1.28,
            curveZ: (0.072 + openAmount * 0.062) * S,
            slopeZ: (0.078 + openAmount * 0.072) * S,
            wrapCurvX: 0.44,
            pleatAmp: 0.018 * S,
            pleatCount: 7
        });
        veilGeo.translate(0, 0.004 * S, 0.018 * S);
        const veilRig = bindAutoSkinByAxis('shawl_veil_overlay', veilGeo, matVeil, {
            boneCount: 3, bonePrefix: 'veil_', axis: 'y', invert: true, pinRoot: true, parent: capePivot, shadow: false
        });
        veilRig.mesh.receiveShadow = false;
        markNamedPart(veilRig.mesh);

        for (const [i, vx] of [-L.collarHalfW * 0.58, 0, L.collarHalfW * 0.58].entries()) {
            const drop = makeMesh(`veil_charm_drop_${i + 1}`, makeLatheProfile([
                [0, -0.036 * S], [0.009 * S, -0.018 * S], [0.011 * S, -0.006 * S], [0, 0.006 * S]
            ], 8), matMetal);
            drop.position.set(vx, L.archLiftY * 0.72, L.backClearZ + 0.022 * S);
            collarClaspPivot.add(drop);
        }
    }

    // ---- 5. Optional Asymmetric Flowing Silk Ribbon on Left (-X) (Structure Knob 2) ----
    if (L.hasRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [-L.collarHalfW * 0.82, L.archLiftY * 0.56, L.backClearZ * 0.86], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-10, 65], z: [-25, 25] }
        }));
        const ribbonPin = makeMesh('ribbon_brooch_pin_l', makeLatheProfile([
            [0, -0.010 * S], [0.024 * S, -0.006 * S], [0.022 * S, 0.008 * S], [0, 0.014 * S]
        ], 10), matMetal);
        ribbonPin.rotation.x = Math.PI * 0.5;
        ribbonPin.position.set(0, 0, 0.012 * S);
        ribbonPivot.add(ribbonPin);

        const ribbonPts = [
            [0, 0, 0.008 * S],
            [-0.035 * S, -0.18 * S, (0.045 + openAmount * 0.04) * S],
            [-0.075 * S, -0.38 * S, (0.082 + openAmount * 0.06) * S],
            [-0.115 * S, -0.58 * S, (0.112 + openAmount * 0.08) * S]
        ];
        const ribbonRig = makeSkinnedTube('asymmetric_veil_ribbon_l', ribbonPts, [0.024 * S, 0.030 * S, 0.034 * S, 0.018 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'ribbon_l_', parent: ribbonPivot, pinRoot: true,
            profile: 'ribbon', aspect: 2.6, normalHint: [0, 0, 1], tubularSeg: 16, radialSeg: 8
        });
        ribbonRig.mesh.receiveShadow = false;
        markNamedPart(ribbonRig.mesh);

        const ribTip = makeMesh('ribbon_tip_charm_l', makeLatheProfile([
            [0, -0.040 * S], [0.010 * S, -0.020 * S], [0.012 * S, -0.006 * S], [0, 0.008 * S]
        ], 8), matMetal);
        ribTip.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(ribTip);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_collar_mantle', type: 'box', parentNode: collarClaspPivot,
        center: [0, L.archLiftY * 0.5, L.backClearZ * 0.75],
        halfExtents: [L.collarHalfW * 1.05, 0.095 * S, 0.075 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_shawl_drape', type: 'box', parentNode: shawlRig.bones[1],
        center: [0, -0.04 * S, 0.06 * S],
        halfExtents: [L.shawlW * 0.52, L.shawlLen * 0.44, 0.08 * S], layer: 'equipment'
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