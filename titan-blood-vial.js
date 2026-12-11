// Asset: titan_blood_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Broad-shouldered alchemical war-flask with opaque molten titan blood, floating heart core, forged cage & runic seal.

export const meta = {
    id: 'titan_blood_vial',
    name: 'Titan Blood Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'vial', 'blood', 'titan', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.90, step: 0.05 },
        hasTitanCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Titan Vial',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.76, hasTitanCage: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Blood Sample',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.45, hasTitanCage: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Titan Relic',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasTitanCage: true, hasOrbitRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Awakened Blood Surge',
            values: { rarity: 'epic', accentColor: '#FF2A55', fillRatio: 0.80, hasTitanCage: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Magma Draught',
            values: { rarity: 'epic', accentColor: '#FF6B1A', fillRatio: 0.65, hasTitanCage: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['titan_war_gauntlet', 'alchemist_brewing_stand', 'crimson_soul_lantern', 'obsidian_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.76);
    const hasTitanCage = options.hasTitanCage !== undefined ? Boolean(options.hasTitanCage) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasTitanCage, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { blood: '#A61C3C', ember: '#FF5C77', iron: '#3E4550', brass: '#9EA8B4', cork: '#8F623B', wax: '#8A1C32' },
        epic: { blood: '#B81446', ember: '#FF4F87', iron: '#343944', brass: '#C99846', cork: '#80522D', wax: '#9E1B3B' },
        legendary: { blood: '#C9182B', ember: '#FF7A29', iron: '#2F343D', brass: '#D9A546', cork: '#754826', wax: '#B0182E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const bloodHex = resolveHex(accentColor, pal.blood);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        rBelly: 0.142 * S,
        rFoot: 0.094 * S,
        rNeck: 0.048 * S,
        rLip: 0.064 * S,
        bodyH: 0.295 * S,
        neckH: 0.095 * S,
        corkH: 0.064 * S,
        rCore: 0.030 * S,
        rOrbit: 0.192 * S,
        hasTitanCage,
        hasOrbitRing
    });

    const PROFILE_KEYS = [
        [0.00, L.rFoot],
        [0.10, L.rBelly * 0.74],
        [0.28, L.rBelly * 0.86],
        [0.54, L.rBelly],
        [0.74, L.rBelly * 0.93],
        [0.88, L.rBelly * 0.64],
        [1.00, L.rNeck]
    ];

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        for (let i = 0; i < PROFILE_KEYS.length - 1; i++) {
            const [u0, r0] = PROFILE_KEYS[i];
            const [u1, r1] = PROFILE_KEYS[i + 1];
            if (u <= u1) {
                const t = u1 > u0 ? (u - u0) / (u1 - u0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#E6F2FA',
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBlood = makeMat('mat_titan_blood', 'emissive_core', {
        color: bloodHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: bloodHex,
        emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: bloodHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: bloodHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_blood_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.10,
        metalness: 0.04,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.85 : 0.68,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.68,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matIron = makeMat('mat_titan_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_titan_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matLeather = makeMat('mat_leather_cord', 'cloth_accent', {
        color: '#52341F',
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matParchment = makeMat('mat_parchment_tag', 'primary_surface', {
        color: '#E8D5B0',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth'
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.wax,
        roughness: 0.40,
        metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_titan_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6A231E';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#9C2626';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#B81C2E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B1B18';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TITAN', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0 });

    const matSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFD39E';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.moveTo(w * 0.28, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const bHex = rHex(applied.accentColor, p.blood);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_titan_iron) matByName.mat_titan_iron.color.set(p.iron);
        if (matByName.mat_titan_brass) matByName.mat_titan_brass.color.set(p.brass);
        if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_titan_blood) {
            matByName.mat_titan_blood.color.set(bHex);
            setDayEmissive(matByName.mat_titan_blood, bHex, 0.40);
            setNightEmissive(matByName.mat_titan_blood, bHex, 1.45);
        }
        if (matByName.mat_blood_ember) {
            matByName.mat_blood_ember.color.set(eHex);
            setDayEmissive(matByName.mat_blood_ember, eHex, 0.68);
            setNightEmissive(matByName.mat_blood_ember, eHex, 1.85);
        }
    });

    const glassPts = [[0, 0]];
    for (const [u, r] of PROFILE_KEYS) {
        glassPts.push([r, u * L.bodyH]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH * 0.92],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.80, L.bodyH + L.neckH],
        [L.rNeck * 0.80, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let k = 0; k <= 7; k++) {
        const y = liqBotY + (k / 7) * (liqTopY - liqBotY);
        const r = Math.max(0.014 * S, evalOuterR(y) - 0.012 * S);
        liqPts.push([r, y]);
    }
    liqPts.push([Math.max(0.010 * S, evalOuterR(liqTopY) - 0.020 * S), liqTopY - 0.004 * S], [0, liqTopY - 0.005 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('vial_inner_blood', liqGeo, matBlood, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.016 * S, evalOuterR(liqTopY) - 0.013 * S);
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.76, liqTopY - 0.004 * S],
        [rMeniscus, liqTopY - 0.004 * S],
        [rMeniscus, liqTopY + 0.005 * S],
        [rMeniscus * 0.82, liqTopY + 0.003 * S],
        [rMeniscus * 0.76, liqTopY - 0.004 * S]
    ], 18);
    animGroup.add(makeMesh('vial_meniscus_ring', meniscusGeo, matEmber, false));
    meniscusGeo.dispose();

    const coreY = Math.min(liqTopY - L.rCore * 1.15, L.bodyH * 0.48);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, Math.max(liqBotY + L.rCore * 1.2, coreY), 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.85, 1.35, 0.85);
    const coreMesh = makeMesh('vial_titan_heart_core', coreGeo, matEmber, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.036, 0.34, 0.026, 1.0],
        [2, -0.040, 0.56, -0.022, 0.82],
        [3, 0.018, 0.72, -0.034, 0.72],
        [4, -0.024, 0.28, 0.036, 0.90]
    ]) {
        const by = Math.max(liqBotY + 0.020 * S, Math.min(liqTopY - 0.018 * S, L.bodyH * byFrac));
        const bub = makeMesh(`vial_ember_bubble_${bi}`, bubbleGeo, matEmber, false);
        bub.position.set(bx * S, by, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot * 1.10, 0],
        [L.rFoot * 1.14, 0.018 * S],
        [L.rFoot * 1.04, 0.030 * S],
        [L.rFoot * 0.94, 0.030 * S],
        [L.rFoot * 0.90, 0.012 * S],
        [0, 0.010 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('vial_base_plinth', basePlinthGeo, matIron)));
    basePlinthGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.42;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.78, corkBotY],
        [L.rNeck * 1.06, corkTopY - 0.006 * S],
        [L.rNeck * 0.92, corkTopY],
        [0, corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.008 * S],
        [L.rNeck * 1.10, corkTopY - 0.008 * S],
        [L.rNeck * 1.14, corkTopY + 0.008 * S],
        [L.rNeck * 0.76, corkTopY + 0.022 * S],
        [0, corkTopY + 0.024 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('vial_stopper_cap', capGeo, matBrass)));
    capGeo.dispose();

    const pullPts = [];
    const pullCenterY = corkTopY + 0.044 * S;
    const rPull = 0.024 * S;
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        pullPts.push([Math.cos(a) * rPull, pullCenterY + Math.sin(a) * rPull, 0]);
    }
    const pullGeo = makeTaperedTube(pullPts, 0.0065 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('vial_stopper_ring', pullGeo, matIron));
    pullGeo.dispose();

    const collarY0 = L.bodyH + 0.008 * S;
    const collarY1 = L.bodyH + 0.046 * S;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, collarY0],
        [L.rNeck * 1.32, collarY0 + 0.006 * S],
        [L.rNeck * 1.32, collarY1 - 0.006 * S],
        [L.rNeck * 0.96, collarY1]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matIron)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rLip * 1.06, L.bodyH + L.neckH - 0.008 * S],
        [L.rLip * 1.06, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('vial_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const riv = makeMesh(`vial_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rNeck * 1.32, (collarY0 + collarY1) * 0.5, Math.sin(a) * L.rNeck * 1.32);
        animGroup.add(riv);
    }

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.020 * S, 0.005 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`vial_neck_lug_${side}`, lugGeo, matBrass);
        lug.position.set(sgn * (L.rNeck * 1.34), (collarY0 + collarY1) * 0.5, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(L.rNeck * 1.10, L.bodyH + 0.048 * S, L.bodyH + L.neckH - 0.018 * S, {
        turns: 2.5,
        samples: 36,
        thickness: 0.006 * S,
        width: 0.010 * S,
        embed: 0.001 * S,
        profile: 'strap'
    });
    animGroup.add(makeMesh('vial_neck_cord', cordGeo, matLeather));
    cordGeo.dispose();

    if (hasTitanCage) {
        const bandY = L.bodyH * 0.54;
        const rBand = evalOuterR(bandY) + 0.009 * S;
        const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand - 0.004 * S, bandY - 0.016 * S],
            [rBand + 0.008 * S, bandY - 0.012 * S],
            [rBand + 0.008 * S, bandY + 0.012 * S],
            [rBand - 0.004 * S, bandY + 0.016 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('vial_equatorial_band', eqBandGeo, matIron)));
        eqBandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.010 * S);
                const r = (y <= L.bodyH ? evalOuterR(y) : L.rNeck * 1.12) + 0.011 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.009 * S, 0.010 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matIron));
            ribGeo.dispose();

            const clawPts = [
                [c * (L.rFoot * 1.06), 0.014 * S, s * (L.rFoot * 1.06)],
                [c * (evalOuterR(L.bodyH * 0.14) + 0.018 * S), L.bodyH * 0.14, s * (evalOuterR(L.bodyH * 0.14) + 0.018 * S)],
                [c * (evalOuterR(L.bodyH * 0.28) + 0.016 * S), L.bodyH * 0.28, s * (evalOuterR(L.bodyH * 0.28) + 0.016 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.015 * S, 0.012 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const stud = makeMesh(`vial_band_rivet_${i + 1}`, rivetGeo, matBrass);
            stud.position.set(c * (rBand + 0.009 * S), bandY, s * (rBand + 0.009 * S));
            animGroup.add(stud);
        }

        const tagW = 0.064 * S;
        const tagH = 0.082 * S;
        const tagD = 0.010 * S;
        const tagCenterY = L.bodyH * 0.56;
        const tagBotY = tagCenterY - tagH * 0.5;
        const tagTopY = tagCenterY + tagH * 0.5;
        let rMaxSpan = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = tagBotY + (k / 6) * (tagTopY - tagBotY);
            rMaxSpan = Math.max(rMaxSpan, evalOuterR(sampleY));
        }
        const tagZ = rMaxSpan + 0.020 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.0035 * S, 2, 2.3);
        const tagMesh = makeMesh('vial_rune_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('vial_rune_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const tagCordPts = [
            [0, collarY0 + 0.014 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.86, evalOuterR(L.bodyH * 0.86) + 0.026 * S],
            [0, tagTopY - 0.006 * S, tagZ]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('vial_tag_cord', tagCordGeo, matLeather));
        tagCordGeo.dispose();

        const rSeal = 0.019 * S;
        const sealGeo = makeLatheProfile([
            [0, 0],
            [rSeal, 0],
            [rSeal * 1.06, 0.005 * S],
            [rSeal * 0.92, 0.010 * S],
            [0, 0.010 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = makeMesh('vial_wax_seal', sealGeo, matWax);
        sealMesh.position.set(0, tagTopY - 0.004 * S, tagZ + tagD * 0.5 + 0.001 * S);
        animGroup.add(markNamedPart(sealMesh));
        sealGeo.dispose();

        mountSurfaceDecal('vial_wax_seal_emblem', sealMesh, matSealDecal, [rSeal * 1.55, rSeal * 1.55], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const claspPts = [
            [0, collarY0 + 0.014 * S, -(L.rNeck * 1.22)],
            [0, L.bodyH * 0.78, -(evalOuterR(L.bodyH * 0.78) + 0.024 * S)],
            [0, bandY, -(rBand + 0.006 * S)]
        ];
        const claspGeo = makeTaperedTube(claspPts, [0.009 * S, 0.011 * S, 0.010 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh('vial_back_belt_clasp', claspGeo, matBrass));
        claspGeo.dispose();
    }

    rivetGeo.dispose();

    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.54, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });
        const ringBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbit, -0.010 * S],
            [L.rOrbit + 0.012 * S, -0.007 * S],
            [L.rOrbit + 0.012 * S, 0.007 * S],
            [L.rOrbit, 0.010 * S],
            [L.rOrbit, -0.010 * S]
        ], 24));
        const ringBandMesh = makeMesh('vial_orbit_ring_band', ringBandGeo, matBrass);
        ringBandMesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ringBandMesh));
        ringBandGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const pip = makeMesh(`vial_orbit_pip_${i + 1}`, pipGeo, matEmber, false);
            pip.position.set(Math.cos(a) * (L.rOrbit + 0.014 * S), 0, Math.sin(a) * (L.rOrbit + 0.014 * S));
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_titan_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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