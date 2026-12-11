// Asset: bounty_gold_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Bounty Gold Coin — standing milled-edge collectible medallion with engraved crests, crown bale & optional coin hoard.

export const meta = {
    id: 'bounty_gold_coin',
    name: 'Bounty Gold Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coin', 'gold', 'bounty', 'loot', 'pickup', 'treasure', 'pirate', 'western', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'gold_bounty', options: ['silver_bounty', 'gold_bounty', 'royal_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownBale: { type: 'boolean', group: 'structure', default: true },
        hasCompanionStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Bounty Coin',
            values: { rarity: 'gold_bounty', accentColor: '', coinThickness: 1.0, hasCrownBale: true, hasCompanionStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver Token',
            values: { rarity: 'silver_bounty', accentColor: '', coinThickness: 0.75, hasCrownBale: false, hasCompanionStack: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Hoard Medallion',
            values: { rarity: 'royal_sovereign', accentColor: '', coinThickness: 1.35, hasCrownBale: true, hasCompanionStack: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Cursed Moonlight Doubloon',
            values: { rarity: 'royal_sovereign', accentColor: '#00E5FF', coinThickness: 1.10, hasCrownBale: true, hasCompanionStack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Minted Bullion',
            values: { rarity: 'gold_bounty', accentColor: '#FF9E2C', coinThickness: 1.20, hasCrownBale: false, hasCompanionStack: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'pirate_cutlass_blade', 'leather_bounty_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['silver_bounty', 'gold_bounty', 'royal_sovereign'], 'gold_bounty');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasCrownBale = options.hasCrownBale !== undefined ? Boolean(options.hasCrownBale) : true;
    const hasCompanionStack = options.hasCompanionStack !== undefined ? Boolean(options.hasCompanionStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coinThickness, hasCrownBale, hasCompanionStack, nightMode, scale: S });

    const roleRarityMap = { silver_bounty: 'rare', gold_bounty: 'epic', royal_sovereign: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: roleRarityMap[rarity] || 'epic'
    });

    const PALETTES = {
        silver_bounty: {
            gold: '#C4CEDB',
            brass: '#8492A6',
            velvet: '#2F6FD6',
            leather: '#4E3B2B',
            gem: '#00E5FF',
            decalBg: '#9AA8BA',
            decalInk: '#EEF5FB',
            decalRim: '#58667A'
        },
        gold_bounty: {
            gold: '#E6B84C',
            brass: '#B88435',
            velvet: '#C93B4B',
            leather: '#5A3A22',
            gem: '#FF3B6B',
            decalBg: '#C89232',
            decalInk: '#FFF6E5',
            decalRim: '#7E5419'
        },
        royal_sovereign: {
            gold: '#F2C94C',
            brass: '#C97B2B',
            velvet: '#7B2CBF',
            leather: '#4A2C1D',
            gem: '#FF9E2C',
            decalBg: '#D49B2A',
            decalInk: '#FFF8DC',
            decalRim: '#7A4814'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.gold_bounty;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rCoin: 0.165 * S,
        rOuterCog: 0.172 * S,
        rField: 0.124 * S,
        rBezelMid: 0.140 * S,
        halfT: 0.024 * S * coinThickness,
        plateT: 0.008 * S,
        coinCenterY: 0.172 * S,
        rStud: 0.0095 * S,
        rGem: 0.015 * S,
        rBail: 0.036 * S,
        rSmall: 0.072 * S,
        hSmall: 0.018 * S,
        barW: 0.068 * S,
        barH: 0.036 * S,
        barD: 0.118 * S
    });

    const matGold = makeMat('mat_coin_gold', 'primary_surface', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'subtle',
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_coin_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_coin_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_coin_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matGem = makeMat('mat_coin_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_coin_front_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        const grad = ctx.createRadialGradient(cx - r * 0.18, cy - r * 0.18, r * 0.08, cx, cy, r);
        grad.addColorStop(0, pal.gold);
        grad.addColorStop(0.68, pal.decalBg);
        grad.addColorStop(1, pal.decalRim);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.decalRim;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.fillStyle = pal.decalInk;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.83, cy + Math.sin(a) * r * 0.83, w * 0.012, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.46 : r * 0.21;
            const px = cx + Math.cos(a) * rad;
            const py = cy - r * 0.04 + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.decalRim;
        ctx.lineWidth = w * 0.014;
        ctx.stroke();

        ctx.fillStyle = pal.decalInk;
        ctx.font = `bold ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOUNTY', cx, cy + r * 0.54, w * 0.56);
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    const matBackDecal = makeCanvasDecal('mat_coin_back_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
        grad.addColorStop(0, pal.gold);
        grad.addColorStop(0.72, pal.decalBg);
        grad.addColorStop(1, pal.decalRim);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.36);
        ctx.moveTo(cx + r * 0.36, cy - r * 0.36);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.36);
        ctx.stroke();

        ctx.fillStyle = pal.decalRim;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.016;
        ctx.stroke();

        ctx.fillStyle = pal.decalInk;
        ctx.font = `bold ${Math.round(w * 0.14)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1000', cx, cy, w * 0.34);

        ctx.font = `bold ${Math.round(w * 0.085)}px Georgia, serif`;
        ctx.fillText('ROYAL MINT', cx, cy + r * 0.58, w * 0.56);
    }, { size: 512, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.gold_bounty;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.gold);
        if (matByName.mat_coin_brass) matByName.mat_coin_brass.color.set(p.brass);
        if (matByName.mat_coin_velvet) matByName.mat_coin_velvet.color.set(p.velvet);
        if (matByName.mat_coin_leather) matByName.mat_coin_leather.color.set(p.leather);
        if (matByName.mat_coin_gem) {
            matByName.mat_coin_gem.color.set(g);
            setDayEmissive(matByName.mat_coin_gem, g, 0.30);
            setNightEmissive(matByName.mat_coin_gem, g, 1.45);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 12,
            spinAxis: 'y',
            bobAmpMeters: 0.014 * S,
            bobHz: 0.85
        }
    });

    const coreBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT * 0.86],
        [L.rCoin * 0.88, -L.halfT * 0.86],
        [L.rCoin, -L.halfT * 0.62],
        [L.rCoin, L.halfT * 0.62],
        [L.rCoin * 0.88, L.halfT * 0.86],
        [0, L.halfT * 0.86]
    ], 28));
    const coreBody = markNamedPart(makeMesh('coin_disc_core', coreBodyGeo, matGold));
    coreBody.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBody);
    coreBodyGeo.dispose();

    const cogPts = makeCogPoints(24, L.rOuterCog, L.rCoin * 0.96, 0.46);
    const milledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.halfT * 1.48, 0.004 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true
    }));
    corePivot.add(markNamedPart(makeMesh('coin_milled_collar', milledGeo, matBrass)));
    milledGeo.dispose();

    const plateGeo = makeLatheProfile([
        [0, 0],
        [L.rField, 0],
        [L.rField, L.plateT],
        [0, L.plateT]
    ], 24);

    const facePlateF = markNamedPart(makeMesh('coin_face_plate_f', plateGeo, matGold));
    facePlateF.rotation.x = Math.PI * 0.5;
    facePlateF.position.z = L.halfT * 0.86 - 0.003 * S;
    corePivot.add(facePlateF);

    const facePlateB = markNamedPart(makeMesh('coin_face_plate_b', plateGeo, matGold));
    facePlateB.rotation.x = -Math.PI * 0.5;
    facePlateB.position.z = -(L.halfT * 0.86 - 0.003 * S);
    corePivot.add(facePlateB);
    plateGeo.dispose();

    const decalDiam = L.rField * 1.70;
    mountSurfaceDecal('coin_front_decal', facePlateF, matFrontDecal, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: corePivot
    });
    mountSurfaceDecal('coin_back_decal', facePlateB, matBackDecal, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: corePivot
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rField * 0.97, 0],
        [L.rCoin * 0.94, 0],
        [L.rCoin * 0.91, L.plateT + 0.008 * S],
        [L.rField * 1.01, L.plateT + 0.008 * S],
        [L.rField * 0.97, 0]
    ], 28));

    const bezelF = markNamedPart(makeMesh('coin_bezel_ring_f', bezelGeo, matBrass));
    bezelF.rotation.x = Math.PI * 0.5;
    bezelF.position.z = L.halfT * 0.86 - 0.003 * S;
    corePivot.add(bezelF);

    const bezelB = markNamedPart(makeMesh('coin_bezel_ring_b', bezelGeo, matBrass));
    bezelB.rotation.x = -Math.PI * 0.5;
    bezelB.position.z = -(L.halfT * 0.86 - 0.003 * S);
    corePivot.add(bezelB);
    bezelGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const studZ = L.halfT * 0.86 + L.plateT + 0.003 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5) * Math.PI;
        const sx = Math.cos(ang) * L.rBezelMid;
        const sy = Math.sin(ang) * L.rBezelMid;
        const studF = makeMesh(`coin_rim_stud_f_${i + 1}`, studGeo, matGold);
        studF.position.set(sx, sy, studZ);
        studF.scale.set(1, 1, 0.55);
        corePivot.add(studF);

        const studB = makeMesh(`coin_rim_stud_b_${i + 1}`, studGeo, matGold);
        studB.position.set(sx, sy, -studZ);
        studB.scale.set(1, 1, 0.55);
        corePivot.add(studB);
    }
    studGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.78, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const px = Math.cos(ang) * L.rBezelMid;
        const py = Math.sin(ang) * L.rBezelMid;
        const pip = makeMesh(`coin_cardinal_pip_${i + 1}`, pipGeo, matGem);
        pip.position.set(px, py, studZ + 0.002 * S);
        pip.scale.set(1, 1, 0.52);
        corePivot.add(pip);
    }
    pipGeo.dispose();

    if (hasCrownBale) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.halfT * 2.15, 0.010 * S, 2, 2.4));
        const clasp = markNamedPart(makeMesh('coin_crown_clasp', claspGeo, matBrass));
        clasp.position.set(0, L.rCoin + 0.008 * S, 0);
        corePivot.add(clasp);
        claspGeo.dispose();

        const bailGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBail, 0.010 * S, 8, 18));
        const bail = markNamedPart(makeMesh('coin_bail_ring', bailGeo, matGold));
        bail.position.set(0, L.rCoin + 0.048 * S, 0);
        corePivot.add(bail);
        bailGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 1.35, 0)));
        const crownGem = markNamedPart(makeMesh('coin_crown_gem', crownGemGeo, matGem));
        crownGem.position.set(0, L.rCoin + 0.012 * S, L.halfT * 1.12);
        crownGem.scale.set(0.95, 1.15, 0.65);
        corePivot.add(crownGem);
        crownGemGeo.dispose();

        const knotGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.030 * S, 0.008 * S, 2, 2.3);
        const knot = makeMesh('coin_ribbon_knot', knotGeo, matVelvet);
        knot.position.set(0, L.rCoin + 0.030 * S, -L.halfT * 1.05);
        corePivot.add(knot);
        knotGeo.dispose();

        const tailLPts = [
            [-0.010 * S, L.rCoin + 0.024 * S, -L.halfT * 1.05],
            [-0.068 * S, L.rCoin - 0.012 * S, -L.halfT * 1.35],
            [-0.105 * S, L.rCoin - 0.088 * S, -L.halfT * 1.25],
            [-0.122 * S, L.rCoin - 0.165 * S, -L.halfT * 1.45]
        ];
        const tailLGeo = makeTaperedTube(tailLPts, [0.014 * S, 0.018 * S, 0.020 * S, 0.015 * S], 12, 6, {
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 0, -1]
        });
        corePivot.add(makeMesh('coin_ribbon_tail_l', tailLGeo, matVelvet));
        tailLGeo.dispose();

        const tailRPts = [
            [0.010 * S, L.rCoin + 0.024 * S, -L.halfT * 1.05],
            [0.056 * S, L.rCoin - 0.008 * S, -L.halfT * 1.32],
            [0.086 * S, L.rCoin - 0.072 * S, -L.halfT * 1.22],
            [0.098 * S, L.rCoin - 0.132 * S, -L.halfT * 1.38]
        ];
        const tailRGeo = makeTaperedTube(tailRPts, [0.013 * S, 0.016 * S, 0.018 * S, 0.013 * S], 12, 6, {
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 0, -1]
        });
        corePivot.add(makeMesh('coin_ribbon_tail_r', tailRGeo, matVelvet));
        tailRGeo.dispose();
    }

    if (hasCompanionStack) {
        const smallCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSmall * 0.92, 0],
            [L.rSmall, L.hSmall * 0.25],
            [L.rSmall, L.hSmall * 0.75],
            [L.rSmall * 0.92, L.hSmall],
            [0, L.hSmall]
        ], 18));
        const smallRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSmall * 0.72, L.hSmall - 0.002 * S],
            [L.rSmall * 0.90, L.hSmall - 0.002 * S],
            [L.rSmall * 0.88, L.hSmall + 0.004 * S],
            [L.rSmall * 0.74, L.hSmall + 0.004 * S],
            [L.rSmall * 0.72, L.hSmall - 0.002 * S]
        ], 18));

        const stackBaseX = -(L.rOuterCog + L.rSmall + 0.026 * S);
        const stackBaseZ = -0.048 * S;
        for (let i = 0; i < 3; i++) {
            const jx = (rand() - 0.5) * 0.016 * S;
            const jz = (rand() - 0.5) * 0.016 * S;
            const cy = i * L.hSmall;
            const sc = makeMesh(`stack_coin_${i + 1}`, smallCoinGeo, i === 1 ? matBrass : matGold);
            sc.position.set(stackBaseX + jx, cy, stackBaseZ + jz);
            sc.rotation.y = (rand() - 0.5) * 0.6;
            animGroup.add(sc);

            const sr = makeMesh(`stack_coin_rim_${i + 1}`, smallRimGeo, i === 1 ? matGold : matBrass);
            sr.position.set(stackBaseX + jx, cy, stackBaseZ + jz);
            animGroup.add(sr);
        }
        smallCoinGeo.dispose();
        smallRimGeo.dispose();

        const barX = L.rOuterCog + 0.068 * S;
        const barZ = 0.052 * S;
        const barYaw = -0.36;

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, 2.3, 0.82));
        const bar = markNamedPart(makeMesh('bounty_mini_bar', barGeo, matGold));
        bar.position.set(barX, L.barH * 0.5, barZ);
        bar.rotation.y = barYaw;
        animGroup.add(bar);
        barGeo.dispose();

        const strapGeo = makeRoundedBox(L.barW * 1.06, L.barH * 1.06, 0.024 * S, 0.004 * S, 1, 2.2, 0.84);
        const strap = makeMesh('bounty_bar_strap', strapGeo, matLeather);
        strap.position.set(barX, L.barH * 0.5, barZ);
        strap.rotation.y = barYaw;
        animGroup.add(strap);
        strapGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.020 * S, 0.005 * S],
            [0.015 * S, 0.009 * S],
            [0, 0.009 * S]
        ], 12);
        const seal = makeMesh('bounty_wax_seal', sealGeo, matVelvet);
        seal.position.set(barX, L.barH + 0.001 * S, barZ);
        animGroup.add(seal);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bounty_coin', type: 'box', parentNode: animGroup, layer: 'pickup' });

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