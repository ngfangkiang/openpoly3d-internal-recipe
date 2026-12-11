// Asset: infinity_crown_relic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sovereign Infinity Crown Relic on Octagonal Velvet Plinth with Levitating Core & Orbiting Celestial Halos

export const meta = {
    id: 'infinity_crown_relic',
    name: 'Infinity Crown Relic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'legendary_relic', 'powerup_buff'],
    sceneTags: ['crown', 'relic', 'infinity', 'royal', 'treasure', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.04 },
        spireCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 8, step: 2 },
        hasOrbitHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Infinity Crown', values: { rarity: 'legendary', accentColor: '', crownHeight: 0.48, spireCount: 8, hasOrbitHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Coronet', values: { rarity: 'rare', accentColor: '', crownHeight: 0.36, spireCount: 6, hasOrbitHalo: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Astral Diadem', values: { rarity: 'legendary', accentColor: '', crownHeight: 0.60, spireCount: 8, hasOrbitHalo: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Astral Night Relic', values: { rarity: 'epic', accentColor: '#00E5FF', crownHeight: 0.52, spireCount: 8, hasOrbitHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Circlet', values: { rarity: 'epic', accentColor: '#FF3B6B', crownHeight: 0.44, spireCount: 6, hasOrbitHalo: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownHeight = clamp(options.crownHeight, 0.36, 0.60, 0.48);
    const spireCount = clampInt(options.spireCount, 6, 8, 8) >= 7 ? 8 : 6;
    const hasOrbitHalo = options.hasOrbitHalo !== undefined ? Boolean(options.hasOrbitHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crownHeight, spireCount, hasOrbitHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#B8C4D0', trim: '#465163', velvet: '#274C8F', stone: '#4A5260', gem: '#00E5FF', halo: '#C9D6E3' },
        epic: { gold: '#D4A24C', trim: '#5B3E68', velvet: '#5A246E', stone: '#3E3A4D', gem: '#B56BFF', halo: '#E3B963' },
        legendary: { gold: '#E2B24C', trim: '#6B4828', velvet: '#8E1F34', stone: '#3B3F4A', gem: '#FF9E2C', halo: '#F0C96A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const hScale = crownHeight / 0.48;
    const L = strictLayout({
        S,
        hScale,
        plinthH: 0.068 * S,
        rPlinth: 0.148 * S,
        cushionH: 0.056 * S,
        rCushion: 0.128 * S,
        crownBaseY: 0.102 * S,
        bandH: 0.082 * S * (0.85 + 0.15 * hScale),
        rBand: 0.114 * S,
        spireH: 0.108 * S * hScale,
        archPeakY: 0.102 * S + (0.082 + 0.142 * hScale) * S,
        coreY: 0.102 * S + (0.082 + 0.228 * hScale) * S,
        rCore: 0.036 * S,
        maxBodyOuterR: 0.148 * S,
        rHalo1Inner: 0.184 * S,
        rHalo1Outer: 0.200 * S,
        rHalo2Inner: 0.224 * S,
        rHalo2Outer: 0.236 * S,
        ringCenterY: 0.102 * S + (0.082 + 0.105 * hScale) * S,
        pickupY: 0.102 * S + (0.082 + 0.10 * hScale) * S,
        hasSecondHalo: hasOrbitHalo && (spireCount >= 8 || crownHeight >= 0.52)
    });

    const matGold = makeMat('mat_crown_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crown_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStone = makeMat('mat_crown_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool'
    });
    const matGem = makeMat('mat_infinity_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_halo_ring', 'metal_hardware', {
        color: pal.halo, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y', aoMode: 'warm'
    });

    const matSigil = makeCanvasDecal('mat_relic_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2335';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C266';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF2C2';
        ctx.lineWidth = w * 0.052;
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
            const t = (i / 64) * Math.PI * 2;
            const denom = 1 + Math.sin(t) * Math.sin(t);
            const px = cx + (w * 0.27 * Math.cos(t)) / denom;
            const py = cy + (h * 0.22 * Math.sin(t) * Math.cos(t)) / denom;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: '#3A2E1A', dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.gold);
        if (matByName.mat_crown_trim) matByName.mat_crown_trim.color.set(p.trim);
        if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
        if (matByName.mat_crown_plinth) matByName.mat_crown_plinth.color.set(p.stone);
        if (matByName.mat_halo_ring) matByName.mat_halo_ring.color.set(p.halo);
        if (matByName.mat_infinity_gem) {
            matByName.mat_infinity_gem.color.set(g);
            setDayEmissive(matByName.mat_infinity_gem, g, 0.35);
            setNightEmissive(matByName.mat_infinity_gem, g, 1.45);
        }
        if (matByName.mat_relic_sigil) {
            setNightEmissive(matByName.mat_relic_sigil, g, 0.65);
        }
    });

    // 1. Primary Base: Stepped Octagonal Stone Plinth & Velvet Relic Cushion
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.92, L.plinthH * 0.48],
        [L.rPlinth * 0.90, L.plinthH * 0.88],
        [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('crown_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.86, L.plinthH * 0.72],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.99, L.plinthH * 0.84],
        [L.rPlinth * 0.95, L.plinthH * 0.96],
        [L.rPlinth * 0.84, L.plinthH * 0.96],
        [L.rPlinth * 0.86, L.plinthH * 0.72]
    ], 8));
    const plinthTrim = makeMesh('crown_plinth_trim', plinthTrimGeo, matGold);
    plinthTrim.rotation.y = Math.PI / 8;
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rCushion * 0.92, L.plinthH - 0.008 * S],
        [L.rCushion, L.plinthH + L.cushionH * 0.38],
        [L.rCushion * 0.90, L.plinthH + L.cushionH * 0.82],
        [L.rCushion * 0.52, L.plinthH + L.cushionH],
        [0, L.plinthH + L.cushionH * 1.04]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('crown_velvet_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    // Front octagonal plinth medallion + circular infinity sigil decal
    const medRadius = 0.028 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [medRadius, -0.008 * S],
        [medRadius * 1.06, 0.006 * S],
        [medRadius * 0.94, 0.012 * S],
        [0, 0.012 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('crown_front_medallion', medGeo, matGold));
    medMesh.position.set(0, L.plinthH * 0.56, L.rPlinth * Math.cos(Math.PI / 8) - 0.002 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('crown_sigil_decal', medMesh, matSigil, [medRadius * 1.62, medRadius * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Crown Circlet, Recessed Filigree Band & Domed Royal Velvet Cap
    const y0 = L.crownBaseY;
    const y1 = y0 + L.bandH;
    const rIn = L.rBand * 0.84;
    const rOutBot = L.rBand;
    const rOutTop = L.rBand * 1.12;

    const circletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rIn, y0],
        [rOutBot * 1.04, y0],
        [rOutBot * 1.07, y0 + L.bandH * 0.16],
        [rOutBot * 0.99, y0 + L.bandH * 0.24],
        [rOutTop * 0.97, y0 + L.bandH * 0.78],
        [rOutTop * 1.06, y0 + L.bandH * 0.88],
        [rOutTop * 1.02, y1],
        [rIn * 1.04, y1],
        [rIn, y0]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('crown_circlet_base', circletGeo, matGold)));
    circletGeo.dispose();

    const filigreeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rOutBot * 0.96, y0 + L.bandH * 0.28],
        [rOutBot * 1.03, y0 + L.bandH * 0.30],
        [rOutTop * 1.02, y0 + L.bandH * 0.72],
        [rOutTop * 0.95, y0 + L.bandH * 0.74],
        [rOutBot * 0.96, y0 + L.bandH * 0.28]
    ], 24));
    animGroup.add(makeMesh('crown_circlet_filigree', filigreeGeo, matTrim));
    filigreeGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, y0 + L.bandH * 0.18],
        [rIn * 1.03, y0 + L.bandH * 0.18],
        [rIn * 1.08, y1 * 0.98],
        [rIn * 0.96, y1 + 0.056 * S * hScale],
        [rIn * 0.62, y1 + 0.098 * S * hScale],
        [0, y1 + 0.112 * S * hScale]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('crown_velvet_cap', capGeo, matVelvet)));
    capGeo.dispose();

    // 3. Sculpted Crown Spires (Fleur-de-Lis Tines), Front Infinity Crest & Rim Jewels
    const spirePoints = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.017 * S, L.spireH * 0.42],
        [0.028 * S, L.spireH * 0.62],
        [0.013 * S, L.spireH * 0.78],
        [0, L.spireH],
        [-0.013 * S, L.spireH * 0.78],
        [-0.028 * S, L.spireH * 0.62],
        [-0.017 * S, L.spireH * 0.42]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePoints, 0.014 * S, 0.003 * S, {
        bevelSegments: 2, smoothBevel: true
    }));

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [0.017 * S, -0.006 * S],
        [0.019 * S, 0.006 * S],
        [0.014 * S, 0.010 * S],
        [0, 0.006 * S]
    ], 10));
    bezelGeo.rotateX(Math.PI * 0.5);

    const rimGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const tipPearlGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

    for (let i = 0; i < spireCount; i++) {
        // i = 0 faces directly +Z (front hero spire)
        const ang = (i / spireCount) * Math.PI * 2;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const isFront = i === 0;
        const isBack = i === Math.floor(spireCount * 0.5);
        const spireScaleY = isFront ? 1.24 : (isBack ? 1.08 : 1.0);
        const spireScaleX = isFront ? 1.18 : 1.0;

        const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, matGold);
        spire.position.set(sx * rOutTop * 0.96, y1 - 0.012 * S, cz * rOutTop * 0.96);
        spire.rotation.y = ang;
        spire.rotation.x = 0.14;
        spire.scale.set(spireScaleX, spireScaleY, 1.0);
        animGroup.add(spire);

        const tipR = rOutTop * 0.96 + Math.sin(0.14) * L.spireH * spireScaleY;
        const tipY = y1 - 0.012 * S + Math.cos(0.14) * L.spireH * spireScaleY;
        const pearl = makeMesh(`crown_spire_pearl_${i + 1}`, tipPearlGeo, isFront ? matGem : matGold);
        pearl.position.set(sx * tipR, tipY, cz * tipR);
        animGroup.add(pearl);

        // Circlet jewel in brass bezel at each spire azimuth
        const bandMidY = y0 + L.bandH * 0.52;
        const bandMidR = (rOutBot + rOutTop) * 0.51;
        const bezel = makeMesh(`crown_bezel_${i + 1}`, bezelGeo, matGold);
        bezel.position.set(sx * bandMidR, bandMidY, cz * bandMidR);
        bezel.rotation.y = ang;
        animGroup.add(bezel);

        const gem = makeMesh(`crown_rim_gem_${i + 1}`, rimGemGeo, (i % 2 === 0 || isFront) ? matGem : matTrim);
        gem.position.set(sx * (bandMidR + 0.008 * S), bandMidY, cz * (bandMidR + 0.008 * S));
        gem.rotation.y = ang;
        gem.scale.set(0.85, 1.25, 0.70);
        animGroup.add(gem);

        // Intermediate brass stud between spires
        const midAng = ang + Math.PI / spireCount;
        const stud = makeMesh(`crown_band_stud_${i + 1}`, rivetGeo, matGold);
        stud.position.set(Math.sin(midAng) * (bandMidR + 0.005 * S), bandMidY, Math.cos(midAng) * (bandMidR + 0.005 * S));
        animGroup.add(stud);
    }
    spireGeo.dispose();
    bezelGeo.dispose();
    rimGemGeo.dispose();
    tipPearlGeo.dispose();
    rivetGeo.dispose();

    // Front Hero Infinity Lemniscate Finial Crest (+Z)
    const lemPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = (k / 24) * Math.PI * 2;
        const d = 1 + Math.sin(t) * Math.sin(t);
        const lx = (0.036 * S * Math.cos(t)) / d;
        const ly = (0.022 * S * Math.sin(t) * Math.cos(t)) / d;
        lemPts.push([lx, y1 + L.spireH * 0.66 + ly, rOutTop * 1.08 + 0.008 * S]);
    }
    const lemGeo = makeTaperedTube(lemPts, 0.0055 * S, 24, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('crown_front_infinity_crest', lemGeo, matGold)));
    lemGeo.dispose();

    // Back-3/4 Sculpted Royal Clasp Finial (-Z) for 360-degree visual polish
    const backClaspGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const backClasp = makeMesh('crown_back_clasp', backClaspGeo, matTrim);
    backClasp.position.set(0, y0 + L.bandH * 0.52, -(rOutBot + 0.008 * S));
    animGroup.add(backClasp);
    backClaspGeo.dispose();

    // 4. Four Crossing Imperial Arches & Sovereign Apex Pedestal
    const archBeadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let aIdx = 0; aIdx < 4; aIdx++) {
        const ang = (aIdx * 0.5 + 0.25) * Math.PI;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const archPts = [];
        for (let s = 0; s <= 8; s++) {
            const u = s / 8;
            const r = rOutTop * 0.94 * Math.cos(u * Math.PI * 0.5);
            const y = (y1 - 0.010 * S) + (L.archPeakY - (y1 - 0.010 * S)) * Math.sin(u * Math.PI * 0.5) + 0.018 * S * Math.sin(u * Math.PI);
            archPts.push([sx * r, y, cz * r]);
        }
        const archGeo = makeTaperedTube(archPts, 0.010 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`crown_imperial_arch_${aIdx + 1}`, archGeo, matGold));
        archGeo.dispose();

        for (let b = 2; b <= 6; b += 2) {
            const pt = archPts[b];
            const bead = makeMesh(`crown_arch_pearl_${aIdx + 1}_${b}`, archBeadGeo, matGold);
            bead.position.set(pt[0], pt[1] + 0.007 * S, pt[2]);
            animGroup.add(bead);
        }
    }
    archBeadGeo.dispose();

    const apexBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.archPeakY - 0.014 * S],
        [0.032 * S, L.archPeakY - 0.014 * S],
        [0.036 * S, L.archPeakY + 0.004 * S],
        [0.024 * S, L.archPeakY + 0.020 * S],
        [0, L.archPeakY + 0.024 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('crown_apex_pedestal', apexBossGeo, matGold)));
    apexBossGeo.dispose();

    // 5. Levitating Infinity Core (`core_pivot`, role: 'energy_core')
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreCrystalGeo.scale(0.86, 1.48, 0.86);
    const coreCrystal = markNamedPart(makeMesh('crown_infinity_crystal', coreCrystalGeo, matGem, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (const [ci, rotY] of [[1, 0], [2, Math.PI]]) {
        const cradlePts = [];
        for (let k = 0; k <= 10; k++) {
            const t = (k / 10) * Math.PI - Math.PI * 0.5;
            cradlePts.push([
                Math.cos(t) * L.rCore * 1.38,
                Math.sin(t) * L.rCore * 1.56,
                Math.sin(t * 2) * L.rCore * 0.35
            ]);
        }
        const cradleGeo = makeTaperedTube(cradlePts, [0.003 * S, 0.006 * S, 0.003 * S], 12, 6, { profile: 'strap' });
        const cradleMesh = makeMesh(`crown_core_cradle_${ci}`, cradleGeo, matGold, false);
        cradleMesh.rotation.y = rotY;
        cradleMesh.userData.allowFloat = true;
        corePivot.add(cradleMesh);
        cradleGeo.dispose();
    }

    // 6. Orbiting Celestial Infinity Rings (`ring_1_pivot` / `ring_2_pivot`, strictly clear of body)
    if (hasOrbitHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.28, 0, 0.16] });

        const halo1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHalo1Inner, -0.006 * S],
            [L.rHalo1Outer, -0.004 * S],
            [L.rHalo1Outer, 0.004 * S],
            [L.rHalo1Inner, 0.006 * S],
            [L.rHalo1Inner, -0.006 * S]
        ], 32));
        const halo1Mesh = markNamedPart(makeMesh('crown_orbit_halo_1', halo1Geo, matHalo, false));
        halo1Mesh.userData.allowFloat = true;
        ring1Offset.add(halo1Mesh);
        halo1Geo.dispose();

        const orbGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        const rMid1 = (L.rHalo1Inner + L.rHalo1Outer) * 0.5;
        for (let g = 0; g < 4; g++) {
            const ga = (g * Math.PI) * 0.5;
            const orb = makeMesh(`crown_halo_gem_${g + 1}`, orbGemGeo, matGem, false);
            orb.position.set(Math.cos(ga) * rMid1, 0, Math.sin(ga) * rMid1);
            orb.scale.set(0.9, 1.3, 0.9);
            orb.userData.allowFloat = true;
            ring1Offset.add(orb);
        }
        orbGemGeo.dispose();

        if (L.hasSecondHalo) {
            const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.ringCenterY, 0], {
                role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: -10, spinAxis: 'y' }
            });
            const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.22, 0.4, -0.18] });

            const halo2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rHalo2Inner, -0.004 * S],
                [L.rHalo2Outer, -0.003 * S],
                [L.rHalo2Outer, 0.003 * S],
                [L.rHalo2Inner, 0.004 * S],
                [L.rHalo2Inner, -0.004 * S]
            ], 36));
            const halo2Mesh = markNamedPart(makeMesh('crown_orbit_halo_2', halo2Geo, matGold, false));
            halo2Mesh.userData.allowFloat = true;
            ring2Offset.add(halo2Mesh);
            halo2Geo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.pickupY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(plinthMesh, { name: 'col_relic_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_relic_crown', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}