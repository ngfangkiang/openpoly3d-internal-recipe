// Asset: hanging_spanish_moss | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'hanging_spanish_moss',
    name: 'Hanging Spanish Moss',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'ceiling',
        clearanceRadius: 1.2,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_ceiling', 'nature_scatter', 'customizable_colorway', 'semi_transparent_foliage'],
    sceneTags: ['nature', 'foliage', 'swamp', 'marsh', 'moss', 'hanging', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'spectral_swamp',
            options: ['spectral_swamp', 'cypress_grove', 'autumn_decay']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        mossLength: {
            type: 'number',
            group: 'proportion',
            default: 1.8,
            min: 1.2,
            max: 2.6,
            step: 0.2
        },
        densityLevel: {
            type: 'number',
            group: 'structure',
            default: 3.0,
            min: 1.0,
            max: 5.0,
            step: 1.0
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Spectral Swamp Moss',
            values: { colorway: 'spectral_swamp', accentColor: '', mossLength: 1.8, densityLevel: 3.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sparse Cypress Strands',
            values: { colorway: 'cypress_grove', accentColor: '', mossLength: 1.2, densityLevel: 1.0, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Moss Canopy',
            values: { colorway: 'spectral_swamp', accentColor: '', mossLength: 2.5, densityLevel: 5.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Swamp Moss',
            values: { colorway: 'spectral_swamp', accentColor: '#00E5FF', mossLength: 1.8, densityLevel: 4.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Withered Autumn Hanging',
            values: { colorway: 'autumn_decay', accentColor: '#FF9E2C', mossLength: 2.0, densityLevel: 3.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'stylized_swamp_cypress',
        'murky_swamp_plinth',
        'swamp_willow_tree',
        'mossy_cave_stalactite'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spectral_swamp', 'cypress_grove', 'autumn_decay'], 'spectral_swamp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mossLength = clamp(options.mossLength, 1.2, 2.6, 1.8);
    const densityLevel = clamp(options.densityLevel, 1.0, 5.0, 3.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, mossLength, densityLevel, nightMode, scale: S });

    const PALETTES = {
        spectral_swamp: { wood: '#3D3530', foliage: '#6E8B7E', glow: '#6EFFAA', accent: '#00E5FF' },
        cypress_grove:  { wood: '#4E3629', foliage: '#4F5D43', glow: '#A3B18A', accent: '#FF9E2C' },
        autumn_decay:   { wood: '#2C221E', foliage: '#A07855', glow: '#D4A373', accent: '#FF5E00' }
    };
    const pal = PALETTES[colorway] || PALETTES.spectral_swamp;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Spanish moss hangs downward from the ceiling, so the base anchors near the top (e.g. Y = 2.0m)
    // and drapes downwards toward Y = 0.
    const L = strictLayout({
        S,
        baseBranchW: 1.6 * S,
        baseBranchD: 1.6 * S,
        baseBranchH: 0.18 * S,
        mossL: mossLength * S,
        jointR: 0.045 * S,
        strandR: 0.024 * S
    });

    const matBark = makeMat('mat_moss_bark', 'wood_natural', {
        color: pal.wood,
        roughness: 0.88,
        metalness: 0.05,
        microKind: 'bark'
    });

    const matMoss = makeMat('mat_moss_foliage', 'organic_skin', {
        color: pal.foliage,
        roughness: 0.92,
        metalness: 0.02,
        aoMode: 'cool',
        aoBottom: 0.45
    });

    const matGlow = makeMat('mat_moss_bioluminescence', 'emissive_core', {
        color: glowHex,
        roughness: 0.25,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spectral_swamp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moss_bark) matByName.mat_moss_bark.color.set(p.wood);
        if (matByName.mat_moss_foliage) matByName.mat_moss_foliage.color.set(p.foliage);
        if (matByName.mat_moss_bioluminescence) {
            matByName.mat_moss_bioluminescence.color.set(g);
            setDayEmissive(matByName.mat_moss_bioluminescence, g, 0.08);
            setNightEmissive(matByName.mat_moss_bioluminescence, g, 1.65);
        }
    });

    // 1. Anchor Branch (Mounted flat on ceiling at top coordinates)
    const topY = L.mossL + 0.15 * S;
    const anchorBranchGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.baseBranchW, L.baseBranchH, L.baseBranchD, 0.06 * S, 2, 2.5)
    );
    const anchorBranch = markNamedPart(makeMesh('moss_ceiling_anchor', anchorBranchGeo, matBark));
    anchorBranch.position.set(0, topY, 0);
    animGroup.add(anchorBranch);
    anchorBranchGeo.dispose();

    // 2. Hanging Strands Generator (Procedural curves hanging down with thickness variations)
    // We generate strands dynamically based on density level options
    const totalStrands = Math.min(Math.floor(densityLevel) * 2 + 2, 12);
    
    for (let i = 0; i < totalStrands; i++) {
        // Distribute offsets under the ceiling anchor
        const angle = (i / totalStrands) * Math.PI * 2 + (i * 0.45);
        const radius = (0.2 + (i % 3) * 0.16) * S;
        const startX = Math.sin(angle) * radius;
        const startZ = Math.cos(angle) * radius;
        const startY = topY - 0.04 * S;

        const points = [];
        const segments = 6;
        const waveAmp = (0.12 + (i % 2) * 0.08) * S;
        const waveFreq = 1.4 + (i % 3) * 0.6;
        const currentMossLength = L.mossL * (0.75 + (i % 4) * 0.08);

        // Generate hanging catenary-like points with organic sinusoidal sway
        for (let j = 0; j <= segments; j++) {
            const t = j / segments;
            const py = startY - t * currentMossLength;
            const swayX = Math.sin(t * Math.PI * waveFreq + i) * waveAmp * (1.0 - t * 0.3);
            const swayZ = Math.cos(t * Math.PI * waveFreq * 0.8 + i * 1.5) * waveAmp * (1.0 - t * 0.3);
            points.push(new THREE.Vector3(startX + swayX, py, startZ + swayZ));
        }

        // Tapered strands profiles: thick in the middle clumps, thin at ends
        const radii = points.map((_, idx) => {
            const t = idx / (points.length - 1);
            if (t < 0.15) return L.strandR * (0.6 + t * 2.0); // Taper at attachment
            if (t > 0.85) return L.strandR * (1.2 - (t - 0.85) * 6.0); // Fine tip
            return L.strandR * (1.6 - Math.sin(t * Math.PI) * 0.4); // Bulgy middle
        });

        const strandGeo = makeTaperedTube(points, radii, 10, 6, {
            profile: 'round',
            capEnds: true
        });

        const strandMesh = makeMesh(`moss_strand_${i}`, strandGeo, matMoss);
        animGroup.add(strandMesh);

        // Add secondary fluffy moss clumps / spores on selected segments
        if (i % 2 === 0) {
            const clumpSize = (0.16 + (i % 3) * 0.06) * S;
            const blobGeo = makeSmoothBlob(clumpSize, { wSeg: 8, hSeg: 6, amp: 0.10 });
            const blobMesh = makeMesh(`moss_clump_${i}`, blobGeo, matMoss);
            
            // Attach clump around 45% down the strand
            const midPt = points[Math.floor(points.length * 0.45)];
            blobMesh.position.copy(midPt);
            animGroup.add(blobMesh);
            blobGeo.dispose();
        }

        // Add small bioluminescent glow nodes at tips during night Mode
        if (i % 3 === 0) {
            const tipPt = points[points.length - 1];
            const nodeSize = 0.035 * S;
            const glowNodeGeo = makeSmoothBlob(nodeSize, { wSeg: 6, hSeg: 6 });
            const glowNode = makeMesh(`moss_glow_node_${i}`, glowNodeGeo, matGlow, false);
            glowNode.position.copy(tipPt);
            animGroup.add(glowNode);
            glowNodeGeo.dispose();
        }
    }

    // 3. Sockets & Colliders (Universal nature positioning)
    // Placing dynamic sockets at the bottom tip of the longest hanging moss
    addSocket('window_sill', animGroup, [0, 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topY + L.baseBranchH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_moss_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked', // Aligned statically below ceilings
        rigMetrics: {}
    });
}