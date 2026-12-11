// Asset: volcanic_basalt_post | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'volcanic_basalt_post',
    name: 'Hexagonal Basalt Post',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 1.0,
    placement: { surface: 'floor', clearanceRadius: 0.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scenery', 'stone_barrier', 'lava_accent'],
    sceneTags: ['rock', 'volcanic', 'basalt', 'hexagonal', 'column', 'scenery', 'lava'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiery_magma', options: ['fiery_magma', 'frozen_cryo', 'toxic_sulphur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.5, step: 0.1 },
        pillarCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBaseScatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fiery Magma Post', values: { colorway: 'fiery_magma', accentColor: '', postHeight: 1.6, pillarCount: 5, hasBaseScatter: true, nightMode: false } },
        compact_min: { label: 'Low Basalt Step', values: { colorway: 'fiery_magma', accentColor: '', postHeight: 1.0, pillarCount: 3, hasBaseScatter: false, nightMode: false } },
        grand_max: { label: 'Grand Basalt Spires', values: { colorway: 'fiery_magma', accentColor: '', postHeight: 2.4, pillarCount: 7, hasBaseScatter: true, nightMode: false } },
        night_or_state: { label: 'Glowing Cryo Veins', values: { colorway: 'frozen_cryo', accentColor: '#00E5FF', postHeight: 1.8, pillarCount: 5, hasBaseScatter: true, nightMode: true } },
        alt_silhouette: { label: 'Sulphur Gas Columns', values: { colorway: 'toxic_sulphur', accentColor: '#D4A24C', postHeight: 1.5, pillarCount: 4, hasBaseScatter: true, nightMode: false } }
    },
    relatedAssets: ['volcanic_rock_cluster', 'magma_vent_geyser', 'crystallized_obsidian_ore', 'basalt_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fiery_magma', 'frozen_cryo', 'toxic_sulphur'], 'fiery_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.0, 2.5, 1.6);
    const pillarCount = clampInt(options.pillarCount, 3, 7, 5);
    const hasBaseScatter = options.hasBaseScatter !== undefined ? Boolean(options.hasBaseScatter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, pillarCount, hasBaseScatter, nightMode });

    const PALETTES = {
        fiery_magma: { stone: '#302D30', crust: '#242024', mineral: '#4F484E', glow: '#FF5E00' },
        frozen_cryo: { stone: '#2B3842', crust: '#1C252D', mineral: '#425566', glow: '#00DFFF' },
        toxic_sulphur: { stone: '#3A3932', crust: '#282721', mineral: '#515047', glow: '#E0CB00' }
    };
    const pal = PALETTES[colorway] || PALETTES.fiery_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({ hMax: postHeight, baseRadius: 0.35 });

    const matStone = makeMat('mat_basalt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.05 });
    const matCrust = makeMat('mat_basalt_crust', 'stone_mineral', { color: pal.crust, roughness: 0.92, metalness: 0.04 });
    const matVein = makeMat('mat_basalt_vein', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiery_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_basalt_stone) matByName.mat_basalt_stone.color.set(p.stone);
        if (matByName.mat_basalt_crust) matByName.mat_basalt_crust.color.set(p.crust);
        if (matByName.mat_basalt_vein) {
            matByName.mat_basalt_vein.color.set(g);
            setDayEmissive(matByName.mat_basalt_vein, g, 0.45);
            setNightEmissive(matByName.mat_basalt_vein, g, 1.80);
        }
    });

    const makeHexPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const pillarLayouts = [
        { ox: 0.0, oz: 0.0, hScale: 1.0, rScale: 1.0, tiltX: 0.01, tiltZ: -0.01 },
        { ox: 0.18, oz: 0.12, hScale: 0.85, rScale: 0.9, tiltX: 0.03, tiltZ: 0.02 },
        { ox: -0.16, oz: 0.15, hScale: 0.70, rScale: 0.82, tiltX: -0.02, tiltZ: 0.04 },
        { ox: -0.18, oz: -0.14, hScale: 0.90, rScale: 0.88, tiltX: -0.03, tiltZ: -0.02 },
        { ox: 0.16, oz: -0.16, hScale: 0.60, rScale: 0.75, tiltX: 0.04, tiltZ: -0.03 },
        { ox: 0.28, oz: 0.02, hScale: 0.50, rScale: 0.70, tiltX: 0.05, tiltZ: 0.01 },
        { ox: -0.02, oz: -0.26, hScale: 0.45, rScale: 0.65, tiltX: 0.01, tiltZ: -0.05 }
    ];

    const polyRadius = 0.16;

    for (let i = 0; i < pillarCount; i++) {
        const pL = pillarLayouts[i] || pillarLayouts[0];
        const pHeight = L.hMax * pL.hScale;
        const pRad = polyRadius * pL.rScale;

        const mainGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(makeHexPts(pRad), pHeight, 0.008, { axis: 'y', bevelSegments: 1 })));
        const colMesh = markNamedPart(makeMesh(`basalt_column_${i + 1}`, mainGeo, matStone));
        
        colMesh.position.set(pL.ox, pHeight * 0.5, pL.oz);
        colMesh.rotation.set(pL.tiltX, 0.15 * i, pL.tiltZ);
        animGroup.add(colMesh);

        const innerH = pHeight * 0.98;
        const capVeinGeo = makeBeveledExtrude(makeHexPts(pRad * 0.85), 0.02, 0.002, { axis: 'y', bevelSegments: 1 });
        const capVeinMesh = makeMesh(`basalt_column_${i + 1}_lava_cap`, capVeinGeo, matVein, false);
        capVeinMesh.position.set(pL.ox, innerH + 0.01, pL.oz);
        capVeinMesh.rotation.copy(colMesh.rotation);
        animGroup.add(capVeinMesh);

        if (i % 2 === 0) {
            const sideVeinGeo = makeBeveledExtrude([[-0.012, -pHeight * 0.3], [0.012, -pHeight * 0.3], [0.008, pHeight * 0.3], [-0.008, pHeight * 0.3]], 0.006, 0.002, { axis: 'z', bevelSegments: 1 });
            const sideVeinMesh = makeMesh(`basalt_column_${i + 1}_side_vein`, sideVeinGeo, matVein, false);
            
            const edgeAngle = (Math.PI / 3) * (i % 6);
            const vx = pL.ox + Math.cos(edgeAngle) * (pRad + 0.003);
            const vz = pL.oz + Math.sin(edgeAngle) * (pRad + 0.003);
            
            sideVeinMesh.position.set(vx, pHeight * 0.45, vz);
            sideVeinMesh.rotation.set(pL.tiltX, edgeAngle + Math.PI / 2, pL.tiltZ);
            animGroup.add(sideVeinMesh);
        }
    }

    if (hasBaseScatter) {
        const scatterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.08, 0)));
        const pebbles = [
            { x: 0.32, z: 0.20, s: 1.0, mat: matCrust },
            { x: -0.30, z: -0.22, s: 1.15, mat: matStone },
            { x: -0.28, z: 0.26, s: 0.85, mat: matVein },
            { x: 0.24, z: -0.28, s: 0.95, mat: matCrust }
        ];

        pebbles.forEach((peb, idx) => {
            const pMesh = makeMesh(`basalt_base_scatter_${idx + 1}`, scatterGeo, peb.mat, peb.mat !== matVein);
            pMesh.position.set(peb.x, 0.04 * peb.s, peb.z);
            pMesh.scale.set(peb.s, peb.s * 0.6, peb.s);
            pMesh.rotation.set(rand() * 0.4, rand() * 3.14, rand() * 0.4);
            animGroup.add(pMesh);
        });
    }

    addSocket('post_summit', animGroup, [0, L.hMax, 0], [0, 0, 0], { accepts: ['nature_decor', 'vfx_emitter'] });
    addAutoCollider(animGroup, { name: 'col_basalt_post', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}