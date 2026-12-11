// Asset: copper_penny_roll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi
// Procedural bank-wrapped copper penny roll with crimped collars, 512px decals, rubber band & spilled coins.

export const meta = {
    id: 'copper_penny_roll',
    name: 'Roll of Copper Pennies',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coins', 'penny', 'copper', 'currency', 'bank_roll', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        patina: { type: 'select', group: 'style', default: 'circulated_warm', options: ['mint_bright', 'circulated_warm', 'antique_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        bundleMode: { type: 'select', group: 'structure', default: 'cracked_spill', options: ['single_roll', 'cracked_spill', 'twin_stack'] },
        hasWaxSealAndBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bank Roll & Spilled Pennies', values: { patina: 'circulated_warm', accentColor: '', rollLength: 1.0, bundleMode: 'cracked_spill', hasWaxSealAndBand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Roll', values: { patina: 'mint_bright', accentColor: '', rollLength: 0.8, bundleMode: 'single_roll', hasWaxSealAndBand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Teller Pyramid Bundle', values: { patina: 'circulated_warm', accentColor: '', rollLength: 1.2, bundleMode: 'twin_stack', hasWaxSealAndBand: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Enchanted Lucky Roll', values: { patina: 'mint_bright', accentColor: '#FF9E2C', rollLength: 1.05, bundleMode: 'cracked_spill', hasWaxSealAndBand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Antique Verdigris Stack', values: { patina: 'antique_verdigris', accentColor: '#3B8C5A', rollLength: 0.95, bundleMode: 'twin_stack', hasWaxSealAndBand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_coin_pouch', 'stylized_treasure_chest', 'vintage_cash_register', 'gold_bullion_bar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const patina = pick(options.patina, ['mint_bright', 'circulated_warm', 'antique_verdigris'], 'circulated_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollLength = clamp(options.rollLength, 0.8, 1.25, 1.0);
    const bundleMode = pick(options.bundleMode, ['single_roll', 'cracked_spill', 'twin_stack'], 'cracked_spill');
    const hasWaxSealAndBand = options.hasWaxSealAndBand !== undefined ? Boolean(options.hasWaxSealAndBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ patina, accentColor, rollLength, bundleMode, hasWaxSealAndBand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: patina === 'mint_bright' ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        mint_bright: {
            paper: '#D9B182', crimp: '#BA8B5C', copper: '#E58A54', copperRim: '#B96438',
            copperRough: 0.20, band: '#C93B4B', ink: '#A82632', foil: '#F2C14E', glow: '#FF9E2C'
        },
        circulated_warm: {
            paper: '#C99A6B', crimp: '#A6754B', copper: '#C86D42', copperRim: '#944A2B',
            copperRough: 0.26, band: '#B83A3A', ink: '#8E2424', foil: '#E6B84C', glow: '#FF9E2C'
        },
        antique_verdigris: {
            paper: '#B4916E', crimp: '#8D6E4F', copper: '#9B684C', copperRim: '#4E826E',
            copperRough: 0.34, band: '#3B6E5C', ink: '#2F574A', foil: '#C9A45A', glow: '#4DE8B8'
        }
    };
    const pal = PALETTES[patina] || PALETTES.circulated_warm;
    const bandHex = resolveHex(accentColor, pal.band);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRoll = 0.088 * S;
    const rollLen = 0.38 * rollLength * S;
    const halfLen = rollLen * 0.5;
    const rCoin = rRoll * 0.90;
    const coinThick = 0.016 * S;
    const crimpDepth = 0.022 * S;
    const pyramidZOff = rRoll * 0.96;
    const topRollY = rRoll + rRoll * Math.sqrt(3) * 0.94;
    const bandX = -halfLen * 0.44;

    const L = strictLayout({
        S, rRoll, rollLen, halfLen, rCoin, coinThick, crimpDepth,
        pyramidZOff, topRollY, bandX,
        isPyramid: bundleMode === 'twin_stack',
        isSpill: bundleMode === 'cracked_spill'
    });

    const matPaper = makeMat('mat_kraft_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matCrimp = makeMat('mat_wrapper_crimp', 'secondary_trim', {
        color: pal.crimp, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCopper = makeMat('mat_copper_coin', 'metal_hardware', {
        color: pal.copper, roughness: pal.copperRough, metalness: 0.56,
        hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCopperRim = makeMat('mat_copper_rim', 'metal_hardware', {
        color: pal.copperRim, roughness: Math.min(0.42, pal.copperRough + 0.12), metalness: 0.52,
        hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBand = makeMat('mat_rubber_band', 'cloth_accent', {
        color: bandHex, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
    });
    const matSlip = makeMat('mat_teller_slip', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.0
    });
    const matFoil = makeMat('mat_foil_seal', 'emissive_core', {
        color: pal.foil, roughness: 0.16, metalness: 0.54, hdrMetalness: 0.90,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.patina] || PALETTES.circulated_warm;
        const bHex = rHex(applied.accentColor, p.band);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kraft_paper) matByName.mat_kraft_paper.color.set(p.paper);
        if (matByName.mat_wrapper_crimp) matByName.mat_wrapper_crimp.color.set(p.crimp);
        if (matByName.mat_copper_coin) {
            matByName.mat_copper_coin.color.set(p.copper);
            setBasePbr(matByName.mat_copper_coin, { roughness: p.copperRough, metalness: 0.56, hdrMetalness: 0.92 });
        }
        if (matByName.mat_copper_rim) {
            matByName.mat_copper_rim.color.set(p.copperRim);
            setBasePbr(matByName.mat_copper_rim, { roughness: Math.min(0.42, p.copperRough + 0.12), metalness: 0.52, hdrMetalness: 0.84 });
        }
        if (matByName.mat_rubber_band) matByName.mat_rubber_band.color.set(bHex);
        if (matByName.mat_foil_seal) {
            matByName.mat_foil_seal.color.set(p.foil);
            setDayEmissive(matByName.mat_foil_seal, gHex, 0.06);
            setNightEmissive(matByName.mat_foil_seal, gHex, 1.35);
        }
    });

    const matDecalFront = makeCanvasDecal('decal_wrapper_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.lineWidth = 4;
        ctx.strokeRect(30, 34, w - 60, h - 68);
        ctx.fillRect(30, 48, w - 60, 14);
        ctx.fillRect(30, h - 62, w - 60, 14);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 92px sans-serif';
        ctx.fillText('50¢ PENNIES', w * 0.5, h * 0.44, w - 84);
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('50 ONE-CENT COPPER COINS', w * 0.5, h * 0.67, w - 84);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0 });

    const matDecalBack = makeCanvasDecal('decal_wrapper_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 28, w - 40, h - 56);
        ctx.fillRect(20, 42, w - 40, 10);
        ctx.fillRect(20, h - 52, w - 40, 10);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('BANK STANDARD', w * 0.5, h * 0.43, w - 80);
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('1¢ COPPER · ROLL $0.50', w * 0.5, h * 0.66, w - 80);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0 });

    const matDecalTop = makeCanvasDecal('decal_wrapper_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(24, 24, w - 48, 12);
        ctx.fillRect(24, h - 36, w - 48, 12);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText('$0.50 · 1¢', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 192, roughness: 0.86, metalness: 0.0 });

    const matCoinFaceDecal = makeCanvasDecal('decal_penny_face', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6B2F14';
        ctx.fillStyle = '#6B2F14';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 96px sans-serif';
        ctx.fillText('1¢', cx, cy - 8, w * 0.62);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ONE CENT', cx, cy + 56, w * 0.62);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('COPPER MINT', cx, cy - 66, w * 0.60);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.52 });

    const matSlipDecal = makeCanvasDecal('decal_teller_slip', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('TELLER #04', w * 0.5, h * 0.36, w - 36);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('VERIFIED $0.50', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 160, roughness: 0.82, metalness: 0.0 });

    const buildCopperCoinMesh = (name, rC, thick, parent) => {
        const halfT = thick * 0.5;
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -halfT],
            [rC * 0.90, -halfT],
            [rC, -halfT * 0.72],
            [rC, halfT * 0.72],
            [rC * 0.90, halfT],
            [rC * 0.82, halfT * 0.78],
            [0, halfT * 0.78]
        ], 18));
        const coin = makeMesh(name, coinGeo, matCopper);
        coinGeo.dispose();
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rC * 0.83, halfT * 0.68],
            [rC * 0.96, halfT * 0.68],
            [rC * 0.96, halfT * 1.04],
            [rC * 0.83, halfT * 1.04]
        ], 18));
        const rim = makeMesh(`${name}_rim`, rimGeo, matCopperRim);
        rimGeo.dispose();
        coin.add(rim);
        if (parent) parent.add(coin);
        return coin;
    };

    const buildRollUnit = (prefix, centerPos, yawJitter, includeDecals, openRightEnd) => {
        const g = new THREE.Group();
        g.name = `${prefix}_group`;
        g.position.set(centerPos[0], centerPos[1], centerPos[2]);
        g.rotation.y = yawJitter;
        animGroup.add(g);

        const bodyHalf = L.halfLen - L.crimpDepth * 0.65;
        const wrapGeo = makeLatheProfile([
            [0, -bodyHalf],
            [L.rRoll * 0.96, -bodyHalf],
            [L.rRoll, -bodyHalf * 0.75],
            [L.rRoll * 1.022, 0],
            [L.rRoll, bodyHalf * 0.75],
            [L.rRoll * 0.96, bodyHalf],
            [0, bodyHalf]
        ], 20);
        const wrapMesh = markNamedPart(makeMesh(`${prefix}_wrapper`, wrapGeo, matPaper));
        wrapMesh.rotation.z = -Math.PI * 0.5;
        g.add(wrapMesh);
        wrapGeo.dispose();

        const seamAng = 2.28;
        const seamR = L.rRoll * 1.008;
        const seamPts = [
            [-bodyHalf * 0.90, Math.sin(seamAng) * seamR, Math.cos(seamAng) * seamR],
            [0, Math.sin(seamAng) * (seamR + 0.002 * L.S), Math.cos(seamAng) * (seamR + 0.002 * L.S)],
            [bodyHalf * 0.90, Math.sin(seamAng) * seamR, Math.cos(seamAng) * seamR]
        ];
        const seamGeo = makeTaperedTube(seamPts, 0.0065 * L.S, 8, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        g.add(makeMesh(`${prefix}_seam_flap`, seamGeo, matCrimp));
        seamGeo.dispose();

        const sides = [
            { tag: 'l', dir: -1, face: '-x', isOpen: false },
            { tag: 'r', dir: 1, face: '+x', isOpen: openRightEnd }
        ];
        const pleatGeo = makeRoundedBox(0.015 * L.S, 0.010 * L.S, 0.022 * L.S, 0.003 * L.S, 1, 2.3);
        for (const sd of sides) {
            const xEdge = sd.dir * L.halfLen;
            const flare = sd.isOpen ? 1.09 : 1.045;
            const innerR = sd.isOpen ? L.rCoin * 0.95 : L.rCoin * 0.80;
            const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [innerR, 0],
                [L.rRoll * flare, 0.004 * L.S],
                [L.rRoll * flare, L.crimpDepth * 0.85],
                [L.rRoll * 0.98, L.crimpDepth * 1.45],
                [L.rCoin * 0.72, L.crimpDepth * 1.45],
                [innerR, L.crimpDepth * 0.45]
            ], 20));
            const crimpMesh = makeMesh(`${prefix}_crimp_${sd.tag}`, crimpGeo, matCrimp);
            crimpMesh.position.set(xEdge, 0, 0);
            crimpMesh.rotation.z = sd.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            g.add(crimpMesh);
            crimpGeo.dispose();

            for (let k = 0; k < 4; k++) {
                const a = (k * 0.5 + 0.25) * Math.PI;
                const pMesh = makeMesh(`${prefix}_pleat_${sd.tag}_${k + 1}`, pleatGeo, matCrimp);
                const rP = L.rRoll * (sd.isOpen ? 0.97 : 0.90);
                pMesh.position.set(xEdge - sd.dir * 0.008 * L.S, Math.sin(a) * rP, Math.cos(a) * rP);
                pMesh.rotation.x = -a;
                g.add(pMesh);
            }

            const endCoin = buildCopperCoinMesh(`${prefix}_end_coin_${sd.tag}`, L.rCoin, L.coinThick, g);
            endCoin.position.set(xEdge - sd.dir * (sd.isOpen ? 0.002 * L.S : 0.007 * L.S), 0, 0);
            endCoin.rotation.z = sd.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            mountSurfaceDecal(`${prefix}_end_decal_${sd.tag}`, endCoin, matCoinFaceDecal, [L.rCoin * 1.56, L.rCoin * 1.56], {
                face: sd.face, shape: 'circle', surfaceOffset: 0.0045, parent: g
            });
        }
        pleatGeo.dispose();

        if (includeDecals) {
            const labelOffset = hasWaxSealAndBand ? L.halfLen * 0.18 : 0;
            const labelW = hasWaxSealAndBand ? L.rollLen * 0.44 : L.rollLen * 0.58;
            mountSurfaceDecal(`${prefix}_decal_front`, wrapMesh, matDecalFront, [labelW, L.rRoll * 1.12], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [labelOffset, 0], conformToSurface: 'auto', parent: g
            });
            mountSurfaceDecal(`${prefix}_decal_back`, wrapMesh, matDecalBack, [labelW, L.rRoll * 1.06], {
                face: '-z', surfaceOffset: 0.0045, offsetUV: [-labelOffset, 0], conformToSurface: 'auto', parent: g
            });
            mountSurfaceDecal(`${prefix}_decal_top`, wrapMesh, matDecalTop, [labelW * 0.92, L.rRoll * 0.82], {
                face: '+y', surfaceOffset: 0.0045, offsetUV: [labelOffset, 0], conformToSurface: 'auto', parent: g
            });
        }

        return g;
    };

    if (L.isPyramid) {
        buildRollUnit('roll_front', [0, L.rRoll, L.pyramidZOff], 0.015, true, false);
        buildRollUnit('roll_rear', [0, L.rRoll, -L.pyramidZOff], -0.015, false, false);
        buildRollUnit('roll_top', [0, L.topRollY, 0], 0.0, true, false);
    } else {
        buildRollUnit('roll_hero', [0, L.rRoll, 0], 0.0, true, L.isSpill);
    }

    if (L.isSpill) {
        const spillNeckOffsets = [
            [L.halfLen + 0.009 * L.S, L.rRoll * 0.96, 0.005 * L.S, 0.06, -0.08],
            [L.halfLen + 0.022 * L.S, L.rRoll * 0.88, 0.014 * L.S, 0.14, -0.18],
            [L.halfLen + 0.036 * L.S, L.rRoll * 0.76, 0.026 * L.S, 0.24, -0.32]
        ];
        spillNeckOffsets.forEach(([sx, sy, sz, rx, rz], idx) => {
            const sc = buildCopperCoinMesh(`spill_neck_coin_${idx + 1}`, L.rCoin, L.coinThick, animGroup);
            sc.position.set(sx, sy, sz);
            sc.rotation.set(rx, 0, -Math.PI * 0.5 + rz);
        });

        const flatCoins = [
            { name: 'loose_penny_flat_1', pos: [L.halfLen + 0.062 * L.S, L.coinThick * 0.5, 0.095 * L.S], ry: 0.4, hasDecal: true },
            { name: 'loose_penny_flat_2', pos: [L.halfLen + 0.078 * L.S, L.coinThick * 1.38, 0.084 * L.S], ry: 1.8, hasDecal: true },
            { name: 'loose_penny_flat_3', pos: [L.halfLen - 0.028 * L.S, L.coinThick * 0.5, L.rRoll + 0.086 * L.S], ry: 2.5, hasDecal: true },
            { name: 'loose_penny_flat_4', pos: [-L.halfLen * 0.24, L.coinThick * 0.5, L.rRoll + 0.092 * L.S], ry: 0.9, hasDecal: true }
        ];
        for (const fc of flatCoins) {
            const cMesh = buildCopperCoinMesh(fc.name, L.rCoin * 0.96, L.coinThick, animGroup);
            cMesh.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
            cMesh.rotation.y = fc.ry + (rand() - 0.5) * 0.2;
            if (fc.hasDecal) {
                mountSurfaceDecal(`${fc.name}_decal`, cMesh, matCoinFaceDecal, [L.rCoin * 1.48, L.rCoin * 1.48], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
                });
            }
        }

        const leanFront = buildCopperCoinMesh('loose_penny_lean_front', L.rCoin * 0.96, L.coinThick, animGroup);
        leanFront.position.set(L.halfLen * 0.42, L.rCoin * 0.72, L.rRoll + 0.036 * L.S);
        leanFront.rotation.set(-0.62, 0.14, 0.08);
        mountSurfaceDecal('loose_penny_lean_front_decal', leanFront, matCoinFaceDecal, [L.rCoin * 1.48, L.rCoin * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        const leanBack = buildCopperCoinMesh('loose_penny_lean_back', L.rCoin * 0.96, L.coinThick, animGroup);
        leanBack.position.set(-L.halfLen * 0.48, L.rCoin * 0.72, -(L.rRoll + 0.036 * L.S));
        leanBack.rotation.set(0.62, -0.18, -0.06);
        mountSurfaceDecal('loose_penny_lean_back_decal', leanBack, matCoinFaceDecal, [L.rCoin * 1.48, L.rCoin * 1.48], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    if (hasWaxSealAndBand) {
        const bandPts = [];
        const bandSegs = 24;
        if (L.isPyramid) {
            const triAnchors = [
                [0, L.topRollY + L.rRoll * 1.03, 0],
                [0, L.topRollY + L.rRoll * 0.55, L.rRoll * 0.95],
                [0, L.rRoll + L.rRoll * 0.50, L.pyramidZOff + L.rRoll * 0.95],
                [0, L.rRoll * 0.35, L.pyramidZOff + L.rRoll * 0.85],
                [0, 0.010 * L.S, L.pyramidZOff * 0.5],
                [0, 0.010 * L.S, -L.pyramidZOff * 0.5],
                [0, L.rRoll * 0.35, -(L.pyramidZOff + L.rRoll * 0.85)],
                [0, L.rRoll + L.rRoll * 0.50, -(L.pyramidZOff + L.rRoll * 0.95)],
                [0, L.topRollY + L.rRoll * 0.55, -L.rRoll * 0.95]
            ];
            for (const [_, py, pz] of triAnchors) bandPts.push([L.bandX, py, pz]);
        } else {
            for (let i = 0; i < bandSegs; i++) {
                const a = (i / bandSegs) * Math.PI * 2;
                const rB = L.rRoll * 1.036;
                bandPts.push([L.bandX, L.rRoll + Math.sin(a) * rB, Math.cos(a) * rB]);
            }
        }
        const bandGeo = makeTaperedTube(bandPts, 0.011 * L.S, 28, 8, {
            profile: 'strap', aspect: 0.38, closed: true, normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh('penny_rubber_band', bandGeo, matBand)));
        bandGeo.dispose();

        const slipY = L.isPyramid ? (L.topRollY + L.rRoll * 1.005) : (L.rRoll * 2.005);
        const slipGeo = makeRoundedBox(0.095 * L.S, 0.009 * L.S, 0.068 * L.S, 0.003 * L.S, 1, 2.3);
        const slipMesh = markNamedPart(makeMesh('teller_slip_note', slipGeo, matSlip));
        slipMesh.position.set(L.bandX + 0.018 * L.S, slipY, 0.012 * L.S);
        slipMesh.rotation.set(0.14, 0.08, -0.05);
        animGroup.add(slipMesh);
        slipGeo.dispose();

        mountSurfaceDecal('teller_slip_decal', slipMesh, matSlipDecal, [0.082 * L.S, 0.054 * L.S], {
            face: '+y', surfaceOffset: 0.0045, parent: animGroup
        });

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * L.S, 0], [0.024 * L.S, 0.006 * L.S],
            [0.019 * L.S, 0.011 * L.S], [0, 0.011 * L.S]
        ], 12));
        const sealMesh = markNamedPart(makeMesh('bank_foil_seal', sealGeo, matFoil));
        sealMesh.position.set(L.bandX + 0.048 * L.S, slipY + 0.004 * L.S, 0.028 * L.S);
        sealMesh.rotation.set(0.14, 0.08, -0.05);
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    const pickupCenterY = L.isPyramid ? L.rRoll * 1.65 : L.rRoll;
    addSocket('pickup_center', animGroup, [0, pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_penny_roll_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}