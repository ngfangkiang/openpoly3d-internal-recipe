// Asset: sentinel_spear_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: A monumental Greco-Roman marble guardian statue holding a gilded sentinel spear atop a structured stone plinth.

export const meta = {
    id: 'sentinel_spear_statue',
    name: 'Sentinel Spear Marble Statue',
    pack: 'greco_roman',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'statue', 'sculpture', 'greco_roman', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'obsidian_gold', 'terracotta_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spearRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pentelic Marble Statue', values: { colorway: 'pentelic_marble', accentColor: '', spearRatio: 1.0, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Garden Guardian', values: { colorway: 'pentelic_marble', accentColor: '', spearRatio: 0.9, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Colossal Sentinel Landmark', values: { colorway: 'pentelic_marble', accentColor: '', spearRatio: 1.15, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Beacon of Elden Guard', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', spearRatio: 1.05, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Imperial Terracotta', values: { colorway: 'terracotta_bronze', accentColor: '#FF9E2C', spearRatio: 1.0, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_solar_obelisk', 'golden_medieval_tavern', 'golden_city_asphalt_road', 'golden_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'obsidian_gold', 'terracotta_bronze'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spearRatio = clamp(options.spearRatio, 0.85, 1.15, 1.0);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spearRatio, hasFloodlights, nightMode, scale: S });

    const PALETTES = {
        pentelic_marble: { stone: '#EEF5FB', trim: '#D4A24C', dark: '#525964', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#1A1E24', trim: '#E2C285', dark: '#0C0E12', glow: '#00E5FF' },
        terracotta_bronze: { stone: '#A85D45', trim: '#B8C4D0', dark: '#4E2C22', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 8.5 * S,
        plinthH: 1.5 * S,
        pedestalW: 5.6 * S,
        pedestalH: 3.5 * S,
        statueH: 19.5 * S,
        spearH: 26.5 * S * spearRatio
    });

    const matStone = makeMat('mat_sentinel_stone', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.04 });
    const matTrim = makeMat('mat_sentinel_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_sentinel_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.05 });
    const matGlow = makeMat('mat_sentinel_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentinel_stone) matByName.mat_sentinel_stone.color.set(p.stone);
        if (matByName.mat_sentinel_trim) matByName.mat_sentinel_trim.color.set(p.trim);
        if (matByName.mat_sentinel_beacon) {
            matByName.mat_sentinel_beacon.color.set(g);
            setDayEmissive(matByName.mat_sentinel_beacon, g, 0.30);
            setNightEmissive(matByName.mat_sentinel_beacon, g, 1.80);
        }
    });

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.18 * S, 2, 2.5);
    const plinth = markNamedPart(makeMesh('sentinel_plinth_base', plinthGeo, matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const pedestalGeo = makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.14 * S, 2, 2.5, 0.94);
    const pedestal = markNamedPart(makeMesh('sentinel_pedestal', pedestalGeo, matStone));
    pedestal.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const entryPortal = markNamedPart(makeMesh('sentinel_inscription_niche', makeRecessedPanel(2.0 * S, 1.6 * S, 0.5 * S, 0.22 * S, 0.35 * S, 0.04 * S), matDark));
    entryPortal.position.set(0, L.plinthH + 0.8 * S, L.pedestalW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const matPlaque = makeCanvasDecal('mat_sentinel_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#16191E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(60, h * 0.45, w - 120, 20);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });
    mountSurfaceDecal('sentinel_plaque_sign', pedestal, matPlaque, [2.2 * S, 0.65 * S], { face: '+z', offsetUV: [0, 0.50 * S], surfaceOffset: 0.015 * S, parent: animGroup });

    const statueBaseY = L.plinthH + L.pedestalH - 0.04 * S;
    const statueGroup = makeMesh('sentinel_statue_body', makeRoundedBox(2.8 * S, L.statueH, 2.4 * S, 0.35 * S, 3, 2.15), matStone);
    statueGroup.position.set(0, statueBaseY + L.statueH * 0.5, 0);
    animGroup.add(statueGroup);

    const helmetGeo = makeRoundedBox(2.2 * S, 2.2 * S, 2.2 * S, 0.25 * S, 2, 2.3);
    const helmet = makeMesh('sentinel_galea_helmet', helmetGeo, matTrim);
    helmet.position.set(0, L.statueH * 0.42, 0.2 * S);
    statueGroup.add(helmet);
    helmetGeo.dispose();

    const capeGeo = makeRoundedBox(2.6 * S, L.statueH * 0.85, 0.4 * S, 0.18 * S, 2, 2.5);
    const cape = makeMesh('sentinel_sculpted_pallium', capeGeo, matDark);
    cape.position.set(0, -L.statueH * 0.05, -1.1 * S);
    statueGroup.add(cape);
    capeGeo.dispose();

    const shieldGeo = makeLatheProfile([
        [0, 0],
        [3.0 * S, 0],
        [3.0 * S, 0.2 * S],
        [0, 0.4 * S]
    ], 16);
    shieldGeo.rotateX(Math.PI * 0.5);
    const shield = makeMesh('sentinel_hoplon_shield', shieldGeo, matTrim);
    shield.position.set(-1.8 * S, -L.statueH * 0.05, 1.2 * S);
    shield.rotation.y = -Math.PI * 0.15;
    statueGroup.add(shield);
    shieldGeo.dispose();

    const spearShaftGeo = makeLatheProfile([
        [0, 0],
        [0.15 * S, 0],
        [0.15 * S, L.spearH],
        [0, L.spearH]
    ], 8);
    const spearShaft = makeMesh('sentinel_spear_shaft', spearShaftGeo, matDark);
    spearShaft.position.set(1.9 * S, statueBaseY, 1.4 * S);
    animGroup.add(spearShaft);
    spearShaftGeo.dispose();

    const spearTipGeo = makeLatheProfile([
        [0, 0],
        [0.45 * S, 0],
        [0.35 * S, 1.5 * S],
        [0.10 * S, 3.2 * S],
        [0, 3.5 * S]
    ], 4);
    const spearTip = makeMesh('sentinel_spear_blade', spearTipGeo, matTrim);
    spearTip.position.set(1.9 * S, statueBaseY + L.spearH, 1.4 * S);
    animGroup.add(spearTip);
    spearTipGeo.dispose();

    const beacon = makeMesh('sentinel_spear_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false);
    beacon.position.set(1.9 * S, statueBaseY + L.spearH + 3.65 * S, 1.4 * S);
    animGroup.add(beacon);

    const stepsGeo = makeRoundedBox(L.plinthW + 1.2 * S, 0.45 * S, L.plinthW + 1.2 * S, 0.12 * S, 1, 2.5);
    const baseStep = makeMesh('sentinel_plinth_steps', stepsGeo, matStone);
    baseStep.position.set(0, 0.225 * S, 0);
    animGroup.add(baseStep);
    stepsGeo.dispose();

    const corniceTop = makeMesh('sentinel_pedestal_cornice', makeRoundedBox(L.pedestalW + 0.35 * S, 0.35 * S, L.pedestalW + 0.35 * S, 0.08 * S, 1, 2.5), matTrim);
    corniceTop.position.set(0, L.plinthH + L.pedestalH - 0.15 * S, 0);
    animGroup.add(corniceTop);

    const cornerColumnsGeo = makeRoundedBox(0.48 * S, L.pedestalH - 0.22 * S, 0.48 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`sentinel_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerColumnsGeo, matDark);
            col.position.set(sx * (L.pedestalW * 0.45), L.plinthH + L.pedestalH * 0.5 - 0.08 * S, sz * (L.pedestalW * 0.45));
            animGroup.add(col);
        }
    }
    cornerColumnsGeo.dispose();

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.50 * S, 0.80 * S, 0.50 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`sentinel_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.22 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`sentinel_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose(); lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.pedestalW * 0.5 + 0.50 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [1.9 * S, statueBaseY + L.spearH + 4.1 * S, 1.4 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sentinel_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}