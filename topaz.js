// Asset: topaz | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Imperial faceted Topaz gemstone cluster in matte mineral matrix with optional gilded reliquary claws and arcane orbit halo.
export const meta = {
    id: 'topaz',
    name: 'Imperial Topaz Gem',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'gem_currency', 'crafting_crystal'],
    sceneTags: ['topaz', 'gem', 'crystal', 'loot', 'pickup', 'relic', 'amber', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        hasGildedSetting: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Topaz Relic', values: { rarity: 'epic', accentColor: '', gemHeight: 0.36, hasGildedSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Honey Cluster', values: { rarity: 'rare', accentColor: '', gemHeight: 0.26, hasGildedSetting: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Sunstone', values: { rarity: 'legendary', accentColor: '', gemHeight: 0.48, hasGildedSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Radiant Solar Core', values: { rarity: 'epic', accentColor: '#FFB300', gemHeight: 0.38, hasGildedSetting: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Imperial Fire Crown', values: { rarity: 'legendary', accentColor: '#FF5A36', gemHeight: 0.40, hasGildedSetting: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ruby_heart_gem', 'sapphire_shard_crystal', 'emerald_relic_prism', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemHeight = clamp(options.gemHeight, 0.26, 0.48, 0.36);
    const hasGildedSetting = options.hasGildedSetting !== undefined ? Boolean(options.hasGildedSetting) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemHeight, hasGildedSetting, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gemOuter: '#F4D06F', gemShard: '#E8A838', core: '#FFC847', metal: '#B8C4D0', metalDark: '#525964', matrix: '#5A616D' },
        epic: { gemOuter: '#FFB732', gemShard: '#E68A1E', core: '#FF9E2C', metal: '#D4A24C', metalDark: '#6E5028', matrix: '#4C525E' },
        legendary: { gemOuter: '#FF8C2E', gemShard: '#D9531E', core: '#FF6B2B', metal: '#E6B84C', metalDark: '#784822', matrix: '#3E434E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const outerHex = resolveHex(accentColor, pal.gemOuter);
    const shardHex = resolveHex(accentColor, pal.gemShard);

    const L = strictLayout({
        S,
        gemH: gemHeight * S,
        rGem: 0.105 * S,
        baseH: 0.068 * S,
        rBase: 0.155 * S,
        gemBotY: 0.042 * S,
        gemTopY: 0.042 * S + gemHeight * S,
        coreCenterY: 0.042 * S + gemHeight * S * 0.48,
        rOrbit: 0.215 * S,
        hasGildedSetting,
        hasOrbitRing
    });

    const matMatrix = makeMat('mat_topaz_matrix', 'stone_mineral', {
        color: pal.matrix, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_topaz_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matMetalDark = makeMat('mat_topaz_metal_dark', 'secondary_trim', {
        color: pal.metalDark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matShard = makeMat('mat_topaz_shard', 'primary_surface', {
        color: shardHex, roughness: 0.12, metalness: 0.16, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_topaz_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_topaz_glass', 'glass_clear', {
        color: outerHex, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });

    const matCrestDecal = makeCanvasDecal('mat_topaz_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2816';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFAE2B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.22, cy);
        ctx.lineTo(cx, cy + r * 0.34);
        ctx.lineTo(cx - r * 0.22, cy);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const oHex = rHex(applied.accentColor, p.gemOuter);
        const sHex = rHex(applied.accentColor, p.gemShard);
        if (matByName.mat_topaz_matrix) matByName.mat_topaz_matrix.color.set(p.matrix);
        if (matByName.mat_topaz_metal) matByName.mat_topaz_metal.color.set(p.metal);
        if (matByName.mat_topaz_metal_dark) matByName.mat_topaz_metal_dark.color.set(p.metalDark);
        if (matByName.mat_topaz_shard) matByName.mat_topaz_shard.color.set(sHex);
        if (matByName.mat_topaz_glass) matByName.mat_topaz_glass.color.set(oHex);
        if (matByName.mat_topaz_core) {
            matByName.mat_topaz_core.color.set(cHex);
            setDayEmissive(matByName.mat_topaz_core, cHex, 0.35);
            setNightEmissive(matByName.mat_topaz_core, cHex, 1.45);
        }
    });

    const evalCrystalR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.gemBotY) / L.gemH));
        if (u <= 0.28) return L.rGem * (0.56 + (u / 0.28) * 0.40);
        if (u <= 0.52) return L.rGem * (0.96 + ((u - 0.28) / 0.24) * 0.04);
        if (u <= 0.78) return L.rGem * (1.00 - ((u - 0.52) / 0.26) * 0.24);
        if (u <= 0.94) return L.rGem * (0.76 - ((u - 0.78) / 0.16) * 0.42);
        return L.rGem * 0.34 * Math.max(0, 1 - (u - 0.94) / 0.06);
    };

    const matrixBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase * 0.92, 0], [L.rBase, L.baseH * 0.36],
        [L.rBase * 0.88, L.baseH * 0.86], [L.rBase * 0.72, L.baseH], [0, L.baseH]
    ], 10), true), 0.10);
    animGroup.add(markNamedPart(makeMesh('topaz_matrix_base', matrixBaseGeo, matMatrix)));
    matrixBaseGeo.dispose();

    const matrixTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.baseH - 0.012 * S], [L.rBase * 0.68, L.baseH - 0.012 * S],
        [L.rBase * 0.62, L.baseH + 0.022 * S], [0, L.baseH + 0.022 * S]
    ], 8), true), 0.10);
    animGroup.add(makeMesh('topaz_matrix_tier', matrixTierGeo, matMatrix));
    matrixTierGeo.dispose();

    const pebbleSpecs = [
        { ang: 0.55, rDist: L.rBase * 0.78, w: 0.052 * S, h: 0.036 * S, d: 0.044 * S },
        { ang: 2.52, rDist: L.rBase * 0.80, w: 0.048 * S, h: 0.032 * S, d: 0.042 * S },
        { ang: 4.35, rDist: L.rBase * 0.76, w: 0.056 * S, h: 0.038 * S, d: 0.046 * S }
    ];
    for (const [idx, pb] of pebbleSpecs.entries()) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(pb.w, pb.h, pb.d, 0.008 * S, 1, 2.2), true), 0.08);
        const pMesh = makeMesh(`topaz_matrix_pebble_${idx + 1}`, pGeo, matMatrix);
        pMesh.position.set(Math.sin(pb.ang) * pb.rDist, pb.h * 0.42 + 0.004 * S, Math.cos(pb.ang) * pb.rDist);
        pMesh.rotation.set((rand() - 0.5) * 0.14, pb.ang + 0.3, (rand() - 0.5) * 0.14);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.66, L.baseH + 0.004 * S], [L.rGem * 0.88, L.baseH + 0.008 * S],
        [L.rGem * 0.88, L.baseH + 0.032 * S], [L.rGem * 0.66, L.baseH + 0.036 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('topaz_girdle_collar', girdleGeo, matMetal)));
    girdleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const riv = makeMesh(`topaz_collar_rivet_${i + 1}`, rivetGeo, matMetalDark);
        riv.position.set(Math.sin(a) * L.rGem * 0.87, L.baseH + 0.020 * S, Math.cos(a) * L.rGem * 0.87);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.gemH * 0.30], [L.rGem * 0.56, -L.gemH * 0.06],
        [L.rGem * 0.58, L.gemH * 0.08], [L.rGem * 0.36, L.gemH * 0.24], [0, L.gemH * 0.34]
    ], 8), true), 0.14);
    corePivot.add(markNamedPart(makeMesh('topaz_inner_core', innerCoreGeo, matCore, false)));
    innerCoreGeo.dispose();

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.gemBotY - L.coreCenterY],
        [L.rGem * 0.56, L.gemBotY - L.coreCenterY],
        [L.rGem * 0.96, L.gemBotY + L.gemH * 0.28 - L.coreCenterY],
        [L.rGem, L.gemBotY + L.gemH * 0.52 - L.coreCenterY],
        [L.rGem * 0.76, L.gemBotY + L.gemH * 0.78 - L.coreCenterY],
        [L.rGem * 0.34, L.gemBotY + L.gemH * 0.94 - L.coreCenterY],
        [0, L.gemTopY - L.coreCenterY]
    ], 8), true), 0.15);
    corePivot.add(markNamedPart(makeMesh('topaz_outer_crystal', outerCrystalGeo, matGlass, false)));
    outerCrystalGeo.dispose();

    const shardSpecs = [
        { ang: 1.38, tilt: 0.40, len: 0.155 * S, rad: 0.036 * S },
        { ang: 2.66, tilt: 0.36, len: 0.138 * S, rad: 0.032 * S },
        { ang: 4.58, tilt: 0.42, len: 0.162 * S, rad: 0.038 * S },
        { ang: 5.74, tilt: 0.35, len: 0.125 * S, rad: 0.030 * S }
    ];
    for (const [idx, sh] of shardSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [sh.rad * 0.78, 0], [sh.rad, sh.len * 0.42],
            [sh.rad * 0.74, sh.len * 0.78], [0, sh.len]
        ], 6), true), 0.14);
        const sMesh = makeMesh(`topaz_side_shard_${idx + 1}`, sGeo, matShard);
        const rAnc = L.rGem * 0.76;
        sMesh.position.set(Math.sin(sh.ang) * rAnc, L.baseH * 0.56, Math.cos(sh.ang) * rAnc);
        sMesh.rotation.order = 'YXZ';
        sMesh.rotation.set(sh.tilt, sh.ang, (rand() - 0.5) * 0.08);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    const budSpecs = [
        { ang: 0.96, tilt: 0.52, len: 0.082 * S, rad: 0.022 * S },
        { ang: 2.18, tilt: 0.48, len: 0.076 * S, rad: 0.020 * S },
        { ang: 3.68, tilt: 0.50, len: 0.086 * S, rad: 0.023 * S },
        { ang: 5.18, tilt: 0.46, len: 0.074 * S, rad: 0.020 * S }
    ];
    for (const [idx, bd] of budSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [bd.rad * 0.80, 0], [bd.rad, bd.len * 0.48], [0, bd.len]
        ], 6), true), 0.12);
        const bMesh = makeMesh(`topaz_crystal_bud_${idx + 1}`, bGeo, matShard);
        const rAnc = L.rGem * 0.92;
        bMesh.position.set(Math.sin(bd.ang) * rAnc, L.baseH * 0.58, Math.cos(bd.ang) * rAnc);
        bMesh.rotation.order = 'YXZ';
        bMesh.rotation.set(bd.tilt, bd.ang, 0);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    if (L.hasGildedSetting) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.12, 0.018 * S],
            [L.rBase * 1.04, 0.036 * S], [L.rBase * 0.92, 0.036 * S], [0, 0.012 * S]
        ], 12), 0.12);
        animGroup.add(markNamedPart(makeMesh('topaz_gilded_plinth', plinthGeo, matMetal)));
        plinthGeo.dispose();

        const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0), true), 0.12);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sx = Math.sin(ang), cz = Math.cos(ang);
            const clawPts = [];
            const clawYTop = L.gemBotY + L.gemH * 0.58;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = 0.026 * S + t * (clawYTop - 0.026 * S);
                const rCrys = evalCrystalR(y);
                const rBaseLerp = L.rBase * 0.98 * (1 - t) + (rCrys + 0.012 * S) * t;
                const r = Math.max(rCrys + 0.011 * S, rBaseLerp);
                clawPts.push([sx * r, y, cz * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.008 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`topaz_setting_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const tipPt = clawPts[clawPts.length - 1];
            const tipMesh = makeMesh(`topaz_claw_tip_${i + 1}`, clawTipGeo, matMetalDark);
            tipMesh.position.set(tipPt[0], tipPt[1] + 0.004 * S, tipPt[2]);
            animGroup.add(tipMesh);
        }
        clawTipGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.036 * S, -0.008 * S], [0.040 * S, 0.006 * S],
            [0.032 * S, 0.012 * S], [0, 0.012 * S]
        ], 16), 0.12);
        const plaqueMesh = makeMesh('topaz_front_medallion', plaqueGeo, matMetal);
        plaqueMesh.rotation.x = Math.PI * 0.5;
        plaqueMesh.position.set(0, L.baseH * 0.56, L.rBase * 0.96);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('topaz_medallion_decal', plaqueMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.10);
        const backClasp = makeMesh('topaz_rear_clasp', backClaspGeo, matMetalDark);
        backClasp.position.set(0, L.baseH * 0.56, -L.rBase * 0.95);
        animGroup.add(backClasp);
        backClaspGeo.dispose();
    }

    if (L.hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.20, 0, -0.14] });

        const ringPts = [];
        const segs = 24;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([Math.sin(a) * L.rOrbit, 0, Math.cos(a) * L.rOrbit]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0085 * S, 28, 8, { profile: 'd_trim', closed: true });
        const ringMesh = markNamedPart(makeMesh('topaz_orbit_ring', ringGeo, matMetal, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0), true), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const nodeMesh = makeMesh(`topaz_orbit_prism_${i + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(Math.sin(a) * L.rOrbit, 0, Math.cos(a) * L.rOrbit);
            nodeMesh.userData.allowFloat = true;
            ringOffset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_topaz_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}