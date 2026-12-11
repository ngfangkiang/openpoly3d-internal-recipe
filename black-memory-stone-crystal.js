// Asset: black_memory_stone_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'black_memory_stone_crystal',
    name: 'Black Memory Stone Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'memory_relic'],
    sceneTags: ['crystal', 'obsidian', 'memory_stone', 'relic', 'gem', 'loot', 'pickup', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        shardCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Memory Relic', values: { rarity: 'epic', accentColor: '', crystalHeight: 1.0, shardCount: 4, hasRuneRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fractured Shard', values: { rarity: 'rare', accentColor: '', crystalHeight: 0.78, shardCount: 2, hasRuneRing: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Memory Spire', values: { rarity: 'legendary', accentColor: '', crystalHeight: 1.25, shardCount: 6, hasRuneRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakened Memory Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 1.05, shardCount: 5, hasRuneRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Crimson Monolith', values: { rarity: 'legendary', accentColor: '#FF3B6B', crystalHeight: 1.15, shardCount: 3, hasRuneRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['obsidian_rune_pedestal', 'memory_shard_pendant', 'arcane_relic_coffer', 'whispering_soul_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.78, 1.28, 1.0);
    const shardCount = clampInt(options.shardCount, 2, 6, 4);
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, shardCount, hasRuneRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { obsidian: '#1E222E', stone: '#464C58', metal: '#A8B5C4', trim: '#2E3440', core: '#00E5FF' },
        epic: { obsidian: '#191B24', stone: '#424652', metal: '#D4A24C', trim: '#2D2838', core: '#A371F7' },
        legendary: { obsidian: '#16141C', stone: '#3C3944', metal: '#E6B84C', trim: '#38252E', core: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.088 * S;
    const spireH = 0.34 * S * crystalHeight;
    const rPlinth = 0.145 * S;
    const rSpire = 0.072 * S;
    const maxBodyOuterR = Math.max(rPlinth, rSpire + 0.082 * S);
    const L = strictLayout({
        S,
        plinthH,
        spireH,
        rPlinth,
        rSpire,
        maxBodyOuterR,
        rRingInner: maxBodyOuterR + 0.032 * S,
        coreY: plinthH + spireH + 0.056 * S,
        ringY: plinthH + spireH * 0.56,
        totalH: plinthH + spireH + 0.11 * S
    });

    const matStone = makeMat('mat_basalt_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_slate_inlay', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_obsidian_crystal', 'primary_surface', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.34, hdrMetalness: 0.52,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matMetal = makeMat('mat_filigree_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_memory_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_memory_glyph_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#181A22';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.42, cy);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.42, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_obsidian_crystal) matByName.mat_obsidian_crystal.color.set(p.obsidian);
        if (matByName.mat_basalt_plinth) matByName.mat_basalt_plinth.color.set(p.stone);
        if (matByName.mat_slate_inlay) matByName.mat_slate_inlay.color.set(p.trim);
        if (matByName.mat_filigree_metal) matByName.mat_filigree_metal.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.metal);
        if (matByName.mat_memory_core) {
            matByName.mat_memory_core.color.set(g);
            setDayEmissive(matByName.mat_memory_core, g, 0.38);
            setNightEmissive(matByName.mat_memory_core, g, 1.45);
        }
        if (matByName.mat_memory_glyph_decal) {
            setDayEmissive(matByName.mat_memory_glyph_decal, g, 0.22);
            setNightEmissive(matByName.mat_memory_glyph_decal, g, 0.95);
        }
    });

    const evalSpireR = (u) => {
        if (u < 0.22) return L.rSpire * (0.86 + (u / 0.22) * 0.14);
        if (u < 0.76) return L.rSpire * (1.0 - ((u - 0.22) / 0.54) * 0.24);
        return L.rSpire * Math.max(0.08, 0.76 * (1.0 - (u - 0.76) / 0.24));
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, L.plinthH * 0.24],
        [L.rPlinth * 0.88, L.plinthH * 0.56], [L.rPlinth * 0.76, L.plinthH * 0.78],
        [L.rPlinth * 0.68, L.plinthH], [0, L.plinthH]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('stone_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.72], [L.rPlinth * 0.74, L.plinthH * 0.72],
        [L.rPlinth * 0.66, L.plinthH + 0.018 * S], [0, L.plinthH + 0.018 * S]
    ], 6)));
    animGroup.add(makeMesh('stone_plinth_collar', collarGeo, matTrim));
    collarGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rPlinth * 0.84, L.plinthH * 0.42], [L.rPlinth * 0.96, L.plinthH * 0.46],
        [L.rPlinth * 0.94, L.plinthH * 0.60], [L.rPlinth * 0.82, L.plinthH * 0.62]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('plinth_trim_band', bandGeo, matMetal)));
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const riv = makeMesh(`plinth_corner_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.sin(a) * L.rPlinth * 0.93, L.plinthH * 0.53, Math.cos(a) * L.rPlinth * 0.93);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.4));
    const medallion = makeMesh('plinth_glyph_medallion', medallionGeo, matMetal);
    medallion.position.set(0, L.plinthH * 0.44, L.rPlinth * 0.84);
    animGroup.add(markNamedPart(medallion));
    medallionGeo.dispose();

    mountSurfaceDecal('plinth_glyph_decal', medallion, matGlyphDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, 2.3));
    const rearClasp = makeMesh('plinth_rear_clasp', rearClaspGeo, matMetal);
    rearClasp.position.set(0, L.plinthH * 0.46, -L.rPlinth * 0.84);
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.55],
        [L.rSpire * 0.86, L.plinthH * 0.55],
        [L.rSpire * 1.00, L.plinthH + L.spireH * 0.22],
        [L.rSpire * 0.92, L.plinthH + L.spireH * 0.56],
        [L.rSpire * 0.76, L.plinthH + L.spireH * 0.76],
        [L.rSpire * 0.22, L.plinthH + L.spireH * 0.96],
        [0, L.plinthH + L.spireH]
    ], 6)));
    const mainSpire = makeMesh('obsidian_monolith_main', mainSpireGeo, matObsidian);
    mainSpire.rotation.y = Math.PI / 6;
    animGroup.add(markNamedPart(mainSpire));
    mainSpireGeo.dispose();

    const crownSeatGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rSpire * 0.46, L.plinthH + L.spireH * 0.76],
        [L.rSpire * 0.68, L.plinthH + L.spireH * 0.80],
        [L.rSpire * 0.58, L.plinthH + L.spireH * 0.88],
        [L.rSpire * 0.34, L.plinthH + L.spireH * 0.86]
    ], 6)));
    animGroup.add(makeMesh('obsidian_crown_collar', crownSeatGeo, matMetal));
    crownSeatGeo.dispose();

    for (let v = 0; v < 3; v++) {
        const ang = (v * Math.PI * 2) / 3 + 0.18;
        const veinPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = 0.14 + (k / 5) * 0.66;
            const y = L.plinthH + L.spireH * u;
            const r = evalSpireR(u) + 0.0045 * S;
            const twist = ang + Math.sin(u * Math.PI * 2.2) * 0.22;
            veinPts.push([Math.cos(twist) * r, y, Math.sin(twist) * r]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.0045 * S, 0.006 * S, 0.003 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`memory_vein_${v + 1}`, veinGeo, matCore, false));
        veinGeo.dispose();
    }

    for (let c = 0; c < 3; c++) {
        const ang = (c * Math.PI * 2) / 3 + Math.PI / 3;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const clawPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = (k / 5) * 0.68;
            const y = L.plinthH * 0.88 + L.spireH * u;
            const r = evalSpireR(u) + 0.009 * S + (1 - u) * 0.008 * S;
            clawPts.push([ca * r, y, sa * r]);
        }
        const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.008 * S, 0.0045 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`cradle_claw_${c + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    for (let i = 0; i < shardCount; i++) {
        const baseAng = (i * Math.PI * 2) / shardCount + 0.42;
        const jitterAng = (rand() - 0.5) * 0.16;
        const ang = baseAng + jitterAng;
        const shardH = L.spireH * (0.44 + (i % 3) * 0.11 + rand() * 0.06);
        const rShard = L.rSpire * (0.44 + (i % 2) * 0.10);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.024 * S],
            [rShard * 0.88, -0.024 * S],
            [rShard, shardH * 0.30],
            [rShard * 0.78, shardH * 0.76],
            [0, shardH]
        ], 6)));
        const shard = makeMesh(`obsidian_shard_${i + 1}`, shardGeo, matObsidian);
        const radialDist = L.rSpire * 0.96 + 0.014 * S;
        const sx = Math.cos(ang) * radialDist;
        const sz = Math.sin(ang) * radialDist;
        shard.position.set(sx, L.plinthH * 0.92, sz);
        const tiltOut = 0.24 + (i % 2) * 0.09 + (rand() - 0.5) * 0.05;
        shard.rotation.set(Math.sin(ang) * tiltOut, -ang, -Math.cos(ang) * tiltOut);
        animGroup.add(shard);
        shardGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(rShard * 1.5, 0.022 * S, rShard * 1.5, 0.004 * S, 1, 2.2));
        const clampMesh = makeMesh(`shard_clamp_${i + 1}`, clampGeo, matMetal);
        clampMesh.position.set(sx * 1.04, L.plinthH * 0.96, sz * 1.04);
        clampMesh.rotation.y = -ang;
        animGroup.add(clampMesh);
        clampGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.044 * S], [0.032 * S, 0], [0, 0.048 * S]
    ], 6)));
    const coreMesh = makeMesh('memory_core_prism', coreGeo, matCore, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const bezelPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * 0.042 * S, 0, Math.sin(a) * 0.042 * S]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.0045 * S, 18, 6, { closed: true, profile: 'strap' });
    const bezelMesh = makeMesh('memory_core_bezel', bezelGeo, matRing, false);
    bezelMesh.rotation.set(0.35, 0, -0.25);
    bezelMesh.userData.allowFloat = true;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    if (hasRuneRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.18] });
        const ringPts = [];
        for (let k = 0; k <= 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0075 * S, 32, 6, { closed: true, profile: 'strap' });
        const ringMesh = makeMesh('orbit_rune_ring', ringGeo, matRing, false);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(ringMesh));
        ringGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.015 * S], [0.011 * S, 0], [0, 0.015 * S]
        ], 4)));
        for (let p = 0; p < 4; p++) {
            const a = (p * Math.PI) * 0.5;
            const pip = makeMesh(`orbit_rune_pip_${p + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.44, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_memory_stone_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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