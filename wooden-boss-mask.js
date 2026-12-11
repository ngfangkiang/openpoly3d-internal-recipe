// Asset: wooden_boss_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Ceremonial carved wooden boss mask with articulated jaw, curved war tusks, layered feather crown, and spirit-glow eyes.
export const meta = {
    id: 'wooden_boss_mask',
    name: 'Wooden Boss Mask',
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
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'articulated_jaw', 'tribal_boss_totem'],
    sceneTags: ['mask', 'wooden', 'boss', 'tribal', 'wearable', 'face_wear', 'totem', 'ceremonial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_cedar', options: ['ancient_cedar', 'volcanic_ebony', 'jade_spirit'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        crownPlumeTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasWarTusks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Cedar Boss',
            values: { colorway: 'ancient_cedar', fitClearance: 1.0, crownPlumeTier: 2, hasWarTusks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Carved Mask',
            values: { colorway: 'ancient_cedar', fitClearance: 0.95, crownPlumeTier: 0, hasWarTusks: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Overlord',
            values: { colorway: 'jade_spirit', fitClearance: 1.15, crownPlumeTier: 2, hasWarTusks: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Volcanic Spirit Roar',
            values: { colorway: 'volcanic_ebony', fitClearance: 1.05, crownPlumeTier: 2, hasWarTusks: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Horned Shaman Crest',
            values: { colorway: 'jade_spirit', fitClearance: 1.0, crownPlumeTier: 1, hasWarTusks: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tribal_war_club', 'totem_spirit_staff', 'feathered_war_cape', 'jungle_boss_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeFeatherGeo, makeFaceted, makeSmoothBlob, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_cedar', 'volcanic_ebony', 'jade_spirit'], 'ancient_cedar');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const crownPlumeTier = clampInt(options.crownPlumeTier, 0, 2, 2);
    const hasWarTusks = options.hasWarTusks !== undefined ? Boolean(options.hasWarTusks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownPlumeTier, hasWarTusks, openAmount, nightMode, scale: S });

    const PALETTES = {
        ancient_cedar: {
            wood: '#9C6B3F',
            woodDark: '#5B391E',
            paint: '#C93B4B',
            cream: '#FFF2D6',
            brass: '#D4A24C',
            leather: '#5A3A22',
            tusk: '#EFE3C8',
            glow: '#FF9E2C'
        },
        volcanic_ebony: {
            wood: '#4B3C36',
            woodDark: '#2A211E',
            paint: '#D9542B',
            cream: '#E6D4B8',
            brass: '#C69244',
            leather: '#3E2B22',
            tusk: '#E4D8C4',
            glow: '#FF3B6B'
        },
        jade_spirit: {
            wood: '#6E7A4E',
            woodDark: '#3A462B',
            paint: '#2F9E78',
            cream: '#ECF6E2',
            brass: '#D6B65C',
            leather: '#4E3B26',
            tusk: '#F0EBD8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_cedar;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        maskW: 0.34 * S * fitClearance,
        maskH: 0.36 * S,
        maskThick: 0.036 * S,
        maskFrontZ: (clr.bridgeZ !== undefined ? Math.max(0.028, clr.bridgeZ) : 0.036) * S,
        templeHalfW: (clr.templeHalfW || 0.165) * S,
        templeLen: (clr.templeLen || 0.21) * S,
        eyeX: 0.072 * S * fitClearance,
        eyeY: 0.038 * S,
        jawY: -0.088 * S,
        jawZ: 0.018 * S,
        jawH: 0.115 * S,
        jawW: 0.24 * S * fitClearance,
        crownBaseY: 0.168 * S,
        rGem: 0.026 * S,
        rTusk: 0.016 * S,
        rRivet: 0.009 * S
    });

    const matWood = makeMat('mat_mask_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_mask_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matPaint = makeMat('mat_mask_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.46, metalness: 0.04
    });
    const matCream = makeMat('mat_mask_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_mask_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matTusk = makeMat('mat_mask_tusk', 'organic_skin', {
        color: pal.tusk, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_mask_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matTribalDecal = makeCanvasDecal('mat_mask_tribal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.cream;
        ctx.fillStyle = pal.paint;
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.84, h * 0.72);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.84);
        ctx.lineTo(w * 0.5, h * 0.48);
        ctx.lineTo(w * 0.72, h * 0.84);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.60, h * 0.26);
        ctx.lineTo(w * 0.5, h * 0.40);
        ctx.lineTo(w * 0.40, h * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        for (const sx of [0.22, 0.78]) {
            ctx.beginPath();
            ctx.arc(w * sx, h * 0.42, w * 0.045, 0, Math.PI * 2);
            ctx.fillStyle = pal.cream;
            ctx.fill();
        }
    }, { size: 512, roughness: 0.48, metalness: 0.02, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_cedar;
        if (matByName.mat_mask_wood) matByName.mat_mask_wood.color.set(p.wood);
        if (matByName.mat_mask_wood_dark) matByName.mat_mask_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mask_paint) matByName.mat_mask_paint.color.set(p.paint);
        if (matByName.mat_mask_cream) matByName.mat_mask_cream.color.set(p.cream);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.brass);
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_mask_tusk) matByName.mat_mask_tusk.color.set(p.tusk);
        if (matByName.mat_mask_glow) {
            matByName.mat_mask_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_mask_glow, p.glow, 0.35);
            setNightEmissive(matByName.mat_mask_glow, p.glow, 1.6);
        }
    });

    // ---- 1. Primary Carved Wooden Mask Shell & Rear Comfort Liner ----
    const faceShellGeo = makeCurvedPatch(L.maskW, L.maskH, L.maskThick, 1.38, 0.34, { segX: 14, segY: 12, oval: 0.24 });
    const faceShell = markNamedPart(makeMesh('mask_faceplate_main', faceShellGeo, matWood));
    faceShell.position.set(0, 0.028 * S, L.maskFrontZ);
    animGroup.add(faceShell);

    const innerLinerGeo = makeCurvedPatch(L.maskW * 0.88, L.maskH * 0.88, 0.018 * S, 1.44, 0.36, { segX: 12, segY: 10, oval: 0.26 });
    const innerLiner = makeMesh('mask_inner_liner', innerLinerGeo, matWoodDark);
    innerLiner.position.set(0, 0.028 * S, L.maskFrontZ - 0.018 * S);
    animGroup.add(innerLiner);

    const browPad = makeMesh('mask_leather_pad_brow', makeRoundedBox(0.16 * S * fitClearance, 0.044 * S, 0.022 * S, 0.010 * S, 2, 2.5), matLeather);
    browPad.position.set(0, 0.112 * S, L.maskFrontZ - 0.028 * S);
    animGroup.add(browPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPad = makeMesh(`mask_leather_pad_cheek_${tag}`, makeRoundedBox(0.052 * S, 0.072 * S, 0.022 * S, 0.010 * S, 2, 2.5), matLeather);
        cheekPad.position.set(sgn * 0.098 * S * fitClearance, -0.018 * S, L.maskFrontZ - 0.036 * S);
        cheekPad.rotation.y = sgn * 0.32;
        animGroup.add(cheekPad);

        const cheekFlangePts = [
            [0, -0.088 * S],
            [0.058 * S, -0.068 * S],
            [0.074 * S, 0.010 * S],
            [0.052 * S, 0.095 * S],
            [0.004 * S, 0.108 * S]
        ];
        const cheekFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekFlangePts, 0.024 * S, 0.006 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }));
        const cheekFlange = makeMesh(`mask_cheek_flange_${tag}`, cheekFlangeGeo, matWoodDark);
        cheekFlange.position.set(sgn * (L.maskW * 0.44), 0.018 * S, L.maskFrontZ - 0.026 * S);
        cheekFlange.rotation.y = sgn * 0.46;
        if (sgn < 0) cheekFlange.rotation.z = Math.PI;
        if (sgn < 0) cheekFlange.rotation.x = Math.PI;
        animGroup.add(cheekFlange);

        const warStripe = makeMesh(`mask_cheek_stripe_${tag}`, makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matPaint);
        warStripe.position.set(sgn * 0.112 * S * fitClearance, -0.024 * S, L.maskFrontZ + 0.008 * S);
        warStripe.rotation.set(0, sgn * 0.34, sgn * (idx === 0 ? 0.22 : -0.20));
        animGroup.add(warStripe);

        const warStripeLow = makeMesh(`mask_cheek_stripe_low_${tag}`, makeRoundedBox(0.044 * S, 0.011 * S, 0.011 * S, 0.004 * S, 2, 2.4), matCream);
        warStripeLow.position.set(sgn * 0.106 * S * fitClearance, -0.044 * S, L.maskFrontZ + 0.006 * S);
        warStripeLow.rotation.set(0, sgn * 0.34, sgn * (idx === 0 ? 0.20 : -0.18));
        animGroup.add(warStripeLow);
    }

    // ---- 2. Fierce Sculpted Brow, Totem Nose, Glowing Eyes & Asymmetric Scar ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const browPts = [
            [sgn * 0.014 * S, 0.068 * S, L.maskFrontZ + 0.028 * S],
            [sgn * 0.068 * S * fitClearance, 0.092 * S, L.maskFrontZ + 0.024 * S],
            [sgn * 0.138 * S * fitClearance, 0.108 * S, L.maskFrontZ - 0.004 * S]
        ];
        const browGeo = makeTaperedTube(browPts, [0.020 * S, 0.024 * S, 0.014 * S], 12, 8, { profile: 'd_trim', aspect: 1.25 });
        animGroup.add(markNamedPart(makeMesh(`mask_brow_ridge_${tag}`, browGeo, matWoodDark)));

        const eyeBezelPts = [
            [-0.036 * S, 0.004 * S],
            [-0.014 * S, 0.024 * S],
            [0.032 * S, 0.016 * S],
            [0.036 * S, -0.008 * S],
            [0.006 * S, -0.022 * S],
            [-0.028 * S, -0.014 * S]
        ];
        const eyeBezelGeo = makeBeveledExtrude(eyeBezelPts, 0.024 * S, 0.005 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const eyeBezel = makeMesh(`mask_eye_bezel_${tag}`, eyeBezelGeo, matWoodDark);
        eyeBezel.position.set(sgn * L.eyeX, L.eyeY, L.maskFrontZ + 0.010 * S);
        eyeBezel.rotation.set(0.06, sgn * 0.22, -sgn * 0.26);
        animGroup.add(eyeBezel);

        const eyeGlowGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.65, amp: 0.04, seed: 17 + (sgn > 0 ? 1 : 2) }));
        const eyeGlow = markNamedPart(makeMesh(`mask_eye_glow_${tag}`, eyeGlowGeo, matGlow, false));
        eyeGlow.position.set(sgn * L.eyeX, L.eyeY, L.maskFrontZ + 0.020 * S);
        eyeGlow.rotation.set(0.06, sgn * 0.22, -sgn * 0.26);
        animGroup.add(eyeGlow);

        const browRivet = makeMesh(`mask_brow_rivet_${tag}`, makeRoundedBox(L.rRivet * 2.1, L.rRivet * 2.1, L.rRivet * 1.4, L.rRivet * 0.5, 2, 2.5), matBrass);
        browRivet.position.set(sgn * 0.132 * S * fitClearance, 0.126 * S, L.maskFrontZ - 0.004 * S);
        browRivet.rotation.y = sgn * 0.36;
        animGroup.add(browRivet);
    }

    const noseGeo = makeRoundedBox(0.056 * S, 0.098 * S, 0.052 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.54, taperAnchor: 'bottom' });
    const noseMesh = markNamedPart(makeMesh('mask_nose_bridge', noseGeo, matWood));
    noseMesh.position.set(0, 0.006 * S, L.maskFrontZ + 0.032 * S);
    noseMesh.rotation.x = -0.14;
    animGroup.add(noseMesh);

    const noseRidge = makeMesh('mask_nose_ridge', makeRoundedBox(0.016 * S, 0.072 * S, 0.018 * S, 0.005 * S, 2, 2.4), matPaint);
    noseRidge.position.set(0, 0.014 * S, L.maskFrontZ + 0.052 * S);
    noseRidge.rotation.x = -0.14;
    animGroup.add(noseRidge);

    const noseRingGeo = makeLatheProfile([
        [0.015 * S, -0.005 * S], [0.022 * S, -0.003 * S], [0.022 * S, 0.003 * S], [0.015 * S, 0.005 * S], [0.015 * S, -0.005 * S]
    ], 14);
    const noseRing = makeMesh('mask_nose_ring', noseRingGeo, matBrass);
    noseRing.position.set(0, -0.042 * S, L.maskFrontZ + 0.048 * S);
    noseRing.rotation.x = Math.PI * 0.42;
    animGroup.add(noseRing);

    // Hero Asymmetric Storytelling Accent: Brass repair staple across left brow crack + right ear-ring
    const repairStaple = makeMesh('mask_brow_repair_staple', makeRoundedBox(0.044 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
    repairStaple.position.set(0.088 * S * fitClearance, 0.136 * S, L.maskFrontZ + 0.010 * S);
    repairStaple.rotation.set(0, 0.24, -0.42);
    animGroup.add(repairStaple);

    const earRingLoop = makeMesh('mask_ear_ring_r', makeLatheProfile([
        [0.020 * S, -0.005 * S], [0.027 * S, -0.003 * S], [0.027 * S, 0.003 * S], [0.020 * S, 0.005 * S], [0.020 * S, -0.005 * S]
    ], 14), matBrass);
    earRingLoop.position.set(-L.maskW * 0.52, -0.048 * S, L.maskFrontZ - 0.032 * S);
    earRingLoop.rotation.set(Math.PI * 0.5, 0.35, 0);
    animGroup.add(earRingLoop);

    const browDecal = mountSurfaceDecal('mask_brow_decal', faceShell, matTribalDecal, [0.16 * S, 0.095 * S], {
        face: '+z',
        surfaceOffset: 0.0048,
        offsetUV: [0, 0.112 * S],
        conformToSurface: 'auto'
    });
    if (browDecal) browDecal.renderOrder = 2;

    // ---- 3. Recessed Mouth Cavity & Upper Boss Teeth ----
    const mouthCavity = makeMesh('mask_mouth_cavity', makeRoundedBox(L.jawW * 0.78, 0.068 * S, 0.042 * S, 0.012 * S, 2, 2.4), matWoodDark);
    mouthCavity.position.set(0, L.jawY + 0.012 * S, L.maskFrontZ - 0.002 * S);
    animGroup.add(mouthCavity);

    for (const [idx, tx] of [-0.064, -0.022, 0.022, 0.064].entries()) {
        const isFang = idx === 0 || idx === 3;
        const tH = (isFang ? 0.034 : 0.022) * S;
        const toothGeo = makeTaperedTube([[0, 0, 0], [0, -tH, 0.006 * S]], [0.012 * S, 0.003 * S], 6, 6);
        const tooth = makeMesh(`mask_tooth_upper_${idx + 1}`, toothGeo, matTusk);
        tooth.position.set(tx * S * fitClearance, L.jawY + 0.034 * S, L.maskFrontZ + 0.018 * S - Math.abs(tx) * 0.16 * S);
        animGroup.add(tooth);
    }

    // ---- 4. Articulated Boss Lower Jaw (`mask_jaw_pivot` -> `mask_jaw_offset`) ----
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawY, L.jawZ], {
        role: 'mask_jaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [openAmount * (26 * Math.PI / 180), 0, 0] });

    const jawShellGeo = makeCurvedPatch(L.jawW, L.jawH, 0.032 * S, 1.48, 0.25, { segX: 12, segY: 8, oval: 0.20 });
    const jawShell = markNamedPart(makeMesh('mask_jaw_shell', jawShellGeo, matWood));
    jawShell.position.set(0, -L.jawH * 0.36, L.maskFrontZ - L.jawZ + 0.006 * S);
    jawOffset.add(jawShell);

    const chinCrest = makeMesh('mask_chin_crest', makeRoundedBox(0.088 * S, 0.064 * S, 0.036 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.72, taperAnchor: 'top' }), matWoodDark);
    chinCrest.position.set(0, -L.jawH * 0.78, L.maskFrontZ - L.jawZ + 0.016 * S);
    jawOffset.add(chinCrest);

    const chinPaintDot = makeMesh('mask_chin_sigil', makeRoundedBox(0.036 * S, 0.028 * S, 0.012 * S, 0.005 * S, 2, 2.4), matPaint);
    chinPaintDot.position.set(0, -L.jawH * 0.72, L.maskFrontZ - L.jawZ + 0.032 * S);
    jawOffset.add(chinPaintDot);

    for (const [idx, tx] of [-0.052, -0.018, 0.018, 0.052].entries()) {
        const isFang = idx === 0 || idx === 3;
        const tH = (isFang ? 0.030 : 0.020) * S;
        const lToothGeo = makeTaperedTube([[0, 0, 0], [0, tH, 0.005 * S]], [0.011 * S, 0.003 * S], 6, 6);
        const lTooth = makeMesh(`mask_tooth_lower_${idx + 1}`, lToothGeo, matTusk);
        lTooth.position.set(tx * S * fitClearance, -0.028 * S, L.maskFrontZ - L.jawZ + 0.014 * S - Math.abs(tx) * 0.15 * S);
        jawOffset.add(lTooth);
    }

    if (hasWarTusks) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tuskPts = [
                [sgn * 0.092 * S * fitClearance, -0.044 * S, L.maskFrontZ - L.jawZ + 0.004 * S],
                [sgn * 0.132 * S * fitClearance, -0.022 * S, L.maskFrontZ - L.jawZ + 0.054 * S],
                [sgn * 0.148 * S * fitClearance, 0.038 * S, L.maskFrontZ - L.jawZ + 0.072 * S],
                [sgn * 0.136 * S * fitClearance, 0.088 * S, L.maskFrontZ - L.jawZ + 0.056 * S]
            ];
            const tuskGeo = makeTaperedTube(tuskPts, [L.rTusk * 1.15, L.rTusk * 0.95, L.rTusk * 0.58, 0.003 * S], 14, 8);
            jawOffset.add(markNamedPart(makeMesh(`mask_war_tusk_${tag}`, tuskGeo, matTusk)));

            const collarGeo = makeLatheProfile([
                [0, -0.012 * S], [L.rTusk * 1.38, -0.012 * S], [L.rTusk * 1.46, 0], [L.rTusk * 1.38, 0.012 * S], [0, 0.012 * S]
            ], 12);
            const collar = makeMesh(`mask_tusk_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(sgn * 0.104 * S * fitClearance, -0.038 * S, L.maskFrontZ - L.jawZ + 0.020 * S);
            collar.rotation.set(0.92, 0, -sgn * 0.56);
            jawOffset.add(collar);
        }
    }

    // ---- 5. Ceremonial Boss Crown, Horns, Layered Feathers, Forehead Core & Tassels ----
    if (crownPlumeTier >= 1) {
        const crownPts = [
            [-0.142 * S * fitClearance, 0],
            [-0.118 * S * fitClearance, 0.054 * S],
            [-0.052 * S * fitClearance, 0.074 * S],
            [0, 0.096 * S],
            [0.052 * S * fitClearance, 0.074 * S],
            [0.118 * S * fitClearance, 0.054 * S],
            [0.142 * S * fitClearance, 0]
        ];
        const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.032 * S, 0.007 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }));
        const crownBase = markNamedPart(makeMesh('mask_crown_crest', crownBaseGeo, matWoodDark));
        crownBase.position.set(0, L.crownBaseY, L.maskFrontZ - 0.012 * S);
        crownBase.rotation.x = -0.12;
        animGroup.add(crownBase);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornPts = [
                [sgn * 0.098 * S * fitClearance, L.crownBaseY + 0.024 * S, L.maskFrontZ - 0.010 * S],
                [sgn * 0.168 * S * fitClearance, L.crownBaseY + 0.078 * S, L.maskFrontZ - 0.024 * S],
                [sgn * 0.214 * S * fitClearance, L.crownBaseY + 0.158 * S, L.maskFrontZ - 0.004 * S],
                [sgn * 0.194 * S * fitClearance, L.crownBaseY + 0.214 * S, L.maskFrontZ + 0.028 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.024 * S, 0.018 * S, 0.011 * S, 0.003 * S], 14, 8);
            animGroup.add(markNamedPart(makeMesh(`mask_crown_horn_${tag}`, hornGeo, matTusk)));

            const hornBand = makeMesh(`mask_horn_band_${tag}`, makeRoundedBox(0.034 * S, 0.022 * S, 0.034 * S, 0.006 * S, 2, 2.4), matBrass);
            hornBand.position.set(sgn * 0.114 * S * fitClearance, L.crownBaseY + 0.036 * S, L.maskFrontZ - 0.014 * S);
            hornBand.rotation.z = -sgn * 0.62;
            animGroup.add(hornBand);
        }

        const featherConfigs = crownPlumeTier >= 2
            ? [
                { id: 'center', fanZ: 0.02, len: 0.25 * S, w: 0.068 * S, mat: matPaint, xOff: 0, zOff: -0.012 * S },
                { id: 'mid_l', fanZ: -0.34, len: 0.21 * S, w: 0.058 * S, mat: matCream, xOff: 0.044 * S, zOff: -0.018 * S },
                { id: 'mid_r', fanZ: 0.36, len: 0.21 * S, w: 0.058 * S, mat: matCream, xOff: -0.044 * S, zOff: -0.018 * S },
                { id: 'outer_l', fanZ: -0.68, len: 0.17 * S, w: 0.050 * S, mat: matPaint, xOff: 0.084 * S, zOff: -0.026 * S },
                { id: 'outer_r', fanZ: 0.70, len: 0.17 * S, w: 0.050 * S, mat: matPaint, xOff: -0.084 * S, zOff: -0.026 * S }
            ]
            : [
                { id: 'center', fanZ: 0.03, len: 0.22 * S, w: 0.062 * S, mat: matPaint, xOff: 0, zOff: -0.012 * S },
                { id: 'side_l', fanZ: -0.44, len: 0.18 * S, w: 0.052 * S, mat: matCream, xOff: 0.052 * S, zOff: -0.020 * S },
                { id: 'side_r', fanZ: 0.46, len: 0.18 * S, w: 0.052 * S, mat: matCream, xOff: -0.052 * S, zOff: -0.020 * S }
            ];

        for (const fc of featherConfigs) {
            const fGroup = makeGroup(`mask_feather_mount_${fc.id}`);
            fGroup.position.set(fc.xOff * fitClearance, L.crownBaseY + 0.048 * S, L.maskFrontZ + fc.zOff);
            fGroup.rotation.set(-0.22 + (rand() - 0.5) * 0.06, 0, fc.fanZ + (rand() - 0.5) * 0.05);
            const fGeo = makeFeatherGeo(fc.len, fc.w, 0.012 * S, {
                segL: 6, ringPts: 6, droop: 0.028 * S, side: fc.xOff < 0 ? 'r' : 'l', style: 'plume_phoenix'
            });
            const fMesh = makeMesh(`mask_feather_${fc.id}`, fGeo, fc.mat);
            fMesh.rotation.x = -Math.PI * 0.5;
            const quillSocket = makeMesh(`mask_quill_socket_${fc.id}`, makeRoundedBox(0.020 * S, 0.026 * S, 0.020 * S, 0.005 * S, 2, 2.4), matBrass);
            quillSocket.position.set(0, 0.010 * S, 0);
            fGroup.add(fMesh, quillSocket);
            animGroup.add(fGroup);
        }
    }

    if (crownPlumeTier >= 2) {
        const bezelGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rGem * 1.48, -0.012 * S], [L.rGem * 1.62, 0.004 * S],
            [L.rGem * 1.24, 0.016 * S], [L.rGem * 0.92, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const bezel = makeMesh('mask_forehead_bezel', bezelGeo, matBrass);
        bezel.position.set(0, L.crownBaseY + 0.036 * S, L.maskFrontZ + 0.010 * S);
        bezel.rotation.x = Math.PI * 0.5 - 0.12;
        animGroup.add(bezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownBaseY + 0.036 * S, L.maskFrontZ + 0.022 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
        gemGeo.scale(0.82, 1.25, 0.68);
        corePivot.add(markNamedPart(makeMesh('mask_spirit_gem', gemGeo, matGlow, false)));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tasselAnchor = [sgn * (L.maskW * 0.48), -0.068 * S, L.maskFrontZ - 0.036 * S];
            const tasselPts = [
                [0, 0, 0],
                [sgn * 0.014 * S, -0.062 * S, -0.006 * S],
                [sgn * 0.024 * S, -0.126 * S, -0.010 * S],
                [sgn * 0.018 * S, -0.184 * S, -0.006 * S]
            ];
            const tasselRig = makeSkinnedTube(`mask_tassel_${tag}`, tasselPts, [0.010 * S, 0.008 * S, 0.011 * S, 0.004 * S], matCream, {
                boneCount: 3,
                bonePrefix: `tassel_${tag}`,
                parent: animGroup,
                pinRoot: true,
                tubularSeg: 10,
                radialSeg: 6
            });
            tasselRig.group.position.set(tasselAnchor[0], tasselAnchor[1], tasselAnchor[2]);

            const bead = makeMesh(`mask_tassel_bead_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5), matPaint);
            bead.position.set(0, -0.022 * S, 0);
            tasselRig.bones[1].add(bead);
        }
    }

    // ---- 6. Articulated Temple Hinge Straps (`temple_l/r_pivot`) for Host Fit & Back-3/4 Polish ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`mask_temple_hinge_${tag}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4), matBrass);
        hingeKnuckle.position.set(sgn * L.templeHalfW, 0.028 * S, L.maskFrontZ - 0.034 * S);
        animGroup.add(hingeKnuckle);

        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, 0.028 * S, L.maskFrontZ - 0.038 * S], {
            role: 'temple_strap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 75] : [-75, 0] }
        }));

        const strapPts = [
            [0, 0, 0],
            [sgn * 0.010 * S, 0.006 * S, -L.templeLen * 0.45],
            [sgn * 0.004 * S, -0.008 * S, -L.templeLen * 0.88],
            [-sgn * 0.042 * S, -0.018 * S, -L.templeLen]
        ];
        const strapGeo = makeTaperedTube(strapPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 6, {
            profile: 'strap', aspect: 0.42, normalHint: [sgn, 0, 0]
        });
        templePivot.add(markNamedPart(makeMesh(`mask_temple_strap_${tag}`, strapGeo, matLeather)));

        const buckleTab = makeMesh(`mask_strap_buckle_${tag}`, makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
        buckleTab.position.set(-sgn * 0.038 * S, -0.018 * S, -L.templeLen + 0.004 * S);
        templePivot.add(buckleTab);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });
    addSocket('mouth_fx', jawOffset, [0, 0.008 * S, L.maskFrontZ - L.jawZ + 0.038 * S], [0, 0, 0], {
        accepts: ['vfx_breath', 'vfx_status']
    });

    addCollider({
        name: 'col_mask_face',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.032 * S, L.maskFrontZ - 0.010 * S],
        halfExtents: [L.maskW * 0.54, L.maskH * 0.52, 0.068 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw',
        type: 'box',
        parentNode: jawPivot,
        center: [0, -L.jawH * 0.42, L.maskFrontZ - L.jawZ + 0.024 * S],
        halfExtents: [L.jawW * 0.56, L.jawH * 0.54, 0.056 * S],
        layer: 'equipment'
    });
    if (crownPlumeTier >= 1) {
        addCollider({
            name: 'col_mask_crown',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.crownBaseY + 0.14 * S, L.maskFrontZ - 0.012 * S],
            halfExtents: [0.22 * S * fitClearance, 0.14 * S, 0.064 * S],
            layer: 'equipment'
        });
    }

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