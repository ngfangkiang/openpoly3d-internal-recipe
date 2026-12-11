// Asset: samurai_kabuto_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Feudal Japanese Shogun Kabuto helmet with layered shikoro neck guard, kuwagata horns,
// hinged menpo battle visor (visor_pivot), and skinned agemaki back tassel (crest_plume_pivot).

export const meta = {
    id: 'samurai_kabuto_armor',
    name: 'Samurai Kabuto Armor',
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
    affordances: ['equippable_head', 'flip_up_visor', 'swaying_plume'],
    sceneTags: ['samurai', 'kabuto', 'helmet', 'armor', 'feudal_japan', 'wearable'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_shogun',
            options: ['crimson_shogun', 'obsidian_ronin', 'imperial_ivory']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.95,
            max: 1.15,
            step: 0.05
        },
        crestSpan: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.1
        },
        hasMenpoVisor: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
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
            label: 'Crimson Shogun',
            values: {
                colorway: 'crimson_shogun',
                fitClearance: 1.0,
                crestSpan: 1.0,
                hasMenpoVisor: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Open Ronin Helm',
            values: {
                colorway: 'obsidian_ronin',
                fitClearance: 0.95,
                crestSpan: 0.75,
                hasMenpoVisor: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Grand Imperial Daimyo',
            values: {
                colorway: 'imperial_ivory',
                fitClearance: 1.1,
                crestSpan: 1.35,
                hasMenpoVisor: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Watch Visor Up',
            values: {
                colorway: 'obsidian_ronin',
                fitClearance: 1.0,
                crestSpan: 1.15,
                hasMenpoVisor: true,
                openAmount: 0.75,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Ceremonial Open Crest',
            values: {
                colorway: 'crimson_shogun',
                fitClearance: 1.05,
                crestSpan: 1.25,
                hasMenpoVisor: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['samurai_katana_blade', 'samurai_o_yoroi_cape', 'feudal_katana_stand', 'oni_demon_mempo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, registerJoint, registerStyleUpdater,
        inferEquipmentRoleProfile, evalWearableClearance,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'imperial_ivory'], 'crimson_shogun');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const crestSpan = clamp(options.crestSpan, 0.75, 1.35, 1.0);
    const hasMenpoVisor = options.hasMenpoVisor !== undefined ? Boolean(options.hasMenpoVisor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestSpan, hasMenpoVisor, openAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#9E222E',
            trim: '#2E343D',
            brass: '#D8A642',
            cord: '#C93B4B',
            liner: '#2B2420',
            emissive: '#FF9E2C'
        },
        obsidian_ronin: {
            lacquer: '#252932',
            trim: '#434B57',
            brass: '#C48F45',
            cord: '#2B4D8C',
            liner: '#221E1C',
            emissive: '#00E5FF'
        },
        imperial_ivory: {
            lacquer: '#EFE8DA',
            trim: '#39404A',
            brass: '#E0B24C',
            cord: '#C83E3B',
            liner: '#3A2D24',
            emissive: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const rInnerX = Math.max(0.205 * S * fitClearance, (clr.innerRx || 0.205) * S);
    const rInnerZ = Math.max(0.200 * S * fitClearance, (clr.innerRz || 0.200) * S);

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        rInnerX,
        rInnerZ,
        rOuterX: rInnerX + 0.020 * S,
        rOuterZ: rInnerZ + 0.020 * S,
        crownY: -headH * 0.48 + headH * 0.56 * fitClearance,
        rimY: -headH * 0.48 - headH * 0.10,
        browY: -headH * 0.48 + headH * 0.22 * fitClearance,
        browZ: rInnerZ + 0.022 * S,
        crestMountY: -headH * 0.48 + headH * 0.27 * fitClearance,
        crestMountZ: rInnerZ + 0.032 * S,
        crestSpanW: 0.23 * S * crestSpan,
        crestSpanH: 0.26 * S * crestSpan,
        trunnionX: rInnerX + 0.024 * S,
        visorPivotY: -headH * 0.48 + headH * 0.05,
        visorPivotZ: headH * 0.10,
        agemakiY: -headH * 0.48 - headH * 0.04,
        agemakiZ: -(rInnerZ + 0.028 * S),
        hasMenpoVisor
    });

    const matLacquer = makeMat('mat_kabuto_lacquer', 'primary_surface', {
        color: pal.lacquer,
        roughness: 0.36,
        metalness: 0.08,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_kabuto_iron', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_kabuto_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_kabuto_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_kabuto_liner', 'organic_skin', {
        color: pal.liner,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matEmissive = makeMat('mat_kabuto_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matMonDecal = makeCanvasDecal('mat_kabuto_mon_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: '#261C18',
            primaryColor: pal.brass,
            accentColor: pal.emissive,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(6, w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        transparent: true,
        roughness: 0.28,
        metalness: 0.42,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        if (matByName.mat_kabuto_lacquer) matByName.mat_kabuto_lacquer.color.set(p.lacquer);
        if (matByName.mat_kabuto_iron) matByName.mat_kabuto_iron.color.set(p.trim);
        if (matByName.mat_kabuto_brass) matByName.mat_kabuto_brass.color.set(p.brass);
        if (matByName.mat_kabuto_cord) matByName.mat_kabuto_cord.color.set(p.cord);
        if (matByName.mat_kabuto_liner) matByName.mat_kabuto_liner.color.set(p.liner);
        if (matByName.mat_kabuto_emissive) {
            matByName.mat_kabuto_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_kabuto_emissive, p.emissive, 0.18);
            setNightEmissive(matByName.mat_kabuto_emissive, p.emissive, 1.35);
        }
        if (matByName.mat_kabuto_mon_decal) {
            setDayEmissive(matByName.mat_kabuto_mon_decal, p.emissive, 0.12);
            setNightEmissive(matByName.mat_kabuto_mon_decal, p.emissive, 1.15);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: 1.12 * fitClearance,
        crownExpand: 1.15 * fitClearance,
        sideExpand: 1.13 * fitClearance,
        backExpand: 1.15 * fitClearance,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -32,
        chinGuard: false,
        browPeak: 0.020 * S,
        browOverhang: 0.026 * S,
        napeFlare: 0.028 * S,
        crownRidge: 0.012 * S,
        rimBevel: 0.008 * S,
        segA: lodSeg(28, 16),
        segR: lodSeg(16, 10)
    };

    // 1. Primary Hachi Bowl (Double-walled conformal shell)
    const hachiMesh = markNamedPart(makeMesh('kabuto_hachi_bowl', makeHelmetShell(L.headH, helmCfg), matLacquer));
    hachiMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hachiMesh);

    // Crown Tehen-Kanamono Chrysanthemum Finial (top_down detail)
    const tehenProfile = [
        [0, 0],
        [0.052 * S, 0],
        [0.056 * S, 0.008 * S],
        [0.044 * S, 0.018 * S],
        [0.032 * S, 0.024 * S],
        [0.022 * S, 0.022 * S],
        [0.018 * S, 0.012 * S],
        [0, 0.012 * S]
    ];
    const tehenFinial = markNamedPart(makeMesh('kabuto_tehen_finial', makeLatheProfile(tehenProfile, lodSeg(18, 12)), matBrass));
    tehenFinial.position.set(0, L.crownY - 0.014 * S, -0.006 * S);
    animGroup.add(tehenFinial);

    const tehenCore = makeMesh('kabuto_tehen_vent', makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.014 * S], [0, 0.014 * S]], 12), matLiner);
    tehenCore.position.set(0, L.crownY - 0.010 * S, -0.006 * S);
    animGroup.add(tehenCore);

    // 8 Suji-Bachi Radial Dome Ribs
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const az = (i / ribCount) * Math.PI * 2;
        const sinA = Math.sin(az);
        const cosA = Math.cos(az);
        const pts = [];
        const steps = 6;
        const maxEl = 82 * Math.PI / 180;
        const minEl = (cosA > 0.45 ? 24 : -6) * Math.PI / 180;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const el = maxEl + (minEl - maxEl) * t;
            const rX = (L.rOuterX + 0.004 * S) * Math.cos(el);
            const rZ = (L.rOuterZ + 0.004 * S) * Math.cos(el);
            const y = L.headCenterY + (L.headH * 0.56 * fitClearance) * Math.sin(el);
            pts.push([sinA * rX, y, cosA * rZ]);
        }
        const ribMat = (i % 2 === 0) ? matBrass : matTrim;
        animGroup.add(makeMesh(`kabuto_suji_rib_${i + 1}`, makeTaperedTube(pts, [0.0055 * S, 0.0075 * S, 0.0065 * S], lodSeg(10, 6), 6), ribMat));
    }

    // Mabizashi (Forehead Peak Brim) + Brass Rim Trim + 3 Rivets
    const mabizashiPts = [
        [-0.145 * S * fitClearance, 0],
        [-0.105 * S * fitClearance, 0.048 * S],
        [0, 0.068 * S],
        [0.105 * S * fitClearance, 0.048 * S],
        [0.145 * S * fitClearance, 0],
        [0.095 * S * fitClearance, -0.012 * S],
        [-0.095 * S * fitClearance, -0.012 * S]
    ];
    const mabizashi = markNamedPart(makeMesh('kabuto_mabizashi_brim', makeBeveledExtrude(mabizashiPts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }), matTrim));
    mabizashi.position.set(0, L.browY - 0.018 * S, L.browZ - 0.018 * S);
    mabizashi.rotation.x = 0.28;
    animGroup.add(mabizashi);

    for (const [idx, rx] of [-0.075 * S, 0, 0.075 * S].entries()) {
        const rivet = makeMesh(`kabuto_brow_rivet_${idx + 1}`, makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.005 * S], [0, 0.007 * S]], 8), matBrass);
        rivet.position.set(rx, L.browY - 0.006 * S, L.browZ + 0.018 * S - Math.abs(rx) * 0.14);
        rivet.rotation.x = Math.PI * 0.42;
        animGroup.add(rivet);
    }

    // 2. Shikoro (3-Tier Stepped Overlapping Neck Guard Lamellae + Odoshi Lacing)
    const shikoroTiers = 3;
    for (let t = 0; t < shikoroTiers; t++) {
        const rBaseX = L.rOuterX + (0.014 + t * 0.022) * S;
        const rBaseZ = L.rOuterZ + (0.018 + t * 0.026) * S;
        const yTier = L.rimY - (0.018 + t * 0.040) * S;
        const arcPts = [];
        const arcSegs = 12;
        const startDeg = 76 + t * 2;
        const endDeg = 284 - t * 2;
        for (let k = 0; k <= arcSegs; k++) {
            const deg = startDeg + ((endDeg - startDeg) * k) / arcSegs;
            const rad = (deg * Math.PI) / 180;
            arcPts.push([Math.sin(rad) * rBaseX, yTier, Math.cos(rad) * rBaseZ]);
        }
        const plateMat = t === 2 ? matTrim : matLacquer;
        const tierMesh = markNamedPart(makeMesh(
            `kabuto_shikoro_tier_${t + 1}`,
            makeTaperedTube(arcPts, 0.022 * S, lodSeg(18, 12), 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }),
            plateMat
        ));
        animGroup.add(tierMesh);

        // Odoshi Silk Lacing Band along upper lip of each tier
        const cordPts = arcPts.map(([x, y, z]) => [x * 1.028, y + 0.014 * S, z * 1.028]);
        animGroup.add(makeMesh(
            `kabuto_odoshi_band_${t + 1}`,
            makeTaperedTube(cordPts, 0.0085 * S, lodSeg(16, 10), 6, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }),
            matCord
        ));

        if (t === shikoroTiers - 1) {
            const rimTrimPts = arcPts.map(([x, y, z]) => [x * 1.022, y - 0.016 * S, z * 1.022]);
            animGroup.add(makeMesh(
                'kabuto_shikoro_brass_hem',
                makeTaperedTube(rimTrimPts, 0.007 * S, lodSeg(16, 10), 6),
                matBrass
            ));
        }
    }

    // 3. Fukigaeshi (Turned-Back Armored Cheek Wings, L & R)
    const wingShape = [
        [-0.036 * S, -0.056 * S],
        [0.036 * S, -0.044 * S],
        [0.046 * S, 0.048 * S],
        [-0.028 * S, 0.062 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingHost = makeOffsetGroup(animGroup, `fukigaeshi_offset_${tag}`, {
            rot: [0.06, sgn * 0.56, -sgn * 0.24],
            pos: [sgn * (L.rOuterX + 0.014 * S), L.rimY + 0.022 * S, 0.056 * S]
        });
        const wingPlate = markNamedPart(makeMesh(
            `kabuto_fukigaeshi_${tag}`,
            makeBeveledExtrude(wingShape, 0.015 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
            matLacquer
        ));
        const wingFrame = makeMesh(
            `kabuto_fukigaeshi_trim_${tag}`,
            makeRoundedBox(0.088 * S, 0.122 * S, 0.008 * S, 0.012 * S, 2, 2.3),
            matBrass
        );
        wingFrame.position.set(0.004 * S, 0.002 * S, -0.008 * S);
        const wingSeal = makeMesh(
            `kabuto_fukigaeshi_seal_${tag}`,
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.007 * S], [0, 0.007 * S]], 12),
            matBrass
        );
        wingSeal.rotation.x = Math.PI * 0.5;
        wingSeal.position.set(0.004 * S, 0.004 * S, 0.008 * S);
        wingHost.add(wingPlate, wingFrame, wingSeal);

        // Asymmetric warlord brass feather clasp on Left (+X) temple wing only
        if (idx === 0) {
            const claspPin = makeMesh('kabuto_asym_war_clasp', makeRoundedBox(0.022 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass);
            claspPin.position.set(0.028 * S, 0.044 * S, 0.012 * S);
            const warPlume = makeMesh(
                'kabuto_asym_war_plume',
                makeTaperedTube(
                    [[0.028 * S, 0.056 * S, 0.014 * S], [0.058 * S, 0.125 * S, -0.008 * S], [0.072 * S, 0.185 * S, -0.048 * S]],
                    [0.012 * S, 0.020 * S, 0.005 * S],
                    10,
                    6,
                    { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }
                ),
                matCord
            );
            wingHost.add(claspPin, warPlume);
        }
    }

    // 4. Maedate Crest Mount + Clan Mon Medallion + Twin Sweeping Kuwagata Crescent Horns
    const crestMount = markNamedPart(makeMesh(
        'kabuto_maedate_mount',
        makeRoundedBox(0.076 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.4),
        matBrass
    ));
    crestMount.position.set(0, L.crestMountY, L.crestMountZ - 0.010 * S);
    animGroup.add(crestMount);

    const monDisc = markNamedPart(makeMesh(
        'kabuto_clan_mon_disc',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.008 * S], [0.038 * S, 0.014 * S], [0, 0.014 * S]], 16),
        matBrass
    ));
    monDisc.rotation.x = Math.PI * 0.5;
    monDisc.position.set(0, L.crestMountY + 0.006 * S, L.crestMountZ + 0.008 * S);
    animGroup.add(monDisc);

    mountSurfaceDecal('kabuto_clan_mon_emblem', monDisc, matMonDecal, [0.068 * S, 0.068 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        fitRatio: 0.88
    });

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.022 * S, L.crestMountY + 0.010 * S, L.crestMountZ + 0.006 * S],
            [sgn * (0.085 * S * crestSpan), L.crestMountY + 0.068 * S * crestSpan, L.crestMountZ + 0.014 * S],
            [sgn * (0.165 * S * crestSpan), L.crestMountY + 0.165 * S * crestSpan, L.crestMountZ + 0.004 * S],
            [sgn * (0.205 * S * crestSpan), L.crestMountY + 0.255 * S * crestSpan, L.crestMountZ - 0.022 * S],
            [sgn * (0.155 * S * crestSpan), L.crestMountY + 0.305 * S * crestSpan, L.crestMountZ - 0.042 * S]
        ];
        const hornRadii = [0.016 * S, 0.026 * S, 0.030 * S, 0.018 * S, 0.004 * S];
        const hornMesh = markNamedPart(makeMesh(
            `kabuto_kuwagata_horn_${tag}`,
            makeTaperedTube(hornPts, hornRadii, lodSeg(16, 10), 8, {
                profile: 'blade_lock',
                aspect: 0.34,
                normalHint: [0, 0, 1]
            }),
            matBrass
        ));
        animGroup.add(hornMesh);
    }

    // 5. Back Agemaki Silk Ceremonial Bow + Articulated Skinned Tassel (crest_plume_pivot -> plume_1..3_bone)
    const backRing = makeMesh('kabuto_back_ring_bracket', makeRoundedBox(0.048 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, 2.4), matBrass);
    backRing.position.set(0, L.agemakiY + 0.014 * S, L.agemakiZ + 0.010 * S);
    animGroup.add(backRing);

    const agemakiKnot = markNamedPart(makeMesh('kabuto_agemaki_knot', makeRoundedBox(0.056 * S, 0.044 * S, 0.034 * S, 0.014 * S, 2, 2.5), matCord));
    agemakiKnot.position.set(0, L.agemakiY, L.agemakiZ - 0.008 * S);
    animGroup.add(agemakiKnot);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowLoop = makeMesh(
            `kabuto_agemaki_loop_${tag}`,
            makeTaperedTube(
                [
                    [sgn * 0.016 * S, L.agemakiY, L.agemakiZ - 0.006 * S],
                    [sgn * 0.072 * S, L.agemakiY + 0.022 * S, L.agemakiZ - 0.018 * S],
                    [sgn * 0.068 * S, L.agemakiY - 0.028 * S, L.agemakiZ - 0.022 * S],
                    [sgn * 0.016 * S, L.agemakiY - 0.010 * S, L.agemakiZ - 0.008 * S]
                ],
                0.011 * S,
                12,
                6
            ),
            matCord
        );
        animGroup.add(bowLoop);
    }

    const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.agemakiY - 0.014 * S, L.agemakiZ - 0.012 * S], {
        role: 'plume_sway',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-15, 35], z: [-22, 22] }
    }));

    const plumeRig = makeSkinnedTube(
        'kabuto_agemaki_tassel',
        [
            [0, 0.012 * S, 0.010 * S],
            [0, -0.055 * S, -0.028 * S],
            [0, -0.125 * S, -0.052 * S],
            [0, -0.195 * S, -0.064 * S]
        ],
        [0.012 * S, 0.015 * S, 0.018 * S, 0.008 * S],
        matCord,
        {
            boneCount: 3,
            bonePrefix: 'plume_',
            parent: plumePivot,
            pinRoot: true,
            tubularSeg: lodSeg(12, 8),
            radialSeg: 8
        }
    );
    if (plumeRig && plumeRig.bones) {
        for (let b = 0; b < plumeRig.bones.length; b++) {
            registerJoint(plumeRig.bones[b], {
                role: 'plume_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18, 35], z: [-22, 22] }
            });
        }
        if (plumeRig.tipBone) {
            const tasselBell = makeMesh(
                'kabuto_tassel_bell_cap',
                makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.016 * S], [0, 0.020 * S]], 10),
                matBrass
            );
            tasselBell.position.set(plumeRig.tipLocalPos[0], plumeRig.tipLocalPos[1] - 0.008 * S, plumeRig.tipLocalPos[2]);
            plumeRig.tipBone.add(tasselBell);
        }
    }

    // 6. Articulated Menpo Battle Visor (visor_pivot -> visor_open_offset)
    if (L.hasMenpoVisor) {
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const trunnion = makeMesh(
                `kabuto_visor_trunnion_${tag}`,
                makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.024 * S], [0, 0.024 * S]], 10),
                matBrass
            );
            trunnion.rotation.z = sgn * Math.PI * 0.5;
            trunnion.position.set(sgn * (L.trunnionX - 0.012 * S), L.visorPivotY, L.visorPivotZ);
            animGroup.add(trunnion);
        }

        const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
            role: 'visor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }));

        const openRad = -openAmount * ((74 * Math.PI) / 180);
        const visorHost = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [openRad, 0, 0] });

        const visorPivotRelHead = [0, L.visorPivotY - L.headCenterY, L.visorPivotZ];
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'tactical_armored',
            visorThick: 0.014 * S,
            keelRidge: 0.016 * S,
            noseNotch: 0.010 * S,
            pivotOrigin: visorPivotRelHead
        });
        const visorShell = markNamedPart(makeMesh('kabuto_menpo_visor_shell', visorGeo, matTrim));
        visorHost.add(visorShell);

        // Localized Glowing Eye-Slit Optics + Sculpted Menpo Cheek-Fang Trim + Chin Vent
        const visorFrontZ = L.rOuterZ - L.visorPivotZ + 0.022 * S;
        const eyeY = 0.022 * S;
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const eyeOptic = makeMesh(
                `kabuto_menpo_eye_optic_${tag}`,
                makeRoundedBox(0.044 * S, 0.011 * S, 0.012 * S, 0.004 * S, 2, 2.3),
                matEmissive,
                false
            );
            eyeOptic.position.set(sgn * 0.056 * S, eyeY, visorFrontZ - 0.010 * S);
            eyeOptic.rotation.set(0, sgn * 0.24, -sgn * 0.14);
            visorHost.add(eyeOptic);

            const menpoBrow = makeMesh(
                `kabuto_menpo_brow_ridge_${tag}`,
                makeRoundedBox(0.052 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.3),
                matBrass
            );
            menpoBrow.position.set(sgn * 0.056 * S, eyeY + 0.015 * S, visorFrontZ - 0.008 * S);
            menpoBrow.rotation.set(0, sgn * 0.24, -sgn * 0.16);
            visorHost.add(menpoBrow);

            const cheekCrest = makeMesh(
                `kabuto_menpo_cheek_plate_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * 0.022 * S, -0.042 * S, visorFrontZ + 0.006 * S],
                        [sgn * 0.072 * S, -0.052 * S, visorFrontZ - 0.018 * S],
                        [sgn * 0.122 * S, -0.026 * S, visorFrontZ - 0.056 * S]
                    ],
                    [0.010 * S, 0.014 * S, 0.008 * S],
                    8,
                    6
                ),
                matBrass
            );
            visorHost.add(cheekCrest);
        }

        const chinVent = markNamedPart(makeMesh(
            'kabuto_menpo_chin_vent',
            makeRecessedPanel(0.082 * S, 0.036 * S, 0.018 * S, 0.010 * S, 0.009 * S, 0.003 * S, { face: '+z' }),
            matLacquer
        ));
        chinVent.position.set(0, -0.068 * S, visorFrontZ - 0.014 * S);
        chinVent.rotation.x = 0.22;
        visorHost.add(chinVent);

        addCollider({
            name: 'col_kabuto_visor',
            type: 'box',
            parentNode: visorPivot,
            center: [0, -0.020 * S, visorFrontZ * 0.65],
            halfExtents: [0.16 * S, 0.10 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('crest_fx', animGroup, [0, L.crestMountY + 0.12 * S * crestSpan, L.crestMountZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_kabuto_dome',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.02 * S],
        halfExtents: [L.rOuterX + 0.06 * S, L.headH * 0.56, L.rOuterZ + 0.06 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_kabuto_crest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crestMountY + 0.15 * S * crestSpan, L.crestMountZ],
        halfExtents: [L.crestSpanW, L.crestSpanH * 0.62, 0.05 * S],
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