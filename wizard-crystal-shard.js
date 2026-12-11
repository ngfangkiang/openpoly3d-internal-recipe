// Asset: wizard_crystal_shard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic / mage_chibi) | Rig: handheld_showcase
export const meta = {
    id: 'wizard_crystal_shard',
    name: 'Wizard Crystal Shard',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'mana_crystal'],
    sceneTags: ['wizard', 'crystal', 'shard', 'magic', 'mana', 'arcane', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasRunicRing: { type: 'boolean', group: 'structure', default: true },
        hasSideShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Wizard Shard', values: { rarity: 'epic', accentColor: '', shardHeight: 0.44, hasRunicRing: true, hasSideShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mana Sliver', values: { rarity: 'rare', accentColor: '', shardHeight: 0.34, hasRunicRing: false, hasSideShards: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Archmage Grand Prism', values: { rarity: 'legendary', accentColor: '', shardHeight: 0.56, hasRunicRing: true, hasSideShards: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Astral Night Resonance', values: { rarity: 'epic', accentColor: '#00E5FF', shardHeight: 0.46, hasRunicRing: true, hasSideShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Solitary Crystal', values: { rarity: 'legendary', accentColor: '#FF3B6B', shardHeight: 0.48, hasRunicRing: true, hasSideShards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spellbook_pedestal', 'golden_elixir_flask', 'wizard_star_staff', 'arcane_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.34, 0.56, 0.44);
    const hasRunicRing = options.hasRunicRing !== undefined ? Boolean(options.hasRunicRing) : true;
    const hasSideShards = options.hasSideShards !== undefined ? Boolean(options.hasSideShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shardHeight, hasRunicRing, hasSideShards, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { crystal: '#38B6FF', side: '#2563EB', core: '#00E5FF', brass: '#B8C4D0', stone: '#4B5563', trim: '#283A5E' },
        epic: { crystal: '#9D6BFF', side: '#6D28D9', core: '#C084FC', brass: '#D4A24C', stone: '#454C5C', trim: '#3B285C' },
        legendary: { crystal: '#FF5C8D', side: '#BE185D', core: '#FF9E2C', brass: '#E6B84C', stone: '#3E424D', trim: '#5C1E38' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const shardH = shardHeight * S;
    const plinthH = 0.088 * S;
    const rShard = 0.084 * S;
    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.148 * S,
        rPlinthMid: 0.128 * S,
        rPlinthTop: 0.118 * S,
        rCollar: 0.096 * S,
        shardBaseY: plinthH - 0.012 * S,
        shardH,
        rShard,
        rCore: rShard * 0.50,
        coreY: plinthH + shardH * 0.48,
        rRingInner: Math.max(rShard + 0.056 * S, 0.144 * S),
        rRingOuter: Math.max(rShard + 0.072 * S, 0.160 * S),
        ringY: plinthH + shardH * 0.56,
        hasRunicRing,
        hasSideShards
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_plinth_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.06,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrassRing = makeMat('mat_brass_ring', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matCrystalOuter = makeMat('mat_crystal_outer', 'glass_clear', {
        color: crystalHex,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCrystalSide = makeMat('mat_crystal_side', 'primary_surface', {
        color: pal.side,
        roughness: 0.15,
        metalness: 0.18,
        hdrClearcoat: 0.78,
        hdrClearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_rune_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#241B38';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.62;
            const py = cy + Math.sin(a) * rad * 0.62;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.34,
        metalness: 0.25,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
        if (matByName.mat_crystal_outer) matByName.mat_crystal_outer.color.set(c);
        if (matByName.mat_crystal_side) matByName.mat_crystal_side.color.set(p.side);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.42);
            setNightEmissive(matByName.mat_crystal_core, g, 1.50);
        }
        if (matByName.mat_rune_medallion_decal) {
            setDayEmissive(matByName.mat_rune_medallion_decal, g, 0.18);
            setNightEmissive(matByName.mat_rune_medallion_decal, g, 0.85);
        }
    });

    const evalShardR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.22) return L.rShard * (0.58 + (t / 0.22) * 0.42);
        if (t < 0.68) return L.rShard * (1.0 - ((t - 0.22) / 0.46) * 0.14);
        return L.rShard * 0.86 * (1.0 - (t - 0.68) / 0.32);
    };

    // 1. Primary Carved Arcane Stone Plinth & Brass Cradle
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.96, 0.026 * S],
        [L.rPlinthMid, 0.036 * S],
        [L.rPlinthMid, 0.060 * S],
        [0, 0.060 * S]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthBaseGeo, matStone)));
    plinthBaseGeo.dispose();

    const plinthDeckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.056 * S],
        [L.rPlinthTop, 0.056 * S],
        [L.rPlinthTop * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    animGroup.add(makeMesh('plinth_stone_deck', plinthDeckGeo, matStone));
    plinthDeckGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.034 * S],
        [L.rPlinthMid + 0.005 * S, 0.034 * S],
        [L.rPlinthMid + 0.005 * S, 0.050 * S],
        [0, 0.050 * S]
    ], 8));
    animGroup.add(makeMesh('plinth_velvet_inlay', inlayGeo, matTrim));
    inlayGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rCollar, L.plinthH - 0.008 * S],
        [L.rCollar * 1.06, L.plinthH + 0.016 * S],
        [L.rCollar * 0.88, L.plinthH + 0.026 * S],
        [0, L.plinthH + 0.020 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.010 * S],
        [L.rShard * 0.72, L.plinthH + 0.010 * S],
        [L.rShard * 0.80, L.plinthH + 0.034 * S],
        [0, L.plinthH + 0.034 * S]
    ], 12));
    animGroup.add(makeMesh('shard_brass_seat', seatGeo, matBrass));
    seatGeo.dispose();

    // Front & back circular brass rune medallions + decals for 4-view polish
    const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [0.028 * S, -0.008 * S],
        [0.030 * S, 0.006 * S],
        [0.025 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 14));
    medalGeo.rotateX(Math.PI * 0.5);
    const medFront = makeMesh('plinth_medallion_front', medalGeo, matBrass);
    medFront.position.set(0, 0.044 * S, L.rPlinthMid * 0.94);
    animGroup.add(medFront);
    mountSurfaceDecal('plinth_rune_decal_front', medFront, matRuneDecal, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const medBack = makeMesh('plinth_medallion_back', medalGeo, matBrass);
    medBack.position.set(0, 0.044 * S, -L.rPlinthMid * 0.94);
    medBack.rotation.y = Math.PI;
    animGroup.add(medBack);
    mountSurfaceDecal('plinth_rune_decal_back', medBack, matRuneDecal, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    medalGeo.dispose();

    // Plinth corner rivets & brass cradle studs
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * L.rPlinthMid * 0.98, 0.042 * S, Math.sin(ang) * L.rPlinthMid * 0.98);
        animGroup.add(rv);

        const stud = makeMesh(`shard_claw_stud_${i + 1}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rCollar * 1.02, L.plinthH + 0.014 * S, Math.sin(ang) * L.rCollar * 1.02);
        stud.scale.setScalar(0.82);
        animGroup.add(stud);
    }
    rivetGeo.dispose();

    // 4 Sculpted Brass Talon Claws gripping the main crystal spire
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const frac = k / 5;
            const y = L.plinthH + 0.006 * S + frac * L.shardH * 0.42;
            const u = (y - L.shardBaseY) / L.shardH;
            const r = evalShardR(u) + (0.014 - frac * 0.008) * S;
            pts.push([c * r, y, s * r]);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`shard_claw_${i + 1}`, clawGeo, matBrass));
        clawGeo.dispose();
    }

    // 2. Hero Faceted Outer Crystal Spire (grounded inside brass cradle)
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shardBaseY],
        [L.rShard * 0.58, L.shardBaseY + 0.006 * S],
        [L.rShard, L.shardBaseY + L.shardH * 0.22],
        [L.rShard * 0.94, L.shardBaseY + L.shardH * 0.50],
        [L.rShard * 0.86, L.shardBaseY + L.shardH * 0.68],
        [0, L.shardBaseY + L.shardH]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('wizard_crystal_outer', outerCrystalGeo, matCrystalOuter, false)));
    outerCrystalGeo.dispose();

    // 3. Articulated Energy Core Pivot (`core_pivot`) — Opaque Luminous Inner Prism + Floating Apex Tip
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0]);
    registerJoint(corePivot, {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    const coreH = L.shardH * 0.44;
    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreH * 0.50],
        [L.rCore * 0.88, -coreH * 0.14],
        [L.rCore, coreH * 0.10],
        [0, coreH * 0.50]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('wizard_crystal_core', innerCoreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    innerCoreGeo.dispose();

    const apexGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [0.018 * S, -0.004 * S],
        [0, 0.032 * S]
    ], 6)));
    const apexMesh = makeMesh('wizard_crystal_crown_tip', apexGeo, matCore, false);
    apexMesh.position.set(0, L.shardBaseY + L.shardH + 0.038 * S - L.coreY, 0);
    apexMesh.userData.allowFloat = true;
    corePivot.add(apexMesh);
    apexGeo.dispose();

    // 4. Optional Asymmetric Daughter Shards & Spiral Brass Wire Wrap (`hasSideShards`)
    if (hasSideShards) {
        const sideConfigs = [
            { tag: 'l', ang: 2.24, rDist: L.rPlinthTop * 0.72, h: L.shardH * 0.42, r: L.rShard * 0.44, tiltX: -0.26, tiltZ: -0.34 },
            { tag: 'r', ang: -0.92, rDist: L.rPlinthTop * 0.70, h: L.shardH * 0.30, r: L.rShard * 0.38, tiltX: 0.24, tiltZ: 0.30 }
        ];
        for (const cfg of sideConfigs) {
            const sx = Math.cos(cfg.ang) * cfg.rDist;
            const sz = Math.sin(cfg.ang) * cfg.rDist;
            const sockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.012 * S],
                [cfg.r * 1.18, -0.012 * S],
                [cfg.r * 1.24, 0.018 * S],
                [cfg.r * 0.94, 0.028 * S],
                [0, 0.024 * S]
            ], 8));
            const sockMesh = makeMesh(`side_shard_socket_${cfg.tag}`, sockGeo, matBrass);
            sockMesh.position.set(sx, L.plinthH - 0.004 * S, sz);
            sockMesh.rotation.set(cfg.tiltX * 0.5, 0, cfg.tiltZ * 0.5);
            animGroup.add(sockMesh);
            sockGeo.dispose();

            const subGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cfg.r * 0.80, 0.010 * S],
                [cfg.r, cfg.h * 0.48],
                [cfg.r * 0.78, cfg.h * 0.74],
                [0, cfg.h]
            ], 6)));
            const subMesh = makeMesh(`side_crystal_shard_${cfg.tag}`, subGeo, matCrystalSide);
            subMesh.position.set(sx, L.plinthH - 0.006 * S, sz);
            subMesh.rotation.set(cfg.tiltX, cfg.ang, cfg.tiltZ);
            animGroup.add(subMesh);
            subGeo.dispose();
        }

        const wrapPts = [];
        const wrapSteps = 22;
        for (let i = 0; i <= wrapSteps; i++) {
            const t = i / wrapSteps;
            const y = L.plinthH + 0.022 * S + t * L.shardH * 0.34;
            const u = (y - L.shardBaseY) / L.shardH;
            const r = evalShardR(u) + 0.008 * S;
            const a = t * Math.PI * 2.5 + 0.4;
            wrapPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
        }
        const wrapGeo = bakeConvexEdgeHighlight(makeTaperedTube(wrapPts, 0.0045 * S, 20, 6, { profile: 'strap' }));
        animGroup.add(makeMesh('shard_spiral_wire_wrap', wrapGeo, matBrass));
        wrapGeo.dispose();

        const lastPt = wrapPts[wrapPts.length - 1];
        const claspGeo = new THREE.OctahedronGeometry(0.013 * S, 0);
        const claspMesh = makeMesh('shard_wire_gem_clasp', claspGeo, matCore, false);
        claspMesh.position.set(lastPt[0], lastPt[1], lastPt[2]);
        animGroup.add(claspMesh);
        claspGeo.dispose();
    }

    // 5. Optional Orbiting Astrolabe Runic Ring & Floating Motes (`ring_1_pivot`)
    if (hasRunicRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0]);
        registerJoint(ring1Pivot, {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.28, 0, -0.18], pos: [0, 0, 0] });

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -0.008 * S],
            [L.rRingOuter, -0.006 * S],
            [L.rRingOuter, 0.006 * S],
            [L.rRingInner, 0.008 * S],
            [L.rRingInner, -0.008 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('ring_astrolabe_band', ringGeo, matBrassRing));
        ringMesh.userData.allowFloat = true;
        ring1Offset.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = new THREE.OctahedronGeometry(0.012 * S, 0);
        const rMidRing = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`ring_rune_node_${i + 1}`, pipGeo, matBrassRing);
            pip.position.set(Math.cos(a) * rMidRing, 0, Math.sin(a) * rMidRing);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.020 * S],
            [0.012 * S, 0],
            [0, 0.024 * S]
        ], 5)));
        for (const [mi, ma, my] of [[1, 0.78, 0.024 * S], [2, 3.92, -0.020 * S]]) {
            const mote = makeMesh(`orbit_mana_mote_${mi}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(ma) * (L.rRingOuter + 0.018 * S), my, Math.sin(ma) * (L.rRingOuter + 0.018 * S));
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_aura', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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