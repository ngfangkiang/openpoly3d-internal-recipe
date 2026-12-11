// Asset: treasure_sack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Plump cinched canvas treasure sack overflowing with gold coins, faceted crown gem, leather base & spilled loot.
// Rig: handheld_showcase (core_pivot energy_core) | Socket: pickup_center (provides: pickup) | Align: auto-bottom

export const meta = {
    id: 'treasure_sack',
    name: 'Treasure Sack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'loot_container', 'currency_drop'],
    sceneTags: ['treasure', 'sack', 'gold', 'coins', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 1.0, step: 0.05 },
        hasSpilledLoot: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Sack', values: { rarity: 'epic', accentColor: '', fillRatio: 0.78, hasSpilledLoot: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Coin Pouch', values: { rarity: 'common', accentColor: '', fillRatio: 0.48, hasSpilledLoot: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Overflowing Hoard Sack', values: { rarity: 'legendary', accentColor: '', fillRatio: 1.0, hasSpilledLoot: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Bounty Sack', values: { rarity: 'epic', accentColor: '#FF9E2C', fillRatio: 0.82, hasSpilledLoot: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sapphire Merchant Pouch', values: { rarity: 'rare', accentColor: '#00E5FF', fillRatio: 0.62, hasSpilledLoot: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'emerald_mana_gem', 'merchant_coin_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 1.0, 0.78);
    const hasSpilledLoot = options.hasSpilledLoot !== undefined ? Boolean(options.hasSpilledLoot) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasSpilledLoot, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { cloth: '#C7A97B', leather: '#6E4726', rope: '#9C7A4C', gold: '#D4A24C', gem: '#3B8C5A', wax: '#B83A3A' },
        rare: { cloth: '#3A5B8C', leather: '#4B3423', rope: '#C9B182', gold: '#E0B454', gem: '#00C8FF', wax: '#2F6FD6' },
        epic: { cloth: '#8E3245', leather: '#5A3A22', rope: '#D8BA7C', gold: '#E8B949', gem: '#FF3B6B', wax: '#C93B4B' },
        legendary: { cloth: '#2D4D3E', leather: '#4A2E1B', rope: '#E2C285', gold: '#F2C94C', gem: '#FF9E2C', wax: '#D93848' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plump = 0.86 + 0.18 * fillRatio;
    const L = strictLayout({
        S,
        rBelly: 0.162 * S * plump,
        rBase: 0.118 * S * plump,
        rNeck: 0.068 * S,
        rCollar: 0.106 * S * (0.92 + 0.12 * fillRatio),
        bodyH: 0.245 * S * (0.88 + 0.16 * fillRatio),
        collarH: 0.088 * S,
        rCoin: 0.024 * S,
        coinH: 0.0065 * S,
        rGem: 0.036 * S * (0.90 + 0.18 * fillRatio),
        rKnot: 0.020 * S,
        yMound: 0.245 * S * (0.88 + 0.16 * fillRatio) + 0.018 * S + 0.028 * S * fillRatio,
        yGemCenter: 0.245 * S * (0.88 + 0.16 * fillRatio) + 0.048 * S + 0.036 * S * fillRatio
    });

    const matCloth = makeMat('mat_sack_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_sack_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matGold = makeMat('mat_sack_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGem = makeMat('mat_sack_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.32,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWax = makeMat('mat_sack_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_sack_parchment', 'wood_natural', {
        color: '#EFE2C6', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });

    const matEmblemDecal = makeCanvasDecal('mat_sack_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3E2514';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8B949';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C94C';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.44, cy + rad * 0.24);
        ctx.lineTo(cx - rad * 0.50, cy - rad * 0.22);
        ctx.lineTo(cx - rad * 0.18, cy + rad * 0.02);
        ctx.lineTo(cx, cy - rad * 0.34);
        ctx.lineTo(cx + rad * 0.18, cy + rad * 0.02);
        ctx.lineTo(cx + rad * 0.50, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.44, cy + rad * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GOLD', cx, cy + rad * 0.48, rad * 1.15);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sack_cloth) matByName.mat_sack_cloth.color.set(p.cloth);
        if (matByName.mat_sack_leather) matByName.mat_sack_leather.color.set(p.leather);
        if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
        if (matByName.mat_sack_gold) matByName.mat_sack_gold.color.set(p.gold);
        if (matByName.mat_sack_wax) matByName.mat_sack_wax.color.set(p.wax);
        if (matByName.mat_sack_gem) {
            matByName.mat_sack_gem.color.set(g);
            setDayEmissive(matByName.mat_sack_gem, g, 0.22);
            setNightEmissive(matByName.mat_sack_gem, g, 1.35);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u < 0.34) {
            const t = u / 0.34;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.34) / 0.66;
        return L.rNeck + (L.rBelly - L.rNeck) * Math.cos(t * Math.PI * 0.5);
    };

    const bodyProfile = [
        [0, 0],
        [L.rBase, 0],
        [L.rBelly * 0.96, L.bodyH * 0.16],
        [L.rBelly, L.bodyH * 0.34],
        [L.rBelly * 0.92, L.bodyH * 0.58],
        [L.rBelly * 0.68, L.bodyH * 0.80],
        [L.rNeck, L.bodyH],
        [0, L.bodyH]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 22);
    const bodyMesh = markNamedPart(makeMesh('sack_body', bodyGeo, matCloth));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const makeRuffleProfile = (rad, waveAmp) => {
        const pts = [];
        const n = 24;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const r = rad + waveAmp * Math.cos(a * 6);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };
    const collarGeo = makeLoftSurface(
        [
            [0, L.bodyH - 0.014 * S, 0],
            [0, L.bodyH + L.collarH * 0.38, 0],
            [0, L.bodyH + L.collarH * 0.82, 0],
            [0, L.bodyH + L.collarH, 0]
        ],
        [
            { t: 0.0, profile: makeRuffleProfile(L.rNeck * 1.04, 0.004 * S) },
            { t: 0.4, profile: makeRuffleProfile(L.rCollar * 0.82, 0.009 * S) },
            { t: 0.82, profile: makeRuffleProfile(L.rCollar, 0.014 * S) },
            { t: 1.0, profile: makeRuffleProfile(L.rCollar * 0.92, 0.011 * S) }
        ],
        { tubularSeg: 10, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    animGroup.add(markNamedPart(makeMesh('sack_mouth_collar', collarGeo, matCloth)));
    collarGeo.dispose();

    const baseGuardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.05, 0],
        [L.rBelly * 0.99, L.bodyH * 0.14],
        [L.rBelly * 1.02, L.bodyH * 0.20],
        [L.rBelly * 0.95, L.bodyH * 0.21],
        [0, 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('sack_leather_base', baseGuardGeo, matLeather)));
    baseGuardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.26;
        const rRiv = evalOuterR(L.bodyH * 0.17) + 0.005 * S;
        const riv = makeMesh(`sack_base_rivet_${i + 1}`, rivetGeo, matGold);
        riv.position.set(Math.cos(a) * rRiv, L.bodyH * 0.17, Math.sin(a) * rRiv);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    for (let ringIdx = 0; ringIdx < 2; ringIdx++) {
        const yR = L.bodyH - 0.004 * S + ringIdx * 0.015 * S;
        const rLoop = L.rNeck + 0.010 * S + ringIdx * 0.002 * S;
        const pts = [];
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            pts.push([Math.cos(a) * rLoop, yR + Math.sin(a * 3) * 0.002 * S, Math.sin(a) * rLoop]);
        }
        const ropeGeo = makeTaperedTube(pts, 0.0095 * S, 18, 7, { closed: true });
        animGroup.add(markNamedPart(makeMesh(`sack_cinch_rope_${ringIdx + 1}`, ropeGeo, matRope)));
        ropeGeo.dispose();
    }

    const knotAz = 0.42;
    const knotX = Math.sin(knotAz) * (L.rNeck + 0.018 * S);
    const knotZ = Math.cos(knotAz) * (L.rNeck + 0.018 * S);
    const knotGeo = makeSmoothBlob(L.rKnot, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.92, scaleZ: 0.95, seed: 17 });
    const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
    knotMesh.position.set(knotX, L.bodyH + 0.005 * S, knotZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.008 * S, -0.010 * S], [0.007 * S, 0.010 * S], [0, 0.012 * S]
    ], 8));
    for (const [tag, dAz, lenDrop] of [['l', 0.24, 0.095 * S], ['r', -0.20, 0.078 * S]]) {
        const aCord = knotAz + dAz;
        const cordPts = [];
        for (let s = 0; s <= 5; s++) {
            const u = s / 5;
            const yC = L.bodyH - u * lenDrop;
            const rC = Math.max(evalOuterR(yC) + 0.014 * S, L.rNeck + 0.020 * S + u * 0.055 * S);
            cordPts.push([Math.sin(aCord + u * dAz * 0.35) * rC, yC, Math.cos(aCord + u * dAz * 0.35) * rC]);
        }
        const cordGeo = makeTaperedTube(cordPts, [0.0065 * S, 0.0055 * S], 10, 6);
        animGroup.add(makeMesh(`sack_cord_${tag}`, cordGeo, matRope));
        cordGeo.dispose();

        const tipPt = cordPts[cordPts.length - 1];
        const aglet = makeMesh(`sack_aglet_${tag}`, agletGeo, matGold);
        aglet.position.set(tipPt[0], tipPt[1], tipPt[2]);
        animGroup.add(aglet);
    }
    agletGeo.dispose();

    const moundGeo = makeSmoothBlob(L.rCollar * 0.78, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 42
    });
    const moundMesh = markNamedPart(makeMesh('sack_coin_mound', moundGeo, matGold));
    moundMesh.position.set(0, L.yMound, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCoin * 0.92, 0], [L.rCoin, L.coinH * 0.28],
        [L.rCoin, L.coinH * 0.72], [L.rCoin * 0.92, L.coinH], [0, L.coinH]
    ], 14));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.32;
        const rPos = L.rCollar * (0.42 + (i % 2) * 0.18);
        const coin = makeMesh(`sack_top_coin_${i + 1}`, coinGeo, matGold);
        coin.position.set(Math.cos(a) * rPos, L.yMound + 0.022 * S + (i % 3) * 0.007 * S, Math.sin(a) * rPos);
        coin.rotation.set((rand() - 0.5) * 0.65, a, (rand() - 0.5) * 0.65);
        animGroup.add(coin);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.yGemCenter, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.86, 1.32, 0.86);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.18);
    corePivot.add(markNamedPart(makeMesh('sack_crown_gem', gemGeo, matGem)));
    gemGeo.dispose();

    const rFrontPatch = evalOuterR(L.bodyH * 0.44);
    const emblemDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [0.056 * S, -0.006 * S], [0.060 * S, 0.004 * S], [0.054 * S, 0.009 * S], [0, 0.009 * S]
    ], 18));
    emblemDiscGeo.rotateX(Math.PI * 0.5);
    const emblemDisc = markNamedPart(makeMesh('sack_emblem_disc', emblemDiscGeo, matLeather));
    emblemDisc.position.set(0, L.bodyH * 0.44, rFrontPatch - 0.002 * S);
    emblemDisc.rotation.x = -0.10;
    animGroup.add(emblemDisc);
    emblemDiscGeo.dispose();

    mountSurfaceDecal('sack_emblem_decal', emblemDisc, matEmblemDecal, [0.098 * S, 0.098 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const backAz = Math.PI + 0.48;
    const rBackPatch = evalOuterR(L.bodyH * 0.48);
    const patchGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.012 * S, 0.005 * S, 2, 2.3);
    const backPatch = makeMesh('sack_back_patch', patchGeo, matLeather);
    backPatch.position.set(Math.sin(backAz) * (rBackPatch - 0.001 * S), L.bodyH * 0.48, Math.cos(backAz) * (rBackPatch - 0.001 * S));
    backPatch.rotation.set(0.12, backAz, 0.14);
    animGroup.add(backPatch);
    patchGeo.dispose();

    const stitchGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
    for (const [si, sx, sy] of [[1, -0.024, 0.016], [2, 0.024, 0.016], [3, -0.024, -0.016], [4, 0.024, -0.016]]) {
        const st = makeMesh(`sack_back_stitch_${si}`, stitchGeo, matRope);
        st.position.set(sx * S, sy * S, 0.006 * S);
        backPatch.add(st);
    }
    stitchGeo.dispose();

    if (hasSpilledLoot) {
        const spillCoords = [
            [L.rBelly * 0.92, 0, L.rBelly * 0.72, 0],
            [L.rBelly * 0.92, L.coinH * 1.02, L.rBelly * 0.72, 0.4],
            [L.rBelly * 0.62, 0, L.rBelly * 0.98, 0.8],
            [-L.rBelly * 0.84, 0, L.rBelly * 0.78, 1.2],
            [-L.rBelly * 0.84, L.coinH * 1.02, L.rBelly * 0.78, 1.9],
            [L.rBelly * 1.12, 0, L.rBelly * 0.24, 2.4]
        ];
        for (let i = 0; i < spillCoords.length; i++) {
            const [cx, cy, cz, ry] = spillCoords[i];
            const sc = makeMesh(`sack_spilled_coin_${i + 1}`, coinGeo, matGold);
            sc.position.set(cx, cy, cz);
            sc.rotation.y = ry;
            animGroup.add(sc);
        }

        const smallGemRaw = new THREE.OctahedronGeometry(0.020 * S, 0);
        smallGemRaw.scale(1.15, 0.78, 1.15);
        const smallGemGeo = bakeConvexEdgeHighlight(makeFaceted(smallGemRaw), 0.16);
        for (const [gi, gx, gz, gyRot] of [
            [1, L.rBelly * 0.78, L.rBelly * 0.90, 0.45],
            [2, -L.rBelly * 0.66, L.rBelly * 0.96, 1.35]
        ]) {
            const sg = makeMesh(`sack_spilled_gem_${gi}`, smallGemGeo, matGem);
            sg.position.set(gx, 0.015 * S, gz);
            sg.rotation.y = gyRot;
            animGroup.add(sg);
        }
        smallGemGeo.dispose();

        const tagAz = -0.82;
        const maxBellySpanR = Math.max(L.rBelly, evalOuterR(L.bodyH * 0.56)) + 0.014 * S;
        const tagY = L.bodyH * 0.64;
        const tagX = Math.sin(tagAz) * maxBellySpanR;
        const tagZ = Math.cos(tagAz) * maxBellySpanR;

        const tagStrGeo = makeTaperedTube([
            [Math.sin(tagAz) * (L.rNeck + 0.008 * S), L.bodyH + 0.004 * S, Math.cos(tagAz) * (L.rNeck + 0.008 * S)],
            [tagX, tagY + 0.032 * S, tagZ]
        ], 0.0035 * S, 6, 5);
        animGroup.add(makeMesh('sack_tag_string', tagStrGeo, matRope));
        tagStrGeo.dispose();

        const tagGeo = makeRoundedBox(0.048 * S, 0.068 * S, 0.007 * S, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('sack_bounty_tag', tagGeo, matParchment));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0, tagAz, 0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const waxGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.42, seed: 9 });
        const waxMesh = makeMesh('sack_tag_wax_seal', waxGeo, matWax);
        waxMesh.position.set(0, -0.012 * S, 0.005 * S);
        tagMesh.add(waxMesh);
        waxGeo.dispose();
    }
    coinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_treasure_sack_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}