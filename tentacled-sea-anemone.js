// Asset: tentacled_sea_anemone | Pack: underwater | OpenPoly3D V1.0 Recipe
// Description: A beautiful, stylized tropical sea anemone with bioluminescent tentacles that realistically sway.
// Archetype: nature_structure | Rig Class: rotary_mechanism | Pivot: bottom-center | Shading: hybrid

export const meta = {
    id: 'tentacled_sea_anemone',
    name: 'Tentacled Sea Anemone',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'bioluminescent_lure'],
    sceneTags: ['flora', 'anemone', 'underwater', 'coral', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_pink', options: ['coral_pink', 'abyssal_cyan', 'biolume_purple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseRadius: { type: 'number', group: 'proportion', default: 0.44, min: 0.35, max: 0.55, step: 0.05 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.65, min: 0.45, max: 0.85, step: 0.10 },
        hasClownfishSymbiont: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Pink Anemone', values: { colorway: 'coral_pink', accentColor: '', baseRadius: 0.44, tentacleLength: 0.65, hasClownfishSymbiont: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprouting Polyps', values: { colorway: 'coral_pink', accentColor: '', baseRadius: 0.35, tentacleLength: 0.45, hasClownfishSymbiont: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Bioluminescent Giant', values: { colorway: 'biolume_purple', accentColor: '', baseRadius: 0.55, tentacleLength: 0.85, hasClownfishSymbiont: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep Abyssal Glow', values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', baseRadius: 0.44, tentacleLength: 0.75, hasClownfishSymbiont: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Crown Anemone', values: { colorway: 'abyssal_cyan', accentColor: '#FF9E2C', baseRadius: 0.48, tentacleLength: 0.65, hasClownfishSymbiont: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_abyssal_leviathan', 'clownfish_companion', 'bioluminescent_coral_cluster', 'abyssal_geyser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeOffsetGroup, makeBonePivot, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_pink', 'abyssal_cyan', 'biolume_purple'], 'coral_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseRadius = clamp(options.baseRadius, 0.35, 0.55, 0.44);
    const tentacleLength = clamp(options.tentacleLength, 0.45, 0.85, 0.65);
    const hasClownfishSymbiont = options.hasClownfishSymbiont !== undefined ? Boolean(options.hasClownfishSymbiont) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, baseRadius, tentacleLength, hasClownfishSymbiont, nightMode, scale: S });

    const PALETTES = {
        coral_pink: { base: '#D95D6B', throat: '#F2A6B0', tips: '#F9D8CD', glow: '#FF8A80' },
        abyssal_cyan: { base: '#1A4D62', throat: '#3E8B9E', tips: '#9DF4F9', glow: '#00E5FF' },
        biolume_purple: { base: '#4E2C7A', throat: '#834DBF', tips: '#EDB8F7', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseR: baseRadius * S,
        baseH: 0.38 * S,
        tentacleL: tentacleLength * S,
        tentacleCount: 24
    });

    const matBase = makeMat('mat_anemone_base', 'organic_skin', { color: pal.base, roughness: 0.68, metalness: 0.04, microKind: 'scales' });
    const matThroat = makeMat('mat_anemone_throat', 'organic_skin', { color: pal.throat, roughness: 0.58, metalness: 0.02 });
    const matGlowTips = makeMat('mat_anemone_glow_tips', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.52, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matStripe = makeMat('mat_symbiont_stripe', 'primary_surface', { color: '#EEF5FB', roughness: 0.35, metalness: 0.04 });
    const matOrange = makeMat('mat_symbiont_orange', 'organic_skin', { color: '#E86E20', roughness: 0.40, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_anemone_base) matByName.mat_anemone_base.color.set(p.base);
        if (matByName.mat_anemone_throat) matByName.mat_anemone_throat.color.set(p.throat);
        if (matByName.mat_anemone_glow_tips) {
            matByName.mat_anemone_glow_tips.color.set(g);
            setDayEmissive(matByName.mat_anemone_glow_tips, g, 0.52);
            setNightEmissive(matByName.mat_anemone_glow_tips, g, 1.85);
        }
    });

    const baseGroup = makeOffsetGroup(animGroup, 'anemone_anchor', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // Lathed Column/Pedestal Base with flare on top and bottom
    const pairs = [
        [0, 0],
        [L.baseR, 0],
        [L.baseR * 0.92, 0.06 * S],
        [L.baseR * 0.72, 0.16 * S],
        [L.baseR * 0.78, 0.28 * S],
        [L.baseR * 1.05, L.baseH],
        [L.baseR * 0.56, L.baseH - 0.03 * S],
        [0, L.baseH - 0.05 * S]
    ];
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(pairs, 24));
    const columnBase = markNamedPart(makeMesh('anemone_column_base', baseGeo, matBase));
    baseGroup.add(columnBase);

    // Inner oral disc / throat details
    const discGeo = makeLatheProfile([[0, L.baseH - 0.04 * S], [L.baseR * 0.52, L.baseH - 0.02 * S], [0, L.baseH - 0.08 * S]], 16);
    const oralDisc = makeMesh('anemone_oral_disc', discGeo, matThroat);
    baseGroup.add(oralDisc);

    // Dynamic procedural tentacles spread in concentric rings
    const rings = [
        { count: 12, r: L.baseR * 0.88, y: L.baseH, pitchDeg: 15, lenFactor: 1.0 },
        { count: 8, r: L.baseR * 0.62, y: L.baseH - 0.01 * S, pitchDeg: -5, lenFactor: 0.85 },
        { count: 4, r: L.baseR * 0.35, y: L.baseH - 0.02 * S, pitchDeg: -22, lenFactor: 0.68 }
    ];

    let tentacleIdx = 0;
    for (const ring of rings) {
        for (let i = 0; i < ring.count; i++) {
            const angle = (i / ring.count) * Math.PI * 2 + (ring.pitchDeg * 0.02);
            const x = Math.cos(angle) * ring.r;
            const z = Math.sin(angle) * ring.r;

            // Base position of tentacle attachment
            const posLocal = [x, ring.y, z];

            // Create waving joints
            const jName = `tentacle_${tentacleIdx}_pivot`;
            const tentaclePivot = markNamedPart(makeBonePivot(jName, baseGroup, posLocal, {
                role: 'joint_articulation', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] },
                idleMotion: {
                    swayAmpDeg: 12 + (tentacleIdx % 3) * 4,
                    swayHz: 0.28 + (tentacleIdx % 2) * 0.06
                }
            }));
            registerJoint(tentaclePivot);

            // Construct curved geometry path curving outward
            const outSgnX = Math.cos(angle);
            const outSgnZ = Math.sin(angle);
            const tLen = L.tentacleL * ring.lenFactor;

            const tPoints = [
                [0, 0, 0],
                [outSgnX * tLen * 0.18, tLen * 0.35, outSgnZ * tLen * 0.18],
                [outSgnX * tLen * 0.44, tLen * 0.72, outSgnZ * tLen * 0.44],
                [outSgnX * tLen * 0.68, tLen * 0.96, outSgnZ * tLen * 0.68]
            ];

            const tRadii = [0.038 * S, 0.032 * S, 0.024 * S, 0.014 * S];
            const tubeGeo = makeTaperedTube(tPoints, tRadii, 12, 6);
            const tubeMesh = makeMesh(`tentacle_${tentacleIdx}_tube`, tubeGeo, matBase);
            tentaclePivot.add(tubeMesh);

            // Glowing bulbous tip
            const tipGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
            const tipMesh = makeMesh(`tentacle_${tentacleIdx}_tip`, tipGeo, matGlowTips, false);
            tipMesh.position.set(outSgnX * tLen * 0.68, tLen * 0.96, outSgnZ * tLen * 0.68);
            tentaclePivot.add(tipMesh);

            tentacleIdx++;
        }
    }

    // Interactive symbiont clownfish option
    if (hasClownfishSymbiont) {
        const fishPivot = makeOffsetGroup(baseGroup, 'clownfish_anchor', { rot: [0.15, -0.42, 0], pos: [L.baseR * 0.85, L.baseH + 0.12 * S, L.baseR * 0.45] });
        const fishBodyGeo = makeSmoothBlob(0.065 * S, { wSeg: 12, hSeg: 8, amp: 0.02, scaleX: 1.72, scaleY: 1.15, scaleZ: 0.68 });
        const fishBody = makeMesh('clownfish_body', fishBodyGeo, matOrange);
        fishPivot.add(fishBody);

        // White stripes
        const stripeGeo1 = makeLatheProfile([[0, -0.046 * S], [0.036 * S, -0.02 * S], [0.042 * S, 0.02 * S], [0, 0.046 * S]], 12);
        const stripe1 = makeMesh('clownfish_stripe_1', stripeGeo1, matStripe);
        stripe1.position.set(-0.012 * S, 0, 0);
        stripe1.scale.set(0.92, 0.92, 0.92);
        fishPivot.add(stripe1);
    }

    addSocket('anemone_core_mount', baseGroup, [0, L.baseH - 0.04 * S, 0], [0, 0, 0], { accepts: ['underwater_prop', 'powerup_pickup'] });
    addAutoCollider(animGroup, { name: 'col_anemone_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}