// Asset: menpo_face_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Feudal Samurai Menpo Half-Mask with articulated jaw, lamellar yodarekake throat guard,
// foldable temple straps, asymmetric agemaki knot, and clan kamon chin medallion.

export const meta = {
    id: 'menpo_face_mask',
    name: 'Samurai Menpo Face Mask',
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
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_straps'],
    sceneTags: ['menpo', 'mask', 'samurai', 'feudal_japan', 'wearable', 'face_wear', 'armor'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_shogun',
            options: ['crimson_shogun', 'obsidian_oni', 'jade_ronin']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.01 },
        throatGuardTiers: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasMustacheAndFangs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Shogun Menpo',
            values: {
                colorway: 'crimson_shogun',
                fitClearance: 1.0,
                throatGuardTiers: 2,
                hasMustacheAndFangs: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Jade Ronin Hanbo',
            values: {
                colorway: 'jade_ronin',
                fitClearance: 0.94,
                throatGuardTiers: 0,
                hasMustacheAndFangs: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Ceremonial Warlord',
            values: {
                colorway: 'crimson_shogun',
                fitClearance: 1.1,
                throatGuardTiers: 3,
                hasMustacheAndFangs: true,
                openAmount: 0.3,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Oni Snarl',
            values: {
                colorway: 'obsidian_oni',
                fitClearance: 1.02,
                throatGuardTiers: 2,
                hasMustacheAndFangs: true,
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Obsidian Scout Mask',
            values: {
                colorway: 'obsidian_oni',
                fitClearance: 1.05,
                throatGuardTiers: 1,
                hasMustacheAndFangs: false,
                openAmount: 0.5,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['samurai_kabuto_helm', 'katana_blade', 'samurai_sode_pauldrons', 'feudal_armor_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_oni', 'jade_ronin'], 'crimson_shogun');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const throatGuardTiers = clampInt(options.throatGuardTiers, 0, 3, 2);
    const hasMustacheAndFangs = options.hasMustacheAndFangs !== undefined ? Boolean(options.hasMustacheAndFangs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        throatGuardTiers,
        hasMustacheAndFangs,
        openAmount,
        nightMode,
        scale: S
    });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#A8262E',
            lining: '#4A181D',
            brass: '#D4A24C',
            cord: '#C93B4B',
            fang: '#FFF6E5',
            hair: '#2E2B2A',
            glow: '#FF9E2C'
        },
        obsidian_oni: {
            lacquer: '#2D3138',
            lining: '#5A1E24',
            brass: '#C9963F',
            cord: '#8E2B3A',
            fang: '#F6EBD8',
            hair: '#1E2024',
            glow: '#FF3B6B'
        },
        jade_ronin: {
            lacquer: '#2E5B4C',
            lining: '#2C2420',
            brass: '#D8B162',
            cord: '#D4A24C',
            fang: '#FFF6E5',
            hair: '#3A332E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        fitClearance,
        throatGuardTiers,
        hasMustacheAndFangs,
        openAmount,
        templeHalfW: Math.max(0.112, (clr.templeHalfW || 0.118) * 0.72) * S,
        templeLen: Math.max(0.145, clr.templeLen || 0.165) * S,
        maskW: 0.228 * S * fitClearance,
        upperH: 0.088 * S,
        jawW: 0.188 * S * fitClearance,
        jawH: 0.082 * S,
        shellThick: 0.012 * S,
        jawPivotY: -0.044 * S,
        jawPivotZ: -0.024 * S,
        curvX: 3.1 / (S * fitClearance),
        curvY: 1.05 / S,
        rMedallion: 0.020 * S,
        rPin: 0.008 * S,
        rStrap: 0.0075 * S,
        rFang: 0.0068 * S
    });

    const matLacquer = makeMat('mat_menpo_lacquer', 'primary_surface', {
        color: pal.lacquer,
        roughness: 0.34,
        metalness: 0.22,
        hdrMetalness: 0.38,
        hdrClearcoat: 0.68,
        hdrClearcoatRoughness: 0.16,
        surfaceFinish: 'satin',
        aoMode: 'warm'
    });
    const matLining = makeMat('mat_menpo_lining', 'secondary_trim', {
        color: pal.lining,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_menpo_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_menpo_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matFang = makeMat('mat_menpo_fang', 'organic_skin', {
        color: pal.fang,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matHair = makeMat('mat_menpo_hair', 'secondary_trim', {
        color: pal.hair,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matSpiritGlow = makeMat('mat_menpo_spirit_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matKamonDecal = makeCanvasDecal(
        'mat_menpo_kamon_decal',
        (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
                bgColor: '#2B1618',
                primaryColor: '#D4A24C',
                accentColor: '#FFF6E5',
                transparentBg: false
            });
            ctx.strokeStyle = '#FFF6E5';
            ctx.lineWidth = Math.max(3, w * 0.03);
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
            ctx.stroke();
        },
        {
            width: 256,
            height: 256,
            clipCircle: true,
            transparent: true,
            roughness: 0.28,
            metalness: 0.45,
            dayEmissive: pal.glow,
            dayEmissiveIntensity: 0.0,
            nightEmissive: pal.glow,
            nightEmissiveIntensity: 0.55,
            nightUseAccent: true
        }
    );

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        if (matByName.mat_menpo_lacquer) matByName.mat_menpo_lacquer.color.set(p.lacquer);
        if (matByName.mat_menpo_lining) matByName.mat_menpo_lining.color.set(p.lining);
        if (matByName.mat_menpo_brass) matByName.mat_menpo_brass.color.set(p.brass);
        if (matByName.mat_menpo_cord) matByName.mat_menpo_cord.color.set(p.cord);
        if (matByName.mat_menpo_fang) matByName.mat_menpo_fang.color.set(p.fang);
        if (matByName.mat_menpo_hair) matByName.mat_menpo_hair.color.set(p.hair);
        if (matByName.mat_menpo_spirit_glow) {
            matByName.mat_menpo_spirit_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_menpo_spirit_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_menpo_spirit_glow, p.glow, 1.5);
        }
        if (matByName.mat_menpo_kamon_decal) {
            setDayEmissive(matByName.mat_menpo_kamon_decal, p.glow, 0.0);
            setNightEmissive(matByName.mat_menpo_kamon_decal, p.glow, 0.55);
        }
    });

    // ---- 1. Primary Upper Cheek & Nose Armor Shell (animGroup) ----
    const cheekShell = markNamedPart(
        makeMesh(
            'menpo_cheek_shell',
            makeCurvedPatch(L.maskW, L.upperH, L.shellThick, L.curvX, L.curvY, { segX: 16, segY: 8, oval: 0.34 }),
            matLacquer
        )
    );
    cheekShell.position.set(0, -0.024 * S, 0.032 * S);
    animGroup.add(cheekShell);

    const innerLiner = makeMesh(
        'menpo_inner_liner',
        makeCurvedPatch(L.maskW * 0.92, L.upperH * 0.88, 0.007 * S, L.curvX * 1.03, L.curvY, { segX: 14, segY: 6, oval: 0.32 }),
        matLining
    );
    innerLiner.position.set(0, -0.024 * S, 0.022 * S);
    animGroup.add(innerLiner);

    // Detachable Samurai Nose Plate (Hana)
    const noseBridge = markNamedPart(
        makeMesh(
            'menpo_nose_bridge',
            makeRoundedBox(0.044 * S, 0.056 * S, 0.040 * S, 0.011 * S, { segments: 2, smoothness: 2.35, taper: 0.68 }),
            matLacquer
        )
    );
    noseBridge.position.set(0, -0.002 * S, 0.046 * S);
    noseBridge.rotation.x = -0.18;
    animGroup.add(noseBridge);

    const noseCrest = makeMesh(
        'menpo_nose_crest',
        makeRoundedBox(0.018 * S, 0.044 * S, 0.014 * S, 0.005 * S, { segments: 2, smoothness: 2.3, taper: 0.72 }),
        matBrass
    );
    noseCrest.position.set(0, 0.004 * S, 0.062 * S);
    noseCrest.rotation.x = -0.22;
    animGroup.add(noseCrest);

    // Continuous Upper Cheek Rim Brass Trim
    const upperTrimPts = [];
    for (let i = -4; i <= 4; i++) {
        const u = i / 4;
        const x = u * L.maskW * 0.47;
        const z = 0.034 * S - (u * u) * 0.064 * S * fitClearance + (1 - Math.abs(u)) * 0.014 * S;
        const y = 0.016 * S - Math.abs(u) * 0.012 * S + (Math.abs(u) < 0.25 ? 0.014 * S : 0);
        upperTrimPts.push([x, y, z]);
    }
    const upperTrim = makeMesh(
        'menpo_upper_trim',
        makeTaperedTube(upperTrimPts, 0.0065 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }),
        matBrass
    );
    animGroup.add(upperTrim);

    // Symmetric Nostril Vents, Cheekbone Ridges, Ori-Kugi Hooks, Rivets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const nostrilFlare = makeMesh(
            `menpo_nostril_${side}`,
            makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4),
            matLacquer
        );
        nostrilFlare.position.set(sgn * 0.018 * S, -0.020 * S, 0.055 * S);
        nostrilFlare.rotation.y = sgn * 0.35;
        animGroup.add(nostrilFlare);

        const spiritVent = makeMesh(
            `menpo_spirit_vent_${side}`,
            makeRoundedBox(0.012 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matSpiritGlow,
            false
        );
        spiritVent.position.set(sgn * 0.018 * S, -0.024 * S, 0.062 * S);
        animGroup.add(spiritVent);

        const cheekRidge = makeMesh(
            `menpo_cheek_ridge_${side}`,
            makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.007 * S, { segments: 2, smoothness: 2.35, taper: 0.82 }),
            matLacquer
        );
        cheekRidge.position.set(sgn * 0.064 * S, -0.008 * S, 0.018 * S);
        cheekRidge.rotation.set(0.08, sgn * 0.62, sgn * -0.18);
        animGroup.add(cheekRidge);

        // Ori-kugi (authentic samurai helmet-cord brass hook on each cheek)
        const hookPts = [
            [sgn * 0.072 * S, -0.026 * S, 0.004 * S],
            [sgn * 0.088 * S, -0.026 * S, 0.014 * S],
            [sgn * 0.092 * S, -0.036 * S, 0.018 * S],
            [sgn * 0.085 * S, -0.042 * S, 0.012 * S]
        ];
        const cheekHook = makeMesh(
            `menpo_cheek_hook_${side}`,
            makeTaperedTube(hookPts, [0.0052 * S, 0.0044 * S, 0.0038 * S, 0.0028 * S], 10, 6),
            matBrass
        );
        animGroup.add(cheekHook);

        const rivetUpper = makeMesh(
            `menpo_rivet_upper_${side}`,
            makeRoundedBox(0.011 * S, 0.011 * S, 0.010 * S, 0.004 * S, 2, 2.5),
            matBrass
        );
        rivetUpper.position.set(sgn * 0.056 * S, 0.004 * S, 0.026 * S);
        rivetUpper.rotation.y = sgn * 0.5;
        animGroup.add(rivetUpper);

        const rivetRear = makeMesh(
            `menpo_rivet_rear_${side}`,
            makeRoundedBox(0.011 * S, 0.011 * S, 0.010 * S, 0.004 * S, 2, 2.5),
            matBrass
        );
        rivetRear.position.set(sgn * (L.templeHalfW - 0.008 * S), -0.016 * S, -0.022 * S);
        rivetRear.rotation.y = sgn * 1.15;
        animGroup.add(rivetRear);

        // Hinge trunnion pin bridging upper cheek shell to articulated jaw
        const hingePin = makeMesh(
            `jaw_hinge_pin_${side}`,
            makeLatheProfile(
                [
                    [0, -0.012 * S],
                    [L.rPin, -0.012 * S],
                    [L.rPin * 1.18, -0.005 * S],
                    [L.rPin * 1.18, 0.005 * S],
                    [L.rPin, 0.012 * S],
                    [0, 0.012 * S]
                ],
                10
            ),
            matBrass
        );
        hingePin.position.set(sgn * (L.jawW * 0.48), L.jawPivotY, L.jawPivotZ);
        hingePin.rotation.z = Math.PI * 0.5;
        animGroup.add(hingePin);
    }

    // Asymmetric Hero Accent: Braided Agemaki Cord Knot & Brass Bead on Left Cheek (+X)
    const knotPts = [
        [L.templeHalfW - 0.006 * S, -0.032 * S, -0.014 * S],
        [L.templeHalfW + 0.012 * S, -0.046 * S, -0.006 * S],
        [L.templeHalfW + 0.016 * S, -0.072 * S, 0.002 * S],
        [L.templeHalfW + 0.006 * S, -0.090 * S, -0.004 * S]
    ];
    const sideKnot = makeMesh(
        'menpo_agemaki_knot_l',
        makeTaperedTube(knotPts, [0.006 * S, 0.007 * S, 0.0055 * S, 0.004 * S], 10, 8),
        matCord
    );
    const sideBead = makeMesh(
        'menpo_agemaki_bead_l',
        makeRoundedBox(0.015 * S, 0.015 * S, 0.015 * S, 0.006 * S, 2, 2.6),
        matBrass
    );
    sideBead.position.set(L.templeHalfW + 0.012 * S, -0.048 * S, -0.005 * S);
    animGroup.add(sideKnot, sideBead);

    // Optional Sweeping Samurai Mustache (Upper Lip, stays anchored on animGroup when jaw opens)
    if (hasMustacheAndFangs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mPrimaryPts = [
                [sgn * 0.008 * S, -0.036 * S, 0.056 * S],
                [sgn * 0.038 * S, -0.040 * S, 0.054 * S],
                [sgn * 0.072 * S, -0.048 * S, 0.038 * S],
                [sgn * 0.106 * S, -0.034 * S, 0.022 * S]
            ];
            const mustacheMain = makeMesh(
                `menpo_mustache_main_${side}`,
                makeTaperedTube(mPrimaryPts, [0.011 * S, 0.012 * S, 0.009 * S, 0.0028 * S], 12, 8, {
                    profile: 'ribbon',
                    aspect: 0.65,
                    normalHint: [0, 1, 0]
                }),
                matHair
            );
            const mSubPts = [
                [sgn * 0.014 * S, -0.042 * S, 0.054 * S],
                [sgn * 0.044 * S, -0.050 * S, 0.048 * S],
                [sgn * 0.078 * S, -0.062 * S, 0.028 * S]
            ];
            const mustacheSub = makeMesh(
                `menpo_mustache_sub_${side}`,
                makeTaperedTube(mSubPts, [0.008 * S, 0.0085 * S, 0.0025 * S], 10, 6, {
                    profile: 'ribbon',
                    aspect: 0.65,
                    normalHint: [0, 1, 0]
                }),
                matHair
            );
            animGroup.add(mustacheMain, mustacheSub);
        }
    }

    // ---- 2. Articulated Lower Jaw & Chin (mask_jaw_pivot -> mask_jaw_offset) ----
    const jawPivot = markNamedPart(
        mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
            role: 'mask_jaw',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 28] },
            defaultOpenRatio: openAmount
        })
    );
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', {
        rot: [openAmount * (28 * Math.PI / 180), 0, 0]
    });

    const jawShell = markNamedPart(
        makeMesh(
            'menpo_jaw_shell',
            makeCurvedPatch(L.jawW, L.jawH, L.shellThick, L.curvX * 1.12, L.curvY * 1.15, { segX: 14, segY: 8, oval: 0.42 }),
            matLacquer
        )
    );
    jawShell.position.set(0, -0.036 * S, 0.068 * S);
    jawShell.rotation.x = 0.16;
    jawOffset.add(jawShell);

    const jawLiner = makeMesh(
        'menpo_jaw_liner',
        makeCurvedPatch(L.jawW * 0.90, L.jawH * 0.86, 0.007 * S, L.curvX * 1.15, L.curvY * 1.15, { segX: 12, segY: 6, oval: 0.40 }),
        matLining
    );
    jawLiner.position.set(0, -0.036 * S, 0.058 * S);
    jawLiner.rotation.x = 0.16;
    jawOffset.add(jawLiner);

    // Recessed Snarling Mouth Grate + Localized Spirit Glow
    const mouthRecess = makeMesh(
        'menpo_mouth_recess',
        makeRecessedPanel(0.088 * S, 0.026 * S, 0.022 * S, 0.007 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
        matLining
    );
    mouthRecess.position.set(0, -0.010 * S, 0.066 * S);
    jawOffset.add(mouthRecess);

    const mouthGlow = makeMesh(
        'menpo_mouth_glow',
        makeRoundedBox(0.068 * S, 0.011 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matSpiritGlow,
        false
    );
    mouthGlow.position.set(0, -0.010 * S, 0.068 * S);
    jawOffset.add(mouthGlow);

    // Fierce Sculpted Lip Rims
    const upperLipPts = [
        [-0.048 * S, -0.002 * S, 0.066 * S],
        [-0.024 * S, 0.005 * S, 0.079 * S],
        [0, 0.003 * S, 0.083 * S],
        [0.024 * S, 0.005 * S, 0.079 * S],
        [0.048 * S, -0.002 * S, 0.066 * S]
    ];
    const lowerLipPts = [
        [-0.046 * S, -0.018 * S, 0.066 * S],
        [-0.022 * S, -0.025 * S, 0.078 * S],
        [0, -0.027 * S, 0.082 * S],
        [0.022 * S, -0.025 * S, 0.078 * S],
        [0.046 * S, -0.018 * S, 0.066 * S]
    ];
    jawOffset.add(
        makeMesh('menpo_upper_lip_rim', makeTaperedTube(upperLipPts, 0.0062 * S, 12, 8), matBrass),
        makeMesh('menpo_lower_lip_rim', makeTaperedTube(lowerLipPts, 0.0062 * S, 12, 8), matBrass)
    );

    // Sculpted Chin Boss, Sweat-Drain Tube (Ase-nagashi-no-ana), and Kamon Medallion + Decal
    const chinBoss = makeMesh(
        'menpo_chin_boss',
        makeRoundedBox(0.068 * S, 0.040 * S, 0.032 * S, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.80 }),
        matLacquer
    );
    chinBoss.position.set(0, -0.056 * S, 0.064 * S);
    chinBoss.rotation.x = 0.22;
    jawOffset.add(chinBoss);

    const chinDrain = makeMesh(
        'menpo_chin_drain',
        makeLatheProfile(
            [
                [0, 0],
                [0.008 * S, 0],
                [0.007 * S, 0.016 * S],
                [0.009 * S, 0.018 * S],
                [0, 0.018 * S]
            ],
            10
        ),
        matBrass
    );
    chinDrain.position.set(0, -0.086 * S, 0.058 * S);
    chinDrain.rotation.x = Math.PI;
    jawOffset.add(chinDrain);

    const chinMedallion = makeMesh(
        'menpo_chin_medallion',
        makeLatheProfile(
            [
                [0, -0.005 * S],
                [L.rMedallion * 1.08, -0.005 * S],
                [L.rMedallion * 1.08, 0.002 * S],
                [L.rMedallion * 0.94, 0.005 * S],
                [0, 0.005 * S]
            ],
            16
        ),
        matBrass
    );
    chinMedallion.position.set(0, -0.054 * S, 0.079 * S);
    chinMedallion.rotation.x = Math.PI * 0.5 + 0.22;
    jawOffset.add(chinMedallion);

    mountSurfaceDecal(
        'menpo_chin_decal',
        chinMedallion,
        matKamonDecal,
        [L.rMedallion * 1.72, L.rMedallion * 1.72],
        { face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: jawOffset }
    );

    // Optional Oni Fangs & Incisors on Articulated Lower Jaw
    if (hasMustacheAndFangs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fangPts = [
                [sgn * 0.032 * S, -0.022 * S, 0.074 * S],
                [sgn * 0.036 * S, -0.006 * S, 0.082 * S],
                [sgn * 0.030 * S, 0.010 * S, 0.080 * S]
            ];
            const fangMesh = makeMesh(
                `menpo_fang_${side}`,
                makeTaperedTube(fangPts, [L.rFang, L.rFang * 0.72, 0.0018 * S], 10, 8),
                matFang
            );
            const incisorPts = [
                [sgn * 0.012 * S, -0.021 * S, 0.077 * S],
                [sgn * 0.012 * S, -0.008 * S, 0.079 * S]
            ];
            const incisorMesh = makeMesh(
                `menpo_incisor_${side}`,
                makeTaperedTube(incisorPts, [0.0045 * S, 0.0022 * S], 6, 6),
                matFang
            );
            jawOffset.add(fangMesh, incisorMesh);
        }
    }

    // ---- 3. Conditional Articulated Yodarekake Throat Guard (0..3 Lamellar Tiers) ----
    if (throatGuardTiers > 0) {
        const throatPivot = markNamedPart(
            mountPivotAtLocal('throat_guard_pivot', jawOffset, [0, -0.078 * S, 0.056 * S], {
                role: 'throat_guard_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-18, 26] }
            })
        );

        // Hinged brass connector bar bridging chin to throat guard
        throatPivot.add(
            makeMesh(
                'yodarekake_hinge_bar',
                makeRoundedBox(0.084 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4),
                matBrass
            )
        );

        for (let t = 0; t < throatGuardTiers; t++) {
            const tierW = (0.146 + t * 0.022) * S * fitClearance;
            const tierH = 0.032 * S;
            const tierY = -(0.018 + t * 0.028) * S;
            const tierZ = (0.008 + t * 0.010) * S;

            const plate = makeMesh(
                `yodarekake_tier_${t + 1}`,
                makeCurvedPatch(tierW, tierH, 0.009 * S, 2.4 / S, 0.35 / S, { segX: 14, segY: 4, oval: 0.14 }),
                matLacquer
            );
            plate.position.set(0, tierY, tierZ);
            plate.rotation.x = -0.24;
            throatPivot.add(plate);

            // Odoshi silk lacing strips linking each lamellar plate
            for (const xFrac of [-0.32, 0, 0.32]) {
                const laceX = xFrac * tierW;
                const laceZ = tierZ + 0.006 * S - Math.abs(xFrac) * 0.014 * S;
                const lace = makeMesh(
                    `yodarekake_lace_${t + 1}_${xFrac === 0 ? 'c' : xFrac > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.014 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.3),
                    matCord
                );
                lace.position.set(laceX, tierY + 0.008 * S, laceZ);
                lace.rotation.set(-0.24, xFrac * 0.65, 0);
                throatPivot.add(lace);
            }
        }

        // Bottom brass hem trim on the lowest throat plate
        const botT = throatGuardTiers - 1;
        const botW = (0.146 + botT * 0.022) * S * fitClearance;
        const botY = -(0.032 + botT * 0.028) * S;
        const botZ = (0.014 + botT * 0.010) * S;
        const hemPts = [];
        for (let i = -3; i <= 3; i++) {
            const u = i / 3;
            hemPts.push([u * botW * 0.48, botY, botZ - (u * u) * 0.022 * S]);
        }
        throatPivot.add(
            makeMesh(
                'yodarekake_bottom_trim',
                makeTaperedTube(hemPts, 0.0048 * S, 12, 6),
                matBrass
            )
        );
    }

    // ---- 4. Foldable Temple Tie Straps (temple_l_pivot / temple_r_pivot) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(
            mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, -0.016 * S, -0.028 * S], {
                role: `temple_fold_${side}`,
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: side === 'l' ? [0, 90] : [-90, 0] }
            })
        );

        // Mechanical bridge from cheek shell into temple hinge buckle
        const bridge = makeStrutBetween(
            `temple_bridge_${side}`,
            [sgn * (L.templeHalfW - 0.022 * S), -0.016 * S, -0.014 * S],
            [sgn * L.templeHalfW, -0.016 * S, -0.028 * S],
            [0.007 * S, 0.007 * S],
            matBrass,
            { embed: 0.008 * S, parent: animGroup }
        );
        void bridge;

        const buckle = makeMesh(
            `temple_buckle_${side}`,
            makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        tPivot.add(buckle);

        const strapPts = [
            [0, 0, -0.004 * S],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.38],
            [sgn * 0.002 * S, 0.002 * S, -L.templeLen * 0.74],
            [-sgn * 0.036 * S, -0.010 * S, -L.templeLen]
        ];
        const strap = makeMesh(
            `temple_strap_${side}`,
            makeTaperedTube(strapPts, [L.rStrap, L.rStrap * 0.95, L.rStrap * 0.88, L.rStrap * 0.72], 14, 8, {
                profile: 'strap',
                aspect: 1.65,
                normalHint: [0, 1, 0]
            }),
            matCord
        );
        tPivot.add(strap);

        const aglet = makeMesh(
            `temple_aglet_${side}`,
            makeLatheProfile(
                [
                    [0, -0.010 * S],
                    [0.0065 * S, -0.010 * S],
                    [0.0075 * S, 0.004 * S],
                    [0.0045 * S, 0.012 * S],
                    [0, 0.012 * S]
                ],
                10
            ),
            matBrass
        );
        aglet.position.set(-sgn * 0.036 * S, -0.010 * S, -L.templeLen);
        aglet.rotation.x = Math.PI * 0.5;
        aglet.rotation.z = sgn * 0.42;
        tPivot.add(aglet);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_menpo_face',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.022 * S, -0.025 * S],
        halfExtents: [L.templeHalfW + 0.016 * S, 0.058 * S, (L.templeLen * 0.5 + 0.048 * S)],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_menpo_jaw',
        type: 'box',
        parentNode: jawPivot,
        center: [0, -(0.048 + throatGuardTiers * 0.024) * S, 0.056 * S],
        halfExtents: [L.jawW * 0.52, (0.048 + throatGuardTiers * 0.024) * S, 0.046 * S],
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