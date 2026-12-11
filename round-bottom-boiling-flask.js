// Asset: round_bottom_boiling_flask | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Description: A stylized, high-quality round bottom boiling flask containing a bubbling, reactant fluid. 
// Uses "vinyl_chibi" aesthetic with smooth, chunky glass and a retro-futuristic cork stopper mechanism.

export const meta = {
    id: 'round_bottom_boiling_flask',
    name: 'Round Bottom Boiling Flask',
    pack: 'science_edu',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['chemistry', 'flask', 'science', 'laboratory', 'potion', 'bubble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        liquidType: { type: 'select', group: 'style', default: 'acid', options: ['acid', 'plasma', 'compound_x'] },
        customColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.85, step: 0.05 },
        hasGraduationMarks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fluorescent Acid Flask', values: { liquidType: 'acid', customColor: '', fillRatio: 0.65, hasGraduationMarks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Concentrated Micro-Vial', values: { liquidType: 'compound_x', customColor: '', fillRatio: 0.40, hasGraduationMarks: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Plasma Reactor', values: { liquidType: 'plasma', customColor: '', fillRatio: 0.85, hasGraduationMarks: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Reactive Flask', values: { liquidType: 'acid', customColor: '#00FFCC', fillRatio: 0.70, hasGraduationMarks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Compound Flask', values: { liquidType: 'compound_x', customColor: '#FFCC00', fillRatio: 0.50, hasGraduationMarks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['beaker_chemistry_flask', 'test_tube_rack', 'bunsen_burner_heater', 'hazard_barrels_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const liquidType = pick(options.liquidType, ['acid', 'plasma', 'compound_x'], 'acid');
    const customColor = typeof options.customColor === 'string' ? options.customColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.85, 0.65);
    const hasGraduationMarks = options.hasGraduationMarks !== undefined ? Boolean(options.hasGraduationMarks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ liquidType, customColor, fillRatio, hasGraduationMarks, nightMode, scale: S });

    const PALETTES = {
        acid: { liquid: '#39FF14', rim: '#3A414A', cork: '#9C6B3F' },
        plasma: { liquid: '#FF007F', rim: '#D4A24C', cork: '#6E4726' },
        compound_x: { liquid: '#00FFFF', rim: '#7A828E', cork: '#8B5A32' }
    };
    const pal = PALETTES[liquidType] || PALETTES.acid;
    const liqHex = resolveHex(customColor, pal.liquid);

    // Layout configuration designed for a classic round bottom flask: spherical belly + straight, wide neck.
    const L = strictLayout({
        S,
        rBelly: 0.13 * S,         // Sphere radius
        bodyCenterY: 0.13 * S,    // Spherical center matches radius to sit perfectly tangent to y = 0
        neckH: 0.15 * S,          // Height of the straight cylindrical neck
        rNeck: 0.038 * S,         // Radius of the neck
        neckOffset: 0.01 * S      // Small overlap for transition bevel
    });

    const totalH = L.bodyCenterY + L.rBelly + L.neckH;

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', { 
        color: '#E0F7FA', 
        roughness: 0.06, 
        metalness: 0.15, 
        transparent: true, 
        opacity: 0.38, 
        side: THREE.FrontSide, 
        depthWrite: false 
    });

    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, 
        roughness: 0.12, 
        metalness: 0.05,
        emissive: liqHex, 
        emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: liqHex, 
        dayEmissiveIntensity: 0.40, 
        nightEmissive: liqHex, 
        nightEmissiveIntensity: 1.60, 
        nightUseAccent: true
    });

    const matCork = makeMat('mat_flask_cork', 'wood_natural', { 
        color: pal.cork, 
        roughness: 0.82, 
        metalness: 0.0, 
        microKind: 'cork' 
    });

    const matRim = makeMat('mat_flask_rim', 'metal_hardware', { 
        color: pal.rim, 
        roughness: 0.28, 
        metalness: 0.55, 
        hdrMetalness: 0.88 
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.liquidType] || PALETTES.acid;
        const g = rHex(applied.customColor, p.liquid);
        if (matByName.mat_flask_rim) matByName.mat_flask_rim.color.set(p.rim);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(g);
            setDayEmissive(matByName.mat_flask_liquid, g, 0.40);
            setNightEmissive(matByName.mat_flask_liquid, g, 1.60);
        }
    });

    // 1. SCULPTING OUTER GLASS (Round bottom sphere transitioning smoothly into flat-topped cylindrical neck)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.5, 0.003 * S],
        [L.rBelly * 0.86, 0.02 * S],
        [L.rBelly, L.bodyCenterY],
        [L.rBelly * 0.86, L.bodyCenterY + L.rBelly * 0.70],
        [L.rNeck, L.bodyCenterY + L.rBelly * 0.95],
        [L.rNeck, totalH - 0.01 * S],
        [L.rNeck * 1.25, totalH],
        [L.rNeck * 0.85, totalH],
        [L.rNeck * 0.85, L.bodyCenterY + L.rBelly * 0.95]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. SCULPTING INNER REACTANT LIQUID (Slightly smaller than glass envelope; base plants down to bottom)
    const innerBelly = L.rBelly - 0.006 * S;
    const innerCenterY = L.bodyCenterY;
    const maxLiqH = L.bodyCenterY + L.rBelly * 0.65;
    const liqTopY = 0.015 * S + (maxLiqH - 0.03 * S) * fillRatio;

    // Helper to calculate correct radius at liquid height profile inside a perfect sphere
    const evalInnerR = (y) => {
        const dy = Math.abs(y - innerCenterY);
        if (dy >= innerBelly) return 0.01 * S;
        return Math.sqrt(innerBelly * innerBelly - dy * dy);
    };

    const liqGeo = makeLatheProfile([
        [0, 0.008 * S],
        [innerBelly * 0.5, 0.01 * S],
        [innerBelly * 0.86, 0.024 * S],
        [innerBelly, innerCenterY],
        [evalInnerR(liqTopY), liqTopY],
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. RETRO-FUTURISTIC SCREW CORK STOPPER
    const corkGeo = makeLatheProfile([
        [0, totalH - 0.02 * S],
        [L.rNeck * 0.82, totalH - 0.02 * S],
        [L.rNeck * 0.98, totalH + 0.04 * S],
        [0, totalH + 0.05 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. SOLID METAL REINFORCING COLLAR RING (Clamps at the neck-belly transition)
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyCenterY + L.rBelly * 0.92],
        [L.rNeck * 1.28, L.bodyCenterY + L.rBelly * 0.95],
        [L.rNeck * 1.28, L.bodyCenterY + L.rBelly * 0.95 + 0.015 * S],
        [L.rNeck * 0.96, L.bodyCenterY + L.rBelly * 0.92 + 0.020 * S]
    ], 14));
    animGroup.add(makeMesh('flask_neck_collar_reinforcement', neckCollarGeo, matRim));
    neckCollarGeo.dispose();

    // 5. THICK LIP RIM AT THE FLASK TOP MOUTH
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, totalH - 0.015 * S],
        [L.rNeck * 1.30, totalH - 0.008 * S],
        [L.rNeck * 1.30, totalH + 0.008 * S],
        [L.rNeck * 0.92, totalH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim_collar', lipRingGeo, matRim));
    lipRingGeo.dispose();

    // 6. THREE RIVET STUDS ON THE LOWER NECK COLLAR FOR ASYMMETRICAL VINTAGE DETAIL
    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matRim);
        stud.position.set(
            Math.cos(a) * L.rNeck * 1.22,
            L.bodyCenterY + L.rBelly * 0.95 + 0.008 * S,
            Math.sin(a) * L.rNeck * 1.22
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 7. LAB MEASURING GRADUATION MARKS (Asymmetric detail overlay on one face of the bulb)
    if (hasGraduationMarks) {
        const markMat = makeMat('mat_graduation_lines', 'primary_surface', { color: '#FFFFFF', roughness: 0.8, metalness: 0.0 });
        for (let i = 0; i < 3; i++) {
            const h = L.bodyCenterY + (i - 1) * 0.035 * S;
            const rOffset = evalInnerR(h) + 0.0065 * S;
            const markW = (i === 1) ? 0.035 * S : 0.02 * S; // Middle mark is wider
            const markGeo = makeRoundedBox(markW, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2);
            const markMesh = makeMesh(`flask_grad_line_${i + 1}`, markGeo, markMat);
            // Rotated to +Z face with a slight tangent curvature tilt
            markMesh.position.set(0, h, rOffset);
            animGroup.add(markMesh);
        }
    }

    // 8. PROCEDURAL BOILING BUBBLES FLOATING WITHIN LIQUID CORE
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const bubbleOffsets = [
        [1, 0.026, 0.50, 0.022, 1.0],
        [2, -0.035, 0.80, -0.015, 0.80],
        [3, 0.012, 0.90, -0.030, 0.70],
        [4, -0.020, 0.35, 0.025, 0.90]
    ];
    for (const [bi, bx, by, bz, bs] of bubbleOffsets) {
        const bub = makeMesh(`flask_boiling_bubble_${bi}`, bubbleGeo, matLiquid, false);
        const relativeY = 0.015 * S + (liqTopY - 0.015 * S) * by;
        bub.position.set(bx * S, relativeY, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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