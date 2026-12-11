// Asset: mana_crystal | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mana_crystal',
    name: 'Mana Crystal',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mana_restore'],
    sceneTags: ['mana', 'crystal', 'gem', 'magic', 'arcane', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        clusterCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasRunicCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Mana Crystal',
            values: { rarity: 'epic', accentColor: '', crystalHeight: 0.42, clusterCount: 4, hasRunicCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Mana Shard',
            values: { rarity: 'common', accentColor: '', crystalHeight: 0.30, clusterCount: 2, hasRunicCage: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Cluster',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.54, clusterCount: 6, hasRunicCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Leyline Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.44, clusterCount: 4, hasRunicCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Solitary Spire',
            values: { rarity: 'rare', accentColor: '#FF3B6B', crystalHeight: 0.38, clusterCount: 0, hasRunicCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_spellbook', 'mana_potion_vial', 'runic_pedestal_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.30, 0.56, 0.42);
    const clusterCount = clampInt(options.clusterCount, 0, 6, 4);
    const hasRunicCage = options.hasRunicCage !== undefined ? Boolean(options.hasRunicCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, clusterCount, hasRunicCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { crystal: '#4CC3FF', core: '#00E5FF', glass: '#C7F2FF', metal: '#98A4B3', stone: '#6E7785' },
        rare: { crystal: '#2F6FD6', core: '#38D9FF', glass: '#B5E6FF', metal: '#B8C4D0', stone: '#646E7D' },
        epic: { crystal: '#6B4CE6', core: '#00E5FF', glass: '#C8E6FF', metal: '#D4A24C', stone: '#5C6373' },
        legendary: { crystal: '#D93870', core: '#FF9E2C', glass: '#FFD6E6', metal: '#E6B84C', stone: '#525964' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const manaHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        rBase: 0.165 * S,
        rCollar: 0.132 * S,
        baseH: 0.088 * S,
        crystalH: crystalHeight * S,
        rCrystal: 0.086 * S,
        rCore: 0.048 * S,
        rMedallion: 0.028 * S,
        rRing: 0.195 * S,
        ringY: (0.088 + crystalHeight * 0.56) * S
    });

    const matStone = makeMat('mat_crystal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_crystal_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_crystal_ring', 'secondary_trim', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCrystalSolid = makeMat('mat_crystal_shard', 'primary_surface', {
        color: crystalHex, roughness: 0.16, metalness: 0.18,
        emissive: manaHex, emissiveIntensity: nightMode ? 0.22 : 0.08,
        dayEmissive: manaHex, dayEmissiveIntensity: 0.08,
        nightEmissive: manaHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    const matCrystalGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matManaCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: manaHex, roughness: 0.12, metalness: 0.08,
        emissive: manaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: manaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: manaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_crystal_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3140';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = manaHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.34, cy);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.34, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#E8FFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28,
        emissive: manaHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: manaHex, dayEmissiveIntensity: 0.28,
        nightEmissive: manaHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const coreH = rHex(applied.accentColor, p.core);
        const shardH = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_crystal_stone) matByName.mat_crystal_stone.color.set(p.stone);
        if (matByName.mat_crystal_brass) matByName.mat_crystal_brass.color.set(p.metal);
        if (matByName.mat_crystal_ring) matByName.mat_crystal_ring.color.set(p.metal);
        if (matByName.mat_crystal_glass) matByName.mat_crystal_glass.color.set(p.glass);
        if (matByName.mat_crystal_shard) {
            matByName.mat_crystal_shard.color.set(shardH);
            setDayEmissive(matByName.mat_crystal_shard, coreH, 0.08);
            setNightEmissive(matByName.mat_crystal_shard, coreH, 0.22);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(coreH);
            setDayEmissive(matByName.mat_crystal_core, coreH, 0.45);
            setNightEmissive(matByName.mat_crystal_core, coreH, 1.55);
        }
        if (matByName.mat_crystal_rune_decal) {
            setDayEmissive(matByName.mat_crystal_rune_decal, coreH, 0.28);
            setNightEmissive(matByName.mat_crystal_rune_decal, coreH, 1.15);
        }
    });

    const evalCrystalR = (yLocal) => {
        const u = Math.max(0, Math.min(1, yLocal / L.crystalH));
        if (u < 0.22) return L.rCrystal * (0.72 + (u / 0.22) * 0.28);
        if (u < 0.72) return L.rCrystal * (1.0 - ((u - 0.22) / 0.50) * 0.14);
        return L.rCrystal * 0.86 * (1.0 - (u - 0.72) / 0.28);
    };

    // 1. Stepped octagonal stone plinth & brass socket bezel
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, L.baseH * 0.58],
        [L.rBase * 0.84, L.baseH * 0.72], [0, L.baseH * 0.72]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('crystal_stone_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.baseH * 0.64], [L.rCollar, L.baseH * 0.64],
        [L.rCollar * 0.90, L.baseH], [0, L.baseH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('crystal_plinth_collar', collarGeo, matStone)));
    collarGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.86], [L.rCrystal * 1.24, L.baseH * 0.86],
        [L.rCrystal * 1.32, L.baseH * 1.06], [L.rCrystal * 1.10, L.baseH * 1.22],
        [L.rCrystal * 0.78, L.baseH * 1.12], [0, L.baseH * 1.12]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('crystal_brass_rim', rimGeo, matBrass)));
    rimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`crystal_plinth_rivet_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rBase * 0.91, L.baseH * 0.42, Math.sin(ang) * L.rBase * 0.91);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Front runic medallion boss + circular decal
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.12, 0], [L.rMedallion, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const medallionBoss = makeMesh('crystal_medallion_boss', medGeo, matBrass);
    medallionBoss.rotation.x = Math.PI * 0.5;
    medallionBoss.position.set(0, L.baseH * 0.42, L.rBase * 0.90);
    animGroup.add(markNamedPart(medallionBoss));
    medGeo.dispose();

    const decalD = L.rMedallion * 1.72;
    const runeDecal = mountSurfaceDecal('crystal_rune_decal', medallionBoss, matRuneDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    if (runeDecal) markNamedPart(runeDecal);

    // Back-3/4 focal detail: rear brass latch clasp
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const rearClasp = makeMesh('crystal_rear_clasp', claspGeo, matBrass);
    rearClasp.position.set(0, L.baseH * 0.44, -L.rBase * 0.89);
    animGroup.add(markNamedPart(rearClasp));
    claspGeo.dispose();

    // 2. Hero faceted crystal inside zeroed core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.baseH, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });

    const outerPrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * S], [L.rCrystal * 0.72, -0.016 * S],
        [L.rCrystal, L.crystalH * 0.22], [L.rCrystal * 0.86, L.crystalH * 0.72],
        [0, L.crystalH]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('crystal_outer_prism', outerPrismGeo, matCrystalGlass, false)));
    outerPrismGeo.dispose();

    const innerCoreGeo = makeFaceted(makeLatheProfile([
        [0, 0.020 * S], [L.rCore * 0.70, 0.020 * S],
        [L.rCore, L.crystalH * 0.26], [L.rCore * 0.78, L.crystalH * 0.68],
        [0, L.crystalH * 0.86]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('crystal_inner_core', innerCoreGeo, matManaCore, false)));
    innerCoreGeo.dispose();

    const incGeo = makeFaceted(makeLatheProfile([
        [0, -0.022 * S], [0.015 * S, 0], [0, 0.026 * S]
    ], 6));
    for (const [idx, ix, iy, iz, sc, rz] of [
        [1, 0.024, 0.34, 0.016, 1.0, 0.22],
        [2, -0.022, 0.50, -0.018, 0.85, -0.28],
        [3, 0.008, 0.64, -0.020, 0.72, 0.16]
    ]) {
        const inc = makeMesh(`crystal_inner_inclusion_${idx}`, incGeo, matManaCore, false);
        inc.position.set(ix * S, L.crystalH * iy, iz * S);
        inc.rotation.z = rz;
        inc.scale.setScalar(sc);
        corePivot.add(inc);
    }
    incGeo.dispose();

    // Asymmetric secondary twin spire embedded in plinth beside main crystal
    const twinH = L.crystalH * 0.54;
    const twinR = L.rCrystal * 0.44;
    const twinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.018 * S], [twinR * 0.74, -0.018 * S],
        [twinR, twinH * 0.28], [twinR * 0.78, twinH * 0.74], [0, twinH]
    ], 6)));
    const twinSpire = makeMesh('crystal_twin_spire', twinGeo, matCrystalSolid);
    twinSpire.position.set(L.rCrystal * 0.94, L.baseH * 0.82, 0.024 * S);
    twinSpire.rotation.set(0.14, 0.35, -0.26);
    animGroup.add(markNamedPart(twinSpire));
    twinGeo.dispose();

    // 3. Satellite crystal cluster shards (controlled by clusterCount)
    const shardSpecs = [
        { ang: 1.18, hFrac: 0.44, rFrac: 0.36, tilt: 0.30 },
        { ang: 2.38, hFrac: 0.38, rFrac: 0.32, tilt: 0.34 },
        { ang: 3.55, hFrac: 0.48, rFrac: 0.38, tilt: 0.26 },
        { ang: 4.72, hFrac: 0.34, rFrac: 0.30, tilt: 0.36 },
        { ang: 5.58, hFrac: 0.41, rFrac: 0.34, tilt: 0.29 },
        { ang: 0.62, hFrac: 0.32, rFrac: 0.28, tilt: 0.35 }
    ];
    for (let i = 0; i < clusterCount; i++) {
        const sp = shardSpecs[i];
        const sH = L.crystalH * sp.hFrac;
        const sR = L.rCrystal * sp.rFrac;
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.020 * S], [sR * 0.76, -0.020 * S],
            [sR, sH * 0.28], [sR * 0.78, sH * 0.74], [0, sH]
        ], 6)));
        const shard = makeMesh(`crystal_cluster_shard_${i + 1}`, sGeo, matCrystalSolid);
        const rad = L.rCollar * 0.72;
        shard.position.set(Math.cos(sp.ang) * rad, L.baseH * 0.78, Math.sin(sp.ang) * rad);
        shard.rotation.order = 'YXZ';
        shard.rotation.y = -sp.ang + Math.PI * 0.5;
        shard.rotation.x = sp.tilt;
        animGroup.add(shard);
        sGeo.dispose();
    }

    // 4. Sculpted brass cradling claws & orbiting runic ring (hasRunicCage)
    if (hasRunicCage) {
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const yLocal = -0.010 * S + t * (L.crystalH * 0.58);
                const rOut = Math.max(L.rCrystal * 1.18, evalCrystalR(Math.max(0, yLocal)) + 0.014 * S) + Math.sin(t * Math.PI) * 0.020 * S;
                clawPts.push([c * rOut, L.baseH + yLocal, s * rOut]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`crystal_cage_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const tipPt = clawPts[clawPts.length - 1];
            const gem = makeMesh(`crystal_claw_gem_${i + 1}`, gemGeo, matManaCore, false);
            gem.position.set(tipPt[0], tipPt[1] + 0.006 * S, tipPt[2]);
            animGroup.add(gem);
        }
        gemGeo.dispose();

        // Orbiting arcane ring strictly clear of max body radius
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.24, 0, -0.18] });

        const ringPts = [];
        const ringSteps = 24;
        for (let k = 0; k < ringSteps; k++) {
            const a = (k / ringSteps) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.008 * S, 24, 6, { profile: 'strap', closed: true }));
        const ringMesh = makeMesh('crystal_orbit_ring', ringGeo, matRing);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(ringMesh));
        ringGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`crystal_ring_pip_${i + 1}`, pipGeo, matManaCore, false);
            pip.position.set(Math.cos(a) * (L.rRing + 0.010 * S), 0, Math.sin(a) * (L.rRing + 0.010 * S));
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseH + L.crystalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mana_crystal_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}