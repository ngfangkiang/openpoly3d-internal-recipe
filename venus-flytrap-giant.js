// Asset: venus_flytrap_giant | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'venus_flytrap_giant',
    name: 'Venus Flytrap Giant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_flora', 'hazard_source', 'night_glowing_relic'],
    sceneTags: ['nature', 'swamp', 'plant', 'hazard', 'giant', 'flytrap', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'venom_green', options: ['venom_green', 'swamp_crimson', 'toxic_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.2, step: 0.2 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Venom Green Giant', values: { colorway: 'venom_green', accentColor: '', trunkHeight: 1.6, hasSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Snap-trap', values: { colorway: 'venom_green', accentColor: '', trunkHeight: 1.2, hasSpikes: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Colossus Trap', values: { colorway: 'swamp_crimson', accentColor: '', trunkHeight: 2.2, hasSpikes: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bio-luminescent Horror', values: { colorway: 'toxic_cyan', accentColor: '#FF3B6B', trunkHeight: 1.8, hasSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Carnivorous Bulwark', values: { colorway: 'swamp_crimson', accentColor: '#FF9E2C', trunkHeight: 1.5, hasSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_armored_steed', 'golden_dungeon_arch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['venom_green', 'swamp_crimson', 'toxic_cyan'], 'venom_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.2, 2.2, 1.6);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, hasSpikes, nightMode, scale: S });

    const PALETTES = {
        venom_green:   { primary: '#4CAF50', secondary: '#2E7D32', accent: '#FF5722', glow: '#00FF87', soil: '#4E342E' },
        swamp_crimson: { primary: '#B71C1C', secondary: '#4A148C', accent: '#FFEB3B', glow: '#FF3B6B', soil: '#3E2723' },
        toxic_cyan:    { primary: '#00ACC1', secondary: '#006064', accent: '#EC407A', glow: '#00E5FF', soil: '#263238' }
    };
    const pal = PALETTES[colorway] || PALETTES.venom_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.8 * S, plinthH: 0.22 * S, plinthD: 2.8 * S,
        trunkH: trunkHeight * S, trunkR: 0.18 * S,
        trapW: 1.0 * S, trapH: 0.62 * S, trapD: 0.72 * S
    });

    const matPlinth = makeMat('mat_fly_plinth', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.04 });
    const matStem = makeMat('mat_fly_stem', 'wood_natural', { color: pal.secondary, roughness: 0.80, metalness: 0.02, microKind: 'bark' });
    const matOuterTrap = makeMat('mat_fly_outer', 'organic_skin', { color: pal.primary, roughness: 0.55, metalness: 0.05, microKind: 'scales' });
    const matInnerTrap = makeMat('mat_fly_inner', 'organic_skin', { color: pal.accent, roughness: 0.45, metalness: 0.05 });
    const matSpikes = makeMat('mat_fly_spikes', 'organic_skin', { color: '#D7CCC8', roughness: 0.35, metalness: 0.10, microKind: 'horn_bone' });
    const matGlow = makeMat('mat_fly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.venom_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fly_plinth) matByName.mat_fly_plinth.color.set(p.soil);
        if (matByName.mat_fly_stem) matByName.mat_fly_stem.color.set(p.secondary);
        if (matByName.mat_fly_outer) matByName.mat_fly_outer.color.set(p.primary);
        if (matByName.mat_fly_inner) matByName.mat_fly_inner.color.set(p.accent);
        if (matByName.mat_fly_glow) {
            matByName.mat_fly_glow.color.set(g);
            setDayEmissive(matByName.mat_fly_glow, g, 0.2);
            setNightEmissive(matByName.mat_fly_glow, g, 1.5);
        }
    });

    // 1. Soil mound plinth
    const plinth = markNamedPart(makeMesh('flytrap_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.3), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Trunk/Stem base
    const baseStemPts = [];
    const stepCount = 10;
    for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const y = t * L.trunkH;
        const x = Math.sin(t * Math.PI * 0.5) * 0.3 * S;
        const z = (1 - Math.cos(t * Math.PI * 0.5)) * -0.2 * S;
        baseStemPts.push([x, y, z]);
    }

    const trunkGeo = makeTaperedTube(
        baseStemPts,
        [L.trunkR, L.trunkR * 0.85, L.trunkR * 0.62],
        stepCount * 2,
        8,
        { profile: 'round', capEnds: true }
    );
    const trunk = markNamedPart(makeMesh('flytrap_stem', trunkGeo, matStem));
    trunk.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(trunk);
    trunkGeo.dispose();

    // 3. Subsidiary vines branching from base
    const vineCount = 3;
    const vineBlobGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (let v = 0; v < vineCount; v++) {
        const ang = (v / vineCount) * Math.PI * 2 + 0.5;
        const vinePts = [];
        const vHeight = L.trunkH * 0.58;
        for (let i = 0; i <= 6; i++) {
            const vt = i / 6;
            const vy = vt * vHeight;
            const vx = Math.cos(ang) * (0.35 + vt * 0.55) * S;
            const vz = Math.sin(ang) * (0.35 + vt * 0.55) * S;
            vinePts.push([vx, vy, vz]);
        }
        const vineGeo = makeTaperedTube(
            vinePts,
            [L.trunkR * 0.44, L.trunkR * 0.32, L.trunkR * 0.18],
            12,
            6,
            { profile: 'round', capEnds: true }
        );
        const subVine = makeMesh(`flytrap_subvine_${v}`, vineGeo, matStem);
        subVine.position.set(0, L.plinthH, 0);
        animGroup.add(subVine);
        vineGeo.dispose();

        // Bulbous bio-glands at vine ends
        const gland = makeMesh(`flytrap_gland_${v}`, vineBlobGeo, matGlow, false);
        const tipPos = vinePts[vinePts.length - 1];
        gland.position.set(tipPos[0], L.plinthH + tipPos[1], tipPos[2]);
        animGroup.add(gland);
    }
    vineBlobGeo.dispose();

    // 4. Giant Snap Trap (asymmetrical, angled at main stem tip)
    const trapOffset = makeTaperedTube(
        [[0, 0, 0], [0, 0.28 * S, 0]],
        [L.trunkR * 0.44, L.trunkR * 0.32],
        6,
        6,
        { profile: 'round', capEnds: true }
    );
    const connector = makeMesh('flytrap_head_connector', trapOffset, matStem);
    const mainTip = baseStemPts[baseStemPts.length - 1];
    connector.position.set(mainTip[0], L.plinthH + mainTip[1], mainTip[2]);
    animGroup.add(connector);
    trapOffset.dispose();

    // Left and Right Trap Jaws
    const jawStations = [
        { t: 0.0, scale: 0.1, thickness: 0.05 },
        { t: 0.3, scale: 1.0, thickness: 0.12 },
        { t: 0.7, scale: 0.9, thickness: 0.10 },
        { t: 1.0, scale: 0.1, thickness: 0.04 }
    ];

    const pathPts = [];
    const jawHalfLength = L.trapD * 0.58;
    for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const zVal = -jawHalfLength + u * jawHalfLength * 2;
        const xVal = Math.sin(u * Math.PI) * 0.15 * S;
        pathPts.push([xVal, 0, zVal]);
    }

    const leftJawGeo = makeLoftSurface(
        pathPts,
        jawStations.map(s => ({
            t: s.t,
            profile: 'd_trim',
            scaleX: L.trapW * 0.45 * s.scale,
            scaleY: L.trapH * s.thickness
        })),
        { tubularSeg: 12, radialSeg: 8 }
    );

    const jawBaseY = L.plinthH + mainTip[1] + 0.34 * S;
    const jawBaseZ = mainTip[2];

    const leftJaw = markNamedPart(makeMesh('flytrap_jaw_l', leftJawGeo, matOuterTrap));
    leftJaw.position.set(mainTip[0] - 0.22 * S, jawBaseY, jawBaseZ);
    leftJaw.rotation.set(0.1, 0, -0.42);
    animGroup.add(leftJaw);

    const rightJawGeo = leftJawGeo.clone();
    rightJawGeo.scale(-1, 1, 1);
    const rightJaw = markNamedPart(makeMesh('flytrap_jaw_r', rightJawGeo, matOuterTrap));
    rightJaw.position.set(mainTip[0] + 0.22 * S, jawBaseY, jawBaseZ);
    rightJaw.rotation.set(-0.1, 0, 0.42);
    animGroup.add(rightJaw);

    leftJawGeo.dispose();
    rightJawGeo.dispose();

    // Inner fleshy digestive cavities
    const innerCavityGeo = makeSmoothBlob(0.35 * S, { wSeg: 10, hSeg: 8, scaleX: 0.55, scaleY: 0.92, scaleZ: 1.48 });
    const innerL = makeMesh('flytrap_inner_l', innerCavityGeo, matInnerTrap);
    innerL.position.set(mainTip[0] - 0.16 * S, jawBaseY + 0.06 * S, jawBaseZ);
    innerL.rotation.set(0.1, 0, -0.32);
    
    const innerR = makeMesh('flytrap_inner_r', innerCavityGeo, matInnerTrap);
    innerR.position.set(mainTip[0] + 0.16 * S, jawBaseY + 0.06 * S, jawBaseZ);
    innerR.rotation.set(-0.1, 0, 0.32);

    animGroup.add(innerL, innerR);
    innerCavityGeo.dispose();

    // 5. Interlocking spikes / teeth around trap margins
    if (hasSpikes) {
        const spikeGeo = makeSmoothBlob(0.042 * S, { wSeg: 4, hSeg: 6, scaleX: 0.42, scaleY: 2.15, scaleZ: 0.42 });
        for (let j = 0; j < 5; j++) {
            const zPct = (j / 4) * 2 - 1;
            const zPos = zPct * (L.trapD * 0.45);

            const spL = makeMesh(`flytrap_spike_l_${j}`, spikeGeo, matSpikes);
            spL.position.set(mainTip[0] - 0.38 * S, jawBaseY + 0.28 * S, jawBaseZ + zPos);
            spL.rotation.set(0.2, 0, -0.78);

            const spR = makeMesh(`flytrap_spike_r_${j}`, spikeGeo, matSpikes);
            spR.position.set(mainTip[0] + 0.38 * S, jawBaseY + 0.28 * S, jawBaseZ + zPos);
            spR.rotation.set(-0.2, 0, 0.78);

            animGroup.add(spL, spR);
        }
        spikeGeo.dispose();
    }

    // 6. Giant glowing central pod (bait)
    const bulbGeo = makeSmoothBlob(0.15 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleY: 1.35, scaleZ: 1.1 });
    const baitPod = markNamedPart(makeMesh('flytrap_bait_pod', bulbGeo, matGlow, false));
    baitPod.position.set(mainTip[0], jawBaseY - 0.08 * S, jawBaseZ);
    animGroup.add(baitPod);
    bulbGeo.dispose();

    // Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, 1.1 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('trap_mouth', animGroup, [mainTip[0], jawBaseY, jawBaseZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flytrap_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}