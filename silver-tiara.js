// Asset: silver_tiara | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Royal Silver Tiara with host-envelope clearance, articulated filigree side crests, faceted moonstone core & optional satin ribbon.

export const meta = {
    id: 'silver_tiara',
    name: 'Silver Tiara',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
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
    affordances: ['equippable_head', 'articulated_crest'],
    sceneTags: ['tiara', 'crown', 'silver', 'wearable', 'royal', 'fantasy', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'moonlit_silver',
            options: ['moonlit_silver', 'royal_rose_silver', 'starlight_obsidian']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        gemCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonlit Silver',
            values: { colorway: 'moonlit_silver', fitClearance: 1.0, gemCount: 5, hasRibbon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Circlet',
            values: { colorway: 'moonlit_silver', fitClearance: 0.95, gemCount: 3, hasRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rose Diadem',
            values: { colorway: 'royal_rose_silver', fitClearance: 1.15, gemCount: 7, hasRibbon: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Starlight Vigil',
            values: { colorway: 'starlight_obsidian', fitClearance: 1.05, gemCount: 5, hasRibbon: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Blossomed Crown',
            values: { colorway: 'royal_rose_silver', fitClearance: 1.0, gemCount: 7, hasRibbon: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_velvet_cape', 'silver_signet_scepter', 'crystal_ear_cuffs', 'velvet_display_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlit_silver', 'royal_rose_silver', 'starlight_obsidian'], 'moonlit_silver');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const gemCount = clampInt(options.gemCount, 3, 7, 5);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, gemCount, hasRibbon, openAmount, nightMode, scale: S });

    const PALETTES = {
        moonlit_silver: {
            silver: '#C8D4E0',
            filigree: '#9AA8B8',
            velvet: '#2E3A59',
            pearl: '#FFF6E5',
            gem: '#4A90E2',
            core: '#8FD3F4',
            glow: '#00E5FF'
        },
        royal_rose_silver: {
            silver: '#D6D2CE',
            filigree: '#CFA08B',
            velvet: '#5C2A3E',
            pearl: '#FFF2EA',
            gem: '#D93860',
            core: '#FF7A9E',
            glow: '#FF3B6B'
        },
        starlight_obsidian: {
            silver: '#96A3B3',
            filigree: '#47505E',
            velvet: '#232836',
            pearl: '#E6EEF5',
            gem: '#E89B2D',
            core: '#FFD07A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlit_silver;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRx = Math.max(0.155, clr.innerRx || 0.168) * S;
    const innerRz = Math.max(0.165, clr.innerRz || 0.178) * S;
    const bandOffset = 0.013 * S;
    const bandY = 0.018 * S;
    const peakH = 0.118 * S;

    const L = strictLayout({
        S,
        innerRx,
        innerRz,
        bandRx: innerRx + bandOffset,
        bandRz: innerRz + bandOffset,
        linerRx: innerRx + 0.005 * S,
        linerRz: innerRz + 0.005 * S,
        bandY,
        peakH,
        centerGemY: bandY + peakH * 0.56,
        centerGemZ: innerRz + bandOffset + 0.017 * S,
        rearClaspY: bandY + 0.004 * S,
        rBandFront: 0.011 * S,
        rBandRear: 0.0065 * S,
        rArch: 0.0075 * S,
        rScroll: 0.0052 * S,
        rHeroGem: 0.022 * S,
        rSideGem: 0.013 * S,
        rPearl: 0.0078 * S,
        rMedallion: 0.021 * S,
        gemPairs: Math.max(1, Math.floor((gemCount - 1) / 2)),
        openRad: openAmount * 0.34
    });

    const matSilver = makeMat('mat_tiara_silver', 'metal_hardware', {
        color: pal.silver,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'none'
    });
    const matFiligree = makeMat('mat_tiara_filigree', 'secondary_trim', {
        color: pal.filigree,
        roughness: 0.30,
        metalness: 0.52,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'none'
    });
    const matVelvet = makeMat('mat_tiara_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPearl = makeMat('mat_tiara_pearl', 'primary_surface', {
        color: pal.pearl,
        roughness: 0.36,
        metalness: 0.12,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18
    });
    const matGem = makeMat('mat_tiara_gem', 'glass_clear', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.20,
        clearcoat: 0.88,
        clearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_tiara_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.10,
        metalness: 0.16,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHallmark = makeCanvasDecal('mat_tiara_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B3342';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6EEF8';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D6E4F2';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.16, cy - rad * 0.16);
        ctx.lineTo(cx + rad * 0.50, cy);
        ctx.lineTo(cx + rad * 0.16, cy + rad * 0.16);
        ctx.lineTo(cx, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.16, cy + rad * 0.16);
        ctx.lineTo(cx - rad * 0.50, cy);
        ctx.lineTo(cx - rad * 0.16, cy - rad * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlit_silver;
        if (matByName.mat_tiara_silver) matByName.mat_tiara_silver.color.set(p.silver);
        if (matByName.mat_tiara_filigree) matByName.mat_tiara_filigree.color.set(p.filigree);
        if (matByName.mat_tiara_velvet) matByName.mat_tiara_velvet.color.set(p.velvet);
        if (matByName.mat_tiara_pearl) matByName.mat_tiara_pearl.color.set(p.pearl);
        if (matByName.mat_tiara_gem) matByName.mat_tiara_gem.color.set(p.gem);
        if (matByName.mat_tiara_core) {
            matByName.mat_tiara_core.color.set(p.core);
            setDayEmissive(matByName.mat_tiara_core, p.core, 0.22);
            setNightEmissive(matByName.mat_tiara_core, p.glow, 1.35);
        }
    });

    const evalBandPt = (angRad, dr = 0, y = L.bandY) => [
        (L.bandRx + dr) * Math.sin(angRad),
        y,
        (L.bandRz + dr) * Math.cos(angRad)
    ];

    const evalArchY = (angRad) => {
        const maxSpan = 76 * (Math.PI / 180);
        const u = Math.min(1, Math.abs(angRad) / maxSpan);
        return L.bandY + L.peakH * Math.pow(Math.cos(u * Math.PI * 0.5), 1.45);
    };

    // 1. Primary Circlet Band & Inner Velvet Comfort Liner
    const bandPts = [];
    const bandRadii = [];
    const bandSteps = 36;
    for (let i = 0; i <= bandSteps; i++) {
        const ang = -Math.PI + (i / bandSteps) * Math.PI * 2;
        const frontBias = Math.pow(Math.max(0, Math.cos(ang)), 1.4);
        bandPts.push(evalBandPt(ang, 0, L.bandY + frontBias * 0.008 * S));
        bandRadii.push(L.rBandRear + (L.rBandFront - L.rBandRear) * frontBias);
    }
    const baseBand = markNamedPart(makeMesh(
        'tiara_base_band',
        makeTaperedTube(bandPts, bandRadii, lodSeg(40, 24), lodSeg(10, 8), {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 1, 0],
            closed: true
        }),
        matSilver
    ));
    animGroup.add(baseBand);

    const linerPts = [];
    const linerSteps = 32;
    for (let i = 0; i <= linerSteps; i++) {
        const ang = -Math.PI + (i / linerSteps) * Math.PI * 2;
        linerPts.push([L.linerRx * Math.sin(ang), L.bandY, L.linerRz * Math.cos(ang)]);
    }
    const velvetLiner = markNamedPart(makeMesh(
        'tiara_velvet_liner',
        makeTaperedTube(linerPts, 0.0062 * S, lodSeg(32, 20), lodSeg(8, 6), {
            profile: 'strap',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            closed: true
        }),
        matVelvet
    ));
    animGroup.add(velvetLiner);

    // 2. Sweeping Front Ogee Crown Arch
    const archPts = [];
    const archRadii = [];
    const archSpan = 76 * (Math.PI / 180);
    const archSteps = 28;
    for (let i = 0; i <= archSteps; i++) {
        const u = -1 + (2 * i) / archSteps;
        const ang = u * archSpan;
        const centerBias = Math.pow(Math.cos(u * Math.PI * 0.5), 1.2);
        archPts.push(evalBandPt(ang, 0.002 * S * centerBias, evalArchY(ang)));
        archRadii.push(L.rArch * (0.68 + 0.52 * centerBias));
    }
    const upperArch = markNamedPart(makeMesh(
        'tiara_upper_arch',
        makeTaperedTube(archPts, archRadii, lodSeg(30, 18), lodSeg(10, 8), {
            profile: 'd_trim',
            aspect: 1.15,
            normalHint: [0, 1, 0]
        }),
        matSilver
    ));
    animGroup.add(upperArch);

    // 3. Central Lotus Medallion Backing, Spire Finial & Articulated Hero Gem Core
    const lotusPts = [
        [-0.032 * S, 0],
        [-0.044 * S, 0.036 * S],
        [-0.026 * S, 0.088 * S],
        [0, 0.128 * S],
        [0.026 * S, 0.088 * S],
        [0.044 * S, 0.036 * S],
        [0.032 * S, 0]
    ];
    const centerFrame = markNamedPart(makeMesh(
        'tiara_center_medallion',
        makeBeveledExtrude(lotusPts, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }),
        matFiligree
    ));
    centerFrame.position.set(0, L.bandY + 0.002 * S, L.bandRz + 0.003 * S);
    animGroup.add(centerFrame);

    const finialProfile = [
        [0, 0],
        [0.011 * S, 0.003 * S],
        [0.006 * S, 0.015 * S],
        [0.010 * S, 0.026 * S],
        [0.003 * S, 0.040 * S],
        [0, 0.046 * S]
    ];
    const peakFinial = markNamedPart(makeMesh(
        'tiara_peak_finial',
        makeLatheProfile(finialProfile, lodSeg(12, 8)),
        matSilver
    ));
    peakFinial.position.set(0, L.bandY + L.peakH - 0.004 * S, L.bandRz + 0.004 * S);
    animGroup.add(peakFinial);

    const centerBezelProfile = [
        [0, 0],
        [L.rHeroGem * 1.18, 0],
        [L.rHeroGem * 1.24, 0.007 * S],
        [L.rHeroGem * 1.05, 0.013 * S],
        [0, 0.013 * S]
    ];
    const centerBezel = markNamedPart(makeMesh(
        'tiara_center_bezel',
        makeLatheProfile(centerBezelProfile, lodSeg(16, 10)),
        matSilver
    ));
    centerBezel.rotation.x = Math.PI * 0.5;
    centerBezel.position.set(0, L.centerGemY, L.bandRz + 0.004 * S);
    animGroup.add(centerBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerGemY, L.centerGemZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHeroGem, 0)), 0.16);
    heroGemGeo.scale(0.86, 1.32, 0.58);
    const heroGem = markNamedPart(makeMesh('tiara_hero_gem', heroGemGeo, matCore, false));
    corePivot.add(heroGem);

    for (let i = 0; i < 4; i++) {
        const pAng = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(
            `tiara_center_prong_${i + 1}`,
            makeRoundedBox(0.007 * S, 0.011 * S, 0.012 * S, 0.0025 * S, 2, 2.4),
            matSilver
        );
        prong.position.set(
            Math.cos(pAng) * L.rHeroGem * 0.96,
            L.centerGemY + Math.sin(pAng) * L.rHeroGem * 1.22,
            L.bandRz + 0.015 * S
        );
        prong.rotation.z = pAng;
        animGroup.add(prong);
    }

    // 4. Filigree Inner Scroll Arches & Articulated Side Crests (Left +X, Right -X)
    const bezelCupProfile = [
        [0, 0],
        [L.rSideGem * 1.15, 0],
        [L.rSideGem * 1.22, 0.005 * S],
        [L.rSideGem * 1.02, 0.010 * S],
        [0, 0.010 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Inner lower filigree vine bridging base band to upper arch
        const innerScrollPts = [
            evalBandPt(sgn * 0.22, 0.002 * S, L.bandY + 0.003 * S),
            evalBandPt(sgn * 0.34, 0.005 * S, L.bandY + L.peakH * 0.36),
            evalBandPt(sgn * 0.18, 0.004 * S, L.bandY + L.peakH * 0.66),
            evalBandPt(sgn * 0.10, 0.003 * S, evalArchY(sgn * 0.10) - 0.004 * S)
        ];
        animGroup.add(makeMesh(
            `tiara_scroll_inner_${side}`,
            makeTaperedTube(innerScrollPts, [L.rScroll * 1.1, L.rScroll, L.rScroll * 0.9, L.rScroll * 0.8], lodSeg(14, 10), 8),
            matFiligree
        ));

        // Outer temple filigree vine
        const outerScrollPts = [
            evalBandPt(sgn * 0.62, 0.002 * S, L.bandY + 0.002 * S),
            evalBandPt(sgn * 0.84, 0.004 * S, L.bandY + L.peakH * 0.28),
            evalBandPt(sgn * 0.98, 0.002 * S, L.bandY + L.peakH * 0.16),
            evalBandPt(sgn * 1.15, 0.001 * S, L.bandY + 0.002 * S)
        ];
        animGroup.add(makeMesh(
            `tiara_scroll_outer_${side}`,
            makeTaperedTube(outerScrollPts, [L.rScroll, L.rScroll * 0.95, L.rScroll * 0.8, L.rScroll * 0.7], lodSeg(14, 10), 8),
            matFiligree
        ));

        // Articulated Side Crest Pivot (Zeroed Rest Pose; openAmount sunk into makeOffsetGroup)
        const crestAng = sgn * 0.62;
        const crestAnchor = evalBandPt(crestAng, 0.002 * S, evalArchY(crestAng) - 0.006 * S);
        const crestPivot = markNamedPart(mountPivotAtLocal(`side_crest_${side}_pivot`, animGroup, crestAnchor, {
            role: 'crest_wing',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-5, 25] } : { z: [-25, 5] }
        }));
        const crestOffset = makeOffsetGroup(crestPivot, `side_crest_${side}_offset`, {
            rot: [0, crestAng, -sgn * L.openRad]
        });

        const wingPts = [
            [0, -0.006 * S],
            [sgn * 0.036 * S, 0.012 * S],
            [sgn * 0.056 * S, 0.044 * S],
            [sgn * 0.022 * S, 0.056 * S],
            [sgn * 0.006 * S, 0.030 * S],
            [-sgn * 0.008 * S, 0.006 * S]
        ];
        const wingLeaf = makeMesh(
            `tiara_side_wing_${side}`,
            makeBeveledExtrude(wingPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }),
            matSilver
        );
        wingLeaf.position.set(0, 0, -0.004 * S);
        crestOffset.add(wingLeaf);

        const wingCurlPts = [
            [0, 0, 0.002 * S],
            [sgn * 0.024 * S, 0.028 * S, 0.005 * S],
            [sgn * 0.046 * S, 0.046 * S, 0.003 * S]
        ];
        crestOffset.add(makeMesh(
            `tiara_side_curl_${side}`,
            makeTaperedTube(wingCurlPts, [0.0055 * S, 0.0045 * S, 0.003 * S], 10, 8),
            matFiligree
        ));

        const wingPearl = makeMesh(
            `tiara_side_pearl_${side}`,
            new THREE.SphereGeometry(L.rPearl * 0.95, lodSeg(10, 8), lodSeg(8, 6)),
            matPearl
        );
        wingPearl.position.set(sgn * 0.046 * S, 0.046 * S, 0.004 * S);
        crestOffset.add(wingPearl);
    }

    // 5. Parametric Flanking Gemstones (Controlled by gemCount: 3 / 5 / 7)
    const gemAngleSets = {
        1: [0.42],
        2: [0.34, 0.78],
        3: [0.28, 0.62, 0.98]
    };
    const pairAngles = gemAngleSets[L.gemPairs] || gemAngleSets[2];
    pairAngles.forEach((angMag, idx) => {
        const sizeMul = 1.0 - idx * 0.14;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ang = sgn * angMag;
            const gY = L.bandY + Math.max(0.016 * S, (evalArchY(ang) - L.bandY) * 0.54);
            const gPos = evalBandPt(ang, 0.006 * S, gY);

            const cup = makeMesh(
                `tiara_gem_bezel_${idx + 1}_${side}`,
                makeLatheProfile(bezelCupProfile, lodSeg(12, 8), [sizeMul, sizeMul, sizeMul]),
                matSilver
            );
            cup.position.set(gPos[0], gPos[1], gPos[2]);
            cup.rotation.set(Math.PI * 0.5, 0, -ang);
            animGroup.add(cup);

            const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSideGem * sizeMul, 0)), 0.14);
            gemGeo.scale(0.85, 1.18, 0.60);
            const gemPos = evalBandPt(ang, 0.014 * S, gY);
            const gemMesh = makeMesh(`tiara_gem_${idx + 1}_${side}`, gemGeo, idx === 0 ? matCore : matGem, false);
            gemMesh.position.set(gemPos[0], gemPos[1], gemPos[2]);
            gemMesh.rotation.y = ang;
            animGroup.add(gemMesh);
        }
    });

    // 6. Crown Rim Pearl Beading & Temple Grip Combs
    const pearlAngles = [-1.22, -0.92, -0.50, -0.22, 0.22, 0.50, 0.92, 1.22];
    pearlAngles.forEach((ang, idx) => {
        const isFront = Math.abs(ang) < 1.05;
        const pY = isFront ? evalArchY(ang) + 0.007 * S : L.bandY + 0.011 * S;
        const pPos = evalBandPt(ang, 0.002 * S, pY);
        const pearl = makeMesh(
            `tiara_rim_pearl_${idx + 1}`,
            new THREE.SphereGeometry(L.rPearl * (isFront ? 1.0 : 0.85), lodSeg(10, 8), lodSeg(8, 6)),
            matPearl
        );
        pearl.position.set(pPos[0], pPos[1], pPos[2]);
        animGroup.add(pearl);
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const combAng = sgn * 2.08;
        const combPos = evalBandPt(combAng, -0.001 * S, L.bandY - 0.006 * S);
        const combBar = makeMesh(
            `tiara_temple_comb_${side}`,
            makeRoundedBox(0.008 * S, 0.016 * S, 0.036 * S, 0.0025 * S, 2, 2.4),
            matFiligree
        );
        combBar.position.set(combPos[0], combPos[1], combPos[2]);
        combBar.rotation.y = combAng;
        animGroup.add(combBar);
    }

    // 7. Rear Clasp Medallion & Royal Hallmark Decal (Back-3/4 Polish)
    const rearMedallionProfile = [
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion * 1.04, 0.004 * S],
        [L.rMedallion * 0.88, 0.009 * S],
        [0, 0.009 * S]
    ];
    const rearMedallion = markNamedPart(makeMesh(
        'tiara_rear_medallion',
        makeLatheProfile(rearMedallionProfile, lodSeg(16, 10)),
        matSilver
    ));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.rearClaspY, -(L.bandRz + 0.001 * S));
    animGroup.add(rearMedallion);

    mountSurfaceDecal('tiara_rear_hallmark_decal', rearMedallion, matHallmark, [L.rMedallion * 1.48, L.rMedallion * 1.48], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Optional Satin Rear Bow & Skinned Flowing Ribbon Tail (Structure Toggle)
    if (hasRibbon) {
        const bowKnot = markNamedPart(makeMesh(
            'tiara_ribbon_knot',
            makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.5),
            matVelvet
        ));
        bowKnot.position.set(0, L.rearClaspY - 0.006 * S, -(L.bandRz + 0.014 * S));
        animGroup.add(bowKnot);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const loopPts = [
                [0, 0, 0],
                [sgn * 0.036 * S, 0.016 * S, -0.010 * S],
                [sgn * 0.048 * S, -0.006 * S, -0.016 * S],
                [sgn * 0.014 * S, -0.010 * S, -0.004 * S]
            ];
            const bowLoop = makeMesh(
                `tiara_bow_loop_${side}`,
                makeTaperedTube(loopPts, [0.006 * S, 0.011 * S, 0.010 * S, 0.006 * S], 12, 8, {
                    profile: 'ribbon',
                    aspect: 0.36,
                    normalHint: [0, 0, 1]
                }),
                matVelvet
            );
            bowLoop.position.set(0, L.rearClaspY - 0.004 * S, -(L.bandRz + 0.014 * S));
            animGroup.add(bowLoop);
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.rearClaspY - 0.010 * S, -(L.bandRz + 0.016 * S)], {
            role: 'ribbon_tail',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-6, 50], z: [-25, 25] }
        }));

        const tailPts = [
            [0, 0.008 * S, 0.004 * S],
            [0.010 * S, -0.048 * S, -0.016 * S],
            [0.022 * S, -0.108 * S, -0.034 * S],
            [0.016 * S, -0.168 * S, -0.048 * S]
        ];
        const tailRig = makeSkinnedTube('tiara_ribbon_tail', tailPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.009 * S], matVelvet, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 0.25,
            normalHint: [0, 0, 1],
            tubularSeg: lodSeg(18, 12),
            radialSeg: 8
        });
        if (tailRig && tailRig.mesh) tailRig.mesh.receiveShadow = false;
    }

    // 9. Standard Headgear Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_tiara_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandY + L.peakH * 0.42, 0],
        halfExtents: [L.bandRx + 0.022 * S, L.peakH * 0.56 + 0.018 * S, L.bandRz + 0.026 * S],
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