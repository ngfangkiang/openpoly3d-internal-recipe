// Asset: beehive_hanging_wild | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'beehive_hanging_wild',
    name: 'Beehive Hanging Wild',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'canopy', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'interactive_destructible', 'harvestable'],
    sceneTags: ['beehive', 'hive', 'wild', 'hanging', 'honey', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wild_honey', options: ['wild_honey', 'mossy_swamp', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beehiveScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 },
        hasSwarmVfx: { type: 'boolean', group: 'structure', default: true },
        honeyDripLevel: { type: 'number', group: 'structure', default: 2, min: 0, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wild Forest Beehive', values: { colorway: 'wild_honey', accentColor: '', beehiveScale: 1.0, hasSwarmVfx: true, honeyDripLevel: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Hanging Hive', values: { colorway: 'wild_honey', accentColor: '', beehiveScale: 0.8, hasSwarmVfx: false, honeyDripLevel: 1, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Overgrown Giant Hive', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', beehiveScale: 1.2, hasSwarmVfx: true, honeyDripLevel: 4, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Glow Lit Honeycomb', values: { colorway: 'royal_gold', accentColor: '#FFA726', beehiveScale: 1.0, hasSwarmVfx: true, honeyDripLevel: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dry Hollow Hive', values: { colorway: 'mossy_swamp', accentColor: '', beehiveScale: 1.0, hasSwarmVfx: false, honeyDripLevel: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_medieval_tavern', 'golden_vinyl_ranger', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wild_honey', 'mossy_swamp', 'royal_gold'], 'wild_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beehiveScale = clamp(options.beehiveScale, 0.8, 1.2, 1.0);
    const hasSwarmVfx = options.hasSwarmVfx !== undefined ? Boolean(options.hasSwarmVfx) : true;
    const honeyDripLevel = clamp(options.honeyDripLevel, 0, 4, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beehiveScale, hasSwarmVfx, honeyDripLevel, nightMode, scale: S });

    const PALETTES = {
        wild_honey: { hive: '#D7A15C', wraps: '#B37D3E', honey: '#FFB300', branch: '#6D4C41', leaves: '#4CAF50', glow: '#FFB300' },
        mossy_swamp: { hive: '#9E9D24', wraps: '#827717', honey: '#D84315', branch: '#4E342E', leaves: '#2E7D32', glow: '#D84315' },
        royal_gold: { hive: '#FFA000', wraps: '#FF6F00', honey: '#FFD54F', branch: '#5D4037', leaves: '#388E3C', glow: '#FFF59D' }
    };
    const pal = PALETTES[colorway] || PALETTES.wild_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        branchL: 2.2 * S,
        branchR: 0.08 * S,
        hiveH: 1.15 * beehiveScale * S,
        hiveR: 0.44 * beehiveScale * S,
        leavesR: 0.32 * S
    });

    // Semantic Slots Materials
    const matBranch = makeMat('mat_hive_branch', 'wood_natural', { color: pal.branch, roughness: 0.88, metalness: 0.04, microKind: 'bark' });
    const matHive = makeMat('mat_hive_body', 'organic_skin', { color: pal.hive, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matWraps = makeMat('mat_hive_wraps', 'organic_skin', { color: pal.wraps, roughness: 0.86, metalness: 0.02 });
    const matHoney = makeMat('mat_hive_honey', 'glass_clear', { color: pal.honey, roughness: 0.12, metalness: 0.18, surfaceFinish: 'glossy' });
    const matLeaves = makeMat('mat_hive_leaves', 'primary_surface', { color: pal.leaves, roughness: 0.78, metalness: 0.02 });
    const matHole = makeMat('mat_hive_hole', 'primary_surface', { color: '#1A1108', roughness: 0.95, metalness: 0.0 });
    const matGlow = makeMat('mat_hive_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wild_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hive_branch) matByName.mat_hive_branch.color.set(p.branch);
        if (matByName.mat_hive_body) matByName.mat_hive_body.color.set(p.hive);
        if (matByName.mat_hive_wraps) matByName.mat_hive_wraps.color.set(p.wraps);
        if (matByName.mat_hive_honey) matByName.mat_hive_honey.color.set(p.honey);
        if (matByName.mat_hive_leaves) matByName.mat_hive_leaves.color.set(p.leaves);
        if (matByName.mat_hive_glow) {
            matByName.mat_hive_glow.color.set(g);
            setDayEmissive(matByName.mat_hive_glow, g, 0.3);
            setNightEmissive(matByName.mat_hive_glow, g, 1.5);
        }
    });

    // 1. Hanging Anchor Structure (Branch and Support Mount)
    const branchPivot = makeMesh('hive_branch', makeRoundedBox(L.branchL, L.branchR * 2, L.branchR * 2, L.branchR * 0.4, 2, 2.45), matBranch);
    branchPivot.position.set(0, L.hiveH + 0.35 * S, 0);
    animGroup.add(branchPivot);

    const branchBase = makeMesh('hive_branch_mount', makeRoundedBox(0.4 * S, 0.2 * S, 0.4 * S, 0.08 * S, 2, 2.4), matBranch);
    branchBase.position.set(-L.branchL * 0.45, L.hiveH + 0.35 * S, 0);
    animGroup.add(branchBase);

    // Chunky organic leaves at the branch base for chibi staging
    const leavesGeo = makeSmoothBlob(L.leavesR, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.8, scaleZ: 1.1 });
    for (const [li, lx, ly, lz, rotY] of [
        [1, -L.branchL * 0.38, L.hiveH + 0.48 * S, 0.15 * S, 0.5],
        [2, -L.branchL * 0.42, L.hiveH + 0.32 * S, -0.22 * S, -0.8],
        [3, L.branchL * 0.35, L.hiveH + 0.42 * S, 0.1 * S, 1.2]
    ]) {
        const leafCluster = makeMesh(`branch_leaves_${li}`, leavesGeo, matLeaves);
        leafCluster.position.set(lx, ly, lz);
        leafCluster.rotation.y = rotY;
        animGroup.add(leafCluster);
    }
    leavesGeo.dispose();

    // 2. Main Clay-Like Ribbed Beehive
    // Use watertight makeLatheProfile for a rounded, ribbed, tiered cartoon aesthetic
    const hiveHeightSegments = 12;
    const lathePairs = [];
    lathePairs.push([0, L.hiveH]); // Top cap
    for (let i = 0; i <= hiveHeightSegments; i++) {
        const u = i / hiveHeightSegments;
        const y = L.hiveH * (1.0 - u);
        
        // Ribbed profile based on sine wave mapping for cartoon tiered chambers
        const envelope = Math.sin(u * Math.PI);
        const ribFrequency = 6.0;
        const ribAmplitude = 0.04 * L.hiveR;
        const radius = L.hiveR * envelope + (envelope > 0.1 ? Math.sin(u * Math.PI * ribFrequency) * ribAmplitude : 0);
        
        lathePairs.push([radius, y]);
    }
    lathePairs.push([0, 0]); // Bottom cap

    const hiveBodyGeo = makeLatheProfile(lathePairs, 16, null, 30);
    const hiveBody = markNamedPart(makeMesh('hive_clay_body', hiveBodyGeo, matHive));
    hiveBody.position.set(0, 0.2 * S, 0); // Ground clearance offset
    animGroup.add(hiveBody);
    hiveBodyGeo.dispose();

    // Structural fibers wrapped around the hive to physically secure it to the branch
    const wrappingR = L.hiveR * 1.015;
    for (const [wi, offsetZ, rotZ] of [[1, -0.06 * S, 0.12], [2, 0.06 * S, -0.15]]) {
        makeStrutBetween(`support_rope_${wi}`, [0, L.hiveH + 0.35 * S, offsetZ], [offsetZ * 0.5, L.hiveH * 0.78 + 0.2 * S, offsetZ * 1.5], 0.024 * S, matWraps, { parent: animGroup, embed: 0.015 * S });
    }

    // 3. Hollow Recessed Entrance & Honey Drips
    const hatchW = 0.24 * S;
    const hatchH = 0.28 * S;
    const hatchD = 0.16 * S;
    
    // Entrance hole carved outward from the tapered sphere wall
    const entryHole = makeMesh('hive_entry_hole', makeRecessedPanel(hatchW, hatchH, hatchD, 0.04 * S, 0.08 * S, 0.015 * S), matHole);
    entryHole.position.set(0, L.hiveH * 0.48 + 0.2 * S, L.hiveR * 0.86);
    entryHole.rotation.x = 0.14; // Angled outward
    animGroup.add(entryHole);

    // Honeycomb decal interior layout
    const combDecalMat = makeCanvasDecal('mat_hive_comb', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.wraps;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.honey;
        ctx2d.lineWidth = 12;
        // Draw miniature honeycombs
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                const cx = (c + 0.5) * (w / 4);
                const cy = (r + 0.5 + (c % 2 ? 0.25 : 0)) * (h / 4);
                const size = w / 10;
                ctx2d.beginPath();
                for (let s = 0; s < 6; s++) {
                    const angle = (s * Math.PI) / 3;
                    const px = cx + Math.cos(angle) * size;
                    const py = cy + Math.sin(angle) * size;
                    if (s === 0) ctx2d.moveTo(px, py);
                    else ctx2d.lineTo(px, py);
                }
                ctx2d.closePath();
                ctx2d.stroke();
            }
        }
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('entry_comb_detail', entryHole, combDecalMat, [0.18 * S, 0.18 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.01 * S, parent: animGroup });

    // Drips cascading down from the entry hole based on honeyDripLevel
    if (honeyDripLevel > 0) {
        const dripW = 0.04 * S;
        const dripMaxH = 0.35 * S;
        const actualDripH = (honeyDripLevel / 4) * dripMaxH;
        
        const honeyPoolGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.4, scaleY: 0.4, scaleZ: 1.2 });
        const honeyPool = makeMesh('hive_honey_pool', honeyPoolGeo, matHoney);
        honeyPool.position.set(0, 0.21 * S, 0); // Flat on the imaginary ground plane below hive
        animGroup.add(honeyPool);
        honeyPoolGeo.dispose();

        // Hanging honey globule dripping from entrance
        const dripGeo = makeSmoothBlob(dripW, { wSeg: 6, hSeg: 6, amp: 0.01, scaleX: 0.8, scaleY: 2.5, scaleZ: 0.8 });
        const honeyDrip = makeMesh('hive_honey_drip_main', dripGeo, matHoney);
        honeyDrip.position.set(0, L.hiveH * 0.48 + 0.2 * S - actualDripH * 0.5, L.hiveR * 0.94);
        animGroup.add(honeyDrip);
        dripGeo.dispose();
    }

    // 4. Firefly / Swarm Ambient VFX Spots
    if (hasSwarmVfx) {
        const particleGeo = makeSmoothBlob(0.016 * S, { wSeg: 4, hSeg: 4 });
        for (let i = 1; i <= 6; i++) {
            const glowDot = makeMesh(`swarm_bee_${i}`, particleGeo, matGlow, false);
            // Orbiting positions around the hive body
            const angle = (i * Math.PI * 2) / 6;
            const dist = L.hiveR * 1.35;
            glowDot.position.set(
                Math.sin(angle) * dist,
                0.4 * S + Math.cos(angle * 2.1) * 0.3 * S,
                Math.cos(angle) * dist
            );
            glowDot.userData.allowFloat = true;
            animGroup.add(glowDot);
        }
        particleGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.2 * S, L.hiveR * 1.15], [0, 0, 0], { accepts: ['insects_micro', 'character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.hiveH + 0.35 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_hive_main', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}