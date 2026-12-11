// Asset: orange_sea_star | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid
// Standard Pop Mart / vinyl_chibi style Orange Sea Star with procedural soft bumpy textures

export const meta = {
    id: 'orange_sea_star',
    name: 'Orange Sea Star',
    pack: 'underwater',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'underwater_resource'],
    sceneTags: ['starfish', 'sea_star', 'underwater', 'ocean', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armCount: { type: 'number', group: 'structure', default: 5, min: 5, max: 7, step: 1 },
        puffiness: { type: 'number', group: 'proportion', default: 0.65, min: 0.45, max: 0.85, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunny Reef Star', values: { rarity: 'rare', accentColor: '', armCount: 5, puffiness: 0.65, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Sea Star', values: { rarity: 'common', accentColor: '', armCount: 5, puffiness: 0.45, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Royal Starfish', values: { rarity: 'epic', accentColor: '', armCount: 7, puffiness: 0.85, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Biolume Star', values: { rarity: 'epic', accentColor: '#00E5FF', armCount: 5, puffiness: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crown-of-Thorns Crimson', values: { rarity: 'epic', accentColor: '#FF3B6B', armCount: 6, puffiness: 0.55, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['submarine_toy_capsule', 'coral_reef_cluster', 'pearl_clam_shell', 'underwater_treasure_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeImplicitBlob, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armCount = clampInt(options.armCount, 5, 7, 5);
    const puffiness = clamp(options.puffiness, 0.45, 0.85, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, armCount, puffiness, nightMode, scale: S });

    const PALETTES = {
        common: { base: '#E2723A', trim: '#F5C6A8', eye: '#3A414A' },
        rare: { base: '#FF6B1C', trim: '#FFD4A2', eye: '#2F3640' },
        epic: { base: '#FF4757', trim: '#FFF6E5', eye: '#1E272E' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const baseHex = resolveHex(accentColor, pal.base);

    const L = strictLayout({ S, rBody: 0.16 * S, rArmTip: 0.038 * S, armLen: 0.28 * S, thicknessY: 0.08 * S * puffiness });

    // 5-Tier PBR Roughness settings matching Chibi Vinyl standards
    const matStar = makeMat('mat_star_body', 'organic_skin', {
        color: baseHex,
        roughness: 0.55,
        metalness: 0.05,
        microTexture: true,
        microKind: 'scales', // Gives soft bumpy skin look
        aoMode: 'warm',
        surfaceFinish: 'satin'
    });

    const matGlow = makeMat('mat_star_glow_beads', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.12,
        metalness: 0.10,
        emissive: baseHex,
        emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: baseHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: baseHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matEye = makeMat('mat_star_eyes', 'organic_skin', {
        color: pal.eye,
        roughness: 0.08,
        metalness: 0.15,
        surfaceFinish: 'glossy'
    });

    const matBlush = makeMat('mat_star_blush', 'cloth_accent', {
        color: '#FF8A80',
        roughness: 0.90,
        metalness: 0.0,
        transparent: true,
        opacity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const b = rHex(applied.accentColor, p.base);
        if (matByName.mat_star_body) matByName.mat_star_body.color.set(b);
        if (matByName.mat_star_glow_beads) {
            setDayEmissive(matByName.mat_star_glow_beads, b, 0.25);
            setNightEmissive(matByName.mat_star_glow_beads, b, 1.60);
        }
    });

    // 1. Build the central body and arm structures using implicit blobs for highly organic smooth transitions
    const primitives = [
        // Central hub dome
        {
            op: 'add',
            type: 'muscle_bundle',
            pos: [0, L.thicknessY * 0.45, 0],
            posB: [0, -L.thicknessY * 0.45, 0],
            r: [L.rBody, L.rBody, L.thicknessY]
        }
    ];

    // Radial symmetry generation for arms
    for (let i = 0; i < armCount; i++) {
        const angle = (i / armCount) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        const xMid = cos * L.armLen * 0.5;
        const zMid = sin * L.armLen * 0.5;
        const xTip = cos * L.armLen;
        const zTip = sin * L.armLen;

        // Tapering organic arms that swoop down and embed into each other
        primitives.push({
            op: 'add',
            type: 'muscle_bundle',
            pos: [xMid * 0.2, L.thicknessY * 0.2, zMid * 0.2],
            posB: [xTip, -L.thicknessY * 0.12, zTip],
            r0: L.rBody * 0.84,
            r1: L.rArmTip
        });

        // Little natural curve/droop on the arm tips so they sit flush or point slightly up
        primitives.push({
            op: 'add',
            type: 'muscle_bundle',
            pos: [xTip, -L.thicknessY * 0.12, zTip],
            posB: [xTip * 1.05, L.thicknessY * 0.15, zTip * 1.05],
            r0: L.rArmTip,
            r1: L.rArmTip * 0.85
        });
    }

    const starGeo = bakeConvexEdgeHighlight(makeImplicitBlob(primitives, {
        resolution: 42,
        blend: 0.18 * S,
        creaseAO: 0.08
    }));
    const mainMesh = markNamedPart(makeMesh('starfish_main_body', starGeo, matStar));
    animGroup.add(mainMesh);

    // 2. Add Vinyl Chibi Cute Eyes & Blush to center hub (Focal Asymmetry)
    const eyeGeo = new THREE.SphereGeometry(0.015 * S, 12, 12);
    const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 10);
    
    // Position features on the central upper quadrant facing forward (+Z direction)
    const features = [
        { type: 'eye', pos: [-0.035 * S, L.thicknessY * 0.65, 0.09 * S], scale: [1, 1, 0.4] },
        { type: 'eye', pos: [0.035 * S, L.thicknessY * 0.65, 0.09 * S], scale: [1, 1, 0.4] },
        { type: 'blush', pos: [-0.065 * S, L.thicknessY * 0.50, 0.072 * S], scale: [1.2, 0.5, 1.2] },
        { type: 'blush', pos: [0.065 * S, L.thicknessY * 0.50, 0.072 * S], scale: [1.2, 0.5, 1.2] }
    ];

    features.forEach((feat, idx) => {
        const mesh = makeMesh(
            `starfish_face_${feat.type}_${idx + 1}`, 
            feat.type === 'eye' ? eyeGeo : blushGeo, 
            feat.type === 'eye' ? matEye : matBlush
        );
        mesh.position.fromArray(feat.pos);
        mesh.scale.fromArray(feat.scale);
        animGroup.add(mesh);
    });

    eyeGeo.dispose();
    blushGeo.dispose();

    // 3. Add tactile bioluminescent/accent bumpy beads along the top ridge of each arm
    const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    
    for (let i = 0; i < armCount; i++) {
        const angle = (i / armCount) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        // Chain of 3 beads trailing along the top crest of each arm
        for (let j = 1; j <= 3; j++) {
            const progress = j / 4;
            const x = cos * L.armLen * progress;
            const z = sin * L.armLen * progress;
            
            // Re-evaluate height along the profile of the tapered arm with an offset on top
            const y = L.thicknessY * (1.0 - progress * 0.65) + 0.004 * S;

            const bead = makeMesh(`starfish_arm_bead_${i + 1}_${j}`, beadGeo, matGlow, false);
            bead.position.set(x, y, z);
            bead.scale.setScalar(1.2 - progress * 0.45); // Beads get smaller as they approach arm tips
            animGroup.add(bead);
        }
    }
    beadGeo.dispose();

    // Affordance Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.thicknessY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_starfish_main', type: 'sphere', radius: L.armLen * 0.8, parentNode: animGroup, layer: 'pickup' });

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