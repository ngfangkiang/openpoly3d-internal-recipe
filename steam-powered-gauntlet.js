// Asset: steam_powered_gauntlet | Pack: steampunk | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'steam_powered_gauntlet',
    name: 'Steam Powered Gauntlet',
    pack: 'steampunk',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_wearable', 'steampunk_tech', 'steam_emissive'],
    sceneTags: ['wearable', 'gauntlet', 'steampunk', 'steam', 'bronze', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        furnaceScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        pistonCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 1 },
        hasGaugeRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Firebrand Gauntlet', values: { rarity: 'epic', accentColor: '', furnaceScale: 1.0, pistonCount: 4, hasGaugeRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrap-Iron Riveter', values: { rarity: 'common', accentColor: '', furnaceScale: 0.8, pistonCount: 2, hasGaugeRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged Steam Fortress', values: { rarity: 'epic', accentColor: '', furnaceScale: 1.25, pistonCount: 4, hasGaugeRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether-Glow Infiltrator', values: { rarity: 'epic', accentColor: '#00E5FF', furnaceScale: 1.0, pistonCount: 3, hasGaugeRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Furnace-Breaker Heavy', values: { rarity: 'rare', accentColor: '#FF3B6B', furnaceScale: 1.15, pistonCount: 4, hasGaugeRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_diving_helm', 'steampunk_airship_propeller', 'clockwork_mechanical_backpack', 'heavy_industrial_wrench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const furnaceScale = clamp(options.furnaceScale, 0.8, 1.25, 1.0);
    const pistonCount = clamp(options.pistonCount, 2, 4, 4);
    const hasGaugeRing = options.hasGaugeRing !== undefined ? Boolean(options.hasGaugeRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, furnaceScale, pistonCount, hasGaugeRing, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { main: '#525964', trim: '#3A414A', brass: '#7A828E', leather: '#3A2820', glow: '#FF9E2C' },
        rare: { main: '#6E4726', trim: '#D4A24C', brass: '#9C6B3F', leather: '#5A3A22', glow: '#FF9E2C' },
        epic: { main: '#D4A24C', trim: '#3A414A', brass: '#B8C4D0', leather: '#5A3A22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const clr = evalWearableClearance('backpack', { fitClearance: 1.05, buildWidth: 1.0 });

    const L = strictLayout({
        S,
        gauntletL: 0.32 * S,
        gauntletW: 0.16 * S,
        gauntletH: 0.15 * S,
        furnaceR: 0.052 * furnaceScale * S,
        furnaceH: 0.092 * furnaceScale * S,
        pistonW: 0.016 * S,
        pistonH: 0.046 * S
    });

    const matBody = makeMat('mat_gnt_body', 'primary_surface', { color: pal.main, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_gnt_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
    const matIron = makeMat('mat_gnt_iron', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_gnt_leather', 'organic_skin', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matGlow = makeMat('mat_gnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gnt_body) matByName.mat_gnt_body.color.set(p.main);
        if (matByName.mat_gnt_trim) matByName.mat_gnt_trim.color.set(p.trim);
        if (matByName.mat_gnt_iron) matByName.mat_gnt_iron.color.set(p.brass);
        if (matByName.mat_gnt_leather) matByName.mat_gnt_leather.color.set(p.leather);
        if (matByName.mat_gnt_glow) {
            matByName.mat_gnt_glow.color.set(g);
            setDayEmissive(matByName.mat_gnt_glow, g, 0.4);
            setNightEmissive(matByName.mat_gnt_glow, g, 1.5);
        }
    });

    // 1. Base Glove Structure (Tangan Chibi-Vinyl base)
    const baseGloveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletW, L.gauntletH, L.gauntletL, 0.024 * S, 3, 2.5), 0.12);
    const baseGlove = markNamedPart(makeMesh('gauntlet_base_glove', baseGloveGeo, matLeather));
    baseGlove.position.set(0, 0, 0);
    animGroup.add(baseGlove);
    baseGloveGeo.dispose();

    // 2. Heavy Armored Plates (Chunky Steampunk Bevels)
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletW * 1.08, L.gauntletH * 1.08, L.gauntletL * 0.72, 0.016 * S, 2, 2.5), 0.15);
    const forearmPlate = markNamedPart(makeMesh('gauntlet_forearm_plate', plateGeo, matBody));
    forearmPlate.position.set(0, 0.012 * S, -0.04 * S);
    animGroup.add(forearmPlate);
    plateGeo.dispose();

    // 3. Steam Furnace Relau Mini (Mounted on top of forearm plate)
    const furnaceY = L.gauntletH * 0.54 + L.furnaceH * 0.5;
    const furnaceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.furnaceH * 0.5],
        [L.furnaceR * 0.8, -L.furnaceH * 0.5],
        [L.furnaceR, -L.furnaceH * 0.2],
        [L.furnaceR, L.furnaceH * 0.2],
        [L.furnaceR * 0.9, L.furnaceH * 0.4],
        [L.furnaceR * 0.5, L.furnaceH * 0.5],
        [0, L.furnaceH * 0.5]
    ], 12), 0.18);
    const furnace = markNamedPart(makeMesh('gauntlet_steam_furnace', furnaceGeo, matIron));
    furnace.position.set(0, furnaceY, -0.05 * S);
    animGroup.add(furnace);
    furnaceGeo.dispose();

    // Hot vent grate inside the furnace
    const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.furnaceR * 1.2, 0.015 * S, L.furnaceR * 1.2, 0.008 * S, 2), 0.1);
    const furnaceVent = makeMesh('furnace_hot_grate', ventGeo, matGlow);
    furnaceVent.position.set(0, furnaceY + L.furnaceH * 0.35, -0.05 * S);
    animGroup.add(furnaceVent);
    ventGeo.dispose();

    // 4. Steam Pipes (Penyambung Aliran Stim)
    for (const sx of [-1, 1]) {
        const pipePoints = [
            [sx * (L.gauntletW * 0.4), 0, 0],
            [sx * (L.gauntletW * 0.58), 0.02 * S, -0.04 * S],
            [sx * (L.gauntletW * 0.5), furnaceY * 0.8, -0.08 * S],
            [sx * (L.furnaceR * 0.8), furnaceY, -0.05 * S]
        ];
        // Convert to Vector3 for tube generation
        const pipeVec3s = pipePoints.map(p => new THREE.Vector3(p[0], p[1], p[2]));
        const pipeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pipeVec3s), 8, 0.008 * S, 6, false);
        const pipe = makeMesh(`gauntlet_steam_pipe_${sx > 0 ? 'r' : 'l'}`, bakeConvexEdgeHighlight(pipeGeo), matTrim);
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    // 5. Pneumatic Pistons (Omboh bergerak secara mekanikal)
    const pistonSegmentWidth = L.gauntletW / (pistonCount + 1);
    for (let i = 0; i < pistonCount; i++) {
        const offsetPct = (i - (pistonCount - 1) / 2);
        const px = offsetPct * pistonSegmentWidth;
        const pz = L.gauntletL * 0.28;
        const py = L.gauntletH * 0.52;

        const pistonPivot = markNamedPart(mountPivotAtLocal(`piston_${i + 1}_pivot`, animGroup, [px, py, pz], {
            role: 'mechanism', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 0, bobAmpMeters: 0.008 * S, bobHz: 2.2 + (i * 0.2) }
        }));

        const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pistonW * 1.15, L.pistonH * 0.6, L.pistonW * 1.15, 0.004 * S, 2), 0.1);
        const sleeve = makeMesh(`piston_${i + 1}_sleeve`, sleeveGeo, matBody);
        sleeve.position.set(0, L.pistonH * 0.2, 0);
        pistonPivot.add(sleeve);
        sleeveGeo.dispose();

        const rodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pistonW * 0.65, L.pistonH * 0.8, L.pistonW * 0.65, 0.002 * S, 2), 0.1);
        const rod = makeMesh(`piston_${i + 1}_rod`, rodGeo, matIron);
        rod.position.set(0, L.pistonH * 0.6, 0);
        pistonPivot.add(rod);
        rodGeo.dispose();
    }

    // 6. Analog Pressure Gauge (Tolok Tekanan)
    if (hasGaugeRing) {
        const gaugeY = furnaceY + 0.01 * S;
        const gaugeZ = -0.05 * S + L.furnaceR * 1.05;
        const gaugePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2), 0.1);
        const gaugePlate = makeMesh('gauntlet_gauge_plate', gaugePlateGeo, matTrim);
        gaugePlate.position.set(0, gaugeY, gaugeZ);
        animGroup.add(gaugePlate);
        gaugePlateGeo.dispose();

        // Canvas Dial Decal
        const dialMat = makeCanvasDecal('mat_gnt_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#3A414A';
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            
            // Gauge markings
            ctx2d.strokeStyle = '#C93B4B'; // Danger zone
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.55, w * 0.35, Math.PI * 1.2, Math.PI * 1.8);
            ctx2d.stroke();

            // Hand indicator
            ctx2d.strokeStyle = '#2E333B';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.55);
            ctx2d.lineTo(w * 0.72, h * 0.3);
            ctx2d.stroke();
        }, { width: 128, height: 128, roughness: 0.20, metalness: 0.1 });
        mountSurfaceDecal('gauntlet_gauge_dial', gaugePlate, dialMat, [0.038 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 7. Sockets and Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wearable_glove' });
    addSocket('steam_exhaust_fx', animGroup, [0, furnaceY + L.furnaceH * 0.52, -0.05 * S], [0, 0, 0], { accepts: ['vfx_steam', 'vfx_muzzle'] });
    
    addAutoCollider(animGroup, { name: 'col_gauntlet_main', type: 'box', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}