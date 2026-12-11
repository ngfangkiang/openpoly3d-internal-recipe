// Asset: emerald_tiara | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Emerald Royal Tiara — host-envelope-aware circlet with cathedral filigree arches, faceted emerald gallery & silk rear ribbon.

export const meta = {
    id: 'emerald_tiara',
    name: 'Emerald Royal Tiara',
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
    affordances: ['equippable_head', 'royal_regalia'],
    sceneTags: ['tiara', 'crown', 'emerald', 'wearable', 'hat', 'fantasy', 'royal', 'jewelry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_emerald', options: ['royal_emerald', 'imperial_ruby', 'moonlit_sapphire'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        crestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        gemCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Emerald',
            values: { colorway: 'royal_emerald', fitClearance: 1.05, crestHeight: 1.0, gemCount: 5, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Circlet',
            values: { colorway: 'royal_emerald', fitClearance: 0.95, crestHeight: 0.75, gemCount: 3, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Diadem',
            values: { colorway: 'imperial_ruby', fitClearance: 1.15, crestHeight: 1.35, gemCount: 7, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Enchantment',
            values: { colorway: 'moonlit_sapphire', fitClearance: 1.05, crestHeight: 1.15, gemCount: 5, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crownless Band',
            values: { colorway: 'moonlit_sapphire', fitClearance: 1.1, crestHeight: 0.95, gemCount: 7, hasRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['royal_emerald_scepter', 'velvet_royal_cape', 'emerald_signet_ring', 'enchanted_princess_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_emerald', 'imperial_ruby', 'moonlit_sapphire'], 'royal_emerald');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const crestHeight = clamp(options.crestHeight, 0.75, 1.35, 1.0);
    const rawGemCount = clampInt(options.gemCount, 3, 7, 5);
    const gemCount = rawGemCount % 2 === 0 ? rawGemCount + 1 : rawGemCount;
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestHeight, gemCount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        royal_emerald: {
            gold: '#D8A84E',
            trim: '#B6802C',
            velvet: '#14532D',
            pearl: '#FFF6E5',
            gem: '#10B981',
            gemGlow: '#34D399'
        },
        imperial_ruby: {
            gold: '#DFB054',
            trim: '#A86E24',
            velvet: '#5C1824',
            pearl: '#FFF2E0',
            gem: '#E11D48',
            gemGlow: '#FB7185'
        },
        moonlit_sapphire: {
            gold: '#C6D1DD',
            trim: '#8A98A8',
            velvet: '#1B2B52',
            pearl: '#F2F7FC',
            gem: '#2563EB',
            gemGlow: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_emerald;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.05
    });

    const L = strictLayout({
        S,
        innerRx: (clr.innerRx || 0.162) * S,
        innerRz: (clr.innerRz || 0.17) * S,
        bandThick: 0.013 * S,
        bandH: 0.026 * S,
        velvetThick: 0.008 * S,
        crestH: 0.118 * S * crestHeight,
        rRail: 0.0055 * S,
        rArch: 0.0068 * S,
        rScroll: 0.0046 * S,
        rHeroGem: 0.024 * S * (0.9 + 0.1 * crestHeight),
        rPearl: 0.0068 * S,
        claspW: 0.046 * S,
        claspH: 0.036 * S,
        claspD: 0.016 * S,
        gemCount,
        hasRibbon: hasRibbon ? 1 : 0
    });

    const matGold = makeMat('mat_tiara_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tiara_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPearl = makeMat('mat_pearl_accent', 'primary_surface', {
        color: pal.pearl,
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 0.6,
        clearcoatRoughness: 0.12
    });
    const matGem = makeMat('mat_emerald_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.1,
        metalness: 0.16,
        clearcoat: 0.8,
        clearcoatRoughness: 0.08,
        emissive: pal.gemGlow,
        emissiveIntensity: nightMode ? 1.35 : 0.2,
        dayEmissive: pal.gemGlow,
        dayEmissiveIntensity: 0.2,
        nightEmissive: pal.gemGlow,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matClaspDecal = makeCanvasDecal('mat_clasp_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.velvet,
            primaryColor: pal.gold,
            accentColor: pal.gemGlow,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.38,
        nightEmissive: pal.gemGlow,
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_emerald;
        if (matByName.mat_tiara_gold) matByName.mat_tiara_gold.color.set(p.gold);
        if (matByName.mat_tiara_trim) matByName.mat_tiara_trim.color.set(p.trim);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.velvet);
        if (matByName.mat_pearl_accent) matByName.mat_pearl_accent.color.set(p.pearl);
        if (matByName.mat_emerald_gem) {
            matByName.mat_emerald_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_emerald_gem, p.gemGlow, 0.2);
            setNightEmissive(matByName.mat_emerald_gem, p.gemGlow, 1.35);
        }
    });

    const ellipsePt = (angleRad, radOffset, yOffset) => {
        const rx = L.innerRx + radOffset;
        const rz = L.innerRz + radOffset;
        return [Math.sin(angleRad) * rx, yOffset, Math.cos(angleRad) * rz];
    };

    const makeMarquiseGemGeo = (rGem, hScale) => {
        const h = rGem * hScale;
        const geo = makeLatheProfile([
            [0, -h * 0.65],
            [rGem * 0.76, -h * 0.16],
            [rGem * 0.94, 0],
            [rGem * 0.66, h * 0.42],
            [rGem * 0.36, h * 0.62],
            [0, h * 0.68]
        ], 8, [0.78, 1.0, 0.56]);
        return makeFaceted(geo);
    };

    const makeFinialGeo = (rBase, hLen) => makeLatheProfile([
        [0, 0],
        [rBase * 1.15, hLen * 0.12],
        [rBase * 0.65, hLen * 0.38],
        [rBase * 0.95, hLen * 0.64],
        [rBase * 0.38, hLen * 0.88],
        [0, hLen]
    ], lodSeg(10, 6));

    const makeBezelCupGeo = (rOuter, depth) => makeLatheProfile([
        [0, -depth * 0.5],
        [rOuter * 0.82, -depth * 0.48],
        [rOuter * 1.05, 0],
        [rOuter * 0.98, depth * 0.45],
        [rOuter * 0.72, depth * 0.5],
        [0, depth * 0.22]
    ], 8, [0.86, 1.0, 0.72]);

    const circletGroup = markNamedPart(makeGroup('tiara_circlet_group'));
    animGroup.add(circletGroup);

    const ringSegs = lodSeg(48, 28);
    const velvetPts = [];
    const goldBandPts = [];
    const upperRailPts = [];
    const lowerRailPts = [];

    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        const frontLift = Math.max(0, Math.cos(ang)) * 0.008 * S;
        const frontDip = Math.pow(Math.max(0, Math.cos(ang)), 4) * 0.006 * S;
        velvetPts.push(ellipsePt(ang, L.velvetThick * 0.45, L.bandH * 0.45));
        goldBandPts.push(ellipsePt(ang, L.velvetThick + L.bandThick * 0.42, L.bandH * 0.5 + frontLift * 0.45));
        upperRailPts.push(ellipsePt(ang, L.velvetThick + L.bandThick * 0.62, L.bandH * 0.98 + frontLift));
        lowerRailPts.push(ellipsePt(ang, L.velvetThick + L.bandThick * 0.62, L.bandH * 0.06 - frontDip));
    }

    const velvetBand = markNamedPart(makeMesh(
        'tiara_velvet_liner',
        makeTaperedTube(velvetPts, L.velvetThick * 0.95, ringSegs, lodSeg(10, 6), {
            profile: 'strap', aspect: 2.3, closed: true, normalHint: [0, 1, 0]
        }),
        matVelvet
    ));
    const goldBand = markNamedPart(makeMesh(
        'tiara_gold_circlet',
        makeTaperedTube(goldBandPts, L.bandThick * 0.82, ringSegs, lodSeg(12, 8), {
            profile: 'd_trim', aspect: 1.55, closed: true, normalHint: [0, 1, 0]
        }),
        matGold
    ));
    const upperRail = makeMesh(
        'tiara_upper_rail',
        makeTaperedTube(upperRailPts, L.rRail, ringSegs, lodSeg(8, 6), {
            profile: 'round', closed: true, normalHint: [0, 1, 0]
        }),
        matTrim
    );
    const lowerRail = makeMesh(
        'tiara_lower_rail',
        makeTaperedTube(lowerRailPts, L.rRail * 0.92, ringSegs, lodSeg(8, 6), {
            profile: 'round', closed: true, normalHint: [0, 1, 0]
        }),
        matTrim
    );
    circletGroup.add(velvetBand, goldBand, upperRail, lowerRail);

    const crestGroup = markNamedPart(makeGroup('tiara_crest_group'));
    animGroup.add(crestGroup);

    const bandMidOffset = L.velvetThick + L.bandThick * 0.52;
    const archRadOffset = bandMidOffset + 0.002 * S;
    const centerSpan = 0.34;
    const centerArchPts = [
        ellipsePt(-centerSpan, archRadOffset, L.bandH * 0.72),
        ellipsePt(-centerSpan * 0.72, archRadOffset + 0.004 * S, L.bandH + L.crestH * 0.46),
        ellipsePt(-centerSpan * 0.32, archRadOffset + 0.008 * S, L.bandH + L.crestH * 0.84),
        ellipsePt(0, archRadOffset + 0.011 * S, L.bandH + L.crestH * 1.02),
        ellipsePt(centerSpan * 0.32, archRadOffset + 0.008 * S, L.bandH + L.crestH * 0.84),
        ellipsePt(centerSpan * 0.72, archRadOffset + 0.004 * S, L.bandH + L.crestH * 0.46),
        ellipsePt(centerSpan, archRadOffset, L.bandH * 0.72)
    ];
    const centerArch = markNamedPart(makeMesh(
        'tiara_center_arch',
        makeTaperedTube(centerArchPts, [L.rArch * 0.95, L.rArch * 1.15, L.rArch * 1.25, L.rArch * 1.35, L.rArch * 1.25, L.rArch * 1.15, L.rArch * 0.95], lodSeg(26, 16), lodSeg(8, 6), {
            profile: 'd_trim', aspect: 1.2, normalHint: [0, 0, 1]
        }),
        matGold
    ));
    crestGroup.add(centerArch);

    const centerFinialPos = ellipsePt(0, archRadOffset + 0.011 * S, L.bandH + L.crestH * 0.96);
    const centerFinial = makeMesh('tiara_center_finial', makeFinialGeo(0.011 * S, 0.036 * S), matGold);
    centerFinial.position.set(centerFinialPos[0], centerFinialPos[1], centerFinialPos[2]);
    const centerCrownPearl = makeMesh('tiara_center_pearl', new THREE.SphereGeometry(L.rPearl * 1.25, 10, 8), matPearl);
    centerCrownPearl.position.set(centerFinialPos[0], centerFinialPos[1] + 0.036 * S, centerFinialPos[2]);
    crestGroup.add(centerFinial, centerCrownPearl);

    const heroPos = ellipsePt(0, archRadOffset + 0.012 * S, L.bandH + L.crestH * 0.44);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, heroPos, {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-15, 15] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.75 }
    }));

    const heroBezel = markNamedPart(makeMesh('hero_emerald_bezel', makeBezelCupGeo(L.rHeroGem * 1.16, 0.018 * S), matTrim));
    heroBezel.rotation.x = Math.PI * 0.5;
    heroBezel.position.set(0, 0, -0.004 * S);
    const heroGem = markNamedPart(makeMesh('hero_emerald_gem', makeMarquiseGemGeo(L.rHeroGem, 1.38), matGem, false));
    heroGem.position.set(0, 0, 0.005 * S);
    corePivot.add(heroBezel, heroGem);

    for (const [pIdx, [px, py]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const prongPts = [
            [px * L.rHeroGem * 0.68, py * L.rHeroGem * 0.72, -0.008 * S],
            [px * L.rHeroGem * 0.84, py * L.rHeroGem * 0.86, 0.004 * S],
            [px * L.rHeroGem * 0.56, py * L.rHeroGem * 0.62, 0.016 * S]
        ];
        corePivot.add(makeMesh(`hero_emerald_prong_${pIdx + 1}`, makeTaperedTube(prongPts, [0.0038 * S, 0.0034 * S, 0.0022 * S], 6, 6), matGold));
    }

    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'r' : 'l';
        const scrollPts = [
            ellipsePt(side * 0.14, archRadOffset + 0.003 * S, L.bandH * 0.76),
            ellipsePt(side * 0.25, archRadOffset + 0.006 * S, L.bandH + L.crestH * 0.34),
            ellipsePt(side * 0.16, archRadOffset + 0.007 * S, L.bandH + L.crestH * 0.62),
            ellipsePt(side * 0.05, archRadOffset + 0.009 * S, L.bandH + L.crestH * 0.48)
        ];
        crestGroup.add(makeMesh(
            `tiara_center_scroll_${tag}`,
            makeTaperedTube(scrollPts, [L.rScroll * 1.1, L.rScroll, L.rScroll * 0.88, L.rScroll * 0.72], 12, 6),
            matTrim
        ));
    }

    const browDropPos = ellipsePt(0, archRadOffset + 0.009 * S, -0.006 * S);
    const browBail = makeMesh('tiara_brow_bail', makeRoundedBox(0.011 * S, 0.014 * S, 0.011 * S, 0.003 * S, 2, 2.4), matGold);
    browBail.position.set(browDropPos[0], browDropPos[1] + 0.012 * S, browDropPos[2]);
    const browDropGem = makeMesh('tiara_brow_drop_gem', makeMarquiseGemGeo(L.rHeroGem * 0.56, 1.32), matGem, false);
    browDropGem.position.set(browDropPos[0], browDropPos[1] - 0.004 * S, browDropPos[2] + 0.002 * S);
    crestGroup.add(browBail, browDropGem);

    const sidePairs = Math.floor((L.gemCount - 1) / 2);
    const maxArcRad = 1.48;
    for (let i = 1; i <= sidePairs; i++) {
        const frac = i / (sidePairs + 0.55);
        const bayAngle = 0.22 + frac * (maxArcRad - 0.22);
        const baySpan = Math.min(0.24, (maxArcRad - 0.22) / (sidePairs + 1) * 0.68);
        const bayH = L.crestH * (0.76 - frac * 0.42);
        const rSideGem = L.rHeroGem * (0.76 - frac * 0.22);

        for (const side of [-1, 1]) {
            const tag = side < 0 ? 'r' : 'l';
            const aMid = side * bayAngle;
            const aInner = side * Math.max(0.14, bayAngle - baySpan);
            const aOuter = side * Math.min(Math.PI * 0.54, bayAngle + baySpan);

            const bayArchPts = [
                ellipsePt(aInner, archRadOffset, L.bandH * 0.76),
                ellipsePt((aInner + aMid) * 0.5, archRadOffset + 0.003 * S, L.bandH + bayH * 0.72),
                ellipsePt(aMid, archRadOffset + 0.005 * S, L.bandH + bayH),
                ellipsePt((aOuter + aMid) * 0.5, archRadOffset + 0.003 * S, L.bandH + bayH * 0.64),
                ellipsePt(aOuter, archRadOffset, L.bandH * 0.74)
            ];
            crestGroup.add(makeMesh(
                `tiara_side_arch_${i}_${tag}`,
                makeTaperedTube(bayArchPts, [L.rArch * 0.85, L.rArch * 0.95, L.rArch * 1.05, L.rArch * 0.92, L.rArch * 0.82], 14, 6, {
                    profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
                }),
                matGold
            ));

            const peakPt = ellipsePt(aMid, archRadOffset + 0.005 * S, L.bandH + bayH * 0.95);
            const finial = makeMesh(`tiara_side_finial_${i}_${tag}`, makeFinialGeo(0.0075 * S, 0.022 * S * (1 - frac * 0.2)), matGold);
            finial.position.set(peakPt[0], peakPt[1], peakPt[2]);
            const tipPearl = makeMesh(`tiara_side_pearl_${i}_${tag}`, new THREE.SphereGeometry(L.rPearl * (0.95 - frac * 0.15), 8, 6), matPearl);
            tipPearl.position.set(peakPt[0], peakPt[1] + 0.022 * S * (1 - frac * 0.2), peakPt[2]);
            crestGroup.add(finial, tipPearl);

            const gemPt = ellipsePt(aMid, archRadOffset + 0.008 * S, L.bandH + bayH * 0.44);
            const bayHolder = makeGroup(`tiara_gem_bay_${i}_${tag}`);
            bayHolder.position.set(gemPt[0], gemPt[1], gemPt[2]);
            bayHolder.rotation.y = aMid;

            const sideBezel = makeMesh(`tiara_side_bezel_${i}_${tag}`, makeBezelCupGeo(rSideGem * 1.15, 0.013 * S), matTrim);
            sideBezel.rotation.x = Math.PI * 0.5;
            sideBezel.position.set(0, 0, -0.003 * S);
            const sideGem = makeMesh(`tiara_side_emerald_${i}_${tag}`, makeMarquiseGemGeo(rSideGem, 1.28), matGem, false);
            sideGem.position.set(0, 0, 0.004 * S);
            bayHolder.add(sideBezel, sideGem);
            crestGroup.add(bayHolder);
        }
    }

    const studAngles = [-2.55, -2.05, -1.58, 1.58, 2.05, 2.55];
    for (const [idx, ang] of studAngles.entries()) {
        const pt = ellipsePt(ang, bandMidOffset + 0.007 * S, L.bandH * 0.5);
        const stud = makeMesh(`tiara_band_pearl_${idx + 1}`, new THREE.SphereGeometry(L.rPearl * 0.82, 8, 6), matPearl);
        stud.position.set(pt[0], pt[1], pt[2]);
        circletGroup.add(stud);
    }

    const claspPos = ellipsePt(Math.PI, bandMidOffset + 0.004 * S, L.bandH * 0.52);
    const rearClasp = markNamedPart(makeMesh(
        'tiara_rear_clasp',
        makeRoundedBox(L.claspW, L.claspH, L.claspD, 0.006 * S, 2, 2.4),
        matGold
    ));
    rearClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    circletGroup.add(rearClasp);

    mountSurfaceDecal('tiara_clasp_filigree_decal', rearClasp, matClaspDecal, [L.claspH * 0.84, L.claspH * 0.84], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: circletGroup
    });

    const rearCabochon = makeMesh('tiara_rear_cabochon', makeMarquiseGemGeo(0.0085 * S, 1.0), matGem, false);
    rearCabochon.position.set(claspPos[0], claspPos[1] + L.claspH * 0.42, claspPos[2] - L.claspD * 0.42);
    circletGroup.add(rearCabochon);

    if (hasRibbon) {
        const ribbonOrigin = [claspPos[0], claspPos[1] - L.claspH * 0.25, claspPos[2] - L.claspD * 0.35];
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', animGroup, ribbonOrigin, {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 48], z: [-20, 20] }
        }));

        for (const side of [-1, 1]) {
            const tag = side < 0 ? 'r' : 'l';
            const bowPts = [
                [0, 0.004 * S, 0],
                [side * 0.032 * S, 0.012 * S, -0.018 * S],
                [side * 0.042 * S, -0.006 * S, -0.022 * S],
                [side * 0.016 * S, -0.012 * S, -0.008 * S],
                [0, 0, 0]
            ];
            ribbonPivot.add(makeMesh(
                `tiara_ribbon_bow_${tag}`,
                makeTaperedTube(bowPts, 0.008 * S, 12, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, 1] }),
                matVelvet
            ));
        }

        const longTailPts = [
            [-0.008 * S, 0, 0],
            [-0.024 * S, -0.055 * S, -0.026 * S],
            [-0.034 * S, -0.118 * S, -0.044 * S],
            [-0.028 * S, -0.178 * S, -0.056 * S]
        ];
        const ribbonRig = makeSkinnedTube('tiara_ribbon_tail_l', longTailPts, [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S], matVelvet, {
            boneCount: 3,
            bonePrefix: 'ribbon_l',
            parent: ribbonPivot,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 6,
            profile: 'ribbon',
            aspect: 0.25,
            normalHint: [0, 0, 1]
        });

        const agletL = makeMesh('tiara_ribbon_aglet_l', makeFinialGeo(0.0055 * S, 0.018 * S), matGold);
        agletL.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        agletL.rotation.x = Math.PI;
        ribbonRig.tipBone.add(agletL);

        const shortTailPts = [
            [0.008 * S, 0, 0],
            [0.022 * S, -0.042 * S, -0.02 * S],
            [0.028 * S, -0.095 * S, -0.032 * S],
            [0.022 * S, -0.132 * S, -0.04 * S]
        ];
        const shortTail = makeMesh(
            'tiara_ribbon_tail_r',
            makeTaperedTube(shortTailPts, [0.01 * S, 0.012 * S, 0.013 * S, 0.011 * S], 12, 6, {
                profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
            }),
            matVelvet
        );
        ribbonPivot.add(shortTail);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addAutoCollider([circletGroup, crestGroup], {
        name: 'col_tiara_crown',
        type: 'box',
        layer: 'equipment',
        pad: 0.008 * S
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