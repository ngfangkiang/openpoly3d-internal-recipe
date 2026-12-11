// Asset: tonic_elixir_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase

export const meta = {
    id: 'tonic_elixir_bottle',
    name: 'Tonic Elixir Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['tonic', 'elixir', 'bottle', 'potion', 'alchemy', 'apothecary', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasApothecaryHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Tonic Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, bodyHeight: 0.30, hasApothecaryHarness: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Apothecary Vial',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.46, bodyHeight: 0.24, hasApothecaryHarness: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Royal Panacea',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.38, hasApothecaryHarness: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Night Tonic',
            values: { rarity: 'rare', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.32, hasApothecaryHarness: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.66, bodyHeight: 0.34, hasApothecaryHarness: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alchemist_mortar_pestle', 'herbal_poultice_pouch', 'crystal_mana_phial', 'apothecary_scroll_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeightRaw = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
    const hasApothecaryHarness = options.hasApothecaryHarness !== undefined ? Boolean(options.hasApothecaryHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight: bodyHeightRaw, hasApothecaryHarness, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { liquid: '#3B9E62', meniscus: '#7AE5A1', brass: '#8E99A8', leather: '#6B4C32', cork: '#9C6B3F', wax: '#B84A39' },
        rare: { liquid: '#2F81F7', meniscus: '#7CC0FF', brass: '#B8C4D0', leather: '#4B3A2C', cork: '#8F6138', wax: '#2F5FA8' },
        epic: { liquid: '#1FC98E', meniscus: '#7CF7C9', brass: '#D4A24C', leather: '#5A3A22', cork: '#8B5A32', wax: '#C93B4B' },
        legendary: { liquid: '#FF9E2C', meniscus: '#FFE08A', brass: '#E6B84C', leather: '#4A251B', cork: '#7A4A28', wax: '#9E1F3B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const meniscusHex = accentColor ? liqHex : pal.meniscus;

    const bodyH = bodyHeightRaw * S;
    const neckH = 0.098 * S;
    const rBelly = 0.142 * S;
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (bodyH - 0.032 * S) * fillRatio;

    const L = strictLayout({
        S,
        bodyH,
        neckH,
        rFoot: rBelly * 0.68,
        rBelly,
        rWaist: rBelly * 0.78,
        rShoulder: rBelly * 0.86,
        rNeck: 0.044 * S,
        rLip: 0.058 * S,
        waistY: bodyH * 0.62,
        shoulderY: bodyH * 0.82,
        liqBotY,
        liqTopY,
        coreY: liqBotY + (liqTopY - liqBotY) * 0.48,
        corkBotY: bodyH + neckH * 0.36,
        corkTopY: bodyH + neckH + 0.066 * S,
        rSeal: 0.022 * S
    });

    const matGlass = makeMat('mat_tonic_glass', 'glass_clear', {
        color: '#DCF5FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_tonic_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_tonic_meniscus', 'emissive_core', {
        color: meniscusHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: meniscusHex,
        emissiveIntensity: nightMode ? 1.55 : 0.44,
        dayEmissive: meniscusHex,
        dayEmissiveIntensity: 0.44,
        nightEmissive: meniscusHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCork = makeMat('mat_tonic_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_tonic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLeather = makeMat('mat_tonic_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matParchment = makeMat('mat_tonic_parchment', 'primary_surface', {
        color: '#F3E5C8',
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matWax = makeMat('mat_tonic_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.38,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const matLabelDecal = makeCanvasDecal('mat_tonic_label_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F6E8CC';
        ctx.fillRect(10, 10, w - 20, h - 20);

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 4;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 48, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? 34 : 14;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.34 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#4A2E18';
        ctx.font = 'bold 58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TONIC', w * 0.5, h * 0.62, w - 110);

        ctx.fillStyle = '#7A4F2B';
        ctx.font = 'bold 34px serif';
        ctx.fillText('ELIXIR NO. IV', w * 0.5, h * 0.77, w - 120);

        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(86, h * 0.86);
        ctx.lineTo(w - 86, h * 0.86);
        ctx.stroke();
    }, { size: 512, transparent: true, roughness: 0.78, metalness: 0.0 });

    const matSealDecal = makeCanvasDecal('mat_tonic_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F7D27A';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F7D27A';
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6;
            const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        const m = applied.accentColor ? g : p.meniscus;
        if (matByName.mat_tonic_brass) matByName.mat_tonic_brass.color.set(p.brass);
        if (matByName.mat_tonic_leather) matByName.mat_tonic_leather.color.set(p.leather);
        if (matByName.mat_tonic_cork) matByName.mat_tonic_cork.color.set(p.cork);
        if (matByName.mat_tonic_wax) matByName.mat_tonic_wax.color.set(p.wax);
        if (matByName.mat_tonic_liquid) {
            matByName.mat_tonic_liquid.color.set(g);
            setDayEmissive(matByName.mat_tonic_liquid, g, 0.32);
            setNightEmissive(matByName.mat_tonic_liquid, g, 1.35);
        }
        if (matByName.mat_tonic_meniscus) {
            matByName.mat_tonic_meniscus.color.set(m);
            setDayEmissive(matByName.mat_tonic_meniscus, m, 0.44);
            setNightEmissive(matByName.mat_tonic_meniscus, m, 1.55);
        }
    });

    const outerCurve = [
        [L.rFoot, 0],
        [L.rBelly * 0.94, L.bodyH * 0.16],
        [L.rBelly, L.bodyH * 0.36],
        [L.rWaist, L.waistY],
        [L.rShoulder, L.shoulderY],
        [L.rNeck * 1.18, L.bodyH * 0.96],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.78],
        [L.rLip, L.bodyH + L.neckH]
    ];

    const evalOuterR = (y) => {
        if (y <= outerCurve[0][1]) return outerCurve[0][0];
        for (let i = 1; i < outerCurve.length; i++) {
            const [r0, y0] = outerCurve[i - 1];
            const [r1, y1] = outerCurve[i];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return outerCurve[outerCurve.length - 1][0];
    };

    const glassProfile = [
        [0, 0],
        ...outerCurve,
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.18],
        [0, L.bodyH + L.neckH * 0.18]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 22);
    animGroup.add(markNamedPart(makeMesh('tonic_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqProfile = [[0, L.liqBotY]];
    const liqSteps = 7;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        const r = evalOuterR(y) * (i === 0 ? 0.78 : 0.85);
        liqProfile.push([r, y]);
    }
    liqProfile.push([0, L.liqTopY - 0.004 * S]);
    const liqGeo = makeLatheProfile(liqProfile, 18);
    animGroup.add(markNamedPart(makeMesh('tonic_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(L.liqTopY) * 0.84;
    const meniscusGeo = makeLatheProfile([
        [0, L.liqTopY - 0.004 * S],
        [rMeniscus * 0.76, L.liqTopY - 0.002 * S],
        [rMeniscus, L.liqTopY + 0.004 * S],
        [rMeniscus * 0.90, L.liqTopY + 0.005 * S],
        [0, L.liqTopY - 0.001 * S]
    ], 18);
    animGroup.add(makeMesh('tonic_meniscus_ring', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    coreGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(markNamedPart(makeMesh('tonic_essence_core', coreGeo, matMeniscus, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [idx, bx, byFrac, bz, bScale] of [
        [1, 0.036, 0.24, 0.028, 1.05],
        [2, -0.042, 0.42, -0.024, 0.88],
        [3, 0.022, 0.64, -0.034, 0.76],
        [4, -0.026, 0.76, 0.030, 0.66],
        [5, 0.044, 0.50, 0.012, 0.80]
    ]) {
        const by = Math.min(L.liqTopY - 0.018 * S, L.liqBotY + (L.liqTopY - L.liqBotY) * byFrac);
        const maxBubR = Math.max(0.01 * S, evalOuterR(by) * 0.68);
        const dx = bx * S;
        const dz = bz * S;
        const dist = Math.hypot(dx, dz) || 1;
        const clampK = dist > maxBubR ? maxBubR / dist : 1;
        const bub = makeMesh(`tonic_bubble_${idx}`, bubbleGeo, matMeniscus, false);
        bub.position.set(dx * clampK, by, dz * clampK);
        bub.scale.setScalar(bScale);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.corkBotY],
        [L.rNeck * 0.78, L.corkBotY],
        [L.rNeck * 0.92, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.12, L.corkTopY - 0.012 * S],
        [L.rNeck * 1.04, L.corkTopY],
        [0, L.corkTopY + 0.005 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('tonic_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.002 * S],
        [L.rNeck * 0.82, L.corkTopY - 0.002 * S],
        [L.rNeck * 0.86, L.corkTopY + 0.010 * S],
        [L.rNeck * 0.52, L.corkTopY + 0.018 * S],
        [0, L.corkTopY + 0.020 * S]
    ], 14));
    animGroup.add(makeMesh('tonic_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const pullRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 16));
    const pullRing = makeMesh('tonic_cork_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, L.corkTopY + 0.032 * S, 0);
    animGroup.add(pullRing);
    pullRingGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rLip + 0.006 * S, L.bodyH + L.neckH - 0.008 * S],
        [L.rLip + 0.006 * S, L.bodyH + L.neckH + 0.006 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.006 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('tonic_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.32, L.bodyH + 0.012 * S],
        [L.rNeck * 1.32, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S],
        [L.rNeck * 0.96, L.bodyH + 0.006 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('tonic_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`tonic_neck_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.32, L.bodyH + 0.028 * S, Math.sin(ang) * L.rNeck * 1.32);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot + 0.014 * S, 0],
        [L.rFoot + 0.018 * S, 0.014 * S],
        [L.rFoot + 0.008 * S, 0.028 * S],
        [L.rFoot - 0.006 * S, 0.028 * S],
        [L.rFoot - 0.006 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('tonic_base_plinth', basePlinthGeo, matBrass)));
    basePlinthGeo.dispose();

    for (const [di, angDeg, dripLen] of [
        [1, 32, 0.042],
        [2, 160, 0.036],
        [3, -112, 0.048]
    ]) {
        const ang = (angDeg * Math.PI) / 180;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const yTop = L.bodyH + L.neckH + 0.004 * S;
        const yBot = yTop - dripLen * S;
        const dripPts = [
            [c * (L.rLip + 0.007 * S), yTop, s * (L.rLip + 0.007 * S)],
            [c * (evalOuterR((yTop + yBot) * 0.5) + 0.010 * S), (yTop + yBot) * 0.5, s * (evalOuterR((yTop + yBot) * 0.5) + 0.010 * S)],
            [c * (evalOuterR(yBot) + 0.009 * S), yBot, s * (evalOuterR(yBot) + 0.009 * S)]
        ];
        const dripGeo = makeTaperedTube(dripPts, [0.006 * S, 0.007 * S, 0.009 * S], 8, 6);
        animGroup.add(makeMesh(`tonic_wax_drip_${di}`, dripGeo, matWax));
        dripGeo.dispose();
    }

    if (hasApothecaryHarness) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            const ribSteps = 9;
            for (let k = 0; k <= ribSteps; k++) {
                const y = 0.016 * S + (k / ribSteps) * (L.bodyH + 0.014 * S);
                const r = evalOuterR(y) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`tonic_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const yClaw = 0.030 * S;
            const rClaw = evalOuterR(yClaw) + 0.012 * S;
            const clawGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.4, scaleZ: 0.9, seed: i + 11 });
            const claw = makeMesh(`tonic_base_claw_${i + 1}`, clawGeo, matBrass);
            claw.position.set(c * rClaw, yClaw, s * rClaw);
            animGroup.add(claw);
            clawGeo.dispose();
        }

        const rBandBot = evalOuterR(L.waistY - 0.022 * S) + 0.005 * S;
        const rBandMid = evalOuterR(L.waistY) + 0.006 * S;
        const rBandTop = evalOuterR(L.waistY + 0.022 * S) + 0.005 * S;
        const leatherBandGeo = makeLatheProfile([
            [rBandBot - 0.003 * S, L.waistY - 0.022 * S],
            [rBandBot + 0.007 * S, L.waistY - 0.020 * S],
            [rBandMid + 0.008 * S, L.waistY],
            [rBandTop + 0.007 * S, L.waistY + 0.020 * S],
            [rBandTop - 0.003 * S, L.waistY + 0.022 * S],
            [rBandBot - 0.003 * S, L.waistY - 0.022 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('tonic_leather_band', leatherBandGeo, matLeather)));
        leatherBandGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.3));
        const buckle = makeMesh('tonic_rear_buckle', buckleGeo, matBrass);
        buckle.position.set(0, L.waistY, -(rBandMid + 0.011 * S));
        animGroup.add(buckle);
        buckleGeo.dispose();

        const tagW = 0.084 * S;
        const tagH = 0.106 * S;
        const tagD = 0.012 * S;
        const tagCenterY = L.bodyH * 0.48;
        const tagBotY = tagCenterY - tagH * 0.5;
        const tagTopY = tagCenterY + tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const sy = tagBotY + (k / 8) * (tagTopY - tagBotY);
            const sr = evalOuterR(sy);
            if (sr > maxSpanR) maxSpanR = sr;
        }
        const tagZ = maxSpanR + 0.016 * S + tagD * 0.5;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('tonic_front_label', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('tonic_label_decal', tagMesh, matLabelDecal, [tagW * 0.90, tagH * 0.90], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const cordYTop = L.bodyH + 0.028 * S;
        const cordZTop = L.rNeck * 1.32 + 0.006 * S;
        const cordPts = [
            [0, cordYTop, cordZTop],
            [0, L.shoulderY, evalOuterR(L.shoulderY) + 0.024 * S],
            [0, tagTopY + 0.012 * S, tagZ],
            [0, tagTopY - 0.008 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 10, 6);
        animGroup.add(makeMesh('tonic_twine_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, 0],
            [L.rSeal, 0],
            [L.rSeal * 1.06, 0.005 * S],
            [L.rSeal * 0.92, 0.010 * S],
            [0, 0.010 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('tonic_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, cordYTop, cordZTop + 0.002 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('tonic_wax_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tonic_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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