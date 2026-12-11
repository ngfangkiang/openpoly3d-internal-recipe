// Asset: synthetic_muscle_fiber | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Cybernetic braided myofibril actuator cartridge with pulsing bio-core, exocage, and telemetry decals.
// Rig: handheld_showcase (core_pivot energy_core + pickup_center socket).

export const meta = {
    id: 'synthetic_muscle_fiber',
    name: 'Synthetic Muscle Fiber',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'cyberware_component'],
    sceneTags: ['synthetic_muscle', 'cybernetics', 'bio_fiber', 'scifi', 'crafting', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        grade: { type: 'select', group: 'style', default: 'mil_spec', options: ['civilian', 'mil_spec', 'prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bundleDensity: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasExocage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mil-Spec Myofibril', values: { grade: 'mil_spec', accentColor: '', bundleDensity: 6, hasExocage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Civilian Spare Coil', values: { grade: 'civilian', accentColor: '', bundleDensity: 4, hasExocage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prototype Heavy Core', values: { grade: 'prototype', accentColor: '', bundleDensity: 8, hasExocage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Bio-Pulse', values: { grade: 'mil_spec', accentColor: '#00E5FF', bundleDensity: 6, hasExocage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Uncaged Carbon Bundle', values: { grade: 'prototype', accentColor: '#FF3B6B', bundleDensity: 8, hasExocage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cybernetic_neural_chip', 'hydraulic_servo_actuator', 'nano_polymer_spool', 'bio_gel_stabilizer_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const grade = pick(options.grade, ['civilian', 'mil_spec', 'prototype'], 'mil_spec');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawDensity = clampInt(options.bundleDensity, 4, 8, 6);
    const bundleDensity = rawDensity % 2 === 0 ? rawDensity : clampInt(rawDensity + 1, 4, 8, 6);
    const hasExocage = options.hasExocage !== undefined ? Boolean(options.hasExocage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ grade, accentColor, bundleDensity, hasExocage, nightMode, scale: S });

    const rarityMap = { civilian: 'rare', mil_spec: 'epic', prototype: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[grade] || 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        civilian: {
            housing: '#687382', fiber: '#B83B4B', tendon: '#32373F',
            metal: '#B4C0CC', brass: '#D4A24C', core: '#00E5FF', badgeBg: '#232A34'
        },
        mil_spec: {
            housing: '#38404B', fiber: '#9E283B', tendon: '#262B32',
            metal: '#A6B3C2', brass: '#D4A24C', core: '#00E5FF', badgeBg: '#1D232C'
        },
        prototype: {
            housing: '#DCE3EC', fiber: '#353C4E', tendon: '#2A2F38',
            metal: '#98A4B3', brass: '#E09A48', core: '#FF3B6B', badgeBg: '#1E222B'
        }
    };
    const pal = PALETTES[grade] || PALETTES.mil_spec;
    const coreHex = resolveHex(accentColor, pal.core);

    const rBundleBellyVal = (0.072 + (bundleDensity - 4) * 0.0045) * S;
    const rStrandVal = (0.021 - (bundleDensity - 4) * 0.0014) * S;
    const rSleeveVal = rBundleBellyVal + rStrandVal + 0.007 * S;
    const rCageVal = rSleeveVal + 0.011 * S;

    const L = strictLayout({
        S,
        bundleDensity,
        baseH: 0.068 * S,
        rBase: 0.118 * S,
        fiberBotY: 0.056 * S,
        fiberTopY: 0.346 * S,
        fiberMidY: 0.201 * S,
        fiberSpanH: 0.290 * S,
        rCore: 0.028 * S,
        rBundleMin: 0.054 * S,
        rBundleBelly: rBundleBellyVal,
        rStrand: rStrandVal,
        rSleeve: rSleeveVal,
        rCage: rCageVal,
        topCapBotY: 0.332 * S,
        topCapH: 0.066 * S,
        topCapTopY: 0.398 * S,
        rTopCap: 0.106 * S,
        rDial: 0.044 * S
    });

    const matHousing = makeMat('mat_muscle_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.48, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFiber = makeMat('mat_muscle_fiber', 'organic_skin', {
        color: pal.fiber, roughness: 0.42, metalness: 0.08,
        aoMode: 'warm', microKind: 'carbon_weave'
    });
    const matTendon = makeMat('mat_muscle_tendon', 'secondary_trim', {
        color: pal.tendon, roughness: 0.78, metalness: 0.03,
        microKind: 'rubber'
    });
    const matTitanium = makeMat('mat_muscle_titanium', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_muscle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_muscle_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_muscle_sleeve', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
    });

    const matTelemetryDecal = makeCanvasDecal('mat_muscle_telemetry_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(10, 10, w - 20, h - 20, 18);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.fillRect(28, 28, w - 56, 8);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('MYO-FIBER', 30, 92, w - 60);

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SYNTH ACTUATOR // MK.IV', 30, 130, w - 60);

        for (let i = 0; i < 8; i++) {
            const bx = 32 + i * 54;
            const bh = 24 + ((i * 17) % 34);
            ctx.fillStyle = i < 6 ? coreHex : '#525964';
            ctx.fillRect(bx, h - 34 - bh, 38, bh);
        }
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.10, transparent: true });

    const matDialDecal = makeCanvasDecal('mat_muscle_top_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#1E242D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.stroke();

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.strokeStyle = i < 8 ? coreHex : '#9AA5B4';
            ctx.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kN 94', cx, cy + r * 0.52, r * 1.1);
    }, { size: 256, roughness: 0.22, metalness: 0.08, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.grade] || PALETTES.mil_spec;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_muscle_housing) matByName.mat_muscle_housing.color.set(p.housing);
        if (matByName.mat_muscle_fiber) matByName.mat_muscle_fiber.color.set(p.fiber);
        if (matByName.mat_muscle_tendon) matByName.mat_muscle_tendon.color.set(p.tendon);
        if (matByName.mat_muscle_titanium) matByName.mat_muscle_titanium.color.set(p.metal);
        if (matByName.mat_muscle_brass) matByName.mat_muscle_brass.color.set(p.brass);
        if (matByName.mat_muscle_core) {
            matByName.mat_muscle_core.color.set(g);
            setDayEmissive(matByName.mat_muscle_core, g, 0.35);
            setNightEmissive(matByName.mat_muscle_core, g, 1.45);
        }
    });

    const evalBundleR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.fiberBotY) / L.fiberSpanH));
        return L.rBundleMin + (L.rBundleBelly - L.rBundleMin) * Math.sin(u * Math.PI);
    };

    // 1. Lower hydraulic base plinth, feet, gasket, clamp collar & hex bolts
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.92, 0], [L.rBase, 0.014 * S],
        [L.rBase, L.baseH * 0.62], [L.rBase * 0.88, L.baseH],
        [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('muscle_base_plinth', basePlinthGeo, matHousing)));
    basePlinthGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`muscle_base_foot_${i + 1}`, footGeo, matTendon);
        foot.position.set(Math.cos(a) * (L.rBase * 0.86), 0.007 * S, Math.sin(a) * (L.rBase * 0.86));
        foot.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const botClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S], [L.rBase * 0.78, L.baseH - 0.008 * S],
        [L.rBase * 0.80, L.baseH + 0.014 * S], [L.rBundleMin + 0.018 * S, L.baseH + 0.026 * S],
        [0, L.baseH + 0.026 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('muscle_base_clamp', botClampGeo, matTitanium)));
    botClampGeo.dispose();

    const botTendonBootGeo = makeLatheProfile([
        [0, L.baseH + 0.016 * S], [L.rBundleMin + 0.022 * S, L.baseH + 0.016 * S],
        [L.rBundleMin + 0.015 * S, L.baseH + 0.042 * S], [0, L.baseH + 0.042 * S]
    ], 14);
    animGroup.add(makeMesh('muscle_tendon_boot_bot', botTendonBootGeo, matTendon));
    botTendonBootGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.012 * S, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bBot = makeMesh(`muscle_base_bolt_${i + 1}`, boltGeo, matBrass);
        bBot.position.set(Math.cos(a) * (L.rBase * 0.84), L.baseH + 0.002 * S, Math.sin(a) * (L.rBase * 0.84));
        animGroup.add(bBot);
    }

    // 2. Pulsing bio-signal core under zeroed core_pivot (role: energy_core)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.fiberMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const halfCoreH = L.fiberSpanH * 0.52;
    const coreRodGeo = makeLatheProfile([
        [0, -halfCoreH], [L.rCore * 0.78, -halfCoreH],
        [L.rCore, -halfCoreH * 0.42], [L.rCore * 0.84, 0],
        [L.rCore, halfCoreH * 0.42], [L.rCore * 0.78, halfCoreH],
        [0, halfCoreH]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('muscle_bio_core_rod', coreRodGeo, matCore, false)));
    coreRodGeo.dispose();

    const coreNodeGeo = makeLatheProfile([
        [L.rCore * 0.78, -0.009 * S], [L.rCore * 1.24, -0.006 * S],
        [L.rCore * 1.24, 0.006 * S], [L.rCore * 0.78, 0.009 * S]
    ], 12);
    for (const [ni, ny] of [[1, -0.078], [2, 0], [3, 0.078]]) {
        const nodeMesh = makeMesh(`muscle_core_node_${ni}`, coreNodeGeo, matCore, false);
        nodeMesh.position.set(0, ny * S, 0);
        corePivot.add(nodeMesh);
    }
    coreNodeGeo.dispose();

    for (let v = 0; v < 2; v++) {
        const veinPts = [];
        const baseA = v * Math.PI;
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const y = -halfCoreH * 0.88 + t * halfCoreH * 1.76;
            const a = baseA + t * Math.PI * 2.2;
            const rv = L.rCore * 1.18;
            veinPts.push([Math.cos(a) * rv, y, Math.sin(a) * rv]);
        }
        const veinGeo = makeTaperedTube(veinPts, 0.0045 * S, 14, 6);
        corePivot.add(makeMesh(`muscle_core_helix_${v + 1}`, veinGeo, matCore, false));
        veinGeo.dispose();
    }

    // 3. Braided synthetic muscle myofibril strands + fascia wrap bands
    const twistRad = Math.PI * 0.92;
    for (let i = 0; i < L.bundleDensity; i++) {
        const a0 = (i / L.bundleDensity) * Math.PI * 2;
        const radialBias = i % 2 === 0 ? 0.003 * S : -0.003 * S;
        const strandPts = [];
        const strandRadii = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const y = L.fiberBotY + t * L.fiberSpanH;
            const swell = Math.sin(t * Math.PI);
            const r = evalBundleR(y) + radialBias * swell;
            const a = a0 + t * twistRad;
            strandPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
            strandRadii.push(L.rStrand * (0.76 + 0.34 * swell));
        }
        const strandGeo = makeTaperedTube(strandPts, strandRadii, 14, 8, { profile: 'round' });
        const strandMesh = makeMesh(`muscle_myofibril_strand_${i + 1}`, strandGeo, matFiber);
        if (i === 0) markNamedPart(strandMesh);
        animGroup.add(strandMesh);
        strandGeo.dispose();
    }

    const fasciaGeo1 = wrapRibbonOnSurface(
        (y) => evalBundleR(y) + L.rStrand * 0.86,
        L.fiberBotY + 0.048 * S, L.fiberTopY - 0.048 * S,
        { turns: 1.5, samples: 28, thickness: 0.006 * S, width: 0.015 * S, embed: 0.002 * S, startDeg: 0, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('muscle_fascia_band_a', fasciaGeo1, matTendon)));
    fasciaGeo1.dispose();

    const fasciaGeo2 = wrapRibbonOnSurface(
        (y) => evalBundleR(y) + L.rStrand * 0.86,
        L.fiberBotY + 0.062 * S, L.fiberTopY - 0.062 * S,
        { turns: -1.25, samples: 24, thickness: 0.005 * S, width: 0.012 * S, embed: 0.002 * S, startDeg: 90, profile: 'strap' }
    );
    animGroup.add(makeMesh('muscle_fascia_band_b', fasciaGeo2, matBrass));
    fasciaGeo2.dispose();

    // 4. Upper actuator end-cap, tendon boot, side anchor lugs & top tension dial
    const topTendonBootGeo = makeLatheProfile([
        [0, L.topCapBotY - 0.026 * S], [L.rBundleMin + 0.015 * S, L.topCapBotY - 0.026 * S],
        [L.rBundleMin + 0.022 * S, L.topCapBotY + 0.004 * S], [0, L.topCapBotY + 0.004 * S]
    ], 14);
    animGroup.add(makeMesh('muscle_tendon_boot_top', topTendonBootGeo, matTendon));
    topTendonBootGeo.dispose();

    const topClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapBotY - 0.010 * S], [L.rBundleMin + 0.020 * S, L.topCapBotY - 0.010 * S],
        [L.rTopCap * 0.90, L.topCapBotY + 0.008 * S], [L.rTopCap * 0.90, L.topCapBotY + 0.022 * S],
        [0, L.topCapBotY + 0.022 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('muscle_top_clamp', topClampGeo, matTitanium)));
    topClampGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapBotY + 0.012 * S], [L.rTopCap, L.topCapBotY + 0.018 * S],
        [L.rTopCap, L.topCapTopY - 0.014 * S], [L.rTopCap * 0.82, L.topCapTopY],
        [0, L.topCapTopY]
    ], 16));
    const topCapMesh = markNamedPart(makeMesh('muscle_top_cap', topCapGeo, matHousing));
    animGroup.add(topCapMesh);
    topCapGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bTop = makeMesh(`muscle_top_bolt_${i + 1}`, boltGeo, matBrass);
        bTop.position.set(Math.cos(a) * (L.rTopCap * 0.80), L.topCapTopY - 0.004 * S, Math.sin(a) * (L.rTopCap * 0.80));
        animGroup.add(bTop);
    }
    boltGeo.dispose();

    const dialBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapTopY - 0.006 * S], [L.rDial * 1.16, L.topCapTopY - 0.006 * S],
        [L.rDial * 1.12, L.topCapTopY + 0.016 * S], [0, L.topCapTopY + 0.016 * S]
    ], 16));
    const dialBossMesh = markNamedPart(makeMesh('muscle_top_dial_boss', dialBossGeo, matTitanium));
    animGroup.add(dialBossMesh);
    dialBossGeo.dispose();

    mountSurfaceDecal('muscle_top_dial_decal', dialBossMesh, matDialDecal, [L.rDial * 1.92, L.rDial * 1.92], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.040 * S, 0.005 * S, 1, 2.3));
    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.052 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`muscle_top_lug_${side}`, lugGeo, matTitanium);
        lug.position.set(sgn * (L.rTopCap * 0.88), L.topCapTopY + 0.004 * S, 0);
        animGroup.add(lug);
        const pin = makeMesh(`muscle_top_lug_pin_${side}`, pinGeo, matBrass);
        pin.position.set(sgn * (L.rTopCap * 0.90), L.topCapTopY + 0.010 * S, 0);
        animGroup.add(pin);
    }
    lugGeo.dispose();
    pinGeo.dispose();

    // 5. Rear bio-nutrient manifold, cooling fins, and curved feedback conduit (back_34 detail)
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.052 * S, 0.044 * S, 0.007 * S, 1, 2.4));
    const manifoldMesh = markNamedPart(makeMesh('muscle_rear_manifold', manifoldGeo, matHousing));
    manifoldMesh.position.set(0, L.baseH * 0.56, -(L.rBase - 0.006 * S));
    animGroup.add(manifoldMesh);
    manifoldGeo.dispose();

    const finGeo = makeRoundedBox(0.056 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`muscle_rear_heatsink_${i + 1}`, finGeo, matTitanium);
        fin.position.set(0, L.baseH * (0.34 + i * 0.22), -(L.rBase + 0.016 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearLedGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rearLed = makeMesh('muscle_rear_status_led', rearLedGeo, matCore, false);
    rearLed.position.set(0.024 * S, L.baseH * 0.72, -(L.rBase + 0.014 * S));
    animGroup.add(rearLed);
    rearLedGeo.dispose();

    const rearConduitPts = [
        [0, L.baseH * 0.74, -(L.rBase + 0.002 * S)],
        [0, L.fiberBotY + 0.055 * S, -(L.rCage + 0.022 * S)],
        [0, L.fiberMidY, -(L.rCage + 0.028 * S)],
        [0, L.fiberTopY - 0.055 * S, -(L.rCage + 0.022 * S)],
        [0, L.topCapBotY + 0.030 * S, -(L.rTopCap - 0.008 * S)]
    ];
    const rearConduitGeo = makeTaperedTube(rearConduitPts, 0.011 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh('muscle_rear_conduit', rearConduitGeo, matTendon)));
    rearConduitGeo.dispose();

    const rearClipGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.3);
    const rearClip = makeMesh('muscle_rear_conduit_clip', rearClipGeo, matBrass);
    rearClip.position.set(0, L.fiberMidY, -(L.rCage + 0.024 * S));
    animGroup.add(rearClip);
    rearClipGeo.dispose();

    // 6. Optional protective exocage, sight sleeve, and front telemetry plate (hasExocage)
    if (hasExocage) {
        const sleeveGeo = makeLatheProfile([
            [L.rSleeve, L.fiberBotY + 0.018 * S],
            [L.rSleeve + 0.004 * S, L.fiberMidY],
            [L.rSleeve, L.fiberTopY - 0.018 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('muscle_sight_sleeve', sleeveGeo, matGlass, false)));
        sleeveGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(a), s = Math.sin(a);
            const strutPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = L.baseH * 0.65 + t * (L.topCapBotY + 0.028 * S - L.baseH * 0.65);
                const r = L.rCage + Math.sin(t * Math.PI) * 0.006 * S;
                strutPts.push([c * r, y, s * r]);
            }
            const strutGeo = makeTaperedTube(strutPts, 0.009 * S, 10, 6, { profile: 'strap' });
            const strutMesh = makeMesh(`muscle_exocage_strut_${i + 1}`, strutGeo, matTitanium);
            if (i === 0) markNamedPart(strutMesh);
            animGroup.add(strutMesh);
            strutGeo.dispose();
        }

        const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCage - 0.004 * S, L.fiberMidY - 0.016 * S],
            [L.rCage + 0.014 * S, L.fiberMidY - 0.014 * S],
            [L.rCage + 0.014 * S, L.fiberMidY + 0.014 * S],
            [L.rCage - 0.004 * S, L.fiberMidY + 0.016 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('muscle_exocage_mid_ring', midRingGeo, matHousing)));
        midRingGeo.dispose();

        const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const sc = makeMesh(`muscle_exocage_screw_${i + 1}`, screwGeo, matBrass);
            sc.position.set(Math.cos(a) * (L.rCage + 0.014 * S), L.fiberMidY, Math.sin(a) * (L.rCage + 0.014 * S));
            animGroup.add(sc);
        }
        screwGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.5));
        const badgeMesh = markNamedPart(makeMesh('muscle_front_telemetry_plate', badgeGeo, matTitanium));
        badgeMesh.position.set(0, L.fiberMidY, L.rCage + 0.014 * S);
        animGroup.add(badgeMesh);
        badgeGeo.dispose();

        mountSurfaceDecal('muscle_front_telemetry_decal', badgeMesh, matTelemetryDecal, [0.088 * S, 0.044 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.fiberMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_muscle_fiber_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}