// Asset: arena_gold_pile | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi colosseum gold hoard with stacked coin pillars, bullion ingots, trophy chalice, draped velvet banner, and glowing victory crystal.
export const meta = {
    id: 'arena_gold_pile',
    name: 'Arena Gold Pile',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_hoard', 'arena_reward'],
    sceneTags: ['arena', 'gold', 'coins', 'treasure', 'hoard', 'loot', 'pickup', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.30, step: 0.06 },
        hasTrophyChalice: { type: 'boolean', group: 'structure', default: true },
        hasArenaBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Arena Hoard',
            values: { rarity: 'epic', accentColor: '', pileHeight: 1.0, hasTrophyChalice: true, hasArenaBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Skirmish Coin Stash',
            values: { rarity: 'common', accentColor: '', pileHeight: 0.75, hasTrophyChalice: false, hasArenaBanner: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Grand Purse',
            values: { rarity: 'legendary', accentColor: '', pileHeight: 1.26, hasTrophyChalice: true, hasArenaBanner: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Torchlit Victory Hoard',
            values: { rarity: 'epic', accentColor: '#FF9E2C', pileHeight: 1.06, hasTrophyChalice: true, hasArenaBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sapphire Tribute Pile',
            values: { rarity: 'rare', accentColor: '#00E5FF', pileHeight: 0.90, hasTrophyChalice: false, hasArenaBanner: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arena_champion_chest', 'gladiator_laurel_crown', 'colosseum_victory_banner', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileHeight = clamp(options.pileHeight, 0.72, 1.30, 1.0);
    const hasTrophyChalice = options.hasTrophyChalice !== undefined ? Boolean(options.hasTrophyChalice) : true;
    const hasArenaBanner = options.hasArenaBanner !== undefined ? Boolean(options.hasArenaBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, pileHeight, hasTrophyChalice, hasArenaBanner, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { gold: '#D8A842', ingot: '#E5BC5A', bronze: '#8C6238', cloth: '#8E3538', gem: '#FF9E2C', gemSec: '#3B8C5A', stone: '#B9A382' },
        rare: { gold: '#E2B43C', ingot: '#F0CA58', bronze: '#7E6444', cloth: '#2956A8', gem: '#00E5FF', gemSec: '#A371F7', stone: '#AEB2BA' },
        epic: { gold: '#EAB836', ingot: '#F7D056', bronze: '#946230', cloth: '#A82436', gem: '#FF3B6B', gemSec: '#2ED573', stone: '#B89E78' },
        legendary: { gold: '#F2C032', ingot: '#FFE066', bronze: '#A86E28', cloth: '#7A1F42', gem: '#FF9E2C', gemSec: '#00E5FF', stone: '#C4AA80' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        pileHeight,
        rBase: 0.275 * S,
        baseH: 0.026 * S,
        rMound: 0.235 * S,
        moundH: 0.195 * S * pileHeight,
        rStack: 0.032 * S,
        rCoin: 0.026 * S,
        coinThick: 0.008 * S,
        ingotW: 0.098 * S,
        ingotH: 0.034 * S,
        ingotD: 0.048 * S,
        rChalice: 0.056 * S,
        chaliceH: 0.145 * S,
        rMedallion: 0.048 * S,
        rCoreGem: 0.036 * S,
        coreY: 0.026 * S + 0.195 * S * pileHeight + 0.034 * S
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_gold_coins', 'primary_surface', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal', aoMode: 'warm', weathering: 'subtle'
    });
    const matIngot = makeMat('mat_gold_ingot', 'metal_hardware', {
        color: pal.ingot, roughness: 0.21, metalness: 0.58, hdrMetalness: 0.95, aoMode: 'warm'
    });
    const matBronze = makeMat('mat_bronze_trim', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoMode: 'warm'
    });
    const matCloth = makeMat('mat_velvet_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGemCore = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGemSec = makeMat('mat_gem_accent', 'glass_clear', {
        color: pal.gemSec, roughness: 0.12, metalness: 0.22,
        emissive: pal.gemSec, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.gemSec, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.gemSec, nightEmissiveIntensity: 0.55
    });

    const matArenaSeal = makeCanvasDecal('mat_arena_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#D9A434';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#7A4E16';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF0A8';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#6B4212';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.32);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.32);
        ctx.moveTo(cx + r * 0.36, cy + r * 0.32);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.32);
        ctx.stroke();

        ctx.fillStyle = '#6B4212';
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', cx, cy + r * 0.50, w * 0.54);
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_gold_coins) matByName.mat_gold_coins.color.set(p.gold);
        if (matByName.mat_gold_ingot) matByName.mat_gold_ingot.color.set(p.ingot);
        if (matByName.mat_bronze_trim) matByName.mat_bronze_trim.color.set(p.bronze);
        if (matByName.mat_velvet_banner) matByName.mat_velvet_banner.color.set(p.cloth);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.30);
            setNightEmissive(matByName.mat_gem_core, g, 1.45);
        }
        if (matByName.mat_gem_accent) {
            matByName.mat_gem_accent.color.set(p.gemSec);
            setDayEmissive(matByName.mat_gem_accent, p.gemSec, 0.08);
            setNightEmissive(matByName.mat_gem_accent, p.gemSec, 0.55);
        }
    });

    // 1. Primary Base: Sculpted Arena Travertine Ring & Recessed Sand Pad
    const stoneRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 1.02, L.baseH * 0.55],
        [L.rBase * 0.94, L.baseH],
        [L.rBase * 0.80, L.baseH * 0.84],
        [0, L.baseH * 0.78]
    ], 18));
    const stoneBase = markNamedPart(makeMesh('arena_stone_plinth', stoneRingGeo, matStone));
    animGroup.add(stoneBase);
    stoneRingGeo.dispose();

    const bronzeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.94, L.baseH * 0.55],
        [L.rBase * 1.035, L.baseH * 0.62],
        [L.rBase * 1.015, L.baseH * 0.96],
        [L.rBase * 0.91, L.baseH * 1.02],
        [L.rBase * 0.88, L.baseH * 0.78]
    ], 18));
    animGroup.add(makeMesh('arena_plinth_bronze_rim', bronzeRimGeo, matBronze));
    bronzeRimGeo.dispose();

    // 2. Primary Coin Mound (Layered Organic Blobs Embedded in Plinth)
    const mainMoundGeo = makeLatheProfile([
        [0, L.baseH * 0.50],
        [L.rMound * 1.04, L.baseH * 0.55],
        [L.rMound * 0.98, L.baseH + L.moundH * 0.22],
        [L.rMound * 0.78, L.baseH + L.moundH * 0.56],
        [L.rMound * 0.48, L.baseH + L.moundH * 0.86],
        [L.rMound * 0.18, L.baseH + L.moundH],
        [0, L.baseH + L.moundH * 1.02]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('gold_coin_mound_core', mainMoundGeo, matGold)));
    mainMoundGeo.dispose();

    const subMounds = [
        { name: 'gold_mound_lobe_fl', pos: [0.095 * S, L.baseH + L.moundH * 0.24, 0.082 * S], r: 0.115 * S, sx: 1.15, sy: 0.62 * pileHeight, sz: 1.05, seed: 11 },
        { name: 'gold_mound_lobe_fr', pos: [-0.105 * S, L.baseH + L.moundH * 0.22, 0.075 * S], r: 0.108 * S, sx: 1.12, sy: 0.58 * pileHeight, sz: 1.08, seed: 23 },
        { name: 'gold_mound_lobe_back', pos: [-0.025 * S, L.baseH + L.moundH * 0.30, -0.095 * S], r: 0.125 * S, sx: 1.24, sy: 0.68 * pileHeight, sz: 1.02, seed: 37 }
    ];
    for (const sm of subMounds) {
        const blobGeo = makeSmoothBlob(sm.r, { wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: sm.sx, scaleY: sm.sy, scaleZ: sm.sz, seed: sm.seed });
        const blobMesh = makeMesh(sm.name, blobGeo, matGold);
        blobMesh.position.set(sm.pos[0], sm.pos[1], sm.pos[2]);
        animGroup.add(blobMesh);
        blobGeo.dispose();
    }

    // 3. Secondary Mass: Ribbed Stacked Coin Pillars (All 4 Views Covered)
    const makeCoinStackGeo = (radius, height, coinCount) => {
        const pts = [[0, 0], [radius, 0]];
        const stepH = height / coinCount;
        for (let i = 0; i < coinCount; i++) {
            const y0 = i * stepH;
            const yMid = y0 + stepH * 0.5;
            const y1 = y0 + stepH;
            pts.push([radius * 1.04, y0 + stepH * 0.18]);
            pts.push([radius * 1.04, yMid + stepH * 0.22]);
            pts.push([radius * 0.94, y1]);
        }
        pts.push([radius * 0.84, height + 0.002 * S], [0, height + 0.002 * S]);
        return bakeConvexEdgeHighlight(makeLatheProfile(pts, 14));
    };

    const stackDefs = [
        { name: 'coin_stack_front_l', pos: [0.145 * S, L.baseH * 0.72, 0.115 * S], h: 0.088 * S * pileHeight, n: 6, rot: [0.04, 0.2, -0.05] },
        { name: 'coin_stack_front_r', pos: [-0.155 * S, L.baseH * 0.72, 0.105 * S], h: 0.072 * S * pileHeight, n: 5, rot: [-0.03, -0.4, 0.04] },
        { name: 'coin_stack_mid_r', pos: [-0.175 * S, L.baseH * 0.75, -0.025 * S], h: 0.104 * S * pileHeight, n: 7, rot: [0.05, 0.5, 0.06] },
        { name: 'coin_stack_back_l', pos: [0.132 * S, L.baseH * 0.78, -0.125 * S], h: 0.096 * S * pileHeight, n: 6, rot: [-0.04, 0.9, -0.03] },
        { name: 'coin_stack_back_r', pos: [-0.095 * S, L.baseH * 0.78, -0.148 * S], h: 0.082 * S * pileHeight, n: 5, rot: [-0.05, -0.7, 0.04] },
        { name: 'coin_stack_upper_r', pos: [-0.078 * S, L.baseH + L.moundH * 0.42, 0.048 * S], h: 0.068 * S * pileHeight, n: 5, rot: [0.06, 0.3, 0.08] }
    ];
    for (const st of stackDefs) {
        const sGeo = makeCoinStackGeo(L.rStack, st.h, st.n);
        const sMesh = makeMesh(st.name, sGeo, matIngot);
        sMesh.position.set(st.pos[0], st.pos[1], st.pos[2]);
        sMesh.rotation.set(st.rot[0], st.rot[1], st.rot[2]);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    // 4. Secondary Mass: Trapezoidal Bullion Ingots
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ingotW, L.ingotH, L.ingotD, 0.006 * S, 2, 2.3, 0.76));
    const ingotDefs = [
        { name: 'gold_ingot_front_1', pos: [-0.065 * S, L.baseH + L.moundH * 0.32, 0.135 * S], rot: [0.22, 0.38, -0.08] },
        { name: 'gold_ingot_front_2', pos: [-0.058 * S, L.baseH + L.moundH * 0.48, 0.112 * S], rot: [0.16, 0.62, 0.06] },
        { name: 'gold_ingot_right_1', pos: [0.142 * S, L.baseH + L.moundH * 0.28, -0.015 * S], rot: [-0.10, 1.28, -0.26] },
        { name: 'gold_ingot_back_1', pos: [0.032 * S, L.baseH + L.moundH * 0.42, -0.122 * S], rot: [-0.28, -0.22, 0.08] },
        { name: 'gold_ingot_back_2', pos: [-0.115 * S, L.baseH + L.moundH * 0.34, -0.088 * S], rot: [-0.20, 0.85, 0.18] }
    ];
    for (const ig of ingotDefs) {
        const igMesh = makeMesh(ig.name, ingotGeo, matIngot);
        igMesh.position.set(ig.pos[0], ig.pos[1], ig.pos[2]);
        igMesh.rotation.set(ig.rot[0], ig.rot[1], ig.rot[2]);
        animGroup.add(igMesh);
    }
    ingotGeo.dispose();

    // 5. Apex Gilded Cradle & Animated Core Victory Gem (core_pivot)
    const cradleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.moundH * 0.84],
        [L.rCoreGem * 1.38, L.baseH + L.moundH * 0.86],
        [L.rCoreGem * 1.18, L.baseH + L.moundH * 1.04],
        [L.rCoreGem * 0.72, L.baseH + L.moundH * 1.08],
        [0, L.baseH + L.moundH * 0.96]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('apex_gem_cradle', cradleBaseGeo, matBronze)));
    cradleBaseGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const clawPts = [
            [c * L.rCoreGem * 1.05, L.baseH + L.moundH * 0.94, s * L.rCoreGem * 1.05],
            [c * L.rCoreGem * 1.24, L.coreY - 0.006 * S, s * L.rCoreGem * 1.24],
            [c * L.rCoreGem * 0.82, L.coreY + L.rCoreGem * 0.45, s * L.rCoreGem * 0.82]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.0065 * S, 0.005 * S, 0.003 * S], 8, 6);
        animGroup.add(makeMesh(`apex_cradle_claw_${i + 1}`, clawGeo, matBronze));
        clawGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0.35, 0] });
    const rawOcta = new THREE.OctahedronGeometry(L.rCoreGem, 0);
    rawOcta.scale(0.88, 1.32, 0.88);
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawOcta));
    coreOffset.add(markNamedPart(makeMesh('victory_core_crystal', coreGemGeo, matGemCore)));
    coreGemGeo.dispose();

    // 6. Optional Structure Knob #1: Arena Champion's Trophy Chalice
    if (hasTrophyChalice) {
        const chaliceGroup = makeOffsetGroup(animGroup, 'trophy_chalice_mount', {
            pos: [0.088 * S, L.baseH + L.moundH * 0.58, -0.025 * S],
            rot: [0.12, -0.45, -0.28]
        });

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S],
            [L.rChalice * 0.62, -0.018 * S],
            [L.rChalice * 0.54, 0.008 * S],
            [L.rChalice * 0.24, 0.024 * S],
            [L.rChalice * 0.28, 0.048 * S],
            [L.rChalice * 0.88, 0.072 * S],
            [L.rChalice, L.chaliceH],
            [L.rChalice * 1.10, L.chaliceH + 0.012 * S],
            [L.rChalice * 0.86, L.chaliceH + 0.012 * S],
            [L.rChalice * 0.76, 0.074 * S],
            [0, 0.068 * S]
        ], 16));
        chaliceGroup.add(markNamedPart(makeMesh('arena_trophy_chalice', cupGeo, matIngot)));
        cupGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rChalice * 0.90, L.chaliceH * 0.72],
            [L.rChalice * 1.06, L.chaliceH * 0.75],
            [L.rChalice * 1.08, L.chaliceH * 0.86],
            [L.rChalice * 0.94, L.chaliceH * 0.89]
        ], 16));
        chaliceGroup.add(makeMesh('chalice_laurel_band', bandGeo, matBronze));
        bandGeo.dispose();

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const handlePts = [
                [sgn * L.rChalice * 0.82, L.chaliceH * 0.88, 0],
                [sgn * L.rChalice * 1.48, L.chaliceH * 0.96, 0],
                [sgn * L.rChalice * 1.42, L.chaliceH * 0.56, 0],
                [sgn * L.rChalice * 0.72, L.chaliceH * 0.50, 0]
            ];
            const hGeo = makeTaperedTube(handlePts, [0.007 * S, 0.0085 * S, 0.0075 * S, 0.006 * S], 10, 6);
            chaliceGroup.add(makeMesh(`chalice_handle_${sideTag}`, hGeo, matBronze));
            hGeo.dispose();
        }

        const cupGemRaw = new THREE.OctahedronGeometry(0.016 * S, 0);
        const cupGemGeo = bakeConvexEdgeHighlight(makeFaceted(cupGemRaw));
        const cupGem = makeMesh('chalice_crest_gem', cupGemGeo, matGemCore);
        cupGem.position.set(0, L.chaliceH * 0.80, L.rChalice * 1.04);
        chaliceGroup.add(cupGem);
        cupGemGeo.dispose();
    }

    // 7. Optional Structure Knob #2: Draped Arena Velvet Banner & Seal Medallion
    if (hasArenaBanner) {
        const sashPts = [
            [-0.015 * S, L.baseH + L.moundH * 0.64, 0.065 * S],
            [0.032 * S, L.baseH + L.moundH * 0.36, 0.148 * S],
            [0.062 * S, L.baseH + 0.018 * S, 0.215 * S],
            [0.088 * S, L.baseH * 0.52, 0.272 * S]
        ];
        const sashGeo = makeTaperedTube(sashPts, [0.028 * S, 0.034 * S, 0.038 * S, 0.036 * S], 12, 8, {
            profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('arena_velvet_banner_sash', sashGeo, matCloth)));
        sashGeo.dispose();

        const fringeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2));
        const fringe = makeMesh('banner_gold_fringe', fringeGeo, matIngot);
        fringe.position.set(0.090 * S, L.baseH * 0.56, 0.275 * S);
        fringe.rotation.set(0.28, 0.36, -0.05);
        animGroup.add(fringe);
        fringeGeo.dispose();

        const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rMedallion, 0],
            [L.rMedallion * 1.03, 0.006 * S],
            [L.rMedallion, 0.014 * S],
            [L.rMedallion * 0.90, 0.016 * S],
            [0, 0.016 * S]
        ], 18));
        const medalMesh = markNamedPart(makeMesh('arena_champion_medallion', medalGeo, matIngot));
        medalMesh.position.set(0.026 * S, L.baseH + 0.018 * S, 0.195 * S);
        medalMesh.rotation.set(0.46, 0.18, -0.10);
        animGroup.add(medalMesh);
        medalGeo.dispose();

        const decalSize = L.rMedallion * 1.66;
        mountSurfaceDecal('arena_seal_decal', medalMesh, matArenaSeal, [decalSize, decalSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // 8. Tertiary Details: Loose Oversized Coins & Cut Accent Gems
    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin, 0],
        [L.rCoin * 1.04, L.coinThick * 0.5],
        [L.rCoin, L.coinThick],
        [L.rCoin * 0.82, L.coinThick * 0.85],
        [0, L.coinThick * 0.85]
    ], 12));
    const looseCoins = [
        [0.195, 0.022, 0.145, 0.16, 0.4, -0.12],
        [-0.192, 0.022, 0.158, 0.12, -0.5, 0.14],
        [-0.088, 0.022, 0.215, 0.22, 0.2, 0.08],
        [0.118, 0.095, 0.135, 0.42, 0.8, -0.25],
        [-0.135, 0.105, 0.068, 0.35, -0.6, 0.38],
        [0.188, 0.024, -0.075, -0.14, 1.1, -0.18],
        [-0.178, 0.024, -0.125, -0.18, -0.9, 0.16],
        [0.065, 0.024, -0.198, -0.24, 0.3, -0.06],
        [-0.028, 0.125, -0.112, -0.45, 0.5, 0.12],
        [0.015, 0.138, 0.088, 0.48, -0.2, -0.08]
    ];
    for (let i = 0; i < looseCoins.length; i++) {
        const [cx, cy, cz, rx, ry, rz] = looseCoins[i];
        const cMesh = makeMesh(`gold_coin_loose_${i + 1}`, coinGeo, i % 2 === 0 ? matIngot : matGold);
        cMesh.position.set(cx * S, Math.max(L.baseH * 0.72, cy * S * (cy > 0.05 ? pileHeight : 1)), cz * S);
        cMesh.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
        animGroup.add(cMesh);
    }
    coinGeo.dispose();

    const gemRaw = new THREE.OctahedronGeometry(0.022 * S, 0);
    gemRaw.scale(1.0, 1.25, 0.85);
    const accentGemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    const gemSpots = [
        { name: 'hoard_gem_front_r', pos: [-0.118 * S, L.baseH + L.moundH * 0.36, 0.125 * S], rot: [0.35, 0.5, 0.25], useCore: false },
        { name: 'hoard_gem_front_l', pos: [0.115 * S, L.baseH + L.moundH * 0.44, 0.095 * S], rot: [0.25, -0.4, -0.32], useCore: true },
        { name: 'hoard_gem_back_l', pos: [0.092 * S, L.baseH + L.moundH * 0.52, -0.088 * S], rot: [-0.38, 0.7, -0.22], useCore: false },
        { name: 'hoard_gem_back_r', pos: [-0.088 * S, L.baseH + L.moundH * 0.46, -0.105 * S], rot: [-0.32, -0.6, 0.28], useCore: true }
    ];
    for (const gs of gemSpots) {
        const gMesh = makeMesh(gs.name, accentGemGeo, gs.useCore ? matGemCore : matGemSec);
        gMesh.position.set(gs.pos[0], gs.pos[1], gs.pos[2]);
        gMesh.rotation.set(gs.rot[0], gs.rot[1], gs.rot[2]);
        animGroup.add(gMesh);
    }
    accentGemGeo.dispose();

    // 9. Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.baseH + L.moundH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_arena_gold_pile', type: 'box', parentNode: animGroup, layer: 'pickup' });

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