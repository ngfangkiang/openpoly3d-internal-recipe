// Asset: syringe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi medical syringe pickup with opaque serum core, graduated mL decals, prismatic plunger, optional metal dose-guard frame & translucent safety cap.

export const meta = {
    id: 'syringe',
    name: 'Medical Syringe',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit'],
    sceneTags: ['syringe', 'medical', 'stimpack', 'healing', 'clinic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        serumType: { type: 'select', group: 'style', default: 'bio_cyan', options: ['bio_cyan', 'emerald_heal', 'crimson_stim', 'amber_antidote'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.25, max: 0.90, step: 0.05 },
        hasSafetyCap: { type: 'boolean', group: 'structure', default: false },
        hasMetalFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio-Cyan Clinical Syringe', values: { serumType: 'bio_cyan', accentColor: '', fillRatio: 0.72, hasSafetyCap: false, hasMetalFrame: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Capped Field Dose', values: { serumType: 'emerald_heal', accentColor: '', fillRatio: 0.35, hasSafetyCap: true, hasMetalFrame: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Adrenaline Stim', values: { serumType: 'crimson_stim', accentColor: '', fillRatio: 0.88, hasSafetyCap: false, hasMetalFrame: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Bio-Serum', values: { serumType: 'bio_cyan', accentColor: '#00E5FF', fillRatio: 0.78, hasSafetyCap: true, hasMetalFrame: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Amber Antidote', values: { serumType: 'amber_antidote', accentColor: '#FF9E2C', fillRatio: 0.55, hasSafetyCap: false, hasMetalFrame: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit', 'serum_vial_rack', 'medical_bandage_roll', 'bio_antidote_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const serumType = pick(options.serumType, ['bio_cyan', 'emerald_heal', 'crimson_stim', 'amber_antidote'], 'bio_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.25, 0.90, 0.72);
    const hasSafetyCap = options.hasSafetyCap !== undefined ? Boolean(options.hasSafetyCap) : false;
    const hasMetalFrame = options.hasMetalFrame !== undefined ? Boolean(options.hasMetalFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ serumType, accentColor, fillRatio, hasSafetyCap, hasMetalFrame, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bio_cyan: { serum: '#00C8E8', trim: '#1F96C8', metal: '#B8C4D0', polymer: '#EEF4F8' },
        emerald_heal: { serum: '#2CC978', trim: '#259960', metal: '#BDC8D2', polymer: '#F1F6F3' },
        crimson_stim: { serum: '#E63956', trim: '#C42B45', metal: '#AEB8C4', polymer: '#F4EFEF' },
        amber_antidote: { serum: '#F59A23', trim: '#D47E1A', metal: '#C6B9A2', polymer: '#F6F2EA' }
    };
    const pal = PALETTES[serumType] || PALETTES.bio_cyan;
    const serumHex = resolveHex(accentColor, pal.serum);
    const trimHex = resolveHex(accentColor, pal.trim);

    const barrelLen = 0.24 * S;
    const zBarrelRear = -0.10 * S;
    const zBarrelFront = zBarrelRear + barrelLen;
    const zLiqFront = zBarrelFront - 0.014 * S;
    const chamberLen = barrelLen - 0.036 * S;
    const liqLen = chamberLen * fillRatio;

    const L = strictLayout({
        S,
        yCenter: 0.058 * S,
        rBarrel: 0.046 * S,
        rInner: 0.037 * S,
        rHub: 0.020 * S,
        rNeedle: 0.0055 * S,
        rThumb: 0.044 * S,
        rCap: 0.023 * S,
        barrelLen,
        zBarrelRear,
        zBarrelFront,
        zLiqFront,
        chamberLen,
        liqLen,
        zPistonFront: zLiqFront - liqLen,
        flangeHalfW: 0.088 * S,
        flangeHalfH: 0.058 * S,
        flangeThick: 0.018 * S,
        hubLen: 0.044 * S,
        needleLen: 0.098 * S,
        rodLen: barrelLen * 0.88
    });

    const matGlass = makeMat('mat_syringe_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matCap = makeMat('mat_syringe_cap', 'glass_clear', {
        color: '#D4ECFF', roughness: 0.24, metalness: 0.08,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matSerum = makeMat('mat_syringe_serum', 'emissive_core', {
        color: serumHex, roughness: 0.14, metalness: 0.04,
        emissive: serumHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: serumHex, dayEmissiveIntensity: 0.30,
        nightEmissive: serumHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matPolymer = makeMat('mat_syringe_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.46, metalness: 0.04
    });
    const matTrim = makeMat('mat_syringe_trim', 'secondary_trim', {
        color: trimHex, roughness: 0.38, metalness: 0.10
    });
    const matSteel = makeMat('mat_syringe_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_syringe_rubber', 'secondary_trim', {
        color: '#323944', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.serumType] || PALETTES.bio_cyan;
        const sHex = rHex(applied.accentColor, p.serum);
        const tHex = rHex(applied.accentColor, p.trim);
        if (matByName.mat_syringe_polymer) matByName.mat_syringe_polymer.color.set(p.polymer);
        if (matByName.mat_syringe_steel) matByName.mat_syringe_steel.color.set(p.metal);
        if (matByName.mat_syringe_trim) matByName.mat_syringe_trim.color.set(tHex);
        if (matByName.mat_syringe_serum) {
            matByName.mat_syringe_serum.color.set(sHex);
            setDayEmissive(matByName.mat_syringe_serum, sHex, 0.30);
            setNightEmissive(matByName.mat_syringe_serum, sHex, 1.35);
        }
    });

    const decalScaleMat = makeCanvasDecal('decal_syringe_scale', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.72);
        ctx.lineTo(w - 28, h * 0.72);
        ctx.stroke();

        const ticks = 20;
        for (let i = 0; i <= ticks; i++) {
            const x = 32 + (i / ticks) * (w - 64);
            const isMajor = i % 4 === 0;
            const isMid = i % 2 === 0 && !isMajor;
            const tickH = isMajor ? h * 0.36 : (isMid ? h * 0.24 : h * 0.14);
            ctx.lineWidth = isMajor ? 5 : 3;
            ctx.strokeStyle = i === ticks ? '#DC2626' : '#1E293B';
            ctx.beginPath();
            ctx.moveTo(x, h * 0.72);
            ctx.lineTo(x, h * 0.72 - tickH);
            ctx.stroke();
            if (isMajor) {
                const mlVal = ((ticks - i) / 2).toFixed(0);
                ctx.font = 'bold 24px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillStyle = i === ticks ? '#DC2626' : '#1E293B';
                ctx.fillText(mlVal, x, h * 0.28, 44);
            }
        }
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillStyle = '#0F172A';
        ctx.fillText('mL', w - 26, h * 0.94, 52);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.05 });

    const decalCrossMat = makeCanvasDecal('decal_thumb_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF4F8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#E11D48';
        const armW = w * 0.18;
        const armL = w * 0.54;
        ctx.fillRect((w - armW) * 0.5, (h - armL) * 0.5, armW, armL);
        ctx.fillRect((w - armL) * 0.5, (h - armW) * 0.5, armL, armW);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.06 });

    // 1. Primary Crystal Glass Barrel (+Z via rotation.x = +PI/2)
    const barrelGeo = makeLatheProfile([
        [0, L.zBarrelRear],
        [L.rBarrel * 0.96, L.zBarrelRear],
        [L.rBarrel, L.zBarrelRear + 0.010 * S],
        [L.rBarrel, L.zBarrelFront - 0.014 * S],
        [L.rBarrel * 0.84, L.zBarrelFront - 0.002 * S],
        [L.rHub * 1.15, L.zBarrelFront + 0.010 * S],
        [0, L.zBarrelFront + 0.010 * S]
    ], 20);
    const barrelMesh = markNamedPart(makeMesh('syringe_glass_barrel', barrelGeo, matGlass, false));
    barrelMesh.position.set(0, L.yCenter, 0);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Graduated measurement decals on top (+y) and side (+x) of the glass barrel
    mountSurfaceDecal('syringe_scale_decal_top', barrelMesh, decalScaleMat, [L.barrelLen * 0.76, L.rBarrel * 0.72], {
        face: '+y', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', rollDeg: 90, parent: animGroup
    });
    mountSurfaceDecal('syringe_scale_decal_side', barrelMesh, decalScaleMat, [L.barrelLen * 0.76, L.rBarrel * 0.68], {
        face: '+x', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Opaque Glossy/Emissive Inner Serum Core + Meniscus + Micro-Bubbles
    const rLiq = L.rInner * 0.94;
    const liqGeo = makeLatheProfile([
        [0, L.zPistonFront],
        [rLiq, L.zPistonFront],
        [rLiq, L.zLiqFront - 0.006 * S],
        [rLiq * 0.78, L.zLiqFront],
        [0, L.zLiqFront]
    ], 18);
    const liqMesh = markNamedPart(makeMesh('syringe_inner_liquid', liqGeo, matSerum, false));
    liqMesh.position.set(0, L.yCenter, 0);
    liqMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [rLiq * 0.76, L.zLiqFront - 0.005 * S],
        [rLiq * 1.02, L.zLiqFront - 0.004 * S],
        [rLiq * 1.02, L.zLiqFront + 0.002 * S],
        [rLiq * 0.72, L.zLiqFront + 0.002 * S]
    ], 18);
    const meniscusMesh = makeMesh('syringe_meniscus_ring', meniscusGeo, matSerum, false);
    meniscusMesh.position.set(0, L.yCenter, 0);
    meniscusMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [bi, bx, by, bzFrac, bs] of [
        [1, 0.012, 0.014, 0.25, 1.0],
        [2, -0.014, 0.010, 0.52, 0.85],
        [3, 0.006, 0.018, 0.76, 0.72],
        [4, -0.009, -0.008, 0.38, 0.90]
    ]) {
        const bub = makeMesh(`syringe_bubble_${bi}`, bubbleGeo, matSerum, false);
        const zPos = L.zPistonFront + 0.010 * S + Math.max(0.012 * S, L.liqLen - 0.020 * S) * bzFrac;
        bub.position.set(bx * S, L.yCenter + by * S, zPos);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 3. Sculpted Ergonomic Winged Finger Flange + Anti-Roll Flat Base
    const fw = L.flangeHalfW;
    const fh = L.flangeHalfH;
    const flangePts = [
        [-fw * 0.55, -fh], [fw * 0.55, -fh],
        [fw * 0.86, -fh * 0.76], [fw, -fh * 0.28],
        [fw, fh * 0.28], [fw * 0.86, fh * 0.76],
        [fw * 0.42, fh * 0.94], [-fw * 0.42, fh * 0.94],
        [-fw * 0.86, fh * 0.76], [-fw, fh * 0.28],
        [-fw, -fh * 0.28], [-fw * 0.86, -fh * 0.76]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeThick, 0.004 * S, {
        cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const flangeMesh = markNamedPart(makeMesh('syringe_finger_flange', flangeGeo, matPolymer));
    flangeMesh.position.set(0, L.yCenter, L.zBarrelRear - L.flangeThick * 0.5 + 0.006 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const gripPadGeo = makeRoundedBox(0.030 * S, 0.056 * S, 0.007 * S, 0.003 * S, 2, 2.4);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const pad = makeMesh(`flange_grip_${tag}`, gripPadGeo, matRubber);
        pad.position.set(sgn * (L.rBarrel + 0.022 * S), L.yCenter, L.zBarrelRear + 0.007 * S);
        animGroup.add(pad);
    }
    gripPadGeo.dispose();

    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBarrel * 0.92, L.zBarrelRear + 0.004 * S],
        [L.rBarrel * 1.14, L.zBarrelRear + 0.008 * S],
        [L.rBarrel * 1.14, L.zBarrelRear + 0.024 * S],
        [L.rBarrel * 0.96, L.zBarrelRear + 0.028 * S]
    ], 18));
    const rearCollarMesh = makeMesh('barrel_rear_collar', rearCollarGeo, matTrim);
    rearCollarMesh.position.set(0, L.yCenter, 0);
    rearCollarMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rearCollarMesh);
    rearCollarGeo.dispose();

    // 4. Front Luer-Lock Collar, Gauge Ring, Stabilizer Foot & Locking Lugs
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBarrelFront - 0.018 * S],
        [L.rBarrel * 1.14, L.zBarrelFront - 0.018 * S],
        [L.rBarrel * 1.16, L.zBarrelFront - 0.004 * S],
        [L.rHub * 1.38, L.zBarrelFront + 0.018 * S],
        [L.rHub * 1.38, L.zBarrelFront + 0.028 * S],
        [0, L.zBarrelFront + 0.028 * S]
    ], 18));
    const collarMesh = markNamedPart(makeMesh('syringe_luer_collar', collarGeo, matSteel));
    collarMesh.position.set(0, L.yCenter, 0);
    collarMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const frontFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.3));
    const frontFootMesh = makeMesh('syringe_front_foot', frontFootGeo, matRubber);
    frontFootMesh.position.set(0, 0.010 * S, L.zBarrelFront - 0.008 * S);
    animGroup.add(frontFootMesh);
    frontFootGeo.dispose();

    const gaugeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBarrel * 1.02, L.zBarrelFront - 0.028 * S],
        [L.rBarrel * 1.16, L.zBarrelFront - 0.025 * S],
        [L.rBarrel * 1.16, L.zBarrelFront - 0.016 * S],
        [L.rBarrel * 1.02, L.zBarrelFront - 0.015 * S]
    ], 18));
    const gaugeRingMesh = makeMesh('syringe_gauge_ring', gaugeRingGeo, matTrim);
    gaugeRingMesh.position.set(0, L.yCenter, 0);
    gaugeRingMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(gaugeRingMesh);
    gaugeRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`luer_lug_${i + 1}`, lugGeo, matSteel);
        lug.position.set(Math.cos(a) * L.rHub * 1.30, L.yCenter + Math.sin(a) * L.rHub * 1.30, L.zBarrelFront + 0.018 * S);
        lug.rotation.z = a;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 5. Needle Hub, Grip Ribs & Tapered Stainless Hypodermic Needle
    const zHubStart = L.zBarrelFront + 0.020 * S;
    const zHubEnd = zHubStart + L.hubLen;
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zHubStart],
        [L.rHub * 1.02, zHubStart],
        [L.rHub * 0.94, zHubStart + L.hubLen * 0.45],
        [L.rHub * 0.62, zHubEnd - 0.006 * S],
        [L.rHub * 0.48, zHubEnd],
        [0, zHubEnd]
    ], 16));
    const hubMesh = markNamedPart(makeMesh('syringe_needle_hub', hubGeo, matTrim));
    hubMesh.position.set(0, L.yCenter, 0);
    hubMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const hubRibGeo = makeRoundedBox(0.005 * S, 0.007 * S, L.hubLen * 0.65, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const rib = makeMesh(`needle_hub_rib_${i + 1}`, hubRibGeo, matPolymer);
        rib.position.set(Math.cos(a) * L.rHub * 0.88, L.yCenter + Math.sin(a) * L.rHub * 0.88, zHubStart + L.hubLen * 0.36);
        rib.rotation.z = a;
        animGroup.add(rib);
    }
    hubRibGeo.dispose();

    const zNeedleStart = zHubEnd - 0.006 * S;
    const zNeedleTip = zNeedleStart + L.needleLen;
    const needleGeo = makeLatheProfile([
        [0, zNeedleStart],
        [L.rNeedle * 1.15, zNeedleStart],
        [L.rNeedle, zNeedleStart + 0.008 * S],
        [L.rNeedle * 0.82, zNeedleTip - 0.016 * S],
        [L.rNeedle * 0.35, zNeedleTip - 0.003 * S],
        [0, zNeedleTip]
    ], 12);
    const needleMesh = markNamedPart(makeMesh('syringe_needle_shaft', needleGeo, matSteel));
    needleMesh.position.set(0, L.yCenter, 0);
    needleMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(needleMesh);
    needleGeo.dispose();

    // 6. Articulated Prismatic Plunger Assembly (plunger_pivot -> plunger_offset)
    const plungerPivot = mountPivotAtLocal('plunger_pivot', animGroup, [0, L.yCenter, L.zLiqFront], {
        role: 'plunger_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.chamberLen, 0] },
        defaultOpenRatio: fillRatio
    });
    const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', [0, 0, 0], [0, 0, -L.liqLen]);

    const stopperGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rInner * 0.96, -0.028 * S],
        [L.rInner * 1.00, -0.022 * S],
        [L.rInner * 0.86, -0.014 * S],
        [L.rInner * 1.00, -0.006 * S],
        [L.rInner * 0.94, 0],
        [L.rInner * 0.35, 0.004 * S],
        [0, 0.005 * S]
    ], 18);
    const stopperMesh = markNamedPart(makeMesh('plunger_rubber_stopper', stopperGeo, matRubber));
    stopperMesh.rotation.x = Math.PI * 0.5;
    plungerOffset.add(stopperMesh);
    stopperGeo.dispose();

    const rodBeamGeoH = makeRoundedBox(L.rInner * 1.48, 0.010 * S, L.rodLen, 0.003 * S, 1, 2.2);
    const rodH = makeMesh('plunger_rod_h', rodBeamGeoH, matPolymer);
    rodH.position.set(0, 0, -0.022 * S - L.rodLen * 0.5);
    plungerOffset.add(rodH);
    rodBeamGeoH.dispose();

    const rodBeamGeoV = makeRoundedBox(0.010 * S, L.rInner * 1.48, L.rodLen, 0.003 * S, 1, 2.2);
    const rodV = makeMesh('plunger_rod_v', rodBeamGeoV, matPolymer);
    rodV.position.set(0, 0, -0.022 * S - L.rodLen * 0.5);
    plungerOffset.add(rodV);
    rodBeamGeoV.dispose();

    const stiffDiscGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rInner * 0.86, -0.004 * S],
        [L.rInner * 0.86, 0.004 * S], [0, 0.004 * S]
    ], 14);
    for (const [di, frac] of [[1, 0.32], [2, 0.66]]) {
        const disc = makeMesh(`plunger_disc_${di}`, stiffDiscGeo, matPolymer);
        disc.position.set(0, 0, -0.022 * S - L.rodLen * frac);
        disc.rotation.x = Math.PI * 0.5;
        plungerOffset.add(disc);
    }
    stiffDiscGeo.dispose();

    const zThumbEnd = -0.022 * S - L.rodLen;
    const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zThumbEnd - 0.018 * S],
        [L.rThumb * 0.90, zThumbEnd - 0.018 * S],
        [L.rThumb, zThumbEnd - 0.012 * S],
        [L.rThumb, zThumbEnd - 0.004 * S],
        [L.rThumb * 0.72, zThumbEnd + 0.004 * S],
        [0, zThumbEnd + 0.004 * S]
    ], 18));
    const thumbMesh = markNamedPart(makeMesh('plunger_thumb_disc', thumbGeo, matPolymer));
    thumbMesh.rotation.x = Math.PI * 0.5;
    plungerOffset.add(thumbMesh);
    thumbGeo.dispose();

    const thumbRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rThumb * 0.86, zThumbEnd - 0.014 * S],
        [L.rThumb * 1.05, zThumbEnd - 0.012 * S],
        [L.rThumb * 1.05, zThumbEnd - 0.005 * S],
        [L.rThumb * 0.86, zThumbEnd - 0.003 * S]
    ], 18));
    const thumbRing = makeMesh('plunger_thumb_ring', thumbRingGeo, matTrim);
    thumbRing.rotation.x = Math.PI * 0.5;
    plungerOffset.add(thumbRing);
    thumbRingGeo.dispose();

    mountSurfaceDecal('plunger_cross_decal', thumbMesh, decalCrossMat, [L.rThumb * 1.48, L.rThumb * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: plungerOffset
    });

    // 7. Optional Ruggedized Metal Dose-Guard Frame (Structure Knob 1)
    if (hasMetalFrame) {
        const railR = L.rBarrel + 0.009 * S;
        const railStartZ = L.zBarrelRear + 0.010 * S;
        const railEndZ = L.zBarrelFront - 0.010 * S;
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const railPts = [
                [sgn * (L.rBarrel + 0.003 * S), L.yCenter, railStartZ],
                [sgn * railR, L.yCenter, railStartZ + 0.018 * S],
                [sgn * railR, L.yCenter, railEndZ - 0.018 * S],
                [sgn * (L.rBarrel + 0.003 * S), L.yCenter, railEndZ]
            ];
            const railGeo = makeTaperedTube(railPts, 0.0065 * S, 12, 8, { profile: 'strap' });
            animGroup.add(makeMesh(`frame_rail_${tag}`, railGeo, matSteel));
            railGeo.dispose();
        }

        const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, L.barrelLen * 0.88, 0.003 * S, 1, 2.3));
        const keelMesh = makeMesh('frame_keel_bar', keelGeo, matSteel);
        keelMesh.position.set(0, L.yCenter - L.rBarrel - 0.006 * S, (L.zBarrelRear + L.zBarrelFront) * 0.5);
        animGroup.add(keelMesh);
        keelGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.036 * S, 0.003 * S, 2, 2.4));
        const clipMesh = makeMesh('frame_dose_clip', clipGeo, matTrim);
        clipMesh.position.set(railR + 0.005 * S, L.yCenter + 0.004 * S, L.zBarrelRear + L.barrelLen * 0.42);
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [ri, sgn, rz] of [
            [1, 1, railStartZ + 0.014 * S], [2, -1, railStartZ + 0.014 * S],
            [3, 1, railEndZ - 0.014 * S], [4, -1, railEndZ - 0.014 * S]
        ]) {
            const riv = makeMesh(`frame_rivet_${ri}`, rivetGeo, matSteel);
            riv.position.set(sgn * (railR + 0.003 * S), L.yCenter, rz);
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    // 8. Optional Translucent Protective Safety Cap (Structure Knob 2)
    if (hasSafetyCap) {
        const zCapStart = zHubStart + 0.006 * S;
        const zCapEnd = zNeedleTip + 0.014 * S;
        const capGeo = makeLatheProfile([
            [0, zCapStart],
            [L.rCap, zCapStart],
            [L.rCap * 0.94, zCapStart + 0.024 * S],
            [L.rCap * 0.68, zCapEnd - 0.014 * S],
            [L.rCap * 0.50, zCapEnd],
            [0, zCapEnd]
        ], 16);
        const capMesh = markNamedPart(makeMesh('syringe_safety_cap', capGeo, matCap, false));
        capMesh.position.set(0, L.yCenter, 0);
        capMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(capMesh);
        capGeo.dispose();

        const tamperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCap * 0.96, zCapStart],
            [L.rCap * 1.12, zCapStart + 0.003 * S],
            [L.rCap * 1.12, zCapStart + 0.014 * S],
            [L.rCap * 0.96, zCapStart + 0.016 * S]
        ], 16));
        const tamperMesh = makeMesh('cap_tamper_ring', tamperGeo, matTrim);
        tamperMesh.position.set(0, L.yCenter, 0);
        tamperMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(tamperMesh);
        tamperGeo.dispose();

        const capRibGeo = makeRoundedBox(0.004 * S, 0.005 * S, (zCapEnd - zCapStart) * 0.72, 0.0015 * S, 1, 2.2);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const cr = makeMesh(`cap_rib_${i + 1}`, capRibGeo, matCap, false);
            cr.position.set(Math.cos(a) * L.rCap * 0.84, L.yCenter + Math.sin(a) * L.rCap * 0.84, (zCapStart + zCapEnd) * 0.5);
            cr.rotation.z = a;
            animGroup.add(cr);
        }
        capRibGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_syringe_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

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