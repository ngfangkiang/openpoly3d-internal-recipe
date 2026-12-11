// Asset: mounted_stag_head | Pack: holiday | OpenPoly3D V1.0 Recipe
// Description: Cozy, hand-carved hunting lodge wall decoration featuring a stylized stag head with branching antlers on a polished shield plaque.

export const meta = {
    id: 'mounted_stag_head',
    name: 'Mounted Stag Head',
    pack: 'holiday',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement'],
    sceneTags: ['stag_head', 'trophy', 'plaque', 'lodge', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cozy_lodge', options: ['cozy_lodge', 'frost_glade', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antlerBranching: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        hasHollyTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Lodge Stag', values: { colorway: 'cozy_lodge', accentColor: '', antlerBranching: 1.0, hasHollyTrim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Cabin Fawn', values: { colorway: 'cozy_lodge', accentColor: '', antlerBranching: 0.7, hasHollyTrim: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Great Hall Monarch', values: { colorway: 'royal_gilded', accentColor: '', antlerBranching: 1.4, hasHollyTrim: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Solstice Stag', values: { colorway: 'frost_glade', accentColor: '#00E5FF', antlerBranching: 1.1, hasHollyTrim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Gilded Trophy', values: { colorway: 'royal_gilded', accentColor: '#FF9E2C', antlerBranching: 0.8, hasHollyTrim: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_vinyl_ranger', 'stylized_treasure_chest', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight, registerStyleUpdater,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cozy_lodge', 'frost_glade', 'royal_gilded'], 'cozy_lodge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antlerBranching = clamp(options.antlerBranching, 0.7, 1.4, 1.0);
    const hasHollyTrim = options.hasHollyTrim !== undefined ? Boolean(options.hasHollyTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, antlerBranching, hasHollyTrim, nightMode, scale: S });

    const PALETTES = {
        cozy_lodge: { wood: '#6E4726', skin: '#EEF5FB', horns: '#9C6B3F', trim: '#C93B4B', glow: '#FF9E2C' },
        frost_glade: { wood: '#3A414A', skin: '#EEF5FB', horns: '#8FD3F4', trim: '#2F6FD6', glow: '#00E5FF' },
        royal_gilded: { wood: '#2E333B', skin: '#FFF6E5', horns: '#D4A24C', trim: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cozy_lodge;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plaqueW: 0.52 * S,
        plaqueH: 0.68 * S,
        plaqueD: 0.045 * S,
        headRadius: 0.11 * S,
        snoutLen: 0.22 * S,
        antlerBaseLen: 0.18 * S,
        antlerSpread: 0.38 * S * antlerBranching,
        neckOffsetZ: 0.08 * S,
        neckHeight: 0.16 * S
    });

    // 10 Standard material slots matching the Asset Bible roughness ladder
    const matWood = makeMat('mat_stag_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matSkin = makeMat('mat_stag_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04 });
    const matAntler = makeMat('mat_stag_horns', 'organic_skin', { color: pal.horns, roughness: 0.65, metalness: 0.08, microKind: 'horn_bone' });
    const matTrim = makeMat('mat_stag_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.55 });
    const matGlow = makeMat('mat_stag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cozy_lodge;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stag_wood) matByName.mat_stag_wood.color.set(p.wood);
        if (matByName.mat_stag_skin) matByName.mat_stag_skin.color.set(p.skin);
        if (matByName.mat_stag_horns) matByName.mat_stag_horns.color.set(p.horns);
        if (matByName.mat_stag_trim) matByName.mat_stag_trim.color.set(p.trim);
        if (matByName.mat_stag_glow) {
            matByName.mat_stag_glow.color.set(g);
            setDayEmissive(matByName.mat_stag_glow, g, 0.15);
            setNightEmissive(matByName.mat_stag_glow, g, 1.45);
        }
    });

    // --- Primary: Plaque Base Assembly (Align Mode wall-back) ---
    // Zero-drift baseline centered. Shift offset slightly fwd to sit flush on wall (+Z back facing, +Z fwd normal direction)
    const baseOffset = makeOffsetGroup(animGroup, 'plaque_base_offset', { pos: [0, 0.42 * S, -0.01 * S] });
    
    // Elegant beveled shield backplate
    const plaqueGeo = makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.03 * S, 2, 2.5);
    const plaque = makeMesh('plaque_shield', bakeConvexEdgeHighlight(plaqueGeo), matWood);
    baseOffset.add(plaque);

    // Secondary Trim: Inset accent frame line on the plaque
    const innerPlaque = makeMesh('plaque_inset', makeRoundedBox(L.plaqueW * 0.88, L.plaqueH * 0.88, L.plaqueD * 0.4, 0.02 * S, 2, 2.5), matTrim);
    innerPlaque.position.set(0, 0, L.plaqueD * 0.35);
    baseOffset.add(innerPlaque);

    // --- Primary & Secondary: Stag Neck & Skull Head Sculpting ---
    const mountHost = makeOffsetGroup(baseOffset, 'trophy_mount_host', { pos: [0, 0, L.plaqueD * 0.5] });

    // Neck bridging out from the plaque fwd (+Z is forward)
    const neckPoints = [
        [0, -0.08 * S, 0],
        [0, -0.03 * S, L.neckOffsetZ * 0.6],
        [0, 0.04 * S, L.neckOffsetZ * 1.1]
    ];
    const neckGeo = makeTaperedTube(neckPoints, [0.10 * S, 0.09 * S, 0.075 * S], 10, 8, { profile: 'round' });
    const neck = makeMesh('stag_neck', neckGeo, matSkin);
    mountHost.add(neck);

    // Head Base (Chibi rounded vinyl head structure)
    const headGeo = makeSmoothBlob(L.headRadius, { scaleX: 1.05, scaleY: 1.15, scaleZ: 1.1 });
    const head = makeMesh('stag_head', headGeo, matSkin);
    head.position.set(0, 0.08 * S, L.neckOffsetZ * 1.1);
    mountHost.add(head);

    // Snout / Nose bridge tapering forward
    const snoutPoints = [
        [0, 0.08 * S, L.neckOffsetZ * 1.1],
        [0, 0.04 * S, L.neckOffsetZ * 1.1 + L.snoutLen * 0.5],
        [0, 0.02 * S, L.neckOffsetZ * 1.1 + L.snoutLen]
    ];
    const snoutGeo = makeTaperedTube(snoutPoints, [0.085 * S, 0.055 * S, 0.032 * S], 8, 8, { profile: 'round' });
    const snout = makeMesh('stag_snout', snoutGeo, matSkin);
    mountHost.add(snout);

    // Nose Tip Accent
    const noseTip = makeMesh('stag_nose_tip', makeRoundedBox(0.04 * S, 0.03 * S, 0.03 * S, 0.008 * S, 1, 2.5), matWood);
    noseTip.position.set(0, 0.02 * S, L.neckOffsetZ * 1.1 + L.snoutLen + 0.01 * S);
    mountHost.add(noseTip);

    // Cozy Ears (Angled outward and backward)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPivot = makeOffsetGroup(head, `ear_pivot_${tag}`, { 
            pos: [sgn * L.headRadius * 0.8, 0.04 * S, -0.02 * S],
            rot: [0.1, -sgn * 0.5, -sgn * 0.3] 
        });
        const earPoints = [
            [0, 0, 0],
            [sgn * 0.08 * S, 0.03 * S, -0.04 * S],
            [sgn * 0.16 * S, 0.05 * S, -0.08 * S]
        ];
        const earGeo = makeTaperedTube(earPoints, [0.04 * S, 0.03 * S, 0.005 * S], 6, 6, { profile: 'd_trim' });
        const ear = makeMesh(`stag_ear_${tag}`, earGeo, matSkin);
        earPivot.add(ear);
    }

    // --- Tertiary: Stylized Branching Antlers ---
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const antlerPivot = makeOffsetGroup(head, `antler_pivot_${tag}`, {
            pos: [sgn * L.headRadius * 0.45, L.headRadius * 0.9, 0.01 * S],
            rot: [0.2, sgn * 0.15, -sgn * 0.25]
        });

        // Main primary beam sweeping backward, outward, then upward
        const beamPoints = [
            [0, 0, 0],
            [sgn * 0.08 * S, 0.15 * S, -0.02 * S],
            [sgn * L.antlerSpread * 0.5, 0.32 * S, -0.06 * S],
            [sgn * L.antlerSpread * 0.8, 0.48 * S, -0.04 * S]
        ];
        const beamGeo = makeTaperedTube(beamPoints, [0.035 * S, 0.028 * S, 0.02 * S, 0.01 * S], 10, 8, { profile: 'round' });
        const beam = makeMesh(`antler_beam_${tag}`, beamGeo, matAntler);
        antlerPivot.add(beam);

        // Lower Brow Tine (forward pointing branch)
        const tineAStart = [sgn * 0.08 * S, 0.15 * S, -0.02 * S];
        const tineAEnd = [sgn * 0.18 * S, 0.22 * S, 0.12 * S];
        makeStrutBetween(`antler_tine_a_${tag}`, tineAStart, tineAEnd, [0.022 * S, 0.008 * S], matAntler, { parent: antlerPivot });

        // Middle Trez Tine (outward-upward branch)
        const tineBStart = [sgn * L.antlerSpread * 0.5, 0.32 * S, -0.06 * S];
        const tineBEnd = [sgn * L.antlerSpread * 0.9, 0.44 * S, 0.02 * S];
        makeStrutBetween(`antler_tine_b_${tag}`, tineBStart, tineBEnd, [0.018 * S, 0.006 * S], matAntler, { parent: antlerPivot });

        // High Crown Tine (inner branch splitting off the top)
        const tineCStart = [sgn * L.antlerSpread * 0.65, 0.40 * S, -0.05 * S];
        const tineCEnd = [sgn * L.antlerSpread * 0.48, 0.54 * S, -0.08 * S];
        makeStrutBetween(`antler_tine_c_${tag}`, tineCStart, tineCEnd, [0.015 * S, 0.005 * S], matAntler, { parent: antlerPivot });
    }

    // --- Festive Holiday Trim (Conformed Holly leaves and glowing berries at the base) ---
    if (hasHollyTrim) {
        const trimOffset = makeOffsetGroup(mountHost, 'holly_trim_offset', { pos: [0, -0.16 * S, 0.03 * S] });
        
        // Circular cluster base ring of leaves
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const rx = Math.cos(angle) * 0.13 * S;
            const ry = Math.sin(angle) * 0.13 * S;
            const leaf = makeMesh(`holly_leaf_${i}`, makeRoundedBox(0.08 * S, 0.04 * S, 0.01 * S, 0.005 * S, 1, 2.5), matTrim);
            leaf.position.set(rx, ry, 0);
            leaf.rotation.set(0.2, 0.1, angle + Math.PI / 2);
            trimOffset.add(leaf);
        }

        // Focal point glowing winter berries in the center
        const berryMat = matGlow;
        const berryPos = [
            [-0.02 * S, -0.01 * S, 0.015 * S],
            [0.02 * S, -0.015 * S, 0.015 * S],
            [0, 0.02 * S, 0.02 * S]
        ];
        berryPos.forEach((pos, idx) => {
            const berry = makeMesh(`glow_berry_${idx}`, makeSmoothBlob(0.018 * S), berryMat);
            berry.position.fromArray(pos);
            trimOffset.add(berry);
        });
    }

    // --- Sockets and Collision Setup ---
    addSocket('plaque_front_hook', mountHost, [0, -0.22 * S, 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'wearable_accessory'] });
    addAutoCollider(animGroup, { name: 'col_stag_plaque', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'wall-back', rigMetrics: {}
    });
}