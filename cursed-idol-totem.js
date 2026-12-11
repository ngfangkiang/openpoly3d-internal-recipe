// Asset: cursed_idol_totem | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: auto-bottom

export const meta = {
    id: 'cursed_idol_totem',
    name: 'Cursed Idol Totem',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cursed_artifact', 'interactive_trap_trigger'],
    sceneTags: ['totem', 'idol', 'curse', 'stone', 'ancient', 'dungeon', 'trap'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magenta', options: ['obsidian_magenta', 'mossy_amber', 'crimson_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crackedIntensity: { type: 'number', group: 'structure', default: 0.72, min: 0.20, max: 1.0, step: 0.10 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Spell Totem', values: { colorway: 'obsidian_magenta', accentColor: '', crackedIntensity: 0.72, hasSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Mossy Idol', values: { colorway: 'mossy_amber', accentColor: '', crackedIntensity: 0.30, hasSpikes: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Colossal Dread Totem', values: { colorway: 'crimson_rust', accentColor: '', crackedIntensity: 1.0, hasSpikes: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Active Dread Beacon', values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', crackedIntensity: 0.80, hasSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spikeless Dread Obelisk', values: { colorway: 'crimson_rust', accentColor: '#FF9E2C', crackedIntensity: 0.60, hasSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_arcane_vortex_rune', 'dungeon_mossy_pillar', 'gargoyle_sentry_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magenta', 'mossy_amber', 'crimson_rust'], 'obsidian_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crackedIntensity = clamp(options.crackedIntensity, 0.20, 1.0, 0.72);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, crackedIntensity, hasSpikes, nightMode, scale: S });

    const PALETTES = {
        obsidian_magenta: { stone: '#1A1D24', trim: '#3A414A', glow: '#FF3B6B' },
        mossy_amber: { stone: '#3F4432', trim: '#5C6349', glow: '#FF9E2C' },
        crimson_rust: { stone: '#522A26', trim: '#7A433D', glow: '#FF3F3F' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.6 * S, baseH: 0.45 * S, baseD: 1.6 * S,
        plinthW: 1.35 * S, plinthH: 0.35 * S, plinthD: 1.35 * S,
        tier1W: 0.95 * S, tier1H: 1.15 * S, tier1D: 0.95 * S,
        tier2W: 0.78 * S, tier2H: 0.95 * S, tier2D: 0.78 * S,
        tier3W: 0.62 * S, tier3H: 0.72 * S, tier3D: 0.62 * S
    });

    const matStone = makeMat('mat_totem_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04 });
    const matTrim = makeMat('mat_totem_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.35);
            setNightEmissive(matByName.mat_totem_glow, g, 1.85);
        }
    });

    // Tier 0: Primary Plinth Stone Foundation
    const baseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.15)));
    const baseMesh = markNamedPart(makeMesh('totem_base_plinth', baseGeo, matStone));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.15)));
    const plinthMesh = markNamedPart(makeMesh('totem_upper_plinth', plinthGeo, matTrim));
    plinthMesh.position.set(0, L.baseH + L.plinthH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Tier 1: Lower Idol Segment (Dread Mouth & Side Cracks)
    const t1Geo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.tier1W, L.tier1H, L.tier1D, 0.05 * S, 2, 2.15, 0.94)));
    const t1Mesh = markNamedPart(makeMesh('totem_tier_1', t1Geo, matStone));
    t1Mesh.position.set(0, L.baseH + L.plinthH + L.tier1H * 0.5 - 0.02 * S, 0);
    animGroup.add(t1Mesh);
    t1Geo.dispose();

    // Recessed Maw (Cursed energy emission)
    const mawGeo = makeRecessedPanel(0.48 * S, 0.35 * S, 0.15 * S, 0.04 * S, 0.06 * S, 0.02 * S);
    const mawMesh = makeMesh('totem_maw_recess', mawGeo, matGlow, false);
    mawMesh.position.set(0, L.baseH + L.plinthH + 0.42 * S, L.tier1D * 0.5 + 0.01 * S);
    animGroup.add(mawMesh);
    mawGeo.dispose();

    // Tier 2: Middle Segment (The Screaming Face & Eyes)
    const t2Geo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.04 * S, 2, 2.15, 0.90)));
    const t2Mesh = markNamedPart(makeMesh('totem_tier_2', t2Geo, matStone));
    t2Mesh.position.set(0, L.baseH + L.plinthH + L.tier1H + L.tier2H * 0.5 - 0.03 * S, 0);
    animGroup.add(t2Mesh);
    t2Geo.dispose();

    // Stylized glowing eye cavities
    const eyeGeo = new THREE.BoxGeometry(0.12 * S, 0.06 * S, 0.05 * S);
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`totem_eye_${sx > 0 ? 'r' : 'l'}`, eyeGeo, matGlow, false);
        eye.position.set(sx * 0.22 * S, L.baseH + L.plinthH + L.tier1H + L.tier2H * 0.55, L.tier2D * 0.48);
        eye.rotation.z = sx * -0.15; // Angry slant
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // Tier 3: Crown Totem Cap (The Horned Apex)
    const t3Geo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.tier3W, L.tier3H, L.tier3D, 0.04 * S, 2, 2.15, 0.85)));
    const t3Mesh = markNamedPart(makeMesh('totem_tier_3', t3Geo, matStone));
    t3Mesh.position.set(0, L.baseH + L.plinthH + L.tier1H + L.tier2H + L.tier3H * 0.5 - 0.04 * S, 0);
    animGroup.add(t3Mesh);
    t3Geo.dispose();

    // Crown Cap Top Horns
    const hornGeo = makeFaceted(new THREE.ConeGeometry(0.08 * S, 0.38 * S, 4));
    for (const sx of [-1, 1]) {
        const horn = makeMesh(`totem_apex_horn_${sx > 0 ? 'r' : 'l'}`, hornGeo, matTrim);
        horn.position.set(sx * (L.tier3W * 0.38), L.baseH + L.plinthH + L.tier1H + L.tier2H + L.tier3H - 0.05 * S, 0);
        horn.rotation.z = sx * -0.42;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    // Structural runic shards or metallic spikes
    if (hasSpikes) {
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.04 * S, 0.28 * S, 4));
        spikeGeo.rotateX(Math.PI * 0.5);

        for (const [si, sx, sy, sz, ry] of [
            [1, -L.baseW * 0.46, L.baseH * 0.80, 0, -Math.PI * 0.5],
            [2, L.baseW * 0.46, L.baseH * 0.80, 0, Math.PI * 0.5],
            [3, 0, L.baseH * 0.80, -L.baseD * 0.46, Math.PI],
            [4, -L.tier2W * 0.52, L.baseH + L.plinthH + L.tier1H + 0.28 * S, 0, -Math.PI * 0.5],
            [5, L.tier2W * 0.52, L.baseH + L.plinthH + L.tier1H + 0.28 * S, 0, Math.PI * 0.5]
        ]) {
            const spike = makeMesh(`totem_structural_spike_${si}`, spikeGeo, matTrim);
            spike.position.set(sx, sy, sz);
            spike.rotation.y = ry;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    // Parametric cracked shards based on crackedIntensity
    if (crackedIntensity > 0.25) {
        const crackCount = Math.floor(crackedIntensity * 6);
        const crackGeo = new THREE.BoxGeometry(0.025 * S, 0.12 * S, 0.02 * S);

        for (let i = 0; i < crackCount; i++) {
            const side = (i % 2 === 0) ? 1 : -1;
            const cy = L.baseH + L.plinthH + 0.25 * S + (i * 0.38 * S);
            const rZ = side * (0.04 * S + i * 0.05 * S);
            const rX = L.tier1W * 0.48 - (i * 0.02 * S);

            const crack = makeMesh(`totem_cursed_crack_${i + 1}`, crackGeo, matGlow, false);
            crack.position.set(rZ, cy, rX);
            crack.rotation.z = side * 0.32;
            animGroup.add(crack);
        }
        crackGeo.dispose();
    }

    // Sockets & Colliders
    addSocket('focus_orb_socket', animGroup, [0, L.baseH + L.plinthH + L.tier1H + L.tier2H + L.tier3H + 0.12 * S, 0], [0, 0, 0], { provides: 'prop_focus' });
    addSocket('ground_interactive_socket', animGroup, [0, 0, L.baseD * 0.65], [0, 0, 0], { accepts: ['character_npc'] });

    addAutoCollider(animGroup, { name: 'col_totem_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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