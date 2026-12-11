// Asset: lotus_blossom_pink | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'lotus_blossom_pink',
    name: 'Lotus Blossom Pink',
    pack: 'southeast_asia',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'nature_structure'],
    sceneTags: ['lotus', 'blossom', 'pink', 'flower', 'loot', 'pickup', 'cozy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 26, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dawn_lotus', options: ['dawn_lotus', 'golden_zen', 'magic_orchid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalLayers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        bloomAmount: { type: 'number', group: 'proportion', default: 0.68, min: 0.45, max: 0.95, step: 0.1 },
        hasWaterDroplets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dawn Lotus Pink', values: { colorway: 'dawn_lotus', accentColor: '', petalLayers: 3, bloomAmount: 0.68, hasWaterDroplets: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Lotus Bud', values: { colorway: 'magic_orchid', accentColor: '', petalLayers: 2, bloomAmount: 0.45, hasWaterDroplets: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Royal Imperial Lotus', values: { colorway: 'golden_zen', accentColor: '', petalLayers: 4, bloomAmount: 0.90, hasWaterDroplets: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'dawn_lotus', accentColor: '#00E5FF', petalLayers: 3, bloomAmount: 0.75, hasWaterDroplets: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mystic Jade Bloom', values: { colorway: 'magic_orchid', accentColor: '#FF3B6B', petalLayers: 3, bloomAmount: 0.85, hasWaterDroplets: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_ui_trophy', 'stylized_treasure_chest', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dawn_lotus', 'golden_zen', 'magic_orchid'], 'dawn_lotus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalLayers = clamp(Math.round(options.petalLayers || 3), 2, 4, 3);
    const bloomAmount = clamp(options.bloomAmount, 0.45, 0.95, 0.68);
    const hasWaterDroplets = options.hasWaterDroplets !== undefined ? Boolean(options.hasWaterDroplets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, petalLayers, bloomAmount, hasWaterDroplets, nightMode, scale: S });

    const PALETTES = {
        dawn_lotus: { mainPetal: '#FF8A80', innerPetal: '#FFF6E5', baseStalk: '#2E6F40', pistil: '#FFF200', glow: '#FF3B6B' },
        golden_zen: { mainPetal: '#D4A24C', innerPetal: '#FFF6E5', baseStalk: '#3A414A', pistil: '#D4A24C', glow: '#FF9E2C' },
        magic_orchid: { mainPetal: '#A371F7', innerPetal: '#FF3B6B', baseStalk: '#2E6F40', pistil: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.dawn_lotus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({ S, baseH: 0.08 * S, lilyPadW: 0.54 * S, stemH: 0.18 * S, rCore: 0.08 * S });

    const matLilyPad = makeMat('mat_lotus_pad', 'nature', { color: pal.baseStalk, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matMainPetal = makeMat('mat_lotus_petal_main', 'primary_surface', { color: pal.mainPetal, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35 });
    const matInnerPetal = makeMat('mat_lotus_petal_inner', 'secondary_trim', { color: pal.innerPetal, roughness: 0.46, metalness: 0.02 });
    const matPistil = makeMat('mat_lotus_pistil', 'emissive_core', {
        color: pal.pistil, roughness: 0.32, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matDroplet = makeMat('mat_lotus_droplet', 'glass_clear', { color: '#EAF7FF', roughness: 0.06, metalness: 0.10, transparent: true, opacity: 0.65, side: THREE.FrontSide, depthWrite: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dawn_lotus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lotus_petal_main) matByName.mat_lotus_petal_main.color.set(p.mainPetal);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.innerPetal);
        if (matByName.mat_lotus_pistil) {
            matByName.mat_lotus_pistil.color.set(p.pistil);
            setDayEmissive(matByName.mat_lotus_pistil, g, 0.30);
            setNightEmissive(matByName.mat_lotus_pistil, g, 1.40);
        }
    });

    const lilyPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.lilyPadW * 0.72, 0.005 * S], [L.lilyPadW, 0.026 * S], [L.lilyPadW * 0.88, 0.042 * S], [0, 0.012 * S]
    ], 16));
    const padMesh = makeMesh('lotus_lilypad_base', lilyPadGeo, matLilyPad);
    padMesh.position.set(0, 0.005 * S, 0);
    animGroup.add(markNamedPart(padMesh));
    lilyPadGeo.dispose();

    const stemGeo = makeTaperedTube([
        [0, 0.015 * S, 0],
        [0.012 * S, L.stemH * 0.45, 0],
        [0, L.stemH * 0.95, 0]
    ], 0.018 * S, 8, 4, { profile: 'round' });
    const stemMesh = makeMesh('lotus_stem', stemGeo, matLilyPad);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const centerNodeY = L.stemH;
    const receptacleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, centerNodeY], [L.rCore * 0.48, centerNodeY], [L.rCore, centerNodeY + 0.062 * S], [0, centerNodeY + 0.084 * S]
    ], 12));
    const receptacleMesh = makeMesh('lotus_receptacle', receptacleGeo, matLilyPad);
    animGroup.add(receptacleMesh);
    receptacleGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
    for (let i = 0; i < 7; i++) {
        const rad = i === 0 ? 0 : 0.034 * S;
        const ang = i === 0 ? 0 : (i * Math.PI * 2) / 6;
        const seed = makeMesh(`lotus_pistil_seed_${i}`, seedGeo, matPistil);
        seed.position.set(Math.cos(ang) * rad, centerNodeY + 0.078 * S, Math.sin(ang) * rad);
        animGroup.add(seed);
    }
    seedGeo.dispose();

    const buildPetalMesh = (name, mat, length, width, thickness, curveFactor) => {
        const pts = [
            [0, 0, 0],
            [width * 0.35, length * 0.25, thickness * 0.28 * curveFactor],
            [width * 0.50, length * 0.55, thickness * 0.54 * curveFactor],
            [width * 0.24, length * 0.85, thickness * 0.38 * curveFactor],
            [0, length, 0]
        ];
        return makeTaperedTube(pts, thickness * 0.46 * S, 10, 6, { profile: 'strap' });
    };

    for (let layer = 0; layer < petalLayers; layer++) {
        const isOuter = layer === 0;
        const isInner = layer === petalLayers - 1;
        const mat = isInner ? matInnerPetal : matMainPetal;
        
        const layerRatio = layer / (petalLayers - 1 || 1);
        const count = 6 + layer * 3;
        const sizeS = 1.0 - layerRatio * 0.28;
        
        const len = 0.19 * S * sizeS;
        const wid = 0.13 * S * sizeS;
        const thick = 0.016 * S;
        const rotX = (0.58 - layerRatio * 0.42) * bloomAmount * Math.PI;

        const petalGeo = buildPetalMesh(`petal_geo_l${layer}`, mat, len, wid, thick, 1.2 - layerRatio * 0.4);

        for (let i = 0; i < count; i++) {
            const ang = (i * Math.PI * 2) / count + (layer * 0.35);
            const petalMesh = makeMesh(`lotus_petal_l${layer}_p${i}`, petalGeo, mat);
            petalMesh.position.set(0, centerNodeY + 0.012 * S, 0);
            petalMesh.rotation.y = -ang;
            petalMesh.rotation.x = rotX;
            animGroup.add(petalMesh);
        }
        petalGeo.dispose();
    }

    if (hasWaterDroplets) {
        const dropletGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const [di, dx, dy, dz, dscale] of [
            [1, L.lilyPadW * 0.45, 0.024 * S, L.lilyPadW * 0.22, 1.0],
            [2, -L.lilyPadW * 0.32, 0.018 * S, -L.lilyPadW * 0.42, 0.8],
            [3, L.lilyPadW * 0.12, 0.015 * S, -L.lilyPadW * 0.52, 1.1],
            [4, -L.lilyPadW * 0.52, 0.022 * S, L.lilyPadW * 0.15, 0.7]
        ]) {
            const drop = makeMesh(`lotus_lilypad_droplet_${di}`, dropletGeo, matDroplet, false);
            drop.position.set(dx, dy, dz);
            drop.scale.set(dscale, dscale * 0.65, dscale);
            animGroup.add(drop);
        }
        dropletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, centerNodeY + 0.06 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lotus_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}