// Asset: trumpet_brass | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'trumpet_brass',
    name: 'Trumpet Brass',
    pack: 'music_stage',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument'],
    sceneTags: ['trumpet', 'brass', 'horn', 'music', 'instrument', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        hasTasselGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Trumpet', values: { rarity: 'epic', accentColor: '', bellFlare: 0.12, hasTasselGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Cornet', values: { rarity: 'rare', accentColor: '', bellFlare: 0.08, hasTasselGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Herald Horn', values: { rarity: 'legendary', accentColor: '', bellFlare: 0.18, hasTasselGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Jazz Horn', values: { rarity: 'epic', accentColor: '#00E5FF', bellFlare: 0.13, hasTasselGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Royal Trumpet', values: { rarity: 'legendary', accentColor: '#FF3B6B', bellFlare: 0.14, hasTasselGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['music_stage_spotlight', 'golden_vinyl_bard', 'jazz_sax_gold', 'golden_acoustic_guitar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeBonePivot, registerJoint, makeSkinnedTube
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.08, 0.18, 0.12);
    const hasTasselGarnish = options.hasTasselGarnish !== undefined ? Boolean(options.hasTasselGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bellFlare, hasTasselGarnish, nightMode, scale: S });

    const PALETTES = {
        rare: { body: '#C4D0DC', trim: '#525964', trimGlow: '#2F81F7', hilt: '#6E4726' },
        epic: { body: '#D4A24C', trim: '#A371F7', trimGlow: '#A371F7', hilt: '#8B5A32' },
        legendary: { body: '#FF9E2C', trim: '#EEF5FB', trimGlow: '#FF3B6B', hilt: '#3A414A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.trimGlow);

    const L = strictLayout({
        S,
        totalL: 0.42 * S,
        tubeR: 0.012 * S,
        bellR: bellFlare * S,
        valveH: 0.068 * S,
        valveW: 0.014 * S
    });

    // materials
    const matBrass = makeMat('mat_trumpet_body', 'metal_hardware', { color: pal.body, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matMouthpiece = makeMat('mat_trumpet_mouth', 'metal_hardware', { color: '#B8C4D0', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.88 });
    const matTrim = makeMat('mat_trumpet_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.52 });
    const matGarnish = makeMat('mat_trumpet_garnish', 'cloth_accent', { color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_trumpet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.trimGlow);
        if (matByName.mat_trumpet_body) matByName.mat_trumpet_body.color.set(p.body);
        if (matByName.mat_trumpet_trim) matByName.mat_trumpet_trim.color.set(p.trim);
        if (matByName.mat_trumpet_garnish) matByName.mat_trumpet_garnish.color.set(p.trim);
        if (matByName.mat_trumpet_glow) {
            matByName.mat_trumpet_glow.color.set(g);
            setDayEmissive(matByName.mat_trumpet_glow, g, 0.35);
            setNightEmissive(matByName.mat_trumpet_glow, g, 1.45);
        }
    });

    // 1. Mouthpiece & Leadpipe (aligned along -Z to +Z)
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.008 * S, 0.024 * S],
        [0.006 * S, 0.068 * S], [0, 0.068 * S]
    ], 12));
    const mouthMesh = makeMesh('trumpet_mouthpiece', mouthGeo, matMouthpiece);
    // Rotate to point fwd (+Z) along leadpipe
    mouthMesh.rotation.x = Math.PI * 0.5;
    mouthMesh.position.set(0, L.tubeR * 1.5, -L.totalL * 0.48);
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    // 2. Leadpipe and Main Tubing (constructed using makeTaperedTube)
    const leadPts = [
        [0, L.tubeR * 1.5, -L.totalL * 0.42],
        [0, L.tubeR * 1.5, -L.totalL * 0.22],
        [0, L.tubeR * 1.5, L.totalL * 0.12]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.tubeR * 0.8, 12, 8);
    animGroup.add(makeMesh('trumpet_leadpipe', leadGeo, matBrass));
    leadGeo.dispose();

    // Loop tubes (Upper and Lower wrap arounds)
    const loopPts = [
        [0, L.tubeR * 1.5, L.totalL * 0.12],
        [L.tubeR * 1.5, L.tubeR * 1.5, L.totalL * 0.18],
        [L.tubeR * 2.8, 0, L.totalL * 0.16],
        [L.tubeR * 2.8, -L.tubeR * 1.5, L.totalL * 0.05],
        [L.tubeR * 1.5, -L.tubeR * 1.5, -L.totalL * 0.12],
        [0, -L.tubeR * 1.5, -L.totalL * 0.26],
        [-L.tubeR * 1.5, -L.tubeR * 1.5, -L.totalL * 0.32],
        [-L.tubeR * 2.6, 0, -L.totalL * 0.28],
        [-L.tubeR * 2.6, L.tubeR * 1.5, -L.totalL * 0.12],
        [0, L.tubeR * 1.5, -L.totalL * 0.02]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.tubeR * 0.8, 20, 8);
    animGroup.add(makeMesh('trumpet_tubing_loop', loopGeo, matBrass));
    loopGeo.dispose();

    // Bell tube and flared mouth bell (leads straight to fwd +Z flare)
    const bellPts = [];
    const stepCount = 8;
    for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const z = -L.totalL * 0.15 + t * (L.totalL * 0.63);
        const rad = L.tubeR * 0.8 + (L.bellR - L.tubeR * 0.8) * Math.pow(t, 3.5);
        bellPts.push([0, -L.tubeR * 1.5, z, rad]);
    }
    const bellPts3D = bellPts.map(p => [p[0], p[1], p[2]]);
    const bellRadii = bellPts.map(p => p[3]);
    const bellGeo = makeTaperedTube(bellPts3D, bellRadii, 16, 12, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('trumpet_bell_flare', bellGeo, matBrass)));
    bellGeo.dispose();

    // Engraved rim rim trim at very end of bell flare
    const rimPts = [
        [0, -L.tubeR * 1.5, L.totalL * 0.48]
    ];
    const rimGeo = makeTaperedTube(
        [[0, -L.tubeR * 1.5, L.totalL * 0.478], [0, -L.tubeR * 1.5, L.totalL * 0.482]],
        [L.bellR, L.bellR * 1.05], 4, 16, { capEnds: true }
    );
    animGroup.add(makeMesh('trumpet_bell_rim', rimGeo, matTrim));
    rimGeo.dispose();

    // 3. Central Valve Block (3 vertical cylinders, structured side-by-side)
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valveW * 3.5, L.valveH, L.valveW * 1.4, 0.005 * S, 2, 2.5));
    const blockMesh = makeMesh('trumpet_valve_block', blockGeo, matBrass);
    blockMesh.position.set(0, 0, -L.totalL * 0.08);
    animGroup.add(blockMesh);
    blockGeo.dispose();

    // Individual valves with animatable pivots
    const vCasingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.valveH * 0.5], [L.valveW * 0.58, -L.valveH * 0.5], [L.valveW * 0.58, L.valveH * 0.5], [0, L.valveH * 0.5]
    ], 12));

    const pCasingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.valveW * 0.42, 0], [L.valveW * 0.42, 0.026 * S], [0.003 * S, 0.034 * S], [0, 0.034 * S]
    ], 10));

    for (let i = 0; i < 3; i++) {
        const offsetZ = -L.totalL * 0.08 + (i - 1) * (L.valveW * 1.15);
        
        // Casing visual accent
        const casing = makeMesh(`trumpet_valve_casing_${i + 1}`, vCasingGeo, matTrim);
        casing.position.set(0, 0, offsetZ);
        animGroup.add(casing);

        // Interactive spring pistons
        const pistonPivot = markNamedPart(makeBonePivot(`valve_${i + 1}_pivot`, animGroup, [0, L.valveH * 0.4, offsetZ], {
            role: 'interactive_piston', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsMeters: { y: [-0.015 * S, 0] },
            idleMotion: { bobAmpMeters: 0.006 * S, bobHz: 0.8 + i * 0.2, spinRpm: 0 }
        }));

        // Stem tube
        const stemPts = [[0, 0, 0], [0, 0.025 * S, 0]];
        const stemGeo = makeTaperedTube(stemPts, 0.0035 * S, 4, 6);
        pistonPivot.add(makeMesh(`trumpet_valve_stem_${i + 1}`, stemGeo, matMouthpiece));
        stemGeo.dispose();

        // Push button
        const btn = makeMesh(`trumpet_valve_button_${i + 1}`, pCasingGeo, matTrim);
        btn.position.set(0, 0.025 * S, 0);
        pistonPivot.add(btn);

        // Inlaid glow gem inside key center
        const gemGeo = new THREE.CylinderGeometry(L.valveW * 0.32, L.valveW * 0.32, 0.004 * S, 8);
        const gem = makeMesh(`trumpet_valve_gem_${i + 1}`, gemGeo, matGlow);
        gem.position.set(0, 0.057 * S, 0);
        pistonPivot.add(gem);
        gemGeo.dispose();
    }
    vCasingGeo.dispose();
    pCasingGeo.dispose();

    // 4. Finger Ring and Water Keys Garnish
    const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.003 * S, 4, 10);
    const fingerRing = makeMesh('trumpet_finger_ring', ringGeo, matBrass);
    fingerRing.position.set(0, L.tubeR * 2.8, -L.totalL * 0.16);
    fingerRing.rotation.y = Math.PI * 0.5;
    animGroup.add(fingerRing);
    ringGeo.dispose();

    // 5. Velvet Garnish Tassel (Optional structure decoration)
    if (hasTasselGarnish) {
        const garnishRingGeo = new THREE.TorusGeometry(0.01 * S, 0.002 * S, 4, 8);
        const garnishRing = makeMesh('trumpet_garnish_ring', garnishRingGeo, matTrim);
        garnishRing.position.set(0, -L.tubeR * 1.5, -L.totalL * 0.28);
        animGroup.add(garnishRing);
        garnishRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('garnish_tassel_pivot', animGroup, [0, -L.tubeR * 1.5 - 0.008 * S, -L.totalL * 0.28], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));
        
        const tassel = makeSkinnedTube('trumpet_garnish_fringe', [
            [0, 0, 0], [0.004 * S, -0.045 * S, -0.006 * S], [0.008 * S, -0.09 * S, -0.012 * S]
        ], [0.010 * S, 0.014 * S, 0.005 * S], matGarnish, {
            boneCount: 3, bonePrefix: 'garnish_fringe', parent: tasselPivot, profile: 'ribbon', aspect: 0.3
        });
        
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } });
        }
    }

    addSocket('pickup_center', animGroup, [0, 0, -L.totalL * 0.08], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trumpet_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}