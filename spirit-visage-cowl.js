// Asset: spirit_visage_cowl | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Armored fantasy spirit cowl with articulated flip-up visage plate, horned crest, and skinned spectral hood-plume.
// Pivot: attach-point (socket_head_top), locked 1:1 scale, host-envelope cleared with flatten_crown hair occlusion.

export const meta = {
    id: 'spirit_visage_cowl',
    name: 'Spirit Visage Cowl',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_visor', 'arcane_emissive'],
    sceneTags: ['cowl', 'hood', 'helmet', 'visor', 'spirit', 'wearable', 'fantasy', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'jade_spirit',
            options: ['jade_spirit', 'astral_sapphire', 'crimson_wraith']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.04,
            min: 1.0,
            max: 1.16,
            step: 0.04
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        hasHornCrest: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasSpiritPlume: {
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
            label: 'Jade Spirit Cowl',
            values: {
                colorway: 'jade_spirit',
                fitClearance: 1.04,
                openAmount: 0.0,
                hasHornCrest: true,
                hasSpiritPlume: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Sleek Hood Only',
            values: {
                colorway: 'jade_spirit',
                fitClearance: 1.0,
                openAmount: 0.0,
                hasHornCrest: false,
                hasSpiritPlume: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Astral Crown',
            values: {
                colorway: 'astral_sapphire',
                fitClearance: 1.12,
                openAmount: 0.25,
                hasHornCrest: true,
                hasSpiritPlume: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Awakened Night Visage',
            values: {
                colorway: 'jade_spirit',
                fitClearance: 1.08,
                openAmount: 0.5,
                hasHornCrest: true,
                hasSpiritPlume: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Raised Crimson Visor',
            values: {
                colorway: 'crimson_wraith',
                fitClearance: 1.04,
                openAmount: 0.75,
                hasHornCrest: true,
                hasSpiritPlume: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'spirit_visage_mantle',
        'spectral_warden_blade',
        'jade_spirit_lantern',
        'astral_ranger_chibi'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetShell, makeHelmetVisor, makeHoodShell, evalVinylHeadPoint,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_spirit', 'astral_sapphire', 'crimson_wraith'], 'jade_spirit');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.16, 1.04);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasHornCrest = options.hasHornCrest !== undefined ? Boolean(options.hasHornCrest) : true;
    const hasSpiritPlume = options.hasSpiritPlume !== undefined ? Boolean(options.hasSpiritPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasHornCrest, hasSpiritPlume, nightMode, scale: S });

    const PALETTES = {
        jade_spirit: {
            cloth: '#1F5248',
            armor: '#2C3840',
            trim: '#D4A24C',
            visor: '#172928',
            horn: '#C9DBC8',
            core: '#2EFFA8'
        },
        astral_sapphire: {
            cloth: '#233D6E',
            armor: '#2B3448',
            trim: '#B8C8DC',
            visor: '#18243A',
            horn: '#CADAF0',
            core: '#00E5FF'
        },
        crimson_wraith: {
            cloth: '#5C2230',
            armor: '#362A32',
            trim: '#D49A52',
            visor: '#28171D',
            horn: '#E0CEC4',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_spirit;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        innerRx: Math.max(0.185 * S, (clr.innerRx || 0.19 * S)),
        innerRz: Math.max(0.185 * S, (clr.innerRz || 0.19 * S)),
        helmExpand: 1.08 * fitClearance,
        hoodExpand: 1.19 * fitClearance,
        visorPivotRelY: 0.035 * headH,
        visorPivotRelZ: 0.015 * headH,
        trunnionX: 0.56 * headH * fitClearance,
        collarY: -headH * 0.48 - headH * 0.50,
        rTrunnion: 0.032 * S,
        rGem: 0.028 * S,
        rRivet: 0.010 * S,
        rMedallion: 0.048 * S,
        rBead: 0.018 * S,
        openRad: openAmount * (78 * Math.PI / 180)
    });

    const matCloth = makeMat('mat_cowl_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matArmor = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microTexture: true,
        microKind: 'metal',
        aoMode: 'cool'
    });
    const matTrim = makeMat('mat_trim_brass', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matVisor = makeMat('mat_visor_lacquer', 'glass_clear', {
        color: pal.visor,
        roughness: 0.14,
        metalness: 0.34,
        hdrMetalness: 0.68,
        clearcoat: 0.72,
        clearcoatRoughness: 0.12
    });
    const matHorn = makeMat('mat_horn_bone', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.66,
        metalness: 0.04,
        microTexture: true,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_spirit_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_spirit_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#182428';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.22, cy);
        ctx.lineTo(cx, cy + h * 0.28);
        ctx.lineTo(cx - w * 0.22, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.20,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.1 : 0.2,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.2,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_spirit;
        if (matByName.mat_cowl_cloth) matByName.mat_cowl_cloth.color.set(p.cloth);
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.armor);
        if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.trim);
        if (matByName.mat_visor_lacquer) matByName.mat_visor_lacquer.color.set(p.visor);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.horn);
        if (matByName.mat_spirit_core) {
            matByName.mat_spirit_core.color.set(p.core);
            setDayEmissive(matByName.mat_spirit_core, p.core, 0.32);
            setNightEmissive(matByName.mat_spirit_core, p.core, 1.45);
        }
        if (matByName.mat_spirit_rune_decal) {
            setDayEmissive(matByName.mat_spirit_rune_decal, p.core, 0.2);
            setNightEmissive(matByName.mat_spirit_rune_decal, p.core, 1.1);
        }
    });

    // 1. Inner Armored Helm Liner & Outer Spirit Cowl Shell
    const helmCfg = {
        style: 'combat_helm',
        expand: L.helmExpand,
        crownExpand: L.helmExpand + 0.02,
        sideExpand: L.helmExpand,
        backExpand: L.helmExpand + 0.03,
        wallThick: 0.016 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 34,
        faceBotElevDeg: -36,
        chinGuard: false,
        browPeak: 0.022 * S,
        browOverhang: 0.018 * S,
        napeFlare: 0.016 * S,
        segA: lodSeg(24, 16),
        segR: lodSeg(14, 10)
    };
    const innerHelm = markNamedPart(makeMesh('cowl_inner_helm', makeHelmetShell(L.headH, helmCfg), matArmor));
    innerHelm.position.set(0, L.headCenterY, 0);
    animGroup.add(innerHelm);

    const hoodGeo = makeHoodShell(L.headH, {
        style: 'assassin_cowl',
        expand: L.hoodExpand,
        crownExpand: L.hoodExpand + 0.05,
        sideExpand: L.hoodExpand + 0.02,
        backExpand: L.hoodExpand + 0.06,
        wallThick: 0.022 * S,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 38,
        faceBotElevDeg: -46,
        browPeak: 0.044 * S,
        browOverhang: 0.046 * S,
        tailLength: 0.16 * S,
        tailDroop: 0.075 * S,
        tailPinch: 0.34,
        neckDrapeDrop: 0.10 * S,
        shoulderFlare: 0.040 * S,
        foldAmp: 0.008 * S,
        foldFreq: 6,
        segA: lodSeg(24, 16),
        segR: lodSeg(16, 10)
    });
    const hoodShell = markNamedPart(makeMesh('spirit_hood_shell', hoodGeo, matCloth));
    hoodShell.position.set(0, L.headCenterY, 0);
    animGroup.add(hoodShell);

    // 2. Brow Diadem Crest & Rotating Spirit Core Gem (core_pivot)
    const browPt = evalVinylHeadPoint(L.headH, 0, 42, 0.044 * S * fitClearance);
    const browY = L.headCenterY + browPt[1];
    const browZ = browPt[2];

    const browDiadem = markNamedPart(makeMesh(
        'brow_diadem_plate',
        makeBeveledExtrude(
            [[-0.072 * S, -0.018 * S], [-0.036 * S, 0.022 * S], [0, 0.048 * S], [0.036 * S, 0.022 * S], [0.072 * S, -0.018 * S], [0.028 * S, -0.026 * S], [0, -0.042 * S], [-0.028 * S, -0.026 * S]],
            0.020 * S,
            0.005 * S
        ),
        matTrim
    ));
    browDiadem.position.set(0, browY, browZ + 0.006 * S);
    browDiadem.rotation.x = -0.34;
    animGroup.add(browDiadem);

    const gemBezel = makeMesh(
        'brow_gem_bezel',
        makeLatheProfile([[0, 0], [L.rGem * 1.38, 0], [L.rGem * 1.44, 0.014 * S], [L.rGem * 1.15, 0.020 * S], [0, 0.016 * S]], lodSeg(10, 6)),
        matArmor
    );
    gemBezel.position.set(0, browY - 0.002 * S, browZ + 0.014 * S);
    gemBezel.rotation.x = Math.PI * 0.5 - 0.34;
    animGroup.add(gemBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, browY - 0.004 * S, browZ + 0.028 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    coreGemGeo.scale(0.82, 1.25, 0.65);
    corePivot.add(markNamedPart(makeMesh('spirit_core_gem', coreGemGeo, matCore, false)));

    // 3. Articulated Flip-Up Spirit Visage Plate (visor_pivot -> visor_open_offset)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.headCenterY + L.visorPivotRelY, L.visorPivotRelZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.015 * S,
        domeBulge: 0.016 * S,
        keelRidge: 0.015 * S,
        browStep: 0.011 * S,
        noseNotch: 0.009 * S,
        pivotOrigin: [0, L.visorPivotRelY, L.visorPivotRelZ]
    });
    const visorPlate = markNamedPart(makeMesh('spirit_visor_plate', visorGeo, matVisor));
    visorOffset.add(visorPlate);

    const toVisorLocal = (pt) => [pt[0], pt[1] - L.visorPivotRelY, pt[2] - L.visorPivotRelZ];

    // Glowing Spirit Eye Slits & Cheek Plates mounted on visorOffset
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const eyePt = toVisorLocal(evalVinylHeadPoint(L.headH, sgn * 24, 6, 0.032 * S * fitClearance));
        const eyeSlit = makeMesh(
            `visor_eye_slit_${tag}`,
            makeBeveledExtrude(
                [[-0.036 * S, -0.006 * S], [0.036 * S, -0.011 * S], [0.044 * S, 0.006 * S], [-0.028 * S, 0.011 * S]],
                0.012 * S,
                0.003 * S
            ),
            matCore,
            false
        );
        eyeSlit.position.set(eyePt[0], eyePt[1], eyePt[2]);
        eyeSlit.rotation.set(0.06, sgn * 0.42, sgn * 0.22);
        visorOffset.add(eyeSlit);

        const cheekPt = toVisorLocal(evalVinylHeadPoint(L.headH, sgn * 36, -18, 0.034 * S * fitClearance));
        const cheekVent = makeMesh(
            `visor_cheek_trim_${tag}`,
            makeRoundedBox(0.042 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        cheekVent.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekVent.rotation.set(0.14, sgn * 0.62, -sgn * 0.28);
        visorOffset.add(cheekVent);

        const fangPt = toVisorLocal(evalVinylHeadPoint(L.headH, sgn * 16, -28, 0.030 * S * fitClearance));
        const chinFang = makeMesh(
            `visor_chin_fang_${tag}`,
            makeBeveledExtrude(
                [[-0.010 * S, 0.018 * S], [0.012 * S, 0.014 * S], [0.004 * S, -0.022 * S], [-0.012 * S, -0.004 * S]],
                0.012 * S,
                0.003 * S
            ),
            matTrim
        );
        chinFang.position.set(fangPt[0], fangPt[1], fangPt[2]);
        chinFang.rotation.set(0.22, sgn * 0.28, sgn * 0.10);
        visorOffset.add(chinFang);
    }

    const nosePt = toVisorLocal(evalVinylHeadPoint(L.headH, 0, -4, 0.038 * S * fitClearance));
    const noseBridge = makeMesh(
        'visor_nose_crest',
        makeRoundedBox(0.018 * S, 0.072 * S, 0.018 * S, 0.005 * S, 2, 2.4, 0.85),
        matTrim
    );
    noseBridge.position.set(nosePt[0], nosePt[1], nosePt[2]);
    noseBridge.rotation.x = -0.10;
    visorOffset.add(noseBridge);

    // 4. Temple Trunnion Hinge Bosses (visually anchoring visor_pivot)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const trunGeo = makeLatheProfile(
            [[0, -0.014 * S], [L.rTrunnion, -0.014 * S], [L.rTrunnion * 1.06, 0.008 * S], [L.rTrunnion * 0.78, 0.018 * S], [0, 0.018 * S]],
            lodSeg(10, 6)
        );
        const trunMesh = markNamedPart(makeMesh(`visor_trunnion_${tag}`, trunGeo, matTrim));
        trunMesh.position.set(sgn * L.trunnionX, L.headCenterY + L.visorPivotRelY, L.visorPivotRelZ);
        trunMesh.rotation.z = sgn * -Math.PI * 0.5;
        animGroup.add(trunMesh);

        const trunCap = makeMesh(`visor_trunnion_core_${tag}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4), matArmor);
        trunCap.position.set(sgn * (L.trunnionX + 0.014 * S), L.headCenterY + L.visorPivotRelY, L.visorPivotRelZ);
        animGroup.add(trunCap);
    }

    // 5. Lower Armored Gorget Collar, Mantle Plates & Asymmetric Clasp
    const gorgetPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (-135 + (270 * i) / 12) * Math.PI / 180;
        const rx = L.innerRx * 1.18;
        const rz = L.innerRz * 1.16;
        const dropY = Math.cos(ang) * -0.018 * S;
        gorgetPts.push([Math.sin(ang) * rx, L.collarY + dropY, Math.cos(ang) * rz]);
    }
    const gorgetRim = markNamedPart(makeMesh(
        'collar_gorget_rim',
        makeTaperedTube(gorgetPts, 0.022 * S, lodSeg(20, 12), 8, { profile: 'd_trim', aspect: 1.25 }),
        matArmor
    ));
    animGroup.add(gorgetRim);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const mantlePlate = makeMesh(
            `collar_mantle_plate_${tag}`,
            makeRoundedBox(0.11 * S, 0.032 * S, 0.14 * S, 0.009 * S, 2, 2.4, 0.88),
            matArmor
        );
        mantlePlate.position.set(sgn * (L.innerRx * 1.06), L.collarY - 0.012 * S, -0.01 * S);
        mantlePlate.rotation.set(0.10, sgn * 0.20, -sgn * 0.32);
        animGroup.add(mantlePlate);

        const rivet = makeMesh(
            `collar_rivet_${tag}`,
            makeRoundedBox(L.rRivet * 2.1, L.rRivet * 1.4, L.rRivet * 2.1, L.rRivet * 0.5, 2, 2.4),
            matTrim
        );
        rivet.position.set(sgn * (L.innerRx * 1.12), L.collarY + 0.002 * S, 0.075 * S);
        animGroup.add(rivet);
    }

    // Asymmetric left-side rune brooch clasp
    const claspBrooch = markNamedPart(makeMesh(
        'collar_clasp_brooch',
        makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matTrim
    ));
    claspBrooch.position.set(0.115 * S * fitClearance, L.collarY - 0.006 * S, L.innerRz * 0.98);
    claspBrooch.rotation.set(0.18, 0.42, -0.14);
    animGroup.add(claspBrooch);

    const claspGem = makeMesh('collar_clasp_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
    claspGem.position.set(0.122 * S * fitClearance, L.collarY - 0.005 * S, L.innerRz * 1.03);
    animGroup.add(claspGem);

    // 6. Back-3/4 Detail: Rear Spine Medallion + Arcane Rune Decal
    const backPt = evalVinylHeadPoint(L.headH, 180, -12, 0.052 * S * fitClearance);
    const backMedallion = markNamedPart(makeMesh(
        'back_spine_medallion',
        makeRoundedBox(L.rMedallion * 2.1, L.rMedallion * 2.1, 0.024 * S, 0.008 * S, 2, 2.5),
        matArmor
    ));
    backMedallion.position.set(0, L.headCenterY + backPt[1], backPt[2]);
    animGroup.add(backMedallion);

    const backRing = makeMesh(
        'back_spine_ring',
        makeLatheProfile([[0, 0], [L.rMedallion * 0.96, 0], [L.rMedallion * 0.96, 0.012 * S], [L.rMedallion * 0.72, 0.012 * S], [0, 0.006 * S]], lodSeg(12, 8)),
        matTrim
    );
    backRing.position.set(0, L.headCenterY + backPt[1], backPt[2] - 0.006 * S);
    backRing.rotation.x = -Math.PI * 0.5;
    animGroup.add(backRing);

    mountSurfaceDecal('back_rune_decal', backMedallion, matRuneDecal, [L.rMedallion * 1.48, L.rMedallion * 1.48], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 7. Structure Knob A: Sculpted Sweeping Spirit Horns & Dorsal Crest Fin
    if (hasHornCrest) {
        const crownTopPt = evalVinylHeadPoint(L.headH, 0, 82, 0.044 * S * fitClearance);
        const dorsalFin = markNamedPart(makeMesh(
            'dorsal_crest_fin',
            makeBeveledExtrude(
                [[-0.14 * S, 0], [-0.04 * S, 0.042 * S], [0.06 * S, 0.064 * S], [0.13 * S, 0.018 * S], [0.08 * S, -0.014 * S], [-0.11 * S, -0.018 * S]],
                0.018 * S,
                0.004 * S,
                { axis: 'x' }
            ),
            matTrim
        ));
        dorsalFin.position.set(0, L.headCenterY + crownTopPt[1] - 0.004 * S, -0.02 * S);
        animGroup.add(dorsalFin);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const microTilt = (rand() - 0.5) * 0.04;
            const hornRoot = evalVinylHeadPoint(L.headH, sgn * 52, 46, 0.036 * S * fitClearance);
            const hBase = [hornRoot[0], L.headCenterY + hornRoot[1], hornRoot[2]];
            const hornPts = [
                [hBase[0] - sgn * 0.012 * S, hBase[1] - 0.010 * S, hBase[2]],
                [hBase[0] + sgn * 0.068 * S, hBase[1] + 0.055 * S, hBase[2] + 0.028 * S],
                [hBase[0] + sgn * 0.118 * S, hBase[1] + 0.135 * S + microTilt * S, hBase[2] - 0.022 * S],
                [hBase[0] + sgn * 0.095 * S, hBase[1] + 0.215 * S, hBase[2] - 0.095 * S]
            ];
            const hornRadii = [0.028 * S, 0.024 * S, 0.015 * S, 0.004 * S];
            animGroup.add(markNamedPart(makeMesh(
                `spirit_horn_${tag}`,
                makeTaperedTube(hornPts, hornRadii, lodSeg(14, 10), 8, { profile: 'd_trim', aspect: 1.15 }),
                matHorn
            )));

            const hornSocket = makeMesh(
                `horn_socket_${tag}`,
                makeRoundedBox(0.054 * S, 0.046 * S, 0.054 * S, 0.014 * S, 2, 2.4),
                matTrim
            );
            hornSocket.position.set(hBase[0], hBase[1], hBase[2]);
            hornSocket.rotation.set(0.24, 0, -sgn * 0.52);
            animGroup.add(hornSocket);

            if (sgn > 0) {
                const hornBand = makeMesh(
                    'horn_ring_band_l',
                    makeRoundedBox(0.046 * S, 0.018 * S, 0.046 * S, 0.006 * S, 2, 2.4),
                    matTrim
                );
                hornBand.position.set(hornPts[1][0] + 0.012 * S, hornPts[1][1] + 0.020 * S, hornPts[1][2] - 0.004 * S);
                hornBand.rotation.set(-0.28, 0.12, -0.58);
                animGroup.add(hornBand);
            }
        }
    }

    // 8. Structure Knob B: Skinned Spectral Hood Plume & Asymmetric Tassel
    if (hasSpiritPlume) {
        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.headCenterY + backPt[1] - 0.020 * S, backPt[2] - 0.012 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 45], z: [-25, 25] }
        }));

        const plumePts = [
            [0, 0.010 * S, 0.010 * S],
            [0, -0.075 * S, -0.058 * S],
            [0.012 * S, -0.175 * S, -0.095 * S],
            [0.022 * S, -0.275 * S, -0.072 * S]
        ];
        const plumeRadii = [0.036 * S, 0.046 * S, 0.034 * S, 0.010 * S];
        const plumeRig = makeSkinnedTube('spirit_plume_ribbon', plumePts, plumeRadii, matCloth, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            tubularSeg: lodSeg(14, 10),
            radialSeg: 6,
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 0, 1]
        });
        for (const bone of plumeRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-15, 35], z: [-20, 20] }
            });
        }

        const tipBead = makeMesh('plume_tip_bead', makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)), matCore, false);
        tipBead.position.set(plumeRig.tipLocalPos[0], plumeRig.tipLocalPos[1], plumeRig.tipLocalPos[2]);
        plumeRig.tipBone.add(tipBead);

        const tasselCord = makeMesh(
            'spirit_tassel_cord',
            makeTaperedTube(
                [[-0.042 * S, 0, 0], [-0.068 * S, -0.068 * S, -0.036 * S], [-0.058 * S, -0.145 * S, -0.048 * S]],
                [0.008 * S, 0.006 * S, 0.005 * S],
                8,
                6
            ),
            matTrim
        );
        plumePivot.add(tasselCord);

        const tasselOrb = makeMesh('spirit_tassel_orb', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
        tasselOrb.position.set(-0.058 * S, -0.155 * S, -0.048 * S);
        plumePivot.add(tasselOrb);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('core_fx', corePivot, [0, 0, 0.022 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_cowl_cranium',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.02 * S],
        halfExtents: [L.innerRx * 1.24, L.headH * 0.56, L.innerRz * 1.28],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cowl_visor',
        type: 'box',
        parentNode: visorOffset,
        center: [0, -0.03 * S, L.innerRz * 0.96],
        halfExtents: [L.innerRx * 0.92, L.headH * 0.30, 0.06 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cowl_collar',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.collarY, 0],
        halfExtents: [L.innerRx * 1.32, 0.055 * S, L.innerRz * 1.22],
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