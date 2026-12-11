// Asset: wooden_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi medieval wooden buckler with 5 beveled oak planks, forged iron rim,
// selectable umbo boss (domed/spiked/runic), rear cross-battens, center grip & leather wrist lanyard.

export const meta = {
    id: 'wooden_buckler',
    name: 'Wooden Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'wooden', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        diameter: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        bossStyle: { type: 'select', group: 'structure', default: 'domed', options: ['domed', 'spiked', 'runic'] },
        hasRimBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironbound Oak Buckler', values: { woodFinish: 'oak', accentColor: '', diameter: 0.56, bossStyle: 'domed', hasRimBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Duelist Buckler', values: { woodFinish: 'birch', accentColor: '', diameter: 0.44, bossStyle: 'domed', hasRimBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Spiked Vanguard Targe', values: { woodFinish: 'walnut', accentColor: '', diameter: 0.68, bossStyle: 'spiked', hasRimBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Ward Buckler', values: { woodFinish: 'walnut', accentColor: '#00E5FF', diameter: 0.58, bossStyle: 'runic', hasRimBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brawler Spike Buckler', values: { woodFinish: 'oak', accentColor: '#FF9E2C', diameter: 0.52, bossStyle: 'spiked', hasRimBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['short_iron_sword', 'knight_kite_shield', 'leather_bracer_pair', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'birch'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const diameter = clamp(options.diameter, 0.44, 0.68, 0.56);
    const bossStyle = pick(options.bossStyle, ['domed', 'spiked', 'runic'], 'domed');
    const hasRimBands = options.hasRimBands !== undefined ? Boolean(options.hasRimBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, diameter, bossStyle, hasRimBands, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: bossStyle === 'runic' ? 'epic' : (hasRimBands ? 'rare' : 'common')
    });

    const WOOD_PALETTES = {
        oak: { woodA: '#9C6B3F', woodB: '#865831', woodCore: '#5A3A1E', leather: '#5A3A22', glow: '#FF9E2C' },
        walnut: { woodA: '#6E4726', woodB: '#59371B', woodCore: '#3D2410', leather: '#472D1A', glow: '#00E5FF' },
        birch: { woodA: '#C8A26E', woodB: '#B38B57', woodCore: '#7E5E38', leather: '#6B4628', glow: '#FFB84D' }
    };
    const pal = WOOD_PALETTES[woodFinish] || WOOD_PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = diameter * 0.5 * S;
    const plankThick = 0.034 * S;
    const boardBackZ = 0.052 * S;
    const boardFrontZ = boardBackZ + plankThick;
    const boardMidZ = boardBackZ + plankThick * 0.5;
    const bossDepth = (bossStyle === 'spiked' ? 0.072 : 0.068) * S;

    const L = strictLayout({
        S,
        rShield,
        rRimInner: rShield - 0.042 * S,
        rBoard: rShield - 0.028 * S,
        plankThick,
        plankBevel: 0.0045 * S,
        rimThickZ: plankThick + 0.016 * S,
        rimBevel: 0.006 * S,
        boardBackZ,
        boardFrontZ,
        boardMidZ,
        rBossFlange: Math.min(rShield * 0.34, 0.112 * S),
        rBossDome: Math.min(rShield * 0.24, 0.080 * S),
        bossDepth,
        bossApexZ: boardFrontZ + bossDepth,
        gripLen: 0.155 * S,
        rGrip: 0.019 * S,
        battenY: rShield * 0.42,
        battenThickZ: 0.018 * S,
        battenH: 0.034 * S,
        rRivet: 0.0095 * S
    });

    const matWoodA = makeMat('mat_buckler_wood', 'wood_natural', {
        color: pal.woodA, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodB = makeMat('mat_buckler_wood_alt', 'wood_natural', {
        color: pal.woodB, roughness: 0.75, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodCore = makeMat('mat_buckler_core', 'wood_natural', {
        color: pal.woodCore, roughness: 0.80, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_buckler_iron', 'metal_hardware', {
        color: '#464F5B', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_buckler_steel', 'metal_hardware', {
        color: '#9BA6B4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_buckler_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : (bossStyle === 'runic' ? 0.35 : 0.08),
        dayEmissive: glowHex, dayEmissiveIntensity: bossStyle === 'runic' ? 0.35 : 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = WOOD_PALETTES[applied.woodFinish] || WOOD_PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_wood) matByName.mat_buckler_wood.color.set(p.woodA);
        if (matByName.mat_buckler_wood_alt) matByName.mat_buckler_wood_alt.color.set(p.woodB);
        if (matByName.mat_buckler_core) matByName.mat_buckler_core.color.set(p.woodCore);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, applied.bossStyle === 'runic' ? 0.35 : 0.08);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.45);
        }
    });

    // 1. Primary Layer: 5 Vertical Beveled Wooden Planks + Recessed Core Backing Disc
    const plankCount = 5;
    const plankStep = (L.rBoard * 2) / plankCount;
    const plankGap = 0.0022 * S;
    let centerPlankMesh = null;

    for (let i = 0; i < plankCount; i++) {
        const xLeft = -L.rBoard + i * plankStep + (i === 0 ? 0.004 * S : plankGap);
        const xRight = -L.rBoard + (i + 1) * plankStep - (i === plankCount - 1 ? 0.004 * S : plankGap);
        const pts = [];
        const arcSteps = 6;
        for (let k = 0; k <= arcSteps; k++) {
            const x = xLeft + (xRight - xLeft) * (k / arcSteps);
            const y = Math.sqrt(Math.max(0.0001, L.rBoard * L.rBoard - x * x));
            pts.push([x, y]);
        }
        for (let k = arcSteps; k >= 0; k--) {
            const x = xLeft + (xRight - xLeft) * (k / arcSteps);
            const y = -Math.sqrt(Math.max(0.0001, L.rBoard * L.rBoard - x * x));
            pts.push([x, y]);
        }
        const thickJitter = (rand() - 0.5) * 0.002 * S;
        const pGeo = makeBeveledExtrude(pts, L.plankThick + thickJitter, L.plankBevel, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        });
        const pMesh = makeMesh(`buckler_plank_${i}`, pGeo, i % 2 === 0 ? matWoodA : matWoodB);
        pMesh.position.set(0, 0, L.boardMidZ);
        if (i === 2) {
            centerPlankMesh = markNamedPart(pMesh);
        }
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const coreHalfT = L.plankThick * 0.28;
    const coreDiscGeo = makeLatheProfile([
        [0, -coreHalfT], [L.rBoard - 0.012 * S, -coreHalfT],
        [L.rBoard - 0.012 * S, coreHalfT], [0, coreHalfT]
    ], lodSeg(24, 16));
    const coreDisc = makeMesh('buckler_plank_core', coreDiscGeo, matWoodCore);
    coreDisc.rotation.x = Math.PI * 0.5;
    coreDisc.position.set(0, 0, L.boardMidZ);
    animGroup.add(coreDisc);
    coreDiscGeo.dispose();

    // 2. Secondary Layer: Forged Iron Perimeter Rim Hoop
    const rimSegs = lodSeg(32, 20);
    const outerRimPts = [];
    const innerRimPts = [];
    for (let i = 0; i < rimSegs; i++) {
        const aOuter = (i / rimSegs) * Math.PI * 2;
        outerRimPts.push([Math.cos(aOuter) * L.rShield, Math.sin(aOuter) * L.rShield]);
        const aInner = -(i / rimSegs) * Math.PI * 2;
        innerRimPts.push([Math.cos(aInner) * L.rRimInner, Math.sin(aInner) * L.rRimInner]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRimPts, L.rimThickZ, L.rimBevel, {
        axis: 'z', holes: [innerRimPts], bevelSegments: 2
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('buckler_iron_rim', rimGeo, matIron));
    rimMesh.position.set(0, 0, L.boardMidZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 3. Central Forged Metal Umbo (Boss Flange + Dome + Structure-Driven Apex)
    const bossFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rBossFlange, -0.008 * S],
        [L.rBossFlange, 0.008 * S],
        [L.rBossFlange * 0.90, 0.014 * S],
        [L.rBossDome * 1.06, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(24, 16)), 0.12);
    const bossFlange = markNamedPart(makeMesh('buckler_boss_flange', bossFlangeGeo, matIron));
    bossFlange.rotation.x = Math.PI * 0.5;
    bossFlange.position.set(0, 0, L.boardFrontZ);
    animGroup.add(bossFlange);
    bossFlangeGeo.dispose();

    const bossDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S],
        [L.rBossDome * 1.02, 0.006 * S],
        [L.rBossDome, 0.022 * S],
        [L.rBossDome * 0.88, L.bossDepth * 0.56],
        [L.rBossDome * 0.56, L.bossDepth * 0.86],
        [L.rBossDome * 0.24, L.bossDepth * 0.98],
        [0, L.bossDepth]
    ], lodSeg(24, 16)), 0.15);
    const bossDome = markNamedPart(makeMesh('buckler_boss_dome', bossDomeGeo, matSteel));
    bossDome.rotation.x = Math.PI * 0.5;
    bossDome.position.set(0, 0, L.boardFrontZ);
    animGroup.add(bossDome);
    bossDomeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rBossRivetRing = (L.rBossFlange + L.rBossDome) * 0.52;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`boss_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * rBossRivetRing, Math.sin(ang) * rBossRivetRing, L.boardFrontZ + 0.013 * S);
        animGroup.add(riv);
    }

    let bossTipZ = L.bossApexZ + 0.012 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossApexZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: bossStyle === 'runic' ? 14 : 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (bossStyle === 'domed') {
        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.026 * S, -0.008 * S],
            [0.024 * S, 0.008 * S],
            [0.015 * S, 0.016 * S],
            [0, 0.018 * S]
        ], lodSeg(16, 12)), 0.14);
        const crown = makeMesh('boss_crown_stud', crownGeo, matBrass);
        crown.rotation.x = Math.PI * 0.5;
        corePivot.add(crown);
        crownGeo.dispose();
        bossTipZ = L.bossApexZ + 0.018 * S;
    } else if (bossStyle === 'spiked') {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [0.036 * S, -0.012 * S],
            [0.032 * S, 0.010 * S],
            [0.022 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 6), 0.16);
        const spikeCollar = makeMesh('boss_spike_collar', collarGeo, matIron);
        spikeCollar.rotation.x = Math.PI * 0.5;
        animGroup.add(spikeCollar);
        spikeCollar.position.set(0, 0, L.bossApexZ);
        collarGeo.dispose();

        const spikeLen = 0.082 * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.004 * S],
            [0.022 * S, -0.004 * S],
            [0.014 * S, spikeLen * 0.55],
            [0.004 * S, spikeLen],
            [0, spikeLen + 0.004 * S]
        ], 6)), 0.18);
        const spikeMesh = markNamedPart(makeMesh('boss_parry_spike', spikeGeo, matSteel));
        spikeMesh.rotation.x = Math.PI * 0.5;
        corePivot.add(spikeMesh);
        spikeGeo.dispose();
        bossTipZ = L.bossApexZ + spikeLen + 0.004 * S;
    } else {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [0.038 * S, -0.010 * S],
            [0.034 * S, 0.012 * S],
            [0.024 * S, 0.016 * S],
            [0, 0.012 * S]
        ], 8), 0.15);
        const bezel = makeMesh('boss_rune_bezel', bezelGeo, matBrass);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, 0, L.bossApexZ);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const prongGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.032 * S, 0.003 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const prong = makeMesh(`boss_rune_prong_${i}`, prongGeo, matIron);
            prong.position.set(Math.cos(ang) * 0.028 * S, Math.sin(ang) * 0.028 * S, L.bossApexZ + 0.010 * S);
            prong.rotation.z = ang;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.16);
        const gemMesh = markNamedPart(makeMesh('boss_rune_crystal', gemGeo, matGem, false));
        gemMesh.position.set(0, 0, 0.018 * S);
        corePivot.add(gemMesh);
        gemGeo.dispose();
        bossTipZ = L.bossApexZ + 0.044 * S;
    }

    // 4. Optional Heavy Forged Radial Straps & Rim Clamps (Structure Knob)
    if (hasRimBands) {
        const strapStartR = L.rBossFlange * 0.88;
        const strapEndR = L.rRimInner + 0.012 * S;
        const strapLen = Math.max(0.04 * S, strapEndR - strapStartR);
        const strapMidR = (strapStartR + strapEndR) * 0.5;
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.030 * S, 0.010 * S, 0.003 * S, 2, 2.4), 0.12);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, L.rimThickZ + 0.014 * S, 0.006 * S, 2, 2.4), 0.14);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);

            const strap = makeMesh(`buckler_radial_strap_${i}`, strapGeo, matIron);
            strap.position.set(ca * strapMidR, sa * strapMidR, L.boardFrontZ + 0.003 * S);
            strap.rotation.z = ang;
            animGroup.add(strap);

            const clampMesh = makeMesh(`buckler_rim_clamp_${i}`, clampGeo, matSteel);
            clampMesh.position.set(ca * (L.rShield - 0.018 * S), sa * (L.rShield - 0.018 * S), L.boardMidZ);
            clampMesh.rotation.z = ang;
            animGroup.add(clampMesh);

            for (const frac of [0.32, 0.72]) {
                const rr = strapStartR + strapLen * frac;
                const sRiv = makeMesh(`strap_rivet_${i}_${frac > 0.5 ? 'out' : 'in'}`, rivetGeo, matBrass);
                sRiv.position.set(ca * rr, sa * rr, L.boardFrontZ + 0.008 * S);
                animGroup.add(sRiv);
            }
        }
        strapGeo.dispose();
        clampGeo.dispose();
    }

    // 5. Asymmetric Brass Repair Patch & Unobstructed Heraldic Emblem Decal
    const patchAng = Math.PI * 0.08;
    const rPatch = (L.rBossFlange + L.rRimInner) * 0.54;
    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.009 * S, 0.003 * S, 2, 2.4), 0.12);
    const patchMesh = markNamedPart(makeMesh('buckler_brass_patch', patchGeo, matBrass));
    patchMesh.position.set(Math.cos(patchAng) * rPatch, Math.sin(patchAng) * rPatch, L.boardFrontZ + 0.003 * S);
    patchMesh.rotation.z = patchAng - 0.14;
    animGroup.add(patchMesh);
    patchGeo.dispose();

    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`patch_rivet_${sx > 0 ? 'a' : 'b'}`, rivetGeo, matIron);
        pRiv.position.set(
            patchMesh.position.x + Math.cos(patchMesh.rotation.z) * sx * 0.014 * S,
            patchMesh.position.y + Math.sin(patchMesh.rotation.z) * sx * 0.014 * S,
            L.boardFrontZ + 0.007 * S
        );
        animGroup.add(pRiv);
    }

    const crestDiam = Math.min(0.115 * S, (L.rRimInner - L.rBossFlange) * 0.76);
    const crestCenterY = (L.rBossFlange + L.rRimInner) * 0.52;
    const crestMat = makeCanvasDecal('mat_buckler_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#3B2818';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut - 8, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rr = k % 2 === 0 ? rOut * 0.72 : rOut * 0.30;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.14 });

    if (centerPlankMesh) {
        mountSurfaceDecal('buckler_heraldic_crest', centerPlankMesh, crestMat, [crestDiam, crestDiam], {
            face: '+z', shape: 'circle', offsetUV: [0, crestCenterY], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Detailed Rear (-Z) Framing: Cross-Battens, Leather Knuckle Pad, Center Grip Handle & Wrist Strap
    const battenLen = Math.sqrt(Math.max(0.01, L.rRimInner * L.rRimInner - L.battenY * L.battenY)) * 1.92;
    const battenGeo = makeRoundedBox(battenLen, L.battenH, L.battenThickZ, 0.005 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        const batten = markNamedPart(makeMesh(`buckler_rear_batten_${sy > 0 ? 'top' : 'bot'}`, battenGeo, matWoodB));
        batten.position.set(0, sy * L.battenY, L.boardBackZ - L.battenThickZ * 0.42);
        animGroup.add(batten);

        for (const frac of [-0.38, -0.14, 0.14, 0.38]) {
            const bRiv = makeMesh(`batten_rivet_${sy > 0 ? 't' : 'b'}_${frac > 0 ? 'p' : 'n'}_${Math.abs(Math.round(frac * 100))}`, rivetGeo, matIron);
            bRiv.position.set(battenLen * frac, sy * L.battenY, L.boardBackZ - L.battenThickZ * 0.88);
            animGroup.add(bRiv);
        }
    }
    battenGeo.dispose();

    const padGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.014 * S, 0.008 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('buckler_knuckle_pad', padGeo, matLeather));
    padMesh.position.set(0, 0, L.boardBackZ - 0.005 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Sculpted Center Grip Bar strictly centered at [0, 0, 0]
    const halfGrip = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -halfGrip],
        [L.rGrip * 1.05, -halfGrip],
        [L.rGrip * 0.92, -halfGrip * 0.65],
        [L.rGrip * 1.12, 0],
        [L.rGrip * 0.92, halfGrip * 0.65],
        [L.rGrip * 1.05, halfGrip],
        [0, halfGrip]
    ], lodSeg(16, 12));
    const gripCore = markNamedPart(makeMesh('buckler_grip_handle', gripCoreGeo, matWoodCore));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.08 * Math.cos((y / halfGrip) * Math.PI * 0.5)),
        -halfGrip * 0.78, halfGrip * 0.78,
        { turns: 5.5, samples: 44, thickness: 0.004 * S, width: 0.016 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('buckler_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [L.rGrip * 1.24, -0.010 * S],
        [L.rGrip * 1.28, 0],
        [L.rGrip * 1.24, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(14, 10)), 0.14);

    for (const sy of [-1, 1]) {
        const ferrule = makeMesh(`grip_ferrule_${sy > 0 ? 'top' : 'bot'}`, ferruleGeo, matIron);
        ferrule.position.set(0, sy * (halfGrip + 0.006 * S), 0);
        animGroup.add(ferrule);

        const bracketPts = [
            [0, sy * (halfGrip + 0.006 * S), -0.004 * S],
            [0, sy * (halfGrip + 0.024 * S), L.boardBackZ * 0.45],
            [0, sy * L.battenY, L.boardBackZ - L.battenThickZ * 0.55],
            [0, sy * (L.battenY + 0.014 * S), L.boardBackZ + 0.004 * S]
        ];
        const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube(bracketPts, [0.014 * S, 0.015 * S, 0.017 * S, 0.016 * S], 14, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron)));
        bracketGeo.dispose();

        const bktRiv = makeMesh(`grip_bracket_rivet_${sy > 0 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        bktRiv.position.set(0, sy * L.battenY, L.boardBackZ - L.battenThickZ * 0.94);
        animGroup.add(bktRiv);
    }
    ferruleGeo.dispose();

    // Asymmetric Rear Leather Forearm Tether Loop + Brass Buckle
    const tetherPts = [
        [0.075 * S, L.battenY, L.boardBackZ - 0.006 * S],
        [0.095 * S, L.battenY * 0.42, L.boardBackZ - 0.036 * S],
        [0.095 * S, -L.battenY * 0.42, L.boardBackZ - 0.036 * S],
        [0.075 * S, -L.battenY, L.boardBackZ - 0.006 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.014 * S, 16, 8, {
        profile: 'strap', aspect: 0.30, normalHint: [0, 0, -1]
    });
    animGroup.add(markNamedPart(makeMesh('buckler_wrist_strap', tetherGeo, matLeather)));
    tetherGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.010 * S, 0.003 * S, 2, 2.4), 0.14);
    const buckleMesh = makeMesh('buckler_strap_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0.095 * S, 0.006 * S, L.boardBackZ - 0.038 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // Short Skinned Leather Lanyard from Bottom Grip Ferrule
    const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('grip_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(0, -halfGrip - 0.020 * S, -0.004 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -halfGrip - 0.028 * S, -0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('buckler_leather_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.055 * S, -0.010 * S],
        [0.012 * S, -0.115 * S, -0.016 * S]
    ], [0.009 * S, 0.011 * S, 0.006 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.32
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    rivetGeo.dispose();

    // 7. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, bossTipZ], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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