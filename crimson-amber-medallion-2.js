// Asset: crimson_amber_medallion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Collectible Relic Medallion | Rig: handheld_showcase (core_pivot + ring_1_pivot)
// Silhouettes: Velvet Walnut Plinth -> Sculpted Brass Bezel & Filigree -> Faceted Crimson Amber Cabochon

export const meta = {
    id: 'crimson_amber_medallion',
    name: 'Crimson Amber Medallion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_relic'],
    sceneTags: ['medallion', 'amulet', 'amber', 'crimson', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Amber Relic',
            values: { rarity: 'legendary', accentColor: '', gemDepth: 1.0, hasFiligreeCrown: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Amber Token',
            values: { rarity: 'rare', accentColor: '', gemDepth: 0.75, hasFiligreeCrown: false, hasHaloRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Sun Medallion',
            values: { rarity: 'legendary', accentColor: '', gemDepth: 1.35, hasFiligreeCrown: true, hasHaloRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Ember Glow Night',
            values: { rarity: 'epic', accentColor: '#FF6A00', gemDepth: 1.15, hasFiligreeCrown: true, hasHaloRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unbound Filigree Seal',
            values: { rarity: 'epic', accentColor: '#FF3B6B', gemDepth: 0.90, hasFiligreeCrown: true, hasHaloRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_rune_chalice', 'gilded_relic_coffer', 'sunfire_signet_ring', 'astral_compass_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemDepth = clamp(options.gemDepth, 0.75, 1.35, 1.0);
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemDepth, hasFiligreeCrown, hasHaloRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#E86A24', glass: '#FFB35C', brass: '#B8C4D0', bronze: '#5A6472', velvet: '#2E3D59', wood: '#6E4726' },
        epic: { core: '#D92B4B', glass: '#FF7A66', brass: '#D4A24C', bronze: '#6A4E32', velvet: '#4A2238', wood: '#5C3A21' },
        legendary: { core: '#E02438', glass: '#FF8C3B', brass: '#E2B24E', bronze: '#6B4628', velvet: '#5E1E28', wood: '#5A341C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const glassHex = resolveHex(accentColor, pal.glass);

    const L = strictLayout({
        S,
        gemDepth,
        plinthH: 0.044 * S,
        rPlinthBot: 0.136 * S,
        rPlinthTop: 0.118 * S,
        padH: 0.022 * S,
        padTopY: 0.062 * S,
        rOuter: 0.140 * S,
        rInner: 0.098 * S,
        rGem: 0.094 * S,
        rBoss: 0.068 * S,
        halfT: (0.024 + 0.008 * gemDepth) * S,
        domeH: (0.042 + 0.024 * gemDepth) * S,
        medCenterY: 0.228 * S,
        rBail: 0.028 * S,
        rHalo: 0.214 * S
    });

    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBronze = makeMat('mat_medallion_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_medallion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHalo = makeMat('mat_halo_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_amber_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.42 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.42, nightUseAccent: true
    });
    const matAmberGlass = makeMat('mat_amber_cabochon', 'glass_clear', {
        color: glassHex, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });

    const matBackSeal = makeCanvasDecal('mat_back_seal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#4B321C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#E2B24E';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = w * 0.016;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#E2B24E';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx2d.save();
            ctx2d.translate(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
            ctx2d.rotate(a + Math.PI * 0.25);
            ctx2d.fillRect(-w * 0.022, -w * 0.022, w * 0.044, w * 0.044);
            ctx2d.restore();
        }

        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rPt = i % 2 === 0 ? rad * 0.48 : rad * 0.20;
            const px = cx + Math.cos(a) * rPt;
            const py = cy + Math.sin(a) * rPt;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.fillStyle = '#E02438';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.glass);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_medallion_bronze) matByName.mat_medallion_bronze.color.set(p.bronze);
        if (matByName.mat_medallion_brass) matByName.mat_medallion_brass.color.set(p.brass);
        if (matByName.mat_halo_ring) matByName.mat_halo_ring.color.set(p.brass);
        if (matByName.mat_amber_cabochon) matByName.mat_amber_cabochon.color.set(gHex);
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(cHex);
            setDayEmissive(matByName.mat_amber_core, cHex, 0.38);
            setNightEmissive(matByName.mat_amber_core, cHex, 1.42);
        }
    });

    // 1. Stepped Walnut & Velvet Display Plinth (y = 0 grounded)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, L.plinthH * 0.36],
        [L.rPlinthTop * 1.06, L.plinthH * 0.56], [L.rPlinthTop, L.plinthH], [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_wood_base', plinthGeo, matWood)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.96, L.plinthH * 0.18], [L.rPlinthBot * 1.03, L.plinthH * 0.22],
        [L.rPlinthBot * 1.03, L.plinthH * 0.44], [L.rPlinthTop * 0.96, L.plinthH * 0.48]
    ], 16));
    animGroup.add(makeMesh('plinth_brass_trim', plinthTrimGeo, matBrass));
    plinthTrimGeo.dispose();

    const padGeo = makeRoundedBox(0.186 * S, L.padH, 0.118 * S, 0.008 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('plinth_velvet_pad', padGeo, matVelvet));
    padMesh.position.set(0, L.plinthH + L.padH * 0.36, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.046 * S, 0.006 * S, 2, 2.3));
    const saddleMesh = makeMesh('plinth_cradle_saddle', saddleGeo, matBronze);
    saddleMesh.position.set(0, L.padTopY + 0.016 * S, 0);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const prongPts = [
            [sgn * 0.024 * S, L.plinthH * 0.82, 0],
            [sgn * 0.062 * S, L.padTopY + 0.014 * S, 0],
            [sgn * 0.094 * S, L.medCenterY - L.rOuter * 0.68, 0],
            [sgn * 0.106 * S, L.medCenterY - L.rOuter * 0.44, 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.007 * S], 10, 6, { profile: 'strap' });
        animGroup.add(markNamedPart(makeMesh(`cradle_prong_${sideTag}`, prongGeo, matBrass)));
        prongGeo.dispose();
    }

    // 2. Sculpted Multi-Tiered Medallion Bezel & Rear Seal Plate
    const bezelOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, -L.halfT], [L.rOuter * 0.94, -L.halfT],
        [L.rOuter, -L.halfT * 0.56], [L.rOuter, L.halfT * 0.56],
        [L.rOuter * 0.94, L.halfT], [L.rInner * 1.06, L.halfT * 1.08],
        [L.rInner, L.halfT * 0.72], [L.rInner, -L.halfT]
    ], 24));
    const bezelOuter = markNamedPart(makeMesh('medallion_bezel_outer', bezelOuterGeo, matBrass));
    bezelOuter.rotation.x = Math.PI * 0.5;
    bezelOuter.position.set(0, L.medCenterY, 0);
    animGroup.add(bezelOuter);
    bezelOuterGeo.dispose();

    const bezelInnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.94, -L.halfT * 0.35], [L.rInner * 1.02, -L.halfT * 0.35],
        [L.rInner * 1.02, L.halfT * 0.88], [L.rGem * 0.94, L.halfT * 0.88],
        [L.rGem * 0.94, -L.halfT * 0.35]
    ], 20));
    const bezelInner = makeMesh('medallion_bezel_inner', bezelInnerGeo, matBronze);
    bezelInner.rotation.x = Math.PI * 0.5;
    bezelInner.position.set(0, L.medCenterY, 0);
    animGroup.add(bezelInner);
    bezelInnerGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT - 0.008 * S], [L.rInner * 1.04, -L.halfT - 0.008 * S],
        [L.rInner * 1.12, -L.halfT * 0.35], [0, -L.halfT * 0.15]
    ], 20));
    const backPlate = markNamedPart(makeMesh('medallion_back_plate', backPlateGeo, matBronze));
    backPlate.rotation.x = Math.PI * 0.5;
    backPlate.position.set(0, L.medCenterY, 0);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT - 0.018 * S], [L.rBoss, -L.halfT - 0.018 * S],
        [L.rBoss * 1.12, -L.halfT - 0.004 * S], [0, -L.halfT - 0.004 * S]
    ], 20));
    const backBoss = markNamedPart(makeMesh('medallion_back_boss', backBossGeo, matBrass));
    backBoss.rotation.x = Math.PI * 0.5;
    backBoss.position.set(0, L.medCenterY, 0);
    animGroup.add(backBoss);
    backBossGeo.dispose();

    mountSurfaceDecal('medallion_back_seal_decal', backBoss, matBackSeal, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Faceted Glowing Crimson Amber Core (core_pivot) + Glossy Cabochon Lens
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.medCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 12, spinAxis: 'z' }
    });

    const coreRaw = new THREE.OctahedronGeometry(L.rGem * 0.56, 1);
    coreRaw.scale(0.92, 1.06, 0.52 * gemDepth);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw, true));
    const coreMesh = markNamedPart(makeMesh('amber_core_crystal', coreGeo, matCore, false));
    coreMesh.position.set(0, 0, L.halfT * 0.34);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (const [idx, ix, iy, iz, isc, rz] of [
        [1, 0.026, 0.024, 0.010, 0.24, 0.45],
        [2, -0.024, -0.020, 0.008, 0.20, -0.62]
    ]) {
        const shardRaw = new THREE.OctahedronGeometry(L.rGem * isc, 0);
        const shardGeo = makeFaceted(shardRaw, true);
        const shard = makeMesh(`amber_core_inclusion_${idx}`, shardGeo, matCore, false);
        shard.position.set(ix * S, iy * S, L.halfT * 0.42 + iz * S);
        shard.rotation.z = rz;
        corePivot.add(shard);
        shardGeo.dispose();
    }

    const cabochonGeo = makeLatheProfile([
        [0, -L.halfT * 0.06], [L.rGem, -L.halfT * 0.06], [L.rGem, L.halfT * 0.28],
        [L.rGem * 0.88, L.domeH * 0.52], [L.rGem * 0.62, L.domeH * 0.84],
        [L.rGem * 0.28, L.domeH * 0.96], [0, L.domeH]
    ], 24);
    const cabochonMesh = markNamedPart(makeMesh('amber_cabochon_lens', cabochonGeo, matAmberGlass, false));
    cabochonMesh.rotation.x = Math.PI * 0.5;
    cabochonMesh.position.set(0, L.medCenterY, 0);
    animGroup.add(cabochonMesh);
    cabochonGeo.dispose();

    // 4. Sculpted Brass Setting Claws, Bezel Studs & Top Pendant Bail
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * (L.rInner + 0.014 * S), L.medCenterY + s * (L.rInner + 0.014 * S), L.halfT * 0.55],
            [c * (L.rGem + 0.004 * S), L.medCenterY + s * (L.rGem + 0.004 * S), L.halfT * 1.18],
            [c * (L.rGem * 0.74), L.medCenterY + s * (L.rGem * 0.74), L.domeH * 0.74]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`bezel_claw_${i + 1}`, clawGeo, matBrass));
        clawGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rStud = (L.rInner + L.rOuter) * 0.5;
        const stud = makeMesh(`bezel_rivet_${i + 1}`, studGeo, matBrass);
        stud.position.set(c * rStud, L.medCenterY + s * rStud, L.halfT * 1.02);
        stud.scale.set(1.0, 1.0, 0.65);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bailCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, L.halfT * 1.65, 0.006 * S, 2, 2.4));
    const bailCollar = markNamedPart(makeMesh('medallion_bail_collar', bailCollarGeo, matBrass));
    bailCollar.position.set(0, L.medCenterY + L.rOuter - 0.002 * S, 0);
    animGroup.add(bailCollar);
    bailCollarGeo.dispose();

    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = -Math.PI * 0.15 + (k / 10) * Math.PI * 1.30;
        bailPts.push([Math.cos(a) * L.rBail, L.medCenterY + L.rOuter + 0.026 * S + Math.sin(a) * L.rBail, 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('medallion_top_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    // 5. Optional Filigree Sunburst Crown & Side Wing Scrolls (Structure Knob 1)
    if (hasFiligreeCrown) {
        const sunPts = makeCogPoints(12, L.rOuter + 0.024 * S, L.rOuter - 0.006 * S, 0.42);
        const sunGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sunPts, L.halfT * 1.05, 0.004 * S, {
            axis: 'z', bevelSegments: 2
        }));
        const sunMesh = markNamedPart(makeMesh('medallion_sunburst_collar', sunGeo, matBronze));
        sunMesh.position.set(0, L.medCenterY, 0);
        animGroup.add(sunMesh);
        sunGeo.dispose();

        const crownGemRaw = new THREE.OctahedronGeometry(0.015 * S, 0);
        const crownGemGeo = makeFaceted(crownGemRaw, true);
        const crownGem = makeMesh('crown_accent_gem', crownGemGeo, matCore, false);
        crownGem.position.set(0, L.medCenterY + L.rOuter + 0.002 * S, L.halfT * 0.88);
        animGroup.add(crownGem);
        crownGemGeo.dispose();

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const wingPts = [
                [sgn * (L.rOuter - 0.006 * S), L.medCenterY + 0.016 * S, 0],
                [sgn * (L.rOuter + 0.024 * S), L.medCenterY + 0.036 * S, 0.004 * S],
                [sgn * (L.rOuter + 0.034 * S), L.medCenterY + 0.004 * S, 0],
                [sgn * (L.rOuter + 0.018 * S), L.medCenterY - 0.034 * S, -0.004 * S],
                [sgn * (L.rOuter - 0.006 * S), L.medCenterY - 0.024 * S, 0]
            ];
            const wingGeo = makeTaperedTube(wingPts, [0.009 * S, 0.010 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`filigree_wing_${sideTag}`, wingGeo, matBrass)));
            wingGeo.dispose();
        }
    }

    // 6. Optional Orbiting Arcane Halo Ring (Structure Knob 2, ring_1_pivot)
    if (hasHaloRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.medCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.14], pos: [0, 0, 0] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHalo - 0.006 * S, -0.005 * S], [L.rHalo + 0.006 * S, -0.005 * S],
            [L.rHalo + 0.008 * S, 0], [L.rHalo + 0.006 * S, 0.005 * S],
            [L.rHalo - 0.006 * S, 0.005 * S], [L.rHalo - 0.008 * S, 0],
            [L.rHalo - 0.006 * S, -0.005 * S]
        ], 28));
        const haloMesh = markNamedPart(makeMesh('halo_ring_band', haloGeo, matHalo));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const nodeRaw = new THREE.OctahedronGeometry(0.012 * S, 0);
        const nodeGeo = makeFaceted(nodeRaw, true);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const runeNode = makeMesh(`halo_rune_node_${i + 1}`, nodeGeo, matCore, false);
            runeNode.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            runeNode.userData.allowFloat = true;
            ringOffset.add(runeNode);
        }
        nodeGeo.dispose();
    }

    // 7. Standard Pickup Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.medCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_medallion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}