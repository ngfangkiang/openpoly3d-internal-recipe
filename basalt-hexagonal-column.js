// Asset: basalt_hexagonal_column | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid
// Standard organic segmented basalt column built as a nature structure.

export const meta = {
    id: 'basalt_hexagonal_column',
    name: 'Basalt Hexagonal Column',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['scenery_nature', 'blocker_heavy'],
    sceneTags: ['basalt', 'lava', 'column', 'hexagonal', 'stone', 'geological', 'volcanic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ash', options: ['obsidian_ash', 'magma_vein', 'scoria_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightMeters: { type: 'number', group: 'proportion', default: 2.5, min: 1.5, max: 4.5, step: 0.5 },
        segmentCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        fractureIntensity: { type: 'number', group: 'structure', default: 0.35, min: 0.1, max: 0.8, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Column Stack', values: { colorway: 'obsidian_ash', accentColor: '', heightMeters: 2.5, segmentCount: 4, fractureIntensity: 0.35, nightMode: false } },
        compact_min: { label: 'Short Basalt Step', values: { colorway: 'obsidian_ash', accentColor: '', heightMeters: 1.5, segmentCount: 3, fractureIntensity: 0.15, nightMode: false } },
        grand_max: { label: 'Colossal Magma Pillar', values: { colorway: 'magma_vein', accentColor: '', heightMeters: 4.5, segmentCount: 6, fractureIntensity: 0.60, nightMode: false } },
        night_or_state: { label: 'Active Unstable Sinter', values: { colorway: 'magma_vein', accentColor: '#FF5E00', heightMeters: 3.5, segmentCount: 5, fractureIntensity: 0.50, nightMode: true } },
        alt_silhouette: { label: 'Weathered Red Scoria', values: { colorway: 'scoria_red', accentColor: '#FF3300', heightMeters: 3.0, segmentCount: 4, fractureIntensity: 0.75, nightMode: false } }
    },
    relatedAssets: ['golden_highland_ore_hex', 'golden_arcane_vortex_rune', 'golden_modular_2m_kit', 'golden_vfx_signifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ash', 'magma_vein', 'scoria_red'], 'obsidian_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightMeters = clamp(options.heightMeters, 1.5, 4.5, 2.5);
    const segmentCount = clampInt(options.segmentCount, 3, 6, 4);
    const fractureIntensity = clamp(options.fractureIntensity, 0.1, 0.8, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, heightMeters, segmentCount, fractureIntensity, nightMode });

    const PALETTES = {
        obsidian_ash: { stone: '#2B2B30', joint: '#1C1C1F', glow: '#FF3C00' },
        magma_vein: { stone: '#1E1E22', joint: '#121214', glow: '#FF6F00' },
        scoria_red: { stone: '#4D2A25', joint: '#2E1A17', glow: '#FF2200' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        H: heightMeters,
        N: segmentCount,
        R: 0.55,
        tiltScale: fractureIntensity * 0.12,
        scaleVal: 1.0
    });

    // Material configuration matching vinyl_chibi 60-30-10 palette rules
    const matStone = makeMat('mat_column_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });

    const matJoint = makeMat('mat_column_joint', 'secondary_trim', {
        color: pal.joint,
        roughness: 0.90,
        metalness: 0.02
    });

    const matMagma = makeMat('mat_column_magma', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_column_stone) matByName.mat_column_stone.color.set(p.stone);
        if (matByName.mat_column_joint) matByName.mat_column_joint.color.set(p.joint);
        if (matByName.mat_column_magma) {
            matByName.mat_column_magma.color.set(g);
            setDayEmissive(matByName.mat_column_magma, g, 0.45);
            setNightEmissive(matByName.mat_column_magma, g, 1.85);
        }
    });

    // Construct a crisp, beveled hexagonal geometry cross-section
    const makeHexagonPoints = (radius) => {
        const points = [];
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3 + Math.PI / 6;
            points.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
        }
        return points;
    };

    const points2D = makeHexagonPoints(L.R);
    const segmentH = L.H / L.N;

    // Stack organic column segments with slight offsets and tilt to resemble natural fractured columns
    let currentY = 0;
    for (let i = 0; i < L.N; i++) {
        const segGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(points2D, segmentH, 0.014, { axis: 'y', bevelSegments: 2 })
        );

        const segMesh = markNamedPart(makeMesh(`basalt_column_segment_${i + 1}`, segGeo, matStone));
        
        // Cumulative organic displacement to prevent straight machine symmetry
        const tiltX = (rand() - 0.5) * L.tiltScale;
        const tiltZ = (rand() - 0.5) * L.tiltScale;
        const driftX = (rand() - 0.5) * 0.04 * L.scaleVal;
        const driftZ = (rand() - 0.5) * 0.04 * L.scaleVal;

        segMesh.position.set(driftX, currentY + segmentH * 0.5, driftZ);
        segMesh.rotation.set(tiltX, rand() * 0.35, tiltZ);

        animGroup.add(segMesh);
        
        // Add high contrast magma core inserts inside segment seams if the intensity/structures favor it
        if (i < L.N - 1 && rand() < 0.85) {
            const jointGeo = makeFaceted(new THREE.DodecahedronGeometry(L.R * 0.85, 0));
            const jointMesh = makeMesh(`basalt_column_seam_${i + 1}`, jointGeo, matMagma, false);
            jointMesh.position.set(driftX * 1.1, currentY + segmentH, driftZ * 1.1);
            jointMesh.scale.set(1.15, 0.04, 1.15);
            animGroup.add(jointMesh);
        }

        currentY += segmentH;
    }

    // Add surrounding tiny debris pebbles on the floor plinth to anchor the column structure safely
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.08, 0));
    for (let p = 0; p < 5; p++) {
        const angle = (p / 5) * Math.PI * 2 + 0.22;
        const dist = L.R + 0.18 + (p % 2) * 0.08;
        const px = Math.cos(angle) * dist;
        const pz = Math.sin(angle) * dist;
        
        const peb = makeMesh(`basalt_debris_pebble_${p + 1}`, pebbleGeo, matJoint);
        peb.position.set(px, 0.02, pz);
        peb.scale.set(1.2, 0.4, 0.8);
        peb.rotation.y = angle;
        animGroup.add(peb);
    }

    addSocket('column_crest', animGroup, [0, L.H, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_emitter'] });
    addAutoCollider(animGroup, { name: 'col_basalt_column', type: 'box', parentNode: animGroup, layer: 'terrain' });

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