// Asset: radiant_warming_stone | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Blueprint: A stylized G2-rounded volcanic geothermal heating relic.
// Designed with a deep, pulsing magma-infused central runic core protected by modular brass hardware.

export const meta = {
    id: 'radiant_warming_stone',
    name: 'Radiant Warming Stone',
    pack: 'volcanic_lava',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic'],
    sceneTags: ['rune', 'ore', 'stone', 'geothermal', 'lava', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        magmaType: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'amber', 'obsidian_blue'] },
        runeAccent: { type: 'color', group: 'style', default: '' },
        erosionDepth: { type: 'number', group: 'proportion', default: 0.55, min: 0.35, max: 0.85, step: 0.05 },
        hasCageBars: { type: 'boolean', group: 'structure', default: true },
        nightActive: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magmatic Hearth Stone', values: { magmaType: 'crimson', runeAccent: '', erosionDepth: 0.55, hasCageBars: true, nightActive: false, scale: 1.0 } },
        compact_min: { label: 'Warm Ember Pebble', values: { magmaType: 'amber', runeAccent: '', erosionDepth: 0.35, hasCageBars: false, nightActive: false, scale: 0.80 } },
        grand_max: { label: 'Colossal Caldera Relic', values: { magmaType: 'crimson', runeAccent: '', erosionDepth: 0.85, hasCageBars: true, nightActive: false, scale: 1.25 } },
        night_or_state: { label: 'Supercharged Flare Core', values: { magmaType: 'crimson', runeAccent: '#FF3B6B', erosionDepth: 0.65, hasCageBars: true, nightActive: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep Blue Geyser Node', values: { magmaType: 'obsidian_blue', runeAccent: '#00E5FF', erosionDepth: 0.50, hasCageBars: false, nightActive: false, scale: 1.0 } }
    },
    relatedAssets: ['magma_golem_mount', 'volcanic_hex_shrine', 'obsidian_spellblade', 'lava_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const magmaType = pick(options.magmaType, ['crimson', 'amber', 'obsidian_blue'], 'crimson');
    const runeAccent = typeof options.runeAccent === 'string' ? options.runeAccent.trim() : '';
    const erosionDepth = clamp(options.erosionDepth, 0.35, 0.85, 0.55);
    const hasCageBars = options.hasCageBars !== undefined ? Boolean(options.hasCageBars) : true;
    const nightActive = Boolean(options.nightActive);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ magmaType, runeAccent, erosionDepth, hasCageBars, nightActive, scale: S });

    const CORES = {
        crimson: { glowing: '#FF3B6B', iron: '#3A414A', brass: '#D4A24C' },
        amber: { glowing: '#FF9E2C', iron: '#2E333B', brass: '#E6B84C' },
        obsidian_blue: { glowing: '#00E5FF', iron: '#1F242D', brass: '#B8C4D0' }
    };
    const pal = CORES[magmaType] || CORES.crimson;
    const activeHex = resolveHex(runeAccent, pal.glowing);

    const L = strictLayout({ S, rBody: 0.16 * S, bodyH: 0.22 * S, rCollar: 0.08 * S, cageW: 0.19 * S });

    const matBasalt = makeMat('mat_stone_basalt', 'stone_mineral', { color: pal.iron, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matLavaCore = makeMat('mat_lava_core', 'emissive_core', {
        color: activeHex, roughness: 0.18, metalness: 0.02,
        emissive: activeHex, emissiveIntensity: nightActive ? 1.60 : 0.40,
        dayEmissive: activeHex, dayEmissiveIntensity: 0.40, nightEmissive: activeHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matHardware = makeMat('mat_stone_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = CORES[applied.magmaType] || CORES.crimson;
        const g = rHex(applied.runeAccent, p.glowing);
        if (matByName.mat_stone_basalt) matByName.mat_stone_basalt.color.set(p.iron);
        if (matByName.mat_stone_hardware) matByName.mat_stone_hardware.color.set(p.brass);
        if (matByName.mat_lava_core) {
            matByName.mat_lava_core.color.set(g);
            setDayEmissive(matByName.mat_lava_core, g, 0.40);
            setNightEmissive(matByName.mat_lava_core, g, 1.60);
        }
    });

    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 0.70, 0.005 * S], [L.rBody, L.bodyH * 0.40], [L.rBody * 0.92, L.bodyH * 0.75],
        [L.rCollar, L.bodyH], [L.rCollar * 0.70, L.bodyH + 0.015 * S], [0, L.bodyH + 0.018 * S]
    ], 16));
    const mainBody = makeMesh('warming_basalt_body', bodyGeo, matBasalt);
    animGroup.add(markNamedPart(mainBody));
    bodyGeo.dispose();

    const glowOffsetZ = L.rBody * 0.98;
    const coreGeo = makeRoundedBox(L.rBody * 0.50, L.bodyH * 0.45, L.rBody * 0.50, 0.024 * S, 1, 2.3);
    const lavaCore = makeMesh('warming_magma_core', coreGeo, matLavaCore, false);
    lavaCore.position.set(0, L.bodyH * 0.42, 0);
    animGroup.add(markNamedPart(lavaCore));
    coreGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.80, L.bodyH - 0.012 * S], [L.rCollar * 1.30, L.bodyH - 0.006 * S],
        [L.rCollar * 1.30, L.bodyH + 0.022 * S], [L.rCollar * 0.80, L.bodyH + 0.022 * S]
    ], 12));
    animGroup.add(makeMesh('warming_collar_bracing', collarGeo, matHardware));
    collarGeo.dispose();

    const ringCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.40, L.bodyH + 0.024 * S], [L.rCollar * 0.85, L.bodyH + 0.024 * S],
        [L.rCollar * 0.85, L.bodyH + 0.045 * S], [L.rCollar * 0.35, L.bodyH + 0.052 * S], [0, L.bodyH + 0.052 * S]
    ], 12));
    animGroup.add(makeMesh('warming_ring_cap', ringCapGeo, matHardware));
    ringCapGeo.dispose();

    const ringHandleGeo = makeTaperedTube([
        [0, L.bodyH + 0.048 * S, 0],
        [0, L.bodyH + 0.115 * S, 0.022 * S],
        [0, L.bodyH + 0.132 * S, 0],
        [0, L.bodyH + 0.115 * S, -0.022 * S],
        [0, L.bodyH + 0.048 * S, 0]
    ], 0.011 * S, 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('warming_ring_handle', ringHandleGeo, matHardware));
    ringHandleGeo.dispose();

    const moltenDripGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const [di, dx, dy, dz, ds] of [
        [1, 0.045, 0.38, 0.13, 1.0],
        [2, -0.12, 0.42, 0.06, 0.9],
        [3, 0.02, 0.48, -0.14, 1.1],
        [4, -0.05, 0.32, -0.11, 0.8]
    ]) {
        const drip = makeMesh(`warming_lava_drip_${di}`, moltenDripGeo, matLavaCore, false);
        drip.position.set(dx * S, L.bodyH * dy, dz * S);
        drip.scale.setScalar(ds);
        animGroup.add(drip);
    }
    moltenDripGeo.dispose();

    if (hasCageBars) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBody * 0.74, 0], [L.rBody * 0.78, 0.022 * S], [L.rBody * 0.65, 0.022 * S], [0, 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('warming_pedestal_base', baseRingGeo, matHardware));
        baseRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const frac = k / 5;
                const y = 0.018 * S + frac * (L.bodyH - 0.018 * S);
                const u = Math.max(0, Math.min(1, y / L.bodyH));
                const rBodyAtY = L.rCollar + (L.rBody - L.rCollar) * Math.sin(u * Math.PI);
                const r = rBodyAtY + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`warming_cage_bar_${i + 1}`, ribGeo, matHardware));
            ribGeo.dispose();
        }
    }

    const decalMat = makeCanvasDecal('decal_magma_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = activeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.lineWidth = w * 0.08;
        ctx.strokeStyle = activeHex;
        ctx.stroke();

        ctx.fillStyle = activeHex;
        ctx.font = `bold ${Math.floor(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♨', w * 0.5, h * 0.52);
    }, {
        transparent: true,
        emissive: activeHex,
        emissiveIntensity: nightActive ? 1.80 : 0.45,
        dayEmissive: activeHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: activeHex,
        nightEmissiveIntensity: 1.80
    });

    mountSurfaceDecal('rune_front_decal', mainBody, decalMat, [0.065 * S, 0.065 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: true
    });

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_warming_stone_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}