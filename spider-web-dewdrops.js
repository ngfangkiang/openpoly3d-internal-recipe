// Asset: spider_web_dewdrops | Pack: nature | OpenPoly3D V1.0 Recipe
// Description: Stylized diorama containing a dew-drenched spider web woven between mossy twigs, optimized for natural decoration.

export const meta = {
    id: 'spider_web_dewdrops',
    name: 'Spider Web Dewdrops',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'nature_diorama', 'destructible_prop'],
    sceneTags: ['nature', 'forest', 'swamp', 'spiderweb', 'dewdrops', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'misty_swamp', options: ['misty_swamp', 'glowing_fae', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        twigHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        dewdropDensity: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Misty Swamp Web', values: { colorway: 'misty_swamp', accentColor: '', twigHeight: 1.0, dewdropDensity: 3, hasPlinth: true, nightMode: false } },
        compact_min: { label: 'Tiny Glade Corner', values: { colorway: 'glowing_fae', accentColor: '', twigHeight: 0.75, dewdropDensity: 1, hasPlinth: false, nightMode: false } },
        grand_max: { label: 'Overgrown Fae Web', values: { colorway: 'glowing_fae', accentColor: '', twigHeight: 1.25, dewdropDensity: 5, hasPlinth: true, nightMode: true } },
        night_or_state: { label: 'Bioluminescent Dewdrops', values: { colorway: 'glowing_fae', accentColor: '#00E5FF', twigHeight: 1.0, dewdropDensity: 4, hasPlinth: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Dew Sprawl', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', twigHeight: 1.1, dewdropDensity: 3, hasPlinth: true, nightMode: false } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['misty_swamp', 'glowing_fae', 'autumn_amber'], 'misty_swamp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const twigHeight = clamp(options.twigHeight, 0.75, 1.25, 1.0);
    const dewdropDensity = clampInt(options.dewdropDensity, 1, 5, 3);
    const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, twigHeight, dewdropDensity, hasPlinth, nightMode });

    // Archetype and Biome Color Palettes
    const PALETTES = {
        misty_swamp: { primary: '#5D6652', secondary: '#41473A', dew: '#C9EAF7', glow: '#64E3A7', plinth: '#3C4D3B' },
        glowing_fae: { primary: '#4A3B69', secondary: '#2E2248', dew: '#D3F4FF', glow: '#00E5FF', plinth: '#2A1F3D' },
        autumn_amber: { primary: '#8C5230', secondary: '#5A3118', dew: '#FFEBBF', glow: '#FF9E2C', plinth: '#4E3A2F' }
    };
    const pal = PALETTES[colorway] || PALETTES.misty_swamp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        scaleVal: twigHeight,
        baseW: 1.0 * twigHeight,
        baseD: 0.8 * twigHeight,
        twigH1: 0.9 * twigHeight,
        twigH2: 0.7 * twigHeight,
        webCenterY: 0.45 * twigHeight,
        webCenterX: -0.05 * twigHeight
    });

    // PBR Materials (Enforcing the required >=0.22 roughness spread)
    const matPlinth = makeMat('mat_web_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.05 });
    const matTwig = makeMat('mat_web_twig', 'wood_natural', { color: pal.primary, roughness: 0.85, metalness: 0.03, microTexture: true, microKind: 'bark' });
    const matMoss = makeMat('mat_web_moss', 'primary_surface', { color: pal.secondary, roughness: 0.92, metalness: 0.0 });
    
    // Glowing Web Silk
    const matSilk = makeMat('mat_web_silk', 'organic_skin', {
        color: '#EEF5FB', roughness: 0.50, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.75 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    // Highly reflective glassy dewdrops
    const matDewdrop = makeMat('mat_web_dewdrop', 'glass_clear', {
        color: pal.dew, roughness: 0.08, metalness: 0.20, transparent: true, opacity: 0.82,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    // Interactive updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.misty_swamp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_web_twig) matByName.mat_web_twig.color.set(p.primary);
        if (matByName.mat_web_moss) matByName.mat_web_moss.color.set(p.secondary);
        if (matByName.mat_web_plinth) matByName.mat_web_plinth.color.set(p.plinth);
        if (matByName.mat_web_dewdrop) matByName.mat_web_dewdrop.color.set(p.dew);

        for (const [mName, dInt, nInt] of [['mat_web_silk', 0.22, 0.75], ['mat_web_dewdrop', 0.45, 1.45]]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Plinth stage Base (Miniature diorama structure)
    if (hasPlinth) {
        const plinthGeo = makeRoundedBox(L.baseW * 1.1, 0.06, L.baseD * 1.1, 0.05, { smoothness: 2.35 });
        const plinth = makeMesh('web_plinth_base', plinthGeo, matPlinth);
        plinth.position.y = -0.03;
        animGroup.add(plinth);
    }

    // 2. Structuring supportive Mossy Twigs as anchors
    // Left Twig Anchor
    const twig1Points = [
        [0, 0, 0],
        [-0.04, 0.3 * L.twigH1, -0.02],
        [-0.08, 0.65 * L.twigH1, 0.04],
        [-0.03, L.twigH1, 0.0]
    ].map(p => new THREE.Vector3(p[0] - L.baseW * 0.4, p[1], p[2] - L.baseD * 0.1));
    const twig1Geo = makeTaperedTube(twig1Points, [0.035, 0.028, 0.018, 0.012], 12, 6, { profile: 'round' });
    const twig1 = makeMesh('twig_left', twig1Geo, matTwig);
    animGroup.add(twig1);

    // Right Twig Anchor (tilted, asymmetric focal point)
    const twig2Points = [
        [0, 0, 0],
        [0.05, 0.3 * L.twigH2, 0.05],
        [0.12, 0.7 * L.twigH2, -0.03],
        [0.06, L.twigH2, 0.01]
    ].map(p => new THREE.Vector3(p[0] + L.baseW * 0.4, p[1], p[2] + L.baseD * 0.15));
    const twig2Geo = makeTaperedTube(twig2Points, [0.032, 0.025, 0.016, 0.010], 12, 6, { profile: 'round' });
    const twig2 = makeMesh('twig_right', twig2Geo, matTwig);
    animGroup.add(twig2);

    // Little stylized ground rocks and moss scatter
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.08, 0)));
    const rock1 = makeMesh('mossy_rock_1', rockGeo, matPlinth);
    rock1.position.set(-L.baseW * 0.25, 0.02, L.baseD * 0.3);
    rock1.rotation.set(0.2, 0.4, 0.1);
    animGroup.add(rock1);

    const mossClumpGeo = makeSmoothBlob(0.07, { amp: 0.02, scaleY: 0.4 });
    const moss1 = makeMesh('moss_clump_1', mossClumpGeo, matMoss);
    moss1.position.set(-L.baseW * 0.4, 0.01, -L.baseD * 0.12);
    animGroup.add(moss1);

    // 3. Spidery Web Geometry Engine (Woven dynamically in center)
    const webPivot = markNamedPart(mountPivotAtLocal('web_plane_pivot', animGroup, [L.webCenterX, L.webCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot',
        idleMotion: { swayAmpDeg: 2.5, swayHz: 0.4, bobAmpMeters: 0.01, bobHz: 0.4 }
    }));

    const leftTip = twig1Points[twig1Points.length - 1];
    const rightTip = twig2Points[twig2Points.length - 1];
    const twig1Base = twig1Points[1];
    const twig2Base = twig2Points[1];

    // Radial main support anchors (mapping structural constraints)
    const anchorPoints = [
        new THREE.Vector3(leftTip.x, leftTip.y - L.webCenterY, leftTip.z), // Up-left
        new THREE.Vector3(rightTip.x, rightTip.y - L.webCenterY, rightTip.z), // Up-right
        new THREE.Vector3(twig1Base.x, twig1Base.y - L.webCenterY + 0.1, twig1Base.z), // Down-left
        new THREE.Vector3(twig2Base.x, twig2Base.y - L.webCenterY + 0.1, twig2Base.z), // Down-right
        new THREE.Vector3(0, -L.webCenterY + 0.08, L.baseD * 0.25) // Tethered to ground plinth
    ];

    const centerPt = new THREE.Vector3(0, 0, 0);

    // Construct support lines
    anchorPoints.forEach((anchor, i) => {
        const silkPoints = [centerPt, anchor];
        const lineGeo = makeTaperedTube(silkPoints, [0.0035, 0.002], 6, 4, { profile: 'round' });
        const supportLine = makeMesh(`web_radial_support_${i + 1}`, lineGeo, matSilk);
        webPivot.add(supportLine);
    });

    // Concentric Web Layers (Sweeping spirals)
    const sectors = 12;
    const ringRadii = [0.08, 0.16, 0.26, 0.38, 0.52];

    ringRadii.forEach((radiusVal, ringIdx) => {
        const ringPoints = [];
        for (let s = 0; s <= sectors; s++) {
            const angle = (s / sectors) * Math.PI * 2;
            const dist = radiusVal * (1.0 + Math.sin(angle * 3) * 0.06); // Playful stylized wobble
            ringPoints.push(new THREE.Vector3(Math.cos(angle) * dist, Math.sin(angle) * dist, Math.sin(angle * 2) * 0.02));
        }
        const webRingGeo = makeTaperedTube(ringPoints, [0.002, 0.002], sectors * 2, 4, { profile: 'round' });
        const webRing = makeMesh(`web_ring_${ringIdx + 1}`, webRingGeo, matSilk);
        webPivot.add(webRing);
    });

    // 4. Chunky Dewdrops (Stylized vinyl spherical drops nested along layout vertices)
    const dropletGeo = makeSmoothBlob(1.0, { amp: 0.02, scaleZ: 1.2 }); // Elongated droplet shape
    let dropletIndex = 0;

    // Place dewdrops dynamically based on density density setting
    const numWebRings = Math.min(dewdropDensity, ringRadii.length);
    for (let r = 0; r < numWebRings; r++) {
        const radiusVal = ringRadii[r];
        const dropsThisRing = r === 0 ? 3 : r * 2 + 1;

        for (let d = 0; d < dropsThisRing; d++) {
            const angle = (d / dropsThisRing) * Math.PI * 2 + (r * 0.4);
            const dropRadius = (0.016 + Math.sin(d + r) * 0.006) * twigHeight;

            const droplet = makeMesh(`web_dewdrop_${++dropletIndex}`, dropletGeo, matDewdrop);
            droplet.scale.set(dropRadius, dropRadius * 1.3, dropRadius);
            
            // Positioning along spiral points with minor gravity sag downward
            const x = Math.cos(angle) * radiusVal;
            const y = Math.sin(angle) * radiusVal - (dropRadius * 0.3);
            const z = Math.sin(angle * 2) * 0.02;
            
            droplet.position.set(x, y, z);
            droplet.rotation.set(0.1, 0, -angle * 0.2); // Point teardrop top along web tension lines
            droplet.userData.allowFloat = true;
            webPivot.add(droplet);
        }
    }

    // Add a single giant highlight droplet near the bottom center for asymmetry
    const heroDroplet = makeMesh('web_hero_dewdrop', dropletGeo, matDewdrop);
    const heroSize = 0.038 * twigHeight;
    heroDroplet.scale.set(heroSize, heroSize * 1.45, heroSize);
    heroDroplet.position.set(0.04, -L.webCenterY * 0.6, 0.05);
    heroDroplet.rotation.set(0.05, 0, -0.1);
    heroDroplet.userData.allowFloat = true;
    webPivot.add(heroDroplet);

    // Clean up temporary geometries
    rockGeo.dispose();
    mossClumpGeo.dispose();
    dropletGeo.dispose();

    // Sockets & Autocolliders
    addSocket('web_center', webPivot, [0, 0, 0], [0, 0, 0], { accepts: ['nature_accessory', 'tiny_creature'] });
    addAutoCollider(animGroup, { name: 'col_web_bounds', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}