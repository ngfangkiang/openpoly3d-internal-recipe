// Asset: kitsune_spirit_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted porcelain kitsune spirit mask with articulated jaw, twitchable fox ears, kumadori decal & optional skinned silk-bell tassels.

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
        upAxis: '+Y'
    },
    affordances: ['equippable_face', 'articulated_jaw', 'spirit_glow'],
    sceneTags: ['mask', 'kitsune', 'fox', 'feudal_japan', 'spirit', 'wearable', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'shrine_ivory',
            options: ['shrine_ivory', 'crimson_kitsune', 'obsidian_yokai']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.9,
            max: 1.2,
            step: 0.05
        },
        earHeightRatio: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.3,
            step: 0.1
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasTassels: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Shrine Ivory Hero',
            values: {
                colorway: 'shrine_ivory',
                fitClearance: 1.0,
                earHeightRatio: 1.0,
                openAmount: 0.0,
                hasTassels: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Sleek Festival Mask',
            values: {
                colorway: 'shrine_ivory',
                fitClearance: 0.95,
                earHeightRatio: 0.8,
                openAmount: 0.0,
                hasTassels: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Inari Guardian',
            values: {
                colorway: 'crimson_kitsune',
                fitClearance: 1.1,
                earHeightRatio: 1.3,
                openAmount: 0.2,
                hasTassels: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Yokai Glow',
            values: {
                colorway: 'obsidian_yokai',
                fitClearance: 1.0,
                earHeightRatio: 1.1,
                openAmount: 0.6,
                hasTassels: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Ceremonial Half-Open',
            values: {
                colorway: 'crimson_kitsune',
                fitClearance: 1.05,
                earHeightRatio: 1.2,
                openAmount: 0.8,
                hasTassels: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['shrine_paper_lantern', 'oni_horn_headband', 'kitsune_spirit_tails', 'torii_bell_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shrine_ivory', 'crimson_kitsune', 'obsidian_yokai'], 'shrine_ivory');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const earHeightRatio = clamp(options.earHeightRatio, 0.8, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTassels = options.hasTassels !== undefined ? Boolean(options.hasTassels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, earHeightRatio, openAmount, hasTassels, nightMode, scale: S });

    const PALETTES = {
        shrine_ivory: {
            primary: '#FFF6E5',
            trim: '#C93B4B',
            innerEar: '#E06C75',
            liner: '#2E333B',
            brass: '#D4A24C',
            cord: '#B82E3D',
            core: '#FF9E2C',
            lens: '#8FD3F4'
        },
        crimson_kitsune: {
            primary: '#C93B4B',
            trim: '#FFF6E5',
            innerEar: '#3A414A',
            liner: '#262329',
            brass: '#D4A24C',
            cord: '#FFF6E5',
            core: '#00E5FF',
            lens: '#8FD3F4'
        },
        obsidian_yokai: {
            primary: '#2E333B',
            trim: '#6E4798',
            innerEar: '#C93B4B',
            liner: '#1E2128',
            brass: '#B8C4D0',
            cord: '#5B3E8C',
            core: '#FF3B6B',
            lens: '#D2A6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shrine_ivory;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseBridgeZ = typeof clr.bridgeZ === 'number' && Number.isFinite(clr.bridgeZ) ? clr.bridgeZ : 0.022;
    const baseTempleHalfW = typeof clr.templeHalfW === 'number' && Number.isFinite(clr.templeHalfW) ? clr.templeHalfW : 0.145;
    const baseTempleLen = typeof clr.templeLen === 'number' && Number.isFinite(clr.templeLen) ? clr.templeLen : 0.24;

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.018 * S, baseBridgeZ * S),
        templeHalfW: Math.max(0.135 * S, baseTempleHalfW * S),
        templeLen: Math.max(0.21 * S, baseTempleLen * S),
        maskW: 0.255 * S * fitClearance,
        maskH: 0.235 * S,
        maskThick: 0.014 * S,
        snoutLen: 0.098 * S,
        snoutY: -0.026 * S,
        jawPivotY: -0.048 * S,
        jawPivotZ: 0.012 * S,
        earX: 0.088 * S * fitClearance,
        earY: 0.104 * S,
        earZ: -0.008 * S,
        earH: 0.148 * S * earHeightRatio,
        earW: 0.068 * S,
        eyeX: 0.056 * S * fitClearance,
        eyeY: 0.018 * S,
        eyeZ: 0.032 * S,
        foreheadY: 0.072 * S,
        foreheadZ: 0.034 * S,
        strapY: 0.006 * S,
        cheekAttachX: 0.118 * S * fitClearance,
        cheekAttachZ: -0.026 * S,
        tasselLen: 0.145 * S,
        rBell: 0.015 * S,
        rGem: 0.021 * S,
        rNose: 0.013 * S
    });

    const matPrimary = makeMat('mat_mask_porcelain', 'primary_surface', {
        color: pal.primary,
        roughness: 0.36,
        metalness: 0.04,
        clearcoat: 0.36,
        clearcoatRoughness: 0.22
    });
    const matTrim = makeMat('mat_mask_lacquer', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.05
    });
    const matInnerEar = makeMat('mat_mask_inner_ear', 'secondary_trim', {
        color: pal.innerEar,
        roughness: 0.56,
        metalness: 0.03
    });
    const matLiner = makeMat('mat_mask_velvet', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_mask_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matBrass = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_mask_spirit_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLens = makeMat('mat_mask_eye_lens', 'glass_clear', {
        color: pal.lens,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });

    const matKumadori = makeCanvasDecal('mat_mask_kumadori', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.fillStyle = pal.trim;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Central shrine flame-scroll crest
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.88);
        ctx.bezierCurveTo(w * 0.34, h * 0.66, w * 0.36, h * 0.36, w * 0.5, h * 0.14);
        ctx.bezierCurveTo(w * 0.64, h * 0.36, w * 0.66, h * 0.66, w * 0.5, h * 0.88);
        ctx.stroke();

        // Twin swept kumadori cloud curls
        for (const sgn of [-1, 1]) {
            ctx.lineWidth = w * 0.036;
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.10), h * 0.72);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.34), h * 0.58, w * (0.5 + sgn * 0.42), h * 0.28);
            ctx.stroke();

            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.arc(w * (0.5 + sgn * 0.34), h * 0.30, w * 0.075, 0, Math.PI * 1.45);
            ctx.stroke();
        }

        // Gold filigree accent dots
        ctx.fillStyle = pal.brass;
        const dots = [
            [0.5, 0.28, 0.032],
            [0.24, 0.48, 0.024],
            [0.76, 0.48, 0.024],
            [0.36, 0.78, 0.020],
            [0.64, 0.78, 0.020]
        ];
        for (const [dx, dy, dr] of dots) {
            ctx.beginPath();
            ctx.arc(w * dx, h * dy, w * dr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.40, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shrine_ivory;
        if (matByName.mat_mask_porcelain) matByName.mat_mask_porcelain.color.set(p.primary);
        if (matByName.mat_mask_lacquer) matByName.mat_mask_lacquer.color.set(p.trim);
        if (matByName.mat_mask_inner_ear) matByName.mat_mask_inner_ear.color.set(p.innerEar);
        if (matByName.mat_mask_velvet) matByName.mat_mask_velvet.color.set(p.liner);
        if (matByName.mat_mask_cord) matByName.mat_mask_cord.color.set(p.cord);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.brass);
        if (matByName.mat_mask_eye_lens) matByName.mat_mask_eye_lens.color.set(p.lens);
        if (matByName.mat_mask_spirit_core) {
            matByName.mat_mask_spirit_core.color.set(p.core);
            setDayEmissive(matByName.mat_mask_spirit_core, p.core, 0.25);
            setNightEmissive(matByName.mat_mask_spirit_core, p.core, 1.45);
        }
    });

    // ---- 1. Primary Faceplate, Inner Velvet Liner & Sculpted Fox Snout ----
    const faceShell = markNamedPart(makeMesh(
        'mask_face_shell',
        makeCurvedPatch(L.maskW, L.maskH, L.maskThick, 2.55, 1.05, { segX: 16, segY: 14, oval: 0.42 }),
        matPrimary
    ));
    faceShell.position.set(0, 0.008 * S, L.bridgeZ);
    animGroup.add(faceShell);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.maskW * 0.91, L.maskH * 0.89, 0.008 * S, 2.48, 1.0, { segX: 12, segY: 10, oval: 0.42 }),
        matLiner
    );
    innerLiner.position.set(0, 0.008 * S, L.bridgeZ - 0.011 * S);
    animGroup.add(innerLiner);

    const nosePad = makeMesh(
        'mask_nose_bridge_pad',
        makeRoundedBox(0.038 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.4),
        matLiner
    );
    nosePad.position.set(0, 0.002 * S, L.bridgeZ - 0.018 * S);
    animGroup.add(nosePad);

    const snoutGeo = makeLoftSurface(
        [
            [0, L.snoutY + 0.020 * S, L.bridgeZ - 0.004 * S],
            [0, L.snoutY + 0.008 * S, L.bridgeZ + L.snoutLen * 0.42],
            [0, L.snoutY - 0.004 * S, L.bridgeZ + L.snoutLen * 0.82],
            [0, L.snoutY - 0.008 * S, L.bridgeZ + L.snoutLen]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.050 * S },
            { t: 0.42, profile: 'd_trim', scaleX: 0.050 * S, scaleY: 0.036 * S },
            { t: 0.82, profile: 'd_trim', scaleX: 0.028 * S, scaleY: 0.022 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.013 * S, scaleY: 0.011 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const snoutMesh = markNamedPart(makeMesh('mask_fox_snout', snoutGeo, matPrimary));
    animGroup.add(snoutMesh);

    const noseTip = makeMesh(
        'mask_fox_nose_tip',
        makeRoundedBox(L.rNose * 2.1, L.rNose * 1.45, L.rNose * 1.6, L.rNose * 0.55, 2, 2.5),
        matLiner
    );
    noseTip.position.set(0, L.snoutY - 0.004 * S, L.bridgeZ + L.snoutLen + 0.003 * S);
    animGroup.add(noseTip);

    const bridgeCrest = makeMesh(
        'mask_snout_bridge_stripe',
        makeTaperedTube(
            [
                [0, 0.044 * S, L.bridgeZ + 0.012 * S],
                [0, 0.012 * S, L.bridgeZ + 0.034 * S],
                [0, L.snoutY + 0.012 * S, L.bridgeZ + L.snoutLen * 0.78]
            ],
            [0.007 * S, 0.009 * S, 0.0045 * S],
            12,
            8
        ),
        matTrim
    );
    animGroup.add(bridgeCrest);

    const cheekFlares = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flare = makeMesh(
            `mask_cheek_flare_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.056 * S, -0.028 * S, L.bridgeZ + 0.018 * S],
                    [sgn * (0.105 * S * fitClearance), -0.018 * S, L.bridgeZ - 0.008 * S],
                    [sgn * (0.138 * S * fitClearance), 0.002 * S, L.bridgeZ - 0.042 * S]
                ],
                [0.018 * S, 0.024 * S, 0.008 * S],
                10,
                8,
                { profile: 'd_trim', aspect: 0.72 }
            ),
            matPrimary
        );
        animGroup.add(flare);
        cheekFlares.push(flare);

        const cheekWhisker = makeMesh(
            `mask_cheek_stripe_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.054 * S, -0.022 * S, L.bridgeZ + 0.025 * S],
                    [sgn * (0.098 * S * fitClearance), -0.014 * S, L.bridgeZ - 0.002 * S],
                    [sgn * (0.124 * S * fitClearance), -0.002 * S, L.bridgeZ - 0.028 * S]
                ],
                [0.006 * S, 0.007 * S, 0.003 * S],
                10,
                6
            ),
            matTrim
        );
        animGroup.add(cheekWhisker);

        const cheekPad = makeMesh(
            `mask_cheek_pad_${side}`,
            makeRoundedBox(0.030 * S, 0.048 * S, 0.014 * S, 0.006 * S, 2, 2.4),
            matLiner
        );
        cheekPad.position.set(sgn * (0.088 * S * fitClearance), -0.014 * S, L.bridgeZ - 0.026 * S);
        cheekPad.rotation.y = sgn * 0.42;
        animGroup.add(cheekPad);
    }

    // ---- 2. Articulated Lower Jaw / Spirit Mandible (mask_jaw_pivot) ----
    const jawPivot = markNamedPart(mountPivotAtLocal(
        'mask_jaw_pivot',
        animGroup,
        [0, L.jawPivotY, L.jawPivotZ],
        {
            role: 'mask_jaw',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 28] },
            defaultOpenRatio: openAmount
        }
    ));
    const jawPreviewRad = openAmount * (26 * Math.PI / 180);
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [jawPreviewRad, 0, 0] });

    const jawChin = makeMesh(
        'mask_jaw_mandible',
        makeLoftSurface(
            [
                [0, -0.008 * S, -0.006 * S],
                [0, -0.014 * S, L.snoutLen * 0.46],
                [0, -0.008 * S, L.snoutLen * 0.82]
            ],
            [
                { t: 0.0, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.024 * S },
                { t: 0.55, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.020 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.012 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        ),
        matPrimary
    );
    jawOffset.add(jawChin);

    const jawRimTrim = makeMesh(
        'mask_jaw_lacquer_trim',
        makeTaperedTube(
            [
                [-0.048 * S, -0.002 * S, 0.004 * S],
                [-0.026 * S, -0.004 * S, L.snoutLen * 0.55],
                [0, -0.002 * S, L.snoutLen * 0.80],
                [0.026 * S, -0.004 * S, L.snoutLen * 0.55],
                [0.048 * S, -0.002 * S, 0.004 * S]
            ],
            [0.0055 * S, 0.0065 * S, 0.007 * S, 0.0065 * S, 0.0055 * S],
            14,
            6
        ),
        matTrim
    );
    jawOffset.add(jawRimTrim);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fang = makeMesh(
            `mask_spirit_fang_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.020 * S, -0.006 * S, L.snoutLen * 0.56],
                    [sgn * 0.021 * S, 0.015 * S, L.snoutLen * 0.62]
                ],
                [0.0065 * S, 0.0018 * S],
                6,
                6
            ),
            matPrimary
        );
        jawOffset.add(fang);

        const hingePin = makeMesh(
            `mask_jaw_hinge_pin_${side}`,
            makeLatheProfile(
                [[0, -0.007 * S], [0.009 * S, -0.007 * S], [0.009 * S, 0.007 * S], [0, 0.007 * S]],
                10
            ),
            matBrass
        );
        hingePin.position.set(sgn * 0.056 * S, 0, 0);
        hingePin.rotation.z = Math.PI * 0.5;
        jawOffset.add(hingePin);
    }

    // ---- 3. Slanted Fox Eyes, Crystal Lenses, Brows & Forehead Spirit Core ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeBezel = makeMesh(
            `mask_eye_bezel_${side}`,
            makeTaperedTube(
                [
                    [sgn * (L.eyeX - 0.026 * S), L.eyeY - 0.006 * S, L.eyeZ + 0.004 * S],
                    [sgn * L.eyeX, L.eyeY + 0.010 * S, L.eyeZ - 0.002 * S],
                    [sgn * (L.eyeX + 0.028 * S), L.eyeY + 0.012 * S, L.eyeZ - 0.015 * S],
                    [sgn * L.eyeX, L.eyeY - 0.010 * S, L.eyeZ - 0.002 * S],
                    [sgn * (L.eyeX - 0.026 * S), L.eyeY - 0.006 * S, L.eyeZ + 0.004 * S]
                ],
                0.0052 * S,
                14,
                6,
                { closed: true }
            ),
            matTrim
        );
        animGroup.add(eyeBezel);

        const eyeBack = makeMesh(
            `mask_eye_recess_${side}`,
            makeRoundedBox(0.044 * S, 0.015 * S, 0.008 * S, 0.004 * S, 2, 2.4),
            matLiner
        );
        eyeBack.position.set(sgn * L.eyeX, L.eyeY + 0.001 * S, L.eyeZ - 0.007 * S);
        eyeBack.rotation.set(0, sgn * 0.34, sgn * 0.24);
        animGroup.add(eyeBack);

        const eyeLens = makeMesh(
            `mask_eye_lens_${side}`,
            makeRoundedBox(0.040 * S, 0.012 * S, 0.006 * S, 0.003 * S, 2, 2.4),
            matLens,
            false
        );
        eyeLens.position.set(sgn * L.eyeX, L.eyeY + 0.001 * S, L.eyeZ + 0.001 * S);
        eyeLens.rotation.set(0, sgn * 0.34, sgn * 0.24);
        animGroup.add(eyeLens);

        const eyeGlow = makeMesh(
            `mask_eye_slit_glow_${side}`,
            makeRoundedBox(0.022 * S, 0.0045 * S, 0.005 * S, 0.0018 * S, 1, 2.2),
            matCore,
            false
        );
        eyeGlow.position.set(sgn * L.eyeX, L.eyeY + 0.001 * S, L.eyeZ - 0.003 * S);
        eyeGlow.rotation.set(0, sgn * 0.34, sgn * 0.24);
        animGroup.add(eyeGlow);

        const browArc = makeMesh(
            `mask_brow_arc_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.024 * S, 0.042 * S, L.bridgeZ + 0.014 * S],
                    [sgn * (L.eyeX + 0.006 * S), 0.056 * S, L.bridgeZ + 0.004 * S],
                    [sgn * (L.eyeX + 0.036 * S), 0.048 * S, L.bridgeZ - 0.014 * S]
                ],
                [0.005 * S, 0.0075 * S, 0.0035 * S],
                10,
                6
            ),
            matTrim
        );
        animGroup.add(browArc);
    }

    mountSurfaceDecal('mask_kumadori_decal', faceShell, matKumadori, [0.115 * S, 0.088 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.052 * S]
    });

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0, L.foreheadY, L.foreheadZ],
        {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }
    ));
    const gemBezel = makeMesh(
        'forehead_gem_bezel',
        makeLatheProfile(
            [
                [0, -0.008 * S],
                [L.rGem * 1.18, -0.008 * S],
                [L.rGem * 1.28, 0.002 * S],
                [L.rGem * 0.92, 0.008 * S],
                [0, 0.008 * S]
            ],
            12
        ),
        matBrass
    );
    gemBezel.rotation.x = Math.PI * 0.5;
    const gemMesh = makeMesh(
        'forehead_spirit_gem',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matCore,
        false
    );
    gemMesh.scale.set(0.86, 1.18, 0.65);
    gemMesh.position.set(0, 0, 0.006 * S);
    corePivot.add(gemBezel, gemMesh);

    // ---- 4. Articulated Pointed Kitsune Ears (ear_l_pivot, ear_r_pivot) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(mountPivotAtLocal(
            `ear_${side}_pivot`,
            animGroup,
            [sgn * L.earX, L.earY, L.earZ],
            {
                role: 'fox_ear',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-14, 14], z: [-10, 10] }
            }
        ));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.12, sgn * 0.16, -sgn * 0.22]
        });

        const earOuter = makeMesh(
            `mask_ear_outer_${side}`,
            makeLoftSurface(
                [
                    [0, -0.012 * S, 0],
                    [sgn * 0.004 * S, L.earH * 0.42, -0.006 * S],
                    [sgn * 0.010 * S, L.earH * 0.82, -0.016 * S],
                    [sgn * 0.014 * S, L.earH, -0.022 * S]
                ],
                [
                    { t: 0.0, profile: 'd_trim', scaleX: L.earW * 0.54, scaleY: 0.026 * S },
                    { t: 0.42, profile: 'd_trim', scaleX: L.earW * 0.46, scaleY: 0.022 * S },
                    { t: 0.82, profile: 'd_trim', scaleX: L.earW * 0.22, scaleY: 0.012 * S },
                    { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.005 * S }
                ],
                { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
            ),
            matPrimary
        );
        earOffset.add(earOuter);

        const earInner = makeMesh(
            `mask_ear_inner_${side}`,
            makeLoftSurface(
                [
                    [0, 0.008 * S, 0.014 * S],
                    [sgn * 0.003 * S, L.earH * 0.44, 0.008 * S],
                    [sgn * 0.008 * S, L.earH * 0.78, -0.003 * S]
                ],
                [
                    { t: 0.0, profile: 'd_trim', scaleX: L.earW * 0.30, scaleY: 0.009 * S },
                    { t: 0.5, profile: 'd_trim', scaleX: L.earW * 0.24, scaleY: 0.008 * S },
                    { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.004 * S }
                ],
                { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
            ),
            matInnerEar
        );
        earOffset.add(earInner);

        const earCollar = makeMesh(
            `mask_ear_collar_${side}`,
            makeRoundedBox(L.earW * 0.92, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        earCollar.position.set(0, -0.004 * S, 0);
        earOffset.add(earCollar);

        // Asymmetric ceremonial brass ear cuff on left ear
        if (side === 'l') {
            const earRing = makeMesh(
                'mask_ear_brass_ring_l',
                makeTaperedTube(
                    [
                        [L.earW * 0.36, L.earH * 0.56, 0.006 * S],
                        [L.earW * 0.52, L.earH * 0.54, -0.004 * S],
                        [L.earW * 0.38, L.earH * 0.50, -0.018 * S]
                    ],
                    0.0045 * S,
                    10,
                    6
                ),
                matBrass
            );
            earOffset.add(earRing);
        }
    }

    // ---- 5. Temple Head-Tie Straps & Rear Agemaki Knot (Back-3/4 Polish) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyelet = makeMesh(
            `mask_temple_eyelet_${side}`,
            makeLatheProfile(
                [[0, -0.006 * S], [0.013 * S, -0.006 * S], [0.013 * S, 0.006 * S], [0, 0.006 * S]],
                10
            ),
            matBrass
        );
        eyelet.position.set(sgn * L.cheekAttachX, L.strapY, L.cheekAttachZ);
        eyelet.rotation.z = Math.PI * 0.5;
        animGroup.add(eyelet);

        const templeStrap = makeMesh(
            `mask_temple_strap_${side}`,
            makeTaperedTube(
                [
                    [sgn * L.cheekAttachX, L.strapY, L.cheekAttachZ],
                    [sgn * L.templeHalfW, L.strapY + 0.006 * S, -L.templeLen * 0.42],
                    [sgn * (L.templeHalfW * 0.86), L.strapY + 0.004 * S, -L.templeLen * 0.82],
                    [0, L.strapY, -L.templeLen]
                ],
                [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S],
                14,
                8,
                { profile: 'strap', aspect: 0.42 }
            ),
            matCord
        );
        animGroup.add(templeStrap);
    }

    const rearKnotCore = markNamedPart(makeMesh(
        'mask_rear_agemaki_knot',
        makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.009 * S, 2, 2.5),
        matCord
    ));
    rearKnotCore.position.set(0, L.strapY, -L.templeLen - 0.006 * S);
    animGroup.add(rearKnotCore);

    const rearKnotClasp = makeMesh(
        'mask_rear_knot_clasp',
        makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    rearKnotClasp.position.set(0, L.strapY, -L.templeLen - 0.008 * S);
    animGroup.add(rearKnotClasp);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const knotLoop = makeMesh(
            `mask_rear_knot_loop_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.012 * S, L.strapY + 0.006 * S, -L.templeLen - 0.006 * S],
                    [sgn * 0.046 * S, L.strapY + 0.016 * S, -L.templeLen - 0.014 * S],
                    [sgn * 0.042 * S, L.strapY - 0.012 * S, -L.templeLen - 0.012 * S],
                    [sgn * 0.012 * S, L.strapY - 0.006 * S, -L.templeLen - 0.006 * S]
                ],
                0.0075 * S,
                12,
                6
            ),
            matCord
        );
        animGroup.add(knotLoop);

        const knotTail = makeMesh(
            `mask_rear_knot_tail_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.008 * S, L.strapY - 0.010 * S, -L.templeLen - 0.008 * S],
                    [sgn * 0.020 * S, L.strapY - 0.042 * S, -L.templeLen - 0.016 * S],
                    [sgn * 0.026 * S, L.strapY - 0.072 * S, -L.templeLen - 0.014 * S]
                ],
                [0.0065 * S, 0.007 * S, 0.004 * S],
                8,
                6
            ),
            matCord
        );
        animGroup.add(knotTail);
    }

    // ---- 6. Optional Skinned Silk Tassels & Brass Spirit Bells (hasTassels) ----
    if (hasTassels) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tasselPivot = markNamedPart(makeBonePivot(
                `tassel_${side}_pivot`,
                animGroup,
                [sgn * (L.cheekAttachX + 0.006 * S), L.strapY - 0.006 * S, L.cheekAttachZ],
                {
                    role: 'cloth_tassel',
                    kind: 'skinned_bone',
                    order: 'XYZ',
                    axes: ['x', 'z'],
                    limitsDeg: { x: [-35, 35], z: [-25, 25] }
                }
            ));

            const tasselRig = makeSkinnedTube(
                `mask_tassel_cord_${side}`,
                [
                    [0, 0, 0],
                    [sgn * 0.008 * S, -L.tasselLen * 0.35, -0.004 * S],
                    [sgn * 0.012 * S, -L.tasselLen * 0.72, -0.006 * S],
                    [sgn * 0.010 * S, -L.tasselLen, -0.004 * S]
                ],
                [0.0055 * S, 0.005 * S, 0.005 * S, 0.0045 * S],
                matCord,
                {
                    boneCount: 3,
                    bonePrefix: `tassel_${side}`,
                    parent: tasselPivot,
                    pinRoot: true,
                    tubularSeg: 12,
                    radialSeg: 6
                }
            );

            const suzuBell = makeMesh(
                `mask_suzu_bell_${side}`,
                makeLatheProfile(
                    [
                        [0, 0.004 * S],
                        [L.rBell * 0.55, 0.002 * S],
                        [L.rBell, -L.rBell * 0.55],
                        [L.rBell * 0.92, -L.rBell * 1.15],
                        [L.rBell * 0.45, -L.rBell * 1.55],
                        [0, -L.rBell * 1.60]
                    ],
                    12
                ),
                matBrass
            );
            suzuBell.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] + 0.004 * S, tasselRig.tipLocalPos[2]);
            tasselRig.tipBone.add(suzuBell);

            const fringeSkirt = makeMesh(
                `mask_tassel_fringe_${side}`,
                makeLatheProfile(
                    [
                        [0, -L.rBell * 1.50],
                        [0.007 * S, -L.rBell * 1.50],
                        [0.013 * S, -L.rBell * 2.45],
                        [0.015 * S, -L.rBell * 3.35],
                        [0, -L.rBell * 3.35]
                    ],
                    10
                ),
                matCord
            );
            fringeSkirt.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
            tasselRig.tipBone.add(fringeSkirt);
        }
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addAutoCollider([faceShell, snoutMesh, ...cheekFlares], {
        name: 'col_mask_face',
        type: 'box',
        parentNode: animGroup,
        pad: 0.01 * S,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_ears',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.earY + L.earH * 0.46, L.earZ - 0.010 * S],
        halfExtents: [L.earX + 0.045 * S, L.earH * 0.52, 0.042 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_straps',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.strapY, -L.templeLen * 0.5],
        halfExtents: [L.templeHalfW + 0.012 * S, 0.032 * S, L.templeLen * 0.52],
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