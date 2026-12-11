// Asset: wizard_crystal_shard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Shading: hybrid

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
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['crystal', 'shard', 'wizard', 'arcane', 'magic', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasRuneRings: { type: 'boolean', group: 'structure', default: true },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Amethyst Shard',
            values: { rarity: 'epic', accentColor: '', shardHeight: 1.0, hasRuneRings: true, hasFiligreeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Apprentice Crystal',
            values: { rarity: 'rare', accentColor: '', shardHeight: 0.75, hasRuneRings: false, hasFiligreeCrown: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Archmage Sovereign Relic',
            values: { rarity: 'legendary', accentColor: '', shardHeight: 1.25, hasRuneRings: true, hasFiligreeCrown: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Night Resonance',
            values: { rarity: 'epic', accentColor: '#00E5FF', shardHeight: 1.05, hasRuneRings: true, hasFiligreeCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Crimson Focus',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', shardHeight: 1.10, hasRuneRings: false, hasFiligreeCrown: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_spellbook_tome', 'wizard_staff_relic', 'mystic_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.75, 1.30, 1.0);
    const hasRuneRings = options.hasRuneRings !== undefined ? Boolean(options.hasRuneRings) : true;
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shardHeight, hasRuneRings, hasFiligreeCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        rare: { core: '#00D4FF', outer: '#A8EEFF', spire: '#2F81F7', metal: '#B8C4D0', stone: '#525964', velvet: '#27406B' },
        epic: { core: '#B66BFF', outer: '#E5CCFF', spire: '#7E3AF2', metal: '#D4A24C', stone: '#4B4E5C', velvet: '#4A235A' },
        legendary: { core: '#FF3B6B', outer: '#FFD1DF', spire: '#E0245E', metal: '#E6B84C', stone: '#3E424B', velvet: '#6B1D2F' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.088 * S;
    const shardH = 0.36 * S * shardHeight;
    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.145 * S,
        rPlinthTop: 0.118 * S,
        rCup: 0.098 * S,
        shardBaseY: plinthH - 0.018 * S,
        shardH,
        rShard: 0.086 * S,
        rCore: 0.044 * S,
        coreCenterY: plinthH + shardH * 0.46,
        rRing1: 0.188 * S,
        rRing2: 0.220 * S,
        hasRuneRings,
        hasFiligreeCrown
    });

    const matStone = makeMat('mat_shard_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_shard_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_shard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_shard_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCrystalOuter = makeMat('mat_shard_crystal_outer', 'glass_clear', {
        color: pal.outer, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_shard_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSpire = makeMat('mat_shard_spire', 'primary_surface', {
        color: pal.spire, roughness: 0.16, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_shard_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2A2338';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.66;
            const py = cy + Math.sin(a) * rad * 0.66;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.42);
        ctx.lineTo(cx + rad * 0.24, cy);
        ctx.lineTo(cx, cy + rad * 0.42);
        ctx.lineTo(cx - rad * 0.24, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.24,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_shard_stone) matByName.mat_shard_stone.color.set(p.stone);
        if (matByName.mat_shard_velvet) matByName.mat_shard_velvet.color.set(p.velvet);
        if (matByName.mat_shard_metal) matByName.mat_shard_metal.color.set(p.metal);
        if (matByName.mat_shard_ring_metal) matByName.mat_shard_ring_metal.color.set(p.metal);
        if (matByName.mat_shard_crystal_outer) matByName.mat_shard_crystal_outer.color.set(p.outer);
        if (matByName.mat_shard_core) {
            matByName.mat_shard_core.color.set(g);
            setDayEmissive(matByName.mat_shard_core, g, 0.42);
            setNightEmissive(matByName.mat_shard_core, g, 1.45);
        }
        if (matByName.mat_shard_spire) {
            matByName.mat_shard_spire.color.set(p.spire);
            setDayEmissive(matByName.mat_shard_spire, g, 0.12);
            setNightEmissive(matByName.mat_shard_spire, g, 0.55);
        }
        if (matByName.mat_shard_rune_decal) {
            setDayEmissive(matByName.mat_shard_rune_decal, g, 0.20);
            setNightEmissive(matByName.mat_shard_rune_decal, g, 1.10);
        }
    });

    const evalShardOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shardBaseY) / L.shardH));
        if (u < 0.22) return L.rShard * (0.68 + (u / 0.22) * 0.32);
        if (u < 0.72) return L.rShard * (1.0 - ((u - 0.22) / 0.50) * 0.18);
        return L.rShard * 0.82 * (1.0 - (u - 0.72) / 0.28);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.024 * S],
        [L.rPlinthTop, L.plinthH - 0.016 * S], [L.rPlinthTop * 0.88, L.plinthH], [0, L.plinthH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('shard_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.86, L.plinthH - 0.014 * S], [L.rPlinthTop * 1.05, L.plinthH - 0.014 * S],
        [L.rPlinthTop * 1.02, L.plinthH + 0.008 * S], [L.rPlinthTop * 0.84, L.plinthH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('shard_plinth_trim', trimRingGeo, matMetal));
    trimRingGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rCup * 0.94, L.plinthH - 0.004 * S],
        [L.rCup * 0.90, L.plinthH + 0.018 * S], [0, L.plinthH + 0.020 * S]
    ], 16);
    animGroup.add(makeMesh('shard_velvet_pad', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCup * 0.74, L.plinthH + 0.002 * S], [L.rCup * 1.02, L.plinthH + 0.008 * S],
        [L.rCup * 0.98, L.plinthH + 0.036 * S], [L.rCup * 0.70, L.plinthH + 0.032 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('shard_socket_cup', cupGeo, matMetal)));
    cupGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`shard_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rPlinthBot * 0.92, 0.036 * S, Math.sin(ang) * L.rPlinthBot * 0.92);
        animGroup.add(stud);
    }
    rivetGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.014 * S, 0.006 * S, 2, 2.4));
    const medallionMesh = markNamedPart(makeMesh('shard_front_crest_plaque', medallionGeo, matMetal));
    medallionMesh.position.set(0, L.plinthH * 0.56, L.rPlinthBot * 0.88);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('shard_rune_medallion_decal', medallionMesh, matRuneDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const outerShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shardBaseY],
        [L.rShard * 0.68, L.shardBaseY],
        [L.rShard, L.shardBaseY + L.shardH * 0.22],
        [L.rShard * 0.82, L.shardBaseY + L.shardH * 0.72],
        [L.rShard * 0.28, L.shardBaseY + L.shardH * 0.94],
        [0, L.shardBaseY + L.shardH]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('shard_main_outer', outerShardGeo, matCrystalOuter, false)));
    outerShardGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    const coreHalfH = L.shardH * 0.28;
    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreHalfH],
        [L.rCore * 0.56, -coreHalfH * 0.45],
        [L.rCore, 0],
        [L.rCore * 0.62, coreHalfH * 0.52],
        [0, coreHalfH]
    ], 6)));
    const innerCoreMesh = markNamedPart(makeMesh('shard_inner_core', innerCoreGeo, matCore, false));
    innerCoreMesh.userData.allowFloat = true;
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const coreBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCore * 0.82, -0.010 * S], [L.rCore * 1.18, 0], [L.rCore * 0.82, 0.010 * S]
    ], 6)));
    const coreBandMesh = makeMesh('shard_core_band', coreBandGeo, matMetal, false);
    coreBandMesh.userData.allowFloat = true;
    corePivot.add(coreBandMesh);
    coreBandGeo.dispose();

    const spireSpecs = [
        { ang: 0.48, dist: 0.072, h: 0.165, r: 0.032, tilt: 0.30 },
        { ang: 1.72, dist: 0.076, h: 0.190, r: 0.035, tilt: 0.26 },
        { ang: 2.95, dist: 0.070, h: 0.155, r: 0.030, tilt: 0.34 },
        { ang: 4.18, dist: 0.075, h: 0.180, r: 0.034, tilt: 0.28 },
        { ang: 5.38, dist: 0.068, h: 0.145, r: 0.028, tilt: 0.32 }
    ];
    for (let i = 0; i < spireSpecs.length; i++) {
        const sp = spireSpecs[i];
        const sh = sp.h * S * (0.85 + shardHeight * 0.15);
        const sr = sp.r * S;
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.018 * S], [sr * 0.72, -0.018 * S], [sr, sh * 0.24], [sr * 0.76, sh * 0.74], [0, sh]
        ], 5)));
        const spireMesh = makeMesh(`shard_side_spire_${i + 1}`, spireGeo, matSpire);
        const jitter = (rand() - 0.5) * 0.06;
        spireMesh.position.set(Math.cos(sp.ang) * sp.dist * S, L.plinthH + 0.008 * S, Math.sin(sp.ang) * sp.dist * S);
        spireMesh.rotation.set(Math.sin(sp.ang) * (sp.tilt + jitter), -sp.ang, -Math.cos(sp.ang) * (sp.tilt + jitter));
        animGroup.add(spireMesh);
        spireGeo.dispose();
    }

    const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShard * 0.62, L.plinthH + 0.028 * S], [L.rShard * 0.92, L.plinthH + 0.034 * S],
        [L.rShard * 0.86, L.plinthH + 0.052 * S], [L.rShard * 0.62, L.plinthH + 0.048 * S]
    ], 12));
    animGroup.add(makeMesh('shard_base_bezel', capRingGeo, matMetal));
    capRingGeo.dispose();

    if (hasFiligreeCrown) {
        const clawTopY = L.shardBaseY + L.shardH * 0.68;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const pts = [];
            const radii = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = L.plinthH + 0.008 * S + t * (clawTopY - (L.plinthH + 0.008 * S));
                const flare = t > 0.78 ? (t - 0.78) * 0.09 * S : 0;
                const r = evalShardOuterR(y) + 0.012 * S + flare;
                pts.push([c * r, y, s * r]);
                radii.push((0.0095 - t * 0.0045) * S);
            }
            const clawGeo = makeTaperedTube(pts, radii, 10, 6, { profile: 'strap', aspect: 0.62 });
            animGroup.add(makeMesh(`shard_cradle_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
            const gemY = L.plinthH + 0.068 * S;
            const gemR = evalShardOuterR(gemY) + 0.018 * S;
            const gemMesh = makeMesh(`shard_claw_gem_${i + 1}`, gemGeo, matCore, false);
            gemMesh.position.set(c * gemR, gemY, s * gemR);
            animGroup.add(gemMesh);
            gemGeo.dispose();
        }

        const collarY = L.shardBaseY + L.shardH * 0.34;
        const rCollar = evalShardOuterR(collarY) + 0.011 * S;
        const collarPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            collarPts.push([Math.cos(a) * rCollar, collarY, Math.sin(a) * rCollar]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.0075 * S, 18, 6, { closed: true, profile: 'strap', aspect: 0.55 });
        animGroup.add(makeMesh('shard_mid_collar', collarGeo, matMetal));
        collarGeo.dispose();

        const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.060 * S, 0.014 * S, 0.005 * S, 2, 2.3));
        const backClasp = makeMesh('shard_back_clasp', backClaspGeo, matMetal);
        backClasp.position.set(0, L.plinthH * 0.56, -L.rPlinthBot * 0.88);
        animGroup.add(backClasp);
        backClaspGeo.dispose();
    }

    if (hasRuneRings) {
        const ringConfigs = [
            { name: 'ring_1_pivot', offset: 'ring_1_offset', r: L.rRing1, rot: [0.34, 0, 0.22], rpm: 18, pips: 4 },
            { name: 'ring_2_pivot', offset: 'ring_2_offset', r: L.rRing2, rot: [-0.38, 0.45, -0.26], rpm: -13, pips: 4 }
        ];
        for (let ri = 0; ri < ringConfigs.length; ri++) {
            const cfg = ringConfigs[ri];
            const ringPivot = mountPivotAtLocal(cfg.name, animGroup, [0, L.coreCenterY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y' }
            });
            const ringOffset = makeOffsetGroup(ringPivot, cfg.offset, { rot: cfg.rot });

            const loopPts = [];
            for (let k = 0; k < 24; k++) {
                const a = (k / 24) * Math.PI * 2;
                loopPts.push([Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r]);
            }
            const hoopGeo = makeTaperedTube(loopPts, 0.0065 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.48 });
            const hoopMesh = markNamedPart(makeMesh(`shard_orbit_ring_${ri + 1}`, hoopGeo, matRingMetal, false));
            hoopMesh.userData.allowFloat = true;
            ringOffset.add(hoopMesh);
            hoopGeo.dispose();

            const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
            for (let p = 0; p < cfg.pips; p++) {
                const a = (p / cfg.pips) * Math.PI * 2 + ri * 0.4;
                const pip = makeMesh(`shard_ring_${ri + 1}_pip_${p + 1}`, pipGeo, matCore, false);
                pip.position.set(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r);
                pip.scale.set(0.85, 1.35, 0.85);
                pip.userData.allowFloat = true;
                ringOffset.add(pip);
            }
            pipGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crystal_shard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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