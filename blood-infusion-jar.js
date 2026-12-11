// Asset: blood_infusion_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Gothic-Alchemical Blood Infusion Jar with Opaque Crimson Liquid, Siphon Core, Rotary Valve, Pressure Gauge & Optional Metal Cage / Infusion Hose

export const meta = {
    id: 'blood_infusion_jar',
    name: 'Blood Infusion Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'medical_infusion'],
    sceneTags: ['blood', 'infusion', 'jar', 'vial', 'potion', 'alchemy', 'gothic', 'medical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variant: { type: 'select', group: 'style', default: 'crimson_vital', options: ['crimson_vital', 'vampiric_royal', 'plague_ichor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.40, max: 0.88, step: 0.06 },
        hasMetalCage: { type: 'boolean', group: 'structure', default: true },
        hasInfusionHose: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Infusion Jar',
            values: { variant: 'crimson_vital', accentColor: '', fillRatio: 0.74, hasMetalCage: true, hasInfusionHose: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Reserve Vial',
            values: { variant: 'crimson_vital', accentColor: '', fillRatio: 0.46, hasMetalCage: false, hasInfusionHose: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sanguine Vessel',
            values: { variant: 'vampiric_royal', accentColor: '', fillRatio: 0.88, hasMetalCage: true, hasInfusionHose: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Transfusion',
            values: { variant: 'vampiric_royal', accentColor: '#FF2A55', fillRatio: 0.78, hasMetalCage: true, hasInfusionHose: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncaged Ichor Flask',
            values: { variant: 'plague_ichor', accentColor: '#4ADE80', fillRatio: 0.64, hasMetalCage: false, hasInfusionHose: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'alchemist_transfusion_stand', 'gothic_apothecary_cabinet', 'crimson_vitality_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variant = pick(options.variant, ['crimson_vital', 'vampiric_royal', 'plague_ichor'], 'crimson_vital');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.88, 0.74);
    const hasMetalCage = options.hasMetalCage !== undefined ? Boolean(options.hasMetalCage) : true;
    const hasInfusionHose = options.hasInfusionHose !== undefined ? Boolean(options.hasInfusionHose) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variant, accentColor, fillRatio, hasMetalCage, hasInfusionHose, nightMode, scale: S });

    const roleRarity = variant === 'vampiric_royal' ? 'legendary' : variant === 'plague_ichor' ? 'rare' : 'epic';
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: roleRarity
    });

    const PALETTES = {
        crimson_vital: {
            blood: '#B8142C',
            core: '#FF3B5C',
            metal: '#C89B4B',
            darkMetal: '#3E444D',
            cork: '#8C5B32',
            hose: '#4A3128',
            parchment: '#EFE3C8',
            wax: '#9E1B2E'
        },
        vampiric_royal: {
            blood: '#8F0D2E',
            core: '#FF2A55',
            metal: '#D8B15A',
            darkMetal: '#2D2838',
            cork: '#6E4528',
            hose: '#3A232E',
            parchment: '#E8DEC8',
            wax: '#6A1448'
        },
        plague_ichor: {
            blood: '#2D8A4E',
            core: '#4ADE80',
            metal: '#94A19A',
            darkMetal: '#343D39',
            cork: '#7A5B3A',
            hose: '#2F3B34',
            parchment: '#E2E0C8',
            wax: '#2A5E3E'
        }
    };
    const pal = PALETTES[variant] || PALETTES.crimson_vital;
    const bloodHex = resolveHex(accentColor, pal.blood);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBase: 0.110 * S,
        rBelly: 0.132 * S,
        rShoulder: 0.120 * S,
        rNeck: 0.068 * S,
        bodyH: 0.255 * S,
        neckH: 0.065 * S,
        lidH: 0.044 * S,
        manifoldH: 0.046 * S,
        rManifold: 0.036 * S,
        valveStemH: 0.036 * S,
        rValve: 0.044 * S,
        rGauge: 0.032 * S,
        gaugeD: 0.022 * S,
        rHose: 0.011 * S,
        plaqueW: 0.088 * S,
        plaqueH: 0.092 * S,
        plaqueD: 0.012 * S,
        liqBotY: 0.018 * S,
        liqTopY: 0.018 * S + (0.255 * S - 0.038 * S) * fillRatio,
        neckTopY: 0.255 * S + 0.065 * S,
        lidTopY: 0.255 * S + 0.065 * S + 0.044 * S,
        manifoldY: 0.255 * S + 0.065 * S + 0.044 * S + 0.023 * S,
        valveY: 0.255 * S + 0.065 * S + 0.044 * S + 0.046 * S,
        coreY: 0.018 * S + (0.255 * S - 0.038 * S) * Math.min(fillRatio * 0.56, 0.48)
    });

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#D6EEF8',
        roughness: 0.09,
        metalness: 0.10,
        transparent: true,
        opacity: 0.40,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBlood = makeMat('mat_jar_blood', 'emissive_core', {
        color: bloodHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: bloodHex,
        emissiveIntensity: nightMode ? 1.15 : 0.26,
        dayEmissive: bloodHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: bloodHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_jar_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matDarkMetal = makeMat('mat_jar_dark_metal', 'secondary_trim', {
        color: pal.darkMetal,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cork'
    });
    const matHose = makeMat('mat_jar_hose', 'cloth_accent', {
        color: pal.hose,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matParchment = makeMat('mat_jar_parchment', 'primary_surface', {
        color: pal.parchment,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matWax = makeMat('mat_jar_wax', 'organic_skin', {
        color: pal.wax,
        roughness: 0.36,
        metalness: 0.04
    });

    const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F3E7CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E2A2A';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#A88246';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        ctx.fillStyle = '#B8142C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.bezierCurveTo(w * 0.64, h * 0.36, w * 0.66, h * 0.52, w * 0.5, h * 0.56);
        ctx.bezierCurveTo(w * 0.34, h * 0.52, w * 0.36, h * 0.36, w * 0.5, h * 0.16);
        ctx.fill();

        ctx.fillStyle = '#FFE4E8';
        ctx.beginPath();
        ctx.ellipse(w * 0.45, h * 0.40, 7, 15, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2B1B1B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('INFUSION', w * 0.5, h * 0.72, w - 56);
        ctx.fillStyle = '#8F1326';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TYPE O-', w * 0.5, h * 0.86, w - 56);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_jar_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F7F0DC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2F2F';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.strokeStyle = '#C92A3E';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, -Math.PI * 0.15, Math.PI * 0.25);
        ctx.stroke();

        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#B8142C' : '#2C2C34';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }

        ctx.strokeStyle = '#B8142C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.28);
        ctx.stroke();

        ctx.fillStyle = '#2B2B30';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4A3F35';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.05,
        nightEmissive: '#FFDFAA',
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variant] || PALETTES.crimson_vital;
        const bHex = rHex(applied.accentColor, p.blood);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
        if (matByName.mat_jar_dark_metal) matByName.mat_jar_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
        if (matByName.mat_jar_hose) matByName.mat_jar_hose.color.set(p.hose);
        if (matByName.mat_jar_parchment) matByName.mat_jar_parchment.color.set(p.parchment);
        if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
        if (matByName.mat_jar_blood) {
            matByName.mat_jar_blood.color.set(bHex);
            setDayEmissive(matByName.mat_jar_blood, bHex, 0.26);
            setNightEmissive(matByName.mat_jar_blood, bHex, 1.15);
        }
        if (matByName.mat_jar_core) {
            matByName.mat_jar_core.color.set(cHex);
            setDayEmissive(matByName.mat_jar_core, cHex, 0.45);
            setNightEmissive(matByName.mat_jar_core, cHex, 1.45);
        }
    });

    // Piecewise-linear outer jar contour matching makeLatheProfile exactly
    const outerProfile = [
        [L.rBase * 0.94, 0.0],
        [L.rBase, 0.018 * S],
        [L.rBelly, 0.068 * S],
        [L.rBelly, 0.178 * S],
        [L.rShoulder, 0.222 * S],
        [L.rNeck, L.bodyH]
    ];
    const evalOuterR = (y) => {
        if (y <= outerProfile[0][1]) return outerProfile[0][0];
        for (let i = 0; i < outerProfile.length - 1; i++) {
            const [r0, y0] = outerProfile[i];
            const [r1, y1] = outerProfile[i + 1];
            if (y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    // 1. Primary Vessel: Outer Glass Jar
    const glassGeo = makeLatheProfile([
        [0, 0],
        ...outerProfile,
        [L.rNeck, L.bodyH + L.neckH * 0.80],
        [L.rNeck * 1.18, L.neckTopY],
        [L.rNeck * 0.84, L.neckTopY],
        [L.rNeck * 0.84, L.bodyH],
        [0, L.bodyH]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Glossy/Emissive Inner Blood Liquid + Meniscus
    const rLiqBot = evalOuterR(L.liqBotY) * 0.84;
    const rLiqMid = L.rBelly * 0.86;
    const rLiqTop = evalOuterR(L.liqTopY) * 0.85;
    const liqPts = [
        [0, L.liqBotY],
        [rLiqBot, L.liqBotY]
    ];
    if (L.liqTopY > 0.072 * S) liqPts.push([rLiqMid, 0.070 * S]);
    if (L.liqTopY > 0.180 * S) liqPts.push([rLiqMid, 0.176 * S]);
    liqPts.push([rLiqTop, L.liqTopY]);
    liqPts.push([rLiqTop * 0.90, L.liqTopY - 0.005 * S]);
    liqPts.push([0, L.liqTopY - 0.006 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('jar_blood_liquid', liqGeo, matBlood, false)));
    liqGeo.dispose();

    const meniscusGeo = new THREE.TorusGeometry(rLiqTop * 0.93, 0.0045 * S, 6, 18);
    const meniscusMesh = makeMesh('jar_blood_meniscus', meniscusGeo, matCore, false);
    meniscusMesh.rotation.x = Math.PI * 0.5;
    meniscusMesh.position.y = L.liqTopY;
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.044, 0.32, 0.036, 1.0],
        [2, -0.048, 0.56, -0.024, 0.82],
        [3, 0.022, 0.74, -0.042, 0.68],
        [4, -0.030, 0.24, 0.048, 0.90]
    ]) {
        const bub = makeMesh(`jar_blood_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S, L.liqBotY + (L.liqTopY - L.liqBotY - 0.014 * S) * byFrac, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 3. Internal Siphon Stem & Suspended Energy Core Pivot
    const siphonGeo = makeLatheProfile([
        [0, L.liqBotY + 0.014 * S],
        [0.012 * S, L.liqBotY + 0.014 * S],
        [0.008 * S, L.liqBotY + 0.036 * S],
        [0.008 * S, L.neckTopY],
        [0, L.neckTopY]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('jar_siphon_tube', siphonGeo, matDarkMetal)));
    siphonGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const coreGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.022 * S, 0],
        [0, 0.026 * S]
    ], 8);
    corePivot.add(markNamedPart(makeMesh('jar_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    // 4. Cork Seal, Heavy Brass Collar, Cap & Top Manifold
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.88, L.neckTopY + 0.006 * S],
        [0, L.neckTopY + 0.006 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('jar_cork_gasket', corkGeo, matCork)));
    corkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.18, L.bodyH + 0.010 * S],
        [L.rNeck * 1.18, L.bodyH + 0.038 * S],
        [L.rNeck * 0.96, L.bodyH + 0.042 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_neck_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.neckTopY - 0.010 * S],
        [L.rNeck * 1.24, L.neckTopY - 0.006 * S],
        [L.rNeck * 1.24, L.neckTopY + 0.006 * S],
        [L.rNeck * 0.86, L.neckTopY + 0.006 * S]
    ], 18));
    animGroup.add(makeMesh('jar_lip_rim', lipGeo, matDarkMetal));
    lipGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckTopY],
        [L.rNeck * 1.28, L.neckTopY],
        [L.rNeck * 1.28, L.neckTopY + L.lidH * 0.65],
        [L.rNeck * 1.12, L.lidTopY],
        [0, L.lidTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_lid_cap', lidGeo, matMetal)));
    lidGeo.dispose();

    const manifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lidTopY - 0.006 * S],
        [L.rManifold * 1.16, L.lidTopY - 0.006 * S],
        [L.rManifold, L.lidTopY + L.manifoldH * 0.45],
        [L.rManifold * 1.08, L.valveY],
        [0, L.valveY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('jar_manifold_hub', manifoldGeo, matDarkMetal)));
    manifoldGeo.dispose();

    // 5. Pressure Gauge Assembly (Front-Right Offset on Manifold)
    const gaugePos = [L.rNeck * 0.72, L.manifoldY + 0.004 * S, L.rManifold * 0.72];
    const gaugeStem = makeStrutBetween(
        'jar_gauge_stem',
        [L.rManifold * 0.55, L.manifoldY, L.rManifold * 0.20],
        gaugePos,
        [0.010 * S, 0.009 * S],
        matMetal,
        { embed: 0.008 * S, radialSeg: 8 }
    );
    animGroup.add(gaugeStem);

    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gaugeD * 0.5],
        [L.rGauge, -L.gaugeD * 0.5],
        [L.rGauge * 1.06, -L.gaugeD * 0.25],
        [L.rGauge * 1.06, L.gaugeD * 0.35],
        [L.rGauge * 0.94, L.gaugeD * 0.5],
        [0, L.gaugeD * 0.5]
    ], 16));
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('jar_gauge_housing', gaugeGeo, matMetal));
    gaugeMesh.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    mountSurfaceDecal(
        'jar_gauge_dial_decal',
        gaugeMesh,
        matGaugeDecal,
        [L.rGauge * 1.62, L.rGauge * 1.62],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045 }
    );

    // 6. Articulated Top Rotary Valve Handwheel
    const valvePivot = mountPivotAtLocal('valve_pivot', animGroup, [0, L.valveY, 0], {
        role: 'rotary_valve',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const stemGeo = makeLatheProfile([
        [0, -0.008 * S],
        [0.013 * S, -0.008 * S],
        [0.011 * S, L.valveStemH],
        [0.015 * S, L.valveStemH + 0.010 * S],
        [0, L.valveStemH + 0.012 * S]
    ], 10);
    valvePivot.add(markNamedPart(makeMesh('jar_valve_stem', stemGeo, matMetal)));
    stemGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.0068 * S, 8, 18);
    const wheelRim = markNamedPart(makeMesh('jar_valve_wheel_rim', wheelRimGeo, matWax));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.y = L.valveStemH;
    valvePivot.add(wheelRim);
    wheelRimGeo.dispose();

    const spoke1 = makeStrutBetween(
        'jar_valve_spoke_1',
        [-L.rValve, L.valveStemH, 0],
        [L.rValve, L.valveStemH, 0],
        0.0048 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6 }
    );
    const spoke2 = makeStrutBetween(
        'jar_valve_spoke_2',
        [0, L.valveStemH, -L.rValve],
        [0, L.valveStemH, L.rValve],
        0.0048 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6 }
    );
    valvePivot.add(spoke1, spoke2);

    // 7. Collar Rivets (4x around neck collar)
    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`jar_collar_stud_${i + 1}`, studGeo, matDarkMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.18, L.bodyH + 0.024 * S, Math.sin(a) * L.rNeck * 1.18);
        animGroup.add(stud);
    }

    // 8. Front Apothecary Label Plaque + Wax Seal (Azimuth 0°, strictly between ±45° ribs)
    const plaqueY = L.bodyH * 0.50;
    const plaqueGeo = makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, 2, 2.3);
    const plaqueMesh = markNamedPart(makeMesh('jar_front_plaque', plaqueGeo, matParchment));
    plaqueMesh.position.set(0, plaqueY, L.rBelly + L.plaqueD * 0.5 - 0.002 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal(
        'jar_front_label_decal',
        plaqueMesh,
        matLabelDecal,
        [L.plaqueW * 0.86, L.plaqueH * 0.86],
        { face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto' }
    );

    const waxGeo = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0],
        [0.019 * S, 0.005 * S],
        [0.014 * S, 0.009 * S],
        [0, 0.008 * S]
    ], 12);
    waxGeo.rotateX(Math.PI * 0.5);
    const waxMesh = makeMesh('jar_wax_seal', waxGeo, matWax);
    waxMesh.position.set(L.plaqueW * 0.34, plaqueY - L.plaqueH * 0.34, L.rBelly + L.plaqueD - 0.001 * S);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    // 9. Optional Protective Metal Cage (Base Ring, Shoulder Band, 4 Curved Ribs & Rear Clasp)
    if (hasMetalCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase * 1.08, 0],
            [L.rBase * 1.12, 0.024 * S],
            [L.rBase * 0.98, 0.026 * S],
            [0, 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_base_ring', footRingGeo, matDarkMetal)));
        footRingGeo.dispose();

        const rShBand = evalOuterR(0.214 * S);
        const shoulderBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rShBand * 0.98, 0.204 * S],
            [rShBand + 0.011 * S, 0.206 * S],
            [rShBand + 0.011 * S, 0.226 * S],
            [rShBand * 0.98, 0.228 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_shoulder_band', shoulderBandGeo, matMetal)));
        shoulderBandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH - 0.022 * S);
                const r = evalOuterR(y) + 0.007 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 1.35 });
            animGroup.add(makeMesh(`jar_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const baseStud = makeMesh(`jar_base_stud_${i + 1}`, studGeo, matMetal);
            baseStud.position.set(c * L.rBase * 1.11, 0.013 * S, s * L.rBase * 1.11);
            animGroup.add(baseStud);
        }

        const rearClaspGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.3);
        const rearClasp = makeMesh('jar_rear_clasp', rearClaspGeo, matDarkMetal);
        rearClasp.position.set(0, 0.216 * S, -(rShBand + 0.012 * S));
        animGroup.add(rearClasp);
        rearClaspGeo.dispose();
    }
    studGeo.dispose();

    // 10. Optional Side Infusion Hose & Brass Clamp Rig
    if (hasInfusionHose) {
        const nozzleEnd = [-(L.rNeck * 1.18), L.manifoldY, -0.012 * S];
        const sideNozzle = makeStrutBetween(
            'jar_infusion_nozzle',
            [-L.rManifold * 0.65, L.manifoldY, -0.006 * S],
            nozzleEnd,
            [0.012 * S, 0.010 * S],
            matMetal,
            { embed: 0.008 * S, radialSeg: 8 }
        );
        animGroup.add(markNamedPart(sideNozzle));

        const rMid = evalOuterR(0.145 * S);
        const rLow = evalOuterR(0.068 * S);
        const hosePts = [
            nozzleEnd,
            [-(L.rNeck * 1.62), L.manifoldY - 0.012 * S, -0.022 * S],
            [-(rMid + 0.044 * S), 0.228 * S, -0.032 * S],
            [-(rMid + 0.048 * S), 0.145 * S, -0.020 * S],
            [-(rLow + 0.036 * S), 0.072 * S, 0.016 * S],
            [-(rLow + 0.016 * S), 0.042 * S, 0.044 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, L.rHose, 20, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('jar_infusion_hose', hoseGeo, matHose)));
        hoseGeo.dispose();

        const midBracket = makeStrutBetween(
            'jar_hose_bracket_mid',
            [-rMid + 0.004 * S, 0.145 * S, -0.018 * S],
            [-(rMid + 0.048 * S), 0.145 * S, -0.020 * S],
            0.008 * S,
            matDarkMetal,
            { embed: 0.006 * S, radialSeg: 8 }
        );
        animGroup.add(midBracket);

        const clampRingGeo = new THREE.TorusGeometry(L.rHose * 1.25, 0.0045 * S, 6, 12);
        const clampRing = makeMesh('jar_hose_clamp_ring', clampRingGeo, matMetal);
        clampRing.rotation.x = Math.PI * 0.5;
        clampRing.position.set(-(rMid + 0.048 * S), 0.145 * S, -0.020 * S);
        animGroup.add(clampRing);
        clampRingGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S],
            [0.004 * S, -0.022 * S],
            [0.013 * S, 0.0],
            [0.015 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 10));
        const tipCap = makeMesh('jar_hose_drip_cap', tipCapGeo, matMetal);
        tipCap.position.set(-(rLow + 0.016 * S), 0.042 * S, 0.044 * S);
        tipCap.rotation.set(0.32, 0, -0.28);
        animGroup.add(tipCap);
        tipCapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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