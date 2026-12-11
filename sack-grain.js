// Asset: sack_grain | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid
// Standard Vinyl Chibi Grain Sack for Cozy Farms and RPG Pickups

export const meta = {
    id: 'sack_grain',
    name: 'Grain Sack',
    pack: 'farm',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['sack', 'grain', 'farm', 'loot', 'pickup', 'wheat', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        grainType: { type: 'select', group: 'style', default: 'wheat', options: ['wheat', 'barley', 'corn'] },
        fullness: { type: 'number', group: 'proportion', default: 0.85, min: 0.50, max: 1.0, step: 0.05 },
        isTiedOpen: { type: 'boolean', group: 'structure', default: false },
        hasPatch: { type: 'boolean', group: 'structure', default: true },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Wheat Sack', values: { grainType: 'wheat', fullness: 0.85, isTiedOpen: false, hasPatch: true, nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Small Seed Pouch', values: { grainType: 'barley', fullness: 0.55, isTiedOpen: false, hasPatch: false, nightGlow: false, scale: 0.80 } },
        grand_max: { label: 'Overflowing Harvest Sack', values: { grainType: 'corn', fullness: 1.00, isTiedOpen: true, hasPatch: true, nightGlow: false, scale: 1.20 } },
        night_or_state: { label: 'Magic Luminous Grain', values: { grainType: 'wheat', fullness: 0.85, isTiedOpen: true, hasPatch: true, nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Barley Sack', values: { grainType: 'barley', fullness: 0.75, isTiedOpen: false, hasPatch: false, nightGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'wooden_barrel_cozy', 'farm_scarecrow_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse incoming knobs
    const grainType = pick(options.grainType, ['wheat', 'barley', 'corn'], 'wheat');
    const fullness = clamp(options.fullness, 0.50, 1.0, 0.85);
    const isTiedOpen = options.isTiedOpen !== undefined ? Boolean(options.isTiedOpen) : false;
    const hasPatch = options.hasPatch !== undefined ? Boolean(options.hasPatch) : true;
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ grainType, fullness, isTiedOpen, hasPatch, nightGlow, scale: S });

    // Color Palettes matching our standard 60-30-10 rule
    const PALETTES = {
        wheat: { bag: '#D2B48C', rope: '#8B5A32', grain: '#F4C430', patch: '#BC8F8F' },
        barley: { bag: '#E6C280', rope: '#6E4726', grain: '#EEDC82', patch: '#A0522D' },
        corn: { bag: '#CD853F', rope: '#5A3A22', grain: '#FFD700', patch: '#8B4513' }
    };
    const pal = PALETTES[grainType] || PALETTES.wheat;

    // Strict Layout Dimensions
    const L = strictLayout({
        S,
        baseR: 0.16 * S,
        bellyR: 0.20 * S * (fullness * 1.1),
        neckR: 0.08 * S,
        topR: 0.13 * S,
        height: 0.42 * S * fullness
    });

    // PBR Material Configurations
    const matSack = makeMat('mat_grain_sack', 'primary_surface', {
        color: pal.bag,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth'
    });

    const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
        color: pal.rope,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'rubber'
    });

    const matGrain = makeMat('mat_sack_grain', 'organic_skin', {
        color: pal.grain,
        roughness: 0.45,
        metalness: 0.05,
        emissive: pal.grain,
        emissiveIntensity: nightGlow ? 0.95 : 0.0,
        dayEmissive: pal.grain,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.grain,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
        color: pal.patch,
        roughness: 0.82,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });

    // Dynamic Style Updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.grainType] || PALETTES.wheat;
        if (matByName.mat_grain_sack) matByName.mat_grain_sack.color.set(p.bag);
        if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
        if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
        if (matByName.mat_sack_grain) {
            matByName.mat_sack_grain.color.set(p.grain);
            setDayEmissive(matByName.mat_sack_grain, p.grain, 0.0);
            setNightEmissive(matByName.mat_sack_grain, p.grain, applied.nightGlow ? 0.95 : 0.0);
        }
    });

    // Sack Base & Main Body (Vinyl Chibi sculpted G2-like form via Lathe Profile)
    // We shape a plump pouch with a flared lip at the top
    const profilePoints = [
        [0, 0],
        [L.baseR * 0.82, 0.005 * S],
        [L.baseR, 0.02 * S],
        [L.bellyR, L.height * 0.42],
        [L.neckR * 1.35, L.height * 0.80],
        [L.neckR, L.height * 0.86]
    ];

    if (!isTiedOpen) {
        // Closed bag: Tightly cinched neck and a decorative ruffled top flange
        profilePoints.push(
            [L.neckR * 0.85, L.height * 0.90],
            [L.topR * 1.15, L.height * 0.96],
            [L.topR, L.height * 1.00],
            [0, L.height * 0.98]
        );
    } else {
        // Opened bag: Flared neck exposing beautiful round grain elements inside
        profilePoints.push(
            [L.neckR * 1.45, L.height * 0.91],
            [L.topR * 1.38, L.height * 0.97],
            [L.topR * 1.25, L.height * 0.99],
            [L.topR * 1.12, L.height * 0.98] // leaves opening hole
        );
    }

    const sackGeo = bakeConvexEdgeHighlight(makeLatheProfile(profilePoints, 18));
    const mainSack = makeMesh('sack_body', sackGeo, matSack);
    animGroup.add(markNamedPart(mainSack));
    sackGeo.dispose();

    // Cinched Tie / Rope Wrap at the neck segment
    const ropeY = L.height * 0.85;
    const ropeRadius = L.neckR * 1.12;
    const ropeCircPts = [];
    const ropeSegs = 16;
    for (let i = 0; i <= ropeSegs; i++) {
        const theta = (i / ropeSegs) * Math.PI * 2;
        // Add subtle waves to match hand-tied burlap texture
        const wave = 0.003 * S * Math.sin(theta * 6);
        ropeCircPts.push([
            Math.cos(theta) * (ropeRadius + wave),
            ropeY + (0.004 * S * Math.cos(theta * 2)),
            Math.sin(theta) * (ropeRadius + wave)
        ]);
    }
    const ropeGeo = makeTaperedTube(ropeCircPts, 0.008 * S, 16, 6, { profile: 'round' });
    const ropeMesh = makeMesh('sack_rope_tie', ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    // Knot Details & Hanging Rope Ends
    const knotPivot = makeOffsetGroup(animGroup, 'rope_knot_offset', { rot: [0.1, 0, 0.25], pos: [L.neckR * 0.98, ropeY, L.neckR * 0.42] });
    
    const knotCoreGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2 });
    const knotCore = makeMesh('sack_rope_knot_core', knotCoreGeo, matRope);
    knotPivot.add(knotCore);
    knotCoreGeo.dispose();

    // Two hanging rope ends
    const end1Pts = [
        [0, 0, 0],
        [0.015 * S, -0.025 * S, 0.008 * S],
        [0.022 * S, -0.055 * S, 0.018 * S]
    ];
    const end2Pts = [
        [0, 0, 0],
        [-0.012 * S, -0.028 * S, 0.012 * S],
        [-0.015 * S, -0.062 * S, 0.026 * S]
    ];
    
    const end1Geo = makeTaperedTube(end1Pts, [0.006 * S, 0.004 * S, 0.002 * S], 8, 4);
    const end2Geo = makeTaperedTube(end2Pts, [0.006 * S, 0.0045 * S, 0.002 * S], 8, 4);
    
    knotPivot.add(makeMesh('sack_rope_end_1', end1Geo, matRope));
    knotPivot.add(makeMesh('sack_rope_end_2', end2Geo, matRope));
    
    end1Geo.dispose();
    end2Geo.dispose();

    // Exposed grains inside (Only generated if the bag is open)
    if (isTiedOpen) {
        const grainBaseY = L.height * 0.88;
        const grainBaseR = L.topR * 0.95;

        // Domed grain surface cap
        const grainCapGeo = makeLatheProfile([
            [0, grainBaseY],
            [grainBaseR * 0.42, grainBaseY + 0.026 * S],
            [grainBaseR * 0.82, grainBaseY + 0.018 * S],
            [grainBaseR * 0.98, grainBaseY],
            [0, grainBaseY]
        ], 14);
        const grainCap = makeMesh('exposed_grain_bed', grainCapGeo, matGrain, false);
        animGroup.add(markNamedPart(grainCap));
        grainCapGeo.dispose();

        // High-level individual grains piled up on top (3D tactile feel)
        const singleGrainGeo = makeSmoothBlob(0.012 * S, { scaleX: 1.58, scaleY: 0.85, scaleZ: 0.85 });
        const pileSpecs = [
            [0, grainBaseY + 0.028 * S, 0, 0.2, 0.1, 0.4],
            [0.035 * S, grainBaseY + 0.022 * S, 0.025 * S, 0.5, 0.3, -0.2],
            [-0.042 * S, grainBaseY + 0.020 * S, -0.018 * S, -0.3, 0.6, 0.15],
            [0.018 * S, grainBaseY + 0.024 * S, -0.045 * S, 0.1, -0.4, 0.52],
            [-0.022 * S, grainBaseY + 0.023 * S, 0.038 * S, 0.4, 0.2, -0.42]
        ];

        pileSpecs.forEach(([px, py, pz, rx, ry, rz], idx) => {
            const grainUnit = makeMesh(`sack_grain_unit_${idx + 1}`, singleGrainGeo, matGrain, false);
            grainUnit.position.set(px, py, pz);
            grainUnit.rotation.set(rx, ry, rz);
            animGroup.add(grainUnit);
        });
        singleGrainGeo.dispose();
    }

    // Cozy Patch stitched on the side
    if (hasPatch) {
        // Sculpt curved patch conforming nicely to the bloated body curve
        const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5));
        const patchMesh = makeMesh('sack_cloth_patch', patchGeo, matPatch);
        
        // Positioned on the front-right belly surface with matching tilt
        patchMesh.position.set(L.bellyR * 0.74, L.height * 0.35, L.bellyR * 0.64);
        patchMesh.rotation.set(-0.25, 0.74, -0.15);
        animGroup.add(patchMesh);
        patchGeo.dispose();

        // Thick yarn stitches on the patch borders
        const stitchGeo = makeSmoothBlob(0.0035 * S, { scaleX: 3.2, scaleY: 0.9, scaleZ: 0.9 });
        const stitchCoords = [
            [-0.032, 0.0, 0.006, 0, 0, Math.PI * 0.5],   // Left stitch
            [0.032, 0.0, 0.006, 0, 0, Math.PI * 0.5],    // Right stitch
            [0.0, 0.032, 0.006, 0, 0, 0],                // Top stitch
            [0.0, -0.032, 0.006, 0, 0, 0]                // Bottom stitch
        ];

        stitchCoords.forEach(([sx, sy, sz, rx, ry, rz], idx) => {
            const stitch = makeMesh(`sack_patch_stitch_${idx + 1}`, stitchGeo, matRope);
            stitch.position.set(sx * S, sy * S, sz * S);
            stitch.rotation.set(rx, ry, rz);
            patchMesh.add(stitch); // parented directly to the patch
        });
        stitchGeo.dispose();
    }

    // Standard pickup socket and dynamic capsule collider
    addSocket('pickup_center', animGroup, [0, L.height * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sack_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}