// Asset: happiest_theater_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Happiest Theater Mask (Thalia Comedy Mask) — Wearable face_wear with articulated laughing jaw, foldable temples & optional crown/tassel.

export const meta = {
    id: 'happiest_theater_mask',
    name: 'Happiest Theater Mask',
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
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'theater', 'comedy', 'wearable', 'face_wear', 'venetian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'gilded_ivory',
            options: ['gilded_ivory', 'carnival_crimson', 'starlight_azure']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.9,
            max: 1.15,
            step: 0.05
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.25,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        hasCrownCrest: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasRibbonTassel: {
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
            label: 'Gilded Ivory Comedy',
            values: {
                colorway: 'gilded_ivory',
                fitClearance: 1.0,
                openAmount: 0.25,
                hasCrownCrest: true,
                hasRibbonTassel: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Minimal Stage Mask',
            values: {
                colorway: 'gilded_ivory',
                fitClearance: 0.9,
                openAmount: 0.0,
                hasCrownCrest: false,
                hasRibbonTassel: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Carnival Laugh',
            values: {
                colorway: 'carnival_crimson',
                fitClearance: 1.1,
                openAmount: 0.75,
                hasCrownCrest: true,
                hasRibbonTassel: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Starlight Encore',
            values: {
                colorway: 'starlight_azure',
                fitClearance: 1.05,
                openAmount: 0.5,
                hasCrownCrest: true,
                hasRibbonTassel: false,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Full Laugh Ribbon',
            values: {
                colorway: 'carnival_crimson',
                fitClearance: 0.95,
                openAmount: 1.0,
                hasCrownCrest: false,
                hasRibbonTassel: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'tragedy_theater_mask',
        'venetian_feather_plume_hat',
        'stage_spotlight_rig',
        'velvet_curtain_arch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeBeveledExtrude, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_ivory', 'carnival_crimson', 'starlight_azure'], 'gilded_ivory');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        openAmount,
        hasCrownCrest,
        hasRibbonTassel,
        nightMode,
        scale: S
    });

    const PALETTES = {
        gilded_ivory: {
            porcelain: '#FFF6E5',
            velvet: '#8E2438',
            brass: '#D4A24C',
            blush: '#FF8A80',
            lip: '#C93B4B',
            gem: '#FF9E2C',
            cavity: '#2B1B24'
        },
        carnival_crimson: {
            porcelain: '#C93B4B',
            velvet: '#3B1C32',
            brass: '#E2B45A',
            blush: '#FF9E8A',
            lip: '#FFF6E5',
            gem: '#FF3B6B',
            cavity: '#24141D'
        },
        starlight_azure: {
            porcelain: '#2F6FD6',
            velvet: '#1E2942',
            brass: '#C9D6E4',
            blush: '#FF9AA8',
            lip: '#E65C7A',
            gem: '#00E5FF',
            cavity: '#151B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_ivory;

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

    const baseTempleHalfW = (clr && clr.templeHalfW ? clr.templeHalfW : 0.145) * S;
    const baseTempleLen = (clr && clr.templeLen ? clr.templeLen : 0.21) * S;
    const baseBridgeZ = (clr && clr.bridgeZ ? clr.bridgeZ : 0.048) * S;

    const L = strictLayout({
        S,
        templeHalfW: baseTempleHalfW,
        templeLen: baseTempleLen,
        frontZ: Math.max(0.052 * S, baseBridgeZ + 0.012 * S),
        maskW: baseTempleHalfW * 2.04,
        upperH: 0.205 * S,
        shellThick: 0.016 * S,
        upperCenterY: 0.044 * S,
        jawHingeY: -0.046 * S,
        jawHingeZ: 0.010 * S,
        jawW: baseTempleHalfW * 1.62,
        jawH: 0.115 * S,
        templeY: 0.030 * S,
        templeZ: -0.016 * S,
        rCheek: 0.036 * S,
        rGem: 0.022 * S,
        rHinge: 0.012 * S,
        jawOpenRad: openAmount * (24 * Math.PI / 180)
    });

    const matPorcelain = makeMat('mat_mask_porcelain', 'primary_surface', {
        color: pal.porcelain,
        roughness: 0.36,
        metalness: 0.04,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_mask_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBlush = makeMat('mat_mask_blush', 'organic_skin', {
        color: pal.blush,
        roughness: 0.44,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLip = makeMat('mat_mask_lip', 'secondary_trim', {
        color: pal.lip,
        roughness: 0.34,
        metalness: 0.04,
        clearcoat: 0.40,
        clearcoatRoughness: 0.18
    });
    const matCavity = makeMat('mat_mask_cavity', 'stone_mineral', {
        color: pal.cavity,
        roughness: 0.92,
        metalness: 0.0
    });
    const matTeeth = makeMat('mat_mask_teeth', 'primary_surface', {
        color: '#FFFDF7',
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.45,
        clearcoatRoughness: 0.15
    });
    const matGem = makeMat('mat_mask_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBackSeal = makeCanvasDecal('mat_back_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#3B1826';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B45A';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.15)}px Georgia, serif`;
        ctx.fillText('THALIA', cx, cy - h * 0.12, w * 0.66);
        ctx.fillStyle = '#E2B45A';
        ctx.font = `bold ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.fillText('COMEDY', cx, cy + h * 0.08, w * 0.64);
        ctx.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx.fillText('★ STAGE I ★', cx, cy + h * 0.24, w * 0.60);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.48,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_ivory;
        if (matByName.mat_mask_porcelain) matByName.mat_mask_porcelain.color.set(p.porcelain);
        if (matByName.mat_mask_velvet) matByName.mat_mask_velvet.color.set(p.velvet);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.brass);
        if (matByName.mat_mask_blush) matByName.mat_mask_blush.color.set(p.blush);
        if (matByName.mat_mask_lip) matByName.mat_mask_lip.color.set(p.lip);
        if (matByName.mat_mask_cavity) matByName.mat_mask_cavity.color.set(p.cavity);
        if (matByName.mat_mask_gem) {
            matByName.mat_mask_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_mask_gem, p.gem, 0.25);
            setNightEmissive(matByName.mat_mask_gem, p.gem, 1.45);
        }
    });

    // 1. Primary Upper Porcelain Mask Shell & Plush Velvet Back Liner
    const upperShell = markNamedPart(makeMesh(
        'mask_upper_shell',
        makeCurvedPatch(L.maskW, L.upperH, L.shellThick, 0.38, 0.16, { segX: 16, segY: 12, oval: 0.82 }),
        matPorcelain
    ));
    upperShell.position.set(0, L.upperCenterY, L.frontZ);
    animGroup.add(upperShell);

    const innerLiner = markNamedPart(makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.maskW * 0.88, L.upperH * 0.86, L.shellThick * 0.55, 0.38, 0.16, { segX: 14, segY: 10, oval: 0.82 }),
        matVelvet
    ));
    innerLiner.position.set(0, L.upperCenterY, L.frontZ - L.shellThick * 0.72);
    animGroup.add(innerLiner);

    mountSurfaceDecal('mask_maker_seal', innerLiner, matBackSeal, [0.068 * S, 0.068 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.018 * S]
    });

    const noseCushion = makeMesh(
        'mask_nose_cushion',
        makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.009 * S, 2, 2.5),
        matVelvet
    );
    noseCushion.position.set(0, -0.004 * S, L.frontZ - L.shellThick * 1.18);
    animGroup.add(noseCushion);

    // 2. Sculpted Gilded Forehead & Cheek Filigree Rim Molding
    const rimPointsTop = [
        [-L.maskW * 0.46, 0.025 * S, L.frontZ - 0.058 * S],
        [-L.maskW * 0.34, 0.118 * S, L.frontZ - 0.026 * S],
        [-L.maskW * 0.14, 0.146 * S, L.frontZ + 0.002 * S],
        [0, 0.152 * S, L.frontZ + 0.008 * S],
        [L.maskW * 0.14, 0.146 * S, L.frontZ + 0.002 * S],
        [L.maskW * 0.34, 0.118 * S, L.frontZ - 0.026 * S],
        [L.maskW * 0.46, 0.025 * S, L.frontZ - 0.058 * S]
    ];
    const topRim = markNamedPart(makeMesh(
        'mask_rim_top',
        makeTaperedTube(rimPointsTop, [0.008 * S, 0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S], 18, 8),
        matBrass
    ));
    animGroup.add(topRim);

    // 3. Ecstatic Laughing Crescent Eyes, High Arched Brows & Rosy Apple Cheeks
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;

        const eyeRecessPts = [
            [sgn * 0.028 * S, 0.040 * S, L.frontZ + 0.003 * S],
            [sgn * 0.056 * S, 0.062 * S, L.frontZ - 0.004 * S],
            [sgn * 0.088 * S, 0.044 * S, L.frontZ - 0.018 * S]
        ];
        animGroup.add(makeMesh(
            `eye_recess_${side}`,
            makeTaperedTube(eyeRecessPts, [0.007 * S, 0.011 * S, 0.007 * S], 12, 8),
            matCavity
        ));

        const eyeArchPts = [
            [sgn * 0.024 * S, 0.043 * S, L.frontZ + 0.009 * S],
            [sgn * 0.056 * S, 0.070 * S, L.frontZ + 0.004 * S],
            [sgn * 0.092 * S, 0.046 * S, L.frontZ - 0.012 * S],
            [sgn * 0.104 * S, 0.058 * S, L.frontZ - 0.018 * S]
        ];
        animGroup.add(markNamedPart(makeMesh(
            `eye_happy_arc_${side}`,
            makeTaperedTube(eyeArchPts, [0.006 * S, 0.009 * S, 0.008 * S, 0.005 * S], 14, 8),
            matBrass
        )));

        const browPts = [
            [sgn * 0.022 * S, 0.092 * S, L.frontZ + 0.008 * S],
            [sgn * 0.058 * S, 0.114 * S, L.frontZ + 0.001 * S],
            [sgn * 0.098 * S, 0.094 * S, L.frontZ - 0.016 * S]
        ];
        animGroup.add(makeMesh(
            `brow_joy_arc_${side}`,
            makeTaperedTube(browPts, [0.0065 * S, 0.0095 * S, 0.0055 * S], 12, 8),
            matBrass
        ));

        const cheekPuff = makeMesh(
            `cheek_apple_${side}`,
            makeSmoothBlob(L.rCheek, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.56, seed: 11 + idx }),
            matPorcelain
        );
        cheekPuff.position.set(sgn * 0.076 * S, 0.004 * S, L.frontZ - 0.008 * S);
        cheekPuff.rotation.y = sgn * 0.34;
        animGroup.add(cheekPuff);

        const cheekBlush = makeMesh(
            `cheek_blush_${side}`,
            makeSmoothBlob(L.rCheek * 0.72, { wSeg: 12, hSeg: 8, amp: 0.02, scaleX: 1.12, scaleY: 0.82, scaleZ: 0.35, seed: 23 + idx }),
            matBlush
        );
        cheekBlush.position.set(sgn * 0.078 * S, 0.002 * S, L.frontZ + 0.006 * S);
        cheekBlush.rotation.y = sgn * 0.36;
        animGroup.add(cheekBlush);

        const cheekStar = makeMesh(
            `cheek_star_gem_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)),
            matGem,
            false
        );
        cheekStar.position.set(sgn * 0.104 * S, 0.018 * S, L.frontZ - 0.014 * S);
        cheekStar.scale.set(1.0, 1.0, 0.55);
        animGroup.add(cheekStar);

        const cheekRimPts = [
            [sgn * L.maskW * 0.46, 0.025 * S, L.frontZ - 0.058 * S],
            [sgn * L.maskW * 0.42, -0.022 * S, L.frontZ - 0.046 * S],
            [sgn * L.maskW * 0.30, -0.048 * S, L.frontZ - 0.018 * S]
        ];
        animGroup.add(makeMesh(
            `mask_rim_cheek_${side}`,
            makeTaperedTube(cheekRimPts, [0.008 * S, 0.009 * S, 0.008 * S], 10, 8),
            matBrass
        ));
    }

    // 4. Sculpted Cheerful Upturned Nose & Ecstatic Upper Grin + Pearly Teeth
    const noseBridge = markNamedPart(makeMesh(
        'mask_nose_sculpt',
        makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.82, scaleY: 1.32, scaleZ: 1.05, seed: 37 }),
        matPorcelain
    ));
    noseBridge.position.set(0, 0.024 * S, L.frontZ + 0.018 * S);
    noseBridge.rotation.x = -0.22;
    animGroup.add(noseBridge);

    const noseTip = makeMesh(
        'mask_nose_tip',
        makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95, seed: 41 }),
        matBlush
    );
    noseTip.position.set(0, 0.008 * S, L.frontZ + 0.030 * S);
    animGroup.add(noseTip);

    const upperLipPts = [
        [-0.088 * S, -0.008 * S, L.frontZ - 0.012 * S],
        [-0.052 * S, -0.036 * S, L.frontZ + 0.008 * S],
        [0, -0.044 * S, L.frontZ + 0.018 * S],
        [0.052 * S, -0.036 * S, L.frontZ + 0.008 * S],
        [0.088 * S, -0.008 * S, L.frontZ - 0.012 * S]
    ];
    animGroup.add(markNamedPart(makeMesh(
        'smile_upper_lip',
        makeTaperedTube(upperLipPts, [0.007 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.007 * S], 16, 8),
        matLip
    )));

    const upperTeeth = makeMesh(
        'smile_upper_teeth',
        makeCurvedPatch(0.112 * S, 0.022 * S, 0.009 * S, 0.42, 0.08, { segX: 12, segY: 4, oval: 0.55 }),
        matTeeth
    );
    upperTeeth.position.set(0, -0.052 * S, L.frontZ + 0.008 * S);
    animGroup.add(upperTeeth);

    const mouthBack = makeMesh(
        'mouth_cavity_upper',
        makeCurvedPatch(0.132 * S, 0.055 * S, 0.010 * S, 0.36, 0.12, { segX: 10, segY: 6, oval: 0.72 }),
        matCavity
    );
    mouthBack.position.set(0, -0.056 * S, L.frontZ - 0.004 * S);
    animGroup.add(mouthBack);

    // 5. Articulated Laughing Lower Jaw (mask_jaw_pivot -> mask_jaw_offset)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
        role: 'jaw_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const jawShell = markNamedPart(makeMesh(
        'mask_jaw_shell',
        makeCurvedPatch(L.jawW, L.jawH, L.shellThick * 0.92, 0.44, 0.20, { segX: 14, segY: 10, oval: 0.85 }),
        matPorcelain
    ));
    jawShell.position.set(0, -0.054 * S, L.frontZ - L.jawHingeZ - 0.004 * S);
    jawOffset.add(jawShell);

    const jawLiner = makeMesh(
        'mask_jaw_liner',
        makeCurvedPatch(L.jawW * 0.86, L.jawH * 0.84, L.shellThick * 0.50, 0.44, 0.20, { segX: 10, segY: 8, oval: 0.85 }),
        matVelvet
    );
    jawLiner.position.set(0, -0.054 * S, L.frontZ - L.jawHingeZ - L.shellThick * 0.78);
    jawOffset.add(jawLiner);

    const lowerLipPts = [
        [-0.082 * S, 0.012 * S, L.frontZ - L.jawHingeZ - 0.016 * S],
        [-0.048 * S, -0.028 * S, L.frontZ - L.jawHingeZ + 0.006 * S],
        [0, -0.040 * S, L.frontZ - L.jawHingeZ + 0.015 * S],
        [0.048 * S, -0.028 * S, L.frontZ - L.jawHingeZ + 0.006 * S],
        [0.082 * S, 0.012 * S, L.frontZ - L.jawHingeZ - 0.016 * S]
    ];
    jawOffset.add(markNamedPart(makeMesh(
        'smile_lower_lip',
        makeTaperedTube(lowerLipPts, [0.007 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.007 * S], 16, 8),
        matLip
    )));

    const laughTongue = makeMesh(
        'laugh_tongue',
        makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.95, seed: 53 }),
        matBlush
    );
    laughTongue.position.set(0, -0.026 * S, L.frontZ - L.jawHingeZ - 0.002 * S);
    jawOffset.add(laughTongue);

    const chinMedallion = makeMesh(
        'jaw_chin_medallion',
        makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.024 * S, 0.005 * S],
            [0.018 * S, 0.010 * S],
            [0, 0.012 * S]
        ], 14),
        matBrass
    );
    chinMedallion.position.set(0, -0.088 * S, L.frontZ - L.jawHingeZ + 0.003 * S);
    chinMedallion.rotation.x = Math.PI * 0.5;
    jawOffset.add(chinMedallion);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const jawPin = makeMesh(
            `jaw_hinge_pin_${side}`,
            makeRoundedBox(0.020 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        jawPin.position.set(sgn * L.jawW * 0.48, 0, -0.004 * S);
        jawOffset.add(jawPin);
    }

    // 6. Optional Sunburst Comedy Crown Crest & Glowing Stage Star Core
    if (hasCrownCrest) {
        const crownArchPts = [
            [-0.105 * S, 0.132 * S, L.frontZ - 0.018 * S],
            [-0.056 * S, 0.164 * S, L.frontZ - 0.002 * S],
            [0, 0.176 * S, L.frontZ + 0.006 * S],
            [0.056 * S, 0.164 * S, L.frontZ - 0.002 * S],
            [0.105 * S, 0.132 * S, L.frontZ - 0.018 * S]
        ];
        animGroup.add(markNamedPart(makeMesh(
            'crown_velvet_arch',
            makeTaperedTube(crownArchPts, [0.010 * S, 0.016 * S, 0.020 * S, 0.016 * S, 0.010 * S], 14, 8),
            matVelvet
        )));

        const rayShape = [
            [-0.010 * S, 0],
            [0.010 * S, 0],
            [0.005 * S, 0.058 * S],
            [0, 0.072 * S],
            [-0.005 * S, 0.058 * S]
        ];
        const rayAngles = [-0.62, -0.30, 0, 0.30, 0.62];
        for (let i = 0; i < rayAngles.length; i++) {
            const ang = rayAngles[i];
            const scaleRay = i === 2 ? 1.18 : (i === 1 || i === 3 ? 0.96 : 0.78);
            const rayMesh = makeMesh(
                `crown_sunburst_ray_${i + 1}`,
                makeBeveledExtrude(rayShape, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }),
                matBrass
            );
            rayMesh.position.set(
                Math.sin(ang) * 0.095 * S,
                0.156 * S - Math.abs(ang) * 0.032 * S,
                L.frontZ + 0.002 * S - Math.abs(ang) * 0.026 * S
            );
            rayMesh.rotation.z = -ang;
            rayMesh.rotation.x = -0.14;
            rayMesh.scale.set(scaleRay, scaleRay, 1.0);
            animGroup.add(rayMesh);
        }

        const gemBezel = makeMesh(
            'crown_gem_bezel',
            makeLatheProfile([
                [0, 0],
                [L.rGem * 1.32, 0],
                [L.rGem * 1.42, 0.008 * S],
                [L.rGem * 1.08, 0.015 * S],
                [0, 0.012 * S]
            ], 14),
            matBrass
        );
        gemBezel.position.set(0, 0.166 * S, L.frontZ + 0.008 * S);
        gemBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(gemBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.166 * S, L.frontZ + 0.020 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const crownGem = makeMesh(
            'crown_star_gem',
            makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
            matGem,
            false
        );
        crownGem.scale.set(0.95, 1.15, 0.65);
        corePivot.add(crownGem);
    }

    // 7. Foldable Sculpted Temple Arms (temple_l_pivot / temple_r_pivot) & Asymmetric Venetian Ribbon Tassel
    const templeOffsets = {};
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const pivotName = `temple_${side}_pivot`;
        const tPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeZ], {
            role: 'temple_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `temple_${side}_offset`, { rot: [0, 0, 0] });
        templeOffsets[side] = tOffset;

        const hingeKnuckle = makeMesh(
            `temple_hinge_knuckle_${side}`,
            makeRoundedBox(0.022 * S, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.5),
            matBrass
        );
        hingeKnuckle.position.set(-sgn * 0.008 * S, 0, 0.006 * S);
        tOffset.add(hingeKnuckle);

        const rosette = makeMesh(
            `temple_rosette_${side}`,
            makeLatheProfile([
                [0, 0],
                [0.017 * S, 0],
                [0.019 * S, 0.005 * S],
                [0.013 * S, 0.010 * S],
                [0, 0.011 * S]
            ], 12),
            matBrass
        );
        rosette.position.set(sgn * 0.004 * S, 0, 0.004 * S);
        rosette.rotation.z = -sgn * Math.PI * 0.5;
        tOffset.add(rosette);

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.38],
            [sgn * 0.002 * S, 0.002 * S, -L.templeLen * 0.74],
            [-sgn * 0.008 * S, -0.024 * S, -L.templeLen * 0.94],
            [-sgn * 0.012 * S, -0.056 * S, -L.templeLen]
        ];
        tOffset.add(markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.0085 * S, 0.008 * S, 0.0075 * S, 0.007 * S, 0.006 * S], 16, 8),
            matBrass
        )));

        const earTip = makeMesh(
            `temple_velvet_tip_${side}`,
            makeRoundedBox(0.016 * S, 0.036 * S, 0.020 * S, 0.006 * S, 2, 2.5),
            matVelvet
        );
        earTip.position.set(-sgn * 0.011 * S, -0.048 * S, -L.templeLen * 0.98);
        earTip.rotation.x = 0.28;
        tOffset.add(earTip);

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: tOffset,
            center: [0, -0.012 * S, -L.templeLen * 0.5],
            halfExtents: [0.018 * S, 0.036 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    if (hasRibbonTassel) {
        const bowKnot = makeMesh(
            'ribbon_bow_knot',
            makeRoundedBox(0.022 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.5),
            matVelvet
        );
        bowKnot.position.set(0.014 * S, -0.014 * S, 0.002 * S);
        templeOffsets.l.add(bowKnot);

        for (const [bIdx, bSgn] of [1, -1].entries()) {
            const loopPts = [
                [0.014 * S, -0.014 * S, 0.002 * S],
                [0.034 * S, -0.010 * S + bSgn * 0.018 * S, 0.006 * S - bSgn * 0.014 * S],
                [0.020 * S, -0.016 * S + bSgn * 0.008 * S, -0.006 * S - bSgn * 0.010 * S]
            ];
            templeOffsets.l.add(makeMesh(
                `ribbon_bow_loop_${bIdx + 1}`,
                makeTaperedTube(loopPts, [0.006 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'ribbon', aspect: 1.5 }),
                matVelvet
            ));
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', templeOffsets.l, [0.016 * S, -0.024 * S, 0.002 * S], {
            role: 'ribbon_tassel',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-30, 35], z: [-25, 35] }
        }));

        const tasselPts = [
            [0, 0, 0],
            [0.012 * S, -0.048 * S, -0.006 * S],
            [0.020 * S, -0.098 * S, -0.010 * S],
            [0.016 * S, -0.145 * S, -0.004 * S]
        ];
        const tasselRig = makeSkinnedTube('venetian_ribbon_tail', tasselPts, [0.008 * S, 0.010 * S, 0.011 * S, 0.007 * S], matVelvet, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.6,
            normalHint: [1, 0, 0]
        });

        const bellCap = makeMesh(
            'tassel_gold_cap',
            makeLatheProfile([
                [0, 0],
                [0.010 * S, 0],
                [0.013 * S, -0.010 * S],
                [0.016 * S, -0.028 * S],
                [0, -0.032 * S]
            ], 12),
            matBrass
        );
        bellCap.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bellCap);
    }

    // 8. Standard Hardware Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_mask_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.upperCenterY, L.frontZ - 0.018 * S],
        halfExtents: [L.maskW * 0.50, L.upperH * 0.52, 0.052 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw',
        type: 'box',
        parentNode: jawOffset,
        center: [0, -0.052 * S, L.frontZ - L.jawHingeZ - 0.010 * S],
        halfExtents: [L.jawW * 0.48, L.jawH * 0.50, 0.042 * S],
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