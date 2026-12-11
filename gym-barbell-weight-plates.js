// Asset: gym_barbell_weight_plates | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gym_barbell_weight_plates',
    name: 'Gym Barbell Weight Plates',
    pack: 'gym_fitness',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'weight_plate', 'surface_placement'],
    sceneTags: ['gym', 'fitness', 'workout', 'iron', 'weight', 'prop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_black', options: ['stealth_black', 'olympic_blue', 'heavy_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateRadius: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.26, step: 0.02 },
        plateCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Triple Bumper Stack', values: { colorway: 'stealth_black', accentColor: '', plateRadius: 0.22, plateCount: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Iron Plate', values: { colorway: 'heavy_iron', accentColor: '', plateRadius: 0.18, plateCount: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Massive Olympic Stack', values: { colorway: 'olympic_blue', accentColor: '', plateRadius: 0.25, plateCount: 5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glow Gym Stack', values: { colorway: 'stealth_black', accentColor: '#FF3B6B', plateRadius: 0.22, plateCount: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double Calibrated Blue', values: { colorway: 'olympic_blue', accentColor: '#FFF6E5', plateRadius: 0.24, plateCount: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_dumbbells_rack', 'gym_workout_bench', 'gym_power_rack', 'gym_kettlebell_gold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_black', 'olympic_blue', 'heavy_iron'], 'stealth_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateRadius = clamp(options.plateRadius, 0.18, 0.26, 0.22);
    const plateCount = Math.round(clamp(options.plateCount, 1, 5, 3));
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plateRadius, plateCount, nightMode, scale: S });

    const PALETTES = {
        stealth_black: { body: '#2E333B', hub: '#B8C4D0', text: '#EEF5FB', glow: '#FF3B6B' },
        olympic_blue: { body: '#2F6FD6', hub: '#D4A24C', text: '#FFF6E5', glow: '#00E5FF' },
        heavy_iron: { body: '#3A414A', hub: '#7A828E', text: '#B8C4D0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pRad: plateRadius * S,
        pThick: 0.042 * S,
        hubRad: 0.048 * S,
        holeRad: 0.026 * S,
        totalH: 0.042 * S * plateCount
    });

    // PBR Materials Setup
    const matPlateBody = makeMat('mat_plate_body', 'primary_surface', {
        color: pal.body, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matHub = makeMat('mat_plate_hub', 'metal_hardware', {
        color: pal.hub, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88
    });
    const matEmissiveText = makeMat('mat_plate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    // Register dynamic runtime styling updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plate_body) matByName.mat_plate_body.color.set(p.body);
        if (matByName.mat_plate_hub) matByName.mat_plate_hub.color.set(p.hub);
        if (matByName.mat_plate_glow) {
            matByName.mat_plate_glow.color.set(g);
            setDayEmissive(matByName.mat_plate_glow, g, 0.20);
            setNightEmissive(matByName.mat_plate_glow, g, 1.60);
        }
    });

    // Generate a high-contrast weight marking decal
    const labelDecalMat = makeCanvasDecal('decal_weight_markings', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.text;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Render 45 LBS (or proportionate equivalent)
        const lbsValue = Math.round(45 * (plateRadius / 0.22));
        ctx.font = 'bold 64px "Arial Black", sans-serif';
        ctx.fillText(`${lbsValue}`, w * 0.5, h * 0.35, w * 0.8);
        ctx.font = '900 28px sans-serif';
        ctx.fillText('LBS', w * 0.5, h * 0.58, w * 0.8);
        
        // Secondary unit display
        const kgsValue = (lbsValue * 0.453592).toFixed(1);
        ctx.font = '700 20px sans-serif';
        ctx.fillStyle = pal.hub;
        ctx.fillText(`${kgsValue} KG`, w * 0.5, h * 0.78, w * 0.8);
    }, { size: 256, transparent: true });

    // Geometric lathe profile for a dual-faced professional beveled bumper plate
    const singlePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        // Inner hole center bushing
        [L.holeRad, 0],
        [L.hubRad, 0],
        // Inner web pocket (recessed grip hub)
        [L.hubRad * 1.15, L.pThick * 0.15],
        [L.pRad * 0.55, L.pThick * 0.15],
        // Outer beveled ring flange
        [L.pRad * 0.65, 0],
        [L.pRad * 0.94, 0],
        [L.pRad, L.pThick * 0.18],
        [L.pRad, L.pThick * 0.82],
        [L.pRad * 0.94, L.pThick],
        [L.pRad * 0.65, L.pThick],
        // Symmetrical inner pocket on reverse
        [L.pRad * 0.55, L.pThick * 0.85],
        [L.hubRad * 1.15, L.pThick * 0.85],
        // Back inner flange
        [L.hubRad, L.pThick],
        [L.holeRad, L.pThick],
        // Close inner bore hole water-tight
        [L.holeRad, 0]
    ], 24));

    // Heavy Olympic central sleeve steel bushing lathe profile
    const hubBushingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.holeRad, -0.002 * S],
        [L.holeRad * 1.12, -0.002 * S],
        [L.holeRad * 1.12, L.pThick + 0.002 * S],
        [L.holeRad, L.pThick + 0.002 * S],
        [L.holeRad, -0.002 * S]
    ], 16));

    // Construct the procedural weight plate stack
    for (let i = 0; i < plateCount; i++) {
        const stackY = i * L.pThick;
        const plateIndex = i + 1;

        // Build main bumper plate body mesh
        const plateMesh = markNamedPart(makeMesh(`bumper_plate_${plateIndex}`, singlePlateGeo, matPlateBody));
        plateMesh.rotation.x = -Math.PI * 0.5; // Lay flat horizontally
        plateMesh.position.set(0, stackY, 0);
        animGroup.add(plateMesh);

        // Build reinforced metallic central axle hub bushing
        const bushingMesh = makeMesh(`steel_hub_${plateIndex}`, hubBushingGeo, matHub);
        bushingMesh.rotation.x = -Math.PI * 0.5;
        bushingMesh.position.set(0, stackY, 0);
        animGroup.add(bushingMesh);

        // Add 2 glowing high-contrast decals on top weight face (asymmetric left/right balance)
        const topFaceZ = stackY + L.pThick;
        const decalRadius = L.pRad * 0.60;
        
        for (let j = 0; j < 2; j++) {
            const angle = j * Math.PI; // Balanced opposite placement
            const dx = Math.cos(angle) * decalRadius;
            const dz = Math.sin(angle) * decalRadius;
            
            // Front label decal
            const labelNode = mountSurfaceDecal(`label_decal_${plateIndex}_${j}`, plateMesh, labelDecalMat, [0.07 * S, 0.07 * S], {
                face: '+y',
                shape: 'circle',
                offsetUV: [dx, dz]
            });
            if (labelNode) animGroup.add(labelNode);

            // Vibrant glow indicator dot for Night Mode atmosphere
            const dotGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
            const dotMesh = makeMesh(`glow_indicator_${plateIndex}_${j}`, dotGeo, matEmissiveText, false);
            dotMesh.position.set(Math.cos(angle + Math.PI * 0.5) * L.pRad * 0.88, topFaceZ + 0.001 * S, Math.sin(angle + Math.PI * 0.5) * L.pRad * 0.88);
            animGroup.add(dotMesh);
        }
    }

    // Free memory of reusable geometries
    singlePlateGeo.dispose();
    hubBushingGeo.dispose();

    // Sockets for stacking or gym barbell bar insertion
    addSocket('barbell_sleeve_socket', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['gym_barbell_bar'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Colliders setup
    addAutoCollider(animGroup, { name: 'col_weight_stack', type: 'box', parentNode: animGroup, layer: 'prop' });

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