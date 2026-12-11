// Asset: filigree_emerald_tiara | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)
// Blueprint: Host-cleared elliptical circlet, cathedral filigree arches, faceted emerald gallery, blooming laurel crests, rear hallmark clasp & skinned velvet ribbons.

export const meta = {
    id: 'filigree_emerald_tiara',
    name: 'Filigree Emerald Tiara',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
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
    affordances: ['equippable_head', 'royal_headpiece', 'blooming_crest'],
    sceneTags: ['tiara', 'crown', 'jewelry', 'emerald', 'filigree', 'wearable', 'royal', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_emerald',
            options: ['royal_emerald', 'moonlit_silver', 'rose_vermeil']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.16, step: 0.02 },
        crownHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        gemCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Sovereign',
            values: { colorway: 'royal_emerald', fitClearance: 1.0, crownHeight: 1.0, gemCount: 5, hasRibbon: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Petite Circlet',
            values: { colorway: 'royal_emerald', fitClearance: 0.94, crownHeight: 0.8, gemCount: 3, hasRibbon: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Imperial Diadem',
            values: { colorway: 'rose_vermeil', fitClearance: 1.12, crownHeight: 1.3, gemCount: 7, hasRibbon: true, openAmount: 0.6, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Enchantment',
            values: { colorway: 'moonlit_silver', fitClearance: 1.02, crownHeight: 1.1, gemCount: 5, hasRibbon: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bloomed Laurel Coronet',
            values: { colorway: 'moonlit_silver', fitClearance: 1.06, crownHeight: 0.9, gemCount: 7, hasRibbon: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['emerald_filigree_scepter', 'velvet_royal_cape', 'elven_noble_gown', 'jeweled_velvet_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_emerald', 'moonlit_silver', 'rose_vermeil'], 'royal_emerald');
    const fitClearance = clamp(options.fitClearance, 0.94, 1.16, 1.0);
    const crownHeight = clamp(options.crownHeight, 0.8, 1.3, 1.0);
    const gemCount = clampInt(options.gemCount, 3, 7, 5);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, crownHeight, gemCount, hasRibbon, openAmount, nightMode });

    const PALETTES = {
        royal_emerald: {
            metal: '#D8A94B',
            trim: '#9C7028',
            velvet: '#1B4B36',
            pearl: '#F8F0E3',
            gem: '#10B86A',
            gemDay: '#0A683B',
            gemNight: '#20F28E',
            crystal: '#E8F9FF'
        },
        moonlit_silver: {
            metal: '#C8D4E2',
            trim: '#7D8B9C',
            velvet: '#1F314E',
            pearl: '#F2F6FC',
            gem: '#14C488',
            gemDay: '#0B6F50',
            gemNight: '#30FFC0',
            crystal: '#F0FAFF'
        },
        rose_vermeil: {
            metal: '#DDA085',
            trim: '#9E614B',
            velvet: '#5A1F31',
            pearl: '#FFF2E8',
            gem: '#12B562',
            gemDay: '#0A6438',
            gemNight: '#2AF58C',
            crystal: '#FFF5F0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_emerald;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rxBase = Math.max(0.184, clr.innerRx || 0.188) * 1.02;
    const rzBase = Math.max(0.188, clr.innerRz || 0.194) * 1.02;

    const L = strictLayout({
        rx: rxBase,
        rz: rzBase,
        bandY: 0.012,
        upperY: 0.032,
        peakH: 0.125 * crownHeight,
        sidePeakH: 0.084 * crownHeight,
        rBand: 0.0068,
        rUpper: 0.0052,
        rFiligree: 0.0038,
        rLiner: 0.0056,
        heroGemY: 0.012 + 0.056 * crownHeight,
        heroGemZ: rzBase + 0.009,
        rClasp: 0.021,
        openRad: openAmount * 0.42
    });

    const matMetal = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_gold_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.50,
        hdrMetalness: 0.84,
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPearl = makeMat('mat_pearl_bead', 'primary_surface', {
        color: pal.pearl,
        roughness: 0.36,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matEmerald = makeMat('mat_emerald_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.16,
        hdrClearcoat: 0.88,
        emissive: nightMode ? pal.gemNight : pal.gemDay,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gemDay,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gemNight,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_diamond_accent', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.08,
        metalness: 0.22,
        clearcoat: 0.92,
        clearcoatRoughness: 0.06
    });

    const matHallmark = makeCanvasDecal('mat_clasp_hallmark', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim,
            primaryColor: pal.metal,
            accentColor: pal.gem,
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.32,
        metalness: 0.45,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_emerald;
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.metal);
        if (matByName.mat_gold_trim) matByName.mat_gold_trim.color.set(p.trim);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.velvet);
        if (matByName.mat_pearl_bead) matByName.mat_pearl_bead.color.set(p.pearl);
        if (matByName.mat_diamond_accent) matByName.mat_diamond_accent.color.set(p.crystal);
        if (matByName.mat_emerald_gem) {
            matByName.mat_emerald_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_emerald_gem, p.gemDay, 0.18);
            setNightEmissive(matByName.mat_emerald_gem, p.gemNight, 1.35);
        }
    });

    const evalEllipsePt = (theta, y, rOffset = 0) => [
        (L.rx + rOffset) * Math.sin(theta),
        y,
        (L.rz + rOffset) * Math.cos(theta)
    ];

    // 1. Primary Circlet Band, Upper Gallery Rail & Inner Velvet Cushion
    const bandSegs = 40;
    const lowerLoopPts = [];
    const upperLoopPts = [];
    const linerLoopPts = [];
    for (let i = 0; i < bandSegs; i++) {
        const th = (i / bandSegs) * Math.PI * 2;
        const frontBias = Math.pow(Math.max(0, Math.cos(th)), 1.8);
        const yLow = L.bandY + frontBias * 0.008 * crownHeight;
        const yUp = L.upperY + frontBias * 0.022 * crownHeight - Math.pow(Math.max(0, -Math.cos(th)), 1.5) * 0.012;
        lowerLoopPts.push(evalEllipsePt(th, yLow, 0));
        upperLoopPts.push(evalEllipsePt(th, yUp, 0.001));
        linerLoopPts.push(evalEllipsePt(th, yLow + 0.004, -0.0065));
    }

    const lowerBandMesh = markNamedPart(makeMesh(
        'tiara_band_lower',
        makeTaperedTube(lowerLoopPts, L.rBand, 48, 8, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }),
        matMetal
    ));
    const upperBandMesh = markNamedPart(makeMesh(
        'tiara_band_upper',
        makeTaperedTube(upperLoopPts, L.rUpper, 48, 8, { closed: true, profile: 'round' }),
        matTrim
    ));
    const velvetLinerMesh = markNamedPart(makeMesh(
        'tiara_velvet_liner',
        makeTaperedTube(linerLoopPts, L.rLiner, 40, 8, { closed: true, profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] }),
        matVelvet
    ));
    animGroup.add(lowerBandMesh, upperBandMesh, velvetLinerMesh);

    // 2. Sculpted Central Cathedral Ogee Arch & Flanking Shoulder Arches
    const frontArchPts = [];
    const frontArchRadii = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const th = (u - 0.5) * 0.92;
        const bell = Math.pow(Math.cos((u - 0.5) * Math.PI), 1.45);
        const ogee = bell + 0.14 * Math.pow(Math.sin(u * Math.PI), 4);
        const y = L.upperY + 0.006 + ogee * (L.peakH - L.upperY);
        frontArchPts.push(evalEllipsePt(th, y, 0.002 + bell * 0.004));
        frontArchRadii.push(L.rFiligree * (0.85 + 0.55 * bell));
    }
    const frontArchMesh = markNamedPart(makeMesh(
        'tiara_front_diadem_arch',
        makeTaperedTube(frontArchPts, frontArchRadii, 24, 8, { profile: 'd_trim', aspect: 1.25 }),
        matMetal
    ));
    animGroup.add(frontArchMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Secondary shoulder arch
        const secPts = [];
        const secRadii = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const th = sgn * (0.36 + u * 0.78);
            const dome = Math.sin(u * Math.PI);
            const y = L.upperY + dome * (L.sidePeakH - L.upperY);
            secPts.push(evalEllipsePt(th, y, 0.001 + dome * 0.002));
            secRadii.push(L.rFiligree * (0.78 + 0.35 * dome));
        }
        animGroup.add(markNamedPart(makeMesh(
            `tiara_secondary_arch_${side}`,
            makeTaperedTube(secPts, secRadii, 16, 8, { profile: 'round' }),
            matMetal
        )));

        // Inner S-scroll filigree inside front diadem
        const inScrollPts = [];
        const inScrollR = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const th = sgn * (0.08 + u * 0.34 + Math.sin(u * Math.PI * 2) * 0.045);
            const y = L.bandY + 0.012 + Math.sin(u * Math.PI) * (L.peakH * 0.58) + Math.cos(u * Math.PI * 2) * 0.006;
            inScrollPts.push(evalEllipsePt(th, y, 0.003));
            inScrollR.push(L.rFiligree * (0.72 - 0.18 * u));
        }
        animGroup.add(makeMesh(
            `tiara_scroll_inner_${side}`,
            makeTaperedTube(inScrollPts, inScrollR, 14, 6),
            matTrim
        ));

        // Outer temple filigree tendril
        const outScrollPts = [];
        const outScrollR = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const th = sgn * (0.88 + u * 0.85);
            const wave = Math.sin(u * Math.PI * 2) * 0.011 * crownHeight;
            const y = L.bandY + 0.018 + wave + Math.sin(u * Math.PI) * 0.014 * crownHeight;
            outScrollPts.push(evalEllipsePt(th, y, 0.002));
            outScrollR.push(L.rFiligree * (0.78 - 0.25 * u));
        }
        animGroup.add(makeMesh(
            `tiara_scroll_outer_${side}`,
            makeTaperedTube(outScrollPts, outScrollR, 14, 6),
            matMetal
        ));

        // Rear temple filigree wave for back_34 & top_down richness
        const rearScrollPts = [];
        const rearScrollR = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const th = sgn * (1.72 + u * 1.15);
            const y = L.bandY + 0.011 + Math.sin(u * Math.PI) * 0.014;
            rearScrollPts.push(evalEllipsePt(th, y, 0.002));
            rearScrollR.push(L.rFiligree * (0.68 - 0.20 * u));
        }
        animGroup.add(makeMesh(
            `tiara_scroll_rear_${side}`,
            makeTaperedTube(rearScrollPts, rearScrollR, 12, 6),
            matTrim
        ));
    }

    // 3. Hero Center Emerald Setting (core_pivot) & Crown Pearl Finial
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.heroGemY, L.heroGemZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bezelGeo = makeLatheProfile([
        [0, -0.010],
        [0.016, -0.010],
        [0.023, -0.002],
        [0.025, 0.004],
        [0.019, 0.006],
        [0, 0.006]
    ], 14, [1.0, 1.0, 1.38]);
    const heroBezel = markNamedPart(makeMesh('hero_emerald_bezel', bezelGeo, matMetal));
    heroBezel.rotation.x = Math.PI * 0.5;
    heroBezel.position.set(0, 0, -0.004);
    corePivot.add(heroBezel);

    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021, 0)), 0.16);
    heroGemGeo.scale(0.95, 1.48, 0.68);
    const heroGem = markNamedPart(makeMesh('hero_emerald_gem', heroGemGeo, matEmerald, false));
    heroGem.position.set(0, 0, 0.006);
    corePivot.add(heroGem);

    const prongOffsets = [
        [0.015, 0.019, 0.005],
        [-0.015, 0.019, 0.005],
        [0.015, -0.019, 0.005],
        [-0.015, -0.019, 0.005]
    ];
    for (let i = 0; i < prongOffsets.length; i++) {
        const [px, py, pz] = prongOffsets[i];
        const prong = makeMesh(
            `hero_prong_${i + 1}`,
            makeSmoothBlob(0.0042, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.35 }),
            matTrim
        );
        prong.position.set(px, py, pz);
        corePivot.add(prong);
    }

    // Central crown finial cup & pearl atop cathedral arch
    const crownCupGeo = makeLatheProfile([
        [0, -0.006],
        [0.009, -0.004],
        [0.011, 0.004],
        [0.007, 0.006],
        [0, 0.006]
    ], 12);
    const crownCup = makeMesh('hero_crown_cup', crownCupGeo, matMetal);
    crownCup.position.set(0, L.peakH + 0.004, L.rz + 0.006);
    const crownPearl = markNamedPart(makeMesh(
        'hero_crown_pearl',
        makeSmoothBlob(0.0115, { wSeg: 12, hSeg: 10, amp: 0.03, scaleY: 1.28 }),
        matPearl
    ));
    crownPearl.position.set(0, L.peakH + 0.018, L.rz + 0.006);
    animGroup.add(crownCup, crownPearl);

    // 4. Articulated Blooming Laurel Filigree Crests (openAmount -> makeOffsetGroup)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const thCrest = sgn * 0.34;
        const crestAnchor = evalEllipsePt(thCrest, L.upperY + 0.026 * crownHeight, 0.004);
        const crestPivot = markNamedPart(mountPivotAtLocal(`crest_${side}_pivot`, animGroup, crestAnchor, {
            role: 'blooming_crest',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-35, 10], z: [-25, 15] } : { y: [-10, 35], z: [-15, 25] }
        }));
        const crestOffset = makeOffsetGroup(crestPivot, `crest_${side}_offset`, {
            rot: [0, thCrest - sgn * L.openRad * 0.65, -sgn * L.openRad * 0.42]
        });

        const frondPts = [
            [0, -0.006, 0],
            [sgn * 0.014, 0.014 * crownHeight, 0.005],
            [sgn * 0.024, 0.036 * crownHeight, 0.008],
            [sgn * 0.018, 0.056 * crownHeight, 0.004]
        ];
        crestOffset.add(makeMesh(
            `crest_laurel_frond_${side}`,
            makeTaperedTube(frondPts, [0.0048, 0.0056, 0.0042, 0.0024], 12, 6, { profile: 'ribbon', aspect: 0.45 }),
            matMetal
        ));

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009, 0)), 0.14);
        crystalGeo.scale(0.82, 1.45, 0.62);
        const crestCrystal = makeMesh(`crest_diamond_${side}`, crystalGeo, matCrystal, false);
        crestCrystal.position.set(sgn * 0.016, 0.028 * crownHeight, 0.009);
        crestCrystal.rotation.z = -sgn * 0.28;
        crestOffset.add(crestCrystal);

        const crestPearl = makeMesh(
            `crest_pearl_tip_${side}`,
            makeSmoothBlob(0.0062, { wSeg: 10, hSeg: 8, amp: 0.03 }),
            matPearl
        );
        crestPearl.position.set(sgn * 0.018, 0.059 * crownHeight, 0.004);
        crestOffset.add(crestPearl);
    }

    // 5. Dynamic Side Emerald Gallery (gemCount: 3, 5, or 7)
    const sidePairs = Math.floor((gemCount - 1) / 2);
    const sideSpecs = [
        { th: 0.52, yFrac: 0.64, gemScale: 0.78 },
        { th: 0.96, yFrac: 0.48, gemScale: 0.66 },
        { th: 1.40, yFrac: 0.34, gemScale: 0.56 }
    ];
    for (let idx = 0; idx < sidePairs; idx++) {
        const spec = sideSpecs[idx];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const th = sgn * spec.th;
            const gemY = L.bandY + 0.014 + spec.yFrac * (L.sidePeakH - L.bandY);
            const gPt = evalEllipsePt(th, gemY, 0.006);

            const holder = makeGroup(`side_emerald_holder_${idx + 1}_${side}`);
            holder.position.set(gPt[0], gPt[1], gPt[2]);
            holder.rotation.y = th;
            animGroup.add(holder);

            const rCol = 0.014 * spec.gemScale;
            const sideColletGeo = makeLatheProfile([
                [0, -0.007],
                [rCol * 0.85, -0.007],
                [rCol * 1.15, 0.001],
                [rCol * 0.95, 0.004],
                [0, 0.004]
            ], 12, [1.0, 1.0, 1.28]);
            const sideCollet = makeMesh(`side_emerald_bezel_${idx + 1}_${side}`, sideColletGeo, matMetal);
            sideCollet.rotation.x = Math.PI * 0.5;
            sideCollet.position.set(0, 0, -0.003);
            holder.add(sideCollet);

            const sGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0135 * spec.gemScale, 0)), 0.14);
            sGemGeo.scale(0.90, 1.38, 0.65);
            const sGem = makeMesh(`side_emerald_gem_${idx + 1}_${side}`, sGemGeo, matEmerald, false);
            sGem.position.set(0, 0, 0.004);
            holder.add(sGem);

            const sPearl = makeMesh(
                `side_finial_pearl_${idx + 1}_${side}`,
                makeSmoothBlob(0.0068 * spec.gemScale, { wSeg: 10, hSeg: 8, amp: 0.03 }),
                matPearl
            );
            sPearl.position.set(0, 0.022 * spec.gemScale * crownHeight + 0.008, -0.001);
            holder.add(sPearl);
        }
    }

    // 6. Front Gallery Milgrain Pearl Accents
    const beadAngles = [-0.24, 0.24, -0.74, 0.74];
    for (let i = 0; i < beadAngles.length; i++) {
        const th = beadAngles[i];
        const bPt = evalEllipsePt(th, L.bandY + 0.007, 0.007);
        const bead = makeMesh(
            `gallery_bead_${i + 1}`,
            makeSmoothBlob(0.0048, { wSeg: 8, hSeg: 6, amp: 0.02 }),
            matPearl
        );
        bead.position.set(bPt[0], bPt[1], bPt[2]);
        animGroup.add(bead);
    }

    // 7. Rear Royal Clasp Medallion & Hallmark Decal (Back-3/4 Polish)
    const claspGeo = makeLatheProfile([
        [0, -0.006],
        [L.rClasp * 0.92, -0.006],
        [L.rClasp, -0.001],
        [L.rClasp * 0.94, 0.006],
        [0, 0.006]
    ], 18);
    const rearClaspMesh = markNamedPart(makeMesh('rear_clasp_medallion', claspGeo, matMetal));
    rearClaspMesh.rotation.x = -Math.PI * 0.5;
    rearClaspMesh.position.set(0, L.bandY + 0.004, -L.rz - 0.003);
    animGroup.add(rearClaspMesh);

    mountSurfaceDecal('rear_clasp_hallmark_decal', rearClaspMesh, matHallmark, [L.rClasp * 1.55, L.rClasp * 1.55], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // 8. Optional Rear Velvet Bow & Skinned Flowing Ribbon Tails (hasRibbon Structure Knob)
    if (hasRibbon) {
        const bowKnot = markNamedPart(makeMesh(
            'ribbon_bow_knot',
            makeRoundedBox(0.024, 0.018, 0.016, 0.006, 2, 2.5),
            matVelvet
        ));
        bowKnot.position.set(0, L.bandY + 0.002, -L.rz - 0.014);
        animGroup.add(bowKnot);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const loopPts = [
                [0, L.bandY + 0.003, -L.rz - 0.014],
                [sgn * 0.028, L.bandY + 0.018, -L.rz - 0.024],
                [sgn * 0.046, L.bandY + 0.005, -L.rz - 0.020],
                [sgn * 0.026, L.bandY - 0.010, -L.rz - 0.018],
                [0, L.bandY + 0.001, -L.rz - 0.014]
            ];
            animGroup.add(makeMesh(
                `ribbon_bow_loop_${side}`,
                makeTaperedTube(loopPts, [0.005, 0.011, 0.012, 0.009, 0.005], 16, 6, { profile: 'ribbon', aspect: 0.35 }),
                matVelvet
            ));
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bandY - 0.006, -L.rz - 0.016], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 48], z: [-22, 22] }
        }));

        const tailLeft = makeSkinnedTube('ribbon_tail_l', [
            [0.006, 0.006, 0],
            [0.018, -0.055, -0.018],
            [0.026, -0.125, -0.032],
            [0.020, -0.195, -0.024]
        ], [0.009, 0.011, 0.012, 0.008], matVelvet, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            ignoreGroundAlign: true,
            profile: 'ribbon',
            aspect: 0.25,
            normalHint: [0, 0, -1]
        });

        const agletGeoL = makeLatheProfile([
            [0, -0.008],
            [0.005, -0.004],
            [0.004, 0.006],
            [0, 0.008]
        ], 8);
        const agletL = makeMesh('ribbon_aglet_l', agletGeoL, matMetal);
        agletL.position.set(tailLeft.tipLocalPos[0], tailLeft.tipLocalPos[1], tailLeft.tipLocalPos[2]);
        tailLeft.tipBone.add(agletL);

        const tailRight = makeSkinnedTube('ribbon_tail_r', [
            [-0.006, 0.006, 0],
            [-0.016, -0.048, -0.016],
            [-0.022, -0.105, -0.026],
            [-0.015, -0.158, -0.018]
        ], [0.0085, 0.010, 0.011, 0.0075], matVelvet, {
            boneCount: 3,
            bonePrefix: 'ribbon_r',
            parent: tasselPivot,
            pinRoot: true,
            ignoreGroundAlign: true,
            profile: 'ribbon',
            aspect: 0.25,
            normalHint: [0, 0, -1]
        });

        const agletGeoR = makeLatheProfile([
            [0, -0.007],
            [0.0045, -0.003],
            [0.0038, 0.005],
            [0, 0.007]
        ], 8);
        const agletR = makeMesh('ribbon_aglet_r', agletGeoR, matMetal);
        agletR.position.set(tailRight.tipLocalPos[0], tailRight.tipLocalPos[1], tailRight.tipLocalPos[2]);
        tailRight.tipBone.add(agletR);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_tiara_circlet',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandY + L.sidePeakH * 0.45, 0],
        halfExtents: [L.rx + 0.016, L.sidePeakH * 0.55 + 0.012, L.rz + 0.018],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tiara_front_crest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.peakH * 0.55 + 0.012, L.rz + 0.006],
        halfExtents: [0.085, L.peakH * 0.52, 0.028],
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