// Asset: golden_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi royal golden crown with elliptical host-fit circlet, gothic fleur-de-lis spires, bezel gems, velvet dome & sovereign orb.
export const meta = {
    id: 'golden_crown',
    name: 'Golden Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_head', 'royal_regalia'],
    sceneTags: ['crown', 'headgear', 'wearable', 'royal', 'fantasy', 'gold'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'imperial_platinum', 'obsidian_sovereign'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        spireCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasVelvetCap: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Sovereign', values: { colorway: 'royal_gold', fitClearance: 1.05, spireCount: 6, hasVelvetCap: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Circlet', values: { colorway: 'royal_gold', fitClearance: 0.95, spireCount: 5, hasVelvetCap: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Crown', values: { colorway: 'imperial_platinum', fitClearance: 1.15, spireCount: 8, hasVelvetCap: true, openAmount: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Obsidian Sovereign', values: { colorway: 'obsidian_sovereign', fitClearance: 1.05, spireCount: 7, hasVelvetCap: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Platinum Star Diadem', values: { colorway: 'imperial_platinum', fitClearance: 1.1, spireCount: 6, hasVelvetCap: false, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_scepter', 'paladin_heraldic_cape', 'sovereign_velvet_throne', 'golden_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'imperial_platinum', 'obsidian_sovereign'], 'royal_gold');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const spireCount = clampInt(options.spireCount, 5, 8, 6);
    const hasVelvetCap = options.hasVelvetCap !== undefined ? Boolean(options.hasVelvetCap) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, spireCount, hasVelvetCap, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            gold: '#D4A24C', trim: '#9B6B24', velvet: '#9E1F2E', ermine: '#FFF6E5',
            liner: '#3B1822', gem: '#FF3B6B', pearl: '#F7F1E3', decalBg: '#6E1423'
        },
        imperial_platinum: {
            gold: '#C4D0DC', trim: '#7A899B', velvet: '#244A8F', ermine: '#F4F8FC',
            liner: '#1D2942', gem: '#00E5FF', pearl: '#EEF5FB', decalBg: '#193568'
        },
        obsidian_sovereign: {
            gold: '#3A414A', trim: '#D4A24C', velvet: '#4A1F4D', ermine: '#D8CFC4',
            liner: '#1E1B24', gem: '#FF9E2C', pearl: '#E2C285', decalBg: '#2B132E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0 });

    const baseRx = Math.max(0.132, clr.innerRx || 0.145);
    const baseRz = Math.max(0.132, clr.innerRz || 0.145);
    const L = strictLayout({
        S,
        rInner: baseRx * S,
        aspectZ: baseRz / baseRx,
        wallThick: 0.022 * S,
        rOuter: (baseRx + 0.022) * S,
        bandH: 0.088 * S,
        spireH: 0.118 * S,
        capH: 0.128 * S,
        rGem: 0.019 * S,
        rHeroGem: 0.028 * S,
        rPearl: 0.012 * S,
        rOrb: 0.026 * S,
        rSeal: 0.026 * S,
        spireCount,
        hasVelvetCap
    });

    const matGold = makeMat('mat_crown_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_crown_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matErmine = makeMat('mat_crown_ermine', 'cloth_accent', {
        color: pal.ermine, roughness: 0.90, metalness: 0.01, microKind: 'cloth', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_crown_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matPearl = makeMat('mat_crown_pearl', 'stone_mineral', {
        color: pal.pearl, roughness: 0.20, metalness: 0.12, aoMode: 'warm'
    });
    const matGem = makeMat('mat_crown_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.18,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSealDecal = makeCanvasDecal('mat_crown_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.decalBg, primaryColor: pal.gold, accentColor: pal.pearl, transparentBg: false
        });
    }, { size: 256, roughness: 0.42, metalness: 0.22, clipCircle: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.gold);
        if (matByName.mat_crown_trim) matByName.mat_crown_trim.color.set(p.trim);
        if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
        if (matByName.mat_crown_ermine) matByName.mat_crown_ermine.color.set(p.ermine);
        if (matByName.mat_crown_liner) matByName.mat_crown_liner.color.set(p.liner);
        if (matByName.mat_crown_pearl) matByName.mat_crown_pearl.color.set(p.pearl);
        if (matByName.mat_crown_gem) {
            matByName.mat_crown_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_crown_gem, p.gem, 0.20);
            setNightEmissive(matByName.mat_crown_gem, p.gem, 1.35);
        }
    });

    const ringSeg = lodSeg(36, 20);
    const scaleEll = [1, 1, L.aspectZ];

    // 1. Primary Double-Walled Circlet Band
    const bandProfile = [
        [L.rInner, 0.004 * S],
        [L.rInner + 0.005 * S, 0.0],
        [L.rOuter - 0.002 * S, 0.0],
        [L.rOuter + 0.004 * S, 0.012 * S],
        [L.rOuter, 0.022 * S],
        [L.rOuter + 0.005 * S, L.bandH * 0.52],
        [L.rOuter + 0.010 * S, L.bandH - 0.012 * S],
        [L.rOuter + 0.004 * S, L.bandH],
        [L.rInner + 0.004 * S, L.bandH],
        [L.rInner, L.bandH - 0.008 * S],
        [L.rInner, 0.004 * S]
    ];
    const circletBand = markNamedPart(makeMesh('crown_circlet_band', makeLatheProfile(bandProfile, ringSeg, scaleEll, 35), matGold));
    animGroup.add(circletBand);

    // 2. Padded Inner Liner (offset inside rInner, zero coplanar overlap)
    const linerProfile = [
        [L.rInner - 0.005 * S, 0.014 * S],
        [L.rInner + 0.003 * S, 0.012 * S],
        [L.rInner + 0.003 * S, L.bandH * 0.84],
        [L.rInner - 0.005 * S, L.bandH * 0.80],
        [L.rInner - 0.007 * S, L.bandH * 0.46],
        [L.rInner - 0.005 * S, 0.014 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('crown_inner_liner', makeLatheProfile(linerProfile, ringSeg, scaleEll, 30), matLiner)));

    // 3. Lower & Upper Stepped Filigree Molding Rings
    const lowerMold = [
        [L.rOuter - 0.004 * S, 0.016 * S],
        [L.rOuter + 0.009 * S, 0.020 * S],
        [L.rOuter + 0.011 * S, 0.026 * S],
        [L.rOuter + 0.009 * S, 0.032 * S],
        [L.rOuter - 0.004 * S, 0.035 * S],
        [L.rOuter - 0.004 * S, 0.016 * S]
    ];
    const upperMold = [
        [L.rOuter + 0.002 * S, L.bandH - 0.022 * S],
        [L.rOuter + 0.014 * S, L.bandH - 0.018 * S],
        [L.rOuter + 0.016 * S, L.bandH - 0.011 * S],
        [L.rOuter + 0.013 * S, L.bandH - 0.004 * S],
        [L.rOuter + 0.002 * S, L.bandH - 0.002 * S],
        [L.rOuter + 0.002 * S, L.bandH - 0.022 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('crown_molding_bot', makeLatheProfile(lowerMold, ringSeg, scaleEll, 32), matTrim)));
    animGroup.add(markNamedPart(makeMesh('crown_molding_top', makeLatheProfile(upperMold, ringSeg, scaleEll, 32), matTrim)));

    // 4. Plush Ermine Lower Cuff & Tail Spots
    const ermineProfile = [
        [L.rInner + 0.002 * S, -0.004 * S],
        [L.rOuter + 0.006 * S, -0.005 * S],
        [L.rOuter + 0.014 * S, 0.004 * S],
        [L.rOuter + 0.013 * S, 0.016 * S],
        [L.rOuter + 0.002 * S, 0.020 * S],
        [L.rInner + 0.002 * S, 0.012 * S],
        [L.rInner + 0.002 * S, -0.004 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('crown_ermine_cuff', makeLatheProfile(ermineProfile, ringSeg, scaleEll, 40), matErmine)));

    const spotCount = 8;
    const spotGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < spotCount; i++) {
        const ang = (i / spotCount) * Math.PI * 2 + Math.PI / spotCount;
        const rSpot = L.rOuter + 0.011 * S;
        const spot = makeMesh(`crown_ermine_spot_${i}`, spotGeo, matLiner);
        spot.position.set(Math.sin(ang) * rSpot, 0.007 * S, Math.cos(ang) * rSpot * L.aspectZ);
        spot.rotation.y = ang;
        animGroup.add(spot);
    }

    // 5. Gothic Fleur-de-Lis Spires, Pearls, Scallops & Bezel Gems
    const makeSpirePts = (hScale) => {
        const wB = 0.032 * S;
        const hT = L.spireH * hScale;
        return [
            [-wB, 0],
            [-wB * 0.72, hT * 0.28],
            [-wB * 1.08, hT * 0.48],
            [-wB * 0.62, hT * 0.60],
            [-wB * 0.34, hT * 0.54],
            [-wB * 0.46, hT * 0.78],
            [0, hT],
            [wB * 0.46, hT * 0.78],
            [wB * 0.34, hT * 0.54],
            [wB * 0.62, hT * 0.60],
            [wB * 1.08, hT * 0.48],
            [wB * 0.72, hT * 0.28],
            [wB, 0]
        ];
    };
    const heroSpireGeo = makeBeveledExtrude(makeSpirePts(1.18), 0.014 * S, 0.0035 * S, { bevelSegments: 2 });
    const stdSpireGeo = makeBeveledExtrude(makeSpirePts(1.0), 0.013 * S, 0.003 * S, { bevelSegments: 2 });
    const scallopPts = [
        [-0.028 * S, 0],
        [-0.022 * S, 0.028 * S],
        [0, 0.044 * S],
        [0.022 * S, 0.028 * S],
        [0.028 * S, 0]
    ];
    const scallopGeo = makeBeveledExtrude(scallopPts, 0.011 * S, 0.0025 * S, { bevelSegments: 2 });
    const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.03, freq: 2.0 });
    const bezelGeo = makeRoundedBox(L.rGem * 2.15, L.rGem * 2.15, 0.016 * S, 0.005 * S, 2, 2.4);
    const sideGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    sideGemGeo.scale(0.88, 1.05, 0.62);

    const rRim = L.rOuter + 0.002 * S;
    for (let i = 0; i < L.spireCount; i++) {
        const ang = (i / L.spireCount) * Math.PI * 2;
        const isHero = i === 0;
        const spMesh = makeMesh(`crown_spire_${i}`, isHero ? heroSpireGeo : stdSpireGeo, matGold);
        const sx = Math.sin(ang) * rRim;
        const sz = Math.cos(ang) * rRim * L.aspectZ;
        spMesh.position.set(sx, L.bandH - 0.014 * S, sz);
        spMesh.rotation.order = 'YXZ';
        spMesh.rotation.y = ang;
        spMesh.rotation.x = 0.16;
        if (isHero) markNamedPart(spMesh);
        animGroup.add(spMesh);

        const tipH = L.spireH * (isHero ? 1.18 : 1.0);
        const tipOut = Math.sin(0.16) * tipH;
        const tipY = L.bandH - 0.014 * S + Math.cos(0.16) * tipH + L.rPearl * 0.55;
        const pearl = makeMesh(`crown_spire_pearl_${i}`, pearlGeo, matPearl);
        pearl.position.set(Math.sin(ang) * (rRim + tipOut), tipY, Math.cos(ang) * (rRim + tipOut) * L.aspectZ);
        animGroup.add(pearl);

        // Scallop between spires
        const midAng = ((i + 0.5) / L.spireCount) * Math.PI * 2;
        const scMesh = makeMesh(`crown_scallop_${i}`, scallopGeo, matTrim);
        scMesh.position.set(Math.sin(midAng) * (rRim - 0.002 * S), L.bandH - 0.010 * S, Math.cos(midAng) * (rRim - 0.002 * S) * L.aspectZ);
        scMesh.rotation.order = 'YXZ';
        scMesh.rotation.y = midAng;
        scMesh.rotation.x = 0.12;
        animGroup.add(scMesh);

        // Bezel + Gem on Circlet Band (skip front hero slot handled by core_pivot)
        if (!isHero) {
            const rBandOut = L.rOuter + 0.005 * S;
            const bezel = makeMesh(`crown_bezel_${i}`, bezelGeo, matTrim);
            bezel.position.set(Math.sin(ang) * rBandOut, L.bandH * 0.52, Math.cos(ang) * rBandOut * L.aspectZ);
            bezel.rotation.y = ang;
            animGroup.add(bezel);

            const gem = makeMesh(`crown_gem_${i}`, sideGemGeo, matGem, false);
            gem.position.set(Math.sin(ang) * (rBandOut + 0.008 * S), L.bandH * 0.52, Math.cos(ang) * (rBandOut + 0.008 * S) * L.aspectZ);
            gem.rotation.y = ang;
            animGroup.add(gem);
        }
    }

    // 6. Hero Front Cartouche & Energy Core Pivot (+Z)
    const frontZ = (L.rOuter + 0.006 * S) * L.aspectZ;
    const frontCartouche = markNamedPart(makeMesh('crown_front_cartouche', makeRoundedBox(L.rHeroGem * 2.25, L.rHeroGem * 2.45, 0.022 * S, 0.007 * S, 2, 2.5), matTrim));
    frontCartouche.position.set(0, L.bandH * 0.54, frontZ);
    animGroup.add(frontCartouche);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bandH * 0.54, frontZ + 0.011 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heroGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rHeroGem, 0));
    heroGemGeo.scale(0.84, 1.12, 0.58);
    corePivot.add(markNamedPart(makeMesh('crown_sovereign_gem', heroGemGeo, matGem, false)));

    // 7. Rear Heraldic Seal Medallion (-Z back_34 polish)
    const rearSealProfile = [
        [0, 0],
        [L.rSeal, 0],
        [L.rSeal * 1.06, 0.006 * S],
        [L.rSeal * 0.94, 0.014 * S],
        [0, 0.014 * S]
    ];
    const rearSeal = markNamedPart(makeMesh('crown_rear_seal_plate', makeLatheProfile(rearSealProfile, lodSeg(20, 12), null, 30), matTrim));
    rearSeal.position.set(0, L.bandH * 0.52, -(L.rOuter + 0.002 * S) * L.aspectZ);
    rearSeal.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearSeal);
    mountSurfaceDecal('crown_rear_heraldry_decal', rearSeal, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Royal Velvet Cap + Imperial Arches + Sovereign Orb OR Open Diadem Crest
    if (L.hasVelvetCap) {
        const domeBaseY = L.bandH * 0.42;
        const domeTopY = L.bandH + L.capH * 0.74;
        const domeProfile = [
            [0, domeBaseY],
            [L.rInner * 0.96, domeBaseY],
            [L.rInner * 1.02, L.bandH * 0.92],
            [L.rInner * 1.10, L.bandH + L.capH * 0.28],
            [L.rInner * 0.96, L.bandH + L.capH * 0.58],
            [L.rInner * 0.52, domeTopY - 0.008 * S],
            [0, domeTopY]
        ];
        animGroup.add(markNamedPart(makeMesh('crown_velvet_dome', makeLatheProfile(domeProfile, ringSeg, scaleEll, 45), matVelvet)));

        // 4 Crossed Imperial Arches with Pearl Studs
        const archPearlGeo = makeSmoothBlob(0.0075 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.02, freq: 2.0 });
        for (let a = 0; a < 4; a++) {
            const ang = (a / 4) * Math.PI * 2;
            const cA = Math.cos(ang);
            const sA = Math.sin(ang);
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const rRad = (1 - t) * (L.rOuter * 0.98) + Math.sin(t * Math.PI) * (0.042 * S);
                const yVal = L.bandH * 0.88 + Math.sin(t * Math.PI * 0.5) * (L.capH * 0.78) + Math.sin(t * Math.PI) * (0.026 * S);
                pts.push([sA * rRad, yVal, cA * rRad * L.aspectZ]);
            }
            const archMesh = makeMesh(`crown_arch_${a}`, makeTaperedTube(pts, [0.011 * S, 0.010 * S, 0.009 * S], lodSeg(16, 10), lodSeg(8, 6), { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matGold);
            if (a === 0) markNamedPart(archMesh);
            animGroup.add(archMesh);

            for (const idx of [2, 4]) {
                const p = pts[idx];
                const ap = makeMesh(`crown_arch_pearl_${a}_${idx}`, archPearlGeo, matPearl);
                ap.position.set(p[0] * 1.03, p[1] + 0.006 * S, p[2] * 1.03);
                animGroup.add(ap);
            }
        }

        // Articulated Sovereign Orb & Cross Pattee at Apex
        const crestPivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, domeTopY - 0.006 * S, 0], {
            role: 'crown_crest', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-15, 15] }
        }));
        const crestOffset = makeOffsetGroup(crestPivot, 'crest_plume_offset', {
            rot: [-openAmount * 0.26, 0, 0],
            pos: [0, openAmount * 0.022 * S, 0]
        });

        const collarProf = [
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.010 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
        ];
        crestOffset.add(markNamedPart(makeMesh('crown_orb_collar', makeLatheProfile(collarProf, lodSeg(18, 10), null, 30), matTrim)));

        const orbMesh = markNamedPart(makeMesh('crown_sovereign_orb', makeSmoothBlob(L.rOrb, { wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.015, freq: 2.0 }), matGold));
        orbMesh.position.set(0, 0.018 * S + L.rOrb, 0);
        crestOffset.add(orbMesh);

        const orbBandProf = [
            [L.rOrb * 0.94, -0.005 * S], [L.rOrb * 1.08, -0.004 * S],
            [L.rOrb * 1.08, 0.004 * S], [L.rOrb * 0.94, 0.005 * S], [L.rOrb * 0.94, -0.005 * S]
        ];
        const orbBand = makeMesh('crown_orb_band', makeLatheProfile(orbBandProf, lodSeg(18, 10), null, 30), matTrim);
        orbBand.position.set(0, 0.018 * S + L.rOrb, 0);
        crestOffset.add(orbBand);

        const cW = 0.016 * S;
        const cArm = 0.036 * S;
        const crossPts = [
            [-cW * 0.55, 0], [-cW * 0.35, cArm * 0.40],
            [-cArm * 0.72, cArm * 0.32], [-cArm * 0.72, cArm * 0.78],
            [-cW * 0.35, cArm * 0.68], [-cW * 0.62, cArm * 1.15],
            [cW * 0.62, cArm * 1.15], [cW * 0.35, cArm * 0.68],
            [cArm * 0.72, cArm * 0.78], [cArm * 0.72, cArm * 0.32],
            [cW * 0.35, cArm * 0.40], [cW * 0.55, 0]
        ];
        const crossMesh = markNamedPart(makeMesh('crown_cross_pattee', makeBeveledExtrude(crossPts, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }), matGold));
        crossMesh.position.set(0, 0.014 * S + L.rOrb * 1.92, 0);
        crestOffset.add(crossMesh);

        const crossGem = makeMesh('crown_cross_gem', makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matGem, false);
        crossGem.position.set(0, 0.014 * S + L.rOrb * 1.92 + cArm * 0.55, 0.007 * S);
        crestOffset.add(crossGem);
    } else {
        // Open Circlet / Diadem Articulated Front Crest
        const crestPivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, L.bandH + L.spireH * 0.50, (L.rOuter - 0.008 * S) * L.aspectZ], {
            role: 'crown_crest', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 15], z: [-15, 15] }
        }));
        const crestOffset = makeOffsetGroup(crestPivot, 'crest_plume_offset', {
            rot: [-openAmount * 0.30, 0, 0],
            pos: [0, openAmount * 0.016 * S, 0]
        });

        const diademPts = [
            [-0.020 * S, 0], [-0.036 * S, 0.034 * S], [-0.016 * S, 0.056 * S],
            [0, 0.078 * S], [0.016 * S, 0.056 * S], [0.036 * S, 0.034 * S], [0.020 * S, 0]
        ];
        crestOffset.add(markNamedPart(makeMesh('crown_diadem_crest', makeBeveledExtrude(diademPts, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }), matTrim)));
        const crestGem = makeMesh('crown_diadem_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGem, false);
        crestGem.position.set(0, 0.038 * S, 0.008 * S);
        crestOffset.add(crestGem);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addAutoCollider(animGroup, { name: 'col_crown_main', type: 'box', layer: 'equipment', pad: 0.008 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}