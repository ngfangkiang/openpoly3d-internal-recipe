// Asset: kitsune_spirit_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-lacquer Japanese Kitsune spirit mask with flip-up forehead hinge, articulated fang jaw, and skinned shrine tassels.
// Knobs: colorway, fitClearance, earHeightRatio, openAmount, hasTasselsAndBells, nightMode, scale.

export const meta = {
    id: 'kitsune_spirit_mask',
    name: 'Kitsune Spirit Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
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
    affordances: ['equippable_face', 'articulated_jaw', 'flip_up_mask', 'spirit_glow'],
    sceneTags: ['kitsune', 'mask', 'wearable', 'feudal_japan', 'face_wear', 'spirit', 'festival'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shrine_vermilion', options: ['shrine_vermilion', 'obsidian_yokai', 'celestial_jade'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        earHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasTasselsAndBells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shrine Vermilion',
            values: { colorway: 'shrine_vermilion', fitClearance: 1.0, earHeightRatio: 1.0, openAmount: 0.0, hasTasselsAndBells: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Festival',
            values: { colorway: 'shrine_vermilion', fitClearance: 0.9, earHeightRatio: 0.75, openAmount: 0.0, hasTasselsAndBells: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Celestial',
            values: { colorway: 'celestial_jade', fitClearance: 1.15, earHeightRatio: 1.3, openAmount: 0.4, hasTasselsAndBells: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Yokai',
            values: { colorway: 'obsidian_yokai', fitClearance: 1.05, earHeightRatio: 1.15, openAmount: 0.8, hasTasselsAndBells: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Shadow',
            values: { colorway: 'obsidian_yokai', fitClearance: 1.0, earHeightRatio: 1.25, openAmount: 0.2, hasTasselsAndBells: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['kitsune_spirit_blade', 'shrine_maiden_ribbon_cape', 'tengu_festival_mask', 'inari_torii_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shrine_vermilion', 'obsidian_yokai', 'celestial_jade'], 'shrine_vermilion');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const earHeightRatio = clamp(options.earHeightRatio, 0.75, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTasselsAndBells = options.hasTasselsAndBells !== undefined ? Boolean(options.hasTasselsAndBells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, earHeightRatio, openAmount, hasTasselsAndBells, nightMode, scale: S });

    const PALETTES = {
        shrine_vermilion: {
            shell: '#FFF6E5',
            trim: '#C93B4B',
            silk: '#9E2434',
            hardware: '#D4A24C',
            wood: '#D2A679',
            glass: '#1E242E',
            core: '#FF9E2C'
        },
        obsidian_yokai: {
            shell: '#2B303A',
            trim: '#C93B4B',
            silk: '#4A1D2E',
            hardware: '#B8C4D0',
            wood: '#6E4726',
            glass: '#141820',
            core: '#FF3B6B'
        },
        celestial_jade: {
            shell: '#EDF4F2',
            trim: '#2D8A7B',
            silk: '#1E5B63',
            hardware: '#D4A24C',
            wood: '#C8A97E',
            glass: '#1A2D33',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shrine_vermilion;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const bridgeZ = Math.max(0.024, clr.bridgeZ || 0.028) * S;
    const templeHalfW = Math.max(0.125, clr.templeHalfW || 0.145) * S;
    const templeLen = Math.max(0.155, clr.templeLen || 0.175) * S;

    const L = strictLayout({
        S,
        bridgeZ,
        templeHalfW,
        templeLen,
        maskW: templeHalfW * 2.06,
        maskH: 0.22 * S,
        shellThick: 0.014 * S,
        flipPivotY: 0.068 * S,
        flipPivotZ: bridgeZ - 0.010 * S,
        domeCenterY: -0.056 * S,
        domeCenterZ: 0.024 * S,
        snoutLen: 0.095 * S,
        earH: 0.145 * S * earHeightRatio,
        earBaseW: 0.056 * S,
        jawPivotY: -0.106 * S,
        jawPivotZ: 0.008 * S,
        jawOpenRad: openAmount * (26 * Math.PI / 180),
        templePivotY: 0.012 * S,
        templePivotZ: bridgeZ - 0.012 * S,
        rGem: 0.016 * S,
        rBell: 0.017 * S,
        rPin: 0.007 * S,
        rCord: 0.0045 * S,
        hasTasselsAndBells: hasTasselsAndBells ? 1 : 0
    });

    const matShell = makeMat('mat_mask_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_mask_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.06, clearcoat: 0.25, clearcoatRoughness: 0.28, aoMode: 'warm'
    });
    const matSilk = makeMat('mat_mask_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_mask_ofuda_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_mask_eye_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matIvory = makeMat('mat_mask_fang_ivory', 'organic_skin', {
        color: '#F5EBD6', roughness: 0.44, metalness: 0.02
    });
    const matCore = makeMat('mat_mask_spirit_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFaceDecal = makeCanvasDecal('mat_mask_kumadori_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Forehead sacred shrine flame & crescent motif
        ctx.strokeStyle = pal.trim;
        ctx.fillStyle = pal.trim;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, h * 0.22, w * 0.075, 0.2 * Math.PI, 0.8 * Math.PI, false);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.quadraticCurveTo(cx + w * 0.045, h * 0.15, cx, h * 0.21);
        ctx.quadraticCurveTo(cx - w * 0.045, h * 0.15, cx, h * 0.08);
        ctx.fill();

        // Symmetrical kumadori cheek & temple flame swirls
        for (const s of [-1, 1]) {
            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.moveTo(cx + s * w * 0.12, h * 0.62);
            ctx.bezierCurveTo(cx + s * w * 0.26, h * 0.56, cx + s * w * 0.36, h * 0.68, cx + s * w * 0.41, h * 0.54);
            ctx.stroke();

            ctx.lineWidth = w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx + s * w * 0.16, h * 0.72);
            ctx.bezierCurveTo(cx + s * w * 0.28, h * 0.70, cx + s * w * 0.34, h * 0.78, cx + s * w * 0.39, h * 0.70);
            ctx.stroke();

            // Gold accent dots along temples
            ctx.fillStyle = pal.hardware;
            ctx.beginPath();
            ctx.arc(cx + s * w * 0.34, h * 0.38, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + s * w * 0.39, h * 0.43, w * 0.012, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 512, transparent: true, alphaTest: 0.25, roughness: 0.38, metalness: 0.08 });

    const matOfudaDecal = makeCanvasDecal('mat_mask_ofuda_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(w * 0.06, h * 0.04, w * 0.88, h * 0.92);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.055;
        ctx.strokeRect(w * 0.13, h * 0.09, w * 0.74, h * 0.82);

        // Sacred seal strokes
        ctx.fillStyle = '#2B303A';
        ctx.font = `bold ${Math.round(w * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('狐', w * 0.5, h * 0.34, w * 0.62);
        ctx.fillText('神', w * 0.5, h * 0.66, w * 0.62);

        // Vermilion hanko stamp
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.82, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 512, transparent: true, alphaTest: 0.3, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shrine_vermilion;
        if (matByName.mat_mask_shell) matByName.mat_mask_shell.color.set(p.shell);
        if (matByName.mat_mask_trim) matByName.mat_mask_trim.color.set(p.trim);
        if (matByName.mat_mask_silk) matByName.mat_mask_silk.color.set(p.silk);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.hardware);
        if (matByName.mat_mask_ofuda_wood) matByName.mat_mask_ofuda_wood.color.set(p.wood);
        if (matByName.mat_mask_eye_glass) matByName.mat_mask_eye_glass.color.set(p.glass);
        if (matByName.mat_mask_spirit_core) {
            matByName.mat_mask_spirit_core.color.set(p.core);
            setDayEmissive(matByName.mat_mask_spirit_core, p.core, 0.22);
            setNightEmissive(matByName.mat_mask_spirit_core, p.core, 1.55);
        }
    });

    // Primary flip-up mask hinge (flips up onto forehead via -X)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.flipPivotY, L.flipPivotZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));

    const maskBodyGroup = makeGroup('mask_body_group');
    frameFlipPivot.add(maskBodyGroup);

    // 1. Primary Sculpted Face Dome
    const domeGeo = makeCurvedPatch(L.maskW, L.maskH, L.shellThick, 2.5 / S, 1.45 / S, { segX: 20, segY: 16, oval: 0.88 });
    const maskFaceDome = markNamedPart(makeMesh('mask_face_dome', domeGeo, matShell));
    maskFaceDome.position.set(0, L.domeCenterY, L.domeCenterZ);
    maskBodyGroup.add(maskFaceDome);

    mountSurfaceDecal('mask_kumadori_markings', maskFaceDome, matFaceDecal, [L.maskW * 0.84, L.maskH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', fitRatio: 0.90
    });

    // 2. Sculpted Fox Snout Bridge (Lofted muzzle protruding along +Z)
    const snoutGeo = makeLoftSurface(
        [
            [0, L.domeCenterY - 0.018 * S, L.domeCenterZ - 0.004 * S],
            [0, L.domeCenterY - 0.025 * S, L.domeCenterZ + L.snoutLen * 0.42],
            [0, L.domeCenterY - 0.036 * S, L.domeCenterZ + L.snoutLen * 0.82],
            [0, L.domeCenterY - 0.044 * S, L.domeCenterZ + L.snoutLen]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.042 * S },
            { t: 0.45, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.032 * S },
            { t: 0.85, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.020 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.011 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const maskSnout = markNamedPart(makeMesh('mask_fox_snout', snoutGeo, matShell));
    maskBodyGroup.add(maskSnout);

    // Glossy obsidian fox nose tip
    const noseTip = markNamedPart(makeMesh('mask_nose_tip', makeSmoothBlob(0.014 * S, { scaleX: 1.15, scaleY: 0.82, scaleZ: 0.95, amp: 0.04 }), matGlass));
    noseTip.position.set(0, L.domeCenterY - 0.043 * S, L.domeCenterZ + L.snoutLen + 0.004 * S);
    maskBodyGroup.add(noseTip);

    // Upper lip vermilion trim ridge
    const lipBridge = makeMesh('mask_upper_lip_trim', makeTaperedTube(
        [
            [-0.042 * S, L.domeCenterY - 0.052 * S, L.domeCenterZ + L.snoutLen * 0.44],
            [0, L.domeCenterY - 0.056 * S, L.domeCenterZ + L.snoutLen * 0.90],
            [0.042 * S, L.domeCenterY - 0.052 * S, L.domeCenterZ + L.snoutLen * 0.44]
        ],
        [0.0045 * S, 0.006 * S, 0.0045 * S],
        12, 8
    ), matTrim);
    maskBodyGroup.add(lipBridge);

    // 3. Sculpted Cheekbones, Upturned Fox Eyes, Brows & Tall Fox Ears (Symmetrical L/R)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        // High-relief cheekbone flare
        const cheek = makeMesh(`mask_cheek_flare_${side}`, makeSmoothBlob(0.042 * S, { scaleX: 1.35, scaleY: 0.76, scaleZ: 0.58, amp: 0.03 }), matShell);
        cheek.position.set(sgn * 0.088 * S, L.domeCenterY - 0.022 * S, L.domeCenterZ + 0.006 * S);
        cheek.rotation.set(0.08, sgn * 0.44, -sgn * 0.22);
        maskBodyGroup.add(cheek);

        // Slanted fox eye recessed dark lens
        const eyeLens = makeMesh(`mask_eye_lens_${side}`, makeSmoothBlob(0.022 * S, { scaleX: 1.45, scaleY: 0.48, scaleZ: 0.35, amp: 0.02 }), matGlass);
        eyeLens.position.set(sgn * 0.056 * S, L.domeCenterY + 0.012 * S, L.domeCenterZ + 0.024 * S);
        eyeLens.rotation.set(-0.08, sgn * 0.28, sgn * 0.28);
        maskBodyGroup.add(eyeLens);

        // Glowing spirit eye slit accent (localized <= 2% surface area)
        const eyeSlit = makeMesh(`mask_eye_glow_${side}`, makeTaperedTube(
            [
                [sgn * 0.038 * S, L.domeCenterY + 0.007 * S, L.domeCenterZ + 0.033 * S],
                [sgn * 0.056 * S, L.domeCenterY + 0.012 * S, L.domeCenterZ + 0.032 * S],
                [sgn * 0.074 * S, L.domeCenterY + 0.018 * S, L.domeCenterZ + 0.025 * S]
            ],
            [0.0022 * S, 0.0038 * S, 0.0020 * S],
            8, 6
        ), matCore, false);
        maskBodyGroup.add(eyeSlit);

        // Vermilion eyeliner rim
        const eyeRim = makeMesh(`mask_eye_rim_${side}`, makeTaperedTube(
            [
                [sgn * 0.030 * S, L.domeCenterY + 0.004 * S, L.domeCenterZ + 0.028 * S],
                [sgn * 0.056 * S, L.domeCenterY + 0.022 * S, L.domeCenterZ + 0.027 * S],
                [sgn * 0.084 * S, L.domeCenterY + 0.024 * S, L.domeCenterZ + 0.017 * S]
            ],
            [0.0045 * S, 0.0065 * S, 0.005 * S],
            12, 8
        ), matTrim);
        maskBodyGroup.add(eyeRim);

        // Sculpted fox brow crest
        const brow = makeMesh(`mask_brow_crest_${side}`, makeTaperedTube(
            [
                [sgn * 0.026 * S, L.domeCenterY + 0.038 * S, L.domeCenterZ + 0.022 * S],
                [sgn * 0.064 * S, L.domeCenterY + 0.054 * S, L.domeCenterZ + 0.018 * S],
                [sgn * 0.098 * S, L.domeCenterY + 0.044 * S, L.domeCenterZ + 0.002 * S]
            ],
            [0.005 * S, 0.0075 * S, 0.004 * S],
            10, 8
        ), matTrim);
        maskBodyGroup.add(brow);

        // Tall sculpted kitsune outer ear (lofted leaf blade rising from upper mask rim)
        const earBaseX = sgn * 0.082 * S;
        const earBaseY = L.domeCenterY + L.maskH * 0.40;
        const earBaseZ = L.domeCenterZ - 0.006 * S;
        const earOuterGeo = makeLoftSurface(
            [
                [earBaseX, earBaseY - 0.012 * S, earBaseZ],
                [earBaseX + sgn * 0.014 * S, earBaseY + L.earH * 0.38, earBaseZ + 0.008 * S],
                [earBaseX + sgn * 0.024 * S, earBaseY + L.earH * 0.78, earBaseZ + 0.014 * S],
                [earBaseX + sgn * 0.030 * S, earBaseY + L.earH, earBaseZ + 0.018 * S]
            ],
            [
                { t: 0.0, profile: 'circle', scaleX: L.earBaseW * 0.62, scaleY: 0.020 * S },
                { t: 0.40, profile: 'circle', scaleX: L.earBaseW * 0.56, scaleY: 0.016 * S },
                { t: 0.80, profile: 'circle', scaleX: L.earBaseW * 0.28, scaleY: 0.011 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.005 * S }
            ],
            { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        const earOuter = markNamedPart(makeMesh(`mask_ear_outer_${side}`, earOuterGeo, matShell));
        maskBodyGroup.add(earOuter);

        // Vermilion inner ear accent panel
        const earInnerGeo = makeLoftSurface(
            [
                [earBaseX + sgn * 0.004 * S, earBaseY + 0.006 * S, earBaseZ + 0.012 * S],
                [earBaseX + sgn * 0.015 * S, earBaseY + L.earH * 0.42, earBaseZ + 0.018 * S],
                [earBaseX + sgn * 0.025 * S, earBaseY + L.earH * 0.80, earBaseZ + 0.021 * S]
            ],
            [
                { t: 0.0, profile: 'circle', scaleX: L.earBaseW * 0.34, scaleY: 0.008 * S },
                { t: 0.50, profile: 'circle', scaleX: L.earBaseW * 0.30, scaleY: 0.007 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.004 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        maskBodyGroup.add(makeMesh(`mask_ear_inner_${side}`, earInnerGeo, matTrim));

        // Brass ear-base collar trim
        const earCollar = makeMesh(`mask_ear_collar_${side}`, makeTaperedTube(
            [
                [earBaseX - sgn * 0.028 * S, earBaseY - 0.006 * S, earBaseZ + 0.008 * S],
                [earBaseX, earBaseY + 0.002 * S, earBaseZ + 0.016 * S],
                [earBaseX + sgn * 0.028 * S, earBaseY - 0.006 * S, earBaseZ + 0.002 * S]
            ],
            [0.005 * S, 0.007 * S, 0.005 * S],
            10, 8
        ), matHardware);
        maskBodyGroup.add(earCollar);
    }

    // 4. Forehead Sacred Crest & Energy Core Gem
    const crestPts = [
        [0, 0.028 * S], [0.018 * S, 0.012 * S], [0.024 * S, -0.006 * S],
        [0.012 * S, -0.022 * S], [0, -0.026 * S], [-0.012 * S, -0.022 * S],
        [-0.024 * S, -0.006 * S], [-0.018 * S, 0.012 * S]
    ];
    const foreheadCrest = markNamedPart(makeMesh('mask_forehead_crest', makeBeveledExtrude(crestPts, 0.010 * S, 0.003 * S, { cornerRadius: 0.004 * S }), matHardware));
    foreheadCrest.position.set(0, L.domeCenterY + 0.068 * S, L.domeCenterZ + 0.016 * S);
    foreheadCrest.rotation.x = -0.18;
    maskBodyGroup.add(foreheadCrest);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', maskBodyGroup, [0, L.domeCenterY + 0.068 * S, L.domeCenterZ + 0.026 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spiritGem = makeMesh('mask_spirit_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    spiritGem.scale.set(0.85, 1.25, 0.55);
    corePivot.add(spiritGem);

    // 5. Back-3/4 Interior Craftsmanship (Velvet brow pad, nose bridge cushion, inner lacquer rim)
    const browPad = makeMesh('mask_inner_brow_pad', makeRoundedBox(L.maskW * 0.54, 0.028 * S, 0.016 * S, 0.007 * S, 2, 2.4), matSilk);
    browPad.position.set(0, L.domeCenterY + 0.056 * S, L.domeCenterZ - 0.010 * S);
    maskBodyGroup.add(browPad);

    const nosePad = makeMesh('mask_inner_nose_pad', makeRoundedBox(0.040 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.4), matSilk);
    nosePad.position.set(0, L.domeCenterY - 0.010 * S, L.domeCenterZ - 0.006 * S);
    maskBodyGroup.add(nosePad);

    // 6. Articulated Lower Fox Jaw (`mask_jaw_pivot`, +X opens downward)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', maskBodyGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const lowerJawGeo = makeLoftSurface(
        [
            [0, 0.002 * S, 0.004 * S],
            [0, -0.012 * S, 0.044 * S],
            [0, -0.022 * S, 0.082 * S],
            [0, -0.024 * S, 0.098 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.022 * S },
            { t: 0.45, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.020 * S },
            { t: 0.85, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.015 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.009 * S }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const lowerJawMesh = markNamedPart(makeMesh('mask_lower_jaw', lowerJawGeo, matShell));
    jawOffset.add(lowerJawMesh);

    const jawInnerPalate = makeMesh('mask_jaw_inner_palate', makeRoundedBox(0.068 * S, 0.012 * S, 0.056 * S, 0.004 * S, 2, 2.3), matTrim);
    jawInnerPalate.position.set(0, -0.004 * S, 0.044 * S);
    jawOffset.add(jawInnerPalate);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        // Stylized ivory fox fangs
        const fang = makeMesh(`mask_jaw_fang_${side}`, makeTaperedTube(
            [
                [sgn * 0.022 * S, -0.008 * S, 0.068 * S],
                [sgn * 0.021 * S, 0.012 * S, 0.072 * S]
            ],
            [0.0065 * S, 0.0018 * S],
            8, 6
        ), matIvory);
        jawOffset.add(fang);

        // Brass jaw hinge rivets
        const hingePin = makeMesh(`mask_jaw_hinge_${side}`, makeRoundedBox(0.014 * S, L.rPin * 2.1, L.rPin * 2.1, 0.003 * S, 2, 2.4), matHardware);
        hingePin.position.set(sgn * 0.070 * S, 0, 0.006 * S);
        jawOffset.add(hingePin);
    }

    // 7. Foldable Temple Arms & Silk Ear-Hook Straps (`temple_l_pivot` +X, `temple_r_pivot` -X)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * (L.templeHalfW - 0.006 * S), L.templePivotY, L.templePivotZ], {
            role: `temple_${side}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
        }));

        // Sculpted brass temple clasp housing
        const clasp = makeMesh(`mask_temple_clasp_${side}`, makeRoundedBox(0.018 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4), matHardware);
        clasp.position.set(0, 0, 0.004 * S);
        templePivot.add(clasp);

        // Curved temple arm extending -Z along ear plane
        const armGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.45],
                [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.85],
                [-sgn * 0.004 * S, -0.028 * S, -L.templeLen]
            ],
            [0.0075 * S, 0.0065 * S, 0.0060 * S, 0.0050 * S],
            14, 8,
            { profile: 'strap', aspect: 1.6 }
        );
        templePivot.add(makeMesh(`mask_temple_arm_${side}`, armGeo, matSilk));

        // Rear brass tension bead near ear hook
        const earBead = makeMesh(`mask_temple_bead_${side}`, makeSmoothBlob(0.009 * S, { scaleX: 0.9, scaleY: 1.1, scaleZ: 1.1, amp: 0.02 }), matHardware);
        earBead.position.set(sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.82);
        templePivot.add(earBead);
    }

    // 8. Structural Toggle: Braided Shrine Cords, Suzu Brass Bells, Skinned Silk Tassels & Asymmetric Ofuda Charm
    if (hasTasselsAndBells) {
        // Forehead braided silk headband cord arching across upper mask rim
        const headCord = makeMesh('mask_shrine_braid_cord', makeTaperedTube(
            [
                [-L.templeHalfW + 0.008 * S, L.domeCenterY + 0.006 * S, L.domeCenterZ - 0.014 * S],
                [-L.templeHalfW * 0.62, L.domeCenterY + 0.088 * S, L.domeCenterZ + 0.008 * S],
                [0, L.domeCenterY + 0.098 * S, L.domeCenterZ + 0.014 * S],
                [L.templeHalfW * 0.62, L.domeCenterY + 0.088 * S, L.domeCenterZ + 0.008 * S],
                [L.templeHalfW - 0.008 * S, L.domeCenterY + 0.006 * S, L.domeCenterZ - 0.014 * S]
            ],
            [L.rCord, L.rCord * 1.2, L.rCord * 1.25, L.rCord * 1.2, L.rCord],
            18, 8
        ), matSilk);
        maskBodyGroup.add(headCord);

        // Watertight lathe profile for traditional brass suzu bell
        const bellProfile = [
            [0, -L.rBell],
            [L.rBell * 0.68, -L.rBell * 0.84],
            [L.rBell, -L.rBell * 0.15],
            [L.rBell * 1.08, 0],
            [L.rBell, L.rBell * 0.15],
            [L.rBell * 0.62, L.rBell * 0.86],
            [0, L.rBell]
        ];

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const anchorX = sgn * (L.templeHalfW - 0.006 * S);
            const anchorY = L.domeCenterY - 0.016 * S;
            const anchorZ = L.domeCenterZ - 0.014 * S;

            // Decorative agemaki temple knot (asymmetric accent: slightly fuller on left)
            const knotScale = side === 'l' ? 1.18 : 0.92;
            const knot = makeMesh(`mask_agemaki_knot_${side}`, makeSmoothBlob(0.014 * S * knotScale, { scaleX: 0.72, scaleY: 1.2, scaleZ: 0.9, amp: 0.06 }), matSilk);
            knot.position.set(anchorX, anchorY, anchorZ);
            maskBodyGroup.add(knot);

            // Brass suzu shrine bell suspended below knot
            const bell = markNamedPart(makeMesh(`mask_suzu_bell_${side}`, makeLatheProfile(bellProfile, 14), matHardware));
            bell.position.set(anchorX, anchorY - 0.024 * S, anchorZ + 0.004 * S);
            maskBodyGroup.add(bell);

            // Hybrid-skinned hanging silk tassel (left slightly longer for artisan asymmetry)
            const tasselLen = (side === 'l' ? 0.135 : 0.115) * S;
            const tasselPivot = markNamedPart(mountPivotAtLocal(`tassel_${side}_pivot`, maskBodyGroup, [anchorX, anchorY - 0.036 * S, anchorZ + 0.004 * S], {
                role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            }));

            const tasselRig = makeSkinnedTube(
                `mask_silk_tassel_${side}`,
                [
                    [0, 0, 0],
                    [sgn * 0.004 * S, -tasselLen * 0.35, -0.004 * S],
                    [sgn * 0.008 * S, -tasselLen * 0.70, -0.006 * S],
                    [sgn * 0.010 * S, -tasselLen, -0.005 * S]
                ],
                [0.005 * S, 0.009 * S, 0.013 * S, 0.010 * S],
                matSilk,
                { boneCount: 3, bonePrefix: `tassel_${side}`, parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8 }
            );

            // Asymmetric wooden shrine ofuda charm on left tassel
            if (side === 'l' && tasselRig && tasselRig.bones && tasselRig.bones[1]) {
                const ofuda = markNamedPart(makeMesh('mask_ofuda_charm', makeRoundedBox(0.028 * S, 0.056 * S, 0.005 * S, 0.0015 * S, 2, 2.2), matWood));
                ofuda.position.set(0.018 * S, -0.024 * S, 0.006 * S);
                ofuda.rotation.set(0.05, 0.22, -0.14);
                tasselRig.bones[1].add(ofuda);

                mountSurfaceDecal('mask_ofuda_seal_decal', ofuda, matOfudaDecal, [0.024 * S, 0.048 * S], {
                    face: '+z', surfaceOffset: 0.0025, fitRatio: 0.90
                });
            }
        }
    }

    // Standard Sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('vfx_status', corePivot, [0, 0, 0.016 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    // Analytical Physics Colliders (OBB / Box envelopes)
    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: frameFlipPivot,
        center: [0, L.domeCenterY + 0.03 * S, L.domeCenterZ + 0.035 * S],
        halfExtents: [L.maskW * 0.52, (L.maskH + L.earH) * 0.42, 0.075 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw', type: 'box', parentNode: jawPivot,
        center: [0, -0.012 * S, 0.048 * S],
        halfExtents: [0.068 * S, 0.026 * S, 0.052 * S],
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