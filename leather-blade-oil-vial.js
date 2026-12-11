// Asset: leather_blade_oil_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ranger-grade glass blade oil vial wrapped in a stitched leather harness with brass hardware, wax seal, and hanging oil tag.

export const meta = {
    id: 'leather_blade_oil_vial',
    name: 'Leather Blade Oil Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'weapon_coating_oil'],
    sceneTags: ['oil', 'vial', 'leather', 'ranger', 'assassin', 'alchemy', 'blade_oil', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        oilType: { type: 'select', group: 'style', default: 'viper_venom', options: ['viper_venom', 'ember_oil', 'silver_bane', 'shadow_ichor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.88, step: 0.08 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.07 },
        hasLeatherHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 }
    },
    presets: {
        default_hero: { label: 'Viper Blade Oil', values: { oilType: 'viper_venom', accentColor: '', fillRatio: 0.74, bodyHeight: 1.0, hasLeatherHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Silver Vial', values: { oilType: 'silver_bane', accentColor: '', fillRatio: 0.48, bodyHeight: 0.88, hasLeatherHarness: false, nightMode: false, scale: 0.84 } },
        grand_max: { label: 'Grand Ember Flask', values: { oilType: 'ember_oil', accentColor: '', fillRatio: 0.86, bodyHeight: 1.14, hasLeatherHarness: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Venom Brew', values: { oilType: 'viper_venom', accentColor: '#2EE67A', fillRatio: 0.78, bodyHeight: 1.02, hasLeatherHarness: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Bare Shadow Ichor', values: { oilType: 'shadow_ichor', accentColor: '#A371F7', fillRatio: 0.66, bodyHeight: 1.08, hasLeatherHarness: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['whetstone_sharpening_kit', 'ranger_leather_belt_pouch', 'alchemical_poison_dagger', 'wax_sealed_herb_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const oilType = pick(options.oilType, ['viper_venom', 'ember_oil', 'silver_bane', 'shadow_ichor'], 'viper_venom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.88, 1.16, 1.0);
    const hasLeatherHarness = options.hasLeatherHarness !== undefined ? Boolean(options.hasLeatherHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.24, 1.0);

    setAppliedOptions({ oilType, accentColor, fillRatio, bodyHeight, hasLeatherHarness, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: oilType === 'shadow_ichor' ? 'epic' : oilType === 'ember_oil' ? 'legendary' : 'rare',
        hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        viper_venom: { oil: '#2F9E5B', nightOil: '#32F57E', leather: '#5A3A22', leatherDark: '#3E2615', brass: '#D4A24C', wax: '#B8333D', cork: '#946238', parchment: '#EFE3C8' },
        ember_oil: { oil: '#E86A24', nightOil: '#FF9E2C', leather: '#4D2C1B', leatherDark: '#331B0F', brass: '#DFAD52', wax: '#9E2A2B', cork: '#8A5930', parchment: '#F2E5C9' },
        silver_bane: { oil: '#6EB5D9', nightOil: '#4BE8FF', leather: '#474A54', leatherDark: '#2E313A', brass: '#C2CCD6', wax: '#2F5FA8', cork: '#8C6340', parchment: '#ECEAE2' },
        shadow_ichor: { oil: '#7C4DFF', nightOil: '#B388FF', leather: '#3B2B3F', leatherDark: '#261A29', brass: '#C9A255', wax: '#7A2458', cork: '#7D5132', parchment: '#E8DFCF' }
    };
    const pal = PALETTES[oilType] || PALETTES.viper_venom;
    const oilHex = resolveHex(accentColor, pal.oil);
    const nightOilHex = resolveHex(accentColor, pal.nightOil);

    const L = strictLayout({
        S,
        bodyHeight,
        hasLeatherHarness,
        rBase: 0.092 * S,
        rBelly: 0.128 * S,
        rShoulder: 0.114 * S,
        rNeck: 0.044 * S,
        bodyH: 0.275 * S * bodyHeight,
        neckH: 0.092 * S,
        corkProtrudeH: 0.062 * S,
        liqBotY: 0.015 * S
    });

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8EEF5',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matOil = makeMat('mat_vial_oil', 'emissive_core', {
        color: oilHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: nightMode ? nightOilHex : oilHex,
        emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: oilHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: nightOilHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matLeather = makeMat('mat_vial_leather', 'primary_surface', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matLeatherDark = makeMat('mat_vial_leather_dark', 'secondary_trim', {
        color: pal.leatherDark,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_vial_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matWax = makeMat('mat_vial_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matParchment = makeMat('mat_vial_parchment', 'cloth_accent', {
        color: pal.parchment,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });

    const decalSealMat = makeCanvasDecal('mat_vial_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C97D';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF2D6';
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.68);
        ctx.lineTo(w * 0.68, h * 0.32);
        ctx.moveTo(w * 0.68, h * 0.68);
        ctx.lineTo(w * 0.32, h * 0.32);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    const decalTagMat = makeCanvasDecal('mat_vial_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.fillStyle = '#3E2615';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.42, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = oilHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3E2615';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BLADE', w * 0.5, h * 0.80, w * 0.74);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('OIL', w * 0.5, h * 0.90, w * 0.74);
    }, { width: 256, height: 320, roughness: 0.80, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.oilType] || PALETTES.viper_venom;
        const dayHex = rHex(applied.accentColor, p.oil);
        const ngtHex = rHex(applied.accentColor, p.nightOil);
        if (matByName.mat_vial_leather) matByName.mat_vial_leather.color.set(p.leather);
        if (matByName.mat_vial_leather_dark) matByName.mat_vial_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_vial_brass) matByName.mat_vial_brass.color.set(p.brass);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
        if (matByName.mat_vial_parchment) matByName.mat_vial_parchment.color.set(p.parchment);
        if (matByName.mat_vial_oil) {
            matByName.mat_vial_oil.color.set(dayHex);
            setDayEmissive(matByName.mat_vial_oil, dayHex, 0.28);
            setNightEmissive(matByName.mat_vial_oil, ngtHex, 1.25);
        }
    });

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y < L.bodyH) {
            const u = y / L.bodyH;
            if (u < 0.14) {
                const t = u / 0.14;
                return L.rBase + (L.rBelly * 0.96 - L.rBase) * Math.sin(t * Math.PI * 0.5);
            }
            if (u < 0.62) {
                const t = (u - 0.14) / 0.48;
                return L.rBelly * 0.96 + (L.rBelly - L.rBelly * 0.96) * Math.sin(t * Math.PI);
            }
            const t = (u - 0.62) / 0.38;
            const s = t * t * (3 - 2 * t);
            return L.rBelly * 0.96 * (1 - s) + L.rNeck * s;
        }
        const v = Math.min(1, (y - L.bodyH) / L.neckH);
        if (v > 0.78) {
            const f = (v - 0.78) / 0.22;
            return L.rNeck + L.rNeck * 0.24 * Math.sin(f * Math.PI * 0.5);
        }
        return L.rNeck;
    };

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqTopY = L.liqBotY + (L.bodyH * 0.90 - L.liqBotY) * fillRatio;
    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = L.liqBotY + (i / 10) * (liqTopY - L.liqBotY);
        liqPts.push([evalOuterR(y) * 0.85, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('vial_oil_liquid', liqGeo, matOil, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.84;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY - 0.002 * S],
        [rMeniscus * 1.02, liqTopY + 0.006 * S],
        [rMeniscus * 0.78, liqTopY + 0.002 * S],
        [0, liqTopY + 0.001 * S]
    ], 18);
    animGroup.add(makeMesh('vial_oil_meniscus', meniscusGeo, matOil, false));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [idx, bx, byFrac, bz, bScale] of [
        [1, 0.028, 0.36, 0.022, 1.0],
        [2, -0.030, 0.56, -0.020, 0.84],
        [3, 0.014, 0.72, -0.026, 0.72]
    ]) {
        const bub = makeMesh(`vial_oil_bubble_${idx}`, bubbleGeo, matOil, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.018 * S, L.bodyH * byFrac), bz * S);
        bub.scale.setScalar(bScale);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.012 * S],
        [L.rNeck * 1.08, L.bodyH + L.neckH + L.corkProtrudeH],
        [L.rNeck * 0.96, L.bodyH + L.neckH + L.corkProtrudeH + 0.008 * S],
        [0, L.bodyH + L.neckH + L.corkProtrudeH + 0.008 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkTopY = L.bodyH + L.neckH + L.corkProtrudeH + 0.006 * S;
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.86, corkTopY - 0.004 * S],
        [L.rNeck * 0.92, corkTopY + 0.010 * S],
        [L.rNeck * 0.62, corkTopY + 0.018 * S],
        [0, corkTopY + 0.018 * S]
    ], 12));
    animGroup.add(makeMesh('vial_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const pullPts = [];
    const rPull = 0.018 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        pullPts.push([Math.cos(a) * rPull, corkTopY + 0.016 * S + rPull + Math.sin(a) * rPull, 0]);
    }
    const pullRingGeo = makeTaperedTube(pullPts, 0.0045 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('vial_cork_pull_ring', pullRingGeo, matBrass));
    pullRingGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.08, 0],
        [L.rBase * 1.12, 0.020 * S],
        [L.rBase * 0.96, 0.022 * S],
        [0, 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('vial_base_foot_ring', footRingGeo, matBrass)));
    footRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.010 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.048 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('vial_neck_brass_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.012 * S],
        [L.rNeck * 1.32, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.32, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.92, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('vial_lip_band', lipBandGeo, matBrass));
    lipBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`vial_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(riv);
    }

    const ySeal = L.bodyH + 0.029 * S;
    const waxSealGeo = makeLatheProfile([
        [0, -0.006 * S],
        [0.026 * S, -0.006 * S],
        [0.028 * S, 0.005 * S],
        [0.022 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 14);
    waxSealGeo.rotateX(Math.PI * 0.5);
    const waxSealMesh = markNamedPart(makeMesh('vial_wax_seal_disc', waxSealGeo, matWax));
    waxSealMesh.position.set(0, ySeal, L.rNeck * 1.26 + 0.004 * S);
    animGroup.add(waxSealMesh);
    waxSealGeo.dispose();
    mountSurfaceDecal('vial_seal_decal', waxSealMesh, decalSealMat, [0.044 * S, 0.044 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0035 * S,
        conformToSurface: 'auto'
    });

    if (hasLeatherHarness) {
        const cupTopY = L.bodyH * 0.34;
        const cupPts = [[0, 0.008 * S]];
        for (let i = 0; i <= 6; i++) {
            const y = 0.008 * S + (i / 6) * (cupTopY - 0.008 * S);
            cupPts.push([evalOuterR(y) + 0.013 * S, y]);
        }
        cupPts.push([evalOuterR(cupTopY) + 0.004 * S, cupTopY]);
        for (let i = 6; i >= 0; i--) {
            const y = 0.008 * S + (i / 6) * (cupTopY - 0.008 * S);
            cupPts.push([evalOuterR(y) + 0.004 * S, y]);
        }
        cupPts.push([0, 0.012 * S]);
        const cupGeo = makeLatheProfile(cupPts, 20);
        animGroup.add(markNamedPart(makeMesh('vial_leather_cup', cupGeo, matLeather)));
        cupGeo.dispose();

        const bandBotY = L.bodyH * 0.72;
        const bandTopY = L.bodyH * 0.86;
        const bandPts = [];
        for (let i = 0; i <= 4; i++) {
            const y = bandBotY + (i / 4) * (bandTopY - bandBotY);
            bandPts.push([evalOuterR(y) + 0.014 * S, y]);
        }
        for (let i = 4; i >= 0; i--) {
            const y = bandBotY + (i / 4) * (bandTopY - bandBotY);
            bandPts.push([evalOuterR(y) + 0.004 * S, y]);
        }
        const bandGeo = makeLatheProfile(bandPts, 20);
        animGroup.add(markNamedPart(makeMesh('vial_leather_upper_band', bandGeo, matLeatherDark)));
        bandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const strapPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.022 * S + (k / 8) * (L.bodyH * 0.88 - 0.022 * S);
                const r = evalOuterR(y) + 0.015 * S;
                strapPts.push([c * r, y, s * r]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 12, 6, { profile: 'strap', aspect: 0.45 });
            animGroup.add(makeMesh(`vial_leather_strap_${i + 1}`, strapGeo, matLeatherDark));
            strapGeo.dispose();

            const yBandMid = (bandBotY + bandTopY) * 0.5;
            const rRiv = evalOuterR(yBandMid) + 0.018 * S;
            const sRiv = makeMesh(`vial_strap_rivet_${i + 1}`, rivetGeo, matBrass);
            sRiv.position.set(c * rRiv, yBandMid, s * rRiv);
            animGroup.add(sRiv);
        }

        const yBuckle = (bandBotY + bandTopY) * 0.5;
        const rBuckle = evalOuterR(yBuckle) + 0.018 * S;
        const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const buckleFrame = markNamedPart(makeMesh('vial_front_buckle_frame', buckleFrameGeo, matBrass));
        buckleFrame.position.set(0, yBuckle, rBuckle);
        animGroup.add(buckleFrame);
        buckleFrameGeo.dispose();

        const bucklePinGeo = makeRoundedBox(0.007 * S, 0.028 * S, 0.018 * S, 0.002 * S, 1, 2.2);
        const bucklePin = makeMesh('vial_front_buckle_pin', bucklePinGeo, matBrass);
        bucklePin.position.set(0, yBuckle, rBuckle + 0.002 * S);
        animGroup.add(bucklePin);
        bucklePinGeo.dispose();

        const yLoopMid = L.bodyH * 0.54;
        const rBackTop = evalOuterR(L.bodyH * 0.78) + 0.014 * S;
        const rBackMid = evalOuterR(yLoopMid) + 0.026 * S;
        const rBackBot = evalOuterR(L.bodyH * 0.28) + 0.014 * S;
        const beltLoopPts = [
            [0, L.bodyH * 0.78, -rBackTop],
            [0, L.bodyH * 0.66, -rBackMid],
            [0, yLoopMid, -rBackMid - 0.006 * S],
            [0, L.bodyH * 0.40, -rBackMid],
            [0, L.bodyH * 0.28, -rBackBot]
        ];
        const beltLoopGeo = makeTaperedTube(beltLoopPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.35, widthHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh('vial_back_belt_loop', beltLoopGeo, matLeather)));
        beltLoopGeo.dispose();

        const dRingPts = [];
        const rDRing = 0.022 * S;
        const zDRing = -rBackTop - 0.012 * S;
        const yDRing = L.bodyH * 0.78;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            dRingPts.push([Math.cos(a) * rDRing, yDRing + Math.sin(a) * rDRing, zDRing]);
        }
        const dRingGeo = makeTaperedTube(dRingPts, 0.005 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('vial_back_d_ring', dRingGeo, matBrass));
        dRingGeo.dispose();

        for (const [ri, ry, rz] of [[1, L.bodyH * 0.78, -rBackTop - 0.004 * S], [2, L.bodyH * 0.28, -rBackBot - 0.004 * S]]) {
            const bRiv = makeMesh(`vial_back_rivet_${ri}`, rivetGeo, matBrass);
            bRiv.position.set(0, ry, rz);
            animGroup.add(bRiv);
        }

        const tagH = 0.088 * S;
        const tagW = 0.064 * S;
        const tagThick = 0.009 * S;
        const yTagCenter = L.bodyH * 0.56;
        const yTagBot = yTagCenter - tagH * 0.5;
        const yTagTop = yTagCenter + tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const ySample = yTagBot + (k / 8) * (yTagTop - yTagBot);
            maxSpanR = Math.max(maxSpanR, evalOuterR(ySample));
        }
        const xTag = maxSpanR + 0.022 * S;

        const cordPts = [
            [L.rNeck * 1.18, L.bodyH + 0.030 * S, 0],
            [evalOuterR(L.bodyH * 0.92) + 0.022 * S, L.bodyH * 0.92, 0.004 * S],
            [xTag, yTagTop + 0.012 * S, 0],
            [xTag, yTagTop - 0.006 * S, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6);
        animGroup.add(makeMesh('vial_tag_cord', cordGeo, matLeatherDark));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(tagThick, tagH, tagW, 0.003 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('vial_oil_tag', tagGeo, matParchment));
        tagMesh.position.set(xTag, yTagCenter, 0);
        tagMesh.rotation.z = -0.04 + (rand() - 0.5) * 0.03;
        animGroup.add(tagMesh);
        tagGeo.dispose();
        mountSurfaceDecal('vial_oil_tag_decal', tagMesh, decalTagMat, [tagW * 0.88, tagH * 0.88], {
            face: '+x',
            surfaceOffset: 0.003 * S,
            conformToSurface: 'auto'
        });
    }
    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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