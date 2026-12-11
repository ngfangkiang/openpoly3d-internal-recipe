// Asset: snowman_carrot_nose | Pack: holiday | OpenPoly3D V1.0 Recipe
// Description: Cozy ribbed vinyl carrot nose for a holiday snowman, designed with Pop Mart / Amiibo chunkiness.

export const meta = {
    id: 'snowman_carrot_nose',
    name: 'Snowman Carrot Nose',
    pack: 'holiday',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cosmetic_hat_attachment', 'sculpture_part'],
    sceneTags: ['snowman', 'carrot', 'winter', 'holiday', 'christmas', 'toy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        style: { type: 'select', group: 'style', default: 'ribbed_organic', options: ['ribbed_organic', 'smooth_cone', 'twisted_gnarly'] },
        carrotColor: { type: 'color', group: 'style', default: '' },
        length: { type: 'number', group: 'proportion', default: 0.28, min: 0.18, max: 0.42, step: 0.04 },
        baseRadius: { type: 'number', group: 'proportion', default: 0.05, min: 0.035, max: 0.075, step: 0.005 },
        hasMountScrew: { type: 'boolean', group: 'structure', default: true },
        snowDusted: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chunky Ribbed Nose', values: { style: 'ribbed_organic', carrotColor: '', length: 0.28, baseRadius: 0.05, hasMountScrew: true, snowDusted: false, scale: 1.0 } },
        compact_min: { label: 'Cute Carrot Button', values: { style: 'smooth_cone', carrotColor: '', length: 0.18, baseRadius: 0.04, hasMountScrew: false, snowDusted: false, scale: 0.85 } },
        grand_max: { label: 'Gigantic Frosty Tusk', values: { style: 'twisted_gnarly', carrotColor: '', length: 0.42, baseRadius: 0.07, hasMountScrew: true, snowDusted: true, scale: 1.25 } },
        night_or_state: { label: 'Glow-in-the-Dark Carrot', values: { style: 'ribbed_organic', carrotColor: '#FF9E2C', length: 0.30, baseRadius: 0.05, hasMountScrew: true, snowDusted: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Gnarly Root', values: { style: 'twisted_gnarly', carrotColor: '#E29235', length: 0.32, baseRadius: 0.06, hasMountScrew: false, snowDusted: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_snowman_hat', 'cozy_winter_scarf', 'coal_eye_studs', 'frosty_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const style = pick(options.style, ['ribbed_organic', 'smooth_cone', 'twisted_gnarly'], 'ribbed_organic');
    const carrotColor = typeof options.carrotColor === 'string' ? options.carrotColor.trim() : '';
    const length = clamp(options.length, 0.18, 0.42, 0.28);
    const baseRadius = clamp(options.baseRadius, 0.035, 0.075, 0.05);
    const hasMountScrew = options.hasMountScrew !== undefined ? Boolean(options.hasMountScrew) : true;
    const snowDusted = Boolean(options.snowDusted);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ style, carrotColor, length, baseRadius, hasMountScrew, snowDusted, scale: S });

    const PALETTES = {
        primaryOrange: '#FF7F1E',
        secondaryTones: '#E26312',
        woodPlug: '#9C6B3F',
        screwBrass: '#D4A24C',
        snowWhite: '#EEF5FB'
    };
    const orangeHex = resolveHex(carrotColor, PALETTES.primaryOrange);

    const L = strictLayout({
        S,
        carrotLen: length * S,
        rBase: baseRadius * S,
        plugLen: 0.035 * S,
        screwLen: 0.05 * S
    });

    // Materials utilizing the 5-Tier PBR Roughness Ladder
    const matCarrot = makeMat('mat_carrot_body', 'organic_skin', {
        color: orangeHex,
        roughness: 0.72, // Matte organic skin finish
        metalness: 0.03,
        microKind: 'bark' // Micro-normal bumpiness to simulate vegetable folds
    });
    
    const matPlug = makeMat('mat_carrot_plug', 'wood_natural', {
        color: PALETTES.woodPlug,
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'wood'
    });

    const matMetal = makeMat('mat_carrot_metal', 'metal_hardware', {
        color: PALETTES.screwBrass,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.85
    });

    const matSnow = makeMat('mat_carrot_snow', 'primary_surface', {
        color: PALETTES.snowWhite,
        roughness: 0.90,
        metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const primaryColor = rHex(applied.carrotColor, PALETTES.primaryOrange);
        if (matByName.mat_carrot_body) {
            matByName.mat_carrot_body.color.set(primaryColor);
        }
    });

    // 1. CARROT BODY SCULPTING (Points lie from z = 0 pointing forward along +Z)
    const pts = [];
    const segments = 16;
    
    if (style === 'ribbed_organic') {
        // Sculpted with characteristic root-vegetable rings/ribs
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = t * L.carrotLen;
            let r = L.rBase * (1.0 - Math.pow(t, 1.4));
            
            // Generate periodic ridges
            if (i > 0 && i < steps) {
                const wave = Math.sin(t * Math.PI * 8.0);
                r += wave * 0.0055 * S;
            }
            pts.push([r, z]);
        }
    } else if (style === 'twisted_gnarly') {
        // A rustic, crooked, twisted carrot shape
        const steps = 12;
        const pts3D = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = t * L.carrotLen;
            const r = L.rBase * (1.0 - Math.pow(t, 1.6));
            
            // Crooked spine offset
            const offsetOffsetX = Math.sin(t * Math.PI * 1.5) * 0.016 * S;
            const offsetOffsetY = Math.cos(t * Math.PI * 1.5) * 0.012 * S;
            pts3D.push(new THREE.Vector3(offsetOffsetX, offsetOffsetY, z));
        }
        
        // Tapered tube generation for crooked variant
        const radiiList = pts3D.map((_, idx) => {
            const t = idx / steps;
            return L.rBase * (1.0 - Math.pow(t, 1.3));
        });
        const gnarlyGeo = makeTaperedTube(pts3D, radiiList, 12, 8, { profile: 'round' });
        const gnarlyMesh = makeMesh('carrot_body_mesh', gnarlyGeo, matCarrot);
        animGroup.add(markNamedPart(gnarlyMesh));
    } else {
        // 'smooth_cone' - Clean toy-like aesthetic
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = t * L.carrotLen;
            const r = L.rBase * (1.0 - t);
            pts.push([r, z]);
        }
    }

    // Build the lathe geometry for concentric models
    if (style !== 'twisted_gnarly') {
        const carrotGeo = bakeConvexEdgeHighlight(makeLatheProfile(pts, segments));
        const carrotMesh = makeMesh('carrot_body_mesh', carrotGeo, matCarrot);
        animGroup.add(markNamedPart(carrotMesh));
    }

    // 2. BACK END MOUNTING PLUG (wood cork socket base for anchoring)
    const plugGeo = makeLatheProfile([
        [0, -L.plugLen],
        [L.rBase * 0.88, -L.plugLen],
        [L.rBase * 0.94, -L.plugLen * 0.4],
        [L.rBase * 0.96, 0.0],
        [0, 0.0]
    ], 12);
    const plugMesh = makeMesh('carrot_base_plug', plugGeo, matPlug);
    animGroup.add(plugMesh);

    // 3. RETRO HARDWARE MOUNT SCREW (Optional toy design element)
    if (hasMountScrew) {
        // Brass thread/screw projecting backwards into the snowman head
        const screwPts = [];
        const threadSteps = 16;
        for (let i = 0; i <= threadSteps; i++) {
            const t = i / threadSteps;
            const z = -L.plugLen - (t * L.screwLen);
            let r = 0.008 * S;
            // Thread ridges
            if (i > 0 && i < threadSteps) {
                r += (i % 2 === 0 ? 0.0035 * S : 0.0);
            }
            screwPts.push([r, z]);
        }
        const screwGeo = makeLatheProfile(screwPts, 10);
        const screwMesh = makeMesh('carrot_mount_screw', screwGeo, matMetal);
        animGroup.add(screwMesh);
    }

    // 4. SNOW DUSTING OVERLAY (Adds lovely ambient festive texture on top)
    if (snowDusted) {
        const snowPts = [];
        const snowSteps = 10;
        for (let i = 0; i <= snowSteps; i++) {
            const t = i / snowSteps;
            const z = t * L.carrotLen * 0.82;
            const r = L.rBase * 1.05 * (1.0 - Math.pow(t, 1.2));
            snowPts.push([r, z]);
        }
        const snowGeo = makeLatheProfile(snowPts, 14);
        const snowMesh = makeMesh('carrot_snow_dusted', snowGeo, matSnow);
        // Slightly rotate on X axis and translate upwards to simulate resting snow on the top ridge
        snowMesh.position.set(0, 0.006 * S, -0.003 * S);
        snowMesh.rotation.x = -0.08;
        animGroup.add(snowMesh);
    }

    // Sockets for mounting other decorations (like holiday ribbons or frost sparkles)
    addSocket('attach_point', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat_accessory' });
    addSocket('nose_tip', animGroup, [0, 0, L.carrotLen], [0, 0, 0], { provides: 'vfx' });

    // Exact auto-collider capsule covering the carrot bounds
    addAutoCollider(animGroup, { name: 'col_carrot_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back', // Flat mount align mode ideal for nose/wall placements
        rigMetrics: {}
    });
}