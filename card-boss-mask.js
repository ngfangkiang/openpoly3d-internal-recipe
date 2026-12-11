// Asset: card_boss_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Curved lacquered faceplate, articulated jaw, foldable temples, fanned card crown, asymmetric monocle & skinned tassel

export const meta = {
    id: 'card_boss_mask',
    name: 'Card Boss Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'card_boss', 'wearable', 'face_wear', 'fantasy', 'playing_card'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spade_sovereign', options: ['spade_sovereign', 'crimson_queen', 'gilded_joker'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCardFan: { type: 'boolean', group: 'structure', default: true },
        hasJesterCharm: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spade Sovereign', values: { colorway: 'spade_sovereign', fitClearance: 1.0, scale: 1.0, hasCardFan: true, hasJesterCharm: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Sleek Visage', values: { colorway: 'spade_sovereign', fitClearance: 0.9, scale: 0.85, hasCardFan: false, hasJesterCharm: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Gilded Joker', values: { colorway: 'gilded_joker', fitClearance: 1.15, scale: 1.2, hasCardFan: true, hasJesterCharm: true, openAmount: 0.6, nightMode: false } },
        night_or_state: { label: 'Crimson Night Grin', values: { colorway: 'crimson_queen', fitClearance: 1.05, scale: 1.0, hasCardFan: true, hasJesterCharm: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Royal Court Mask', values: { colorway: 'crimson_queen', fitClearance: 1.0, scale: 1.05, hasCardFan: true, hasJesterCharm: false, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['royal_card_scepter', 'jester_boss_cape', 'ace_spade_blade', 'velvet_card_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeCurvedPatch, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spade_sovereign', 'crimson_queen', 'gilded_joker'], 'spade_sovereign');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasCardFan = options.hasCardFan !== undefined ? Boolean(options.hasCardFan) : true;
    const hasJesterCharm = options.hasJesterCharm !== undefined ? Boolean(options.hasJesterCharm) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasCardFan, hasJesterCharm, openAmount, nightMode });

    const PALETTES = {
        spade_sovereign: {
            face: '#FFF6E5', trim: '#232730', leather: '#4B3224',
            gold: '#D4A24C', steel: '#3A414A', core: '#00E5FF',
            suitChar: '\u2660', suitColor: '#1E222B', rankChar: 'A'
        },
        crimson_queen: {
            face: '#F7EFE6', trim: '#7A1F2E', leather: '#4D262B',
            gold: '#E0AE52', steel: '#463A42', core: '#FF3B6B',
            suitChar: '\u2665', suitColor: '#C93B4B', rankChar: 'Q'
        },
        gilded_joker: {
            face: '#2E2A3B', trim: '#4F2D7F', leather: '#3B283A',
            gold: '#E5B85B', steel: '#525964', core: '#FF9E2C',
            suitChar: '\u2666', suitColor: '#D9483B', rankChar: 'J'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spade_sovereign;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        templeHalfW: (clr.templeHalfW || 0.168) * S * fitClearance,
        templeLen: (clr.templeLen || 0.195) * S,
        maskW: 0.305 * S * fitClearance,
        maskH: 0.215 * S,
        maskThick: 0.018 * S,
        maskFrontZ: 0.028 * S,
        eyeX: 0.068 * S * fitClearance,
        eyeY: 0.022 * S,
        jawY: -0.068 * S,
        jawZ: -0.010 * S,
        jawW: 0.225 * S * fitClearance,
        jawH: 0.115 * S,
        browTopY: 0.118 * S,
        cardW: 0.088 * S,
        cardH: 0.128 * S,
        cardD: 0.010 * S,
        jawOpenRad: (openAmount * 24 * Math.PI) / 180
    });

    const matFace = makeMat('mat_mask_porcelain', 'primary_surface', {
        color: pal.face, roughness: 0.42, metalness: 0.04, clearcoat: 0.28, clearcoatRoughness: 0.24
    });
    const matTrim = makeMat('mat_mask_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_mask_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGold = makeMat('mat_mask_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_mask_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLens = makeMat('mat_mask_lens', 'glass_clear', {
        color: '#19222E', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matCore = makeMat('mat_mask_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCardDecal = makeCanvasDecal('mat_card_face_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF9EE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.strokeStyle = pal.suitColor;
        ctx.lineWidth = w * 0.015;
        ctx.strokeRect(w * 0.12, h * 0.11, w * 0.76, h * 0.78);
        ctx.fillStyle = pal.suitColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.42)}px Georgia, serif`;
        ctx.fillText(pal.suitChar, w * 0.50, h * 0.52, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.17)}px Georgia, serif`;
        ctx.fillText(pal.rankChar, w * 0.24, h * 0.21, w * 0.22);
        ctx.fillText(pal.rankChar, w * 0.76, h * 0.80, w * 0.22);
    }, {
        width: 256, height: 384, roughness: 0.46, metalness: 0.04, transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spade_sovereign;
        if (matByName.mat_mask_porcelain) matByName.mat_mask_porcelain.color.set(p.face);
        if (matByName.mat_mask_trim) matByName.mat_mask_trim.color.set(p.trim);
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_mask_gold) matByName.mat_mask_gold.color.set(p.gold);
        if (matByName.mat_mask_steel) matByName.mat_mask_steel.color.set(p.steel);
        if (matByName.mat_mask_core) {
            matByName.mat_mask_core.color.set(p.core);
            setDayEmissive(matByName.mat_mask_core, p.core, 0.35);
            setNightEmissive(matByName.mat_mask_core, p.core, 1.45);
        }
    });

    // 1. Primary Upper Faceplate + Padded Back Liner
    const upperShell = markNamedPart(makeMesh(
        'mask_upper_shell',
        makeCurvedPatch(L.maskW, L.maskH, L.maskThick, 0.052 * S, 0.022 * S, { segX: 16, segY: 12, oval: 0.34 }),
        matFace
    ));
    upperShell.position.set(0, 0.015 * S, L.maskFrontZ);
    animGroup.add(upperShell);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.maskW * 0.90, L.maskH * 0.88, 0.010 * S, 0.048 * S, 0.018 * S, { segX: 12, segY: 8, oval: 0.32 }),
        matLeather
    );
    innerLiner.position.set(0, 0.015 * S, L.maskFrontZ - 0.012 * S);
    animGroup.add(innerLiner);

    // Ornate Brow Filigree Arch
    const browPts = [
        [-L.maskW * 0.46, 0.068 * S, L.maskFrontZ - 0.036 * S],
        [-L.maskW * 0.24, 0.102 * S, L.maskFrontZ - 0.002 * S],
        [0, 0.118 * S, L.maskFrontZ + 0.014 * S],
        [L.maskW * 0.24, 0.102 * S, L.maskFrontZ - 0.002 * S],
        [L.maskW * 0.46, 0.068 * S, L.maskFrontZ - 0.036 * S]
    ];
    const browRidge = markNamedPart(makeMesh(
        'mask_brow_ridge',
        makeTaperedTube(browPts, [0.009 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.009 * S], 18, 8, { profile: 'd_trim' }),
        matGold
    ));
    animGroup.add(browRidge);

    // Sculpted Nasal Diamond Crest
    const nosePts = [
        [0, 0.062 * S], [0.022 * S, 0.010 * S], [0, -0.042 * S], [-0.022 * S, 0.010 * S]
    ];
    const noseCrest = makeMesh('mask_nose_crest', makeBeveledExtrude(nosePts, 0.016 * S, 0.004 * S, { bevelSegments: 2 }), matGold);
    noseCrest.position.set(0, 0.006 * S, L.maskFrontZ + 0.006 * S);
    animGroup.add(noseCrest);

    // Sculpted Cheekbone Card-Corner Wings & Recessed Boss Eyes
    const cheekWingPts = [
        [0, -0.024 * S], [0.056 * S, -0.014 * S], [0.072 * S, 0.024 * S], [0.022 * S, 0.034 * S], [-0.006 * S, 0.008 * S]
    ];
    const eyeFramePts = [
        [-0.044 * S, 0.004 * S], [-0.016 * S, 0.024 * S], [0.042 * S, 0.012 * S], [0.018 * S, -0.020 * S], [-0.028 * S, -0.016 * S]
    ];
    const eyePupilPts = [
        [0, 0.015 * S], [0.012 * S, 0], [0, -0.015 * S], [-0.012 * S, 0]
    ];

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const wing = makeMesh(
            `mask_cheek_wing_${tag}`,
            makeBeveledExtrude(cheekWingPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }),
            matGold
        );
        wing.position.set(sgn * L.maskW * 0.36, -0.018 * S, L.maskFrontZ - 0.026 * S);
        wing.rotation.set(0.06, sgn * -0.58, sgn * 0.14);
        if (sgn < 0) wing.rotation.z = -0.14;
        animGroup.add(wing);

        const eyeGroup = makeGroup(`eye_cluster_${tag}`);
        eyeGroup.position.set(sgn * L.eyeX, L.eyeY, L.maskFrontZ - 0.004 * S);
        eyeGroup.rotation.set(-0.04, sgn * -0.24, sgn * -0.16);
        animGroup.add(eyeGroup);

        const eyeFrame = makeMesh(`eye_frame_${tag}`, makeBeveledExtrude(eyeFramePts, 0.016 * S, 0.004 * S, { bevelSegments: 2 }), matTrim);
        const eyeLens = makeMesh(`eye_lens_${tag}`, makeRoundedBox(0.056 * S, 0.030 * S, 0.010 * S, 0.005 * S, 2, 2.3), matLens, false);
        eyeLens.position.set(0, 0.002 * S, 0.007 * S);
        const eyeGlow = makeMesh(`eye_glow_${tag}`, makeBeveledExtrude(eyePupilPts, 0.006 * S, 0.002 * S, { bevelSegments: 1 }), matCore, false);
        eyeGlow.position.set(0, 0.002 * S, 0.002 * S);
        eyeGroup.add(eyeFrame, eyeLens, eyeGlow);

        const browStud = makeMesh(`brow_stud_${tag}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGold);
        browStud.position.set(sgn * L.eyeX * 1.15, 0.076 * S, L.maskFrontZ - 0.004 * S);
        browStud.rotation.set(0, sgn * -0.28, Math.PI * 0.25);
        animGroup.add(browStud);
    }

    // 2. Articulated Boss Jaw (`mask_jaw_pivot` -> `mask_jaw_offset`)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawY, L.jawZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const jawPlate = markNamedPart(makeMesh(
        'mask_jaw_plate',
        makeCurvedPatch(L.jawW, L.jawH, 0.016 * S, 0.044 * S, 0.016 * S, { segX: 12, segY: 8, oval: 0.40 }),
        matFace
    ));
    jawPlate.position.set(0, -0.032 * S, 0.036 * S);
    jawOffset.add(jawPlate);

    const jawLiner = makeMesh(
        'mask_jaw_liner',
        makeCurvedPatch(L.jawW * 0.88, L.jawH * 0.84, 0.010 * S, 0.040 * S, 0.014 * S, { segX: 10, segY: 6, oval: 0.36 }),
        matLeather
    );
    jawLiner.position.set(0, -0.032 * S, 0.026 * S);
    jawOffset.add(jawLiner);

    const grinPts = [
        [-0.068 * S, -0.008 * S, 0.024 * S],
        [-0.036 * S, -0.024 * S, 0.043 * S],
        [0, -0.028 * S, 0.049 * S],
        [0.036 * S, -0.024 * S, 0.043 * S],
        [0.068 * S, -0.008 * S, 0.024 * S]
    ];
    const grinTrim = makeMesh('mask_jaw_grin_trim', makeTaperedTube(grinPts, [0.007 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.007 * S], 14, 8), matGold);
    const grinGlow = makeMesh('mask_jaw_grin_glow', makeTaperedTube(grinPts, [0.004 * S, 0.006 * S, 0.006 * S, 0.006 * S, 0.004 * S], 12, 6), matCore, false);
    grinGlow.position.set(0, 0.007 * S, -0.004 * S);
    jawOffset.add(grinTrim, grinGlow);

    const fangPts = [[0, 0], [0.012 * S, 0], [0.004 * S, -0.026 * S]];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const jawHinge = makeMesh(`jaw_hinge_cap_${tag}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 8), matSteel);
        jawHinge.rotation.z = Math.PI * 0.5;
        jawHinge.position.set(sgn * L.jawW * 0.48, 0, -0.002 * S);
        jawOffset.add(jawHinge);

        const fang = makeMesh(`jaw_fang_${tag}`, makeBeveledExtrude(fangPts, 0.008 * S, 0.002 * S, { bevelSegments: 1 }), matGold);
        fang.position.set(sgn * 0.042 * S, -0.008 * S, 0.042 * S);
        fang.rotation.set(0, sgn * -0.22, sgn * 0.12);
        jawOffset.add(fang);
    }

    // 3. Central Crown Gem (`core_pivot`) + Optional Fanned Playing-Card Crown (`hasCardFan`)
    const crownBezel = makeMesh('crown_gem_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4), matGold);
    crownBezel.position.set(0, L.browTopY + 0.012 * S, L.maskFrontZ + 0.004 * S);
    crownBezel.rotation.z = Math.PI * 0.25;
    animGroup.add(crownBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browTopY + 0.012 * S, L.maskFrontZ + 0.020 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('crown_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    corePivot.add(coreGem);

    if (hasCardFan) {
        const crownSpikePts = [
            [-0.075 * S, 0], [-0.052 * S, 0.062 * S], [-0.022 * S, 0.022 * S],
            [0, 0.088 * S], [0.022 * S, 0.022 * S], [0.052 * S, 0.062 * S], [0.075 * S, 0]
        ];
        const crownCrest = markNamedPart(makeMesh(
            'crown_royal_spikes',
            makeBeveledExtrude(crownSpikePts, 0.016 * S, 0.004 * S, { bevelSegments: 2 }),
            matGold
        ));
        crownCrest.position.set(0, L.browTopY - 0.006 * S, L.maskFrontZ - 0.008 * S);
        crownCrest.rotation.x = -0.14;
        animGroup.add(crownCrest);

        // Asymmetric 3-card royal fan rising behind the crown spikes
        const fanConfigs = [
            { id: 'left', x: -0.062 * S, y: L.browTopY + 0.066 * S, z: L.maskFrontZ - 0.028 * S, rz: 0.34, ry: 0.16 },
            { id: 'center', x: 0.008 * S, y: L.browTopY + 0.082 * S, z: L.maskFrontZ - 0.018 * S, rz: -0.06, ry: -0.04 },
            { id: 'right', x: 0.074 * S, y: L.browTopY + 0.058 * S, z: L.maskFrontZ - 0.032 * S, rz: -0.44, ry: -0.20 }
        ];
        for (const fc of fanConfigs) {
            const cardHolder = makeGroup(`crown_card_holder_${fc.id}`);
            cardHolder.position.set(fc.x, fc.y, fc.z);
            cardHolder.rotation.set(-0.12, fc.ry, fc.rz);
            animGroup.add(cardHolder);

            const cardBody = makeMesh(
                `crown_card_${fc.id}`,
                makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.006 * S, 2, 2.3),
                matGold
            );
            cardHolder.add(cardBody);

            mountSurfaceDecal(
                `crown_card_decal_${fc.id}`,
                cardBody,
                matCardDecal,
                [L.cardW * 0.88, L.cardH * 0.88],
                { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardHolder }
            );
        }
    }

    // 4. Optional Asymmetric Boss Monocle & Skinned Velvet Tassel (`hasJesterCharm`, Left Cheek `+X`)
    if (hasJesterCharm) {
        const monocleRing = makeMesh('jester_monocle_ring', new THREE.TorusGeometry(0.042 * S, 0.006 * S, 8, 20), matGold);
        monocleRing.position.set(L.eyeX, L.eyeY, L.maskFrontZ + 0.014 * S);
        monocleRing.rotation.set(-0.04, -0.24, 0);
        animGroup.add(monocleRing);

        const charmClasp = makeMesh('jester_charm_clasp', makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGold);
        charmClasp.position.set(L.maskW * 0.44, -0.026 * S, L.maskFrontZ - 0.030 * S);
        animGroup.add(charmClasp);

        const tasselPts = [
            [L.maskW * 0.44, -0.032 * S, L.maskFrontZ - 0.030 * S],
            [L.maskW * 0.48, -0.095 * S, L.maskFrontZ - 0.034 * S],
            [L.maskW * 0.45, -0.165 * S, L.maskFrontZ - 0.028 * S],
            [L.maskW * 0.47, -0.225 * S, L.maskFrontZ - 0.022 * S]
        ];
        const tasselRig = makeSkinnedTube('jester_tassel_ribbon', tasselPts, [0.009 * S, 0.012 * S, 0.015 * S, 0.007 * S], matTrim, {
            boneCount: 3, bonePrefix: 'tassel', parent: animGroup, pinRoot: true, profile: 'ribbon', aspect: 1.5
        });
        const charmTip = makeMesh('jester_spade_finial', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGold);
        charmTip.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(charmTip);
    }

    // 5. Foldable Temple Arms (`temple_l_pivot` on `+X`, `temple_r_pivot` on `-X`)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, 90] : [-90, 0];
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, 0.014 * S, -0.020 * S], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: limitsY }
        }));

        const hingeBarrel = makeMesh(`temple_hinge_${tag}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 8), matSteel);
        templePivot.add(hingeBarrel);

        const armPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.008 * S, 0.004 * S, -L.templeLen * 0.42],
            [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.80],
            [sgn * -0.012 * S, -0.036 * S, -L.templeLen]
        ];
        const armTube = markNamedPart(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 1.8 }),
            matGold
        ));
        templePivot.add(armTube);

        const earPad = makeMesh(
            `temple_earpad_${tag}`,
            makeRoundedBox(0.016 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.3),
            matLeather
        );
        earPad.position.set(sgn * -0.012 * S, -0.032 * S, -L.templeLen * 0.96);
        earPad.rotation.x = 0.35;
        templePivot.add(earPad);

        const pipStud = makeMesh(`temple_pip_${tag}`, makeRoundedBox(0.012 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3), matCore, false);
        pipStud.position.set(sgn * 0.012 * S, 0.004 * S, -L.templeLen * 0.42);
        pipStud.rotation.x = Math.PI * 0.25;
        templePivot.add(pipStud);
    }

    // 6. Standard Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: animGroup,
        center: [0, hasCardFan ? 0.065 * S : 0.015 * S, -0.055 * S],
        halfExtents: [L.templeHalfW + 0.02 * S, hasCardFan ? 0.165 * S : 0.115 * S, L.templeLen * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw', type: 'box', parentNode: jawPivot,
        center: [0, -0.032 * S, 0.026 * S],
        halfExtents: [L.jawW * 0.52, L.jawH * 0.52, 0.038 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}