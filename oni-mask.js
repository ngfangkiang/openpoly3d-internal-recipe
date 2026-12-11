// Asset: oni_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Ceremonial vinyl-chibi Oni Demon Mask with articulated jaw, temple hinges, horn variants, and skinned silk tassels.
export const meta = {
    id: 'oni_mask',
    name: 'Oni Demon Mask',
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
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'oni', 'wearable', 'face_wear', 'feudal_japan', 'fantasy'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_lacquer',
            options: ['crimson_lacquer', 'obsidian_gold', 'jade_spirit']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hornStyle: {
            type: 'select',
            group: 'structure',
            default: 'twin_curved',
            options: ['twin_curved', 'crown_triple', 'broken_oni']
        },
        hasTasselCords: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Oni Hero',
            values: {
                colorway: 'crimson_lacquer',
                fitClearance: 1.0,
                hornStyle: 'twin_curved',
                hasTasselCords: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Field Mask',
            values: {
                colorway: 'crimson_lacquer',
                fitClearance: 0.9,
                hornStyle: 'twin_curved',
                hasTasselCords: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Shogun Crown',
            values: {
                colorway: 'obsidian_gold',
                fitClearance: 1.15,
                hornStyle: 'crown_triple',
                hasTasselCords: true,
                openAmount: 0.4,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Jade Spirit Roar',
            values: {
                colorway: 'jade_spirit',
                fitClearance: 1.05,
                hornStyle: 'twin_curved',
                hasTasselCords: true,
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Battle-Scarred Oni',
            values: {
                colorway: 'obsidian_gold',
                fitClearance: 1.0,
                hornStyle: 'broken_oni',
                hasTasselCords: false,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['samurai_kabuto_helm', 'kitsune_spirit_mask', 'katana_demon_blade', 'shrine_torii_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lacquer', 'obsidian_gold', 'jade_spirit'], 'crimson_lacquer');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hornStyle = pick(options.hornStyle, ['twin_curved', 'crown_triple', 'broken_oni'], 'twin_curved');
    const hasTasselCords = options.hasTasselCords !== undefined ? Boolean(options.hasTasselCords) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hornStyle, hasTasselCords, openAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_lacquer: {
            lacquer: '#C93B4B',
            lacquerDeep: '#8E2331',
            woodInner: '#4A2B20',
            horn: '#EFE5CF',
            gold: '#D4A24C',
            cord: '#2F6FD6',
            leather: '#5A3A22',
            glow: '#FF9E2C'
        },
        obsidian_gold: {
            lacquer: '#2E333B',
            lacquerDeep: '#1E2228',
            woodInner: '#3B2820',
            horn: '#E4D8BE',
            gold: '#DFB158',
            cord: '#C93B4B',
            leather: '#4B3222',
            glow: '#FF3B6B'
        },
        jade_spirit: {
            lacquer: '#2F8A68',
            lacquerDeep: '#1D5E46',
            woodInner: '#3E2D22',
            horn: '#F3ECE0',
            gold: '#D4A24C',
            cord: '#FFF6E5',
            leather: '#553B28',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;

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
        maskW: 0.255 * S * fitClearance,
        maskUpperH: 0.205 * S,
        maskThick: 0.016 * S,
        bridgeZ: Math.max(0.032 * S, (clr.bridgeZ || 0.032) * S),
        templeHalfW: Math.max(0.132 * S, (clr.templeHalfW || 0.138) * S * fitClearance),
        templeLen: Math.max(0.165 * S, (clr.templeLen || 0.175) * S),
        templeY: 0.018 * S,
        templeAnchorZ: -0.022 * S,
        eyeX: 0.052 * S * fitClearance,
        eyeY: 0.026 * S,
        eyeZ: 0.044 * S,
        rEye: 0.024 * S,
        jawPivotY: -0.056 * S,
        jawPivotZ: -0.008 * S,
        jawH: 0.095 * S,
        jawW: 0.188 * S * fitClearance,
        hornX: 0.068 * S * fitClearance,
        hornY: 0.118 * S,
        hornZ: 0.026 * S,
        rHornBase: 0.026 * S
    });

    const matLacquer = makeMat('mat_mask_lacquer', 'primary_surface', {
        color: pal.lacquer,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.45,
        clearcoatRoughness: 0.18,
        hdrClearcoat: 0.78,
        aoMode: 'warm'
    });
    const matLacquerDeep = makeMat('mat_mask_lacquer_deep', 'secondary_trim', {
        color: pal.lacquerDeep,
        roughness: 0.44,
        metalness: 0.05,
        aoMode: 'warm'
    });
    const matWoodInner = makeMat('mat_mask_inner', 'wood_natural', {
        color: pal.woodInner,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matHorn = makeMat('mat_horn_bone', 'organic_skin', {
        color: pal.horn,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matGold = makeMat('mat_gold_trim', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCord = makeMat('mat_silk_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_dark_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matEyeGlow = makeMat('mat_eye_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_forehead_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1816';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DFB158';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#DFB158';
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const tx = cx + Math.cos(ang) * rOuter * 0.36;
            const ty = cy + Math.sin(ang) * rOuter * 0.36;
            ctx.beginPath();
            ctx.arc(tx, ty, rOuter * 0.21, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#DFB158';
            ctx.lineWidth = w * 0.07;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter * 0.52, ang, ang + 1.15);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.42,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
        if (matByName.mat_mask_lacquer) matByName.mat_mask_lacquer.color.set(p.lacquer);
        if (matByName.mat_mask_lacquer_deep) matByName.mat_mask_lacquer_deep.color.set(p.lacquerDeep);
        if (matByName.mat_mask_inner) matByName.mat_mask_inner.color.set(p.woodInner);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.horn);
        if (matByName.mat_gold_trim) matByName.mat_gold_trim.color.set(p.gold);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
        if (matByName.mat_dark_leather) matByName.mat_dark_leather.color.set(p.leather);
        if (matByName.mat_eye_glow) {
            matByName.mat_eye_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_eye_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_eye_glow, p.glow, 1.5);
        }
        if (matByName.mat_forehead_crest_decal) {
            setDayEmissive(matByName.mat_forehead_crest_decal, p.glow, 0.0);
            setNightEmissive(matByName.mat_forehead_crest_decal, p.glow, 0.65);
        }
    });

    // 1. Primary Upper Faceplate Shell + Carved Wood Inner Liner (Front & Back-3/4 Polish)
    const upperShell = markNamedPart(makeMesh(
        'mask_upper_shell',
        makeCurvedPatch(L.maskW, L.maskUpperH, L.maskThick, 0.072 * S, 0.028 * S, { segX: 16, segY: 12, oval: 0.72 }),
        matLacquer
    ));
    upperShell.position.set(0, 0.036 * S, L.bridgeZ + 0.018 * S);
    animGroup.add(upperShell);

    const innerWoodLiner = makeMesh(
        'mask_inner_wood_liner',
        makeCurvedPatch(L.maskW * 0.90, L.maskUpperH * 0.88, 0.008 * S, 0.068 * S, 0.024 * S, { segX: 12, segY: 10, oval: 0.72 }),
        matWoodInner
    );
    innerWoodLiner.position.set(0, 0.036 * S, L.bridgeZ + 0.004 * S);
    animGroup.add(innerWoodLiner);

    const browPad = makeMesh(
        'mask_inner_brow_pad',
        makeRoundedBox(0.115 * S * fitClearance, 0.030 * S, 0.022 * S, 0.009 * S, 2, 2.5),
        matLeather
    );
    browPad.position.set(0, 0.088 * S, L.bridgeZ - 0.010 * S);
    animGroup.add(browPad);

    const nosePad = makeMesh(
        'mask_inner_nose_pad',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.4),
        matLeather
    );
    nosePad.position.set(0, 0.002 * S, L.bridgeZ - 0.004 * S);
    animGroup.add(nosePad);

    // 2. Crown Rim, Forehead Medallion & 512px Sacred Crest Decal
    const crownRim = makeMesh(
        'mask_crown_rim',
        makeTaperedTube([
            [-0.105 * S * fitClearance, 0.095 * S, L.bridgeZ - 0.028 * S],
            [-0.056 * S * fitClearance, 0.132 * S, L.bridgeZ + 0.012 * S],
            [0, 0.144 * S, L.bridgeZ + 0.022 * S],
            [0.056 * S * fitClearance, 0.132 * S, L.bridgeZ + 0.012 * S],
            [0.105 * S * fitClearance, 0.095 * S, L.bridgeZ - 0.028 * S]
        ], [0.009 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.009 * S], 18, 8, { profile: 'd_trim' }),
        matGold
    );
    animGroup.add(crownRim);

    const foreheadPlaque = markNamedPart(makeMesh(
        'mask_forehead_plaque',
        makeLatheProfile([
            [0, -0.006 * S],
            [0.029 * S, -0.006 * S],
            [0.031 * S, 0.0],
            [0.027 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 20),
        matGold
    ));
    foreheadPlaque.rotation.x = Math.PI * 0.5 - 0.16;
    foreheadPlaque.position.set(0, 0.092 * S, L.bridgeZ + 0.022 * S);
    animGroup.add(foreheadPlaque);

    mountSurfaceDecal('mask_forehead_crest', foreheadPlaque, matCrestDecal, [0.048 * S, 0.048 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 3. Sculpted Fierce Brow Ridges, Cheekbones, Oni Nose & Glowing Almond Eyes
    const noseBridge = markNamedPart(makeMesh(
        'mask_nose_bridge',
        makeRoundedBox(0.036 * S, 0.068 * S, 0.042 * S, 0.012 * S, 2, 2.4, 0.72),
        matLacquer
    ));
    noseBridge.position.set(0, 0.004 * S, L.bridgeZ + 0.034 * S);
    noseBridge.rotation.x = -0.18;
    animGroup.add(noseBridge);

    const noseTip = makeMesh(
        'mask_nose_tip',
        makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.35, scaleY: 0.85, scaleZ: 1.05, seed: 11 }),
        matLacquer
    );
    noseTip.position.set(0, -0.024 * S, L.bridgeZ + 0.048 * S);
    animGroup.add(noseTip);

    const noseCrest = makeMesh(
        'mask_nose_gold_ridge',
        makeRoundedBox(0.010 * S, 0.048 * S, 0.014 * S, 0.004 * S, 2, 2.3),
        matGold
    );
    noseCrest.position.set(0, 0.016 * S, L.bridgeZ + 0.052 * S);
    noseCrest.rotation.x = -0.18;
    animGroup.add(noseCrest);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Flared nostril wing
        const nostril = makeMesh(
            `mask_nostril_${tag}`,
            makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.95, seed: 20 + idx }),
            matLacquerDeep
        );
        nostril.position.set(sgn * 0.022 * S, -0.027 * S, L.bridgeZ + 0.042 * S);
        animGroup.add(nostril);

        // Fierce sweeping Oni brow ridge
        const browRidge = makeMesh(
            `mask_brow_ridge_${tag}`,
            makeTaperedTube([
                [sgn * 0.012 * S, 0.036 * S, L.bridgeZ + 0.036 * S],
                [sgn * 0.048 * S * fitClearance, 0.056 * S, L.bridgeZ + 0.036 * S],
                [sgn * 0.092 * S * fitClearance, 0.064 * S, L.bridgeZ + 0.004 * S],
                [sgn * 0.116 * S * fitClearance, 0.048 * S, L.bridgeZ - 0.030 * S]
            ], [0.011 * S, 0.016 * S, 0.013 * S, 0.008 * S], 14, 8, { profile: 'd_trim' }),
            matLacquerDeep
        );
        animGroup.add(browRidge);

        // Gold brow accent inlay
        const browGold = makeMesh(
            `mask_brow_gold_${tag}`,
            makeTaperedTube([
                [sgn * 0.018 * S, 0.044 * S, L.bridgeZ + 0.039 * S],
                [sgn * 0.056 * S * fitClearance, 0.064 * S, L.bridgeZ + 0.034 * S],
                [sgn * 0.094 * S * fitClearance, 0.069 * S, L.bridgeZ + 0.002 * S]
            ], [0.005 * S, 0.007 * S, 0.004 * S], 10, 6),
            matGold
        );
        animGroup.add(browGold);

        // Recessed dark eye socket + gold almond bezel + glowing demon iris
        const eyeSocket = makeMesh(
            `mask_eye_socket_${tag}`,
            makeRoundedBox(0.056 * S, 0.030 * S, 0.016 * S, 0.007 * S, 2, 2.3),
            matWoodInner
        );
        eyeSocket.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ - 0.002 * S);
        eyeSocket.rotation.set(0, sgn * 0.34, sgn * 0.22);
        animGroup.add(eyeSocket);

        const eyeBezel = makeMesh(
            `mask_eye_bezel_${tag}`,
            makeTaperedTube([
                [sgn * (L.eyeX - 0.025 * S), L.eyeY - 0.006 * S, L.eyeZ + 0.010 * S],
                [sgn * L.eyeX, L.eyeY + 0.014 * S, L.eyeZ + 0.007 * S],
                [sgn * (L.eyeX + 0.026 * S), L.eyeY + 0.008 * S, L.eyeZ - 0.009 * S],
                [sgn * L.eyeX, L.eyeY - 0.014 * S, L.eyeZ + 0.006 * S]
            ], 0.0055 * S, 16, 6, { closed: true }),
            matGold
        );
        animGroup.add(eyeBezel);

        const eyeGlow = markNamedPart(makeMesh(
            `mask_eye_glow_${tag}`,
            makeSmoothBlob(L.rEye, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.05, scaleY: 0.48, scaleZ: 0.35, seed: 30 + idx }),
            matEyeGlow,
            false
        ));
        eyeGlow.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ + 0.004 * S);
        eyeGlow.rotation.set(0, sgn * 0.34, sgn * 0.22);
        animGroup.add(eyeGlow);

        // Prominent Oni cheekbone flare + corner rivet
        const cheek = makeMesh(
            `mask_cheekbone_${tag}`,
            makeSmoothBlob(0.038 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.72, seed: 40 + idx }),
            matLacquer
        );
        cheek.position.set(sgn * 0.088 * S * fitClearance, -0.020 * S, L.bridgeZ + 0.006 * S);
        cheek.rotation.set(0, sgn * 0.52, sgn * -0.15);
        animGroup.add(cheek);

        const cheekRivet = makeMesh(
            `mask_cheek_rivet_${tag}`,
            makeLatheProfile([[0, -0.004 * S], [0.009 * S, -0.004 * S], [0.009 * S, 0.003 * S], [0.005 * S, 0.007 * S], [0, 0.007 * S]], 10),
            matGold
        );
        cheekRivet.position.set(sgn * 0.114 * S * fitClearance, -0.018 * S, L.bridgeZ - 0.024 * S);
        cheekRivet.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(cheekRivet);
    }

    // 4. Snarling Upper Lip Arch & Upper Oni Fangs
    const upperLip = makeMesh(
        'mask_upper_lip',
        makeTaperedTube([
            [-0.072 * S * fitClearance, -0.056 * S, L.bridgeZ + 0.006 * S],
            [-0.038 * S * fitClearance, -0.046 * S, L.bridgeZ + 0.036 * S],
            [0, -0.044 * S, L.bridgeZ + 0.042 * S],
            [0.038 * S * fitClearance, -0.046 * S, L.bridgeZ + 0.036 * S],
            [0.072 * S * fitClearance, -0.056 * S, L.bridgeZ + 0.006 * S]
        ], [0.010 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.010 * S], 16, 8),
        matLacquerDeep
    );
    animGroup.add(upperLip);

    for (const [i, tx] of [-0.024, -0.008, 0.008, 0.024].entries()) {
        const tooth = makeMesh(
            `mask_upper_tooth_${i + 1}`,
            makeRoundedBox(0.013 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matHorn
        );
        tooth.position.set(tx * S * fitClearance, -0.058 * S, L.bridgeZ + 0.034 * S - Math.abs(tx) * 0.18 * S);
        animGroup.add(tooth);
    }

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upperFang = makeMesh(
            `mask_upper_fang_${tag}`,
            makeTaperedTube([
                [sgn * 0.042 * S * fitClearance, -0.046 * S, L.bridgeZ + 0.028 * S],
                [sgn * 0.046 * S * fitClearance, -0.074 * S, L.bridgeZ + 0.032 * S],
                [sgn * 0.041 * S * fitClearance, -0.094 * S, L.bridgeZ + 0.026 * S]
            ], [0.009 * S, 0.0065 * S, 0.002 * S], 10, 8),
            matHorn
        );
        animGroup.add(upperFang);
    }

    // 5. Ceremonial Oni Horns (Structure Knob: twin_curved | crown_triple | broken_oni)
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isBrokenRight = hornStyle === 'broken_oni' && sgn < 0;

        const ferrule = makeMesh(
            `mask_horn_ferrule_${tag}`,
            makeLatheProfile([
                [0, -0.010 * S],
                [L.rHornBase * 1.18, -0.010 * S],
                [L.rHornBase * 1.24, 0.004 * S],
                [L.rHornBase * 1.05, 0.020 * S],
                [0, 0.020 * S]
            ], 14),
            matGold
        );
        ferrule.position.set(sgn * L.hornX, L.hornY, L.hornZ);
        ferrule.rotation.set(0.32, 0, -sgn * 0.34);
        animGroup.add(ferrule);

        if (isBrokenRight) {
            const brokenStub = markNamedPart(makeMesh(
                'mask_horn_broken_r',
                makeTaperedTube([
                    [sgn * L.hornX, L.hornY - 0.006 * S, L.hornZ - 0.004 * S],
                    [sgn * (L.hornX + 0.024 * S), L.hornY + 0.042 * S, L.hornZ + 0.016 * S],
                    [sgn * (L.hornX + 0.036 * S), L.hornY + 0.068 * S, L.hornZ + 0.018 * S]
                ], [L.rHornBase, L.rHornBase * 0.82, L.rHornBase * 0.65], 8, 8),
                matHorn
            ));
            animGroup.add(brokenStub);

            const chipTip = makeMesh(
                'mask_horn_broken_tip_r',
                makeFaceted(new THREE.ConeGeometry(L.rHornBase * 0.64, 0.026 * S, 6)),
                matHorn
            );
            chipTip.position.set(sgn * (L.hornX + 0.041 * S), L.hornY + 0.078 * S, L.hornZ + 0.018 * S);
            chipTip.rotation.set(0.18, 0.3, -sgn * 0.45);
            animGroup.add(chipTip);

            const repairClamp = makeMesh(
                'mask_horn_repair_clamp_r',
                makeLatheProfile([[0, -0.006 * S], [L.rHornBase * 0.90, -0.006 * S], [L.rHornBase * 0.90, 0.006 * S], [0, 0.006 * S]], 12),
                matGold
            );
            repairClamp.position.set(sgn * (L.hornX + 0.024 * S), L.hornY + 0.042 * S, L.hornZ + 0.016 * S);
            repairClamp.rotation.set(0.28, 0, -sgn * 0.40);
            animGroup.add(repairClamp);
        } else {
            const horn = markNamedPart(makeMesh(
                `mask_horn_${tag}`,
                makeTaperedTube([
                    [sgn * L.hornX, L.hornY - 0.006 * S, L.hornZ - 0.004 * S],
                    [sgn * (L.hornX + 0.032 * S), L.hornY + 0.056 * S, L.hornZ + 0.022 * S],
                    [sgn * (L.hornX + 0.054 * S), L.hornY + 0.118 * S, L.hornZ + 0.010 * S],
                    [sgn * (L.hornX + 0.042 * S), L.hornY + 0.172 * S, L.hornZ - 0.014 * S]
                ], [L.rHornBase, L.rHornBase * 0.78, L.rHornBase * 0.44, 0.004 * S], 16, 10),
                matHorn
            ));
            animGroup.add(horn);

            const hornBand = makeMesh(
                `mask_horn_band_${tag}`,
                makeLatheProfile([[0, -0.005 * S], [L.rHornBase * 0.84, -0.005 * S], [L.rHornBase * 0.84, 0.005 * S], [0, 0.005 * S]], 12),
                matGold
            );
            hornBand.position.set(sgn * (L.hornX + 0.032 * S), L.hornY + 0.056 * S, L.hornZ + 0.022 * S);
            hornBand.rotation.set(0.18, 0, -sgn * 0.38);
            animGroup.add(hornBand);
        }
    }

    if (hornStyle === 'crown_triple') {
        const centerFerrule = makeMesh(
            'mask_crown_horn_ferrule',
            makeLatheProfile([
                [0, -0.008 * S],
                [0.024 * S, -0.008 * S],
                [0.026 * S, 0.006 * S],
                [0.019 * S, 0.018 * S],
                [0, 0.018 * S]
            ], 14),
            matGold
        );
        centerFerrule.position.set(0, L.hornY + 0.022 * S, L.hornZ + 0.006 * S);
        centerFerrule.rotation.x = 0.28;
        animGroup.add(centerFerrule);

        const centerHorn = markNamedPart(makeMesh(
            'mask_crown_center_horn',
            makeTaperedTube([
                [0, L.hornY + 0.018 * S, L.hornZ + 0.004 * S],
                [0, L.hornY + 0.072 * S, L.hornZ + 0.026 * S],
                [0, L.hornY + 0.132 * S, L.hornZ + 0.012 * S]
            ], [0.020 * S, 0.013 * S, 0.003 * S], 14, 10),
            matGold
        ));
        animGroup.add(centerHorn);
    }

    // 6. Articulated Lower Jaw (`mask_jaw_pivot` -> `mask_jaw_offset` for Zeroed Rest Pose)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', [openAmount * (28 * Math.PI / 180), 0, 0]);

    const jawShell = markNamedPart(makeMesh(
        'mask_jaw_shell',
        makeCurvedPatch(L.jawW, L.jawH, 0.015 * S, 0.064 * S, 0.022 * S, { segX: 14, segY: 8, oval: 0.65 }),
        matLacquer
    ));
    jawShell.position.set(0, -0.042 * S, L.bridgeZ + 0.020 * S);
    jawOffset.add(jawShell);

    const jawInnerWood = makeMesh(
        'mask_jaw_inner_wood',
        makeCurvedPatch(L.jawW * 0.88, L.jawH * 0.84, 0.007 * S, 0.060 * S, 0.020 * S, { segX: 10, segY: 6, oval: 0.65 }),
        matWoodInner
    );
    jawInnerWood.position.set(0, -0.042 * S, L.bridgeZ + 0.008 * S);
    jawOffset.add(jawInnerWood);

    const chinBoss = makeMesh(
        'mask_chin_boss',
        makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.010 * S, 2, 2.4),
        matLacquerDeep
    );
    chinBoss.position.set(0, -0.072 * S, L.bridgeZ + 0.028 * S);
    jawOffset.add(chinBoss);

    const chinStud = makeMesh(
        'mask_chin_gold_stud',
        makeLatheProfile([[0, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.004 * S], [0.006 * S, 0.008 * S], [0, 0.008 * S]], 12),
        matGold
    );
    chinStud.position.set(0, -0.072 * S, L.bridgeZ + 0.040 * S);
    chinStud.rotation.x = Math.PI * 0.5;
    jawOffset.add(chinStud);

    const lowerLip = makeMesh(
        'mask_lower_lip',
        makeTaperedTube([
            [-0.068 * S * fitClearance, -0.010 * S, L.bridgeZ + 0.006 * S],
            [-0.036 * S * fitClearance, -0.030 * S, L.bridgeZ + 0.034 * S],
            [0, -0.034 * S, L.bridgeZ + 0.040 * S],
            [0.036 * S * fitClearance, -0.030 * S, L.bridgeZ + 0.034 * S],
            [0.068 * S * fitClearance, -0.010 * S, L.bridgeZ + 0.006 * S]
        ], [0.009 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.009 * S], 14, 8),
        matLacquerDeep
    );
    jawOffset.add(lowerLip);

    for (const [i, tx] of [-0.022, -0.007, 0.007, 0.022].entries()) {
        const lowerTooth = makeMesh(
            `mask_lower_tooth_${i + 1}`,
            makeRoundedBox(0.012 * S, 0.016 * S, 0.011 * S, 0.004 * S, 2, 2.2),
            matHorn
        );
        lowerTooth.position.set(tx * S * fitClearance, -0.020 * S, L.bridgeZ + 0.032 * S - Math.abs(tx) * 0.16 * S);
        jawOffset.add(lowerTooth);
    }

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerTusk = markNamedPart(makeMesh(
            `mask_lower_tusk_${tag}`,
            makeTaperedTube([
                [sgn * 0.048 * S * fitClearance, -0.028 * S, L.bridgeZ + 0.022 * S],
                [sgn * 0.056 * S * fitClearance, 0.004 * S, L.bridgeZ + 0.034 * S],
                [sgn * 0.052 * S * fitClearance, 0.034 * S, L.bridgeZ + 0.028 * S]
            ], [0.011 * S, 0.008 * S, 0.0025 * S], 12, 8),
            matHorn
        ));
        jawOffset.add(lowerTusk);

        // Mechanical brass hinge trunnion bridging cheek and jaw
        const hingeBoss = makeMesh(
            `mask_jaw_hinge_${tag}`,
            makeLatheProfile([[0, -0.012 * S], [0.014 * S, -0.012 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 12),
            matGold
        );
        hingeBoss.position.set(sgn * 0.092 * S * fitClearance, 0, 0);
        hingeBoss.rotation.z = Math.PI * 0.5;
        jawOffset.add(hingeBoss);
    }

    // 7. Foldable Temple Arms (`temple_l_pivot` / `temple_r_pivot`) + Optional Skinned Kumihimo Tassels
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW * 0.88, L.templeY, L.templeAnchorZ],
            {
                role: 'temple_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 90] : [-90, 0] }
            }
        ));

        const hingeKnuckle = makeMesh(
            `temple_hinge_knuckle_${tag}`,
            makeRoundedBox(0.020 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matGold
        );
        templePivot.add(hingeKnuckle);

        const templeArm = makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube([
                [0, 0, 0.006 * S],
                [sgn * 0.014 * S, 0.002 * S, -L.templeLen * 0.45],
                [sgn * 0.010 * S, -0.004 * S, -L.templeLen * 0.82],
                [-sgn * 0.016 * S, -0.026 * S, -L.templeLen]
            ], [0.010 * S, 0.010 * S, 0.009 * S, 0.007 * S], 14, 8, { profile: 'strap', aspect: 0.45 }),
            matLacquerDeep
        );
        templePivot.add(templeArm);

        const earLoop = makeMesh(
            `temple_cord_loop_${tag}`,
            makeTaperedTube([
                [sgn * 0.008 * S, -0.002 * S, -L.templeLen * 0.78],
                [-sgn * 0.012 * S, -0.014 * S, -L.templeLen * 1.06],
                [-sgn * 0.052 * S, -0.018 * S, -L.templeLen * 1.14]
            ], [0.005 * S, 0.005 * S, 0.005 * S], 10, 6),
            matCord
        );
        templePivot.add(earLoop);

        if (hasTasselCords) {
            const knotRing = makeMesh(
                `tassel_ring_${tag}`,
                makeLatheProfile([[0, -0.007 * S], [0.013 * S, -0.007 * S], [0.015 * S, 0], [0.013 * S, 0.007 * S], [0, 0.007 * S]], 12),
                matGold
            );
            knotRing.position.set(sgn * (L.templeHalfW * 0.88 + 0.004 * S), L.templeY - 0.022 * S, L.templeAnchorZ + 0.004 * S);
            animGroup.add(knotRing);

            const tasselPivot = mountPivotAtLocal(
                `tassel_${tag}_pivot`,
                animGroup,
                [sgn * (L.templeHalfW * 0.88 + 0.004 * S), L.templeY - 0.024 * S, L.templeAnchorZ + 0.004 * S],
                {
                    role: 'tassel_sway',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['x', 'z'],
                    limitsDeg: { x: [-25, 25], z: [-25, 25] }
                }
            );
            const tasselRes = makeSkinnedTube(
                `tassel_cord_${tag}`,
                [
                    [0, 0.004 * S, 0],
                    [sgn * 0.012 * S, -0.055 * S, -0.004 * S],
                    [sgn * 0.018 * S, -0.115 * S, -0.008 * S],
                    [sgn * 0.022 * S, -0.168 * S, -0.006 * S]
                ],
                [0.006 * S, 0.007 * S, 0.015 * S, 0.019 * S],
                matCord,
                {
                    boneCount: 3,
                    bonePrefix: `tassel_${tag}`,
                    parent: tasselPivot,
                    pinRoot: true,
                    tubularSeg: 14,
                    radialSeg: 8
                }
            );
            const tasselBead = makeMesh(
                `tassel_bead_${tag}`,
                makeLatheProfile([[0, -0.008 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.004 * S], [0, 0.008 * S]], 10),
                matGold
            );
            tasselBead.position.set(sgn * 0.014 * S, -0.078 * S, -0.006 * S);
            tasselPivot.add(tasselBead);
            if (tasselRes && tasselRes.mesh) {
                tasselRes.mesh.receiveShadow = false;
            }
        }
    }

    // 8. Standard Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_mask_face',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.036 * S, L.bridgeZ],
        halfExtents: [L.maskW * 0.52, L.maskUpperH * 0.54, 0.055 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw',
        type: 'box',
        parentNode: jawPivot,
        center: [0, -0.042 * S, L.bridgeZ + 0.012 * S],
        halfExtents: [L.jawW * 0.50, L.jawH * 0.52, 0.042 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_horns',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.hornY + 0.085 * S, L.hornZ + 0.006 * S],
        halfExtents: [L.hornX + 0.060 * S, 0.095 * S, 0.040 * S],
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