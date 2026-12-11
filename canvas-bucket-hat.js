// Asset: canvas_bucket_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Description: Cozy, stylized double-walled canvas bucket hat featuring vinyl chibi aesthetic (pop-mart scale).
// Includes decorative pin/badge slots, custom Malaysian batik colorways, and precise hair-occlusion flags.

export const meta = {
    id: 'canvas_bucket_hat',
    name: 'Rakyat Canvas Bucket Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase', // Static wearable hat mounted on head top
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_head', 'stylized_wearable'],
    sceneTags: ['hat', 'wearable', 'southeast_asia', 'casual'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hibiscus_batik', options: ['hibiscus_batik', 'sarawak_borneo', 'melaka_heritage'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        brimFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        crownHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasBadge: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hibiscus Batik Hero', values: { colorway: 'hibiscus_batik', fitClearance: 1.0, brimFlare: 1.0, crownHeight: 1.0, hasBadge: true, hasTassel: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Fit Cap', values: { colorway: 'sarawak_borneo', fitClearance: 0.95, brimFlare: 0.80, crownHeight: 0.90, hasBadge: false, hasTassel: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Heritage Hat', values: { colorway: 'melaka_heritage', fitClearance: 1.10, brimFlare: 1.20, crownHeight: 1.10, hasBadge: true, hasTassel: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Neon Batik', values: { colorway: 'hibiscus_batik', fitClearance: 1.0, brimFlare: 1.0, crownHeight: 1.0, hasBadge: true, hasTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Borneo Explorer', values: { colorway: 'sarawak_borneo', fitClearance: 1.05, brimFlare: 1.15, crownHeight: 1.0, hasBadge: false, hasTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'borneo_satchel', 'heritage_sarong_belt', 'batik_canvas_sneakers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, makeLatheProfile, makeRoundedBox, makeFaceted, makeTaperedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const colorway = pick(options.colorway, ['hibiscus_batik', 'sarawak_borneo', 'melaka_heritage'], 'hibiscus_batik');
    const fitClearance = clamp(options.fitClearance, 0.90, 1.15, 1.0);
    const brimFlare = clamp(options.brimFlare, 0.80, 1.25, 1.0);
    const crownHeight = clamp(options.crownHeight, 0.85, 1.15, 1.0);
    const hasBadge = options.hasBadge !== undefined ? Boolean(options.hasBadge) : true;
    const hasTassel = Boolean(options.hasTassel);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimFlare, crownHeight, hasBadge, hasTassel, nightMode, scale: S });

    // Establish palettes
    const PALETTES = {
        hibiscus_batik: { primary: '#C93B4B', trim: '#FFF6E5', accent: '#D4A24C', core: '#FF3B6B' },
        sarawak_borneo: { primary: '#D4A24C', trim: '#3A414A', accent: '#C93B4B', core: '#FF9E2C' },
        melaka_heritage: { primary: '#2F6FD6', trim: '#EEF5FB', accent: '#D4A24C', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hibiscus_batik;
    const coreHex = pal.core;

    // Head dimensions for a 1.75m biped character
    const headH = 0.42 * S;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', { pauldronsTier: 1, buildWidth: roleProfile.hostBuildWidth, fitClearance: fitClearance });

    // Design-specific layout constants
    const L = strictLayout({
        S,
        fitClearance,
        hatScale: S,
        // Host cavity metrics
        headH,
        innerRx: (clr.innerRx || 0.10) * S * fitClearance,
        innerRz: (clr.innerRz || 0.105) * S * fitClearance,
        // Crown geometry sizes
        rCrownBase: 0.115 * S * fitClearance,
        rCrownTop: 0.102 * S * fitClearance,
        hCrown: 0.12 * S * crownHeight,
        // Brim sizes
        rBrimEnd: 0.185 * S * brimFlare,
        hBrimDrop: 0.05 * S,
        wallThickness: 0.007 * S
    });

    // Semantic PBR material configurations
    const matCanvasMain = makeMat('mat_hat_main', 'primary_surface', {
        color: pal.primary, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothTrim = makeMat('mat_hat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.85, metalness: 0.0, microKind: 'cloth'
    });
    const matMetalPin = makeMat('mat_hat_hardware', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.85
    });
    const matPinGlow = makeMat('mat_hat_glow', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.2, nightEmissive: coreHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    // Style updater link for runtime updates
    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hibiscus_batik;
        const c = p.core;
        if (matByName.mat_hat_main) matByName.mat_hat_main.color.set(p.primary);
        if (matByName.mat_hat_trim) matByName.mat_hat_trim.color.set(p.trim);
        if (matByName.mat_hat_hardware) matByName.mat_hat_hardware.color.set(p.accent);
        if (matByName.mat_hat_glow) {
            matByName.mat_hat_glow.color.set(c);
            setDayEmissive(matByName.mat_hat_glow, c, 0.2);
            setNightEmissive(matByName.mat_hat_glow, c, 1.5);
        }
    });

    // Root Pivot & Structuring
    // Mount offset puts hat rim flush at head top socket (height L.headH * 0.46)
    const hatRootPivot = markNamedPart(makeBonePivot('hat_root_pivot', animGroup, [0, L.headH * 0.46, 0], {
        role: 'equipment_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-15, 15] }
    }));

    const structuralOffset = makeOffsetGroup(hatRootPivot, 'hat_structural_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // Sculpt watertight double-walled bucket hat profile
    // profile generated with Y pointing UP [0, 0] centered, then closed appropriately
    const latPoints = [
        [0, 0.13 * S],                             // Top center closure point
        [L.rCrownTop, L.hCrown * 1.05],            // Top Crown outer rim corner
        [L.rCrownBase, L.hCrown * 0.35],           // Mid-body crown slope
        [L.rCrownBase * 1.05, 0.02 * S],           // Lower crown band
        [L.rBrimEnd, -L.hBrimDrop],                // Brim edge outer hem
        [L.rBrimEnd - L.wallThickness, -L.hBrimDrop - L.wallThickness * 0.5], // Inner brim fold corner
        [L.rCrownBase - L.wallThickness, 0.01 * S], // Inner cavity base
        [L.innerRx, L.hCrown * 0.65],              // Inner crown ceiling edge
        [0, L.hCrown * 0.65]                       // Watertight ceiling center closure point
    ];
    
    const hatBodyGeo = makeLatheProfile(latPoints, 24);
    const hatBodyMesh = makeMesh('hat_canvas_body', hatBodyGeo, matCanvasMain);
    structuralOffset.add(hatBodyMesh);

    // Decorative cloth band wrapped neatly at the lower base of the crown
    const bandPoints = [
        [L.rCrownBase * 1.02, 0.015 * S],
        [L.rCrownBase * 1.04, 0.018 * S],
        [L.rCrownBase * 1.04, 0.040 * S],
        [L.rCrownBase * 1.01, 0.043 * S]
    ];
    const trimBandGeo = makeLatheProfile(bandPoints, 24);
    const trimBandMesh = makeMesh('hat_trim_band', trimBandGeo, matClothTrim);
    structuralOffset.add(trimBandMesh);

    // Optional Front Badge/Pin Accent
    if (hasBadge) {
        // Embed badge on the center-front crown surface (+Z faces forward)
        const badgePivot = makeBonePivot('badge_pivot', structuralOffset, [0, L.hCrown * 0.45, L.rCrownBase * 1.04], {
            role: 'energy_core', kind: 'skinned_bone', axes: ['y'], limitsDeg: { y: [-15, 15] }
        });

        // Hibiscus shaped badge plate
        const badgeBackingGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.008 * S, 0.006 * S, 2, 2.5);
        const badgeBackingMesh = makeMesh('badge_plate_backing', badgeBackingGeo, matClothTrim);
        badgePivot.add(badgeBackingMesh);

        // Core gem inlay
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        const gemMesh = makeMesh('badge_core_gem', gemGeo, matPinGlow, false);
        gemMesh.position.set(0, 0, 0.006 * S);
        badgePivot.add(gemMesh);

        // Metallic framing bezel
        const rimGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.5);
        const rimMesh = makeMesh('badge_metallic_bezel', rimGeo, matMetalPin);
        rimMesh.position.set(0, 0, 0.002 * S);
        badgePivot.add(rimMesh);
    }

    // Optional Traditional Decorative Tassel Hanging from the Rear Side Brim
    if (hasTassel) {
        // Offset group to handle kinetic sway or static preview angles
        const tasselJoint = makeBonePivot('tassel_hang_pivot', structuralOffset, [-L.rBrimEnd * 0.72, -L.hBrimDrop, -L.rBrimEnd * 0.68], {
            role: 'vfx_spinner', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] },
            idleMotion: { swayAmpDeg: 12, swayHz: 0.85 }
        });

        // Hanger string
        const cordGeo = makeTaperedTube([[0, 0, 0], [0, -0.04 * S, 0]], [0.003 * S, 0.003 * S], 6, 6);
        tasselJoint.add(makeMesh('tassel_cord', cordGeo, matClothTrim));

        // Tassel head bead
        const beadGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.5);
        const beadMesh = makeMesh('tassel_bead', beadGeo, matMetalPin);
        beadMesh.position.set(0, -0.045 * S, 0);
        tasselJoint.add(beadMesh);

        // Tassel fringe body
        const fringeGeo = makeTaperedTube([[0, -0.05 * S, 0], [0, -0.11 * S, 0]], [0.008 * S, 0.014 * S], 8, 8);
        const fringeMesh = makeMesh('tassel_fringe', fringeGeo, matClothTrim);
        tasselJoint.add(fringeMesh);
    }

    // Bind basic layout sockets
    // Tells the head slot assembly to keep hair flattened in the crown interior area
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'flatten_crown' });

    // Primary structural collider wrap
    addCollider({
        name: 'col_bucket_hat_body', type: 'capsule', parentNode: hatRootPivot,
        center: [0, L.hCrown * 0.42, 0], radius: L.rCrownBase, height: L.hCrown, axis: 'y', layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            crownRadius: Number(L.rCrownBase.toFixed(4)),
            brimSpan: Number((L.rBrimEnd * 2).toFixed(4)),
            overallHeight: Number((L.hCrown + L.hBrimDrop).toFixed(4))
        }
    });
}