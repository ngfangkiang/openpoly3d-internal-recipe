// Asset: coin_pouch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi leather coin pouch with gathered pleats, rigged drawstring tassel, overflowing gold coins, and merchant wax seal.
export const meta = {
    id: 'coin_pouch',
    name: 'Merchant Coin Pouch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coin', 'pouch', 'gold', 'loot', 'pickup', 'treasure', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouchFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasSpilledCoins: { type: 'boolean', group: 'structure', default: true },
        hasWaxSealTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Merchant Gold Pouch', values: { rarity: 'epic', accentColor: '', pouchFullness: 1.0, hasSpilledCoins: true, hasWaxSealTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Coin Sack', values: { rarity: 'common', accentColor: '', pouchFullness: 0.75, hasSpilledCoins: false, hasWaxSealTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Royal Treasury Sack', values: { rarity: 'legendary', accentColor: '', pouchFullness: 1.25, hasSpilledCoins: true, hasWaxSealTag: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Gilded Night Hoard', values: { rarity: 'epic', accentColor: '#FF9E2C', pouchFullness: 1.05, hasSpilledCoins: true, hasWaxSealTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sapphire Guild Purse', values: { rarity: 'rare', accentColor: '#2F6FD6', pouchFullness: 0.90, hasSpilledCoins: true, hasWaxSealTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'merchant_ledger_scroll', 'ornate_dungeon_key'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeBonePivot, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouchFullness = clamp(options.pouchFullness, 0.75, 1.25, 1.0);
    const hasSpilledCoins = options.hasSpilledCoins !== undefined ? Boolean(options.hasSpilledCoins) : true;
    const hasWaxSealTag = options.hasWaxSealTag !== undefined ? Boolean(options.hasWaxSealTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, pouchFullness, hasSpilledCoins, hasWaxSealTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { leather: '#7E5434', trim: '#52351F', cord: '#DEC496', coin: '#D4A24C', brass: '#9E7B42', seal: '#A8423B', gem: '#FF9E2C' },
        rare: { leather: '#33598E', trim: '#223B5E', cord: '#E8D8B8', coin: '#E2B652', brass: '#B8C4D0', seal: '#2F6FD6', gem: '#00E5FF' },
        epic: { leather: '#7A3E36', trim: '#4E2420', cord: '#EAD2A2', coin: '#E8BC4A', brass: '#C6923A', seal: '#C93B4B', gem: '#FF9E2C' },
        legendary: { leather: '#5C2C4E', trim: '#3A1931', cord: '#F5E2B8', coin: '#F2C94C', brass: '#D4A24C', seal: '#D63856', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);
    const sealHex = resolveHex(accentColor, pal.seal);

    const L = strictLayout({
        S,
        pouchFullness,
        rBelly: 0.155 * S * pouchFullness,
        bodyH: 0.245 * S,
        collarH: 0.072 * S,
        rNeck: 0.068 * S,
        rMouth: 0.098 * S * Math.min(1.12, 0.92 + pouchFullness * 0.12),
        rCoin: 0.032 * S,
        coinH: 0.0085 * S,
        rGem: 0.024 * S
    });

    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_pouch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matCord = makeMat('mat_pouch_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGold = makeMat('mat_coin_gold', 'metal_hardware', {
        color: pal.coin, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: sealHex, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_merchant_tag', 'wood_natural', {
        color: '#F4E6C8', roughness: 0.84, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matGem = makeMat('mat_loot_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('decal_wax_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = '#F5D576';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D576';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.48, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.18, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.18, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - r * 0.42, cy + r * 0.28, r * 0.84, r * 0.12);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    const matTagDecal = makeCanvasDecal('decal_merchant_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#4E2E16';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('500G', w * 0.5, h * 0.44, w * 0.78);
        ctx.fillStyle = '#9C6B3F';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('ROYAL MINT', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.80, metalness: 0.0 });

    const matCoinFaceDecal = makeCanvasDecal('decal_coin_face', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = '#A8741E';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rr = i % 2 === 0 ? r * 0.56 : r * 0.24;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 128, clipCircle: true, roughness: 0.24, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gHex = rHex(applied.accentColor, p.gem);
        const sHex = rHex(applied.accentColor, p.seal);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_pouch_trim) matByName.mat_pouch_trim.color.set(p.trim);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.coin);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(sHex);
        if (matByName.mat_loot_gem) {
            matByName.mat_loot_gem.color.set(gHex);
            setDayEmissive(matByName.mat_loot_gem, gHex, 0.35);
            setNightEmissive(matByName.mat_loot_gem, gHex, 1.45);
        }
    });

    const evalOuterR = (y) => {
        if (y <= L.bodyH) {
            const u = Math.max(0, Math.min(1, y / L.bodyH));
            if (u < 0.14) {
                const k = u / 0.14;
                return L.rBelly * (0.68 + 0.26 * Math.sin(k * Math.PI * 0.5));
            }
            if (u < 0.55) {
                const k = (u - 0.14) / 0.41;
                return L.rBelly * (0.94 + 0.06 * Math.sin(k * Math.PI));
            }
            const k = (u - 0.55) / 0.45;
            const smooth = k * k * (3 - 2 * k);
            return L.rBelly * 0.94 * (1 - smooth) + L.rNeck * smooth;
        }
        const v = Math.max(0, Math.min(1, (y - L.bodyH) / L.collarH));
        return L.rNeck + (L.rMouth - L.rNeck) * Math.pow(v, 0.85);
    };

    const bodyProfile = [
        [0, 0],
        [L.rBelly * 0.68, 0],
        [L.rBelly * 0.88, L.bodyH * 0.09],
        [L.rBelly * 0.99, L.bodyH * 0.28],
        [L.rBelly, L.bodyH * 0.46],
        [L.rBelly * 0.91, L.bodyH * 0.66],
        [L.rBelly * 0.66, L.bodyH * 0.86],
        [L.rNeck, L.bodyH],
        [L.rNeck * 1.06, L.bodyH + L.collarH * 0.26],
        [L.rMouth * 0.96, L.bodyH + L.collarH * 0.72],
        [L.rMouth, L.bodyH + L.collarH],
        [L.rMouth * 0.86, L.bodyH + L.collarH],
        [L.rNeck * 0.84, L.bodyH + L.collarH * 0.15],
        [0, L.bodyH + L.collarH * 0.10]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(22, 14));
    animGroup.add(markNamedPart(makeMesh('pouch_leather_body', bodyGeo, matLeather)));
    bodyGeo.dispose();

    const basePatchGeo = makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.72, 0],
        [L.rBelly * 0.78, 0.018 * S],
        [L.rBelly * 0.70, 0.026 * S],
        [0, 0.020 * S]
    ], lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('pouch_base_patch', basePatchGeo, matTrim)));
    basePatchGeo.dispose();

    const pleatCount = 8;
    for (let i = 0; i < pleatCount; i++) {
        const ang = (i / pleatCount) * Math.PI * 2 + (rand() - 0.5) * 0.10;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = L.bodyH * 0.38 + t * (L.bodyH * 0.62 + L.collarH * 0.94);
            const r = evalOuterR(y) - 0.002 * S;
            pts.push([c * r, y, s * r]);
            const midPinch = Math.abs(y - L.bodyH) < 0.025 * S ? 0.010 * S : 0.016 * S;
            rads.push(t === 0 ? 0.007 * S : t === 5 ? 0.014 * S : midPinch);
        }
        const pleatGeo = makeTaperedTube(pts, rads, lodSeg(10, 6), 6, { profile: 'round' });
        animGroup.add(makeMesh(`pouch_pleat_${i + 1}`, pleatGeo, matLeather));
        pleatGeo.dispose();
    }

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const seamPts = [];
        for (let k = 0; k <= 6; k++) {
            const y = 0.018 * S + (k / 6) * (L.bodyH * 0.86);
            const r = evalOuterR(y) + 0.002 * S;
            seamPts.push([sgn * r, y, 0]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.0085 * S, lodSeg(10, 6), 6, { profile: 'strap', aspect: 0.7 });
        animGroup.add(makeMesh(`pouch_side_seam_${tag}`, seamGeo, matTrim));
        seamGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`pouch_base_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rBelly * 0.76, 0.018 * S, Math.sin(a) * L.rBelly * 0.76);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const cordWrapGeo = wrapRibbonOnSurface(L.rNeck * 1.05, L.bodyH - 0.014 * S, L.bodyH + 0.016 * S, {
        turns: 2.25, samples: 40, thickness: 0.011 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('pouch_drawstring_wrap', cordWrapGeo, matCord)));
    cordWrapGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.3));
    const toggleMesh = markNamedPart(makeMesh('pouch_cinch_toggle', toggleGeo, matBrass));
    toggleMesh.position.set(0, L.bodyH, L.rNeck * 1.14);
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    const maxOuterR = L.rBelly + 0.014 * S;
    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [0.014 * S, L.bodyH - 0.004 * S, L.rNeck * 1.16], {
        role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
    });
    const rCordAnchorZ = L.rNeck * 1.16;
    const tasselPts = [
        [0, 0, 0],
        [0.024 * S, -0.040 * S, Math.max(0.030 * S, (evalOuterR(L.bodyH - 0.040 * S) + 0.012 * S) - rCordAnchorZ)],
        [0.044 * S, -0.095 * S, Math.max(0.055 * S, (evalOuterR(L.bodyH - 0.095 * S) + 0.014 * S) - rCordAnchorZ)],
        [0.056 * S, -0.148 * S, Math.max(0.065 * S, (maxOuterR + 0.008 * S) - rCordAnchorZ)]
    ];
    const tasselRig = makeSkinnedTube('pouch_tassel_cord_r', tasselPts, [0.0068 * S, 0.0065 * S, 0.0062 * S, 0.0055 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 6
    });
    markNamedPart(tasselRig.mesh);

    const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.010 * S, -0.020 * S], [0.011 * S, -0.006 * S], [0.007 * S, 0.004 * S], [0, 0.004 * S]
    ], 10));
    const agletR = makeMesh('pouch_tassel_aglet_r', agletGeo, matGold);
    agletR.position.set(...tasselRig.tipLocalPos);
    tasselRig.tipBone.add(agletR);

    const leftCordPts = [
        [-0.014 * S, L.bodyH - 0.004 * S, L.rNeck * 1.16],
        [-0.038 * S, L.bodyH - 0.042 * S, evalOuterR(L.bodyH - 0.042 * S) + 0.013 * S],
        [-0.056 * S, L.bodyH - 0.092 * S, evalOuterR(L.bodyH - 0.092 * S) + 0.014 * S]
    ];
    const leftCordGeo = makeTaperedTube(leftCordPts, 0.0062 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('pouch_cord_l', leftCordGeo, matCord));
    leftCordGeo.dispose();

    const agletL = makeMesh('pouch_aglet_l', agletGeo, matGold);
    agletL.position.set(...leftCordPts[2]);
    animGroup.add(agletL);
    agletGeo.dispose();

    const backLoopPts = [
        [0, L.bodyH * 0.80, -(evalOuterR(L.bodyH * 0.80) - 0.012 * S)],
        [0, L.bodyH * 0.72, -(evalOuterR(L.bodyH * 0.72) + 0.022 * S)],
        [0, L.bodyH * 0.56, -(evalOuterR(L.bodyH * 0.56) + 0.020 * S)],
        [0, L.bodyH * 0.48, -(evalOuterR(L.bodyH * 0.48) - 0.012 * S)]
    ];
    const backLoopGeo = makeTaperedTube(backLoopPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    animGroup.add(markNamedPart(makeMesh('pouch_belt_loop_back', backLoopGeo, matTrim)));
    backLoopGeo.dispose();

    const dRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14));
    const dRingMesh = makeMesh('pouch_belt_dring_back', dRingGeo, matBrass);
    dRingMesh.position.set(0, L.bodyH * 0.74, -(evalOuterR(L.bodyH * 0.74) + 0.022 * S));
    dRingMesh.rotation.x = Math.PI * 0.18;
    animGroup.add(dRingMesh);
    dRingGeo.dispose();

    const moundGeo = makeLatheProfile([
        [0, L.bodyH + 0.004 * S],
        [L.rMouth * 0.78, L.bodyH + 0.006 * S],
        [L.rMouth * 0.74, L.bodyH + L.collarH * 0.44],
        [L.rMouth * 0.42, L.bodyH + L.collarH * 0.62],
        [0, L.bodyH + L.collarH * 0.66]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('pouch_inner_coin_mound', moundGeo, matGold)));
    moundGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin * 0.92, 0],
        [L.rCoin, L.coinH * 0.25],
        [L.rCoin, L.coinH * 0.75],
        [L.rCoin * 0.92, L.coinH],
        [L.rCoin * 0.78, L.coinH],
        [L.rCoin * 0.75, L.coinH * 0.84],
        [0, L.coinH * 0.84]
    ], lodSeg(14, 10)));

    const mouthCoins = [
        [0.026, 0.48, 0.020, 0.35, 0.20, -0.25],
        [-0.030, 0.50, 0.016, 0.28, -0.45, 0.32],
        [0.008, 0.54, -0.028, -0.38, 0.15, 0.18],
        [-0.022, 0.46, -0.026, -0.25, 0.60, -0.35],
        [0.042, 0.40, -0.006, 0.12, 0.40, -0.52],
        [-0.040, 0.42, 0.004, -0.18, -0.30, 0.48],
        [0.002, 0.56, 0.032, 0.46, 0.08, -0.10]
    ];
    mouthCoins.forEach(([ox, yFrac, oz, rx, ry, rz], idx) => {
        const cm = makeMesh(`pouch_mouth_coin_${idx + 1}`, coinGeo, matGold);
        cm.position.set(ox * S, L.bodyH + L.collarH * yFrac, oz * S);
        cm.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
        animGroup.add(cm);
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH + L.collarH * 0.76, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('pouch_core_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.92, 1.18, 0.92);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (hasWaxSealTag) {
        const sealY = L.bodyH * 0.46;
        const sealZ = evalOuterR(sealY) - 0.003 * S;
        const waxGroup = makeGroup('pouch_wax_seal_group');
        waxGroup.position.set(0, sealY, sealZ);
        waxGroup.rotation.x = Math.PI * 0.5;
        animGroup.add(waxGroup);

        const waxGeo = makeLatheProfile([
            [0, 0],
            [0.040 * S, 0],
            [0.044 * S, 0.007 * S],
            [0.039 * S, 0.015 * S],
            [0.031 * S, 0.015 * S],
            [0.029 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 16);
        const waxMesh = markNamedPart(makeMesh('pouch_wax_seal', waxGeo, matWax));
        waxGroup.add(waxMesh);
        waxGeo.dispose();

        mountSurfaceDecal('pouch_wax_emblem', waxMesh, matSealDecal, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: waxGroup
        });

        const tagAng = -0.68;
        const tagR = maxOuterR + 0.010 * S;
        const tagY = L.bodyH * 0.62;
        const tagGroup = makeGroup('pouch_merchant_tag_group');
        tagGroup.position.set(Math.sin(tagAng) * tagR, tagY, Math.cos(tagAng) * tagR);
        tagGroup.rotation.set(0.10, tagAng, -0.14);
        animGroup.add(tagGroup);

        const tagW = 0.068 * S, tagH = 0.052 * S, tagD = 0.008 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('pouch_merchant_tag', tagGeo, matParchment));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('pouch_tag_label', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.84], {
            face: '+z', surfaceOffset: 0.003 * S, parent: tagGroup
        });

        const tetherPts = [
            [-0.018 * S, L.bodyH - 0.002 * S, L.rNeck * 1.06],
            [Math.sin(tagAng) * (tagR * 0.84), L.bodyH * 0.84, Math.cos(tagAng) * (tagR * 0.84)],
            [Math.sin(tagAng) * tagR, tagY + tagH * 0.45, Math.cos(tagAng) * tagR]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.0038 * S, 8, 5, { profile: 'round' });
        animGroup.add(makeMesh('pouch_tag_tether', tetherGeo, matCord));
        tetherGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0026 * S, 6, 12);
        const eyelet = makeMesh('pouch_tag_eyelet', ringGeo, matBrass);
        eyelet.position.set(0, tagH * 0.46, 0);
        tagGroup.add(eyelet);
        ringGeo.dispose();
    }

    if (hasSpilledCoins) {
        const stackBaseR = L.rBelly + L.rCoin * 1.18;
        const stacks = [
            { x: stackBaseR * 0.78, z: stackBaseR * 0.68, count: 3, tag: 'a' },
            { x: -stackBaseR * 0.82, z: -stackBaseR * 0.56, count: 2, tag: 'b' }
        ];
        for (const st of stacks) {
            for (let k = 0; k < st.count; k++) {
                const cm = makeMesh(`spilled_stack_${st.tag}_${k + 1}`, coinGeo, matGold);
                const jitterX = k === 0 ? 0 : (rand() - 0.5) * 0.006 * S;
                const jitterZ = k === 0 ? 0 : (rand() - 0.5) * 0.006 * S;
                cm.position.set(st.x + jitterX, k * L.coinH, st.z + jitterZ);
                cm.rotation.y = rand() * Math.PI * 2;
                animGroup.add(cm);
                if (k === st.count - 1) {
                    mountSurfaceDecal(`spilled_stack_${st.tag}_crest`, cm, matCoinFaceDecal, [L.rCoin * 1.55, L.rCoin * 1.55], {
                        face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: animGroup
                    });
                }
            }
        }

        const singles = [
            [stackBaseR * 0.22, stackBaseR * 1.04],
            [-stackBaseR * 0.58, stackBaseR * 0.90],
            [stackBaseR * 1.06, -stackBaseR * 0.26],
            [-stackBaseR * 0.14, -stackBaseR * 1.05]
        ];
        singles.forEach(([sx, sz], idx) => {
            const cm = makeMesh(`spilled_coin_flat_${idx + 1}`, coinGeo, matGold);
            cm.position.set(sx, 0, sz);
            cm.rotation.y = rand() * Math.PI * 2;
            animGroup.add(cm);
            if (idx === 0) {
                mountSurfaceDecal('spilled_coin_hero_crest', cm, matCoinFaceDecal, [L.rCoin * 1.55, L.rCoin * 1.55], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: animGroup
                });
            }
        });
    }

    coinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_pouch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}