// Asset: ultra_surge_energy_can | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, high-fidelity 3D tall energy drink can asset featuring G2 beveled contours, metallic pop-tab, and a neon-emissive fuel indicator.

export const meta = {
    id: 'ultra_surge_energy_can',
    name: 'Ultra Surge Energy Can',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['energy_drink', 'can', 'cyberpunk', 'scifi', 'loot', 'powerup', 'neon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.0, max: 1.0, step: 0.1 },
        hasProtectiveCap: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Surge Original', values: { rarity: 'epic', accentColor: '', fillRatio: 0.85, hasProtectiveCap: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Surge Micro Shot', values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasProtectiveCap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Surge Tallboy', values: { rarity: 'legendary', accentColor: '', fillRatio: 1.00, hasProtectiveCap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Glow', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.90, hasProtectiveCap: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Acid Surge Zero', values: { rarity: 'legendary', accentColor: '#39FF14', fillRatio: 0.65, hasProtectiveCap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_hack_stim', 'tactical_shield_battery', 'overcharge_power_cell', 'holographic_credits_puck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeCanvasDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        mountSurfaceDecal
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.0, 1.0, 0.85);
    const hasProtectiveCap = options.hasProtectiveCap !== undefined ? Boolean(options.hasProtectiveCap) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasProtectiveCap, nightMode, scale: S });

    const PALETTES = {
        rare: { primary: '#252932', metal: '#A5B5C1', neon: '#2F81F7', graphic: 'SURGE BLUE' },
        epic: { primary: '#1B1C22', metal: '#D4A24C', neon: '#FF9E2C', graphic: 'SURGE AMBER' },
        legendary: { primary: '#111215', metal: '#FF3B6B', neon: '#FF3B6B', graphic: 'SURGE CHERRY' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({ 
        S, 
        rCan: 0.052 * S, 
        canH: 0.176 * S, 
        neckR: 0.046 * S, 
        lipY: 0.006 * S 
    });

    const matCanBody = makeMat('mat_can_body', 'primary_surface', { color: pal.primary, roughness: 0.28, metalness: 0.54 });
    const matMetalCap = makeMat('mat_metal_cap', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matNeonGlow = makeMat('mat_neon_glow', 'emissive_core', {
        color: neonHex, roughness: 0.12, metalness: 0.02,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.40, nightEmissive: neonHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matToughCap = makeMat('mat_tough_cap', 'glass_clear', { color: '#EEF5FB', roughness: 0.35, metalness: 0.05, transparent: true, opacity: 0.50 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const n = rHex(applied.accentColor, p.neon);
        if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.primary);
        if (matByName.mat_metal_cap) matByName.mat_metal_cap.color.set(p.metal);
        if (matByName.mat_neon_glow) {
            matByName.mat_neon_glow.color.set(n);
            setDayEmissive(matByName.mat_neon_glow, n, 0.40);
            setNightEmissive(matByName.mat_neon_glow, n, 1.50);
        }
    });

    const canBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCan * 0.88, 0],
        [L.rCan, L.lipY],
        [L.rCan, L.canH * 0.93],
        [L.neckR, L.canH * 0.97],
        [L.neckR, L.canH],
        [0, L.canH]
    ], 20));
    const mainCanMesh = markNamedPart(makeMesh('can_body_cylinder', canBodyGeo, matCanBody));
    animGroup.add(mainCanMesh);
    canBodyGeo.dispose();

    const canCapRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.neckR * 0.96, L.canH - 0.002 * S],
        [L.rCan * 0.98, L.canH - 0.001 * S],
        [L.rCan * 0.98, L.canH + 0.003 * S],
        [L.neckR, L.canH + 0.004 * S],
        [L.neckR * 0.85, L.canH + 0.002 * S],
        [0, L.canH + 0.001 * S]
    ], 18));
    animGroup.add(makeMesh('can_top_cap_rim', canCapRimGeo, matMetalCap));
    canCapRimGeo.dispose();

    const pullTabMesh = makeMesh('can_pull_tab', makeRoundedBox(0.015 * S, 0.003 * S, 0.026 * S, 0.0012 * S, 1, 1), matMetalCap);
    pullTabMesh.position.set(0, L.canH + 0.0015 * S, 0.014 * S);
    pullTabMesh.rotation.x = 0.05; // Subtle lift
    animGroup.add(pullTabMesh);

    const pullTabRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.003 * S, 0],
        [0.006 * S, 0],
        [0.006 * S, 0.002 * S],
        [0.003 * S, 0.002 * S]
    ], 8));
    const pullTabRing = makeMesh('can_pull_tab_ring', pullTabRingGeo, matMetalCap);
    pullTabRing.position.set(0, L.canH + 0.002 * S, 0.022 * S);
    animGroup.add(pullTabRing);
    pullTabRingGeo.dispose();

    const baseChamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.001 * S],
        [L.rCan * 0.84, 0.001 * S],
        [L.rCan * 0.92, 0.004 * S],
        [L.rCan * 0.70, 0.008 * S],
        [0, 0.005 * S]
    ], 16));
    animGroup.add(makeMesh('can_base_recess', baseChamberGeo, matMetalCap));
    baseChamberGeo.dispose();

    const stripW = 0.014 * S;
    const stripH = L.canH * 0.65;
    const stripD = 0.004 * S;
    const verticalInd = makeMesh('can_emissive_charge_strip', makeRoundedBox(stripW, stripH, stripD, 0.002 * S, 1, 2.5), matNeonGlow);
    verticalInd.position.set(0, L.canH * 0.48, L.rCan - 0.001 * S);
    animGroup.add(verticalInd);

    const levelIndicatorH = stripH * fillRatio;
    if (levelIndicatorH > 0.005 * S) {
        const energyFluidMesh = makeMesh('can_charge_level_fill', makeRoundedBox(stripW * 0.74, levelIndicatorH, stripD * 1.2, 0.001 * S, 1, 2), matNeonGlow);
        energyFluidMesh.position.set(0, L.canH * 0.48 - (stripH * 0.5) + (levelIndicatorH * 0.5), L.rCan);
        animGroup.add(energyFluidMesh);
    }

    const brandDecalMat = makeCanvasDecal('brand_overlay', [256, 128], (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        ctx.fillRect(0, 0, w, h);
        
        ctx.font = 'bold 36px Arial';
        ctx.fillStyle = pal.metal;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ULTRA', w * 0.5, h * 0.32, w * 0.8);
        
        ctx.font = 'bold 44px Arial';
        ctx.fillStyle = neonHex;
        ctx.fillText('SURGE', w * 0.5, h * 0.72, w * 0.9);
    }, { transparent: false, roughness: 0.32, metalness: 0.10 });

    mountSurfaceDecal('brand_wrap_fwd', mainCanMesh, brandDecalMat, [0.09 * S, 0.05 * S], {
        face: '+z',
        surfaceOffset: 0.0025,
        shape: 'flat'
    });

    if (hasProtectiveCap) {
        const protectiveDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.neckR, L.canH],
            [L.rCan * 0.98, L.canH + 0.002 * S],
            [L.rCan * 0.98, L.canH + 0.012 * S],
            [L.rCan * 0.78, L.canH + 0.024 * S],
            [0, L.canH + 0.026 * S]
        ], 16));
        animGroup.add(makeMesh('protective_dome_cap', protectiveDomeGeo, matToughCap));
        protectiveDomeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.canH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_can_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}